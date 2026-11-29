// Baixa o Space Grotesk (500, 600, 700 — subset latino) do Google Fonts e salva com os nomes que o site espera.
// Uso (precisa de internet, Node 18+):   node scripts/baixar-space-grotesk.mjs
// Depois suba os 3 arquivos de `cdn-fonts/` na raiz do CDN (cdn.files.joaoricardo.space/<nome>).
import { mkdir, writeFile } from 'node:fs/promises'

const WEIGHTS = [500, 600, 700]
const css = await (
  await fetch(`https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@${WEIGHTS.join(';')}&display=swap`, {
    // User-Agent de navegador moderno => o Google responde com woff2
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36' },
  })
).text()

// Cada bloco vem com um comentário (/* latin */, /* latin-ext */...). Só queremos o "latin" (cobre PT/ES/EN).
const blocks = [...css.matchAll(/\/\*\s*([\w-]+)\s*\*\/\s*@font-face\s*\{([^}]*)\}/g)]
await mkdir('cdn-fonts', { recursive: true })

let saved = 0
for (const [, subset, body] of blocks) {
  if (subset !== 'latin') continue
  const weight = body.match(/font-weight:\s*(\d+)/)?.[1]
  const url = body.match(/url\((https:[^)]+\.woff2)\)/)?.[1]
  if (!weight || !url) continue
  const file = `space-grotesk-${weight}.woff2`
  await writeFile(`cdn-fonts/${file}`, Buffer.from(await (await fetch(url)).arrayBuffer()))
  console.log('salvo:', `cdn-fonts/${file}`)
  saved++
}
if (saved !== WEIGHTS.length) {
  console.error(`Esperava ${WEIGHTS.length} arquivos e salvei ${saved}. Se falhar, baixe manualmente em https://gwfh.mranftl.com/fonts/space-grotesk (latin, woff2, 500/600/700) e renomeie para space-grotesk-<peso>.woff2`)
  process.exit(1)
}
