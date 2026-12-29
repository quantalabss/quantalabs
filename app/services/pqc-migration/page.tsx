"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Shield,
  Search,
  Map,
  Cpu,
  Receipt,
  ArrowUpRight,
  RefreshCw,
  KeyRound,
  FileCheck2,
  FileCode2,
  CheckCircle2,
  Terminal,
  ExternalLink,
  Layers,
  Clock,
  Radio,
  Lock,
  Plus,
  Minus,
} from "lucide-react";

const telecomModules = [
  {
    code: "QC-PQ-SUCI",
    title: "Subscriber Identity Concealment",
    tag: "Product 1 · 3GPP Annex C",
    standard: "3GPP TS 33.501 Annex C & TEC 910028 §6.4",
    desc: "Protects subscriber IMSI/SUPI over-the-air against passive IMSI-catcher interception and HNDL harvesting using Profile C (ML-KEM-768) and Profile D (Hybrid ML-KEM-768 + X25519).",
    wire: "suci-0-404-45-0000-4-1-[EncOutput]",
    icon: Cpu,
  },
  {
    code: "QC-PQ-SBA",
    title: "SBA Token Gateway",
    tag: "Product 2 · SBA Gateway",
    standard: "3GPP TS 33.501 §6.3.1 & TEC 910018:2025 §3.4",
    desc: "Inter-NF authorization across 5G Core functions (AMF, UDM, AUSF, SMF). NRF issues Post-Quantum JSON Web Tokens (PQ-JWT) signed with NIST FIPS 204 ML-DSA-65.",
    wire: "RFC 7515 Compact PQ-JWT (~4.4 KB)",
    icon: Lock,
  },
  {
    code: "QC-PQ-SEPP",
    title: "N32 Roaming Protection Proxy",
    tag: "Product 3 · SEPP Roaming",
    standard: "3GPP TS 33.501 §5.9.3 & Annex H",
    desc: "Bilateral quantum design securing N32-f roaming interconnects across intermediate IPX exchanges. Encapsulates subscriber credentials using Hybrid X-Wing and AES-256-GCM.",
    wire: "RFC 7516 Post-Quantum JWE",
    icon: Layers,
  },
  {
    code: "QC-PQ-CBOM",
    title: "5G Telecom Readiness Analyzer",
    tag: "Product 4 · Telecom-CBOM",
    standard: "TEC 910018:2025 §§2.6 & 4.1.2 · GSMA FS.37",
    desc: "Automated Cryptographic Bill of Materials (CBOM) per CycloneDX 1.6 tailored for carrier 5G Core VNFs, CNFs, gNodeB base stations, and telecom supply-chain audits.",
    wire: "urn:uuid:6b7a5e31-8f4d-4b82-9c3b-5e6a7b8c9d0e",
    icon: Shield,
  },
];

const pqcFaqs = [
  {
    q: "What is a CycloneDX 1.6 Cryptographic Bill of Materials (CBOM)?",
    a: "A CycloneDX 1.6 CBOM is a machine-readable inventory of every cryptographic asset in a system, including algorithms, libraries, TLS policies, and X.509 keys. QuantaCipher generates a categorized 4-layer AI-CBOM across dependencies, source code, configuration, and certificates so engineering teams can prioritize high-risk RSA and ECC exposure.",
  },
  {
    q: "What are India's TEC, NQM, SEBI, and RBI post-quantum cryptography timelines?",
    a: "India's DST and National Quantum Mission (NQM) roadmap expects critical sectors, including telecom (TEC) and financial infrastructure (RBI, SEBI CSCRF), to build cryptographic inventories and transition foundations by 2027, with vendors expected to submit CBOMs starting FY 2027-28 ahead of broader quantum-safe mandates through 2030.",
  },
  {
    q: "How do enterprises migrate to NIST FIPS 203 and FIPS 204 without downtime?",
    a: "Zero-downtime PQC migration pairs classical algorithms with post-quantum standards in hybrid mode, such as X25519 + ML-KEM-768/1024 (FIPS 203) for key exchange and ML-DSA (FIPS 204) for signatures. QuantaLabs uses canary rollouts and policy checks so legacy clients stay compatible while quantum-safe traffic scales safely.",
  },
  {
    q: "How does QuantaCipher automate PQC discovery, migration, and compliance?",
    a: "QuantaCipher runs AI-assisted CBOM discovery across codebases, packages, configs, and keys, scores migration risk (including Harvest Now, Decrypt Later exposure), provides pure-software FIPS 203/204 SDKs tested against NIST ACVP vectors, monitors cryptographic drift across releases, and exports audit-ready evidence for NIST, TEC, NQM, and CERT-In.",
  },
];

export default function PQCMigrationPage() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const lifecyclePhases = [
    {
      phase: "01",
      name: "Discovery & CBOM",
      tool: "QuantaCipher Insight",
      desc: "Deep automated traversal of source code, binaries, container images, and TLS termination proxies to catalog all cryptographic dependencies.",
      detail:
        "Generates standardized CycloneDX 1.6 Cryptographic Bills of Materials (CBOM). Automatically detects deprecated RSA, ECC (secp256k1, ed25519), and non-agile key exchanges while calibrating countdown clocks for CERT-In and CNSA 2.0 regulatory compliance deadlines.",
      terminalCmd: "quantacipher scan --target ./protocol --format cyclonedx-1.6",
      terminalOutput: [
        "[+] Scanning 1,482 files across repositories & microservices...",
        "[!] Found: RSA-2048 key exchange in api_gateway/tls_config.go:42",
        "[!] Found: ECDSA secp256k1 signature scheme in consensus/signer.rs:118",
        "[+] Generating CycloneDX 1.6 CBOM with 34 cryptographic primitives...",
        "[✓] Risk Score: HIGH | Regulatory Deadline: CNSA 2.0 (2025-2030)",
        "[✓] CBOM exported: ./audit/cryptographic_bill_of_materials.json",
      ],
      icon: Search,
    },
    {
      phase: "02",
      name: "Planning & Agility",
      tool: "Insight Migration Reports",
      desc: "Algorithm risk scoring, protocol impact analysis, and transitional roadmap formulation without breaking existing clients.",
      detail:
        "Calculates MTU overhead and P2P propagation impacts of lattice-based keys. Formulates a hybrid coexistence strategy deploying Hybrid X-Wing (X25519 + ML-KEM-768) and dual-signature schemes to guarantee quantum forward-secrecy while maintaining complete backward compatibility.",
      terminalCmd: "quantacipher plan --cbom ./audit/cryptographic_bill_of_materials.json --mode hybrid",
      terminalOutput: [
        "[+] Analyzing wire protocol & serialization constraints...",
        "[+] Computing payload delta: ML-KEM-768 ciphertext (+1088 bytes)",
        "[+] Strategy Selected: Hybrid X-Wing (X25519 + ML-KEM-768)",
        "[+] Binding algorithm identifier inside AES-256-GCM AAD header...",
        "[✓] Strict downgrade prevention policy: ENFORCED",
        "[✓] Zero breaking changes to legacy ECDSA client endpoints",
      ],
      icon: Map,
    },
    {
      phase: "03",
      name: "Execution & In-Place Wrap",
      tool: "Zero-Trust SDKs & Engine",
      desc: "Pure Rust & WASM runtimes that execute zero-downtime, in-place cryptographic re-wrapping in volatile memory.",
      detail:
        "Existing databases and stored records are re-wrapped to NIST FIPS 203 ML-KEM strictly in zeroized memory. Plaintext data never touches disk, cache, or the network wire. Benchmarked at 132 µs encrypt / 152 µs decrypt with zero C-FFI or OpenSSL dependencies.",
      terminalCmd: "quantacipher rewrap --vault s3://enterprise-data --target ml-kem-1024 --memory-zeroize",
      terminalOutput: [
        "[+] Initializing pure Rust runtime (zero C-FFI, zero OpenSSL)...",
        "[+] Memory allocation: strictly zeroized volatile pages",
        "[+] Re-wrapping batch 001..250 [2.4 GB] -> ML-KEM-1024 Level 5",
        "[+] Encryption Latency: 132 µs per 1KB payload | Throughput: 274 MB/s",
        "[✓] 100% of stored records migrated to NIST FIPS 203 standard",
        "[✓] Zero disk I/O of unencrypted plaintext verified",
      ],
      icon: Cpu,
    },
    {
      phase: "04",
      name: "Compliance & Ledger Proof",
      tool: "Sigstore Rekor Anchoring",
      desc: "Every migration step and key rotation event is cryptographically anchored to an immutable public transparency log.",
      detail:
        "Provides mathematically verifiable receipts for enterprise risk committees, SOC2 Type II auditors, and federal regulators. Verifies that no legacy fallback occurred and proves strict adherence to NIST FIPS 203, FIPS 204, and CNSA 2.0 guidelines.",
      terminalCmd: "quantacipher verify --receipt ./receipts/migration_batch_001.proof",
      terminalOutput: [
        "[+] Connecting to Sigstore Rekor transparency log...",
        "[+] Fetching inclusion proof for Merkle Tree entry #18294821...",
        "[+] Root Hash: 0x7e8b91a24d03c4f7621980be14c5d6e7f8a9b0c1...",
        "[✓] Cryptographic receipt verified against public ledger",
        "[✓] FIPS 203 / FIPS 204 compliance certificate generated",
        "[✓] Audit Dossier ready for regulatory submission",
      ],
      icon: Receipt,
    },
  ];

  const profiles = [
    {
      title: "Standard Enterprise",
      standard: "NIST FIPS 203 Level 3",
      algorithm: "ML-KEM-768",
      useCase: "Financial APIs, general database re-wrapping, microservice mTLS, and corporate storage.",
      keySize: "1,184 B public key / 1,088 B ciphertext",
      perf: "132 µs latency / 274 MB/s throughput",
    },
    {
      title: "High Assurance",
      standard: "NIST FIPS 203 Level 5",
      algorithm: "ML-KEM-1024",
      useCase: "Classified enterprise archives, inter-bank settlement rails, sovereign identities, and military telemetry.",
      keySize: "1,568 B public key / 1,568 B ciphertext",
      perf: "168 µs latency / 240 MB/s throughput",
    },
    {
      title: "Hybrid X-Wing",
      standard: "IETF Hybrid Draft",
      algorithm: "X25519 + ML-KEM-768",
      useCase: "Transitional environments requiring backward compatibility with legacy TLS clients while achieving quantum safety.",
      keySize: "Combined hybrid key encapsulation",
      perf: "Zero breaking changes for legacy peers",
    },
    {
      title: "Digital Signatures",
      standard: "NIST FIPS 204 & Falcon",
      algorithm: "ML-DSA-44/65/87 & Falcon-512",
      useCase: "Firmware signing, blockchain validator nodes, transaction authorization, and PKI certificate authorities.",
      keySize: "Context-string domain separation",
      perf: "Microsecond verification with constant-time security",
    },
  ];

  return (
    <div className="pt-24 min-h-screen pb-32 bg-white text-[#0D0F0C] font-sans selection:bg-[#4E6300] selection:text-[#0D0F0C]">
      {/* ── HERO SECTION ─────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 pb-20 relative border-b border-[#E4E8DA]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#E4E8DA] rounded-full mb-6 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#4E6300] animate-pulse"></span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-600">
              QuantaLabs &times; QuantaCipher Platform
            </span>
            <span className="text-[10px] font-mono text-[#4E6300] font-semibold border-l border-[#E4E8DA] pl-2">
              FIPS 203 &bull; FIPS 204 Ready
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-light tracking-tight text-[#0D0F0C] mb-8 leading-[1.06]">
            Enterprise Post-Quantum <br />
            <span className="text-[#4E6300]">Cryptography Migration.</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 font-normal leading-relaxed max-w-3xl mx-auto mb-10">
            Zero-downtime, mathematically verified transition from vulnerable legacy algorithms (RSA, ECDSA) to NIST-standardized lattice cryptography, engineered directly with the{" "}
            <strong className="text-black font-semibold">QuantaCipher</strong> pure-Rust platform.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#D9F94C] text-[#0D0F0C] font-medium font-mono text-xs uppercase tracking-widest hover:bg-[#0D0F0C] transition-all shadow-sm"
            >
              <span>Scope Migration Roadmap</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href="https://quantacipher.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#0D0F0C] border border-gray-300 font-mono text-xs uppercase tracking-widest hover:border-black transition-all shadow-xs group"
            >
              <span>Visit QuantaCipher.com</span>
              <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-black transition-colors" />
            </a>
          </div>
        </div>

        {/* Technical Key Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-10 border-t border-[#E4E8DA] max-w-5xl mx-auto">
          <div className="bg-white/80 border border-[#E4E8DA] p-4 text-center">
            <div className="text-2xl font-display font-light text-black">132 µs</div>
            <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mt-1">Microsecond Encrypt Latency</div>
          </div>
          <div className="bg-white/80 border border-[#E4E8DA] p-4 text-center">
            <div className="text-2xl font-display font-light text-black">274 MB/s</div>
            <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mt-1">Bulk Stream Throughput</div>
          </div>
          <div className="bg-white/80 border border-[#E4E8DA] p-4 text-center">
            <div className="text-2xl font-display font-light text-black">220+ Vectors</div>
            <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mt-1">NIST ACVP Verified</div>
          </div>
          <div className="bg-white/80 border border-[#E4E8DA] p-4 text-center">
            <div className="text-2xl font-display font-light text-black">0 Plaintext</div>
            <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mt-1">Zeroized Memory Re-Wrap</div>
          </div>
        </div>
      </section>

      {/* ── THE THREAT REALITY ─────────────────────────────────────── */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#E4E8DA]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <span className="text-[10px] font-mono text-[#4E6300] uppercase tracking-widest block mb-3 font-semibold">
              The Cryptanalytic Threat
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-light tracking-tight text-black mb-6 leading-tight">
              Why PQC migration cannot be postponed.
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-6 font-normal">
              Nation-state actors are currently executing <strong className="text-black font-semibold">Harvest Now, Decrypt Later (HNDL)</strong> attacks, intercepting and storing encrypted corporate secrets, financial transactions, and proprietary communications. When cryptanalytically relevant quantum computers (CRQCs) arrive, this historical data will be decrypted retroactively.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed font-normal">
              Furthermore, lattice cryptography is fundamentally different from RSA and ECC: public keys and ciphertexts are 10x to 50x larger. Replacing algorithms without re-architecting your wire protocols causes MTU fragmentation, network latency spikes, and mempool serialization failures.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl border border-[#E4E8DA] p-8 shadow-xs relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-1 h-full bg-[#4E6300]"></div>
              <Clock className="w-6 h-6 text-[#4E6300] mb-4" />
              <h3 className="text-lg font-display font-light text-black mb-2">CNSA 2.0 Compliance Clocks</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                The US National Security Agency and European regulatory frameworks mandate quantum-resistant algorithms for software and firmware by 2025–2030. Unprepared systems will face immediate compliance disqualification.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-[#E4E8DA] p-8 shadow-xs relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-1 h-full bg-[#0D0F0C]"></div>
              <Layers className="w-6 h-6 text-black mb-4" />
              <h3 className="text-lg font-display font-light text-black mb-2">Protocol Shaking Overhead</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                ML-KEM-768 ciphertexts require 1,088 bytes (versus 32 bytes for ECC). We architect packet fragmentation and streaming buffers so your distributed systems handle lattice payload expansion with zero throughput collapse.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-[#E4E8DA] p-8 shadow-xs relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-1 h-full bg-[#0D0F0C]"></div>
              <Lock className="w-6 h-6 text-black mb-4" />
              <h3 className="text-lg font-display font-light text-black mb-2">Downgrade Prevention</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Vulnerable systems risk cipher substitution exploits. We enforce strict policy gating with algorithm identifiers cryptographically bound in authenticated AES-256-GCM headers (AAD).
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-[#E4E8DA] p-8 shadow-xs relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-1 h-full bg-[#4E6300]"></div>
              <Receipt className="w-6 h-6 text-[#4E6300] mb-4" />
              <h3 className="text-lg font-display font-light text-black mb-2">Immutable Verifiable Proofs</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Every transition event is anchored to Sigstore Rekor transparency ledgers, providing mathematically verifiable receipts for enterprise audits and risk committees.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE 4-PHASE MIGRATION METHODOLOGY ────────────────────── */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#E4E8DA]">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-mono text-[#4E6300] uppercase tracking-widest block mb-3 font-semibold">
            Execution Framework
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-light tracking-tight text-black mb-6">
            The QuantaCipher 4-Phase Migration Lifecycle
          </h2>
          <p className="text-gray-600 text-base leading-relaxed">
            From automated cryptographic discovery to public ledger compliance anchoring, our end-to-end process guarantees uninterrupted operations.
          </p>
        </div>

        {/* Phase Selectors */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {lifecyclePhases.map((phase, idx) => {
            const Icon = phase.icon;
            const isSelected = activeTab === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`p-6 text-left border transition-all relative overflow-hidden flex flex-col justify-between ${
                  isSelected
                    ? "bg-white border-[#4E6300] shadow-md -translate-y-1"
                    : "bg-white/60 border-[#E4E8DA] hover:bg-white hover:border-gray-400"
                }`}
              >
                {isSelected && <div className="absolute top-0 left-0 right-0 h-1 bg-[#4E6300]"></div>}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono uppercase tracking-widest font-semibold text-gray-400">
                      PHASE {phase.phase}
                    </span>
                    <Icon className={`w-5 h-5 ${isSelected ? "text-[#4E6300]" : "text-gray-400"}`} />
                  </div>
                  <h3 className="text-base font-display font-light text-black mb-1">{phase.name}</h3>
                  <div className="text-[10px] font-mono text-gray-500 uppercase">{phase.tool}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Phase Deep Dive & Live CLI Simulation */}
        <div className="bg-white rounded-3xl border border-[#E4E8DA] p-8 lg:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Phase Explanatory Details */}
            <div className="lg:col-span-6">
              <div className="inline-block px-2.5 py-1 bg-white border border-[#E4E8DA] text-[10px] font-mono uppercase tracking-wider text-[#4E6300] font-semibold mb-4">
                Phase {lifecyclePhases[activeTab].phase} In-Depth
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-light text-black mb-4">
                {lifecyclePhases[activeTab].name} &ndash; {lifecyclePhases[activeTab].tool}
              </h3>
              <p className="text-base text-gray-700 font-normal leading-relaxed mb-6">
                {lifecyclePhases[activeTab].desc}
              </p>
              <div className="p-5 bg-white border border-[#E4E8DA] text-xs text-gray-600 leading-relaxed mb-6">
                {lifecyclePhases[activeTab].detail}
              </div>
              <div className="flex items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest px-5 py-3 bg-[#0D0F0C] text-white hover:bg-[#4E6300] transition-colors"
                >
                  Consult on Phase {lifecyclePhases[activeTab].phase} <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="https://quantacipher.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest px-4 py-3 text-gray-600 hover:text-black transition-colors"
                >
                  Platform Docs <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right: Technical Terminal Simulation */}
            <div className="lg:col-span-6">
              <div className="bg-[#0D0F0C] border border-gray-800 rounded-lg shadow-xl overflow-hidden font-mono text-xs text-gray-300">
                <div className="bg-[#1e1e1e] border-b border-gray-800 px-4 py-3 flex items-center justify-between">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-gray-400">
                    quantacipher-engine-v4.2.sh
                  </span>
                  <div className="w-12 text-right text-[10px] text-emerald-400">ONLINE</div>
                </div>

                <div className="p-6 space-y-3 leading-relaxed">
                  <div className="text-gray-400">
                    <span className="text-[#4E6300] font-bold">root@quanta-ops:~$</span>{" "}
                    <span className="text-white font-semibold">{lifecyclePhases[activeTab].terminalCmd}</span>
                  </div>
                  <div className="border-t border-gray-800/80 pt-3 space-y-1.5">
                    {lifecyclePhases[activeTab].terminalOutput.map((line, lIdx) => (
                      <div
                        key={lIdx}
                        className={
                          line.startsWith("[✓]")
                            ? "text-emerald-400 font-medium"
                            : line.startsWith("[!]")
                            ? "text-amber-400"
                            : line.startsWith("[+]")
                            ? "text-sky-300"
                            : "text-gray-400"
                        }
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                  <div className="pt-2 text-gray-500 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#4E6300] animate-pulse"></span>
                    <span>Execution thread zeroized. Telemetry anchored.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SELECTABLE SECURITY PROFILES ───────────────────────────── */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#E4E8DA]">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-mono text-[#4E6300] uppercase tracking-widest block mb-3 font-semibold">
            Algorithm Profiles
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-light tracking-tight text-black mb-6">
            Configurable Cryptographic Agility
          </h2>
          <p className="text-gray-600 text-base leading-relaxed">
            Switch between NIST standard profiles, hybrid encapsulation, and high-assurance lattice digital signatures without rewriting application business logic.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {profiles.map((prof, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-[#E4E8DA] p-8 flex flex-col justify-between hover:border-[#4E6300] transition-all shadow-xs group"
            >
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-2">
                  {prof.standard}
                </div>
                <h3 className="text-xl font-display font-light text-black mb-3">{prof.title}</h3>
                <div className="inline-block px-2.5 py-1 bg-white border border-[#E4E8DA] text-[#4E6300] font-mono text-[11px] font-semibold mb-4">
                  {prof.algorithm}
                </div>
                <p className="text-xs text-gray-600 leading-relaxed mb-6 font-normal">
                  {prof.useCase}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E4E8DA] space-y-2 text-[10px] font-mono text-gray-500">
                <div>
                  <span className="text-black font-semibold block">Footprint:</span>
                  {prof.keySize}
                </div>
                <div>
                  <span className="text-black font-semibold block">Performance:</span>
                  {prof.perf}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ASSURANCE DOSSIER & PATENTS ────────────────────────────── */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#E4E8DA]">
        <div className="bg-white border border-[#4E6300] p-8 md:p-12 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-2 h-full bg-[#4E6300]"></div>
          <div className="max-w-3xl">
            <span className="text-[10px] font-mono text-[#4E6300] uppercase tracking-widest block mb-2 font-semibold">
              Patent &amp; Formal Verification
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-light text-black mb-4">
              Patent App No. 202641110463 &amp; Tested vs NIST ACVP Vectors
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-6 font-normal">
              Our PQC migration engine is not a wrapper over unvetted foreign dependencies. It is built in 100% pure Rust and WebAssembly, tested against over 220 official NIST ACVP validation vectors, and certified by independent cryptographic security audits.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#E4E8DA] text-[10px] font-mono text-black">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4E6300]" /> NIST FIPS 203 (ML-KEM)
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#E4E8DA] text-[10px] font-mono text-black">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4E6300]" /> NIST FIPS 204 (ML-DSA)
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#E4E8DA] text-[10px] font-mono text-black">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4E6300]" /> Falcon-512 Lattice Primitives
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#E4E8DA] text-[10px] font-mono text-black">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4E6300]" /> Zero C-FFI / Zero OpenSSL
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── SPECIALIZED PRACTICE: 5G TELECOM POST-QUANTUM SUITE ── */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#E4E8DA]">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#E4E8DA] rounded-full mb-4 shadow-xs">
            <Radio className="w-3.5 h-3.5 text-[#4E6300]" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-600">
              Specialized Infrastructure Sector
            </span>
            <span className="text-[10px] font-mono text-[#4E6300] font-semibold border-l border-[#E4E8DA] pl-2">
              3GPP Release 18/19 &bull; TEC 910028
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-light tracking-tight text-black mb-6">
            5G Telecom Carrier Post-Quantum Suite
          </h2>
          <p className="text-gray-600 text-base leading-relaxed">
            Through QuantaCipher, we are developing four telecom PQC modules (prototype / in development) engineered for telecom operators, mobile network operators (MNOs), and network equipment providers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {telecomModules.map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-[#E4E8DA] rounded-xl p-6 flex flex-col justify-between hover:border-[#4E6300] transition-all shadow-xs group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-full bg-white border border-[#E4E8DA] flex items-center justify-center group-hover:border-[#4E6300] transition-colors">
                      <Icon className="w-5 h-5 text-[#4E6300]" />
                    </div>
                    <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 bg-white border border-[#E4E8DA] text-gray-700 rounded-full">
                      {mod.tag}
                    </span>
                  </div>

                  <div className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1">
                    {mod.standard}
                  </div>
                  <h3 className="text-lg font-display font-light text-black mb-1">{mod.code}</h3>
                  <div className="text-xs font-mono text-[#4E6300] font-semibold mb-3">{mod.title}</div>
                  <p className="text-xs text-gray-600 leading-relaxed font-normal mb-5">
                    {mod.desc}
                  </p>
                </div>

                <div>
                  <div className="bg-[#0D0F0C] p-3 rounded font-mono text-[10px] text-gray-300 leading-relaxed break-all mb-4">
                    <span className="text-gray-500 block mb-0.5">// Wire Protocol Format:</span>
                    <span className="text-amber-400">{mod.wire}</span>
                  </div>
                  <div className="pt-3 border-t border-[#E4E8DA] flex items-center justify-between">
                    <a
                      href={`https://quantacipher.com/products/5g`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono uppercase tracking-wider text-black group-hover:text-[#4E6300] font-semibold flex items-center gap-1 transition-colors"
                    >
                      <span>Specs &amp; Simulator</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── FREQUENTLY ASKED QUESTIONS (AEO / GEO) ────────────────── */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          <div className="w-full lg:w-5/12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#E4E8DA] mb-4 shadow-xs">
              <span className="w-1.5 h-1.5 bg-[#4E6300]" />
              <span className="text-[11px] tracking-[0.2em] text-[#55534d] uppercase font-mono font-medium">
                PQC &amp; Compliance FAQ
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.12] mb-4">
              Frequently asked questions.
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
              Direct answers on CycloneDX 1.6 CBOMs, India TEC/NQM/SEBI/RBI timelines, and zero-downtime FIPS 203/204 migration.
            </p>
          </div>

          <div className="w-full lg:w-7/12 space-y-3">
            {pqcFaqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`bg-white border transition-colors shadow-xs ${
                    isOpen ? "border-[#4E6300]" : "border-[#E4E8DA] hover:border-[#4E6300]/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-6 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-[11px] font-mono text-[#4E6300] font-semibold shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-base sm:text-lg font-display font-light text-[#0D0F0C]">
                        {item.q}
                      </span>
                    </div>
                    {isOpen ? (
                      <Minus className="w-4 h-4 shrink-0 text-[#4E6300]" />
                    ) : (
                      <Plus className="w-4 h-4 shrink-0 text-gray-400" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pl-12 text-sm text-gray-600 leading-relaxed font-normal">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: pqcFaqs.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.a,
                },
              })),
            }),
          }}
        />
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────── */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="text-[10px] font-mono text-gray-500 tracking-widest uppercase block mb-4">
            Next Generation Cryptography
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-light tracking-tight text-black mb-6">
            Secure your enterprise against the quantum horizon.
          </h2>
          <p className="text-gray-600 text-base leading-relaxed mb-10">
            Book a confidential scoping session with QuantaLabs and QuantaCipher engineers. We will audit your current cryptographic exposure and construct your zero-downtime migration blueprint.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#D9F94C] text-[#0D0F0C] font-medium font-mono text-xs uppercase tracking-widest hover:bg-[#0D0F0C] transition-all shadow-sm"
            >
              <span>Schedule Architecture Call</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href="https://quantacipher.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border border-[#0D0F0C] text-[#0D0F0C] font-mono text-xs uppercase tracking-widest hover:bg-[#0D0F0C] hover:text-white transition-all shadow-xs"
            >
              <span>Explore QuantaCipher Engine</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
