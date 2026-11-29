import {SITE} from "@/lib/config";
export default function robots(){return {rules:{userAgent:"*",allow:"/"},sitemap:SITE+"/sitemap.xml"};}
