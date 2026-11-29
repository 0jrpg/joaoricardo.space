// Roda depois do build: junta em `cdn-upload/` tudo que precisa subir no CDN (app.js, app.css, ...).
// Uso:  npm run build:cdn
import { cp, mkdir, readdir, rm } from 'node:fs/promises'

const DIST = 'dist'
const OUT = 'cdn-upload'

await rm(OUT, { recursive: true, force: true })
await mkdir(OUT, { recursive: true })

// index.html e .well-known ficam na Vercel; o resto vai pro CDN.
const files = (await readdir(DIST, { withFileTypes: true })).filter((e) => e.isFile() && e.name !== 'index.html' && !e.name.startsWith('.'))
if (!files.length) {
  console.error('Nada em dist/. Rode `npm run build` antes.')
  process.exit(1)
}
for (const f of files) {
  await cp(`${DIST}/${f.name}`, `${OUT}/${f.name}`)
  console.log('subir no CDN:', f.name)
}
console.log(`\nPronto: ${files.length} arquivo(s) em ${OUT}/ → envie para https://cdn.files.joaoricardo.space/<nome>`)
