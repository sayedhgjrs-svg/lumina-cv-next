"use client";
import {useState} from "react";
import {Download} from "lucide-react";
import {useLang} from "@/components/Providers";
const init={name:"",title:"",email:"",phone:"",summary:"",exp:"",edu:"",skills:"",projects:"",activities:"",volunteer:"",courses:""};
const colors=["#00B8A0","#8B5CF6","#F59E0B","#EF4444","#3B82F6"];
const lines=s=>s.split("\n").map(x=>x.trim()).filter(Boolean);
export default function Builder(){
  const {L,lang}=useLang();
  const [d,setD]=useState(init);const [ph,setPh]=useState("");const [mode,setMode]=useState("exp");const [tpl,setTpl]=useState(1);const [c,setC]=useState(colors[0]);
  const secs=mode==="exp"?[["summary",L("نبذة","Summary")],["exp",L("الخبرات","Experience")],["edu",L("التعليم","Education")],["skills",L("المهارات","Skills")]]:[["summary",L("نبذة","Summary")],["edu",L("التعليم","Education")],["projects",L("مشاريع التخرج","Graduation projects")],["activities",L("الأنشطة الطلابية","Student activities")],["volunteer",L("العمل التطوعي","Volunteering")],["courses",L("الكورسات التدريبية","Training courses")],["skills",L("المهارات","Skills")]];
  const download=()=>{fetch("/api/sheets",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"cv",name:d.name,field:d.title,status:mode==="grad"?"Fresh graduate":"Experienced",email:d.email})}).catch(()=>{});window.print();};
  const body=([k,t])=>d[k]&&<section key={k} className="mb-4"><h3 className="font-bold text-sm uppercase mb-1" style={{color:c,borderBottom:`2px solid ${c}`}}>{t}</h3>{k==="summary"?<p className="text-sm">{d[k]}</p>:k==="skills"?<p className="text-sm">{d[k]}</p>:<ul className="text-sm list-disc ps-5">{lines(d[k]).map((x,i)=><li key={i}>{x}</li>)}</ul>}</section>;
  const fld=(k,ph,rows)=>rows?<textarea key={k} rows={rows} className="inp" placeholder={ph} value={d[k]} onChange={e=>setD({...d,[k]:e.target.value})}/>:<input key={k} className="inp" placeholder={ph} value={d[k]} onChange={e=>setD({...d,[k]:e.target.value})}/>;
  return <div className="grid lg:grid-cols-2 gap-6">
    <div className="glass p-5 space-y-3 print:hidden"><div className="flex gap-2">{[["exp",L("ذو خبرة","Experienced")],["grad",L("حديث تخرج / طالب","Fresh grad / student")]].map(([m,t])=><button key={m} onClick={()=>{setMode(m);if(m==="grad")setTpl(3);}} className={`px-3 py-1.5 rounded-lg text-sm ${mode===m?"btn":"glass"}`}>{t}</button>)}</div>
      <div id="templates" className="flex gap-2 items-center flex-wrap">{[1,2,3].map(n=><button key={n} onClick={()=>setTpl(n)} className={`px-3 py-1.5 rounded-lg text-sm ${tpl===n?"btn":"glass"}`}>{L("قالب","Template")} {n}{n===3?` (${L("خريجين","Grads")})`:""}</button>)}<span className="flex gap-2 basis-full">{colors.map(x=><button key={x} onClick={()=>setC(x)} style={{background:x}} className={`h-6 w-6 rounded-full ${c===x?"ring-2 ring-white":""}`}/>)}</span></div>
      <label className="btn cursor-pointer w-fit">{L("رفع صورة","Upload photo")}<input type="file" accept="image/*" hidden onChange={e=>{const f=e.target.files?.[0];if(!f)return;const r=new FileReader();r.onload=()=>setPh(String(r.result));r.readAsDataURL(f);}}/></label>{fld("name",L("الاسم الكامل","Full name"))}{fld("title",L("المسمى / التخصص","Title / field"))}<div className="grid grid-cols-2 gap-2">{fld("email",L("البريد","Email"))}{fld("phone",L("الهاتف","Phone"))}</div>
      {secs.map(([k,t])=>fld(k,t+(k==="summary"||k==="skills"?"":` (${L("سطر لكل بند","one item per line")})`),k==="skills"?2:4))}
      <button onClick={download} className="btn"><Download size={16}/>{L("تحميل PDF","Download PDF")}</button></div>
    <div id="cv-preview" dir={lang==="ar"?"rtl":"ltr"} className="relative bg-white text-slate-800 rounded-xl p-8 shadow-xl aspect-[210/297] lg:sticky lg:top-24 lg:self-start">{ph&&<img src={ph} alt="" className="absolute top-6 end-6 h-24 w-24 rounded-full object-cover border-4 border-white shadow z-10"/>}
      {tpl===2?<header className="-m-8 mb-6 p-8 text-white text-center" style={{background:c}}><h1 className="text-3xl font-extrabold">{d.name||L("اسمك هنا","Your Name")}</h1><p>{d.title}</p><p className="text-sm">{[d.email,d.phone].filter(Boolean).join(" · ")}</p></header>
      :<header className="mb-5" style={tpl===3?{borderInlineStart:`8px solid ${c}`,paddingInlineStart:12}:{}}><h1 className="text-3xl font-extrabold" style={{color:tpl===1?"#0f172a":c}}>{d.name||L("اسمك هنا","Your Name")}</h1><p className="font-semibold" style={{color:c}}>{d.title}</p><p className="text-sm text-slate-500">{[d.email,d.phone].filter(Boolean).join(" · ")}</p></header>}
      {secs.map(body)}</div></div>;
}
