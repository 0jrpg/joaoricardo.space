import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** Todo arquivo que o site usa fica neste CDN, na raiz (sem pastas). */
const CDN = 'https://cdn.files.joaoricardo.space/'

/** Id desta build. Vai em ?v= no app.js/app.css para o navegador não usar versão antiga em cache. */
const BUILD_ID = Date.now().toString(36)

/** Acrescenta ?v=<build> nos links do app.js e app.css dentro do index.html gerado. */
function versionAssets(): Plugin {
  return {
    name: 'version-assets',
    transformIndexHtml: {
      order: 'post',
      handler: (html) => html.replace(/(\/app\.(?:js|css))(["'])/g, `$1?v=${BUILD_ID}$2`),
    },
  }
}

export default defineConfig(({ command }) => ({
  plugins: [react(), versionAssets()],
  // No build, os links apontam para o CDN. No `npm run dev` continua tudo local.
  base: command === 'build' ? CDN : '/',
  build: {
    assetsDir: '', // sem pasta /assets: app.js e app.css ficam direto na raiz de dist/
    cssCodeSplit: false, // um único app.css
    rollupOptions: {
      output: {
        entryFileNames: 'app.js',
        chunkFileNames: 'app-[name].js',
        assetFileNames: (info) => {
          const name = info.names?.[0] ?? (info as { name?: string }).name ?? ''
          return name.endsWith('.css') ? 'app.css' : '[name][extname]'
        },
      },
    },
  },
}))
