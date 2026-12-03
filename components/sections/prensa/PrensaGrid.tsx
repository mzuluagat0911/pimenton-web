"use client";

import { prensa } from "@/data/prensa";
import { useCopy, useLanguage } from "@/components/i18n/LanguageContext";

const DATE_LOCALE = { es: "es-ES", en: "en-US", it: "it-IT" } as const;

function formatDate(iso: string, lang: "es" | "en" | "it"): string {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(DATE_LOCALE[lang], {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * Hub de prensa con el mismo lenguaje visual del blog:
 * grid crema, cards blancas con portada, primera nota featured en desktop.
 */
export function PrensaGrid() {
  const { lang } = useLanguage();
  const { readCta, externalHint } = useCopy().prensa;

  return (
    <section className="bg-pimenton-bg px-[5%] pb-24 pt-6 sm:px-16 sm:pb-28 lg:px-24">
      <div className="mx-auto grid w-full max-w-[1120px] gap-[18px] md:grid-cols-[1.2fr_1fr] md:items-stretch">
        {prensa.map((nota, i) => {
          const featured = i === 0;
          return (
            <a
              key={nota.id}
              href={nota.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-col gap-3 overflow-hidden rounded-[18px] border border-pimenton-border bg-pimenton-surface p-0 transition-transform duration-200 hover:-translate-y-0.5 hover:border-pimenton-accent/45 ${
                featured ? "md:row-span-2" : ""
              }`}
            >
              <div
                className={`relative w-full overflow-hidden bg-pimenton-bg-soft ${
                  featured ? "aspect-[16/10] md:aspect-[16/11]" : "aspect-[16/10]"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={nota.coverImage}
                  alt=""
                  width={1200}
                  height={750}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading={featured ? "eager" : "lazy"}
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 px-[26px] pb-7 pt-1">
                <div className="text-[13px] font-medium text-pimenton-text-muted">
                  <span className="font-bold text-pimenton-accent">{nota.outlet}</span>
                  {" · "}
                  <time dateTime={nota.date}>{formatDate(nota.date, lang)}</time>
                </div>
                <h2
                  className={`font-bold leading-[1.2] tracking-[-0.015em] text-pimenton-text ${
                    featured
                      ? "text-[clamp(1.7rem,3.2vw,2.15rem)]"
                      : "text-[clamp(1.35rem,2.4vw,1.7rem)]"
                  }`}
                >
                  {nota.title[lang]}
                </h2>
                <p className="flex-1 leading-relaxed text-pimenton-text-muted">
                  {nota.excerpt[lang]}
                </p>
                <span className="mt-2 text-sm font-semibold text-pimenton-accent">
                  {readCta}{" "}
                  <span
                    aria-hidden
                    className="inline-block transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                  <span className="sr-only"> ({externalHint})</span>
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
