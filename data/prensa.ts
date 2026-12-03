/**
 * Notas de prensa / "Hablan de nosotros".
 * Orden: más reciente primero. El primero del array es el featured del hub
 * (usa coverImage). El resto muestra el logo del medio.
 */

type Localized = { es: string; en: string; it: string };

export type NotaPrensa = {
  id: string;
  /** Medio / publicación */
  outlet: string;
  /** Fecha ISO YYYY-MM-DD */
  date: string;
  href: string;
  /** Portada editorial — solo la nota featured. */
  coverImage?: string;
  /** Logo del medio (cards no featured). */
  outletLogo?: string;
  title: Localized;
  excerpt: Localized;
};

export const prensa: NotaPrensa[] = [
  {
    id: "emprendar-400-marcas",
    outlet: "Emprendar",
    date: "2026-12-01",
    href: "https://www.emprendar.com/pimenton-la-startup-argentina-que-gestiona-el-delivery-de-400-marcas-en-15-paises/",
    coverImage: "/assets/prensa/emprendar-400-marcas.webp",
    title: {
      es: "Pimentón, la startup argentina que gestiona el delivery de 400 marcas en 15 países",
      en: "Pimentón, the Argentine startup managing delivery for 400 brands across 15 countries",
      it: "Pimentón, la startup argentina che gestisce il delivery di 400 brand in 15 paesi",
    },
    excerpt: {
      es: "Fundada en 2021 por ex Rappi, Linio y Scotiabank, cobra un fee mensual para que los restaurantes ganen más con las apps de delivery.",
      en: "Founded in 2021 by alumni of Rappi, Linio and Scotiabank, it charges a monthly fee so restaurants make more from delivery apps.",
      it: "Fondata nel 2021 da ex Rappi, Linio e Scotiabank, applica un fee mensile perché i ristoranti guadagnino di più con le app di delivery.",
    },
  },
  {
    id: "lanacion-rentable",
    outlet: "La Nación",
    date: "2026-11-30",
    href: "https://www.lanacion.com.ar/economia/negocios/la-startup-argentina-que-busca-hacer-rentable-el-delivery-para-los-restaurantes-nid30112026/",
    outletLogo: "/assets/prensa/logos/lanacion.svg",
    title: {
      es: "La startup argentina que busca hacer rentable el delivery para los restaurantes",
      en: "The Argentine startup making delivery profitable for restaurants",
      it: "La startup argentina che vuole rendere redditizio il delivery per i ristoranti",
    },
    excerpt: {
      es: "Pimentón trabaja con más de 400 marcas en 15 países y promete mejorar la rentabilidad de los locales mediante precios, promociones y operación.",
      en: "Pimentón works with 400+ brands in 15 countries and aims to improve restaurant profitability through pricing, promotions and operations.",
      it: "Pimentón lavora con oltre 400 brand in 15 paesi e punta a migliorare la redditività dei locali con prezzi, promozioni e operazioni.",
    },
  },
  {
    id: "iproup-12-paises",
    outlet: "iProUP",
    date: "2026-11-25",
    href: "https://www.iproup.com/startups/73266-pimenton-ayuda-a-restaurantes-a-escalar-en-apps-de-delivery-y-llega-a-12-paises",
    outletLogo: "/assets/prensa/logos/iproup.svg",
    title: {
      es: "Startup argentina ayuda a restaurantes a ganar más con apps de delivery: llegó a 12 países",
      en: "Argentine startup helps restaurants earn more from delivery apps — now in 12 countries",
      it: "Startup argentina aiuta i ristoranti a guadagnare di più con le app di delivery: arriva in 12 paesi",
    },
    excerpt: {
      es: "Con más de 400 marcas en su cartera, Pimentón combina datos, estrategia y operación para mejorar el negocio de los restaurantes.",
      en: "With 400+ brands in its portfolio, Pimentón combines data, strategy and operations to grow restaurant businesses.",
      it: "Con oltre 400 brand in portafoglio, Pimentón unisce dati, strategia e operazioni per far crescere i ristoranti.",
    },
  },
  {
    id: "dbiz-otro-negocio",
    outlet: "DBiz",
    date: "2026-11-20",
    href: "https://dbiz.today/Empresas/Servicios/El_delivery_no_es_una_opcion_es_otro_negocio_la_estrategia_de_Pimenton_para_optimizar_apps_gastronomicas_a_nivel_global",
    outletLogo: "/assets/prensa/logos/dbiz.webp",
    title: {
      es: "El delivery no es una opción, es otro negocio: la estrategia de Pimentón a nivel global",
      en: "Delivery isn't optional — it's another business: Pimentón's global strategy",
      it: "Il delivery non è un'opzione, è un altro business: la strategia globale di Pimentón",
    },
    excerpt: {
      es: "Con presencia en más de quince países, casi un millón de órdenes mensuales gestionadas y un equipo que combina la agilidad de las apps con la operación real.",
      en: "Present in 15+ countries, nearly a million monthly orders managed, and a team that blends app agility with real operations.",
      it: "Presente in più di quindici paesi, quasi un milione di ordini mensili gestiti e un team che unisce l'agilità delle app all'operatività reale.",
    },
  },
  {
    id: "iprofesional-tres-argentinos",
    outlet: "iProfesional",
    date: "2026-11-12",
    href: "https://www.iprofesional.com/negocios/468979-argentinos-lograron-que-los-restaurantes-ganen-mas-plata-con-el-delivery",
    outletLogo: "/assets/prensa/logos/iprofesional.webp",
    title: {
      es: "Tres argentinos encontraron la forma para que restaurantes ganen más plata con el delivery",
      en: "Three Argentines found a way for restaurants to make more money from delivery",
      it: "Tre argentini hanno trovato il modo perché i ristoranti guadagnino di più con il delivery",
    },
    excerpt: {
      es: "Fundaron Pimentón para mejorar ventas digitales de restaurantes. Hoy trabajan con 500 marcas gastronómicas y preparan su llegada a nuevos mercados.",
      en: "They founded Pimentón to grow restaurants' digital sales. Today they work with 500 food brands and are expanding into new markets.",
      it: "Hanno fondato Pimentón per far crescere le vendite digitali dei ristoranti. Oggi lavorano con 500 brand gastronomici e preparano nuovi mercati.",
    },
  },
  {
    id: "eltrece-dark-kitchens",
    outlet: "eltrece",
    date: "2026-10-27",
    href: "https://www.eltrecetv.com.ar/cucinare/2026/10/27/la-parrilla-de-palermo-que-aposto-por-las-dark-kitchens-y-las-convirtio-en-un-negocio-de-90000-pedidos-por-mes/",
    outletLogo: "/assets/prensa/logos/eltrece.webp",
    title: {
      es: "La parrilla de Palermo que apostó por las dark kitchens y las convirtió en un negocio de 90.000 pedidos por mes",
      en: "The Palermo grill that bet on dark kitchens — and turned them into 90,000 orders a month",
      it: "La griglia di Palermo che ha scommesso sulle dark kitchen e le ha trasformate in un business da 90.000 ordini al mese",
    },
    excerpt: {
      es: "Lo de Jesús abrió la primera en septiembre de 2020 y hoy suma siete que representan un 80% de sus ganancias — con Pimentón detrás de la operación delivery.",
      en: "Lo de Jesús opened the first one in September 2020 and now runs seven that make up 80% of its profits — with Pimentón behind the delivery operation.",
      it: "Lo de Jesús ha aperto la prima a settembre 2020 e oggi ne gestisce sette che rappresentano l'80% dei guadagni — con Pimentón dietro l'operatività delivery.",
    },
  },
];
