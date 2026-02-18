"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import type { AnalogyResponse } from "@/lib/types";

interface ShareButtonProps {
  concept: string;
  response: AnalogyResponse;
}

export function ShareButton({ concept, response }: ShareButtonProps) {
  const [isSharing, setIsSharing] = useState(false);

  const handleShare = async () => {
    if (isSharing) return;
    setIsSharing(true);

    try {
      let res: Response;
      try {
        res = await fetch("/api/share", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            concept,
            analogies: response.analogies,
            codeSnippet: response.codeSnippet,
          }),
        });
      } catch {
        toast.error("Unable to reach the server. Check your connection.");
        return;
      }

      if (!res.ok) {
        let msg = "Couldn\u2019t create share link.";
        try {
          const body = await res.json();
          if (body.error) msg = body.error;
        } catch { /* non-JSON body */ }
        toast.error(msg);
        return;
      }

      const { url } = await res.json();
      await navigator.clipboard.writeText(url);
      toast.success("Link copied! Share the aha moment \uD83C\uDF89");
    } catch {
      toast.error("Couldn\u2019t copy link. Try again.");
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      disabled={isSharing}
      aria-label="Share this analogy — copies link to clipboard"
      className="inline-flex items-center gap-2 rounded-full border border-brand-mint px-4 py-2.5 font-dm-sans text-xs font-medium text-brand-mint transition-all duration-250 ease-out hover:bg-brand-mint/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark disabled:pointer-events-none disabled:opacity-50 sm:px-5 sm:text-sm"
    >
      <ShareIcon />
      {isSharing ? "Sharing..." : "Share this analogy"}
    </button>
  );
}

function ShareIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
    </svg>
  );
}
