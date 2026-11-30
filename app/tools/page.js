"use client";
import { useState, useEffect } from "react";
import { Copy, ArrowLeftRight } from "lucide-react";
import { useLang } from "@/components/Providers";

const verbs = [
  [/كاشير|cashier/i, "Processed 100+ daily transactions with 99% accuracy", "أنجزت أكثر من 100 معاملة يومياً بدقة 99%"],
  [/عملاء|customer/i, "Resolved customer inquiries, raising satisfaction by 20%", "حللت استفسارات العملاء ورفعت رضاهم بنسبة 20%"],
  [/مبيعات|sales/i, "Drove sales growth of 15% through proactive follow-up", "ساهمت في زيادة المبيعات 15% بمتابعة استباقية"]
];

const CURR = ["USD", "SAR", "AED", "EGP", "KWD", "QAR", "EUR", "GBP"];
const DEF_RATES = { USD: 1, SAR: 3.75, AED: 3.67, EGP: 50.5, KWD: 0.31, QAR: 3.64, EUR: 0.92, GBP: 0.79 };

export default function Tools() {
  const { L, lang } = useLang();
  const ar = lang === "ar";
  const [tab, setTab] = useState(0);
  const [a, setA] = useState({});
  const set = (k, v) => setA((p) => ({ ...p, [k]: v }));
  const copy = (t) => navigator.clipboard?.writeText(t);

  const [amt, setAmt] = useState("1000");
  const [c1, setC1] = useState("USD");
  const [c2, setC2] = useState("SAR");
  const [rates, setRates] = useState(DEF_RATES);

  useEffect(() => {
    fetch("https://er-api.com")
      .then((r) => r.json())
      .then((d) => d?.rates && setRates(d.rates))
      .catch(() => {});
  }, []);

  const conv = rates[c1] && rates[c2] ? (((parseFloat(amt) || 0) / rates[c1]) * rates[c2]).toFixed(2) : "0";

  const [gross, setGross] = useState("10000");
  const [tax, setTax] = useState("10");
  const [ins, setIns] = useState("5");
  const g = parseFloat(gross) || 0;
  const ded = g * (((parseFloat(tax) || 0) + (parseFloat(ins) || 0)) / 100);
  const netM = Math.max(0, g - ded);

  const tabs = [
    L("محول الجمل", "Bullet Enhancer"),
    L("رسالة التقديم", "Pitch Generator"),
    L("لينكد إن", "LinkedIn"),
    L("فاحص ATS", "ATS Checker"),
    L("محول العملات", "Currency"),
    L("حاسبة الراتب", "Net Salary")
  ];

  let out = "";
  if (tab === 0) out = (a.t || "").split("\n").filter((x) => x.trim()).map((x) => { const v = verbs.find(([r]) => r.test(x)); return "• " + (v ? (ar ? v[2] : v[1]) : x.trim()); }).join("\n");
  if (tab === 1) out = ar ? `السلام عليكم، أنا ${a.nm || ""}. مهتم بوظيفة ${a.pos || ""} في ${a.co || ""}، وأرسلت لحضرتكم سيرتي الذاتية.` : `Hello, I'm ${a.nm || ""}. I'm applying for ${a.pos || ""} at ${a.co || ""} and attached my CV.`;
  if (tab === 2) out = ar ? `${a.f || ""} | ${a.sk || ""} | جاهز للعمل` : `${a.f || ""} | ${a.sk || ""} | Open to work`;
  if (tab === 3) {
    const cv = (a.cv || "").toLowerCase();
    const w = [...new Set((a.jd || "").toLowerCase().match(/[\p{L}]{4,}/gu) || [])];
    const miss = w.filter((x) => !cv.includes(x));
    const sc = w.length ? Math.round((100 * (w.length - miss.length)) / w.length) : 0;
    out = `${L("نسبة التوافق", "Match")}: ${sc}%\n${L("كلمات ناقصة", "Missing")}: ${miss.slice(0, 12).join(", ")}`;
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold mb-5">{L("مركز أدوات التوظيف والمال", "Career & Finance Tools")}</h1>
      <div className="flex gap-2 flex-wrap mb-5">
        {tabs.map((t, i) => (
          <button key={i} onClick={() => { setTab(i); setA({}); }} className={`px-3 py-1.5 rounded-lg text-sm ${tab === i ? "btn" : "glass"}`}>{t}</button>
        ))}
      </div>
      <div className="glass p-5 space-y-3">
        {tab === 0 && <textarea rows={4} className="inp" placeholder={L("اكتب مهامك، سطر لكل مهمة", "Your tasks, one per line")} value={a.t || ""} onChange={(e) => set("t", e.target.value)} />}
        {tab === 1 && <><input className="inp" placeholder={L("اسمك", "Your name")} onChange={(e) => set("nm", e.target.value)} /><input className="inp" placeholder={L("الوظيفة", "Position")} onChange={(e) => set("pos", e.target.value)} /><input className="inp" placeholder={L("الشركة", "Company")} onChange={(e) => set("co", e.target.value)} /></>}
        {tab === 2 && <><input className="inp" placeholder={L("التخصص", "Field")} onChange={(e) => set("f", e.target.value)} /><input className="inp" placeholder={L("المهارات", "Skills")} onChange={(e) => set("sk", e.target.value)} /></>}
        {tab === 3 && <><textarea rows={3} className="inp" placeholder={L("نص السيرة", "CV text")} onChange={(e) => set("cv", e.target.value)} /><textarea rows={3} className="inp" placeholder={L("الوصف الوظيفي", "Job description")} onChange={(e) => set("jd", e.target.value)} /></>}
        {tab === 4 && (
          <div className="space-y-3">
            <input type="number" className="inp" value={amt} onChange={(e) => setAmt(e.target.value)} />
            <div className="grid grid-cols-2 gap-2">
              <select className="inp" value={c1} onChange={(e) => setC1(e.target.value)}>{CURR.map((c) => <option key={c} value={c} className="text-black">{c}</option>)}</select>
              <select className="inp" value={c2} onChange={(e) => setC2(e.target.value)}>{CURR.map((c) => <option key={c} value={c} className="text-black">{c}</option>)}</select>
            </div>
            <button onClick={() => { setC1(c2); setC2(c1); }} className="glass px-3 py-1 text-xs flex items-center gap-1"><ArrowLeftRight size={14} /> {L("تبديل", "Swap")}</button>
            <div className="bg-black/30 p-4 rounded-xl text-center">
              <p className="text-2xl font-extrabold grad-text">{Number(conv).toLocaleString()} {c2}</p>
            </div>
          </div>
        )}
        {tab === 5 && (
          <div className="space-y-3">
            <input type="number" className="inp" placeholder={L("الراتب الإجمالي", "Gross Salary")} value={gross} onChange={(e) => setGross(e.target.value)} />
            <div className="grid grid-cols-2 gap-2">
              <input type="number" className="inp" placeholder={L("الضرائب %", "Tax %")} value={tax} onChange={(e) => setTax(e.target.value)} />
              <input type="number" className="inp" placeholder={L("التأمينات %", "Insurance %")} value={ins} onChange={(e) => setIns(e.target.value)} />
            </div>
            <div className="bg-black/30 p-4 rounded-xl text-center space-y-1">
              <p className="text-xs opacity-75">{L("صافي الراتب الشهري", "Net Monthly Salary")}</p>
              <p className="text-2xl font-extrabold grad-text">{netM.toLocaleString()}</p>
              <p className="text-xs text-cyan2">{L("السنوي:", "Yearly:")} {(netM * 12).toLocaleString()}</p>
            </div>
          </div>
        )}
        {tab < 4 && out && <><pre className="whitespace-pre-wrap text-sm bg-black/30 p-4 rounded-lg">{out}</pre><button onClick={() => copy(out)} className="btn"><Copy size={16} />{L("نسخ", "Copy")}</button></>}
      </div>
    </div>
  );
}
