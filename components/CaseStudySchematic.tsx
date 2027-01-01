export default function CaseStudySchematic({ slug }: { slug: string }) {
  const isQuantaChain = slug === "quanta-chain-post-quantum-l1";

  const nodes = isQuantaChain
    ? [
        { step: "01", title: "Client & Wallets", sub: "Falcon-512 / Kyber-1024" },
        { step: "02", title: "libp2p Swarm", sub: "RFC 10024 Hybrid TLS" },
        { step: "03", title: "Actor + AlephBFT", sub: "6s Deterministic Finality" },
        { step: "04", title: "Sled KV + Templates", sub: "Zstd + Native Multisig" },
      ]
    : [
        { step: "01", title: "Biomass Feedstocks", sub: "1,200\u00b0C Bio-Pyrolysis" },
        { step: "02", title: "Geometry & ML Gate", sub: "GroupKFold Screening" },
        { step: "03", title: "Quantum ESPRESSO", sub: "PBE + Grimme DFT-D3" },
        { step: "04", title: "Redox Calibration", sub: "+0.22 V Bulk Na Standard" },
      ];

  return (
    <figure className="my-10 rounded-2xl border border-[#E4E8DA] bg-[#F6F8F0]/70 p-6 sm:p-8">
      <figcaption className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5E6457] mb-6">
        System Architecture Schematic
      </figcaption>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 relative">
        {nodes.map((node, idx) => (
          <div key={node.step} className="relative flex flex-col justify-between rounded-xl border border-[#E4E8DA] bg-white p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#4E6300] font-semibold">
                {node.step}
              </span>
              {idx < nodes.length - 1 && (
                <span className="hidden sm:inline text-xs font-mono text-[#5E6457]">
                  &rarr;
                </span>
              )}
            </div>
            <div>
              <div className="text-sm font-medium text-[#0D0F0C] mb-1">
                {node.title}
              </div>
              <div className="text-xs font-mono text-[#5E6457]">
                {node.sub}
              </div>
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
