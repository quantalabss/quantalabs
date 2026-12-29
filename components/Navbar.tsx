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
        title: "PQC Practice",
        description: "Layer-wise CBOM discovery, FIPS 203/204 migration & compliance",
        href: "/pqc",
        badge: "pqc",
      },
      {
        title: "PQC Migration",
        description: "Turnkey FIPS 203/204 transition via QuantaCipher",
        href: "/services/pqc-migration",
        badge: "quantacipher.com",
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
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 font-sans border-b ${isScrolled
        ? "bg-[#FAF9F5]/90 backdrop-blur-md border-gray-200 shadow-sm"
        : "bg-transparent border-transparent"
        }`}
    >
      {/* Subtle Top Announcement Bar */}
      <Link
        href="/workshops"
        className="flex items-center justify-center h-9 px-4 bg-[#F3F0E6] text-[#141413] border-b border-[#e8e6dc] hover:bg-[#ECE8DA] transition-colors group"
      >
        <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.14em] truncate">
          <span className="px-2 py-0.5 bg-[#C04A2B] text-white text-[9px] font-semibold tracking-widest shrink-0">
            2027
          </span>
          <span className="truncate font-medium text-[#141413]">
            Free Quantum Security Workshop
          </span>
          <span className="text-[#b0aea5] hidden sm:inline">&bull;</span>
          <span className="text-[#C04A2B] group-hover:underline underline-offset-4 shrink-0 font-semibold">
            Get Notified &rarr;
          </span>
        </div>
      </Link>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* 1. Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:scale-110 flex-shrink-0"
              >
                {/* Rust-red cross frame with square hole */}
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M6 2H18L17 7L22 6V18L17 17L18 22H6L7 17L2 18V6L7 7Z M9 9V15H15V9H9Z"
                  fill="#C04A2B"
                />
              </svg>
              <span className="text-xl font-display font-medium tracking-tight text-[#141413]">
                Quantalabs<span className="text-[#C04A2B]">.</span>
              </span>
            </Link>
          </div>

          {/* 2. Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.name}
                className="relative group"
                onMouseEnter={() => setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.dropdown ? (
                  <button className="flex items-center gap-1.5 px-4 py-2 text-xs font-mono uppercase tracking-[0.15em] text-gray-500 hover:text-black transition-colors">
                    {item.name}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === item.name
                        ? "rotate-180 text-black"
                        : "text-gray-400"
                        }`}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className="flex items-center gap-1.5 px-4 py-2 text-xs font-mono uppercase tracking-[0.15em] text-gray-500 hover:text-black transition-colors"
                  >
                    {item.name}
                  </Link>
                )}

                {/* Dropdown Menu */}
                {item.dropdown && (
                  <div
                    className={`absolute top-full left-0 w-72 pt-4 transition-all duration-200 origin-top-left ${activeDropdown === item.name
                      ? "opacity-100 scale-100 translate-y-0 visible"
                      : "opacity-0 scale-95 translate-y-2 invisible"
                      }`}
                  >
                    <div className="bg-white border-t-2 border-t-black border-x border-b border-gray-200 shadow-xl overflow-hidden flex flex-col">
                      {item.dropdown.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.title}
                          href={dropdownItem.href}
                          target={dropdownItem.href.startsWith("http") ? "_blank" : undefined}
                          rel={dropdownItem.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="block p-5 bg-white border-l-2 border-transparent hover:border-[#C04A2B] hover:bg-[#FAF9F5] border-b border-gray-100 last:border-b-0 transition-all group/item"
                        >
                          <div className="text-sm font-display font-medium text-black transition-colors flex items-center justify-between mb-1">
                            <span className="flex items-center gap-2">
                              {dropdownItem.title}
                              {dropdownItem.badge && (
                                <span className="text-[9px] font-mono tracking-wider px-1.5 py-0.5 bg-[#FAF9F5] text-[#C04A2B] border border-[#e8e6dc] rounded-full lowercase">
                                  {dropdownItem.badge}
                                </span>
                              )}
                            </span>
                            {dropdownItem.href.startsWith("http") ? (
                              <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 translate-y-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 group-hover/item:translate-y-0 transition-all text-black" />
                            ) : (
                              <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover/item:text-[#C04A2B] group-hover/item:translate-x-0.5 transition-all" />
                            )}
                          </div>
                          <div className="text-xs text-gray-500 font-sans">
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
          <div className="hidden md:flex items-center space-x-3">
            <Link
              href="/developer-program"
              className="px-4 py-2.5 bg-transparent border border-[#141413] text-[#141413] text-[10px] uppercase tracking-widest font-mono hover:bg-[#141413] hover:text-white transition-colors"
            >
              Join Dev Program
            </Link>
            <Link
              href="/contact"
              className="px-5 py-2.5 bg-[#C04A2B] text-white text-[10px] uppercase tracking-widest font-mono hover:bg-[#141413] transition-colors"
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
      <div
        className={`md:hidden fixed inset-x-0 top-28 bg-white border-b border-gray-200 overflow-y-auto transition-all duration-300 ease-in-out ${mobileMenuOpen
          ? "max-h-[calc(100vh-112px)] opacity-100"
          : "max-h-0 opacity-0 border-transparent overflow-hidden"
          }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1">
          {NAV_ITEMS.map((item) => (
            <div key={item.name} className="py-2">
              <div className="px-3 py-2 text-xs font-mono uppercase tracking-widest text-gray-500 border-b border-gray-100">
                {item.dropdown ? (
                  <span>{item.name}</span>
                ) : (
                  <Link href={item.href} onClick={() => setMobileMenuOpen(false)} className="block w-full text-black">
                    {item.name}
                  </Link>
                )}
              </div>
              {item.dropdown && (
                <div className="mt-2 space-y-1 pl-4">
                  {item.dropdown.map((dropdownItem) => (
                    <Link
                      key={dropdownItem.title}
                      href={dropdownItem.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-600 hover:text-black"
                    >
                      <span className="flex items-center gap-2">
                        <span>{dropdownItem.title}</span>
                        {dropdownItem.badge && (
                          <span className="text-[9px] font-mono tracking-wider px-1.5 py-0.5 bg-[#FAF9F5] text-[#C04A2B] border border-[#e8e6dc] rounded-full lowercase">
                            {dropdownItem.badge}
                          </span>
                        )}
                      </span>
                      {dropdownItem.href.startsWith("http") ? (
                        <ArrowUpRight className="w-3.5 h-3.5 text-gray-400" />
                      ) : (
                        <ArrowRight className="w-3.5 h-3.5 text-gray-400" />
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="pt-6 pb-2 px-3 flex flex-col gap-3">
            <Link
              href="/developer-program"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center px-5 py-3 bg-white border border-[#141413] text-[#141413] text-xs uppercase tracking-widest font-mono hover:bg-[#141413] hover:text-white transition-colors"
            >
              Join Dev Program
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center px-5 py-3 bg-[#C04A2B] text-white text-xs uppercase tracking-widest font-mono hover:bg-[#141413] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
