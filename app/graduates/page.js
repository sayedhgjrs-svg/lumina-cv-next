"use client";
import Link from "next/link";
import { useLang } from "@/components/Providers";

export default function Grads() {
  const { L } = useLang();

  const road = [
    L(
      "حدّد مجالك وابحث عن 3 وظائف مبتدئين (Entry-Level) تناسب دراستك.",
      "Pick your field and shortlist 3 entry-level roles."
    ),
    L(
      "ابنِ سيرة ذاتية من صفحة واحدة تبرز مشروع تخرجك وكورساتك ومهاراتك.",
      "Build a one-page CV highlighting projects and courses."
    ),
    L(
      "حسّن حسابك على لينكدإن وأضف فيه نماذج شغلك ومشاريعك.",
      "Polish LinkedIn and add your projects."
    ),
    L(
      "قدّم يومياً على 5 وظائف برسالة تقديم (Cover Letter) مخصصة لكل شركة.",
      "Apply to 5 jobs daily with a tailored message."
    ),
    L(
      "تدرّب على أشهر أسئلة الإنترفيو قبل أول مقابلة عشان تدخل وإنت واثق.",
      "Practice interview questions before your first one."
    ),
  ];

  const tips = [
    L(
      "ادخل المقابلة وإنت عارف الشركة بتشتغل في إيه وأهم منتجاتها.",
      "Know the company before you walk in."
    ),
    L(
      "جهّز قصة قصيرة ومقنعة عن دورك في مشروع تخرجك وإزاي حليتوا مشاكله.",
      "Prepare a short story about your graduation project."
    ),
    L(
      "اسأل مسؤول التوظيف سؤالين ذكيين في نهاية المقابلة يبينوا اهتمامك.",
      "Ask two smart questions at the end."
    ),
    L(
      "ابعت إيميل شكر قصير بعد المقابلة بيوم عشان تفكّرهم بيك باحترافية.",
      "Send a short thank-you after the interview."
    ),
  ];

  const mistakes = [
    L(
      "سيرة ذاتية أطول من صفحة واحدة أو فيها صور شخصية غير رسمية.",
      "Long CV or informal photos."
    ),
    L(
      "إرسال نفس الـ CV ونفس الإيميل لكل الشركات بدون تعديل.",
      "Sending the same CV everywhere."
    ),
    L(
      "وجود أخطاء إملائية أو تنسيق عشوائي يرفضه نظام الفرز (ATS).",
      "Typos or messy formatting rejected by ATS."
    ),
    L(
      "التوتر الزيادة أو التحدث بشكل سلبي عن الجامعة أو أي تدريب سابق.",
      "Speaking badly of past experiences or university."
    ),
  ];

  const Box = ({ t, a, o }) => (
    <div className="glass p-6">
      <h2 className="font-bold text-lg grad-text mb-3">{t}</h2>
      <ul
        className={`space-y-2.5 text-sm text-gray-200 ${
          o ? "list-decimal" : "list-disc"
        } ps-5 leading-relaxed`}
      >
        {a.map((x, i) => (
          <li key={i}>{x}</li>
        ))}
      </ul>
    </div>
  );

  const shareText = encodeURIComponent(
    "يا شباب الدفعة، ده دليل كامل لحديثي التخرج فيه خريطة طريق لأول وظيفة، وقالب CV جاهز للي معندوش خبرة، وأدوات بتفحص الـ CV مجاناً:\nhttps://luminacv.net"
  );

  return (
    <div className="py-6">
      {/* مقدمة تحفيزية */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="inline-block px-3 py-1 rounded-full glass text-xs font-bold text-cyan2 mb-3">
          {L("🎓 دليل الانطلاق لسوق العمل", "🎓 Your Career Launchpad")}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
          {L(
            "لسه متخرج ومعندكش خبرة؟ ولا يهمك!",
            "Fresh Grad With No Experience? No Problem!"
          )}
        </h1>
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
          {L(
            "كلنا بدأنا من الصفر. اتبع الخطوات دي عشان تحوّل مشروع تخرجك وكورساتك لسيرة ذاتية قوية تقنع أي شركة تديك فرصتك الأولى.",
            "Everyone starts from zero. Follow this guide to turn your graduation project and courses into a strong CV that lands your first job."
          )}
        </p>
      </div>

      {/* الكروت الثلاثة */}
      <div className="grid md:grid-cols-3 gap-5">
        <Box
          o
          t={L("خريطة الطريق لأول وظيفة", "Roadmap to your first job")}
          a={road}
        />
        <Box t={L("نصائح ذهبية للمقابلة", "Interview tips")} a={tips} />
        <Box t={L("أخطاء شائعة تجنبها", "Common mistakes")} a={mistakes} />
      </div>

      {/* دعوة لاتخاذ إجراء - نقل الشاب للأدوات فوراً */}
      <div className="mt-12 p-7 rounded-2xl glass border border-cyan2/40 text-center max-w-3xl mx-auto space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold">
          {L("جاهز تعمل أول CV ليك دلوقتي؟ 🚀", "Ready to build your first CV now? 🚀")}
        </h2>
        <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto">
          {L(
            "استخدم قالب حديثي التخرج الجاهز عندنا، وبعدها اكتب رسالة الإيميل للـ HR في ثواني ومجاناً.",
            "Use our dedicated fresh-grad template, then generate your cover letter in seconds for free."
          )}
        </p>
        <div className="flex gap-3 justify-center flex-wrap pt-2">
          <Link href="/builder" className="btn font-bold px-6 py-2.5 text-sm">
            {L("ابدأ بناء سيرتك الذاتية الآن 📄", "Build Your CV Now 📄")}
          </Link>
          <Link
            href="/tools"
            className="glass px-5 py-2.5 rounded-xl text-sm font-semibold hover:border-cyan2"
          >
            {L("افحص سيرتك أو اكتب رسالة الإيميل ✨", "Scan CV or Write Cover Letter ✨")}
          </Link>
          <a
            href={`https://wa.me/?text=${shareText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="glass px-5 py-2.5 rounded-xl text-sm font-semibold hover:border-cyan2"
          >
            {L("ابعت الصفحة لدفعتك على واتساب 📲", "Share with Batch on WhatsApp 📲")}
          </a>
        </div>
      </div>
    </div>
  );
}
