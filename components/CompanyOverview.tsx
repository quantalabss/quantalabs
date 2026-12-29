import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";

export default function CompanyOverview() {
  return (
    <section className="py-20 sm:py-24 bg-transparent text-[#0D0F0C] font-sans relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white/95 border border-[#E4E8DA] rounded-3xl p-8 sm:p-12 lg:p-14 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 7 Cols: About the Company */}
            <div className="lg:col-span-7">
              <h2 className="text-3xl sm:text-5xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.12] mb-5">
                An independent Quantum &amp; AI lab built for the long term.
              </h2>
              <p className="text-base sm:text-lg text-[#4A4F44] leading-relaxed mb-6">
                QuantaLabs Private Limited is a research-driven engineering company headquartered in Coimbatore, India. We work across two connected frontiers: building open quantum computing software and error-correction research, and helping organizations transition safely to post-quantum cryptography.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/company"
                  className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-[#D9F94C] text-[#0D0F0C] font-mono text-xs uppercase tracking-widest font-medium hover:bg-[#0D0F0C] hover:text-[#D9F94C] transition-colors"
                >
                  <span>About QuantaLabs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/careers"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white border border-[#E4E8DA] text-[#0D0F0C] font-mono text-xs uppercase tracking-widest hover:border-[#0D0F0C] transition-colors"
                >
                  <span>Careers</span>
                </Link>
              </div>
            </div>

            {/* Right 5 Cols: Company Recognition & Location */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              <div className="rounded-2xl bg-[#F6F8F0] border border-[#E4E8DA] p-6">
                <div className="flex items-center gap-2.5 mb-2">
                  <ShieldCheck className="w-4 h-4 text-[#4E6300]" />
                  <span className="text-xs font-mono uppercase tracking-wider text-[#0D0F0C] font-semibold">
                    Recognition
                  </span>
                </div>
                <p className="text-sm text-[#4A4F44] leading-relaxed">
                  DPIIT Recognized Startup (#StartupIndia, Govt. of India) and NVIDIA Inception Program Member.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F6F8F0] border border-[#E4E8DA] p-6">
                <div className="flex items-center gap-2.5 mb-2">
                  <MapPin className="w-4 h-4 text-[#4E6300]" />
                  <span className="text-xs font-mono uppercase tracking-wider text-[#0D0F0C] font-semibold">
                    Headquarters
                  </span>
                </div>
                <p className="text-sm text-[#4A4F44] leading-relaxed">
                  Coimbatore, Tamil Nadu — engineering quantum software, cryptography research, and security tooling.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
