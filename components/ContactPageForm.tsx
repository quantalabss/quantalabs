"use client";

import { useEffect, useRef, useState } from "react";
import { Check, CheckCircle2, ChevronDown } from "lucide-react";

const TOPIC_OPTIONS = [
  {
    value: "Post-Quantum Cryptography Migration",
    label: "Post-Quantum Cryptography Migration",
    desc: "NIST FIPS 203/204 transition & QuantaCipher rollout",
  },
  {
    value: "CBOM Discovery & Risk Audit",
    label: "CBOM Discovery & Risk Audit",
    desc: "Codebase, dependency, certificate & TLS inventory",
  },
  {
    value: "Cloud Infrastructure & Security Hardening",
    label: "Cloud Infrastructure & Security Hardening",
    desc: "AWS, Azure, GCP & Cloudflare production setup",
  },
  {
    value: "5G PQC Suite & Telecom Security",
    label: "5G PQC Suite & Telecom Security",
    desc: "SUCI, SBA, SEPP & protocol engineering",
  },
  {
    value: "Free PQC Developer Training",
    label: "Free PQC Developer Training",
    desc: "Enterprise team or individual PQC migration training",
  },
  {
    value: "General / Partnership Inquiry",
    label: "General / Partnership Inquiry",
    desc: "Other questions or technical collaborations",
  },
];

export default function ContactPageForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    topic: "",
    message: "",
  });
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [topicError, setTopicError] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.topic) {
      setTopicError(true);
      setDropdownOpen(true);
      return;
    }

    setTopicError(false);
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", company: "", topic: "", message: "" });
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
      <div className="py-10 bg-[#FAF9F5] border border-[#C04A2B]/40 p-8 shadow-xs">
        <div className="w-12 h-12 bg-white border border-[#e8e6dc] flex items-center justify-center mb-6">
          <CheckCircle2 className="w-6 h-6 text-[#C04A2B]" />
        </div>
        <h3 className="text-2xl font-display font-medium text-[#141413] mb-3">
          Inquiry Received
        </h3>
        <p className="text-[#4a4843] font-normal leading-relaxed max-w-md mb-8">
          Thank you for reaching out. Our engineering team will review your inquiry and respond directly by email.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-xs font-mono uppercase tracking-widest text-[#141413] hover:text-[#C04A2B] transition-colors border-b border-[#141413] hover:border-[#C04A2B] pb-1 cursor-pointer"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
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
            className="w-full bg-[#FAF9F5] border border-[#e8e6dc] px-4 py-3 text-[#141413] focus:bg-white focus:outline-none focus:border-[#C04A2B] transition-colors font-normal placeholder-gray-400 disabled:opacity-50"
            placeholder="Jane Doe"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest block font-medium">
            Work Email *
          </label>
          <input
            type="email"
            id="email"
            required
            value={formData.email}
            onChange={handleChange}
            disabled={status === "loading"}
            className="w-full bg-[#FAF9F5] border border-[#e8e6dc] px-4 py-3 text-[#141413] focus:bg-white focus:outline-none focus:border-[#C04A2B] transition-colors font-normal placeholder-gray-400 disabled:opacity-50"
            placeholder="jane@company.com"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="company" className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest block font-medium">
          Company / Organization
        </label>
        <input
          type="text"
          id="company"
          value={formData.company}
          onChange={handleChange}
          disabled={status === "loading"}
          className="w-full bg-[#FAF9F5] border border-[#e8e6dc] px-4 py-3 text-[#141413] focus:bg-white focus:outline-none focus:border-[#C04A2B] transition-colors font-normal placeholder-gray-400 disabled:opacity-50"
          placeholder="Acme Systems"
        />
      </div>

      {/* Custom Dropdown */}
      <div className="space-y-2 relative" ref={dropdownRef}>
        <span className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest block font-medium">
          Primary Objective *
        </span>
        <button
          type="button"
          disabled={status === "loading"}
          onClick={() => setDropdownOpen((open) => !open)}
          aria-expanded={dropdownOpen}
          className={`w-full flex items-center justify-between px-4 py-3 text-left transition-colors border cursor-pointer disabled:opacity-50 ${
            dropdownOpen
              ? "bg-white border-[#C04A2B]"
              : topicError
                ? "bg-[#FAF9F5] border-red-500"
                : "bg-[#FAF9F5] border-[#e8e6dc] hover:border-[#C04A2B]/60"
          }`}
        >
          <span className={formData.topic ? "text-[#141413]" : "text-gray-400"}>
            {formData.topic || "Select an objective..."}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-[#C04A2B] transition-transform duration-200 ${
              dropdownOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {dropdownOpen && (
          <div className="absolute z-30 left-0 right-0 mt-1 bg-white border border-[#C04A2B] shadow-xl max-h-80 overflow-y-auto">
            {TOPIC_OPTIONS.map((option) => {
              const selected = formData.topic === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, topic: option.value }));
                    setTopicError(false);
                    setDropdownOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3.5 border-b border-[#e8e6dc] last:border-b-0 flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                    selected
                      ? "bg-[#FAF9F5] border-l-2 border-l-[#C04A2B]"
                      : "hover:bg-[#FAF9F5]"
                  }`}
                >
                  <div>
                    <div className={`text-sm font-medium ${selected ? "text-[#C04A2B]" : "text-[#141413]"}`}>
                      {option.label}
                    </div>
                    <div className="text-xs text-[#4a4843] mt-0.5">
                      {option.desc}
                    </div>
                  </div>
                  {selected && <Check className="w-4 h-4 text-[#C04A2B] shrink-0 mt-0.5" />}
                </button>
              );
            })}
          </div>
        )}

        {topicError && (
          <p className="text-xs text-red-600 font-medium">
            Please select a primary objective.
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest block font-medium">
          Project Details *
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          disabled={status === "loading"}
          className="w-full bg-[#FAF9F5] border border-[#e8e6dc] px-4 py-3 text-[#141413] focus:bg-white focus:outline-none focus:border-[#C04A2B] transition-colors font-normal placeholder-gray-400 resize-none disabled:opacity-50"
          placeholder="Briefly describe your codebase, cryptographic stack, cloud setup, or migration timeline..."
        />
      </div>

      {status === "error" && (
        <div className="text-red-600 text-sm font-medium">
          Something went wrong. Please try again or email contact@quantalabs.cc.
        </div>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-[#C04A2B] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#141413] transition-colors shadow-sm disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
        >
          {status === "loading" ? "Sending..." : "Send Inquiry"}
        </button>
      </div>
    </form>
  );
}
