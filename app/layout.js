import "./globals.css";
import {Cairo} from "next/font/google";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
const cairo=Cairo({subsets:["arabic","latin"],weight:["400","600","700","800"]});
export const metadata={title:"Lumina CV ✨",description:"Free bilingual CV builder and career tools for fresh graduates."};
export default function RootLayout({children}){
  return <html lang="ar" dir="rtl"><body className={cairo.className}><Providers><Navbar/><main className="mx-auto max-w-6xl px-4 py-10">{children}</main><Footer/></Providers></body></html>;
}
