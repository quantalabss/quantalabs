import type { Metadata } from "next";
import { Calendar, Check } from "lucide-react";
import WorkshopWaitlistForm from "@/components/WorkshopWaitlistForm";

export const metadata: Metadata = {
  title: "Workshops",
  alternates: { canonical: "/workshops" },
  description:
    "Subscribe for upcoming QuantaLabs Quantum Security Workshops covering post-quantum cryptography, CBOM discovery, and hands-on migration labs.",
};

const TOPICS = [
  {
    title: "Post-Quantum Cryptography Fundamentals",
    desc: "Why classical RSA/ECC is vulnerable and how NIST FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA) work in practice.",
  },
  {
    title: "Hands-On CBOM Discovery",
    desc: "Scanning real codebases, dependencies, and certificates to uncover hidden cryptography using open benchmarks.",
  },
  {
    title: "Applied Migration & AI Security",
    desc: "Integrating quantum-safe SDKs, handling hybrid TLS, and defending modern systems against emerging threats.",
  },
];

export default function WorkshopsPage() {
  return (
    <div className="bg-transparent min-h-screen pt-32 pb-24 text-[#141413] font-sans selection:bg-[#C04A2B] selection:text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14 pb-10 border-b border-[#e8e6dc] max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#e8e6dc] mb-6 shadow-xs">
            <span className="w-1.5 h-1.5 bg-[#C04A2B]" />
            <span className="text-[11px] tracking-[0.2em] text-[#55534d] uppercase font-mono font-medium">
              Upcoming Event &bull; Dates TBA (2027)
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-medium tracking-tight text-[#141413] leading-[1.08] mb-5">
            Quantum Security <span className="text-[#C04A2B]">Workshops.</span>
          </h1>

          <p className="text-lg text-[#4a4843] leading-relaxed">
            Live, hands-on sessions for students, security engineers, and developers. No fixed date is scheduled yet—subscribe below to be notified first when the next 2027 session opens.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Event Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#e8e6dc] p-8 shadow-sm">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#C04A2B] font-semibold mb-4">
                <Calendar className="w-4 h-4" />
                <span>What to Expect</span>
              </div>
              <ul className="space-y-5">
                {TOPICS.map((topic) => (
                  <li key={topic.title} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#C04A2B] shrink-0 mt-1" />
                    <div>
                      <div className="text-sm font-semibold text-[#141413] mb-0.5">
                        {topic.title}
                      </div>
                      <p className="text-sm text-[#4a4843] leading-relaxed">
                        {topic.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#FAF9F5] border border-[#e8e6dc] p-6">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#55534d] font-semibold mb-2">
                Schedule Notice
              </div>
              <p className="text-sm text-[#4a4843] leading-relaxed">
                Target window: <strong className="text-[#141413]">2027 (Dates TBA)</strong>. Subscribing does not lock you into a date—we&apos;ll send one email when registration opens.
              </p>
            </div>
          </div>

          {/* Right: Subscription Form */}
          <div className="lg:col-span-7 bg-white border border-[#e8e6dc] border-t-2 border-t-[#C04A2B] p-8 sm:p-10 shadow-sm">
            <h2 className="text-2xl font-display font-medium text-[#141413] mb-2">
              Subscribe for Workshop Updates
            </h2>
            <p className="text-sm text-[#4a4843] mb-8">
              Leave your email and we will notify you as soon as the next Quantum Security Workshop is scheduled.
            </p>
            <WorkshopWaitlistForm />
          </div>
        </div>
      </div>
    </div>
  );
}
