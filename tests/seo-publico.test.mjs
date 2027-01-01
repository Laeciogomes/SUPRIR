import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const base = new URL('../public/', import.meta.url)
const host = 'suprir.caninde.codeedu.dev'

test('página pública possui URL canônica e consta no sitemap', async () => {
  const html = await readFile(new URL('informacoes.html', base), 'utf8')
  const sitemap = await readFile(new URL('sitemap.xml', base), 'utf8')
  assert.ok(html.includes('rel="canonical" href="https://' + host + '/informacoes"'))
  assert.ok(html.includes('content="index, follow"'))
  assert.ok(sitemap.includes('<loc>https://' + host + '/informacoes</loc>'))
})
