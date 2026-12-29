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
