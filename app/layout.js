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
    other: {
      "dfdcf2ffe7bfdb9ecd45641f90067225f26afaa1":
        "dfdcf2ffe7bfdb9ecd45641f90067225f26afaa1",
    },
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
    <html lang="ar" dir="rtl">
      <body className={cairo.className}>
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

        {/* كود إعلان HilltopAds - In-Page Push */}
        <Script id="hilltopads-inpage-push" strategy="afterInteractive">
          {`
            (function(zjl){
            var d = document,
                s = d.createElement('script'),
                l = d.currentScript || d.scripts[d.scripts.length - 1];
            s.settings = zjl || {};
            s.src = "\/\/unfoldedtrade.com\/b\/X\/V.sVdPGwlB0tYgW\/cb\/reemc9CueZhUel\/kJPzTDcj3\/MYz\/A\/2XO\/D\/Ect_NGzYcVzOMKD\/Y\/4mN\/QO";
            s.async = true;
            s.referrerPolicy = 'no-referrer-when-downgrade';
            l.parentNode.insertBefore(s, l);
            })({})
          `}
        </Script>
      </body>
    </html>
  );
}
