import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Case Studies",
  alternates: { canonical: "/case-studies" },
  description:
    "Engineering case studies from QuantaLabs covering the Quanta Chain post-quantum Layer-1 ecosystem and the Ionce (ionze.xyz) first-principles DFT materials platform.",
  openGraph: {
    title: "Case Studies | QuantaLabs",
    description:
      "Complete engineering case studies on Quanta Chain and Ionce (ionze.xyz).",
    url: "/case-studies",
  },
};

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-transparent text-[#0D0F0C] font-sans pb-32">
      {/* Minimal Editorial Header */}
      <header className="pt-32 pb-12 md:pt-40 md:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#4E6300] font-semibold mb-4">
            Engineering Archive
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-light tracking-tight mb-5 leading-[1.06] text-[#0D0F0C]">
            Case Studies
          </h1>
          <p className="text-base sm:text-lg text-[#4A4F44] max-w-2xl leading-relaxed">
            In-depth architectural write-ups and measured outcomes from prior systems built at QuantaLabs.
          </p>
        </div>
      </header>

      {/* Stacked Hairline-Bordered Editorial Rows */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-[#E4E8DA]">
          {CASE_STUDIES.map((study) => (
            <Link
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              className="group block border-b border-[#E4E8DA] py-12 md:py-16 transition-colors hover:bg-white/60 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl"
            >
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* Left 3 Cols: Metadata */}
                <div className="lg:col-span-3 space-y-2">
                  <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#4E6300] font-semibold">
                    {study.index} &middot; {study.timeframe}
                  </div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#5E6457]">
                    {study.category}
                  </div>
                  <div className="pt-1">
                    <span className="inline-block text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] text-[#4A4F44]">
                      {study.status}
                    </span>
                  </div>
                </div>

                {/* Middle 6 Cols: Editorial Title & Narrative */}
                <div className="lg:col-span-6">
                  <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C] leading-snug mb-4 group-hover:text-[#4E6300] transition-colors">
                    {study.title}
                  </h2>
                  <p className="text-base text-[#4A4F44] leading-relaxed mb-6">
                    {study.excerpt}
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#0D0F0C] group-hover:text-[#4E6300] font-semibold transition-colors">
                    <span>Read Case Study</span>
                    <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>

                {/* Right 3 Cols: Macro Metric Callout */}
                <div className="lg:col-span-3 lg:text-right flex lg:flex-col justify-between gap-4 border-t lg:border-t-0 pt-5 lg:pt-0 border-[#E4E8DA]">
                  {study.heroMetrics.slice(0, 2).map((m) => (
                    <div key={m.label}>
                      <div className="text-2xl sm:text-3xl font-mono font-normal text-[#0D0F0C] tracking-tight tabular-nums">
                        {m.value}
                      </div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#5E6457] mt-0.5">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
