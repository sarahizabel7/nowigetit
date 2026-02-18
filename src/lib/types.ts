export interface Analogy {
  id: string;
  title: string;
  domain: string;
  explanation: string;
  emoji: string;
}

export interface AnalogyResponse {
  concept: string;
  analogies: Analogy[];
  codeSnippet: {
    language: string;
    code: string;
    explanation: string;
  };
}

export interface SharePayload {
  slug: string;
  concept: string;
  context?: string;
  analogies: Analogy[];
  codeSnippet: AnalogyResponse["codeSnippet"];
  createdAt: string;
}
