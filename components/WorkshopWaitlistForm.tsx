"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import TurnstileWidget from "@/components/TurnstileWidget";

export default function WorkshopWaitlistForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    affiliation: "",
  });
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.affiliation || "Workshop Subscriber",
          topic: "Quantum Security Workshop Waitlist",
          message: [
            "Subscribed for Upcoming Quantum Security Workshop (Dates TBA, 2027).",
            `Affiliation / College / Role: ${formData.affiliation || "Not specified"}`,
          ].join("\n"),
          turnstileToken,
        }),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", affiliation: "" });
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
      <div className="py-10 rounded-3xl bg-[#F6F8F0] border border-[#D9F94C] p-8 shadow-xs">
        <div className="w-12 h-12 rounded-2xl bg-[#F4FAD2] border border-[#D9F94C] flex items-center justify-center mb-5">
          <CheckCircle2 className="w-6 h-6 text-[#4E6300]" />
        </div>
        <h3 className="text-2xl font-display font-light text-[#0D0F0C] mb-2">
          You&apos;re on the List
        </h3>
        <p className="text-sm sm:text-base text-[#4a4843] leading-relaxed mb-6">
          We&apos;ll email you when dates are announced for the next Quantum Security Workshop.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:text-[#4E6300] border-b border-[#0D0F0C] pb-1 cursor-pointer"
        >
          Subscribe another email
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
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
          Email Address *
        </label>
        <input
          type="email"
          id="email"
          required
          value={formData.email}
          onChange={handleChange}
          disabled={status === "loading"}
          className="rounded-2xl w-full bg-white border border-[#E4E8DA] px-4 py-3 text-[#0D0F0C] focus:bg-white focus:outline-none focus:border-[#4E6300] transition-colors placeholder-gray-400 disabled:opacity-50"
          placeholder="you@university.edu or you@company.com"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="affiliation" className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest block font-medium">
          College / Organization / Role (Optional)
        </label>
        <input
          type="text"
          id="affiliation"
          value={formData.affiliation}
          onChange={handleChange}
          disabled={status === "loading"}
          className="rounded-2xl w-full bg-white border border-[#E4E8DA] px-4 py-3 text-[#0D0F0C] focus:bg-white focus:outline-none focus:border-[#4E6300] transition-colors placeholder-gray-400 disabled:opacity-50"
          placeholder="e.g. B.Tech CSE Student / Security Engineer"
        />
      </div>

      {status === "error" && (
        <div className="text-red-600 text-sm font-medium">
          Something went wrong. Please try again or email contact@quantalabs.cc.
        </div>
      )}

      <TurnstileWidget
        action="workshops"
        onToken={setTurnstileToken}
        resetSignal={turnstileReset}
      />

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "loading" || !turnstileToken}
          className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-[#D9F94C] text-[#0D0F0C] font-medium font-mono text-xs uppercase tracking-widest hover:bg-[#0D0F0C] transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {status === "loading" ? "Subscribing..." : "Notify Me When Dates Open"}
        </button>
      </div>
    </form>
  );
}
