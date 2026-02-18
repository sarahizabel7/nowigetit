"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const SUGGESTIONS = [
  { label: "event loop", emoji: "🔄" },
  { label: "closures", emoji: "📦" },
  { label: "memoization", emoji: "🧠" },
  { label: "hydration", emoji: "💧" },
];

interface ConceptFormProps {
  concept: string;
  setConcept: (v: string) => void;
  context: string;
  setContext: (v: string) => void;
  isLoading: boolean;
  onGenerate: () => void;
}

export function ConceptForm({
  concept,
  setConcept,
  context,
  setContext,
  isLoading,
  onGenerate,
}: ConceptFormProps) {
  const [showPersonalize, setShowPersonalize] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const isValid = concept.trim().length >= 2;
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValid || isLoading) return;
    onGenerate();
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      if (isValid && !isLoading) onGenerate();
    }
  };

  const handleSuggestion = (label: string) => {
    setConcept(label);
    inputRef.current?.focus();
  };

  return (
    <form onSubmit={handleSubmit} onKeyDown={handleKeyDown} role="search">
      <div className="flex flex-col gap-3">
        {/* Main concept input */}
        <input
          ref={inputRef}
          type="text"
          value={concept}
          onChange={(e) => setConcept(e.target.value)}
          placeholder="e.g. closures, event loop, memoization..."
          aria-label="Programming concept to explain"
          className="w-full rounded-2xl border-2 border-brand-offwhite/10 bg-white/5 px-5 py-3.5 font-dm-sans text-base text-brand-offwhite placeholder:text-brand-offwhite/30 backdrop-blur-sm transition-all duration-200 ease-out focus:border-brand-yellow/50 focus:shadow-[0_0_20px_rgba(255,217,61,0.15)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow/40 sm:px-6 sm:py-4 sm:text-lg"
        />

        {/* Suggestion chips — show when concept input is empty */}
        {!concept.trim() && (
          <div className="flex flex-wrap justify-center gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => handleSuggestion(s.label)}
                className="rounded-full bg-brand-mint/10 px-3.5 py-1.5 font-dm-sans text-xs font-medium text-brand-mint transition-all duration-200 hover:bg-brand-mint/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint/50 sm:text-sm"
              >
                {s.emoji} {s.label}
              </button>
            ))}
          </div>
        )}

        {/* Personalize toggle */}
        <button
          type="button"
          onClick={() => setShowPersonalize((prev) => !prev)}
          aria-expanded={showPersonalize}
          className="self-start rounded-lg px-2 py-1 font-dm-sans text-sm text-brand-offwhite/40 transition-colors duration-200 hover:text-brand-offwhite/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow/40"
        >
          {showPersonalize ? "- Hide" : "+ Personalize it"}
        </button>

        {/* Collapsible context input */}
        <AnimatePresence>
          {showPersonalize && (
            <motion.div
              initial={shouldReduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={shouldReduce ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <input
                type="text"
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="What do you know well? (cooking, gaming, music...)"
                aria-label="Your area of expertise for personalized analogies"
                className="w-full rounded-2xl border-2 border-brand-offwhite/10 bg-white/5 px-5 py-3.5 font-dm-sans text-base text-brand-offwhite placeholder:text-brand-offwhite/30 backdrop-blur-sm transition-all duration-200 ease-out focus:border-brand-pink/50 focus:shadow-[0_0_20px_rgba(255,107,157,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink/40 sm:px-6 sm:py-4 sm:text-lg"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Submit button */}
        <button
          type="submit"
          disabled={!isValid || isLoading}
          className="group mt-1 flex w-full items-center justify-center gap-2 rounded-full bg-brand-pink px-6 py-3.5 font-syne text-base font-bold text-brand-dark transition-all duration-250 ease-out hover:scale-[1.02] hover:bg-[#ff5a8a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark disabled:pointer-events-none disabled:opacity-40 sm:px-8 sm:py-4 sm:text-lg"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <LoadingDots />
              Finding your analogy...
            </span>
          ) : (
            <>
              Get my aha moment
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                &rarr;
              </span>
            </>
          )}
        </button>

        {/* Keyboard hint */}
        <p className="text-center font-dm-sans text-xs text-brand-offwhite/25">
          or press{" "}
          <kbd className="rounded border border-brand-offwhite/10 px-1.5 py-0.5 font-mono text-[10px]">
            Cmd
          </kbd>{" "}
          +{" "}
          <kbd className="rounded border border-brand-offwhite/10 px-1.5 py-0.5 font-mono text-[10px]">
            Enter
          </kbd>
        </p>
      </div>
    </form>
  );
}

function LoadingDots() {
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return <span className="text-brand-dark">...</span>;
  }

  return (
    <span className="flex gap-1" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="inline-block h-2 w-2 rounded-full bg-brand-dark"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </span>
  );
}
