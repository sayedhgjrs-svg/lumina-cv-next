"use client";
import { useState, useRef } from "react";
import { Download, ChevronLeft, ChevronRight, Sparkles, Check, Maximize2, X, Eye } from "lucide-react";
import { useLang } from "@/components/Providers";

const init = { name: "", title: "", email: "", phone: "", summary: "", exp: "", edu: "", skills: "", projects: "", activities: "", volunteer: "", courses: "" };
const colors = ["#00B8A0", "#8B5CF6", "#F59E0B", "#EF4444", "#3B82F6", "#0F172A", "#EC4899"];
const lines = (s) => s.split("\n").map((x) => x.trim()).filter(Boolean);

export default function Builder() {
  const { L, lang } = useLang();
  const ar = lang === "ar";
  const [d, setD] = useState(init);
  const [ph, setPh] = useState("");
  const [mode, setMode] = useState("exp");
  const [tpl, setTpl] = useState(1);
  const [c, setC] = useState("#00B8A0");
  const [openModal, setOpenModal] = useState(false);
  const ref = useRef(null);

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

  const sample = {
    name: L("أحمد محمود العلي", "Alex Morgan"),
    title: L("مطور واجهات أمامية وتجربة مستخدم", "Senior Frontend & UI Developer"),
    email: "alex.morgan@email.com",
    phone: "+20 100 123 4567",
    summary: L("متخصص بخبرة تزيد عن 4 سنوات في بناء تطبيقات الويب السريعة وتحسين تجربة المستخدم.", "Results-driven professional with 4+ years of experience building scalable web applications."),
    exp: L("مطور واجهات أول — شركة تقنية المستقبل (2023 - الآن)\nمطور ويب — استوديو الإبداع الرقمي (2021 - 2023)", "Senior Frontend Developer — Future Tech (2023 - Present)\nWeb Developer — Digital Studio (2021 - 2023)"),
    edu: L("بكالوريوس علوم الحاسب — جامعة القاهرة (2020)", "B.Sc. in Computer Science — Cairo University (2020)"),
    skills: "React, Next.js, Tailwind CSS, UI/UX, Git, TypeScript",
    projects: L("منصة Lumina CV لبناء السير الذاتية الذكية\nتطبيق إدارة المهام السحابي", "Lumina CV Smart Resume Builder\nCloud Team Task App"),
    activities: L("قائد فريق المطورين الطلابي بالجامعة", "Lead Organizer at University Tech Club"),
    volunteer: L("مدرب تطوعي في مبادرة تعليم البرمجة", "Volunteer Coding Mentor"),
    courses: L("شهادة تطوير الويب الاحترافية — Meta\nأساسيات تصميم تجربة المستخدم — Google", "Meta Front-End Certificate\nGoogle UX Design")
  };

  const hasData = Object.values(d).some((val) => val.trim() !== "");
  const v = hasData ? d : sample;

  const pickTpl = (id, idx) => {
    setTpl(id);
    ref.current?.children.item(idx)?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  const secs = mode === "exp"
    ? [["summary", L("نبذة", "Summary")], ["exp", L("الخبرات", "Experience")], ["edu", L("التعليم", "Education")], ["skills", L("المهارات", "Skills")]]
    : [["summary", L("نبذة", "Summary")], ["edu", L("التعليم", "Education")], ["projects", L("مشاريع التخرج", "Projects")], ["activities", L("الأنشطة الطلابية", "Activities")], ["volunteer", L("العمل التطوعي", "Volunteering")], ["courses", L("الكورسات", "Courses")], ["skills", L("المهارات", "Skills")]];

  const download = () => {
    fetch("/api/sheets", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "cv", name: d.name, field: d.title, status: mode === "grad" ? "Fresh graduate" : "Experienced", email: d.email }) }).catch(() => {});
    window.print();
  };

  const renderSec = ([k, t], sm = false) => v[k] && (
    <section key={k} className={sm ? "mb-3" : "mb-4"}>
      <h3 className={`font-bold uppercase mb-1.5 ${sm ? "text-xs" : "text-sm"}`} style={{ color: tpl === 4 ? "#0f172a" : c, borderBottom: tpl === 6 ? "none" : `2px solid ${c}`, backgroundColor: tpl === 6 ? `${c}15` : "transparent", padding: tpl === 6 ? "3px 8px" : "0 0 2px 0", borderRadius: tpl === 6 ? "6px" : "0" }}>{t}</h3>
      {k === "summary" ? <p className={`${sm ? "text-xs" : "text-sm"} leading-relaxed`}>{v[k]}</p>
        : k === "skills" && (tpl === 6 || tpl === 3 || tpl === 7) ? <div className="flex flex-wrap gap-1.5 mt-1">{v.skills.split(/[,،\n]/).map((s) => s.trim()).filter(Boolean).map((sk, i) => <span key={i} className="text-xs px-2 py-0.5 rounded-md font-medium" style={{ backgroundColor: `${c}20`, color: "#1e293b" }}>{sk}</span>)}</div>
        : k === "skills" ? <p className={sm ? "text-xs" : "text-sm"}>{v[k]}</p>
        : <ul className={`${sm ? "text-xs" : "text-sm"} list-disc ps-5 space-y-0.5`}>{lines(v[k]).map((x, i) => <li key={i}>{x}</li>)}</ul>}
    </section>
  );
