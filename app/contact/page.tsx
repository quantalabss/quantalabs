import { Metadata } from "next";
import ContactPageForm from "@/components/ContactPageForm";
import { Mail, MapPin, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
  description:
    "Contact QuantaLabs for post-quantum cryptography migration (QuantaCipher), quantum computing and QSynx research collaborations, campus hackathon co-hosting, or press inquiries.",
  openGraph: {
    title: "Contact | QuantaLabs",
    description:
      "Reach QuantaLabs for PQC migration, quantum computing collaboration, campus hackathon partnerships, or press inquiries.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="bg-transparent min-h-screen pt-32 pb-24 text-[#0D0F0C] font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-14 pb-10 border-b border-[#E4E8DA]">
          <h1 className="text-4xl sm:text-6xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.06]">
            Secure your <span className="text-[#4E6300]">infrastructure.</span>
          </h1>
          <p className="mt-6 text-lg text-[#4A4F44] max-w-2xl font-normal leading-relaxed">
            Reach out to our engineering team for quantum computing collaborations, CBOM discovery, NIST PQC migration, cloud hardening, or developer training.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form Side */}
          <div className="lg:col-span-8 bg-white border border-[#E4E8DA] rounded-3xl p-8 sm:p-10 shadow-sm">
            <div className="mb-8 pb-6 border-b border-[#E4E8DA]">
              <h2 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C] mb-2">
                Send an Inquiry
              </h2>
              <p className="text-base text-[#4A4F44]">
                Tell us what you are building or migrating. We respond directly within 24 hours.
              </p>
            </div>
            <ContactPageForm />
          </div>

          {/* Info Side */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-white border border-[#E4E8DA] rounded-3xl p-7 shadow-sm">
              <h3 className="font-mono text-xs text-[#5E6457] uppercase tracking-widest mb-3 flex items-center gap-2 font-semibold">
                <Mail className="w-4 h-4 text-[#4E6300]" />
                <span>Direct Inquiries</span>
              </h3>
              <a
                href="mailto:contact@quantalabs.cc"
                className="text-lg font-medium text-[#0D0F0C] hover:text-[#4E6300] transition-colors border-b border-[#4E6300]/40 hover:border-[#4E6300] pb-0.5"
              >
                contact@quantalabs.cc
              </a>
              <p className="text-sm text-[#4A4F44] mt-3 leading-relaxed">
                Direct engineering response, no sales queues.
              </p>
            </div>

            <div className="bg-white border border-[#E4E8DA] rounded-3xl p-7 shadow-sm">
              <h3 className="font-mono text-xs text-[#5E6457] uppercase tracking-widest mb-3 flex items-center gap-2 font-semibold">
                <MapPin className="w-4 h-4 text-[#4E6300]" />
                <span>Headquarters</span>
              </h3>
              <address className="not-italic text-sm font-normal text-[#4A4F44] leading-relaxed">
                <strong className="text-[#0D0F0C] font-medium">QuantaLabs Private Limited</strong>
                <br />
                1st Floor, Smartspaces, 57-A, KS Ramasamy St
                <br />
                Coimbatore &ndash; 641038, Tamil Nadu, India
              </address>
            </div>

            <div className="bg-white border border-[#E4E8DA] rounded-3xl p-7 shadow-sm">
              <h3 className="font-mono text-xs text-[#4E6300] font-semibold uppercase tracking-widest mb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>PGP Public Key</span>
              </h3>
              <p className="text-sm font-normal text-[#4A4F44] mb-5 leading-relaxed">
                For encrypted transmission of vulnerability disclosures or sensitive infrastructure diagrams.
              </p>
              <a
                href="/quantalabs.asc"
                download="quantalabs.asc"
                className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-[#F6F8F0] border border-[#E4E8DA] text-[#0D0F0C] font-mono text-xs uppercase tracking-widest hover:bg-[#D9F94C] hover:border-[#D9F94C] transition-all w-full font-medium"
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
