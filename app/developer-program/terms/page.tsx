import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Program Terms",
  alternates: { canonical: "/developer-program/terms" },
  description:
    "Clear terms and conditions governing participation in the QuantaLabs Developer Program.",
};

export default function DeveloperProgramTermsPage() {
  return (
    <div className="bg-transparent min-h-screen pt-32 pb-24 text-[#0D0F0C] font-sans selection:bg-[#4E6300] selection:text-[#0D0F0C]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/developer-program"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-gray-500 hover:text-[#4E6300] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Developer Program</span>
        </Link>

        <div className="mb-12 pb-8 border-b border-[#E4E8DA]">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#4E6300] font-semibold block mb-3">
            Legal &bull; Program Governance
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-light tracking-tight text-[#0D0F0C] mb-4">
            Developer Program Terms &amp; Conditions
          </h1>
          <p className="text-sm font-mono text-gray-500">
            QuantaLabs Private Limited &bull; Effective Date: December 2026
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#E4E8DA] p-8 sm:p-12 space-y-8 text-sm sm:text-base text-gray-700 leading-relaxed shadow-sm">
          <section>
            <h2 className="text-xl font-display font-light text-[#0D0F0C] mb-2">
              1. Scope &amp; Voluntary Participation
            </h2>
            <p>
              The QuantaLabs Developer Program (&ldquo;Program&rdquo;) is a voluntary, complimentary early-access and technical collaboration program operated by <strong>QuantaLabs Private Limited</strong> (&ldquo;QuantaLabs&rdquo;). Applying to or participating in the Program does not create a paid commercial contract, joint venture, employment, or agency relationship. Any paid production deployment, custom development, or commercial SLA requires a separate signed agreement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-light text-[#0D0F0C] mb-2">
              2. No-Cost Perks &amp; Acceptance
            </h2>
            <p>
              Complimentary perks (including architecture consultations, CBOM scans, direct engineering guidance, and QuantaCipher SDK onboarding) are provided at QuantaLabs&rsquo; sole discretion based on technical fit and capacity. QuantaLabs may accept, defer, or decline any application without obligation.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-light text-[#0D0F0C] mb-2">
              3. &ldquo;As-Is&rdquo; Software, No Warranty &amp; No SLA
            </h2>
            <p>
              All tools, SDKs, early-access builds, CBOM reports, and consultation guidance provided under the Program are delivered strictly <strong>&ldquo;AS IS&rdquo;</strong> and <strong>&ldquo;AS AVAILABLE&rdquo;</strong> without warranties of any kind, express or implied, including merchantability, fitness for a particular purpose, non-infringement, uptime SLAs, or guaranteed security outcomes.
            </p>
            <p className="mt-3 text-sm text-gray-600">
              Specifically, QuantaCipher implements NIST FIPS 203/204 algorithms but is <strong>not CMVP-validated</strong> and <strong>not TEC certified</strong>. Participants remain solely responsible for testing, staging, and validating any software before production use.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-light text-[#0D0F0C] mb-2">
              4. Intellectual Property Rights
            </h2>
            <p>
              <strong>Your IP:</strong> You retain 100% ownership of your source code, repositories, and data shared for evaluation.
            </p>
            <p className="mt-2">
              <strong>QuantaLabs IP:</strong> QuantaLabs retains 100% ownership of QuantaCipher, documentation, and underlying algorithms (except where open-source licenses such as MIT explicitly apply). If you provide bug reports or feature suggestions, you grant QuantaLabs a perpetual, royalty-free, irrevocable license to use that feedback without restriction.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-light text-[#0D0F0C] mb-2">
              5. Confidentiality &amp; Security Hygiene
            </h2>
            <p>
              QuantaLabs treats non-public repository findings, architectural details, and requirement submissions as confidential and uses them solely to evaluate and support your Program participation. Participants agree <strong>not</strong> to transmit live production private keys, regulated personal data (PII/PHI/PCI), or export-controlled secrets through the web intake form. For sensitive disclosures, use our published PGP key (<code className="font-mono text-xs">/quantalabs.asc</code>).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-light text-[#0D0F0C] mb-2">
              6. Publicity &amp; Case Studies
            </h2>
            <p>
              Neither party will use the other party&rsquo;s name, logo, or trademarks in public case studies, press releases, or marketing materials without prior written consent.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-light text-[#0D0F0C] mb-2">
              7. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by applicable law, QuantaLabs shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of data, revenue, or profits arising from participation in the Program or use of early-access tools. QuantaLabs&rsquo; aggregate liability for any claim arising out of this complimentary Program shall not exceed INR 1,000.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-light text-[#0D0F0C] mb-2">
              8. Termination &amp; Governing Law
            </h2>
            <p>
              Either party may end participation in the Program at any time upon written notice (email to <a href="mailto:kishore@quantalabs.cc" className="underline hover:text-[#4E6300]">kishore@quantalabs.cc</a>). Sections 3, 4, 5, 6, 7, and 8 survive termination. These Terms are governed by the laws of India, with exclusive jurisdiction in the courts of Coimbatore, Tamil Nadu, India.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
