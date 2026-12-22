import { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  ArrowUpRight,
  ArrowRight,
  Cpu,
  Network,
  MapPin,
  Building2,
  Award,
  Layers
} from "lucide-react";

export const metadata: Metadata = {
  title: "Company",
  description:
    "QuantaLabs Private Limited is a Quantum & AI Lab in Coimbatore building QuantaCipher for AI-assisted post-quantum cryptography migration.",
  alternates: { canonical: "/company" },
};

export default function AboutUsPage() {
  return (
    <div className="bg-transparent min-h-screen pt-32 pb-24 text-[#141413] font-sans selection:bg-[#C04A2B] selection:text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Header */}
        <div className="mb-16 pb-12 border-b border-gray-200">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 mb-8 shadow-sm">
            <span className="w-1.5 h-1.5 bg-[#C04A2B]"></span>
            <span className="text-[10px] tracking-[0.2em] text-gray-500 uppercase font-mono font-medium">
              About QuantaLabs &bull; R2P Foundry
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-medium tracking-tight text-[#141413] leading-[1.08] mb-8">
            Quantum Computing Software <span className="text-[#C04A2B]">&amp;</span> Post-Quantum Security.
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl font-normal leading-relaxed">
            <strong>QuantaLabs Private Limited</strong> is a research-led quantum computing software company based in Coimbatore, India (incorporated May 2026), engineering <strong>fault-tolerant quantum compilation tools</strong> alongside <strong>post-quantum cryptography and migration</strong>.
          </p>
        </div>

        {/* Core Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          <div className="p-6 bg-white border border-[#e8e6dc] shadow-sm relative overflow-hidden group hover:border-[#C04A2B] transition-colors">
            <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-2">Standardization</div>
            <div className="text-2xl sm:text-3xl font-display font-medium text-[#141413] mb-1">FIPS 203/204</div>
            <div className="text-xs text-gray-500 font-sans">NIST ML-KEM &amp; ML-DSA Standard Compliance</div>
          </div>

          <div className="p-6 bg-white border border-[#e8e6dc] shadow-sm relative overflow-hidden group hover:border-[#C04A2B] transition-colors">
            <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-2">Engine Latency</div>
            <div className="text-2xl sm:text-3xl font-display font-medium text-[#141413] mb-1">132 µs</div>
            <div className="text-xs text-gray-500 font-sans">Pure Rust Zero-Trust Enclave Runtime</div>
          </div>

          <div className="p-6 bg-white border border-[#e8e6dc] shadow-sm relative overflow-hidden group hover:border-[#C04A2B] transition-colors">
            <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-2">Telecom Suites</div>
            <div className="text-2xl sm:text-3xl font-display font-medium text-[#141413] mb-1">4 Modules</div>
            <div className="text-xs text-gray-500 font-sans">5G SUCI, SBA, SEPP &amp; CBOM Carrier Defense</div>
          </div>

          <div className="p-6 bg-white border border-[#e8e6dc] shadow-sm relative overflow-hidden group hover:border-[#C04A2B] transition-colors">
            <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-2">Mathematical Assurance</div>
            <div className="text-2xl sm:text-3xl font-display font-medium text-[#141413] mb-1">100% Invariance</div>
            <div className="text-xs text-gray-500 font-sans">Lean4 &amp; Coq Mechanized Proof Verification</div>
          </div>
        </div>

        {/* Content Layout */}
        <div className="flex flex-col lg:flex-row gap-16 mb-24">

          {/* Sidebar Meta */}
          <div className="w-full lg:w-1/3 space-y-6">
            <div className="bg-white border border-[#C04A2B] p-8 shadow-sm space-y-8 relative overflow-hidden group">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>

              <div className="relative z-10">
                <h3 className="font-mono text-[10px] text-[#141413] font-semibold uppercase tracking-widest mb-2 flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5 text-[#C04A2B]" /> Legal Entity
                </h3>
                <p className="text-sm font-medium text-gray-700">
                  QuantaLabs Private Limited
                </p>
                <p className="text-[11px] font-mono text-gray-400 mt-1 uppercase tracking-wider">
                  Incorporated May 2026 &bull; Coimbatore, India
                </p>
              </div>

              <div className="relative z-10">
                <h3 className="font-mono text-[10px] text-[#141413] font-semibold uppercase tracking-widest mb-2 flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#C04A2B]" /> Registered Office
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed font-sans">
                  1st Floor, Smartspaces, 57-A, KS Ramasamy St,<br />
                  Kuppakonanpudur, Coimbatore North,<br />
                  Coimbatore &ndash; 641038, Tamil Nadu, India
                </p>
              </div>

              <div className="relative z-10">
                <h3 className="font-mono text-[10px] text-[#141413] font-semibold uppercase tracking-widest mb-2 flex items-center gap-2">
                  <Award className="w-3.5 h-3.5 text-[#C04A2B]" /> Institutional Backing
                </h3>
                <div className="space-y-3 mt-3">
                  <div className="p-3 bg-[#FAF9F5] border border-[#e8e6dc] rounded">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#141413]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C04A2B]" />
                      DPIIT-Recognised Startup
                    </div>
                    <div className="text-[10px] text-gray-500 font-mono mt-0.5 uppercase tracking-wider">
                      MSME/Udyam &bull; GeM Seller &bull; StartupTN (ACE)
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10">
                <h3 className="font-mono text-[10px] text-[#141413] font-semibold uppercase tracking-widest mb-2">
                  Foundry Research Focus
                </h3>
                <ul className="text-xs font-mono text-gray-600 space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#C04A2B]"></span>
                    Fault-Tolerant Quantum Compilation (Clifford+T)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#C04A2B]"></span>
                    NIST FIPS 203/204 Lattice Primitives
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#C04A2B]"></span>
                    5G Carrier Security &amp; CBOM Discovery
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#C04A2B]"></span>
                    Falcon-512 Threshold Signatures
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#C04A2B]"></span>
                    Open-Access Preprints on Zenodo
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Main Article */}
          <div className="w-full lg:w-2/3">
            <article className="prose prose-gray max-w-none text-gray-600 font-normal leading-relaxed text-base space-y-8">

              <div>
                <h2 className="text-2xl sm:text-3xl font-display font-medium text-[#141413] mb-4">
                  The Research-to-Product (R2P) Imperative
                </h2>
                <p>
                  Theoretical cryptography is moving faster than at any point in history. The standardization of NIST FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA), alongside quantum computing milestones, has made legacy RSA and ECC infrastructure an immediate organizational liability under <em>Harvest Now, Decrypt Later</em> (HNDL) vectors.
                </p>
                <p className="mt-4">
                  Yet, a massive chasm exists between academic cryptography papers and battle-hardened enterprise deployment. Academic implementations are rarely side-channel resistant, lack cryptographic agility, cannot withstand carrier-grade throughput, and offer no turnkey migration path for zero-downtime environments.
                </p>
                <p className="mt-4">
                  <strong>QuantaLabs was founded to close that chasm.</strong> We do not engage in speculative AI or generic software services. We operate as an elite mathematical protocol and cryptographic engineering lab that translates theoretical breakthroughs into hardened, sovereign infrastructure.
                </p>
              </div>

              {/* R2P Lifecycle Steps */}
              <div className="my-10 p-8 bg-white border border-[#e8e6dc] shadow-sm">
                <h3 className="text-lg font-display font-medium text-[#141413] mb-6 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#C04A2B]" />
                  The QuantaLabs R2P Execution Framework
                </h3>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#141413] text-white flex items-center justify-center font-mono text-xs font-bold shrink-0">
                      01
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#141413] mb-1">Theoretical Mathematics &amp; Peer-Reviewed Research</h4>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        Formulating new lattice-hard problems and cryptographic protocols published on Zenodo and cryptographic archives, including <em>PQ-Sortition from NTRU Lattices</em> and <em>Learning with Correlated Errors (LCE)</em>.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#141413] text-white flex items-center justify-center font-mono text-xs font-bold shrink-0">
                      02
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#141413] mb-1">Mechanized Invariant Proofs (Lean4 &amp; Coq)</h4>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        Mathematically proving that consensus state machines and cryptographic boundary logic can never reach unauthorized states or violate safety and liveness invariants.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#141413] text-white flex items-center justify-center font-mono text-xs font-bold shrink-0">
                      03
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#141413] mb-1">Zero-Trust Systems Engineering in Pure Rust</h4>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        Implementing algorithms in constant-time, zero-C-FFI Rust and WebAssembly, delivering microsecond-scale execution inside volatile zeroized memory enclaves.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#C04A2B] text-white flex items-center justify-center font-mono text-xs font-bold shrink-0">
                      04
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#141413] mb-1">Deployment &amp; Fixed-Scope Pilots</h4>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        Delivering AI-assisted CBOM discovery, migration planning, monitoring, and compliance reporting with <strong>QuantaCipher</strong>.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-display font-medium text-[#141413] mb-4">
                  Two Core Capabilities
                </h2>
                <p>
                  Our platform focuses on AI-defended post-quantum security:
                </p>

                <div className="space-y-4 mt-6">
                  {/* Pillar 1: AI-Assisted PQC Migration */}
                  <div className="p-6 bg-white border border-[#e8e6dc] hover:border-[#C04A2B] transition-colors rounded-lg group">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Network className="w-4 h-4 text-[#C04A2B]" />
                        <h3 className="text-lg font-display font-medium text-[#141413]">
                          AI-Assisted PQC Migration &amp; CBOM
                        </h3>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 bg-[#FAF9F5] border border-[#e8e6dc] text-[#C04A2B] rounded">
                        Core Focus
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">
                      Automated CycloneDX 1.6 Cryptographic Bill of Materials (CBOM) discovery, risk prioritization, continuous posture monitoring, and compliance reporting aligned with NIST, India&apos;s TEC, and NQM.
                    </p>
                  </div>

                  {/* Pillar 2: QuantaCipher */}
                  <div className="p-6 bg-white border border-[#e8e6dc] hover:border-[#C04A2B] transition-colors rounded-lg group">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Cpu className="w-4 h-4 text-[#C04A2B]" />
                        <h3 className="text-lg font-display font-medium text-[#141413]">
                          QuantaCipher (Post-Quantum Security)
                        </h3>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 bg-[#FAF9F5] border border-[#e8e6dc] text-gray-600 rounded">
                        quantacipher.com
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      ML-KEM-1024 encryption, ML-DSA signing, crypto-agility, 8-layer CBOM scanning (<code className="font-mono text-xs">qcbom</code> + <code className="font-mono text-xs">cdxgen</code>), repository-wise migration planning, and audit trails. Member of the PKI Consortium (PKIC). Independently audited by QuantaKrypto (findings fixed); 220 NIST ACVP test cases (not CMVP-validated, not TEC certified). Provisional patent application filed 15 Sep 2026: <em>Cross-Runtime, Dual-Mode Post-Quantum Data Isolation</em> (No. 202641110463).
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
                      <Link href="https://pypi.org/project/quantacipher" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-black flex items-center gap-1">
                        PyPI <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link href="https://github.com/quantalabss/quantacipher" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-black flex items-center gap-1">
                        GitHub (MIT) <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link href="https://crates.io/crates/quantacipher-core" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-black flex items-center gap-1">
                        crates.io <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quote Block */}
              <blockquote className="border-l-4 border-[#C04A2B] pl-6 my-10 py-5 italic text-lg sm:text-xl text-[#141413] bg-white border border-y-gray-200 border-r-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>
                <div className="relative z-10 p-2 font-display">
                  &quot;We do not build speculative cryptography or generic wrappers. We engineer the deterministic, mathematically verified infrastructure necessary for sovereign systems to trust each other in a post-quantum world.&quot;
                </div>
              </blockquote>

              <div>
                <h2 className="text-2xl sm:text-3xl font-display font-medium text-[#141413] mb-4">
                  Frontier Research &amp; Open Science
                </h2>
                <p>
                  Unlike closed defense contractors, QuantaLabs maintains an active commitment to peer-reviewed science and public mathematical transparency. Our researchers formulate lattice reductions and publish preprints openly:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  <div className="p-4 bg-white border border-[#e8e6dc] rounded">
                    <span className="text-[10px] font-mono uppercase text-[#C04A2B] tracking-wider block mb-1">Preprint &bull; Zenodo</span>
                    <h4 className="text-sm font-semibold text-[#141413] mb-1">PQ-Sortition Protocol</h4>
                    <p className="text-xs text-gray-500">Post-quantum cryptographic sortition from NTRU lattices for Proof-of-Stake blockchains.</p>
                  </div>

                  <div className="p-4 bg-white border border-[#e8e6dc] rounded">
                    <span className="text-[10px] font-mono uppercase text-[#C04A2B] tracking-wider block mb-1">Preprint &bull; Zenodo</span>
                    <h4 className="text-sm font-semibold text-[#141413] mb-1">Learning with Correlated Errors</h4>
                    <p className="text-xs text-gray-500">A new lattice hard problem with worst-case hardness reductions for quantum cryptography.</p>
                  </div>
                </div>

                <div className="mt-6">
                  <Link
                    href="/research"
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#141413] hover:text-[#C04A2B] font-semibold transition-colors"
                  >
                    <span>Explore All Cryptographic Publications</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

            </article>
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="border border-[#C04A2B] bg-[#141413] text-white p-8 sm:p-12 shadow-sm relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-[10px] font-mono text-[#C04A2B] uppercase tracking-widest block mb-2 font-semibold">
              Mission-Critical Cryptographic Deployment
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-medium text-white mb-2">
              Ready to secure your infrastructure against quantum threats?
            </h3>
            <p className="text-sm text-gray-400 font-sans">
              Engage directly with our research cryptographers for carrier-grade 5G PQC migrations or institutional protocol audits.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
            <Link
              href="/contact"
              className="px-6 py-3 bg-[#C04A2B] text-white font-mono text-xs uppercase tracking-widest hover:bg-white hover:text-[#141413] transition-colors text-center font-medium shadow-sm"
            >
              Consult Cryptographers
            </Link>
            <Link
              href="/services"
              className="px-6 py-3 bg-white/10 text-white border border-white/20 font-mono text-xs uppercase tracking-widest hover:bg-white hover:text-[#141413] transition-colors text-center font-medium"
            >
              Explore Services
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
