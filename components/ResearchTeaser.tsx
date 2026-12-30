// CHANGED: Updated teaser list with the newest PQ-Sortition paper.
// DATE: 2026-08-23 | VERSION: 3.2
"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ResearchTeaser() {
  const papers = [
    {
      id: "STA-2026-06",
      title: "Split-Token Authorization: A Lifecycle Protocol for Offline Delegation, Modeled on the Tiger Tally",
      date: "NOV 2026",
      type: "PREPRINT",
      href: "https://zenodo.org/records/24455880",
      external: true,
      cta: "Read Preprint",
    },
    {
      id: "NTV-2026-05",
      title: "NTRU-VRF: A Verifiable Random Function from NTRU Lattices with Applications to Post-Quantum Leader Election",
      date: "JUL 2026",
      type: "PREPRINT",
      href: "https://zenodo.org/records/21289851",
      external: true,
      cta: "Read Preprint",
    },
    {
      id: "LCE-2026-01",
      title: "Learning with Correlated Errors: A New Lattice Hard Problem with Worst-Case Reductions and Public-Key Encryption",
      date: "MAY 2026",
      type: "PREPRINT",
      href: "https://zenodo.org/records/20361875",
      external: true,
      cta: "Read Preprint",
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-white text-[#0D0F0C] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#D9F94C] ring-2 ring-[#4E6300]/20" />
              <span className="text-[11px] tracking-[0.2em] text-[#4A4F44] uppercase font-mono font-medium">
                Applied Research &bull; Preprints
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.12]">
              Public preprints &amp; technical notes.
            </h2>
          </div>

          <Link
            href="/research"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:bg-[#D9F94C] hover:border-[#D9F94C] transition-colors shrink-0"
          >
            View All Preprints <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Papers List (Academic Style) */}
        <div className="bg-white rounded-3xl border border-[#E4E8DA] shadow-sm overflow-hidden">
          <div className="p-7 sm:p-9 border-b border-[#E4E8DA] bg-[#F6F8F0]/70">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2.5">
                  <span className="px-3 py-0.5 rounded-full bg-[#D9F94C] text-[#0D0F0C] text-[11px] uppercase tracking-widest font-mono font-medium">
                    IN RESEARCH
                  </span>
                  <span className="text-[11px] font-mono text-[#5E6457]">QUANTUM COMPUTING</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-display font-light text-[#0D0F0C] leading-snug">
                  Quantum Error Correction (research): decoding under noisy conditions.
                </h3>
              </div>
              <div className="shrink-0">
                <Link
                  href="/quantum"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E4E8DA] text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:bg-[#D9F94C] hover:border-[#D9F94C] transition-colors"
                >
                  Quantum Practice <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
          {papers.map((paper, index) => (
            <div
              key={paper.id}
              className={`p-7 sm:p-9 hover:bg-[#F6F8F0]/60 transition-colors group ${
                index !== papers.length - 1 ? "border-b border-[#E4E8DA]" : ""
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className="px-3 py-0.5 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] text-[11px] uppercase tracking-widest font-mono text-[#4A4F44]">
                      {paper.type}
                    </span>
                    <span className="text-[11px] font-mono text-[#5E6457]">{paper.date}</span>
                    <span className="text-[11px] font-mono text-[#E4E8DA]">|</span>
                    <span className="text-[11px] font-mono text-[#5E6457]">{paper.id}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-light text-[#0D0F0C] group-hover:text-[#4E6300] transition-colors leading-snug">
                    {paper.title}
                  </h3>
                </div>
                <div className="shrink-0">
                  <Link
                    href={paper.href}
                    target={paper.external ? "_blank" : undefined}
                    rel={paper.external ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:text-[#4E6300] transition-colors"
                  >
                    {paper.cta} <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Open Benchmark & Real-World Proof */}
        <div className="mt-8 bg-[#F6F8F0] rounded-3xl border border-[#E4E8DA] p-7 sm:p-9 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#D9F94C] text-[#0D0F0C] text-[11px] font-mono uppercase tracking-widest font-medium mb-3">
              Open Benchmark &amp; Real-World Case Studies
            </span>
            <h3 className="text-2xl font-display font-light text-[#0D0F0C] mb-2">
              cbom-index
            </h3>
            <p className="text-sm text-[#4A4F44] leading-relaxed">
              Our open, reproducible benchmark for CBOM cryptographic discovery tools, testing precision, recall, and determinism across Python, Java, JS/TS, Go, C, and Rust on public and blind suites, alongside real-world Nginx, Keycloak, and Open5GS scans.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="https://quantalabss.github.io/cbom-index/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-[#0D0F0C] text-[#D9F94C] font-mono text-xs uppercase tracking-widest hover:bg-[#D9F94C] hover:text-[#0D0F0C] transition-colors"
            >
              <span>View Benchmark</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.quantacipher.com/case-studies"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-white text-[#0D0F0C] border border-[#E4E8DA] font-mono text-xs uppercase tracking-widest hover:border-[#0D0F0C] transition-colors"
            >
              <span>Case Studies</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
