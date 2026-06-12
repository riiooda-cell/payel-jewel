"use client";

import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ArrowLeft } from "lucide-react";
import { useApp } from "@/context/AppContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import CartDrawer from "@/components/CartDrawer";
import MobileStickyNav from "@/components/MobileStickyNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { useState } from "react";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    cartDiscount,
    cartDeliveryCharge,
    cartTotal,
    applyCoupon,
    removeCoupon,
    activeCoupon,
    couponError,
  } = useApp();

  const [couponCode, setCouponCode] = useState("");

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim()) {
      const success = applyCoupon(couponCode);
      if (success) setCouponCode("");
    }
  };

  const freeShippingLimit = 999;
  const remainingForFreeShipping = freeShippingLimit - cartSubtotal;

  return (
    <div className="min-h-screen flex flex-col bg-obsidian pb-16 md:pb-0">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-1 flex flex-col bg-obsidian">
        <h1 className="font-serif text-3xl font-bold text-gold-400 uppercase tracking-wider mb-8">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center flex-1 py-16 text-center space-y-5 bg-charcoal/10 border border-gold-500/5 rounded-2xl">
            <div className="w-20 h-20 rounded-full bg-gold-950/20 border border-gold-500/10 flex items-center justify-center text-gold-400/40 shadow-inner">
              <ShoppingBag className="w-10 h-10" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-semibold text-ivory">Your cart is currently empty</h2>
              <p className="text-xs text-ivory/50 mt-1.5 max-w-sm mx-auto leading-relaxed">
                Explore our gold plated jhumkas, statement necklaces, and rings to add luxury to your jewelry box!
              </p>
            </div>
            <Link
              href="/shop"
              className="py-3.5 px-8 gold-gradient text-charcoal font-bold text-xs uppercase tracking-widest rounded shadow-md hover:opacity-95 transition-opacity"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Column 1: Items List (Left - takes 2 cols) */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Shipping Progress bar */}
              <div className="bg-[#151311] border border-gold-500/10 rounded-xl p-4.5">
                {cartSubtotal >= freeShippingLimit ? (
                  <p className="text-xs sm:text-sm font-bold text-green-400 uppercase tracking-wider text-center">
                    🎉 Outstanding! You qualify for <strong>FREE Shipping</strong>.
                  </p>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
                    <p className="text-ivory/70">
                      Spend <strong className="text-gold-400">₹{remainingForFreeShipping}</strong> more to enjoy <strong className="text-gold-400">FREE Shipping</strong>!
                    </p>
                    <Link
                      href="/shop"
                      className="text-gold-400 hover:text-gold-300 font-bold uppercase tracking-wider text-xs flex items-center gap-1 shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" /> Continue Adding Items
                    </Link>
                  </div>
                )}
              </div>

              {/* Items Card List */}
              <div className="border border-gold-500/10 rounded-xl overflow-hidden bg-charcoal shadow-md divide-y divide-gold-500/10">
                {cart.map((item) => {
                  const activePrice = item.salePrice !== null ? item.salePrice : item.price;
                  return (
                    <div key={item.id} className="p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between">
                      
                      {/* Product details and image */}
                      <div className="flex gap-4.5 items-center">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-18 h-22 object-cover rounded-lg bg-obsidian border border-gold-500/5 shrink-0"
                        />
                        <div className="space-y-1">
                          <Link
                            href={`/product/${item.slug}`}
                            className="font-serif font-bold text-base text-ivory hover:text-gold-400 transition-colors line-clamp-1"
                          >
                            {item.name}
                          </Link>
                          <p className="text-[10px] text-ivory/40 font-mono tracking-wider">
                            SKU: {item.sku}
                          </p>
                          <p className="text-xs text-ivory/70">
                            Unit Price: <span className="font-semibold text-gold-400">₹{activePrice}</span>
                          </p>
                        </div>
                      </div>

                      {/* Quantity & Delete & Total */}
                      <div className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-6 border-t border-gold-500/10 pt-4 sm:border-0 sm:pt-0">
                        {/* Selector */}
                        <div className="flex items-center border border-gold-500/15 rounded bg-obsidian shadow-inner">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 text-ivory/60 hover:text-gold-400 transition-colors"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-4 text-xs font-bold text-ivory">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 text-ivory/60 hover:text-gold-400 transition-colors"
                            disabled={item.quantity >= item.stockQuantity}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Total Price */}
                        <span className="font-serif font-bold text-base text-gold-400 w-20 text-right">
                          ₹{activePrice * item.quantity}
                        </span>

                        {/* Delete */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-ivory/30 hover:text-rose-400 transition-colors"
                          title="Remove product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                    </div>
                  );
                })}
              </div>

              {/* Continue Shopping button */}
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-400 hover:text-gold-300 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Continue Shopping
              </Link>
            </div>

            {/* Column 2: Cart Summary & Coupon (Right - takes 1 col) */}
            <div className="space-y-6">
              
              {/* Coupon block */}
              <div className="bg-charcoal border border-gold-500/10 rounded-xl p-5 space-y-4 shadow-md">
                <h3 className="text-xs uppercase font-bold tracking-widest text-gold-400">
                  Promo Coupons
                </h3>
                {activeCoupon ? (
                  <div className="flex items-center justify-between bg-gold-500/10 border border-gold-500/20 text-xs py-2.5 px-3.5 rounded-md">
                    <span className="text-gold-400 font-bold">
                      🎟️ Applied: {activeCoupon.code} (-₹{cartDiscount})
                    </span>
                    <button
                      onClick={removeCoupon}
                      className="font-bold text-rose-400 hover:text-rose-500 ml-2 uppercase text-[10px]"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApply} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="ENTER CODE (e.g. BRIDAL20)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 text-xs border border-gold-500/15 rounded bg-obsidian text-ivory placeholder-ivory/20 px-3.5 py-2.5 uppercase tracking-wider focus:outline-none focus:border-gold-500"
                    />
                    <button
                      type="submit"
                      className="bg-charcoal border border-gold-500/25 hover:border-gold-400 text-gold-400 text-xs font-bold px-4 rounded transition-colors uppercase tracking-wider"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponError && <p className="text-[11px] text-rose-400 font-semibold">{couponError}</p>}
                
                {/* Coupon Suggestions */}
                <div className="text-[10px] text-ivory/50 leading-relaxed space-y-1.5">
                  <p>💡 Tip: Use <strong className="text-gold-400">PAYELGOLD</strong> to get 10% off (min ₹499).</p>
                  <p>💡 Tip: Use <strong className="text-gold-400">WELCOME100</strong> to get flat ₹100 off (min ₹999).</p>
                </div>
              </div>

              {/* Order total card */}
              <div className="border border-gold-500/10 rounded-xl bg-charcoal p-6 shadow-md space-y-5">
                <h3 className="font-serif font-bold text-lg text-ivory border-b border-gold-500/10 pb-3">
                  Billing Summary
                </h3>

                <div className="space-y-2.5 text-xs text-ivory/60">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{cartSubtotal}</span>
                  </div>
                  {cartDiscount > 0 && (
                    <div className="flex justify-between text-green-400 font-bold">
                      <span>Coupon Discount</span>
                      <span>-₹{cartDiscount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Delivery Charges</span>
                    <span>{cartDeliveryCharge === 0 ? "FREE" : `₹${cartDeliveryCharge}`}</span>
                  </div>
                </div>

                <div className="border-t border-gold-500/10 pt-4 flex justify-between items-end">
                  <span className="font-serif font-semibold text-ivory text-sm uppercase tracking-wider">Total Payable</span>
                  <span className="font-serif font-bold text-2xl text-gold-400">₹{cartTotal}</span>
                </div>

                <Link
                  href="/checkout"
                  className="w-full py-3.5 gold-gradient text-charcoal font-bold text-xs uppercase tracking-widest rounded shadow-md flex items-center justify-center gap-1.5 hover:opacity-95 transition-opacity"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <p className="text-[9px] text-center text-ivory/30 pt-1 leading-relaxed tracking-wide">
                  🔒 Secure transaction via Google Pay, UPI, Cards, Net Banking, or Cash on Delivery.
                </p>
              </div>

            </div>

          </div>
        )}

      </main>

      <Footer />

      <CartDrawer />
      <SearchBar />
      
      <WhatsAppFloat />
      <MobileStickyNav />
    </div>
  );
}
