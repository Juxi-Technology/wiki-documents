// Per-page feedback bar and confirmed-404 reporting for wiki.juxitech.com.
// Injected by functions/_middleware.js on HTML responses so the 4,785 built
// HTML files and theme chunk stay unchanged between deploys.
const REPO = 'https://github.com/Juxi-Technology/wiki-documents'
const TEXT = {
  en: { q: 'Was this page helpful?', helpful: 'Helpful', notHelpful: 'Not helpful', thanks: 'Thanks for the feedback.', edit: 'Edit this page', report: 'Report a doc issue' },
  'zh-hans': { q: '这个页面有帮助吗？', helpful: '有帮助', notHelpful: '没帮助', thanks: '感谢反馈。', edit: '编辑此页', report: '报告文档问题' },
  'zh-hant': { q: '這個頁面有幫助嗎？', helpful: '有幫助', notHelpful: '沒有幫助', thanks: '感謝回饋。', edit: '編輯此頁', report: '回報文件問題' },
  ja: { q: 'このページは役に立ちましたか？', helpful: '役に立った', notHelpful: '役に立たなかった', thanks: 'フィードバックありがとうございます。', edit: 'このページを編集', report: 'ドキュメントの問題を報告' },
  ko: { q: '이 페이지가 도움이 되었나요?', helpful: '도움이 됨', notHelpful: '도움이 되지 않음', thanks: '피드백 감사합니다.', edit: '이 페이지 편집', report: '문서 문제 신고' },
  de: { q: 'War diese Seite hilfreich?', helpful: 'Hilfreich', notHelpful: 'Nicht hilfreich', thanks: 'Vielen Dank für Ihr Feedback.', edit: 'Diese Seite bearbeiten', report: 'Dokumentationsproblem melden' },
  fr: { q: 'Cette page vous a-t-elle été utile ?', helpful: 'Utile', notHelpful: 'Pas utile', thanks: 'Merci pour votre retour.', edit: 'Modifier cette page', report: 'Signaler un problème de documentation' },
  es: { q: '¿Te resultó útil esta página?', helpful: 'Útil', notHelpful: 'No útil', thanks: 'Gracias por tu opinión.', edit: 'Editar esta página', report: 'Informar de un problema de documentación' },
  it: { q: 'Questa pagina ti è stata utile?', helpful: 'Utile', notHelpful: 'Non utile', thanks: 'Grazie per il feedback.', edit: 'Modifica questa pagina', report: 'Segnala un problema di documentazione' },
  'pt-br': { q: 'Esta página foi útil?', helpful: 'Útil', notHelpful: 'Não útil', thanks: 'Obrigado pelo feedback.', edit: 'Editar esta página', report: 'Relatar um problema na documentação' },
  'pt-pt': { q: 'Esta página foi útil?', helpful: 'Útil', notHelpful: 'Não útil', thanks: 'Obrigado pelo seu feedback.', edit: 'Editar esta página', report: 'Comunicar um problema na documentação' },
}
const STYLE = [
  '.wiki-feedback { margin: 32px 0 8px; padding: 16px 20px; border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg-soft); }',
  '.wiki-feedback__top { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }',
  '.wiki-feedback__title { font-size: 14px; font-weight: 600; margin-right: 4px; }',
  '.wiki-feedback__btn { padding: 4px 12px; border: 1px solid var(--vp-c-border); border-radius: 999px; font-size: 13px; color: var(--vp-c-text-1); background: var(--vp-c-bg); cursor: pointer; transition: border-color .2s, color .2s; }',
  '.wiki-feedback__btn:hover:not(:disabled) { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); }',
  '.wiki-feedback__btn:disabled { cursor: default; opacity: .75; }',
  '.wiki-feedback__btn.is-chosen { border-color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); opacity: 1; }',
  '.wiki-feedback__thanks { font-size: 13px; color: var(--vp-c-text-2); }',
  '.wiki-feedback__links { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--vp-c-divider); font-size: 13px; }',
  '.wiki-feedback__links a { color: var(--vp-c-text-2); text-decoration: none; }',
  '.wiki-feedback__links a:hover { color: var(--vp-c-brand-1); text-decoration: underline; text-underline-offset: 2px; }',
].join('\n')

function localeKey() {
  const seg = location.pathname.split('/')[1]
  return Object.prototype.hasOwnProperty.call(TEXT, seg) ? seg : 'en'
}

function track(name, label, value) {
  try {
    const payload = JSON.stringify({ name, path: location.pathname, label, value })
    const blob = new Blob([payload], { type: 'text/plain;charset=UTF-8' })
    if (typeof navigator.sendBeacon === 'function' && navigator.sendBeacon('/api/track', blob)) return
    fetch('/api/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: payload, keepalive: true }).catch(() => {})
  } catch {}
}

function addStyle() {
  if (document.getElementById('wiki-feedback-style')) return
  const style = document.createElement('style')
  style.id = 'wiki-feedback-style'
  style.textContent = STYLE
  document.head.appendChild(style)
}

function mdPath() {
  const rel = decodeURIComponent(location.pathname).replace(/^\/+/, '')
  if (!rel) return 'index.md'
  return rel.endsWith('/') ? rel + 'index.md' : rel + '.md'
}

// Feedback is only useful on documentation articles. Home pages, section
// hubs/index pages, product/store pages, community, about and downloads are
// intentionally excluded.
function feedbackEligible() {
  const seg = location.pathname.split('/')[1]
  let p = location.pathname
  if (seg && Object.prototype.hasOwnProperty.call(TEXT, seg)) p = p.slice(seg.length + 1) || '/'
  if (p.endsWith('/')) return false
  return /^\/(?:tutorials|topics|tech)\/.+/.test(p)
}

function addFeedback() {
  const doc = document.querySelector('.vp-doc')
  if (!doc || document.querySelector('.nf-code')) return
  const existing = document.querySelector('[data-wiki-feedback]')
  if (!feedbackEligible()) {
    if (existing) existing.remove()
    return
  }
  if (existing) {
    if (existing.getAttribute('data-wiki-feedback-for') === location.pathname) return
    existing.remove()
  }
  const t = TEXT[localeKey()] || TEXT.en
  addStyle()
  const aside = document.createElement('aside')
  aside.className = 'wiki-feedback'
  aside.setAttribute('data-wiki-feedback', '')
  aside.setAttribute('data-wiki-feedback-for', location.pathname)
  aside.setAttribute('aria-label', t.q)
  const top = document.createElement('div')
  top.className = 'wiki-feedback__top'
  const title = document.createElement('span')
  title.className = 'wiki-feedback__title'
  title.textContent = t.q
  top.appendChild(title)
  const thanks = document.createElement('span')
  thanks.className = 'wiki-feedback__thanks'
  thanks.setAttribute('role', 'status')
  thanks.hidden = true
  let voted = ''
  const buttons = []
  for (const [kind, label] of [['helpful', t.helpful], ['not_helpful', t.notHelpful]]) {
    const b = document.createElement('button')
    b.className = 'wiki-feedback__btn'
    b.type = 'button'
    b.setAttribute('data-vote', kind)
    b.textContent = label
    b.addEventListener('click', () => {
      if (voted) return
      voted = kind
      buttons.forEach((x) => { x.disabled = true })
      b.classList.add('is-chosen')
      thanks.textContent = t.thanks
      thanks.hidden = false
      track('wiki_feedback', kind, kind === 'helpful' ? 1 : -1)
    })
    buttons.push(b)
    top.appendChild(b)
  }
  top.appendChild(thanks)
  const links = document.createElement('div')
  links.className = 'wiki-feedback__links'
  const h1 = document.querySelector('.vp-doc h1')
  const pageTitle = (h1 && h1.innerText ? h1.innerText : document.title).trim()
  const url = location.origin + location.pathname
  const edit = document.createElement('a')
  edit.href = REPO + '/edit/main/docs/content/' + mdPath().split('/').map(encodeURIComponent).join('/')
  edit.target = '_blank'; edit.rel = 'noopener noreferrer'; edit.textContent = t.edit + ' ↗'
  const report = document.createElement('a')
  report.href = REPO + '/issues/new?template=bug-report.md&title=' + encodeURIComponent('[Doc] ' + pageTitle) + '&url=' + encodeURIComponent(url)
  report.target = '_blank'; report.rel = 'noopener noreferrer'; report.textContent = t.report + ' ↗'
  links.append(edit, report)
  aside.append(top, links)
  doc.appendChild(aside)
}

let sidebarScrolledFor = ''
function scrollSidebarToActive() {
  const sb = document.querySelector('.VPSidebar')
  if (!sb) { sidebarScrolledFor = ''; return }
  const active = sb.querySelector('a[aria-current="page"]')
  if (!active) { sidebarScrolledFor = ''; return }
  // Wait for the sidebar to finish updating to this route (old active may linger).
  const norm = (s) => decodeURIComponent(s).replace(/\/+$/, '') || '/'
  if (norm(active.getAttribute('href') || '') !== norm(location.pathname)) return
  if (sidebarScrolledFor === location.pathname) return
  if (!sb.clientHeight) return
  const sr = sb.getBoundingClientRect()
  const ar = active.getBoundingClientRect()
  const pad = 28
  if (ar.top < sr.top + pad || ar.bottom > sr.bottom - pad) {
    sb.scrollTop = Math.max(0, sb.scrollTop + (ar.top - sr.top) - (sb.clientHeight - ar.height) / 2)
  }
  sidebarScrolledFor = location.pathname
}

let scheduled404 = ''
function check() {
  scrollSidebarToActive()
  if (document.querySelector('.nf-code')) {
    if (scheduled404 !== location.pathname) {
      const p = location.pathname
      scheduled404 = p
      setTimeout(async () => {
        if (scheduled404 !== p || location.pathname !== p || !document.querySelector('.nf-code')) return
        try {
          const res = await fetch(p + location.search, { method: 'HEAD', cache: 'no-store' })
          if (res.status === 404 && scheduled404 === p && location.pathname === p && document.querySelector('.nf-code')) {
            track('wiki_404', 'confirmed', 1)
          }
        } catch {}
      }, 800)
    }
    return
  }
  scheduled404 = ''
  addFeedback()
}

function start() {
  addStyle()
  check()
  new MutationObserver(check).observe(document.body, { childList: true, subtree: true })
}

if (document.readyState === 'complete') setTimeout(start, 0)
else window.addEventListener('load', () => setTimeout(start, 0), { once: true })
