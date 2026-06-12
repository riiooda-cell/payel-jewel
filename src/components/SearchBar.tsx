"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { X, Search, ChevronRight, ArrowRight } from "lucide-react";
import { useApp } from "@/context/AppContext";

interface SearchProduct {
  id: string;
  name: string;
  slug: string;
  regularPrice: number;
  salePrice: number | null;
  images: string[];
  category: string;
}

export default function SearchBar() {
  const { isSearchOpen, setSearchOpen } = useApp();
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<SearchProduct[]>([]);
  const [filtered, setFiltered] = useState<SearchProduct[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load all products once for instant filtering
  useEffect(() => {
    if (isSearchOpen) {
      const fetchProducts = async () => {
        try {
          const res = await fetch("/api/products");
          if (res.ok) {
            const data = await res.json();
            setProducts(data.products);
          }
        } catch (err) {
          console.error("Failed to load products for search", err);
        }
      };
      fetchProducts();
      // Auto-focus input
      setTimeout(() => inputRef.current?.focus(), 150);
    } else {
      setQuery("");
      setFiltered([]);
    }
  }, [isSearchOpen]);

  // Filter products on query change
  useEffect(() => {
    if (!query.trim()) {
      setFiltered([]);
      return;
    }
    const q = query.toLowerCase().trim();
    const matches = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
    setFiltered(matches.slice(0, 5)); // Limit to top 5 results
  }, [query, products]);

  if (!isSearchOpen) return null;

  const popularSearches = ["Jhumka", "Bridal Set", "Adjustable Ring", "Rose Gold", "Pearl Earrings"];

  const handleLinkClick = () => {
    setSearchOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-obsidian/98 animate-fade-in glass-dark">
      {/* Search Header */}
      <div className="w-full border-b border-gold-500/10 py-6 px-4 sm:px-6 lg:px-8 bg-[#151311]/45">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <div className="flex-1 flex items-center gap-3.5 bg-obsidian border border-gold-500/15 rounded-full px-5 py-3.5 shadow-inner">
            <Search className="w-5 h-5 text-gold-400/50" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search by name, category, or jewelry type..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 text-xs sm:text-sm bg-transparent border-none outline-none focus:ring-0 text-ivory placeholder-ivory/20 font-bold uppercase tracking-widest"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="p-1 hover:bg-gold-500/10 text-gold-400 rounded-full transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            onClick={() => setSearchOpen(false)}
            className="p-3 bg-[#151311] border border-gold-500/10 hover:border-gold-400 rounded-full text-gold-400 hover:text-gold-500 hover:scale-105 transition-all"
            title="Close Search"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Results Area */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Main Results Column */}
          <div className="md:col-span-2 space-y-6">
            {query ? (
              <div>
                <h3 className="text-[10px] uppercase tracking-[0.25em] text-gold-400 font-bold mb-4">
                  Matching Designs ({filtered.length})
                </h3>
                {filtered.length > 0 ? (
                  <div className="space-y-3">
                    {filtered.map((product) => {
                      const activePrice = product.salePrice !== null ? product.salePrice : product.regularPrice;
                      return (
                        <Link
                          key={product.id}
                          href={`/product/${product.slug}`}
                          onClick={handleLinkClick}
                          className="flex items-center gap-4.5 p-3 border border-gold-500/10 bg-[#151311] rounded-xl hover:border-gold-500 hover:bg-[#151311]/80 transition-all group"
                        >
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-12 h-15 object-cover rounded-md bg-obsidian/30 shrink-0 border border-gold-500/5"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold text-ivory truncate group-hover:text-gold-400 transition-colors">
                              {product.name}
                            </h4>
                            <span className="text-[9px] text-gold-500/60 uppercase font-bold tracking-[0.18em]">
                              {product.category.replace("-", " ")}
                            </span>
                          </div>
                          <div className="text-right shrink-0 flex items-center gap-2">
                            <span className="font-serif font-bold text-sm text-gold-400">
                              ₹{activePrice}
                            </span>
                            <ChevronRight className="w-4 h-4 text-gold-500 opacity-40 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </Link>
                      );
                    })}
                    {filtered.length > 0 && (
                      <Link
                        href={`/shop?search=${query}`}
                        onClick={handleLinkClick}
                        className="flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-wider text-gold-400 py-3 border border-gold-500/20 bg-gold-950/10 rounded-xl hover:bg-gold-500 hover:text-charcoal hover:border-gold-500 transition-all"
                      >
                        View all matching designs
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                ) : (
                  <div className="py-12 text-center text-ivory/40">
                    <p className="text-sm font-semibold">No designs found matching "{query}"</p>
                    <p className="text-[11px] text-ivory/30 mt-1">
                      Check spelling or try using generic categories (e.g. Earrings).
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-8">
                {/* Popular searches */}
                <div>
                  <h3 className="text-[10px] uppercase tracking-[0.25em] text-gold-400 font-bold mb-3.5">
                    Popular Searches
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {popularSearches.map((term) => (
                      <button
                        key={term}
                        onClick={() => setQuery(term)}
                        className="text-[10px] uppercase font-bold tracking-wider text-ivory/80 bg-[#151311] hover:bg-gold-500/10 border border-gold-500/15 hover:border-gold-500/40 px-4 py-2.5 rounded-full transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Popular categories */}
                <div>
                  <h3 className="text-[10px] uppercase tracking-[0.25em] text-gold-400 font-bold mb-3.5">
                    Browse Showcase
                  </h3>
                  <div className="grid grid-cols-2 gap-3.5">
                    {["earrings", "necklaces", "bangles", "rings", "bridal-jewelry"].map((cat) => (
                      <Link
                        key={cat}
                        href={`/category/${cat}`}
                        onClick={handleLinkClick}
                        className="p-4 bg-[#151311] border border-gold-500/10 rounded-xl hover:border-gold-500 hover:bg-gold-500/5 text-[10px] font-bold uppercase tracking-wider text-ivory/80 hover:text-gold-400 transition-all flex items-center justify-between"
                      >
                        <span>{cat.replace("-", " ")}</span>
                        <ChevronRight className="w-4 h-4 text-gold-500/40" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Banner Promo Sidebar */}
          <div className="hidden md:block border-l border-gold-500/10 pl-10 space-y-6">
            <div className="bg-[#151311] border border-gold-500/10 rounded-2xl p-6.5 text-center space-y-4 shadow-lg relative overflow-hidden">
              <div className="absolute -top-12 -left-12 w-24 h-24 bg-gold-500/5 rounded-full blur-xl" />
              <div className="absolute -bottom-12 -right-12 w-24 h-24 bg-maroon-950/20 rounded-full blur-xl" />
              
              <span className="text-[9px] uppercase font-bold tracking-widest text-gold-400 block">
                Exclusive Campaign
              </span>
              <h4 className="font-serif text-lg font-bold text-gold-400 leading-snug">
                Bridal Heritage Collection
              </h4>
              <p className="text-xs text-ivory/60 leading-relaxed">
                Enjoy flat 20% off on all heavy sets! Use code <strong className="text-gold-400">BRIDAL20</strong> at checkout.
              </p>
              <Link
                href="/category/bridal-jewelry"
                onClick={handleLinkClick}
                className="block py-3 px-4 gold-gradient text-charcoal text-xs font-bold uppercase tracking-widest rounded shadow-md hover:opacity-90"
              >
                Shop Bridal Sets
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
