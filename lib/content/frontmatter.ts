/**
 * Minimal frontmatter parser for journal files (no dependency). Supports:
 *   key: value            strings (optionally "quoted" or 'quoted')
 *   key: true|false       booleans
 *   key: 2026-01-31       kept as string
 */
export type Front = Record<string, string | boolean>

export function parseFrontmatter(src: string): { data: Front; body: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(src)
  if (!m) return { data: {}, body: src }
  const data: Front = {}
  for (const line of m[1].split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue
    const i = line.indexOf(':')
    if (i < 1) continue
    const key = line.slice(0, i).trim()
    let v = line.slice(i + 1).trim()
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1)
    data[key] = v === 'true' ? true : v === 'false' ? false : v
  }
  return { data, body: m[2] }
}
