"use client";
import {useLang} from "@/components/Providers";
export default function Grads(){
  const {L}=useLang();
  const road=[L("حدّد مجالك وابحث عن 3 وظائف مبتدئين فيه.","Pick your field and shortlist 3 entry-level roles."),L("ابنِ سيرة من صفحة واحدة تبرز المشاريع والكورسات.","Build a one-page CV highlighting projects and courses."),L("حسّن لينكد إن وأضف مشاريعك.","Polish LinkedIn and add your projects."),L("قدّم يومياً على 5 وظائف برسالة مخصصة.","Apply to 5 jobs daily with a tailored message."),L("تدرّب على أسئلة الإنترفيو قبل أول مقابلة.","Practice interview questions before your first one.")];
  const tips=[L("ادخل المقابلة وأنت تعرف الشركة جيداً.","Know the company before you walk in."),L("جهّز قصة قصيرة عن مشروع تخرجك.","Prepare a short story about your graduation project."),L("اسأل سؤالين ذكيين في النهاية.","Ask two smart questions at the end."),L("تابع بشكرٍ قصير بعد المقابلة.","Send a short thank-you after the interview.")];
  const mistakes=[L("سيرة طويلة أو بصور غير رسمية.","Long CV or informal photos."),L("إرسال نفس السيرة لكل وظيفة.","Sending the same CV everywhere."),L("أخطاء إملائية.","Typos."),L("الحديث السلبي عن جهة سابقة.","Speaking badly of past employers.")];
  const Box=({t,a,o})=><div className="glass p-6"><h2 className="font-bold text-lg grad-text mb-3">{t}</h2><ul className={`space-y-2 text-sm ${o?"list-decimal":"list-disc"} ps-5`}>{a.map((x,i)=><li key={i}>{x}</li>)}</ul></div>;
  return <div><h1 className="text-3xl font-extrabold mb-6">{L("ركن حديثي التخرج","Fresh Graduates Corner")}</h1><div className="grid md:grid-cols-3 gap-5"><Box o t={L("خريطة الطريق لأول وظيفة","Roadmap to your first job")} a={road}/><Box t={L("نصائح ذهبية للمقابلة","Interview tips")} a={tips}/><Box t={L("أخطاء شائعة","Common mistakes")} a={mistakes}/></div></div>;
}
