"use client";

import React from "react";

interface StandardLogo {
  id: string;
  name: string;
  spec: string;
  renderLogo: () => React.ReactNode;
}

const STANDARD_LOGOS: StandardLogo[] = [
  {
    id: "nist",
    name: "National Institute of Standards & Technology",
    spec: "FIPS 203 / 204 / 205",
    renderLogo: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
          <rect x="3" y="6" width="12" height="3.5" rx="0.75" fill="currentColor" />
          <rect x="17" y="6" width="12" height="3.5" rx="0.75" fill="currentColor" />
          <rect x="3" y="14" width="17" height="3.5" rx="0.75" fill="#4E6300" />
          <rect x="22" y="14" width="7" height="3.5" rx="0.75" fill="currentColor" />
          <rect x="3" y="22" width="9" height="3.5" rx="0.75" fill="currentColor" />
          <rect x="14" y="22" width="15" height="3.5" rx="0.75" fill="#4E6300" />
        </svg>
        <span className="text-lg font-sans font-extrabold tracking-[0.14em] text-[#0D0F0C]">
          NIST
        </span>
      </div>
    ),
  },
  {
    id: "3gpp",
    name: "3rd Generation Partnership Project",
    spec: "5G SA TS 33.501",
    renderLogo: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.75" strokeDasharray="3 2" />
          <ellipse cx="16" cy="16" rx="12" ry="5" stroke="#4E6300" strokeWidth="1.75" />
          <ellipse cx="16" cy="16" rx="5" ry="12" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="text-lg font-sans font-extrabold tracking-tight text-[#0D0F0C]">
          3GPP
        </span>
      </div>
    ),
  },
  {
    id: "ietf",
    name: "Internet Engineering Task Force",
    spec: "RFC 9180 & PQC TLS 1.3",
    renderLogo: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="16" cy="16" r="7.5" stroke="#4E6300" strokeWidth="1.5" strokeDasharray="2.5 2" />
          <line x1="16" y1="4" x2="16" y2="28" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.45" />
          <line x1="4" y1="16" x2="28" y2="16" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.45" />
        </svg>
        <span className="text-lg font-mono font-bold tracking-[0.12em] text-[#0D0F0C]">
          IETF
        </span>
      </div>
    ),
  },
  {
    id: "tec",
    name: "Telecommunication Engineering Centre",
    spec: "TEC 910018:2025",
    renderLogo: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11.5" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="16" cy="16" r="7" stroke="#4E6300" strokeWidth="1.5" />
          <circle cx="16" cy="16" r="2.5" fill="currentColor" />
          <line x1="16" y1="6" x2="16" y2="26" stroke="#4E6300" strokeWidth="1.25" />
          <line x1="6" y1="16" x2="26" y2="16" stroke="#4E6300" strokeWidth="1.25" />
        </svg>
        <span className="text-lg font-mono font-bold tracking-[0.16em] text-[#0D0F0C]">
          TEC
        </span>
      </div>
    ),
  },
  {
    id: "etsi",
    name: "European Telecommunications Standards Institute",
    spec: "CYBER-QSC",
    renderLogo: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
          <line x1="16" y1="27" x2="16" y2="11" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="16" cy="9" r="3" fill="#4E6300" />
          <path d="M10.5 14C9 16 8.2 18.5 8.2 21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M21.5 14C23 16 23.8 18.5 23.8 21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M6.5 11C4.5 14 3.5 17.5 3.5 21.5" stroke="#4E6300" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M25.5 11C27.5 14 28.5 17.5 28.5 21.5" stroke="#4E6300" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span className="text-lg font-sans font-extrabold tracking-[0.12em] text-[#0D0F0C]">
          ETSI
        </span>
      </div>
    ),
  },
  {
    id: "gsma",
    name: "GSM Association",
    spec: "FS.37 Post-Quantum",
    renderLogo: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
          <path d="M7 16C7 11 11 7 16 7C20.2 7 23.7 9.8 24.7 13.7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M25 16C25 21 21 25 16 25C11.8 25 8.3 22.2 7.3 18.3" stroke="#4E6300" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="16" cy="16" r="3.2" fill="currentColor" />
        </svg>
        <span className="text-lg font-sans font-extrabold tracking-[0.08em] text-[#0D0F0C]">
          GSMA
        </span>
      </div>
    ),
  },
  {
    id: "bsi",
    name: "BSI Germany",
    spec: "BSI TR-02102",
    renderLogo: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
          <path d="M16 4L26 7.8V15.4C26 21.6 21.5 26.8 16 29C10.5 26.8 6 21.6 6 15.4V7.8L16 4Z" stroke="currentColor" strokeWidth="1.9" />
          <path d="M16 8L22.5 10.5V15.4C22.5 19.7 19.6 23.3 16 25C12.4 23.3 9.5 19.7 9.5 15.4V10.5L16 8Z" stroke="#4E6300" strokeWidth="1.5" />
        </svg>
        <span className="text-lg font-sans font-extrabold tracking-[0.14em] text-[#0D0F0C]">
          BSI
        </span>
      </div>
    ),
  },
  {
    id: "anssi",
    name: "ANSSI France",
    spec: "National PQC Guidelines",
    renderLogo: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
          <path d="M16 4L26 7.8V15.4C26 21.6 21.5 26.8 16 29C10.5 26.8 6 21.6 6 15.4V7.8L16 4Z" fill="currentColor" />
          <rect x="10.5" y="10.5" width="3.3" height="10.5" fill="#5B7CFA" />
          <rect x="14.3" y="10.5" width="3.3" height="10.5" fill="#FFFFFF" />
          <rect x="18.2" y="10.5" width="3.3" height="10.5" fill="#4E6300" />
        </svg>
        <span className="text-lg font-sans font-extrabold tracking-[0.1em] text-[#0D0F0C]">
          ANSSI
        </span>
      </div>
    ),
  },
  {
    id: "iso",
    name: "ISO / IEC",
    spec: "ISO/IEC 14888 & 18033",
    renderLogo: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="24" height="20" rx="3" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="16" cy="16" r="7" stroke="#4E6300" strokeWidth="1.5" strokeDasharray="2.5 1.5" />
          <ellipse cx="16" cy="16" rx="7" ry="3" stroke="currentColor" strokeWidth="1.4" />
        </svg>
        <span className="text-base font-sans font-extrabold tracking-[0.08em] text-[#0D0F0C]">
          ISO/IEC
        </span>
      </div>
    ),
  },
  {
    id: "ieee",
    name: "IEEE Standards Association",
    spec: "IEEE P2883 & P3120",
    renderLogo: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
          <path d="M16 4L27 16L16 28L5 16L16 4Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M16 9L22.5 16L16 23L9.5 16L16 9Z" stroke="#4E6300" strokeWidth="1.4" />
          <circle cx="16" cy="16" r="2.5" fill="currentColor" />
        </svg>
        <span className="text-lg font-sans font-extrabold tracking-[0.1em] text-[#0D0F0C]">
          IEEE
        </span>
      </div>
    ),
  },
  {
    id: "csa",
    name: "Cloud Security Alliance",
    spec: "Quantum-Safe WG",
    renderLogo: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
          <path d="M9.5 22.5H23C25.8 22.5 28 20.3 28 17.5C28 15 26.2 13 23.9 12.5C23.3 8.8 20.1 6 16.2 6C12.9 6 10.1 8.1 9 11.1C6.4 11.7 4.5 14 4.5 16.8C4.5 20 7.1 22.5 10.3 22.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M16 12.5L20 15.2V19C20 21.4 18.2 23.2 16 24C13.8 23.2 12 21.4 12 19V15.2L16 12.5Z" fill="#4E6300" />
        </svg>
        <span className="text-lg font-mono font-bold tracking-[0.14em] text-[#0D0F0C]">
          CSA
        </span>
      </div>
    ),
  },
  {
    id: "sigstore",
    name: "Linux Foundation / Sigstore",
    spec: "Rekor Transparency",
    renderLogo: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
          <path d="M6 12V6H12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20 6H26V12" stroke="#4E6300" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 20V26H20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 26H6V20" stroke="#4E6300" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="12.5" y="12.5" width="7" height="7" rx="1" fill="currentColor" />
        </svg>
        <span className="text-base font-sans font-bold tracking-tight text-[#0D0F0C]">
          Sigstore
        </span>
      </div>
    ),
  },
];

export default function WhoWeFor() {
  return (
    <section className="py-24 sm:py-32 bg-transparent relative">
      <div className="absolute top-1/3 left-0 w-[min(520px,100vw)] h-[320px] bg-[#D9F94C]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="mb-14 sm:mb-16 max-w-2xl">
          <h2 className="text-3xl sm:text-5xl font-display font-light text-[#0D0F0C] leading-[1.12] tracking-tight mb-4">
            Aligned with sovereign{" "}
            <span className="text-[#4E6300]">cryptographic standards.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#4A4F44] font-normal leading-relaxed">
            Adhering to NIST FIPS 203/204, 3GPP 5G Standalone security specifications, and global quantum-readiness mandates.
          </p>
        </div>

        {/* Clean Rounded Architectural Logo Grid */}
        <div className="rounded-3xl border border-[#E4E8DA] overflow-hidden bg-white shadow-xs">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {STANDARD_LOGOS.map((item) => (
              <div
                key={item.id}
                title={`${item.name}, ${item.spec}`}
                aria-label={`${item.name} (${item.spec})`}
                className="group relative flex flex-col items-center justify-center h-32 px-5 border-r border-b border-[#E4E8DA] hover:bg-[#F6F8F0] transition-colors duration-300 cursor-default"
              >
                <div className="text-[#0D0F0C] opacity-75 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-300">
                  {item.renderLogo()}
                </div>
                <span className="absolute bottom-2.5 text-[9px] font-mono uppercase tracking-widest text-[#4E6300] opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                  {item.spec}
                </span>
              </div>
            ))}
          </div>

          {/* Quantum & Verification Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 bg-white border-t border-[#E4E8DA]">
            {[
              { label: "OpenQASM 2.0 / 3.0", sub: "Fault-Tolerant IR & Parsing" },
              { label: "Rust + PyO3", sub: "QSynx & QuantaCipher Core" },
              { label: "26-Circuit Suite", sub: "Reproducible QSynx Benchmarks" },
              { label: "220 NIST ACVP Vectors", sub: "FIPS 203 / 204 Verification" },
            ].map((badge) => (
              <div key={badge.label} className="p-5 border-r last:border-r-0 border-[#E4E8DA]">
                <div className="text-xs font-mono font-semibold text-[#0D0F0C]">{badge.label}</div>
                <div className="text-[11px] font-mono text-[#5A6156] mt-1">{badge.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
