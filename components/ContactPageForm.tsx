"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import CustomSelect from "@/components/CustomSelect";
import TurnstileWidget from "@/components/TurnstileWidget";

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
  const [topicError, setTopicError] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.topic) {
      setTopicError(true);
      return;
    }

    setTopicError(false);
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, turnstileToken }),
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
    } finally {
      setTurnstileReset((c) => c + 1);
    }
  };

  if (status === "success") {
    return (
      <div className="py-10 bg-[#F6F8F0] border border-[#4E6300]/40 p-8 shadow-xs">
        <div className="w-12 h-12 bg-white border border-[#E4E8DA] flex items-center justify-center mb-6">
          <CheckCircle2 className="w-6 h-6 text-[#4E6300]" />
        </div>
        <h3 className="text-2xl font-display font-medium text-[#0D0F0C] mb-3">
          Inquiry Received
        </h3>
        <p className="text-[#4a4843] font-normal leading-relaxed max-w-md mb-8">
          Thank you for reaching out. Our engineering team will review your inquiry and respond directly by email.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:text-[#4E6300] transition-colors border-b border-[#0D0F0C] hover:border-[#4E6300] pb-1 cursor-pointer"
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
            className="w-full bg-[#F6F8F0] border border-[#E4E8DA] px-4 py-3 text-[#0D0F0C] focus:bg-white focus:outline-none focus:border-[#4E6300] transition-colors font-normal placeholder-gray-400 disabled:opacity-50"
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
            className="w-full bg-[#F6F8F0] border border-[#E4E8DA] px-4 py-3 text-[#0D0F0C] focus:bg-white focus:outline-none focus:border-[#4E6300] transition-colors font-normal placeholder-gray-400 disabled:opacity-50"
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
          className="w-full bg-[#F6F8F0] border border-[#E4E8DA] px-4 py-3 text-[#0D0F0C] focus:bg-white focus:outline-none focus:border-[#4E6300] transition-colors font-normal placeholder-gray-400 disabled:opacity-50"
          placeholder="Acme Systems"
        />
      </div>

      <CustomSelect
        label="Primary Objective *"
        placeholder="Select an objective..."
        value={formData.topic}
        options={TOPIC_OPTIONS}
        onChange={(val) => {
          setFormData((prev) => ({ ...prev, topic: val }));
          setTopicError(false);
        }}
        disabled={status === "loading"}
        error={topicError}
        errorMessage="Please select a primary objective."
      />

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
          className="w-full bg-[#F6F8F0] border border-[#E4E8DA] px-4 py-3 text-[#0D0F0C] focus:bg-white focus:outline-none focus:border-[#4E6300] transition-colors font-normal placeholder-gray-400 resize-none disabled:opacity-50"
          placeholder="Briefly describe your codebase, cryptographic stack, cloud setup, or migration timeline..."
        />
      </div>

      {status === "error" && (
        <div className="text-red-600 text-sm font-medium">
          Something went wrong. Please try again or email contact@quantalabs.cc.
        </div>
      )}

      <TurnstileWidget
        action="contact"
        onToken={setTurnstileToken}
        resetSignal={turnstileReset}
      />

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "loading" || !turnstileToken}
          className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-[#D9F94C] text-[#0D0F0C] font-medium font-mono text-xs uppercase tracking-widest hover:bg-[#0D0F0C] transition-colors shadow-sm disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
        >
          {status === "loading" ? "Sending..." : "Send Inquiry"}
        </button>
      </div>
    </form>
  );
}
