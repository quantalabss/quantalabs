"use client";

interface StandardItem {
  code: string;
  name: string;
  standard: string;
  logoSvg?: string;
}

const CRYPTOGRAPHIC_STANDARDS: StandardItem[] = [
  { code: "NIST", name: "National Institute of Standards & Technology", standard: "FIPS 203 / 204 / 205 Standards", logoSvg: "/logos/standards/nist.svg" },
  { code: "3GPP", name: "3rd Generation Partnership Project", standard: "5G SA Security TS 33.501 Rel 18/19", logoSvg: "/logos/standards/3gpp.svg" },
  { code: "IETF", name: "Internet Engineering Task Force", standard: "RFC 9180 & PQC TLS 1.3 Drafts", logoSvg: "/logos/standards/ietf.svg" },
  { code: "TEC", name: "Telecommunication Engineering Centre", standard: "TEC 910018:2025 Quantum-Safe 5G", logoSvg: "/logos/standards/tec.svg" },
  { code: "LF", name: "Linux Foundation / Sigstore", standard: "Rekor Cryptographic Transparency", logoSvg: "/logos/standards/linuxfoundation.svg" },
  { code: "BSI", name: "BSI Germany", standard: "BSI TR-02102 Cryptographic Agility", logoSvg: "/logos/standards/bsi.svg" },
  { code: "GSMA", name: "GSM Association", standard: "FS.37 Post-Quantum Telco Guidelines", logoSvg: "/logos/standards/gsma.svg" },
  { code: "ANSSI", name: "ANSSI France", standard: "National PQC Transition Guidelines", logoSvg: "/logos/standards/anssi.svg" },
  { code: "ISO", name: "ISO / IEC", standard: "ISO/IEC 14888 & 18033 Lattice Crypto", logoSvg: "/logos/standards/iso.svg" },
  { code: "IEEE", name: "IEEE Standards Association", standard: "IEEE P2883 & P3120 Quantum-Safe", logoSvg: "/logos/standards/ieee.svg" },
  { code: "ETH", name: "Ethereum Foundation", standard: "Post-Quantum Account Abstraction", logoSvg: "/logos/standards/ethereum.svg" },
  { code: "CSA", name: "Cloud Security Alliance", standard: "Quantum-Safe Security WG (QSSWG)", logoSvg: "/logos/standards/csa.svg" },
  { code: "OASIS", name: "OASIS Open", standard: "KMIP Cryptographic Key Management", logoSvg: "/logos/standards/oasis.svg" },
  { code: "NVDA", name: "NVIDIA Inception", standard: "GPU Lattice & Homomorphic Acceleration", logoSvg: "/logos/standards/nvidia.svg" },
  { code: "GOV", name: "DPIIT #StartupIndia", standard: "Recognized Deep-Tech Entity (Govt of India)", logoSvg: "/logos/standards/startupindia.svg" },
  { code: "ETSI", name: "European Telecom Standards Institute", standard: "CYBER-QSC Quantum Safe Crypto", logoSvg: "/logos/standards/etsi.svg" },
];

function StandardEmblem({ item }: { item: StandardItem }) {
  return (
    <div className="w-12 h-12 rounded-xl bg-[#FAF9F5] border border-[#e8e6dc] flex items-center justify-center overflow-hidden shrink-0 shadow-sm group-hover:border-[#C04A2B] group-hover:scale-105 transition-all duration-300">
      {item.logoSvg ? (
        <img
          src={item.logoSvg}
          alt={`${item.name} logo`}
          className="w-full h-full object-contain p-1.5"
        />
      ) : (
        <span className="text-xs font-black text-[#C04A2B] font-mono tracking-tight">
          {item.code}
        </span>
      )}
    </div>
  );
}

export default function WhoWeFor() {
  const row1 = CRYPTOGRAPHIC_STANDARDS.slice(0, 8);
  const row2 = CRYPTOGRAPHIC_STANDARDS.slice(8, 16);

  const marqueeItems1 = [...row1, ...row1, ...row1];
  const marqueeItems2 = [...row2, ...row2, ...row2];

  return (
    <section className="py-20 sm:py-32 bg-transparent relative overflow-hidden border-t border-gray-100">

      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 bg-white border border-gray-200 mb-6 shadow-sm">
          <span className="w-1.5 h-1.5 bg-[#C04A2B]"></span>
          <span className="text-[10px] tracking-[0.2em] text-gray-500 uppercase font-mono font-medium">
            Standards &amp; Regulatory Alignment
          </span>
        </div>
        <h2
          className="text-4xl sm:text-5xl md:text-6xl font-display font-medium text-[#141413] leading-[1.15] tracking-tight mb-4"
        >
          Engineered to Sovereign
          <br />
          <span className="text-[#C04A2B]">Cryptographic Standards.</span>
        </h2>
        <p className="text-sm md:text-base text-gray-500 font-sans max-w-2xl mx-auto">
          Adhering to NIST FIPS 203/204, 3GPP 5G Standalone security specifications, and global institutional quantum-readiness mandates.
        </p>
      </div>

      {/* Marquee Area */}
      <div className="relative overflow-hidden flex flex-col gap-6 py-4">

        {/* Deep fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-56 bg-gradient-to-r from-[#FAF9F5] via-[#FAF9F5]/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-56 bg-gradient-to-l from-[#FAF9F5] via-[#FAF9F5]/80 to-transparent z-10 pointer-events-none" />

        {/* Row 1 (Moving Left) */}
        <div className="flex animate-marquee gap-6 w-max">
          {marqueeItems1.map((item, i) => (
            <div
              key={`row1-${i}`}
              className="flex items-center gap-4 px-6 py-4 rounded-xl border border-[#e8e6dc] bg-white shadow-sm whitespace-nowrap flex-shrink-0 group hover:border-[#C04A2B] hover:shadow-md transition-all duration-300 cursor-default"
            >
              <StandardEmblem item={item} />
              <div>
                <p className="text-sm font-semibold text-[#141413] leading-none tracking-tight">{item.name}</p>
                <p className="text-[11px] text-[#C04A2B] mt-1.5 font-medium tracking-wider uppercase font-mono">
                  {item.standard}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2 (Moving Right) */}
        <div className="flex gap-6 w-max ml-[-150px]" style={{ animation: "marquee 42s linear infinite reverse" }}>
          {marqueeItems2.map((item, i) => (
            <div
              key={`row2-${i}`}
              className="flex items-center gap-4 px-6 py-4 rounded-xl border border-[#e8e6dc] bg-white shadow-sm whitespace-nowrap flex-shrink-0 group hover:border-[#C04A2B] hover:shadow-md transition-all duration-300 cursor-default"
            >
              <StandardEmblem item={item} />
              <div>
                <p className="text-sm font-semibold text-[#141413] leading-none tracking-tight">{item.name}</p>
                <p className="text-[11px] text-[#C04A2B] mt-1.5 font-medium tracking-wider uppercase font-mono">
                  {item.standard}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
