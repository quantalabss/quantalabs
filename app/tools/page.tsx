"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { TOOLS, type ToolCategory } from "@/data/tools";

type FilterTab = "All" | ToolCategory;

export default function ToolsPage() {
  const [filter, setFilter] = useState<FilterTab>("All");

  const filtered =
    filter === "All" ? TOOLS : TOOLS.filter((t) => t.category === filter);

  return (
    <section className="pt-32 sm:pt-36 pb-20 bg-white text-[#0D0F0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#D9F94C] ring-2 ring-[#4E6300]/20" />
              <span className="text-[11px] font-mono text-[#4A4F44] uppercase tracking-[0.2em] font-medium">
                Tools Directory
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-light tracking-tight text-[#0D0F0C] mb-5">
              Tools &amp; Software
            </h1>
            <p className="text-lg text-[#4A4F44] leading-relaxed">
              Quantum computing software and post-quantum security tools built by QuantaLabs.
            </p>
          </div>

          <div className="inline-flex p-1.5 rounded-full border border-[#E4E8DA] bg-[#F6F8F0] self-start">
            {(["All", "Quantum Computing", "Post-Quantum Security"] as const).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                    filter === tab
                      ? "bg-[#D9F94C] text-[#0D0F0C] font-medium shadow-xs"
                      : "text-[#4A4F44] hover:text-[#0D0F0C]"
                  }`}
                >
                  {tab}
                </button>
              ),
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filtered.map((tool) => (
            <div
              key={tool.id}
              className="bg-white rounded-3xl border border-[#E4E8DA] hover:border-[#0D0F0C]/30 transition-colors p-8 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#4E6300] font-semibold">
                    {tool.category}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-[#F4FAD2] border border-[#D9F94C] text-[#0D0F0C] font-medium">
                    {tool.status}
                  </span>
                </div>

                <h2 className="text-2xl font-display font-light text-[#0D0F0C] mb-3">
                  {tool.name}
                </h2>

                <p className="text-base text-[#4A4F44] leading-relaxed mb-6">
                  {tool.description}
                </p>
              </div>

              <div className="pt-5 border-t border-[#E4E8DA]">
                {tool.link ? (
                  <a
                    href={tool.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F6F8F0] font-mono text-xs uppercase tracking-widest text-[#0D0F0C] hover:bg-[#D9F94C] transition-colors"
                  >
                    <span>{tool.linkLabel ?? "Open"}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <span className="font-mono text-xs uppercase tracking-widest text-[#5E6457]">
                    {tool.status}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
