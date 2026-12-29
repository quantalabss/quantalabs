"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ArrowUpRight, ArrowRight } from "lucide-react";

// Dropdown item interface
interface DropdownItem {
  title: string;
  href: string;
  description: string;
  badge?: string;
}

interface NavItem {
  name: string;
  href: string;
  dropdown?: DropdownItem[];
}

const NAV_ITEMS: NavItem[] = [
  {
    name: "Products",
    href: "/tools",
    dropdown: [
      {
        title: "Quantum Computing",
        description: "QSynx Clifford+T compiler & QEC research",
        href: "/quantum",
        badge: "quantum",
      },
      {
        title: "QuantaCipher",
        description: "CBOM discovery, PQC migration, monitoring & compliance",
        href: "https://www.quantacipher.com",
        badge: "quantacipher.com",
      },
      {
        title: "5G PQC Suite",
        description: "Telecom SUCI, SBA, SEPP & CBOM security modules",
        href: "https://www.quantacipher.com/products/5g",
        badge: "telecom",
      },
      {
        title: "Tools Directory",
        description: "All quantum computing and PQC tools",
        href: "/tools",
        badge: "tools",
      },
    ],
  },
  {
    name: "Services",
    href: "/services",
    dropdown: [
      {
        title: "Quantum Computing & QEC",
        description: "Clifford+T circuit compilation & quantum error correction research",
        href: "/quantum",
        badge: "quantum",
      },
      {
        title: "PQC Migration",
        description: "Turnkey FIPS 203/204 transition via QuantaCipher",
        href: "/services/pqc-migration",
      },
      {
        title: "Cloud & Security",
        description: "AWS, Azure, GCP & Cloudflare production hardening",
        href: "https://cloud.quantalabs.cc",
        badge: "cloud.quantalabs.cc",
      },
      {
        title: "Developer Program",
        description: "Free PQC migration training for devs & teams",
        href: "/developer-program",
        badge: "free training",
      },
    ],
  },
  {
    name: "Company",
    href: "/company",
    dropdown: [
      {
        title: "About Us",
        href: "/company",
        description: "Our mission and headquarters",
      },
      {
        title: "Blog",
        href: "/blog",
        description: "News and protocol updates",
      },
      {
        title: "Research",
        href: "/research",
        description: "PQC preprints and implementation reports",
      },
      {
        title: "Workshops",
        href: "/workshops",
        description: "Upcoming quantum security sessions (2027)",
      },
      {
        title: "Careers",
        href: "/careers",
        description: "Join the frontier of protocol engineering",
      },
    ],
  },
  {
    name: "Connect",
    href: "#",
    dropdown: [
      {
        title: "GitHub",
        description: "View our open-source tools",
        href: "https://github.com/quantalabss",
      },
      {
        title: "Twitter / X",
        description: "Follow for protocol updates",
        href: "https://x.com/quantalabss",
      },
      {
        title: "LinkedIn",
        description: "Professional networking",
        href: "https://linkedin.com/company/quantalabss",
      },
    ],
  },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 font-sans ${isScrolled
        ? "bg-white/90 backdrop-blur-md shadow-[0_4px_24px_rgba(13,15,12,0.03)]"
        : "bg-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-6">
          {/* 1. Logo */}
          <div className="flex-shrink-0 flex items-center min-w-0">
            <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group">
              <svg
                width="32"
                height="32"
                viewBox="175 195 674 635"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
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
              <span className="text-xl sm:text-2xl font-display font-normal tracking-tight text-[#0D0F0C]">
                Quantalabs<span className="text-[#4E6300]">.</span>
              </span>
            </Link>
          </div>

          {/* 2. Desktop Navigation (Pill Container) */}
          <nav className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F6F8F0]/90 backdrop-blur-sm border border-[#E4E8DA]">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.name}
                className="relative group"
                onMouseEnter={() => setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.dropdown ? (
                  <button
                    type="button"
                    className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                      activeDropdown === item.name
                        ? "bg-white text-[#0D0F0C] shadow-xs"
                        : "text-[#4A4F44] hover:text-[#0D0F0C]"
                    }`}
                  >
                    {item.name}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === item.name
                        ? "rotate-180 text-[#0D0F0C]"
                        : "text-[#5E6457]"
                        }`}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium text-[#4A4F44] hover:text-[#0D0F0C] transition-colors"
                  >
                    {item.name}
                  </Link>
                )}

                {/* Dropdown Menu */}
                {item.dropdown && (
                  <div
                    className={`absolute top-full left-0 w-80 pt-3 transition-all duration-200 origin-top-left ${activeDropdown === item.name
                      ? "opacity-100 scale-100 translate-y-0 visible"
                      : "opacity-0 scale-95 translate-y-2 invisible"
                      }`}
                  >
                    <div className="bg-white rounded-3xl border border-[#E4E8DA] shadow-xl p-2 flex flex-col gap-1">
                      {item.dropdown.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.title}
                          href={dropdownItem.href}
                          target={dropdownItem.href.startsWith("http") ? "_blank" : undefined}
                          rel={dropdownItem.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="block p-4 rounded-2xl bg-white hover:bg-[#F6F8F0] transition-all group/item"
                        >
                          <div className="text-[15px] font-display font-medium text-[#0D0F0C] transition-colors flex items-center justify-between mb-1">
                            <span className="flex items-center gap-2">
                              {dropdownItem.title}
                              {dropdownItem.badge && (
                                <span className="text-[10px] font-mono tracking-wider px-2.5 py-0.5 bg-[#F4FAD2] text-[#4E6300] border border-[#D9F94C] rounded-full lowercase">
                                  {dropdownItem.badge}
                                </span>
                              )}
                            </span>
                            {dropdownItem.href.startsWith("http") ? (
                              <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 translate-y-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 group-hover/item:translate-y-0 transition-all text-[#0D0F0C]" />
                            ) : (
                              <ArrowRight className="w-4 h-4 text-[#5E6457] group-hover/item:text-[#4E6300] group-hover/item:translate-x-0.5 transition-all" />
                            )}
                          </div>
                          <div className="text-xs text-[#4A4F44] font-sans leading-relaxed">
                            {dropdownItem.description}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* 3. Action Buttons */}
          <div className="hidden md:flex items-center gap-3.5">
            <Link
              href="/developer-program"
              className="px-5 py-2.5 rounded-full bg-white border border-[#E4E8DA] text-[#0D0F0C] text-xs font-mono uppercase tracking-wider font-medium hover:border-[#0D0F0C] hover:bg-[#F6F8F0] transition-colors"
            >
              Dev Program
            </Link>
            <Link
              href="/contact"
              className="px-6 py-2.5 rounded-full bg-[#D9F94C] text-[#0D0F0C] text-xs font-mono uppercase tracking-wider font-semibold hover:bg-[#0D0F0C] hover:text-[#D9F94C] transition-colors"
            >
              Contact Us
            </Link>
          </div>

          {/* 4. Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-500 hover:text-black transition-colors"
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-20 bottom-0 z-50 bg-white flex flex-col border-t border-[#E4E8DA]">
          <div className="flex-1 overflow-y-auto overscroll-contain px-4 pt-3 pb-6 space-y-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.name} className="py-2">
                <div className="px-3 py-2 text-xs font-mono uppercase tracking-widest text-[#5E6457] border-b border-[#E4E8DA]/60">
                  {item.dropdown ? (
                    <span>{item.name}</span>
                  ) : (
                    <Link href={item.href} onClick={() => setMobileMenuOpen(false)} className="block w-full text-[#0D0F0C]">
                      {item.name}
                    </Link>
                  )}
                </div>
                {item.dropdown && (
                  <div className="mt-2 space-y-1 pl-3">
                    {item.dropdown.map((dropdownItem) => (
                      <Link
                        key={dropdownItem.title}
                        href={dropdownItem.href}
                        target={dropdownItem.href.startsWith("http") ? "_blank" : undefined}
                        rel={dropdownItem.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-between px-3 py-2.5 text-sm font-medium text-[#4A4F44] hover:text-[#0D0F0C]"
                      >
                        <span className="flex items-center gap-2">
                          <span>{dropdownItem.title}</span>
                          {dropdownItem.badge && (
                            <span className="text-[10px] font-mono tracking-wider px-2 py-0.5 bg-[#F4FAD2] text-[#4E6300] border border-[#D9F94C] rounded-full lowercase">
                              {dropdownItem.badge}
                            </span>
                          )}
                        </span>
                        {dropdownItem.href.startsWith("http") ? (
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#5E6457]" />
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5 text-[#5E6457]" />
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="shrink-0 px-4 py-4 border-t border-[#E4E8DA] bg-white flex flex-col gap-2.5 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <Link
              href="/developer-program"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center px-5 py-3 rounded-full bg-white border border-[#E4E8DA] text-[#0D0F0C] text-xs uppercase tracking-widest font-mono hover:border-[#0D0F0C] transition-colors"
            >
              Join Dev Program
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center px-5 py-3 rounded-full bg-[#D9F94C] text-[#0D0F0C] font-semibold text-xs uppercase tracking-widest font-mono hover:bg-[#0D0F0C] hover:text-[#D9F94C] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
