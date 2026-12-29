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
      <section className="pt-32 sm:pt-36 pb-12 border-b border-[#e8e6dc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[11px] font-mono text-[#C04A2B] uppercase tracking-[0.2em] block mb-4 font-semibold">
            Post-Quantum Security Practice
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-medium tracking-tight text-[#141413] mb-5 max-w-3xl">
            Post-Quantum Cryptography &amp; CBOM Discovery
          </h1>
          <p className="text-lg text-[#4a4843] leading-relaxed max-w-2xl mb-8">
            AI-assisted, layer-wise Cryptographic Bill of Materials (CBOM) discovery first, then NIST PQC migration, continuous monitoring, and compliance with QuantaCipher.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://www.quantacipher.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#C04A2B] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#141413] transition-colors"
            >
              <span>Open QuantaCipher</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              href="/services/pqc-migration"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#141413] text-[#141413] font-mono text-xs uppercase tracking-widest hover:bg-[#141413] hover:text-white transition-colors"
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
