"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { AnalogyResponse } from "@/lib/types";
import { AnalogyCard } from "./AnalogyCard";
import { ShareButton } from "./ShareButton";

interface AnalogyGridProps {
  response: AnalogyResponse;
  onRegenerate: () => void;
  isRegenerating: boolean;
}

export function AnalogyGrid({
  response,
  onRegenerate,
  isRegenerating,
}: AnalogyGridProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const shouldReduce = useReducedMotion();

  const handleExpand = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="relative mx-auto max-w-6xl" aria-label="Analogy results">
      {/* Shimmer overlay when regenerating */}
      {isRegenerating && (
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-3xl" aria-hidden="true">
          <div className="shimmer-overlay absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        </div>
      )}

      {/* Section heading */}
      <motion.h2
        initial={shouldReduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6 text-center font-syne text-xl font-bold text-brand-offwhite sm:mb-8 sm:text-2xl md:text-3xl"
      >
        3 ways to think about{" "}
        <span className="text-brand-yellow">{response.concept}</span>
      </motion.h2>

      {/* Cards grid — 1 col mobile, 2 col tablet, 3 col desktop */}
      <div
        className={`grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 ${isRegenerating ? "opacity-40" : ""} transition-opacity duration-300`}
      >
        {response.analogies.map((analogy, index) => (
          <AnalogyCard
            key={analogy.id}
            analogy={analogy}
            index={index}
            isExpanded={expandedIndex === index}
            onExpand={() => handleExpand(index)}
            codeSnippet={response.codeSnippet}
          />
        ))}
      </div>

      {/* Actions */}
      <motion.div
        initial={shouldReduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        className="mt-8 flex flex-col items-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4"
      >
        <button
          type="button"
          onClick={onRegenerate}
          disabled={isRegenerating}
          aria-label="Generate different analogies"
          className="group inline-flex items-center gap-2 rounded-full border-2 border-brand-pink px-6 py-2.5 font-syne text-sm font-bold text-brand-pink transition-all duration-250 ease-out hover:bg-brand-pink hover:text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark disabled:pointer-events-none disabled:opacity-40 sm:px-8 sm:py-3 sm:text-base"
        >
          Try different analogies
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-300 group-hover:rotate-180"
            aria-hidden="true"
          >
            <path d="M21 2v6h-6" />
            <path d="M3 12a9 9 0 0115-6.7L21 8" />
            <path d="M3 22v-6h6" />
            <path d="M21 12a9 9 0 01-15 6.7L3 16" />
          </svg>
        </button>

        <ShareButton concept={response.concept} response={response} />
      </motion.div>
    </section>
  );
}
