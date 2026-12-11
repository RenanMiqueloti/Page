const { execSync } = require("node:child_process");
const { PHASE_DEVELOPMENT_SERVER } = require("next/constants");

// Carimbo do build (rodapé + <meta name="build">): responde "qual commit está
// em produção?". Na Vercel vem de VERCEL_GIT_COMMIT_SHA; local, do git.
const gitSha = () => {
  try {
    return execSync("git rev-parse --short=7 HEAD", { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
  } catch {
    return "";
  }
};
const BUILD_SHA = (process.env.VERCEL_GIT_COMMIT_SHA || "").slice(0, 7) || gitSha() || "local";
// Data do deploy no fuso de São Paulo (YYYY-MM-DD), não em UTC.
const BUILD_DATE = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_BUILD_SHA: BUILD_SHA,
    NEXT_PUBLIC_BUILD_DATE: BUILD_DATE,
  },
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    const securityHeaders = [
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
    ];
    return [
      // locale: false ignora o prefixo de locale do i18n, então /(.*) casa todas as rotas
      { source: "/(.*)", locale: false, headers: securityHeaders },
    ];
  },
  // i18n nativo do Next.js — gera / (pt-BR) e /en como páginas estáticas
  // indexáveis separadamente. O redirect por idioma fica no proxy.ts.
  i18n: {
    locales: ["pt-BR", "en"],
    defaultLocale: "pt-BR",
    localeDetection: false,
  },
};

module.exports = (phase) => {
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    return {
      ...nextConfig,
      // dev roda com --webpack: watcher com polling, único que enxerga
      // mudanças em /mnt/c (drvfs) no WSL. Build usa Turbopack e não
      // aceita chave webpack, por isso o config é função por fase.
      webpack: (config, { dev }) => {
        if (dev) {
          config.watchOptions = {
            poll: 800,
            aggregateTimeout: 250,
            ignored: ["**/node_modules", "**/.next", "**/.git"],
          };
        }
        return config;
      },
    };
  }
  return nextConfig;
};
