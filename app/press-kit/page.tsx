import Link from "next/link";
import { Download, ChevronRight } from "lucide-react";

export const metadata = {
  title: "Press Kit",
  alternates: { canonical: "/press-kit" },
  description: "Official QuantaLabs logos, brand assets, and media guidelines.",
};

export default function PressKit() {
  return (
    <section className="min-h-screen bg-transparent text-[#0D0F0C] pt-32 pb-24 font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#5E6457] mb-10">
          <Link href="/" className="hover:text-[#0D0F0C] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#4E6300] font-semibold">Press Kit</span>
        </div>

        {/* Header */}
        <div className="mb-14 pb-10 border-b border-[#E4E8DA]">
          <h1 className="text-4xl md:text-5xl font-display font-light tracking-tight mb-5 text-[#0D0F0C]">
            Brand Assets
          </h1>
          <p className="text-lg text-[#4A4F44] max-w-2xl leading-relaxed">
            Download official QuantaLabs logos and brand assets for media, press, social profiles, and partnerships. Please do not distort or alter the logo proportions or colors.
          </p>
        </div>

        {/* Logo Section */}
        <div className="space-y-16">
          <section>
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-[#5E6457] font-medium mb-6">
              Primary Mark
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {/* Logo Preview Card */}
              <div className="bg-white border border-[#E4E8DA] rounded-3xl p-12 flex items-center justify-center shadow-sm min-h-[300px]">
                <img
                  src="/logo/quantalabs-lemon-logo.svg"
                  alt="QuantaLabs Logo"
                  className="w-40 h-40 object-contain"
                />
              </div>

              {/* Downloads */}
              <div className="flex flex-col justify-center space-y-6">
                <div>
                  <h3 className="text-2xl font-display font-light text-[#0D0F0C] mb-2">
                    QuantaLabs Mark
                  </h3>
                  <p className="text-sm text-[#4A4F44] leading-relaxed">
                    High-resolution 2048&times;2048 PNG exports with balanced safe padding for LinkedIn, X/Twitter, and GitHub profile avatars, plus the scalable vector SVG.
                  </p>
                </div>

                <div className="space-y-3">
                  <a
                    href="/logo/quantalabs-lemon-logo.svg"
                    download
                    className="flex items-center justify-between p-4 bg-white border border-[#E4E8DA] rounded-2xl hover:border-[#0D0F0C] transition-colors group"
                  >
                    <div className="flex flex-col">
                      <span className="font-medium text-sm text-[#0D0F0C]">Vector (SVG)</span>
                      <span className="text-xs text-[#5E6457]">Infinitely scalable for web and print.</span>
                    </div>
                    <Download className="w-5 h-5 text-[#5E6457] group-hover:text-[#4E6300] transition-colors" />
                  </a>

                  <a
                    href="/logo/quantalabs-lemon-transparent-2048.png"
                    download
                    className="flex items-center justify-between p-4 bg-white border border-[#E4E8DA] rounded-2xl hover:border-[#0D0F0C] transition-colors group"
                  >
                    <div className="flex flex-col">
                      <span className="font-medium text-sm text-[#0D0F0C]">Transparent PNG (2048&times;2048)</span>
                      <span className="text-xs text-[#5E6457]">High-res with safe padding for GitHub, decks, and web.</span>
                    </div>
                    <Download className="w-5 h-5 text-[#5E6457] group-hover:text-[#4E6300] transition-colors" />
                  </a>

                  <a
                    href="/logo/quantalabs-lemon-white-bg-2048.png"
                    download
                    className="flex items-center justify-between p-4 bg-white border border-[#E4E8DA] rounded-2xl hover:border-[#0D0F0C] transition-colors group"
                  >
                    <div className="flex flex-col">
                      <span className="font-medium text-sm text-[#0D0F0C]">White Background PNG (2048&times;2048)</span>
                      <span className="text-xs text-[#5E6457]">Ideal for LinkedIn and X/Twitter profile avatars.</span>
                    </div>
                    <Download className="w-5 h-5 text-[#5E6457] group-hover:text-[#4E6300] transition-colors" />
                  </a>

                  <a
                    href="/logo/quantalabs-lemon-dark-bg-2048.png"
                    download
                    className="flex items-center justify-between p-4 bg-white border border-[#E4E8DA] rounded-2xl hover:border-[#0D0F0C] transition-colors group"
                  >
                    <div className="flex flex-col">
                      <span className="font-medium text-sm text-[#0D0F0C]">Dark Background PNG (2048&times;2048)</span>
                      <span className="text-xs text-[#5E6457]">Ideal for dark headers and dark-mode avatars.</span>
                    </div>
                    <Download className="w-5 h-5 text-[#5E6457] group-hover:text-[#4E6300] transition-colors" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="border-t border-[#E4E8DA] pt-14">
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-[#5E6457] font-medium mb-8">
              Brand Colors
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white border border-[#E4E8DA] rounded-2xl overflow-hidden shadow-xs">
                <div className="h-24 bg-white border-b border-[#E4E8DA] w-full" />
                <div className="p-4">
                  <div className="font-medium text-sm mb-1">Pure White</div>
                  <div className="font-mono text-xs text-[#5E6457] uppercase">#FFFFFF</div>
                </div>
              </div>
              <div className="bg-white border border-[#E4E8DA] rounded-2xl overflow-hidden shadow-xs">
                <div className="h-24 bg-[#D9F94C] w-full" />
                <div className="p-4">
                  <div className="font-medium text-sm mb-1">Lemon</div>
                  <div className="font-mono text-xs text-[#5E6457] uppercase">#D9F94C</div>
                </div>
              </div>
              <div className="bg-white border border-[#E4E8DA] rounded-2xl overflow-hidden shadow-xs">
                <div className="h-24 bg-[#4E6300] w-full" />
                <div className="p-4">
                  <div className="font-medium text-sm mb-1">Deep Olive</div>
                  <div className="font-mono text-xs text-[#5E6457] uppercase">#4E6300</div>
                </div>
              </div>
              <div className="bg-white border border-[#E4E8DA] rounded-2xl overflow-hidden shadow-xs">
                <div className="h-24 bg-[#0D0F0C] w-full" />
                <div className="p-4">
                  <div className="font-medium text-sm mb-1">Obsidian</div>
                  <div className="font-mono text-xs text-[#5E6457] uppercase">#0D0F0C</div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
