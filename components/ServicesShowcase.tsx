"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck, Cloud, GraduationCap } from "lucide-react";

const SERVICES = [
  {
    eyebrow: "Turnkey Transition",
    title: "PQC Migration",
    desc: "End-to-end cryptographic inventory, risk prioritization, and NIST FIPS 203/204 migration powered by QuantaCipher.",
    href: "/services/pqc-migration",
    cta: "Explore Migration",
    external: false,
    icon: ShieldCheck,
    primary: false,
  },
  {
    eyebrow: "Fixed-Scope Delivery",
    title: "Cloud & Security",
    desc: "Production deployments, Cloudflare WAF/SSL hardening, CI/CD automation, and least-privilege IAM on your own AWS, Azure, or GCP accounts.",
    href: "https://cloud.quantalabs.cc",
    cta: "Explore Cloud Services",
    external: true,
    icon: Cloud,
    primary: true,
  },
  {
    eyebrow: "Free 3-Module Curriculum",
    title: "Developer Program",
    desc: "Free post-quantum cryptography training for enterprise engineering teams and individual developers, using QuantaCipher or custom implementations.",
    href: "/developer-program",
    cta: "Enroll Free",
    external: false,
    icon: GraduationCap,
    primary: false,
  },
];

export default function ServicesShowcase() {
  return (
    <section id="services" className="py-20 sm:py-24 bg-transparent text-[#0D0F0C] font-sans relative">
      <div className="absolute top-12 right-0 w-[560px] h-[320px] bg-[#D9F94C]/12 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F4FAD2] border border-[#D9F94C] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#7FA000]" />
              <span className="text-xs tracking-[0.16em] text-[#4E6300] uppercase font-mono font-medium">
                Engineering Services
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.12]">
              Migration, cloud hardening &amp; developer training.
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-[#E4E8DA] text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:bg-[#D9F94C] hover:border-[#D9F94C] transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>All Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="bg-white/95 border border-[#E4E8DA] rounded-3xl p-8 flex flex-col justify-between hover:border-[#0D0F0C]/25 transition-all shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold">
                      {service.eyebrow}
                    </span>
                    <div className="w-9 h-9 rounded-full bg-[#F4FAD2] border border-[#D9F94C] flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#4E6300]" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-display font-light text-[#0D0F0C] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-base text-[#4A4F44] leading-relaxed mb-8">
                    {service.desc}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#E4E8DA]">
                  {service.external ? (
                    <a
                      href={service.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 px-6 py-3 rounded-full font-mono text-xs uppercase tracking-widest transition-colors ${
                        service.primary
                          ? "bg-[#D9F94C] text-[#0D0F0C] font-medium hover:bg-[#0D0F0C] hover:text-[#D9F94C]"
                          : "bg-[#F6F8F0] border border-[#E4E8DA] text-[#0D0F0C] hover:bg-[#D9F94C] hover:border-[#D9F94C]"
                      }`}
                    >
                      <span>{service.cta}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] text-[#0D0F0C] font-mono text-xs uppercase tracking-widest hover:bg-[#D9F94C] hover:border-[#D9F94C] transition-colors"
                    >
                      <span>{service.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
