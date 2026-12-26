#!/usr/bin/env node
// Heading gate (CI): every content page must have exactly one H1.
// Counts ATX headings outside fenced code blocks (frontmatter has no # lines).
// Usage: node scripts/check-headings.mjs [rootDir]
import fs from 'node:fs'
import path from 'node:path'

const root = process.argv[2] || process.cwd()
const contentDir = path.join(root, 'docs/content')
if (!fs.existsSync(contentDir)) { console.error('[headings] missing docs/content'); process.exit(1) }

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, e.name)
    if (e.isDirectory()) { if (!e.isSymbolicLink()) walk(fp, out) }
    else if (e.name.endsWith('.md')) out.push(fp)
  }
  return out
}

function countH1(src) {
  let inFence = false, n = 0
  for (const line of src.split(/\r?\n/)) {
    const s = line.trimStart()
    if (s.startsWith('```') || s.startsWith('~~~')) { inFence = !inFence; continue }
    if (!inFence && /^#\s+/.test(line)) n++
  }
  return n
}

const files = walk(contentDir)
const bad = []
for (const f of files) {
  const n = countH1(fs.readFileSync(f, 'utf8'))
  if (n !== 1) bad.push(`${path.relative(root, f)}: ${n} H1(s)`)
}
if (bad.length) {
  console.error(`[headings] ${bad.length} page(s) do not have exactly one H1:`)
  bad.slice(0, 50).forEach((x) => console.error('  ', x))
  process.exit(1)
}
console.log(`[headings] all ${files.length} md files have exactly one H1`)
