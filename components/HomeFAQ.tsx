const homeFaqs = [
  {
    q: "What does QuantaLabs do?",
    a: "QuantaLabs Private Limited is a Quantum & AI Lab in Coimbatore, India building QuantaCipher—an AI-assisted platform for CycloneDX 1.6 CBOM discovery, NIST FIPS 203/204 post-quantum cryptography migration, drift monitoring, and compliance—alongside cloud security engineering and open CBOM benchmarking (cbom-index).",
  },
  {
    q: "How does QuantaLabs' PQC migration process work?",
    a: "We follow a 4-step workflow: first, scan dependencies, source code, configs, and keys to build a layer-wise CycloneDX 1.6 CBOM; second, rank Harvest Now, Decrypt Later risks; third, migrate priority workloads to hybrid ML-KEM and ML-DSA without downtime; and fourth, monitor cryptographic drift and export compliance evidence.",
  },
  {
    q: "How does QuantaCipher work and can it run offline?",
    a: "QuantaCipher inspects codebases, packages, TLS configs, and certificates to generate a prioritized 4-layer AI-CBOM, then provides pure-software FIPS 203 (ML-KEM-1024) and FIPS 204 (ML-DSA) SDKs tested against 220 NIST ACVP vectors. Its CLI and SDKs can run locally so source code never leaves your environment.",
  },
  {
    q: "How do the free PQC Developer Program and 2027 Workshops work?",
    a: "Organizations and developers can join our free PQC Developer Program to learn CBOM discovery and FIPS 203/204 migration using QuantaCipher or their own tooling. We are also running a free virtual Quantum Security Workshop in Jan/Feb 2027 covering fundamentals, a live PQC migration demo, and Q&A.",
  },
];

export default function HomeFAQ() {
  return (
    <section className="py-20 bg-[#FAF9F5] border-t border-[#E5E0D4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-[10px] font-mono text-[#C04A2B] tracking-widest uppercase block mb-3">
            How We Work &bull; FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-medium tracking-tight text-[#141413]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {homeFaqs.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E5E0D4] p-7 rounded-sm"
            >
              <h3 className="text-lg font-display font-medium text-[#141413] mb-3">
                {item.q}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-normal">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: homeFaqs.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.a,
              },
            })),
          }),
        }}
      />
    </section>
  );
}
