import { Cpu, FlaskConical, Layers } from "lucide-react";

const PILLARS = [
  {
    step: "01",
    title: "Clifford+T Quantum Compilation",
    body: "QSynx compiles OpenQASM 2.0/3.0 circuits into logical Clifford+T in Rust with exact unitary (<=10q) and sampled statevector (11–20q) verification.",
    icon: Cpu,
  },
  {
    step: "02",
    title: "Noisy-Condition QEC Research",
    body: "Quantum Error Correction (research): decoding under noisy conditions, focused on practical fault-tolerant decoding.",
    icon: FlaskConical,
  },
  {
    step: "03",
    title: "Layer-Wise CBOM & PQC Migration",
    body: "QuantaCipher inspects dependencies, source ASTs, configs, certificates, binaries, and live endpoints before migrating workloads to NIST FIPS 203/204.",
    icon: Layers,
  },
];

export default function WhyLayerWiseCBOM() {
  return (
    <section className="py-16 sm:py-24 bg-[#F6F8F0] border-y border-[#E4E8DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono text-[#4E6300] bg-[#F4FAD2] border border-[#D9F94C] rounded-full px-3.5 py-1 uppercase tracking-widest mb-4 font-medium">
              How the Lab Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.12] mb-4">
              Verified software across quantum and cryptography.
            </h2>
            <p className="text-sm sm:text-base text-[#4B5248] leading-relaxed font-light">
              Every tool we ship is backed by reproducible benchmarks, explicit limits, and standard test vectors.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-white border border-[#E4E8DA] rounded-2xl p-6 sm:p-7 flex items-start gap-5 group hover:border-[#0D0F0C]/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-[#F4FAD2] border border-[#D9F94C] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#4E6300]" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-[#4E6300] font-semibold mb-1">
                      {item.step}
                    </div>
                    <h3 className="text-xl font-display font-normal text-[#0D0F0C] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4B5248] leading-relaxed font-light">{item.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
