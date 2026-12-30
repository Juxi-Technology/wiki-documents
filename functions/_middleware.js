// Cloudflare Web Analytics manual beacon for wiki.juxitech.com.
// The Web Analytics RUM site has auto_install=false; the site token belongs to that site.
// Injecting at the edge keeps the 4,785 built HTML files untouched (re-uploading them
// after a head change is slow and can exceed the Pages upload-token lifetime).
const BEACON = '<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token":"5e8e593d44874c6c952efcdc8846d887"}\'></script>'
// Feedback bar and confirmed-404 reporting live in this static file so the built
// HTML and theme chunk stay byte-identical to the previous deployment.
const FEEDBACK = '<script type="module" src="/wiki-feedback.js"></script>'

// Server-side language preference for the root homepage. The old client-side redirect
// cost a full extra navigation (Lighthouse measured 5-9s on throttled mobile). Cookie
// (set by the language switcher) wins over browser language; English is the fallback root.
const LANGUAGE_PREFIXES = ['zh-hans', 'zh-hant', 'ja', 'ko', 'de', 'fr', 'es', 'it', 'pt-br', 'pt-pt']
const BOT_RE = /(bot|crawler|spider|slurp|bingpreview|facebookexternalhit|twitterbot|discordbot|slackbot|whatsapp|applebot)/i

// Progressive-enhancement 404 content. It is injected at the start of <body>
// so a direct 404 shows immediately, before the VitePress client bundle boots
// (and remains readable with JavaScript disabled). NotFound404.vue removes
// this block on mount and takes over for the full interactive SPA experience.
const NOT_FOUND_TEXT = {
  'zh-CN': { title: '页面未找到', subtitle: '您访问的页面不存在或已被移动。', cta: '带你去首页', home: '首页', tutorials: '查看全部教程', report: '报告失效链接' },
  en: { title: 'Page Not Found', subtitle: 'The page you are looking for doesn’t exist or may have moved.', cta: 'Take me home', home: 'Home', tutorials: 'Browse Tutorials', report: 'Report a broken link' },
  'zh-HK': { title: '頁面未找到', subtitle: '您訪問的頁面不存在或已被移動。', cta: '帶你去首頁', home: '首頁', tutorials: '瀏覽全部教程', report: '回報失效連結' },
  ja: { title: 'ページが見つかりません', subtitle: 'アクセスしたページは存在しないか、移動しました。', cta: 'ホームへ', home: 'ホーム', tutorials: 'チュートリアル一覧', report: 'リンク切れを報告' },
  ko: { title: '페이지를 찾을 수 없습니다', subtitle: '요청하신 페이지가 존재하지 않거나 이동되었습니다.', cta: '홈으로', home: '홈', tutorials: '튜토리얼 보기', report: '깨진 링크 신고' },
  de: { title: 'Seite nicht gefunden', subtitle: 'Die angeforderte Seite existiert nicht oder wurde verschoben.', cta: 'Zur Startseite', home: 'Startseite', tutorials: 'Tutorials ansehen', report: 'Defekten Link melden' },
  fr: { title: 'Page introuvable', subtitle: 'La page demandée n’existe pas ou a été déplacée.', cta: 'Accueil', home: 'Accueil', tutorials: 'Voir les tutoriels', report: 'Signaler un lien cassé' },
  es: { title: 'Página no encontrada', subtitle: 'La página solicitada no existe o se ha movido.', cta: 'Ir al inicio', home: 'Inicio', tutorials: 'Ver tutoriales', report: 'Reportar enlace roto' },
  it: { title: 'Pagina non trovata', subtitle: 'La pagina richiesta non esiste o è stata spostata.', cta: 'Torna alla home', home: 'Home', tutorials: 'Vedi i tutorial', report: 'Segnala link rotto' },
  'pt-BR': { title: 'Página não encontrada', subtitle: 'A página solicitada não existe ou foi movida.', cta: 'Ir para a página inicial', home: 'Início', tutorials: 'Ver tutoriais', report: 'Reportar link quebrado' },
  'pt-PT': { title: 'Página não encontrada', subtitle: 'A página solicitada não existe ou foi movida.', cta: 'Ir para a página inicial', home: 'Início', tutorials: 'Ver tutoriais', report: 'Reportar link quebrado' },
}
const NOT_FOUND_PREFIXES = {
  'zh-hans': 'zh-CN', 'zh-hant': 'zh-HK', ja: 'ja', ko: 'ko', de: 'de', fr: 'fr', es: 'es', it: 'it', 'pt-br': 'pt-BR', 'pt-pt': 'pt-PT',
}

function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function staticNotFound(pathname) {
  const prefix = pathname.split('/')[1] || ''
  const locale = NOT_FOUND_PREFIXES[prefix]
  const t = (locale && NOT_FOUND_TEXT[locale]) || NOT_FOUND_TEXT.en
  const base = locale ? '/' + prefix + '/' : '/'
  const linkStyle = 'color:inherit;text-decoration:underline;text-underline-offset:2px'
  const report = 'https://github.com/Juxi-Technology/wiki-documents/issues'
  return (
    '<div id="static-404" lang="' + escapeHtml(locale || 'en') + '" style="display:flex;align-items:center;justify-content:center;min-height:60vh;padding:48px 24px;text-align:center;color:var(--vp-c-text-1,#1f2328);background:var(--vp-c-bg,#fff)">' +
    '<main style="max-width:640px">' +
    '<h1 class="nf-code" style="margin:0;font-size:64px;line-height:1.1;font-weight:800;letter-spacing:4px;color:var(--vp-c-brand-1,#3451b2)">404</h1>' +
    '<h2 style="margin:12px 0 8px;font-size:22px;font-weight:600">' + escapeHtml(t.title) + '</h2>' +
    '<p style="margin:0 0 20px;font-size:15px;color:var(--vp-c-text-2,#5c6370)">' + escapeHtml(t.subtitle) + '</p>' +
    '<p style="margin:0"><a href="' + base + '" style="display:inline-block;padding:10px 24px;border-radius:8px;background:var(--vp-c-brand-1,#3451b2);color:#fff;font-weight:600;text-decoration:none">' + escapeHtml(t.cta) + '</a></p>' +
    '<p style="margin-top:18px;font-size:13px;color:var(--vp-c-text-2,#5c6370)">' +
    '<a href="' + base + '" style="' + linkStyle + '">' + escapeHtml(t.home) + '</a> · ' +
    '<a href="' + base + 'tutorials/" style="' + linkStyle + '">' + escapeHtml(t.tutorials) + '</a> · ' +
    '<a href="' + report + '" style="' + linkStyle + '">' + escapeHtml(t.report) + '</a>' +
    '</p></main></div>'
  )
}

function languageFromCookie(header) {
  const match = (header || '').match(/(?:^|;\s*)wiki-lang=([^;]*)/)
  if (!match) return null
  try {
    return decodeURIComponent(match[1]).replace(/^\/+|\/+$/g, '').toLowerCase()
  } catch {
    return null
  }
}

function languageFromAcceptLanguage(header) {
  const languages = (header || '')
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().split(';')
      let q = 1
      for (const param of params) {
        const m = param.trim().match(/^q=([0-9.]+)$/)
        if (m) q = Number(m[1])
      }
      return { tag: tag.toLowerCase(), q: Number.isFinite(q) ? q : 0 }
    })
    .filter((item) => item.tag && item.q > 0)
    .sort((a, b) => b.q - a.q)
  for (const { tag } of languages) {
    if (tag === '*' || tag.startsWith('en')) return null
    if (tag.startsWith('zh')) return /^zh-(hk|tw|mo|hant)/.test(tag) ? 'zh-hant' : 'zh-hans'
    if (tag.startsWith('ja')) return 'ja'
    if (tag.startsWith('ko')) return 'ko'
    if (tag.startsWith('de')) return 'de'
    if (tag.startsWith('fr')) return 'fr'
    if (tag.startsWith('es')) return 'es'
    if (tag.startsWith('it')) return 'it'
    if (tag.startsWith('pt')) return /^pt-br/.test(tag) ? 'pt-br' : 'pt-pt'
  }
  return null
}

function preferredLanguage(request) {
  const cookie = languageFromCookie(request.headers.get('cookie'))
  if (cookie === 'en') return null
  if (cookie && LANGUAGE_PREFIXES.includes(cookie)) return cookie
  return languageFromAcceptLanguage(request.headers.get('accept-language'))
}

export async function onRequest(context) {
  const url = new URL(context.request.url)
  const method = context.request.method
  if ((method === 'GET' || method === 'HEAD') && url.pathname === '/') {
    const userAgent = context.request.headers.get('user-agent') || ''
    if (!BOT_RE.test(userAgent)) {
      const target = preferredLanguage(context.request)
      if (target) {
        const dest = new URL('/' + target + '/', url)
        dest.search = url.search
        return new Response(null, {
          status: 302,
          headers: {
            Location: dest.toString(),
            'Cache-Control': 'private, no-store',
            Vary: 'Accept-Language, Cookie',
          },
        })
      }
    }
  }
  const response = await context.next()
  const contentType = response.headers.get('content-type') || ''
  if (context.request.method !== 'GET' || !contentType.includes('text/html')) return response
  if (response.status !== 200 && response.status !== 404) return response
  const rewriter = new HTMLRewriter().on('head', {
    element(element) {
      element.append(BEACON + FEEDBACK, { html: true })
    },
  })
  if (response.status === 404) {
    const fallback = staticNotFound(url.pathname)
    rewriter.on('body', {
      element(element) {
        element.prepend(fallback, { html: true })
      },
    })
  }
  return rewriter.transform(response)
}