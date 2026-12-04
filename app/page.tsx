import type { Metadata } from "next";
import Hero from "@/components/Hero";
import StartupPartners from "@/components/StartupPartners";
import ProductsShowcase from "@/components/ProductsShowcase";
import WhoWeFor from "@/components/WhoWeFor";
import ReadinessCTA from "@/components/ReadinessCTA";
import ResearchTeaser from "@/components/ResearchTeaser";
import BlogTeaser from "@/components/BlogTeaser";


const siteUrl = "https://quantalabs.cc";
const ogImage = "/seo/image.png";

// CHANGED: Positioned as pure-play Frontier Cryptography & Mathematical Protocol Lab
// DATE: 2026-11-23 | VERSION: 5.0
export const metadata: Metadata = {
  title:
    "QuantaLabs | Quantum Computing & Post-Quantum Security",
  description:
    "Find quantum-vulnerable encryption in your codebase and upgrade to NIST post-quantum security with QuantaCipher, alongside fault-tolerant quantum compilation tooling (QSynx).",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title:
      "QuantaLabs | Quantum Computing & Post-Quantum Security",
    description:
      "Find quantum-vulnerable encryption in your codebase and upgrade to NIST post-quantum security with QuantaCipher.",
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
    title:
      "QuantaLabs | Quantum Computing & Post-Quantum Security",
    description:
      "Find quantum-vulnerable encryption in your codebase and upgrade to NIST post-quantum security with QuantaCipher.",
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
        "QuantaLabs Private Limited builds post-quantum security software (QuantaCipher) and fault-tolerant quantum compilation tooling (QSynx).",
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
        "https://quantacipher.com",
        "https://github.com/quantalabss",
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
      <Hero />
      <StartupPartners />
      <ProductsShowcase />
      <WhoWeFor />
      <BlogTeaser />
      <ResearchTeaser />
      <ReadinessCTA />
    </>
  );
}
