import type { Metadata } from "next";
import Link from "next/link";
import { Check, ShieldCheck, ArrowRight } from "lucide-react";
import DeveloperProgramForm from "@/components/DeveloperProgramForm";

export const metadata: Metadata = {
  title: "Developer Program",
  alternates: { canonical: "/developer-program" },
  description:
    "Join the QuantaLabs Quantum Security Developer Program for a free PQC consultation, CBOM scan, and direct engineering support.",
};

const PERKS = [
  {
    title: "Free Architecture Consultation",
    desc: "A 20-minute technical review of your current RSA/ECC usage and PQC migration path.",
  },
  {
    title: "Direct Engineer Support",
    desc: "Work directly with the engineer who built QuantaCipher—no sales layers.",
  },
  {
    title: "Complimentary CBOM Scan",
    desc: "CycloneDX 1.6 cryptographic inventory on one repository, with clear remediation steps.",
  },
  {
    title: "Zero-Cost Pilot Onboarding",
    desc: "Hands-on help integrating ML-KEM-1024 and ML-DSA into your staging environment.",
  },
];

export default function DeveloperProgramPage() {
  return (
    <div className="bg-transparent min-h-screen pt-32 pb-24 text-[#141413] font-sans selection:bg-[#C04A2B] selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14 pb-10 border-b border-[#e8e6dc] max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#e8e6dc] mb-5 shadow-xs">
            <span className="w-1.5 h-1.5 bg-[#C04A2B]" />
            <span className="text-[11px] tracking-[0.2em] text-gray-500 uppercase font-mono font-medium">
              Quantum Security Developer Program
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-display font-medium tracking-tight text-[#141413] leading-[1.1] mb-4">
            Post-quantum security help, <span className="text-[#C04A2B]">at zero cost.</span>
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed">
            For engineering teams adopting QuantaCipher (ML-KEM-1024, ML-DSA, and CBOM scanning). Share your requirements below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Perks & Terms Link */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-[#e8e6dc] p-8 shadow-sm">
              <h2 className="text-xl font-display font-medium text-[#141413] mb-6">
                Included Perks
              </h2>
              <ul className="space-y-5">
                {PERKS.map((perk) => (
                  <li key={perk.title} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#C04A2B] shrink-0 mt-1" />
                    <div>
                      <div className="text-sm font-semibold text-[#141413] mb-0.5">
                        {perk.title}
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {perk.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#141413] text-white border border-[#C04A2B] p-7 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1.5 h-full bg-[#C04A2B]" />
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#C04A2B] mb-2 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Clear Terms &amp; Boundaries</span>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed mb-4">
                You keep 100% ownership of your code and data. Participation is voluntary, complimentary, and governed by clear no-SLA terms.
              </p>
              <Link
                href="/developer-program/terms"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-white hover:text-[#C04A2B] transition-colors font-semibold"
              >
                <span>Read Terms &amp; Conditions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Requirements Form */}
          <div className="lg:col-span-7 bg-white border border-[#e8e6dc] p-8 sm:p-10 shadow-sm">
            <h2 className="text-2xl font-display font-medium text-[#141413] mb-2">
              Submit Your Requirements
            </h2>
            <p className="text-sm text-gray-500 mb-8">
              Tell us what you are securing. We respond directly by email.
            </p>
            <DeveloperProgramForm />
          </div>
        </div>
      </div>
    </div>
  );
}
