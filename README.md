# Renan Miqueloti — portfólio

Portfólio pessoal de **Renan Miqueloti** — AI Engineer focado em agents, RAG e observabilidade de LLM.

Live: <https://renanmiqueloti.vercel.app>

---

## Stack

| Camada | Tecnologia | Por quê |
|---|---|---|
| Framework | Next.js 16 (Pages Router, SSG, Turbopack) | i18n nativo `pt-BR` / `en` sem rewrites manuais; páginas estáticas cacheadas no edge da Vercel |
| UI | React 19 + TypeScript (`strict`) | Mensagens i18n tipadas: chave faltando em qualquer idioma quebra o `tsc` |
| Estilo | Tailwind CSS 3 + tokens em CSS vars | Tema claro "bento" em `styles/globals.css`; contraste AA conferido token a token |
| Tipografia | Geist Sans / Geist Mono via `next/font/local` | Self-hosted, subset Latin (~75 kB), sem request externo e sem CLS |
| SEO | next-seo + JSON-LD `Person` / `WebSite` / `ProfilePage` | OG por idioma (`og.png` / `og-pt.png`), hreflang, sitemap |
| Analytics | PostHog (lazy) + Microsoft Clarity | SDK fora do bundle inicial; eventos com fila até o SDK carregar |
| Hosting | Vercel | SSG + edge + preview por PR |

---

## Design

Layout **bento**: fundo cinza-claro (`#F6F7F9`), cards brancos com borda sutil e
cantos de 20 px, sombras suaves e um único acento índigo (`#4F46E5`). Todo o tema
sai dos tokens em `:root` (`styles/globals.css`) — trocar a cor de destaque é
mudar uma variável.

| Token | Valor | Uso | Contraste |
|---|---|---|---|
| `--bg` | `#F6F7F9` | página | — |
| `--surface` | `#FFFFFF` | cards | — |
| `--fg` | `#0F1115` | texto principal | 18.9:1 |
| `--fg-2` | `#4B5563` | texto secundário | 7.6:1 |
| `--fg-3` | `#636A77` | rótulos | ≥ 4.9:1 |
| `--accent` | `#4F46E5` | botões, links, destaques | 6.3:1 |

### Seções

1. **Hero (bento)** — card principal (nome, papel, CTA), foto com horário local ao vivo e 4 tiles de fatos rápidos.
2. **O que eu faço** — agents em produção · RAG mensurável · observabilidade/AI Ops.
3. **Projetos** — bento com painel visual por projeto (grafo, pipeline, modelos, ferramentas).
4. **Experiência** — linha do tempo em gráfico: vínculos são barras, papéis são barras filhas.
5. **Stack** — ordenada por frequência de uso (os 3 primeiros de cada grupo em destaque).
6. **Contato** — card índigo com e-mail (copiar), envio direto, LinkedIn e GitHub.

### Easter egg: o terminal

O antigo `renan.agent` virou segredo: aperte **`** (crase) ou **Ctrl/⌘ + K** — ou o
botão discreto do rodapé — e abre um terminal (tema escuro, `.theme-dark`) num
`<dialog>`. Comandos: `help`, `whoami`, `neofetch`, `cv`, `projects`, `skills`,
`now`, `contact`, `tree`, `ls`, `cat <arquivo>`, `fortune`, `ps`, `uname`, `date`,
`echo`, `history`, `sudo hire`, `clear`. Perguntas livres ("quais projetos?") são
roteadas por intenção. O código do terminal só é baixado na primeira abertura
(`next/dynamic`), então não pesa no carregamento da página.

---

## Arquitetura

**Dados** (links, datas, tags) ficam em `lib/profile.ts`; **texto** traduzível em
`lib/i18n/{pt,en}.ts`, indexado pelos mesmos ids. Seções e terminal consomem as duas
fontes — nada de conteúdo duplicado em componente.

```
pages/
  _app.tsx            # fontes, analytics, provider de locale, <meta name="build">
  _document.tsx       # lang dinâmico, ícones, fallback client-side de idioma
  index.tsx           # home: SEO + seções + scroll-spy/section_viewed + terminal
  404.tsx             # 404 no mesmo visual
  sitemap.xml.tsx     # sitemap com hreflang (lastmod = data do build)

components/
  Navigation/         # Header (nav em pílula, scroll-spy, PT/EN, menu mobile) · Footer
  Sections/           # About (hero) · Services · Projects · Experience · Skills · Contact
  Misc/               # SectionHeading · TerminalDialog · AgentTerminal
  Icons.tsx           # ícones inline (sem dependência)

lib/
  profile.ts          # fatos sem idioma: projetos, experiência, stack
  i18n/               # types.ts + pt.ts + en.ts (+ format/locale helpers)
  site.ts             # nome, e-mail, links, BUILD (sha + data)
  seo.ts              # JSON-LD, OG, canonical
  fonts.ts            # next/font/local (arquivos em fonts/)
  analytics.ts        # PostHog lazy com fila
  useLocale.tsx       # contexto de idioma (cookie NEXT_LOCALE)
  useSectionObserver.ts  # 1 IntersectionObserver: scroll-spy + section_viewed

proxy.ts              # (ex-middleware.ts) navegador em inglês → /en na 1ª visita
fonts/                # Geist subset (SIL OFL 1.1 — ver fonts/OFL.txt)
```

---

## Que versão está no ar?

O rodapé e a meta `<meta name="build">` mostram o commit e a data do deploy
(`VERCEL_GIT_COMMIT_SHA` na Vercel; `git rev-parse` local; data no fuso de São Paulo):

```bash
curl -s https://renanmiqueloti.vercel.app | grep -o '<meta name="build"[^>]*>'
```

---

## Acessibilidade e performance

- WCAG 2.2 AA: contraste ≥ 4.5:1 em todo texto, skip link, landmarks, foco visível,
  botões principais com 44 px (todo alvo ≥ 24 px), `prefers-reduced-motion` respeitado.
  axe-core: 0 violações (PT/EN, desktop/mobile).
- Animações de entrada em CSS puro (scroll-driven); sem JS e sem suporte, o conteúdo
  aparece normalmente — nada fica escondido esperando hidratação.
- O LCP (texto do hero) pinta no primeiro frame; o texto corrido usa `font-display: optional`.

---

## Analytics

Tudo env-gated (ver `.env.example`); sem as chaves o site roda idêntico.

| Evento | Quando |
|---|---|
| `$pageview` | carga e troca de idioma |
| `section_viewed` | 1ª vez que cada seção cruza o centro da tela |
| `nav_click` · `locale_toggle` | navegação |
| `project_click` · `projects_see_all_click` | projetos (com `id`) |
| `contact_email_click` · `contact_email_copy` · `social_click` | contato (com `from`) |
| `terminal_open` · `terminal_command` | easter egg (só o nome do comando, nunca o texto digitado) |

---

## Desenvolvimento

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # ESLint (core-web-vitals)
npm run typecheck  # tsc --noEmit (strict)
npm run build && npm start
```

## Deploy

Push para `main` → build automático na Vercel → live em `renanmiqueloti.vercel.app`.
Branch previews ativos para PRs. CI (`.github/workflows/ci.yml`) roda lint · typecheck · build.
