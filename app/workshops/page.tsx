import type { Metadata } from "next";
import { Calendar, Clock, Video, Users, Check, Mic } from "lucide-react";
import WorkshopWaitlistForm from "@/components/WorkshopWaitlistForm";

export const metadata: Metadata = {
  title: "Quantum Security Workshop",
  alternates: { canonical: "/workshops" },
  description:
    "Free live virtual Quantum Security Workshop (Jan–Feb 2027, dates TBA). Structured fundamentals, step-by-step PQC migration walkthrough, live hands-on demo, and Q&A.",
};

const AGENDA = [
  {
    step: "01",
    duration: "20 min",
    title: "Quantum Security Fundamentals",
    desc: "Why classical RSA and ECC break under quantum computers, harvest-now-decrypt-later risk, and how NIST FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA) work.",
  },
  {
    step: "02",
    duration: "20 min",
    title: "Step-by-Step PQC Migration",
    desc: "How real teams plan a post-quantum transition: CBOM discovery, risk prioritization, hybrid cryptography, and zero-downtime rollout strategies.",
  },
  {
    step: "03",
    duration: "25 min",
    title: "Hands-On Code & Live Demo",
    desc: "Live engineering walkthrough: scanning a real application to uncover vulnerable cryptography and migrating it step by step.",
  },
  {
    step: "04",
    duration: "15–20 min",
    title: "Live Q&A",
    desc: "Open floor with both the engineering host and guest cryptography speaker to answer technical, project, and career questions.",
  },
];

const OUTCOMES = [
  {
    title: "Real Migration Workflow",
    desc: "See how cryptographic discovery (CBOM) and post-quantum migration actually work in real codebases—not just slides.",
  },
  {
    title: "Both Code & Cryptography Perspectives",
    desc: "Learn the engineering implementation side alongside foundational cryptographic insights from an invited guest speaker.",
  },
  {
    title: "Clear Career & Learning Path",
    desc: "Understand what skills matter if you want to build in quantum security, AppSec tooling, or apply for future cohorts.",
  },
  {
    title: "100% Free & Open to All",
    desc: "No fees. Open to internship applicants, college students, software engineers, and anyone curious about quantum security.",
  },
];

export default function WorkshopsPage() {
  return (
    <div className="bg-transparent min-h-screen pt-36 pb-24 text-[#0D0F0C] font-sans selection:bg-[#4E6300] selection:text-[#0D0F0C]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero / Event Header */}
        <div className="mb-12 pb-10 border-b border-[#E4E8DA]">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#E4E8DA] mb-6 shadow-xs">
            <span className="w-1.5 h-1.5 bg-[#4E6300]" />
            <span className="text-[11px] tracking-[0.2em] text-[#55534d] uppercase font-mono font-medium">
              Free Live Virtual Event &bull; Jan&ndash;Feb 2027 (Dates TBA)
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.08] mb-5 max-w-4xl">
            Quantum Security &amp; <span className="text-[#4E6300]">PQC Migration</span> Workshop.
          </h1>

          <p className="text-lg text-[#4a4843] leading-relaxed max-w-3xl mb-8">
            A structured, 60&ndash;90 minute live session built for students, developers, and internship applicants. We combine quantum security fundamentals, a step-by-step post-quantum migration walkthrough, a hands-on code demo, and live Q&amp;A.
          </p>

          {/* Event Meta Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-[#E4E8DA] p-4">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#55534d] mb-1">
                <Calendar className="w-3.5 h-3.5 text-[#4E6300]" />
                <span>Window</span>
              </div>
              <div className="text-sm font-semibold text-[#0D0F0C]">Jan&ndash;Feb 2027 (TBA)</div>
            </div>

            <div className="bg-white rounded-2xl border border-[#E4E8DA] p-4">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#55534d] mb-1">
                <Clock className="w-3.5 h-3.5 text-[#4E6300]" />
                <span>Duration</span>
              </div>
              <div className="text-sm font-semibold text-[#0D0F0C]">60&ndash;90 Minutes</div>
            </div>

            <div className="bg-white rounded-2xl border border-[#E4E8DA] p-4">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#55534d] mb-1">
                <Video className="w-3.5 h-3.5 text-[#4E6300]" />
                <span>Format</span>
              </div>
              <div className="text-sm font-semibold text-[#0D0F0C]">Live Virtual (Free)</div>
            </div>

            <div className="bg-white rounded-2xl border border-[#E4E8DA] p-4">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#55534d] mb-1">
                <Mic className="w-3.5 h-3.5 text-[#4E6300]" />
                <span>Speakers</span>
              </div>
              <div className="text-sm font-semibold text-[#0D0F0C]">QuantaLabs + Guest</div>
            </div>
          </div>
        </div>

        {/* Main Split: Agenda + Outcomes on Left, Registration on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            {/* Session Structure */}
            <div className="bg-white rounded-3xl border border-[#E4E8DA] p-8 shadow-sm">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#4E6300] font-semibold mb-2">
                Session Structure
              </div>
              <h2 className="text-2xl font-display font-light text-[#0D0F0C] mb-6">
                What We Will Cover
              </h2>

              <div className="space-y-5">
                {AGENDA.map((item) => (
                  <div
                    key={item.step}
                    className="pb-5 border-b border-[#E4E8DA] last:border-b-0 last:pb-0 flex items-start gap-4"
                  >
                    <div className="shrink-0 w-12 text-center bg-white border border-[#E4E8DA] py-2">
                      <div className="text-xs font-mono font-bold text-[#4E6300]">{item.step}</div>
                      <div className="text-[10px] font-mono text-[#55534d]">{item.duration}</div>
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#0D0F0C] mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#4a4843] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* What You Gain */}
            <div className="bg-white rounded-3xl border border-[#E4E8DA] p-8 shadow-sm">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#4E6300] font-semibold mb-2">
                <Users className="w-4 h-4" />
                <span>Why Attend</span>
              </div>
              <h2 className="text-2xl font-display font-light text-[#0D0F0C] mb-6">
                What You Will Gain
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {OUTCOMES.map((item) => (
                  <div key={item.title} className="bg-white rounded-2xl border border-[#E4E8DA] p-5">
                    <div className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#4E6300] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-semibold text-[#0D0F0C] mb-1">
                          {item.title}
                        </div>
                        <p className="text-xs text-[#4a4843] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Registration Form */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-32">
            <div className="bg-white border border-[#E4E8DA] border-t-2 border-t-[#4E6300] p-8 shadow-sm">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#4E6300] font-semibold block mb-2">
                Notify Me
              </span>
              <h2 className="text-2xl font-display font-light text-[#0D0F0C] mb-2">
                Reserve Your Spot
              </h2>
              <p className="text-sm text-[#4a4843] mb-6 leading-relaxed">
                Leave your email below and we will send you the exact date and meeting link once the Jan&ndash;Feb 2027 session is finalized.
              </p>
              <WorkshopWaitlistForm />
            </div>

            <div className="bg-[#0D0F0C] text-white border border-[#4E6300] p-6">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#4E6300] font-semibold mb-2">
                Guest Speaker Format
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                We are pairing our engineering &amp; code walkthrough with an invited cryptography practitioner so attendees get both practical implementation skills and deep cryptographic context.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
