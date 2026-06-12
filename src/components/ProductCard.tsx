"use client";

import Link from "next/link";
import { Heart, ShoppingBag, Star, Eye } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useState } from "react";

interface ProductCardProps {
  product: {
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
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useApp();
  const [isHovered, setIsHovered] = useState(false);

  const { id, name, slug, regularPrice, salePrice, images, rating, stockQuantity } = product;
  const activePrice = salePrice !== null ? salePrice : regularPrice;
  const hasDiscount = salePrice !== null && salePrice < regularPrice;
  
  const discountPercent = hasDiscount 
    ? Math.round(((regularPrice - salePrice) / regularPrice) * 100) 
    : 0;

  const favorite = isInWishlist(id);

  // Determine badge
  let badge = "";
  if (stockQuantity === 0) {
    badge = "Out of Stock";
  } else if (hasDiscount) {
    badge = `${discountPercent}% OFF`;
  } else if (product.isBestSeller) {
    badge = "Best Seller";
  } else if (product.isNewArrival) {
    badge = "New Arrival";
  } else if (product.isTrending) {
    badge = "Trending";
  }

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (stockQuantity > 0) {
      addToCart({
        id,
        name,
        slug,
        sku: "PJ-EAR-000", // Default fallback SKU
        price: regularPrice,
        salePrice: salePrice,
        image: images[0],
        stockQuantity,
      });
    }
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(id);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="luxury-card rounded-xl overflow-hidden flex flex-col group relative"
    >
      {/* Product Image Section */}
      <div className="relative aspect-[4/5] bg-obsidian/30 overflow-hidden w-full border-b border-gold-500/5">
        {/* Link to details */}
        <Link href={`/product/${slug}`} className="block w-full h-full">
          <img
            src={images[0]}
            alt={name}
            loading="lazy"
            className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-108"
          />
        </Link>

        {/* Promo Badge */}
        {badge && (
          <span
            className={`absolute top-3 left-3 z-10 text-[9px] uppercase tracking-widest font-bold py-1 px-3 rounded-md shadow-md ${
              badge === "Out of Stock"
                ? "bg-obsidian text-ivory/60 border border-gold-500/10"
                : "bg-gradient-to-r from-gold-600 to-gold-400 text-charcoal"
            }`}
          >
            {badge}
          </span>
        )}

        {/* Wishlist Heart Button */}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-105 ${
            favorite
              ? "bg-maroon-950 border border-gold-500/30 text-gold-400"
              : "bg-[#151311] border border-gold-500/10 text-ivory/65 hover:text-gold-400 hover:border-gold-500/30"
          }`}
          title={favorite ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <Heart className={`w-4 h-4 ${favorite ? "fill-current" : ""}`} />
        </button>

        {/* Quick hover action toolbar overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-center gap-2">
          <Link
            href={`/product/${slug}`}
            className="w-10 h-10 bg-[#151311] text-ivory border border-gold-500/15 hover:border-gold-400 hover:text-gold-400 rounded-full flex items-center justify-center shadow-md transition-all duration-200"
            title="View Details"
          >
            <Eye className="w-4 h-4" />
          </Link>
          {stockQuantity > 0 && (
            <button
              onClick={handleAdd}
              className="flex-1 h-10 gold-gradient text-charcoal font-bold text-[10px] uppercase tracking-wider rounded-full flex items-center justify-center gap-1.5 shadow-md hover:opacity-90 transition-opacity"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              Add to Cart
            </button>
          )}
        </div>
      </div>

      {/* Product Information details */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Category */}
          <span className="text-[9px] text-gold-400 uppercase font-bold tracking-[0.2em] block mb-1">
            {product.isBestSeller ? "Signature Series" : "Imitation Jewelry"}
          </span>

          {/* Name */}
          <Link href={`/product/${slug}`} className="block">
            <h3 className="text-ivory hover:text-gold-400 font-serif font-medium text-sm sm:text-base line-clamp-2 leading-snug tracking-wide transition-colors">
              {name}
            </h3>
          </Link>

          {/* Ratings */}
          <div className="flex items-center gap-1 mt-1.5">
            <div className="flex text-gold-500">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(rating) ? "fill-current" : "opacity-20"
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] text-ivory/40 font-bold">
              ({rating.toFixed(1)})
            </span>
          </div>
        </div>

        {/* Price & Cart footer */}
        <div className="flex items-end justify-between">
          <div className="flex flex-col">
            {hasDiscount && (
              <span className="text-[10px] text-ivory/30 line-through">
                ₹{regularPrice}
              </span>
            )}
            <span className="text-gold-400 font-serif text-base sm:text-lg font-bold">
              ₹{activePrice}
            </span>
          </div>

          {/* Mobile direct add icon */}
          {stockQuantity > 0 ? (
            <button
              onClick={handleAdd}
              className="md:hidden p-2.5 gold-gradient text-charcoal rounded-full hover:opacity-90 transition-opacity shadow-sm"
              aria-label="Add to Cart"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          ) : (
            <span className="text-[9px] font-bold text-ivory/30 uppercase tracking-widest">
              Sold Out
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
