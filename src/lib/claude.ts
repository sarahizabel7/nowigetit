import Anthropic from "@anthropic-ai/sdk";
import type { AnalogyResponse } from "./types";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

async function fetchCompletion(
  concept: string,
  context?: string,
  signal?: AbortSignal,
): Promise<string> {
  const systemPrompt = `You are NowIGetIt, an expert at explaining programming concepts through memorable analogies. You are warm, playful, never condescending, and brilliant at finding unexpected connections between technical ideas and everyday life. Your goal is always the "aha moment".`;

  const userPrompt = `Explain the programming concept "${concept}" by returning a JSON object with:
- "concept": the concept string
- "analogies": an array of exactly 3 analogies, each from a completely different domain (e.g., cooking, architecture, sports, music, gaming, cinema, nature). Each analogy has: "id" (short unique string), "title" (e.g. "The Kitchen Analogy"), "domain" (e.g. "Cooking"), "explanation" (2-3 paragraphs), "emoji" (single thematic emoji).
- "codeSnippet": a minimal code example reinforcing the concept, with "language", "code", and "explanation" fields.

${context ? "The user has shared this background/interest to personalize analogies: " + context : "Vary the domains creatively."}

Return ONLY valid JSON matching this structure. Do not include markdown fences.`;

  const message = await client.messages.create(
    {
      model: "claude-sonnet-4-20250514",
      max_tokens: 2048,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }],
    },
    { signal },
  );

  const block = message.content[0];
  if (block.type !== "text") {
    throw new Error("Unexpected response format");
  }

  return block.text;
}

export async function generateAnalogies(
  concept: string,
  context?: string,
): Promise<AnalogyResponse> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30_000);

  try {
    const raw = await fetchCompletion(concept, context, controller.signal);

    try {
      return JSON.parse(raw) as AnalogyResponse;
    } catch {
      console.warn("Malformed JSON response, retrying once...");
      const retryRaw = await fetchCompletion(concept, context, controller.signal);
      return JSON.parse(retryRaw) as AnalogyResponse;
    }
  } finally {
    clearTimeout(timeout);
  }
}
