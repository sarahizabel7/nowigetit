import type { Analogy } from "@/lib/types";

interface ShareAnalogyCardProps {
  analogy: Analogy;
  borderColor: string;
}

export function ShareAnalogyCard({
  analogy,
  borderColor,
}: ShareAnalogyCardProps) {
  return (
    <article
      className={`rounded-2xl border-l-4 ${borderColor} bg-[#1A1A1A] p-5 transition-all duration-250 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] sm:p-6 md:p-8`}
    >
      {/* Domain */}
      <div className="flex items-center gap-2">
        <span className="text-2xl leading-none sm:text-3xl">{analogy.emoji}</span>
        <span className="font-dm-sans text-[10px] font-medium uppercase tracking-[0.15em] text-brand-mint sm:text-xs">
          {analogy.domain}
        </span>
      </div>

      {/* Title */}
      <h3 className="mt-3 font-syne text-lg font-bold text-brand-offwhite sm:mt-4 sm:text-xl md:text-2xl">
        {analogy.title}
      </h3>

      {/* Explanation */}
      <p className="mt-3 whitespace-pre-line font-dm-sans text-sm leading-[1.7] text-[#d4d0c8] sm:mt-4 sm:text-base">
        {analogy.explanation}
      </p>
    </article>
  );
}
