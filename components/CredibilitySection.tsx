import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const PROOF_ITEMS = [
  {
    metric: "220",
    label: "NIST ACVP Vectors",
    detail:
      "Pure-Rust FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA) implementations verified against NIST test vectors and audited by QuantaKrypto.",
    href: "https://www.quantacipher.com",
    cta: "QuantaCipher",
    external: true,
  },
  {
    metric: "26",
    label: "Circuit Benchmark Suite",
    detail:
      "Reproducible QSynx Clifford+T compilation at eps = 1e-3, verified with exact unitary checks (<=10q) and sampled statevector checks (11–20q).",
    href: "/quantum",
    cta: "Quantum Practice",
    external: false,
  },
  {
    metric: "8-Layer",
    label: "CBOM Discovery & Benchmark",
    detail:
      "Cryptographic inventory across source, binaries, containers, TLS, and 5G, evaluated openly on our cbom-index benchmark.",
    href: "https://quantalabss.github.io/cbom-index/",
    cta: "cbom-index",
    external: true,
  },
  {
    metric: "3+",
    label: "Preprints & Recognition",
    detail:
      "Public Zenodo cryptography preprints, Patent App. 202641110463, DPIIT Recognized Startup (#StartupIndia), and NVIDIA Inception Member.",
    href: "/research",
    cta: "View Research",
    external: false,
  },
];

export default function CredibilitySection() {
  return (
    <section className="py-20 sm:py-24 bg-transparent text-[#0D0F0C] font-sans relative">
      <div className="absolute top-12 right-8 w-[520px] h-[300px] bg-[#D9F94C]/12 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-5xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.12] mb-4">
            Built for verification, not promises.
          </h2>
          <p className="text-base sm:text-lg text-[#4A4F44] leading-relaxed">
            Every compiler pass, cryptographic primitive, and discovery scan is backed by reproducible benchmarks, test vectors, and public research.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROOF_ITEMS.map((item) => (
            <div
              key={item.label}
              className="bg-white/95 border border-[#E4E8DA] rounded-3xl p-7 flex flex-col justify-between shadow-sm hover:border-[#0D0F0C]/25 transition-all"
            >
              <div>
                <div className="text-3xl sm:text-4xl font-display font-light text-[#4E6300] tracking-tight mb-2">
                  {item.metric}
                </div>
                <h3 className="text-lg font-display font-medium text-[#0D0F0C] mb-3">
                  {item.label}
                </h3>
                <p className="text-sm text-[#4A4F44] leading-relaxed mb-6">
                  {item.detail}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E4E8DA]">
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:text-[#4E6300] transition-colors font-medium"
                  >
                    <span>{item.cta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:text-[#4E6300] transition-colors font-medium"
                  >
                    <span>{item.cta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
