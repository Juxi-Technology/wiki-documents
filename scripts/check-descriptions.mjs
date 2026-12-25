// 页面 description 完整性检查：docs/content/**/*.md 必须有非空 frontmatter description。
// 缺描述时，VitePress 的 meta description / og:description 会回退到站点默认值，
// 导致搜索摘要无法反映页面内容（P0-4）。用法：node scripts/check-descriptions.mjs [rootDir]
import fs from 'node:fs'
import path from 'node:path'

const root = process.argv[2] || process.cwd()
const contentDir = path.join(root, 'docs/content')

if (!fs.existsSync(contentDir)) {
  console.error('not found:', contentDir)
  process.exit(1)
}

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, e.name)
    if (e.isDirectory()) walk(fp, out)
    else if (e.name.endsWith('.md')) out.push(fp)
  }
  return out
}

function descriptionOf(src) {
  const fm = src.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)
  if (!fm) return null
  const m = fm[1].match(/^description:[ \t]*(.*)$/m)
  if (!m) return null
  const value = m[1].trim()
  if (!value || value === '\"\"' || value === "''" || value === 'null' || value === '~') return null
  return value
}

function hasEmbeddedDoubleQuote(value) {
  let inner = value
  if (inner.length >= 2 && (
    (inner.startsWith('"') && inner.endsWith('"')) ||
    (inner.startsWith("'") && inner.endsWith("'"))
  )) inner = inner.slice(1, -1)
  return inner.includes('"') || inner.includes('\\"')
}

const files = walk(contentDir)
const missing = []
const embeddedQuotes = []
for (const f of files) {
  const src = fs.readFileSync(f, 'utf8')
  const desc = descriptionOf(src)
  if (desc === null) missing.push(path.relative(root, f))
  else if (hasEmbeddedDoubleQuote(desc)) embeddedQuotes.push(path.relative(root, f))
}

if (missing.length) {
  console.error(`[description] ${missing.length} of ${files.length} md files lack a non-empty frontmatter description:`)
  missing.slice(0, 50).forEach((x) => console.error('  ', x))
  if (missing.length > 50) console.error(`  ... and ${missing.length - 50} more`)
  process.exit(1)
}
if (embeddedQuotes.length) {
  console.error(`[description] ${embeddedQuotes.length} md files contain ASCII double quotes inside description; VitePress emits an unescaped content="" attribute, which truncates the meta description:`)
  embeddedQuotes.slice(0, 50).forEach((x) => console.error('  ', x))
  process.exit(1)
}
console.log(`[description] all ${files.length} md files have a non-empty frontmatter description without embedded ASCII double quotes`)
