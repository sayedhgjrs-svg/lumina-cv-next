"use client";
import {useState} from "react";
import {EMAIL} from "@/lib/config";
import {useLang} from "@/components/Providers";

export default function Contact(){
  const {L}=useLang();
  const [f,setF]=useState({name:"",email:"",message:""});
  const [s,setS]=useState("");

  const send=async e=>{
    e.preventDefault();
    setS("...");
    const r=await fetch("https://api.web3forms.com/submit",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({
        access_key: "eb3fe59b-e4e4-4279-9eb5-dcfd72a7b173",
        subject: `رسالة جديدة من موقع CV - ${f.name}`,
        from_name: "Lumina CV Contact",
        ...f
      })
    }).catch(()=>null);
    
    if(r && r.ok){
      setS(L("تم الإرسال، شكراً لك.","Sent, thank you."));
      setF({name:"",email:"",message:""});
    } else {
      setS(L("تعذر الإرسال، حاول لاحقاً.","Could not send, try later."));
    }
  };

  return <form onSubmit={send} className="glass p-6 max-w-xl mx-auto space-y-3">
    <h1 className="text-2xl font-bold">{L("تواصل معنا","Contact us")}</h1>
    <p className="text-sm">{L("أو راسلنا على","Or email us at")} <a href={`mailto:${EMAIL}`} className="text-cyan2">{EMAIL}</a></p>
    <input required className="inp" placeholder={L("الاسم","Name")} value={f.name} onChange={e=>setF({...f,name:e.target.value})}/>
    <input required type="email" className="inp" placeholder={L("البريد الإلكتروني","Email")} value={f.email} onChange={e=>setF({...f,email:e.target.value})}/>
    <textarea required rows={5} className="inp" placeholder={L("رسالتك","Message")} value={f.message} onChange={e=>setF({...f,message:e.target.value})}/>
    <button className="btn">{L("إرسال","Send")}</button>
    {s&&<p className="text-sm text-cyan2">{s}</p>}
  </form>;
}
