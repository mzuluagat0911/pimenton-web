/**
 * IDs públicos de medición / verificación.
 * Definir en Vercel → Environment Variables (Production + Preview).
 * El Measurement ID es público (va en el HTML del cliente).
 */
export const GA_MEASUREMENT_ID = (
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-25DBL0EY6V"
).trim();

export const GOOGLE_SITE_VERIFICATION = (
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ??
  "lbmAEFkAWQmWQygVAsQW0qs8anyrhaUhAE_nIXK0pls"
).trim();

/** Píxel de OpenAI Ads (conversiones). Público: va en el HTML del cliente. */
export const OPENAI_ADS_PIXEL_ID = (
  process.env.NEXT_PUBLIC_OPENAI_ADS_PIXEL_ID ?? "UveSzKJqnw47BoL88zofmm"
).trim();

declare global {
  interface Window {
    oaiq?: (...args: unknown[]) => void;
  }
}

/** Dispara un evento de conversión del píxel OpenAI Ads (no-op si no cargó). */
export function trackOpenAIEvent(
  name: string,
  props: Record<string, string> = { type: "customer_action" },
): void {
  if (typeof window === "undefined" || typeof window.oaiq !== "function") return;
  window.oaiq("measure", name, props);
}
