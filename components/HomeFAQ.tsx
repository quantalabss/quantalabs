"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const homeFaqs = [
  {
    q: "What does QuantaLabs do?",
    a: "We build quantum computing software, research quantum error correction, and help teams migrate to post-quantum cryptography with QuantaCipher. QuantaLabs Private Limited is a Quantum & AI Lab in Coimbatore, India building QuantaCipher, an AI-assisted platform for CycloneDX 1.6 CBOM discovery, NIST FIPS 203/204 post-quantum cryptography migration, drift monitoring, and compliance, alongside cloud security engineering and open CBOM benchmarking (cbom-index).",
  },
  {
    q: "What is QSynx and what is your quantum error correction research?",
    a: "QSynx is a Clifford+T circuit compiler written in Rust (releasing soon). Alongside QSynx, our Quantum Error Correction research focuses on decoding under noisy conditions.",
  },
  {
    q: "How does QuantaCipher work and can it run offline?",
    a: "QuantaCipher inspects codebases, packages, TLS configs, and certificates to generate a prioritized 4-layer AI-CBOM, then provides pure-software FIPS 203 (ML-KEM-1024) and FIPS 204 (ML-DSA) SDKs tested against 220 NIST ACVP vectors. Its CLI and SDKs can run locally so source code never leaves your environment.",
  },
  {
    q: "How do the free PQC Developer Program and 2027 Workshops work?",
    a: "Organizations and developers can join our free PQC Developer Program to learn CBOM discovery and FIPS 203/204 migration using QuantaCipher or their own tooling. We are also running a free virtual Quantum Security Workshop in Jan/Feb 2027 covering fundamentals, a live PQC migration demo, and Q&A.",
  },
];

export default function HomeFAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-20 sm:py-24 bg-transparent text-[#141413] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          {/* Left Column Header */}
          <div className="w-full lg:w-5/12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#e8e6dc] mb-4 shadow-xs">
              <span className="w-1.5 h-1.5 bg-[#C04A2B]" />
              <span className="text-[11px] tracking-[0.2em] text-[#55534d] uppercase font-mono font-medium">
                How We Work
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-tight text-[#141413] leading-[1.12] mb-4">
              Frequently asked questions.
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
              Quick answers on QuantaCipher, our PQC migration workflow, offline execution, and free developer training.
            </p>
          </div>

          {/* Right Column Accordion */}
          <div className="w-full lg:w-7/12 space-y-3">
            {homeFaqs.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className={`bg-white border transition-colors shadow-xs ${
                    isOpen ? "border-[#C04A2B]" : "border-[#e8e6dc] hover:border-[#C04A2B]/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-6 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-[11px] font-mono text-[#C04A2B] font-semibold shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-base sm:text-lg font-display font-medium text-[#141413]">
                        {item.q}
                      </span>
                    </div>
                    {isOpen ? (
                      <Minus className="w-4 h-4 shrink-0 text-[#C04A2B]" />
                    ) : (
                      <Plus className="w-4 h-4 shrink-0 text-gray-400" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pl-12 text-sm text-gray-600 leading-relaxed font-normal">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: homeFaqs.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.a,
              },
            })),
          }),
        }}
      />
    </section>
  );
}
