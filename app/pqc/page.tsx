import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import WhoWeFor from "@/components/WhoWeFor";
import ReadinessCTA from "@/components/ReadinessCTA";

export const metadata: Metadata = {
  title: "Post-Quantum Security (PQC)",
  description:
    "Layer-wise CBOM discovery, NIST FIPS 203/204 post-quantum cryptography migration, monitoring, and compliance with QuantaCipher.",
  alternates: { canonical: "/pqc" },
};

const PLATFORM_PILLARS = [
  {
    step: "01 · Discover",
    title: "8-Layer CBOM Discovery (Insight)",
    body: "Before you can replace vulnerable encryption, you need to know where it lives. QuantaCipher scans dependencies, source code, TLS and SSH configurations, certificates, keys, and binaries—and explicitly flags coverage gaps—to produce a clear Cryptographic Bill of Materials (CycloneDX) and a prioritized migration plan.",
  },
  {
    step: "02 · Migrate",
    title: "Zero-Trust Local Encryption & Signing",
    body: "Upgrade legacy RSA and ECC to NIST-standardized FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA) using our pure-Rust SDKs across TypeScript/JS, WebAssembly, Python, C, and Java. All encryption and signing executes 100% locally in your own runtime—plaintext and keys never leave your infrastructure.",
  },
  {
    step: "03 · Monitor & Comply",
    title: "Continuous CI/CD Gates & Audit Evidence",
    body: "Keep systems quantum-safe as code evolves. Automated GitHub Actions catch cryptographic regressions on pull requests, track readiness across repositories, and export audit-ready reports aligned with NIST, CNSA 2.0, India TEC, and CERT-In guidelines.",
  },
];

const TELECOM_SUITES = [
  {
    name: "QC-PQ-SUCI",
    area: "Air Interface",
    desc: "Protects subscriber identities (IMSI/SUPI) over the air using ML-KEM-768 and Hybrid Profile D without requiring SIM card replacements.",
  },
  {
    name: "QC-PQ-SBA",
    area: "Core Control Plane",
    desc: "Secures microservice-to-microservice OAuth2 authorization across 5G core functions with FIPS 204 ML-DSA-65 hybrid signatures.",
  },
  {
    name: "QC-PQ-SEPP",
    area: "Roaming Interconnect",
    desc: "Protects international N32 roaming traffic across IPX hubs using Hybrid X-Wing KEM while preserving standard IPX routing transparency.",
  },
];

export default function PqcPage() {
  return (
    <>
      <section className="pt-32 sm:pt-36 pb-16 bg-transparent text-[#0D0F0C] font-sans">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14 pb-10 border-b border-[#E4E8DA]">
            <h1 className="text-4xl sm:text-6xl font-display font-light tracking-tight text-[#0D0F0C] mb-6 leading-[1.08]">
              Post-Quantum Cryptography &amp; CBOM Discovery
            </h1>
            <p className="text-lg sm:text-xl text-[#4A4F44] leading-relaxed mb-8">
              Encrypted data captured today can be stored and decrypted later once fault-tolerant quantum computers arrive. QuantaCipher gives engineering teams a practical path from cryptographic visibility to verified post-quantum migration.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.quantacipher.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D9F94C] text-[#0D0F0C] font-mono text-xs uppercase tracking-widest font-medium hover:bg-[#0D0F0C] hover:text-[#D9F94C] transition-colors"
              >
                <span>Open QuantaCipher</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link
                href="/services/pqc-migration"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white border border-[#E4E8DA] text-[#0D0F0C] font-mono text-xs uppercase tracking-widest hover:border-[#0D0F0C] transition-colors"
              >
                <span>PQC Migration Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* 3-Stage Platform Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {PLATFORM_PILLARS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-[#E4E8DA] rounded-3xl p-8 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold mb-3">
                    {item.step}
                  </div>
                  <h2 className="text-2xl font-display font-light text-[#0D0F0C] mb-3 leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-base text-[#4A4F44] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 5G Telecom PQC Section */}
          <div className="bg-white border border-[#E4E8DA] rounded-3xl p-8 sm:p-12 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C] mb-3">
                  5G Telecom PQC Suite
                </h2>
                <p className="text-base text-[#4A4F44] leading-relaxed">
                  Pure-software post-quantum modules built for 5G Standalone core networks, subscriber identity protection, and international roaming gateways.
                </p>
              </div>
              <a
                href="https://www.quantacipher.com/products/5g"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:bg-[#D9F94C] hover:border-[#D9F94C] transition-colors shrink-0 self-start md:self-auto"
              >
                <span>Explore 5G Suite</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TELECOM_SUITES.map((suite) => (
                <div key={suite.name} className="rounded-2xl border border-[#E4E8DA] p-6">
                  <div className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold mb-1.5">
                    {suite.area}
                  </div>
                  <h3 className="text-lg font-display font-medium text-[#0D0F0C] mb-2">
                    {suite.name}
                  </h3>
                  <p className="text-sm text-[#4A4F44] leading-relaxed">
                    {suite.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <WhoWeFor />
      <ReadinessCTA />
    </>
  );
}
