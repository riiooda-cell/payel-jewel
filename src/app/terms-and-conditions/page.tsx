import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import MobileStickyNav from "@/components/MobileStickyNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-ivory pb-16 md:pb-0">
      <Header />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-1 space-y-6 text-sm text-ivory/70 leading-relaxed">
        <h1 className="font-serif text-3xl font-bold gold-text border-b border-gold-500/10 pb-3 text-center sm:text-left">
          Terms & Conditions
        </h1>
        
        <p>Last updated: June 12, 2026</p>

        <section className="space-y-2.5">
          <h2 className="font-serif text-lg font-bold text-gold-300">Use of Service</h2>
          <p>
            By accessing www.payeljewel.com and purchasing our imitation jewelry, you agree to these Terms. You must provide accurate information during checkouts.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-lg font-bold text-gold-300">Product Descriptions & Accuracy</h2>
          <p>
            We attempt to display colors and details as accurately as possible. However, actual colors depend on your screen characteristics. Small handcraft variances may occur.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-lg font-bold text-gold-300">Prices & Payment Options</h2>
          <p>
            All listed prices are in Indian Rupees (INR) and are inclusive of GST. We reserve the right to modify prices or terminate discount coupons without prior notice.
          </p>
        </section>
      </main>

      <Footer />

      <SearchBar />
      
      <WhatsAppFloat />
      <MobileStickyNav />
    </div>
  );
}
