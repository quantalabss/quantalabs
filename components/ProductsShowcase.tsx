"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Search,
  ShieldCheck,
  Activity,
  FileCheck2,
  Sparkles,
  AlertTriangle,
  Layers,
} from "lucide-react";

type DashboardTab = "cbom" | "migrate" | "monitor" | "comply";

const TABS: {
  id: DashboardTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "cbom", label: "Layer-Wise AI-CBOM", icon: Layers },
  { id: "migrate", label: "Migrate", icon: ShieldCheck },
  { id: "monitor", label: "Monitor", icon: Activity },
  { id: "comply", label: "Comply", icon: FileCheck2 },
];

const CBOM_LAYERS = [
  {
    layer: "1. Dependencies",
    scope: "package.json, requirements.txt, Cargo.toml",
    findings: "12 libraries (jsonwebtoken, openssl-sys)",
    risk: "High (HNDL)",
  },
  {
    layer: "2. Source Code",
    scope: "auth/jwt-signer.ts, crypto/kex.py",
    findings: "9 call sites (RSA-2048, ECDSA P-256)",
    risk: "High (Auth / Sign)",
  },
  {
    layer: "3. Configuration",
    scope: "gateway/tls-config.yml, nginx.conf",
    findings: "7 policies (TLS 1.2, ECDHE-RSA)",
    risk: "Medium (Transport)",
  },
  {
    layer: "4. Certificates & Keys",
    scope: "certs/*.pem, KMS / HSM references",
    findings: "6 keys (X.509 RSA-2048, 2027 expiry)",
    risk: "High (Identity)",
  },
];

export default function ProductsShowcase() {
  const [activeTab, setActiveTab] = useState<DashboardTab>("cbom");

  return (
    <section id="products" className="py-20 sm:py-28 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl">
          <span className="text-[11px] font-mono text-[#C04A2B] uppercase tracking-widest block mb-3 font-semibold">
            Flagship Platform | Layer-Wise AI-CBOM &amp; PQC Migration
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-tight text-[#141413] mb-4 leading-[1.12]">
            Start with a layer-wise CBOM. Migrate to PQC with confidence.
          </h2>
          <p className="text-base sm:text-lg text-gray-600 font-normal leading-relaxed">
            Before migrating, teams need to know where vulnerable cryptography hides. QuantaCipher uses AI to produce a categorized, layer-wise Cryptographic Bill of Materials (CBOM), then guides migration, monitoring, and compliance.
          </p>
        </div>

        {/* Flagship Product Card: QuantaCipher */}
        <div
          id="quantacipher"
          className="bg-white border border-[#e8e6dc] p-8 sm:p-12 flex flex-col hover:border-[#C04A2B] transition-all duration-300 shadow-sm relative overflow-hidden mb-10 scroll-mt-24"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#C04A2B]" />

          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#C04A2B] font-semibold block mb-1.5">
                All-in-One PQC Migration Platform
              </span>
              <h3 className="text-3xl sm:text-4xl font-display font-medium text-[#141413]">
                QuantaCipher
              </h3>
              <p className="text-xs font-mono text-gray-500 mt-1">
                www.quantacipher.com
              </p>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider px-3 py-1 bg-[#FAF9F5] border border-[#e8e6dc] text-[#141413] font-semibold self-start">
              Tested vs NIST ACVP | Audited
            </span>
          </div>

          <p className="text-base sm:text-lg text-[#141413] font-medium leading-relaxed mb-6 max-w-3xl">
            Produces a categorized, layer-wise AI-CBOM across dependencies, source code, configs, and keys, then helps you replace RSA/ECC with NIST FIPS 203/204, monitor drift, and report compliance.
          </p>

          {/* Warm-paper Install Strip */}
          <div className="bg-[#FAF8F3] border border-[#E5E0D4] px-5 py-3.5 font-mono text-xs text-[#141413] mb-8 flex flex-wrap items-center justify-between gap-2 max-w-2xl">
            <span>
              <span className="text-[#C04A2B] mr-2 font-bold">$</span>pip install quantacipher
            </span>
            <span className="text-[11px] text-[#706960]">
              npm i @quantalabss/quantacipher-sdk
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-sm text-gray-600 leading-relaxed mb-8">
            <div className="flex items-start gap-3">
              <Check className="w-4 h-4 text-[#C04A2B] shrink-0 mt-1" />
              <span>
                <strong className="text-[#141413] font-medium">Layer-Wise CBOM:</strong>{" "}
                AI-assisted CycloneDX 1.6 inventory across 4 architectural layers.
              </span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-4 h-4 text-[#C04A2B] shrink-0 mt-1" />
              <span>
                <strong className="text-[#141413] font-medium">Migrate:</strong>{" "}
                Ranked risk plan and pure-software ML-KEM-1024 &amp; ML-DSA (FIPS 203/204).
              </span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-4 h-4 text-[#C04A2B] shrink-0 mt-1" />
              <span>
                <strong className="text-[#141413] font-medium">Monitor:</strong>{" "}
                Track PQC readiness score and cryptographic drift across releases.
              </span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-4 h-4 text-[#C04A2B] shrink-0 mt-1" />
              <span>
                <strong className="text-[#141413] font-medium">Comply:</strong>{" "}
                Export audit-ready evidence aligned with India&apos;s TEC, NQM, CERT-In, and NIST.
              </span>
            </div>
          </div>

          {/* Clean Horizontal 4-Tab Showcase Window (no black, no awkward sidebar) */}
          <div
            id="dashboard-preview"
            className="border border-[#E5E0D4] bg-[#FAF8F3] mb-8 scroll-mt-24"
          >
            {/* Header Bar with Horizontal Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5 border-b border-[#E5E0D4] bg-[#F5F2EB]">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C04A2B]" />
                <span className="text-xs font-mono text-[#141413] font-medium">
                  QuantaCipher | Sample Telecom Project
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                        active
                          ? "bg-[#C04A2B] text-white"
                          : "bg-white text-[#5C564F] border border-[#E5E0D4] hover:border-[#C04A2B]"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tab Content */}
            <div className="p-5 sm:p-8">
              {activeTab === "cbom" && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#C04A2B] font-semibold">
                        <Sparkles className="w-3.5 h-3.5" /> Categorized 4-Layer AI-CBOM
                      </span>
                      <h4 className="text-lg font-display font-medium text-[#141413] mt-1">
                        34 cryptographic assets categorized by layer &amp; migration priority
                      </h4>
                    </div>
                    <div className="text-xs font-mono bg-white border border-[#E5E0D4] px-3 py-1.5 text-[#141413]">
                      Baseline Score: <strong className="text-[#C04A2B]">42 / 100</strong>
                    </div>
                  </div>

                  <div className="overflow-x-auto bg-white border border-[#E5E0D4]">
                    <table className="w-full text-left text-xs font-mono">
                      <thead className="bg-[#F5F2EB] text-[#5C564F] uppercase tracking-wider border-b border-[#E5E0D4]">
                        <tr>
                          <th className="px-4 py-2.5">Layer</th>
                          <th className="px-4 py-2.5">Scanned Scope</th>
                          <th className="px-4 py-2.5">Detected Cryptography</th>
                          <th className="px-4 py-2.5">Priority</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E0D4] text-[#141413]">
                        {CBOM_LAYERS.map((row) => (
                          <tr key={row.layer}>
                            <td className="px-4 py-3 font-semibold text-[#141413]">{row.layer}</td>
                            <td className="px-4 py-3 text-[#5C564F]">{row.scope}</td>
                            <td className="px-4 py-3">{row.findings}</td>
                            <td className="px-4 py-3 text-[#C04A2B] font-semibold">{row.risk}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === "migrate" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                  <div className="space-y-3">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#C04A2B] font-semibold block">
                      Prioritized Migration Plan
                    </span>
                    <h4 className="text-lg font-display font-medium text-[#141413]">
                      Replace RSA/ECC key exchange with FIPS 203 ML-KEM-1024
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Once your layer-wise CBOM is ready, QuantaCipher ranks Harvest-Now-Decrypt-Later exposure first and provides drop-in SDKs for Python, Node.js, and Rust.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-mono">
                      <span className="px-2.5 py-1 bg-white border border-[#E5E0D4]">ML-KEM-1024 (FIPS 203)</span>
                      <span className="px-2.5 py-1 bg-white border border-[#E5E0D4]">ML-DSA-65 (FIPS 204)</span>
                      <span className="px-2.5 py-1 bg-white border border-[#E5E0D4]">220 ACVP Vectors</span>
                    </div>
                  </div>
                  <div className="bg-white border border-[#E5E0D4] text-[#141413] p-4 font-mono text-xs overflow-x-auto leading-relaxed">
                    <div className="text-[#706960] mb-2">// Drop-in post-quantum encapsulation</div>
                    <div>
                      <span className="text-[#C04A2B] font-semibold">import</span>{" "}
                      {"{ QuantaCipher }"}{" "}
                      <span className="text-[#C04A2B] font-semibold">from</span>{" "}
                      &quot;@quantalabss/quantacipher-sdk&quot;;
                    </div>
                    <div className="mt-1">const qc = new QuantaCipher({"{ apiKey: process.env.QC_KEY }"});</div>
                    <div className="mt-1">const sealed = await qc.encrypt(payload, {"{ algorithm: \"ML-KEM-1024\" }"});</div>
                  </div>
                </div>
              )}

              {activeTab === "monitor" && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-[#C04A2B] font-semibold block">
                        Continuous Cryptographic Posture
                      </span>
                      <h4 className="text-lg font-display font-medium text-[#141413] mt-1">
                        PQC Readiness Trend &amp; Drift Detection
                      </h4>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#141413] bg-white border border-[#E5E0D4] px-3 py-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-[#C04A2B]" /> 1 new RSA dependency flagged in PR #142
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-white border border-[#E5E0D4] p-4">
                      <div className="text-[11px] font-mono text-gray-500 uppercase">Week 1</div>
                      <div className="text-2xl font-display text-[#141413] mt-1">42%</div>
                      <div className="text-[11px] text-gray-500 mt-1">Baseline CBOM</div>
                    </div>
                    <div className="bg-white border border-[#E5E0D4] p-4">
                      <div className="text-[11px] font-mono text-gray-500 uppercase">Week 3</div>
                      <div className="text-2xl font-display text-[#141413] mt-1">64%</div>
                      <div className="text-[11px] text-gray-500 mt-1">Gateway ML-KEM</div>
                    </div>
                    <div className="bg-white border border-[#E5E0D4] p-4">
                      <div className="text-[11px] font-mono text-gray-500 uppercase">Week 6</div>
                      <div className="text-2xl font-display text-[#141413] mt-1">81%</div>
                      <div className="text-[11px] text-gray-500 mt-1">Auth ML-DSA</div>
                    </div>
                    <div className="bg-white border border-[#C04A2B] p-4">
                      <div className="text-[11px] font-mono text-[#C04A2B] uppercase">Current</div>
                      <div className="text-2xl font-display text-[#047857] mt-1">94%</div>
                      <div className="text-[11px] text-gray-500 mt-1">Audit Ready</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "comply" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="bg-white border border-[#E5E0D4] p-5">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#C04A2B] font-semibold">
                      India TEC &amp; NQM
                    </div>
                    <div className="text-base font-medium text-[#141413] mt-2">
                      Telecom &amp; Critical Infra Alignment
                    </div>
                    <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                      Maps cryptographic inventory and hybrid PQC transition milestones to India&apos;s TEC and NQM guidance.
                    </p>
                  </div>
                  <div className="bg-white border border-[#E5E0D4] p-5">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#C04A2B] font-semibold">
                      CycloneDX 1.6 CBOM
                    </div>
                    <div className="text-base font-medium text-[#141413] mt-2">
                      Machine-Readable Evidence
                    </div>
                    <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                      Export signed CycloneDX 1.6 JSON and executive PDF reports for internal security reviews and regulators.
                    </p>
                  </div>
                  <div className="bg-white border border-[#E5E0D4] p-5">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#C04A2B] font-semibold">
                      NIST FIPS 203 / 204
                    </div>
                    <div className="text-base font-medium text-[#141413] mt-2">
                      Standards-Based Primitives
                    </div>
                    <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                      Tested against 220 NIST ACVP vectors and independently audited by QuantaKrypto.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <p className="text-xs font-mono text-gray-400 mb-8">
            Note: Implements FIPS 203/204; tested against NIST ACVP vectors and independently audited. Not CMVP-validated and not TEC certified.
          </p>

          <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-3">
              <Link
                href="https://www.quantacipher.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-6 py-3 bg-[#C04A2B] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#A63D21] transition-colors"
              >
                <span>Open QuantaCipher</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/services/pqc-migration"
                className="inline-flex items-center gap-1.5 px-6 py-3 bg-white text-[#141413] border border-gray-200 font-mono text-xs uppercase tracking-widest hover:border-[#C04A2B] transition-colors"
              >
                <span>PQC Migration</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Open Benchmark & Cloud Practice */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-[#e8e6dc] border-t-2 border-t-[#C04A2B] p-8 sm:p-10 flex flex-col justify-between hover:border-[#C04A2B] transition-all shadow-sm">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#C04A2B] font-semibold block mb-2">
                Open Benchmark &amp; Tool Index
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-medium text-[#141413] mb-1">
                cbom-index
              </h3>
              <p className="text-xs font-mono text-[#55534d] mb-4">
                quantalabss.github.io/cbom-index
              </p>
              <p className="text-sm sm:text-base text-[#4a4843] leading-relaxed mb-8">
                Our open, reproducible benchmark for CBOM cryptographic discovery tools—testing precision, recall, and determinism across Python, Java, JS/TS, Go, C, and Rust on public and blind suites.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-6 border-t border-[#e8e6dc]">
              <a
                href="https://quantalabss.github.io/cbom-index/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-6 py-3 bg-[#141413] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#C04A2B] transition-colors"
              >
                <span>View Benchmark</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.quantacipher.com/case-studies"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-6 py-3 bg-white text-[#141413] border border-[#141413] font-mono text-xs uppercase tracking-widest hover:bg-[#141413] hover:text-white transition-colors"
              >
                <span>Case Studies</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="bg-white border border-[#e8e6dc] border-t-2 border-t-[#C04A2B] p-8 sm:p-10 flex flex-col justify-between hover:border-[#C04A2B] transition-all shadow-sm">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#C04A2B] font-semibold block mb-2">
                Cloud &amp; Security Engineering
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-medium text-[#141413] mb-1">
                Cloud &amp; Security
              </h3>
              <p className="text-xs font-mono text-[#55534d] mb-4">
                cloud.quantalabs.cc
              </p>
              <p className="text-sm sm:text-base text-[#4a4843] leading-relaxed mb-8">
                Fixed-scope production deployments, Cloudflare WAF/SSL hardening, CI/CD automation, and least-privilege IAM—built directly inside your own AWS, Azure, or GCP accounts.
              </p>
            </div>
            <div className="pt-6 border-t border-[#e8e6dc]">
              <a
                href="https://cloud.quantalabs.cc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-6 py-3 bg-[#C04A2B] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#141413] transition-colors"
              >
                <span>Explore Cloud Services</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
