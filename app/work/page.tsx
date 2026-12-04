import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Work | QuantaLabs",
  description:
    "Proof of capability: qsynx fault-tolerant Clifford+T compiler, QuantaCipher post-quantum security platform, falcon-multisig, and QUANTA research artifact.",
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
            Software &amp; Research Artifacts
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl leading-relaxed">
            Exact implementation scope, measured benchmarks, and public package links.
          </p>
        </div>

        <div className="space-y-8">
          <section id="qsynx" className="bg-white border border-[#e8e6dc] p-8 shadow-sm scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-2xl font-display font-medium text-[#141413]">
                QSynx <span className="text-sm font-mono text-gray-500 font-normal">(Quantum Synthesis &amp; Execution)</span>
              </h2>
              <span className="text-[10px] font-mono uppercase px-2.5 py-1 bg-[#FAF9F5] border border-[#e8e6dc] text-[#C04A2B]">
                In Development &bull; Fault-Tolerant Compiler
              </span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-5">
              Rust core with Python API (<code className="font-mono text-xs">OpenQASM 2.0/3.0 &rarr; optimized Clifford+T + JSON resource report</code>). Compiled 45/45 test circuits, over 10&times; faster than <code className="font-mono text-xs">pygridsynth</code> and <code className="font-mono text-xs">PyZX</code>.
            </p>
            <div className="p-4 bg-[#FAF9F5] border border-[#e8e6dc] text-xs font-mono text-gray-600 space-y-1.5">
              <div>Platform: Linux-6.8.0-1073-azure-x86_64-with-glibc2.35 &bull; rustc 1.98.0 &bull; Python 3.10.12</div>
              <div>Method: 15 circuits &times; 3 epsilons (1e-3, 1e-5, 1e-7) vs pygridsynth==2.0.0 &amp; pyzx==0.10.7</div>
              <div>Script: .venv/bin/python bench/run_killtest.py</div>
            </div>
          </section>

          <section id="quantacipher" className="bg-white border border-[#e8e6dc] p-8 shadow-sm scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-2xl font-display font-medium text-[#141413]">QuantaCipher</h2>
              <span className="text-[10px] font-mono uppercase px-2.5 py-1 bg-[#FAF9F5] border border-[#e8e6dc] text-gray-600">
                Post-Quantum Security Platform
              </span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              ML-KEM-1024 encryption, ML-DSA signing, crypto-agility, CBOM scanning, migration planning, and audit trail. Audited independently by QuantaKrypto (findings fixed). 220 NIST ACVP test cases; implements FIPS 203/204 (not CMVP-validated, not TEC certified). Provisional patent application filed 15 Sep 2026 (No. 202641110463).
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-mono pt-3 border-t border-gray-100">
              <a href="https://pypi.org/project/quantacipher" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#C04A2B]">
                PyPI <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a href="https://github.com/quantalabss/quantacipher" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#C04A2B]">
                GitHub (MIT) <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a href="https://crates.io/crates/quantacipher-core" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#C04A2B]">
                crates.io <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </section>

          <section id="falcon-multisig" className="bg-white border border-[#e8e6dc] p-8 shadow-sm scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-2xl font-display font-medium text-[#141413]">falcon-multisig</h2>
              <span className="text-[10px] font-mono uppercase px-2.5 py-1 bg-[#FAF9F5] border border-[#e8e6dc] text-[#141413]">
                Rust Crate
              </span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              Open-source Rust library for Falcon-512 M-of-N threshold signatures.
            </p>
            <a href="https://docs.rs/crate/falcon-multisig/0.1.0" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-mono hover:text-[#C04A2B]">
              docs.rs/crate/falcon-multisig/0.1.0 <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </section>

          <section id="quanta" className="bg-white border border-[#e8e6dc] p-8 shadow-sm scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-2xl font-display font-medium text-[#141413]">QUANTA</h2>
              <span className="text-[10px] font-mono uppercase px-2.5 py-1 bg-[#FAF9F5] border border-[#e8e6dc] text-gray-600">
                Research Artifact Only &bull; Not a Product
              </span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              Post-quantum blockchain research artifact using Falcon-512 lattice signatures.
            </p>
            <a href="https://github.com/quantachain/quanta" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-mono hover:text-[#C04A2B]">
              github.com/quantachain/quanta <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </section>
        </div>
      </div>
    </div>
  );
}

