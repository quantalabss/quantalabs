import type { Metadata } from "next";
import {
  ShieldCheck,
  ArrowUpRight,
  Search,
  Cpu,
  Lock,
  Network,
  Terminal,
  FileCode,
  ExternalLink,
  CheckCircle2,
  Layers,
  ArrowRight,
  Radio,
} from "lucide-react";
import Link from "next/link";

const ogImage = "/seo/image.png";

export const metadata: Metadata = {
  title: "Engineering Services | Post-Quantum Migration & Cryptographic Security",
  description:
    "QuantaLabs delivers mission-critical cryptographic engineering across two specialized practices: turnkey Post-Quantum Cryptography migration powered by QuantaCipher, and mathematical protocol assurance through NULLBYTE.",
  alternates: {
    canonical: "https://quantalabs.cc/services",
  },
  openGraph: {
    title: "Engineering Services | Post-Quantum Migration & Cryptographic Security | QuantaLabs",
    description:
      "Turnkey PQC migrations via QuantaCipher and mathematical protocol assurance audits by NULLBYTE.",
    url: "https://quantalabs.cc/services",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "QuantaLabs Engineering Services | PQC Migration & NULLBYTE Security",
      },
    ],
  },
};

export default function ServicesPage() {
  return (
    <div className="pt-24 min-h-screen pb-32 bg-[#FAF9F5] text-[#141413] font-sans selection:bg-[#C04A2B] selection:text-white">
      {/* ── PAGE HERO ──────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 text-center pt-12 md:pt-20 relative border-b border-[#E5E0D4] pb-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#E5E0D4] rounded-full mb-6 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#C04A2B]"></span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-600">
              Institutional Capabilities &amp; R&amp;D
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-medium tracking-tight text-[#141413] mb-8 leading-[1.05]">
            Engineering Sovereign <br />
            <span className="text-gray-500 italic font-serif">Cryptographic Infrastructure.</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 font-normal leading-relaxed max-w-3xl mx-auto mb-10">
            QuantaLabs provides enterprise-grade protocol engineering and security verification across two dedicated pillars: turnkey <strong className="text-black font-semibold">Post-Quantum Cryptography (PQC) Migration</strong> powered by <strong className="text-black font-semibold">QuantaCipher</strong>, and elite mathematical security audits through <strong className="text-black font-semibold">NULLBYTE</strong>.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/services/pqc-migration"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest px-6 py-3.5 bg-[#C04A2B] text-white hover:bg-[#141413] transition-all shadow-sm"
            >
              <Lock className="w-3.5 h-3.5" /> PQC Migration (QuantaCipher)
            </Link>
            <Link
              href="/services/nullbyte"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest px-6 py-3.5 bg-white border border-[#141413] text-[#141413] hover:bg-[#141413] hover:text-white transition-all shadow-xs"
            >
              <ShieldCheck className="w-3.5 h-3.5" /> NULLBYTE Security (nullbyte.xyz)
            </Link>
          </div>
        </div>
      </section>

      {/* ── THE TWO FLAGSHIP SERVICES ──────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-mono text-[#C04A2B] uppercase tracking-widest block mb-3 font-semibold">
            Our Two Flagship Practices
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight text-black">
            Turnkey Migration &amp; Mathematical Assurance
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* SERVICE 1: PQC MIGRATION */}
          <div id="pqc-migrations" className="bg-white border border-[#C04A2B] p-8 md:p-12 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all scroll-mt-28">
            <div className="absolute top-0 right-0 w-2 h-full bg-[#C04A2B]"></div>

            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 bg-[#FAF9F5] border border-[#E5E0D4] text-[#C04A2B] font-semibold">
                  Service 01 &bull; QuantaCipher Platform
                </span>
                <span className="text-xs font-mono text-gray-400">quantacipher.com</span>
              </div>

              <h3 className="text-3xl font-display font-medium text-black mb-4">
                Post-Quantum Cryptography Migration
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed font-normal mb-8">
                End-to-end modernization of enterprise infrastructure from vulnerable RSA and ECDSA to NIST FIPS 203/204 lattice standards. Powered directly by the <strong className="text-black font-semibold">QuantaCipher</strong> engine, our migrations execute with zero downtime and zero unencrypted disk I/O.
              </p>

              <div className="space-y-3.5 mb-8">
                <div className="p-4 bg-[#FAF9F5] border border-[#E5E0D4]">
                  <h4 className="text-xs font-mono uppercase text-black font-semibold mb-1 flex items-center gap-2">
                    <Search className="w-3.5 h-3.5 text-[#C04A2B]" /> CycloneDX 1.6 CBOM Discovery
                  </h4>
                  <p className="text-xs text-gray-600">
                    Automated code &amp; container scans mapping all hardcoded cryptographic primitives with CNSA 2.0 countdown timers.
                  </p>
                </div>

                <div className="p-4 bg-[#FAF9F5] border border-[#E5E0D4]">
                  <h4 className="text-xs font-mono uppercase text-black font-semibold mb-1 flex items-center gap-2">
                    <Cpu className="w-3.5 h-3.5 text-[#C04A2B]" /> Microsecond Rust &amp; WASM Engine
                  </h4>
                  <p className="text-xs text-gray-600">
                    Zero C-FFI runtime benchmarking at 132 µs encrypt / 152 µs decrypt with strictly zeroized in-memory re-wrapping.
                  </p>
                </div>

                <div className="p-4 bg-[#FAF9F5] border border-[#E5E0D4]">
                  <h4 className="text-xs font-mono uppercase text-black font-semibold mb-1 flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C04A2B]" /> Sigstore Rekor Verifiable Anchoring
                  </h4>
                  <p className="text-xs text-gray-600">
                    Every key rotation and re-encryption step is anchored to an immutable transparency ledger for mathematical audit proof.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E5E0D4] flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/services/pqc-migration"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C04A2B] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#141413] transition-colors"
              >
                <span>Full PQC Migration Details</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://quantacipher.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3.5 text-xs font-mono uppercase tracking-widest text-gray-600 hover:text-black transition-colors"
              >
                <span>QuantaCipher.com</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* SERVICE 2: NULLBYTE SECURITY */}
          <div id="nullbyte" className="bg-white border border-[#141413] p-8 md:p-12 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all scroll-mt-28">
            <div className="absolute top-0 right-0 w-2 h-full bg-[#141413]"></div>

            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 bg-[#FAF9F5] border border-[#E5E0D4] text-black font-semibold">
                  Service 02 &bull; NULLBYTE Cryptographic Security Firm
                </span>
                <span className="text-xs font-mono text-gray-400">nullbyte.xyz</span>
              </div>

              <h3 className="text-3xl font-display font-medium text-black mb-4">
                NULLBYTE Cryptographic Security
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed font-normal mb-8">
                Elite mathematical verification, Layer-1 consensus auditing, and adversary emulation for mission-critical protocols. Backed by our provenance engineering <strong className="text-black font-semibold">QuantaChain</strong> and <strong className="text-black font-semibold">QuantaCipher</strong>.
              </p>

              <div className="space-y-3.5 mb-8">
                <div className="p-4 bg-[#FAF9F5] border border-[#E5E0D4]">
                  <h4 className="text-xs font-mono uppercase text-black font-semibold mb-1 flex items-center gap-2">
                    <Network className="w-3.5 h-3.5 text-black" /> Consensus &amp; Distributed State Machines
                  </h4>
                  <p className="text-xs text-gray-600">
                    Formal modeling of 33% and 51% Byzantine validator collusion, liveness halts, and rollback resistance.
                  </p>
                </div>

                <div className="p-4 bg-[#FAF9F5] border border-[#E5E0D4]">
                  <h4 className="text-xs font-mono uppercase text-black font-semibold mb-1 flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-black" /> PQC Transition of Blockchain &amp; Consensus
                  </h4>
                  <p className="text-xs text-gray-600">
                    Hardening wire formats, P2P gossip message fragmentation, block gas limits, and mempools under massive lattice keys.
                  </p>
                </div>

                <div className="p-4 bg-[#FAF9F5] border border-[#E5E0D4]">
                  <h4 className="text-xs font-mono uppercase text-black font-semibold mb-1 flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5 text-black" /> Adversary Emulation &amp; Weaponized PoCs
                  </h4>
                  <p className="text-xs text-gray-600">
                    Symbolic bytecode execution, ISO 20022 clearing race conditions, and reproducible exploit scripts.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E5E0D4] flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/services/nullbyte"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-black text-white font-mono text-xs uppercase tracking-widest hover:bg-[#C04A2B] transition-colors"
              >
                <span>Full NULLBYTE Audit Details</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://nullbyte.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3.5 text-xs font-mono uppercase tracking-widest text-gray-600 hover:text-black transition-colors"
              >
                <span>nullbyte.xyz</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SPECIALIZED PRACTICE: 5G TELECOM POST-QUANTUM SUITE ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="bg-white border border-[#E5E0D4] p-8 md:p-12 shadow-sm relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FAF9F5] border border-[#E5E0D4] rounded-full mb-3 shadow-xs">
                <Radio className="w-3.5 h-3.5 text-[#C04A2B]" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-gray-600">
                  Specialized Telecom Infrastructure
                </span>
                <span className="text-[10px] font-mono text-[#C04A2B] font-semibold border-l border-[#E5E0D4] pl-2">
                  3GPP Rel 18/19 &bull; TEC 910028
                </span>
              </div>
              <h3 className="text-3xl font-display font-medium text-black">
                4 Dedicated Modules for 5G Carrier Networks
              </h3>
            </div>
            <a
              href="https://quantacipher.com/products/5g"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#C04A2B] hover:text-black font-semibold transition-colors shrink-0"
            >
              <span>Explore 5G Suite on QuantaCipher</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#FAF9F5] border border-[#E5E0D4] p-6 flex flex-col justify-between">
              <div>
                <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 bg-white border border-[#E5E0D4] text-gray-700 rounded-full inline-block mb-3">
                  Product 1 &bull; 3GPP Annex C
                </span>
                <div className="text-[10px] font-mono text-gray-400 mb-1">TEC 910028 &sect;6.4</div>
                <h4 className="text-base font-display font-medium text-black mb-1">QC-PQ-SUCI</h4>
                <div className="text-xs font-mono text-[#C04A2B] font-semibold mb-3">Identity Concealment</div>
                <p className="text-xs text-gray-600 leading-relaxed font-normal mb-4">
                  Over-the-air subscriber IMSI/SUPI privacy using Profile C (ML-KEM-768) and Profile D (Hybrid ML-KEM-768 + X25519) to prevent stingray intercept.
                </p>
              </div>
              <div className="bg-[#141413] p-2.5 rounded font-mono text-[9px] text-amber-400 break-all">
                suci-0-404-45-0000-4-1-[EncOutput]
              </div>
            </div>

            <div className="bg-[#FAF9F5] border border-[#E5E0D4] p-6 flex flex-col justify-between">
              <div>
                <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 bg-white border border-[#E5E0D4] text-gray-700 rounded-full inline-block mb-3">
                  Product 2 &bull; SBA Gateway
                </span>
                <div className="text-[10px] font-mono text-gray-400 mb-1">3GPP TS 33.501 &sect;6.3.1</div>
                <h4 className="text-base font-display font-medium text-black mb-1">QC-PQ-SBA</h4>
                <div className="text-xs font-mono text-[#C04A2B] font-semibold mb-3">OAuth2 Token Gateway</div>
                <p className="text-xs text-gray-600 leading-relaxed font-normal mb-4">
                  Inter-NF service authorization (AMF, UDM, AUSF, SMF) via Post-Quantum JSON Web Tokens (PQ-JWT) signed with FIPS 204 ML-DSA-65.
                </p>
              </div>
              <div className="bg-[#141413] p-2.5 rounded font-mono text-[9px] text-cyan-400 break-all">
                RFC 7515 Compact PQ-JWT (~4.4 KB)
              </div>
            </div>

            <div className="bg-[#FAF9F5] border border-[#E5E0D4] p-6 flex flex-col justify-between">
              <div>
                <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 bg-white border border-[#E5E0D4] text-gray-700 rounded-full inline-block mb-3">
                  Product 3 &bull; SEPP Roaming
                </span>
                <div className="text-[10px] font-mono text-gray-400 mb-1">3GPP TS 33.501 &sect;5.9.3</div>
                <h4 className="text-base font-display font-medium text-black mb-1">QC-PQ-SEPP</h4>
                <div className="text-xs font-mono text-[#C04A2B] font-semibold mb-3">N32 PRINS Roaming</div>
                <p className="text-xs text-gray-600 leading-relaxed font-normal mb-4">
                  Bilateral quantum-safe design securing inter-carrier N32-f roaming interconnects across intermediate IPX hubs using Hybrid X-Wing and AES-256-GCM.
                </p>
              </div>
              <div className="bg-[#141413] p-2.5 rounded font-mono text-[9px] text-pink-400 break-all">
                RFC 7516 Post-Quantum JWE
              </div>
            </div>

            <div className="bg-[#FAF9F5] border border-[#E5E0D4] p-6 flex flex-col justify-between">
              <div>
                <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 bg-white border border-[#E5E0D4] text-gray-700 rounded-full inline-block mb-3">
                  Product 4 &bull; Telecom-CBOM
                </span>
                <div className="text-[10px] font-mono text-gray-400 mb-1">TEC 910018:2025 &sect;&sect;2.6 &amp; 4.1.2</div>
                <h4 className="text-base font-display font-medium text-black mb-1">QC-PQ-CBOM</h4>
                <div className="text-xs font-mono text-[#C04A2B] font-semibold mb-3">Readiness Analyzer</div>
                <p className="text-xs text-gray-600 leading-relaxed font-normal mb-4">
                  Automated Cryptographic Bill of Materials (CBOM) per CycloneDX 1.6 and quantum readiness assessments against TEC and GSMA FS.37 baselines.
                </p>
              </div>
              <div className="bg-[#141413] p-2.5 rounded font-mono text-[9px] text-emerald-400 break-all">
                urn:uuid:6b7a5e31-8f4d-4b82...
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMPARATIVE CAPABILITY MATRIX ──────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 py-16 border-y border-[#E5E0D4]">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-2">
            Practice Overview
          </span>
          <h3 className="text-2xl sm:text-3xl font-display font-medium text-black">
            Capabilities Matrix
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-[#E5E0D4] bg-white text-left font-sans text-xs">
            <thead>
              <tr className="bg-[#FAF9F5] border-b border-[#E5E0D4]">
                <th className="p-4 font-mono uppercase text-gray-500 tracking-wider">Dimension</th>
                <th className="p-4 font-mono uppercase text-[#C04A2B] tracking-wider">PQC Migration (QuantaCipher)</th>
                <th className="p-4 font-mono uppercase text-black tracking-wider">NULLBYTE Assurance (nullbyte.xyz)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D4] text-gray-700">
              <tr>
                <td className="p-4 font-semibold text-black">Primary Objective</td>
                <td className="p-4">Turnkey migration of algorithms &amp; ciphertexts to NIST FIPS 203/204</td>
                <td className="p-4">Mathematical security auditing, invariant proofs &amp; exploit reproduction</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-black">Core Engine / Tooling</td>
                <td className="p-4">QuantaCipher pure Rust/WASM runtime, CycloneDX CBOM scanner</td>
                <td className="p-4">Custom symbolic execution, Lean/Coq theorem provers, Rust fuzzers</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-black">Target Systems</td>
                <td className="p-4">Enterprise databases, cloud storage, API gateways, TLS endpoints</td>
                <td className="p-4">L1/L2 consensus networks, bridges, ZK circuits, payment rails</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-black">Deliverables</td>
                <td className="p-4">CycloneDX 1.6 CBOM, zeroized re-wrapped data, Rekor ledger receipts</td>
                <td className="p-4">Mathematical invariance proofs, weaponized PoC harnesses, audit reports</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-black">Live Platform</td>
                <td className="p-4">
                  <a href="https://quantacipher.com" target="_blank" rel="noopener noreferrer" className="text-[#C04A2B] hover:underline font-mono">
                    quantacipher.com &nearr;
                  </a>
                </td>
                <td className="p-4">
                  <a href="https://nullbyte.xyz" target="_blank" rel="noopener noreferrer" className="text-black hover:underline font-mono">
                    nullbyte.xyz &nearr;
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ── ENGAGEMENT METHODOLOGY ─────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-2">
            Institutional Workflow
          </span>
          <h3 className="text-3xl font-display font-medium text-black">
            How We Engage
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            {
              step: "01",
              title: "Technical Consultation",
              desc: "Deep technical scoping session to understand protocol architecture, threat surface, and compliance timeline.",
            },
            {
              step: "02",
              title: "Architecture & Scoping",
              desc: "Our senior cryptographers produce a detailed specification, fixed-price milestone plan, and deliverables dossier.",
            },
            {
              step: "03",
              title: "Execution & Verification",
              desc: "We execute end-to-end — running automated scans, formal proofs, in-memory migration, and exploit test suites.",
            },
            {
              step: "04",
              title: "Ledger Proof & Delivery",
              desc: "Full knowledge transfer, public transparency ledger anchoring, and comprehensive engineering remediation.",
            },
          ].map((item, idx) => (
            <div key={idx} className="bg-white border border-[#E5E0D4] p-8 shadow-xs relative">
              <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block mb-4 font-semibold">
                PHASE {item.step}
              </span>
              <h4 className="text-lg font-display font-medium text-black mb-2">{item.title}</h4>
              <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL GLOBAL CTA ────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-white border border-[#C04A2B] p-12 md:p-20 text-center relative overflow-hidden shadow-sm">
          <div className="absolute top-0 right-0 w-2 h-full bg-[#C04A2B]"></div>
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-4">
            Institutional Cryptographic Engineering
          </span>
          <h3 className="text-3xl md:text-5xl font-display font-medium text-black mb-6 tracking-tight">
            Ready to secure your sovereign infrastructure?
          </h3>
          <p className="text-base text-gray-600 leading-relaxed max-w-2xl mx-auto mb-10">
            Connect directly with QuantaLabs, QuantaCipher, and NULLBYTE engineers to scope your post-quantum migration or mathematical protocol audit.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C04A2B] text-white font-mono uppercase tracking-widest text-xs hover:bg-[#141413] transition-all shadow-sm"
            >
              <span>Schedule Scoping Call</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/research"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-white border border-gray-300 text-black font-mono uppercase tracking-widest text-xs hover:border-black transition-all shadow-xs"
            >
              <span>Read Our Research Papers</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
