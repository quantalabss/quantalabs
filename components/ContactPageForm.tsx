"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import CustomSelect from "@/components/CustomSelect";
import TurnstileWidget from "@/components/TurnstileWidget";

const TOPIC_OPTIONS = [
  {
    value: "PQC Migration & QuantaCipher",
    label: "PQC Migration & QuantaCipher",
    desc: "CBOM discovery, NIST FIPS 203/204 migration & 5G telecom security",
  },
  {
    value: "Quantum Computing & Research",
    label: "Quantum Computing & Research",
    desc: "QSynx compiler, fault-tolerant tooling & research collaborations",
  },
  {
    value: "Workshops, Courses & Hackathons",
    label: "Workshops, Courses & Hackathons",
    desc: "Campus chapters, college hackathon co-hosting & training partnerships",
  },
  {
    value: "Press, Advisory & General Inquiry",
    label: "Press, Advisory & General Inquiry",
    desc: "Media, speaking invitations & general business inquiries",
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
      <div className="py-10 bg-white rounded-3xl border border-[#E4E8DA] p-8 shadow-xs">
        <div className="w-12 h-12 rounded-full bg-[#D9F94C] flex items-center justify-center mb-6">
          <CheckCircle2 className="w-6 h-6 text-[#0D0F0C]" />
        </div>
        <h3 className="text-2xl font-display font-light text-[#0D0F0C] mb-3">
          Inquiry Received
        </h3>
        <p className="text-base text-[#4A4F44] font-normal leading-relaxed max-w-md mb-8">
          Thank you for reaching out. Our engineering team will review your inquiry and respond directly by email.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="px-5 py-2.5 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:bg-[#D9F94C] hover:border-[#D9F94C] transition-colors cursor-pointer"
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
          <label htmlFor="name" className="font-mono text-xs text-[#5E6457] uppercase tracking-widest block font-medium">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            required
            value={formData.name}
            onChange={handleChange}
            disabled={status === "loading"}
            className="w-full rounded-2xl bg-white border border-[#E4E8DA] px-4 py-3.5 text-base text-[#0D0F0C] focus:outline-none focus:border-[#0D0F0C] transition-colors font-normal placeholder-gray-400 disabled:opacity-50"
            placeholder="Jane Doe"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="font-mono text-xs text-[#5E6457] uppercase tracking-widest block font-medium">
            Work Email *
          </label>
          <input
            type="email"
            id="email"
            required
            value={formData.email}
            onChange={handleChange}
            disabled={status === "loading"}
            className="w-full rounded-2xl bg-white border border-[#E4E8DA] px-4 py-3.5 text-base text-[#0D0F0C] focus:outline-none focus:border-[#0D0F0C] transition-colors font-normal placeholder-gray-400 disabled:opacity-50"
            placeholder="jane@company.com"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="company" className="font-mono text-xs text-[#5E6457] uppercase tracking-widest block font-medium">
          Company / Organization
        </label>
        <input
          type="text"
          id="company"
          value={formData.company}
          onChange={handleChange}
          disabled={status === "loading"}
          className="w-full rounded-2xl bg-white border border-[#E4E8DA] px-4 py-3.5 text-base text-[#0D0F0C] focus:outline-none focus:border-[#0D0F0C] transition-colors font-normal placeholder-gray-400 disabled:opacity-50"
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
        <label htmlFor="message" className="font-mono text-xs text-[#5E6457] uppercase tracking-widest block font-medium">
          Project Details *
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          disabled={status === "loading"}
          className="w-full rounded-2xl bg-white border border-[#E4E8DA] px-4 py-3.5 text-base text-[#0D0F0C] focus:outline-none focus:border-[#0D0F0C] transition-colors font-normal placeholder-gray-400 resize-none disabled:opacity-50"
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
          className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 rounded-full bg-[#D9F94C] text-[#0D0F0C] font-medium font-mono text-xs uppercase tracking-widest hover:bg-[#0D0F0C] hover:text-[#D9F94C] transition-colors shadow-xs disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
        >
          {status === "loading" ? "Sending..." : "Send Inquiry"}
        </button>
      </div>
    </form>
  );
}
