import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Quantum Computing",
  description:
    "Fault-tolerant quantum circuit compilation with QSynx (Rust + Python, Apache-2.0) and active research in quantum error correction under noisy conditions.",
  alternates: { canonical: "/quantum" },
  openGraph: {
    title: "Quantum Computing | QuantaLabs",
    description:
      "Fault-tolerant quantum circuit compilation with QSynx and active research in quantum error correction under noisy conditions.",
    url: "/quantum",
  },
};

export default function QuantumPage() {
  return (
    <article className="pt-32 sm:pt-36 pb-28 bg-transparent text-[#0D0F0C] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Wide Editorial Header */}
        <header className="max-w-4xl mb-10 sm:mb-14">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#4E6300] font-semibold block mb-4">
            Quantum Computing Practice
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-display font-light tracking-tight text-[#0D0F0C] mb-6 leading-[1.06]">
            Quantum Computing Software &amp; Error Correction
          </h1>
          <p className="text-lg sm:text-xl text-[#4A4F44] leading-relaxed max-w-3xl">
            Bridging high-level quantum algorithms and reliable execution through open-source fault-tolerant compilation and active error-correction research.
          </p>
        </header>

        {/* Full-Width Realistic Photo */}
        <figure className="mb-16 sm:mb-20">
          <div className="rounded-3xl overflow-hidden border border-[#E4E8DA] shadow-sm bg-white">
            <img
              src="/images/quantum-lab-photo.jpg"
              alt="Cryogenic quantum computing dilution refrigerator in a physics laboratory"
              className="w-full h-[260px] sm:h-[440px] lg:h-[520px] object-cover"
            />
          </div>
        </figure>

        {/* Wide 12-Column Editorial Layout + Sticky Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 8 Cols: Flowing Editorial Narrative */}
          <div className="lg:col-span-8 min-w-0 space-y-14 text-base sm:text-lg text-[#4A4F44] leading-[1.85]">
            <section id="why-software">
              <h2 className="text-2xl sm:text-4xl font-display font-light text-[#0D0F0C] mb-5">
                Why fault-tolerant software comes first
              </h2>
              <p className="mb-5">
                Quantum algorithms are naturally expressed using continuous rotations, abstract subroutines, and idealized gates. Real fault-tolerant quantum processors cannot execute arbitrary continuous rotations directly: every program must first be translated into a discrete, error-corrected gate set before it can run reliably.
              </p>
              <p className="mb-5">
                That translation step determines how expensive a quantum program actually is. Every unnecessary non-Clifford rotation adds extra magic-state distillation, extra physical qubits, and extra execution time, turning a promising algorithm into something hardware cannot yet support.
              </p>
              <p>
                At QuantaLabs, our quantum computing practice focuses on the two software layers that matter most for that transition: compiling circuits cleanly into fault-tolerant gates, and researching how to decode errors when hardware noise is present.
              </p>
            </section>

            <hr className="border-[#E4E8DA]" />

            <section id="qsynx">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-[#D9F94C] text-[#0D0F0C] font-medium">
                  Open Source &middot; v0.1.0
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-[#5E6457]">
                  Apache-2.0 &middot; Rust + Python
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-display font-light text-[#0D0F0C] mb-5">
                QSynx: Fault-Tolerant Quantum Compiler
              </h2>
              <p className="mb-5">
                <strong className="font-medium text-[#0D0F0C]">QSynx</strong> is our open-source fault-tolerant quantum compiler written in Rust with native Python bindings. It accepts standard OpenQASM 2.0 and 3.0 quantum circuits, expands custom gates, applies algebraic and two-qubit simplifications, synthesizes continuous rotations into fault-tolerant gates, and emits a verified circuit alongside a structured resource report.
              </p>
              <p className="mb-5">
                Under the hood, QSynx runs a clean multi-stage pipeline: inverse cancellation, exact 3-CNOT <code className="font-mono text-sm text-[#0D0F0C]">XX+YY+ZZ</code> rewrites, Clifford commutation, parallel memoized rotation synthesis, and commutation-aware depth scheduling. Users can run it from the command line (<code className="font-mono text-sm text-[#0D0F0C]">qsynx compile</code>, <code className="font-mono text-sm text-[#0D0F0C]">qsynx verify</code>) or directly from Python.
              </p>
              <p className="mb-5">
                A core principle behind QSynx is that optimization passes should never silently alter circuit behavior. Every compilation run can be checked with built-in equivalence verification (exact unitary checks up to 10 qubits and sampled statevector checks from 11 to 20 qubits) while preserving classical registers and terminal measurements.
              </p>
            </section>

            <hr className="border-[#E4E8DA]" />

            <section id="verification">
              <h2 className="text-2xl sm:text-4xl font-display font-light text-[#0D0F0C] mb-5">
                Reproducible verification and stated limits
              </h2>
              <p className="mb-5">
                We benchmarked QSynx at <code className="font-mono text-sm text-[#0D0F0C]">eps = 1e-3</code> against Qiskit, PyZX, and pytket across 26 circuits (15 benchmark circuits, 6 held-out same-family circuits, and 5 other-family circuits). The repository includes the full reproducible comparison script and held-out circuits so anyone can inspect and rerun every measurement from a fresh clone.
              </p>
              <p className="text-base text-[#5E6457]">
                Stated scope and limits: QSynx targets logical all-to-all connectivity without physical hardware qubit routing, leaves circuits above 20 qubits unverified, offers an optional Python pre-pass via pytket for UCCSD circuits, and notes higher gate counts on random Quantum Volume circuits compared to full general two-qubit resynthesis.
              </p>
            </section>

            <hr className="border-[#E4E8DA]" />

            <section id="qec">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-white border border-[#E4E8DA] text-[#4A4F44] font-medium">
                  In research
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-display font-light text-[#0D0F0C] mb-5">
                Quantum Error Correction
              </h2>
              <p className="mb-5">
                Quantum Error Correction (research): decoding under noisy conditions.
              </p>
              <p className="mb-5">
                Physical qubits lose coherence and suffer gate and measurement errors during execution. Fault-tolerant quantum computing depends on decoders that can interpret noisy syndrome measurements quickly and accurately enough to keep logical errors suppressed over deep circuits.
              </p>
              <p>
                We have been researching quantum error correction since founding QuantaLabs. Our decoding methods and early experimental results are kept private while active research and validation are underway.
              </p>
            </section>
          </div>

          {/* Right 4 Cols: Sticky Editorial Sidebar */}
          <aside className="lg:col-span-4 min-w-0 lg:sticky lg:top-28 self-start space-y-6">
            <div className="bg-white border border-[#E4E8DA] rounded-3xl p-7 shadow-sm space-y-6">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-[#5E6457] mb-3">
                  On This Page
                </div>
                <nav className="space-y-2.5 text-sm font-medium">
                  <a href="#why-software" className="block text-[#4A4F44] hover:text-[#0D0F0C] transition-colors">
                    Why fault-tolerant software matters
                  </a>
                  <a href="#qsynx" className="block text-[#4A4F44] hover:text-[#0D0F0C] transition-colors">
                    QSynx Compiler (v0.1.0)
                  </a>
                  <a href="#verification" className="block text-[#4A4F44] hover:text-[#0D0F0C] transition-colors">
                    Verification &amp; stated limits
                  </a>
                  <a href="#qec" className="block text-[#4A4F44] hover:text-[#0D0F0C] transition-colors">
                    Quantum Error Correction
                  </a>
                </nav>
              </div>

              <div className="border-t border-[#E4E8DA] pt-5 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#5E6457]">QSynx Release</span>
                  <span className="font-mono text-[#0D0F0C] font-medium">v0.1.0 (Apache-2.0)</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#5E6457]">Input / Output</span>
                  <span className="font-mono text-[#0D0F0C] font-medium">OpenQASM 2.0 / 3.0</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#5E6457]">Benchmark Suite</span>
                  <span className="font-mono text-[#0D0F0C] font-medium">26 Circuits</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#5E6457]">QEC Status</span>
                  <span className="font-mono text-[#4E6300] font-medium">In research</span>
                </div>
              </div>

              <div className="border-t border-[#E4E8DA] pt-5 flex flex-col gap-3">
                <a
                  href="https://github.com/quantalabss/qsynx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#D9F94C] text-[#0D0F0C] font-mono text-xs uppercase tracking-widest font-medium hover:bg-[#0D0F0C] hover:text-[#D9F94C] transition-colors"
                >
                  <span>Explore QSynx on GitHub</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <Link
                  href="/research"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#E4E8DA] text-[#0D0F0C] font-mono text-xs uppercase tracking-widest hover:border-[#0D0F0C] transition-colors"
                >
                  <span>Research &amp; Preprints</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
