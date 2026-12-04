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
  metadataBase: new URL("https://luminacv.net"),
  title: {
    default: "عمل سيرة ذاتية احترافية مجاناً بدون تسجيل | Lumina CV",
    template: "%s | Lumina CV - أدوات التوظيف الذكية",
  },
  description:
    "اصنع CV احترافي عربي وإنجليزي متوافق مع أنظمة ATS في دقايق مجاناً. افحص سيرتك الذاتية، ادمج ملفات الـ PDF، واكتب رسالة التقديم بدون علامة مائية وبدون دفع أي رسوم.",
  openGraph: {
    title: "كنز مجاني لأي شاب بيدور على شغل! 🚀 | Lumina CV",
    description:
      "اعمل CV احترافي عربي وإنجليزي، وافحص هل هيعدي من الشركات (ATS) ولا لأ، وادمج شهاداتك في ملف PDF واحد.. ببلاش 100% ومن غير تسجيل!",
    url: "https://luminacv.net",
    siteName: "Lumina CV",
    locale: "ar_EG",
    type: "website",
  },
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
