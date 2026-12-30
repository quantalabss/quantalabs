export type ToolCategory = "Quantum Computing" | "Post-Quantum Security";

export type ToolStatus = "Releasing soon" | "In research" | "Live" | "Open Source";

export interface ToolEntry {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  status: ToolStatus;
  link: string | null;
  linkLabel?: string;
}

export const TOOLS: ToolEntry[] = [
  {
    id: "qsynx",
    name: "QSynx",
    description:
      "A fault-tolerant quantum compiler written in Rust for OpenQASM 2.0/3.0 circuits, with Python bindings and built-in equivalence verification.",
    category: "Quantum Computing",
    status: "Open Source",
    link: "https://github.com/quantalabss/qsynx",
    linkLabel: "GitHub",
  },
  {
    id: "qec-research",
    name: "Quantum Error Correction",
    description:
      "Quantum Error Correction (research): decoding under noisy conditions.",
    category: "Quantum Computing",
    status: "In research",
    link: null,
  },
  {
    id: "quantacipher",
    name: "QuantaCipher",
    description:
      "All-in-one PQC migration platform: 8-layer CBOM discovery, local-execution NIST FIPS 203/204 SDKs (Rust, JS/WASM, Python, C, Java), and compliance reporting.",
    category: "Post-Quantum Security",
    status: "Live",
    link: "https://www.quantacipher.com",
    linkLabel: "quantacipher.com",
  },
  {
    id: "quantacipher-5g",
    name: "QuantaCipher 5G Suite",
    description:
      "Pure-software post-quantum security modules for 5G Standalone networks: SUCI identity concealment, SBA OAuth2 signing, and N32 SEPP roaming.",
    category: "Post-Quantum Security",
    status: "Live",
    link: "https://www.quantacipher.com/products/5g",
    linkLabel: "5G PQC Suite",
  },
  {
    id: "quantacipher-action",
    name: "quantacipher-action",
    description:
      "GitHub Action (Apache-2.0) that runs CBOM scans on pull requests, emits SARIF 2.1.0 security alerts, and gates vulnerable cryptography regressions.",
    category: "Post-Quantum Security",
    status: "Open Source",
    link: "https://github.com/quantalabss/quantacipher",
    linkLabel: "GitHub",
  },
  {
    id: "cbom-index",
    name: "cbom-index",
    description:
      "Open, reproducible benchmark for CBOM cryptographic discovery tools across Python, Java, JS/TS, Go, C, and Rust on public and blind suites.",
    category: "Post-Quantum Security",
    status: "Open Source",
    link: "https://quantalabss.github.io/cbom-index/",
    linkLabel: "View Benchmark",
  },
];
