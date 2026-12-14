import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { parseFrontmatter } from '../../lib/content/frontmatter.ts'
import { readingMinutes } from '../../lib/content/reading.ts'

test('frontmatter: strings, booleans, comments', () => {
  const { data, body } = parseFrontmatter('---\n# note\ntitle: "A: B"\nfeatured: true\npublished: false\n---\nHello')
  assert.deepEqual(data, { title: 'A: B', featured: true, published: false })
  assert.equal(body, 'Hello')
})
test('reading time is at least one minute', () => {
  assert.equal(readingMinutes('word'), 1)
  assert.equal(readingMinutes(Array(1000).fill('كلمة').join(' ')), 5)
})
test('no journal example is published', () => {
  for (const l of ['ar', 'en']) {
    for (const f of fs.readdirSync(`content/journal/${l}`).filter((x) => x.startsWith('example-'))) {
      const { data } = parseFrontmatter(fs.readFileSync(`content/journal/${l}/${f}`, 'utf8'))
      assert.equal(data.published, false, `${l}/${f} must stay unpublished`)
    }
  }
})
