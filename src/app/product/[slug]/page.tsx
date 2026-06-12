"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import CartDrawer from "@/components/CartDrawer";
import SearchBar from "@/components/SearchBar";
import MobileStickyNav from "@/components/MobileStickyNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { useApp } from "@/context/AppContext";
import { Star, Heart, ShoppingBag, Truck, RotateCcw, Share2, Plus, Minus, Check, AlertCircle } from "lucide-react";

interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

interface Product {
  id: string;
  name: string;
  slug: string;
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
  rating: number;
  reviewsCount: number;
  reviews: Review[];
}

export default function ProductDetailsPage() {
  const params = useParams();
  const slug = params.slug as string;
  const router = useRouter();

  const { addToCart, toggleWishlist, isInWishlist, setCartOpen } = useApp();

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState("");
  const [zoomStyle, setZoomStyle] = useState({ display: "none", backgroundPosition: "0% 0%" });
  const [quantity, setQuantity] = useState(1);

  // Review Form States
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");

  // Delivery check states
  const [pincode, setPincode] = useState("");
  const [deliveryMessage, setDeliveryMessage] = useState("");

  // Fetch product data
  useEffect(() => {
    const fetchProductData = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/products");
        if (res.ok) {
          const data = await res.json();
          const found = data.products.find((p: Product) => p.slug === slug);
          if (found) {
            setProduct(found);
            setActiveImage(found.images[0]);
            
            // Related products in same category (excluding current product)
            const related = data.products.filter(
              (p: Product) => p.category === found.category && p.id !== found.id
            );
            setRelatedProducts(related.slice(0, 4));
          }
        }
      } catch (err) {
        console.error("Failed to load product details", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProductData();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center font-serif text-gold-400 text-lg uppercase tracking-widest">
        Loading Payel Jewel product details...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-obsidian flex flex-col justify-between">
        <Header />
        <div className="text-center py-24 px-4 max-w-md mx-auto space-y-4">
          <h2 className="font-serif text-2xl font-bold text-gold-400 uppercase tracking-wider">Product Not Found</h2>
          <p className="text-xs text-ivory/50 leading-relaxed">The product you are looking for does not exist or has been removed.</p>
          <button
            onClick={() => router.push("/shop")}
            className="py-3 px-8 gold-gradient text-charcoal font-bold text-xs uppercase tracking-widest rounded shadow"
          >
            Go to Shop
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const { id, name, sku, regularPrice, salePrice, images, rating, stockQuantity, description, material, color, size, occasion, tags, reviews } = product;
  const activePrice = salePrice !== null ? salePrice : regularPrice;
  const hasDiscount = salePrice !== null && salePrice < regularPrice;
  const discountPercent = hasDiscount ? Math.round(((regularPrice - salePrice) / regularPrice) * 100) : 0;
  const favorite = isInWishlist(id);

  // Zoom on Hover Handler
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomStyle({
      display: "block",
      backgroundPosition: `${x}% ${y}%`,
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: "none", backgroundPosition: "0% 0%" });
  };

  // Add to cart
  const handleAddToCart = () => {
    if (stockQuantity > 0) {
      addToCart(
        {
          id,
          name,
          slug,
          sku,
          price: regularPrice,
          salePrice,
          image: images[0],
          stockQuantity,
        },
        quantity
      );
    }
  };

  // Buy Now
  const handleBuyNow = () => {
    if (stockQuantity > 0) {
      addToCart(
        {
          id,
          name,
          slug,
          sku,
          price: regularPrice,
          salePrice,
          image: images[0],
          stockQuantity,
        },
        quantity
      );
      setCartOpen(false);
      router.push("/checkout");
    }
  };

  // Pincode Check
  const checkDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.length !== 6 || isNaN(Number(pincode))) {
      setDeliveryMessage("❌ Please enter a valid 6-digit PIN code.");
      return;
    }
    // Simple mock delivery calculation based on pincode range
    const days = Number(pincode[0]) % 2 === 0 ? 3 : 5;
    const date = new Date();
    date.setDate(date.getDate() + days);
    const dateStr = date.toLocaleDateString("en-IN", { weekday: "short", month: "short", day: "numeric" });
    setDeliveryMessage(`🚚 Delivery available! Estimated by ${dateStr} (via Express Bluedart).`);
  };

  // Share Product Link
  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      alert("Product link copied to clipboard!");
    } else {
      alert(`Share this link: ${window.location.href}`);
    }
  };

  // Submit Review
  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewComment) {
      alert("Please enter both name and comment.");
      return;
    }
    // Add review locally to state to reflect immediately
    const newReview: Review = {
      id: "rev_" + Date.now(),
      userName: reviewName,
      rating: reviewRating,
      comment: reviewComment,
      createdAt: new Date().toISOString(),
    };
    
    // Update local product reviews
    setProduct((prev) => {
      if (!prev) return null;
      const updatedReviews = [newReview, ...prev.reviews];
      const newRating =
        updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length;
      return {
        ...prev,
        reviews: updatedReviews,
        reviewsCount: updatedReviews.length,
        rating: newRating,
      };
    });

    setReviewName("");
    setReviewComment("");
    setReviewSuccess("🎉 Thank you! Your review has been published successfully.");
    setTimeout(() => setReviewSuccess(""), 4000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-obsidian pb-16 md:pb-0">
      <Header />

      {/* Main product body wrapper */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        
        {/* Product Details Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
          
          {/* Column 1: Image Gallery & Zoom */}
          <div className="space-y-4">
            {/* Main Image Viewport with Hover Zoom */}
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative aspect-[4/5] bg-[#151311] rounded-2xl border border-gold-500/10 overflow-hidden cursor-zoom-in group w-full shadow-lg"
            >
              <img
                src={activeImage}
                alt={name}
                className="object-cover w-full h-full"
              />
              {/* Magnifier Lens Background */}
              <div
                className="absolute inset-0 pointer-events-none hidden group-hover:block transition-opacity duration-300"
                style={{
                  ...zoomStyle,
                  backgroundImage: `url(${activeImage})`,
                  backgroundSize: "200%",
                  backgroundRepeat: "no-repeat",
                }}
              />
            </div>

            {/* Thumbnails Row */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`w-18 h-22 rounded-lg overflow-hidden border bg-[#151311] shrink-0 transition-all ${
                      activeImage === img 
                        ? "border-gold-500 ring-2 ring-gold-500/20" 
                        : "border-gold-500/10 hover:border-gold-500/40"
                    }`}
                  >
                    <img src={img} alt={`${name} Angle ${idx + 1}`} className="object-cover w-full h-full" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Information and Add To Cart */}
          <div className="space-y-6">
            {/* Title / Badges */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold text-gold-400 tracking-[0.25em] block">
                {product.category.replace("-", " ")}
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ivory tracking-wide leading-tight">
                {name}
              </h1>
              <div className="flex items-center gap-3 text-xs text-ivory/50">
                <span className="font-mono uppercase">SKU: {sku}</span>
                <span>•</span>
                <span className="flex items-center text-gold-400 font-bold">
                  <Star className="w-4 h-4 fill-current mr-1 text-gold-500" />
                  <span className="text-ivory mr-1">{rating.toFixed(1)}</span>
                  <span className="text-ivory/40">({reviews.length} reviews)</span>
                </span>
              </div>
            </div>

            {/* Price section */}
            <div className="p-4.5 bg-[#151311] border border-gold-500/10 rounded-xl flex items-center gap-4">
              <div className="flex flex-col">
                {hasDiscount && (
                  <span className="text-xs text-ivory/30 line-through">₹{regularPrice}</span>
                )}
                <span className="text-gold-400 font-serif text-2xl sm:text-3xl font-bold">
                  ₹{activePrice}
                </span>
              </div>
              {hasDiscount && (
                <span className="bg-gold-500 text-charcoal font-bold text-[10px] uppercase tracking-widest py-1 px-3 rounded shadow">
                  Save {discountPercent}% OFF
                </span>
              )}
            </div>

            {/* Stock status & quantity */}
            <div className="space-y-3">
              {stockQuantity === 0 ? (
                <div className="flex items-center gap-2 text-red-400 bg-red-950/20 border border-red-500/20 p-3.5 rounded-lg text-xs font-semibold">
                  <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                  <span>Out of Stock. This item is temporarily unavailable.</span>
                </div>
              ) : stockQuantity <= 5 ? (
                <div className="flex items-center gap-2 text-amber-400 bg-amber-950/20 border border-amber-500/20 p-3.5 rounded-lg text-xs font-semibold">
                  <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                  <span>Only {stockQuantity} items left in stock - order soon!</span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-green-400 text-xs font-semibold">
                  <Check className="w-4.5 h-4.5" />
                  <span>In Stock (Ready to dispatch)</span>
                </div>
              )}

              {/* Quantity selector */}
              {stockQuantity > 0 && (
                <div className="flex items-center gap-4.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-ivory/60">Quantity:</span>
                  <div className="flex items-center border border-gold-500/15 rounded bg-obsidian shadow-inner">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="p-2 text-ivory/60 hover:text-gold-400 transition-colors"
                      disabled={quantity <= 1}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-4.5 text-xs font-bold text-ivory">{quantity}</span>
                    <button
                      onClick={() => setQuantity((q) => Math.min(stockQuantity, q + 1))}
                      className="p-2 text-ivory/60 hover:text-gold-400 transition-colors"
                      disabled={quantity >= stockQuantity}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              {stockQuantity > 0 ? (
                <>
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 py-3.5 gold-gradient text-charcoal font-bold text-xs uppercase tracking-widest rounded shadow-md flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Add to Cart
                  </button>
                  <button
                    onClick={handleBuyNow}
                    className="flex-1 py-3.5 bg-gradient-to-r from-[#2d0b14] via-[#5c061e] to-[#2d0b14] border border-gold-500/15 text-gold-400 hover:text-gold-300 font-bold text-xs uppercase tracking-widest rounded shadow-md flex items-center justify-center transition-all"
                  >
                    Buy Now
                  </button>
                </>
              ) : (
                <button
                  disabled
                  className="w-full py-3.5 bg-[#151311] border border-gold-500/10 text-ivory/30 font-bold uppercase tracking-widest rounded cursor-not-allowed text-xs text-center"
                >
                  Sold Out
                </button>
              )}

              {/* Wishlist toggle */}
              <button
                onClick={handleShare}
                className="w-12 h-12 border border-gold-500/15 bg-[#151311] hover:bg-gold-500/5 hover:border-gold-500/40 rounded flex items-center justify-center text-gold-400 shrink-0 transition-colors"
                title="Share Product"
              >
                <Share2 className="w-5 h-5" />
              </button>
              <button
                onClick={() => toggleWishlist(id)}
                className={`w-12 h-12 border rounded flex items-center justify-center shrink-0 transition-colors bg-[#151311] ${
                  favorite
                    ? "border-gold-500/35 bg-gold-500/10 text-gold-400"
                    : "border-gold-500/15 hover:bg-gold-500/5 hover:border-gold-500/40 text-gold-400"
                }`}
                title={favorite ? "Remove from Wishlist" : "Add to Wishlist"}
              >
                <Heart className={`w-5 h-5 ${favorite ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Pincode check tool */}
            <div className="border border-gold-500/10 bg-[#151311]/20 rounded-xl p-4.5 space-y-3">
              <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] text-gold-400 flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-gold-500" /> Check Shipping Availability
              </h4>
              <form onSubmit={checkDelivery} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit Pincode (e.g. 700016)"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="flex-1 text-xs border border-gold-500/15 rounded bg-obsidian text-ivory placeholder-ivory/20 px-3 py-2.5 focus:outline-none focus:border-gold-500 font-mono tracking-widest"
                />
                <button
                  type="submit"
                  className="bg-charcoal border border-gold-500/20 hover:border-gold-400 text-gold-400 text-xs font-bold uppercase tracking-wider px-4 rounded-md transition-colors"
                >
                  Verify
                </button>
              </form>
              {deliveryMessage && (
                <p className="text-xs font-medium text-ivory/80 pt-1 leading-relaxed">{deliveryMessage}</p>
              )}
            </div>

            {/* Simple Trust details */}
            <div className="grid grid-cols-2 gap-4 text-[10px] font-bold uppercase tracking-wider text-ivory/60 pt-2">
              <div className="flex items-center gap-2">
                <ShieldIcon className="w-4.5 h-4.5 text-gold-400" />
                <span>100% Original Replica</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="w-4.5 h-4.5 text-gold-400" />
                <span>7-Day Replacements</span>
              </div>
            </div>

          </div>
        </div>

        {/* Tab specifications */}
        <div className="mt-16 border-t border-gold-500/10 pt-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-lg text-gold-400 tracking-wide">Product Details</h3>
              <p className="text-xs sm:text-sm text-ivory/70 leading-relaxed tracking-wide">
                {description}
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-lg text-gold-400 tracking-wide">Specifications</h3>
              <table className="w-full text-xs text-left">
                <tbody>
                  <tr className="border-b border-gold-500/10 py-2.5">
                    <th className="font-bold text-ivory/40 uppercase tracking-wider w-28 py-2.5">Material</th>
                    <td className="text-ivory py-2.5">{material}</td>
                  </tr>
                  <tr className="border-b border-gold-500/10 py-2.5">
                    <th className="font-bold text-ivory/40 uppercase tracking-wider py-2.5">Color Tone</th>
                    <td className="text-ivory py-2.5">{color}</td>
                  </tr>
                  <tr className="border-b border-gold-500/10 py-2.5">
                    <th className="font-bold text-ivory/40 uppercase tracking-wider py-2.5">Dimension</th>
                    <td className="text-ivory py-2.5">{size}</td>
                  </tr>
                  <tr className="border-b border-gold-500/10 py-2.5">
                    <th className="font-bold text-ivory/40 uppercase tracking-wider py-2.5">Occasion</th>
                    <td className="text-ivory py-2.5">{occasion}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif font-bold text-lg text-gold-400 tracking-wide">Jewelry Care</h3>
              <ul className="list-disc list-inside text-xs text-ivory/70 space-y-2.5 leading-relaxed tracking-wide">
                <li>Keep away from direct heat, water, perfume, and sprays.</li>
                <li>Clean with a dry, soft microfibre cotton cloth after wear.</li>
                <li>Store in an airtight plastic pouch or original box to prevent oxidation.</li>
                <li>Avoid wearing during sports or high moisture tasks.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Dynamic Reviews Panel */}
        <div className="mt-16 border-t border-gold-500/10 pt-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Review form */}
          <div className="bg-[#151311] border border-gold-500/10 rounded-2xl p-6.5 space-y-4 h-fit">
            <h3 className="font-serif font-bold text-lg text-ivory tracking-wide">Add a Review</h3>
            {reviewSuccess && (
              <p className="text-xs text-green-400 bg-green-950/20 p-2.5 rounded border border-green-500/20">
                {reviewSuccess}
              </p>
            )}
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-wider text-ivory/60 mb-1.5">Your Full Name</label>
                <input
                  type="text"
                  required
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  className="w-full text-xs border border-gold-500/15 rounded px-3.5 py-2.5 bg-obsidian text-ivory placeholder-ivory/20 focus:outline-none focus:border-gold-500"
                  placeholder="e.g. Anjali Bose"
                />
              </div>
              
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-wider text-ivory/60 mb-1.5">Rating Stars</label>
                <select
                  value={reviewRating}
                  onChange={(e) => setReviewRating(Number(e.target.value))}
                  className="w-full text-xs border border-gold-500/15 rounded px-3.5 py-2.5 bg-obsidian text-ivory focus:outline-none focus:border-gold-500"
                >
                  <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                  <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                  <option value={3}>⭐⭐⭐ (3 Stars)</option>
                  <option value={2}>⭐⭐ (2 Stars)</option>
                  <option value={1}>⭐ (1 Star)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-wider text-ivory/60 mb-1.5">Your Feedback Comment</label>
                <textarea
                  required
                  rows={4}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  className="w-full text-xs border border-gold-500/15 rounded px-3.5 py-2.5 bg-obsidian text-ivory placeholder-ivory/20 focus:outline-none focus:border-gold-500"
                  placeholder="What did you love about this jewelry design?"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 gold-gradient text-charcoal font-bold text-xs uppercase tracking-widest rounded shadow-sm hover:opacity-95 transition-opacity"
              >
                Submit Review
              </button>
            </form>
          </div>

          {/* Reviews List */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="font-serif font-bold text-lg text-ivory tracking-wide">
              Customer Reviews ({reviews.length})
            </h3>
            {reviews.length === 0 ? (
              <p className="text-xs text-ivory/40 py-4">No reviews yet for this product. Be the first to add a review!</p>
            ) : (
              <div className="divide-y divide-gold-500/10">
                {reviews.map((rev) => (
                  <div key={rev.id} className="py-5 first:pt-0">
                    <div className="flex justify-between items-center gap-2 mb-2">
                      <h4 className="text-xs font-bold text-ivory">{rev.userName}</h4>
                      <span className="text-[10px] text-ivory/40">
                        {new Date(rev.createdAt).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}
                      </span>
                    </div>
                    {/* Stars */}
                    <div className="flex text-gold-500 mb-2.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                           key={i}
                           className={`w-3.5 h-3.5 ${i < rev.rating ? "fill-current" : "opacity-30"}`}
                        />
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-ivory/70 leading-relaxed">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 border-t border-gold-500/10 pt-14">
            <h3 className="font-serif text-2xl font-bold text-ivory mb-8 tracking-wide">
              You May Also Like
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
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

function ShieldIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"
      />
    </svg>
  );
}
