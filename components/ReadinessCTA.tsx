import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

export default function ReadinessCTA() {
  return (
    <section className="py-20 sm:py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#C04A2B] p-8 sm:p-14 shadow-sm relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#C04A2B]" />

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#C04A2B] font-semibold mb-3">
              <ShieldCheck className="w-4 h-4" />
              <span>Free PQC Developer Training Program</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-medium text-[#141413] tracking-tight mb-4 leading-[1.15]">
              Train your developers for post-quantum migration.
            </h2>
            <p className="text-base sm:text-lg text-[#4a4843] leading-relaxed">
              Organizations and developers can enroll for free hands-on PQC training—use QuantaCipher tools or build your own implementations.{" "}
              <Link href="/developer-program/terms" className="underline text-[#141413] hover:text-[#C04A2B]">
                Program Terms
              </Link>.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              href="/developer-program"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#C04A2B] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#A63D21] transition-colors shadow-sm"
            >
              <span>Enroll in Free Training</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </Link>
            <a
              href="https://www.quantacipher.com/case-studies"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#FAF8F3] border border-[#E5E0D4] text-[#141413] font-mono text-xs uppercase tracking-widest hover:border-[#C04A2B] transition-colors"
            >
              <span>Sample CBOM Case Studies</span>
              <ArrowUpRight className="w-4 h-4 shrink-0 text-[#C04A2B]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
