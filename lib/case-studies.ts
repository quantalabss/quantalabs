export interface CaseStudySpec {
  label: string;
  value: string;
}

export interface CaseStudySection {
  heading: string;
  paragraphs: string[];
  specs?: CaseStudySpec[];
  bullets?: string[];
}

export interface CaseStudy {
  slug: string;
  index: string;
  category: string;
  status: string;
  timeframe: string;
  title: string;
  excerpt: string;
  outcomeLine: string;
  readTime: string;
  heroMetrics: { value: string; label: string }[];
  sidebarMeta: { label: string; value: string }[];
  links: { label: string; href: string }[];
  sections: CaseStudySection[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "quanta-chain-post-quantum-l1",
    index: "01",
    category: "Distributed Systems & PQC",
    status: "Open Source \u00b7 Sunsetted",
    timeframe: "2025 \u2013 2026",
    title: "Quanta Chain: Post-Quantum Layer-1 Settlement Ecosystem",
    excerpt:
      "Full-stack Rust Layer-1 protocol combining AlephBFT 6-second finality, NIST Falcon-512 signatures, RFC 10024 hybrid TLS, and a 13-repository open-source ecosystem.",
    outcomeLine: "163,174+ alpha testnet blocks across 21 validators \u00b7 517 commits \u00b7 Zenodo archived",
    readTime: "7 min read",
    heroMetrics: [
      { value: "163,174+", label: "Alpha Testnet Blocks" },
      { value: "21", label: "Active Validators" },
      { value: "6s", label: "AlephBFT Finality" },
    ],
    sidebarMeta: [
      { label: "Language", value: "Rust, TypeScript, WASM" },
      { label: "Cryptography", value: "Falcon-512, Kyber-1024, ML-KEM" },
      { label: "Ecosystem", value: "13 Open Repositories" },
      { label: "Verification", value: "91 Tests, 2 Fuzz Targets" },
    ],
    links: [
      { label: "quantachain/quanta", href: "https://github.com/quantachain/quanta" },
      { label: "falcon-multisig", href: "https://github.com/quantachain/falcon-multisig" },
      { label: "algo-pqc-kit", href: "https://github.com/quantachain/algo-pqc-kit" },
      { label: "Zenodo Archive", href: "https://doi.org/10.5281/zenodo.18753528" },
    ],
    sections: [
      {
        heading: "Why Classical Layer-1 Ledgers Break Under Quantum Threat",
        paragraphs: [
          "Public blockchains rely on elliptic-curve signatures (ECDSA and Ed25519) for transaction authorization and classical transport encryption between validator nodes. Once a cryptographically relevant quantum computer runs Shor's algorithm, public keys exposed on-chain can be inverted to forge signatures, while classical validator channels remain vulnerable to harvest-now-decrypt-later interception.",
          "Naively swapping in large lattice signatures creates an immediate systems bottleneck: bloated blocks, slower gossip propagation, and stalled consensus under high validator counts. Quanta Chain was engineered from scratch in Rust to prove that a post-quantum Layer-1 settlement layer can deliver deterministic sub-ten-second finality without sacrificing throughput or developer ergonomics.",
        ],
      },
      {
        heading: "Consensus, Cryptography & Systems Architecture",
        paragraphs: [
          "At the consensus layer, Quanta combines Delegated Proof-of-Stake (DPoS) with Asynchronous Byzantine Fault Tolerance (AlephBFT), guaranteeing forkless, irreversible 6-second block finality. Every transaction and consensus message is authenticated with NIST-standardized Falcon-512 signatures (<= 666 bytes) and SHA3-256 hashing, paired with Kyber-1024 encrypted wallets and RFC 10024 X25519MLKEM768 hybrid TLS for peer-to-peer transport.",
          "To eliminate lock contention under heavy RPC and sync traffic, we refactored the node core around an Actor Model state engine, paired with Rayon multi-core parallel signature verification, an O(1) Bloom-filter mempool, and a Zstd-compressed Sled key-value store with an LRU block cache and amortized O(1) state pruning.",
          "At the networking layer, the libp2p Swarm integrates Gossipsub, Kademlia DHT, Yamux stream multiplexing (scaled to 8,192 concurrent streams), and unicast AlephBFT vote routing to prevent O(N) broadcast amplification. Native protocol-level smart templates (Escrow, 3-of-N Institutional Multisig, AgentJob, AgentBid, and AgentReputation) execute directly inside the consensus engine without the attack surface of a Turing-complete VM.",
        ],
        specs: [
          { label: "Consensus", value: "DPoS + AlephBFT (6s deterministic finality)" },
          { label: "Signatures & Hash", value: "NIST Falcon-512 (<= 666B) + SHA3-256" },
          { label: "Transport & Wallet", value: "RFC 10024 X25519MLKEM768 + Kyber-1024" },
          { label: "Storage & Concurrency", value: "Actor Model + Rayon + Sled KV (Zstd)" },
        ],
      },
      {
        heading: "The 13-Repository Open-Source Ecosystem",
        paragraphs: [
          "A Layer-1 protocol is only usable when its surrounding developer and operator tooling works end to end. Across six months of engineering, we shipped a 13-repository open-source ecosystem spanning core consensus, threshold custody, cross-chain PQC tooling, block exploration, and client SDKs.",
        ],
        bullets: [
          "quanta: Core Rust node, AlephBFT consensus, native smart templates, and JSON-RPC server (v3.2.15-alpha, 517 commits, 30 GitHub stars).",
          "falcon-multisig: M-of-N threshold signature scheme built on NIST-standardized Falcon-512 for institutional custody.",
          "algo-pqc-kit: Algorand-native post-quantum developer toolkit enabling PQC verification patterns.",
          "quascan, quanta-indexer & quanta-devnet: Real-time block explorer, transaction/agent reputation indexer, and containerized multi-node testnet harness.",
          "quanta-wasm, quanta-sdk, quanta-wallet, quanta-mobile-wallet & quanta-android-core: Cross-platform WebAssembly bindings, TypeScript SDK, web wallet, and mobile key management.",
        ],
      },
      {
        heading: "Measured Testnet Outcomes & Strategic Sunset",
        paragraphs: [
          "On the public Katenet alpha testnet, Quanta Chain operated continuously past 163,174+ blocks across 21 globally distributed validators, backed by 91 passing automated tests, 2 cargo-fuzz targets, and a permanently archived specification on Zenodo (DOI: 10.5281/zenodo.18753528).",
          "In late 2026, we made the deliberate decision to sunset Quanta Chain prior to mainnet so QuantaLabs could concentrate full-time on quantum computing software and enterprise post-quantum security. The protocol, consensus optimizations, and Falcon-512 threshold tooling remain open source as a verified engineering foundation.",
        ],
      },
    ],
  },
  {
    slug: "ions-hard-carbon-dft-pipeline",
    index: "02",
    category: "Computational Materials & AI",
    status: "Applied R&D \u00b7 Completed",
    timeframe: "October 2026",
    title: "Ionce (ionze.xyz): First-Principles DFT & ML for Sodium-Ion Hard Carbon",
    excerpt:
      "Materials intelligence platform pairing plane-wave Quantum ESPRESSO DFT benchmarks and GroupKFold machine learning to valorize agricultural biomass into sodium-ion battery anodes.",
    outcomeLine: "40-motif DFT pilot \u00b7 141 audited records \u00b7 +0.22 V PBE+D3 redox calibration",
    readTime: "6 min read",
    heroMetrics: [
      { value: "40", label: "DFT Structural Motifs" },
      { value: "141", label: "Audited Literature Records" },
      { value: "+0.22 V", label: "PBE+D3 Redox Calibration" },
    ],
    sidebarMeta: [
      { label: "Simulation", value: "Quantum ESPRESSO v7.2" },
      { label: "Functional", value: "PBE + Grimme DFT-D3 (BJ)" },
      { label: "Validation", value: "GroupKFold (5-Split CV)" },
      { label: "Target Process", value: "1,200\u00b0C Bio-Pyrolysis" },
    ],
    links: [
      { label: "ionze.xyz", href: "https://www.ionze.xyz/" },
    ],
    sections: [
      {
        heading: "Motivation: Sovereign Sodium-Ion Storage from Agricultural Biomass",
        paragraphs: [
          "Sodium-ion batteries eliminate lithium and cobalt supply-chain dependencies, making hard carbon the premier anode material. However, industrial graphite production still relies on 3,000 degree C fossil-intensive Acheson furnaces. Through Ionce (ionze.xyz), we explored how abundant agricultural residues, including coconut shells, sugarcane bagasse, rice husks, and lignin, can be thermally converted via 1,200 degree C bio-pyrolysis into expanded turbostratic hard carbon (d002 >= 0.37 nm), cutting embodied thermal synthesis emissions by more than 60%.",
          "Designing hard carbon rationally requires separating two electrochemical regimes: high-potential slope capacity (> 0.1 V vs Na/Na+) governed by defect and edge adsorption, and low-potential plateau capacity (< 0.1 V) driven by interlayer intercalation and confined nanovoid pore filling.",
        ],
      },
      {
        heading: "Platform Modules & First-Principles Quantum ESPRESSO Suite",
        paragraphs: [
          "We built the Ionce web platform around five interactive workflows: Atlas (a curated, audited experimental materials database), Analyzer, Predict, Simulate, and Impact. Underlying the platform is a high-throughput plane-wave Density Functional Theory (DFT) suite implemented in Quantum ESPRESSO v7.2 using PBE exchange-correlation with Grimme DFT-D3 (Becke-Johnson damping) van der Waals dispersion corrections.",
          "Every simulation used validated SSSP Efficiency PAW/USPP pseudopotentials at a 45.0 Ry (612.2 eV) wavefunction cutoff, 360.0 Ry (4,898 eV) charge density cutoff, 1.0e-7 Ry electronic SCF convergence, and Marzari-Vanderbilt smearing (0.02 Ry), paired with an automated geometry assertion gate enforcing C-C aromatic bond lengths (1.38 to 1.46 A), areal density (2.62 A^2/atom +/- 5%), and > 12 A vacuum spacing.",
        ],
        specs: [
          { label: "Functional & Dispersion", value: "PBE + Grimme DFT-D3 (BJ-damping)" },
          { label: "Cutoffs (WF / Density)", value: "45.0 Ry (612.2 eV) / 360.0 Ry (4,898 eV)" },
          { label: "SCF & Ionic Convergence", value: "1.0e-7 Ry / 1.0e-3 Ry/Bohr" },
          { label: "Pilot Scope", value: "40 motifs (slit-pores, clusters, vacancies, edges)" },
        ],
      },
      {
        heading: "Physical Validation Gates & Honest Scientific Calibration",
        paragraphs: [
          "Before running the 40-structure pilot catalog, every physical gate was verified against primary computational and experimental literature. Monovacancy formation energy in a C31 supercell measured +7.800 eV (literature target 7.50 to 7.90 eV), bilayer partial peeling from 3.4 A to 4.5 A established a 18.2 meV/atom lower bound, and basal-plane Na adsorption measured +0.547 eV (within the +0.20 to +0.65 eV window).",
          "Crucially, we calibrated the systematic PBE+D3 overbinding of BCC metallic sodium (1.33 eV/atom computed vs 1.113 eV/atom experimental), applying a +0.22 V reference correction alongside dual thermodynamic conventions (pore cavity binding affinity vs total ground-state graphite intercalation). Unconstrained slit relaxation confirmed turbostratic expansion from 3.80 A to 4.544 A, while periodic image repulsion (80 meV) and k-mesh truncation (64 meV) were explicitly bounded.",
          "On the machine-learning side, we scrubbed 141 literature records of imputed defaults and evaluated our exploratory Stage 1 model under strict citation-grouped cross-validation (GroupKFold, 5 splits). When cross-validation yielded an MAE of +/- 67.9 mAh/g (R^2 = -0.571) against the 311.1 mAh/g dataset mean, we reported it transparently as an exploratory screening indicator rather than overclaiming predictive accuracy.",
        ],
      },
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((cs) => cs.slug === slug);
}
