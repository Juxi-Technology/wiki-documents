# <img src="docs/public/images/logos/logo-black.png" width="80" align="left" style="margin-right: 16px;"> 鉅犀科技 Wiki

[![11 Languages](https://img.shields.io/badge/languages-11%20locales-10b981)](https://wiki.juxitech.com/)
[![llms.txt](https://img.shields.io/badge/LLM%20ready-llms.txt-634b8f)](https://wiki.juxitech.com/llms.txt)
[![VitePress](https://img.shields.io/badge/VitePress-1.x-646cff)](https://vitepress.dev/)

鉅犀科技機器人與 AI 硬件產品的開放文檔平台。涵蓋機器人機械臂、傳感器、配件及開發者指南。

🌐 **[wiki.juxitech.com](https://wiki.juxitech.com/)**

支援 **11 種語言**:English(預設,無前綴)、簡體中文(`/zh-hans/`)、繁體中文(`/zh-hant/`)、日本語(`/ja/`)、한국어(`/ko/`)、Deutsch(`/de/`)、Français(`/fr/`)、Español(`/es/`)、Italiano(`/it/`)、Português (Brasil)(`/pt-br/`)、Português (Portugal)(`/pt-pt/`)。

## 倉庫結構

```
docs/
├── content/                  # 內容源(構建時校驗)
│   ├── tutorials/  topics/  tech/  cases/  community/   # 英文(root,無前綴)
│   ├── products/  downloads/  about/
│   ├── zh-hans/  zh-hant/    # 中文語言,與英文同構
│   └── ja/  ko/  de/  fr/  es/  it/                     # 其餘 6 語
├── .vitepress/
│   ├── config.ts             # 全語言配置:nav / sidebar / SEO(hreflang、JSON-LD)
│   ├── search.data.ts        # 站內搜索索引(標題 + 正文)
│   └── theme/                # 自定義主題(佈局、搜索、語言切換、頁腳等)
└── public/                   # 靜態資源(圖片、llms.txt、robots.txt)
```

## 本地開發

```bash
npm ci
npm run docs:dev      # http://localhost:5173
```

## 構建與檢查

```bash
npm run check:links   # 校驗站內 sidebar/正文鏈接
npm run check:hreflang  # verify all 11 language hreflang targets + x-default exist
npm run check         # run all checks (the same command CI runs)
npm run docs:build    # 生產構建到 docs/.vitepress/dist
npm run docs:preview  # 預覽生產構建
npm run gen:llms     # 重新生成 llms-full.txt
```

## 部署

生產站點 `wiki.juxitech.com` 由 **Cloudflare Pages**（專案 `juxi-wiki`）託管。部署需在本機手動執行：

```bash
npm run deploy
```

此命令會執行 `gen:llms`，以 VitePress + Pagefind 構建站點，將 `docs/.vitepress/dist` 部署到 Cloudflare Pages，然後透過 IndexNow 提交 URL。請先完成 Wrangler 登入（`npx wrangler login`，或設定 `CLOUDFLARE_API_TOKEN`）。

- **推送到 `main` 不會部署**：站點沒有 push 自動部署。請手動執行 `npm run deploy`。
- **CI 檢查**：`.github/workflows/ci.yml` 會在 push、Pull Request 及手動觸發時執行 `npm ci` + `npm run check`；不會部署。

## 貢獻

參見[貢獻指南](https://wiki.juxitech.com/community/contributing)和 [Pull Request 模板](.github/PULL_REQUEST_TEMPLATE.md)。

## 技術棧

- [VitePress](https://vitepress.dev/) — 靜態網站生成器
- [Cloudflare Pages](https://developers.cloudflare.com/pages/) — 託管服務
- [GitHub Actions](https://github.com/features/actions) — CI 檢查（npm ci + npm run check）

## 聯繫我們

- 🌐 [juxitech.com](https://www.juxitech.com/zh-hant)
- 🐙 [GitHub 組織](https://github.com/Juxi-Technology/)
- 🧠 [Hugging Face](https://huggingface.co/Juxi-Technology)
- 🛒 [鉅犀科技 淘寶](https://juxitechnology.taobao.com/)
- 📧 [support@juxitech.com](mailto:support@juxitech.com)
- 📧 [sales@juxitech.com](mailto:sales@juxitech.com)

[English](README.md) | [简体中文](README_zh.md) | [日本語](README_ja.md) | [한국어](README_ko.md) | [Deutsch](README_de.md) | [Français](README_fr.md) | [Español](README_es.md) | [Italiano](README_it.md) | [Português (Brasil)](README_pt-BR.md) | [Português (Portugal)](README_pt-PT.md)