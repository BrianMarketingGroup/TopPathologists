"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Button from "./Button";
import LabPulse from "./LabPulse";

const HERO_IMAGE = "/hero.jpg";

const HEADLINE = ["Discover", "Elite"];
const ACCENT = "Pathologists.";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
};
const word = {
  hidden: { opacity: 0, y: 22, filter: "blur(16px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

// Floating "cell sparks" — like the boat's plankton sparks
const SPARKS = [
  { top: "22%", left: "18%", d: "0s",   s: "2px" },
  { top: "34%", left: "62%", d: "1.2s", s: "1px" },
  { top: "48%", left: "30%", d: "2.1s", s: "2px" },
  { top: "28%", left: "82%", d: "0.6s", s: "1px" },
  { top: "58%", left: "70%", d: "1.7s", s: "2px" },
  { top: "64%", left: "44%", d: "2.6s", s: "1px" },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const wakeRef = useRef<HTMLDivElement>(null);

  // Cursor light — follows the mouse like the boat's "Wake of Gilt"
  useEffect(() => {
    const section = sectionRef.current;
    const wake = wakeRef.current;
    if (!section || !wake) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) {
      wake.style.animation = "moon-rake 14s ease-in-out infinite";
      return;
    }
    let target = section.clientWidth / 2;
    let cur = target;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      target = e.clientX - rect.left;
    };
    const loop = () => {
      cur += (target - cur) * 0.08;
      wake.style.transform = `translateX(${cur}px)`;
      raf = requestAnimationFrame(loop);
    };
    section.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      section.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex items-center overflow-hidden bg-navy-dark min-h-[94vh]"
    >
      {/* 1. Deep lab base gradient */}
      <div
        className="absolute inset-0 animate-gradient"
        style={{
          backgroundImage:
            "linear-gradient(180deg, #030f0a 0%, #0d2b1e 42%, #174d35 66%, rgba(28,110,99,0.18) 86%, rgba(212,175,55,0.08) 100%)",
        }}
      />

      {/* 2. Lab image dissolving into the dark — masked like the boat */}
      <Image
        src={HERO_IMAGE}
        alt="Elite pathologist examining specimens in a premium research laboratory"
        fill
        priority
        sizes="100vw"
        className="object-cover object-right-bottom kenburns"
        style={{
          maskImage: "linear-gradient(to top left, black, transparent 78%)",
          WebkitMaskImage: "linear-gradient(to top left, black, transparent 78%)",
          filter: "brightness(0.65) saturate(0.8)",
        }}
      />

      {/* 3. Caustics + film grain + cursor light */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.1, ease: "easeOut" }}
      >
        <div className="caustics absolute inset-0" />
        <div className="film-grain absolute inset-0" />

        {/* Cursor light — "Laboratory Glow" — follows pointer */}
        <div
          ref={wakeRef}
          className="absolute top-0 bottom-0 w-[24rem]"
          style={{
            left: "-12rem",
            background: "radial-gradient(ellipse at center, rgba(212,175,55,0.4), transparent 70%)",
            mixBlendMode: "screen",
            filter: "blur(28px)",
            opacity: 0.3,
          }}
        />

        {/* Cell sparks */}
        {SPARKS.map((p, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-teal-light animate-glow-breathe"
            style={{
              top: p.top,
              left: p.left,
              width: p.s,
              height: p.s,
              animationDelay: p.d,
              boxShadow: "0 0 8px 2px rgba(75,170,157,0.8)",
            }}
          />
        ))}
      </motion.div>

      {/* 4. LabPulse scan-line system anchored to the baseline */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[42%] pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.2, ease: "easeOut" }}
      >
        <LabPulse className="h-full" />
      </motion.div>

      {/* 5. Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="py-24 lg:py-28">
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, filter: "blur(8px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.3em] uppercase text-teal-light mb-6"
            >
              <span className="h-1.5 w-1.5 rotate-45 bg-teal-light shadow-[0_0_8px_2px_rgba(75,170,157,0.7)]" />
              Pre-Launch · National Pathology Directory · August 2026
            </motion.p>

            {/* Headline — staggered word blur-in */}
            <motion.h1
              variants={container}
              initial="hidden"
              animate="show"
              className="race-head text-pearl text-[clamp(2.75rem,6vw,5.25rem)] leading-[1.05] tracking-[-0.02em] mb-6"
            >
              {HEADLINE.map((w, i) => (
                <motion.span key={i} variants={word} className="inline-block mr-[0.28em]">
                  {w}
                </motion.span>
              ))}
              <br />
              <motion.span variants={word} className="inline-block race-head--accent">
                {ACCENT}
              </motion.span>
            </motion.h1>

            {/* Supporting text */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              className="text-lg sm:text-xl text-pearl/70 mb-9 max-w-xl leading-relaxed"
            >
              TopPathologists.com connects patients and referring physicians with leading
              pathology practices — and locks in your city before the August 2026 launch.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.05 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Button href="/apply" variant="primary" size="lg">Get Listed</Button>
              <Button href="/#directory" variant="outline-light" size="lg">See the Directory</Button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 1.25 }}
              className="mt-7 text-xs font-medium uppercase tracking-[0.22em] text-muted"
            >
              Only one Featured listing per city.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
