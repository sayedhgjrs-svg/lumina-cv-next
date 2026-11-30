"use client";
import { useState, useEffect } from "react";
import { Copy, ArrowLeftRight, RefreshCw } from "lucide-react";
import { useLang } from "@/components/Providers";

const verbs = [
  [/كاشير|cashier/i, "Processed 100+ daily transactions with 99% accuracy", "أنجزت أكثر من 100 معاملة يومياً بدقة 99%"],
  [/زباين|عملاء|customer|client/i, "Resolved customer inquiries, raising satisfaction by 20%", "حللت استفسارات العملاء ورفعت رضاهم بنسبة 20%"],
  [/مبيعات|sales|بيع/i, "Drove sales growth of 15% through proactive follow-up", "ساهمت في زيادة المبيعات 15% بمتابعة استباقية"],
  [/تصميم|design/i, "Designed 30+ assets delivered ahead of deadlines", "صممت أكثر من 30 عملاً وسلّمتها قبل المواعيد"]
];

const Q = {
  general: [
    ["عرّف بنفسك", "Tell me about yourself", "ملخص مهني من 3 جمل: من أنت، خبرتك، ولماذا هذه الوظيفة.", "3 sentences: who you are, experience, why this role."],
    ["ما نقاط ضعفك؟", "What is your weakness?", "اذكر نقطة حقيقية مع خطوات تحسينها.", "Name a real one with how you improve it."]
  ],
  tech: [
    ["اشرح مشروعاً بنيته", "Walk me through a project you built", "المشكلة، الحل، التقنيات، النتيجة.", "Problem, solution, stack, result."],
    ["كيف تتعامل مع خطأ برمجي؟", "How do you debug an issue?", "أعد إنتاج الخطأ، اعزل السبب، اختبر الحل.", "Reproduce, isolate, fix, test."]
  ],
  sales: [
    ["كيف تقنع عميلاً مترددا؟", "How do you win a hesitant client?", "اسأل لتفهم احتياجه ثم اربط الحل بقيمة واضحة.", "Ask first, then tie the solution to clear value."]
  ],
  accounting: [
    ["كيف تضمن دقة الأرقام؟", "How do you ensure accuracy?", "مراجعة مزدوجة وتسويات دورية.", "Double-checks and regular reconciliations."]
  ]
};

const CURRENCIES = [
  { code: "USD", ar: "دولار أمريكي (USD)", en: "US Dollar (USD)" },
  { code: "SAR", ar: "ريال سعودي (SAR)", en: "Saudi Riyal (SAR)" },
  { code: "AED", ar: "درهم إماراتي (AED)", en: "UAE Dirham (AED)" },
  { code: "EGP", ar: "جنيه مصري (EGP)", en: "Egyptian Pound (EGP)" },
  { code: "KWD", ar: "دينار كويتي (KWD)", en: "Kuwaiti Dinar (KWD)" },
  { code: "QAR", ar: "ريال قطري (QAR)", en: "Qatari Riyal (QAR)" },
  { code: "EUR", ar: "يورو أوروبي (EUR)", en: "Euro (EUR)" },
  { code: "GBP", ar: "جنيه إسترليني (GBP)", en: "British Pound (GBP)" }
];

const FALLBACK_RATES = { USD: 1, SAR: 3.75, AED: 3.67, EGP: 50.5, KWD: 0.31, QAR: 3.64, EUR: 0.92, GBP: 0.79 };

export default function Tools() {
  const { L, lang } = useLang();
  const ar = lang === "ar";
  const [tab, setTab] = useState(0);
  const [a, setA] = useState({});
  const set = (k, v) => setA((p) => ({ ...p, [k]: v }));
  const copy = (t) => navigator.clipboard?.writeText(t);

  // Currency Converter State
  const [amount, setAmount] = useState("1000");
  const [fromCur, setFromCur] = useState("USD");
  const [toCur, setToCur] = useState("SAR");
  const [rates, setRates] = useState(FALLBACK_RATES);
  const [loadingRates, setLoadingRates] = useState(false);

  useEffect(() => {
    setLoadingRates(true);
    fetch("https://er-api.com")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.rates) setRates(data.rates);
      })
      .catch(() => {})
      .finally(() => setLoadingRates(false));
  }, []);

  const numAmt = parseFloat(amount) || 0;
  const converted = rates[fromCur] && rates[toCur] ? ((numAmt / rates[fromCur]) * rates[toCur]).toFixed(2) : "0.00";

  // Salary Calculator State
  const [gross, setGross] = useState("10000");
  const [bonus, setBonus] = useState("0");
  const [taxRate, setTaxRate] = useState("10");
  const [insRate, setInsRate] = useState("5");

  const g = parseFloat(gross) || 0;
  const b = parseFloat(bonus) || 0;
  const tDeduct = g * ((parseFloat(taxRate) || 0) / 100);
  const iDeduct = g * ((parseFloat(insRate) || 0) / 100);
  const netMonthly = Math.max(0, g + b - tDeduct - iDeduct);
  const netYearly = netMonthly * 12;

  const tabs = [
    L("محول الجمل", "Bullet Enhancer"),
    L("رسالة التقديم", "Pitch Generator"),
    L("لينكد إن", "LinkedIn"),
    L("فاحص ATS", "ATS Checker"),
    L("محاكي الإنترفيو", "Interview"),
    L("محول العملات", "Currency Converter"),
    L("حاسبة الراتب", "Salary Calculator")
  ];

  let out = "";
  if (tab === 0)
    out = (a.t || "")
      .split("\n")
      .filter((x) => x.trim())
      .map((x) => {
        const v = verbs.find(([r]) => r.test(x));
        return (
          "• " +
          (v
            ? ar
              ? v[2]
              : v[1]
            : ar
            ? `نفّذت مهام: ${x.trim()} بكفاءة وحققت نتائج قابلة للقياس (أضف رقماً)`
            : `Executed: ${x.trim()} efficiently with measurable results (add a metric)`)
        );
      })
      .join("\n");

  if (tab === 1)
    out =
      a.ch === "email"
        ? ar
          ? `الموضوع: طلب التقديم على وظيفة ${a.pos || ""}\n\nالسيد/ة مسؤول التوظيف في ${a.co || ""}،\nأتقدم لوظيفة ${a.pos || ""} وأرفق سيرتي الذاتية. يسعدني أن أناقش كيف أفيد فريقكم.\n\nمع التحية،\n${a.nm || ""}`
          : `Subject: Application for ${a.pos || ""}\n\nDear Hiring Manager at ${a.co || ""},\nI am applying for the ${a.pos || ""} role and attach my CV. I would be glad to discuss how I can help your team.\n\nBest regards,\n${a.nm || ""}`
        : ar
        ? `السلام عليكم، أنا ${a.nm || ""}. مهتم بوظيفة ${a.pos || ""} في ${a.co || ""}، وأرسلت لحضرتكم سيرتي الذاتية. شكراً لوقتكم.`
        : `Hello, I'm ${a.nm || ""}. I'm interested in the ${a.pos || ""} role at ${a.co || ""} and have sent my CV. Thank you for your time.`;

  if (tab === 2)
    out = ar
      ? `العنوان: ${a.f || ""} | ${a.sk || ""} | ${a.fresh ? "حديث تخرج جاهز للانطلاق" : "خبرة عملية"}\n\nنبذة: ${a.fresh ? "خريج متحمس" : "محترف"} في مجال ${a.f || ""}. أعمل بمهارات ${a.sk || ""} وأبحث عن فرصة أقدم فيها قيمة حقيقية وأتعلم باستمرار.`
      : `Headline: ${a.f || ""} | ${a.sk || ""} | ${a.fresh ? "Fresh graduate ready to contribute" : "Hands-on experience"}\n\nAbout: ${a.fresh ? "Motivated graduate" : "Professional"} in ${a.f || ""}. Skilled in ${a.sk || ""}, looking for a role where I add real value while growing.`;

  if (tab === 3) {
    const cv = (a.cv || "").toLowerCase();
    const w = [...new Set((a.jd || "").toLowerCase().match(/[\p{L}]{4,}/gu) || [])];
    const miss = w.filter((x) => !cv.includes(x));
    const sc = w.length ? Math.round((100 * (w.length - miss.length)) / w.length) : 0;
    out = `${L("نسبة التوافق", "Match")}: ${sc}%\n${L("كلمات ناقصة", "Missing keywords")}: ${miss.slice(0, 15).join(", ")}`;
  }

  const qs = Q[a.fd || "general"];
  const I = (k, p) => <input className="inp" placeholder={p} value={a[k] || ""} onChange={(e) => set(k, e.target.value)} />;

  return (
    <div>
      <h1 className="text-3xl font-extrabold mb-5">{L("مركز أدوات التوظيف والمال", "Career & Finance Tools Hub")}</h1>
      <div className="flex gap-2 flex-wrap mb-5">
        {tabs.map((t, i) => (
          <button
            key={i}
            onClick={() => {
              setTab(i);
              setA({});
            }}
            className={`px-3 py-1.5 rounded-lg text-sm ${tab === i ? "btn" : "glass"}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="glass p-5 space-y-4">
        {tab === 0 && (
          <textarea
            rows={5}
            className="inp"
            placeholder={L("اكتب مهامك، سطر لكل مهمة", "Your tasks, one per line")}
            value={a.t || ""}
            onChange={(e) => set("t", e.target.value)}
          />
        )}

        {tab === 1 && (
          <>
            {I("nm", L("اسمك", "Your name"))}
            {I("pos", L("الوظيفة", "Position"))}
            {I("co", L("الشركة", "Company"))}
            <select className="inp" onChange={(e) => set("ch", e.target.value)}>
              <option value="wa">WhatsApp</option>
              <option value="email">Email</option>
            </select>
          </>
        )}

        {tab === 2 && (
          <>
            {I("f", L("التخصص", "Field"))}
            {I("sk", L("المهارات", "Skills"))}
            <label className="text-sm flex gap-2">
              <input type="checkbox" onChange={(e) => set("fresh", e.target.checked)} />
              {L("حديث تخرج", "Fresh graduate")}
            </label>
          </>
        )}

        {tab === 3 && (
          <>
            <textarea
              rows={4}
              className="inp"
              placeholder={L("نص السيرة", "CV text")}
              value={a.cv || ""}
              onChange={(e) => set("cv", e.target.value)}
            />
            <textarea
              rows={4}
              className="inp"
              placeholder={L("الوصف الوظيفي", "Job description")}
              value={a.jd || ""}
              onChange={(e) => set("jd", e.target.value)}
            />
          </>
        )}

        {tab === 4 && (
          <>
            <select className="inp" onChange={(e) => set("fd", e.target.value)}>
              <option value="general">{L("عام", "General")}</option>
              <option value="tech">{L("برمجة", "Tech")}</option>
              <option value="sales">{L("مبيعات", "Sales")}</option>
              <option value="accounting">{L("محاسبة", "Accounting")}</option>
            </select>
            {qs.map((q, i) => (
              <div key={i} className="border-t border-white/10 pt-2">
                <b>{ar ? q[0] : q[1]}</b>
                <p className="text-sm text-gray-400">{ar ? q[2] : q[3]}</p>
              </div>
            ))}
          </>
        )}

        {tab === 5 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">{L("محول العملات العربية والعالمية المباشر", "Live Currency Converter")}</h2>
              {loadingRates && <RefreshCw size={16} className="animate-spin opacity-70" />}
            </div>
