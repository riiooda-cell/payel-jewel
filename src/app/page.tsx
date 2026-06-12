"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import CartDrawer from "@/components/CartDrawer";
import SearchBar from "@/components/SearchBar";
import MobileStickyNav from "@/components/MobileStickyNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { ArrowRight, ShieldCheck, Truck, RotateCcw, Award, PhoneCall, Gift, Heart, ShoppingBag } from "lucide-react";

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

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [heroSlide, setHeroSlide] = useState(0);

  // Countdown Timer State
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  // Hero slides data
  const heroSlides = [
    {
      title: "Timeless Elegance",
      subtitle: "Premium Imitation Jewelry for Every Occasion",
      desc: "Discover elegant earrings, necklaces, bangles, rings, bridal sets, and party wear jewelry designed to make every look shine.",
      image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=1400&auto=format&fit=crop",
      cta: "Shop The Collection",
      link: "/shop",
    },
    {
      title: "Royal Bridal Sets",
      subtitle: "Crafted for Your Special Day",
      desc: "Explore heavy Kundan and gold plated heritage wedding jewelry that radiates pure traditional luxury without the premium price tag.",
      image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=1400&auto=format&fit=crop",
      cta: "Explore Bridal Sets",
      link: "/category/bridal-jewelry",
    },
    {
      title: "Everyday Confidence",
      subtitle: "Chic, Affordable, & Hypoallergenic Styles",
      desc: "From office wear studs to delicate bracelets, find minimal jewelry designed to elevate your everyday outfit with ease.",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1400&auto=format&fit=crop",
      cta: "Browse Daily Wear",
      link: "/shop?occasion=Daily Wear",
    }
  ];

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        if (res.ok) {
          const data = await res.json();
          setProducts(data.products);
        }
      } catch (err) {
        console.error("Failed to load products for homepage", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Hero carousel auto-rotate
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(slideTimer);
  }, []);

  // Countdown timer clock ticking
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 24, minutes: 0, seconds: 0 }; // reset
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Filter lists
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);

  // Categories list
  const featuredCategories = [
    { name: "Earrings", slug: "earrings", image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=400&auto=format&fit=crop" },
    { name: "Necklaces", slug: "necklaces", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=400&auto=format&fit=crop" },
    { name: "Bangles", slug: "bangles", image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=400&auto=format&fit=crop" },
    { name: "Rings", slug: "rings", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=400&auto=format&fit=crop" },
    { name: "Bridal Sets", slug: "bridal-jewelry", image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=400&auto=format&fit=crop" },
    { name: "Combo Sets", slug: "combo-sets", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=400&auto=format&fit=crop" },
  ];

  const trustBadges = [
    { icon: <ShieldCheck className="w-8 h-8 text-gold-500" />, title: "Secure Checkout", desc: "100% verified SSL checkout" },
    { icon: <Gift className="w-8 h-8 text-gold-500" />, title: "UPI / Google Pay", desc: "One-click instant payment sheet" },
    { icon: <Award className="w-8 h-8 text-gold-500" />, title: "Premium Quality", desc: "Anti-tarnish, durable plating" },
    { icon: <Truck className="w-8 h-8 text-gold-500" />, title: "Fast Delivery", desc: "Dispatched within 24-48 hours" },
    { icon: <RotateCcw className="w-8 h-8 text-gold-500" />, title: "Easy Returns", desc: "7-day hassle-free replacement" },
    { icon: <PhoneCall className="w-8 h-8 text-gold-500" />, title: "Dedicated Support", desc: "24/7 WhatsApp help center" },
  ];

  const testimonials = [
    { name: "Priya Sharma", rating: 5, comment: "I ordered the Royal Gold Jhumkas. They look absolutely stunning! They sparkle exactly like real gold and the customer support was extremely prompt on WhatsApp.", location: "Mumbai" },
    { name: "Megha Gupta", rating: 5, comment: "The Bridal Jewelry Set was perfect for my wedding ceremony. It has a beautiful Kundan shine and is incredibly detailed. Worth every single rupee!", location: "Delhi" },
    { name: "Ritu Verma", rating: 4, comment: "Excellent customer service and very fast shipping to Bangalore. The packaging in the premium gift box made it feel like a luxury purchase.", location: "Bangalore" },
  ];

  const instagramShots = [
    "https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=300&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=300&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=300&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=300&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=300&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=300&auto=format&fit=crop",
  ];

  return (
    <div className="min-h-screen flex flex-col bg-obsidian pb-16 md:pb-0">
      <Header />

      {/* Hero Section */}
      <section className="relative w-full h-[520px] md:h-[620px] overflow-hidden bg-obsidian">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              heroSlide === index ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {/* Background Image Overlay */}
            <div className="absolute inset-0 bg-black/60 z-1" />
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[6000ms] scale-102 ease-out"
            />
            {/* Content Container */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-start text-ivory">
              <span className="text-gold-400 font-semibold uppercase tracking-[0.25em] text-xs sm:text-sm mb-3.5 animate-fade-up">
                {slide.subtitle}
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-wide leading-tight max-w-2xl mb-4.5">
                {slide.title}
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-ivory/80 max-w-lg mb-8 leading-relaxed tracking-wide">
                {slide.desc}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href={slide.link}
                  className="py-3.5 px-8 gold-gradient text-charcoal font-bold text-xs uppercase tracking-widest rounded shadow-md hover:opacity-90 transition-opacity"
                >
                  {slide.cta}
                </Link>
                <Link
                  href="/shop"
                  className="py-3.5 px-8 border border-gold-500/30 hover:bg-gold-500/10 text-gold-400 hover:border-gold-500/60 font-bold text-xs uppercase tracking-widest rounded transition-all"
                >
                  Explore Collection
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2.5">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setHeroSlide(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                heroSlide === idx ? "bg-gold-500 w-6" : "bg-ivory/30"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Featured Categories Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full bg-obsidian">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-[10px] text-gold-400 uppercase font-bold tracking-[0.25em] block mb-2">
            Curated Collections
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory tracking-wide">
            Shop by Category
          </h2>
          <div className="h-[1px] w-28 bg-gradient-to-r from-transparent via-gold-500/40 to-transparent mx-auto mt-4.5" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {featuredCategories.map((cat) => (
            <Link
              key={cat.name}
              href={`/category/${cat.slug}`}
              className="bg-charcoal border border-gold-500/10 rounded-2xl overflow-hidden text-center p-4 group hover:border-gold-500/35 hover:shadow-[0_0_20px_rgba(212,175,55,0.05)] transition-all duration-300 flex flex-col justify-between"
            >
              <div className="aspect-square rounded-xl overflow-hidden bg-obsidian/40 mb-3.5 relative border border-gold-500/5">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="object-cover w-full h-full group-hover:scale-108 transition-transform duration-500"
                />
              </div>
              <h3 className="font-serif text-ivory group-hover:text-gold-400 font-medium text-sm sm:text-base tracking-wide transition-colors mb-1.5">
                {cat.name}
              </h3>
              <span className="text-[9px] text-gold-400 font-bold uppercase tracking-widest block opacity-75 group-hover:opacity-100 transition-opacity">
                Explore Now
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Selling Section */}
      <section className="py-20 bg-charcoal/30 border-y border-gold-500/10 px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-4">
            <div>
              <span className="text-[10px] text-gold-400 uppercase font-bold tracking-[0.25em] block mb-1">
                Customer Favorites
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory tracking-wide">
                Best Selling Products
              </h2>
            </div>
            <Link
              href="/shop?sort=popularity"
              className="py-2.5 px-5 border border-gold-500/25 text-gold-400 hover:bg-gold-500/10 hover:text-gold-300 rounded text-xs font-bold uppercase tracking-wider transition-all duration-300"
            >
              View All Best Sellers
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse bg-[#151311] border border-gold-500/10 rounded-xl h-80" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {bestSellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bridal Collection Promo banner */}
      <section className="relative h-[400px] md:h-[480px] w-full overflow-hidden bg-obsidian border-b border-gold-500/10">
        <div className="absolute inset-0 bg-black/65 z-1" />
        <img
          src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=1200&auto=format&fit=crop"
          alt="Bridal Kundan Necklace Set"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center text-ivory space-y-4">
          <span className="text-gold-400 font-semibold uppercase tracking-[0.25em] text-xs sm:text-sm">
            Royal Heritage Collection
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide leading-tight max-w-2xl">
            Stunning Bridal Sets Crafted for Royalty
          </h2>
          <p className="text-xs sm:text-sm max-w-md text-ivory/80 leading-relaxed pb-3">
            Add traditional grandeur to your wedding attire with heavy choker sets, maang tikkas, and jhumkas. Made with anti-tarnish plating and ruby drops.
          </p>
          <Link
            href="/category/bridal-jewelry"
            className="py-3.5 px-8 gold-gradient text-charcoal font-bold text-xs uppercase tracking-widest rounded shadow-md hover:opacity-90 transition-opacity"
          >
            Explore Bridal Collection
          </Link>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full bg-obsidian">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-4">
          <div>
            <span className="text-[10px] text-gold-400 uppercase font-bold tracking-[0.25em] block mb-1">
              Fresh Additions
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory tracking-wide">
              New Arrivals Collection
            </h2>
          </div>
          <Link
            href="/shop?sort=latest"
            className="py-2.5 px-5 border border-gold-500/25 text-gold-400 hover:bg-gold-500/10 hover:text-gold-300 rounded text-xs font-bold uppercase tracking-wider transition-all duration-300"
          >
            View New Arrivals
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse bg-[#151311] border border-gold-500/10 rounded-xl h-80" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Countdown Timer / Festive Offer Section */}
      <section className="py-16 bg-gradient-to-r from-[#2d0b14] via-[#5c061e] to-[#2d0b14] text-cream px-4 sm:px-6 lg:px-8 w-full shadow-inner relative overflow-hidden border-y border-gold-500/15">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/30 rounded-full blur-3xl" />

        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
          <div className="space-y-4 text-center md:text-left">
            <span className="text-gold-200/90 text-[10px] font-bold uppercase tracking-widest flex items-center justify-center md:justify-start gap-2">
              <Gift className="w-4 h-4 text-gold-400" />
              Limited Time Sale
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight text-ivory">
              Flat 10% Off on Selected Styles!
            </h2>
            <p className="text-ivory/80 text-xs sm:text-sm max-w-md">
              Elevate your festive look today. Apply coupon code <strong className="text-gold-300">PAYELGOLD</strong> at checkout. Offer expires shortly!
            </p>
            {/* Countdown box */}
            <div className="flex justify-center md:justify-start items-center gap-3 pt-2">
              <div className="flex flex-col items-center">
                <span className="bg-[#151311]/70 border border-gold-500/15 w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg text-gold-400 shadow-md">
                  {timeLeft.hours.toString().padStart(2, "0")}
                </span>
                <span className="text-[9px] text-ivory/60 mt-1.5 uppercase font-bold tracking-wider">Hours</span>
              </div>
              <span className="text-lg font-bold text-gold-400/60">:</span>
              <div className="flex flex-col items-center">
                <span className="bg-[#151311]/70 border border-gold-500/15 w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg text-gold-400 shadow-md">
                  {timeLeft.minutes.toString().padStart(2, "0")}
                </span>
                <span className="text-[9px] text-ivory/60 mt-1.5 uppercase font-bold tracking-wider">Mins</span>
              </div>
              <span className="text-lg font-bold text-gold-400/60">:</span>
              <div className="flex flex-col items-center">
                <span className="bg-[#151311]/70 border border-gold-500/15 w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg text-gold-400 shadow-md">
                  {timeLeft.seconds.toString().padStart(2, "0")}
                </span>
                <span className="text-[9px] text-ivory/60 mt-1.5 uppercase font-bold tracking-wider">Secs</span>
              </div>
            </div>
          </div>
          <div className="shrink-0">
            <Link
              href="/shop"
              className="py-3.5 px-9 gold-gradient text-charcoal font-bold rounded shadow-lg transition-colors tracking-widest text-xs uppercase flex items-center gap-2 hover:opacity-90"
            >
              Shop Offers Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Badge Section */}
      <section className="py-20 border-b border-gold-500/10 bg-[#151311]/20 px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
            {trustBadges.map((badge, index) => (
              <div key={index} className="space-y-3 flex flex-col items-center group">
                <div className="p-3.5 bg-charcoal border border-gold-500/10 rounded-2xl group-hover:scale-108 group-hover:border-gold-500/35 transition-all duration-300 shadow-sm text-gold-400">
                  {badge.icon}
                </div>
                <h3 className="text-ivory group-hover:text-gold-400 transition-colors font-serif font-semibold text-sm sm:text-base">
                  {badge.title}
                </h3>
                <p className="text-[11px] text-ivory/50 leading-relaxed max-w-[140px]">
                  {badge.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full bg-obsidian">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-[10px] text-gold-400 uppercase font-bold tracking-[0.25em] block mb-2">
            Reviews
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory tracking-wide">
            Loved by Customers
          </h2>
          <div className="h-[1px] w-28 bg-gradient-to-r from-transparent via-gold-500/40 to-transparent mx-auto mt-4.5" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <div
              key={index}
              className="bg-charcoal border border-gold-500/10 rounded-2xl p-6.5 shadow-md space-y-4 hover:border-gold-500/30 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex text-gold-500">
                {[...Array(test.rating)].map((_, i) => (
                  <StarIcon key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-ivory/70 text-xs sm:text-sm italic leading-relaxed">
                "{test.comment}"
              </p>
              <div className="pt-3 border-t border-gold-500/10 flex justify-between items-center text-[11px]">
                <span className="font-bold text-ivory">{test.name}</span>
                <span className="text-ivory/40 font-medium">{test.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Gallery Section */}
      <section className="py-20 bg-charcoal/20 border-t border-gold-500/10 w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-[10px] text-gold-400 uppercase font-bold tracking-[0.25em] block mb-1">
              Social Media
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ivory tracking-wide">
              #PayelJewelStyle
            </h2>
            <p className="text-xs text-ivory/50 mt-2">
              Follow us on Instagram for styling ideas, reels, and new arrivals launches.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {instagramShots.map((url, index) => (
              <div
                key={index}
                className="aspect-square bg-charcoal border border-gold-500/10 rounded-xl overflow-hidden shadow-sm relative group"
              >
                <img
                  src={url}
                  alt={`Lifestyle Jewelry ${index + 1}`}
                  className="object-cover w-full h-full group-hover:scale-108 transition-transform duration-500"
                />
                {/* Instagram Icon Hover overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                  <span className="text-charcoal text-[10px] font-bold uppercase tracking-wider bg-gold-400 px-3.5 py-1.5 rounded-full">
                    View Post
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-[#151311] border-t border-gold-500/10 px-4 sm:px-6 lg:px-8 w-full text-center relative overflow-hidden">
        <div className="max-w-2xl mx-auto space-y-5 relative z-10">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gold-400 tracking-wide">
            Join The Premium Circle
          </h2>
          <p className="text-ivory/65 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
            Subscribe to get early access to our bridal collection launches, secret promo coupons, and style guides.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for subscribing to Payel Jewel updates!");
            }}
            className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto pt-2"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              required
              className="flex-1 text-xs border border-gold-500/15 rounded bg-obsidian text-ivory placeholder-ivory/20 px-4 py-3 focus:outline-none focus:border-gold-500 uppercase tracking-widest font-semibold"
            />
            <button
              type="submit"
              className="gold-gradient text-charcoal text-xs font-bold uppercase tracking-widest py-3 px-6 rounded shadow-md hover:opacity-95 transition-opacity shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <Footer />

      {/* Global Drawers & Modals */}
      <CartDrawer />
      <SearchBar />
      
      {/* Sticky Widgets */}
      <WhatsAppFloat />
      <MobileStickyNav />
    </div>
  );
}

// Simple internal icon helpers
function StarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
