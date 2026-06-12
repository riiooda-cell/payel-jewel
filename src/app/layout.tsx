import type { Metadata } from "next";
import { Cinzel, Outfit } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import PageTransition from "@/components/PageTransition";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Payel Jewel | Premium Imitation Jewelry Online",
  description: "Shop premium imitation jewelry online at Payel Jewel. Explore earrings, necklaces, bangles, rings, bridal jewelry, party wear jewelry, and elegant combo sets with secure UPI and Google Pay supported checkout.",
  metadataBase: new URL("https://www.payeljewel.com"),
  openGraph: {
    title: "Payel Jewel | Premium Imitation Jewelry Online",
    description: "Shop premium imitation jewelry online at Payel Jewel. Explore earrings, necklaces, bangles, rings, bridal jewelry, party wear jewelry, and elegant combo sets with secure UPI and Google Pay supported checkout.",
    url: "https://www.payeljewel.com",
    siteName: "Payel Jewel",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Payel Jewel - Premium Imitation Jewelry",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Payel Jewel | Premium Imitation Jewelry Online",
    description: "Shop premium imitation jewelry online at Payel Jewel.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${outfit.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-obsidian text-ivory font-sans">
        <AppProvider>
          <PageTransition>{children}</PageTransition>
        </AppProvider>
      </body>
    </html>
  );
}
