"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, ChevronDown, ChevronUp, Loader2, X } from "lucide-react";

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
  const [expandedId, setExpandedId] = useState<string | null>(positions[0]?.id ?? null);
  const [applyRole, setApplyRole] = useState<JobPosting | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [profileUrl, setProfileUrl] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const openApply = (job: JobPosting) => {
    setApplyRole(job);
    setSubmitted(false);
    setError(null);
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
    }
  };

  return (
    <>
      <div className="space-y-4">
        {positions.map((job) => {
          const isOpen = expandedId === job.id;
          return (
            <div
              key={job.id}
              className="bg-white border border-[#e8e6dc] hover:border-[#C04A2B]/60 transition-colors shadow-sm"
            >
              {/* Role Header Row */}
              <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] text-white bg-[#C04A2B] px-2 py-0.5 uppercase tracking-widest">
                      {job.type}
                    </span>
                    <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest border border-gray-200 px-2 py-0.5">
                      {job.department}
                    </span>
                    <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest border border-gray-200 px-2 py-0.5">
                      {job.location}
                    </span>
                  </div>
                  <h2 className="text-2xl font-display font-medium text-[#141413]">
                    {job.role}
                  </h2>
                  <p className="text-sm text-gray-600 max-w-2xl leading-relaxed">
                    {job.about}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : job.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-gray-200 hover:border-[#141413] text-xs font-mono uppercase tracking-wider text-[#141413] transition-colors"
                  >
                    {isOpen ? (
                      <>
                        Hide details <ChevronUp className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <>
                        View role <ChevronDown className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => openApply(job)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#141413] hover:bg-[#C04A2B] text-white text-xs font-mono uppercase tracking-wider transition-colors"
                  >
                    Apply <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Expandable Job Description */}
              {isOpen && (
                <div className="px-6 md:px-8 pb-8 pt-6 border-t border-gray-100 grid md:grid-cols-3 gap-6 text-sm text-gray-600">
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
              )}
            </div>
          );
        })}
      </div>

      {/* Application Modal */}
      {applyRole && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-gray-200 max-w-lg w-full p-6 md:p-8 shadow-xl relative">
            <button
              type="button"
              onClick={() => setApplyRole(null)}
              aria-label="Close application form"
              className="absolute top-5 right-5 text-gray-400 hover:text-[#141413]"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="font-mono text-[10px] uppercase tracking-widest text-[#C04A2B]">
              Application · {applyRole.type}
            </span>
            <h3 className="text-2xl font-display font-medium text-[#141413] mt-1 mb-4">
              {applyRole.role}
            </h3>

            {submitted ? (
              <div className="py-6 space-y-3">
                <div className="flex items-center gap-2 text-emerald-700 font-medium">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Application received</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Thank you for applying for <strong>{applyRole.role}</strong>. We review applications directly and will reach out if there is a match.
                </p>
                <button
                  type="button"
                  onClick={() => setApplyRole(null)}
                  className="mt-2 px-5 py-2.5 bg-[#141413] text-white text-xs font-mono uppercase tracking-wider"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-700">
                    {error}
                  </div>
                )}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-widest text-gray-500 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full h-10 px-3 border border-gray-200 text-sm focus:outline-none focus:border-[#141413]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-widest text-gray-500 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-10 px-3 border border-gray-200 text-sm focus:outline-none focus:border-[#141413]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-widest text-gray-500 mb-1">
                    GitHub / LinkedIn / Resume Link
                  </label>
                  <input
                    type="url"
                    value={profileUrl}
                    onChange={(e) => setProfileUrl(e.target.value)}
                    placeholder="https://github.com/... or https://linkedin.com/in/..."
                    className="w-full h-10 px-3 border border-gray-200 text-sm focus:outline-none focus:border-[#141413]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-widest text-gray-500 mb-1">
                    Relevant Experience &amp; Availability *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Briefly describe your background, PQC or engineering experience, and availability."
                    className="w-full p-3 border border-gray-200 text-sm focus:outline-none focus:border-[#141413]"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 pt-2">
                  <span className="text-[11px] text-gray-500">
                    Or email{" "}
                    <a href="mailto:hr@quantalabs.cc" className="text-[#C04A2B] underline">
                      hr@quantalabs.cc
                    </a>
                  </span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2.5 bg-[#141413] hover:bg-[#C04A2B] text-white text-xs font-mono uppercase tracking-wider inline-flex items-center gap-2 transition-colors disabled:opacity-50"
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
