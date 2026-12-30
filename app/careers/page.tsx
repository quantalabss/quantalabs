import { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { CareersBoard, JobPosting } from "@/components/CareersBoard";

export const metadata: Metadata = {
  title: "Careers",
  alternates: { canonical: "/careers" },
  description:
    "Quantum computing and post-quantum cryptography internships, strategic advisory, and contractual migration engineering opportunities at QuantaLabs.",
};

const OPEN_POSITIONS: JobPosting[] = [
  {
    id: "QC-INTERN",
    role: "Quantum Computing Intern",
    type: "1 - 3 MONTHS · UNPAID",
    location: "COIMBATORE / REMOTE",
    department: "TRAINING & RESEARCH",
    about:
      "For college students and recent graduates interested in quantum computing software and fault-tolerant systems, with a core focus on quantum error correction (QEC) under noisy conditions.",
    responsibilities: [
      "Research quantum error correction codes, syndrome extraction, and decoding strategies under realistic noise models.",
      "Build and benchmark simulation experiments in Python or Rust for noisy QEC decoding workflows.",
      "Support OpenQASM circuit testing, fault-tolerant compilation checks, and technical research notes.",
    ],
    requirements: [
      "Currently enrolled in or recently graduated from CS, Physics, Mathematics, ECE, EEE, or a related technical degree.",
      "Solid programming fundamentals in Python or Rust, plus comfort with linear algebra.",
      "Strong curiosity for quantum error correction, quantum circuits, or fault-tolerant computing.",
    ],
    terms: [
      "Duration: 1 to 3 months (unpaid training internship).",
      "Structured quantum computing and QEC foundational guidance.",
      "Internship Completion Certificate and course completion credentials upon completion.",
    ],
  },
  {
    id: "PQC-INTERN",
    role: "Quantum Security Intern",
    type: "1 - 3 MONTHS · UNPAID",
    location: "COIMBATORE / REMOTE",
    department: "TRAINING & RESEARCH",
    about:
      "For college students and recent graduates interested in protecting software and infrastructure against quantum-era threats, with hands-on training in post-quantum cryptography, security tooling, and migration engineering.",
    responsibilities: [
      "Research quantum risks and help assess cryptographic assets across source code, systems, and dependencies.",
      "Support cryptographic discovery, post-quantum migration tooling, and NIST FIPS 203/204 test workflows.",
      "Build security tests and benchmarks for ML-KEM, ML-DSA, TLS, API security, and CycloneDX CBOMs.",
    ],
    requirements: [
      "Currently enrolled in or recently graduated from CS, IT, ECE, EEE, or a related technical degree.",
      "Solid coding fundamentals in Rust, Python, TypeScript, or Java.",
      "Strong curiosity for cryptography, AppSec tooling, or systems programming.",
    ],
    terms: [
      "Duration: 1 to 3 months (unpaid training internship).",
      "Structured PQC domain training and coursework.",
      "Internship Completion Certificate and course completion credentials upon completion.",
    ],
  },
  {
    id: "PQC-ADVISOR",
    role: "PQC Strategic Advisor",
    type: "EQUITY-BASED",
    location: "REMOTE",
    department: "ADVISORY",
    about:
      "For experienced industry leaders (10+ years) in post-quantum migration, enterprise cybersecurity, or telecom who want to advise QuantaLabs.",
    responsibilities: [
      "Advise the founder on enterprise PQC adoption, pilot positioning, and go-to-market strategy.",
      "Review product direction and regulatory alignment across NIST, CNSA 2.0, CERT-In, and telecom standards.",
      "Support strategic enterprise and partner introductions where appropriate.",
    ],
    requirements: [
      "10+ years of leadership or principal experience in cybersecurity, PKI/cryptography, or telecom networks.",
      "Track record working with enterprise CISOs, security architects, or standards bodies.",
    ],
    terms: [
      "Equity-based advisory engagement.",
      "Flexible cadence collaborating directly with the founder.",
    ],
  },
  {
    id: "PQC-CONTRACT",
    role: "Post-Quantum Migration Engineer (Contractual)",
    type: "CONTRACT · PROJECT-BASED",
    location: "REMOTE",
    department: "DELIVERY",
    about:
      "For experienced engineers in post-quantum software and cryptographic migrations to join our vetted contractor bench for client engagements.",
    responsibilities: [
      "Execute cryptographic inventory (CBOM) analysis and PQC migration planning on client codebases.",
      "Replace classical RSA/ECC usage with NIST FIPS 203/204 and hybrid schemes using QuantaCipher SDKs.",
      "Support enterprise and telecom pilot delivery alongside the core team.",
    ],
    requirements: [
      "Hands-on experience with cryptography, PKI/TLS, or post-quantum migration engineering.",
      "Production fluency in Rust, C/C++, Java, Python, or Go.",
    ],
    terms: [
      "Project-based contractual engagement.",
      "We contact you directly when client migration scopes match your expertise.",
    ],
  },
];

export default function CareersPage() {
  return (
    <div className="bg-transparent min-h-screen pt-32 pb-24 text-[#0D0F0C] font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Header */}
        <div className="mb-14 pb-10 border-b border-[#E4E8DA]">
          <h1 className="text-4xl sm:text-6xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.06]">
            Work on quantum <span className="text-[#4E6300]">computing &amp; security.</span>
          </h1>
          <p className="mt-6 text-lg text-[#4A4F44] max-w-2xl font-normal leading-relaxed">
            Open opportunities at QuantaLabs across quantum error correction research, post-quantum training, strategic advisory, and contractual migration engineering.
          </p>
        </div>

        {/* Selection Process */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { step: "01", title: "Apply Online or via Email", desc: "Submit your profile through the role form or email hr@quantalabs.cc." },
            { step: "02", title: "Technical / Founder Chat", desc: "Direct conversation focused on your engineering or domain background." },
            { step: "03", title: "Onboarding", desc: "Start your internship cohort, advisory cadence, or contractor bench onboarding." },
          ].map((item) => (
            <div key={item.step} className="bg-white rounded-3xl border border-[#E4E8DA] p-6 shadow-sm">
              <span className="font-mono text-xs text-[#4E6300] font-semibold uppercase tracking-widest">
                Step {item.step}
              </span>
              <h2 className="text-lg font-display font-light text-[#0D0F0C] mt-1.5">
                {item.title}
              </h2>
              <p className="text-sm text-[#4A4F44] mt-2 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Job Postings */}
        <CareersBoard positions={OPEN_POSITIONS} />

        {/* Direct Email Footer */}
        <div className="mt-12 bg-white rounded-3xl border border-[#E4E8DA] p-7 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
          <div>
            <p className="text-base font-medium text-[#0D0F0C]">
              Prefer to apply directly by email?
            </p>
            <p className="text-sm text-[#4A4F44] mt-1">
              Send your resume or GitHub/LinkedIn profile with the role title in the subject line.
            </p>
          </div>
          <a
            href="mailto:hr@quantalabs.cc"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] hover:bg-[#D9F94C] hover:border-[#D9F94C] text-[#0D0F0C] font-mono text-xs uppercase tracking-wider font-medium transition-colors shrink-0 self-start md:self-auto"
          >
            hr@quantalabs.cc <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
