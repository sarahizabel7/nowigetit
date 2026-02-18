import type { Metadata } from "next";
import Link from "next/link";
import { getShare } from "@/lib/share";
import { ShareAnalogyCard } from "./ShareAnalogyCard";
import { ShareCodeSnippet } from "./ShareCodeSnippet";

export const dynamic = "force-dynamic";

interface SharePageProps {
  params: { slug: string };
}

export async function generateMetadata({
  params,
}: SharePageProps): Promise<Metadata> {
  const data = await getShare(params.slug);

  if (!data) {
    return { title: "Not Found | NowIGetIt" };
  }

  const description =
    data.analogies[0]?.explanation.slice(0, 120) + "..." || "";

  return {
    title: `How ${data.concept} finally clicked | NowIGetIt`,
    description,
    openGraph: {
      title: `How ${data.concept} finally clicked | NowIGetIt`,
      description,
      type: "article",
      url: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/share/${params.slug}`,
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/og?concept=${encodeURIComponent(data.concept)}`,
          width: 1200,
          height: 630,
          alt: `How ${data.concept} finally clicked`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `How ${data.concept} finally clicked | NowIGetIt`,
      description,
    },
  };
}

export default async function SharePage({ params }: SharePageProps) {
  const data = await getShare(params.slug);

  if (!data) {
    return (
      <main className="flex min-h-[100dvh] flex-col items-center justify-center bg-brand-dark px-4 text-center">
        <span className="text-5xl sm:text-6xl" aria-hidden="true">🌫️</span>
        <h1 className="mt-5 font-syne text-2xl font-bold text-brand-offwhite sm:mt-6 sm:text-3xl">
          This analogy seems to have evaporated
        </h1>
        <p className="mt-2 font-dm-sans text-sm text-brand-offwhite/50 sm:mt-3">
          It may have expired or the link is incorrect.
        </p>
        <Link
          href="/"
          className="mt-6 rounded-full bg-brand-pink px-6 py-2.5 font-syne text-sm font-bold text-brand-dark transition-all duration-250 hover:scale-[1.02] hover:bg-[#ff5a8a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink sm:mt-8 sm:px-8 sm:py-3 sm:text-base"
        >
          Get your own aha moment &rarr;
        </Link>
      </main>
    );
  }

  const accentColors = [
    "border-l-brand-yellow",
    "border-l-brand-pink",
    "border-l-brand-violet",
  ];

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `How ${data.concept} finally clicked`,
    description: data.analogies[0]?.explanation.slice(0, 160),
    url: `${baseUrl}/share/${params.slug}`,
    datePublished: data.createdAt,
    publisher: {
      "@type": "Organization",
      name: "NowIGetIt",
      url: baseUrl,
    },
  };

  return (
    <main className="min-h-[100dvh] bg-brand-dark">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Header */}
      <header className="px-5 pt-5 sm:px-10 sm:pt-8">
        <Link
          href="/"
          className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow/40 focus-visible:rounded"
        >
          <span className="font-syne text-lg font-bold tracking-tight text-brand-offwhite/90 sm:text-xl">
            Now<span className="text-brand-yellow">I</span>GetIt
          </span>
        </Link>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        {/* Concept headline */}
        <div className="text-center">
          <p className="font-dm-sans text-[10px] font-medium uppercase tracking-[0.15em] text-brand-mint sm:text-sm">
            Concept explained
          </p>
          <h1 className="mt-2 font-syne text-2xl font-extrabold text-brand-offwhite sm:mt-3 sm:text-4xl md:text-5xl">
            {data.concept}
          </h1>
        </div>

        {/* Analogy cards — responsive 1/2/3 col */}
        <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.analogies.map((analogy, index) => (
            <ShareAnalogyCard
              key={analogy.id}
              analogy={analogy}
              borderColor={accentColors[index % accentColors.length]}
            />
          ))}
        </div>

        {/* Code snippet */}
        <section className="mx-auto mt-8 max-w-3xl sm:mt-12">
          <h2 className="mb-3 font-syne text-base font-bold text-brand-offwhite sm:mb-4 sm:text-lg">
            See it in code
          </h2>
          <ShareCodeSnippet codeSnippet={data.codeSnippet} />
        </section>

        {/* CTA */}
        <div className="mt-12 flex justify-center sm:mt-16">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-pink px-8 py-3 font-syne text-base font-bold text-brand-dark transition-all duration-250 hover:scale-[1.02] hover:bg-[#ff5a8a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark sm:px-10 sm:py-4 sm:text-lg"
          >
            Get your own aha moment
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
              &rarr;
            </span>
          </Link>
        </div>

        {/* Footer */}
        <footer className="mt-12 border-t border-white/5 pt-6 sm:mt-16 sm:pt-8">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
            <p className="font-dm-sans text-xs text-brand-offwhite/20">
              Made with{" "}
              <span className="font-syne font-bold text-brand-offwhite/30">
                Now<span className="text-brand-yellow/40">I</span>GetIt
              </span>
              {" "}&mdash; Built by Matheus Gentil
            </p>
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
        </footer>
      </div>
    </main>
  );
}
