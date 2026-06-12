"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface CartItem {
  id: string;
  name: string;
  slug: string;
  sku: string;
  price: number;
  salePrice: number | null;
  image: string;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
  stockQuantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: "customer" | "admin";
  address?: {
    street: string;
    landmark: string;
    city: string;
    state: string;
    pinCode: string;
    country: string;
  };
}

export interface Coupon {
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrderValue: number;
  maxDiscountLimit?: number;
}

interface AppContextType {
  cart: CartItem[];
  wishlist: string[]; // array of product IDs
  user: User | null;
  loadingAuth: boolean;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isMobileMenuOpen: boolean;
  activeCoupon: Coupon | null;
  couponError: string | null;
  
  // Cart actions
  addToCart: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  cartSubtotal: number;
  cartDiscount: number;
  cartDeliveryCharge: number;
  cartTotal: number;

  // Wishlist actions
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  
  // Auth actions
  login: (token: string, userData: User) => void;
  logout: () => void;
  updateUser: (userData: User) => void;

  // Drawer controls
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCoupon, setActiveCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  // Load cart and wishlist from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("pj_cart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error(e);
      }
    }

    const savedWishlist = localStorage.getItem("pj_wishlist");
    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch (e) {
        console.error(e);
      }
    }

    // Check token / auth state
    const fetchProfile = async () => {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error("Auth verification failed:", err);
      } finally {
        setLoadingAuth(false);
      }
    };
    fetchProfile();
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem("pj_cart", JSON.stringify(cart));
  }, [cart]);

  // Save wishlist to localStorage
  useEffect(() => {
    localStorage.setItem("pj_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Cart Logic
  const addToCart = (newItem: Omit<CartItem, "quantity">, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === newItem.id);
      if (existing) {
        const updatedQty = Math.min(existing.quantity + quantity, newItem.stockQuantity);
        return prev.map((item) =>
          item.id === newItem.id ? { ...item, quantity: updatedQty } : item
        );
      }
      return [...prev, { ...newItem, quantity: Math.min(quantity, newItem.stockQuantity) }];
    });
    setCartOpen(true); // Auto-open cart drawer on add
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, qty: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const clampedQty = Math.max(1, Math.min(qty, item.stockQuantity));
          return { ...item, quantity: clampedQty };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
    setActiveCoupon(null);
  };

  // Wishlist Logic
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const isInWishlist = (productId: string) => {
    return wishlist.includes(productId);
  };

  // Authentication Logic
  const login = (token: string, userData: User) => {
    setUser(userData);
  };

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      window.location.href = "/";
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const updateUser = (userData: User) => {
    setUser(userData);
  };

  // Cart Calculations
  const cartSubtotal = cart.reduce((total, item) => {
    const activePrice = item.salePrice !== null ? item.salePrice : item.price;
    return total + activePrice * item.quantity;
  }, 0);

  // Default coupons mapping
  const couponCodes: Record<string, Coupon> = {
    PAYELGOLD: { code: "PAYELGOLD", discountType: "percentage", discountValue: 10, minOrderValue: 499 },
    BRIDAL20: { code: "BRIDAL20", discountType: "percentage", discountValue: 20, minOrderValue: 2999 },
    WELCOME100: { code: "WELCOME100", discountType: "fixed", discountValue: 100, minOrderValue: 999 },
  };

  const applyCoupon = (code: string): boolean => {
    const cleanCode = code.toUpperCase().trim();
    const coupon = couponCodes[cleanCode];

    if (!coupon) {
      setCouponError("Invalid coupon code");
      setActiveCoupon(null);
      return false;
    }

    if (cartSubtotal < coupon.minOrderValue) {
      setCouponError(`Minimum order of ₹${coupon.minOrderValue} required for this coupon`);
      setActiveCoupon(null);
      return false;
    }

    setActiveCoupon(coupon);
    setCouponError(null);
    return true;
  };

  const removeCoupon = () => {
    setActiveCoupon(null);
    setCouponError(null);
  };

  const cartDiscount = activeCoupon
    ? activeCoupon.discountType === "percentage"
      ? Math.round((cartSubtotal * activeCoupon.discountValue) / 100)
      : activeCoupon.discountValue
    : 0;

  // Free shipping on orders above ₹999
  const cartDeliveryCharge = cartSubtotal >= 999 || cartSubtotal === 0 ? 0 : 99;

  const cartTotal = Math.max(0, cartSubtotal - cartDiscount + cartDeliveryCharge);

  return (
    <AppContext.Provider
      value={{
        cart,
        wishlist,
        user,
        loadingAuth,
        isCartOpen,
        isSearchOpen,
        isMobileMenuOpen,
        activeCoupon,
        couponError,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
        cartSubtotal,
        cartDiscount,
        cartDeliveryCharge,
        cartTotal,
        toggleWishlist,
        isInWishlist,
        login,
        logout,
        updateUser,
        setCartOpen,
        setSearchOpen,
        setMobileMenuOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
