import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import MobileStickyNav from "@/components/MobileStickyNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-ivory pb-16 md:pb-0">
      <Header />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-1 space-y-6 text-sm text-ivory/70 leading-relaxed">
        <h1 className="font-serif text-3xl font-bold gold-text border-b border-gold-500/10 pb-3 text-center sm:text-left">
          Privacy Policy
        </h1>
        
        <p>Last updated: June 12, 2026</p>

        <section className="space-y-2.5">
          <h2 className="font-serif text-lg font-bold text-gold-300">Information Collection</h2>
          <p>
            We collect personal data that you share during account signup, cart updates, and checkouts, including your name, shipping address, phone number, and email.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-lg font-bold text-gold-300">Information Usage</h2>
          <p>
            Your information is primarily used to process orders, securely verify transactions, manage deliveries, and send updates regarding tracking links or festive discount codes.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-lg font-bold text-gold-300">Secure Payment Processing</h2>
          <p>
            Payment transactions are processed securely through Indian gateways like Razorpay. Payel Jewel does not view or store credit card details or bank passwords on our servers.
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
