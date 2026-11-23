"use client";

import Link from "next/link";
import { ArrowUpRight, Lock, Network, ShieldCheck, Clock, Terminal, Cpu, FileCode2, ArrowRight } from "lucide-react";

export default function ProductsShowcase() {
  return (
    <section id="products" className="py-24 sm:py-32 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 md:mb-24 text-center md:text-left flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="max-w-3xl">
            <span className="text-[10px] font-mono text-[#C04A2B] uppercase tracking-widest block mb-3 font-semibold">
              Sovereign Cryptographic Foundry
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight text-[#141413] mb-6">
              Production systems built on pure mathematics.
            </h2>
            <p className="text-lg text-gray-500 font-normal max-w-2xl">
              We engineer production-grade platforms across post-quantum lattice cryptography, sovereign Layer-1 consensus, and formal mathematical protocol assurance.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* 1. QuantaCipher Card */}
          <div id="quantacipher" className="group border border-[#e8e6dc] bg-white p-8 sm:p-10 lg:p-12 flex flex-col hover:border-[#C04A2B] transition-colors duration-500 shadow-sm hover:shadow-md xl:col-span-2 scroll-mt-24">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-3xl sm:text-4xl font-display font-medium text-[#141413]">
                    QuantaCipher
                  </h3>
                  <span className="text-[9px] font-mono uppercase tracking-wider px-2.5 py-1 bg-[#FAF9F5] border border-[#e8e6dc] text-[#C04A2B] rounded-full font-semibold">
                    quantacipher.com
                  </span>
                </div>
                <p className="text-xs font-mono uppercase tracking-widest text-[#706960]">
                  Post-Quantum Cryptography &bull; Enterprise &amp; 5G Telecom Security
                </p>
              </div>

              {/* 5G Telecom Carrier Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mr-1">Carrier Suites:</span>
                {["QC-PQ-SUCI", "QC-PQ-SBA", "QC-PQ-SEPP", "QC-PQ-CBOM"].map((mod) => (
                  <span
                    key={mod}
                    className="text-[10px] font-mono font-medium px-2 py-0.5 bg-[#FAF9F5] border border-[#e8e6dc] text-[#141413] rounded"
                  >
                    {mod}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-base text-gray-600 leading-relaxed font-sans mb-8 max-w-4xl">
              Developer-native post-quantum cryptographic security compliant with NIST FIPS 203 (ML-KEM-1024), FIPS 204 (ML-DSA), and 3GPP 5G carrier standards. Executes locally in pure Rust and WebAssembly, insulating enterprise datacenters and telco cores from Harvest Now, Decrypt Later threats.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              <div className="p-4 bg-[#FAF9F5] border border-[#e8e6dc] rounded-lg">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#141413] font-semibold mb-1.5 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#C04A2B] shrink-0" /> FIPS 203 / 204
                </div>
                <div className="text-xs text-gray-500 leading-relaxed">
                  Standardized ML-KEM &amp; ML-DSA lattice primitives resisting quantum decryption.
                </div>
              </div>

              <div className="p-4 bg-[#FAF9F5] border border-[#e8e6dc] rounded-lg">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#141413] font-semibold mb-1.5 flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-[#C04A2B] shrink-0" /> Local Zero-Trust
                </div>
                <div className="text-xs text-gray-500 leading-relaxed">
                  Zero plaintext leaves your VPC — cryptography runs in zeroized volatile memory.
                </div>
              </div>

              <div className="p-4 bg-[#FAF9F5] border border-[#e8e6dc] rounded-lg">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#141413] font-semibold mb-1.5 flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-[#C04A2B] shrink-0" /> 132 µs Latency
                </div>
                <div className="text-xs text-gray-500 leading-relaxed">
                  100% pure Rust runtime delivering 274 MB/s bulk throughput with zero C-FFI.
                </div>
              </div>
            </div>

            {/* Actions & Footer */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-6 border-t border-gray-100 mt-auto">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link
                  href="https://quantacipher.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-[#141413] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#C04A2B] transition-colors shadow-sm"
                >
                  <span>Launch QuantaCipher</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </Link>
                <Link
                  href="/services/pqc-migration"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-[#141413] border border-gray-200 font-mono text-xs uppercase tracking-widest hover:border-[#141413] transition-colors"
                >
                  PQC Migration Blueprint
                </Link>
              </div>

              <div className="text-[10px] font-mono tracking-widest uppercase text-gray-400">
                <span className="text-gray-600">NIST ACVP 220+ Vectors &bull; Patent App 202641110463</span>
              </div>
            </div>
          </div>

          {/* 2. QuantaChain Card */}
          <div id="quantachain" className="group border border-[#e8e6dc] bg-white p-8 sm:p-10 flex flex-col hover:border-[#C04A2B] transition-colors duration-500 shadow-sm hover:shadow-md scroll-mt-24">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-2xl sm:text-3xl font-display font-medium text-[#141413]">
                  QuantaChain
                </h3>
                <span className="text-[9px] font-mono uppercase tracking-wider px-2.5 py-1 bg-[#FAF9F5] border border-[#e8e6dc] text-[#141413] rounded-full font-semibold">
                  quantachain.org
                </span>
              </div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#706960]">
                Post-Quantum L1 &bull; Sovereign Settlement
              </p>
            </div>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-sans mb-8">
              Institutional Layer-1 blockchain powered by Asynchronous Byzantine Fault Tolerance (AlephBFT) and post-quantum Falcon-512 lattice signatures, providing sub-second finality and quantum-safe state execution.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              <div className="p-3.5 bg-[#FAF9F5] border border-[#e8e6dc] rounded-lg">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#141413] font-semibold mb-1 flex items-center gap-1.5">
                  <Network className="w-3.5 h-3.5 text-[#C04A2B] shrink-0" /> Falcon-512 Signatures
                </div>
                <div className="text-xs text-gray-500 leading-snug">
                  Lattice signature scheme safeguarding state transitions and validator consensus.
                </div>
              </div>

              <div className="p-3.5 bg-[#FAF9F5] border border-[#e8e6dc] rounded-lg">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#141413] font-semibold mb-1 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C04A2B] shrink-0" /> AlephBFT Consensus
                </div>
                <div className="text-xs text-gray-500 leading-snug">
                  Deterministic finality with asynchronous Byzantine fault tolerance.
                </div>
              </div>
            </div>

            {/* Actions & Footer */}
            <div className="mt-auto pt-6 border-t border-gray-100 flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="https://quantachain.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-5 py-2.5 bg-[#141413] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#C04A2B] transition-colors shadow-sm"
                >
                  <span>Explore Infrastructure</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </Link>
                <Link
                  href="https://quantachain.gitbook.io/quantachain-docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-5 py-2.5 bg-white text-[#141413] border border-gray-200 font-mono text-xs uppercase tracking-widest hover:border-[#141413] transition-colors"
                >
                  Documentation
                </Link>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono tracking-widest uppercase text-gray-400">
                <span>Consensus Engine</span>
                <span className="text-gray-600">AlephBFT DAG &bull; Falcon-512</span>
              </div>
            </div>
          </div>

          {/* 3. NULLBYTE Card */}
          <div id="nullbyte" className="group border border-[#e8e6dc] bg-white p-8 sm:p-10 flex flex-col hover:border-[#C04A2B] transition-colors duration-500 shadow-sm hover:shadow-md scroll-mt-24">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-2xl sm:text-3xl font-display font-medium text-[#141413]">
                  NULLBYTE
                </h3>
                <span className="text-[9px] font-mono uppercase tracking-wider px-2.5 py-1 bg-[#FAF9F5] border border-[#e8e6dc] text-black rounded-full font-semibold">
                  nullbyte.xyz
                </span>
              </div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#706960]">
                Cryptographic Security Firm &bull; Mathematical Assurance
              </p>
            </div>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-sans mb-8">
              Specialized security firm delivering formal mathematical verification, Layer-1 consensus auditing, and weaponized exploit reproduction for mission-critical protocols and sovereign financial rails.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              <div className="p-3.5 bg-[#FAF9F5] border border-[#e8e6dc] rounded-lg">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#141413] font-semibold mb-1 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-[#C04A2B] shrink-0" /> Invariant Proofs
                </div>
                <div className="text-xs text-gray-500 leading-snug">
                  Mechanized Lean4/Coq mathematical theorems proving zero invariant violations.
                </div>
              </div>

              <div className="p-3.5 bg-[#FAF9F5] border border-[#e8e6dc] rounded-lg">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#141413] font-semibold mb-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C04A2B] shrink-0" /> Consensus Audits
                </div>
                <div className="text-xs text-gray-500 leading-snug">
                  Byzantine fault modeling, mempool DoS prevention, and PQC transition stress testing.
                </div>
              </div>
            </div>

            {/* Actions & Footer */}
            <div className="mt-auto pt-6 border-t border-gray-100 flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="https://nullbyte.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-5 py-2.5 bg-[#141413] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#C04A2B] transition-colors shadow-sm"
                >
                  <span>Explore nullbyte.xyz</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </Link>
                <Link
                  href="/services/nullbyte"
                  className="flex items-center justify-center gap-2 px-5 py-2.5 bg-white text-[#141413] border border-gray-200 font-mono text-xs uppercase tracking-widest hover:border-[#141413] transition-colors"
                >
                  Audit Methodologies
                </Link>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono tracking-widest uppercase text-gray-400">
                <span>Practices</span>
                <span className="text-gray-600">L1 Consensus &bull; ZK Circuits &bull; PoC Exploit Lab</span>
              </div>
            </div>
          </div>

          {/* 4. Next Frontiers: ZK & FHE Cryptography (R&D) */}
          <div className="group border border-[#C04A2B] bg-gradient-to-br from-white to-[#FAF9F5] p-8 md:p-10 flex flex-col justify-between shadow-sm relative overflow-hidden xl:col-span-2">
            <div className="absolute top-0 right-0 w-2 h-full bg-[#C04A2B]"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-6">
              <div className="lg:col-span-8">
                <span className="text-[10px] font-mono text-[#C04A2B] uppercase tracking-widest block mb-2 font-semibold">
                  Active Cryptographic R&amp;D Pipeline
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-medium text-black mb-3">
                  Next Frontiers: Zero-Knowledge &amp; Fully Homomorphic Encryption (FHE)
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed font-normal">
                  Beyond post-quantum migration, our research foundry is architecting next-generation cryptographic primitives: lattice-based homomorphic encryption (FHE) allowing computation over encrypted data without decryption, and recursive Zero-Knowledge Proof (ZKP) systems for verifiable privacy.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <div className="p-3.5 bg-white border border-[#e8e6dc] rounded">
                  <div className="text-xs font-mono font-semibold text-black mb-0.5 flex items-center gap-1.5">
                    <FileCode2 className="w-3.5 h-3.5 text-[#C04A2B]" /> Lattice-Based FHE
                  </div>
                  <div className="text-[11px] text-gray-500">RLWE homomorphic cipher arithmetic in memory.</div>
                </div>
                <div className="p-3.5 bg-white border border-[#e8e6dc] rounded">
                  <div className="text-xs font-mono font-semibold text-black mb-0.5 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C04A2B]" /> Sound ZK Verification
                  </div>
                  <div className="text-[11px] text-gray-500">Halo2 &amp; Circom non-malleable polynomial proofs.</div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#e8e6dc] flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">
                PQC &bull; ZKP &bull; FHE &bull; Formal Invariance
              </span>
              <Link
                href="/research"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#141413] hover:text-[#C04A2B] font-semibold transition-colors"
              >
                <span>Read Cryptographic Research Papers</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
