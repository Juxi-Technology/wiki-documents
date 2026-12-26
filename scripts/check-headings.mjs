#!/usr/bin/env node
// Heading gate (CI): one H1 per content page, non-empty heading text, and no skipped levels (e.g. h2 -> h4).
// Only ATX headings outside fenced code blocks are considered.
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

function scanHeadings(src) {
  let inFence = false, h1 = 0, prev = 0
  const issues = []
  const lines = src.split(/\r?\n/)
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const s = line.trimStart()
    if (s.startsWith('```') || s.startsWith('~~~')) { inFence = !inFence; continue }
    if (inFence) continue
    const m = line.match(/^(#{1,6})(?:[ \t]+(.*?))?[ \t]*$/)
    if (!m) continue
    const level = m[1].length
    const text = (m[2] || '').replace(/[\u200b\u00a0]/g, '').trim()
    if (level === 1) h1++
    if (!text) issues.push(`line ${i + 1}: empty h${level} heading`)
    if (prev && level > prev + 1) issues.push(`h${prev} -> h${level} skips a level: ${line.trim().slice(0, 80)}`)
    prev = level
  }
  return { h1, issues }
}

const files = walk(contentDir)
const bad = []
for (const f of files) {
  const r = scanHeadings(fs.readFileSync(f, 'utf8'))
  const rel = path.relative(root, f)
  if (r.h1 !== 1) bad.push(`${rel}: ${r.h1} H1(s)`)
  for (const issue of r.issues) bad.push(`${rel}: ${issue}`)
}
if (bad.length) {
  console.error(`[headings] ${bad.length} heading issue(s):`)
  bad.slice(0, 50).forEach((x) => console.error('  ', x))
  process.exit(1)
}
console.log(`[headings] all ${files.length} md files have one H1, no empty headings and no skipped heading levels`)