"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronDown } from "lucide-react";

export default function DeveloperProgramForm() {
  const [formData, setFormData] = useState({
    registrationType: "Organization / Engineering Team",
    name: "",
    email: "",
    company: "",
    teamSize: "",
    focus: "",
    stack: "",
    goals: "",
    acceptedTerms: false,
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { id, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [id]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [id]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.acceptedTerms) return;

    setStatus("loading");

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        company: formData.company,
        topic: `PQC Developer Training (${formData.registrationType}): ${formData.focus}`,
        message: [
          `Registration Type: ${formData.registrationType}`,
          `Team Size: ${formData.teamSize || "Not specified"}`,
          `Training Focus: ${formData.focus}`,
          `Current Stack / Languages: ${formData.stack || "Not specified"}`,
          `Migration & Training Goals:\n${formData.goals}`,
          `Accepted Developer Program Terms: Yes`,
        ].join("\n\n"),
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({
          registrationType: "Organization / Engineering Team",
          name: "",
          email: "",
          company: "",
          teamSize: "",
          focus: "",
          stack: "",
          goals: "",
          acceptedTerms: false,
        });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="py-12 bg-[#FAF9F5] border border-[#e8e6dc] p-8 shadow-sm">
        <div className="w-12 h-12 bg-white border border-[#e8e6dc] flex items-center justify-center mb-6">
          <CheckCircle2 className="w-6 h-6 text-[#C04A2B]" />
        </div>
        <h3 className="text-2xl font-display font-medium text-[#141413] mb-3">
          Training Registration Received
        </h3>
        <p className="text-base text-[#4a4843] leading-relaxed max-w-md mb-6">
          Thank you for registering for the QuantaLabs Free PQC Developer Training Program. We will follow up by email with training schedule and onboarding details.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-xs font-mono uppercase tracking-widest text-[#141413] hover:text-[#C04A2B] border-b border-[#141413] pb-1"
        >
          Register another developer or team
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="registrationType" className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest block">
            Signing Up As *
          </label>
          <div className="relative">
            <select
              id="registrationType"
              required
              value={formData.registrationType}
              onChange={handleChange}
              disabled={status === "loading"}
              className="w-full bg-white border border-gray-200 px-4 py-3 text-[#141413] focus:outline-none focus:border-[#C04A2B] transition-colors appearance-none disabled:opacity-50 cursor-pointer"
            >
              <option value="Organization / Engineering Team">
                Organization / Engineering Team
              </option>
              <option value="Individual Developer">
                Individual Developer
              </option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#141413]">
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="teamSize" className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest block">
            Number of Developers
          </label>
          <div className="relative">
            <select
              id="teamSize"
              value={formData.teamSize}
              onChange={handleChange}
              disabled={status === "loading"}
              className="w-full bg-white border border-gray-200 px-4 py-3 text-[#141413] focus:outline-none focus:border-[#C04A2B] transition-colors appearance-none disabled:opacity-50 cursor-pointer"
            >
              <option value="">Select team size...</option>
              <option value="1 (Individual Developer)">1 (Individual Developer)</option>
              <option value="2–10 Developers">2–10 Developers</option>
              <option value="11–50 Developers">11–50 Developers</option>
              <option value="50+ Developers">50+ Developers</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#141413]">
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest block">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            required
            value={formData.name}
            onChange={handleChange}
            disabled={status === "loading"}
            className="w-full bg-white border border-gray-200 px-4 py-3 text-[#141413] focus:outline-none focus:border-[#C04A2B] transition-colors placeholder-gray-400 disabled:opacity-50"
            placeholder="Jane Doe"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest block">
            Work / Developer Email *
          </label>
          <input
            type="email"
            id="email"
            required
            value={formData.email}
            onChange={handleChange}
            disabled={status === "loading"}
            className="w-full bg-white border border-gray-200 px-4 py-3 text-[#141413] focus:outline-none focus:border-[#C04A2B] transition-colors placeholder-gray-400 disabled:opacity-50"
            placeholder="jane@company.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="company" className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest block">
            Organization / Team (Optional)
          </label>
          <input
            type="text"
            id="company"
            value={formData.company}
            onChange={handleChange}
            disabled={status === "loading"}
            className="w-full bg-white border border-gray-200 px-4 py-3 text-[#141413] focus:outline-none focus:border-[#C04A2B] transition-colors placeholder-gray-400 disabled:opacity-50"
            placeholder="Acme Systems / Independent"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="focus" className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest block">
            Training Focus *
          </label>
          <div className="relative">
            <select
              id="focus"
              required
              value={formData.focus}
              onChange={handleChange}
              disabled={status === "loading"}
              className="w-full bg-white border border-gray-200 px-4 py-3 text-[#141413] focus:outline-none focus:border-[#C04A2B] transition-colors appearance-none disabled:opacity-50 cursor-pointer"
            >
              <option value="" disabled>
                Select a training track...
              </option>
              <option value="Full PQC Migration Training (FIPS 203 / 204)">
                Full PQC Migration Training (FIPS 203 / 204)
              </option>
              <option value="CBOM Discovery & Crypto Auditing">
                CBOM Discovery &amp; Crypto Auditing
              </option>
              <option value="Building Custom PQC Implementations & Tools">
                Building Custom PQC Implementations &amp; Tools
              </option>
              <option value="Using QuantaCipher SDKs & Migration Workflow">
                Using QuantaCipher SDKs &amp; Migration Workflow
              </option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#141413]">
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="stack" className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest block">
          Primary Languages &amp; Stack
        </label>
        <input
          type="text"
          id="stack"
          value={formData.stack}
          onChange={handleChange}
          disabled={status === "loading"}
          className="w-full bg-white border border-gray-200 px-4 py-3 text-[#141413] focus:outline-none focus:border-[#C04A2B] transition-colors placeholder-gray-400 disabled:opacity-50"
          placeholder="e.g. Java / Python / Go / Rust / TypeScript / TLS"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="goals" className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest block">
          What Your Developers Want to Learn &amp; Migrate *
        </label>
        <textarea
          id="goals"
          required
          rows={4}
          value={formData.goals}
          onChange={handleChange}
          disabled={status === "loading"}
          className="w-full bg-white border border-gray-200 px-4 py-3 text-[#141413] focus:outline-none focus:border-[#C04A2B] transition-colors placeholder-gray-400 resize-none disabled:opacity-50"
          placeholder="Tell us whether your team wants to use QuantaCipher tools, build custom PQC implementations, or learn end-to-end migration..."
        />
      </div>

      <div className="flex items-start gap-3 pt-1">
        <input
          type="checkbox"
          id="acceptedTerms"
          required
          checked={formData.acceptedTerms}
          onChange={handleChange}
          disabled={status === "loading"}
          className="mt-1 h-4 w-4 accent-[#C04A2B] cursor-pointer"
        />
        <label htmlFor="acceptedTerms" className="text-xs sm:text-sm text-[#4a4843] leading-relaxed cursor-pointer">
          I agree to the{" "}
          <Link
            href="/developer-program/terms"
            className="text-[#141413] font-semibold underline hover:text-[#C04A2B]"
          >
            Developer Program Terms &amp; Conditions
          </Link>{" "}
          (including zero-cost training scope, no-SLA terms, IP ownership, and confidentiality).
        </label>
      </div>

      {status === "error" && (
        <div className="text-red-600 text-sm font-medium">
          Something went wrong while submitting. Please try again or email contact@quantalabs.cc.
        </div>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "loading" || !formData.acceptedTerms}
          className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-[#C04A2B] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#141413] transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {status === "loading" ? "Submitting..." : "Enroll in Free PQC Training"}
        </button>
      </div>
    </form>
  );
}
