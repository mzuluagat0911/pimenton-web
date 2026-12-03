"use client";

import { useCopy } from "@/components/i18n/LanguageContext";

export function PrensaHero() {
  const { eyebrow, heading, lead } = useCopy().prensa.hub;

  return (
    <header className="bg-pimenton-bg px-[5%] pt-28 pb-8 sm:px-16 sm:pt-32 sm:pb-10 lg:px-24">
      <div className="mx-auto w-full max-w-[1120px]">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-pimenton-accent before:inline-block before:h-1.5 before:w-1.5 before:rounded-full before:bg-pimenton-accent before:content-['']">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-[18ch] text-[clamp(2.4rem,6vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.02em] text-pimenton-text">
          {heading}
        </h1>
        <p className="mt-3.5 max-w-[48ch] text-[1.08rem] leading-relaxed text-pimenton-text-muted">
          {lead}
        </p>
      </div>
    </header>
  );
}
