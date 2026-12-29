import type { Metadata } from "next";
import Link from "next/link";
import { Check, ShieldCheck, ArrowRight } from "lucide-react";
import DeveloperProgramForm from "@/components/DeveloperProgramForm";

export const metadata: Metadata = {
  title: "Developer Program",
  alternates: { canonical: "/developer-program" },
  description:
    "Free enterprise post-quantum cryptography (PQC) training for organizations and developers. Learn CBOM discovery, migration engineering, and how to use QuantaCipher or build your own PQC implementations.",
};

const CURRICULUM = [
  {
    title: "PQC Standards & Migration Engineering",
    desc: "Practical transition from RSA and ECC to NIST FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA), covering hybrid TLS, session resumption, and zero-downtime rollouts.",
  },
  {
    title: "CBOM Discovery & Risk Auditing",
    desc: "How to inventory cryptographic usage across source code, dependencies, certificates, and configs so your team knows exactly what to migrate first.",
  },
  {
    title: "Use Our Tools or Build Your Own",
    desc: "Train your engineers to use QuantaCipher SDKs and CBOM tooling, or build your own internal PQC implementations, wrappers, and migration utilities.",
  },
  {
    title: "Free for Organizations & Developers",
    desc: "Companies can enroll their engineering teams and individual developers can sign up directly—completely free, with zero vendor lock-in.",
  },
];

export default function DeveloperProgramPage() {
  return (
    <div className="bg-transparent min-h-screen pt-32 pb-24 text-[#0D0F0C] font-sans selection:bg-[#4E6300] selection:text-[#0D0F0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14 pb-10 border-b border-[#E4E8DA] max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#E4E8DA] mb-5 shadow-xs">
            <span className="w-1.5 h-1.5 bg-[#4E6300]" />
            <span className="text-[11px] tracking-[0.2em] text-[#55534d] uppercase font-mono font-medium">
              Free PQC Developer Training Program
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.1] mb-4">
            Train your developers for <span className="text-[#4E6300]">post-quantum migration.</span>
          </h1>

          <p className="text-lg text-[#4a4843] leading-relaxed">
            A free training program for organizations and individual developers. We teach your engineering team how to execute post-quantum cryptography migrations—using QuantaCipher tools or building their own implementations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Curriculum & Terms Link */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white rounded-3xl border border-[#E4E8DA] p-8 shadow-sm">
              <h2 className="text-xl font-display font-light text-[#0D0F0C] mb-6">
                What Your Team Learns
              </h2>
              <ul className="space-y-5">
                {CURRICULUM.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#4E6300] shrink-0 mt-1" />
                    <div>
                      <div className="text-sm font-semibold text-[#0D0F0C] mb-0.5">
                        {item.title}
                      </div>
                      <p className="text-sm text-[#4a4843] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#0D0F0C] text-white border border-[#4E6300] p-7 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1.5 h-full bg-[#4E6300]" />
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#4E6300] mb-2 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Clear Terms &amp; Boundaries</span>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed mb-4">
                You keep 100% ownership of your code, custom tooling, and implementations. Participation is voluntary, complimentary, and governed by clear no-SLA terms.
              </p>
              <Link
                href="/developer-program/terms"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-white hover:text-[#4E6300] transition-colors font-semibold"
              >
                <span>Read Terms &amp; Conditions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Registration Form */}
          <div className="lg:col-span-7 bg-white border border-[#E4E8DA] border-t-2 border-t-[#4E6300] p-8 sm:p-10 shadow-sm">
            <h2 className="text-2xl font-display font-light text-[#0D0F0C] mb-2">
              Enroll Yourself or Your Team
            </h2>
            <p className="text-sm text-[#4a4843] mb-8">
              Organizations can register engineering teams and individual developers can sign up directly—free of charge.
            </p>
            <DeveloperProgramForm />
          </div>
        </div>

        {/* 3-Module Training Syllabus */}
        <div className="mt-16 pt-12 border-t border-[#E4E8DA]">
          <div className="mb-8">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#4E6300] font-semibold block mb-2">
              Program Curriculum
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C]">
              3-Module PQC Migration Syllabus
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#E4E8DA] p-7 shadow-sm">
              <span className="text-[11px] font-mono text-[#4E6300] uppercase tracking-widest font-semibold block mb-2">
                Module 01
              </span>
              <h3 className="text-lg font-display font-light text-[#0D0F0C] mb-2">
                CBOM Discovery &amp; Auditing
              </h3>
              <p className="text-sm text-[#4a4843] leading-relaxed">
                Locate RSA, ECC, and DH across source code, dependencies, configs, and X.509 certificates, and export CycloneDX 1.6 inventories.
              </p>
            </div>

            <div className="bg-white border border-[#E4E8DA] p-7 shadow-sm">
              <span className="text-[11px] font-mono text-[#4E6300] uppercase tracking-widest font-semibold block mb-2">
                Module 02
              </span>
              <h3 className="text-lg font-display font-light text-[#0D0F0C] mb-2">
                NIST FIPS 203/204 &amp; Hybrid TLS
              </h3>
              <p className="text-sm text-[#4a4843] leading-relaxed">
                Understand ML-KEM key sizes, ML-DSA signatures, TLS handshake latency, and session resumption tuning without breaking production.
              </p>
            </div>

            <div className="bg-white border border-[#E4E8DA] p-7 shadow-sm">
              <span className="text-[11px] font-mono text-[#4E6300] uppercase tracking-widest font-semibold block mb-2">
                Module 03
              </span>
              <h3 className="text-lg font-display font-light text-[#0D0F0C] mb-2">
                Zero-Downtime Rollout &amp; Tooling
              </h3>
              <p className="text-sm text-[#4a4843] leading-relaxed">
                Ship shadow testing, canary traffic splitting, and automated CI/CD gates—using QuantaCipher SDKs or your own internal implementations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
