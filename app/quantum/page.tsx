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
    <section className="pt-32 sm:pt-36 pb-20 bg-white text-[#0D0F0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] mb-5">
            <span className="w-2 h-2 rounded-full bg-[#D9F94C] ring-2 ring-[#4E6300]/20" />
            <span className="text-[11px] font-mono text-[#4A4F44] uppercase tracking-[0.2em] font-medium">
              Quantum Computing Practice
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-light tracking-tight text-[#0D0F0C] mb-5">
            Quantum Computing Software &amp; Error Correction
          </h1>
          <p className="text-lg text-[#4A4F44] leading-relaxed">
            We build quantum computing software, research quantum error correction, and help teams migrate to post-quantum cryptography with QuantaCipher.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl border border-[#E4E8DA] p-8 sm:p-10 flex flex-col justify-between shadow-sm hover:border-[#0D0F0C]/30 transition-colors">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-[#D9F94C] text-[#0D0F0C] font-medium">
                  Releasing soon
                </span>
                <div className="w-10 h-10 rounded-full bg-[#F6F8F0] flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-[#0D0F0C]" />
                </div>
              </div>

              <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C] mb-4">
                QSynx
              </h2>

              <p className="text-base text-[#4A4F44] leading-relaxed mb-6">
                QSynx: a Clifford+T circuit compiler written in Rust.
              </p>
            </div>

            <div className="pt-5 border-t border-[#E4E8DA] flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-[#5E6457]">
                Releasing soon
              </span>
              <Link
                href="/tools"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F6F8F0] font-mono text-xs uppercase tracking-widest text-[#0D0F0C] hover:bg-[#D9F94C] transition-colors"
              >
                <span>All Tools</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-[#E4E8DA] p-8 sm:p-10 flex flex-col justify-between shadow-sm hover:border-[#0D0F0C]/30 transition-colors">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-white border border-[#E4E8DA] text-[#4A4F44] font-medium">
                  In research
                </span>
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                  <FlaskConical className="w-5 h-5 text-[#0D0F0C]" />
                </div>
              </div>

              <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C] mb-4">
                Quantum Error Correction
              </h2>

              <p className="text-base text-[#4A4F44] leading-relaxed mb-6">
                Quantum Error Correction (research): decoding under noisy conditions.
              </p>
            </div>

            <div className="pt-5 border-t border-[#E4E8DA] flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-[#5E6457]">
                In research
              </span>
              <Link
                href="/research"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white font-mono text-xs uppercase tracking-widest text-[#0D0F0C] hover:bg-[#D9F94C] transition-colors"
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
