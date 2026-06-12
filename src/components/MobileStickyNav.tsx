"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Heart, ShoppingBag, User } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function MobileStickyNav() {
  const pathname = usePathname();
  const { cart, wishlist, setSearchOpen, setCartOpen } = useApp();

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  return (
    <div className="md:hidden fixed bottom-0 left-0 z-35 w-full bg-[#0b0a09]/90 border-t border-gold-500/10 shadow-[0_-4px_20px_rgba(0,0,0,0.3)] glass flex items-center justify-around py-3 px-2 pb-safe-bottom">
      {/* Home Link */}
      <Link
        href="/"
        className={`flex flex-col items-center gap-1 transition-colors ${
          pathname === "/" ? "text-gold-400" : "text-ivory/60"
        }`}
      >
        <Home className="w-5.5 h-5.5" />
        <span className="text-[9px] uppercase tracking-wider font-bold">Home</span>
      </Link>

      {/* Search Toggle */}
      <button
        onClick={() => setSearchOpen(true)}
        className="flex flex-col items-center gap-1 text-ivory/60 hover:text-gold-400 transition-colors"
      >
        <Search className="w-5.5 h-5.5" />
        <span className="text-[9px] uppercase tracking-wider font-bold">Search</span>
      </button>

      {/* Wishlist Link */}
      <Link
        href="/wishlist"
        className={`flex flex-col items-center gap-1 relative transition-colors ${
          pathname === "/wishlist" ? "text-gold-400" : "text-ivory/60"
        }`}
      >
        <Heart className="w-5.5 h-5.5" />
        {wishlistCount > 0 && (
          <span className="absolute top-0 right-1.5 inline-flex items-center justify-center px-1.5 py-0.5 text-[8px] font-bold leading-none text-charcoal bg-gold-500 rounded-full">
            {wishlistCount}
          </span>
        )}
        <span className="text-[9px] uppercase tracking-wider font-bold">Wishlist</span>
      </Link>

      {/* Cart Drawer Trigger */}
      <button
        onClick={() => setCartOpen(true)}
        className="flex flex-col items-center gap-1 relative text-ivory/60 hover:text-gold-400 transition-colors"
      >
        <ShoppingBag className="w-5.5 h-5.5" />
        {totalCartItems > 0 && (
          <span className="absolute top-0 right-1.5 inline-flex items-center justify-center px-1.5 py-0.5 text-[8px] font-bold leading-none text-white bg-maroon-900 rounded-full">
            {totalCartItems}
          </span>
        )}
        <span className="text-[9px] uppercase tracking-wider font-bold">Cart</span>
      </button>

      {/* Account Link */}
      <Link
        href="/account"
        className={`flex flex-col items-center gap-1 transition-colors ${
          pathname.startsWith("/account") || pathname.startsWith("/admin")
            ? "text-gold-400"
            : "text-ivory/60"
        }`}
      >
        <User className="w-5.5 h-5.5" />
        <span className="text-[9px] uppercase tracking-wider font-bold">Account</span>
      </Link>
    </div>
  );
}
