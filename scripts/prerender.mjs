// Writes the English page into dist/index.html, so search engines and link previews see real content.
import { readFile, rm, writeFile } from 'node:fs/promises'

const page = new URL('../dist/index.html', import.meta.url)
const server = new URL('../.prerender/', import.meta.url)
const placeholder = '<div id="root"></div>'

const { render } = await import(new URL('entry-server.js', server).href)
const html = await readFile(page, 'utf8')
if (!html.includes(placeholder)) throw new Error('dist/index.html has no empty #root to fill')

await writeFile(page, html.replace(placeholder, () => `<div id="root">${render()}</div>`))
await rm(server, { recursive: true, force: true })
console.log('prerendered dist/index.html')
