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
    body: "Quantum Error Correction (research): decoding under noisy conditions—focused on practical fault-tolerant decoding.",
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
    <section className="py-16 sm:py-24 bg-transparent border-t border-[#e8e6dc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="text-[11px] font-mono text-[#C04A2B] uppercase tracking-widest block mb-3 font-semibold">
              How the Lab Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-medium tracking-tight text-[#141413] leading-[1.12] mb-4">
              Verified software across quantum and cryptography.
            </h2>
            <p className="text-sm sm:text-base text-[#4a4843] leading-relaxed">
              Every tool we ship is backed by reproducible benchmarks, explicit limits, and standard test vectors.
            </p>
          </div>

          <div className="lg:col-span-7 border-t border-[#e8e6dc]">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="py-7 border-b border-[#e8e6dc] flex items-start gap-5 group"
                >
                  <div className="flex items-center gap-2.5 shrink-0 pt-1">
                    <span className="text-xs font-mono text-[#C04A2B] font-semibold">
                      {item.step}
                    </span>
                    <Icon className="w-4 h-4 text-[#141413]/60 group-hover:text-[#C04A2B] transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-medium text-[#141413] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4a4843] leading-relaxed">{item.body}</p>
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
