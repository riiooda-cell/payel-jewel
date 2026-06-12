"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import MobileStickyNav from "@/components/MobileStickyNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { ShoppingBag, MapPin, Heart, LogOut, Lock, User as UserIcon, Plus, Trash2, ArrowRight } from "lucide-react";

interface Order {
  id: string;
  items: Array<{
    name: string;
    quantity: number;
  }>;
  totalAmount: number;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
}

interface Product {
  id: string;
  name: string;
  slug: string;
  regularPrice: number;
  salePrice: number | null;
  images: string[];
}

export default function AccountPage() {
  const router = useRouter();
  const { user, login, logout, wishlist, toggleWishlist, addToCart, loadingAuth } = useApp();

  // Active Tab
  const [activeTab, setActiveTab] = useState("orders"); // orders, address, wishlist

  // Forms
  const [isLogin, setIsLogin] = useState(true);
  const [forgotPassword, setForgotPassword] = useState(false);
  
  // Auth Form Fields
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPhone, setAuthPhone] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authError, setAuthError] = useState("");

  // Profile Form Fields
  const [profName, setProfName] = useState("");
  const [profPhone, setProfPhone] = useState("");
  const [street, setStreet] = useState("");
  const [landmark, setLandmark] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [profileMessage, setProfileMessage] = useState("");

  // Orders State
  const [orders, setOrders] = useState<Order[]>([]);
  const [wishlistProducts, setWishlistProducts] = useState<Product[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  // Sync profile details when user loads
  useEffect(() => {
    if (user) {
      setProfName(user.name);
      setProfPhone(user.phone || "");
      setStreet(user.address?.street || "");
      setLandmark(user.address?.landmark || "");
      setCity(user.address?.city || "");
      setState(user.address?.state || "");
      setPinCode(user.address?.pinCode || "");
    }
  }, [user]);

  // Fetch orders and wishlist products
  useEffect(() => {
    if (user) {
      const fetchUserData = async () => {
        setLoadingOrders(true);
        try {
          // Fetch orders
          const ordersRes = await fetch("/api/orders");
          if (ordersRes.ok) {
            const ordersData = await ordersRes.json();
            // If customer, filter orders by their ID (backend does this mostly but for safety)
            const filteredOrders = user.role === "admin" 
              ? ordersData.orders 
              : ordersData.orders.filter((o: any) => o.userId === user.id);
            setOrders(filteredOrders);
          }

          // Fetch products for wishlist
          const productsRes = await fetch("/api/products");
          if (productsRes.ok) {
            const productsData = await productsRes.json();
            const filteredWishlist = productsData.products.filter((p: any) =>
              wishlist.includes(p.id)
            );
            setWishlistProducts(filteredWishlist);
          }
        } catch (err) {
          console.error(err);
        } finally {
          setLoadingOrders(false);
        }
      };

      fetchUserData();
    }
  }, [user, wishlist]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const endpoint = isLogin ? "/api/auth/login" : "/api/auth/signup";
    
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          isLogin 
            ? { email: authEmail, password: authPassword }
            : { name: authName, email: authEmail, phone: authPhone, password: authPassword }
        ),
      });

      if (res.ok) {
        const data = await res.json();
        login("", data.user);
        setAuthPassword("");
        if (data.user.role === "admin") {
          router.push("/admin");
        }
      } else {
        const err = await res.json();
        setAuthError(err.error || "Authentication failed.");
      }
    } catch (err) {
      setAuthError("Failed to connect to authentication servers.");
    }
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMessage("");
    try {
      const res = await fetch("/api/auth/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: profName,
          phone: profPhone,
          address: { street, landmark, city, state, pinCode }
        }),
      });

      if (res.ok) {
        setProfileMessage("🎉 Profile and default address updated successfully!");
        setTimeout(() => setProfileMessage(""), 4000);
      } else {
        setProfileMessage("❌ Failed to save changes. Please try again.");
      }
    } catch (e) {
      console.error(e);
      setProfileMessage("❌ Connection error.");
    }
  };

  const handleWishlistMoveToCart = (p: Product) => {
    addToCart({
      id: p.id,
      name: p.name,
      slug: p.slug,
      sku: "PJ-WISH",
      price: p.regularPrice,
      salePrice: p.salePrice,
      image: p.images[0],
      stockQuantity: 10,
    });
    toggleWishlist(p.id);
  };

  if (loadingAuth) {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center font-serif text-gold-400 text-lg">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
          <span>Syncing account details...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-ivory pb-16 md:pb-0">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-1">
        
        {/* UNAUTHENTICATED: LOGIN / SIGNUP SCREEN */}
        {!user ? (
          <div className="max-w-md mx-auto bg-charcoal border border-gold-500/10 rounded-2xl p-6 sm:p-8 shadow-2xl glass-dark space-y-6">
            
            {forgotPassword ? (
              // Forgot password view
              <div className="space-y-4">
                <div className="text-center space-y-1.5">
                  <h2 className="font-serif text-2xl font-bold gold-text">Reset Password</h2>
                  <p className="text-xs text-ivory/50">Enter your email. We will send password reset links.</p>
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("A password reset link has been dispatched to your email address.");
                    setForgotPassword(false);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs font-semibold text-gold-300 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500/35"
                    />
                  </div>
                  <button type="submit" className="w-full py-2.5 gold-gradient hover:brightness-110 text-obsidian font-bold text-xs rounded-md uppercase tracking-wider transition-all cursor-pointer">
                    Send Link
                  </button>
                </form>
                <button
                  onClick={() => setForgotPassword(false)}
                  className="w-full text-center text-xs text-gold-400 font-semibold hover:text-gold-300 cursor-pointer"
                >
                  Back to Log In
                </button>
              </div>
            ) : (
              // Login / Signup view
              <div className="space-y-6">
                <div className="flex border-b border-gold-500/10">
                  <button
                    onClick={() => { setIsLogin(true); setAuthError(""); }}
                    className={`flex-1 text-center py-2.5 text-sm font-semibold tracking-wide transition-colors cursor-pointer ${
                      isLogin ? "text-gold-400 border-b-2 border-gold-400" : "text-ivory/40 hover:text-ivory/70"
                    }`}
                  >
                    Log In
                  </button>
                  <button
                    onClick={() => { setIsLogin(false); setAuthError(""); }}
                    className={`flex-1 text-center py-2.5 text-sm font-semibold tracking-wide transition-colors cursor-pointer ${
                      !isLogin ? "text-gold-400 border-b-2 border-gold-400" : "text-ivory/40 hover:text-ivory/70"
                    }`}
                  >
                    Sign Up
                  </button>
                </div>

                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  {authError && (
                    <p className="text-xs text-red-400 bg-red-950/20 p-2.5 rounded border border-red-900/30 font-medium">
                      {authError}
                    </p>
                  )}

                  {!isLogin && (
                    <>
                      <div>
                        <label className="block text-xs font-semibold text-gold-300 mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          value={authName}
                          onChange={(e) => setAuthName(e.target.value)}
                          className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500/35"
                          placeholder="e.g. Priya Sharma"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gold-300 mb-1">Phone Number</label>
                        <input
                          type="tel"
                          value={authPhone}
                          onChange={(e) => setAuthPhone(e.target.value)}
                          className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500/35"
                          placeholder="e.g. 9876543210"
                        />
                      </div>
                    </>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-gold-300 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500/35"
                      placeholder="e.g. customer@gmail.com"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-semibold text-gold-300">Password</label>
                      {isLogin && (
                        <button
                          type="button"
                          onClick={() => setForgotPassword(true)}
                          className="text-[10px] text-gold-400 font-bold hover:text-gold-300 cursor-pointer"
                        >
                          Forgot?
                        </button>
                      )}
                    </div>
                    <input
                      type="password"
                      required
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500/35"
                      placeholder="e.g. customer123"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 gold-gradient hover:brightness-110 text-obsidian font-bold text-xs rounded-md shadow-md transition-all uppercase tracking-wider mt-2 cursor-pointer"
                  >
                    {isLogin ? "Sign In" : "Register Account"}
                  </button>
                </form>

                {isLogin && (
                  <div className="border-t border-gold-500/10 pt-4 text-[10px] text-center text-ivory/40 leading-relaxed bg-gold-500/5 rounded p-2.5">
                    <strong>Demo User Accounts</strong> <br />
                    Customer: <code className="text-gold-400 font-bold">customer@gmail.com</code> / <code className="text-gold-400 font-bold">customer123</code> <br />
                    Admin: <code className="text-gold-400 font-bold">admin@payeljewel.com</code> / <code className="text-gold-400 font-bold">admin123</code>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          
          /* AUTHENTICATED: CUSTOMER ACCOUNT DASHBOARD */
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 animate-fade-in">
            
            {/* Sidebar Details and Tab selections */}
            <div className="space-y-6">
              {/* Profile Card */}
              <div className="bg-charcoal border border-gold-500/10 rounded-xl p-5 shadow-lg space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gold-500/10 border border-gold-500/25 rounded-full flex items-center justify-center text-gold-400">
                    <UserIcon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-serif font-bold text-base text-gold-300 truncate">{user.name}</h2>
                    <span className="text-[10px] text-ivory/50 block max-w-full truncate">{user.email}</span>
                  </div>
                </div>
                
                <div className="border-t border-gold-500/10 pt-3 flex flex-col gap-2.5 text-xs">
                  <button
                    onClick={() => setActiveTab("orders")}
                    className={`flex items-center gap-2 py-2 px-3 rounded-md text-left font-semibold transition-colors cursor-pointer ${
                      activeTab === "orders" ? "bg-gold-500/10 text-gold-400 border border-gold-500/20" : "text-ivory/80 hover:bg-gold-500/5 hover:text-gold-300"
                    }`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    My Order History
                  </button>
                  <button
                    onClick={() => setActiveTab("address")}
                    className={`flex items-center gap-2 py-2 px-3 rounded-md text-left font-semibold transition-colors cursor-pointer ${
                      activeTab === "address" ? "bg-gold-500/10 text-gold-400 border border-gold-500/20" : "text-ivory/80 hover:bg-gold-500/5 hover:text-gold-300"
                    }`}
                  >
                    <MapPin className="w-4 h-4" />
                    Shipping Address
                  </button>
                  <button
                    onClick={() => setActiveTab("wishlist")}
                    className={`flex items-center gap-2 py-2 px-3 rounded-md text-left font-semibold transition-colors cursor-pointer ${
                      activeTab === "wishlist" ? "bg-gold-500/10 text-gold-400 border border-gold-500/20" : "text-ivory/80 hover:bg-gold-500/5 hover:text-gold-300"
                    }`}
                  >
                    <Heart className="w-4 h-4" />
                    My Wishlist ({wishlist.length})
                  </button>
                  <button
                    onClick={logout}
                    className="flex items-center gap-2 py-2.5 px-3 rounded-md text-left font-bold text-red-400 hover:bg-red-950/20 transition-colors border-t border-gold-500/10 mt-2 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Log Out Profile
                  </button>
                </div>
              </div>
            </div>

            {/* Main Area Display based on tab selection */}
            <div className="lg:col-span-3">
              
              {/* Tab 1: Orders History list */}
              {activeTab === "orders" && (
                <div className="bg-charcoal border border-gold-500/10 rounded-xl p-5 sm:p-6 shadow-lg space-y-6">
                  <h3 className="font-serif font-bold text-xl text-gold-350 border-b border-gold-500/10 pb-2">
                    My Order History
                  </h3>

                  {loadingOrders ? (
                    <div className="animate-pulse space-y-3">
                      <div className="h-10 bg-gold-500/5 rounded" />
                      <div className="h-16 bg-gold-500/5 rounded" />
                    </div>
                  ) : orders.length === 0 ? (
                    <div className="text-center py-12 space-y-3">
                      <p className="text-sm text-ivory/50">You haven't placed any orders yet.</p>
                      <Link
                        href="/shop"
                        className="inline-flex py-2 px-5 gold-gradient text-obsidian rounded text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all"
                      >
                        Shop Now
                      </Link>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-gold-500/10 text-gold-400 uppercase tracking-wider text-[10px] font-bold">
                            <th className="py-3 px-2">Order ID</th>
                            <th className="py-3 px-2">Date Placed</th>
                            <th className="py-3 px-2">Items Bought</th>
                            <th className="py-3 px-2">Total Paid</th>
                            <th className="py-3 px-2">Payment</th>
                            <th className="py-3 px-2">Shipment Status</th>
                            <th className="py-3 px-2 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gold-500/5">
                          {orders.map((ord) => (
                            <tr key={ord.id} className="hover:bg-gold-500/5 transition-colors">
                              <td className="py-4.5 px-2 font-bold font-mono text-ivory">#{ord.id}</td>
                              <td className="py-4.5 px-2 text-ivory/70">
                                {new Date(ord.createdAt).toLocaleDateString("en-IN")}
                              </td>
                              <td className="py-4.5 px-2 text-ivory/80 max-w-[150px] truncate">
                                {ord.items.map((i) => `${i.name} (x${i.quantity})`).join(", ")}
                              </td>
                              <td className="py-4.5 px-2 font-serif font-bold text-gold-400">₹{ord.totalAmount}</td>
                              <td className="py-4.5 px-2">
                                <span className={`py-0.5 px-2.5 rounded-full text-[9px] font-bold uppercase ${
                                  ord.paymentStatus === "Paid" ? "bg-green-950/30 text-green-400 border border-green-900/30" : "bg-amber-950/30 text-amber-400 border border-amber-900/30"
                                }`}>
                                  {ord.paymentStatus}
                                </span>
                              </td>
                              <td className="py-4.5 px-2 font-semibold text-gold-500 uppercase tracking-wide text-[10px]">
                                {ord.orderStatus}
                              </td>
                              <td className="py-4.5 px-2 text-right">
                                <Link
                                  href={`/track-order?id=${ord.id}&contact=${user.phone || user.email}`}
                                  className="text-xs font-bold text-gold-400 hover:text-gold-300 inline-flex items-center gap-0.5"
                                >
                                  Track <ArrowRight className="w-3 h-3" />
                                </Link>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Profile shipping address book */}
              {activeTab === "address" && (
                <div className="bg-charcoal border border-gold-500/10 rounded-xl p-5 sm:p-6 shadow-lg space-y-6">
                  <h3 className="font-serif font-bold text-xl text-gold-350 border-b border-gold-500/10 pb-2">
                    Default Shipping Address
                  </h3>
                  {profileMessage && (
                    <p className={`text-xs p-2.5 rounded font-medium border ${
                      profileMessage.includes("❌") ? "bg-red-950/20 text-red-450 border-red-900/30" : "bg-green-950/20 text-green-400 border-green-900/30"
                    }`}>
                      {profileMessage}
                    </p>
                  )}
                  <form onSubmit={handleProfileUpdate} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gold-300 mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          value={profName}
                          onChange={(e) => setProfName(e.target.value)}
                          className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500/35"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gold-300 mb-1">Contact Phone</label>
                        <input
                          type="tel"
                          required
                          value={profPhone}
                          onChange={(e) => setProfPhone(e.target.value)}
                          className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500/35"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-gold-300 mb-1">Street Address</label>
                        <input
                          type="text"
                          value={street}
                          onChange={(e) => setStreet(e.target.value)}
                          className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500/35"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-gold-300 mb-1">Landmark</label>
                        <input
                          type="text"
                          value={landmark}
                          onChange={(e) => setLandmark(e.target.value)}
                          className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500/35"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gold-300 mb-1">City</label>
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500/35"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gold-300 mb-1">State</label>
                        <input
                          type="text"
                          value={state}
                          onChange={(e) => setState(e.target.value)}
                          className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500/35"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gold-300 mb-1">PIN Code</label>
                        <input
                          type="text"
                          maxLength={6}
                          value={pinCode}
                          onChange={(e) => setPinCode(e.target.value)}
                          className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500/35"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="py-2.5 px-6 gold-gradient text-obsidian font-bold hover:brightness-110 transition-all text-xs rounded uppercase tracking-wider cursor-pointer"
                    >
                      Save Profile Changes
                    </button>
                  </form>
                </div>
              )}

              {/* Tab 3: Wishlist details */}
              {activeTab === "wishlist" && (
                <div className="bg-charcoal border border-gold-500/10 rounded-xl p-5 sm:p-6 shadow-lg space-y-6">
                  <h3 className="font-serif font-bold text-xl text-gold-350 border-b border-gold-500/10 pb-2">
                    My Wishlist
                  </h3>

                  {wishlistProducts.length === 0 ? (
                    <p className="text-xs text-ivory/50 text-center py-12">Your wishlist is currently empty.</p>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {wishlistProducts.map((p) => {
                        const price = p.salePrice !== null ? p.salePrice : p.regularPrice;
                        return (
                          <div key={p.id} className="border border-gold-500/10 rounded-lg p-3 bg-obsidian/45 flex flex-col justify-between group relative hover:border-gold-500/25 transition-all">
                            {/* Remove button */}
                            <button
                              onClick={() => toggleWishlist(p.id)}
                              className="absolute top-4 right-4 z-10 p-1.5 bg-obsidian border border-gold-500/15 hover:text-red-400 text-ivory/60 rounded-full shadow cursor-pointer"
                              title="Delete Item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                            <div className="space-y-2">
                              <img src={p.images[0]} alt={p.name} className="w-full aspect-square object-cover rounded bg-charcoal" />
                              <h4 className="font-medium text-xs text-ivory/80 line-clamp-1">{p.name}</h4>
                              <span className="font-serif font-bold text-xs text-gold-400 block">₹{price}</span>
                            </div>
                            <button
                              onClick={() => handleWishlistMoveToCart(p)}
                              className="w-full mt-3 py-2 gold-gradient text-obsidian hover:brightness-110 text-[10px] font-bold rounded flex items-center justify-center gap-1 transition-all cursor-pointer uppercase tracking-wider"
                            >
                              <Plus className="w-3.5 h-3.5" /> Move to Cart
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>
        )}

      </main>

      <Footer />

      <SearchBar />
      
      <WhatsAppFloat />
      <MobileStickyNav />
    </div>
  );
}
