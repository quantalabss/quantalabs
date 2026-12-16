import { Layers, Sparkles, FileCheck2 } from "lucide-react";

const PILLARS = [
  {
    step: "01",
    title: "Find Hidden Crypto Across 4 Layers",
    body: "Most scanners only grep source files. QuantaCipher inspects dependencies, application code, TLS/gateway configs, and certificates or keys so nothing gets missed before migration.",
    icon: Layers,
  },
  {
    step: "02",
    title: "AI-Prioritized HNDL Risk",
    body: "AI is changing how cryptography gets attacked, so we use AI to rank Harvest-Now-Decrypt-Later exposure first and turn raw findings into a practical migration order.",
    icon: Sparkles,
  },
  {
    step: "03",
    title: "Continuous Posture & Compliance",
    body: "Export machine-readable CycloneDX 1.6 CBOMs and track cryptographic drift across releases, aligned with NIST FIPS 203/204 and India's TEC and NQM guidance.",
    icon: FileCheck2,
  },
];

export default function WhyLayerWiseCBOM() {
  return (
    <section className="py-16 sm:py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="text-[11px] font-mono text-[#C04A2B] uppercase tracking-widest block mb-3 font-semibold">
            Why Layer-Wise AI-CBOM First
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-medium tracking-tight text-[#141413] leading-[1.12]">
            You cannot migrate what you cannot see.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-white border border-[#e8e6dc] p-7 sm:p-8 hover:border-[#C04A2B] transition-colors shadow-sm"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-mono text-[#C04A2B] font-semibold">
                    {item.step}
                  </span>
                  <Icon className="w-4 h-4 text-[#C04A2B]" />
                </div>
                <h3 className="text-xl font-display font-medium text-[#141413] mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
