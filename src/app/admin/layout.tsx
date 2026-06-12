"use client";

import { useApp } from "@/context/AppContext";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, ShoppingBag, Receipt, Percent, ArrowLeft, LogOut, Lock, User as UserIcon } from "lucide-react";
import { useState } from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, login, logout, loadingAuth } = useApp();
  const pathname = usePathname();
  const router = useRouter();

  // Login credentials states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // Secure submit
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.user.role === "admin") {
          login("", data.user);
          router.refresh();
        } else {
          setError("Access denied. Customer accounts cannot enter the Admin Panel.");
          // Sign them out of cookie
          await fetch("/api/auth/logout", { method: "POST" });
        }
      } else {
        const err = await res.json();
        setError(err.error || "Invalid credentials.");
      }
    } catch (e) {
      setError("Connection error. Try again.");
    } finally {
      setLoggingIn(false);
    }
  };

  if (loadingAuth) {
    return (
      <div className="min-h-screen bg-charcoal text-cream flex items-center justify-center font-serif text-lg">
        Verifying administrator credentials...
      </div>
    );
  }

  // Security gate: show login screen if not logged in or not an admin
  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-charcoal flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#1c1a17]/40 border border-gold-600/20 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl glass-dark">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-maroon-900 border border-gold-500/35 flex items-center justify-center mx-auto text-gold-500 font-serif font-bold text-lg">
              PJ
            </div>
            <h1 className="font-serif text-2xl font-bold tracking-wide text-cream">Admin Gateway</h1>
            <p className="text-[11px] text-cream/50 uppercase tracking-widest font-semibold">Payel Jewel Portal</p>
          </div>

          {error && (
            <p className="text-xs text-red-400 bg-red-950/20 border border-red-900/35 p-3 rounded font-semibold">
              ⚠️ {error}
            </p>
          )}

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-cream/70 uppercase tracking-wider mb-1">Email *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full text-xs border border-cream/25 rounded-md px-3.5 py-2.5 bg-charcoal text-cream placeholder-cream/30 focus:outline-none focus:border-gold-500"
                placeholder="admin@payeljewel.com"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-cream/70 uppercase tracking-wider mb-1">Password *</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full text-xs border border-cream/25 rounded-md px-3.5 py-2.5 bg-charcoal text-cream placeholder-cream/30 focus:outline-none focus:border-gold-500"
                placeholder="admin123"
              />
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-3 bg-gold-500 hover:bg-gold-600 text-charcoal font-bold text-xs rounded-md shadow-md transition-colors uppercase tracking-widest flex items-center justify-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" />
              {loggingIn ? "Verifying..." : "Enter Dashboard"}
            </button>
          </form>

          <Link
            href="/"
            className="flex items-center gap-1 justify-center text-xs text-cream/55 hover:text-gold-500 transition-colors font-medium border-t border-cream/10 pt-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Storefront
          </Link>
        </div>
      </div>
    );
  }

  // Admin Links
  const sidebarLinks = [
    { name: "Overview", href: "/admin", icon: <LayoutDashboard className="w-4.5 h-4.5" /> },
    { name: "Manage Products", href: "/admin/products", icon: <ShoppingBag className="w-4.5 h-4.5" /> },
    { name: "Manage Orders", href: "/admin/orders", icon: <Receipt className="w-4.5 h-4.5" /> },
    { name: "Manage Coupons", href: "/admin/coupons", icon: <Percent className="w-4.5 h-4.5" /> },
  ];

  return (
    <div className="min-h-screen flex bg-obsidian text-ivory">
      {/* Sidebar Panel */}
      <aside className="w-64 bg-charcoal text-ivory border-r border-gold-500/10 hidden md:flex flex-col justify-between shrink-0">
        <div className="p-6 space-y-8">
          <Link href="/" className="flex flex-col group border-b border-gold-500/10 pb-5">
            <span className="font-serif text-xl font-bold tracking-wide gold-text">
              Payel Jewel
            </span>
            <span className="text-[8px] uppercase tracking-widest text-gold-400/50 font-bold mt-0.5">
              Admin Control Center
            </span>
          </Link>
 
          <nav className="flex flex-col gap-1.5">
            {sidebarLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center gap-3.5 py-2.5 px-4.5 rounded-lg text-xs font-bold tracking-wide transition-all ${
                    isActive
                      ? "gold-gradient text-obsidian shadow-md"
                      : "text-ivory/70 hover:bg-gold-500/5 hover:text-gold-300"
                  }`}
                >
                  {link.icon}
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>
 
        <div className="p-6 border-t border-gold-500/10 space-y-3.5 text-xs">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-ivory/70 hover:text-gold-450 font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Storefront View
          </Link>
          <button
            onClick={logout}
            className="flex items-center gap-1.5 text-red-400 hover:text-red-300 font-bold cursor-pointer transition-colors"
          >
            <LogOut className="w-4 h-4" /> Exit Session
          </button>
        </div>
      </aside>
 
      {/* Main Body */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar header */}
        <header className="h-16 border-b border-gold-500/10 bg-charcoal flex items-center justify-between px-6.5 shrink-0 text-ivory">
          <div className="flex items-center gap-3 md:hidden">
            <span className="font-serif text-base font-bold gold-text">PJ Control</span>
          </div>
          <div className="hidden md:block">
            <span className="text-xs text-ivory/50 font-semibold">Welcome, Administrator</span>
          </div>
 
          <div className="flex items-center gap-4 text-xs font-bold text-ivory/85">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-400 border border-gold-500/20 shadow-inner text-[10px]">
                AD
              </div>
              <span>Admin Profile</span>
            </div>
            {/* Mobile Exit */}
            <button onClick={logout} className="md:hidden text-red-400 flex items-center gap-0.5 cursor-pointer">
              <LogOut className="w-4.5 h-4.5" />
            </button>
          </div>
        </header>
 
        {/* Content Viewport */}
        <main className="flex-1 overflow-y-auto p-6 sm:p-8 bg-obsidian">
          <div className="md:hidden flex gap-2.5 overflow-x-auto pb-4 mb-4 border-b border-gold-500/10">
            {sidebarLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`py-2 px-4 rounded-md text-[10px] font-bold shrink-0 uppercase tracking-wide border transition-all ${
                  pathname === link.href
                    ? "gold-gradient text-obsidian border-gold-400"
                    : "border-gold-500/15 bg-charcoal text-ivory/80"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
