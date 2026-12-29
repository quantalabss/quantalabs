"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2, X } from "lucide-react";
import TurnstileWidget from "@/components/TurnstileWidget";

export interface JobPosting {
  id: string;
  role: string;
  type: string;
  location: string;
  department: string;
  about: string;
  responsibilities: string[];
  requirements: string[];
  terms: string[];
}

export function CareersBoard({ positions }: { positions: JobPosting[] }) {
  const [applyRole, setApplyRole] = useState<JobPosting | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [profileUrl, setProfileUrl] = useState("");
  const [note, setNote] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const openApply = (job: JobPosting) => {
    setApplyRole(job);
    setSubmitted(false);
    setError(null);
    setTurnstileToken("");
    setTurnstileReset((c) => c + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyRole) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          role: applyRole.role,
          profileUrl,
          note,
          turnstileToken,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit application.");
        return;
      }
      setSubmitted(true);
      setName("");
      setEmail("");
      setProfileUrl("");
      setNote("");
    } catch {
      setError("Network error. Please try again or email hr@quantalabs.cc.");
    } finally {
      setSubmitting(false);
      setTurnstileReset((c) => c + 1);
    }
  };

  return (
    <>
      <div className="space-y-6">
        {positions.map((job) => {
          return (
            <div
              key={job.id}
              className="bg-white rounded-3xl border border-[#E4E8DA] hover:border-[#0D0F0C]/25 transition-colors shadow-sm"
            >
              {/* Role Header Row */}
              <div className="p-7 md:p-9 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-[#0D0F0C] bg-[#D9F94C] px-3 py-1 rounded-full uppercase tracking-wider font-medium">
                      {job.type}
                    </span>
                    <span className="font-mono text-xs text-[#4A4F44] uppercase tracking-wider border border-[#E4E8DA] px-3 py-1 rounded-full">
                      {job.department}
                    </span>
                    <span className="font-mono text-xs text-[#4A4F44] uppercase tracking-wider border border-[#E4E8DA] px-3 py-1 rounded-full">
                      {job.location}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C]">
                    {job.role}
                  </h2>
                  <p className="text-base text-[#4A4F44] max-w-2xl leading-relaxed">
                    {job.about}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => openApply(job)}
                    className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-[#D9F94C] hover:bg-[#0D0F0C] text-[#0D0F0C] hover:text-[#D9F94C] font-medium text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Apply <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Job Description (always visible) */}
              <div className="px-7 md:px-9 pb-8 pt-6 border-t border-[#E4E8DA] grid md:grid-cols-3 gap-6 text-sm text-[#4A4F44]">
                  <div>
                    <h3 className="font-mono text-[10px] uppercase tracking-widest text-gray-400 mb-3">
                      What You&apos;ll Work On
                    </h3>
                    <ul className="space-y-2 list-disc pl-4 leading-relaxed">
                      {job.responsibilities.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-mono text-[10px] uppercase tracking-widest text-gray-400 mb-3">
                      Requirements
                    </h3>
                    <ul className="space-y-2 list-disc pl-4 leading-relaxed">
                      {job.requirements.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-mono text-[10px] uppercase tracking-widest text-gray-400 mb-3">
                      Terms &amp; Outcomes
                    </h3>
                    <ul className="space-y-2 list-disc pl-4 leading-relaxed">
                      {job.terms.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
            </div>
          );
        })}
      </div>

      {/* Application Modal */}
      {applyRole && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#E4E8DA] max-w-lg w-full p-7 md:p-9 shadow-xl relative">
            <button
              type="button"
              onClick={() => setApplyRole(null)}
              aria-label="Close application form"
              className="absolute top-6 right-6 text-[#5E6457] hover:text-[#0D0F0C]"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="font-mono text-xs uppercase tracking-widest text-[#4E6300] font-semibold">
              Application · {applyRole.type}
            </span>
            <h3 className="text-2xl font-display font-light text-[#0D0F0C] mt-1 mb-5">
              {applyRole.role}
            </h3>

            {submitted ? (
              <div className="py-6 space-y-4">
                <div className="flex items-center gap-2 text-[#4E6300] font-medium">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Application received</span>
                </div>
                <p className="text-base text-[#4A4F44] leading-relaxed">
                  Thank you for applying for <strong>{applyRole.role}</strong>. We review applications directly and will reach out if there is a match.
                </p>
                <button
                  type="button"
                  onClick={() => setApplyRole(null)}
                  className="mt-2 px-6 py-2.5 rounded-full bg-[#D9F94C] text-[#0D0F0C] font-medium text-xs font-mono uppercase tracking-wider hover:bg-[#0D0F0C] hover:text-[#D9F94C] transition-colors"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700">
                    {error}
                  </div>
                )}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-widest text-[#5E6457] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full h-11 px-4 rounded-2xl border border-[#E4E8DA] text-sm focus:outline-none focus:border-[#0D0F0C]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs uppercase tracking-widest text-[#5E6457] mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-4 rounded-2xl border border-[#E4E8DA] text-sm focus:outline-none focus:border-[#0D0F0C]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs uppercase tracking-widest text-[#5E6457] mb-1.5">
                    GitHub / LinkedIn / Resume Link
                  </label>
                  <input
                    type="url"
                    value={profileUrl}
                    onChange={(e) => setProfileUrl(e.target.value)}
                    placeholder="https://github.com/... or https://linkedin.com/in/..."
                    className="w-full h-11 px-4 rounded-2xl border border-[#E4E8DA] text-sm focus:outline-none focus:border-[#0D0F0C]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs uppercase tracking-widest text-[#5E6457] mb-1.5">
                    Relevant Experience &amp; Availability *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Briefly describe your background, PQC or engineering experience, and availability."
                    className="w-full p-4 rounded-2xl border border-[#E4E8DA] text-sm focus:outline-none focus:border-[#0D0F0C]"
                  />
                </div>
                <TurnstileWidget
                  action="careers"
                  onToken={setTurnstileToken}
                  resetSignal={turnstileReset}
                />
                <div className="flex items-center justify-between gap-4 pt-2">
                  <span className="text-xs text-[#5E6457]">
                    Or email{" "}
                    <a href="mailto:hr@quantalabs.cc" className="text-[#4E6300] underline">
                      hr@quantalabs.cc
                    </a>
                  </span>
                  <button
                    type="submit"
                    disabled={submitting || !turnstileToken}
                    className="px-6 py-3 rounded-full bg-[#D9F94C] hover:bg-[#0D0F0C] text-[#0D0F0C] hover:text-[#D9F94C] font-medium text-xs font-mono uppercase tracking-wider inline-flex items-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Submit Application"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
