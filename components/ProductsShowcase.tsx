"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Layers,
  ShieldCheck,
  Activity,
  Terminal,
  FileCode2,
  Lock,
} from "lucide-react";

type StageTab = "inventory" | "migrate" | "monitor";

const STAGES: {
  id: StageTab;
  step: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "inventory", step: "01", label: "Inventory (8-Layer Insight)", icon: Layers },
  { id: "migrate", step: "02", label: "Migrate (Core & SDKs)", icon: ShieldCheck },
  { id: "monitor", step: "03", label: "Monitor & Comply", icon: Activity },
];

const DISCOVERY_LAYERS = [
  { layer: "1. Dependencies", detail: "cdxgen (Apache-2.0) & qcbom lockfile/manifest inspection" },
  { layer: "2. Source Code", detail: "7 Tree-sitter AST grammars: C/C++, C#, Go, Java, JS/TS, Python, Rust" },
  { layer: "3. Configurations", detail: "TLS, JWT, SSH, nginx, and gateway policy files" },
  { layer: "4. Certs & Keys", detail: "X.509 certificates, PEM/DER/PKCS#12/JKS keystores" },
  { layer: "5. Compiled Binaries", detail: "ELF & PE binary cryptographic symbol inspection (qcbom)" },
  { layer: "6. Live Endpoints", detail: "TLS handshake & cipher suite posture scanning" },
  { layer: "7. Optional AI Triage", detail: "BYOK cloud or local Ollama/vLLM with secret redaction (or Off)" },
  { layer: "8. Coverage Gaps", detail: "Explicit reporting of unscanned/skipped files instead of silent misses" },
];

export default function ProductsShowcase() {
  const [activeStage, setActiveStage] = useState<StageTab>("inventory");

  return (
    <section id="products" className="py-20 sm:py-28 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl">
          <span className="text-[11px] font-mono text-[#C04A2B] uppercase tracking-widest block mb-3 font-semibold">
            Flagship Platform | 3-Stage PQC Migration
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-tight text-[#141413] mb-4 leading-[1.12]">
            Inventory, migrate, and monitor post-quantum risk.
          </h2>
          <p className="text-base sm:text-lg text-[#4a4843] font-normal leading-relaxed">
            QuantaCipher combines an 8-layer cryptographic discovery pipeline (<code className="font-mono text-sm text-[#141413]">qcbom</code> + Insight), pure-Rust NIST FIPS 203/204 SDKs, and continuous CI/CD posture tracking.
          </p>
        </div>

        {/* Flagship Product Card: QuantaCipher */}
        <div
          id="quantacipher"
          className="bg-white border border-[#e8e6dc] border-t-2 border-t-[#C04A2B] p-8 sm:p-12 flex flex-col hover:border-[#C04A2B] transition-all duration-300 shadow-sm relative overflow-hidden mb-10 scroll-mt-24"
        >
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#C04A2B] font-semibold block mb-1.5">
                All-in-One PQC Migration Platform
              </span>
              <h3 className="text-3xl sm:text-4xl font-display font-medium text-[#141413]">
                QuantaCipher
              </h3>
              <p className="text-xs font-mono text-[#55534d] mt-1">
                www.quantacipher.com
              </p>
            </div>

            <div className="flex flex-wrap gap-2 self-start">
              <span className="text-[10px] font-mono uppercase tracking-wider px-3 py-1.5 bg-[#FAF9F5] border border-[#e8e6dc] text-[#141413] font-semibold">
                220 NIST ACVP Vectors
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider px-3 py-1.5 bg-[#FAF9F5] border border-[#e8e6dc] text-[#141413] font-semibold">
                QuantaKrypto Audited
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider px-3 py-1.5 bg-[#FAF9F5] border border-[#e8e6dc] text-[#141413] font-semibold">
                Patent App. 202641110463
              </span>
            </div>
          </div>

          {/* Interactive 3-Stage Explorer */}
          <div className="border border-[#e8e6dc] bg-[#FAF9F5] mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 border-b border-[#e8e6dc] bg-white">
              {STAGES.map((stage) => {
                const Icon = stage.icon;
                const active = activeStage === stage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStage(stage.id)}
                    className={`flex items-center gap-2.5 px-5 py-4 text-left border-b sm:border-b-0 sm:border-r last:border-r-0 border-[#e8e6dc] transition-colors cursor-pointer ${
                      active
                        ? "bg-[#FAF9F5] text-[#C04A2B] border-b-2 sm:border-b-2 sm:border-b-[#C04A2B]"
                        : "text-[#4a4843] hover:text-[#141413] hover:bg-[#FAF9F5]/60"
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${active ? "text-[#C04A2B]" : "text-[#55534d]"}`} />
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest block opacity-75">
                        Stage {stage.step}
                      </span>
                      <span className="text-xs sm:text-sm font-mono font-semibold">
                        {stage.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="p-6 sm:p-8">
              {activeStage === "inventory" && (
                <div className="space-y-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#e8e6dc]">
                    <div>
                      <h4 className="text-lg font-display font-medium text-[#141413]">
                        8-Layer Discovery Pipeline (Insight &amp; Offline <code className="font-mono text-base">qcbom</code>)
                      </h4>
                      <p className="text-sm text-[#4a4843] mt-1">
                        Scan public/private GitHub &amp; GitLab repos, ZIP archives, or run air-gapped with the standalone <code className="font-mono text-xs">qcbom</code> binary.
                      </p>
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 bg-white border border-[#e8e6dc] text-[#141413] shrink-0 self-start">
                      CycloneDX 1.6 &bull; SARIF 2.1.0 &bull; PDF &bull; CSV
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {DISCOVERY_LAYERS.map((item) => (
                      <div key={item.layer} className="bg-white border border-[#e8e6dc] p-4">
                        <div className="text-xs font-mono font-semibold text-[#C04A2B] mb-1">
                          {item.layer}
                        </div>
                        <p className="text-xs text-[#4a4843] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeStage === "migrate" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white border border-[#e8e6dc] p-5">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C04A2B] font-semibold mb-2">
                        <Lock className="w-3.5 h-3.5" /> NIST Standards &amp; Hybrid
                      </div>
                      <p className="text-sm text-[#4a4843] leading-relaxed">
                        Pure-Rust FIPS 203 (<code className="font-mono text-xs text-[#141413]">ML-KEM-768/1024</code>), X-Wing (<code className="font-mono text-xs text-[#141413]">X25519 + ML-KEM-768</code>), FIPS 204 (<code className="font-mono text-xs text-[#141413]">ML-DSA-44/65/87</code>), Falcon-512, and AES-256-GCM with zero OpenSSL dependency.
                      </p>
                    </div>

                    <div className="bg-white border border-[#e8e6dc] p-5">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C04A2B] font-semibold mb-2">
                        <ShieldCheck className="w-3.5 h-3.5" /> Policy &amp; Re-Wrapping
                      </div>
                      <p className="text-sm text-[#4a4843] leading-relaxed">
                        <code className="font-mono text-xs text-[#141413]">SecurityPolicy</code> blocks downgrade attacks (<code className="font-mono text-xs text-[#141413]">minLevel</code>, <code className="font-mono text-xs text-[#141413]">rejectLegacy</code>), while <code className="font-mono text-xs text-[#141413]">rewrapSecure</code> upgrades ciphertexts in local memory without exposing plaintext.
                      </p>
                    </div>

                    <div className="bg-white border border-[#e8e6dc] p-5">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C04A2B] font-semibold mb-2">
                        <FileCode2 className="w-3.5 h-3.5" /> Multi-Language SDKs (v2.1.0)
                      </div>
                      <p className="text-sm text-[#4a4843] leading-relaxed">
                        Native packages for Rust, TypeScript/JS, WebAssembly, and Python—plus C, C++, Java, and COBOL integration via <code className="font-mono text-xs text-[#141413]">libquantacipher_core.so</code> (C-ABI) or Unix domain socket.
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#141413] text-white p-4 font-mono text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="text-gray-300">
                      <span className="text-[#C04A2B] mr-2">$</span>
                      pip install quantacipher &nbsp;&bull;&nbsp; npm i @quantalabss/quantacipher-sdk &nbsp;&bull;&nbsp; cargo add quantacipher-core
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-gray-400">
                      MIT Open-Source Core
                    </span>
                  </div>
                </div>
              )}

              {activeStage === "monitor" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white border border-[#e8e6dc] p-5">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C04A2B] font-semibold mb-2">
                      <Terminal className="w-3.5 h-3.5" /> CI/CD PR Gates
                    </div>
                    <p className="text-sm text-[#4a4843] leading-relaxed">
                      <code className="font-mono text-xs text-[#141413]">quantacipher-action</code> (Apache-2.0) blocks vulnerable cryptography regressions with <code className="font-mono text-xs text-[#141413]">--fail-on</code>, emits SARIF 2.1.0 alerts, and syncs CBOMs back to your workspace.
                    </p>
                  </div>

                  <div className="bg-white border border-[#e8e6dc] p-5">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C04A2B] font-semibold mb-2">
                      <Activity className="w-3.5 h-3.5" /> Team &amp; Repo Posture
                    </div>
                    <p className="text-sm text-[#4a4843] leading-relaxed">
                      Repository-wise management tracks readiness trends across re-scans, supports ephemeral hosted scans or air-gapped <code className="font-mono text-xs text-[#141413]">qcbom</code> runs, and anchors gateway receipts to Sigstore Rekor.
                    </p>
                  </div>

                  <div className="bg-white border border-[#e8e6dc] p-5">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C04A2B] font-semibold mb-2">
                      <ShieldCheck className="w-3.5 h-3.5" /> Regulatory Mappings
                    </div>
                    <p className="text-sm text-[#4a4843] leading-relaxed">
                      Maps findings and transition milestones to CNSA 2.0, NIST FIPS 203/204, ISO 27001 A.10, and CERT-In guidelines with exportable executive PDF evidence.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <p className="text-xs font-mono text-[#55534d] mb-6">
            Note: Implements NIST FIPS 203/204; tested against 220 NIST ACVP vectors and independently audited (SDK/WASM/Python/Rust core) by QuantaKrypto. Not CMVP/FIPS 140-3 validated and not TEC certified.
          </p>

          <div className="pt-6 border-t border-[#e8e6dc] flex flex-wrap gap-3">
            <a
              href="https://www.quantacipher.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-6 py-3 bg-[#C04A2B] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#141413] transition-colors"
            >
              <span>Open QuantaCipher</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.quantacipher.com/cbom-viewer"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-6 py-3 bg-[#141413] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#C04A2B] transition-colors"
            >
              <span>Try CBOM Viewer</span>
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
            <Link
              href="/services/pqc-migration"
              className="inline-flex items-center gap-1.5 px-6 py-3 bg-white text-[#141413] border border-[#e8e6dc] font-mono text-xs uppercase tracking-widest hover:border-[#C04A2B] transition-colors"
            >
              <span>PQC Migration</span>
            </Link>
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
