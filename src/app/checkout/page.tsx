"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import MobileStickyNav from "@/components/MobileStickyNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { ShieldCheck, Lock, CreditCard, ChevronRight, Check } from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartSubtotal, cartDiscount, cartDeliveryCharge, cartTotal, activeCoupon, clearCart, user } = useApp();

  // Redirect if cart is empty
  useEffect(() => {
    if (cart.length === 0) {
      router.push("/cart");
    }
  }, [cart, router]);

  // Form Fields
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [email, setEmail] = useState(user?.email || "");
  const [street, setStreet] = useState(user?.address?.street || "");
  const [landmark, setLandmark] = useState(user?.address?.landmark || "");
  const [city, setCity] = useState(user?.address?.city || "");
  const [state, setState] = useState(user?.address?.state || "");
  const [pinCode, setPinCode] = useState(user?.address?.pinCode || "");
  const [country, setCountry] = useState("India");

  const [paymentMethod, setPaymentMethod] = useState("UPI"); // UPI, Card, NetBanking, COD
  const [submitting, setSubmitting] = useState(false);

  // Razorpay simulator modal state
  const [showRazorpay, setShowRazorpay] = useState(false);
  const [razorpayStep, setRazorpayStep] = useState("method"); // method, upi_select, upi_verify, success
  const [upiId, setUpiId] = useState("");
  const [paymentError, setPaymentError] = useState("");

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email || !street || !city || !state || !pinCode) {
      alert("Please fill in all required fields.");
      return;
    }

    if (paymentMethod === "COD") {
      // Cash on Delivery - Skip payment modal, submit order directly as Pending
      submitOrder("Pending");
    } else {
      // Online payment - Open Razorpay Checkout Modal
      setShowRazorpay(true);
      setRazorpayStep("method");
      setPaymentError("");
    }
  };

  const submitOrder = async (paymentStatus: "Pending" | "Paid") => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerDetails: { name, phone, email },
          shippingAddress: { street, landmark, city, state, pinCode, country },
          items: cart.map((item) => ({
            id: item.id,
            name: item.name,
            quantity: item.quantity,
          })),
          discountCode: activeCoupon?.code || null,
          paymentMethod,
          paymentStatus,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        // Clear global cart
        clearCart();
        // Route to order confirmation page
        router.push(`/order-confirmation/${data.order.id}`);
      } else {
        const err = await res.json();
        alert(err.error || "Failed to create order. Please try again.");
      }
    } catch (e) {
      console.error(e);
      alert("Something went wrong. Please check your internet connection.");
    } finally {
      setSubmitting(false);
    }
  };

  const simulateUpiPayment = () => {
    if (!upiId.includes("@")) {
      setPaymentError("Please enter a valid UPI ID (e.g. name@okhdfcbank)");
      return;
    }
    setRazorpayStep("upi_verify");
    setPaymentError("");
    
    // Simulate payment processing / Google Pay verification
    setTimeout(() => {
      setRazorpayStep("success");
      // Record payment success in DB
      setTimeout(() => {
        setShowRazorpay(false);
        submitOrder("Paid");
      }, 1500);
    }, 2500);
  };

  if (cart.length === 0) return null;

  return (
    <div className="min-h-screen flex flex-col bg-obsidian pb-16 md:pb-0">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-1">
        <h1 className="font-serif text-3xl font-bold text-gold-400 uppercase tracking-wider mb-8">
          Secure Checkout
        </h1>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Column 1 & 2: Forms (Left) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* 1. Customer Details */}
            <div className="bg-charcoal border border-gold-500/10 rounded-xl p-5 sm:p-6 shadow-md space-y-4">
              <h2 className="font-serif font-bold text-lg text-gold-400 border-b border-gold-500/10 pb-2">
                1. Customer Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-ivory/60 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-xs border border-gold-500/15 rounded px-3.5 py-2.5 bg-obsidian text-ivory placeholder-ivory/20 focus:outline-none focus:border-gold-500"
                    placeholder="e.g. Priya Sharma"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-ivory/60 mb-1.5">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full text-xs border border-gold-500/15 rounded px-3.5 py-2.5 bg-obsidian text-ivory placeholder-ivory/20 focus:outline-none focus:border-gold-500 font-mono tracking-wider"
                    placeholder="e.g. 9876543210 (For order updates)"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-ivory/60 mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs border border-gold-500/15 rounded px-3.5 py-2.5 bg-obsidian text-ivory placeholder-ivory/20 focus:outline-none focus:border-gold-500"
                    placeholder="e.g. priya@gmail.com (For invoice receipt)"
                  />
                </div>
              </div>
            </div>

            {/* 2. Delivery Address */}
            <div className="bg-charcoal border border-gold-500/10 rounded-xl p-5 sm:p-6 shadow-md space-y-4">
              <h2 className="font-serif font-bold text-lg text-gold-400 border-b border-gold-500/10 pb-2">
                2. Shipping Address
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-ivory/60 mb-1.5">Flat / House No. / Street Address *</label>
                  <input
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className="w-full text-xs border border-gold-500/15 rounded px-3.5 py-2.5 bg-obsidian text-ivory placeholder-ivory/20 focus:outline-none focus:border-gold-500"
                    placeholder="e.g. Flat 402, Royal Residency, MG Road"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-ivory/60 mb-1.5">Landmark (Optional)</label>
                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    className="w-full text-xs border border-gold-500/15 rounded px-3.5 py-2.5 bg-obsidian text-ivory placeholder-ivory/20 focus:outline-none focus:border-gold-500"
                    placeholder="e.g. Near City Mall"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-ivory/60 mb-1.5">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full text-xs border border-gold-500/15 rounded px-3.5 py-2.5 bg-obsidian text-ivory placeholder-ivory/20 focus:outline-none focus:border-gold-500"
                    placeholder="e.g. Mumbai"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-ivory/60 mb-1.5">State *</label>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full text-xs border border-gold-500/15 rounded px-3.5 py-2.5 bg-obsidian text-ivory placeholder-ivory/20 focus:outline-none focus:border-gold-500"
                    placeholder="e.g. Maharashtra"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-ivory/60 mb-1.5">PIN Code (6 digits) *</label>
                  <input
                    type="text"
                    maxLength={6}
                    required
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value)}
                    className="w-full text-xs border border-gold-500/15 rounded px-3.5 py-2.5 bg-obsidian text-ivory placeholder-ivory/20 focus:outline-none focus:border-gold-500 font-mono tracking-widest"
                    placeholder="e.g. 400001"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-ivory/60 mb-1.5">Country</label>
                  <input
                    type="text"
                    disabled
                    value={country}
                    className="w-full text-xs border border-gold-500/15 rounded px-3.5 py-2.5 bg-obsidian cursor-not-allowed font-medium text-ivory/30"
                  />
                </div>
              </div>
            </div>

            {/* 3. Payment Methods */}
            <div className="bg-charcoal border border-gold-500/10 rounded-xl p-5 sm:p-6 shadow-md space-y-4">
              <h2 className="font-serif font-bold text-lg text-gold-400 border-b border-gold-500/10 pb-2">
                3. Choose Payment Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                
                {/* UPI / GPay */}
                <label className={`flex items-center gap-3.5 p-4 border rounded-xl cursor-pointer hover:bg-gold-500/5 transition-colors ${
                  paymentMethod === "UPI" ? "border-gold-500/40 bg-gold-500/10 ring-2 ring-gold-500/10" : "border-gold-500/15 bg-obsidian"
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    value="UPI"
                    checked={paymentMethod === "UPI"}
                    onChange={() => setPaymentMethod("UPI")}
                    className="accent-gold-500 w-4 h-4 shrink-0"
                  />
                  <div>
                    <span className="text-sm font-bold text-ivory block">UPI / Google Pay / PhonePe</span>
                    <span className="text-[10px] text-ivory/50">Instant automated secure verification</span>
                  </div>
                </label>

                {/* Cards */}
                <label className={`flex items-center gap-3.5 p-4 border rounded-xl cursor-pointer hover:bg-gold-500/5 transition-colors ${
                  paymentMethod === "Card" ? "border-gold-500/40 bg-gold-500/10 ring-2 ring-gold-500/10" : "border-gold-500/15 bg-obsidian"
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    value="Card"
                    checked={paymentMethod === "Card"}
                    onChange={() => setPaymentMethod("Card")}
                    className="accent-gold-500 w-4 h-4 shrink-0"
                  />
                  <div>
                    <span className="text-sm font-bold text-ivory block">Debit / Credit Card</span>
                    <span className="text-[10px] text-ivory/50">Visa, Mastercard, RuPay cards supported</span>
                  </div>
                </label>

                {/* Net Banking */}
                <label className={`flex items-center gap-3.5 p-4 border rounded-xl cursor-pointer hover:bg-gold-500/5 transition-colors ${
                  paymentMethod === "NetBanking" ? "border-gold-500/40 bg-gold-500/10 ring-2 ring-gold-500/10" : "border-gold-500/15 bg-obsidian"
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    value="NetBanking"
                    checked={paymentMethod === "NetBanking"}
                    onChange={() => setPaymentMethod("NetBanking")}
                    className="accent-gold-500 w-4 h-4 shrink-0"
                  />
                  <div>
                    <span className="text-sm font-bold text-ivory block">Net Banking / Wallets</span>
                    <span className="text-[10px] text-ivory/50">All major Indian banks and wallets</span>
                  </div>
                </label>

                {/* Cash on Delivery */}
                <label className={`flex items-center gap-3.5 p-4 border rounded-xl cursor-pointer hover:bg-gold-500/5 transition-colors ${
                  paymentMethod === "COD" ? "border-gold-500/40 bg-gold-500/10 ring-2 ring-gold-500/10" : "border-gold-500/15 bg-obsidian"
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    value="COD"
                    checked={paymentMethod === "COD"}
                    onChange={() => setPaymentMethod("COD")}
                    className="accent-gold-500 w-4 h-4 shrink-0"
                  />
                  <div>
                    <span className="text-sm font-bold text-ivory block">Cash on Delivery (COD)</span>
                    <span className="text-[10px] text-ivory/50">Pay in cash when order is delivered</span>
                  </div>
                </label>

              </div>
            </div>

          </div>

          {/* Column 3: Order Summary (Right) */}
          <div className="space-y-6">
            <div className="border border-gold-500/10 rounded-xl bg-charcoal p-6 shadow-md space-y-5">
              <h2 className="font-serif font-bold text-lg text-ivory border-b border-gold-500/10 pb-3">
                Order Summary
              </h2>

              {/* Items List snippet */}
              <div className="divide-y divide-gold-500/10 max-h-56 overflow-y-auto pr-1">
                {cart.map((item) => {
                  const price = item.salePrice !== null ? item.salePrice : item.price;
                  return (
                    <div key={item.id} className="py-3.5 flex items-center justify-between text-xs gap-3">
                      <div className="min-w-0">
                        <span className="font-semibold text-ivory block truncate">{item.name}</span>
                        <span className="text-[10px] text-ivory/40">Qty: {item.quantity}</span>
                      </div>
                      <span className="font-serif font-bold text-gold-400 shrink-0">
                        ₹{price * item.quantity}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Cost specs */}
              <div className="border-t border-gold-500/10 pt-4 space-y-2.5 text-xs text-ivory/60">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{cartSubtotal}</span>
                </div>
                {cartDiscount > 0 && (
                  <div className="flex justify-between text-green-400 font-bold">
                    <span>Discount Coupon</span>
                    <span>-₹{cartDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span>{cartDeliveryCharge === 0 ? "FREE" : `₹${cartDeliveryCharge}`}</span>
                </div>
              </div>

              {/* Grand Total */}
              <div className="border-t border-gold-500/10 pt-4 flex justify-between items-end">
                <span className="font-serif font-semibold text-ivory text-sm uppercase tracking-wider">Amount Payable</span>
                <span className="font-serif font-bold text-2xl text-gold-400">₹{cartTotal}</span>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 gold-gradient text-charcoal font-bold text-xs uppercase tracking-widest rounded shadow-md flex items-center justify-center gap-1.5 hover:opacity-95 transition-opacity"
              >
                {submitting
                  ? "Processing Order..."
                  : paymentMethod === "COD"
                  ? "Confirm Order (COD)"
                  : `Proceed to Pay ₹${cartTotal}`}
              </button>

              <div className="flex items-center gap-2 justify-center text-[9px] text-ivory/30 tracking-wide uppercase font-bold">
                <Lock className="w-3.5 h-3.5 text-gold-500" />
                <span>Encrypted, Order-Linked Payment Gateways</span>
              </div>
            </div>
          </div>
        </form>
      </main>

      {/* RAZORPAY UPI GATEWAY SIMULATOR MODAL */}
      {showRazorpay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div onClick={() => !submitting && setShowRazorpay(false)} className="fixed inset-0 bg-black/80" />

          {/* Checkout Frame Panel */}
          <div className="relative w-full max-w-sm bg-[#121110] text-ivory rounded-xl shadow-2xl overflow-hidden z-10 font-sans border border-gold-500/15">
            
            {/* Header info */}
            <div className="bg-charcoal px-5 py-4 border-b border-gold-500/10 flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center text-charcoal font-serif font-bold text-sm">
                  PJ
                </div>
                <div>
                  <h4 className="text-xs font-bold tracking-wider text-ivory">Payel Jewel</h4>
                  <span className="text-[10px] text-ivory/40">Order ID: #{Math.floor(100000 + Math.random() * 900000)}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[9px] text-ivory/40 block uppercase tracking-wider">Amount</span>
                <span className="text-sm font-bold text-gold-400">₹{cartTotal}</span>
              </div>
            </div>

            {/* Content Switcher */}
            <div className="p-6 min-h-[260px] flex flex-col justify-between">
              
              {/* Step 1: Select payment network option */}
              {razorpayStep === "method" && (
                <div className="space-y-4">
                  <h5 className="text-[10px] uppercase tracking-widest text-gold-400/80 font-bold mb-3">
                    Razorpay Secure Checkout
                  </h5>
                  <button
                    type="button"
                    onClick={() => setRazorpayStep("upi_select")}
                    className="w-full flex items-center justify-between p-3.5 bg-obsidian hover:bg-gold-500/5 border border-gold-500/10 hover:border-gold-500/35 rounded-lg transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-gold-500/10 flex items-center justify-center text-gold-400 font-bold">
                        ⚡
                      </div>
                      <div className="text-left">
                        <span className="text-xs font-bold block text-ivory group-hover:text-gold-400 transition-colors">UPI / Google Pay</span>
                        <span className="text-[9px] text-ivory/40">Pay using Google Pay, PhonePe, BHIM</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gold-500/40 group-hover:text-gold-400" />
                  </button>

                  <button
                    type="button"
                    onClick={() => alert("Card payment simulated - please select UPI/Google Pay for automated testing.")}
                    className="w-full flex items-center justify-between p-3.5 bg-obsidian border border-gold-500/5 rounded-lg transition-colors opacity-40 cursor-not-allowed"
                  >
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-6 h-6 text-gold-400/50" />
                      <div className="text-left">
                        <span className="text-xs font-bold block text-ivory/50">Cards (Visa/Mastercard)</span>
                        <span className="text-[9px] text-ivory/30">Pay using credit or debit cards</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gold-500/20" />
                  </button>
                </div>
              )}

              {/* Step 2: UPI Input details */}
              {razorpayStep === "upi_select" && (
                <div className="space-y-4">
                  <h5 className="text-xs font-bold text-ivory/80 mb-2">
                    Enter your UPI Address or GPay handle
                  </h5>
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="e.g. mobileNumber@okaxis or name@gpay"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full bg-obsidian border border-gold-500/15 rounded px-3.5 py-3 text-xs text-ivory placeholder-ivory/20 focus:outline-none focus:border-gold-500"
                    />
                    <p className="text-[9px] text-ivory/40 leading-relaxed">
                      💡 Tip: Use <code className="text-green-400 bg-gold-950/20 px-1 py-0.5 rounded font-mono font-bold">success@upi</code> or any address containing "@" to verify.
                    </p>
                    {paymentError && (
                      <p className="text-[10px] text-rose-400 font-semibold">{paymentError}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={simulateUpiPayment}
                    className="w-full py-3.5 gold-gradient text-charcoal font-bold text-xs rounded shadow-md transition-colors uppercase tracking-widest"
                  >
                    Verify & Pay ₹{cartTotal}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRazorpayStep("method")}
                    className="w-full text-center text-[9px] text-ivory/40 hover:text-gold-400 uppercase tracking-wider font-bold pt-1.5"
                  >
                    Back to options
                  </button>
                </div>
              )}

              {/* Step 3: Verification loading state */}
              {razorpayStep === "upi_verify" && (
                <div className="flex-1 flex flex-col items-center justify-center py-6 text-center space-y-4">
                  <div className="relative">
                    {/* Spin loader */}
                    <div className="w-14 h-14 rounded-full border-4 border-gold-500/10 border-t-gold-500 animate-spin" />
                    <span className="absolute inset-0 flex items-center justify-center font-bold text-[8px] tracking-widest text-gold-400 uppercase">
                      GPAY
                    </span>
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-gold-400 uppercase tracking-wider">Awaiting UPI Authorization</h5>
                    <p className="text-[10px] text-ivory/50 mt-1.5 max-w-[240px] mx-auto leading-relaxed">
                      Please open your Google Pay or mobile UPI app, check notifications, and approve the request from Payel Jewel.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 4: Success confirmation */}
              {razorpayStep === "success" && (
                <div className="flex-1 flex flex-col items-center justify-center py-6 text-center space-y-4 animate-scale-up">
                  <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500 flex items-center justify-center text-green-400 text-2xl shadow-lg">
                    <Check className="w-7 h-7 stroke-[3]" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-green-400 uppercase tracking-wider">Payment Verified Successfully!</h5>
                    <p className="text-[10px] text-ivory/40 mt-1">
                      Generating order invoice and receipts...
                    </p>
                  </div>
                </div>
              )}

              {/* Footer secure certification badges */}
              <div className="border-t border-gold-500/10 pt-3 flex justify-between items-center text-[8px] text-ivory/30 uppercase tracking-wider font-bold">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-400" /> Secured by Razorpay
                </span>
                <span>PCI-DSS Compliant</span>
              </div>

            </div>

          </div>
        </div>
      )}

      <Footer />

      <SearchBar />
      
      <WhatsAppFloat />
      <MobileStickyNav />
    </div>
  );
}
