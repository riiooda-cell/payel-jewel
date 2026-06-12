"use client";

import { useEffect, useState } from "react";
import { Plus, X, PlusCircle, ToggleLeft, ToggleRight, Trash2 } from "lucide-react";

interface Coupon {
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrderValue: number;
  maxDiscountLimit?: number;
  expiryDate: string;
  isActive: boolean;
}

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [isModalOpen, setModalOpen] = useState(false);
  const [code, setCode] = useState("");
  const [discountType, setDiscountType] = useState<"percentage" | "fixed">("percentage");
  const [discountValue, setDiscountValue] = useState("");
  const [minOrderValue, setMinOrderValue] = useState("");
  const [maxDiscountLimit, setMaxDiscountLimit] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchCoupons = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/coupons");
      if (res.ok) {
        const data = await res.json();
        setCoupons(data.coupons);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const handleOpenAdd = () => {
    setCode("");
    setDiscountType("percentage");
    setDiscountValue("");
    setMinOrderValue("");
    setMaxDiscountLimit("");
    setExpiryDate("2026-12-31");
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || !discountValue || !minOrderValue || !expiryDate) {
      alert("Please fill in required fields.");
      return;
    }
    setSaving(true);

    try {
      const res = await fetch("/api/coupons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: code.toUpperCase().trim(),
          discountType,
          discountValue: Number(discountValue),
          minOrderValue: Number(minOrderValue),
          maxDiscountLimit: maxDiscountLimit ? Number(maxDiscountLimit) : undefined,
          expiryDate,
        }),
      });

      if (res.ok) {
        setModalOpen(false);
        fetchCoupons();
      } else {
        const err = await res.json();
        alert(err.error || "Failed to save coupon.");
      }
    } catch (e) {
      console.error(e);
      alert("Failed to connect to coupon api.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (code: string) => {
    try {
      const res = await fetch("/api/coupons", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      if (res.ok) {
        fetchCoupons();
      } else {
        const err = await res.json();
        alert(err.error || "Failed to toggle status.");
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in text-ivory">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold gold-text tracking-wide">
            Manage Coupon Codes
          </h1>
          <p className="text-xs text-ivory/50">Configure active coupon discount parameters and order thresholds.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="py-2.5 px-5 gold-gradient text-obsidian rounded-md text-xs font-bold tracking-wider hover:brightness-110 transition-all flex items-center gap-1.5 cursor-pointer uppercase"
        >
          <Plus className="w-4 h-4" />
          Create New Coupon
        </button>
      </div>

      {/* Grid inventory list */}
      {loading ? (
        <div className="animate-pulse space-y-4">
          <div className="h-10 bg-gold-500/5 rounded" />
          <div className="h-24 bg-gold-500/5 rounded" />
        </div>
      ) : coupons.length === 0 ? (
        <div className="text-center py-12 text-ivory/50 bg-charcoal border border-gold-500/10 rounded-xl">
          <p className="text-sm">No coupons found.</p>
        </div>
      ) : (
        <div className="bg-charcoal border border-gold-500/10 rounded-xl shadow-lg overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gold-500/10 text-gold-400 uppercase tracking-wider text-[9px] font-bold">
                <th className="py-3 px-4">Coupon Code</th>
                <th className="py-3 px-2">Discount Type</th>
                <th className="py-3 px-2">Discount Value</th>
                <th className="py-3 px-2">Min. Purchase Order</th>
                <th className="py-3 px-2">Max. Discount Limit</th>
                <th className="py-3 px-2">Expiry Date</th>
                <th className="py-3 px-2">Toggle Active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gold-500/5">
              {coupons.map((c) => (
                <tr key={c.code} className="hover:bg-gold-500/5 transition-colors">
                  <td className="py-4 px-4 font-bold font-mono text-sm text-gold-400">{c.code}</td>
                  <td className="py-4 px-2 capitalize text-ivory/60">{c.discountType}</td>
                  <td className="py-4 px-2 font-semibold text-ivory">
                    {c.discountType === "percentage" ? `${c.discountValue}%` : `₹${c.discountValue}`}
                  </td>
                  <td className="py-4 px-2 text-ivory/80">₹{c.minOrderValue}</td>
                  <td className="py-4 px-2 text-ivory/80">{c.maxDiscountLimit ? `₹${c.maxDiscountLimit}` : "None"}</td>
                  <td className="py-4 px-2 text-ivory/50">{c.expiryDate}</td>
                  <td className="py-4 px-2">
                    <button
                      onClick={() => handleToggle(c.code)}
                      className={`flex items-center gap-1 text-xs font-bold cursor-pointer transition-colors ${
                        c.isActive ? "text-green-400" : "text-ivory/40 hover:text-ivory/60"
                      }`}
                      title={c.isActive ? "Deactivate Coupon" : "Activate Coupon"}
                    >
                      {c.isActive ? (
                        <>
                          <ToggleRight className="w-6.5 h-6.5 text-green-400" /> Active
                        </>
                      ) : (
                        <>
                          <ToggleLeft className="w-6.5 h-6.5" /> Inactive
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* CREATE COUPON MODAL FORM OVERLAY */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => !saving && setModalOpen(false)} className="fixed inset-0 bg-black/70" />

          <div className="relative w-full max-w-md bg-charcoal rounded-xl shadow-2xl overflow-hidden z-10 font-sans border border-gold-500/10">
            <div className="flex justify-between items-center px-6 py-4 border-b border-gold-500/10 bg-[#1e1c1a]">
              <h2 className="font-serif font-bold text-lg text-gold-300">Create Discount Coupon</h2>
              <button onClick={() => setModalOpen(false)} className="p-1.5 hover:bg-gold-500/10 text-ivory/60 hover:text-ivory rounded-full cursor-pointer transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gold-300 mb-1">Coupon Code *</label>
                <input
                  type="text"
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full text-xs border border-gold-500/20 rounded px-3 py-2 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 uppercase font-mono tracking-wider placeholder-ivory/20"
                  placeholder="e.g. FESTIVE15"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gold-300 mb-1">Type *</label>
                  <select
                    value={discountType}
                    onChange={(e) => setDiscountType(e.target.value as any)}
                    className="w-full text-xs border border-gold-500/20 rounded px-3 py-2 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Flat (₹)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gold-300 mb-1">Discount Value *</label>
                  <input
                    type="number"
                    required
                    value={discountValue}
                    onChange={(e) => setDiscountValue(e.target.value)}
                    className="w-full text-xs border border-gold-500/20 rounded px-3 py-2 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 placeholder-ivory/20"
                    placeholder="e.g. 15 or 150"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gold-300 mb-1">Min Order Value (₹) *</label>
                  <input
                    type="number"
                    required
                    value={minOrderValue}
                    onChange={(e) => setMinOrderValue(e.target.value)}
                    className="w-full text-xs border border-gold-500/20 rounded px-3 py-2 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 placeholder-ivory/20"
                    placeholder="e.g. 499"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gold-300 mb-1">Max Cap (₹ - Optional)</label>
                  <input
                    type="number"
                    value={maxDiscountLimit}
                    onChange={(e) => setMaxDiscountLimit(e.target.value)}
                    className="w-full text-xs border border-gold-500/20 rounded px-3 py-2 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 placeholder-ivory/20"
                    placeholder="e.g. 500"
                    disabled={discountType === "fixed"}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gold-300 mb-1">Expiry Date *</label>
                <input
                  type="date"
                  required
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  className="w-full text-xs border border-gold-500/20 rounded px-3 py-2 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30"
                />
              </div>

              <div className="border-t border-gold-500/10 pt-4 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="py-2 px-4 border border-gold-500/15 hover:bg-gold-500/5 rounded text-xs font-semibold text-ivory/80 hover:text-ivory cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="py-2 px-5 gold-gradient text-obsidian rounded text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md transition-all hover:brightness-110 active:brightness-95"
                >
                  {saving ? "Saving..." : "Create Coupon"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
