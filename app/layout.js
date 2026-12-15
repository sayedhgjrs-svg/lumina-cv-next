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
  alternates: {
    canonical: "/",
  },
  title: {
    default:
      "Lumina CV | Free ATS-Friendly Resume Builder & AI Career Tools - عمل سيرة ذاتية مجاناً",
    template: "%s | Lumina CV - Free ATS Resume Builder",
  },
  description:
    "Build a professional ATS-friendly resume in minutes for free without registration. Includes ATS checker, PDF watermark studio, AI bullet improver, and HR email generator. اصنع CV احترافي عربي وإنجليزي مجاناً.",
  openGraph: {
    title:
      "Lumina CV 🚀 | Free ATS Resume Builder & Smart Career Tools - عمل سيرة ذاتية مجاناً",
    description:
      "Create an ATS-friendly CV in English or Arabic, check your resume score, merge PDFs, and generate HR cover emails — 100% free with no sign-up!",
    url: "https://luminacv.net",
    siteName: "Lumina CV",
    locale: "en_US",
    
        alternateLocale: ["ar_EG"],
    type: "website",
    images: [
      {
        url: "/og-image.jpeg",
        width: 1200,
        height: 630,
        alt: "Lumina CV - Free ATS Resume Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.jpeg"],
  },
};


  

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",

        "@id": "https://luminacv.net",
        name: "Lumina CV",
        url: "https://luminacv.net",
        email: "sayedaa098@gmail.com",
        description:
          "منصة مجانية لإنشاء السير الذاتية الاحترافية المتوافقة مع أنظمة ATS باللغتين العربية والإنجليزية بدون تسجيل وبدون علامة مائية.",
        sameAs: ["https://facebook.com"],
      },
      {
        "@type": "WebApplication",
        "@id": "https://luminacv.net",
        name: "Lumina CV - منشئ السيرة الذاتية الاحترافية",
        url: "https://luminacv.net",
        applicationCategory: "BusinessApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "منشئ السيرة الذاتية عربي وإنجليزي مجاناً بدون تسجيل",
          "اختبار القبول في أنظمة الفرز الآلي (ATS)",
          "استوديو دمج ووضع علامة مائية لملفات PDF",
          "مطور الجمل بالذكاء الاصطناعي وصانع رسالة الإيميل للـ HR",
          "حاسبة صافي الراتب ومحول العملات ومولد QR",
        ],
      },
    ],
  };

  return (
    <html lang="ar" dir="rtl" className="overflow-x-hidden">
      <body className={`${cairo.className} overflow-x-hidden`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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
