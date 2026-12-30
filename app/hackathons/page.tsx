import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Atom,
  Award,
  Calendar,
  Cpu,
  FlaskConical,
  Music,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Quantum Hackathon: Creative & Applied Quantum Computing Challenge",
  alternates: { canonical: "/hackathons" },
  description:
    "Upcoming QuantaLabs Quantum Hackathon (dates and prize pool TBA). Build creative and high-impact quantum computing applications across drug discovery, materials science, generative quantum art, and open-source quantum tooling.",
  openGraph: {
    title: "QuantaLabs Quantum Hackathon | QuantaLabs",
    description:
      "Upcoming QuantaLabs Quantum Hackathon (TBA). Build across drug discovery, materials science, generative quantum art, and open-source quantum tooling.",
    url: "/hackathons",
  },
};

const DOMAINS = [
  {
    code: "Domain 01",
    title: "Drug & Molecular Discovery",
    icon: FlaskConical,
    desc: "Model molecular ground-state energies, small-molecule binding approximations, or Variational Quantum Eigensolver (VQE) workflows aimed at accelerating early-stage pharmaceutical research.",
  },
  {
    code: "Domain 02",
    title: "Materials, Energy & Optimization",
    icon: Atom,
    desc: "Explore battery electrolyte simulations, catalyst modeling, and hard combinatorial routing or scheduling problems formulated for quantum annealing or QAOA.",
  },
  {
    code: "Domain 03",
    title: "Quantum Art, Music & Generative Systems",
    icon: Music,
    desc: "Turn quantum superposition, entanglement, and quantum random walks into generative visual art, interactive audio synthesis, physics simulations, or educational games.",
  },
  {
    code: "Domain 04",
    title: "Open-Source Quantum Tooling",
    icon: Cpu,
    desc: "Build OpenQASM circuit visualizers, compiler optimization passes, equivalence checkers, or developer workflows on top of open-source quantum compilers such as QSynx.",
  },
];

const TIMELINE = [
  {
    step: "01",
    title: "Registration & Team Formation",
    desc: "Sign up solo or in teams of 2 to 4. Open to university students, independent researchers, and software engineers worldwide.",
  },
  {
    step: "02",
    title: "Kickoff & Problem Briefs",
    desc: "Domain prompts, starter notebooks, and open-source simulator templates go live at kickoff alongside an introductory orientation session.",
  },
  {
    step: "03",
    title: "Weekend Build Sprint & Office Hours",
    desc: "Teams build working prototypes using standard quantum simulators and open-source compiler tooling, with mentor check-ins across tracks.",
  },
  {
    step: "04",
    title: "GitHub Submission & Judging",
    desc: "Submit a reproducible public GitHub repository and a short 3-minute demo video explaining your quantum formulation and results.",
  },
];

const RUBRIC = [
  {
    pillar: "Domain Impact & Creativity",
    weight: "35%",
    desc: "How original, compelling, and meaningful the application is, especially in constructive domains like science, optimization, and generative art.",
  },
  {
    pillar: "Quantum Formulation",
    weight: "30%",
    desc: "Soundness of the quantum circuit, algorithm, or mathematical mapping, avoiding trivial classical logic disguised as quantum.",
  },
  {
    pillar: "Working Execution & Reproducibility",
    weight: "20%",
    desc: "Clean, runnable code on simulators or open-source compilers with verifiable outputs and clear instructions.",
  },
  {
    pillar: "Storytelling & Demo Clarity",
    weight: "15%",
    desc: "Clear explanation of the problem, why quantum mechanics fits it, and an intuitive visual or functional demonstration.",
  },
];

export default function HackathonsPage() {
  return (
    <div className="bg-transparent min-h-screen pt-36 pb-24 text-[#0D0F0C] font-sans selection:bg-[#4E6300] selection:text-[#0D0F0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="mb-14 pb-10 border-b border-[#E4E8DA]">
          <div className="text-[11px] tracking-[0.2em] text-[#4E6300] uppercase font-mono font-semibold mb-4">
            Upcoming Flagship Event &bull; Dates &amp; Prize Pool TBA
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.08] mb-5 max-w-4xl">
            QuantaLabs <span className="text-[#4E6300]">Quantum</span> Hackathon.
          </h1>

          <p className="text-lg text-[#4A4F44] leading-relaxed max-w-3xl mb-8">
            Quantum computing is often framed solely around breaking encryption. This hackathon focuses on the constructive side: building creative, scientific, and artistic applications across drug discovery, materials science, generative art, and open-source quantum tooling.
          </p>

          {/* Key Event Facts Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-2xl border border-[#E4E8DA] p-5">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#5E6457] mb-1">
                <Calendar className="w-3.5 h-3.5 text-[#4E6300]" />
                <span>Start Date</span>
              </div>
              <div className="text-sm font-semibold text-[#0D0F0C]">To Be Announced (2027)</div>
            </div>

            <div className="bg-white rounded-2xl border border-[#E4E8DA] p-5">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#5E6457] mb-1">
                <Award className="w-3.5 h-3.5 text-[#4E6300]" />
                <span>Prize Pool</span>
              </div>
              <div className="text-sm font-semibold text-[#0D0F0C]">TBA + Certificates</div>
            </div>

            <div className="bg-white rounded-2xl border border-[#E4E8DA] p-5">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#5E6457] mb-1">
                <Users className="w-3.5 h-3.5 text-[#4E6300]" />
                <span>Format</span>
              </div>
              <div className="text-sm font-semibold text-[#0D0F0C]">Virtual + Campus Chapters</div>
            </div>

            <div className="bg-white rounded-2xl border border-[#E4E8DA] p-5">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#5E6457] mb-1">
                <Cpu className="w-3.5 h-3.5 text-[#4E6300]" />
                <span>Team Size</span>
              </div>
              <div className="text-sm font-semibold text-[#0D0F0C]">Solo or Teams of 2 to 4</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/workshops"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D9F94C] border border-[#C6E836] text-[#0D0F0C] text-xs font-mono uppercase tracking-wider font-semibold hover:bg-[#CBEB3B] transition-colors"
            >
              <span>Get Notified When Dates Open</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact?topic=Hackathon+Partnership"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0D0F0C] text-white text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#4E6300] transition-colors"
            >
              <span>Co-Host With Your Campus</span>
            </Link>
          </div>
        </div>

        {/* Challenge Domains */}
        <section className="mb-14">
          <div className="mb-8">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#4E6300] font-semibold block mb-2">
              Challenge Domains
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-light text-[#0D0F0C]">
              Creative &amp; High-Impact Ways to Use Quantum Computing
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DOMAINS.map((domain) => {
              const Icon = domain.icon;
              return (
                <div
                  key={domain.code}
                  className="bg-white rounded-3xl border border-[#E4E8DA] p-8 shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-[#F4FAD2] border border-[#D9F94C] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#4E6300]" />
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#4E6300] font-semibold">
                      {domain.code}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-light text-[#0D0F0C] mb-3">
                    {domain.title}
                  </h3>
                  <p className="text-sm text-[#4A4F44] leading-relaxed">
                    {domain.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* How It Works + Judging Rubric */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 items-start">
          {/* How It Works */}
          <div className="lg:col-span-6 bg-white rounded-3xl border border-[#E4E8DA] p-8 shadow-sm">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#4E6300] font-semibold block mb-2">
              Event Flow
            </span>
            <h2 className="text-2xl font-display font-light text-[#0D0F0C] mb-6">
              How the Hackathon Works
            </h2>

            <div className="space-y-5">
              {TIMELINE.map((item) => (
                <div
                  key={item.step}
                  className="pb-5 border-b border-[#E4E8DA] last:border-b-0 last:pb-0 flex items-start gap-4"
                >
                  <div className="shrink-0 w-11 h-11 rounded-2xl bg-[#F6F8F0] border border-[#E4E8DA] flex items-center justify-center text-xs font-mono font-bold text-[#4E6300]">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#0D0F0C] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4A4F44] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Judging Criteria */}
          <div className="lg:col-span-6 bg-white rounded-3xl border border-[#E4E8DA] p-8 shadow-sm">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#4E6300] font-semibold block mb-2">
              Evaluation Rubric
            </span>
            <h2 className="text-2xl font-display font-light text-[#0D0F0C] mb-6">
              How Projects Are Judged
            </h2>

            <div className="space-y-5">
              {RUBRIC.map((item) => (
                <div
                  key={item.pillar}
                  className="pb-5 border-b border-[#E4E8DA] last:border-b-0 last:pb-0"
                >
                  <div className="flex items-center justify-between gap-4 mb-1.5">
                    <h3 className="text-base font-semibold text-[#0D0F0C]">
                      {item.pillar}
                    </h3>
                    <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-[#F4FAD2] border border-[#D9F94C] text-[#4E6300] shrink-0">
                      {item.weight}
                    </span>
                  </div>
                  <p className="text-sm text-[#4A4F44] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Campus & Partner Callout */}
        <div className="rounded-3xl bg-[#F6F8F0] border border-[#E4E8DA] p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold mb-2">
              <Users className="w-4 h-4" />
              <span>Universities, Clubs &amp; Sponsors</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C] mb-3">
              Want to co-host a campus chapter or sponsor a track?
            </h2>
            <p className="text-sm text-[#4A4F44] leading-relaxed">
              We partner with engineering colleges, student quantum clubs, and ecosystem sponsors to bring real quantum problem statements, verified certificates, and mentorship to builders.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href="/contact?topic=Hackathon+Partnership"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0D0F0C] text-white text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#4E6300] transition-colors"
            >
              <span>Partner With Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
