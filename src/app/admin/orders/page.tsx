"use client";

import { useEffect, useState } from "react";
import { Eye, Edit, X, RefreshCw, Calendar, MapPin, Phone, Mail, ShoppingBag } from "lucide-react";

interface Order {
  id: string;
  userId: string;
  customerDetails: { name: string; phone: string; email: string };
  shippingAddress: { street: string; landmark?: string; city: string; state: string; pinCode: string };
  items: Array<{ name: string; sku: string; price: number; quantity: number }>;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: "Pending" | "Paid";
  orderStatus: "Pending" | "Paid" | "Processing" | "Packed" | "Shipped" | "Out for Delivery" | "Delivered" | "Cancelled" | "Refunded";
  trackingHistory: Array<{ status: string; description: string; timestamp: string }>;
  createdAt: string;
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal Detail States
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isModalOpen, setModalOpen] = useState(false);

  // Status Change States
  const [newStatus, setNewStatus] = useState<Order["orderStatus"]>("Pending");
  const [statusComment, setStatusComment] = useState("");
  const [updating, setUpdating] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/orders");
      if (res.ok) {
        const data = await res.json();
        setOrders(data.orders);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleOpenDetail = (order: Order) => {
    setSelectedOrder(order);
    setNewStatus(order.orderStatus);
    setStatusComment("");
    setModalOpen(true);
  };

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;
    setUpdating(true);

    try {
      const res = await fetch(`/api/orders/${selectedOrder.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderStatus: newStatus,
          description: statusComment.trim() || undefined,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setSelectedOrder(data.order); // Update current modal view
        setStatusComment("");
        fetchOrders(); // Refresh background list
        alert(`Order #${selectedOrder.id} status updated to ${newStatus} successfully!`);
      } else {
        const err = await res.json();
        alert(err.error || "Failed to update order status.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to update status.");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in text-ivory">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-gold-500/10 pb-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold gold-text tracking-wide">
            Manage Orders
          </h1>
          <p className="text-xs text-ivory/50">Verify payments, control dispatch stages, and manage cancellations.</p>
        </div>
        <button
          onClick={fetchOrders}
          className="p-2 border border-gold-500/15 hover:bg-gold-500/5 rounded-md text-gold-400 cursor-pointer transition-colors"
          title="Refresh orders"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Grid List */}
      {loading ? (
        <div className="animate-pulse space-y-4">
          <div className="h-10 bg-gold-500/5 rounded" />
          <div className="h-24 bg-gold-500/5 rounded" />
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-12 text-ivory/50 bg-charcoal border border-gold-500/10 rounded-xl">
          <p className="text-sm">No customer orders logged yet.</p>
        </div>
      ) : (
        <div className="bg-charcoal border border-gold-500/10 rounded-xl shadow-lg overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gold-500/10 text-gold-400 uppercase tracking-wider text-[9px] font-bold">
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-2">Date Placed</th>
                <th className="py-3 px-2">Customer Details</th>
                <th className="py-3 px-2">Total Amount</th>
                <th className="py-3 px-2">Payment Type</th>
                <th className="py-3 px-2">Payment Status</th>
                <th className="py-3 px-2">Shipping Stage</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gold-500/5">
              {orders.map((ord) => (
                <tr key={ord.id} className="hover:bg-gold-500/5 transition-colors">
                  <td className="py-4.5 px-4 font-bold font-mono">#{ord.id}</td>
                  <td className="py-4.5 px-2 text-ivory/70">
                    {new Date(ord.createdAt).toLocaleDateString("en-IN", { month: "short", day: "numeric", hour: "2-digit" })}
                  </td>
                  <td className="py-4.5 px-2">
                    <div className="font-semibold text-ivory">{ord.customerDetails.name}</div>
                    <div className="text-[10px] text-ivory/50">{ord.customerDetails.phone}</div>
                  </td>
                  <td className="py-4.5 px-2 font-serif font-bold text-gold-400">₹{ord.totalAmount}</td>
                  <td className="py-4.5 px-2 uppercase tracking-wide font-mono text-[10px] text-ivory/70">{ord.paymentMethod}</td>
                  <td className="py-4.5 px-2">
                    <span className={`py-0.5 px-2.5 rounded-full text-[9px] font-bold uppercase ${
                      ord.paymentStatus === "Paid" 
                        ? "bg-green-950/30 text-green-400 border border-green-900/30" 
                        : "bg-amber-950/30 text-amber-400 border border-amber-900/30"
                    }`}>
                      {ord.paymentStatus}
                    </span>
                  </td>
                  <td className="py-4.5 px-2 font-semibold text-gold-500 uppercase tracking-wide text-[10px]">
                    {ord.orderStatus}
                  </td>
                  <td className="py-4.5 px-4 text-right">
                    <button
                      onClick={() => handleOpenDetail(ord)}
                      className="py-1.5 px-3 border border-gold-500/15 hover:bg-gold-500/5 text-gold-450 hover:text-gold-300 rounded flex items-center gap-1.5 ml-auto font-bold text-[10px] uppercase cursor-pointer transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" /> Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* DETAIL & STATUS MANAGEMENT MODAL */}
      {isModalOpen && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setModalOpen(false)} className="fixed inset-0 bg-black/70" />

          <div className="relative w-full max-w-3xl bg-charcoal rounded-xl shadow-2xl overflow-y-auto max-h-[90vh] z-10 font-sans border border-gold-500/10 flex flex-col">
            
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-gold-500/10 bg-[#1e1c1a] shrink-0">
              <h2 className="font-serif font-bold text-lg text-gold-300">
                Order details: #{selectedOrder.id}
              </h2>
              <button onClick={() => setModalOpen(false)} className="p-1.5 hover:bg-gold-500/10 text-ivory/60 hover:text-ivory rounded-full cursor-pointer transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              
              {/* Customer Shipping & Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                {/* customer details */}
                <div className="bg-obsidian/45 p-4 rounded-xl border border-gold-500/10 space-y-3">
                  <h4 className="font-serif font-bold text-sm text-gold-300 flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-gold-500" /> Customer Information
                  </h4>
                  <div className="space-y-1.5 text-ivory/70">
                    <p><strong className="text-gold-300/80">Name:</strong> {selectedOrder.customerDetails.name}</p>
                    <p><strong className="text-gold-300/80">Phone:</strong> {selectedOrder.customerDetails.phone}</p>
                    <p><strong className="text-gold-300/80">Email:</strong> {selectedOrder.customerDetails.email}</p>
                    <p><strong className="text-gold-300/80">Date Placed:</strong> {new Date(selectedOrder.createdAt).toLocaleString("en-IN")}</p>
                  </div>
                </div>

                {/* shipping location */}
                <div className="bg-obsidian/45 p-4 rounded-xl border border-gold-500/10 space-y-3">
                  <h4 className="font-serif font-bold text-sm text-gold-300 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-gold-500" /> Delivery Address
                  </h4>
                  <p className="text-ivory/70 leading-relaxed">
                    {selectedOrder.shippingAddress.street} <br />
                    {selectedOrder.shippingAddress.landmark && `${selectedOrder.shippingAddress.landmark}, `}
                    {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} - {selectedOrder.shippingAddress.pinCode}
                  </p>
                </div>
              </div>

              {/* Items List snippet */}
              <div className="border border-gold-500/10 bg-obsidian/25 rounded-xl p-4.5">
                <h4 className="font-serif font-bold text-sm text-gold-300 mb-3 flex items-center gap-1.5">
                  <ShoppingBag className="w-4 h-4 text-gold-500" /> Purchased Jewelry Items
                </h4>
                <div className="divide-y divide-gold-500/5 text-xs">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="py-2.5 flex justify-between items-center">
                      <div>
                        <span className="font-bold text-ivory block">{item.name} (x{item.quantity})</span>
                        <span className="text-[10px] text-ivory/40 font-mono">SKU: {item.sku}</span>
                      </div>
                      <span className="font-bold text-gold-400">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                  <div className="pt-3 font-bold flex justify-between text-ivory border-t border-gold-500/10">
                    <span>Total Order Payable</span>
                    <span className="text-gold-400 font-serif text-sm">₹{selectedOrder.totalAmount}</span>
                  </div>
                </div>
              </div>

              {/* Order status updates FORM */}
              <div className="bg-gold-500/5 border border-gold-500/10 rounded-xl p-5.5 space-y-4">
                <h4 className="font-serif font-bold text-sm text-gold-300">
                  Update Order Dispatch Timeline
                </h4>
                <form onSubmit={handleUpdateStatus} className="grid grid-cols-1 sm:grid-cols-3 gap-4.5 items-end">
                  <div>
                    <label className="block text-[10px] font-bold text-gold-300/60 uppercase mb-1">New Stage Status</label>
                    <select
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value as Order["orderStatus"])}
                      className="w-full text-xs border border-gold-500/20 rounded px-3 py-2 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Paid">Paid (Confirmed)</option>
                      <option value="Processing">Processing</option>
                      <option value="Packed">Packed</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                      <option value="Refunded">Refunded</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2 flex gap-3.5 items-end">
                    <div className="flex-1">
                      <label className="block text-[10px] font-bold text-gold-300/60 uppercase mb-1">Comment (AWB Code, Courier details, etc.)</label>
                      <input
                        type="text"
                        placeholder="e.g. Dispatched via Bluedart. AWB: 748291038"
                        value={statusComment}
                        onChange={(e) => setStatusComment(e.target.value)}
                        className="w-full text-xs border border-gold-500/20 rounded px-3 py-2 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 placeholder-ivory/20"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={updating}
                      className="py-2.5 px-5 gold-gradient text-obsidian rounded text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md transition-all hover:brightness-110 active:brightness-95 shrink-0"
                    >
                      {updating ? "Updating..." : "Update Timeline"}
                    </button>
                  </div>
                </form>
              </div>

              {/* Logs history details */}
              <div className="space-y-3">
                <h4 className="font-serif font-bold text-sm text-gold-300">Timeline Log History</h4>
                <div className="border-l border-gold-500/10 pl-4.5 space-y-4 text-xs">
                  {selectedOrder.trackingHistory.map((hist, idx) => (
                    <div key={idx} className="relative">
                      <span className="absolute -left-[24px] top-1.5 w-2.5 h-2.5 rounded-full bg-gold-500 shadow-lg border border-gold-400" />
                      <div className="flex justify-between items-center gap-3">
                        <span className="font-bold text-gold-400">{hist.status}</span>
                        <span className="text-[10px] text-ivory/40 font-mono">
                          {new Date(hist.timestamp).toLocaleString("en-IN")}
                        </span>
                      </div>
                      <p className="text-ivory/70 mt-0.5">{hist.description}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
