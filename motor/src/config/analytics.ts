/** Snippets GA4 / Search Console / OpenAI Ads para el HTML estático del blog. */

const DEFAULT_GA = "G-25DBL0EY6V";
const DEFAULT_OPENAI_PIXEL = "UveSzKJqnw47BoL88zofmm";

export function gaMeasurementId(): string {
  return (
    process.env.GA_MEASUREMENT_ID ??
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ??
    DEFAULT_GA
  ).trim();
}

export function googleSiteVerification(): string {
  return (
    process.env.GOOGLE_SITE_VERIFICATION ??
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ??
    "lbmAEFkAWQmWQygVAsQW0qs8anyrhaUhAE_nIXK0pls"
  ).trim();
}

export function openaiAdsPixelId(): string {
  return (
    process.env.OPENAI_ADS_PIXEL_ID ??
    process.env.NEXT_PUBLIC_OPENAI_ADS_PIXEL_ID ??
    DEFAULT_OPENAI_PIXEL
  ).trim();
}

/** Bloques <script>/<meta> para <head> del blog. Vacío si no hay IDs. */
export function analyticsHeadSnippets(): string {
  const ga = gaMeasurementId();
  const verify = googleSiteVerification();
  const openai = openaiAdsPixelId();
  const parts: string[] = [];

  if (verify) {
    parts.push(
      `    <meta name="google-site-verification" content="${verify.replace(/"/g, "")}" />`,
    );
  }

  if (openai) {
    const pixelId = JSON.stringify(openai);
    parts.push(`    <script>
      !function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f);}(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");
      oaiq("init",{pixelId:${pixelId},debug:true});
    </script>`);
  }

  if (ga) {
    parts.push(`    <script async src="https://www.googletagmanager.com/gtag/js?id=${ga}"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${ga}', { anonymize_ip: true });
    </script>`);
  }

  return parts.length ? parts.join("\n") + "\n" : "";
}
