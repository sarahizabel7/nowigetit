"use client";

import { useState } from "react";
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
import type { AnalogyResponse } from "@/lib/types";

interface ShareCodeSnippetProps {
  codeSnippet: AnalogyResponse["codeSnippet"];
}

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
  keyword: { color: "#FF6B9D" },
  operator: { color: "#FF6B9D" },
  boolean: { color: "#FF6B9D" },
  string: { color: "#FFD93D" },
  "template-string": { color: "#FFD93D" },
  function: { color: "#6C63FF" },
  "class-name": { color: "#6C63FF" },
  builtin: { color: "#6C63FF" },
  number: { color: "#00F5C4" },
  constant: { color: "#00F5C4" },
  property: { color: "#FFF9F0" },
  variable: { color: "#FFF9F0" },
  punctuation: { color: "rgba(255,255,255,0.5)" },
};

export function ShareCodeSnippet({ codeSnippet }: ShareCodeSnippetProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeSnippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="rounded-xl border border-brand-mint/30 bg-brand-dark sm:rounded-2xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-2.5 sm:px-5 sm:py-3">
        <span className="font-mono text-[10px] text-brand-mint sm:text-xs">
          {codeSnippet.language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Code copied" : "Copy code to clipboard"}
          className="rounded-md px-2 py-1 text-xs text-brand-offwhite/40 transition-colors duration-200 hover:bg-white/5 hover:text-brand-offwhite/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint/50"
        >
          {copied ? (
            <span className="text-brand-mint">Copied!</span>
          ) : (
            "Copy"
          )}
        </button>
      </div>

      {/* Code */}
      <SyntaxHighlighter
        language={codeSnippet.language}
        style={brandTheme}
        customStyle={{
          margin: 0,
          background: "transparent",
        }}
      >
        {codeSnippet.code}
      </SyntaxHighlighter>

      {/* Explanation */}
      <div className="border-t border-white/5 px-4 py-3 sm:px-5 sm:py-4">
        <p className="font-dm-sans text-xs leading-relaxed text-white/60 sm:text-sm">
          {codeSnippet.explanation}
        </p>
      </div>
    </div>
  );
}
