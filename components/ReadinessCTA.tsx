import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ReadinessCTA() {
  return (
    <section className="py-20 sm:py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#E4E8DA] rounded-3xl p-8 sm:p-14 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-display font-light text-[#0D0F0C] tracking-tight mb-4 leading-[1.15]">
              Work with QuantaLabs.
            </h2>
            <p className="text-base sm:text-lg text-[#4A4F44] leading-relaxed">
              Reach out to our team for quantum computing collaborations, post-quantum cryptography migration, or developer training.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#D9F94C] text-[#0D0F0C] font-mono text-xs sm:text-[13px] uppercase tracking-widest font-medium hover:bg-[#0D0F0C] hover:text-[#D9F94C] transition-colors shadow-xs"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </Link>
            <Link
              href="/developer-program"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white border border-[#E4E8DA] text-[#0D0F0C] font-mono text-xs sm:text-[13px] uppercase tracking-widest hover:border-[#0D0F0C] transition-colors"
            >
              <span>Developer Program</span>
              <ArrowUpRight className="w-4 h-4 shrink-0 text-[#4E6300]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
