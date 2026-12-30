"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ArrowUpRight, ArrowRight } from "lucide-react";

interface DropdownItem {
  title: string;
  href: string;
  description: string;
  badge?: string;
}

interface NavItem {
  name: string;
  href: string;
  dropdown: DropdownItem[];
}

const NAV_ITEMS: NavItem[] = [
  {
    name: "Quantum",
    href: "/quantum",
    dropdown: [
      {
        title: "Overview",
        description: "Fault-tolerant quantum software and error-correction research",
        href: "/quantum",
      },
      {
        title: "QSynx Compiler",
        description: "Open-source fault-tolerant quantum compiler on GitHub",
        href: "https://github.com/quantalabss/qsynx",
        badge: "v0.1.0",
      },
    ],
  },
  {
    name: "PQC",
    href: "/pqc",
    dropdown: [
      {
        title: "Overview",
        description: "Post-quantum security architecture and migration approach",
        href: "/pqc",
      },
      {
        title: "QuantaCipher",
        description: "CBOM discovery, NIST FIPS 203/204 SDKs & compliance",
        href: "https://www.quantacipher.com",
        badge: "live",
      },
      {
        title: "5G PQC Suite",
        description: "Post-quantum security modules for 5G core & roaming",
        href: "https://www.quantacipher.com/products/5g",
      },
    ],
  },
  {
    name: "Learn",
    href: "/developer-program",
    dropdown: [
      {
        title: "Workshops",
        description: "Live virtual quantum & post-quantum security sessions",
        href: "/workshops",
        badge: "2027",
      },
      {
        title: "Developer Program",
        description: "Free PQC training with QuantaLabs certification",
        href: "/developer-program",
        badge: "certified",
      },
      {
        title: "Courses",
        description: "Self-paced & interactive quantum and PQC tracks",
        href: "/courses",
        badge: "upcoming",
      },
      {
        title: "Hackathons",
        description: "Community & campus quantum and security build events",
        href: "/hackathons",
        badge: "upcoming",
      },
    ],
  },
  {
    name: "Company",
    href: "/company",
    dropdown: [
      {
        title: "About Us",
        description: "Our mission, Coimbatore lab, and recognition",
        href: "/company",
      },
      {
        title: "Research",
        description: "Applied cryptography preprints and technical notes",
        href: "/research",
        badge: "active",
      },
      {
        title: "Blog",
        description: "Engineering articles and ecosystem updates",
        href: "/blog",
        badge: "new",
      },
      {
        title: "Careers",
        description: "Open internships, advisory, and engineering roles",
        href: "/careers",
        badge: "hiring",
      },
    ],
  },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 font-sans ${
        mobileMenuOpen
          ? "bg-white border-b border-[#E4E8DA]"
          : isScrolled
          ? "bg-white/92 backdrop-blur-md shadow-[0_4px_24px_rgba(13,15,12,0.04)]"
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
                className="relative"
                onMouseEnter={() => setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeDropdown === item.name
                      ? "bg-white text-[#0D0F0C] shadow-xs"
                      : "text-[#4A4F44] hover:text-[#0D0F0C]"
                  }`}
                >
                  <span>{item.name}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      activeDropdown === item.name
                        ? "rotate-180 text-[#0D0F0C]"
                        : "text-[#5E6457]"
                    }`}
                  />
                </Link>

                {/* Readable Single-Column Dropdown Card */}
                <div
                  className={`absolute top-full left-0 w-96 pt-3 transition-all duration-200 origin-top-left ${
                    activeDropdown === item.name
                      ? "opacity-100 scale-100 translate-y-0 visible"
                      : "opacity-0 scale-95 translate-y-2 invisible"
                  }`}
                >
                  <div className="bg-white rounded-3xl border border-[#E4E8DA] shadow-xl p-2 flex flex-col gap-0.5">
                    {item.dropdown.map((dropdownItem) => {
                      const external = dropdownItem.href.startsWith("http");
                      return (
                        <Link
                          key={dropdownItem.title}
                          href={dropdownItem.href}
                          target={external ? "_blank" : undefined}
                          rel={external ? "noopener noreferrer" : undefined}
                          onClick={() => setActiveDropdown(null)}
                          className="block px-4 py-3 rounded-2xl bg-white hover:bg-[#F6F8F0] transition-all group/item"
                        >
                          <div className="text-[15px] font-display font-medium text-[#0D0F0C] flex items-center justify-between gap-3 mb-0.5">
                            <span className="flex items-center gap-2 min-w-0">
                              <span className="whitespace-nowrap">{dropdownItem.title}</span>
                              {dropdownItem.badge && (
                                <span className="text-[10px] font-mono tracking-wider px-2 py-0.5 bg-[#F4FAD2] text-[#4E6300] border border-[#D9F94C] rounded-full lowercase whitespace-nowrap shrink-0">
                                  {dropdownItem.badge}
                                </span>
                              )}
                            </span>
                            {external ? (
                              <ArrowUpRight className="w-4 h-4 shrink-0 text-[#5E6457] group-hover/item:text-[#0D0F0C] transition-all" />
                            ) : (
                              <ArrowRight className="w-4 h-4 shrink-0 text-[#5E6457] group-hover/item:text-[#4E6300] group-hover/item:translate-x-0.5 transition-all" />
                            )}
                          </div>
                          <div className="text-xs text-[#4A4F44] font-sans leading-relaxed">
                            {dropdownItem.description}
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </nav>

          {/* 3. Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/developer-program"
              className="px-5 py-2.5 rounded-full bg-[#D9F94C] border border-[#C6E836] text-[#0D0F0C] text-xs font-mono uppercase tracking-wider font-semibold hover:bg-[#CBEB3B] transition-colors"
            >
              Developer Program
            </Link>
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-full bg-[#0D0F0C] text-white text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#4E6300] transition-colors"
            >
              Contact Us
            </Link>
          </div>

          {/* 4. Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#4A4F44] hover:text-[#0D0F0C] transition-colors"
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

      {/* Mobile Navigation Menu (single clean scrollable list) */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-20 bottom-0 z-50 bg-white overflow-y-auto overscroll-contain px-4 pt-4 pb-10 space-y-2">
          {NAV_ITEMS.map((item) => (
            <div key={item.name} className="py-2">
              <div className="px-3 py-2 text-xs font-mono uppercase tracking-widest text-[#5E6457] border-b border-[#E4E8DA]/60">
                {item.name}
              </div>
              <div className="mt-2 space-y-1 pl-3">
                {item.dropdown.map((dropdownItem) => {
                  const external = dropdownItem.href.startsWith("http");
                  return (
                    <Link
                      key={dropdownItem.title}
                      href={dropdownItem.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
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
                      {external ? (
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#5E6457]" />
                      ) : (
                        <ArrowRight className="w-3.5 h-3.5 text-[#5E6457]" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="pt-6 pb-[max(1rem,env(safe-area-inset-bottom))] flex flex-col gap-3 border-t border-[#E4E8DA]">
            <Link
              href="/developer-program"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center px-5 py-3.5 rounded-full bg-[#D9F94C] border border-[#C6E836] text-[#0D0F0C] text-xs font-mono uppercase tracking-wider font-semibold hover:bg-[#CBEB3B] transition-colors"
            >
              Developer Program
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center px-5 py-3.5 rounded-full bg-[#0D0F0C] text-white text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#4E6300] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
