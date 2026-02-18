"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import javascript from "react-syntax-highlighter/dist/esm/languages/prism/javascript";
import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript";
import python from "react-syntax-highlighter/dist/esm/languages/prism/python";
import java from "react-syntax-highlighter/dist/esm/languages/prism/java";
import go from "react-syntax-highlighter/dist/esm/languages/prism/go";
import rust from "react-syntax-highlighter/dist/esm/languages/prism/rust";
import bash from "react-syntax-highlighter/dist/esm/languages/prism/bash";
import css from "react-syntax-highlighter/dist/esm/languages/prism/css";
import json from "react-syntax-highlighter/dist/esm/languages/prism/json";

SyntaxHighlighter.registerLanguage("javascript", javascript);
SyntaxHighlighter.registerLanguage("js", javascript);
SyntaxHighlighter.registerLanguage("typescript", typescript);
SyntaxHighlighter.registerLanguage("ts", typescript);
SyntaxHighlighter.registerLanguage("python", python);
SyntaxHighlighter.registerLanguage("java", java);
SyntaxHighlighter.registerLanguage("go", go);
SyntaxHighlighter.registerLanguage("rust", rust);
SyntaxHighlighter.registerLanguage("bash", bash);
SyntaxHighlighter.registerLanguage("css", css);
SyntaxHighlighter.registerLanguage("json", json);
import type { CSSProperties } from "react";

interface CodeSnippetProps {
  language: string;
  code: string;
  explanation: string;
}

/* Custom syntax theme matching brand colors */
const brandTheme: Record<string, CSSProperties> = {
  'code[class*="language-"]': {
    color: "#FFF9F0",
    fontFamily: "var(--font-jetbrains-mono-var), monospace",
    fontSize: "13px",
    lineHeight: "1.6",
    background: "transparent",
  },
  'pre[class*="language-"]': {
    color: "#FFF9F0",
    fontFamily: "var(--font-jetbrains-mono-var), monospace",
    fontSize: "13px",
    lineHeight: "1.6",
    background: "transparent",
    margin: 0,
    padding: "14px 16px",
    overflow: "auto",
  },
  comment: { color: "rgba(255,255,255,0.3)", fontStyle: "italic" },
  "block-comment": { color: "rgba(255,255,255,0.3)", fontStyle: "italic" },
  prolog: { color: "rgba(255,255,255,0.3)" },
  doctype: { color: "rgba(255,255,255,0.3)" },
  cdata: { color: "rgba(255,255,255,0.3)" },
  keyword: { color: "#FF6B9D" },
  "control-flow": { color: "#FF6B9D" },
  operator: { color: "#FF6B9D" },
  boolean: { color: "#FF6B9D" },
  "attr-name": { color: "#FF6B9D" },
  deleted: { color: "#FF6B9D" },
  tag: { color: "#FF6B9D" },
  important: { color: "#FF6B9D" },
  string: { color: "#FFD93D" },
  "template-string": { color: "#FFD93D" },
  char: { color: "#FFD93D" },
  regex: { color: "#FFD93D" },
  "attr-value": { color: "#FFD93D" },
  inserted: { color: "#FFD93D" },
  function: { color: "#6C63FF" },
  "class-name": { color: "#6C63FF" },
  "maybe-class-name": { color: "#6C63FF" },
  builtin: { color: "#6C63FF" },
  number: { color: "#00F5C4" },
  constant: { color: "#00F5C4" },
  symbol: { color: "#00F5C4" },
  selector: { color: "#00F5C4" },
  property: { color: "#FFF9F0" },
  variable: { color: "#FFF9F0" },
  punctuation: { color: "rgba(255,255,255,0.5)" },
  parameter: { color: "#FFF9F0" },
};

export function CodeSnippet({ language, code, explanation }: CodeSnippetProps) {
  const [copied, setCopied] = useState(false);
  const shouldReduce = useReducedMotion();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <motion.div
      initial={shouldReduce ? false : { height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="overflow-hidden"
    >
      <div className="rounded-xl border border-brand-mint/30 bg-brand-dark sm:rounded-2xl">
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-white/5 px-4 py-2.5 sm:px-5 sm:py-3">
          <span className="font-mono text-[10px] text-brand-mint sm:text-xs">
            {language}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? "Code copied" : "Copy code to clipboard"}
            className="relative flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-brand-offwhite/40 transition-colors duration-200 hover:bg-white/5 hover:text-brand-offwhite/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint/50"
          >
            {copied ? (
              <span className="text-brand-mint">Copied!</span>
            ) : (
              <>
                <ClipboardIcon />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Code block */}
        <SyntaxHighlighter
          language={language}
          style={brandTheme}
          customStyle={{
            margin: 0,
            background: "transparent",
          }}
        >
          {code}
        </SyntaxHighlighter>

        {/* Explanation */}
        <div className="border-t border-white/5 px-4 py-3 sm:px-5 sm:py-4">
          <p className="font-dm-sans text-xs leading-relaxed text-white/60 sm:text-sm">
            {explanation}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function ClipboardIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
  );
}
