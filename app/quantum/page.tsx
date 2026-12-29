import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cpu, FlaskConical } from "lucide-react";

export const metadata: Metadata = {
  title: "Quantum Computing",
  description:
    "We build quantum computing software, research quantum error correction, and help teams migrate to post-quantum cryptography with QuantaCipher.",
  alternates: { canonical: "/quantum" },
};

export default function QuantumPage() {
  return (
    <section className="pt-32 sm:pt-36 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <span className="text-[11px] font-mono text-[#C04A2B] uppercase tracking-[0.2em] block mb-4 font-semibold">
            Quantum Computing Practice
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-medium tracking-tight text-[#141413] mb-5">
            Quantum Computing Software &amp; Error Correction
          </h1>
          <p className="text-lg text-[#4a4843] leading-relaxed">
            We build quantum computing software, research quantum error correction, and help teams migrate to post-quantum cryptography with QuantaCipher.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-[#e8e6dc] border-t-2 border-t-[#C04A2B] p-8 sm:p-10 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] px-2.5 py-1 border border-[#C04A2B]/40 text-[#C04A2B] font-semibold">
                  Releasing soon
                </span>
                <Cpu className="w-5 h-5 text-[#141413]/70" />
              </div>

              <h2 className="text-2xl sm:text-3xl font-display font-medium text-[#141413] mb-4">
                QSynx
              </h2>

              <p className="text-base text-[#4a4843] leading-relaxed mb-6">
                QSynx: a Clifford+T circuit compiler written in Rust.
              </p>
            </div>

            <div className="pt-4 border-t border-[#e8e6dc] flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-[#55534d]">
                Releasing soon
              </span>
              <Link
                href="/tools"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#141413] hover:text-[#C04A2B] transition-colors"
              >
                <span>All Tools</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="bg-white border border-[#e8e6dc] border-t-2 border-t-[#C04A2B] p-8 sm:p-10 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] px-2.5 py-1 border border-[#e8e6dc] text-[#4a4843] font-semibold">
                  In research
                </span>
                <FlaskConical className="w-5 h-5 text-[#141413]/70" />
              </div>

              <h2 className="text-2xl sm:text-3xl font-display font-medium text-[#141413] mb-4">
                Quantum Error Correction
              </h2>

              <p className="text-base text-[#4a4843] leading-relaxed mb-6">
                Quantum Error Correction (research): decoding under noisy conditions.
              </p>
            </div>

            <div className="pt-4 border-t border-[#e8e6dc] flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-[#55534d]">
                In research
              </span>
              <Link
                href="/research"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#141413] hover:text-[#C04A2B] transition-colors"
              >
                <span>Research</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
