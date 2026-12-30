import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import Analytics from "@/components/Analytics";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = "https://quantalabs.cc";
const ogImage = "/seo/image.png";

export const metadata: Metadata = {
  title: {
    default: "QuantaLabs | Quantum Computing & Post-Quantum Security",
    template: "%s | QuantaLabs",
  },
  description:
    "QuantaLabs is a Quantum & AI Lab headquartered in Coimbatore, India. We build open-source quantum computing software, research quantum error correction under noisy conditions, and engineer post-quantum cryptography tooling to help organizations transition safely to quantum-resistant security.",
  keywords: [
    "Quantum & AI Lab",
    "Quantum Computing Software",
    "QSynx",
    "Quantum Compiler",
    "Quantum Error Correction",
    "Post-Quantum Cryptography",
    "QuantaCipher",
    "PQC Migration",
    "5G PQC Suite",
    "CycloneDX CBOM",
    "FIPS 203",
    "FIPS 204",
    "Quantum Computing Courses",
    "Quantum Hackathon",
    "India TEC PQC",
  ],
  authors: [{ name: "QuantaLabs Private Limited" }],
  creator: "QuantaLabs Private Limited",
  publisher: "QuantaLabs Private Limited",
  metadataBase: new URL("https://www.quantalabs.cc"),
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.quantalabs.cc",
    siteName: "QuantaLabs",
    title: "QuantaLabs | Quantum Computing & Post-Quantum Security",
    description:
      "We build quantum computing software, research quantum error correction, and help teams migrate to post-quantum cryptography with QuantaCipher.",
    images: [
      {
        url: "/seo/image.png",
        width: 1200,
        height: 630,
        alt: "QuantaLabs | Quantum Computing & Post-Quantum Security",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "QuantaLabs | Quantum Computing & Post-Quantum Security",
    description:
      "We build quantum computing software, research quantum error correction, and help teams migrate to post-quantum cryptography with QuantaCipher.",
    images: ["/seo/image.png"],
    creator: "@quantalabss",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full scroll-smooth overflow-x-clip`}>
      <body className="min-h-full flex flex-col bg-white text-[#0D0F0C] font-sans antialiased overflow-x-clip selection:bg-[#D9F94C] selection:text-[#0D0F0C]">
        <Navbar />
        <main className="flex-1 w-full overflow-x-clip">{children}</main>
        <Footer />
        <CookieBanner />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  name: "QuantaLabs",
                  alternateName: ["QuantaLabs Private Limited", "QuantaLabs Quantum & AI Lab"],
                  url: "https://www.quantalabs.cc",
                },
                {
                  "@type": "Organization",
                  name: "QuantaLabs Private Limited",
                  alternateName: "QuantaLabs Pvt Ltd",
                  url: "https://www.quantalabs.cc",
                  logo: "https://www.quantalabs.cc/logo/quantalabs-logo-white-bg.png",
                  sameAs: ["https://quantacipher.com", "https://github.com/quantalabss"],
                },
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
