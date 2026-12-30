import type { Metadata } from "next";
import Hero from "@/components/Hero";
import StartupPartners from "@/components/StartupPartners";
import ProductsShowcase from "@/components/ProductsShowcase";
import WhoWeFor from "@/components/WhoWeFor";
import CompanyOverview from "@/components/ApproachSection";
import ReadinessCTA from "@/components/ReadinessCTA";
import ResearchAndInsights from "@/components/ResearchAndInsights";
import HomeFAQ from "@/components/HomeFAQ";
import MotionReveal from "@/components/MotionReveal";


const siteUrl = "https://www.quantalabs.cc";
const ogImage = "/seo/image.png";

export const metadata: Metadata = {
  title: {
    absolute: "QuantaLabs | Quantum Computing & Post-Quantum Security",
  },
  description:
    "We build quantum computing software, research quantum error correction, and help teams migrate to post-quantum cryptography with QuantaCipher.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "QuantaLabs | Quantum Computing & Post-Quantum Security",
    description:
      "We build quantum computing software, research quantum error correction, and help teams migrate to post-quantum cryptography with QuantaCipher.",
    url: siteUrl,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "QuantaLabs | Quantum Computing & Post-Quantum Security",
      },
    ],
  },
  twitter: {
    title: "QuantaLabs | Quantum Computing & Post-Quantum Security",
    description:
      "We build quantum computing software, research quantum error correction, and help teams migrate to post-quantum cryptography with QuantaCipher.",
    images: [ogImage],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.quantalabs.cc/#organization",
      name: "QuantaLabs Private Limited",
      url: "https://www.quantalabs.cc",
      logo: {
        "@type": "ImageObject",
        url: "https://www.quantalabs.cc/logo.png",
      },
      description:
        "We build quantum computing software, research quantum error correction, and help teams migrate to post-quantum cryptography with QuantaCipher.",
      foundingDate: "2026-05",
      foundingLocation: {
        "@type": "Place",
        name: "Coimbatore, Tamil Nadu, India",
      },
      areaServed: ["IN", "Worldwide"],
      contactPoint: {
        "@type": "ContactPoint",
        email: "kishore@quantalabs.cc",
        contactType: "technical",
      },
      sameAs: [
        "https://www.quantacipher.com",
        "https://github.com/quantalabss",
        "https://linkedin.com/company/quantalabss",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.quantalabs.cc/#website",
      url: "https://www.quantalabs.cc",
      name: "QuantaLabs",
      publisher: {
        "@id": "https://www.quantalabs.cc/#organization",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-[100svh] flex flex-col justify-between pt-20">
        <Hero />
        <StartupPartners />
      </div>
      <MotionReveal>
        <ProductsShowcase />
      </MotionReveal>
      <MotionReveal>
        <CompanyOverview />
      </MotionReveal>
      <MotionReveal>
        <WhoWeFor />
      </MotionReveal>
      <MotionReveal>
        <ResearchAndInsights />
      </MotionReveal>
      <MotionReveal>
        <HomeFAQ />
      </MotionReveal>
      <MotionReveal>
        <ReadinessCTA />
      </MotionReveal>
    </>
  );
}
