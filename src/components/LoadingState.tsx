"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const MESSAGES = [
  "Rummaging through cooking analogies...",
  "Asking a concert conductor for help...",
  "Consulting a very patient waiter...",
  "Drawing on the factory floor...",
  "Finding your aha moment...",
];

const skeletonBorders = [
  "border-l-brand-yellow/40",
  "border-l-brand-pink/40",
  "border-l-brand-violet/40",
];

interface LoadingStateProps {
  concept: string;
}

export function LoadingState({ concept }: LoadingStateProps) {
  const [messageIndex, setMessageIndex] = useState(0);
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8" role="status" aria-label="Generating analogies">
      {/* Concept indicator */}
      <p className="mb-4 text-center font-dm-sans text-xs text-white/30 sm:text-sm">
        Currently explaining{" "}
        <span className="text-white/50">{concept}</span>...
      </p>

      {/* Cycling messages */}
      <div className="relative mb-8 flex h-7 items-center justify-center sm:mb-10 sm:h-8">
        <AnimatePresence mode="wait">
          <motion.p
            key={messageIndex}
            initial={shouldReduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="absolute font-dm-sans text-sm font-medium text-brand-yellow sm:text-base"
          >
            {MESSAGES[messageIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Skeleton cards grid — responsive 1/2/3 cols */}
      <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skeletonBorders.map((border, i) => (
          <motion.div
            key={i}
            initial={shouldReduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className={`relative overflow-hidden rounded-2xl border-l-4 ${border} bg-[#1A1A1A] p-5 sm:p-6 md:p-8`}
            aria-hidden="true"
          >
            {/* Shimmer sweep */}
            <div className="pointer-events-none absolute inset-0">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 40%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 60%, transparent 100%)",
                  animation: shouldReduce
                    ? "none"
                    : `shimmer 1.8s ease-in-out infinite`,
                  animationDelay: `${i * 0.25}s`,
                }}
              />
            </div>

            {/* Skeleton emoji + domain */}
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-white/5 sm:h-9 sm:w-9" />
              <div className="h-3 w-16 rounded-full bg-white/5" />
            </div>

            {/* Skeleton title */}
            <div className="mt-4 h-5 w-3/4 rounded-full bg-white/5 sm:mt-5" />

            {/* Skeleton text lines */}
            <div className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3">
              <div className="h-3 w-full rounded-full bg-white/5" />
              <div className="h-3 w-full rounded-full bg-white/5" />
              <div className="h-3 w-5/6 rounded-full bg-white/5" />
              <div className="h-3 w-full rounded-full bg-white/5" />
              <div className="h-3 w-2/3 rounded-full bg-white/5" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Screen-reader only live text */}
      <p className="sr-only" aria-live="polite">
        {MESSAGES[messageIndex]}
      </p>
    </div>
  );
}

/* ─── Error state ─────────────────────────────────────────────── */

interface ErrorStateProps {
  onRetry: () => void;
}

export function ErrorState({ onRetry }: ErrorStateProps) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduce ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto flex max-w-md flex-col items-center px-4 text-center"
      role="alert"
    >
      <span className="text-4xl sm:text-5xl" aria-hidden="true">🧠</span>
      <h3 className="mt-4 font-syne text-lg font-bold text-brand-offwhite sm:text-xl">
        This one stumped us
      </h3>
      <p className="mt-2 font-dm-sans text-xs text-brand-offwhite/50 sm:text-sm">
        Try rephrasing your concept?
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 rounded-full bg-brand-pink px-6 py-2.5 font-syne text-sm font-bold text-brand-dark transition-all duration-250 ease-out hover:scale-[1.02] hover:bg-[#ff5a8a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark sm:mt-6 sm:px-8 sm:py-3 sm:text-base"
      >
        Try again
      </button>
    </motion.div>
  );
}
