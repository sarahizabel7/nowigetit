import { NextRequest, NextResponse } from "next/server";
import { saveShare } from "@/lib/share";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { concept, context, analogies, codeSnippet } = body;

    if (!concept || typeof concept !== "string" || !concept.trim()) {
      return NextResponse.json(
        { error: "A concept is required." },
        { status: 400 },
      );
    }

    if (!Array.isArray(analogies) || analogies.length === 0) {
      return NextResponse.json(
        { error: "Analogies are required." },
        { status: 400 },
      );
    }

    if (!codeSnippet || !codeSnippet.code || !codeSnippet.language) {
      return NextResponse.json(
        { error: "A code snippet is required." },
        { status: 400 },
      );
    }

    const slug = await saveShare({
      concept: concept.trim(),
      context: context?.trim() || undefined,
      analogies,
      codeSnippet,
    });

    const baseUrl =
      process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const url = `${baseUrl}/share/${slug}`;

    return NextResponse.json({ slug, url });
  } catch (error) {
    console.error("Share API error:", error);
    return NextResponse.json(
      { error: "Failed to create share link." },
      { status: 500 },
    );
  }
}
