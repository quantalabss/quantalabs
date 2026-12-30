import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Post-Quantum Security (PQC)",
  description:
    "Cryptographic discovery, local NIST FIPS 203/204 migration, continuous CI/CD monitoring, and 5G telecom readiness with QuantaCipher.",
  alternates: { canonical: "/pqc" },
  openGraph: {
    title: "Post-Quantum Security (PQC) | QuantaLabs",
    description:
      "8-layer CBOM discovery, pure-Rust NIST FIPS 203/204 migration SDKs, CI/CD monitoring, and 5G telecom security with QuantaCipher.",
    url: "/pqc",
  },
};

const inlineLinkClass =
  "underline decoration-[#D9F94C] decoration-2 underline-offset-4 font-medium text-[#0D0F0C] hover:bg-[#D9F94C]/40 transition-colors rounded-xs px-0.5";

export default function PqcPage() {
  return (
    <article className="pt-32 sm:pt-36 pb-28 bg-transparent text-[#0D0F0C] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Wide Editorial Header */}
        <header className="max-w-4xl mb-10 sm:mb-14">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#4E6300] font-semibold block mb-4">
            Post-Quantum Security Practice
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-display font-light tracking-tight text-[#0D0F0C] mb-6 leading-[1.06]">
            Post-Quantum Cryptography &amp; Cryptographic Visibility
          </h1>
          <p className="text-lg sm:text-xl text-[#4A4F44] leading-relaxed max-w-3xl">
            Encrypted traffic and long-lived records captured today can be decrypted once fault-tolerant quantum computers arrive. Transitioning safely starts with knowing where vulnerable cryptography lives across your systems.
          </p>
        </header>

        {/* Full-Width Realistic Photo */}
        <figure className="mb-16 sm:mb-20">
          <div className="rounded-3xl overflow-hidden border border-[#E4E8DA] shadow-sm bg-white">
            <img
              src="/images/pqc-security-photo.jpg"
              alt="Modern enterprise server and fiber-optic network infrastructure"
              className="w-full h-[260px] sm:h-[440px] lg:h-[520px] object-cover"
            />
          </div>
        </figure>

        {/* Wide 12-Column Editorial Layout + Sticky Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 8 Cols: Flowing Editorial Narrative */}
          <div className="lg:col-span-8 min-w-0 space-y-14 text-base sm:text-lg text-[#4A4F44] leading-[1.85]">
            <section id="visibility">
              <h2 className="text-2xl sm:text-4xl font-display font-light text-[#0D0F0C] mb-5">
                The migration gap: visibility before replacement
              </h2>
              <p className="mb-5">
                With NIST standardizing FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA), quantum-resistant cryptographic primitives are ready for engineering teams to adopt. Yet most organizations stall at step one: they do not have an accurate inventory of where legacy RSA and ECC keys actually live.
              </p>
              <p className="mb-5">
                Vulnerable cryptography is rarely isolated in one file. It spans third-party dependencies, application source code, TLS and SSH configurations, X.509 certificates, keystores, container images, and compiled binaries. Replacing algorithms blindly risks breaking authentication, session resumption, or downstream integrations.
              </p>
              <p>
                Our approach treats post-quantum migration as a structured three-stage engineering workflow: inventory your cryptographic surface first, upgrade locally with verified primitives, and monitor every release thereafter.
              </p>
            </section>

            <hr className="border-[#E4E8DA]" />

            <section id="inventory">
              <span className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold block mb-3">
                Stage 01 &middot; Inventory (QuantaCipher Insight)
              </span>
              <h2 className="text-2xl sm:text-4xl font-display font-light text-[#0D0F0C] mb-5">
                8-layer cryptographic discovery and offline CBOMs
              </h2>
              <p className="mb-5">
                <a
                  href="https://www.quantacipher.com/products/insight"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={inlineLinkClass}
                >
                  QuantaCipher Insight
                </a>{" "}
                scans public and private GitHub or GitLab repositories, uploaded source archives, or existing CycloneDX 1.6 CBOM files. Its 8-layer discovery pipeline inspects package dependencies, source code across seven languages (C/C++, C#, Go, Java, JS/TS, Python, and Rust), TLS/JWT/SSH configurations, X.509 certificates and keys, compiled binaries, and live endpoints, while explicitly reporting any coverage gaps.
              </p>
              <p className="mb-5">
                Every scan exports standard CycloneDX 1.6 CBOM (JSON), SARIF 2.1.0 alerts, executive PDFs, and CSV reports. You can inspect any CBOM interactively in the browser with the{" "}
                <a
                  href="https://www.quantacipher.com/cbom-viewer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={inlineLinkClass}
                >
                  QuantaCipher CBOM Viewer
                </a>
                , review real-world scans of Nginx, Keycloak, and Open5GS in our{" "}
                <a
                  href="https://www.quantacipher.com/case-studies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={inlineLinkClass}
                >
                  CBOM case studies
                </a>
                , or evaluate discovery precision and recall openly on the{" "}
                <a
                  href="https://quantalabss.github.io/cbom-index/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={inlineLinkClass}
                >
                  cbom-index benchmark
                </a>
                .
              </p>
              <p>
                For sensitive or air-gapped environments, the standalone <code className="font-mono text-sm text-[#0D0F0C]">qcbom</code> binary runs 100% offline with a 90-day offline licence file, and optional AI triage can be pointed to your own local model (such as Ollama or vLLM) or switched off completely. Hosted scans clone into ephemeral storage and delete source directories immediately after completion.
              </p>
            </section>

            <hr className="border-[#E4E8DA]" />

            <section id="migration">
              <span className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold block mb-3">
                Stage 02 &middot; Migration (Zero-Trust Local SDKs)
              </span>
              <h2 className="text-2xl sm:text-4xl font-display font-light text-[#0D0F0C] mb-5">
                Pure-Rust NIST FIPS 203 &amp; 204 cryptography in your runtime
              </h2>
              <p className="mb-5">
                QuantaCipher delivers pure-Rust implementations of NIST FIPS 203 (<code className="font-mono text-sm text-[#0D0F0C]">ML-KEM-768</code>, <code className="font-mono text-sm text-[#0D0F0C]">ML-KEM-1024</code>), hybrid X25519 + ML-KEM-768 (<code className="font-mono text-sm text-[#0D0F0C]">X-Wing</code>) with AES-256-GCM, and NIST FIPS 204 (<code className="font-mono text-sm text-[#0D0F0C]">ML-DSA-44/65/87</code>) alongside Falcon-512, with zero OpenSSL dependency.
              </p>
              <p className="mb-5">
                All encryption, decryption, signing, and key rotation execute 100% locally inside client application or WebAssembly memory: plaintext and private keys never leave your machine. Built-in <code className="font-mono text-sm text-[#0D0F0C]">SecurityPolicy</code> enforcement prevents downgrade attacks, while <code className="font-mono text-sm text-[#0D0F0C]">rewrapSecure</code> and <code className="font-mono text-sm text-[#0D0F0C]">rewrapVault</code> upgrade existing ciphertexts in local memory without exposing plaintext. This architecture is covered by our provisional patent application titled <em>Cross-Runtime, Dual-Mode Post-Quantum Data Isolation</em>.
              </p>
              <p>
                Native packages (v2.1.0) are published for Rust, WebAssembly, TypeScript/JavaScript, and Python on{" "}
                <a
                  href="https://github.com/quantalabss/quantacipher"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={inlineLinkClass}
                >
                  GitHub
                </a>{" "}
                (documented in the{" "}
                <a
                  href="https://quantalabs.gitbook.io/quantalabs-docs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={inlineLinkClass}
                >
                  QuantaCipher Docs
                </a>
                ), and teams running C, C++, Java, or COBOL can integrate via the compiled C-ABI shared library or a local Unix domain socket.
              </p>
            </section>

            <hr className="border-[#E4E8DA]" />

            <section id="monitoring">
              <span className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold block mb-3">
                Stage 03 &middot; Monitoring, Compliance &amp; 5G
              </span>
              <h2 className="text-2xl sm:text-4xl font-display font-light text-[#0D0F0C] mb-5">
                Continuous CI/CD posture and 5G telecom readiness
              </h2>
              <p className="mb-5">
                Once systems are migrated, automated pull-request checks via <code className="font-mono text-sm text-[#0D0F0C]">quantacipher-action</code> (Apache-2.0) prevent legacy cryptography regressions before code merges, emit SARIF 2.1.0 alerts, and track posture trends across repositories. Findings map directly to CNSA 2.0, NIST FIPS 203/204, ISO 27001 A.10, and CERT-In guidance, with gateway receipt hashes anchored to Sigstore Rekor.
              </p>
              <p className="mb-5">
                For telecom operators, our{" "}
                <a
                  href="https://www.quantacipher.com/products/5g"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={inlineLinkClass}
                >
                  5G PQC Suite
                </a>{" "}
                provides pure-software post-quantum modules for 5G Standalone core networks: concealing subscriber identities over the air without SIM replacements (SUCI), securing microservice authorization across the core control plane (SBA), and protecting international roaming interconnects across IPX hubs (N32 SEPP).
              </p>
              <p className="text-base text-[#5E6457]">
                Third-party security assurance: Our open-source MIT core, WebAssembly, JavaScript SDK, and Python packages pass 220 NIST ACVP test vectors and have been independently audited by{" "}
                <a
                  href="https://quantakrypto.com/audits/quantalabss/quantacipher"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={inlineLinkClass}
                >
                  QuantaKrypto
                </a>{" "}
                (also summarized in the{" "}
                <a
                  href="https://www.quantacipher.com/security"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={inlineLinkClass}
                >
                  Security &amp; Trust Pack
                </a>
                ).
              </p>
            </section>
          </div>

          {/* Right 4 Cols: Sticky Editorial Sidebar */}
          <aside className="lg:col-span-4 min-w-0 lg:sticky lg:top-28 self-start space-y-6">
            <div className="bg-white border border-[#E4E8DA] rounded-3xl p-7 shadow-sm space-y-6">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-[#5E6457] mb-3">
                  On This Page
                </div>
                <nav className="space-y-2.5 text-sm font-medium">
                  <a href="#visibility" className="block text-[#4A4F44] hover:text-[#0D0F0C] transition-colors">
                    Visibility before replacement
                  </a>
                  <a href="#inventory" className="block text-[#4A4F44] hover:text-[#0D0F0C] transition-colors">
                    8-layer CBOM discovery
                  </a>
                  <a href="#migration" className="block text-[#4A4F44] hover:text-[#0D0F0C] transition-colors">
                    Zero-trust local SDKs (v2.1.0)
                  </a>
                  <a href="#monitoring" className="block text-[#4A4F44] hover:text-[#0D0F0C] transition-colors">
                    CI/CD monitoring &amp; 5G security
                  </a>
                </nav>
              </div>

              <div className="border-t border-[#E4E8DA] pt-5 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#5E6457]">Standards</span>
                  <span className="font-mono text-[#0D0F0C] font-medium">FIPS 203 / 204</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#5E6457]">SDKs (v2.1.0)</span>
                  <span className="font-mono text-[#0D0F0C] font-medium">Rust, JS, WASM, Py</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#5E6457]">Verification</span>
                  <span className="font-mono text-[#0D0F0C] font-medium">220 NIST ACVP</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#5E6457]">Audit</span>
                  <span className="font-mono text-[#4E6300] font-medium">QuantaKrypto</span>
                </div>
              </div>

              <div className="border-t border-[#E4E8DA] pt-5 flex flex-col gap-3">
                <a
                  href="https://www.quantacipher.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#D9F94C] text-[#0D0F0C] font-mono text-xs uppercase tracking-widest font-medium hover:bg-[#0D0F0C] hover:text-[#D9F94C] transition-colors"
                >
                  <span>Explore QuantaCipher</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#E4E8DA] text-[#0D0F0C] font-mono text-xs uppercase tracking-widest hover:border-[#0D0F0C] transition-colors"
                >
                  <span>Contact Us for PQC Migration</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
