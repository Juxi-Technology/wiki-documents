// 部署前守门:统计 docs/.vitepress/dist 里会被 Pages 计入的文件数与单文件大小。
// Pages Free 上限 20,000 文件/站、25 MiB/文件;付费计划 100,000 文件(项目设置 PAGES_WRANGLER_MAJOR_VERSION=4)。
// 计数口径与 wrangler pages deploy 的上传日志一致:_headers/_redirects/_routes.json 不计入。
// 升级付费计划后,用 WIKI_MAX_FILES=99900 WIKI_WARN_FILES=95000 调高阈值(默认 19900/19000)。
// 用法:node scripts/check-dist-budget.mjs [distDir]
import fs from 'node:fs'
import path from 'node:path'

const root = process.argv[2] || path.join(process.cwd(), 'docs/.vitepress/dist')
const MAX_FILES = Number(process.env.WIKI_MAX_FILES || 19900)
const WARN_FILES = Number(process.env.WIKI_WARN_FILES || 19000)
const MAX_FILE_BYTES = 25 * 1024 * 1024
const WARN_FILE_BYTES = 20 * 1024 * 1024
const IGNORED = new Set(['_headers', '_redirects', '_routes.json'])

if (!fs.existsSync(root)) {
  console.error(`[dist] not found: ${root}`)
  process.exit(1)
}

const files = []
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, e.name)
    if (e.isDirectory()) walk(fp)
    else if (e.isFile()) {
      const rel = path.relative(root, fp).split(path.sep).join('/')
      if (IGNORED.has(rel)) continue
      files.push({ rel, size: fs.statSync(fp).size })
    }
  }
}
walk(root)

const mib = (n) => (n / 1048576).toFixed(2) + ' MiB'
const fmt = (n) => n.toLocaleString('en-US')
const top = new Map()
for (const f of files) {
  const first = f.rel.includes('/') ? f.rel.split('/')[0] + '/' : '(root)'
  top.set(first, (top.get(first) || 0) + 1)
}
const topSorted = [...top].sort((a, b) => b[1] - a[1])
const html = files.filter((f) => f.rel.endsWith('.html')).length

console.log(`[dist] ${fmt(files.length)} files (${fmt(html)} HTML) | Pages Free limit 20,000 | guard ${fmt(MAX_FILES)} | headroom ${fmt(20000 - files.length)}`)
console.log(`[dist] top-level: ${topSorted.slice(0, 10).map(([k, n]) => `${k} ${fmt(n)}`).join(' · ')}${topSorted.length > 10 ? ` · rest ${fmt(topSorted.slice(10).reduce((a, [, n]) => a + n, 0))}` : ''}`)
console.log(`[dist] largest: ${[...files].sort((a, b) => b.size - a.size).slice(0, 5).map((f) => `${f.rel} ${mib(f.size)}`).join(' · ')}`)

const errors = []
const warnings = []
if (files.length > MAX_FILES) {
  errors.push(`file count ${fmt(files.length)} exceeds guard ${fmt(MAX_FILES)} (Pages Free limit 20,000).`)
} else if (files.length >= WARN_FILES) {
  warnings.push(`file count ${fmt(files.length)} is within ${fmt(MAX_FILES - files.length)} of the guard ${fmt(MAX_FILES)}.`)
}
for (const f of files) {
  if (f.size > MAX_FILE_BYTES) errors.push(`${f.rel} is ${mib(f.size)} — over the 25 MiB Pages per-file limit.`)
  else if (f.size >= WARN_FILE_BYTES) warnings.push(`${f.rel} is ${mib(f.size)} — near the 25 MiB per-file limit.`)
}

if (warnings.length) {
  console.warn(`[dist] ${warnings.length} warning(s):`)
  for (const w of warnings) console.warn(`  - ${w}`)
}
if (errors.length) {
  console.error(`[dist] FAILED — ${errors.length} budget violation(s):`)
  for (const e of errors) console.error(`  - ${e}`)
  console.error(`\n  See README "File budget and adding new products". Large files: move them to R2; too many files: clean up, or upgrade the Pages plan and raise WIKI_MAX_FILES.`)
  process.exit(1)
}
console.log('[dist] budget OK')
