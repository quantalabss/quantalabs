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

  return (
    <section className="pt-4 pb-12 sm:pt-6 sm:pb-16 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[11px] font-mono tracking-[0.22em] text-gray-500 uppercase mb-8">
          Backed by leading startup programs
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-8 items-center justify-items-center">
          {partners.map((partner) => (
            <div
              key={partner.name}
              title={partner.name}
              aria-label={partner.name}
              className="group flex items-center justify-center h-11 w-full opacity-75 hover:opacity-100 transition-all duration-300 cursor-default"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className={`${partner.imgClass} max-w-[125px] w-auto object-contain group-hover:scale-[1.04] transition-transform duration-300`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
