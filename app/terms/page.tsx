import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: "/terms" },
  description:
    "Terms of Service for QuantaLabs Private Limited covering quantalabs.cc, QSynx, QuantaCipher, Developer Program, Workshops, Courses, and Hackathons.",
};

export default function TermsOfService() {
  return (
    <div className="bg-transparent min-h-screen pt-36 pb-24 text-[#0D0F0C] font-sans selection:bg-[#4E6300] selection:text-[#0D0F0C]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 pb-10 border-b border-[#E4E8DA]">
          <div className="text-[11px] tracking-[0.2em] text-[#4E6300] uppercase font-mono font-semibold mb-4">
            Legal
          </div>
          <h1 className="text-4xl sm:text-6xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.06] break-words">
            Terms of Service.
          </h1>
          <p className="mt-6 text-xs text-[#5E6457] font-mono uppercase tracking-widest font-medium">
            Last Updated: December 2026
          </p>
        </div>

        <div className="space-y-10 text-[#4A4F44] font-normal leading-relaxed text-sm md:text-base">
          <section>
            <h2 className="text-xl font-display font-medium text-[#0D0F0C] mb-3">
              1. Agreement to Terms
            </h2>
            <p>
              These Terms of Service govern your access to <strong>quantalabs.cc</strong> and
              all associated documentation, training programs, events, APIs, and
              software offered by QuantaLabs Private Limited (&quot;QuantaLabs&quot;,
              &quot;we&quot;, &quot;us&quot;). By accessing our site or submitting any form, you
              agree to these Terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-medium text-[#0D0F0C] mb-3">
              2. Open-Source Software &amp; Commercial Platforms
            </h2>
            <ul className="list-disc pl-6 space-y-2.5">
              <li>
                <strong className="text-[#0D0F0C] font-medium">QSynx:</strong>{" "}
                Distributed as open-source software under the Apache-2.0
                license on GitHub (`quantalabss/qsynx`), subject to its stated
                benchmark limits and repository license terms.
              </li>
              <li>
                <strong className="text-[#0D0F0C] font-medium">QuantaCipher:</strong>{" "}
                Core SDK packages (`quantacipher-core`, `@quantalabss/quantacipher-sdk`,
                `@quantalabss/quantacipher-wasm`, `quantacipher`) are released
                under MIT where noted in each repository, while the hosted
                Insight platform, `qcbom` engine, and 5G Telecom commercial
                deployments are governed by separate commercial agreements.
              </li>
              <li>
                <strong className="text-[#0D0F0C] font-medium">Website Content:</strong>{" "}
                All original articles, branding, logos, and educational content
                on quantalabs.cc remain the intellectual property of QuantaLabs
                Private Limited unless explicitly marked otherwise.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-display font-medium text-[#0D0F0C] mb-3">
              3. Free Educational Programs, Workshops &amp; Hackathons
            </h2>
            <p className="mb-3">
              Participation in the free Developer Program (including completion
              certificates), Workshops, Courses, and QuantaLabs Quantum
              Hackathon is provided on an as-is educational basis with no
              service-level agreement (SLA) or commercial warranty. Participants
              and organizations retain full ownership of their own code and
              implementations built during training or hackathons.
            </p>
            <p>
              Additional program-specific terms are published at{" "}
              <a
                href="/developer-program/terms"
                className="text-[#0D0F0C] font-medium underline decoration-[#D9F94C] decoration-2 underline-offset-4 hover:text-[#4E6300]"
              >
                /developer-program/terms
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-medium text-[#0D0F0C] mb-3">
              4. Acceptable Use &amp; Inquiries
            </h2>
            <p>
              You agree not to submit false, automated, or abusive form
              requests, attempt to bypass Cloudflare Turnstile verification, or
              use our APIs or services for unlawful activity.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-medium text-[#0D0F0C] mb-3">
              5. Disclaimer of Warranties
            </h2>
            <div className="rounded-2xl bg-[#F6F8F0] border border-[#E4E8DA] p-5 text-xs font-mono uppercase tracking-wider text-[#0D0F0C]">
              The website, educational materials, and open-source tools are
              provided on an as-is and as-available basis without warranties of
              any kind, express or implied.
            </div>
          </section>

          <section>
            <h2 className="text-xl font-display font-medium text-[#0D0F0C] mb-3">
              6. Governing Law
            </h2>
            <p>
              These Terms are governed by the laws of India. Any disputes
              arising out of or in connection with these Terms shall be subject
              to the exclusive jurisdiction of the courts of Coimbatore, Tamil
              Nadu, India.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
