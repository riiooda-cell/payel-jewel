"use client";

import { useEffect, useState } from "react";
import { Plus, Edit2, Trash2, X, PlusCircle, AlertCircle } from "lucide-react";

interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  regularPrice: number;
  salePrice: number | null;
  stockQuantity: number;
  images: string[];
  description: string;
  material: string;
  color: string;
  size: string;
  occasion: string;
  tags: string[];
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
  isTrending: boolean;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Form Modal States
  const [isModalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form Fields State
  const [name, setName] = useState("");
  const [category, setCategory] = useState("earrings");
  const [regularPrice, setRegularPrice] = useState("");
  const [salePrice, setSalePrice] = useState("");
  const [stockQuantity, setStockQuantity] = useState("");
  const [description, setDescription] = useState("");
  const [material, setMaterial] = useState("");
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [occasion, setOccasion] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [imagesInput, setImagesInput] = useState("");
  
  // Promos
  const [isFeatured, setIsFeatured] = useState(false);
  const [isNewArrival, setIsNewArrival] = useState(false);
  const [isBestSeller, setIsBestSeller] = useState(false);
  const [isTrending, setIsTrending] = useState(false);

  const [saving, setSaving] = useState(false);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/products");
      if (res.ok) {
        const data = await res.json();
        setProducts(data.products);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleOpenAdd = () => {
    setEditingId(null);
    setName("");
    setCategory("earrings");
    setRegularPrice("");
    setSalePrice("");
    setStockQuantity("");
    setDescription("");
    setMaterial("Gold plated brass");
    setColor("Gold");
    setSize("Standard");
    setOccasion("Party Wear");
    setTagsInput("jhumka, gold, traditional");
    setImagesInput("https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=600&auto=format&fit=crop");
    setIsFeatured(false);
    setIsNewArrival(false);
    setIsBestSeller(false);
    setIsTrending(false);
    
    setModalOpen(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingId(p.id);
    setName(p.name);
    setCategory(p.category);
    setRegularPrice(p.regularPrice.toString());
    setSalePrice(p.salePrice ? p.salePrice.toString() : "");
    setStockQuantity(p.stockQuantity.toString());
    setDescription(p.description);
    setMaterial(p.material);
    setColor(p.color);
    setSize(p.size);
    setOccasion(p.occasion);
    setTagsInput(p.tags.join(", "));
    setImagesInput(p.images.join(", "));
    setIsFeatured(p.isFeatured);
    setIsNewArrival(p.isNewArrival);
    setIsBestSeller(p.isBestSeller);
    setIsTrending(p.isTrending);
    
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !regularPrice || !stockQuantity || !description) {
      alert("Please fill in required fields.");
      return;
    }
    setSaving(true);

    const payload = {
      name,
      category,
      regularPrice: Number(regularPrice),
      salePrice: salePrice ? Number(salePrice) : null,
      stockQuantity: Number(stockQuantity),
      description,
      material,
      color,
      size,
      occasion,
      tags: tagsInput.split(",").map((t) => t.trim()).filter((t) => t.length > 0),
      images: imagesInput.split(",").map((img) => img.trim()).filter((img) => img.length > 0),
      isFeatured,
      isNewArrival,
      isBestSeller,
      isTrending,
    };

    const endpoint = editingId ? `/api/products/${editingId}` : "/api/products";
    const method = editingId ? "PUT" : "POST";

    try {
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setModalOpen(false);
        fetchProducts();
      } else {
        const err = await res.json();
        alert(err.error || "Failed to save product.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to save product.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchProducts();
      } else {
        const err = await res.json();
        alert(err.error || "Failed to delete product.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to delete product.");
    }
  };

  return (
    <div className="space-y-6 animate-fade-in text-ivory">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold gold-text tracking-wide">
            Manage Products
          </h1>
          <p className="text-xs text-ivory/50">Configure inventory pricing, stock, details, and promo tags.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="py-2.5 px-5 gold-gradient text-obsidian rounded-md text-xs font-bold tracking-wider hover:brightness-110 transition-all flex items-center gap-1.5 cursor-pointer uppercase"
        >
          <Plus className="w-4 h-4" />
          Add New Product
        </button>
      </div>

      {/* Grid inventory list */}
      {loading ? (
        <div className="animate-pulse space-y-4">
          <div className="h-10 bg-gold-500/5 rounded" />
          <div className="h-24 bg-gold-500/5 rounded" />
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-12 text-ivory/50 bg-charcoal border border-gold-500/10 rounded-xl">
          <p className="text-sm">No products found in store catalog.</p>
        </div>
      ) : (
        <div className="bg-charcoal border border-gold-500/10 rounded-xl shadow-lg overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gold-500/10 text-gold-400 uppercase tracking-wider text-[9px] font-bold">
                <th className="py-3 px-4">Preview</th>
                <th className="py-3 px-2">SKU</th>
                <th className="py-3 px-2">Product Name</th>
                <th className="py-3 px-2">Category</th>
                <th className="py-3 px-2">Regular Price</th>
                <th className="py-3 px-2">Sale Price</th>
                <th className="py-3 px-2">Stock Qty</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gold-500/5">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-gold-500/5 transition-colors">
                  <td className="py-3.5 px-4 shrink-0">
                    <img src={p.images[0]} alt={p.name} className="w-10 h-12 object-cover rounded border border-gold-500/10 bg-obsidian" />
                  </td>
                  <td className="py-3.5 px-2 font-mono font-bold tracking-wide text-ivory">{p.sku}</td>
                  <td className="py-3.5 px-2 font-semibold text-ivory line-clamp-1 max-w-[180px] pt-5.5">{p.name}</td>
                  <td className="py-3.5 px-2 capitalize text-ivory/60">{p.category.replace("-", " ")}</td>
                  <td className="py-3.5 px-2 text-ivory/80">₹{p.regularPrice}</td>
                  <td className="py-3.5 px-2 font-serif font-bold text-gold-400">
                    {p.salePrice !== null ? `₹${p.salePrice}` : "—"}
                  </td>
                  <td className="py-3.5 px-2">
                    <span className={`py-0.5 px-2 rounded-full text-[9px] font-bold uppercase ${
                      p.stockQuantity === 0
                        ? "bg-red-950/30 text-red-400 border border-red-900/30"
                        : p.stockQuantity <= 5
                        ? "bg-amber-950/30 text-amber-400 border border-amber-900/30 font-bold"
                        : "bg-green-950/30 text-green-400 border border-green-900/30"
                    }`}>
                      {p.stockQuantity} Left
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right flex justify-end gap-2.5 pt-5.5">
                    <button
                      onClick={() => handleOpenEdit(p)}
                      className="p-1.5 border border-gold-500/10 hover:bg-gold-500/5 text-gold-450 rounded cursor-pointer transition-colors"
                      title="Edit Product"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="p-1.5 border border-red-900/30 hover:bg-red-950/20 text-red-400 rounded cursor-pointer transition-colors"
                      title="Delete Product"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ADD / EDIT MODAL FORM OVERLAY */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => !saving && setModalOpen(false)} className="fixed inset-0 bg-black/70" />

          {/* Form scroll frame */}
          <div className="relative w-full max-w-2xl bg-charcoal rounded-xl shadow-2xl overflow-y-auto max-h-[90vh] z-10 font-sans border border-gold-500/10">
            <div className="flex justify-between items-center px-6 py-4 border-b border-gold-500/10 bg-[#1e1c1a]">
              <h2 className="font-serif font-bold text-lg text-gold-300">
                {editingId ? "Edit Product Detail" : "Add New Store Product"}
              </h2>
              <button onClick={() => setModalOpen(false)} className="p-1.5 hover:bg-gold-500/10 text-ivory/60 hover:text-ivory rounded-full cursor-pointer transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-5">
              {/* Row 1: Name & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gold-300 mb-1">Product Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 placeholder-ivory/20"
                    placeholder="e.g. Royal Gold Plated Jhumka"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gold-300 mb-1">Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30"
                  >
                    <option value="earrings">Earrings</option>
                    <option value="necklaces">Necklaces</option>
                    <option value="bangles">Bangles</option>
                    <option value="bracelets">Bracelets</option>
                    <option value="rings">Rings</option>
                    <option value="bridal-jewelry">Bridal Jewelry</option>
                    <option value="party-wear-jewelry">Party Wear Jewelry</option>
                    <option value="daily-wear-jewelry">Daily Wear Jewelry</option>
                    <option value="combo-sets">Combo Sets</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Prices & Stock */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gold-300 mb-1">Regular Price * (₹)</label>
                  <input
                    type="number"
                    required
                    value={regularPrice}
                    onChange={(e) => setRegularPrice(e.target.value)}
                    className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 placeholder-ivory/20"
                    placeholder="e.g. 799"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gold-300 mb-1">Sale Price (₹ - Optional)</label>
                  <input
                    type="number"
                    value={salePrice}
                    onChange={(e) => setSalePrice(e.target.value)}
                    className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 placeholder-ivory/20"
                    placeholder="e.g. 599"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gold-300 mb-1">Stock Quantity *</label>
                  <input
                    type="number"
                    required
                    value={stockQuantity}
                    onChange={(e) => setStockQuantity(e.target.value)}
                    className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 placeholder-ivory/20"
                    placeholder="e.g. 15"
                  />
                </div>
              </div>

              {/* Row 3: Description */}
              <div>
                <label className="block text-xs font-semibold text-gold-300 mb-1">Product Description *</label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 placeholder-ivory/20"
                  placeholder="Elegant handcrafted imitation jewelry from Payel Jewel..."
                />
              </div>

              {/* Row 4: Specs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gold-300 mb-1">Material</label>
                  <input
                    type="text"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 placeholder-ivory/20"
                    placeholder="e.g. Brass & Kundan"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gold-300 mb-1">Color</label>
                  <input
                    type="text"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 placeholder-ivory/20"
                    placeholder="e.g. Gold / Red"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gold-300 mb-1">Size</label>
                  <input
                    type="text"
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 placeholder-ivory/20"
                    placeholder="e.g. Medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gold-300 mb-1">Occasion</label>
                  <input
                    type="text"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 placeholder-ivory/20"
                    placeholder="e.g. Bridal Wear"
                  />
                </div>
              </div>

              {/* Row 5: Tags & Images */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gold-300 mb-1">Tags (Comma separated)</label>
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 placeholder-ivory/20"
                    placeholder="jhumka, gold, traditional"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gold-300 mb-1">Image URLs (Comma separated)</label>
                  <input
                    type="text"
                    value={imagesInput}
                    onChange={(e) => setImagesInput(e.target.value)}
                    className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 placeholder-ivory/20"
                    placeholder="http://example.com/image.jpg"
                  />
                </div>
              </div>

              {/* Row 6: Promo Toggles checkboxes */}
              <div className="bg-gold-500/5 p-4 rounded-xl border border-gold-500/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <label className="flex items-center gap-2 cursor-pointer text-ivory/80">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="accent-gold-500 w-4.5 h-4.5 cursor-pointer"
                  />
                  <span>Featured Product</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-ivory/80">
                  <input
                    type="checkbox"
                    checked={isNewArrival}
                    onChange={(e) => setIsNewArrival(e.target.checked)}
                    className="accent-gold-500 w-4.5 h-4.5 cursor-pointer"
                  />
                  <span>New Arrival</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-ivory/80">
                  <input
                    type="checkbox"
                    checked={isBestSeller}
                    onChange={(e) => setIsBestSeller(e.target.checked)}
                    className="accent-gold-500 w-4.5 h-4.5 cursor-pointer"
                  />
                  <span>Best Seller</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-ivory/80">
                  <input
                    type="checkbox"
                    checked={isTrending}
                    onChange={(e) => setIsTrending(e.target.checked)}
                    className="accent-gold-500 w-4.5 h-4.5 cursor-pointer"
                  />
                  <span>Trending Item</span>
                </label>
              </div>

              {/* Submit panel */}
              <div className="border-t border-gold-500/10 pt-5 flex justify-end gap-3.5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="py-2.5 px-5 border border-gold-500/15 hover:bg-gold-500/5 rounded text-xs font-semibold text-ivory/80 hover:text-ivory cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="py-2.5 px-6 gold-gradient text-obsidian font-bold hover:brightness-110 active:brightness-95 rounded text-xs tracking-wide uppercase cursor-pointer transition-all shadow-md"
                >
                  {saving ? "Saving Changes..." : "Save Product Details"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
