"use client";

import { motion } from "framer-motion";

export default function StartupPartners() {
  const partners = [
    {
      name: "Google for Startups",
      logo: "/logos/googlecloud.svg",
      imgClass: "h-6 sm:h-7",
    },
    {
      name: "Microsoft for Startups",
      logo: "/logos/microsoft.svg",
      imgClass: "h-6 sm:h-7",
    },
    {
      name: "NVIDIA Inception",
      logo: "/logos/nvidia-inception.svg",
      imgClass: "h-7 sm:h-8",
    },
    {
      name: "AWS Activate",
      logo: "/logos/aws.svg",
      imgClass: "h-6 sm:h-7",
    },
    {
      name: "MongoDB for Startups",
      logo: "/logos/mongodb.svg",
      imgClass: "h-8 sm:h-9",
    },
    {
      name: "Cloudflare for Startups",
      logo: "/logos/cloudflare.svg",
      imgClass: "h-6 sm:h-7",
    },
    {
      name: "Zoho for Startups",
      logo: "/logos/zoho.svg",
      imgClass: "h-7 sm:h-8",
    },
  ];

  // Duplicate list for seamless infinite marquee loop
  const track = [...partners, ...partners];

  return (
    <section className="pt-4 pb-12 sm:pt-6 sm:pb-16 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-mono tracking-[0.2em] text-[#5E6457] uppercase mb-8">
          Supported by startup programs
        </p>

        <div className="relative overflow-hidden">
          {/* Soft white edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-white to-transparent z-10" />

          <motion.div
            className="flex w-max items-center gap-12 sm:gap-16 py-2"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 28,
            }}
          >
            {track.map((partner, idx) => (
              <div
                key={`${partner.name}-${idx}`}
                title={partner.name}
                aria-label={partner.name}
                className="flex items-center justify-center h-11 shrink-0 opacity-75 hover:opacity-100 transition-opacity duration-300 cursor-default"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className={`${partner.imgClass} max-w-[135px] w-auto object-contain`}
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
