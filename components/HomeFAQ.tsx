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
    <section className="py-20 sm:py-24 bg-transparent text-[#0D0F0C] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          {/* Left Column Header */}
          <div className="w-full lg:w-5/12">
            <h2 className="text-3xl sm:text-5xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.12] mb-4">
              Frequently asked questions.
            </h2>
            <p className="text-sm sm:text-base text-[#4A4F44] leading-relaxed font-normal">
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
                  className={`bg-white rounded-2xl border transition-colors ${
                    isOpen ? "border-[#0D0F0C] bg-[#F6F8F0]/40" : "border-[#E4E8DA] hover:border-[#0D0F0C]/30"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-6 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-[11px] font-mono text-[#4E6300] font-semibold shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-base sm:text-lg font-display font-normal text-[#0D0F0C]">
                        {item.q}
                      </span>
                    </div>
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen ? "bg-[#D9F94C] text-[#0D0F0C]" : "bg-[#F6F8F0] text-[#5E6457]"
                    }`}>
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pl-12 text-sm text-[#4A4F44] leading-relaxed font-normal">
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
