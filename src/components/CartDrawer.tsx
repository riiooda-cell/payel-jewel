"use client";

import Link from "next/link";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useState } from "react";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setCartOpen,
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

  if (!isCartOpen) return null;

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const freeShippingLimit = 999;
  const progressPercent = Math.min((cartSubtotal / freeShippingLimit) * 100, 100);
  const remainingForFreeShipping = freeShippingLimit - cartSubtotal;

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim()) {
      const success = applyCoupon(couponCode);
      if (success) setCouponCode("");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={() => setCartOpen(false)}
        className="fixed inset-0 bg-black/75 transition-opacity"
      />

      {/* Cart Panel */}
      <div className="relative flex flex-col w-full max-w-md bg-[#0b0a09] border-l border-gold-500/10 shadow-2xl h-full z-10">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gold-500/10 bg-[#151311]/20">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-gold-400" />
            <h2 className="text-lg font-serif font-bold text-ivory tracking-wide">
              Shopping Cart ({totalItems})
            </h2>
          </div>
          <button
            onClick={() => setCartOpen(false)}
            className="p-1.5 text-ivory/70 hover:text-gold-400 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content body */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4 py-12">
              <div className="w-16 h-16 rounded-full bg-gold-950/10 border border-gold-500/10 flex items-center justify-center text-gold-400/40">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-ivory">Your cart is empty</h3>
                <p className="text-xs text-ivory/50 mt-1.5 max-w-xs mx-auto">
                  Fill it with beautiful necklaces, earrings, and rings from our collections!
                </p>
              </div>
              <Link
                href="/shop"
                onClick={() => setCartOpen(false)}
                className="py-3 px-8 gold-gradient text-charcoal text-xs font-bold uppercase tracking-widest rounded transition-all hover:opacity-90"
              >
                Shop Now
              </Link>
            </div>
          ) : (
            <>
              {/* Free Shipping Alert banner */}
              <div className="bg-[#151311] border border-gold-500/10 rounded-xl p-4.5 space-y-3">
                {cartSubtotal >= freeShippingLimit ? (
                  <p className="text-xs font-bold text-green-400 text-center uppercase tracking-wider">
                    🎉 You qualify for FREE Shipping!
                  </p>
                ) : (
                  <>
                    <p className="text-xs text-ivory/70 text-center">
                      Add <strong className="text-gold-400">₹{remainingForFreeShipping}</strong> more to get <strong className="text-gold-400">FREE Shipping</strong>!
                    </p>
                    <div className="w-full bg-obsidian rounded-full h-1 border border-gold-500/5">
                      <div
                        className="gold-gradient h-1 rounded-full transition-all duration-500"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Items List */}
              <div className="divide-y divide-gold-500/10">
                {cart.map((item) => {
                  const activePrice = item.salePrice !== null ? item.salePrice : item.price;
                  return (
                    <div key={item.id} className="flex py-4.5 first:pt-0 last:pb-0 gap-4.5">
                      {/* Thumbnail */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-20 object-cover rounded-md bg-obsidian/30 border border-gold-500/10 shrink-0"
                      />

                      {/* Info details */}
                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div>
                          <div className="flex justify-between items-start gap-2.5">
                            <Link
                              href={`/product/${item.slug}`}
                              onClick={() => setCartOpen(false)}
                              className="font-semibold text-xs text-ivory hover:text-gold-400 transition-colors line-clamp-1"
                            >
                              {item.name}
                            </Link>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="p-1 text-ivory/30 hover:text-rose-400 transition-colors shrink-0"
                              title="Delete Item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="text-[9px] text-ivory/40 font-mono tracking-wider">
                            SKU: {item.sku}
                          </span>
                        </div>

                        {/* Qty selectors & Price footer */}
                        <div className="flex items-center justify-between mt-2.5">
                          <div className="flex items-center border border-gold-500/15 rounded bg-obsidian">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1.5 text-ivory/70 hover:text-gold-400 transition-colors"
                              disabled={item.quantity <= 1}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-bold text-ivory">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1.5 text-ivory/70 hover:text-gold-400 transition-colors"
                              disabled={item.quantity >= item.stockQuantity}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-serif font-bold text-sm text-gold-400">
                            ₹{activePrice * item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Footer Checkout Panel */}
        {cart.length > 0 && (
          <div className="border-t border-gold-500/10 bg-[#151311] p-6 space-y-4">
            {/* Promo Code Input */}
            {activeCoupon ? (
              <div className="flex items-center justify-between bg-gold-500/5 border border-gold-500/20 text-xs py-2 px-3 rounded-md">
                <span className="text-gold-400 font-bold">
                  🎟️ Applied Coupon: {activeCoupon.code} (-₹{cartDiscount})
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
                  placeholder="COUPON CODE (e.g. PAYELGOLD)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 text-xs border border-gold-500/15 rounded px-3.5 py-2.5 bg-obsidian text-ivory placeholder-ivory/30 uppercase tracking-widest focus:outline-none focus:border-gold-500"
                />
                <button
                  type="submit"
                  className="bg-gold-500/10 border border-gold-500/20 hover:bg-gold-500 hover:text-charcoal text-gold-400 hover:border-gold-500 text-xs font-bold px-4 rounded transition-colors uppercase tracking-wider"
                >
                  Apply
                </button>
              </form>
            )}
            {couponError && <p className="text-[10px] text-rose-400 font-semibold">{couponError}</p>}

            {/* Price Calculations summary */}
            <div className="space-y-2 border-b border-gold-500/10 pb-4 text-xs text-ivory/60">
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
                <span>Delivery Charge</span>
                <span>{cartDeliveryCharge === 0 ? "FREE" : `₹${cartDeliveryCharge}`}</span>
              </div>
            </div>

            {/* Total */}
            <div className="flex justify-between items-end pb-1.5">
              <span className="font-serif text-sm font-semibold text-ivory uppercase tracking-wider">Total Payable</span>
              <span className="font-serif font-bold text-2xl text-gold-400">₹{cartTotal}</span>
            </div>

            {/* CTAs */}
            <div className="grid grid-cols-1 gap-2.5 pt-2">
              <Link
                href="/checkout"
                onClick={() => setCartOpen(false)}
                className="w-full py-3.5 gold-gradient text-charcoal font-bold text-xs uppercase tracking-widest rounded shadow-md flex items-center justify-center gap-1.5 hover:opacity-95 transition-opacity"
              >
                Proceed to Secure Checkout
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/cart"
                onClick={() => setCartOpen(false)}
                className="w-full py-2.5 border border-gold-500/25 hover:bg-gold-500/5 text-gold-400 font-bold text-xs uppercase tracking-widest rounded flex items-center justify-center transition-all"
              >
                View Detailed Cart
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
