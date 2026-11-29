export async function POST(req){
  const url=process.env.SHEETS_WEBHOOK_URL||process.env.NEXT_PUBLIC_SHEETS_WEBHOOK_URL;
  if(!url) return Response.json({ok:false,error:"Webhook URL not set"},{status:500});
  try{
    const body=await req.json();
    const r=await fetch(url,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({...body,date:new Date().toISOString()}),redirect:"follow"});
    return Response.json({ok:r.ok});
  }catch(e){return Response.json({ok:false,error:String(e)},{status:500});}
}
