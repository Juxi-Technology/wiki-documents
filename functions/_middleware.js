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
  return new HTMLRewriter()
    .on('head', {
      element(element) {
        element.append(BEACON + FEEDBACK, { html: true })
      },
    })
    .transform(response)
}