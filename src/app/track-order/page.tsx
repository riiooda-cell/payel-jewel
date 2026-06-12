"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import MobileStickyNav from "@/components/MobileStickyNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Search, MapPin, Calendar, Check, Circle } from "lucide-react";

interface TrackingEvent {
  status: string;
  description: string;
  timestamp: string;
}

interface Order {
  id: string;
  customerDetails: {
    name: string;
    phone: string;
    email: string;
  };
  shippingAddress: {
    street: string;
    landmark?: string;
    city: string;
    state: string;
    pinCode: string;
    country: string;
  };
  items: Array<{
    id: string;
    name: string;
    price: number;
    salePrice: number | null;
    quantity: number;
  }>;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  trackingHistory: TrackingEvent[];
  createdAt: string;
}

function TrackOrderContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Search parameters
  const [orderIdInput, setOrderIdInput] = useState(searchParams.get("id") || "");
  const [contactInput, setContactInput] = useState(searchParams.get("contact") || "");

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchTracking = async (id: string, contact: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/orders/${id}?contact=${encodeURIComponent(contact)}`);
      if (res.ok) {
        const data = await res.json();
        setOrder(data.order);
      } else {
        const err = await res.json();
        setError(err.error || "Order not found. Check details and try again.");
        setOrder(null);
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please check connection.");
      setOrder(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const id = searchParams.get("id");
    const contact = searchParams.get("contact");
    if (id && contact) {
      fetchTracking(id, contact);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderIdInput.trim() || !contactInput.trim()) {
      setError("Please fill in both fields");
      return;
    }
    // Update URL params
    router.push(`/track-order?id=${orderIdInput.toUpperCase().trim()}&contact=${encodeURIComponent(contactInput.trim())}`);
  };

  // Timeline steps definition
  const allStatuses = [
    { key: "Pending", label: "Order Placed", desc: "We have received your order." },
    { key: "Paid", label: "Payment Confirmed", desc: "Transaction authorized successfully." },
    { key: "Processing", label: "Processing", desc: "Design verification and selection check." },
    { key: "Packed", label: "Packed", desc: "Placed in a velvet-lined luxury gift case." },
    { key: "Shipped", label: "Shipped", desc: "Handed over to Bluedart Express." },
    { key: "Out for Delivery", label: "Out for Delivery", desc: "Package is with local courier hub." },
    { key: "Delivered", label: "Delivered", desc: "Successfully delivered. Enjoy your shine!" },
  ];

  // Est Delivery calculation
  const getEstDeliveryStr = (dateStr: string) => {
    const date = new Date(dateStr);
    date.setDate(date.getDate() + 4);
    return date.toLocaleDateString("en-IN", { weekday: "short", month: "short", day: "numeric" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-ivory pb-16 md:pb-0">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-1">
        <h1 className="font-serif text-3xl font-bold gold-text tracking-wide text-center mb-8">
          Track Your Order
        </h1>

        {/* Input Form card */}
        <div className="bg-charcoal border border-gold-500/10 rounded-2xl p-6.5 max-w-xl mx-auto shadow-2xl glass-dark mb-10">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gold-300 mb-1">Order ID *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. ORD-12345"
                  value={orderIdInput}
                  onChange={(e) => setOrderIdInput(e.target.value)}
                  className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/35 uppercase font-mono tracking-wider placeholder-ivory/25"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gold-300 mb-1">Email or Mobile *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. priya@gmail.com"
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/35 placeholder-ivory/25"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 gold-gradient text-obsidian hover:brightness-110 text-sm font-bold rounded-md shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase tracking-wider"
            >
              <Search className="w-4 h-4" />
              {loading ? "Searching..." : "Track Order Timeline"}
            </button>
          </form>
          {error && <p className="text-xs text-red-400 font-semibold text-center mt-3">{error}</p>}
        </div>

        {/* Tracking Output Details */}
        {order && (
          <div className="space-y-8 animate-fade-in">
            {/* Header info bar */}
            <div className="bg-charcoal border border-gold-500/10 rounded-xl p-5.5 shadow-lg grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <span className="text-gold-300/60 block uppercase tracking-wider text-[10px]">Order ID</span>
                <span className="font-bold text-ivory text-sm font-mono tracking-wide mt-1 block">#{order.id}</span>
              </div>
              <div>
                <span className="text-gold-300/60 block uppercase tracking-wider text-[10px]">Est. Delivery</span>
                <span className="font-bold text-gold-400 text-sm flex items-center gap-1 mt-1 font-serif">
                  <Calendar className="w-4 h-4 text-gold-500 shrink-0" />
                  {getEstDeliveryStr(order.createdAt)}
                </span>
              </div>
              <div>
                <span className="text-gold-300/60 block uppercase tracking-wider text-[10px]">Status</span>
                <span className="font-bold text-gold-500 uppercase tracking-wide text-[11px] mt-1 block">
                  {order.orderStatus}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Timeline Tree Column (Left - 2 Cols) */}
              <div className="md:col-span-2 border border-gold-500/10 bg-charcoal rounded-xl p-6.5 shadow-lg space-y-6">
                <h3 className="font-serif font-bold text-lg text-gold-305 border-b border-gold-500/10 pb-2">
                  Shipment Tracking Timeline
                </h3>

                {/* Vertical Timeline Tree */}
                <div className="relative border-l border-gold-500/15 ml-4 pl-7 space-y-7 pb-2.5">
                  {allStatuses.map((step, idx) => {
                    // Check if step exists in tracking history (i.e. completed)
                    const historyEvent = order.trackingHistory.find((h) => h.status.toLowerCase() === step.key.toLowerCase());
                    const isCompleted = !!historyEvent;
                    const isActive = order.orderStatus.toLowerCase() === step.key.toLowerCase();

                    return (
                      <div key={idx} className="relative group">
                        {/* Timeline Connector node bubble */}
                        <span className={`absolute -left-[37px] top-0.5 w-5 h-5 rounded-full flex items-center justify-center shadow-md border ${
                          isCompleted
                            ? "bg-gold-500 border-gold-400 text-obsidian"
                            : "bg-obsidian border-gold-500/15 text-ivory/20"
                        }`}>
                          {isCompleted ? (
                            <Check className="w-3 h-3 stroke-[3]" />
                          ) : (
                            <Circle className="w-2.5 h-2.5 fill-current opacity-25" />
                          )}
                        </span>

                        <div className="space-y-0.5">
                          <div className="flex justify-between items-center gap-2.5">
                            <h4 className={`text-sm font-bold tracking-wide transition-colors ${
                              isActive
                                ? "text-gold-450 text-base"
                                : isCompleted
                                ? "text-ivory"
                                : "text-ivory/35"
                            }`}>
                              {step.label}
                            </h4>
                            {isCompleted && (
                              <span className="text-[10px] text-ivory/40 font-mono">
                                {new Date(historyEvent.timestamp).toLocaleDateString("en-IN", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                              </span>
                            )}
                          </div>
                          <p className={`text-xs ${isCompleted ? "text-ivory/60" : "text-ivory/30"}`}>
                            {historyEvent?.description || step.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Delivery Address Column (Right - 1 Col) */}
              <div className="border border-gold-500/10 bg-charcoal rounded-xl p-5.5 shadow-lg space-y-5 h-fit text-xs">
                <h3 className="font-serif font-bold text-base text-gold-300 border-b border-gold-500/10 pb-2 flex items-center gap-1.5">
                  <MapPin className="w-4.5 h-4.5 text-gold-500 shrink-0" /> Shipping Destination
                </h3>
                <div className="space-y-3.5 leading-relaxed text-ivory/70">
                  <div>
                    <strong className="text-gold-300 block mb-0.5">Recipient:</strong>
                    <span>{order.customerDetails.name}</span>
                  </div>
                  <div>
                    <strong className="text-gold-300 block mb-0.5">Contact:</strong>
                    <span>{order.customerDetails.phone}</span>
                  </div>
                  <div>
                    <strong className="text-gold-300 block mb-0.5">Address:</strong>
                    <span>
                      {order.shippingAddress.street} <br />
                      {order.shippingAddress.landmark && `${order.shippingAddress.landmark}, `}
                      {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pinCode}
                    </span>
                  </div>
                  <div className="border-t border-gold-500/10 pt-3">
                    <strong className="text-gold-300 block mb-0.5">Payment Method:</strong>
                    <span className="uppercase tracking-wide font-mono text-gold-450">{order.paymentMethod}</span>
                  </div>
                </div>
              </div>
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

export default function TrackOrder() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-obsidian flex items-center justify-center font-serif text-gold-400 text-lg">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
        <span>Loading Payel Jewel Tracker...</span>
      </div>
    </div>}>
      <TrackOrderContent />
    </Suspense>
  );
}
