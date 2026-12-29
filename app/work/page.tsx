import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Work",
  alternates: { canonical: "/work" },
  description:
    "QSynx Clifford+T circuit compiler, quantum error correction research, and QuantaCipher post-quantum security platform.",
};

export default function WorkPage() {
  return (
    <div className="bg-transparent min-h-screen pt-32 pb-24 text-[#0D0F0C] font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 pb-10 border-b border-[#E4E8DA]">
          <h1 className="text-4xl sm:text-5xl font-display font-light tracking-tight text-[#0D0F0C] mb-5">
            Quantum Computing &amp; PQC Engineering
          </h1>
          <p className="text-lg text-[#4A4F44] max-w-2xl leading-relaxed">
            An overview of the software, research, and open benchmarks we build across quantum circuit compilation, quantum error correction, and post-quantum security.
          </p>
        </div>

        <div className="space-y-8">
          <section id="quantum-computing" className="bg-white border border-[#E4E8DA] rounded-3xl p-8 sm:p-10 shadow-sm scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C]">
                Quantum Computing
              </h2>
              <span className="text-xs font-mono uppercase px-3.5 py-1 rounded-full bg-[#D9F94C] text-[#0D0F0C] font-medium">
                Open Source &middot; Research
              </span>
            </div>
            <p className="text-base text-[#4A4F44] leading-relaxed mb-5">
              We build logical-level quantum compilation software and study fault-tolerant decoding so quantum programs can be compiled cleanly and verified reliably.
            </p>
            <ul className="space-y-2.5 text-base text-[#4A4F44] leading-relaxed mb-6">
              <li>&bull; <strong className="text-[#0D0F0C] font-medium">QSynx:</strong> A Clifford+T circuit compiler written in Rust with OpenQASM 2.0/3.0 support, Python bindings, and built-in equivalence checks across 26 circuits (Apache-2.0, v0.1.0).</li>
              <li>&bull; <strong className="text-[#0D0F0C] font-medium">Quantum Error Correction (research):</strong> Decoding under noisy conditions (In research).</li>
            </ul>
            <div className="flex flex-wrap gap-4 text-xs font-mono pt-4 border-t border-[#E4E8DA]">
              <Link href="/quantum" className="inline-flex items-center gap-1 text-[#4E6300] font-semibold hover:underline">
                Quantum Practice <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/research" className="inline-flex items-center gap-1 text-[#0D0F0C] hover:text-[#4E6300]">
                Research Notes <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>

          <section id="quantacipher" className="bg-white border border-[#E4E8DA] rounded-3xl p-8 sm:p-10 shadow-sm scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C]">
                QuantaCipher Platform
              </h2>
              <span className="text-xs font-mono uppercase px-3.5 py-1 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] text-[#4E6300] font-medium">
                All-in-One PQC Migration
              </span>
            </div>
            <p className="text-base text-[#4A4F44] leading-relaxed mb-5">
              QuantaCipher helps organizations discover vulnerable cryptography and upgrade to quantum-safe standards without sending sensitive data off-premise. It combines 8-layer CBOM discovery (dependencies, source code, configs, certificates/keys, binaries, static rules, AI triage, and coverage gaps) with local-execution NIST FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA) SDKs across Rust, TypeScript/JS, WebAssembly, Python, C, and Java.
            </p>
            <p className="text-sm text-[#5E6457] leading-relaxed mb-6">
              Tested against 220 NIST ACVP vectors and independently audited by QuantaKrypto (open-source core, WASM, JS SDK, and Python packages; not CMVP-validated or TEC certified). Provisional patent application filed 15 Sep 2026: <em>Cross-Runtime, Dual-Mode Post-Quantum Data Isolation</em> (No. 202641110463).
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-mono pt-4 border-t border-[#E4E8DA]">
              <a
                href="https://www.quantacipher.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#4E6300] font-semibold hover:underline"
              >
                www.quantacipher.com <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.quantacipher.com/case-studies"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#0D0F0C] hover:text-[#4E6300]"
              >
                CBOM Case Studies <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.quantacipher.com/cbom-viewer"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#0D0F0C] hover:text-[#4E6300]"
              >
                CBOM Viewer <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.quantacipher.com/security"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#0D0F0C] hover:text-[#4E6300]"
              >
                Security &amp; Trust Pack <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <Link href="/services/pqc-migration" className="inline-flex items-center gap-1 text-[#0D0F0C] hover:text-[#4E6300]">
                PQC Migration Blueprint <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>

          <section id="telecom-pqc" className="bg-white border border-[#E4E8DA] rounded-3xl p-8 sm:p-10 shadow-sm scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C]">
                5G Telecom PQC Modules
              </h2>
              <span className="text-xs font-mono uppercase px-3.5 py-1 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] text-[#4A4F44]">
                5G Standalone Security
              </span>
            </div>
            <p className="text-base text-[#4A4F44] leading-relaxed mb-5">
              Pure-software post-quantum 5G core modules for SUCI subscriber identity concealment, SBA OAuth 2.0 token signing, N32 SEPP international roaming interconnect, and telecom CBOM readiness aligned with India&apos;s TEC guidance.
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-mono pt-4 border-t border-[#E4E8DA]">
              <a
                href="https://www.quantacipher.com/products/5g"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#0D0F0C] hover:text-[#4E6300]"
              >
                quantacipher.com/products/5g <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </section>

          <section id="open-benchmarks" className="bg-white border border-[#E4E8DA] rounded-3xl p-8 sm:p-10 shadow-sm scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C]">
                cbom-index Open Benchmark
              </h2>
              <span className="text-xs font-mono uppercase px-3.5 py-1 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] text-[#4A4F44]">
                Open Source
              </span>
            </div>
            <p className="text-base text-[#4A4F44] leading-relaxed mb-5">
              Our public, reproducible benchmark measuring precision, recall, and determinism for cryptographic discovery tools across Python, Java, JS/TS, Go, C, and Rust—alongside real-world scans on Nginx, Keycloak, and Open5GS.
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-mono pt-4 border-t border-[#E4E8DA]">
              <a
                href="https://quantalabss.github.io/cbom-index/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#4E6300] font-semibold hover:underline"
              >
                quantalabss.github.io/cbom-index <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
