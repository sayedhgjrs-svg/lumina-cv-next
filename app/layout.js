import "./globals.css";
import { Cairo } from "next/font/google";
import Script from "next/script";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingTools from "@/components/FloatingTools";
import CookieBanner from "@/CookieBanner";

const cairo = Cairo({ subsets: ["arabic", "latin"] });

export const metadata = {
  title: "Lumina CV ✨",
  description: "Free bilingual CV builder and career tools",
  verification: {
    google: "S-rh_-RW8zgz3SAFzh5DJBPRVv0ejYZPQd...",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.className}>
        <Script
          src="https://googletagmanager.com/gtag/js?id=G-CGJMGF2ES0"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-CGJMGF2ES0');
          `}
        </Script>
        <Providers>
          <Navbar />
          <main className="max-w-6xl mx-auto px-4">{children}</main>
          <FloatingTools />
          <CookieBanner />
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
