import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/lib/case-studies";
import CaseStudySchematic from "@/components/CaseStudySchematic";
import ShareButton from "@/components/ShareButton";

export async function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({
    slug: cs.slug,
  }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return { title: "Case Study Not Found" };
  }
  return {
    title: study.title,
    description: study.excerpt,
    alternates: { canonical: `/case-studies/${study.slug}` },
    openGraph: {
      title: `${study.title} | QuantaLabs`,
      description: study.excerpt,
      url: `/case-studies/${study.slug}`,
    },
  };
}

function slugifyHeading(heading: string) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default async function CaseStudyArticlePage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const currentIndex = CASE_STUDIES.findIndex((cs) => cs.slug === study.slug);
  const nextStudy = CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length];

  return (
    <article className="min-h-screen bg-transparent font-sans text-[#0D0F0C]">
      {/* Data-First Typographic Hero */}
      <header className="pt-36 pb-12 md:pt-44 md:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#5E6457] hover:text-[#4E6300] transition-colors mb-10"
          >
            <ArrowLeft className="w-4 h-4" /> All Case Studies
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-[#5E6457] mb-6">
            <span className="text-[#4E6300] font-semibold">{study.category}</span>
            <span>&middot;</span>
            <span>{study.timeframe}</span>
            <span>&middot;</span>
            <span>{study.status}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[3.75rem] font-display font-light text-[#0D0F0C] leading-[1.08] tracking-tight max-w-4xl mb-6">
            {study.title}
          </h1>

          <p className="text-lg sm:text-xl text-[#4A4F44] font-normal leading-relaxed max-w-3xl mb-12">
            {study.excerpt}
          </p>

          {/* 3-Column Hairline Metrics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-8 border-y border-[#E4E8DA]">
            {study.heroMetrics.map((m) => (
              <div key={m.label}>
                <div className="text-3xl sm:text-4xl font-mono font-normal text-[#0D0F0C] tracking-tight tabular-nums">
                  {m.value}
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#5E6457] mt-1.5">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Asymmetric 12-Column Editorial Layout: Sticky Left Rail + Flowing Prose */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-8">
            <div className="border-t border-[#E4E8DA] pt-5 space-y-4">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#4E6300] font-semibold">
                At a Glance
              </div>
              <dl className="space-y-3 text-sm">
                {study.sidebarMeta.map((item) => (
                  <div key={item.label} className="flex flex-col">
                    <dt className="text-[11px] font-mono uppercase tracking-wider text-[#5E6457]">
                      {item.label}
                    </dt>
                    <dd className="text-[#0D0F0C] font-medium mt-0.5">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="border-t border-[#E4E8DA] pt-5 space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5E6457] font-semibold">
                Sections
              </div>
              <nav className="space-y-2 text-sm">
                {study.sections.map((sec, idx) => (
                  <a
                    key={sec.heading}
                    href={`#${slugifyHeading(sec.heading)}`}
                    className="block text-[#4A4F44] hover:text-[#4E6300] transition-colors leading-snug"
                  >
                    <span className="font-mono text-xs text-[#5E6457] mr-2">
                      0{idx + 1}
                    </span>
                    {sec.heading}
                  </a>
                ))}
              </nav>
            </div>

            {study.links.length > 0 && (
              <div className="border-t border-[#E4E8DA] pt-5 space-y-2.5">
                <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5E6457] font-semibold">
                  References
                </div>
                <div className="flex flex-col gap-2 text-sm">
                  {study.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between text-[#0D0F0C] hover:text-[#4E6300] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="border-t border-[#E4E8DA] pt-5">
              <ShareButton title={study.title} />
            </div>
          </aside>

          {/* Main Editorial Narrative */}
          <div className="lg:col-span-8 min-w-0 max-w-prose space-y-12">
            {study.sections.map((section, idx) => (
              <section
                key={section.heading}
                id={slugifyHeading(section.heading)}
                className="space-y-5 scroll-mt-28"
              >
                <h2 className="text-2xl md:text-3xl font-display font-light text-[#0D0F0C] tracking-tight">
                  {section.heading}
                </h2>

                {section.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-base sm:text-lg text-[#4A4F44] leading-[1.8]"
                  >
                    {p}
                  </p>
                ))}

                {idx === 1 && <CaseStudySchematic slug={study.slug} />}

                {section.specs && section.specs.length > 0 && (
                  <div className="border-y border-[#E4E8DA] divide-y divide-[#E4E8DA] my-6">
                    {section.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-6"
                      >
                        <span className="text-xs font-mono uppercase tracking-wider text-[#5E6457]">
                          {spec.label}
                        </span>
                        <span className="text-sm sm:text-base font-medium text-[#0D0F0C]">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-3 pt-2">
                    {section.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-3 text-base sm:text-lg text-[#4A4F44] leading-relaxed"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#4E6300] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Next Case Study Footer */}
            <div className="pt-10 border-t border-[#E4E8DA] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#5E6457] hover:text-[#4E6300] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> All Case Studies
              </Link>

              <Link
                href={`/case-studies/${nextStudy.slug}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0D0F0C] text-white text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#4E6300] transition-colors"
              >
                <span>Next: {nextStudy.title.split(":")[0]}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
