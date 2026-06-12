"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { Search, Heart, ShoppingBag, User, Menu, X, LogOut, ChevronRight } from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  const { cart, wishlist, user, logout, setCartOpen, setSearchOpen, isMobileMenuOpen, setMobileMenuOpen } = useApp();

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const isAdmin = user?.role === "admin";

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "Earrings", href: "/category/earrings" },
    { name: "Necklaces", href: "/category/necklaces" },
    { name: "Bangles", href: "/category/bangles" },
    { name: "Rings", href: "/category/rings" },
    { name: "Bridal Collection", href: "/category/bridal-jewelry" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Announcement Bar */}
      <div className="w-full bg-[#1b060d] text-gold-400 text-[10px] tracking-[0.2em] uppercase py-2 px-4 text-center font-bold flex justify-center items-center gap-1.5 shadow-[inset_0_-1px_0_rgba(212,175,55,0.15)]">
        <span>✨ Free shipping on orders above ₹999</span>
        <span className="hidden md:inline text-gold-600/50">|</span>
        <span className="hidden md:inline">Secure checkout with Google Pay & UPI ✨</span>
      </div>

      {/* Main Navbar */}
      <div className="w-full bg-[#0b0a09]/80 border-b border-gold-600/10 shadow-lg glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-22 flex items-center justify-between">
          
          {/* Mobile Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 -ml-2 text-gold-400 md:hidden hover:text-gold-500 transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <div className="flex-1 md:flex-initial flex justify-center md:justify-start">
            <Link href="/" className="flex flex-col items-center md:items-start group">
              <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-[0.05em] gold-text group-hover:opacity-90 transition-opacity">
                Payel Jewel
              </span>
              <span className="text-[8px] uppercase tracking-[0.3em] mt-0.5 text-gold-400/60 font-bold">
                Premium Imitation Jewelry
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-[11px] font-bold uppercase tracking-[0.18em] transition-colors relative py-2 ${
                    isActive
                      ? "text-gold-400 font-bold"
                      : "text-ivory/80 hover:text-gold-400"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Icons & Controls */}
          <div className="flex items-center space-x-1.5 sm:space-x-3">
            {/* Search Icon */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-ivory/80 hover:text-gold-400 transition-all hover:scale-105"
              title="Search Products"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Profile Dropdown or Link */}
            {user ? (
              <div className="relative group">
                <Link
                  href={isAdmin ? "/admin" : "/account"}
                  className="p-2 text-ivory/80 hover:text-gold-400 transition-all flex items-center gap-1.5 hover:scale-105"
                  title="My Account"
                >
                  <User className="w-5 h-5" />
                  <span className="hidden lg:inline text-[10px] uppercase font-bold tracking-wider max-w-[80px] truncate text-ivory/90">
                    {user.name.split(" ")[0]}
                  </span>
                </Link>
                {/* Dropdown Menu */}
                <div className="absolute right-0 w-52 mt-2 origin-top-right bg-[#151311] border border-gold-500/15 shadow-xl rounded-lg overflow-hidden hidden group-hover:block transition-all duration-300">
                  <div className="px-4 py-3 border-b border-gold-500/10 text-[10px] text-ivory/60 bg-gold-950/10">
                    Signed in as <br />
                    <span className="font-bold text-gold-400">{user.email}</span>
                  </div>
                  {isAdmin && (
                    <Link
                      href="/admin"
                      className="block px-4 py-2.5 text-xs text-ivory/85 hover:bg-gold-500/10 hover:text-gold-400 transition-colors font-bold uppercase tracking-wider"
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <Link
                    href="/account"
                    className="block px-4 py-2.5 text-xs text-ivory/85 hover:bg-gold-500/10 hover:text-gold-400 transition-colors uppercase tracking-wider"
                  >
                    My Orders
                  </Link>
                  <Link
                    href="/wishlist"
                    className="block px-4 py-2.5 text-xs text-ivory/85 hover:bg-gold-500/10 hover:text-gold-400 transition-colors uppercase tracking-wider"
                  >
                    My Wishlist
                  </Link>
                  <button
                    onClick={logout}
                    className="w-full text-left flex items-center gap-2 px-4 py-2.5 text-xs text-rose-400 hover:bg-rose-950/20 transition-colors border-t border-gold-500/10 uppercase tracking-wider"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link
                href="/account"
                className="p-2 text-ivory/80 hover:text-gold-400 transition-all hover:scale-105"
                title="Login / Register"
              >
                <User className="w-5 h-5" />
              </Link>
            )}

            {/* Wishlist Icon */}
            <Link
              href="/wishlist"
              className="p-2 text-ivory/80 hover:text-gold-400 transition-all relative hover:scale-105"
              title="My Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[8px] font-bold leading-none text-charcoal transform translate-x-1/3 -translate-y-1/3 bg-gold-500 rounded-full">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Icon */}
            <button
              onClick={() => setCartOpen(true)}
              className="p-2 text-ivory/80 hover:text-gold-400 transition-all relative hover:scale-105"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartItems > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[8px] font-bold leading-none text-cream transform translate-x-1/3 -translate-y-1/3 bg-maroon-900 rounded-full">
                  {totalCartItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Backdrop */}
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/75 transition-opacity"
          />

          {/* Drawer Panel */}
          <div className="relative flex flex-col w-full max-w-xs bg-[#0b0a09] border-r border-gold-500/10 shadow-2xl h-full overflow-y-auto z-10">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gold-500/10">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex flex-col"
              >
                <span className="font-serif text-xl font-bold tracking-wide gold-text">
                  Payel Jewel
                </span>
                <span className="text-[8px] uppercase tracking-widest text-gold-400/60 font-semibold mt-0.5">
                  Premium Imitation
                </span>
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-gold-400 hover:text-gold-500"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Links List */}
            <div className="flex-1 py-6 px-4 space-y-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                      isActive
                        ? "bg-gold-500/10 text-gold-400 border border-gold-500/20"
                        : "text-ivory/80 hover:bg-[#151311]/50 hover:text-gold-400"
                    }`}
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 opacity-55 text-gold-500" />
                  </Link>
                );
              })}
            </div>

            {/* Bottom details */}
            <div className="p-6 border-t border-gold-500/10 bg-gold-950/5 text-center">
              {user ? (
                <div className="space-y-4">
                  <p className="text-[10px] text-ivory/55">
                    Signed in as <span className="font-bold text-gold-400">{user.name}</span>
                  </p>
                  <div className="flex gap-2">
                    <Link
                      href={isAdmin ? "/admin" : "/account"}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex-1 py-2.5 px-3 bg-gradient-to-r from-gold-600 to-gold-500 text-charcoal text-[10px] font-bold uppercase tracking-wider rounded shadow-md"
                    >
                      {isAdmin ? "Admin Panel" : "My Account"}
                    </Link>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        logout();
                      }}
                      className="flex-1 py-2.5 px-3 border border-gold-500/25 text-gold-400 hover:bg-gold-500/5 text-[10px] font-bold uppercase tracking-wider rounded"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-[10px] text-ivory/55 tracking-wide">Unlock special offers and checkouts</p>
                  <Link
                    href="/account"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full py-3 px-4 bg-gradient-to-r from-gold-600 to-gold-500 text-charcoal text-xs font-bold uppercase tracking-widest rounded shadow-md"
                  >
                    Log In / Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
