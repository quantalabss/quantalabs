import { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  ArrowUpRight,
  ArrowRight,
  Cpu,
  Network,
  MapPin,
  Building2,
  Award,
  Layers,
  Cloud,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Company",
  description:
    "QuantaLabs is a Quantum & AI Lab headquartered in Coimbatore, India. We build open-source quantum computing software, research quantum error correction under noisy conditions, and engineer post-quantum cryptography tooling to help organizations transition safely to quantum-resistant security.",
  alternates: { canonical: "/company" },
};

export default function CompanyPage() {
  return (
    <div className="bg-transparent min-h-screen pt-32 pb-24 text-[#0D0F0C] font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-16 pb-12 border-b border-[#E4E8DA]">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.08] mb-8">
            Quantum-Safe Security, <span className="text-[#4E6300]">AI-Defended.</span>
          </h1>

          <p className="text-lg sm:text-xl text-[#4A4F44] max-w-3xl font-normal leading-relaxed">
            <strong>QuantaLabs Private Limited</strong> is a Quantum &amp; AI Lab based in Coimbatore, India (incorporated May 2026), building <strong>QuantaCipher</strong> for layer-wise AI-CBOM discovery, NIST FIPS 203/204 post-quantum migration, drift monitoring, and compliance—alongside quantum computing software, cloud security engineering, and open developer training.
          </p>
        </div>

        {/* Core Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          <div className="p-6 bg-white rounded-2xl border border-[#E4E8DA] shadow-xs hover:border-[#0D0F0C]/25 transition-colors">
            <div className="text-xs font-mono uppercase tracking-widest text-[#5E6457] mb-2">Standards</div>
            <div className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C] mb-1">FIPS 203/204</div>
            <div className="text-xs text-[#4A4F44] font-sans">ML-KEM-1024 &amp; ML-DSA Migration</div>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-[#E4E8DA] shadow-xs hover:border-[#0D0F0C]/25 transition-colors">
            <div className="text-xs font-mono uppercase tracking-widest text-[#5E6457] mb-2">Discovery</div>
            <div className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C] mb-1">4-Layer CBOM</div>
            <div className="text-xs text-[#4A4F44] font-sans">CycloneDX 1.6 Across Code, Deps, Config &amp; Keys</div>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-[#E4E8DA] shadow-xs hover:border-[#0D0F0C]/25 transition-colors">
            <div className="text-xs font-mono uppercase tracking-widest text-[#5E6457] mb-2">Verification</div>
            <div className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C] mb-1">220 ACVP</div>
            <div className="text-xs text-[#4A4F44] font-sans">NIST Vector Tests &amp; Independent Audit</div>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-[#E4E8DA] shadow-xs hover:border-[#0D0F0C]/25 transition-colors">
            <div className="text-xs font-mono uppercase tracking-widest text-[#5E6457] mb-2">Alignment</div>
            <div className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C] mb-1">TEC &bull; NQM</div>
            <div className="text-xs text-[#4A4F44] font-sans">NIST, India TEC, NQM &amp; CERT-In Reporting</div>
          </div>
        </div>

        {/* Content Layout */}
        <div className="flex flex-col lg:flex-row gap-16 mb-24">
          {/* Sidebar Meta */}
          <div className="w-full lg:w-1/3 space-y-6">
            <div className="bg-white rounded-3xl border border-[#E4E8DA] p-8 shadow-sm space-y-8">
              <div>
                <h3 className="font-mono text-xs text-[#0D0F0C] font-semibold uppercase tracking-widest mb-2 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#4E6300]" /> Legal Entity
                </h3>
                <p className="text-sm font-medium text-[#0D0F0C]">
                  QuantaLabs Private Limited
                </p>
                <p className="text-xs font-mono text-[#5E6457] mt-1 uppercase tracking-wider">
                  Incorporated May 2026 &bull; Coimbatore, India
                </p>
              </div>

              <div>
                <h3 className="font-mono text-xs text-[#0D0F0C] font-semibold uppercase tracking-widest mb-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#4E6300]" /> Registered Office
                </h3>
                <p className="text-sm text-[#4A4F44] leading-relaxed font-sans">
                  1st Floor, Smartspaces, 57-A, KS Ramasamy St,<br />
                  Kuppakonanpudur, Coimbatore North,<br />
                  Coimbatore &ndash; 641038, Tamil Nadu, India
                </p>
              </div>

              <div>
                <h3 className="font-mono text-xs text-[#0D0F0C] font-semibold uppercase tracking-widest mb-2 flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#4E6300]" /> Recognition &amp; Memberships
                </h3>
                <div className="space-y-3 mt-3">
                  <div className="p-3.5 bg-[#F6F8F0] border border-[#E4E8DA] rounded-2xl">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#0D0F0C]">
                      <ShieldCheck className="w-4 h-4 text-[#4E6300]" />
                      DPIIT-Recognized Startup
                    </div>
                    <div className="text-xs text-[#5E6457] font-mono mt-0.5 uppercase tracking-wider">
                      Startup India &bull; NVIDIA Inception &bull; PKIC Member
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs text-[#0D0F0C] font-semibold uppercase tracking-widest mb-2">
                  Core Focus Areas
                </h3>
                <ul className="text-xs font-mono text-[#4A4F44] space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4E6300]"></span>
                    Quantum Computing &amp; QEC Research
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4E6300]"></span>
                    Layer-Wise AI-CBOM Discovery (CycloneDX 1.6)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4E6300]"></span>
                    NIST FIPS 203/204 PQC Migration
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4E6300]"></span>
                    Cloud &amp; Security Engineering (AWS, Azure, GCP, Cloudflare)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4E6300]"></span>
                    Free PQC Developer Training &amp; Workshops
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Main Article */}
          <div className="w-full lg:w-2/3">
            <article className="prose prose-gray max-w-none text-[#4A4F44] font-normal leading-relaxed text-base space-y-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C] mb-4">
                  From Cryptographic Visibility to Production Migration
                </h2>
                <p>
                  The standardization of NIST FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA), alongside national timelines from India&apos;s Department of Science &amp; Technology (DST), National Quantum Mission (NQM), and TEC, has made legacy RSA and ECC infrastructure an immediate compliance and <em>Harvest Now, Decrypt Later</em> (HNDL) risk.
                </p>
                <p className="mt-4">
                  Most teams struggle at step one: they do not know where vulnerable cryptography hides across dependencies, source code, TLS configs, and certificates—or how to migrate without breaking production systems.
                </p>
                <p className="mt-4">
                  <strong>QuantaLabs</strong> builds practical tooling and engineering workflows to take teams from raw cryptographic inventory to verified post-quantum migration and ongoing compliance.
                </p>
              </div>

              {/* 4-Step Workflow */}
              <div className="my-10 p-8 bg-white rounded-3xl border border-[#E4E8DA] shadow-sm">
                <h3 className="text-lg font-display font-medium text-[#0D0F0C] mb-6 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#4E6300]" />
                  How We Work: 4-Stage PQC Transition
                </h3>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] text-[#0D0F0C] flex items-center justify-center font-mono text-xs font-bold shrink-0">
                      01
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#0D0F0C] mb-1">Layer-Wise AI-CBOM Discovery</h4>
                      <p className="text-sm text-[#4A4F44] leading-relaxed">
                        Scan dependencies, source code, configuration policies, and certificates/keys to output a CycloneDX 1.6 Cryptographic Bill of Materials—runnable offline on your own systems.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] text-[#0D0F0C] flex items-center justify-center font-mono text-xs font-bold shrink-0">
                      02
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#0D0F0C] mb-1">Ranked Risk &amp; Migration Plan</h4>
                      <p className="text-sm text-[#4A4F44] leading-relaxed">
                        Prioritize HNDL exposure, authentication/signing paths, and transport policies with a concrete hybrid rollout plan (such as X25519 + ML-KEM-768/1024).
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] text-[#0D0F0C] flex items-center justify-center font-mono text-xs font-bold shrink-0">
                      03
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#0D0F0C] mb-1">Zero-Downtime Migration &amp; SDKs</h4>
                      <p className="text-sm text-[#4A4F44] leading-relaxed">
                        Replace RSA/ECC with pure-software ML-KEM-1024 and ML-DSA (FIPS 203/204) using QuantaCipher SDKs, canary TLS rollouts, and backward-compatible wrappers.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#D9F94C] text-[#0D0F0C] flex items-center justify-center font-mono text-xs font-bold shrink-0">
                      04
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#0D0F0C] mb-1">Drift Monitoring &amp; Audit Evidence</h4>
                      <p className="text-sm text-[#4A4F44] leading-relaxed">
                        Track PQC readiness scores across releases, catch cryptographic regressions in CI/CD, and export audit-ready reports aligned with NIST, TEC, NQM, and CERT-In.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C] mb-4">
                  Products, Engineering &amp; Programs
                </h2>

                <div className="space-y-4 mt-6">
                  <div className="p-6 bg-white border border-[#E4E8DA] hover:border-[#0D0F0C]/30 transition-colors rounded-3xl">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Cpu className="w-4 h-4 text-[#4E6300]" />
                        <h3 className="text-lg font-display font-medium text-[#0D0F0C]">
                          QuantaCipher (Flagship Platform)
                        </h3>
                      </div>
                      <span className="text-xs font-mono px-3 py-1 bg-[#F4FAD2] border border-[#D9F94C] text-[#4E6300] rounded-full">
                        quantacipher.com
                      </span>
                    </div>
                    <p className="text-sm text-[#4A4F44] mb-3">
                      All-in-one AI-CBOM discovery, FIPS 203/204 migration, drift monitoring, and compliance reporting. Tested against 220 NIST ACVP vectors and independently audited by QuantaKrypto (not CMVP-validated, not TEC certified). Member of the PKI Consortium (PKIC). Provisional patent filed 15 Sep 2026: <em>Cross-Runtime, Dual-Mode Post-Quantum Data Isolation</em> (No. 202641110463).
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
                      <Link href="https://www.quantacipher.com" target="_blank" rel="noopener noreferrer" className="text-[#4E6300] hover:underline flex items-center gap-1">
                        Platform <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link href="https://pypi.org/project/quantacipher" target="_blank" rel="noopener noreferrer" className="text-[#5E6457] hover:text-[#0D0F0C] flex items-center gap-1">
                        PyPI <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link href="https://github.com/quantalabss/quantacipher" target="_blank" rel="noopener noreferrer" className="text-[#5E6457] hover:text-[#0D0F0C] flex items-center gap-1">
                        GitHub (MIT) <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  <div className="p-6 bg-white border border-[#E4E8DA] hover:border-[#0D0F0C]/30 transition-colors rounded-3xl">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Network className="w-4 h-4 text-[#4E6300]" />
                        <h3 className="text-lg font-display font-medium text-[#0D0F0C]">
                          cbom-index &amp; Open Research
                        </h3>
                      </div>
                      <span className="text-xs font-mono px-3 py-1 bg-[#F6F8F0] border border-[#E4E8DA] text-[#4A4F44] rounded-full">
                        Open Benchmark
                      </span>
                    </div>
                    <p className="text-sm text-[#4A4F44] mb-3">
                      Open, reproducible benchmarking for CBOM cryptographic discovery tools across Python, Java, JS/TS, Go, C, and Rust, alongside technical writeups and preprints.
                    </p>
                    <Link href="/research" className="text-xs font-mono text-[#0D0F0C] hover:text-[#4E6300] inline-flex items-center gap-1">
                      Explore Research <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="p-6 bg-white border border-[#E4E8DA] hover:border-[#0D0F0C]/30 transition-colors rounded-3xl">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Cloud className="w-4 h-4 text-[#4E6300]" />
                        <h3 className="text-lg font-display font-medium text-[#0D0F0C]">
                          Cloud &amp; Security Engineering
                        </h3>
                      </div>
                      <span className="text-xs font-mono px-3 py-1 bg-[#F6F8F0] border border-[#E4E8DA] text-[#4A4F44] rounded-full">
                        cloud.quantalabs.cc
                      </span>
                    </div>
                    <p className="text-sm text-[#4A4F44] mb-3">
                      Fixed-scope production deployments, Cloudflare WAF/SSL hardening, CI/CD automation, and least-privilege IAM built inside your own AWS, Azure, or GCP accounts.
                    </p>
                    <Link href="https://cloud.quantalabs.cc" target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-[#0D0F0C] hover:text-[#4E6300] inline-flex items-center gap-1">
                      Explore Cloud Services <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="rounded-3xl border border-[#E4E8DA] bg-white p-8 sm:p-12 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C] mb-2">
              Ready to map and migrate your cryptography?
            </h3>
            <p className="text-base text-[#4A4F44] font-sans">
              Book a scoping call, enroll your team in our free PQC Developer Program, or join our 2027 Quantum Security Workshop waitlist.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-full bg-[#D9F94C] text-[#0D0F0C] font-mono text-xs uppercase tracking-widest hover:bg-[#0D0F0C] hover:text-[#D9F94C] transition-colors text-center font-medium shadow-xs"
            >
              Contact Us
            </Link>
            <Link
              href="/developer-program"
              className="px-6 py-3.5 rounded-full bg-white text-[#0D0F0C] border border-[#E4E8DA] font-mono text-xs uppercase tracking-widest hover:border-[#0D0F0C] transition-colors text-center font-medium"
            >
              Free Dev Program
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
