"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Shield,
  Network,
  Lock,
  FileCode,
  Terminal,
  ArrowUpRight,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Cpu,
  Layers,
  Search,
  Code2,
  ArrowRight,
} from "lucide-react";

export default function NullByteSecurityPage() {
  const [activeVector, setActiveVector] = useState<number>(0);

  const vectors = [
    {
      id: "consensus",
      title: "Consensus Security & Distributed State Machines",
      shortTitle: "Consensus & L1 Protocols",
      icon: Network,
      badge: "Byzantine Fault Tolerance",
      summary:
        "Rigorous verification of Layer-1 & Layer-2 consensus protocols against liveness halts, malicious fork generation, validator stake slashing exploits, and P2P gossip eclipse vectors.",
      provenance:
        "Backed by our real-world engineering of QuantaChain (AlephBFT DAG-based consensus with Falcon-512 lattice signatures). We audit protocols at the state machine, network gossip, and distributed consensus levels.",
      deliverables: [
        {
          title: "BFT Invariance & Collusion Thresholds",
          desc: "Formal mathematical modeling of 33% (liveness halt) and 51% (safety violation) adversarial validator collusion thresholds under asynchronous network partitions.",
        },
        {
          title: "State Transition Determinism",
          desc: "Verifying rollback resistance, deterministic state transition execution, and atomic block commitment across out-of-order block arrivals.",
        },
        {
          title: "Slashing Condition Verification",
          desc: "Exhaustive verification of double-signing, equivocation, and surround-vote detection logic to prevent accidental validator slashing and economic drain.",
        },
      ],
      terminalCmd: "nullbyte-audit --target l1_consensus --model byzantine_asynchronous",
      terminalLogs: [
        "[+] Initializing AlephBFT / Tendermint consensus state verifier...",
        "[+] Injecting Byzantine adversary with 32.8% stake weight...",
        "[+] Simulating partial network partition (450ms packet latency)...",
        "[✓] Liveness Theorem: PASSED (Zero deadlock states detected)",
        "[✓] Fork Invariance: PASSED (Equivocation proofs committed atomically)",
        "[✓] State finality confirmed across 10,000 randomized DAG rounds",
      ],
    },
    {
      id: "pqc-transition",
      title: "Post-Quantum Transition of Blockchain & Consensus",
      shortTitle: "PQC Blockchain Transition",
      icon: Lock,
      badge: "Lattice Protocol Impact",
      summary:
        "In direct partnership with QuantaCipher, we audit and re-engineer wire formats, P2P gossip message fragmentation, block gas limits, and mempool serialization under massive lattice keys.",
      provenance:
        "Lattice cryptography (NIST FIPS 203 ML-KEM & FIPS 204 ML-DSA) features signatures and keys that are 10x to 50x larger than ECDSA. Without protocol hardening, this shakes the entire blockchain architecture.",
      deliverables: [
        {
          title: "Full-Stack Protocol Impact & MTU Stress",
          desc: "Simulating packet fragmentation and propagation latency delays when 1,088-byte ML-KEM ciphertexts and 2,420-byte ML-DSA signatures traverse global peer-to-peer gossip subnets.",
        },
        {
          title: "Mempool Serialization & DoS Hardening",
          desc: "Auditing mempool admission checks to prevent attackers from broadcasting unverified lattice signatures that cause CPU exhaustion and block producer stall.",
        },
        {
          title: "State Bloat & Gas Metering Calibration",
          desc: "Re-calibrating EVM/WASM gas metering tables to accurately account for high-dimensional polynomial multiplications and lattice signature verifications.",
        },
      ],
      terminalCmd: "nullbyte-audit --pqc-stress --signatures ml-dsa-65 --gossip-peers 1000",
      terminalLogs: [
        "[+] Benchmarking gossip overhead with ML-DSA-65 (3,309 B per sig)...",
        "[!] Warning: Default TCP MTU buffer causes 2.4x frame fragmentation",
        "[+] Applying QuantaCipher chunked wire serialization schema...",
        "[+] P2P propagation delay normalized: 68ms (within safety envelope)",
        "[✓] Mempool DoS filter enforced: constant-time pre-validation",
        "[✓] Network absorbs post-quantum traffic with zero liveness penalty",
      ],
    },
    {
      id: "formal-math",
      title: "Mathematical Protocol Audits & Formal Verification",
      shortTitle: "Mathematical Protocol Audits",
      icon: Cpu,
      badge: "Formal Invariance Proofs",
      summary:
        "Rigorous mathematical verification proving that protocol states never violate critical economic, cryptographic, or invariance guarantees under adversarial conditions.",
      provenance:
        "We reject surface-level automated linters. Our PhD mathematicians construct symbolic proofs and mechanized theorems that exhaustively test boundary edge cases and game-theoretic incentives.",
      deliverables: [
        {
          title: "Mechanized Invariant Proofs",
          desc: "Proving state transition invariants (e.g., constant-product curves, solvency bounds, liquidity pool conservation laws) via Coq, Lean, and symbolic execution engines.",
        },
        {
          title: "Cryptographic Primitive Soundness",
          desc: "Verifying that custom cryptographic constructions (PRNGs, hash-to-curve, polynomial commitments) preserve standard cryptographic hardness assumptions.",
        },
        {
          title: "Economic & Game-Theoretic Incentive Audit",
          desc: "Simulating flash-loan attack graphs, oracle frontrunning, and MEV arbitrage extraction to verify validator and user incentive alignment.",
        },
      ],
      terminalCmd: "nullbyte-formal --prove ./spec/amm_invariants.lean --depth 64",
      terminalLogs: [
        "[+] Loading Lean4 mathematical specifications...",
        "[+] Theorem Invariant_Solvency: (Vault.balance >= Obligation.total)",
        "[+] Verifying symbolic state transitions across 2^64 edge inputs...",
        "[✓] Invariant_Solvency: PROVEN (No underflow / drain states exist)",
        "[✓] Constant-Product Curve: Monotonicity guaranteed under extreme MEV",
        "[✓] Mathematical Proof Artifact generated: proof_dossier.pdf",
      ],
    },
    {
      id: "bridges-zk",
      title: "Cross-Chain Bridges, MPC & Zero-Knowledge Circuits",
      shortTitle: "Bridges, MPC & ZK",
      icon: FileCode,
      badge: "Zero Replay / Sound Circuits",
      summary:
        "Formal verification applied to relay protocols, multi-party computation threshold signatures (FROST, CGGMP21), and ZK constraint systems where over $2.5B in historical exploits have occurred.",
      deliverables: [
        {
          title: "EIP-712 Domain Separation & Nonce Proofs",
          desc: "Ensuring signatures cannot be replayed or forged across foreign execution layers, sidechains, or historical state forks.",
        },
        {
          title: "Under-Constrained ZK Polynomial Auditing",
          desc: "Auditing Circom and Halo2 circuits for missing range checks, unconstrained intermediate signals, and witness malleability that enable fake proof generation.",
        },
        {
          title: "Threshold Cryptography Keygen & Signing",
          desc: "Verifying multi-party computation (MPC) protocols against rogue-key attacks, malicious participant aborts, and private share leakage.",
        },
      ],
      terminalCmd: "nullbyte-zk --circuits ./circuits/rollup_verifier.circom --solve-constraints",
      terminalLogs: [
        "[+] Parsing R1CS constraint matrix: 142,890 constraints...",
        "[+] Running automated under-constrained signal detector...",
        "[!] Signal detected without quadratic constraint: signal input nonce_hash",
        "[+] Generating PoC witness showing duplicate root bypass...",
        "[✓] Remediation patch applied: strict polynomial constraint added",
        "[✓] Circuit soundness verified: zero unconstrained witness paths",
      ],
    },
    {
      id: "adversary-emulation",
      title: "Adversary Emulation & Weaponized PoC Harnesses",
      shortTitle: "Adversary Simulation & PoC",
      icon: Terminal,
      badge: "Weaponized Reproduction",
      summary:
        "Simulating nation-state and financial cartel adversaries targeting fintech APIs, ISO 20022 clearing networks, and EVM protocols. We construct runnable exploit PoC harnesses before malicious actors strike.",
      deliverables: [
        {
          title: "ISO 20022 Race Condition Testing",
          desc: "Simulating parallel multi-million pacs.008 credit transfer race disbursements and XML serialization flaws in institutional fintech payment rails.",
        },
        {
          title: "Symbolic Bytecode Execution & Custom Fuzzers",
          desc: "Generating targeted coverage-guided fuzzers in Rust and Foundry to trigger deep reentrancy, memory safety violations, and arithmetic overflows.",
        },
        {
          title: "Weaponized PoC Exploit Repositories",
          desc: "We provide fully executable, reproducible exploit harnesses proving the exact financial impact of identified vulnerabilities to eliminate remediation ambiguity.",
        },
      ],
      terminalCmd: "nullbyte-exploit --target iso20022_clearing --fuzz-threads 64",
      terminalLogs: [
        "[+] Initializing Rust-native ISO 20022 pacs.008 fuzzer...",
        "[+] Simulating 5,000 concurrent settlement requests per millisecond...",
        "[!] Discovered concurrency race in balance deduction handler",
        "[+] Compiling standalone reproducible PoC: ./poc/race_double_spend.rs",
        "[✓] Exploit confirmed: Double disbursement replicated in sandbox",
        "[✓] Remediation patch generated & validated against regression suite",
      ],
    },
  ];

  const workflow = [
    {
      step: "01",
      name: "Threat Surface & Mathematical Modeling",
      desc: "Our senior cryptographers deconstruct your protocol architecture, mapping all state transitions, economic assumptions, and network attack surfaces.",
    },
    {
      step: "02",
      name: "Symbolic Execution & Custom Fuzzing",
      desc: "We write specialized fuzzing harnesses in Rust and Foundry, executing millions of adversarial transaction sequences across non-standard boundary states.",
    },
    {
      step: "03",
      name: "Manual Cryptographic & Bytecode Dissection",
      desc: "Line-by-line verification of cryptographic primitives, distributed consensus logic, assembly optimizations, and constant-time execution requirements.",
    },
    {
      step: "04",
      name: "Weaponized Proof-of-Concept (PoC) Harnesses",
      desc: "Every critical and high finding is accompanied by a functional, reproducible exploit script demonstrating exact attack mechanics and financial impact.",
    },
    {
      step: "05",
      name: "Remediation Verification & Public Assurance",
      desc: "We verify the engineering team's fixes, perform comprehensive regression testing, and publish a rigorous, transparent cryptographic audit report.",
    },
  ];

  return (
    <div className="pt-24 min-h-screen pb-32 bg-[#FAF9F5] text-[#141413] font-sans selection:bg-[#C04A2B] selection:text-white">
      {/* ── HERO SECTION ─────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 pb-20 relative border-b border-[#E5E0D4]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#E5E0D4] rounded-full mb-6 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-black"></span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-600">
              QuantaLabs Cryptographic Security Firm
            </span>
            <span className="text-[10px] font-mono text-black font-semibold border-l border-[#E5E0D4] pl-2">
              nullbyte.xyz
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-medium tracking-tight text-[#141413] mb-8 leading-[1.06]">
            Cryptographic Security &amp; <br />
            <span className="text-black italic font-serif">Mathematical Protocol Assurance.</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 font-normal leading-relaxed max-w-3xl mx-auto mb-10">
            <strong className="text-black font-semibold">NULLBYTE</strong> is the dedicated cryptographic security firm of QuantaLabs. We partner with Layer-1 foundations, sovereign protocols, and critical financial rails to deliver formal mathematical invariance proofs, consensus verification, and weaponized exploit reproduction.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#141413] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#C04A2B] transition-all shadow-sm"
            >
              <span>Scope Security Audit</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href="https://nullbyte.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#141413] border border-gray-300 font-mono text-xs uppercase tracking-widest hover:border-black transition-all shadow-xs group"
            >
              <span>Visit nullbyte.xyz</span>
              <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-black transition-colors" />
            </a>
          </div>
        </div>

        {/* Builder Provenance Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 pt-10 border-t border-[#E5E0D4] max-w-5xl mx-auto">
          <div className="bg-white border border-[#E5E0D4] p-6 text-left">
            <div className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1">PROVENANCE 01</div>
            <h4 className="text-base font-display font-medium text-black mb-1">QuantaChain L1 Protocol</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              Architected AlephBFT consensus with Falcon-512 lattice signatures. We audit L1s with deep protocol-level understanding.
            </p>
          </div>
          <div className="bg-white border border-[#E5E0D4] p-6 text-left">
            <div className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1">PROVENANCE 02</div>
            <h4 className="text-base font-display font-medium text-black mb-1">QuantaCipher PQC Engine</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              Engineered pure Rust NIST FIPS 203 & 204 implementations. We understand where lattice cryptography stresses protocols.
            </p>
          </div>
          <div className="bg-white border border-[#E5E0D4] p-6 text-left">
            <div className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1">PROVENANCE 03</div>
            <h4 className="text-base font-display font-medium text-black mb-1">Mathematical Assurance</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              Formal mathematical theorems paired with weaponized, runnable proof-of-concept exploit harnesses.
            </p>
          </div>
        </div>
      </section>

      {/* ── CORE ASSURANCE OFFERINGS ──────────────────────────────── */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#E5E0D4]">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-mono text-black uppercase tracking-widest block mb-3 font-semibold">
            Specialized Practice Areas
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-tight text-black mb-6">
            Where We Specialize
          </h2>
          <p className="text-gray-600 text-base leading-relaxed">
            We focus strictly where mathematical complexity and catastrophic financial risk intersect. We do not provide generic checklist reviews.
          </p>
        </div>

        {/* Practice Vector Selector Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {vectors.map((vec, idx) => {
            const isSelected = activeVector === idx;
            const Icon = vec.icon;
            return (
              <button
                key={idx}
                onClick={() => setActiveVector(idx)}
                className={`inline-flex items-center gap-2 px-5 py-3 text-xs font-mono uppercase tracking-wider border transition-all ${
                  isSelected
                    ? "bg-[#141413] text-white border-[#141413] shadow-sm"
                    : "bg-white text-gray-700 border-[#E5E0D4] hover:bg-gray-100"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? "text-[#C04A2B]" : "text-gray-500"}`} />
                <span>{vec.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Active Vector Breakdown */}
        <div className="bg-white border border-[#E5E0D4] p-8 lg:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="inline-block px-2.5 py-1 bg-[#FAF9F5] border border-[#E5E0D4] text-[10px] font-mono uppercase tracking-wider text-black font-semibold mb-3">
                {vectors[activeVector].badge}
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-medium text-black mb-4">
                {vectors[activeVector].title}
              </h3>
              <p className="text-base text-gray-700 font-normal leading-relaxed mb-4">
                {vectors[activeVector].summary}
              </p>
              <div className="p-4 bg-[#FAF9F5] border-l-2 border-black text-xs text-gray-600 mb-8 leading-relaxed">
                <span className="font-semibold text-black block mb-1">Builder Context:</span>
                {vectors[activeVector].provenance}
              </div>

              <h4 className="text-xs font-mono uppercase tracking-widest text-black mb-4 font-semibold">
                Core Deliverables &amp; Verification Checks:
              </h4>
              <div className="space-y-4 mb-8">
                {vectors[activeVector].deliverables.map((deliv, dIdx) => (
                  <div key={dIdx} className="p-4 bg-white border border-[#E5E0D4] hover:border-black transition-colors">
                    <h5 className="text-sm font-semibold text-black mb-1 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#C04A2B] rounded-full"></span>
                      {deliv.title}
                    </h5>
                    <p className="text-xs text-gray-600 leading-relaxed pl-3.5">{deliv.desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#141413] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#C04A2B] transition-colors"
                >
                  Scope This Practice <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="https://nullbyte.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-gray-600 hover:text-black transition-colors"
                >
                  Inspect Audit Methodology <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right: Simulated NullByte Verification Terminal */}
            <div className="lg:col-span-5">
              <div className="bg-[#141413] border border-gray-800 rounded-lg shadow-xl overflow-hidden font-mono text-xs text-gray-300">
                <div className="bg-[#1a1a1a] border-b border-gray-800 px-4 py-3 flex items-center justify-between">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-gray-400">
                    nullbyte-harness-v3.1
                  </span>
                  <div className="w-10 text-right text-[10px] text-[#C04A2B]">SEC_ARM</div>
                </div>

                <div className="p-6 space-y-3 leading-relaxed">
                  <div className="text-gray-400">
                    <span className="text-white font-bold">nullbyte@verification:~$</span>{" "}
                    <span className="text-emerald-400 font-semibold">{vectors[activeVector].terminalCmd}</span>
                  </div>
                  <div className="border-t border-gray-800/80 pt-3 space-y-2">
                    {vectors[activeVector].terminalLogs.map((log, lIdx) => (
                      <div
                        key={lIdx}
                        className={
                          log.startsWith("[✓]")
                            ? "text-emerald-400 font-medium"
                            : log.startsWith("[!]")
                            ? "text-amber-400 font-medium"
                            : log.startsWith("[+]")
                            ? "text-sky-300"
                            : "text-gray-400"
                        }
                      >
                        {log}
                      </div>
                    ))}
                  </div>
                  <div className="pt-3 border-t border-gray-800 flex items-center justify-between text-[10px] text-gray-500">
                    <span>Adversary Emulation Engine</span>
                    <span className="text-emerald-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      Formal Invariance OK
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5-STAGE AUDIT WORKFLOW ─────────────────────────────────── */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#E5E0D4]">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-mono text-black uppercase tracking-widest block mb-3 font-semibold">
            Audit Lifecycle
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-tight text-black mb-6">
            The NULLBYTE 5-Stage Audit Workflow
          </h2>
          <p className="text-gray-600 text-base leading-relaxed">
            Every engagement progresses through mathematical specification, automated state fuzzing, manual assembly inspection, and weaponized exploit proof creation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {workflow.map((st, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E5E0D4] p-6 flex flex-col justify-between hover:border-black transition-all shadow-xs group"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400 block mb-3 font-semibold">
                  STAGE {st.step}
                </span>
                <h4 className="text-base font-display font-medium text-black mb-2">{st.name}</h4>
                <p className="text-xs text-gray-600 leading-relaxed font-normal">{st.desc}</p>
              </div>
              <div className="pt-4 mt-6 border-t border-[#E5E0D4]/80 flex items-center justify-between">
                <span className="text-[10px] font-mono text-gray-400">Phase 0{idx + 1}</span>
                <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-black transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ENGAGEMENT DOSSIER & CALL TO ACTION ─────────────────────── */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="text-[10px] font-mono text-gray-500 tracking-widest uppercase block mb-4">
            Offensive Security &amp; Formal Verification
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-tight text-black mb-6">
            Audit your sovereign protocol before threat actors discover the flaw.
          </h2>
          <p className="text-gray-600 text-base leading-relaxed mb-10">
            NULLBYTE conducts fixed-price, milestone-driven cryptographic assurance audits for Layer-1 networks, cross-chain bridges, post-quantum migrations, and institutional payment protocols.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-black text-white font-mono text-xs uppercase tracking-widest hover:bg-[#C04A2B] transition-all shadow-sm"
            >
              <span>Request Scoping &amp; Timeline</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href="https://nullbyte.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border border-black text-black font-mono text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-xs"
            >
              <span>Explore nullbyte.xyz</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
