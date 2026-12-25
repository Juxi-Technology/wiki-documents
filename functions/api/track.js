// First-party event collector for wiki.juxitech.com.
// Receives {name, path, label, value} from docs/.vitepress/theme/analytics.ts and
// writes one Analytics Engine point: index1=event, blob1=event, blob2=path,
// blob3=label (search query / CTA target / feedback vote), double1=result count or feedback score.
const ALLOWED_EVENTS = new Set(['wiki_search', 'wiki_cta', 'wiki_404', 'wiki_feedback'])
const MAX_BODY = 2048

function isSameOrigin(request) {
  const origin = request.headers.get('origin')
  if (!origin) return true
  try {
    return new URL(origin).host === new URL(request.url).host
  } catch {
    return false
  }
}

export async function onRequest(context) {
  const { request, env } = context
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } })
  if (!isSameOrigin(request)) return new Response(null, { status: 403 })

  let raw
  try { raw = await request.text() } catch { return new Response(null, { status: 400 }) }
  if (raw.length > MAX_BODY) return new Response(null, { status: 413 })
  let body
  try { body = JSON.parse(raw) } catch { return new Response(null, { status: 400 }) }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return new Response(null, { status: 400 })

  const name = body.name
  if (typeof name !== 'string' || !ALLOWED_EVENTS.has(name)) return new Response(null, { status: 400 })
  const path = typeof body.path === 'string' && body.path.startsWith('/') ? body.path.slice(0, 300) : ''
  if (!path) return new Response(null, { status: 400 })
  const label = typeof body.label === 'string'
    ? body.label.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 200)
    : ''
  let value = typeof body.value === 'number' ? body.value : Number(body.value)
  if (!Number.isFinite(value)) value = 0
  value = Math.max(-1000000, Math.min(1000000, Math.round(value * 100) / 100))

  // Confirmed-404 only: docs/public/wiki-feedback.js sends this after it checks
  // the route has settled and a HEAD request returns 404. Older bundles send
  // label='' value=0 from transient NotFound renders and are rejected here.
  if (name === 'wiki_404' && (label !== 'confirmed' || value !== 1)) {
    return new Response(null, { status: 400 })
  }
  if (name === 'wiki_feedback' && label !== 'helpful' && label !== 'not_helpful') {
    return new Response(null, { status: 400 })
  }

  const ae = env && env.ANALYTICS_ENGINE
  if (!ae || typeof ae.writeDataPoint !== 'function') return new Response(null, { status: 503 })
  try {
    ae.writeDataPoint({ indexes: [name], blobs: [name, path, label], doubles: [value] })
  } catch {
    return new Response(null, { status: 500 })
  }
  return new Response(null, { status: 204 })
}
