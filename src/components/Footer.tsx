import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0b0a09] text-ivory/80 pt-20 pb-8 border-t border-gold-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Brand Info */}
          <div className="space-y-5">
            <Link href="/" className="flex flex-col group">
              <span className="font-serif text-2xl font-semibold tracking-[0.05em] gold-text">
                Payel Jewel
              </span>
              <span className="text-[8px] uppercase tracking-[0.3em] text-gold-400/60 font-bold mt-0.5">
                Premium Imitation Jewelry
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-ivory/60 leading-relaxed max-w-sm">
              Payel Jewel — Premium imitation jewelry crafted for elegance, beauty, and everyday confidence. Experience affordable luxury.
            </p>
            <div className="flex space-x-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-charcoal border border-gold-500/15 flex items-center justify-center text-gold-400 hover:bg-gold-500 hover:text-charcoal hover:border-gold-500 transition-all shadow-sm"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-charcoal border border-gold-500/15 flex items-center justify-center text-gold-400 hover:bg-gold-500 hover:text-charcoal hover:border-gold-500 transition-all shadow-sm"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-charcoal border border-gold-500/15 flex items-center justify-center text-gold-400 hover:bg-green-600 hover:text-white hover:border-green-600 transition-all shadow-sm font-bold text-xs"
                aria-label="WhatsApp"
              >
                WA
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gold-400 font-serif text-sm font-bold uppercase tracking-[0.2em] mb-6">
              Shop Categories
            </h3>
            <ul className="space-y-3.5 text-xs">
              <li>
                <Link href="/shop" className="text-ivory/70 hover:text-gold-400 transition-colors flex items-center gap-1.5 group font-semibold uppercase tracking-wider">
                  <ArrowRight className="w-3 h-3 text-gold-500 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/category/earrings" className="text-ivory/70 hover:text-gold-400 transition-colors flex items-center gap-1.5 group font-semibold uppercase tracking-wider">
                  <ArrowRight className="w-3 h-3 text-gold-500 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                  Earrings
                </Link>
              </li>
              <li>
                <Link href="/category/necklaces" className="text-ivory/70 hover:text-gold-400 transition-colors flex items-center gap-1.5 group font-semibold uppercase tracking-wider">
                  <ArrowRight className="w-3 h-3 text-gold-500 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                  Necklaces
                </Link>
              </li>
              <li>
                <Link href="/category/bangles" className="text-ivory/70 hover:text-gold-400 transition-colors flex items-center gap-1.5 group font-semibold uppercase tracking-wider">
                  <ArrowRight className="w-3 h-3 text-gold-500 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                  Bangles
                </Link>
              </li>
              <li>
                <Link href="/category/rings" className="text-ivory/70 hover:text-gold-400 transition-colors flex items-center gap-1.5 group font-semibold uppercase tracking-wider">
                  <ArrowRight className="w-3 h-3 text-gold-500 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                  Rings
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service Policies */}
          <div>
            <h3 className="text-gold-400 font-serif text-sm font-bold uppercase tracking-[0.2em] mb-6">
              Customer Support
            </h3>
            <ul className="space-y-3.5 text-xs">
              <li>
                <Link href="/track-order" className="text-ivory/70 hover:text-gold-400 transition-colors flex items-center gap-1.5 group font-semibold uppercase tracking-wider">
                  <ArrowRight className="w-3 h-3 text-gold-500 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                  Track Order
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="text-ivory/70 hover:text-gold-400 transition-colors flex items-center gap-1.5 group font-semibold uppercase tracking-wider">
                  <ArrowRight className="w-3 h-3 text-gold-500 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/return-policy" className="text-ivory/70 hover:text-gold-400 transition-colors flex items-center gap-1.5 group font-semibold uppercase tracking-wider">
                  <ArrowRight className="w-3 h-3 text-gold-500 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                  Return & Refund
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-ivory/70 hover:text-gold-400 transition-colors flex items-center gap-1.5 group font-semibold uppercase tracking-wider">
                  <ArrowRight className="w-3 h-3 text-gold-500 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-ivory/70 hover:text-gold-400 transition-colors flex items-center gap-1.5 group font-semibold uppercase tracking-wider">
                  <ArrowRight className="w-3 h-3 text-gold-500 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-gold-400 font-serif text-sm font-bold uppercase tracking-[0.2em] mb-6">
              Showroom Coordinates
            </h3>
            <ul className="space-y-4.5 text-xs text-ivory/70">
              <li className="flex items-start space-x-3.5">
                <MapPin className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Payel Jewel Showroom, <br />
                  12/A Park Street, Chowringhee, <br />
                  Kolkata, West Bengal - 700016
                </span>
              </li>
              <li className="flex items-center space-x-3.5">
                <Phone className="w-4.5 h-4.5 text-gold-500 shrink-0" />
                <a href="tel:+919876543210" className="hover:text-gold-400 transition-colors font-semibold">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center space-x-3.5">
                <Mail className="w-4.5 h-4.5 text-gold-500 shrink-0" />
                <a href="mailto:support@payeljewel.com" className="hover:text-gold-400 transition-colors font-semibold">
                  support@payeljewel.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-gold-500/10 text-center flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-ivory/40">
          <p>© {currentYear} Payel Jewel. Designed for elite elegance. All rights reserved.</p>
          <div className="flex gap-4.5">
            <span className="hover:text-gold-400">Google Pay / UPI Accepted</span>
            <span className="text-gold-500/20">•</span>
            <span className="hover:text-gold-400">100% Secured Gateway</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
