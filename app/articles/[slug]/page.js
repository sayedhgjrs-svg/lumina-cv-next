"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useLang } from "@/components/Providers";
import { ARTICLES } from "@/lib/articles";

export default function Article() {
  const { slug } = useParams();
  const { lang, L } = useLang();
  const i = lang === "ar" ? 0 : 1;
  const idx = ARTICLES.findIndex((x) => x.slug === slug);
  const a = ARTICLES[idx];

  if (!a) return <p>{L("المقال غير موجود.", "Article not found.")}</p>;

  const getToolLink = (s) => {
    if (s.includes("watermark")) return ["/tools?tab=6&mode=watermark", L("جرّب أداة العلامة المائية الآن", "Try PDF Watermark Tool")];
    if (s.includes("merge") || s.includes("compress") || s.includes("pdf")) return ["/tools?tab=6", L("افتح استوديو PDF المجاني", "Open Free PDF Studio")];
    if (s.includes("ats") || s.includes("mistakes")) return ["/tools?tab=3", L("افحص سيرتك الذاتية عبر ATS", "Check CV with ATS Scanner")];
    if (s.includes("salary")) return ["/tools?tab=5", L("احسب صافي راتبك الآن", "Calculate Your Net Salary")];
    if (s.includes("qr")) return ["/tools?tab=8", L("أنشئ رمز QR مجاناً", "Create Free QR Code")];
    if (s.includes("linkedin")) return ["/tools?tab=2", L("حسّن ملفك على لينكد إن", "Optimize LinkedIn Profile")];
    if (s.includes("cover-letter") || s.includes("follow-up")) return ["/tools?tab=1", L("أنشئ رسالة تقديم احترافية", "Generate Cover Letter")];
    return ["/builder", L("ابنِ سيرتك الذاتية الآن", "Build your CV now")];
  };

  const [toolHref, toolLabel] = getToolLink(a.slug);
  const related = [1, 2, 3].map((offset) => ARTICLES[(idx + offset) % ARTICLES.length]);

  return (
    <article className="glass p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-extrabold mb-5">{a.title[i]}</h1>
      {a.body.map((p, k) => (
        <p key={k} className="mb-4 leading-relaxed">
          {p[i]}
        </p>
      ))}

      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={toolHref} className="btn">
          {toolLabel}
        </Link>
        {toolHref !== "/builder" && (
          <Link href="/builder" className="btn">
            {L("ابنِ سيرتك الآن", "Build your CV now")}
          </Link>
        )}
      </div>

      <section className="mt-12 pt-8 border-t border-white/10">
        <h2 className="text-xl font-bold mb-4">
          {L("مقالات ذات صلة قد تهمك", "Related Articles You May Like")}
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {related.map((r) => (
            <Link
              key={r.slug}
              href={`/articles/${r.slug}`}
              className="glass p-4 hover:border-cyan2 block"
            >
              <h3 className="font-bold text-sm leading-snug">{r.title[i]}</h3>
              <span className="text-xs text-cyan2 mt-2 inline-block">
                {L("اقرأ المقال ←", "Read article →")}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
