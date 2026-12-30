import Link from "next/link";
import { ArrowLeftRight, ArrowUpRight } from "lucide-react";

export default function ApproachSection() {
  return (
    <section className="py-24 sm:py-32 bg-transparent text-[#0D0F0C] font-sans relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mb-14 sm:mb-16">
          <h2 className="text-3xl sm:text-5xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.12] mb-4">
            Two sides of the quantum transition.
          </h2>
          <p className="text-base sm:text-lg text-[#4A4F44] leading-relaxed">
            Preparing software for fault-tolerant quantum hardware while securing today&apos;s systems against future quantum threats.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Featured Wide Card (7 Cols) */}
          <div className="lg:col-span-7 min-w-0 bg-white border border-[#E4E8DA] rounded-3xl p-6 sm:p-10 shadow-sm flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-[#D9F94C]/20 blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C] mb-3 leading-snug">
                Fault-tolerant quantum software &amp; verifiable cryptography under one roof.
              </h3>
              <p className="text-base sm:text-lg text-[#4A4F44] leading-relaxed max-w-xl mb-8">
                Quantum hardware breakthroughs and post-quantum security are two halves of the same shift. We build logical circuit compilers and QEC decoders while giving teams clear visibility and migration paths for legacy cryptography.
              </p>
            </div>

            {/* Clean Visual Bridge Strip */}
            <div className="relative z-10 rounded-2xl bg-[#F6F8F0] border border-[#E4E8DA] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-xs font-mono text-[#0D0F0C]">
                <span className="px-3 py-1.5 rounded-full bg-white border border-[#E4E8DA] font-medium">
                  Quantum Compilers
                </span>
                <ArrowLeftRight className="w-3.5 h-3.5 text-[#4E6300] shrink-0" />
                <span className="px-3 py-1.5 rounded-full bg-[#D9F94C] font-semibold">
                  PQC Infrastructure
                </span>
              </div>
              <Link
                href="/company"
                className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:text-[#4E6300] transition-colors font-medium shrink-0"
              >
                About Our Lab <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right 5 Cols: Stacked Complementary Cards */}
          <div className="lg:col-span-5 min-w-0 flex flex-col gap-6">
            <div className="bg-white border border-[#E4E8DA] rounded-3xl p-7 sm:p-8 shadow-sm flex-1 flex flex-col justify-between hover:border-[#0D0F0C]/25 transition-colors">
              <div>
                <div className="mb-3">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold">
                    Visibility First
                  </span>
                </div>
                <h3 className="text-xl font-display font-light text-[#0D0F0C] mb-2">
                  Map cryptography before migrating
                </h3>
                <p className="text-sm text-[#4A4F44] leading-relaxed">
                  Discover every vulnerable key, certificate, dependency, and protocol across codebases and 5G/TLS networks without breaking production.
                </p>
              </div>
            </div>

            <div className="bg-[#F6F8F0] border border-[#E4E8DA] rounded-3xl p-7 sm:p-8 shadow-sm flex-1 flex flex-col justify-between hover:border-[#0D0F0C]/25 transition-colors">
              <div>
                <div className="mb-3">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold">
                    Reproducible Proof
                  </span>
                </div>
                <h3 className="text-xl font-display font-light text-[#0D0F0C] mb-2">
                  Tested against open benchmarks &amp; vectors
                </h3>
                <p className="text-sm text-[#4A4F44] leading-relaxed">
                  Pure-Rust implementations backed by 220 NIST ACVP vectors, 26-circuit compiler checks, and open <code className="font-mono text-xs text-[#0D0F0C]">cbom-index</code> evaluation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
