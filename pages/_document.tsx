import Document, { Head, Html, Main, NextScript } from "next/document";

// Fallback client-side do proxy.ts: se o HTML vier de cache sem passar pelo
// proxy, navegador em inglês sem cookie de idioma ainda vai para /en.
const LOCALE_DETECT_SCRIPT = `(function(){try{if(location.pathname!=="/")return;if(document.cookie.indexOf("NEXT_LOCALE=")!==-1)return;var l=(navigator.language||(navigator.languages&&navigator.languages[0])||"").toLowerCase();if(l.indexOf("en")===0){var s=location.protocol==="https:"?"; Secure":"";document.cookie="NEXT_LOCALE=en; Path=/; Max-Age=31536000; SameSite=Lax"+s;location.replace("/en");}}catch(e){}})();`;

// Tema antes da 1ª pintura (sem flash): escuro por padrão, claro se a
// pessoa escolheu antes (localStorage).
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");document.documentElement.setAttribute("data-theme",t==="light"?"light":"dark");}catch(e){document.documentElement.setAttribute("data-theme","dark");}})();`;

class MyDocument extends Document {
  render() {
    const locale = this.props.__NEXT_DATA__?.locale || "pt-BR";
    return (
      <Html lang={locale} data-scroll-behavior="smooth" data-theme="dark">
        <Head>
          <script dangerouslySetInnerHTML={{ __html: LOCALE_DETECT_SCRIPT }} />
          <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
          <meta name="theme-color" content="#161616" />
          <meta name="color-scheme" content="dark light" />
          <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
          <meta name="format-detection" content="telephone=no" />
          <link rel="icon" href="/favicon.ico" sizes="32x32" />
          <link rel="icon" href="/icon.svg" type="image/svg+xml" />
          <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
