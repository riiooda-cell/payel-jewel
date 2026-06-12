import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import MobileStickyNav from "@/components/MobileStickyNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function AboutUsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-ivory pb-16 md:pb-0">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-1 space-y-12">
        {/* Editorial Heading */}
        <div className="text-center space-y-2">
          <span className="text-[10px] uppercase font-bold text-gold-400 tracking-widest block">
            Our Heritage
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold gold-text tracking-wide">
            The Story of Payel Jewel
          </h1>
          <div className="h-0.5 w-16 bg-gold-500 mx-auto mt-4" />
        </div>

        {/* Editorial Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-gold-300 tracking-wide">
              Affordable Luxury Crafted for Elegance
            </h2>
            <p className="text-xs sm:text-sm text-ivory/70 leading-relaxed">
              Payel Jewel is an online imitation jewelry brand created for women who love elegance, beauty, and affordable luxury. We believe that looking radiant should not be constrained by prices.
            </p>
            <p className="text-xs sm:text-sm text-ivory/70 leading-relaxed">
              Our brand offers stylish earrings, necklaces, bangles, rings, bridal sets, and party wear jewelry for every occasion. Every piece is hand-selected and verified for its quality, anti-tarnish coating, and premium finishing.
            </p>
          </div>
          <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-charcoal border border-gold-500/10 shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop"
              alt="Handcrafting premium necklaces"
              className="object-cover w-full h-full"
            />
          </div>
        </div>

        {/* Editorial Quote */}
        <div className="bg-charcoal border-l-4 border-gold-500 rounded-r-2xl p-6.5 text-center sm:text-left shadow-lg">
          <p className="font-serif text-base sm:text-lg italic text-ivory/90 leading-relaxed">
            "Payel Jewel was born from a simple vision: to bridge the gap between traditional Indian craftsmanship and modern lifestyle needs. We recreate the grand, royal textures of heritage gold and Kundan jewelry in lightweight, durable materials that are accessible to every woman."
          </p>
          <span className="text-xs uppercase font-bold tracking-wider text-gold-400 mt-3 block">
            — Founders, Payel Jewel
          </span>
        </div>

        {/* Brand Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6.5 text-center pt-4">
          <div className="space-y-2.5 p-5 border border-gold-500/10 rounded-xl bg-charcoal shadow-lg">
            <span className="text-xl">✨</span>
            <h3 className="font-serif font-bold text-sm sm:text-base text-gold-300">Design Excellence</h3>
            <p className="text-xs text-ivory/60 leading-relaxed">
              From ethnic jhumkas to modern daily wear studs, our designs combine heritage beauty with modern aesthetics.
            </p>
          </div>
          <div className="space-y-2.5 p-5 border border-gold-500/10 rounded-xl bg-charcoal shadow-lg">
            <span className="text-xl">💎</span>
            <h3 className="font-serif font-bold text-sm sm:text-base text-gold-300">Uncompromising Quality</h3>
            <p className="text-xs text-ivory/60 leading-relaxed">
              We employ advanced electroplating techniques to ensure long-lasting luster and hypoallergenic wearing safety.
            </p>
          </div>
          <div className="space-y-2.5 p-5 border border-gold-500/10 rounded-xl bg-charcoal shadow-lg">
            <span className="text-xl">🤝</span>
            <h3 className="font-serif font-bold text-sm sm:text-base text-gold-300">Absolute Trust</h3>
            <p className="text-xs text-ivory/60 leading-relaxed">
              We offer secure payments, transparent tracking nodes, and dedicated support to guarantee your peace of mind.
            </p>
          </div>
        </div>

      </main>

      <Footer />

      <SearchBar />
      
      <WhatsAppFloat />
      <MobileStickyNav />
    </div>
  );
}
