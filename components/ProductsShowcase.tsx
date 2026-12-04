"use client";

import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

export default function ProductsShowcase() {
  return (
    <section id="products" className="py-20 sm:py-28 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-2xl">
          <span className="text-[11px] font-mono text-[#C04A2B] uppercase tracking-widest block mb-3 font-semibold">
            Product &amp; Engineering Tools
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-tight text-[#141413] mb-4 leading-[1.12]">
            One flagship platform. Open engineering tools.
          </h2>
          <p className="text-base sm:text-lg text-gray-600 font-normal leading-relaxed">
            QuantaCipher is our flagship post-quantum security product, backed by specialized quantum and cryptographic tools built in Rust.
          </p>
        </div>

        {/* 1. Flagship Product: QuantaCipher */}
        <div
          id="quantacipher"
          className="bg-white border border-[#e8e6dc] p-8 sm:p-12 flex flex-col hover:border-[#C04A2B] transition-all duration-300 shadow-sm hover:shadow-md relative overflow-hidden mb-10 scroll-mt-24"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#C04A2B]" />

          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#C04A2B] font-semibold block mb-1.5">
                Flagship Product &bull; Post-Quantum Security
              </span>
              <h3 className="text-3xl sm:text-4xl font-display font-medium text-[#141413]">
                QuantaCipher
              </h3>
              <p className="text-xs font-mono text-gray-500 mt-1">
                quantacipher.com
              </p>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider px-3 py-1 bg-[#FAF9F5] border border-[#e8e6dc] text-[#141413] font-semibold self-start">
              Independently Audited
            </span>
          </div>

          <p className="text-base sm:text-lg text-[#141413] font-medium leading-relaxed mb-6 max-w-3xl">
            Upgrades existing software from RSA/ECC to quantum-resistant encryption.
          </p>

          {/* Real Runnable Install Command */}
          <div className="bg-[#141413] border border-[#141413] px-5 py-3.5 font-mono text-xs text-white mb-8 flex flex-wrap items-center justify-between gap-2 max-w-2xl">
            <span>
              <span className="text-[#C04A2B] mr-2">$</span>pip install quantacipher
            </span>
            <span className="text-[11px] text-gray-400">cargo add quantacipher-core</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
            <div className="flex items-start gap-3">
              <Check className="w-4 h-4 text-[#C04A2B] shrink-0 mt-1" />
              <span>
                <strong className="text-[#141413] font-medium">Find &amp; Plan:</strong> Automated CycloneDX 1.6 CBOM discovery, migration planning, and Sigstore Rekor audit trail.
              </span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-4 h-4 text-[#C04A2B] shrink-0 mt-1" />
              <span>
                <strong className="text-[#141413] font-medium">Pure-Software Core:</strong> ML-KEM-1024 &amp; ML-DSA (FIPS 203/204) for enterprise &amp; 5G transport with zero hardware dependencies, tested on 220 NIST ACVP cases.
              </span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-4 h-4 text-[#C04A2B] shrink-0 mt-1" />
              <span>
                <strong className="text-[#141413] font-medium">Independent Review:</strong> Security-audited by QuantaKrypto (all findings fixed). Patent app No. 202641110463 filed.
              </span>
            </div>
          </div>

          <p className="text-xs font-mono text-gray-400 mb-8">
            Note: Implements FIPS 203/204; not CMVP-validated and not TEC certified.
          </p>

          <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-3">
              <Link
                href="https://quantacipher.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-6 py-3 bg-[#141413] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#C04A2B] transition-colors"
              >
                <span>Explore Platform</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/services/pqc-migration"
                className="inline-flex items-center gap-1.5 px-6 py-3 bg-white text-[#141413] border border-gray-200 font-mono text-xs uppercase tracking-widest hover:border-[#141413] transition-colors"
              >
                <span>Migration Blueprint</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-gray-500">
              <a
                href="https://pypi.org/project/quantacipher"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#C04A2B]"
              >
                PyPI <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://github.com/quantalabss/quantacipher"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#C04A2B]"
              >
                GitHub (MIT) <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://crates.io/crates/quantacipher-core"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#C04A2B]"
              >
                crates.io <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* 2. Tools Row: QSynx & falcon-multisig */}
        <div className="mb-6">
          <span className="text-[11px] font-mono uppercase tracking-widest text-gray-500 font-semibold">
            Engineering Tools
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Tool 1: QSynx */}
          <div
            id="qsynx"
            className="bg-white border border-[#e8e6dc] p-8 sm:p-10 flex flex-col hover:border-[#C04A2B] transition-all duration-300 shadow-sm relative overflow-hidden scroll-mt-24"
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#C04A2B] font-semibold block mb-1">
                  Tool 01 &bull; Quantum Compilation
                </span>
                <h3 className="text-2xl font-display font-medium text-[#141413]">
                  QSynx
                </h3>
                <p className="text-xs font-mono text-gray-500 mt-0.5">
                  Quantum Synthesis &amp; Execution
                </p>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 bg-[#FAF9F5] border border-[#e8e6dc] text-[#C04A2B] font-semibold shrink-0">
                In Development
              </span>
            </div>

            <p className="text-base text-[#141413] font-medium leading-relaxed mb-5">
              Compiles OpenQASM 2.0/3.0 circuits into fault-tolerant Clifford+T sequences with a JSON resource report.
            </p>

            <ul className="space-y-3 text-sm text-gray-600 leading-relaxed mb-6">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#C04A2B] shrink-0 mt-0.5" />
                <span>Exact unitary and Clifford tableau equivalence verification.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#C04A2B] shrink-0 mt-0.5" />
                <span>Compiled 45/45 test circuits, over 10&times; faster than pygridsynth and PyZX.</span>
              </li>
            </ul>

            <div className="mt-auto pt-5 border-t border-gray-100 flex items-center justify-between text-xs font-mono text-gray-500">
              <span>Rust Core &bull; Python API</span>
              <span className="text-[#C04A2B] uppercase tracking-wider">Active Development</span>
            </div>
          </div>

          {/* Tool 2: falcon-multisig */}
          <div
            id="falcon-multisig"
            className="bg-white border border-[#e8e6dc] p-8 sm:p-10 flex flex-col hover:border-[#C04A2B] transition-all duration-300 shadow-sm relative overflow-hidden scroll-mt-24"
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 font-semibold block mb-1">
                  Tool 02 &bull; Post-Quantum Threshold Signatures
                </span>
                <h3 className="text-2xl font-display font-medium text-[#141413]">
                  falcon-multisig
                </h3>
                <p className="text-xs font-mono text-gray-500 mt-0.5">
                  Open-Source Rust Crate
                </p>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 bg-[#FAF9F5] border border-[#e8e6dc] text-[#141413] font-semibold shrink-0">
                Rust Crate
              </span>
            </div>

            <p className="text-base text-[#141413] font-medium leading-relaxed mb-5">
              Open-source Rust library for Falcon-512 M-of-N post-quantum threshold signatures.
            </p>

            <ul className="space-y-3 text-sm text-gray-600 leading-relaxed mb-6">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#C04A2B] shrink-0 mt-0.5" />
                <span>M-of-N multi-party signing built on NIST-standardized Falcon-512 lattice signatures.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#C04A2B] shrink-0 mt-0.5" />
                <span>Published Rust crate with API documentation on docs.rs.</span>
              </li>
            </ul>

            <div className="mt-auto pt-5 border-t border-gray-100 flex items-center justify-between text-xs font-mono">
              <span className="text-gray-500">Rust &bull; Falcon-512</span>
              <a
                href="https://docs.rs/crate/falcon-multisig/0.1.0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#141413] hover:text-[#C04A2B] font-semibold"
              >
                <span>View on docs.rs</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
