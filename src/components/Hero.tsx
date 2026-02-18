"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ConceptForm } from "./ConceptForm";

interface HeroProps {
  concept: string;
  setConcept: (v: string) => void;
  context: string;
  setContext: (v: string) => void;
  isLoading: boolean;
  onGenerate: () => void;
}

const blobs = [
  {
    color: "bg-brand-yellow/20",
    desktopSize: "w-[500px] h-[500px]",
    mobileSize: "w-[250px] h-[250px]",
    position: "top-[-10%] left-[-8%]",
    animation: "blob-float-1 20s ease-in-out infinite",
  },
  {
    color: "bg-brand-pink/15",
    desktopSize: "w-[400px] h-[400px]",
    mobileSize: "w-[200px] h-[200px]",
    position: "top-[15%] right-[-5%]",
    animation: "blob-float-2 25s ease-in-out infinite",
  },
  {
    color: "bg-brand-violet/15",
    desktopSize: "w-[450px] h-[450px]",
    mobileSize: "w-[220px] h-[220px]",
    position: "bottom-[5%] left-[10%]",
    animation: "blob-float-3 22s ease-in-out infinite",
  },
  {
    color: "bg-brand-mint/10",
    desktopSize: "w-[350px] h-[350px]",
    mobileSize: "w-[180px] h-[180px]",
    position: "bottom-[-5%] right-[15%]",
    animation: "blob-float-4 28s ease-in-out infinite",
  },
];

export function Hero({
  concept,
  setConcept,
  context,
  setContext,
  isLoading,
  onGenerate,
}: HeroProps) {
  const shouldReduce = useReducedMotion();

  return (
    <section className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-brand-dark">
      {/* Blob background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {blobs.map((blob, i) => (
          <div
            key={i}
            className={`absolute ${blob.mobileSize} md:${blob.desktopSize} ${blob.position} ${blob.color} blur-3xl`}
            style={shouldReduce ? undefined : { animation: blob.animation }}
          />
        ))}
      </div>

      {/* Brand mark */}
      <motion.header
        initial={shouldReduce ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative z-10 px-5 pt-5 sm:px-10 sm:pt-8"
      >
        <span className="font-syne text-lg font-bold tracking-tight text-brand-offwhite/90 sm:text-xl">
          Now<span className="text-brand-yellow">I</span>GetIt
        </span>
      </motion.header>

      {/* Hero content */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 sm:px-6">
        <motion.h1
          initial={shouldReduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto max-w-4xl text-center font-syne text-[2rem] font-extrabold leading-[1.15] tracking-tight text-brand-offwhite sm:text-5xl md:text-6xl lg:text-[5.5rem] lg:leading-[1.1]"
        >
          What concept is
          <br className="hidden sm:block" />
          {" "}your brain{" "}
          <span className="text-brand-yellow">refusing</span>
          <br className="hidden sm:block" />
          {" "}to understand?
        </motion.h1>

        <motion.p
          initial={shouldReduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mx-auto mt-4 max-w-xl text-center font-dm-sans text-base text-brand-offwhite/60 sm:mt-6 sm:text-lg md:text-xl"
        >
          Finally, it clicked. Analogies that start from where{" "}
          <span className="font-medium text-brand-offwhite/90">YOU</span> are.
        </motion.p>

        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-8 w-full max-w-xl sm:mt-10"
        >
          <ConceptForm
            concept={concept}
            setConcept={setConcept}
            context={context}
            setContext={setContext}
            isLoading={isLoading}
            onGenerate={onGenerate}
          />
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={shouldReduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="relative z-10 flex justify-center pb-6 sm:pb-8"
        aria-hidden="true"
      >
        <motion.div
          animate={shouldReduce ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="h-10 w-6 rounded-full border-2 border-brand-offwhite/20 p-1"
        >
          <div className="mx-auto h-2 w-1 rounded-full bg-brand-offwhite/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
