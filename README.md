# <img src="docs/public/images/logos/logo-black.png" width="80" align="left" style="margin-right: 16px;"> Juxi Technology Wiki

[![11 Languages](https://img.shields.io/badge/languages-11%20locales-10b981)](https://wiki.juxitech.com/)
[![llms.txt](https://img.shields.io/badge/LLM%20ready-llms.txt-634b8f)](https://wiki.juxitech.com/llms.txt)
[![VitePress](https://img.shields.io/badge/VitePress-2.0%20alpha-646cff)](https://vitepress.dev/)

Open documentation platform for Juxi Technology's robotics and AI hardware products. Covers robot arms, sensors, accessories, and developer guides — from SO-ARM101 to IMU modules.

🌐 **[wiki.juxitech.com](https://wiki.juxitech.com/)**

Available in **11 languages**: English (default, no prefix), 简体中文 (`/zh-hans/`), 繁體中文 (`/zh-hant/`), 日本語 (`/ja/`), 한국어 (`/ko/`), Deutsch (`/de/`), Français (`/fr/`), Español (`/es/`), Italiano (`/it/`), Português (Brasil) (`/pt-br/`), Português (Portugal) (`/pt-pt/`).

## Repository Layout

```
docs/
├── content/                  # content source tree (verified at build time)
│   ├── tutorials/  topics/  tech/  cases/  community/   # English (root, no prefix)
│   ├── products/  downloads/  about/
│   ├── zh-hans/  zh-hant/    # Chinese locales, same structure
│   └── ja/  ko/  de/  fr/  es/  it/                     # remaining 6 locales
├── .vitepress/
│   ├── config.ts             # SEO (hreflang, JSON-LD) + site logic
│   ├── locales-config.mjs    # 11-locale nav / sidebar data
│   └── theme/                # custom theme (Layout, search, language switcher, footer…)
└── public/                   # static assets (images, llms.txt, robots.txt)
```

## Local Development

Requires Node 24 (see `.nvmrc`).

```bash
npm ci
npm run docs:dev      # http://localhost:5173 (search index is built only by docs:build)
```

## Build & Checks

```bash
npm run check:links   # verify all internal sidebar/body links resolve
npm run check:hreflang  # verify all 11 language hreflang targets + x-default exist
npm run check:headings   # verify one H1, non-empty headings, no skipped heading levels
npm run check         # run all checks (the same command CI runs)
npm run check:descriptions  # verify every content page has a non-empty description
npm run docs:build    # production build + Pagefind search index (docs/.vitepress/dist)
npm run docs:preview  # preview production build
npm run search:index  # rebuild Pagefind index only (normally run by docs:build)
npm run gen:llms     # regenerate llms-full.txt
```

Homepage category and latest-docs images have pre-generated responsive WebP variants (`*-400.webp` and full-width `.webp`) next to the PNG originals. When replacing a PNG under `docs/public/images/categories/` or `docs/public/images/home-cards/`, regenerate its two WebP files and the small nav logos (`logo-black-96.png`, `logo-white-96.png`, `apple-touch-icon.png`) with Pillow before building.

VitePress 2.0 alpha clears the remaining Vite/esbuild audit findings and removes the ~940KB per-page inline `__VP_HASH_MAP__` (HTML ~1.2MB → ~238KB; dist 6.4GB → 2.0GB). The build now fails on dead links; only `localhost` examples and `/downloads/` are ignored (`npm run check:downloads` validates those links separately).

## Analytics

- **Page views**: Cloudflare Web Analytics site `wiki.juxitech.com` uses the official manual beacon (site token `5e8e…`). `functions/_middleware.js` injects it into HTML responses with `HTMLRewriter` (instead of changing all 4,785 HTML files). Do not also enable the Pages one-click Web Analytics auto-inject, which would double-count.
- **Custom events**: `docs/.vitepress/theme/analytics.ts` posts `wiki_search` and `wiki_cta`; `docs/public/wiki-feedback.js` (injected into HTML by `functions/_middleware.js`) posts `wiki_feedback` and confirmed `wiki_404` events to `/api/track` (`functions/api/track.js`), a Pages Function that writes to the `juxi_wiki_events` Workers Analytics Engine dataset via the `ANALYTICS_ENGINE` binding in `wrangler.jsonc`. `wiki_404` is accepted only with `label=confirmed` and `value=1`; the script waits 800ms and requires a same-origin HEAD request to return 404 first.
- **Event fields**: `index1=event`, `blob1=event`, `blob2=page path`, `blob3=search query / CTA target / feedback vote (helpful|not_helpful) / confirmed for 404`, `double1=search result count`, feedback score (+1/-1), or 1 for a confirmed 404 (0 otherwise). Example query: `SELECT blob1 AS event, blob2 AS path, blob3 AS label, count() AS events FROM juxi_wiki_events WHERE timestamp > NOW() - INTERVAL '7' DAY GROUP BY event, path, label ORDER BY events DESC LIMIT 50`.
- **Pagefind file cap**: `npm run search:index` passes `--max-fragments 100` to keep the deployment under Cloudflare Pages Free's 20,000-file limit (17,265 files for the 4,785-page build; small fragments are bundled).
- **Page feedback**: `docs/public/wiki-feedback.js` adds a localized helpful/not-helpful bar and "Edit this page" / "Report a doc issue" links to documentation article pages under `/tutorials/`, `/topics/` and `/tech/` (not home/hub, product, community, about or downloads pages), including after SPA navigation. The edit/issue links prefill the page URL and title.
- No tracking cookies, IP storage, or Baidu analytics are used. The only cookie is the functional `wiki-lang` language preference, set by the language switcher (and mirrored to localStorage). `functions/_middleware.js` reads it (then `Accept-Language`) and 302-redirects the root `/` to the matching locale before HTML is sent; bot user agents and all locale-prefixed routes are never redirected. The old client-side redirect remains as a static-preview fallback.

## Deployment

The production site `wiki.juxitech.com` is hosted on **Cloudflare Pages** (project `juxi-wiki`). Deploy manually from a local machine:

```bash
npm run deploy
```

This runs `gen:llms`, builds the site with VitePress and Pagefind, deploys `docs/.vitepress/dist` to Cloudflare Pages, and submits URLs through IndexNow. Sign in to Wrangler first (`npx wrangler login` or set `CLOUDFLARE_API_TOKEN`).

- **Pushing to `main` does not deploy**: the site has no automatic deployment on push. Run `npm run deploy` manually.
- **CI checks**: `.github/workflows/ci.yml` runs `npm ci` + `npm run check` on push, pull requests, and manual dispatch. It does not deploy.

## Contributing

See [Contributing Guide](https://wiki.juxitech.com/community/contributing) and [Pull Request Template](.github/PULL_REQUEST_TEMPLATE.md).

## Tech Stack

- [VitePress](https://vitepress.dev/) — Static site generator
- [Pagefind](https://pagefind.app/) — on-demand static search (generated after `docs:build`)
- [Cloudflare Pages](https://developers.cloudflare.com/pages/) — Hosting
- [GitHub Actions](https://github.com/features/actions) — CI checks (npm ci + npm run check)

## Contact

- 🌐 [juxitech.com](https://www.juxitech.com)
- 🐙 [GitHub Organization](https://github.com/Juxi-Technology/)
- 🧠 [Hugging Face](https://huggingface.co/Juxi-Technology)
- 🛒 [JuxiTech Taobao](https://juxitechnology.taobao.com/)
- 📧 [support@juxitech.com](mailto:support@juxitech.com)
- 📧 [sales@juxitech.com](mailto:sales@juxitech.com)

[简体中文](README_zh.md) | [繁體中文](README_zh-HK.md) | [日本語](README_ja.md) | [한국어](README_ko.md) | [Deutsch](README_de.md) | [Français](README_fr.md) | [Español](README_es.md) | [Italiano](README_it.md) | [Português (Brasil)](README_pt-BR.md) | [Português (Portugal)](README_pt-PT.md)