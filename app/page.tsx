import type { Metadata } from "next";
import Hero from "@/components/Hero";
import StartupPartners from "@/components/StartupPartners";
import ProductsShowcase from "@/components/ProductsShowcase";
import WhyLayerWiseCBOM from "@/components/WhyLayerWiseCBOM";
import WhoWeFor from "@/components/WhoWeFor";
import ServicesShowcase from "@/components/ServicesShowcase";
import ReadinessCTA from "@/components/ReadinessCTA";
import ResearchTeaser from "@/components/ResearchTeaser";
import BlogTeaser from "@/components/BlogTeaser";
import HomeFAQ from "@/components/HomeFAQ";


const siteUrl = "https://www.quantalabs.cc";
const ogImage = "/seo/image.png";

export const metadata: Metadata = {
  title: {
    absolute: "QuantaLabs | Quantum & AI Lab",
  },
  description:
    "Post-quantum cryptography (PQC) migration, CycloneDX 1.6 CBOM discovery with QuantaCipher, cloud security hardening, and free developer PQC training.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "QuantaLabs | Post-Quantum Cryptography & Cloud Security",
    description:
      "Post-quantum cryptography (PQC) migration, CycloneDX 1.6 CBOM discovery with QuantaCipher, cloud security hardening, and free developer PQC training.",
    url: siteUrl,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "QuantaLabs | Post-Quantum Cryptography & Cloud Security",
      },
    ],
  },
  twitter: {
    title: "QuantaLabs | Post-Quantum Cryptography & Cloud Security",
    description:
      "Post-quantum cryptography (PQC) migration, CycloneDX 1.6 CBOM discovery with QuantaCipher, cloud security hardening, and free developer PQC training.",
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
        "QuantaLabs Private Limited builds QuantaCipher for CBOM discovery and post-quantum cryptography migration, alongside cloud security hardening and free PQC developer training.",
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
      <Hero />
      <StartupPartners />
      <ProductsShowcase />
      <WhyLayerWiseCBOM />
      <WhoWeFor />
      <ServicesShowcase />
      <ResearchTeaser />
      <BlogTeaser />
      <HomeFAQ />
      <ReadinessCTA />
    </>
  );
}
