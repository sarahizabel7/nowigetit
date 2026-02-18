"use client";

import { useState, useCallback, useRef } from "react";
import toast from "react-hot-toast";
import type { AnalogyResponse } from "@/lib/types";

interface UseAnalogyReturn {
  concept: string;
  setConcept: (v: string) => void;
  context: string;
  setContext: (v: string) => void;
  response: AnalogyResponse | null;
  isLoading: boolean;
  error: string | null;
  generate: () => Promise<void>;
  regenerate: () => Promise<void>;
  reset: () => void;
}

const STORAGE_PREFIX = "nowigettit:";

function getCached(concept: string): AnalogyResponse | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_PREFIX + concept);
    return raw ? (JSON.parse(raw) as AnalogyResponse) : null;
  } catch {
    return null;
  }
}

function setCache(concept: string, data: AnalogyResponse): void {
  try {
    sessionStorage.setItem(STORAGE_PREFIX + concept, JSON.stringify(data));
  } catch {
    // sessionStorage full or unavailable — silently ignore
  }
}

export function useAnalogy(): UseAnalogyReturn {
  const [concept, setConcept] = useState("");
  const [context, setContext] = useState("");
  const [response, setResponse] = useState<AnalogyResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const variationRef = useRef(0);

  const fetchAnalogies = useCallback(
    async (variation: number) => {
      const trimmedConcept = concept.trim();
      if (!trimmedConcept) return;

      // Check sessionStorage on first generation (variation 0)
      if (variation === 0) {
        const cached = getCached(trimmedConcept);
        if (cached) {
          setResponse(cached);
          return;
        }
      }

      setIsLoading(true);
      setError(null);
      setResponse(null);

      const toastId = toast.loading("Generating your aha moment...");

      try {
        const trimmedContext = context.trim() || undefined;

        let res: Response;
        try {
          res = await fetch("/api/explain", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              concept: trimmedConcept,
              context: trimmedContext,
              ...(variation > 0 && { variation }),
            }),
          });
        } catch {
          throw new Error(
            "Unable to reach the server. Check your connection and try again.",
          );
        }

        if (!res.ok) {
          let serverMessage = "Something went wrong. Please try again.";
          try {
            const body = await res.json();
            if (body.error && typeof body.error === "string") {
              serverMessage = body.error;
            }
          } catch {
            /* non-JSON error body — use default */
          }
          throw new Error(serverMessage);
        }

        const result: AnalogyResponse = await res.json();
        setResponse(result);
        setCache(trimmedConcept, result);
        toast.success("Here's your aha moment!", { id: toastId });
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Something went wrong. Please try again.";
        setError(message);
        toast.error(message, { id: toastId });
      } finally {
        setIsLoading(false);
      }
    },
    [concept, context],
  );

  const generate = useCallback(async () => {
    variationRef.current = 0;
    await fetchAnalogies(0);
  }, [fetchAnalogies]);

  const regenerate = useCallback(async () => {
    variationRef.current += 1;
    await fetchAnalogies(variationRef.current);
  }, [fetchAnalogies]);

  const reset = useCallback(() => {
    setConcept("");
    setContext("");
    setResponse(null);
    setError(null);
    variationRef.current = 0;
  }, []);

  return {
    concept,
    setConcept,
    context,
    setContext,
    response,
    isLoading,
    error,
    generate,
    regenerate,
    reset,
  };
}
