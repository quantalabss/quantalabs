import type { Metadata } from "next";
import Hero from "@/components/Hero";

import ProductsShowcase from "@/components/ProductsShowcase";
import WhoWeFor from "@/components/WhoWeFor";
import ResearchTeaser from "@/components/ResearchTeaser";
import StartupPartners from "@/components/StartupPartners";
import BlogTeaser from "@/components/BlogTeaser";


const siteUrl = "https://quantalabs.cc";
const ogImage = "/seo/image.png";

// CHANGED: Positioned as pure-play Frontier Cryptography & Mathematical Protocol Lab
// DATE: 2026-11-23 | VERSION: 5.0
export const metadata: Metadata = {
  title:
    "QuantaLabs | Frontier Cryptography & Mathematical Protocol Lab",
  description:
    "QuantaLabs is a frontier cryptography and mathematical protocol laboratory engineering post-quantum security (FIPS 203/204), consensus verification, and zero-knowledge infrastructure.",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title:
      "QuantaLabs | Frontier Cryptography & Mathematical Protocol Lab",
    description:
      "QuantaLabs is a frontier cryptography and mathematical protocol laboratory engineering post-quantum security (FIPS 203/204), consensus verification, and zero-knowledge infrastructure.",
    url: siteUrl,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "QuantaLabs | Frontier Cryptography & Mathematical Protocol Lab",
      },
    ],
  },
  twitter: {
    title:
      "QuantaLabs | Frontier Cryptography & Mathematical Protocol Lab",
    description:
      "QuantaLabs is a frontier cryptography and mathematical protocol laboratory engineering post-quantum security (FIPS 203/204), consensus verification, and zero-knowledge infrastructure.",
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
        "QuantaLabs is a frontier cryptography research laboratory engineering post-quantum cryptographic infrastructure, consensus state machine audits, and mathematical protocol assurance.",
      foundingDate: "2026",
      foundingLocation: {
        "@type": "Place",
        name: "Coimbatore, Tamil Nadu, India",
      },
      areaServed: ["IN", "Worldwide"],
      contactPoint: {
        "@type": "ContactPoint",
        email: "quanta@quantachain.org",
        contactType: "security",
      },
      sameAs: [
        "https://quantachain.org",
        "https://quantacipher.com",
        "https://nullbyte.xyz",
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
    </>
  );
}
