"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronDown } from "lucide-react";

export default function DeveloperProgramForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    tool: "",
    stack: "",
    requirements: "",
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
        topic: `Developer Program: ${formData.tool}`,
        message: [
          `Tool / Focus: ${formData.tool}`,
          `Current Stack / Environment: ${formData.stack || "Not specified"}`,
          `Requirements & Goals:\n${formData.requirements}`,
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
          name: "",
          email: "",
          company: "",
          tool: "",
          stack: "",
          requirements: "",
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
          Application Received
        </h3>
        <p className="text-base text-gray-600 leading-relaxed max-w-md mb-6">
          Thank you for applying to the QuantaLabs Developer Program. Our engineering team will review your requirements and follow up directly by email.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-xs font-mono uppercase tracking-widest text-[#141413] hover:text-[#C04A2B] border-b border-[#141413] pb-1"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="font-mono text-[11px] text-gray-500 uppercase tracking-widest block">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            required
            value={formData.name}
            onChange={handleChange}
            disabled={status === "loading"}
            className="w-full bg-white border border-gray-200 px-4 py-3 text-[#141413] focus:outline-none focus:border-[#C04A2B] transition-colors placeholder-gray-300 disabled:opacity-50"
            placeholder="Jane Doe"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="font-mono text-[11px] text-gray-500 uppercase tracking-widest block">
            Work / Project Email *
          </label>
          <input
            type="email"
            id="email"
            required
            value={formData.email}
            onChange={handleChange}
            disabled={status === "loading"}
            className="w-full bg-white border border-gray-200 px-4 py-3 text-[#141413] focus:outline-none focus:border-[#C04A2B] transition-colors placeholder-gray-300 disabled:opacity-50"
            placeholder="jane@company.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="company" className="font-mono text-[11px] text-gray-500 uppercase tracking-widest block">
            Company / Lab / Project
          </label>
          <input
            type="text"
            id="company"
            value={formData.company}
            onChange={handleChange}
            disabled={status === "loading"}
            className="w-full bg-white border border-gray-200 px-4 py-3 text-[#141413] focus:outline-none focus:border-[#C04A2B] transition-colors placeholder-gray-300 disabled:opacity-50"
            placeholder="Acme Systems / Independent"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="tool" className="font-mono text-[11px] text-gray-500 uppercase tracking-widest block">
            Security Focus *
          </label>
          <div className="relative">
            <select
              id="tool"
              required
              value={formData.tool}
              onChange={handleChange}
              disabled={status === "loading"}
              className="w-full bg-white border border-gray-200 px-4 py-3 text-[#141413] focus:outline-none focus:border-[#C04A2B] transition-colors appearance-none disabled:opacity-50 cursor-pointer"
            >
              <option value="" disabled>
                Select a focus area...
              </option>
              <option value="CBOM Scan & Risk Inventory">
                CBOM Scan &amp; Risk Inventory
              </option>
              <option value="PQC Migration (ML-KEM / ML-DSA)">
                PQC Migration (ML-KEM-1024 / ML-DSA)
              </option>
              <option value="5G / Transport Security">
                5G / Transport Security
              </option>
              <option value="General Quantum Security Consultation">
                General Quantum Security Consultation
              </option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#141413]">
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="stack" className="font-mono text-[11px] text-gray-500 uppercase tracking-widest block">
          Current Stack / Environment
        </label>
        <input
          type="text"
          id="stack"
          value={formData.stack}
          onChange={handleChange}
          disabled={status === "loading"}
          className="w-full bg-white border border-gray-200 px-4 py-3 text-[#141413] focus:outline-none focus:border-[#C04A2B] transition-colors placeholder-gray-300 disabled:opacity-50"
          placeholder="e.g. Rust / Python / Go / TLS / 5G Core"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="requirements" className="font-mono text-[11px] text-gray-500 uppercase tracking-widest block">
          Your Requirements &amp; What You Need Help With *
        </label>
        <textarea
          id="requirements"
          required
          rows={5}
          value={formData.requirements}
          onChange={handleChange}
          disabled={status === "loading"}
          className="w-full bg-white border border-gray-200 px-4 py-3 text-[#141413] focus:outline-none focus:border-[#C04A2B] transition-colors placeholder-gray-300 resize-none disabled:opacity-50"
          placeholder="Describe your codebase, RSA/ECC usage, or migration timeline..."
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
        <label htmlFor="acceptedTerms" className="text-xs sm:text-sm text-gray-600 leading-relaxed cursor-pointer">
          I agree to the{" "}
          <Link
            href="/developer-program/terms"
            className="text-[#141413] font-semibold underline hover:text-[#C04A2B]"
          >
            Developer Program Terms &amp; Conditions
          </Link>{" "}
          (including zero-cost pilot scope, no-SLA early-access terms, IP ownership, and confidentiality).
        </label>
      </div>

      {status === "error" && (
        <div className="text-red-600 text-sm font-medium">
          Something went wrong while submitting. Please try again or email kishore@quantalabs.cc.
        </div>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "loading" || !formData.acceptedTerms}
          className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-[#C04A2B] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#141413] transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {status === "loading" ? "Submitting..." : "Submit Program Application"}
        </button>
      </div>
    </form>
  );
}
