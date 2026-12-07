import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';

const PROFESSIONS_DATA: Record<string, { title: string; summary: string; skills: string[] }> = {
  "nursing": {
    title: "Registered Nurse (RN) CV Example & Template 2026",
    summary: "Compassionate Registered Nurse with 4+ years of experience in acute care and patient advocacy. Skilled in emergency triage, EHR documentation, and administering medications safely.",
    skills: ["Patient Care", "Emergency Triage", "EHR Systems", "BLS/ACLS Certified", "Medication Administration"]
  },
  "software-engineer": {
    title: "Software Engineer CV Example & ATS Template 2026",
    summary: "Full-Stack Software Engineer specializing in React, Node.js, and cloud architecture. Proven track record of improving API response times by 40%.",
    skills: ["TypeScript", "React & Next.js", "Node.js", "AWS", "System Design", "CI/CD"]
  },
  "accounting": {
    title: "Accountant CV Example & Writing Guide 2026",
    summary: "Detail-oriented Certified Accountant with expertise in financial reporting, tax compliance, and budget forecasting for mid-sized enterprises.",
    skills: ["Financial Reporting", "GAAP/IFRS", "Tax Preparation", "QuickBooks & SAP", "Excel Modeling"]
  },
  "fresh-graduate": {
    title: "Fresh Graduate CV Example (No Experience) 2026",
    summary: "Ambitious university graduate with strong analytical, research, and communication skills. Eager to contribute to a dynamic team and drive measurable results.",
    skills: ["Microsoft Office", "Project Coordination", "Data Analysis", "Communication", "Time Management"]
  },
  "customer-service": {
    title: "Customer Service Representative CV Example 2026",
    summary: "Empathetic Customer Support Specialist with a 98% customer satisfaction score. Experienced in resolving complex inquiries across chat, email, and phone.",
    skills: ["CRM Software", "Conflict Resolution", "Active Listening", "Zendesk", "Multitasking"]
  },
  "digital-marketing": {
    title: "Digital Marketing Specialist CV Example 2026",
    summary: "Data-driven Digital Marketer skilled in SEO, Google Ads, and content strategy. Successfully increased organic search traffic by 120% in 6 months.",
    skills: ["SEO & SEM", "Google Analytics 4", "Content Marketing", "Meta Ads", "Copywriting"]
  }
};

export async function generateMetadata({ params }: { params: Promise<{ profession: string }> }): Promise<Metadata> {
  const { profession } = await params;
  const data = PROFESSIONS_DATA[profession];
  if (!data) return { title: "CV Examples | Lumina CV" };

  return {
    title: `${data.title} | Lumina CV`,
    description: `Copy and customize our free ${data.title}. ATS-friendly layout ready to download as PDF in seconds.`,
    alternates: {
      canonical: `https://luminacv.net{profession}`,
    }
  };
}

export default async function ProfessionCVPage({ params }: { params: Promise<{ profession: string }> }) {
  const { profession } = await params;
  const data = PROFESSIONS_DATA[profession];

  if (!data) {
    return <div className="p-10 text-center text-white">CV Template not found.</div>;
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-12 text-white">
      <h1 className="text-3xl md:text-4xl font-bold mb-4">{data.title}</h1>
      <p className="text-gray-300 mb-8">
        Use this ATS-optimized summary and skill set to build your CV in minutes.
      </p>

      <div className="p-6 rounded-2xl bg-gray-900 border border-gray-800 mb-8">
        <h2 className="text-lg font-semibold text-emerald-400 mb-2">Professional Summary Example</h2>
        <p className="text-gray-200 leading-relaxed mb-6 bg-gray-950 p-4 rounded-lg border border-gray-800">
          {data.summary}
        </p>

        <h3 className="text-lg font-semibold text-emerald-400 mb-3">Top ATS Keywords & Skills</h3>
        <div className="flex flex-wrap gap-2 mb-6">
          {data.skills.map((skill) => (
            <span key={skill} className="px-3 py-1 text-sm rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
              {skill}
            </span>
          ))}
        </div>

        <Link
          href="/builder"
          className="inline-block w-full sm:w-auto text-center px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-bold transition"
        >
          Customize This CV Template Free →
        </Link>
      </div>
    </main>
  );
}
