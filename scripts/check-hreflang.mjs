#!/usr/bin/env node
// hreflang target-existence gate (CI): for every content page, all language
// alternates and x-default produced by injectHreflang() in
// docs/.vitepress/config.ts must resolve to an actual Markdown source page.
// It runs before the build (no dist needed). Usage: node scripts/check-hreflang.mjs [rootDir]
import fs from 'node:fs'
import path from 'node:path'

const root = process.argv[2] || process.cwd()
const contentDir = path.join(root, 'docs/content')
const configFile = path.join(root, 'docs/.vitepress/config.ts')
if (!fs.existsSync(contentDir) || !fs.existsSync(configFile)) {
  console.error('[hreflang] missing docs/content or docs/.vitepress/config.ts')
  process.exit(1)
}

// Follow the language list in config.ts so this check cannot silently drift.
const cfg = fs.readFileSync(configFile, 'utf8')
const m = cfg.match(/const HREFLANG_LANGS\s*=\s*\[([^\]]*)\]/)
if (!m) {
  console.error('[hreflang] HREFLANG_LANGS not found in config.ts')
  process.exit(1)
}
const LANGS = [...m[1].matchAll(/'([^']*)'/g)].map((x) => x[1])
if (!LANGS.includes('') || LANGS.length < 2) {
  console.error('[hreflang] HREFLANG_LANGS is missing the English default or locale list')
  process.exit(1)
}

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, e.name)
    if (e.isDirectory()) { if (!e.isSymbolicLink()) walk(fp, out) }
    else if (e.name.endsWith('.md')) out.push(fp)
  }
  return out
}

// Keep this in sync with pageUrlOf() in docs/.vitepress/config.ts.
function pageUrl(rel) {
  if (rel === 'index.md') return '/'
  let p = rel.replace(/\.md$/, '')
  if (p.endsWith('/index')) p = p.slice(0, -6) + '/'
  return '/' + p
}

const files = walk(contentDir).map((f) => path.relative(contentDir, f).split(path.sep).join('/'))
const routes = new Set(files.map(pageUrl))
const missing = []
let total = 0
for (const rel of files) {
  const u = pageUrl(rel)
  const seg = u.split('/')[1]
  const hasLang = LANGS.includes(seg)
  const core = hasLang ? '/' + u.split('/').slice(2).join('/') : u
  for (const l of LANGS) {
    const target = (l ? '/' + l : '') + core
    total++
    if (!routes.has(target)) missing.push(`${rel} -> ${l || 'en'} ${target}`)
  }
  total++
  if (!routes.has(core)) missing.push(`${rel} -> x-default ${core}`)
}

if (missing.length) {
  console.error(`[hreflang] ${missing.length} missing targets out of ${total}:`)
  missing.slice(0, 50).forEach((x) => console.error('  ', x))
  process.exit(1)
}
console.log(`[hreflang] all ${files.length} pages × ${LANGS.length + 1} targets resolve (${total} links)`)
