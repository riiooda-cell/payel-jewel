"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import MobileStickyNav from "@/components/MobileStickyNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && msg) {
      setSuccess(true);
      setName("");
      setEmail("");
      setMsg("");
      setTimeout(() => setSuccess(false), 5000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-ivory pb-16 md:pb-0">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 w-full flex-1">
        
        {/* Title */}
        <div className="text-center space-y-2 mb-12">
          <span className="text-[10px] uppercase font-bold text-gold-400 tracking-widest block">
            Get In Touch
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold gold-text tracking-wide">
            Contact Payel Jewel
          </h1>
          <div className="h-0.5 w-16 bg-gold-500 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
          
          {/* Column 1: Contact Coordinates & Details (1 Col) */}
          <div className="space-y-6">
            <div className="bg-charcoal border border-gold-500/10 rounded-2xl p-6.5 shadow-lg space-y-5 h-full">
              <h3 className="font-serif font-bold text-lg text-gold-300 border-b border-gold-500/10 pb-2">
                Help & Showroom Details
              </h3>

              <div className="space-y-5 text-xs text-ivory/70 leading-relaxed">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-gold-300 font-bold block mb-0.5">Showroom Address</strong>
                    <span>
                      Payel Jewel Showroom, <br />
                      12/A Park Street, Chowringhee, <br />
                      Kolkata, West Bengal - 700016
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-gold-300 font-bold block mb-0.5">Call Support</strong>
                    <a href="tel:+919876543210" className="hover:text-gold-450 text-gold-400 font-semibold block">
                      +91 98765 43210
                    </a>
                    <span className="text-[10px] text-ivory/40 block mt-0.5">Mon - Sat, 10:00 AM - 7:00 PM</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-gold-300 font-bold block mb-0.5">Email Queries</strong>
                    <a href="mailto:support@payeljewel.com" className="hover:text-gold-450 text-gold-400 font-semibold block">
                      support@payeljewel.com
                    </a>
                    <a href="mailto:sales@payeljewel.com" className="hover:text-gold-450 text-gold-400 font-semibold block">
                      sales@payeljewel.com
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp direct block */}
              <div className="border-t border-gold-500/10 pt-5 space-y-3">
                <span className="text-xs text-ivory/60 block">Need instant support on designs or order tracking?</span>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-md text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Interactive Contact Form (2 Cols) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-charcoal border border-gold-500/10 rounded-2xl p-6 sm:p-8 shadow-lg space-y-5">
              <h3 className="font-serif font-bold text-lg text-gold-300 border-b border-gold-500/10 pb-2">
                Send Us a Message
              </h3>

              {success && (
                <p className="text-xs font-medium text-green-400 bg-green-950/20 border border-green-900/35 p-3 rounded-md">
                  🎉 Thank you for writing to Payel Jewel! Our customer support representatives will respond to your query within 24 hours.
                </p>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gold-300 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 placeholder-ivory/20"
                      placeholder="e.g. Priya Sharma"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gold-300 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 placeholder-ivory/20"
                      placeholder="e.g. priya@gmail.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gold-300 mb-1">Your Message *</label>
                  <textarea
                    required
                    rows={5}
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    className="w-full text-xs border border-gold-500/20 rounded-md px-3.5 py-2.5 bg-obsidian text-ivory focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 placeholder-ivory/20"
                    placeholder="Briefly describe what you would like assistance with..."
                  />
                </div>

                <button
                  type="submit"
                  className="py-3 px-8 gold-gradient text-obsidian hover:brightness-110 font-bold text-xs rounded-md shadow-md uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" /> Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Showroom Map Section */}
        <div className="mt-12 space-y-4">
          <h3 className="font-serif font-bold text-xl text-gold-300 border-b border-gold-500/10 pb-2">
            Retail Showroom Location Map
          </h3>
          {/* Stylized Maps Emulator */}
          <div className="w-full h-80 rounded-2xl border border-gold-500/10 bg-charcoal overflow-hidden flex flex-col justify-center items-center text-center p-6 relative shadow-lg">
            {/* Grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(223,186,107,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(223,186,107,0.06)_1px,transparent_1px)] bg-[size:24px_24px] opacity-40" />
            
            <div className="relative z-10 space-y-3 max-w-sm">
              <div className="w-12 h-12 bg-gold-500/10 text-gold-400 rounded-full flex items-center justify-center mx-auto shadow-md border border-gold-500/20">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-gold-300">Park Street Showroom, Kolkata</h4>
                <p className="text-xs text-ivory/50 mt-1 leading-relaxed">
                  Located near Chowringhee metro gate, right adjacent to the Park Hotel. Walk in to explore bridal sets in person.
                </p>
              </div>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex py-1.5 px-4 gold-gradient text-obsidian text-[10px] font-bold uppercase rounded hover:brightness-110 transition-all shadow-md cursor-pointer"
              >
                Open Google Maps
              </a>
            </div>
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
