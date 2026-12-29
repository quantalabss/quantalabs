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
    <section className="pt-32 sm:pt-36 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <span className="text-[11px] font-mono text-[#C04A2B] uppercase tracking-[0.2em] block mb-4 font-semibold">
              Tools Directory
            </span>
            <h1 className="text-4xl sm:text-5xl font-display font-medium tracking-tight text-[#141413] mb-5">
              Tools &amp; Software
            </h1>
            <p className="text-lg text-[#4a4843] leading-relaxed">
              Quantum computing software and post-quantum security tools built by QuantaLabs.
            </p>
          </div>

          <div className="inline-flex border border-[#141413] bg-white self-start">
            {(["All", "Quantum Computing", "Post-Quantum Security"] as const).map(
              (tab, idx) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                    idx > 0 ? "border-l border-[#141413]" : ""
                  } ${
                    filter === tab
                      ? "bg-[#141413] text-white"
                      : "text-[#141413] hover:bg-[#FAF9F5]"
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
              className="bg-white border border-[#e8e6dc] border-t-2 border-t-[#C04A2B] hover:border-[#C04A2B] transition-colors p-8 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C04A2B] font-semibold">
                    {tool.category}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 border border-[#e8e6dc] text-[#4a4843] bg-[#FAF9F5]">
                    {tool.status}
                  </span>
                </div>

                <h2 className="text-2xl font-display font-medium text-[#141413] mb-3">
                  {tool.name}
                </h2>

                <p className="text-base text-[#4a4843] leading-relaxed mb-6">
                  {tool.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#e8e6dc]">
                {tool.link ? (
                  <a
                    href={tool.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#141413] hover:text-[#C04A2B] transition-colors"
                  >
                    <span>{tool.linkLabel ?? "Open"}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <span className="font-mono text-xs uppercase tracking-widest text-[#55534d]">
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
