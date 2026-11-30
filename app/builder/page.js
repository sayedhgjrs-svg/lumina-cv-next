"use client";
import { useState, useRef } from "react";
import { Download, ChevronLeft, ChevronRight, Sparkles, Check, Maximize2, X, Eye } from "lucide-react";
import { useLang } from "@/components/Providers";

const init = {
  name: "",
  title: "",
  email: "",
  phone: "",
  summary: "",
  exp: "",
  edu: "",
  skills: "",
  projects: "",
  activities: "",
  volunteer: "",
  courses: ""
};

const colors = ["#00B8A0", "#8B5CF6", "#F59E0B", "#EF4444", "#3B82F6", "#0F172A", "#EC4899"];
const lines = (s) => s.split("\n").map((x) => x.trim()).filter(Boolean);

export default function Builder() {
  const { L, lang } = useLang();
  const ar = lang === "ar";
  const [d, setD] = useState(init);
  const [ph, setPh] = useState("");
  const [mode, setMode] = useState("exp");
  const [tpl, setTpl] = useState(1);
  const [c, setC] = useState(colors[0]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const carouselRef = useRef(null);

  const templates = [
    { id: 1, name: L("كلاسيكي ATS", "Classic ATS"), desc: L("رسمي ونظيف", "Clean & Formal") },
    { id: 2, name: L("بانر عصري", "Modern Banner"), desc: L("ترويسة ملونة", "Bold Header") },
    { id: 3, name: L("عمودين احترافي", "Pro Sidebar"), desc: L("تقسيم ذكي", "2-Column Split") },
    { id: 4, name: L("تنفيذي فاخر", "Executive"), desc: L("إطار قيادي", "Leadership Style") },
    { id: 5, name: L("خريجين وطلاب", "Fresh Grads"), desc: L("يبرز المشاريع", "Project Focus") },
    { id: 6, name: L("تقني ومهارات", "Tech Pills"), desc: L("بطاقات مهارات", "Modern Tech") },
    { id: 7, name: L("إبداعي ناعم", "Creative Tint"), desc: L("خلفية جانبية", "Soft Accent") },
    { id: 8, name: L("مكثف شامل", "Compact Pro"), desc: L("صفحة واحدة", "Dense Layout") }
  ];

  // بيانات نموذجية ذكية تظهر فقط إذا كان الحقل فارغاً ليرى الزائر شكل القالب فوراً
  const sample = {
    name: L("أحمد محمود العلي", "Alex Morgan"),
    title: L("مطور واجهات أمامية وتجربة مستخدم", "Senior Frontend & UI Developer"),
    email: "alex.morgan@email.com",
    phone: "+20 100 123 4567",
    summary: L(
      "متخصص بخبرة تزيد عن 4 سنوات في بناء تطبيقات الويب السريعة والمتجاوبة وتحسين تجربة المستخدم ورفع كفاءة الأداء.",
      "Results-driven professional with 4+ years of experience building scalable web applications and intuitive user interfaces."
    ),
    exp: L(
      "مطور واجهات أول — شركة تقنية المستقبل (2023 - الآن)\nمطور ويب — استوديو الإبداع الرقمي (2021 - 2023)",
      "Senior Frontend Developer — Future Tech (2023 - Present)\nWeb Developer — Digital Studio (2021 - 2023)"
    ),
    edu: L("بكالوريوس علوم الحاسب — جامعة القاهرة (2020)", "B.Sc. in Computer Science — Cairo University (2020)"),
    skills: L("React, Next.js, Tailwind CSS, UI/UX, Git, TypeScript", "React, Next.js, Tailwind CSS, UI/UX, Git, TypeScript"),
    projects: L("منصة Lumina CV لبناء السير الذاتية الذكية\nتطبيق إدارة المهام السحابي للفرق", "Lumina CV Smart Resume Builder\nCloud Team Task Management App"),
    activities: L("قائد فريق المطورين الطلابي بالجامعة", "Lead Organizer at University Tech Club"),
    volunteer: L("مدرب تطوعي في مبادرة تعليم البرمجة للمبتدئين", "Volunteer Coding Mentor for Beginners"),
    courses: L("شهادة تطوير الويب الاحترافية — Meta\nأساسيات تصميم تجربة المستخدم — Google", "Meta Front-End Developer Certificate\nGoogle UX Design Specialization")
  };

  const hasAnyInput = Object.values(d).some((val) => val.trim() !== "");
  const viewData = hasAnyInput ? d : sample;

  const selectTemplate = (id, index) => {
    setTpl(id);
    if (carouselRef.current) {
      const card = carouselRef.current.children[index];
      if (card) {
        card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    }
  };

  const scrollCarousel = (dir) => {
    if (!carouselRef.current) return;
    const step = ar ? -dir * 180 : dir * 180;
    carouselRef.current.scrollBy({ left: step, behavior: "smooth" });
  };

  const secs =
    mode === "exp"
      ? [
          ["summary", L("نبذة", "Summary")],
          ["exp", L("الخبرات", "Experience")],
          ["edu", L("التعليم", "Education")],
          ["skills", L("المهارات", "Skills")]
        ]
      : [
          ["summary", L("نبذة", "Summary")],
          ["edu", L("التعليم", "Education")],
          ["projects", L("مشاريع التخرج", "Graduation projects")],
          ["activities", L("الأنشطة الطلابية", "Student activities")],
          ["volunteer", L("العمل التطوعي", "Volunteering")],
          ["courses", L("الكورسات التدريبية", "Training courses")],
          ["skills", L("المهارات", "Skills")]
        ];

  const download = () => {
    fetch("/api/sheets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "cv",
        name: d.name,
        field: d.title,
        status: mode === "grad" ? "Fresh graduate" : "Experienced",
        email: d.email
      })
    }).catch(() => {});
    window.print();
  };

  const skillList = viewData.skills
    .split(/[,،\n]/)
    .map((s) => s.trim())
    .filter(Boolean);

  const renderSection = ([k, t], compact = false) => {
    if (!viewData[k]) return null;
    return (
      <section key={k} className={compact ? "mb-3" : "mb-4"}>
        <h3
          className={`font-bold uppercase mb-1.5 ${compact ? "text-xs" : "text-sm"}`}
          style={{
            color: tpl === 4 ? "#0f172a" : c,
            borderBottom: tpl === 6 ? "none" : `2px solid ${c}`,
            backgroundColor: tpl === 6 ? `${c}15` : "transparent",
            padding: tpl === 6 ? "3px 8px" : "0 0 2px 0",
            borderRadius: tpl === 6 ? "6px" : "0"
          }}
        >
          {t}
        </h3>
        {k === "summary" ? (
          <p className={`${compact ? "text-xs" : "text-sm"} leading-relaxed`}>{viewData[k]}</p>
        ) : k === "skills" && (tpl === 6 || tpl === 3 || tpl === 7) ? (
          <div className="flex flex-wrap gap-1.5 mt-1">
            {skillList.map((sk, idx) => (
              <span
                key={idx}
                className="text-xs px-2 py-0.5 rounded-md font-medium"
                style={{ backgroundColor: `${c}20`, color: "#1e293b" }}
              >
                {sk}
              </span>
            ))}
          </div>
        ) : k === "skills" ? (
          <p className={compact ? "text-xs" : "text-sm"}>{viewData[k]}</p>
        ) : (
          <ul className={`${compact ? "text-xs" : "text-sm"} list-disc ps-5 space-y-0.5`}>
            {lines(viewData[k]).map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        )}
      </section>
    );
  };

  const fld = (k, placeholder, rows) =>
    rows ? (
      <textarea
        key={k}
        rows={rows}
        className="inp"
        placeholder={placeholder}
        value={d[k]}
        onChange={(e) => setD({ ...d, [k]: e.target.value })}
      />
    ) : (
      <input
        key={k}
        className="inp"
        placeholder={placeholder}
        value={d[k]}
        onChange={(e) => setD({ ...d, [k]: e.target.value })}
      />
    );

  const isTwoCol = tpl === 3 || tpl === 7;
  const sideKeys = ["edu", "skills", "courses"];
  const mainSecs = secs.filter(([k]) => !sideKeys.includes(k));
  const sideSecs = secs.filter(([k]) => sideKeys.includes(k));

  // مكون الورقة القابل لإعادة الاستخدام في المعاينة الجانبية وملء الشاشة
  const CVSheet = ({ isModal = false }) => (
    <div
      id={isModal ? undefined : "cv-preview"}
      dir={ar ? "rtl" : "ltr"}
      className={`relative bg-white text-slate-800 rounded-xl shadow-2xl aspect-[210/297] w-full overflow-hidden transition-all duration-300 ${
        isTwoCol ? "p-0" : tpl === 8 ? "p-6" : "p-8"
      }`}
      style={tpl === 4 ? { borderTop: `10px solid ${c}`, borderBottom: `10px solid ${c}` } : {}}
    >
      {/* شارة توضيحية أن البيانات افتراضية قبل الكتابة */}
      {!hasAnyInput && (
        <div className="print:hidden absolute bottom-3 inset-x-0 flex justify-center pointer-events-none z-20">
          <span className="bg-slate-900/80 text-white text-[11px] px-3 py-1 rounded-full backdrop-blur-sm shadow">
            {L("معاينة تجريبية — ابدأ الكتابة لتظهر بياناتك", "Sample Preview — Start typing your details")}
          </span>
        </div>
      )}

      {isTwoCol ? (
        <div className="grid grid-cols-3 h-full">
          <aside
            className="col-span-1 p-5 flex flex-col gap-4"
            style={{
              backgroundColor: tpl === 3 ? c : `${c}15`,
              color: tpl === 3 ? "#ffffff" : "#1e293b"
            }}
          >
            {ph && (
              <img
                src={ph}
                alt=""
                className="h-24 w-24 rounded-full object-cover mx-auto border-4 border-white shadow"
              />
            )}
            <div className="text-center">
              <h1 className="text-xl font-extrabold leading-snug">{viewData.name}</h1>
              <p className={`text-xs mt-1 ${tpl === 3 ? "text-white/90" : "font-semibold"}`} style={tpl === 7 ? { color: c } : {}}>
                {viewData.title}
              </p>
            </div>
            <div className={`text-xs space-y-1 border-y py-2.5 ${tpl === 3 ? "border-white/25" : "border-slate-300"}`}>
              {viewData.email && <p className="break-all">{viewData.email}</p>}
              {viewData.phone && <p>{viewData.phone}</p>}
            </div>
            <div className={tpl === 3 ? "[&_h3]:!text-white [&_h3]:!border-white/40 [&_span]:!bg-white/20 [&_span]:!text-white" : ""}>
              {sideSecs.map((s) => renderSection(s, true))}
            </div>
          </aside>
          <div className="col-span-2 p-6 overflow-y-auto">
            {mainSecs.map((s) => renderSection(s, false))}
          </div>
        </div>
      ) : (
        <>
          {ph && (
            <img
              src={ph}
              alt=""
