import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { getAllPosts } from "@/lib/mdx";

const PAPERS = [
  {
    id: "STA-2026-06",
    title: "Split-Token Authorization: A Lifecycle Protocol for Offline Delegation, Modeled on the Tiger Tally",
    date: "NOV 2026",
    href: "https://zenodo.org/records/24455880",
  },
  {
    id: "NTV-2026-05",
    title: "NTRU-VRF: A Verifiable Random Function from NTRU Lattices with Applications to Post-Quantum Leader Election",
    date: "JUL 2026",
    href: "https://zenodo.org/records/21289851",
  },
  {
    id: "LCE-2026-01",
    title: "Learning with Correlated Errors: A New Lattice Hard Problem with Worst-Case Reductions and Public-Key Encryption",
    date: "MAY 2026",
    href: "https://zenodo.org/records/20361875",
  },
];

export default function ResearchAndInsights() {
  const posts = getAllPosts();
  const featuredPost =
    posts?.find((p) => p.slug.includes("quantum-computing-ecosystem-map-2027")) ||
    posts?.[0];

  return (
    <section className="py-24 sm:py-32 bg-transparent text-[#0D0F0C] font-sans relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14 sm:mb-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.12]">
              Research &amp; articles.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/research"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-[#E4E8DA] text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:bg-[#D9F94C] hover:border-[#D9F94C] transition-colors"
            >
              All Research <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-[#E4E8DA] text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:bg-[#D9F94C] hover:border-[#D9F94C] transition-colors"
            >
              All Articles <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Cols: QEC Research + Papers (Clean White) */}
          <div className="lg:col-span-7 min-w-0 bg-white rounded-3xl border border-[#E4E8DA] shadow-sm overflow-hidden flex flex-col justify-between">
            {/* QEC Research Row */}
            <div className="p-7 sm:p-8 border-b border-[#E4E8DA] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-[#D9F94C] text-[#0D0F0C] text-xs uppercase tracking-widest font-mono font-medium">
                    In Research
                  </span>
                  <span className="text-xs font-mono text-[#5E6457] uppercase tracking-wider">
                    Quantum Computing
                  </span>
                </div>
                <Link
                  href="/quantum"
                  className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:text-[#4E6300] transition-colors"
                >
                  Quantum Practice <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-light text-[#0D0F0C] leading-snug">
                Quantum Error Correction (research): decoding under noisy conditions.
              </h3>
            </div>

            {/* Research Papers */}
            {PAPERS.map((paper, idx) => (
              <a
                key={paper.id}
                href={paper.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`block p-6 sm:p-7 hover:bg-[#F6F8F0]/60 transition-colors group ${
                  idx !== PAPERS.length - 1 ? "border-b border-[#E4E8DA]" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2.5 text-xs font-mono text-[#5E6457] mb-1.5">
                      <span className="text-[#4E6300] font-semibold">{paper.date}</span>
                      <span>&bull;</span>
                      <span>{paper.id}</span>
                    </div>
                    <h4 className="text-base sm:text-lg font-display font-normal text-[#0D0F0C] group-hover:text-[#4E6300] transition-colors leading-snug">
                      {paper.title}
                    </h4>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[#5E6457] group-hover:text-[#0D0F0C] mt-1 transition-colors" />
                </div>
              </a>
            ))}
          </div>

          {/* Right 5 Cols: Latest Engineering Article */}
          {featuredPost && (
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="lg:col-span-5 min-w-0 group block"
            >
              <article className="h-full bg-white rounded-3xl border border-[#E4E8DA] shadow-sm hover:border-[#0D0F0C]/30 hover:shadow-md transition-all overflow-hidden flex flex-col">
                <div className="relative h-56 sm:h-64 overflow-hidden bg-[#F6F8F0]">
                  <img
                    src={featuredPost.image || "/images/blog/hybrid-hero.jpg"}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover hue-rotate-[72deg] saturate-90 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-xs font-mono uppercase tracking-widest text-[#0D0F0C] font-medium shadow-xs">
                      Latest Article
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="w-9 h-9 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center group-hover:bg-[#D9F94C] transition-colors shadow-xs">
                      <ArrowUpRight className="w-4 h-4 text-[#0D0F0C]" />
                    </div>
                  </div>
                </div>

                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-[#5E6457] mb-3">
                      <span className="text-[#4E6300] font-semibold">{featuredPost.date}</span>
                      <span className="w-1 h-1 rounded-full bg-[#E4E8DA]" />
                      <span>{featuredPost.author}</span>
                    </div>
                    <h3 className="text-2xl font-display font-light text-[#0D0F0C] mb-3 leading-snug group-hover:text-[#4E6300] transition-colors">
                      {featuredPost.title}
                    </h3>
                    <p className="text-base text-[#4A4F44] leading-relaxed line-clamp-3">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#E4E8DA] flex items-center text-xs font-mono uppercase tracking-widest text-[#0D0F0C] group-hover:text-[#4E6300] font-semibold transition-colors">
                    Read Full Article{" "}
                    <ChevronRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
