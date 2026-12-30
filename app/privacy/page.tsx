import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
  description:
    "Privacy Policy for QuantaLabs Private Limited covering website inquiries, developer training, workshops, hackathons, and careers.",
};

export default function PrivacyPolicy() {
  return (
    <div className="bg-transparent min-h-screen pt-36 pb-24 text-[#0D0F0C] font-sans selection:bg-[#4E6300] selection:text-[#0D0F0C]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 pb-10 border-b border-[#E4E8DA]">
          <div className="text-[11px] tracking-[0.2em] text-[#4E6300] uppercase font-mono font-semibold mb-4">
            Legal
          </div>
          <h1 className="text-4xl sm:text-6xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.06] break-words">
            Privacy Policy.
          </h1>
          <p className="mt-6 text-xs text-[#5E6457] font-mono uppercase tracking-widest font-medium">
            Last Updated: December 2026
          </p>
        </div>

        <div className="space-y-10 text-[#4A4F44] font-normal leading-relaxed text-sm md:text-base">
          <section>
            <h2 className="text-xl font-display font-medium text-[#0D0F0C] mb-3">
              1. Introduction
            </h2>
            <p className="mb-3">
              QuantaLabs Private Limited (&quot;QuantaLabs&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;)
              respects your privacy and is committed to protecting personal data
              collected through <strong>quantalabs.cc</strong> and our associated
              programs, APIs, and services.
            </p>
            <p>
              We follow strict data minimization: we collect only the details
              you voluntarily submit or that are technically required to keep our
              site secure. We never sell or rent your personal data to third
              parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-medium text-[#0D0F0C] mb-3">
              2. Information We Collect Across Our Forms &amp; Programs
            </h2>
            <ul className="list-disc pl-6 space-y-2.5">
              <li>
                <strong className="text-[#0D0F0C] font-medium">Contact &amp; Partnership Inquiries (`/contact`):</strong>{" "}
                Name, email address, organization/company name, inquiry topic
                (such as PQC migration, quantum computing collaboration, campus
                event hosting, or press), and your message.
              </li>
              <li>
                <strong className="text-[#0D0F0C] font-medium">Developer Program &amp; Certification (`/developer-program`):</strong>{" "}
                Registration type (organization or individual), name, email,
                company or affiliation, team size, training focus, technology
                stack, goals, and completion status for issuing QuantaLabs
                completion certificates.
              </li>
              <li>
                <strong className="text-[#0D0F0C] font-medium">Workshops, Courses &amp; Hackathons (`/workshops`, `/courses`, `/hackathons`):</strong>{" "}
                Name, email address, and college/organization affiliation when
                you join an event waitlist or register interest.
              </li>
              <li>
                <strong className="text-[#0D0F0C] font-medium">Careers &amp; Internship Applications (`/careers`):</strong>{" "}
                Name, email, role applied for, portfolio/GitHub/LinkedIn/resume
                links, and application notes you provide.
              </li>
              <li>
                <strong className="text-[#0D0F0C] font-medium">Bot &amp; Abuse Protection (Cloudflare Turnstile):</strong>{" "}
                Public forms use Cloudflare Turnstile to prevent automated spam.
                Cloudflare processes transient verification signals solely to
                validate human submissions.
              </li>
              <li>
                <strong className="text-[#0D0F0C] font-medium">Technical &amp; Usage Telemetry:</strong>{" "}
                Standard server logs (IP address, user agent, request path) used
                strictly for reliability, security, and abuse prevention.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-display font-medium text-[#0D0F0C] mb-3">
              3. How We Use &amp; Retain Your Data
            </h2>
            <ul className="list-disc pl-6 space-y-2.5">
              <li>To respond to technical, commercial, partnership, or campus event inquiries.</li>
              <li>To onboard teams or individuals to the Developer Program and issue verifiable completion certificates.</li>
              <li>To send event dates, session links, and updates you explicitly opted into for Workshops, Courses, or Hackathons.</li>
              <li>To evaluate engineering, research, and internship applications.</li>
              <li>To maintain security, prevent spam, and comply with applicable Indian law, including the Digital Personal Data Protection (DPDP) Act, 2023.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-display font-medium text-[#0D0F0C] mb-3">
              4. Your Rights &amp; Data Deletion
            </h2>
            <p className="mb-3">
              You may request access to, correction of, or deletion of any
              personal information you have submitted through our forms at any
              time by emailing{" "}
              <a
                href="mailto:contact@quantalabs.cc"
                className="text-[#0D0F0C] font-medium underline decoration-[#D9F94C] decoration-2 underline-offset-4 hover:text-[#4E6300]"
              >
                contact@quantalabs.cc
              </a>
              .
            </p>
            <p>
              For confidential vulnerability disclosures or sensitive diagrams,
              you may encrypt your message using our PGP public key available on
              the Contact page.
            </p>
          </section>

          <section className="rounded-3xl bg-[#F6F8F0] border border-[#E4E8DA] p-7">
            <h2 className="text-lg font-display font-medium text-[#0D0F0C] mb-2">
              5. Data Protection Contact
            </h2>
            <p className="text-sm leading-relaxed">
              <strong className="text-[#0D0F0C]">Email:</strong> contact@quantalabs.cc (or privacy@quantalabs.cc)
              <br />
              <strong className="text-[#0D0F0C]">Entity:</strong> QuantaLabs Private Limited, 1st Floor, Smartspaces, 57-A, KS Ramasamy St, Coimbatore &ndash; 641038, Tamil Nadu, India
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
