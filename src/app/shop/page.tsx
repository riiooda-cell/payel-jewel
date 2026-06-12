"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import CartDrawer from "@/components/CartDrawer";
import SearchBar from "@/components/SearchBar";
import MobileStickyNav from "@/components/MobileStickyNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { SlidersHorizontal, ArrowUpDown, X, RotateCcw } from "lucide-react";

interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  category: string;
  regularPrice: number;
  salePrice: number | null;
  images: string[];
  rating: number;
  stockQuantity: number;
  material: string;
  color: string;
  size: string;
  occasion: string;
  tags: string[];
  isBestSeller: boolean;
  isNewArrival: boolean;
  isTrending: boolean;
}

function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Products State
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filters State
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "");
  const [selectedOccasion, setSelectedOccasion] = useState(searchParams.get("occasion") || "");
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState("");
  const [sortOption, setSortOption] = useState(searchParams.get("sort") || "popularity");
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");

  // Mobile drawers state
  const [isMobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync URL params to local state on mount or change
  useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "");
    setSelectedOccasion(searchParams.get("occasion") || "");
    setSortOption(searchParams.get("sort") || "popularity");
    setSearchQuery(searchParams.get("search") || "");
  }, [searchParams]);

  // Fetch filtered products from backend API
  useEffect(() => {
    const fetchFilteredProducts = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (selectedCategory) queryParams.set("category", selectedCategory);
        if (selectedOccasion) queryParams.set("occasion", selectedOccasion);
        if (selectedColor) queryParams.set("color", selectedColor);
        if (selectedMaterial) queryParams.set("material", selectedMaterial);
        if (sortOption) queryParams.set("sort", sortOption);
        if (searchQuery) queryParams.set("search", searchQuery);
        queryParams.set("maxPrice", maxPrice.toString());

        const res = await fetch(`/api/products?${queryParams.toString()}`);
        if (res.ok) {
          const data = await res.json();
          setProducts(data.products);
        }
      } catch (err) {
        console.error("Failed to load products", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFilteredProducts();
  }, [selectedCategory, selectedOccasion, selectedColor, selectedMaterial, sortOption, searchQuery, maxPrice]);

  const handleClearFilters = () => {
    setSelectedCategory("");
    setSelectedOccasion("");
    setMaxPrice(5000);
    setSelectedColor("");
    setSelectedMaterial("");
    setSortOption("popularity");
    setSearchQuery("");
    router.push("/shop");
  };

  const categories = [
    { name: "All Categories", value: "" },
    { name: "Earrings", value: "earrings" },
    { name: "Necklaces", value: "necklaces" },
    { name: "Bangles", value: "bangles" },
    { name: "Bracelets", value: "bracelets" },
    { name: "Rings", value: "rings" },
    { name: "Bridal Sets", value: "bridal-jewelry" },
    { name: "Party Wear", value: "party-wear-jewelry" },
    { name: "Daily Wear", value: "daily-wear-jewelry" },
    { name: "Combo Sets", value: "combo-sets" },
  ];

  const colors = [
    { name: "All Colors", value: "" },
    { name: "Gold", value: "Gold" },
    { name: "Silver", value: "Silver" },
    { name: "Rose Gold", value: "Rose Gold" },
    { name: "White/Pearl", value: "White" },
    { name: "Ruby Red", value: "Red" },
    { name: "Blue", value: "Blue" },
  ];

  const materials = [
    { name: "All Materials", value: "" },
    { name: "Gold Plated Brass", value: "Gold Plating" },
    { name: "Kundan Glass", value: "Kundan" },
    { name: "Freshwater Pearls", value: "Pearls" },
    { name: "American Diamonds", value: "American Diamond" },
    { name: "Silver Rhodium", value: "Silver Plating" },
  ];

  const occasions = [
    { name: "All Occasions", value: "" },
    { name: "Bridal", value: "Bridal" },
    { name: "Festive Wear", value: "Festive" },
    { name: "Party Wear", value: "Party Wear" },
    { name: "Daily Wear", value: "Daily Wear" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-obsidian pb-16 md:pb-0">
      <Header />

      {/* Shop Banner Header */}
      <div className="w-full bg-charcoal/40 border-b border-gold-500/10 py-10 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-gold-400 tracking-wide capitalize">
          {selectedCategory ? `${selectedCategory.replace("-", " ")} Collection` : "Shop All Jewelry"}
        </h1>
        <p className="text-xs sm:text-sm text-ivory/60 max-w-md mx-auto mt-2 leading-relaxed tracking-wide">
          Browse our curated selection of premium imitation jewelry, crafted with gold, rose gold, and Kundan stones.
        </p>
      </div>

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1 flex flex-col md:flex-row gap-8">
        
        {/* Desktop Filter Sidebar (Left) */}
        <aside className="hidden md:block w-64 space-y-7 shrink-0">
          <div>
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-gold-500/10">
              <h3 className="font-serif font-semibold text-base text-ivory tracking-wide">Filters</h3>
              <button
                onClick={handleClearFilters}
                className="text-[10px] font-bold uppercase tracking-wider text-gold-400 hover:text-gold-300 flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset All
              </button>
            </div>
            
            {/* Category Filter */}
            <div className="space-y-5">
              <div>
                <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] text-gold-400/80 mb-2.5">Category</h4>
                <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
                  {categories.map((cat) => (
                    <button
                      key={cat.name}
                      onClick={() => setSelectedCategory(cat.value)}
                      className={`w-full text-left text-xs py-2 px-3 rounded transition-all border ${
                        selectedCategory === cat.value
                          ? "bg-gold-500/10 text-gold-400 border-gold-500/25 font-bold"
                          : "text-ivory/80 border-transparent hover:bg-charcoal hover:text-gold-400"
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] text-gold-400/80 mb-2.5">
                  Max Price: <span className="text-gold-400 font-mono">₹{maxPrice}</span>
                </h4>
                <input
                  type="range"
                  min="300"
                  max="5000"
                  step="100"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-gold-500 bg-charcoal h-1.5 rounded-lg appearance-none cursor-pointer border border-gold-500/5"
                />
                <div className="flex justify-between text-[10px] text-ivory/40 font-mono mt-1.5">
                  <span>₹300</span>
                  <span>₹5,000</span>
                </div>
              </div>

              {/* Color Filter */}
              <div>
                <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] text-gold-400/80 mb-2.5">Color Tone</h4>
                <div className="grid grid-cols-1 gap-1">
                  {colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.value)}
                      className={`w-full text-left text-xs py-2 px-3 rounded transition-all border ${
                        selectedColor === c.value
                          ? "bg-gold-500/10 text-gold-400 border-gold-500/25 font-bold"
                          : "text-ivory/80 border-transparent hover:bg-charcoal hover:text-gold-400"
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Material Filter */}
              <div>
                <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] text-gold-400/80 mb-2.5">Material</h4>
                <div className="grid grid-cols-1 gap-1">
                  {materials.map((m) => (
                    <button
                      key={m.name}
                      onClick={() => setSelectedMaterial(m.value)}
                      className={`w-full text-left text-xs py-2 px-3 rounded transition-all border ${
                        selectedMaterial === m.value
                          ? "bg-gold-500/10 text-gold-400 border-gold-500/25 font-bold"
                          : "text-ivory/80 border-transparent hover:bg-charcoal hover:text-gold-400"
                      }`}
                    >
                      {m.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Occasion Filter */}
              <div>
                <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] text-gold-400/80 mb-2.5">Occasion</h4>
                <div className="grid grid-cols-1 gap-1">
                  {occasions.map((o) => (
                    <button
                      key={o.name}
                      onClick={() => setSelectedOccasion(o.value)}
                      className={`w-full text-left text-xs py-2 px-3 rounded transition-all border ${
                        selectedOccasion === o.value
                          ? "bg-gold-500/10 text-gold-400 border-gold-500/25 font-bold"
                          : "text-ivory/80 border-transparent hover:bg-charcoal hover:text-gold-400"
                      }`}
                    >
                      {o.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Products Grid & Toolbar Area */}
        <main className="flex-1 flex flex-col">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-gold-500/10 pb-5 mb-8">
            <p className="text-[11px] text-ivory/50 font-bold uppercase tracking-wider order-2 sm:order-1">
              Showing {products.length} {products.length === 1 ? "design" : "designs"}{" "}
              {searchQuery && `matching "${searchQuery}"`}
            </p>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end order-1 sm:order-2">
              {/* Mobile Filter Button Toggle */}
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="md:hidden flex items-center gap-1.5 py-2 px-4 border border-gold-500/20 bg-charcoal rounded text-xs font-bold uppercase tracking-wider text-gold-400 hover:bg-gold-500/10"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>

              {/* Sort Selector */}
              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-4 h-4 text-gold-400/40" />
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="border border-gold-500/15 rounded bg-charcoal px-3 py-1.5 text-xs text-ivory tracking-wide focus:outline-none focus:border-gold-500"
                >
                  <option value="popularity">Sort by Popularity</option>
                  <option value="latest">Sort by Latest</option>
                  <option value="price-low-high">Price: Low to High</option>
                  <option value="price-high-low">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Active filter badges */}
          {(selectedCategory || selectedOccasion || selectedColor || selectedMaterial || maxPrice < 5000 || searchQuery) && (
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedCategory && (
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-gold-500/10 border border-gold-500/20 text-gold-400 py-1 px-3 rounded-full">
                  Category: {selectedCategory.replace("-", " ")}
                  <button onClick={() => setSelectedCategory("")} className="hover:text-rose-400 transition-colors">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              {selectedOccasion && (
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-gold-500/10 border border-gold-500/20 text-gold-400 py-1 px-3 rounded-full">
                  Occasion: {selectedOccasion}
                  <button onClick={() => setSelectedOccasion("")} className="hover:text-rose-400 transition-colors">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              {selectedColor && (
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-gold-500/10 border border-gold-500/20 text-gold-400 py-1 px-3 rounded-full">
                  Color: {selectedColor}
                  <button onClick={() => setSelectedColor("")} className="hover:text-rose-400 transition-colors">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              {selectedMaterial && (
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-gold-500/10 border border-gold-500/20 text-gold-400 py-1 px-3 rounded-full">
                  Material: {selectedMaterial}
                  <button onClick={() => setSelectedMaterial("")} className="hover:text-rose-400 transition-colors">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              {maxPrice < 5000 && (
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-gold-500/10 border border-gold-500/20 text-gold-400 py-1 px-3 rounded-full">
                  Max Price: ₹{maxPrice}
                  <button onClick={() => setMaxPrice(5000)} className="hover:text-rose-400 transition-colors">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              {searchQuery && (
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-gold-500/10 border border-gold-500/20 text-gold-400 py-1 px-3 rounded-full">
                  Search: {searchQuery}
                  <button onClick={() => setSearchQuery("")} className="hover:text-rose-400 transition-colors">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
            </div>
          )}

          {/* Product Grid */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 flex-1">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse bg-charcoal/60 border border-gold-500/10 rounded-xl h-80" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center space-y-5 flex-1 bg-charcoal/10 border border-gold-500/5 rounded-2xl">
              <div className="w-16 h-16 rounded-full bg-gold-950/20 border border-gold-500/10 flex items-center justify-center text-gold-400/40">
                <SlidersHorizontal className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-medium text-ivory">No designs match your filter</h3>
                <p className="text-xs text-ivory/50 mt-1.5 max-w-xs mx-auto">
                  Try adjusting your price range or clearing color and category filters.
                </p>
              </div>
              <button
                onClick={handleClearFilters}
                className="py-3 px-7.5 gold-gradient text-charcoal font-bold text-xs uppercase tracking-widest rounded shadow"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Mobile Drawer Filter Sidebar */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Backdrop */}
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-black/75 transition-opacity"
          />

          {/* Panel */}
          <div className="relative flex flex-col w-full max-w-xs bg-obsidian border-l border-gold-500/10 shadow-2xl h-full overflow-y-auto z-10">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gold-500/10 bg-charcoal/20">
              <h3 className="font-serif font-bold text-base text-ivory tracking-wide">Filters</h3>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="p-2 text-gold-400 hover:text-gold-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6 flex-1">
              {/* Reset Button */}
              <button
                onClick={() => {
                  handleClearFilters();
                  setMobileFiltersOpen(false);
                }}
                className="w-full py-2.5 bg-charcoal border border-gold-500/15 text-xs font-bold uppercase tracking-wider text-gold-400 rounded flex items-center justify-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset All Filters
              </button>

              {/* Category */}
              <div>
                <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] text-gold-400/80 mb-2.5">Category</h4>
                <div className="space-y-1 max-h-40 overflow-y-auto">
                  {categories.map((cat) => (
                    <button
                      key={cat.name}
                      onClick={() => {
                        setSelectedCategory(cat.value);
                        setMobileFiltersOpen(false);
                      }}
                      className={`w-full text-left text-xs py-2 px-3 rounded transition-all border ${
                        selectedCategory === cat.value
                          ? "bg-gold-500/10 text-gold-400 border-gold-500/25 font-bold"
                          : "text-ivory/80 border-transparent hover:bg-charcoal hover:text-gold-400"
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div>
                <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] text-gold-400/80 mb-2.5">
                  Max Price: <span className="text-gold-400 font-mono">₹{maxPrice}</span>
                </h4>
                <input
                  type="range"
                  min="300"
                  max="5000"
                  step="100"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-gold-500 bg-charcoal h-1.5 rounded-lg appearance-none cursor-pointer border border-gold-500/5"
                />
                <div className="flex justify-between text-[10px] text-ivory/40 font-mono mt-1.5">
                  <span>₹300</span>
                  <span>₹5,000</span>
                </div>
              </div>

              {/* Color */}
              <div>
                <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] text-gold-400/80 mb-2.5">Color Tone</h4>
                <div className="space-y-1">
                  {colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => {
                        setSelectedColor(c.value);
                        setMobileFiltersOpen(false);
                      }}
                      className={`w-full text-left text-xs py-2 px-3 rounded transition-all border ${
                        selectedColor === c.value
                          ? "bg-gold-500/10 text-gold-400 border-gold-500/25 font-bold"
                          : "text-ivory/80 border-transparent hover:bg-charcoal hover:text-gold-400"
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Material */}
              <div>
                <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] text-gold-400/80 mb-2.5">Material</h4>
                <div className="space-y-1">
                  {materials.map((m) => (
                    <button
                      key={m.name}
                      onClick={() => {
                        setSelectedMaterial(m.value);
                        setMobileFiltersOpen(false);
                      }}
                      className={`w-full text-left text-xs py-2 px-3 rounded transition-all border ${
                        selectedMaterial === m.value
                          ? "bg-gold-500/10 text-gold-400 border-gold-500/25 font-bold"
                          : "text-ivory/80 border-transparent hover:bg-charcoal hover:text-gold-400"
                      }`}
                    >
                      {m.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Occasion */}
              <div>
                <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] text-gold-400/80 mb-2.5">Occasion</h4>
                <div className="space-y-1">
                  {occasions.map((o) => (
                    <button
                      key={o.name}
                      onClick={() => {
                        setSelectedOccasion(o.value);
                        setMobileFiltersOpen(false);
                      }}
                      className={`w-full text-left text-xs py-2 px-3 rounded transition-all border ${
                        selectedOccasion === o.value
                          ? "bg-gold-500/10 text-gold-400 border-gold-500/25 font-bold"
                          : "text-ivory/80 border-transparent hover:bg-charcoal hover:text-gold-400"
                      }`}
                    >
                      {o.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />

      <CartDrawer />
      <SearchBar />
      
      <WhatsAppFloat />
      <MobileStickyNav />
    </div>
  );
}

export default function Shop() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-obsidian flex items-center justify-center font-serif text-gold-400 text-lg uppercase tracking-widest">Loading Payel Jewel Shop...</div>}>
      <ShopContent />
    </Suspense>
  );
}
