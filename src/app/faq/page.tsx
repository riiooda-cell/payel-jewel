import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import MobileStickyNav from "@/components/MobileStickyNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function FAQPage() {
  const faqs = [
    { q: "What materials do you use in Payel Jewel designs?", a: "We use premium alloy and brass bases, electroplated with rich 24K gold or rose gold. Accent details use Kundan glass, shell pearls, and AAA cubic zirconia (American Diamonds)." },
    { q: "Will this imitation jewelry tarnish or change color?", a: "Our jewelry features high-grade anti-tarnish coating. While imitation jewelry naturally oxidizes over time, keeping it away from moisture, sweat, and perfumes ensures it shines for years." },
    { q: "Is Cash on Delivery (COD) available?", a: "Yes, Cash on Delivery is available across most PIN codes in India. We also offer secure online checkouts via Google Pay, PhonePe, and major UPI providers." },
    { q: "How do I care for my imitation jewelry?", a: "Wipe your jewelry gently with a dry, soft cloth after wearing. Store it in an airtight plastic pouch or original Payel Jewel case. Avoid contact with water or chemical cosmetics." }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-ivory pb-16 md:pb-0">
      <Header />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-1 space-y-8">
        <h1 className="font-serif text-3xl font-bold gold-text border-b border-gold-500/10 pb-3 text-center sm:text-left">
          Frequently Asked Questions (FAQ)
        </h1>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-charcoal border border-gold-500/10 rounded-xl p-5.5 space-y-2 shadow-lg">
              <h3 className="font-serif font-bold text-base text-gold-300">
                ❓ {faq.q}
              </h3>
              <p className="text-xs sm:text-sm text-ivory/70 leading-relaxed pl-5">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </main>

      <Footer />

      <SearchBar />
      
      <WhatsAppFloat />
      <MobileStickyNav />
    </div>
  );
}
