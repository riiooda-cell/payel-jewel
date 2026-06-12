"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import MobileStickyNav from "@/components/MobileStickyNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { CheckCircle, Truck, Calendar, MapPin, ArrowRight, ShoppingBag } from "lucide-react";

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
    sku: string;
    price: number;
    salePrice: number | null;
    image: string;
    quantity: number;
  }>;
  subtotal: number;
  discountAmount: number;
  deliveryCharge: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: "Pending" | "Paid";
  createdAt: string;
}

export default function OrderConfirmationPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrderDetails = async () => {
      try {
        const res = await fetch(`/api/orders/${id}`);
        if (res.ok) {
          const data = await res.json();
          setOrder(data.order);
        }
      } catch (err) {
        console.error("Failed to load order confirmation details", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchOrderDetails();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center font-serif text-gold-400 text-lg">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
          <span>Loading Payel Jewel order summary...</span>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-obsidian flex flex-col justify-between text-ivory">
        <Header />
        <div className="text-center py-24 px-4 bg-charcoal border border-gold-500/10 rounded-2xl max-w-md mx-auto shadow-2xl my-12 p-8">
          <h2 className="font-serif text-2xl font-bold text-gold-300">Order Not Found</h2>
          <p className="text-xs text-ivory/50 mt-2">We couldn't retrieve the specified order details.</p>
          <button
            onClick={() => router.push("/shop")}
            className="mt-6 py-2.5 px-6 gold-gradient text-obsidian rounded-md font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer"
          >
            Go to Shop
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  // Calculate estimated delivery date: 4 days from creation
  const orderDate = new Date(order.createdAt);
  const estDelivery = new Date(orderDate);
  estDelivery.setDate(orderDate.getDate() + 4);
  const estDeliveryStr = estDelivery.toLocaleDateString("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-ivory pb-16 md:pb-0">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 w-full flex-1">
        
        {/* Success Card Header */}
        <div className="bg-charcoal border border-gold-500/10 rounded-2xl p-8 text-center space-y-4 shadow-2xl flex flex-col items-center animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-green-950/20 flex items-center justify-center text-green-400 border border-green-900/30">
            <CheckCircle className="w-10 h-10" />
          </div>
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-gold-450">
              Payment {order.paymentStatus === "Paid" ? "Successful" : "Pending COD Confirmation"}
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold gold-text">
              Thank You for Your Order!
            </h1>
            <p className="text-xs sm:text-sm text-ivory/65 max-w-md mx-auto">
              Your order <strong className="text-gold-300 font-semibold font-mono">#{order.id}</strong> has been logged. An invoice receipt has been dispatched to <span className="font-medium text-gold-300">{order.customerDetails.email}</span>.
            </p>
          </div>
        </div>

        {/* Details Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
          
          {/* Box 1: Shipment details */}
          <div className="border border-gold-500/10 bg-charcoal rounded-xl p-5.5 space-y-4 shadow-lg">
            <h3 className="font-serif font-bold text-base text-gold-300 border-b border-gold-500/10 pb-2 flex items-center gap-1.5">
              <Truck className="w-4.5 h-4.5" /> Shipping & Dispatch
            </h3>
            
            <div className="space-y-3.5 text-xs">
              <div className="flex items-start gap-2.5">
                <Calendar className="w-4.5 h-4.5 text-gold-500 shrink-0" />
                <div>
                  <span className="font-semibold text-gold-300 block">Estimated Delivery</span>
                  <span className="text-ivory/70 mt-0.5 block">{estDeliveryStr}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4.5 h-4.5 text-gold-500 shrink-0" />
                <div>
                  <span className="font-semibold text-gold-300 block">Delivery Address</span>
                  <span className="text-ivory/70 mt-0.5 block leading-relaxed">
                    {order.customerDetails.name} <br />
                    {order.shippingAddress.street} <br />
                    {order.shippingAddress.landmark && `${order.shippingAddress.landmark}, `}
                    {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pinCode}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Box 2: Order Summary Invoice details */}
          <div className="border border-gold-500/10 bg-charcoal rounded-xl p-5.5 space-y-4 shadow-lg flex flex-col justify-between">
            <div>
              <h3 className="font-serif font-bold text-base text-gold-300 border-b border-gold-500/10 pb-2 flex items-center gap-1.5">
                <ShoppingBag className="w-4.5 h-4.5" /> Order Summary
              </h3>
              
              <div className="divide-y divide-gold-500/5 max-h-40 overflow-y-auto pr-1 text-xs">
                {order.items.map((item) => (
                  <div key={item.id} className="py-2.5 flex justify-between items-center gap-3">
                    <span className="text-ivory/80 truncate font-medium">{item.name} (x{item.quantity})</span>
                    <span className="font-serif font-semibold text-gold-400">
                      ₹{(item.salePrice !== null ? item.salePrice : item.price) * item.quantity}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-gold-500/10 pt-4 space-y-2 text-xs text-ivory/70">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{order.subtotal}</span>
              </div>
              {order.discountAmount > 0 && (
                <div className="flex justify-between text-green-400 font-medium">
                  <span>Coupon Discount</span>
                  <span>-₹{order.discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery Charge</span>
                <span>{order.deliveryCharge === 0 ? "FREE" : `₹${order.deliveryCharge}`}</span>
              </div>
              <div className="border-t border-gold-500/10 pt-2 flex justify-between items-end text-sm">
                <span className="font-serif font-semibold text-gold-300">Total Amount Paid</span>
                <span className="font-serif font-bold text-base text-gold-400">₹{order.totalAmount}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Call to Actions CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 mt-10 justify-center">
          <Link
            href={`/track-order?id=${order.id}&contact=${order.customerDetails.phone}`}
            className="py-3 px-8 gold-gradient text-obsidian font-bold text-xs rounded-md shadow-md flex items-center justify-center gap-1.5 hover:brightness-110 active:brightness-95 uppercase tracking-wider transition-all cursor-pointer"
          >
            Track Order Progress
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/shop"
            className="py-3 px-8 border border-gold-500/20 text-gold-400 hover:bg-gold-500/5 font-bold text-xs rounded-md flex items-center justify-center uppercase tracking-wider transition-all cursor-pointer"
          >
            Continue Shopping
          </Link>
        </div>

      </main>

      <Footer />

      <SearchBar />
      
      <WhatsAppFloat />
      <MobileStickyNav />
    </div>
  );
}
