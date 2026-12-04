"use client";
import Link from "next/link";
import {
  FileText,
  Wrench,
  GraduationCap,
  Stamp,
  ShieldCheck,
  Sparkles,
  Mail,
  Calculator,
  Share2,
} from "lucide-react";
import { useLang } from "@/components/Providers";

export default function Home() {
  const { L } = useLang();

  const steps = [
    [
      L("1. ابني سيرتك في 3 دقايق", "1. Build in 3 minutes"),
      L(
        "املأ بياناتك وشوف المعاينة الحية فوراً بدون تسجيل حساب.",
        "Fill your details and watch the live preview with no sign-up."
      ),
    ],
    [
      L("2. افحصها ضد الرفض (ATS)", "2. Pass the ATS filter"),
      L(
        "اتأكد إن سيرتك هتعدي من أنظمة فرز الشركات وتوصل للـ HR.",
        "Make sure your CV passes automated company filters."
      ),
    ],
    [
      L("3. جهز ورقك وقدّم بثقة", "3. Apply with confidence"),
      L(
        "ادمج شهاداتك في ملف واحد واكتب رسالة الإيميل وحمّل PDF مجاناً.",
        "Merge certificates, write your cover letter, and download free PDF."
      ),
    ],
  ];

  const mainFeats = [
    [
      FileText,
      L("منشئ السيرة الذاتية", "CV Builder"),
      L("قوالب احترافية عربي وإنجليزي بدون علامة مائية.", "Bilingual templates with no watermark."),
      "/builder",
    ],
    [
      ShieldCheck,
      L("اختبار القبول (ATS)", "ATS Compatibility Check"),
      L("اكتشف هل الـ CV هيعدي من فلتر الشركات ولا هيترفض.", "Check if your CV passes company filters."),
      "/tools",
    ],
    [
      GraduationCap,
      L("ركن حديثي التخرج", "Fresh Grads Corner"),
      L("معندكش خبرة؟ قوالب ونصائح تبرز مشاريعك ومهاراتك.", "No experience? Highlight projects & skills."),
      "/graduates",
    ],
    [
      Stamp,
      L("استوديو والعلامة المائية PDF", "PDF Studio & Watermark"),
      L("ادمج شهاداتك أو أضف علامة مائية لحماية ملفاتك.", "Merge certificates or protect your PDFs."),
      "/tools?tab=6&mode=watermark",
    ],
  ];

  const extraTools = [
    [
      Sparkles,
      L("مُطوّر الجمل بالذكاء الاصطناعي", "AI Phrase Enhancer"),
      L("حوّل كلامك العادي لجمل قوية تخطف عين مدير التوظيف.", "Turn basic tasks into strong achievements."),
      "/tools",
    ],
    [
      Mail,
      L("صانع رسالة الإيميل للـ HR", "Cover Letter Generator"),
      L("اكتب رسالة تقديم مقنعة تخلي المسؤول يفتح ملفك فوراً.", "Write a compelling email to attach with your CV."),
      "/tools",
    ],
    [
      Calculator,
      L("اعرف صافي مرتبك الحقيقي", "Net Salary Calculator"),
      L("احسب مرتبك بعد الضرائب والتأمينات قبل ما تروح الإنترفيو.", "Calculate your net pay before the interview."),
      "/tools",
    ],
    [
      Wrench,
      L("كل أدوات التوظيف والملفات", "All Career & File Tools"),
      L("ضغط الصور، مولد QR لبورتفوليو أعمالك، والمزيد مجاناً.", "Image compressor, QR generator & more."),
      "/tools",
    ],
  ];

  const shareText = encodeURIComponent(
    "لو بتدور على شغل أو بتحدث الـ CV بتاعك، الموقع ده كنز وببلاش 100% ومن غير تسجيل: بتعمل عليه CV عربي وإنجليزي، وبيفحصلك الـ CV هيعدي من الشركات (ATS) ولا لأ، وبيدمجلك الشهادات في ملف PDF واحد.. جربه وادعيلي:\nhttps://luminacv.net"
  );

  return (
    <>
      {/* القسم الرئيسي - Hero Section */}
      <section className="text-center py-14 sm:py-16">
        <div className="inline-block px-4 py-1.5 mb-5 rounded-full glass text-xs sm:text-sm font-semibold text-cyan2">
          {L(
            "✨ مجاني 100% • بدون تسجيل حساب • متوافق مع أنظمة ATS",
            "✨ 100% Free • No Sign-up Required • ATS-Friendly"
          )}
        </div>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
          {L("سيرتك الذاتية جاهزة تقنع أي شركة.. ", "Build a resume that ")}
          <span className="grad-text">
            {L("في دقايق ومجاناً!", "gets you hired fast!")}

          </span>
        </h1>
        <p className="mt-5 text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
          {L(
            "متخليش نظام الفرز الآلي يرفضك. ابني سيرتك الذاتية عربي أو إنجليزي، افحص نسبة قبولها، ادمج شهاداتك، وجهز رسالة الإيميل للـ HR في مكان واحد.",
            "Don't get rejected by automated filters. Build your bilingual CV, check your ATS score, merge certificates, and craft your cover letter in one place."
          )}
        </p>
        <div className="mt-8 flex gap-3 justify-center flex-wrap">
          <Link href="/builder" className="btn font-bold px-7 py-3">
            {L("ابدأ مجاناً (بدون تسجيل) 🚀", "Start Free (No Sign-up) 🚀")}
          </Link>
          <Link href="/builder#templates" className="btn">
            {L("اختر شكل سيرتك", "Browse Templates")}
          </Link>
          <Link href="/graduates" className="btn">
            {L("لسه متخرج؟ ابدأ من هنا 🎓", "Fresh Grad? Start Here 🎓")}
          </Link>
        </div>
      </section>

      {/* الخدمات الأساسية */}
      <section className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
        {mainFeats.map(([Icon, title, desc, href]) => (
          <Link
            key={title}
            href={href}
            className="glass p-6 hover:border-cyan2 transition-all flex flex-col justify-between"
          >
            <div>
              <Icon className="text-cyan2 w-7 h-7" />
              <h3 className="mt-3 font-bold text-lg">{title}</h3>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">{desc}</p>
            </div>
            <span className="mt-4 text-xs font-bold text-cyan2">
              {L("افتح الأداة ←", "Open tool →")}
            </span>
          </Link>
        ))}
      </section>

      {/* رحلة التوظيف - كيف يعمل */}
      <section id="how" className="mt-16">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-center">
          {L("رحلتك من أول سطر لحد باب الشركة", "Your Journey From Scratch to Hired")}
        </h2>
        <p className="text-center text-gray-400 text-sm mb-8">
          {L(
            "اتبع الـ 3 خطوات دول عشان تضمن إن ملفك يترفع ويتشاف صح",
            "Follow these 3 simple steps to make your application stand out"
          )}
        </p>
        <div className="grid md:grid-cols-3 gap-5">
          {steps.map(([t, d], i) => (
            <div key={i} className="glass p-6">
              <div className="text-3xl font-extrabold grad-text">{i + 1}</div>
              <h3 className="font-bold mt-2 text-lg">{t}</h3>
              <p className="text-sm text-gray-400 mt-1.5 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* أدوات إضافية تخلي الشاب يكمل في الموقع */}
      <section className="mt-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold">
            {L("أدوات ذكية هتوفر عليك وقت ومجهود", "Smart Tools That Save You Time")}
          </h2>
          <p className="text-gray-400 text-sm mt-2">
            {L(
              "كل الأدوات دي مجانية بالكامل ومصممة عشان تساعدك في كل خطوة للتقديم",
              "All tools are 100% free and built to help you at every step"
            )}
          </p>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
          {extraTools.map(([Icon, title, desc, href]) => (
            <Link
              key={title}
              href={href}
              className="glass p-5 hover:border-cyan2 transition-all flex flex-col justify-between"
            >
              <div>
                <Icon className="text-cyan2 w-6 h-6" />
                <h3 className="mt-3 font-bold text-base">{title}</h3>
                <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">{desc}</p>
              </div>
              <span className="mt-4 text-xs font-semibold text-cyan2">
                {L("جرب الآن ←", "Try now →")}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* بانر الانتشار الفيروسي - مشاركة على واتساب */}
      <section className="mt-16 mb-8">
        <div className="glass p-8 text-center border border-cyan2/40 max-w-3xl mx-auto">
          <h3 className="text-xl sm:text-2xl font-bold">
            {L("فادك الموقع ووفر عليك فلوس؟ 🤝", "Found this helpful? 🤝")}
          </h3>
          <p className="text-gray-300 text-sm mt-2 max-w-lg mx-auto">
            {L(
              "ساعد صاحبك أو دفعتك اللي بيدوروا على شغل وابعتلهم رابط الموقع على واتساب دلوقتي!",
              "Help a friend who is job hunting and share Lumina CV with them on WhatsApp!"
            )}
          </p>
          <a
            href={`https://wa.me/?text=${shareText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn mt-5 inline-flex items-center gap-2 font-bold px-6 py-3"
          >
            <Share2 className="w-4 h-4" />
            <span>{L("ابعت الموقع لصاحبك على واتساب", "Share on WhatsApp")}</span>
          </a>
        </div>
      </section>
    </>
  );
}
