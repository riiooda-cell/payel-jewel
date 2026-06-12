"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DollarSign, ShoppingCart, Clock, Users, ArrowRight, TrendingUp } from "lucide-react";

interface SummaryData {
  totalOrders: number;
  totalRevenue: number;
  pendingOrdersCount: number;
  totalProducts: number;
  totalCustomers: number;
  chartData: Array<{ name: string; revenue: number }>;
}

interface Order {
  id: string;
  customerDetails: { name: string };
  createdAt: string;
  totalAmount: number;
  paymentStatus: string;
  orderStatus: string;
}

export default function AdminDashboardOverview() {
  const [summary, setSummary] = useState<SummaryData | null>(null);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await fetch("/api/admin/analytics");
        if (res.ok) {
          const data = await res.json();
          setSummary(data.analytics);
        }

        const ordersRes = await fetch("/api/orders");
        if (ordersRes.ok) {
          const ordersData = await ordersRes.json();
          setRecentOrders(ordersData.orders.slice(0, 5)); // top 5 recent orders
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading || !summary) {
    return <div className="animate-pulse space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => <div key={i} className="h-24 bg-cream/35 border rounded" />)}
      </div>
      <div className="h-64 bg-cream/35 border rounded" />
    </div>;
  }

  // Calculate highest revenue in chart to scale relative heights
  const maxRev = Math.max(...summary.chartData.map((d) => d.revenue), 1000);

  return (
    <div className="space-y-8 animate-fade-in text-ivory">
      
      {/* Page Header */}
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold gold-text tracking-wide">
          Dashboard Overview
        </h1>
        <p className="text-xs text-ivory/50">Real-time stats and metrics for Payel Jewel store.</p>
      </div>

      {/* Analytics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Revenue */}
        <div className="bg-charcoal border border-gold-500/10 rounded-xl p-5 shadow-lg flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-gold-300/60 tracking-wider block">Total Revenue</span>
            <span className="font-serif font-bold text-2xl text-gold-400">₹{summary.totalRevenue.toLocaleString()}</span>
          </div>
          <div className="p-3 bg-gold-500/10 text-gold-400 rounded-lg border border-gold-500/20">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-charcoal border border-gold-500/10 rounded-xl p-5 shadow-lg flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-gold-300/60 tracking-wider block">Total Orders</span>
            <span className="font-serif font-bold text-2xl text-gold-400">{summary.totalOrders}</span>
          </div>
          <div className="p-3 bg-gold-500/10 text-gold-400 rounded-lg border border-gold-500/20">
            <ShoppingCart className="w-5 h-5" />
          </div>
        </div>

        {/* Pending Orders */}
        <div className="bg-charcoal border border-gold-500/10 rounded-xl p-5 shadow-lg flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-gold-300/60 tracking-wider block">Pending Shipments</span>
            <span className="font-serif font-bold text-2xl text-gold-400">{summary.pendingOrdersCount}</span>
          </div>
          <div className="p-3 bg-amber-950/40 text-amber-400 rounded-lg border border-amber-900/30">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        {/* Total Customers */}
        <div className="bg-charcoal border border-gold-500/10 rounded-xl p-5 shadow-lg flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-gold-300/60 tracking-wider block">Registered Users</span>
            <span className="font-serif font-bold text-2xl text-gold-400">{summary.totalCustomers}</span>
          </div>
          <div className="p-3 bg-gold-500/10 text-gold-400 rounded-lg border border-gold-500/20">
            <Users className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-charcoal border border-gold-500/10 rounded-xl p-5 sm:p-6 shadow-lg space-y-6">
        <h3 className="font-serif font-bold text-base text-gold-300 border-b border-gold-500/10 pb-2 flex items-center gap-1.5">
          <TrendingUp className="w-4.5 h-4.5 text-gold-400" /> 7-Day Revenue Trend
        </h3>

        {/* Dynamic bar charts */}
        <div className="h-64 flex items-end justify-around gap-2 pt-6 pb-2 border-b border-gold-500/10">
          {summary.chartData.map((day) => {
            const pct = (day.revenue / maxRev) * 100;
            return (
              <div key={day.name} className="flex-1 flex flex-col items-center group max-w-[50px]">
                {/* Hover bubble */}
                <span className="text-[9px] font-bold text-gold-400 bg-obsidian border border-gold-500/25 rounded px-1.5 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity mb-2">
                  ₹{day.revenue}
                </span>
                {/* Bar */}
                <div
                  className="w-full gold-gradient rounded-t hover:brightness-110 transition-all duration-300 shadow-lg"
                  style={{ height: `${Math.max(pct, 5)}%`, minHeight: "6px" }}
                />
                <span className="text-[10px] text-gold-300/60 font-bold mt-2">{day.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Orders table */}
      <div className="bg-charcoal border border-gold-500/10 rounded-xl p-5 sm:p-6 shadow-lg space-y-4">
        <div className="flex justify-between items-center border-b border-gold-500/10 pb-3">
          <h3 className="font-serif font-bold text-base text-gold-300">Recent Customer Orders</h3>
          <Link
            href="/admin/orders"
            className="text-xs font-semibold text-gold-400 hover:text-gold-300 flex items-center gap-0.5"
          >
            Manage Orders <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <p className="text-xs text-ivory/40 text-center py-6">No orders found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="text-gold-400 uppercase tracking-wider text-[9px] font-bold border-b border-gold-500/10">
                  <th className="py-2.5 px-2">Order ID</th>
                  <th className="py-2.5 px-2">Customer</th>
                  <th className="py-2.5 px-2">Total Amount</th>
                  <th className="py-2.5 px-2">Payment</th>
                  <th className="py-2.5 px-2">Shipping</th>
                  <th className="py-2.5 px-2 text-right">Date Placed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold-500/5">
                {recentOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-gold-500/5 transition-colors">
                    <td className="py-3 px-2 font-bold font-mono">#{ord.id}</td>
                    <td className="py-3 px-2 text-ivory/80">{ord.customerDetails.name}</td>
                    <td className="py-3 px-2 font-serif font-bold text-gold-400">₹{ord.totalAmount}</td>
                    <td className="py-3 px-2">
                      <span className={`py-0.5 px-2 rounded-full text-[9px] font-bold uppercase ${
                        ord.paymentStatus === "Paid" 
                          ? "bg-green-950/30 text-green-400 border border-green-900/30" 
                          : "bg-amber-950/30 text-amber-400 border border-amber-900/30"
                      }`}>{ord.paymentStatus}</span>
                    </td>
                    <td className="py-3 px-2 font-semibold text-gold-500 uppercase tracking-wide text-[9px]">{ord.orderStatus}</td>
                    <td className="py-3 px-2 text-right text-ivory/50">
                      {new Date(ord.createdAt).toLocaleDateString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
