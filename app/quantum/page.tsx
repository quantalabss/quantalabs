import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import QSynxPlayground from "@/components/QSynxPlayground";

export const metadata: Metadata = {
  title: "Quantum Computing",
  description:
    "We build quantum computing software, research quantum error correction, and help teams migrate to post-quantum cryptography with QuantaCipher.",
  alternates: { canonical: "/quantum" },
};

export default function QuantumPage() {
  return (
    <section className="pt-32 sm:pt-36 pb-24 bg-transparent text-[#0D0F0C] font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16 pb-10 border-b border-[#E4E8DA]">
          <h1 className="text-4xl sm:text-6xl font-display font-light tracking-tight text-[#0D0F0C] mb-6 leading-[1.08]">
            Quantum Computing Software &amp; Error Correction
          </h1>
          <p className="text-lg sm:text-xl text-[#4A4F44] leading-relaxed">
            As quantum hardware matures, software needs to bridge high-level algorithms and fault-tolerant execution. At QuantaLabs, our quantum computing practice focuses on two core areas: compiling circuits cleanly into universal fault-tolerant gate sets, and researching how to decode errors under realistic hardware noise.
          </p>
        </div>

        {/* Two Main Practice Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-3xl border border-[#E4E8DA] p-8 sm:p-10 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="text-xs font-mono uppercase tracking-widest px-3.5 py-1 rounded-full bg-[#D9F94C] text-[#0D0F0C] font-medium">
                  Open Source
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-[#5E6457]">
                  Apache-2.0 &middot; Rust + Python
                </span>
              </div>

              <h2 className="text-3xl font-display font-light text-[#0D0F0C] mb-4">
                QSynx
              </h2>

              <p className="text-base text-[#4A4F44] leading-relaxed mb-6">
                QSynx is a Clifford+T circuit compiler written in Rust. It takes standard OpenQASM 2.0 and 3.0 quantum circuits and compiles them into logical Clifford+T gates with a structured resource report—ready to use from both the command line and Python.
              </p>

              <ul className="space-y-3 text-sm text-[#4A4F44] leading-relaxed mb-8">
                <li>
                  <strong className="text-[#0D0F0C] font-medium">Built for verification:</strong> Includes exact equivalence checks up to 10 qubits and sampled statevector checks for 11–20 qubits, so compiled circuits stay mathematically faithful to the input.
                </li>
                <li>
                  <strong className="text-[#0D0F0C] font-medium">Competitive T-count:</strong> Evaluated at <code className="font-mono text-xs text-[#0D0F0C]">eps = 1e-3</code> against Qiskit, PyZX, and pytket across 26 benchmark, held-out, and other-family circuits.
                </li>
                <li>
                  <strong className="text-[#0D0F0C] font-medium">Transparent limits:</strong> Targets logical all-to-all connectivity (no physical hardware routing), leaves circuits above 20 qubits unverified, and notes higher T-count on random Quantum Volume circuits.
                </li>
              </ul>
            </div>

            <div className="pt-5 border-t border-[#E4E8DA] flex flex-wrap items-center justify-between gap-4">
              <a
                href="https://github.com/quantalabss/qsynx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#D9F94C] font-mono text-xs uppercase tracking-widest text-[#0D0F0C] font-medium hover:bg-[#0D0F0C] hover:text-[#D9F94C] transition-colors"
              >
                <span>GitHub (v0.1.0)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/tools"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] font-mono text-xs uppercase tracking-widest text-[#0D0F0C] hover:bg-[#D9F94C] hover:border-[#D9F94C] transition-colors"
              >
                <span>All Tools</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-[#E4E8DA] p-8 sm:p-10 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="text-xs font-mono uppercase tracking-widest px-3.5 py-1 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] text-[#4A4F44] font-medium">
                  In research
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-[#5E6457]">
                  Active R&amp;D
                </span>
              </div>

              <h2 className="text-3xl font-display font-light text-[#0D0F0C] mb-4">
                Quantum Error Correction
              </h2>

              <p className="text-base text-[#4A4F44] leading-relaxed mb-6">
                Quantum Error Correction (research): decoding under noisy conditions.
              </p>

              <p className="text-base text-[#4A4F44] leading-relaxed mb-6">
                Physical qubits are fragile and error-prone. Reaching reliable, fault-tolerant quantum computation requires decoding error syndromes quickly and accurately while noise is happening in real time.
              </p>

              <p className="text-sm text-[#5E6457] leading-relaxed mb-8">
                Our QEC work is currently in active research. Methods and early experimental results are kept private while development is underway.
              </p>
            </div>

            <div className="pt-5 border-t border-[#E4E8DA] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-mono uppercase tracking-wider text-[#5E6457]">
                Status: In research
              </span>
              <Link
                href="/research"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] font-mono text-xs uppercase tracking-widest text-[#0D0F0C] hover:bg-[#D9F94C] hover:border-[#D9F94C] transition-colors"
              >
                <span>Research Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Interactive QSynx Compilation Preview */}
        <div className="mb-16">
          <QSynxPlayground />
        </div>

        {/* How QSynx Works Overview */}
        <div className="bg-white rounded-3xl border border-[#E4E8DA] p-8 sm:p-12 shadow-sm">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C] mb-3">
              Inside the QSynx compiler pipeline
            </h2>
            <p className="text-base text-[#4A4F44] leading-relaxed">
              Designed as a clean, modular Rust workspace so researchers and engineers can inspect every stage from parsing to verification.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-[#E4E8DA] p-6">
              <div className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold mb-2">
                01 &middot; Parse &amp; Normalize
              </div>
              <h3 className="text-lg font-display font-normal text-[#0D0F0C] mb-2">
                OpenQASM 2.0 &amp; 3.0
              </h3>
              <p className="text-sm text-[#4A4F44] leading-relaxed">
                Parses standard quantum circuits, expands custom gates, preserves terminal measurements, and rejects unsupported constructs cleanly without panics.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E4E8DA] p-6">
              <div className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold mb-2">
                02 &middot; Optimize &amp; Synthesize
              </div>
              <h3 className="text-lg font-display font-normal text-[#0D0F0C] mb-2">
                Clifford+T Synthesis
              </h3>
              <p className="text-sm text-[#4A4F44] leading-relaxed">
                Applies inverse cancellation, exact 3-CNOT Heisenberg rewrites, and memoized parallel synthesis to keep T-gate counts tight.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E4E8DA] p-6">
              <div className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold mb-2">
                03 &middot; Verify &amp; Report
              </div>
              <h3 className="text-lg font-display font-normal text-[#0D0F0C] mb-2">
                Equivalence &amp; Metrics
              </h3>
              <p className="text-sm text-[#4A4F44] leading-relaxed">
                Checks compiled circuits against the original input and outputs a clear JSON report covering T-count, CNOT count, depth, and error bounds.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
