import "./globals.css";
import { Cairo } from "next/font/google";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingTools from "@/components/FloatingTools";
import CookieBanner from "@/CookieBanner";

const cairo = Cairo({ subsets: ["arabic", "latin"], weight: ["400", "600", "700", "800"] });

export const metadata = {
  title: "Lumina CV ✨",
  description: "Free bilingual CV builder and career tools",
    verification: {
    google: 'S-rh_-RW8zgz3SAFzh5DJBPRVv0ejYZPQc0qQrPbCbg',
  },

};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.className}>
        <Providers>
          <Navbar />
          <main className="max-w-6xl mx-auto px-4 py-8 min-h-screen">{children}</main>
          <FloatingTools />
          <CookieBanner />
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
