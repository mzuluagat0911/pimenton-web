import { PrensaHero } from "@/components/sections/prensa/PrensaHero";
import { PrensaGrid } from "@/components/sections/prensa/PrensaGrid";
import { CtaPotenciar } from "@/components/sections/casos/CtaPotenciar";
import { prensa } from "@/data/prensa";
import { copy } from "@/data/copy";
import { SITE_URL as SITE } from "@/lib/site";
import {
  breadcrumbList,
  getRequestLocale,
  jsonLdHtml,
  localeUrl,
  pageMetadata,
} from "@/lib/seo";

const PATH = "/prensa";

const TITLE = {
  es: "Hablan de nosotros | Pimentón en los medios",
  en: "In the press | Pimentón in the media",
  it: "Parlano di noi | Pimentón nei media",
};
const DESCRIPTION = {
  es: "Notas y entrevistas sobre Pimentón en La Nación, iProfesional, iProUP, eltrece, Emprendar y DBiz. Cómo ayudamos a restaurantes a hacer rentable el delivery.",
  en: "Press coverage of Pimentón in La Nación, iProfesional, iProUP, eltrece, Emprendar and DBiz. How we help restaurants make delivery profitable.",
  it: "Rassegna stampa su Pimentón: La Nación, iProfesional, iProUP, eltrece, Emprendar e DBiz. Come aiutiamo i ristoranti a rendere redditizio il delivery.",
};

export async function generateMetadata() {
  return pageMetadata({
    path: PATH,
    title: TITLE,
    description: DESCRIPTION,
    keywords: {
      es: [
        "Pimentón prensa",
        "Pimentón noticias",
        "startup delivery Argentina",
        "hablan de nosotros",
        "La Nación Pimentón",
        "iProfesional delivery",
      ],
      en: [
        "Pimentón press",
        "Pimentón news",
        "delivery startup Argentina",
        "in the press",
        "restaurant delivery media",
      ],
      it: [
        "Pimentón stampa",
        "Pimentón news",
        "startup delivery Argentina",
        "parlano di noi",
        "media delivery ristoranti",
      ],
    },
    ogAlt: {
      es: "Pimentón — Hablan de nosotros",
      en: "Pimentón — In the press",
      it: "Pimentón — Parlano di noi",
    },
  });
}

export default async function PrensaPage() {
  const lang = await getRequestLocale();
  const cta = copy.prensa.cta;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList(lang, [
        { name: { es: "Inicio", en: "Home", it: "Home" }, path: "/" },
        {
          name: {
            es: "Hablan de nosotros",
            en: "In the press",
            it: "Parlano di noi",
          },
          path: PATH,
        },
      ]),
      {
        "@type": "CollectionPage",
        name: TITLE[lang],
        description: DESCRIPTION[lang],
        url: localeUrl(PATH, lang),
        inLanguage: lang,
        isPartOf: { "@id": `${SITE}/#website` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: prensa.map((n, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: n.title[lang],
            url: n.href,
          })),
        },
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }}
      />
      <PrensaHero />
      <PrensaGrid />
      <CtaPotenciar
        heading={cta.heading[lang]}
        headingAccent={cta.headingAccent[lang]}
        description={cta.description[lang]}
        button={cta.button[lang]}
        href={cta.href}
      />
    </main>
  );
}
