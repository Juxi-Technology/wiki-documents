/**
 * First-party analytics helpers for the wiki.
 * Page views are handled by Cloudflare Web Analytics (injected by the Pages project).
 * These helpers only send the custom events used by the analytics dashboard:
 *   wiki_search  label = query, value = number of results
 *   wiki_cta     label = store/taobao host+path (outbound store CTA click)
 *   wiki_404     path = the missing URL
 * They post to the Pages Function at /api/track. Never let analytics break the UI.
 */

type WikiEventName = 'wiki_search' | 'wiki_cta' | 'wiki_404'

const ENDPOINT = '/api/track'

export function trackWikiEvent(name: WikiEventName, label = '', value = 0): void {
  if (typeof window === 'undefined') return
  try {
    const payload = JSON.stringify({
      name,
      path: window.location.pathname,
      label: String(label).slice(0, 200),
      value: Number.isFinite(value) ? Math.round(value) : 0,
    })
    if (typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([payload], { type: 'text/plain;charset=UTF-8' })
      if (navigator.sendBeacon(ENDPOINT, blob)) return
    }
    void fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    }).catch(() => {})
  } catch {
    // Analytics must never affect navigation or search.
  }
}

function isStoreCta(anchor: HTMLAnchorElement): boolean {
  try {
    const url = new URL(anchor.href, window.location.href)
    if (url.protocol !== 'https:') return false
    return url.hostname === 'juxitech.com' || url.hostname === 'www.juxitech.com' || url.hostname.endsWith('.taobao.com')
  } catch {
    return false
  }
}

/** Delegated click listener: outbound store / Taobao links are CTA clicks. */
export function installCtaTracking(): () => void {
  if (typeof document === 'undefined') return () => {}
  const onClick = (event: MouseEvent) => {
    const target = event.target
    if (!(target instanceof Element)) return
    const anchor = target.closest('a[href]')
    if (!(anchor instanceof HTMLAnchorElement) || !isStoreCta(anchor)) return
    const url = new URL(anchor.href, window.location.href)
    const kind = url.hostname.endsWith('.taobao.com') ? 'taobao' : 'store'
    trackWikiEvent('wiki_cta', `${kind}:${url.hostname}${url.pathname}`)
  }
  document.addEventListener('click', onClick, true)
  return () => document.removeEventListener('click', onClick, true)
}
