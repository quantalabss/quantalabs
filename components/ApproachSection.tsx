import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ApproachSection() {
  return (
    <section
      id="learn"
      className="py-24 sm:py-32 bg-transparent text-[#0D0F0C] font-sans relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mb-14 sm:mb-16">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#4E6300] font-semibold mb-3">
            Learn With QuantaLabs
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.12] mb-4">
            Training, workshops &amp; community programs.
          </h2>
          <p className="text-base sm:text-lg text-[#4A4F44] leading-relaxed">
            Hands-on post-quantum developer certification, live virtual workshops, and upcoming interactive courses and hackathons.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Featured Wide Card (7 Cols): Developer Program */}
          <div className="lg:col-span-7 min-w-0 bg-white border border-[#E4E8DA] rounded-3xl p-7 sm:p-10 shadow-sm flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <div className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold mb-3">
                Free &middot; Certified
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C] mb-3 leading-snug">
                PQC Developer Program &amp; Certification
              </h3>
              <p className="text-base sm:text-lg text-[#4A4F44] leading-relaxed max-w-xl mb-8">
                A free 3-module curriculum for organizations and individual developers covering CBOM discovery, NIST FIPS 203/204, and zero-downtime migration, complete with a LinkedIn-shareable QuantaLabs completion certificate.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-3">
              <Link
                href="/developer-program"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D9F94C] border border-[#C6E836] text-[#0D0F0C] text-xs font-mono uppercase tracking-wider font-semibold hover:bg-[#0D0F0C] hover:border-[#0D0F0C] hover:text-white transition-colors"
              >
                <span>Enroll Free</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/developer-program/terms"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] text-[#0D0F0C] text-xs font-mono uppercase tracking-wider font-medium hover:border-[#0D0F0C] transition-colors"
              >
                <span>Program Terms</span>
              </Link>
            </div>
          </div>

          {/* Right 5 Cols: Workshops + Courses/Hackathons */}
          <div className="lg:col-span-5 min-w-0 flex flex-col gap-6">
            <div className="bg-white border border-[#E4E8DA] rounded-3xl p-7 sm:p-8 shadow-sm flex-1 flex flex-col justify-between hover:border-[#0D0F0C]/25 transition-colors">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold mb-2">
                  Live Virtual &middot; 2027
                </div>
                <h3 className="text-xl font-display font-light text-[#0D0F0C] mb-2">
                  Quantum Security Workshops
                </h3>
                <p className="text-sm text-[#4A4F44] leading-relaxed mb-5">
                  Free 60 to 90 minute live sessions covering quantum fundamentals, PQC migration demos, and live Q&amp;A.
                </p>
              </div>
              <Link
                href="/workshops"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:text-[#4E6300] transition-colors font-semibold self-start"
              >
                <span>Reserve Your Spot</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="bg-[#F6F8F0] border border-[#E4E8DA] rounded-3xl p-7 sm:p-8 shadow-sm flex-1 flex flex-col justify-between hover:border-[#0D0F0C]/25 transition-colors">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold mb-2">
                  Upcoming Tracks &amp; Events
                </div>
                <h3 className="text-xl font-display font-light text-[#0D0F0C] mb-2">
                  Courses &amp; Quantum Hackathon
                </h3>
                <p className="text-sm text-[#4A4F44] leading-relaxed mb-5">
                  Self-paced courses on how quantum computers work, PQC engineering, and fault-tolerant computing, plus our flagship Quantum Hackathon.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:text-[#4E6300] transition-colors font-semibold"
                >
                  <span>Courses</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/hackathons"
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:text-[#4E6300] transition-colors font-semibold"
                >
                  <span>Quantum Hackathon</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
