import { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  MapPin,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Company",
  description:
    "QuantaLabs is a Quantum & AI Lab headquartered in Coimbatore, India. We build open-source quantum computing software, research quantum error correction under noisy conditions, and engineer post-quantum cryptography tooling to help organizations transition safely to quantum-resistant security.",
  alternates: { canonical: "/company" },
};

const STARTUP_PROGRAMS = [
  "NVIDIA Inception",
  "AWS Activate",
  "Google Cloud for Startups",
  "Microsoft for Startups",
  "Cloudflare Startup Program",
  "MongoDB for Startups",
  "Zoho for Startups",
];

export default function CompanyPage() {
  return (
    <div className="bg-transparent min-h-screen pt-36 pb-24 text-[#0D0F0C] font-sans selection:bg-[#4E6300] selection:text-[#0D0F0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Hero */}
        <header className="mb-14 pb-10 border-b border-[#E4E8DA] max-w-4xl">
          <div className="text-[11px] tracking-[0.2em] text-[#4E6300] uppercase font-mono font-semibold mb-4">
            About QuantaLabs
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.08] mb-6">
            Building <span className="text-[#4E6300]">Quantum Software</span> &amp; Post-Quantum Security.
          </h1>

          <p className="text-lg sm:text-xl text-[#4A4F44] leading-relaxed">
            <strong>QuantaLabs Private Limited</strong> is a Quantum &amp; AI Lab building open-source quantum computing software, researching quantum error correction under noisy conditions, and engineering post-quantum cryptography tooling to help organizations transition safely to quantum-resistant security.
          </p>
        </header>

        {/* Main Wide Article Layout + Sticky Facts Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Article Body */}
          <article className="lg:col-span-8 space-y-12 text-[#4A4F44] leading-relaxed">
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C]">
                Why Two Practices Under One Roof
              </h2>
              <p className="text-base sm:text-lg">
                Quantum computing and post-quantum security are two sides of the same engineering transition. Building reliable quantum software requires understanding how physical noise, gate compilation, and error correction constrain real hardware. Securing today&apos;s systems requires knowing how classical cryptography fails and how to migrate production infrastructure without breaking it.
              </p>
              <p className="text-base sm:text-lg">
                At QuantaLabs, we work directly on both sides: shipping verifiable software tools in Rust and Python while keeping our engineering grounded in reproducible benchmarks, open standards, and practical deployment constraints.
              </p>
            </section>

            <section className="space-y-4 pt-8 border-t border-[#E4E8DA]">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#4E6300] font-semibold">
                Practice 01
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C]">
                Quantum Computing Software &amp; Error Correction
              </h2>
              <p className="text-base sm:text-lg">
                Our first public quantum computing release is{" "}
                <a
                  href="https://github.com/quantalabss/qsynx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0D0F0C] font-medium underline decoration-[#D9F94C] decoration-2 underline-offset-4 hover:text-[#4E6300]"
                >
                  QSynx
                </a>{" "}
                (v0.1.0, Apache-2.0), an open-source fault-tolerant quantum circuit compiler written in Rust with Python bindings, OpenQASM 2.0/3.0 support, built-in equivalence verification, and a reproducible 26-circuit benchmark suite.
              </p>
              <p className="text-base sm:text-lg">
                Alongside QSynx, our ongoing{" "}
                <Link
                  href="/quantum"
                  className="text-[#0D0F0C] font-medium underline decoration-[#D9F94C] decoration-2 underline-offset-4 hover:text-[#4E6300]"
                >
                  Quantum Error Correction research
                </Link>{" "}
                focuses on decoding under noisy conditions (currently marked <strong>In research</strong>).
              </p>
            </section>

            <section className="space-y-4 pt-8 border-t border-[#E4E8DA]">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#4E6300] font-semibold">
                Practice 02
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C]">
                Post-Quantum Cryptography with QuantaCipher
              </h2>
              <p className="text-base sm:text-lg">
                On the security side, we build{" "}
                <a
                  href="https://www.quantacipher.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0D0F0C] font-medium underline decoration-[#D9F94C] decoration-2 underline-offset-4 hover:text-[#4E6300]"
                >
                  QuantaCipher
                </a>
                , a post-quantum migration platform structured around 8-layer Cryptographic Bill of Materials (CBOM) discovery, pure-Rust NIST FIPS 203/204 migration SDKs (Rust, WASM, TypeScript/JavaScript, Python, and C-ABI), continuous CI/CD posture monitoring, and a dedicated 5G Telecom PQC Suite.
              </p>
              <p className="text-base sm:text-lg">
                QuantaCipher&apos;s core SDKs are backed by 220 NIST ACVP test vectors in CI, an independent security review by{" "}
                <a
                  href="https://www.quantacipher.com/security"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0D0F0C] font-medium underline decoration-[#D9F94C] decoration-2 underline-offset-4 hover:text-[#4E6300]"
                >
                  QuantaKrypto
                </a>
                , and Indian Provisional Patent Application No. 202641110463. Explore the full architecture and live links on our{" "}
                <Link
                  href="/pqc"
                  className="text-[#0D0F0C] font-medium underline decoration-[#D9F94C] decoration-2 underline-offset-4 hover:text-[#4E6300]"
                >
                  Post-Quantum Security overview
                </Link>
                .
              </p>
            </section>

            <section className="space-y-4 pt-8 border-t border-[#E4E8DA]">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#4E6300] font-semibold">
                Practice 03
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C]">
                Developer Training &amp; Community Programs
              </h2>
              <p className="text-base sm:text-lg">
                We believe quantum computing and post-quantum migration should be accessible to working engineers and students without paywalls. Through our free certified{" "}
                <Link
                  href="/developer-program"
                  className="text-[#0D0F0C] font-medium underline decoration-[#D9F94C] decoration-2 underline-offset-4 hover:text-[#4E6300]"
                >
                  Developer Program
                </Link>
                , live virtual{" "}
                <Link
                  href="/workshops"
                  className="text-[#0D0F0C] font-medium underline decoration-[#D9F94C] decoration-2 underline-offset-4 hover:text-[#4E6300]"
                >
                  Workshops
                </Link>
                , and upcoming interactive{" "}
                <Link
                  href="/courses"
                  className="text-[#0D0F0C] font-medium underline decoration-[#D9F94C] decoration-2 underline-offset-4 hover:text-[#4E6300]"
                >
                  Courses
                </Link>{" "}
                and{" "}
                <Link
                  href="/hackathons"
                  className="text-[#0D0F0C] font-medium underline decoration-[#D9F94C] decoration-2 underline-offset-4 hover:text-[#4E6300]"
                >
                  Quantum Hackathon
                </Link>
                , teams can learn hands-on with zero vendor lock-in.
              </p>
            </section>
          </article>

          {/* Sticky Company Facts Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="bg-white rounded-3xl border border-[#E4E8DA] p-7 shadow-sm space-y-6">
              <div>
                <h3 className="font-mono text-xs text-[#0D0F0C] font-semibold uppercase tracking-widest mb-2 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#4E6300]" />
                  <span>Legal Entity</span>
                </h3>
                <p className="text-sm font-medium text-[#0D0F0C]">
                  QuantaLabs Private Limited
                </p>
                <p className="text-xs font-mono text-[#5E6457] mt-1 uppercase tracking-wider">
                  Incorporated May 2026 &bull; DPIIT DIPP273930
                </p>
              </div>

              <div className="pt-5 border-t border-[#E4E8DA]">
                <h3 className="font-mono text-xs text-[#0D0F0C] font-semibold uppercase tracking-widest mb-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#4E6300]" />
                  <span>Registered Office</span>
                </h3>
                <address className="not-italic text-sm text-[#4A4F44] leading-relaxed">
                  1st Floor, Smartspaces, 57-A, KS Ramasamy St,
                  <br />
                  Kuppakonanpudur, Coimbatore North,
                  <br />
                  Coimbatore &ndash; 641038, Tamil Nadu, India
                </address>
              </div>

              <div className="pt-5 border-t border-[#E4E8DA]">
                <h3 className="font-mono text-xs text-[#0D0F0C] font-semibold uppercase tracking-widest mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#4E6300]" />
                  <span>Startup Programs</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {STARTUP_PROGRAMS.map((program) => (
                    <span
                      key={program}
                      className="text-xs px-3 py-1 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] text-[#4A4F44]"
                    >
                      {program}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-[#E4E8DA]">
                <h3 className="font-mono text-xs text-[#0D0F0C] font-semibold uppercase tracking-widest mb-2 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#4E6300]" />
                  <span>Explore Further</span>
                </h3>
                <div className="flex flex-col gap-2.5 mt-3 text-sm">
                  <Link
                    href="/research"
                    className="inline-flex items-center justify-between text-[#0D0F0C] hover:text-[#4E6300] transition-colors"
                  >
                    <span>Applied Research &amp; Preprints</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/careers"
                    className="inline-flex items-center justify-between text-[#0D0F0C] hover:text-[#4E6300] transition-colors"
                  >
                    <span>Careers &amp; Internships</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/press-kit"
                    className="inline-flex items-center justify-between text-[#0D0F0C] hover:text-[#4E6300] transition-colors"
                  >
                    <span>Brand &amp; Press Kit</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="https://github.com/quantalabss/qsynx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between text-[#0D0F0C] hover:text-[#4E6300] transition-colors"
                  >
                    <span>QSynx on GitHub</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-[#F6F8F0] border border-[#E4E8DA] p-7">
              <h3 className="text-lg font-display font-light text-[#0D0F0C] mb-2">
                Work With Us
              </h3>
              <p className="text-sm text-[#4A4F44] mb-5 leading-relaxed">
                Reach out for PQC migration, quantum computing collaboration, or campus events.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full bg-[#0D0F0C] text-white text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#4E6300] transition-colors"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
