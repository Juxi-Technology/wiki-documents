# <img src="docs/public/images/logos/logo-black.png" width="80" align="left" style="margin-right: 16px;"> Juxi Technology Wiki

[![11 Languages](https://img.shields.io/badge/languages-11%20locales-10b981)](https://wiki.juxitech.com/)
[![llms.txt](https://img.shields.io/badge/LLM%20ready-llms.txt-634b8f)](https://wiki.juxitech.com/llms.txt)
[![VitePress](https://img.shields.io/badge/VitePress-1.x-646cff)](https://vitepress.dev/)

鉅犀科技(Juxi Technology)のロボティクスと AI ハードウェア製品のオープン文書プラットフォーム。ロボットアーム、センサー、アクセサリー、開発者ガイドまで網羅します。

🌐 **[wiki.juxitech.com](https://wiki.juxitech.com/)**

**11 言語対応**:English(デフォルト、プレフィックスなし)、简体中文(`/zh-hans/`)、繁體中文(`/zh-hant/`)、日本語(`/ja/`)、한국어(`/ko/`)、Deutsch(`/de/`)、Français(`/fr/`)、Español(`/es/`)、Italiano(`/it/`)、Português (Brasil)(`/pt-br/`)、Português (Portugal)(`/pt-pt/`)。

## リポジトリ構成

```
docs/
├── content/                  # コンテンツソース(ビルド時に検証)
│   ├── tutorials/  topics/  tech/  cases/  community/   # 英語(root、プレフィックスなし)
│   ├── products/  downloads/  about/
│   ├── zh-hans/  zh-hant/    # 中国語ロケール、英語と同じ構造
│   └── ja/  ko/  de/  fr/  es/  it/                     # 残り 6 言語
├── .vitepress/
│   ├── config.ts             # 全言語設定:nav / sidebar / SEO(hreflang、JSON-LD)
│   ├── search.data.ts        # サイト内検索インデックス(タイトル + 本文)
│   └── theme/                # カスタムテーマ(レイアウト、検索、言語切替、フッターなど)
└── public/                   # 静的アセット(画像、llms.txt、robots.txt)
```

## ローカル開発

```bash
npm ci
npm run docs:dev      # http://localhost:5173
```

## ビルドとチェック

```bash
npm run check:links   # sidebar/本文内リンクを検証
npm run check:hreflang  # verify all 11 language hreflang targets + x-default exist
npm run check         # run all checks (the same command CI runs)
npm run docs:build    # 本番ビルド → docs/.vitepress/dist
npm run docs:preview  # 本番ビルドのプレビュー
npm run gen:llms     # llms-full.txt を再生成
```

## デプロイ

本番サイト `wiki.juxitech.com` は **Cloudflare Pages**（プロジェクト `juxi-wiki`）でホストされています。ローカルで手動デプロイします：

```bash
npm run deploy
```

このコマンドは `gen:llms` を実行し、VitePress と Pagefind でサイトをビルドして `docs/.vitepress/dist` を Cloudflare Pages にデプロイし、IndexNow で URL を送信します。事前に Wrangler の認証を済ませてください（`npx wrangler login` または `CLOUDFLARE_API_TOKEN`）。

- **`main` への push ではデプロイされません**：push による自動デプロイはありません。`npm run deploy` を手動で実行してください。
- **CI チェック**：`.github/workflows/ci.yml` が push・プルリクエスト・手動実行時に `npm ci` + `npm run check` を実行します。デプロイはしません。

## コントリビュート

[コントリビューションガイド](https://wiki.juxitech.com/ja/community/contributing)と [Pull Request テンプレート](.github/PULL_REQUEST_TEMPLATE.md)を参照。

## 技術スタック

- [VitePress](https://vitepress.dev/) — 静的サイトジェネレーター
- [Cloudflare Pages](https://developers.cloudflare.com/pages/) — ホスティング
- [GitHub Actions](https://github.com/features/actions) — CI チェック（npm ci + npm run check）

## お問い合わせ

- 🌐 [juxitech.com](https://www.juxitech.com/ja)
- 🐙 [GitHub 組織](https://github.com/Juxi-Technology/)
- 🧠 [Hugging Face](https://huggingface.co/Juxi-Technology)
- 🛒 [JuxiTech Taobao](https://juxitechnology.taobao.com/)
- 📧 [support@juxitech.com](mailto:support@juxitech.com)
- 📧 [sales@juxitech.com](mailto:sales@juxitech.com)

[English](README.md) | [简体中文](README_zh.md) | [繁體中文](README_zh-HK.md) | [한국어](README_ko.md) | [Deutsch](README_de.md) | [Français](README_fr.md) | [Español](README_es.md) | [Italiano](README_it.md) | [Português (Brasil)](README_pt-BR.md) | [Português (Portugal)](README_pt-PT.md)