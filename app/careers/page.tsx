import { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Careers",
  alternates: { canonical: "/careers" },
  description:
    "Post-quantum cryptography internships, strategic advisory, and contractual migration engineering opportunities at QuantaLabs.",
};

const OPEN_POSITIONS = [
  {
    id: "PQC-INTERN",
    role: "Post-Quantum Cryptography Intern",
    type: "1 - 3 MONTHS · UNPAID",
    location: "COIMBATORE / REMOTE",
    department: "TRAINING & RESEARCH",
    lookingFor:
      "College students and recent graduates with strong programming skills who want hands-on exposure to post-quantum cryptography and cryptographic migration.",
    whatWeProvide:
      "Structured PQC domain training pairing your coding foundation with applied cryptography expertise, plus an Internship Completion Certificate and course completion credentials.",
  },
  {
    id: "PQC-ADVISOR",
    role: "PQC Strategic Advisor",
    type: "EQUITY-BASED",
    location: "REMOTE",
    department: "ADVISORY",
    lookingFor:
      "Industry leaders with 10+ years of experience in post-quantum migration, enterprise cybersecurity, or telecom networks who want to guide QuantaLabs' strategy and enterprise adoption.",
    whatWeProvide:
      "An equity-based advisory role collaborating directly with the founder on technical positioning, enterprise partnerships, and market expansion.",
  },
  {
    id: "PQC-CONTRACT",
    role: "Post-Quantum Migration Engineer (Contractual)",
    type: "CONTRACT · PROJECT-BASED",
    location: "REMOTE",
    department: "DELIVERY",
    lookingFor:
      "Experienced engineers with hands-on expertise in post-quantum cryptography, CBOM tooling, or cryptographic software migrations.",
    whatWeProvide:
      "Membership in our vetted contractor bench — when client migration engagements or pilot projects open, we engage you directly on a contractual basis.",
  },
];

export default function CareersPage() {
  return (
    <div className="bg-transparent min-h-screen pt-32 pb-24 text-[#141413] font-sans selection:bg-[#C04A2B] selection:text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Header */}
        <div className="mb-16 pb-12 border-b border-gray-200">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 mb-8 shadow-sm">
            <span className="w-1.5 h-1.5 bg-[#C04A2B]" />
            <span className="text-[10px] tracking-[0.2em] text-gray-500 uppercase font-mono font-medium">
              Careers
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-medium tracking-tight text-[#141413] leading-[1.05]">
            Build the <br />
            <span className="text-gray-400">safeguards.</span>
          </h1>
          <p className="mt-8 text-lg text-gray-600 max-w-2xl font-normal leading-relaxed">
            Three ways to work with QuantaLabs across post-quantum training, strategic advisory, and contractual migration delivery.
          </p>
        </div>

        {/* How to Apply notice */}
        <div className="bg-white border border-[#C04A2B] p-8 mb-12 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
          <div className="relative z-10">
            <p className="text-sm font-medium text-[#141413] mb-1">
              To apply, email your resume or profile to:
            </p>
            <p className="text-xs text-gray-500 mt-1 font-normal">
              Include the role title in the subject line.
            </p>
          </div>
          <a
            href="mailto:hr@quantalabs.cc"
            className="relative z-10 inline-flex items-center gap-2 px-6 py-3 bg-[#C04A2B] text-white font-mono text-[10px] uppercase tracking-widest hover:bg-[#141413] transition-all shadow-sm shrink-0"
          >
            hr@quantalabs.cc <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Roles */}
        <div className="flex flex-col gap-6">
          {OPEN_POSITIONS.map((job) => (
            <a
              key={job.id}
              href={`mailto:hr@quantalabs.cc?subject=${encodeURIComponent(`Application: ${job.role}`)}`}
              className="group block p-6 md:p-8 bg-white border border-[#e8e6dc] hover:border-[#C04A2B] transition-colors shadow-sm relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-1 h-full bg-[#C04A2B] opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[9px] text-white bg-[#C04A2B] px-2 py-0.5 uppercase tracking-widest">
                    {job.type}
                  </span>
                  <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest border border-gray-200 px-2 py-0.5">
                    {job.department}
                  </span>
                  <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest border border-gray-200 px-2 py-0.5">
                    {job.location}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-[#C04A2B] transition-colors" />
              </div>

              <h2 className="text-2xl font-display font-medium text-[#141413] mb-4">
                {job.role}
              </h2>

              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600 leading-relaxed">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-gray-400 mb-1">
                    What we are looking for
                  </span>
                  <p>{job.lookingFor}</p>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-gray-400 mb-1">
                    What we provide
                  </span>
                  <p>{job.whatWeProvide}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
