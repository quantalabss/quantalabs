"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type PracticeId = "quantum" | "pqc";

export default function ProductsShowcase() {
  const [active, setActive] = useState<PracticeId>("quantum");

  return (
    <section
      id="products"
      className="py-24 sm:py-32 bg-transparent text-[#0D0F0C] font-sans relative"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(680px,100vw)] h-[340px] bg-[#D9F94C]/12 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14 sm:mb-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.12]">
              Quantum software &amp; post-quantum security.
            </h2>
          </div>

          <Link
            href="/quantum"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-[#E4E8DA] text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:bg-[#D9F94C] hover:border-[#D9F94C] transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>Explore Quantum</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Interactive Split Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 4 cols: Practice Selector */}
          <div className="lg:col-span-4 min-w-0 flex flex-col gap-4">
            <button
              type="button"
              onClick={() => setActive("quantum")}
              className={`text-left rounded-3xl p-7 border transition-all cursor-pointer flex-1 flex flex-col justify-between ${
                active === "quantum"
                  ? "bg-white border-[#0D0F0C]/30 shadow-md"
                  : "bg-[#F6F8F0]/70 border-[#E4E8DA] hover:bg-white"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold">
                    01 &middot; Quantum
                  </span>
                </div>
                <h3 className="text-2xl font-display font-light text-[#0D0F0C] mb-2">
                  QSynx &amp; QEC Research
                </h3>
                <p className="text-sm text-[#4A4F44] leading-relaxed">
                  Fault-tolerant quantum compiler &amp; noisy error correction decoding.
                </p>
              </div>
              <div className="mt-5 flex items-center gap-2 text-xs font-mono text-[#5E6457]">
                <span
                  className={`w-2 h-2 rounded-full ${
                    active === "quantum" ? "bg-[#7FA000]" : "bg-[#D6DCC8]"
                  }`}
                />
                <span>QSynx: Open Source (v0.1.0)</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActive("pqc")}
              className={`text-left rounded-3xl p-7 border transition-all cursor-pointer flex-1 flex flex-col justify-between ${
                active === "pqc"
                  ? "bg-white border-[#0D0F0C]/30 shadow-md"
                  : "bg-[#F6F8F0]/70 border-[#E4E8DA] hover:bg-white"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold">
                    02 &middot; Security
                  </span>
                </div>
                <h3 className="text-2xl font-display font-light text-[#0D0F0C] mb-2">
                  QuantaCipher
                </h3>
                <p className="text-sm text-[#4A4F44] leading-relaxed">
                  8-layer CBOM discovery, FIPS 203/204 migration SDKs &amp; CI/CD monitoring.
                </p>
              </div>
              <div className="mt-5 flex items-center gap-2 text-xs font-mono text-[#5E6457]">
                <span
                  className={`w-2 h-2 rounded-full ${
                    active === "pqc" ? "bg-[#7FA000]" : "bg-[#D6DCC8]"
                  }`}
                />
                <span>Production &middot; quantacipher.com</span>
              </div>
            </button>
          </div>

          {/* Right 8 cols: Animated Detail Stage */}
          <div className="lg:col-span-8 min-w-0 bg-white border border-[#E4E8DA] rounded-3xl p-6 sm:p-11 shadow-sm flex flex-col justify-between relative overflow-hidden">
            <AnimatePresence mode="wait">
              {active === "quantum" ? (
                <motion.div
                  key="quantum"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                      <span className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold">
                        Quantum Computing Practice
                      </span>
                      <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#F4FAD2] border border-[#D9F94C] text-[#4E6300] font-medium">
                        Apache-2.0 &middot; v0.1.0
                      </span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl font-display font-light text-[#0D0F0C] mb-4 leading-tight">
                      Fault-tolerant quantum compilation &amp; error-correction decoding.
                    </h3>
                    <p className="text-base text-[#4A4F44] leading-relaxed mb-8 max-w-2xl">
                      QSynx compiles quantum programs for fault-tolerant execution with Python bindings, exact two-qubit rewrites, and built-in equivalence verification, paired with active QEC decoder research.
                    </p>

                    {/* Architectural Pipeline Strip */}
                    <div className="rounded-2xl bg-[#F6F8F0] border border-[#E4E8DA] p-5 mb-8">
                      <div className="text-[11px] font-mono uppercase tracking-widest text-[#5E6457] mb-3">
                        Compilation &amp; Verification Pipeline
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#0D0F0C]">
                        <span className="px-3.5 py-2 rounded-xl bg-white border border-[#E4E8DA]">
                          OpenQASM 2.0 / 3.0
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#4E6300] shrink-0" />
                        <span className="px-3.5 py-2 rounded-xl bg-white border border-[#E4E8DA]">
                          qsynx-core IR &amp; Passes
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#4E6300] shrink-0" />
                        <span className="px-3.5 py-2 rounded-xl bg-white border border-[#E4E8DA]">
                          Fault-Tolerant Synthesis
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#4E6300] shrink-0" />
                        <span className="px-3.5 py-2 rounded-xl bg-[#D9F94C] font-semibold">
                          26-Circuit Verified
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#E4E8DA] flex flex-wrap items-center justify-between gap-4">
                    <Link
                      href="/quantum"
                      className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-[#D9F94C] text-[#0D0F0C] font-mono text-xs uppercase tracking-widest font-medium hover:bg-[#0D0F0C] hover:text-[#D9F94C] transition-colors"
                    >
                      <span>Explore Quantum</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/research"
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#5E6457] hover:text-[#0D0F0C] transition-colors"
                    >
                      <span>QEC &amp; Research Notes</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="pqc"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                      <span className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold">
                        Post-Quantum Security Practice
                      </span>
                      <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#F4FAD2] border border-[#D9F94C] text-[#4E6300] font-medium">
                        220 NIST ACVP Vectors &middot; Audited
                      </span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl font-display font-light text-[#0D0F0C] mb-4 leading-tight">
                      Discover, migrate &amp; monitor cryptography across every layer.
                    </h3>
                    <p className="text-base text-[#4A4F44] leading-relaxed mb-8 max-w-2xl">
                      QuantaCipher maps cryptographic assets across source, dependencies, binaries, TLS, and 5G, then upgrades systems to pure-Rust FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA) with continuous CI/CD drift protection.
                    </p>

                    {/* Architectural Pipeline Strip */}
                    <div className="rounded-2xl bg-[#F6F8F0] border border-[#E4E8DA] p-5 mb-8">
                      <div className="text-[11px] font-mono uppercase tracking-widest text-[#5E6457] mb-3">
                        End-to-End PQC Workflow
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#0D0F0C]">
                        <span className="px-3.5 py-2 rounded-xl bg-white border border-[#E4E8DA]">
                          8-Layer CBOM
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#4E6300] shrink-0" />
                        <span className="px-3.5 py-2 rounded-xl bg-white border border-[#E4E8DA]">
                          FIPS 203 / 204 SDKs
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#4E6300] shrink-0" />
                        <span className="px-3.5 py-2 rounded-xl bg-white border border-[#E4E8DA]">
                          CI/CD PR Gates
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#4E6300] shrink-0" />
                        <span className="px-3.5 py-2 rounded-xl bg-[#D9F94C] font-semibold">
                          Audit-Ready
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#E4E8DA] flex flex-wrap items-center justify-between gap-4">
                    <a
                      href="https://www.quantacipher.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-[#D9F94C] text-[#0D0F0C] font-mono text-xs uppercase tracking-widest font-medium hover:bg-[#0D0F0C] hover:text-[#D9F94C] transition-colors"
                    >
                      <span>Open QuantaCipher</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <Link
                      href="/pqc"
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#5E6457] hover:text-[#0D0F0C] transition-colors"
                    >
                      <span>Explore PQC Practice</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
