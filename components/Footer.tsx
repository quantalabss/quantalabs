// DATE: 2026-12-20 | VERSION: 3.3
"use client";

import Link from "next/link";
import { ArrowUpRight, ShieldCheck, MapPin } from "lucide-react";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
);

export default function Footer() {
  return (
    <footer className="bg-transparent pt-20 pb-10 text-[#0D0F0C] font-sans relative">
      <div className="absolute bottom-0 left-0 w-[min(600px,100vw)] h-[260px] bg-[#D9F94C]/12 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8 mb-16">

          {/* Brand Col */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <svg
                width="36"
                height="36"
                viewBox="175 195 674 635"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="flex-shrink-0"
              >
                <path
                  d="M383.351 303.907C431.361 192.364 590.333 194.748 634.978 307.681L693.104 454.72C698.647 468.74 706.468 481.749 716.251 493.22L790.372 580.129C870.165 673.688 794.838 816.711 672.55 803.839L528.079 788.631C518.553 787.628 508.947 787.628 499.421 788.631L341.991 805.203C221.482 817.888 145.708 678.634 221.809 584.336L297.536 490.501C305.358 480.809 311.821 470.094 316.745 458.654L383.351 303.907Z"
                  fill="#D9F94C"
                  stroke="#0D0F0C"
                  strokeWidth="1.5"
                />
                <ellipse cx="512" cy="589" rx="135" ry="139" fill="#0D0F0C" />
                <path
                  d="M564.5 588.613C564.5 616.503 541.89 639.113 514 639.113C486.11 639.113 463.5 616.503 463.5 588.613C463.5 560.722 486.11 538.113 514 538.113C541.89 538.113 564.5 560.722 564.5 588.613Z"
                  fill="#D9F94C"
                />
              </svg>
              <span className="text-xl font-display font-normal tracking-tight text-[#0D0F0C]">
                Quantalabs<span className="text-[#4E6300]">.</span>
              </span>
            </div>
            <p className="text-xs text-[#4A4F44] font-mono leading-relaxed tracking-wider uppercase max-w-sm mb-8">
              Quantum &amp; AI Lab. Quantum computing and post-quantum cryptography.
            </p>

            <div className="flex flex-col mb-8 gap-5">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#4E6300]" />
                  <span className="text-[11px] uppercase font-mono tracking-[0.15em] text-[#0D0F0C] font-semibold">DPIIT Recognized Startup</span>
                </div>
                <span className="text-[11px] text-[#5E6457] font-mono tracking-[0.1em] uppercase pl-6">
                  #StartupIndia &bull; Govt. of India
                </span>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                    <span className="w-2 h-2 rounded-full bg-[#76b900]" />
                  </span>
                  <span className="text-[11px] uppercase font-mono tracking-[0.15em] text-[#0D0F0C] font-semibold">NVIDIA Inception Member</span>
                </div>
                <div className="pl-6 pt-0.5">
                  <img
                    src="/logos/nvidia-inception.svg"
                    alt="NVIDIA Inception Program Member"
                    className="h-6 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
                  />
                </div>
              </div>
            </div>

            <div className="max-w-sm">
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-[#4E6300]" />
                <span className="text-[11px] uppercase font-mono tracking-[0.15em] text-[#0D0F0C] font-semibold">Registered Office</span>
              </div>
              <p className="text-[11px] text-[#5E6457] font-mono leading-relaxed tracking-wider uppercase pl-6">
                1st Floor, Smartspaces, 57-A, KS Ramasamy St,<br />
                Kuppakonanpudur, Coimbatore North,<br />
                Coimbatore &ndash; 641038, Tamil Nadu
              </p>
            </div>
          </div>

          {/* Links Col 1 */}
          <div>
            <h4 className="text-[11px] uppercase font-mono tracking-[0.2em] text-[#5E6457] mb-6 font-semibold">Products</h4>
            <ul className="space-y-6">
              <li>
                <Link href="/quantum" className="block group">
                  <div className="text-sm text-[#0D0F0C] group-hover:text-[#4E6300] transition-colors font-medium mb-1">Quantum Computing</div>
                  <div className="text-xs text-[#4A4F44] leading-relaxed group-hover:text-[#0D0F0C] transition-colors">QSynx compiler &amp; QEC research.</div>
                </Link>
              </li>
              <li>
                <a href="https://www.quantacipher.com" target="_blank" rel="noopener noreferrer" className="block group">
                  <div className="text-sm text-[#0D0F0C] group-hover:text-[#4E6300] transition-colors font-medium mb-1">QuantaCipher</div>
                  <div className="text-xs text-[#4A4F44] leading-relaxed group-hover:text-[#0D0F0C] transition-colors">CBOM discovery, PQC migration, monitoring &amp; compliance.</div>
                </a>
              </li>
              <li>
                <a href="https://www.quantacipher.com/products/5g" target="_blank" rel="noopener noreferrer" className="block group">
                  <div className="text-sm text-[#0D0F0C] group-hover:text-[#4E6300] transition-colors font-medium mb-1">5G PQC Suite</div>
                  <div className="text-xs text-[#4A4F44] leading-relaxed group-hover:text-[#0D0F0C] transition-colors">Telecom SUCI, SBA, SEPP &amp; CBOM security modules.</div>
                </a>
              </li>
              <li>
                <Link href="/tools" className="block group">
                  <div className="text-sm text-[#0D0F0C] group-hover:text-[#4E6300] transition-colors font-medium mb-1">Tools Directory</div>
                  <div className="text-xs text-[#4A4F44] leading-relaxed group-hover:text-[#0D0F0C] transition-colors">All quantum &amp; PQC tools.</div>
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Col 2: Services */}
          <div>
            <h4 className="text-[11px] uppercase font-mono tracking-[0.2em] text-[#5E6457] mb-6 font-semibold">Services</h4>
            <ul className="space-y-6">
              <li>
                <Link href="/services/pqc-migration" className="block group">
                  <div className="text-sm text-[#0D0F0C] group-hover:text-[#4E6300] transition-colors font-medium mb-1">PQC Migration</div>
                  <div className="text-xs text-[#4A4F44] leading-relaxed group-hover:text-[#0D0F0C] transition-colors">Turnkey NIST FIPS 203/204 transition.</div>
                </Link>
              </li>
              <li>
                <a href="https://cloud.quantalabs.cc" target="_blank" rel="noopener noreferrer" className="block group">
                  <div className="text-sm text-[#0D0F0C] group-hover:text-[#4E6300] transition-colors font-medium mb-1">Cloud &amp; Security</div>
                  <div className="text-xs text-[#4A4F44] leading-relaxed group-hover:text-[#0D0F0C] transition-colors">Production AWS, Azure, GCP &amp; Cloudflare hardening.</div>
                </a>
              </li>
              <li>
                <Link href="/developer-program" className="block group">
                  <div className="text-sm text-[#0D0F0C] group-hover:text-[#4E6300] transition-colors font-medium mb-1">Developer Program</div>
                  <div className="text-xs text-[#4A4F44] leading-relaxed group-hover:text-[#0D0F0C] transition-colors">Free PQC migration training for devs &amp; teams.</div>
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Col 3: Company */}
          <div>
            <h4 className="text-[11px] uppercase font-mono tracking-[0.2em] text-[#5E6457] mb-6 font-semibold">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/company" className="block text-sm text-[#4A4F44] hover:text-[#4E6300] transition-colors font-medium">About Us</Link></li>
              <li><Link href="/pqc" className="block text-sm text-[#4A4F44] hover:text-[#4E6300] transition-colors font-medium">PQC Practice</Link></li>
              <li><Link href="/work" className="block text-sm text-[#4A4F44] hover:text-[#4E6300] transition-colors font-medium">Work</Link></li>
              <li><Link href="/research" className="block text-sm text-[#4A4F44] hover:text-[#4E6300] transition-colors font-medium">Research</Link></li>
              <li><Link href="/workshops" className="block text-sm text-[#4A4F44] hover:text-[#4E6300] transition-colors font-medium">Workshops</Link></li>
              <li><Link href="/blog" className="block text-sm text-[#4A4F44] hover:text-[#4E6300] transition-colors font-medium">Blog</Link></li>
              <li><Link href="/careers" className="block text-sm text-[#4A4F44] hover:text-[#4E6300] transition-colors font-medium">Careers</Link></li>
              <li><Link href="/press-kit" className="block text-sm text-[#4A4F44] hover:text-[#4E6300] transition-colors font-medium">Press Kit</Link></li>
            </ul>
          </div>

          {/* Links Col 4: Connect */}
          <div>
            <h4 className="text-[11px] uppercase font-mono tracking-[0.2em] text-[#5E6457] mb-6 font-semibold">Connect</h4>
            <ul className="space-y-4">
              <li><Link href="https://github.com/quantalabss" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-[#4A4F44] hover:text-[#0D0F0C] transition-colors"><GithubIcon className="w-3.5 h-3.5 text-[#5E6457]" /> GitHub <ArrowUpRight className="w-3 h-3 text-[#5E6457]" /></Link></li>
              <li><Link href="https://x.com/quantalabss" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-[#4A4F44] hover:text-[#0D0F0C] transition-colors"><TwitterIcon className="w-3.5 h-3.5 text-[#5E6457]" /> Twitter <ArrowUpRight className="w-3 h-3 text-[#5E6457]" /></Link></li>
              <li><Link href="https://linkedin.com/company/quantalabss" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-[#4A4F44] hover:text-[#0D0F0C] transition-colors"><LinkedinIcon className="w-3.5 h-3.5 text-[#5E6457]" /> LinkedIn <ArrowUpRight className="w-3 h-3 text-[#5E6457]" /></Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#E4E8DA]/70 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-mono text-[#5E6457] uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Quantalabs Private Limited. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs font-mono text-[#5E6457] uppercase tracking-widest hover:text-[#0D0F0C] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-xs font-mono text-[#5E6457] uppercase tracking-widest hover:text-[#0D0F0C] transition-colors">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
