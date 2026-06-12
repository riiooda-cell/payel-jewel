"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import CartDrawer from "@/components/CartDrawer";
import SearchBar from "@/components/SearchBar";
import MobileStickyNav from "@/components/MobileStickyNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Heart, ShoppingBag } from "lucide-react";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  slug: string;
  regularPrice: number;
  salePrice: number | null;
  images: string[];
  rating: number;
  stockQuantity: number;
  isBestSeller: boolean;
  isNewArrival: boolean;
  isTrending: boolean;
}

export default function WishlistPage() {
  const { wishlist } = useApp();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlistProducts = async () => {
      try {
        const res = await fetch("/api/products");
        if (res.ok) {
          const data = await res.json();
          // Filter products in wishlist
          const filtered = data.products.filter((p: Product) => wishlist.includes(p.id));
          setProducts(filtered);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlistProducts();
  }, [wishlist]);

  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-ivory pb-16 md:pb-0">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-1 flex flex-col">
        <h1 className="font-serif text-3xl font-bold gold-text tracking-wide mb-8">
          My Wishlist
        </h1>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 flex-1">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse bg-gold-500/5 border border-gold-500/10 rounded-xl h-80" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center flex-1 py-16 text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-450 border border-gold-500/20 shadow-inner">
              <Heart className="w-10 h-10" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-semibold text-gold-300">Your Wishlist is Empty</h2>
              <p className="text-xs text-ivory/50 mt-1 max-w-sm mx-auto">
                Save your favorite earrings, bangles, and necklaces to review them here later!
              </p>
            </div>
            <Link
              href="/shop"
              className="py-3 px-8 gold-gradient text-obsidian font-bold text-sm rounded-md shadow-md hover:brightness-110 active:brightness-95 transition-all uppercase tracking-wider cursor-pointer"
            >
              Browse Shop Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      <Footer />

      <CartDrawer />
      <SearchBar />
      
      <WhatsAppFloat />
      <MobileStickyNav />
    </div>
  );
}
