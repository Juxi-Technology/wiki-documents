// 生成按语言拆分的 llms-full-<locale>.txt 和汇总索引 llms-full.txt。
// 从 docs/content 遍历全部 md(跳过 public 符号链接目录),剥离 frontmatter 拼接。
// 2026-12 单个全语言转储已达 23.4 MiB,接近 Cloudflare Pages 25 MiB 单文件上限,因此拆分。
// 用法:node scripts/gen-llms.mjs [rootDir];部署前执行,保证内容永远最新。
import fs from 'node:fs'
import path from 'node:path'

const root = process.argv[2] || process.cwd()
const contentDir = path.join(root, 'docs/content')
const publicDir = path.join(root, 'docs/public')

const LOCALES = [
  ['en', 'English'],
  ['zh-hans', '简体中文'],
  ['zh-hant', '繁體中文'],
  ['ja', '日本語'],
  ['ko', '한국어'],
  ['de', 'Deutsch'],
  ['fr', 'Français'],
  ['es', 'Español'],
  ['it', 'Italiano'],
  ['pt-br', 'Português (Brasil)'],
  ['pt-pt', 'Português (Portugal)'],
]
const LOCALE_CODES = new Set(LOCALES.map(([code]) => code))

const walk = (dir, rel, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, e.name)
    // 符号链接(e.g. docs/content/public -> ../public)不遍历
    if (e.isSymbolicLink()) continue
    if (e.isDirectory()) walk(fp, `${rel}/${e.name}`, out)
    else if (e.name.endsWith('.md')) out.push({ rel: `${rel}/${e.name}`, fp })
  }
  return out
}

const stripFrontmatter = (src) => {
  if (!src.startsWith('---')) return src
  const end = src.indexOf('\n---', 3)
  return end < 0 ? src : src.slice(end + 4).trimStart()
}

const files = walk(contentDir, '').sort((a, b) => a.rel.localeCompare(b.rel))
const groups = new Map(LOCALES.map(([code]) => [code, []]))
for (const f of files) {
  const first = f.rel.replace(/^\/+/, '').split('/')[0]
  groups.get(LOCALE_CODES.has(first) ? first : 'en').push(f)
}

const index = [
  '# Juxi Technology Wiki (Full Content)',
  '',
  '> Per-language full-text dumps of every wiki page, generated from docs/content before each deploy.',
  "> The old all-language file reached 23.4 MiB, close to Cloudflare Pages' 25 MiB per-file limit, so each language now has its own file.",
  '> Index of all wiki pages: https://wiki.juxitech.com/llms.txt',
  '',
]
for (const [code, label] of LOCALES) {
  const list = groups.get(code)
  const parts = [`# Juxi Technology Wiki (Full Content — ${label})`, '']
  for (const f of list) {
    const body = stripFrontmatter(fs.readFileSync(f.fp, 'utf8')).trimEnd()
    parts.push(`## ${f.rel}`, '', body, '')
  }
  const name = `llms-full-${code}.txt`
  const outFile = path.join(publicDir, name)
  fs.writeFileSync(outFile, parts.join('\n'))
  const size = fs.statSync(outFile).size
  index.push(`- [${label}](https://wiki.juxitech.com/${name}): ${list.length} pages, ${(size / 1048576).toFixed(2)} MiB`)
  console.log(`${name}: ${list.length} 个文件, ${(size / 1024).toFixed(0)} KB`)
}
const indexFile = path.join(publicDir, 'llms-full.txt')
fs.writeFileSync(indexFile, index.join('\n') + '\n')
console.log(`llms-full.txt 生成: ${LOCALES.length} 个语言索引, ${(fs.statSync(indexFile).size / 1024).toFixed(1)} KB`)
