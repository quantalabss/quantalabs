"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import CustomSelect from "@/components/CustomSelect";
import TurnstileWidget from "@/components/TurnstileWidget";

const REGISTRATION_TYPES = [
  {
    value: "Organization / Engineering Team",
    label: "Organization / Engineering Team",
    desc: "Enroll your engineering team for free PQC training",
  },
  {
    value: "Individual Developer",
    label: "Individual Developer",
    desc: "Sign up directly as an engineer or student",
  },
];

const TEAM_SIZE_OPTIONS = [
  { value: "1 (Individual Developer)", label: "1 (Individual Developer)" },
  { value: "2–10 Developers", label: "2–10 Developers" },
  { value: "11–50 Developers", label: "11–50 Developers" },
  { value: "50+ Developers", label: "50+ Developers" },
];

const TRAINING_FOCUS_OPTIONS = [
  {
    value: "Full PQC Migration Training (FIPS 203 / 204)",
    label: "Full PQC Migration Training (FIPS 203 / 204)",
    desc: "End-to-end transition from RSA/ECC to ML-KEM & ML-DSA",
  },
  {
    value: "CBOM Discovery & Crypto Auditing",
    label: "CBOM Discovery & Crypto Auditing",
    desc: "Inventory codebases, certificates & dependencies",
  },
  {
    value: "Building Custom PQC Implementations & Tools",
    label: "Building Custom PQC Implementations & Tools",
    desc: "Design and ship your own PQC wrappers & internal tools",
  },
  {
    value: "Using QuantaCipher SDKs & Migration Workflow",
    label: "Using QuantaCipher SDKs & Migration Workflow",
    desc: "Hands-on training with QuantaCipher tooling",
  },
];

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
  const [focusError, setFocusError] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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
    if (!formData.focus) {
      setFocusError(true);
      return;
    }
    if (!formData.acceptedTerms) return;

    setFocusError(false);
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
        body: JSON.stringify({ ...payload, turnstileToken }),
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
    } finally {
      setTurnstileReset((c) => c + 1);
    }
  };

  if (status === "success") {
    return (
      <div className="py-12 bg-white border border-[#4E6300]/40 p-8 shadow-xs">
        <div className="w-12 h-12 bg-white border border-[#E4E8DA] flex items-center justify-center mb-6">
          <CheckCircle2 className="w-6 h-6 text-[#4E6300]" />
        </div>
        <h3 className="text-2xl font-display font-light text-[#0D0F0C] mb-3">
          Training Registration Received
        </h3>
        <p className="text-base text-[#4a4843] leading-relaxed max-w-md mb-6">
          Thank you for registering for the QuantaLabs Free PQC Developer Training Program. We will follow up by email with training schedule and onboarding details.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:text-[#4E6300] border-b border-[#0D0F0C] pb-1 cursor-pointer"
        >
          Register another developer or team
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <CustomSelect
          label="Signing Up As *"
          value={formData.registrationType}
          options={REGISTRATION_TYPES}
          onChange={(val) => setFormData((prev) => ({ ...prev, registrationType: val }))}
          disabled={status === "loading"}
        />

        <CustomSelect
          label="Number of Developers"
          placeholder="Select team size..."
          value={formData.teamSize}
          options={TEAM_SIZE_OPTIONS}
          onChange={(val) => setFormData((prev) => ({ ...prev, teamSize: val }))}
          disabled={status === "loading"}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest block font-medium">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            required
            value={formData.name}
            onChange={handleChange}
            disabled={status === "loading"}
            className="rounded-2xl w-full bg-white border border-[#E4E8DA] px-4 py-3 text-[#0D0F0C] focus:bg-white focus:outline-none focus:border-[#4E6300] transition-colors placeholder-gray-400 disabled:opacity-50"
            placeholder="Jane Doe"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest block font-medium">
            Work / Developer Email *
          </label>
          <input
            type="email"
            id="email"
            required
            value={formData.email}
            onChange={handleChange}
            disabled={status === "loading"}
            className="rounded-2xl w-full bg-white border border-[#E4E8DA] px-4 py-3 text-[#0D0F0C] focus:bg-white focus:outline-none focus:border-[#4E6300] transition-colors placeholder-gray-400 disabled:opacity-50"
            placeholder="jane@company.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="company" className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest block font-medium">
            Organization / Team (Optional)
          </label>
          <input
            type="text"
            id="company"
            value={formData.company}
            onChange={handleChange}
            disabled={status === "loading"}
            className="rounded-2xl w-full bg-white border border-[#E4E8DA] px-4 py-3 text-[#0D0F0C] focus:bg-white focus:outline-none focus:border-[#4E6300] transition-colors placeholder-gray-400 disabled:opacity-50"
            placeholder="Acme Systems / Independent"
          />
        </div>

        <CustomSelect
          label="Training Focus *"
          placeholder="Select a training track..."
          value={formData.focus}
          options={TRAINING_FOCUS_OPTIONS}
          onChange={(val) => {
            setFormData((prev) => ({ ...prev, focus: val }));
            setFocusError(false);
          }}
          disabled={status === "loading"}
          error={focusError}
          errorMessage="Please select a training focus."
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="stack" className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest block font-medium">
          Primary Languages &amp; Stack
        </label>
        <input
          type="text"
          id="stack"
          value={formData.stack}
          onChange={handleChange}
          disabled={status === "loading"}
          className="rounded-2xl w-full bg-white border border-[#E4E8DA] px-4 py-3 text-[#0D0F0C] focus:bg-white focus:outline-none focus:border-[#4E6300] transition-colors placeholder-gray-400 disabled:opacity-50"
          placeholder="e.g. Java / Python / Go / Rust / TypeScript / TLS"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="goals" className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest block font-medium">
          What Your Developers Want to Learn &amp; Migrate *
        </label>
        <textarea
          id="goals"
          required
          rows={4}
          value={formData.goals}
          onChange={handleChange}
          disabled={status === "loading"}
          className="rounded-2xl w-full bg-white border border-[#E4E8DA] px-4 py-3 text-[#0D0F0C] focus:bg-white focus:outline-none focus:border-[#4E6300] transition-colors placeholder-gray-400 resize-none disabled:opacity-50"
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
          className="rounded-2xl mt-1 h-4 w-4 accent-[#4E6300] cursor-pointer"
        />
        <label htmlFor="acceptedTerms" className="text-xs sm:text-sm text-[#4a4843] leading-relaxed cursor-pointer">
          I agree to the{" "}
          <Link
            href="/developer-program/terms"
            className="text-[#0D0F0C] font-semibold underline hover:text-[#4E6300]"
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

      <TurnstileWidget
        action="developer_program"
        onToken={setTurnstileToken}
        resetSignal={turnstileReset}
      />

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "loading" || !formData.acceptedTerms || !turnstileToken}
          className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-[#D9F94C] text-[#0D0F0C] font-medium font-mono text-xs uppercase tracking-widest hover:bg-[#0D0F0C] transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {status === "loading" ? "Submitting..." : "Enroll in Free PQC Training"}
        </button>
      </div>
    </form>
  );
}
