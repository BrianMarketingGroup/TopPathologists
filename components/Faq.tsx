"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { clsx } from "clsx";
import Container from "./Container";
import type { FaqItem } from "@/content/faq";

interface FaqProps {
  items: FaqItem[];
  title?: string;
  subtitle?: string;
  light?: boolean;
}

function FaqItem({
  item,
  index,
  isOpen,
  onToggle,
  light,
}: {
  item: FaqItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  light?: boolean;
}) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={clsx(
          "group rounded-2xl overflow-hidden transition-all duration-300",
          light
            ? isOpen
              ? "bg-white shadow-lg border border-gold/30"
              : "bg-white shadow-sm border border-pearl-dark hover:border-gold/20 hover:shadow-md"
            : isOpen
            ? "bg-navy-light/60 border border-gold/25"
            : "bg-white/5 border border-white/8 hover:border-white/15 hover:bg-white/8",
        )}
      >
        <button
          className="w-full flex items-start gap-5 px-6 py-5 text-left"
          onClick={onToggle}
          aria-expanded={isOpen}
        >
          {/* Number */}
          <span
            className={clsx(
              "text-xs font-black tracking-widest mt-0.5 flex-shrink-0 w-7",
              light
                ? isOpen ? "text-gold" : "text-muted group-hover:text-gold/70"
                : isOpen ? "text-gold" : "text-white/30 group-hover:text-gold/50",
            )}
          >
            {num}
          </span>

          {/* Question */}
          <span
            className={clsx(
              "flex-1 font-semibold text-base leading-snug transition-colors",
              light
                ? isOpen ? "text-navy" : "text-navy/80"
                : isOpen ? "text-white" : "text-white/75",
            )}
          >
            {item.question}
          </span>

          {/* Icon */}
          <span
            className={clsx(
              "flex-shrink-0 h-7 w-7 rounded-full flex items-center justify-center transition-all duration-200 mt-0.5",
              light
                ? isOpen
                  ? "bg-gold text-white"
                  : "bg-pearl-dark text-muted group-hover:bg-gold/10 group-hover:text-gold"
                : isOpen
                ? "bg-gold text-white"
                : "bg-white/10 text-white/50 group-hover:bg-gold/20 group-hover:text-gold",
            )}
          >
            {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="content"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div
                className={clsx(
                  "px-6 pb-6 pl-[4.5rem] text-sm leading-relaxed",
                  light ? "text-muted" : "text-white/60",
                )}
              >
                {/* gold accent line */}
                <div className="relative">
                  <span className="absolute -left-8 top-1 bottom-0 w-0.5 bg-gold/40 rounded-full" />
                  {item.answer}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function Faq({
  items,
  title = "Frequently Asked Questions",
  subtitle,
  light = true,
}: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const half = Math.ceil(items.length / 2);
  const left = items.slice(0, half);
  const right = items.slice(half);

  return (
    <section className={clsx("py-20 lg:py-28", light ? "bg-pearl" : "bg-navy")}>
      <Container>
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className={clsx("text-xs font-bold tracking-widest uppercase mb-3", light ? "text-teal" : "text-teal-light")}>
            Got Questions?
          </p>
          <h2 className={clsx("text-3xl sm:text-4xl font-black mb-4", light ? "text-navy" : "text-white")}>
            {title}
          </h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gold/40" />
            <div className="h-1.5 w-1.5 rounded-full bg-gold" />
            <div className="h-px w-12 bg-gold/40" />
          </div>
          {subtitle && (
            <p className={clsx("max-w-xl mx-auto text-lg leading-relaxed", light ? "text-muted" : "text-white/60")}>
              {subtitle}
            </p>
          )}
        </motion.div>

        {/* Two-column grid on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <div className="space-y-4">
            {left.map((item, i) => (
              <FaqItem
                key={i}
                item={item}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                light={light}
              />
            ))}
          </div>
          <div className="space-y-4">
            {right.map((item, i) => {
              const globalIndex = half + i;
              return (
                <FaqItem
                  key={globalIndex}
                  item={item}
                  index={globalIndex}
                  isOpen={openIndex === globalIndex}
                  onToggle={() => setOpenIndex(openIndex === globalIndex ? null : globalIndex)}
                  light={light}
                />
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
