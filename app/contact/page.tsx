import { Metadata } from "next";
import ContactPageForm from "@/components/ContactPageForm";
import { Mail, MapPin, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
  description:
    "We build quantum computing software, research quantum error correction, and help teams migrate to post-quantum cryptography with QuantaCipher.",
};

export default function ContactPage() {
  return (
    <div className="bg-transparent min-h-screen pt-32 pb-24 text-[#0D0F0C] font-sans selection:bg-[#4E6300] selection:text-[#0D0F0C]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-14 pb-10 border-b border-[#E4E8DA]">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#E4E8DA] mb-6 shadow-xs">
            <span className="w-1.5 h-1.5 bg-[#4E6300]" />
            <span className="text-[11px] tracking-[0.2em] text-[#55534d] uppercase font-mono font-medium">
              Initiate Connection
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-display font-medium tracking-tight text-[#0D0F0C] leading-[1.05]">
            Secure your <span className="text-[#4E6300]">infrastructure.</span>
          </h1>
          <p className="mt-6 text-lg text-[#4a4843] max-w-2xl font-normal leading-relaxed">
            Reach out to our engineering team for CBOM discovery, NIST PQC migration, cloud infrastructure hardening, or enterprise developer training.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form Side */}
          <div className="lg:col-span-8 bg-white border border-[#E4E8DA] border-t-2 border-t-[#4E6300] p-8 sm:p-10 shadow-sm">
            <div className="mb-8 pb-6 border-b border-[#E4E8DA]">
              <h2 className="text-2xl font-display font-medium text-[#0D0F0C] mb-1.5">
                Send an Inquiry
              </h2>
              <p className="text-sm text-[#4a4843]">
                Tell us what you are building or migrating. We respond directly within 24 hours.
              </p>
            </div>
            <ContactPageForm />
          </div>

          {/* Info Side */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-white border border-[#E4E8DA] p-6 shadow-sm">
              <h3 className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest mb-3 flex items-center gap-2 font-semibold">
                <Mail className="w-3.5 h-3.5 text-[#4E6300]" />
                <span>Direct Inquiries</span>
              </h3>
              <a
                href="mailto:contact@quantalabs.cc"
                className="text-base font-medium text-[#0D0F0C] hover:text-[#4E6300] transition-colors border-b border-[#4E6300]/40 hover:border-[#4E6300] pb-0.5"
              >
                contact@quantalabs.cc
              </a>
              <p className="text-xs text-[#4a4843] mt-2.5 leading-relaxed">
                Direct engineering response—no sales queues.
              </p>
            </div>

            <div className="bg-white border border-[#E4E8DA] p-6 shadow-sm">
              <h3 className="font-mono text-[11px] text-[#55534d] uppercase tracking-widest mb-3 flex items-center gap-2 font-semibold">
                <MapPin className="w-3.5 h-3.5 text-[#4E6300]" />
                <span>Headquarters</span>
              </h3>
              <address className="not-italic text-sm font-normal text-[#4a4843] leading-relaxed">
                <strong className="text-[#0D0F0C] font-medium">QuantaLabs Private Limited</strong>
                <br />
                1st Floor, Smartspaces, 57-A, KS Ramasamy St
                <br />
                Coimbatore &ndash; 641038, Tamil Nadu, India
              </address>
            </div>

            <div className="bg-[#0D0F0C] text-white border border-[#4E6300] p-6 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1.5 h-full bg-[#4E6300]" />
              <h3 className="relative z-10 font-mono text-[11px] text-[#4E6300] font-semibold uppercase tracking-widest mb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>PGP Public Key</span>
              </h3>
              <p className="text-xs font-normal text-gray-300 mb-5 leading-relaxed">
                For encrypted transmission of vulnerability disclosures or sensitive infrastructure diagrams.
              </p>
              <a
                href="/quantalabs.asc"
                download="quantalabs.asc"
                className="relative z-10 inline-flex items-center justify-center px-4 py-2.5 bg-transparent border border-white/30 text-white font-mono text-[11px] uppercase tracking-widest hover:border-[#4E6300] hover:bg-[#4E6300] transition-all w-full"
              >
                Download PGP Key (.asc)
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
