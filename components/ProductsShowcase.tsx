import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function ProductsShowcase() {
  return (
    <section
      id="products"
      className="py-24 sm:py-32 bg-transparent text-[#0D0F0C] font-sans relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-28">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E4E8DA] pb-8">
          <div className="max-w-2xl">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#4E6300] font-semibold mb-3">
              What We Build
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.12]">
              Quantum software &amp; post-quantum security.
            </h2>
          </div>

          <Link
            href="/company"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:text-[#4E6300] transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>About QuantaLabs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Row 1: Quantum Computing (Photo Left, Editorial Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-[#E4E8DA] bg-[#F6F8F0] shadow-sm aspect-[16/10]">
              <img
                src="/images/quantum-lab-photo.jpg"
                alt="Quantum computing hardware and compiler engineering laboratory"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold">
              01 &middot; Quantum Computing
            </div>
            <h3 className="text-3xl sm:text-4xl font-display font-light text-[#0D0F0C] leading-tight">
              QSynx &amp; Quantum Error Correction
            </h3>
            <p className="text-base sm:text-lg text-[#4A4F44] leading-relaxed">
              QSynx is our open-source fault-tolerant quantum circuit compiler written in Rust (v0.1.0, Apache-2.0) with Python bindings, OpenQASM 2.0/3.0 support, and built-in equivalence checks.
            </p>
            <p className="text-base text-[#4A4F44] leading-relaxed">
              Alongside QSynx, we are actively researching Quantum Error Correction (In research: decoding under noisy conditions).
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/quantum"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0D0F0C] text-white text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#4E6300] transition-colors"
              >
                <span>Read Quantum Overview</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="https://github.com/quantalabss/qsynx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#E4E8DA] text-[#0D0F0C] text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#D9F94C] hover:border-[#D9F94C] transition-colors"
              >
                <span>View on GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Row 2: Post-Quantum Security (Editorial Left, Photo Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1 space-y-5">
            <div className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold">
              02 &middot; Post-Quantum Security
            </div>
            <h3 className="text-3xl sm:text-4xl font-display font-light text-[#0D0F0C] leading-tight">
              QuantaCipher Migration Platform
            </h3>
            <p className="text-base sm:text-lg text-[#4A4F44] leading-relaxed">
              QuantaCipher helps engineering and telecom teams discover vulnerable RSA and ECC across 8 layers (CycloneDX 1.6 CBOM), migrate using pure-Rust NIST FIPS 203/204 SDKs, and monitor CI/CD posture.
            </p>
            <p className="text-base text-[#4A4F44] leading-relaxed">
              Independently reviewed by QuantaKrypto, verified against 220 NIST ACVP vectors, and extended with a dedicated 5G Telecom PQC Suite.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/pqc"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0D0F0C] text-white text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#4E6300] transition-colors"
              >
                <span>Read PQC Overview</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="https://www.quantacipher.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#E4E8DA] text-[#0D0F0C] text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#D9F94C] hover:border-[#D9F94C] transition-colors"
              >
                <span>Open QuantaCipher</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="rounded-3xl overflow-hidden border border-[#E4E8DA] bg-[#F6F8F0] shadow-sm aspect-[16/10]">
              <img
                src="/images/pqc-security-photo.jpg"
                alt="Enterprise post-quantum cryptography and 5G network security infrastructure"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
