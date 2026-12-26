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
    desc: "Free post-quantum cryptography training for enterprise engineering teams and individual developers—using QuantaCipher or custom implementations.",
    href: "/developer-program",
    cta: "Enroll Free",
    external: false,
    icon: GraduationCap,
    primary: false,
  },
];

export default function ServicesShowcase() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-transparent text-[#141413] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#e8e6dc] mb-4 shadow-xs">
              <span className="w-1.5 h-1.5 bg-[#C04A2B]" />
              <span className="text-[11px] tracking-[0.2em] text-[#55534d] uppercase font-mono font-medium">
                Engineering Services
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-tight text-[#141413] leading-[1.12]">
              Migration, cloud hardening &amp; developer training.
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#141413] hover:text-[#C04A2B] transition-colors shrink-0"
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
                className="bg-white border border-[#e8e6dc] border-t-2 border-t-[#C04A2B] p-8 flex flex-col justify-between hover:border-[#C04A2B] transition-all shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#C04A2B] font-semibold">
                      {service.eyebrow}
                    </span>
                    <Icon className="w-4 h-4 text-[#C04A2B]" />
                  </div>
                  <h3 className="text-2xl font-display font-medium text-[#141413] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#4a4843] leading-relaxed mb-8">
                    {service.desc}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#e8e6dc]">
                  {service.external ? (
                    <a
                      href={service.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 px-5 py-3 font-mono text-xs uppercase tracking-widest transition-colors ${
                        service.primary
                          ? "bg-[#C04A2B] text-white hover:bg-[#141413]"
                          : "bg-[#141413] text-white hover:bg-[#C04A2B]"
                      }`}
                    >
                      <span>{service.cta}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-1.5 px-5 py-3 bg-[#141413] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#C04A2B] transition-colors"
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
