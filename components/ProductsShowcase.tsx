"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Cpu,
  FlaskConical,
  Layers,
  ShieldCheck,
  Activity,
  Terminal,
  FileCode2,
  Lock,
} from "lucide-react";

type PracticeTab = "quantum" | "pqc";
type QuantumSubTab = "qsynx" | "benchmarks" | "qec";
type PqcSubTab = "inventory" | "migrate" | "monitor";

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
  const [practice, setPractice] = useState<PracticeTab>("quantum");
  const [qTab, setQTab] = useState<QuantumSubTab>("qsynx");
  const [pqcTab, setPqcTab] = useState<PqcSubTab>("inventory");

  return (
    <section id="products" className="py-20 sm:py-28 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Top Practice Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono text-[#C04A2B] uppercase tracking-widest block mb-3 font-semibold">
              Platforms &amp; Software
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-tight text-[#141413] leading-[1.12]">
              Quantum tooling &amp; post-quantum security.
            </h2>
          </div>

          <div className="inline-flex border border-[#141413] bg-white self-start">
            <button
              type="button"
              onClick={() => setPractice("quantum")}
              className={`px-5 py-3 font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer ${
                practice === "quantum"
                  ? "bg-[#141413] text-white"
                  : "text-[#141413] hover:bg-[#FAF9F5]"
              }`}
            >
              01 · Quantum Computing
            </button>
            <button
              type="button"
              onClick={() => setPractice("pqc")}
              className={`px-5 py-3 font-mono text-xs uppercase tracking-widest border-l border-[#141413] transition-colors cursor-pointer ${
                practice === "pqc"
                  ? "bg-[#C04A2B] text-white"
                  : "text-[#141413] hover:bg-[#FAF9F5]"
              }`}
            >
              02 · QuantaCipher (PQC)
            </button>
          </div>
        </div>

        {/* 01 · QUANTUM COMPUTING */}
        {practice === "quantum" && (
          <div
            id="quantum-computing"
            className="bg-white border border-[#e8e6dc] border-t-2 border-t-[#C04A2B] shadow-sm overflow-hidden scroll-mt-24"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left 7 cols: Interactive Explorer */}
              <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-[#C04A2B] font-semibold block mb-1">
                        Practice 01 · Quantum Software &amp; Research
                      </span>
                      <h3 className="text-3xl font-display font-medium text-[#141413]">
                        Quantum Computing
                      </h3>
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-3 py-1.5 bg-[#FAF9F5] border border-[#e8e6dc] text-[#C04A2B] font-semibold">
                      Releasing soon
                    </span>
                  </div>

                  {/* Sub-tabs */}
                  <div className="flex flex-wrap border-b border-[#e8e6dc] mb-6">
                    {(
                      [
                        { id: "qsynx", label: "01 QSynx Compiler", icon: Cpu },
                        { id: "benchmarks", label: "02 Benchmarks & Limits", icon: Activity },
                        { id: "qec", label: "03 QEC Research", icon: FlaskConical },
                      ] as const
                    ).map((t) => {
                      const Icon = t.icon;
                      const active = qTab === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setQTab(t.id)}
                          className={`inline-flex items-center gap-2 px-4 py-3 text-xs font-mono uppercase tracking-wider border-b-2 transition-colors cursor-pointer ${
                            active
                              ? "border-[#C04A2B] text-[#C04A2B] font-semibold"
                              : "border-transparent text-[#55534d] hover:text-[#141413]"
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          <span>{t.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {qTab === "qsynx" && (
                    <div className="space-y-4">
                      <p className="text-base text-[#141413] font-medium">
                        QSynx: a Clifford+T circuit compiler written in Rust.
                      </p>
                      <p className="text-sm text-[#4a4843] leading-relaxed">
                        Compiles OpenQASM 2.0/3.0 circuits into logical Clifford+T with Python bindings via PyO3/maturin, Ross–Selinger <code className="font-mono text-xs text-[#141413]">rsgridsynth</code> synthesis, an exact 3-CNOT <code className="font-mono text-xs text-[#141413]">XX+YY+ZZ</code> rewrite, and commutation-aware T-depth scheduling.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                        <div className="bg-[#FAF9F5] border border-[#e8e6dc] p-3.5">
                          <div className="text-[11px] font-mono text-[#C04A2B] font-semibold">qsynx-core</div>
                          <div className="text-xs text-[#4a4843] mt-1">Typed IR, passes &amp; exact/sampled verifiers</div>
                        </div>
                        <div className="bg-[#FAF9F5] border border-[#e8e6dc] p-3.5">
                          <div className="text-[11px] font-mono text-[#C04A2B] font-semibold">qsynx-io</div>
                          <div className="text-xs text-[#4a4843] mt-1">OpenQASM 2.0/3.0 parser &amp; emitter</div>
                        </div>
                        <div className="bg-[#FAF9F5] border border-[#e8e6dc] p-3.5">
                          <div className="text-[11px] font-mono text-[#C04A2B] font-semibold">qsynx-synth</div>
                          <div className="text-xs text-[#4a4843] mt-1">Memoized &amp; Rayon-batched Clifford+T</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {qTab === "benchmarks" && (
                    <div className="space-y-4">
                      <p className="text-sm text-[#4a4843] leading-relaxed">
                        Evaluated at <code className="font-mono text-xs text-[#141413]">eps = 1e-3</code> against Qiskit, PyZX, and pytket across 26 circuits (15 benchmark, 6 held-out, 5 other-family):
                      </p>
                      <ul className="space-y-2 text-sm text-[#4a4843]">
                        <li>• <strong className="text-[#141413]">T-count:</strong> Within 10% of the best baseline on all 15 benchmark and 6 held-out circuits.</li>
                        <li>• <strong className="text-[#141413]">Verification:</strong> Exact unitary check (&le;10q) and sampled statevector check (11–20q).</li>
                        <li>• <strong className="text-[#141413]">Stated limits:</strong> Logical all-to-all only; &gt;20q unverified; Quantum Volume (~36% more T gates than Qiskit); optional tket pass for UCCSD.</li>
                      </ul>
                    </div>
                  )}

                  {qTab === "qec" && (
                    <div className="space-y-4">
                      <div className="inline-block text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 bg-[#FAF9F5] border border-[#e8e6dc] text-[#4a4843]">
                        In research
                      </div>
                      <p className="text-base text-[#141413] font-medium">
                        Quantum Error Correction (research): decoding under noisy conditions.
                      </p>
                      <p className="text-sm text-[#4a4843] leading-relaxed">
                        Investigating fault-tolerant decoding under realistic noise models. Methods and early results are kept private while active research is underway.
                      </p>
                    </div>
                  )}
                </div>

                <div className="pt-6 mt-8 border-t border-[#e8e6dc] flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#55534d]">
                    QSynx: Releasing soon (Apache-2.0)
                  </span>
                  <div className="flex gap-3">
                    <Link
                      href="/quantum"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#141413] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#C04A2B] transition-colors"
                    >
                      <span>Quantum Practice</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/tools"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 border border-[#e8e6dc] text-[#141413] font-mono text-xs uppercase tracking-widest hover:border-[#C04A2B] transition-colors"
                    >
                      <span>All Tools</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right 5 cols: Dark Technical Terminal Panel */}
              <div className="lg:col-span-5 bg-[#141413] text-white p-8 sm:p-10 flex flex-col justify-between relative">
                <div className="absolute top-0 right-0 w-1.5 h-full bg-[#C04A2B]" />
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-gray-400 mb-6">
                    <span>qsynx-cli · v0.1.0</span>
                    <span className="text-[#C04A2B]">Rust + PyO3</span>
                  </div>
                  <pre className="font-mono text-xs leading-relaxed text-gray-200 overflow-x-auto">
{`$ qsynx compile qpe_10q.qasm --eps 1e-3 \\
    -o out.qasm --report report.json

$ qsynx verify qpe_10q.qasm out.qasm --eps 1e-3
{
  "equivalent": true,
  "mode": "exact",
  "unitary_error": 1.32e-4
}`}
                  </pre>
                </div>

                <div className="pt-6 mt-8 border-t border-white/10 grid grid-cols-2 gap-4 font-mono">
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-gray-400">Workspace</div>
                    <div className="text-sm text-white mt-0.5">5 Rust Crates</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-gray-400">QEC Status</div>
                    <div className="text-sm text-[#C04A2B] mt-0.5">In research</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 02 · QUANTACIPHER (PQC) */}
        {practice === "pqc" && (
          <div
            id="quantacipher"
            className="bg-white border border-[#e8e6dc] border-t-2 border-t-[#C04A2B] p-8 sm:p-12 flex flex-col shadow-sm relative overflow-hidden scroll-mt-24"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#C04A2B] font-semibold block mb-1.5">
                  Practice 02 · All-in-One PQC Migration Platform
                </span>
                <h3 className="text-3xl sm:text-4xl font-display font-medium text-[#141413]">
                  QuantaCipher
                </h3>
                <p className="text-xs font-mono text-[#55534d] mt-1">www.quantacipher.com</p>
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

            <div className="border border-[#e8e6dc] bg-[#FAF9F5] mb-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 border-b border-[#e8e6dc] bg-white">
                {(
                  [
                    { id: "inventory", step: "01", label: "Inventory (8-Layer Insight)", icon: Layers },
                    { id: "migrate", step: "02", label: "Migrate (Core & SDKs)", icon: ShieldCheck },
                    { id: "monitor", step: "03", label: "Monitor & Comply", icon: Activity },
                  ] as const
                ).map((stage) => {
                  const Icon = stage.icon;
                  const active = pqcTab === stage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setPqcTab(stage.id)}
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
                        <span className="text-xs sm:text-sm font-mono font-semibold">{stage.label}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="p-6 sm:p-8">
                {pqcTab === "inventory" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {DISCOVERY_LAYERS.map((item) => (
                      <div key={item.layer} className="bg-white border border-[#e8e6dc] p-4">
                        <div className="text-xs font-mono font-semibold text-[#C04A2B] mb-1">
                          {item.layer}
                        </div>
                        <p className="text-xs text-[#4a4843] leading-relaxed">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                )}

                {pqcTab === "migrate" && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-white border border-[#e8e6dc] p-5">
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C04A2B] font-semibold mb-2">
                          <Lock className="w-3.5 h-3.5" /> NIST Standards &amp; Hybrid
                        </div>
                        <p className="text-sm text-[#4a4843] leading-relaxed">
                          Pure-Rust FIPS 203 (<code className="font-mono text-xs text-[#141413]">ML-KEM-768/1024</code>), X-Wing, FIPS 204 (<code className="font-mono text-xs text-[#141413]">ML-DSA-44/65/87</code>), Falcon-512, and AES-256-GCM with zero OpenSSL dependency.
                        </p>
                      </div>
                      <div className="bg-white border border-[#e8e6dc] p-5">
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C04A2B] font-semibold mb-2">
                          <ShieldCheck className="w-3.5 h-3.5" /> Policy &amp; Re-Wrapping
                        </div>
                        <p className="text-sm text-[#4a4843] leading-relaxed">
                          <code className="font-mono text-xs text-[#141413]">SecurityPolicy</code> blocks downgrade attacks while <code className="font-mono text-xs text-[#141413]">rewrapSecure</code> upgrades ciphertexts in local memory without exposing plaintext.
                        </p>
                      </div>
                      <div className="bg-white border border-[#e8e6dc] p-5">
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C04A2B] font-semibold mb-2">
                          <FileCode2 className="w-3.5 h-3.5" /> Multi-Language SDKs (v2.1.0)
                        </div>
                        <p className="text-sm text-[#4a4843] leading-relaxed">
                          Native packages for Rust, TypeScript/JS, WebAssembly, and Python—plus C, C++, Java, and COBOL via <code className="font-mono text-xs text-[#141413]">libquantacipher_core.so</code>.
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

                {pqcTab === "monitor" && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white border border-[#e8e6dc] p-5">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C04A2B] font-semibold mb-2">
                        <Terminal className="w-3.5 h-3.5" /> CI/CD PR Gates
                      </div>
                      <p className="text-sm text-[#4a4843] leading-relaxed">
                        <code className="font-mono text-xs text-[#141413]">quantacipher-action</code> (Apache-2.0) blocks vulnerable cryptography regressions with <code className="font-mono text-xs text-[#141413]">--fail-on</code> and emits SARIF 2.1.0 alerts.
                      </p>
                    </div>
                    <div className="bg-white border border-[#e8e6dc] p-5">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C04A2B] font-semibold mb-2">
                        <Activity className="w-3.5 h-3.5" /> Team &amp; Repo Posture
                      </div>
                      <p className="text-sm text-[#4a4843] leading-relaxed">
                        Tracks readiness trends across re-scans, supports air-gapped <code className="font-mono text-xs text-[#141413]">qcbom</code> runs, and anchors gateway receipts to Sigstore Rekor.
                      </p>
                    </div>
                    <div className="bg-white border border-[#e8e6dc] p-5">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C04A2B] font-semibold mb-2">
                        <ShieldCheck className="w-3.5 h-3.5" /> Regulatory Mappings
                      </div>
                      <p className="text-sm text-[#4a4843] leading-relaxed">
                        Maps findings to CNSA 2.0, NIST FIPS 203/204, ISO 27001 A.10, and CERT-In guidelines with exportable executive PDF evidence.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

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
              <Link
                href="/pqc"
                className="inline-flex items-center gap-1.5 px-6 py-3 bg-[#141413] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#C04A2B] transition-colors"
              >
                <span>PQC Practice</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="https://www.quantacipher.com/cbom-viewer"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-6 py-3 bg-white text-[#141413] border border-[#e8e6dc] font-mono text-xs uppercase tracking-widest hover:border-[#C04A2B] transition-colors"
              >
                <span>Try CBOM Viewer</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
