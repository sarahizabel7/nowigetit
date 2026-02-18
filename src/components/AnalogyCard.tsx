"use client";

import { memo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { Analogy } from "@/lib/types";
import { CodeSnippet } from "./CodeSnippet";

const accentColors = [
  "border-l-brand-yellow",
  "border-l-brand-pink",
  "border-l-brand-violet",
];

interface AnalogyCardProps {
  analogy: Analogy;
  index: number;
  isExpanded: boolean;
  onExpand: () => void;
  codeSnippet?: {
    language: string;
    code: string;
    explanation: string;
  };
}

export const AnalogyCard = memo(function AnalogyCard({
  analogy,
  index,
  isExpanded,
  onExpand,
  codeSnippet,
}: AnalogyCardProps) {
  const borderColor = accentColors[index % accentColors.length];
  const shouldReduce = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduce ? false : { opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className={`group relative overflow-hidden rounded-2xl border-l-4 ${borderColor} bg-[#1A1A1A] p-5 transition-all duration-250 ease-out hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] sm:p-6 md:p-8`}
    >
      {/* Domain label */}
      <div className="flex items-center gap-2">
        <span className="text-2xl leading-none sm:text-3xl">{analogy.emoji}</span>
        <span className="font-dm-sans text-[10px] font-medium uppercase tracking-[0.15em] text-brand-mint sm:text-xs">
          {analogy.domain}
        </span>
      </div>

      {/* Title */}
      <h3 className="mt-3 font-syne text-lg font-bold text-brand-offwhite sm:mt-4 sm:text-xl md:text-2xl">
        {analogy.title}
      </h3>

      {/* Explanation */}
      <p className="mt-3 whitespace-pre-line font-dm-sans text-sm leading-[1.7] text-[#d4d0c8] sm:mt-4 sm:text-base">
        {analogy.explanation}
      </p>

      {/* Expand button — visible on hover (always visible on touch devices) */}
      {codeSnippet && !isExpanded && (
        <div className="mt-4 opacity-100 transition-opacity duration-250 sm:mt-5 sm:opacity-0 sm:group-hover:opacity-100">
          <button
            type="button"
            onClick={onExpand}
            aria-expanded={false}
            aria-label={`Show code example for ${analogy.title}`}
            className="font-dm-sans text-sm font-medium text-brand-pink transition-colors duration-200 hover:text-brand-pink/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink/50 focus-visible:rounded"
          >
            This clicked! See the code &rarr;
          </button>
        </div>
      )}

      {/* Expanded code snippet */}
      <AnimatePresence>
        {isExpanded && codeSnippet && (
          <motion.div
            initial={shouldReduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={shouldReduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="mt-5 border-t border-white/5 pt-4 sm:mt-6 sm:pt-5">
              <CodeSnippet
                code={codeSnippet.code}
                language={codeSnippet.language}
                explanation={codeSnippet.explanation}
              />
              <button
                type="button"
                onClick={onExpand}
                aria-expanded={true}
                aria-label="Collapse code example"
                className="mt-3 font-dm-sans text-xs text-brand-offwhite/30 transition-colors duration-200 hover:text-brand-offwhite/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow/40 focus-visible:rounded"
              >
                Collapse
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
});
