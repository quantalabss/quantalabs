import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Cpu, Layers, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Courses: Quantum Computing, Shor's Math & PQC Engineering",
  alternates: { canonical: "/courses" },
  description:
    "Upcoming interactive courses from QuantaLabs: how quantum computers work (qubits, interference, and Shor's algorithm), applied post-quantum cryptography (FIPS 203/204/205), and fault-tolerant quantum computing foundations.",
  openGraph: {
    title: "Courses: Quantum Computing, Shor's Math & PQC Engineering | QuantaLabs",
    description:
      "Upcoming interactive courses on how quantum computers work, applied NIST FIPS 203/204/205 cryptography, and fault-tolerant quantum computing foundations.",
    url: "/courses",
  },
};

const UPCOMING_COURSES = [
  {
    code: "Course 01",
    badge: "upcoming · interactive",
    title: "How Quantum Computers Work: Qubits, Math & Shor's Algorithm",
    icon: Cpu,
    audience: "Developers, students, and curious engineers (no physics degree required)",
    desc: "Understand what a qubit actually is beyond slogans. We pair intuitive linear algebra with interactive visualizers to show superposition, phase interference, physical qubit architectures (superconducting, trapped-ion, neutral-atom, photonic), and how Shor's two-register algorithm + Euclid's GCD factors primes.",
    syllabus: [
      "Amplitudes, phase interference, and why qubits are not just 0 and 1 at the same time",
      "Hardware modalities compared: superconducting, trapped-ion, neutral-atom, and photonic",
      "Interactive two-register Shor's walkthrough: modular remainders, QFT period finding, and GCD",
    ],
  },
  {
    code: "Course 02",
    badge: "upcoming",
    title: "Applied Post-Quantum Cryptography (NIST FIPS 203, 204 & 205)",
    icon: ShieldCheck,
    audience: "Security engineers, backend developers, and cryptographers",
    desc: "Move from quantum threat theory to production defense. Learn why Shor's and Grover's algorithms break RSA and ECC, how lattice-based ML-KEM and ML-DSA work, and how to deploy hybrid TLS 1.3 and quantum-resistant APIs across Rust, Python, and JavaScript.",
    syllabus: [
      "Harvest-Now-Decrypt-Later risk and NIST IR 8547 transition timelines",
      "FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), and FIPS 205 (SLH-DSA) parameter trade-offs",
      "Hybrid key exchange, key/signature size budgets, and backward-compatible rollouts",
    ],
  },
  {
    code: "Course 03",
    badge: "upcoming",
    title: "Fault-Tolerant Quantum Computing & Error Correction Foundations",
    icon: Layers,
    audience: "Quantum software engineers and researchers",
    desc: "Physical qubits are noisy; reliable quantum computation requires logical qubits and fault-tolerant compilation. This course teaches textbook error-correction foundations alongside practical compilation to fault-tolerant gate sets using open-source tooling such as QSynx.",
    syllabus: [
      "Decoherence, gate errors, and why NISQ hardware cannot run Shor's at scale",
      "Textbook error-correction intuition: bit-flip, phase-flip, stabilizers, and surface codes",
      "Compiling OpenQASM circuits to fault-tolerant gate sets and verifying equivalence",
    ],
  },
];

export default function CoursesPage() {
  return (
    <div className="bg-transparent min-h-screen pt-36 pb-24 text-[#0D0F0C] font-sans selection:bg-[#4E6300] selection:text-[#0D0F0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="mb-14 pb-10 border-b border-[#E4E8DA] max-w-4xl">
          <div className="text-[11px] tracking-[0.2em] text-[#4E6300] uppercase font-mono font-semibold mb-4">
            Upcoming &bull; Interactive &amp; Self-Paced Courses
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.08] mb-5">
            Learn the <span className="text-[#4E6300]">Math &amp; Engineering</span> Behind Quantum.
          </h1>

          <p className="text-lg text-[#4A4F44] leading-relaxed mb-8">
            Three focused courses designed for engineers and students who want to see how quantum computers and post-quantum security actually work under the hood, combining clear visual explanations, interactive browser simulations, and verifiable QuantaLabs certificates.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/developer-program"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D9F94C] border border-[#C6E836] text-[#0D0F0C] text-xs font-mono uppercase tracking-wider font-semibold hover:bg-[#CBEB3B] transition-colors"
            >
              <span>Join Certified Developer Program</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/workshops"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#E4E8DA] text-[#0D0F0C] text-xs font-mono uppercase tracking-wider font-medium hover:border-[#0D0F0C] transition-colors"
            >
              <span>Get Notified at Launch</span>
            </Link>
          </div>
        </div>

        {/* 3 Upcoming Courses */}
        <div className="space-y-6 mb-14">
          {UPCOMING_COURSES.map((course) => {
            const Icon = course.icon;
            return (
              <article
                key={course.code}
                className="bg-white rounded-3xl border border-[#E4E8DA] p-8 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-2xl bg-[#F4FAD2] border border-[#D9F94C] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#4E6300]" />
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#4E6300] font-semibold">
                      {course.code}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] text-[#4E6300] font-semibold">
                      {course.badge}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C] mb-3">
                    {course.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#4A4F44] leading-relaxed mb-4">
                    {course.desc}
                  </p>
                  <p className="text-xs font-mono text-[#5E6457]">
                    Built for: {course.audience}
                  </p>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-[#F6F8F0] border border-[#E4E8DA] p-6">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-[#4E6300] font-semibold mb-3">
                    What You Will Learn
                  </div>
                  <ul className="space-y-3">
                    {course.syllabus.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-[#4A4F44] flex items-start gap-2.5 leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#4E6300] mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Available Today Banner */}
        <div className="rounded-3xl bg-[#F6F8F0] border border-[#E4E8DA] p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold mb-2">
              <BookOpen className="w-4 h-4" />
              <span>Available Today</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C] mb-3">
              Start learning today with our live Developer Program.
            </h2>
            <p className="text-sm text-[#4A4F44] leading-relaxed">
              While the self-paced interactive portal rolls out, you can enroll in our free 3-module PQC Developer Program with LinkedIn certification or reserve a spot for the 2027 live virtual workshop.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href="/developer-program"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0D0F0C] text-white text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#4E6300] transition-colors"
            >
              <span>Enroll Free Today</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
