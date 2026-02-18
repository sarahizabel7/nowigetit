"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { useAnalogy } from "@/hooks/useAnalogy";
import { Hero } from "@/components/Hero";
import { AnalogyGrid } from "@/components/AnalogyGrid";
import { LoadingState, ErrorState } from "@/components/LoadingState";

export default function Home() {
  const {
    concept,
    setConcept,
    context,
    setContext,
    response,
    isLoading,
    error,
    generate,
    regenerate,
  } = useAnalogy();

  const resultsRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const hasResults = !!(response || isLoading || error);

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight > 0) {
      setScrollProgress(Math.min(scrollTop / docHeight, 1));
    }
  }, []);

  useEffect(() => {
    if (!hasResults) {
      setScrollProgress(0);
      return;
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasResults, handleScroll]);

  useEffect(() => {
    if ((response || isLoading) && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [response, isLoading]);

  return (
    <>
      {/* Scroll progress indicator */}
      {hasResults && (
        <div
          className="scroll-progress"
          style={{ width: `${scrollProgress * 100}%` }}
          role="progressbar"
          aria-valuenow={Math.round(scrollProgress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Page scroll progress"
        />
      )}

      <main>
        <Hero
          concept={concept}
          setConcept={setConcept}
          context={context}
          setContext={setContext}
          isLoading={isLoading}
          onGenerate={generate}
        />

        {/* Results section */}
        <div ref={resultsRef}>
          {isLoading && (
            <section className="bg-brand-dark py-16 sm:py-20">
              <LoadingState concept={concept} />
            </section>
          )}

          {error && !isLoading && (
            <section className="bg-brand-dark py-16 sm:py-20">
              <ErrorState onRetry={generate} />
            </section>
          )}

          {response && !isLoading && (
            <section className="bg-brand-dark px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
              <AnalogyGrid
                response={response}
                onRegenerate={regenerate}
                isRegenerating={false}
              />
            </section>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-brand-dark px-4 pb-8 pt-12 sm:px-6">
        <div className="mx-auto max-w-5xl border-t border-white/5 pt-8">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <div className="text-center sm:text-left">
              <span className="font-syne text-sm font-bold text-brand-offwhite/40">
                Now<span className="text-brand-yellow/50">I</span>GetIt
              </span>
              <p className="mt-1 font-dm-sans text-xs text-brand-offwhite/20">
                Built by Matheus Gentil
              </p>
            </div>
            <div className="flex gap-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-dm-sans text-xs text-brand-offwhite/25 transition-colors duration-200 hover:text-brand-offwhite/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow/40 focus-visible:rounded"
              >
                GitHub
              </a>
              <a
                href="https://producthunt.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-dm-sans text-xs text-brand-offwhite/25 transition-colors duration-200 hover:text-brand-offwhite/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow/40 focus-visible:rounded"
              >
                Product Hunt
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
