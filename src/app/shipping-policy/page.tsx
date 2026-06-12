import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import MobileStickyNav from "@/components/MobileStickyNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-ivory pb-16 md:pb-0">
      <Header />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-1 space-y-6 text-sm text-ivory/70 leading-relaxed">
        <h1 className="font-serif text-3xl font-bold gold-text border-b border-gold-500/10 pb-3 text-center sm:text-left">
          Shipping & Delivery Policy
        </h1>
        
        <p>Last updated: June 12, 2026</p>

        <section className="space-y-2.5">
          <h2 className="font-serif text-lg font-bold text-gold-300">Shipping Coverage & Rates</h2>
          <p>
            We deliver to all pin codes across India through partnerships with premium logistics carriers (primarily Bluedart, Delhivery, and DTDC).
          </p>
          <ul className="list-disc list-inside space-y-1.5 pl-2 text-ivory/85">
            <li><strong>Orders above ₹999</strong>: Eligible for <strong>FREE Standard Shipping</strong>.</li>
            <li><strong>Orders below ₹999</strong>: Charged a flat shipping fee of <strong>₹99</strong>.</li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-lg font-bold text-gold-300">Dispatch & Delivery Timelines</h2>
          <p>
            We strive to dispatch orders within 24-48 hours of payment verification or Cash on Delivery confirmation.
          </p>
          <ul className="list-disc list-inside space-y-1.5 pl-2 text-ivory/85">
            <li><strong>Metro Cities</strong>: 2 to 4 business days post dispatch.</li>
            <li><strong>Non-Metro Cities / Towns</strong>: 3 to 6 business days post dispatch.</li>
            <li><strong>Northeast & Remote Regions</strong>: 5 to 8 business days post dispatch.</li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-lg font-bold text-gold-300">Tracking Your Shipment</h2>
          <p>
            Once your order leaves our warehouse, a dispatch notification email and SMS will be sent containing your shipment tracking link and AWB number. You can also monitor delivery progress directly on our <a href="/track-order" className="text-gold-400 font-bold hover:underline">Track Order page</a>.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-lg font-bold text-gold-300">Contact Details for Shipping Concerns</h2>
          <p>
            If you encounter delays or address errors, please message our support center immediately on WhatsApp or email <a href="mailto:support@payeljewel.com" className="text-gold-400 font-bold hover:underline">support@payeljewel.com</a>.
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
