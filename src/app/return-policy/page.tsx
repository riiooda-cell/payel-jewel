import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import MobileStickyNav from "@/components/MobileStickyNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function ReturnPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-ivory pb-16 md:pb-0">
      <Header />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-1 space-y-6 text-sm text-ivory/70 leading-relaxed">
        <h1 className="font-serif text-3xl font-bold gold-text border-b border-gold-500/10 pb-3 text-center sm:text-left">
          Return, Refund, & Exchange Policy
        </h1>
        
        <p>Last updated: June 12, 2026</p>

        <section className="space-y-2.5">
          <h2 className="font-serif text-lg font-bold text-gold-300">7-Day Replacement Policy</h2>
          <p>
            Due to the delicate nature of imitation jewelry, we offer a **7-day replacement window** for products that arrive damaged, defective, or incorrect.
          </p>
          <p>
            To qualify for a free exchange or replacement:
          </p>
          <ul className="list-disc list-inside space-y-1.5 pl-2 text-ivory/85">
            <li>You must report the issue within 7 days of delivery.</li>
            <li>The jewelry must be unused, tag-attached, and returned in its original premium casing box.</li>
            <li>A parcel unboxing video showing the damage upon opening is highly recommended for swift approval.</li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-lg font-bold text-gold-300">Exchange Process</h2>
          <ol className="list-decimal list-inside space-y-1.5 pl-2 text-ivory/85">
            <li>Message our support line on WhatsApp (+91 98765 43210) or email photos/videos to support@payeljewel.com.</li>
            <li>Once approved, our courier partners will initiate a reverse pickup from your shipping address.</li>
            <li>If pickup isn't available in your region, we request you self-ship, and we will reimburse delivery costs.</li>
            <li>Upon receiving and inspecting the returned item, your replacement product will be shipped out within 48 hours.</li>
          </ol>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-lg font-bold text-gold-300">Refund Details</h2>
          <p>
            If a replacement is out of stock, we will issue a full refund back to your original payment method (Bank account for UPI/UPI apps, or bank transfer for COD). Refund processing takes 3-5 business days once verified.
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
