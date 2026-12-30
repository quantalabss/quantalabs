"use client";
// CHANGED: Implemented light-mode minimal terminal/code block and animated ASCII wave art.
// DATE: 2026-08-07 | VERSION: 4.4
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const staticAsciiArt = (() => {
  const rows = 28;
  const cols = 64;
  let art = "";
  const chars = [" ", ".", ":", "-", "=", "+", "*", "#", "%", "@"];

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const nx = x * 0.12;
      const ny = y * 0.18;

      const wave1 = Math.sin(nx + ny);
      const wave2 = Math.cos(nx * 0.5 - ny);
      const wave3 = Math.sin(x * 0.05);

      const value = (wave1 + wave2 + wave3) / 3;

      const normalized = Math.floor(((value + 1) / 2) * (chars.length - 1));
      const charIndex = Math.max(0, Math.min(chars.length - 1, normalized));

      art += chars[charIndex];
    }
    art += "\n";
  }
  return art;
})();

function AsciiWaveArt() {
  const [art, setArt] = useState(staticAsciiArt);

  useEffect(() => {
    let t = 0;
    let animId: number;
    let lastTime = 0;
    const targetFps = 14; // Smooth, slow cinematic terminal frame rate
    const frameInterval = 1000 / targetFps;
    const rows = 28;
    const cols = 64;
    const chars = [" ", ".", ":", "-", "=", "+", "*", "#", "%", "@"];
    const charsLenMinusOne = chars.length - 1;

    const animate = (currentTime: number) => {
      animId = requestAnimationFrame(animate);

      if (currentTime - lastTime < frameInterval) return;
      lastTime = currentTime;

      // Slow, mesmerizing progression
      t += 0.035;

      let result = "";
      for (let y = 0; y < rows; y++) {
        const ny = y * 0.18;
        for (let x = 0; x < cols; x++) {
          const nx = x * 0.12;

          const wave1 = Math.sin(nx + ny + t);
          const wave2 = Math.cos(nx * 0.5 - ny + t * 0.65);
          const wave3 = Math.sin(x * 0.05 + ny * 0.08 + t * 0.35);

          const value = (wave1 + wave2 + wave3) / 3;
          const normalized = Math.floor(((value + 1) / 2) * charsLenMinusOne);
          const charIndex = Math.max(0, Math.min(charsLenMinusOne, normalized));

          result += chars[charIndex];
        }
        result += "\n";
      }

      setArt(result);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <pre className="font-mono text-[5.5px] leading-[6px] xs:text-[6.5px] xs:leading-[7px] sm:text-[10px] sm:leading-[10px] md:text-[11px] md:leading-[11px] lg:text-[12px] lg:leading-[12.5px] text-[#4E6300] font-medium tracking-normal sm:tracking-widest whitespace-pre opacity-85 select-none max-w-full overflow-hidden">
      {art}
    </pre>
  );
}

export default function Hero() {
  return (
    <section className="relative bg-transparent text-[#0D0F0C] flex-1 flex items-center py-6 sm:py-10 font-sans">
      {/* Soft radial lemon glow positioned away from top edge */}
      <div className="absolute top-12 right-0 w-[min(600px,100vw)] h-[340px] bg-[#D9F94C]/18 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

          {/* Left: Headline & Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-full min-w-0 lg:w-[56%] text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            <div className="max-w-3xl w-full">
              <h1 className="text-[2.25rem] sm:text-6xl lg:text-[4.5rem] font-display font-light tracking-[-0.03em] text-[#0D0F0C] mb-5 sm:mb-6 leading-[1.08] break-words">
                Quantum Computing{" "}
                <span className="text-[#4E6300]">&amp;</span>{" "}
                Security.
              </h1>
            </div>

            <p className="text-lg sm:text-xl text-[#4A4F44] leading-relaxed font-normal max-w-2xl mb-9">
              We build open-source quantum compiler software, research quantum error correction under noisy conditions, and help organizations migrate safely to post-quantum security.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link
                href="/contact"
                className="group flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#D9F94C] border border-[#C6E836] text-[#0D0F0C] font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-widest hover:bg-[#0D0F0C] hover:border-[#0D0F0C] hover:text-[#D9F94C] transition-all shadow-xs"
              >
                <span>Start PQC Migration</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/developer-program"
                className="group flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-[#0D0F0C] border border-[#D6DCC8] font-mono text-xs sm:text-[13px] font-medium uppercase tracking-widest hover:border-[#0D0F0C] hover:bg-[#F6F8F0] transition-all shadow-xs"
              >
                <span>Join Free Training</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>

          {/* Right: Rich White / Soft Lemon ASCII Art Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="w-full min-w-0 lg:w-[44%] flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-lg aspect-[4/3] rounded-3xl bg-[#F6F8F0] border border-[#E4E8DA] shadow-sm p-4 sm:p-8 relative overflow-hidden group flex items-center justify-center">
              <div className="absolute -bottom-12 -right-12 w-56 h-56 rounded-full bg-[#D9F94C]/35 blur-2xl pointer-events-none"></div>

              <div className="relative z-10 overflow-hidden w-full h-full flex items-center justify-center bg-transparent">
                <AsciiWaveArt />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
