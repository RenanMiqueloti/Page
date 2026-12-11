// lib/analytics.ts
// PostHog env-gated: sem NEXT_PUBLIC_POSTHOG_KEY tudo vira no-op.
//
// O SDK (~75 kB gzip) sai do bundle inicial: é importado sob demanda quando o
// navegador fica ocioso. Eventos disparados antes disso entram numa fila e são
// enviados com o timestamp original — nenhum pageview/clique se perde.

import type { PostHog } from "posthog-js";

type Props = Record<string, unknown>;
type Queued = { event: string; props?: Props; at: Date };

const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

let client: PostHog | null = null;
let loading = false;
const queue: Queued[] = [];
let superProps: Props = {};

const enabled = () => typeof window !== "undefined" && Boolean(KEY);

function load(): void {
  if (loading || client || !enabled()) return;
  loading = true;

  import("posthog-js")
    .then(({ default: posthog }) => {
      posthog.init(KEY as string, {
        api_host: HOST,
        // Pageviews manuais (trackPageview): a troca PT/EN é navegação SPA
        // que o pageview automático não cobre no pages router.
        capture_pageview: false,
        capture_pageleave: true,
        autocapture: true,
        respect_dnt: true,
      });
      if (Object.keys(superProps).length) posthog.register(superProps);
      client = posthog;
      for (const q of queue.splice(0)) {
        posthog.capture(q.event, q.props, { timestamp: q.at });
      }
    })
    .catch(() => {
      // Bloqueador de anúncios / rede: analytics nunca quebra o site.
      queue.length = 0;
    });
}

export function initAnalytics(): void {
  if (!enabled()) return;
  const w = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  };
  if (w.requestIdleCallback) w.requestIdleCallback(load, { timeout: 2000 });
  else setTimeout(load, 1200);
}

export function track(event: string, props?: Props): void {
  if (!enabled()) return;
  if (client) client.capture(event, props);
  else queue.push({ event, props, at: new Date() });
}

export function trackPageview(): void {
  track("$pageview");
}

// Super property: todo evento subsequente carrega o idioma da sessão.
export function setLocaleProperty(locale: string): void {
  if (!enabled()) return;
  superProps = { ...superProps, locale };
  client?.register(superProps);
}
