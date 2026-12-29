import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ProductsShowcase from "@/components/ProductsShowcase";
import WhyLayerWiseCBOM from "@/components/WhyLayerWiseCBOM";
import WhoWeFor from "@/components/WhoWeFor";
import ServicesShowcase from "@/components/ServicesShowcase";
import ReadinessCTA from "@/components/ReadinessCTA";

export const metadata: Metadata = {
  title: "Post-Quantum Security (PQC)",
  description:
    "Layer-wise CBOM discovery, NIST FIPS 203/204 post-quantum cryptography migration, monitoring, and compliance with QuantaCipher.",
  alternates: { canonical: "/pqc" },
};

export default function PqcPage() {
  return (
    <>
      <section className="pt-32 sm:pt-36 pb-14 bg-transparent text-[#0D0F0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E4E8DA] mb-5">
            <span className="w-2 h-2 rounded-full bg-[#D9F94C] ring-2 ring-[#4E6300]/20" />
            <span className="text-[11px] font-mono text-[#4A4F44] uppercase tracking-[0.2em] font-medium">
              Post-Quantum Security Practice
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-light tracking-tight text-[#0D0F0C] mb-5 max-w-3xl">
            Post-Quantum Cryptography &amp; CBOM Discovery
          </h1>
          <p className="text-lg text-[#4A4F44] leading-relaxed max-w-2xl mb-8">
            AI-assisted, layer-wise Cryptographic Bill of Materials (CBOM) discovery first, then NIST PQC migration, continuous monitoring, and compliance with QuantaCipher.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://www.quantacipher.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D9F94C] text-[#0D0F0C] font-mono text-xs uppercase tracking-widest font-medium hover:bg-[#0D0F0C] hover:text-[#D9F94C] transition-colors"
            >
              <span>Open QuantaCipher</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              href="/services/pqc-migration"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#E4E8DA] text-[#0D0F0C] font-mono text-xs uppercase tracking-widest hover:border-[#0D0F0C] transition-colors"
            >
              <span>PQC Migration Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <ProductsShowcase />
      <WhyLayerWiseCBOM />
      <WhoWeFor />
      <ServicesShowcase />
      <ReadinessCTA />
    </>
  );
}
