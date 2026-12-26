import { defineConfig } from 'vitepress'
import fs from 'node:fs'
import path from 'node:path'
import { PRODUCTS, NAMES, BLURBS, SECTION_NAMES, CATEGORY_ORDER } from './products-data.mjs'
import locales from './locales-config.mjs'

// FAQ 页 → FAQPage JSON-LD:构建期解析各语 tutorials/faq.md 的 Q/A 对
// (格式: **Q: xxx?** / **A:** yyy;fr 为 **Q :** 与 **A :**,正则兼容空白)
function buildFaqPageLd(relativePath: string) {
  if (!/tutorials\/faq\.md$/.test(relativePath)) return null
  const file = path.join(process.cwd(), 'docs/content', relativePath)
  if (!fs.existsSync(file)) return null
  const src = fs.readFileSync(file, 'utf8')
  const segs = src.split(/\*\*Q\s*:/).slice(1)
  const mainEntity = []
  for (const seg of segs) {
    const q = seg.split('**')[0].replace(/\s*\?+\s*$/, '').trim()
    const am = seg.match(/\*\*A\s*:\*\*\s*([\s\S]*?)(?=\n\*\*Q\s*:|\n---|$)/)
    if (!am) continue
    const a = am[1]
      // 答案清洗为纯文本:markdown 链接保留文字、列表记号/行内代码去掉、压缩空白
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/^\s*[-*]\s+/gm, '')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\s*\n+\s*/g, ' ')
      .trim()
    if (!q || !a) continue
    mainEntity.push({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })
  }
  if (!mainEntity.length) return null
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity }
}

// 面包屑段名(与 theme/components/Breadcrumb.vue 同源;lang 值同 config lang)
const SEG_NAMES: Record<string, Record<string, string>> = {
  tutorials: { 'zh-CN': '教程', en: 'Tutorials', 'zh-HK': '教程', ja: 'チュートリアル', ko: '튜토리얼', de: 'Tutorials', fr: 'Tutoriels', es: 'Tutoriales', it: 'Tutorial', pt: 'Tutoriais' },
  products: { 'zh-CN': '产品', en: 'Products', 'zh-HK': '產品', ja: '製品', ko: '제품', de: 'Produkte', fr: 'Produits', es: 'Productos', it: 'Prodotti', pt: 'Produtos' },
  topics: { 'zh-CN': '技术专题', en: 'Topics', 'zh-HK': '技術專題', ja: 'トピック', ko: '토픽', de: 'Themen', fr: 'Sujets', es: 'Temas', it: 'Argomenti', pt: 'Tópicos' },
  tech: { 'zh-CN': '技术文档', en: 'Tech Docs', 'zh-HK': '技術文件', ja: '技術ドキュメント', ko: '기술 문서', de: 'Technikdoku', fr: 'Documentation tech', es: 'Docs técnicos', it: 'Documentazione', pt: 'Docs Técnicos' },
  cases: { 'zh-CN': '用户案例', en: 'Cases', 'zh-HK': '用戶案例', ja: '事例', ko: '사례', de: 'Fälle', fr: 'Cas', es: 'Casos', it: 'Casi', pt: 'Casos' },
  community: { 'zh-CN': '社区', en: 'Community', 'zh-HK': '社區', ja: 'コミュニティ', ko: '커뮤니티', de: 'Community', fr: 'Communauté', es: 'Comunidad', it: 'Community', pt: 'Comunidade' },
  downloads: { 'zh-CN': '下载', en: 'Downloads', 'zh-HK': '下載', ja: 'ダウンロード', ko: '다운로드', de: 'Downloads', fr: 'Téléchargements', es: 'Descargas', it: 'Download', pt: 'Downloads' },
  about: { 'zh-CN': '关于我们', en: 'About', 'zh-HK': '關於我們', ja: '私たちについて', ko: '소개', de: 'Über uns', fr: 'À propos', es: 'Sobre nosotros', it: 'Chi siamo', pt: 'Sobre' },
}
const HOME_NAMES: Record<string, string> = { 'zh-CN': '首页', en: 'Home', 'zh-HK': '首頁', ja: 'ホーム', ko: '홈', de: 'Start', fr: 'Accueil', es: 'Inicio', it: 'Home', pt: 'Início' }

// 语言目录 → config lang 值(PageData 没有 lang 字段,须由 relativePath 推导)
const LANG_CODE: Record<string, string> = { 'zh-hans': 'zh-CN', 'zh-hant': 'zh-HK', ja: 'ja', ko: 'ko', de: 'de', fr: 'fr', es: 'es', it: 'it', 'pt-br': 'pt-BR', 'pt-pt': 'pt-PT' }

// Open Graph locale(og:locale 标准格式 language_TERRITORY)
const OG_LOCALE: Record<string, string> = { en: 'en_US', 'zh-CN': 'zh_CN', 'zh-HK': 'zh_HK', ja: 'ja_JP', ko: 'ko_KR', de: 'de_DE', fr: 'fr_FR', es: 'es_ES', it: 'it_IT', 'pt-BR': 'pt_BR', 'pt-PT': 'pt_PT' }
function langOf(relativePath: string) {
  return LANG_CODE[relativePath.split('/')[0]] || 'en'
}
// 各语言站点名:用于 <title> 后缀与 og:site_name。
// 此前 <title> 后缀取全局 title('钜犀科技 Wiki'),英文/日文/德文页标题也带中文后缀,不利英文搜索
const SITE_BRAND: Record<string, string> = { 'zh-hans': '钜犀科技 Wiki', 'zh-hant': '鉅犀科技 Wiki' }
const brandOf = (relativePath: string) => SITE_BRAND[relativePath.split('/')[0]] || 'Juxi Technology Wiki'

// 面包屑 JSON-LD:按 URL 段生成(站点根 → 各段 → 当前页),skip 首页;
// 中间段名按当前语言映射,item 保留语言前缀(否则 zh 页面面包屑指向 en URL)
function buildBreadcrumbLd(url: string, title: string, lang: string) {
  if (url === '/' || url === '') return null
  const segs = url.split('/').filter(Boolean)
  const LANG_SEGS = ['zh-hans', 'zh-hant', 'ja', 'ko', 'de', 'fr', 'es', 'it', 'pt-br', 'pt-pt']
  const langSeg = LANG_SEGS.includes(segs[0]) ? segs.shift() : ''
  if (!segs.length) return null
  const items = [{ '@type': 'ListItem', position: 1, name: HOME_NAMES[lang] || 'Home', item: 'https://wiki.juxitech.com/' }]
  let acc = ''
  for (let i = 0; i < segs.length; i++) {
    acc += '/' + segs[i]
    // 单段区页(/products/、/tutorials/ 等)末项用区名,与子页面包屑链一致;其余末项用页面 title
    const isSectionRoot = i === segs.length - 1 && segs.length === 1 && !!SEG_NAMES[segs[i]]?.[lang]
    const name = i === segs.length - 1 ? (isSectionRoot ? SEG_NAMES[segs[i]][lang] : title) : (SEG_NAMES[segs[i]]?.[lang] || segs[i])
    // 最后一项必须等于页面自身 URL(canonical):url 参数保留尾斜杠(index 页 /about/)
    const item = i === segs.length - 1 ? 'https://wiki.juxitech.com' + url
      : 'https://wiki.juxitech.com' + (langSeg ? '/' + langSeg : '') + acc
    items.push({ '@type': 'ListItem', position: i + 2, name, item })
  }
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items }
}

// 全局 head:SEO 基础标签(baidu 验证 + Open Graph + Twitter Card)
// canonical 不在此处:逐页 unique canonical 由 transformHead 生成(此前钉死首页导致全站声明首页)
const globalHead = [
  ['meta', { name: 'baidu-site-verification', content: 'codeva-Lzl2d4xzcv' }],
  // favicon 复用现有 logo(此前缺失,浏览器访问会 404;PNG 可直接作 favicon)
  ['link', { rel: 'icon', type: 'image/png', href: '/images/logos/logo-black-96.png' }],
  ['link', { rel: 'apple-touch-icon', href: '/images/logos/apple-touch-icon.png' }],
  ['meta', { property: 'og:type', content: 'website' }],
  // og:image 逐页注入(产品页=产品卡图,产品中心=旗舰图,其余=品牌 logo),见 transformHead
  ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ['meta', { name: 'robots', content: 'index, follow' }],
  // Page views: Cloudflare Web Analytics beacon is injected by functions/_middleware.js.
  // Custom events: /api/track -> Pages Function -> Workers Analytics Engine (juxi_wiki_events).
]


// ---- hreflang:注入 11 语言 alternate + x-default(多语 SEO 必备)----
const HREFLANG_LANGS = ['', 'zh-hans', 'zh-hant', 'ja', 'ko', 'de', 'fr', 'es', 'it', 'pt-br', 'pt-pt']

// PageData 没有 url 字段(types/shared.d.ts),必须由 relativePath 推导站点路径;
// 此前用 pageData.url 取到 undefined → hreflang 全部错指站点根(多语 SEO 失效)
function pageUrlOf(relativePath: string) {
  if (relativePath === 'index.md') return '/'
  let p = relativePath.replace(/\.md$/, '')
  // index 页的真实 URL 是目录路径(带尾斜杠),hreflang 目标必须精确匹配
  if (p.endsWith('/index')) p = p.slice(0, -6) + '/'
  return '/' + p
}

function injectHreflang(pageData: { relativePath: string }) {
  const u = pageUrlOf(pageData.relativePath)
  const seg = u.split('/')[1]
  const hasLang = HREFLANG_LANGS.includes(seg)
  const core = hasLang ? '/' + u.split('/').slice(2).join('/') : u
  const seen = new Set()
  const heads = HREFLANG_LANGS.map((l) => {
    const href = 'https://wiki.juxitech.com' + (l ? '/' + l : '') + core
    const langCode = l === '' ? 'en' : (l === 'zh-hans' ? 'zh-Hans' : l === 'zh-hant' ? 'zh-HK' : l === 'pt-br' ? 'pt-BR' : l === 'pt-pt' ? 'pt-PT' : l)
    return ['link', { rel: 'alternate', hreflang: langCode, href: href }]
  }).concat([['link', { rel: 'alternate', hreflang: 'x-default', href: 'https://wiki.juxitech.com' + core }]])
  return heads
}

export default defineConfig({
  srcDir: 'content',
  vite: {
    publicDir: 'public',
  },
  // 正文图片懒加载:SSR 阶段给 markdown 图片注入 loading="lazy" + decoding="async",
  // 视口外图片滚动到才下载(教程页 29 图不再一次性全下)
  markdown: {
    config(md) {
      const defaultImage = md.renderer.rules.image
      md.renderer.rules.image = (tokens, idx, options, env, self) => {
        const token = tokens[idx]
        token.attrSet('loading', 'lazy')
        token.attrSet('decoding', 'async')
        return defaultImage(tokens, idx, options, env, self)
      }
    },
  },
  lang: 'zh-CN',
  title: '钜犀科技 Wiki',
  description: '钜犀科技产品教程与文档中心',
  base: '/',
  // 内置 sitemap 生成:从构建页面自动产出 sitemap.xml(hostname 用线上域名)
  // 取代原手工维护的 public/sitemap.xml(内容增删会脱节)
  sitemap: {
    hostname: 'https://wiki.juxitech.com',
  },
  cleanUrls: true,
  ignoreDeadLinks: [/^https?:\/\/localhost\b/, /^\/downloads\//],
  lastUpdated: true,
  // public/ 下的 .md 是历史遗留占位/草稿(飞书链接),不应渲染为页面
  srcExclude: [
    'public/**/*.md',
  ],
  head: globalHead,
  locales,

  themeConfig: {
    logo: {
      light: '/images/logos/logo-black-96.png',
      dark: '/images/logos/logo-white-96.png',
    },
    // 三语 nav/sidebar 定义在各 locales.themeConfig 中,这里只放公共 logo
  },
  transformHead({ pageData }) {
    const base = 'https://wiki.juxitech.com'
    // 首页 = 各语树根 index.md(root 或 {lang}/index.md);目录 index(tutorials/index.md 等)不算首页
    const segs = pageData.relativePath.split('/')
    const isHome = segs.length === 1 ? segs[0] === 'index.md'
      : (segs.length === 2 && segs[1] === 'index.md' && !!LANG_CODE[segs[0]])
    const faqLd = buildFaqPageLd(pageData.relativePath)
    const pageLang = langOf(pageData.relativePath)
    const breadcrumbLd = buildBreadcrumbLd(pageUrlOf(pageData.relativePath), pageData.title || '', pageLang)
    // 产品页/产品中心的页面识别(og:image 与 Product/CollectionPage ld 共用)
    const isProductsHub = /^(?:[a-z-]+\/)?products\/index\.md$/.test(pageData.relativePath)
    const prodSlug = isProductsHub
      ? undefined
      : /^(?:[a-z-]+\/)?products\/([a-z0-9-]+)\.md$/.exec(pageData.relativePath)?.[1]
    const prodDef = prodSlug ? PRODUCTS.find((p) => p.slug === prodSlug) : undefined
    let ld
    if (isHome) {
      ld = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: '钜犀科技 Juxi Technology',
        url: base + '/',
        logo: base + '/images/logos/logo-black.png',
        description: '机器人与 AI 硬件的开放文档平台 — 机械臂、传感器、配件产品教程与技术文档',
        sameAs: [
          'https://github.com/Juxi-Technology',
          'https://huggingface.co/Juxi-Technology',
          'https://space.bilibili.com/3546906737248821',
          'https://www.juxitech.com',
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          email: 'support@juxitech.com',
          contactType: 'customer service',
        },
      }
    } else if (faqLd) {
      // FAQ 页用 FAQPage 替代 Article(富媒体收割 + AI 引用,避免类型混杂)
      ld = faqLd
    } else if (/^(?:[a-z-]+\/)?products\/index\.md$/.test(pageData.relativePath)) {
      // 产品中心:CollectionPage + ItemList(聚合页语义 + 富结果;此前落进通用 Article)
      const reSegs2 = pageData.relativePath.split('/')
      const dirKey2 = LANG_CODE[reSegs2[0]] ? reSegs2[0] : 'en'
      const langPrefix2 = dirKey2 === 'en' ? '' : '/' + dirKey2
      ld = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: pageData.title || 'Products',
        description: pageData.description || '',
        url: base + pageUrlOf(pageData.relativePath),
        inLanguage: pageLang,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: PRODUCTS.length,
          itemListElement: PRODUCTS.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: NAMES[p.slug][dirKey2] || p.slug,
            url: `${base}${langPrefix2}/products/${p.slug}`,
            image: `${base}/images/categories/${p.img}`,
            description: BLURBS[p.slug][dirKey2] || '',
          })),
        },
      }
    } else if (prodDef) {
      // 产品页:Product 结构化数据(不含 offers/价格——站点不展示价格,无富结果诉求)
      const reSegsP = pageData.relativePath.split('/')
      const dirKeyP = LANG_CODE[reSegsP[0]] ? reSegsP[0] : 'en'
      ld = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: NAMES[prodDef.slug][dirKeyP] || pageData.title || prodDef.slug,
        description: pageData.description || BLURBS[prodDef.slug][dirKeyP] || '',
        image: `${base}/images/categories/${prodDef.img}`,
        url: base + pageUrlOf(pageData.relativePath),
        brand: { '@type': 'Brand', name: brandOf(pageData.relativePath) },
        category: SECTION_NAMES[dirKeyP]?.[CATEGORY_ORDER.indexOf(prodDef.category)] || prodDef.category,
        inLanguage: pageLang,
      }
    } else {
      ld = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: pageData.title || 'Juxi Technology Wiki',
        description: pageData.description || '',
        url: base + '/' + pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, ''),
        // git 最后修改时间(毫秒时间戳,getGitTimestamp 返回 +new Date)→ ISO8601
        ...(pageData.lastUpdated ? { dateModified: new Date(pageData.lastUpdated).toISOString() } : {}),
        publisher: {
          '@type': 'Organization',
          name: 'Juxi Technology',
          url: base + '/',
        },
        inLanguage: pageLang,
      }
    }
    const heads: any[] = [
      // 逐页 canonical(与 hreflang 同一 URL 推导,404 等虚拟页不注入)
      !pageData.isNotFound && ['link', { rel: 'canonical', href: base + pageUrlOf(pageData.relativePath) }],
      // hreflang:11 语言 alternate + x-default(置顶,爬虫优先识别语言对应);
      // 404 虚拟页无对应内容,跳过(与 canonical 同步)
      ...(pageData.isNotFound ? [] : injectHreflang(pageData)),
      ['script', { type: 'application/ld+json' }, JSON.stringify(ld)],
    ].filter(Boolean)
    // 页面级 Open Graph(索引页与 404 跳过:与 canonical 同步)
    if (!pageData.isNotFound) {
      // 复刻 VitePress 的 <title> 规则:frontmatter titleTemplate 优先;
      // 页面 title 与站点 title 相同(zh 首页)或缺失时不加后缀,避免 "X | X"
      const tpl = (pageData as any).frontmatter?.titleTemplate
      const siteTitle = brandOf(pageData.relativePath)
      const pgTitle = pageData.title || ''
      const ogTitle = tpl
        ? (String(tpl).includes(':title') ? String(tpl).replace(/:title/g, pgTitle)
          : (pgTitle ? pgTitle + ' | ' + String(tpl) : String(tpl)))
        : (!pgTitle || pgTitle === siteTitle ? siteTitle : pgTitle + ' | ' + siteTitle)
      heads.push(
        ['meta', { property: 'og:title', content: ogTitle }],
        ['meta', { property: 'og:description', content: pageData.description || 'Juxi Technology Wiki' }],
        ['meta', { property: 'og:url', content: base + pageUrlOf(pageData.relativePath) }],
        ['meta', { property: 'og:locale', content: OG_LOCALE[LANG_CODE[pageData.relativePath.split('/')[0]] || 'en'] || 'en_US' }],
        ['meta', { property: 'og:site_name', content: brandOf(pageData.relativePath) }],
      )
      // og:image/twitter:image 逐页:产品页=该产品卡图,产品中心=旗舰(SO-ARM101)卡图,其余=品牌 logo
      const ogImg = prodDef ? prodDef.img : (isProductsHub ? 'SO-ARM101.png' : null)
      const ogImgUrl = ogImg ? `${base}/images/categories/${ogImg}` : `${base}/images/logos/logo-black.png`
      heads.push(
        ['meta', { property: 'og:image', content: ogImgUrl }],
        ['meta', { name: 'twitter:image', content: ogImgUrl }],
      )
    }
    // keywords:frontmatter 带 keywords 的页面补 meta(百度等仍读取)
    const kw = (pageData as any).frontmatter?.keywords
    if (Array.isArray(kw) && kw.length) heads.push(['meta', { name: 'keywords', content: kw.join(', ') }])
    if (breadcrumbLd) heads.push(['script', { type: 'application/ld+json' }, JSON.stringify(breadcrumbLd)])
    return heads
  },
})
