import Link from "next/link";
import { ArrowUpRight, Download, ShieldCheck } from "lucide-react";

export default function ReadinessCTA() {
  return (
    <section className="py-20 sm:py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#141413] border border-[#C04A2B] p-8 sm:p-14 shadow-md relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800c_1px,transparent_1px),linear-gradient(to_bottom,#8080800c_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
          <div className="absolute top-0 right-0 w-2 h-full bg-[#C04A2B]" />

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#C04A2B] font-semibold mb-3">
              <ShieldCheck className="w-4 h-4" />
              <span>Quantum Security Developer Program</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-medium text-white tracking-tight mb-4 leading-[1.15]">
              Get free post-quantum security help.
            </h2>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              Join the Developer Program for a free PQC consultation, CBOM scan, and direct engineering support for QuantaCipher—at zero cost.{" "}
              <Link href="/developer-program/terms" className="underline text-gray-200 hover:text-white">
                Program Terms
              </Link>.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              href="/developer-program"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#C04A2B] text-white font-mono text-xs uppercase tracking-widest hover:bg-white hover:text-[#141413] transition-colors shadow-sm"
            >
              <span>Join Developer Program</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </Link>
            <a
              href="/QuantaLabs_PQC_Readiness_Assessment_Template.docx"
              download
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/10 border border-white/20 text-white font-mono text-xs uppercase tracking-widest hover:bg-white hover:text-[#141413] transition-colors"
            >
              <Download className="w-4 h-4 shrink-0 text-[#C04A2B]" />
              <span>Assessment (.docx)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
