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
    <div className="bg-transparent min-h-screen pt-32 pb-24 text-[#141413] font-sans selection:bg-[#C04A2B] selection:text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 pb-10 border-b border-gray-200">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 mb-6 shadow-sm">
            <span className="w-1.5 h-1.5 bg-[#C04A2B]" />
            <span className="text-[10px] tracking-[0.2em] text-gray-500 uppercase font-mono font-medium">
              Proof of Capability
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-medium tracking-tight text-[#141413] mb-4">
            Quantum Computing &amp; PQC Engineering
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl leading-relaxed">
            Quantum compilation software, quantum error correction research, NIST ACVP vector testing, and independent audit status.
          </p>
        </div>

        <div className="space-y-8">
          <section id="quantum-computing" className="bg-white border border-[#e8e6dc] p-8 shadow-sm scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-2xl font-display font-medium text-[#141413]">Quantum Computing</h2>
              <span className="text-[10px] font-mono uppercase px-2.5 py-1 bg-[#FAF9F5] border border-[#e8e6dc] text-[#C04A2B]">
                Releasing soon · Research
              </span>
            </div>
            <ul className="space-y-2 text-sm text-gray-600 leading-relaxed">
              <li>• QSynx: a Clifford+T circuit compiler written in Rust (Releasing soon).</li>
              <li>• Quantum Error Correction (research): decoding under noisy conditions.</li>
            </ul>
          </section>

          <section id="quantacipher" className="bg-white border border-[#e8e6dc] p-8 shadow-sm scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-2xl font-display font-medium text-[#141413]">QuantaCipher</h2>
              <span className="text-[10px] font-mono uppercase px-2.5 py-1 bg-[#FAF9F5] border border-[#e8e6dc] text-[#C04A2B]">
                All-in-One PQC Migration Platform
              </span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              8-layer CBOM discovery combining our proprietary <code className="font-mono text-xs">qcbom</code> engine and <code className="font-mono text-xs">cdxgen</code> (dependencies, source/AST, configuration, certificates and keys, binary inspection, static rules, AI triage, and explicit coverage gaps), FIPS 203 ML-KEM-1024 encryption, FIPS 204 ML-DSA signing, repository-wise drift monitoring, and CycloneDX 1.6 compliance reporting. Tested against 220 NIST ACVP vectors and independently audited by QuantaKrypto. Implements FIPS 203/204 (not CMVP-validated, not TEC certified). Provisional patent application filed 15 Sep 2026: <em>Cross-Runtime, Dual-Mode Post-Quantum Data Isolation</em> (No. 202641110463).
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-mono pt-3 border-t border-gray-100">
              <a
                href="https://www.quantacipher.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#C04A2B] hover:underline"
              >
                www.quantacipher.com <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.quantacipher.com/case-studies"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#C04A2B]"
              >
                CBOM Case Studies <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.quantacipher.com/cbom-viewer"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#C04A2B]"
              >
                CBOM Viewer <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.quantacipher.com/security"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#C04A2B]"
              >
                Security &amp; Trust Pack <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <Link href="/services/pqc-migration" className="inline-flex items-center gap-1 hover:text-[#C04A2B]">
                PQC Migration Blueprint <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>

          <section id="telecom-pqc" className="bg-white border border-[#e8e6dc] p-8 shadow-sm scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-2xl font-display font-medium text-[#141413]">5G Telecom PQC Modules</h2>
              <span className="text-[10px] font-mono uppercase px-2.5 py-1 bg-[#FAF9F5] border border-[#e8e6dc] text-gray-600">
                Prototype | In Development
              </span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              Post-quantum 5G core prototypes for SUCI identity concealment, SBA OAuth 2.0 token signing, N32 SEPP roaming interconnect, and telecom CBOM readiness aligned with India&apos;s TEC guidance.
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-mono pt-3 border-t border-gray-100">
              <a
                href="https://www.quantacipher.com/products/5g"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#C04A2B]"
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
