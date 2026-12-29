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
    description: "A Clifford+T circuit compiler written in Rust.",
    category: "Quantum Computing",
    status: "Releasing soon",
    link: null,
  },
  {
    id: "qec-research",
    name: "Quantum Error Correction",
    description: "Quantum Error Correction (research): decoding under noisy conditions.",
    category: "Quantum Computing",
    status: "In research",
    link: null,
  },
  {
    id: "quantacipher",
    name: "QuantaCipher",
    description:
      "8-layer CBOM discovery, pure-Rust NIST FIPS 203/204 SDKs, CI/CD gates, and compliance reporting.",
    category: "Post-Quantum Security",
    status: "Live",
    link: "https://www.quantacipher.com",
    linkLabel: "quantacipher.com",
  },
  {
    id: "cbom-index",
    name: "cbom-index",
    description:
      "Open, reproducible benchmark for CBOM cryptographic discovery tools across public and blind suites.",
    category: "Post-Quantum Security",
    status: "Open Source",
    link: "https://quantalabss.github.io/cbom-index/",
    linkLabel: "View Benchmark",
  },
];
