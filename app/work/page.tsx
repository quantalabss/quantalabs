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
          <h1 className="text-4xl sm:text-5xl font-display font-light tracking-tight text-[#0D0F0C] mb-4">
            Quantum Computing &amp; PQC Engineering
          </h1>
          <p className="text-base sm:text-lg text-[#4A4F44] max-w-2xl leading-relaxed">
            Quantum compilation software, quantum error correction research, NIST ACVP vector testing, and independent audit status.
          </p>
        </div>

        <div className="space-y-8">
          <section id="quantum-computing" className="bg-white border border-[#E4E8DA] rounded-3xl p-8 shadow-sm scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-2xl font-display font-light text-[#0D0F0C]">Quantum Computing</h2>
              <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-[#D9F94C] text-[#0D0F0C] font-medium">
                Releasing soon · Research
              </span>
            </div>
            <ul className="space-y-2 text-base text-[#4A4F44] leading-relaxed">
              <li>• QSynx: a Clifford+T circuit compiler written in Rust (Releasing soon).</li>
              <li>• Quantum Error Correction (research): decoding under noisy conditions.</li>
            </ul>
          </section>

          <section id="quantacipher" className="bg-white border border-[#E4E8DA] rounded-3xl p-8 shadow-sm scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-2xl font-display font-light text-[#0D0F0C]">QuantaCipher</h2>
              <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] text-[#4E6300] font-medium">
                All-in-One PQC Migration Platform
              </span>
            </div>
            <p className="text-base text-[#4A4F44] leading-relaxed mb-5">
              8-layer CBOM discovery combining our proprietary <code className="font-mono text-xs text-[#0D0F0C]">qcbom</code> engine and <code className="font-mono text-xs text-[#0D0F0C]">cdxgen</code> (dependencies, source/AST, configuration, certificates and keys, binary inspection, static rules, AI triage, and explicit coverage gaps), FIPS 203 ML-KEM-1024 encryption, FIPS 204 ML-DSA signing, repository-wise drift monitoring, and CycloneDX 1.6 compliance reporting. Tested against 220 NIST ACVP vectors and independently audited by QuantaKrypto. Implements FIPS 203/204 (not CMVP-validated, not TEC certified). Provisional patent application filed 15 Sep 2026: <em>Cross-Runtime, Dual-Mode Post-Quantum Data Isolation</em> (No. 202641110463).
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

          <section id="telecom-pqc" className="bg-white border border-[#E4E8DA] rounded-3xl p-8 shadow-sm scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-2xl font-display font-light text-[#0D0F0C]">5G Telecom PQC Modules</h2>
              <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] text-[#4A4F44]">
                Prototype | In Development
              </span>
            </div>
            <p className="text-base text-[#4A4F44] leading-relaxed mb-5">
              Post-quantum 5G core prototypes for SUCI identity concealment, SBA OAuth 2.0 token signing, N32 SEPP roaming interconnect, and telecom CBOM readiness aligned with India&apos;s TEC guidance.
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
        </div>
      </div>
    </div>
  );
}
