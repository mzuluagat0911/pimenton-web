import Script from "next/script";
import { OPENAI_ADS_PIXEL_ID } from "@/lib/analytics";

/**
 * Píxel de OpenAI Ads. Va en el head (beforeInteractive) según la guía
 * de instalación. `debug:true` como en el snippet oficial de configuración.
 */
export function OpenAIPixel() {
  if (!OPENAI_ADS_PIXEL_ID) return null;

  return (
    <Script id="openai-ads-pixel" strategy="beforeInteractive">
      {`!function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f);}(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");oaiq("init",{pixelId:${JSON.stringify(OPENAI_ADS_PIXEL_ID)},debug:true});`}
    </Script>
  );
}
