<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=12,20,24&height=190&section=header&text=joaoricardo.space&fontSize=54&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=portf%C3%B3lio%20%C2%B7%20React%20%2B%20TypeScript%20%2B%20muita%20anima%C3%A7%C3%A3o&descAlignY=60&descSize=17" alt="joaoricardo.space" width="100%" />

### ✨ Meu site pessoal: espacial, em vidro e feito à mão ✨

<p>
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/CSS3-puro-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/Vercel-deploy-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</p>

<p>
  <img src="https://img.shields.io/badge/idiomas-PT%20%C2%B7%20EN%20%C2%B7%20ES-8b5cf6?style=flat-square" alt="Idiomas" />
  <img src="https://img.shields.io/badge/libs%20de%20anima%C3%A7%C3%A3o-0-22d3ee?style=flat-square" alt="Zero libs de animação" />
  <img src="https://img.shields.io/badge/depend%C3%AAncias%20de%20runtime-3-5eead4?style=flat-square" alt="3 dependências" />
  <img src="https://img.shields.io/badge/acessibilidade-prefers--reduced--motion-f472b6?style=flat-square" alt="Acessibilidade" />
</p>

**[🌐 Ver o site ao vivo](https://www.joaoricardo.space)** &nbsp;·&nbsp; **[🐙 GitHub](https://github.com/0jrpg)** &nbsp;·&nbsp; **[✉️ Contato](mailto:mail@joaoricardo.space)**

</div>

---

## 📑 Sumário

- [🚀 Sobre](#-sobre)
- [🎬 Destaques](#-destaques)
- [🧰 Tecnologias e linguagens](#-tecnologias-e-linguagens)
- [🎞️ Como a página abre](#️-como-a-página-abre)
- [🪄 Técnicas de animação](#-técnicas-de-animação)
- [🌍 Três idiomas](#-três-idiomas)
- [🗂️ Estrutura do projeto](#️-estrutura-do-projeto)
- [☁️ CDN](#️-cdn)
- [♿ Acessibilidade](#-acessibilidade)
- [💻 Rodando localmente](#-rodando-localmente)
- [🎨 Personalizando](#-personalizando)
- [👤 Autor](#-autor)

---

## 🚀 Sobre

Este é o código do meu site pessoal: uma página única (SPA) com tema espacial, *liquid glass* nas barras e botões e gradiente **violeta → ciano → menta**.

Tudo foi escrito **sem biblioteca de animação nem de UI**. Cada efeito é CSS moderno ou um hook de React feito aqui mesmo. As únicas dependências de runtime são `react`, `react-dom` e `@vercel/analytics`.

---

## 🎬 Destaques

| | Recurso | O que é |
|:-:|---|---|
| 💀 | **Skeleton screen de 3s** | Esqueleto que imita o layout real, com brilho, barra de progresso e contador de 0 a 100% |
| 🎭 | **Abertura em 3 atos** | Skeleton → logo desenhado em SVG → cortina de 7 faixas que sobe |
| 🌌 | **Fundo vivo** | Céu estrelado em canvas, constelações perto do cursor, estrelas cadentes e aurora flutuante |
| 🔤 | **Texto animado** | Letras que sobem uma a uma, texto digitado em loop e contadores |
| 🪟 | **Liquid glass** | Só nas barras e botões: desfoque, borda brilhante e um reflexo que segue o mouse |
| 🧊 | **Cards** | Painéis sólidos com spotlight que segue o mouse, inclinação 3D e borda de gradiente girando |
| 🧲 | **Botões magnéticos** | São "puxados" pelo mouse, com ripple e brilho no clique |
| 🖥️ | **Terminal da Alpha** | Digita código `.alf` com sintaxe colorida |
| 🚀 | **Carta-foguete** | Ao enviar a mensagem, a carta vira foguete e decola do botão. O "fogo" se abre em cone, com anéis de choque, faíscas e um clarão de raios |
| ✉️ | **Envelope e caneta** | Ao clicar em qualquer link de e-mail, o ícone sai do lugar, voa ao centro, a carta abre e uma caneta escreve "Abrindo seu app de e-mail…" |
| 🌍 | **PT · EN · ES** | Troca de idioma com cortina animada, sem perder o que foi digitado no formulário |
| 📱 | **Responsivo** | Menu mobile em círculo, cabeçalho que esconde ao rolar, tudo testado até 390px |

---

## 🧰 Tecnologias e linguagens

### 🗣️ Linguagens do código

| Linguagem | Onde é usada | Arquivos | Linhas | % |
|---|---|:-:|:-:|---|
| **TypeScript + JSX (TSX)** | Componentes React | 32 | ~1.880 | `████████████░░░░░░░░` 60% |
| **CSS** | Estilos e animações | 11 | ~630 | `████░░░░░░░░░░░░░░░░` 20% |
| **TypeScript (TS)** | Hooks, dados, i18n, utilitários e config do Vite | 14 | ~490 | `███░░░░░░░░░░░░░░░░░` 16% |
| **JavaScript (ESM)** | Scripts de build (`baixar-space-grotesk`, `preparar-cdn`) | 2 | ~50 | `░░░░░░░░░░░░░░░░░░░░` 2% |
| **HTML** | `index.html` (metadados, favicon, preload, rede de segurança) | 1 | ~60 | `░░░░░░░░░░░░░░░░░░░░` 2% |

> As linhas do CSS são densas (várias regras por linha), então ele pesa mais do que o número mostra. Valores aproximados, contados em `src/`, `scripts/` e `index.html`.

### 🧱 Ferramentas e bibliotecas

| Tecnologia | Versão | Para quê |
|---|:-:|---|
| ⚛️ **React** | `^18.3` | Interface em componentes e hooks |
| 🔷 **TypeScript** | `^5.6` | Tipagem estrita em todo o projeto |
| ⚡ **Vite** | `^6.0` | Dev server e build |
| 🔌 **@vitejs/plugin-react** | `^4.3` | Suporte a React no Vite |
| 📈 **@vercel/analytics** | `^2.0` | Métricas de acesso |
| 🚢 **Vercel** | n/a | Hospedagem do site |
| ☁️ **CDN próprio** | n/a | Imagens, SVGs e fontes (`cdn.files.joaoricardo.space`) |

### 🔤 Fontes

| Fonte | Uso |
|---|---|
| **Space Grotesk** | Títulos |
| **Inter** | Texto |
| **JetBrains Mono** | Rótulos e código |

---

## 🎞️ Como a página abre

```mermaid
flowchart LR
  A([🌐 Abre o site]) --> B["💀 Skeleton screen<br/>3 segundos"]
  B --> C["✨ Logo desenhado<br/>~1 segundo"]
  C --> D["🎬 Cortina de 7 faixas<br/>sobe em sequência"]
  D --> E([🚀 Conteúdo anima])
```

1. **Skeleton (3s):** blocos cinza com shimmer imitam cabeçalho, hero e cards. Uma barra de progresso e um contador sobem até 100%.
2. **Logo:** o anel se desenha em SVG (`stroke-dashoffset`), o "JR" aparece com brilho e o nome do site se abre.
3. **Cortina:** 7 faixas sobem em sequência com uma borda luminosa. No mesmo instante o conteúdo começa a animar.

Enquanto o skeleton está na tela, a página por trás fica com `inert` (sem foco de teclado nem leitor de tela).

Os tempos ficam em `src/data/site.ts`, no objeto `BOOT`.

---

## 🪄 Técnicas de animação

Sem Framer Motion, GSAP nem nada parecido. É a plataforma web pura:

| Técnica | Onde aparece |
|---|---|
| `IntersectionObserver` | Revelações ao rolar, contadores, menu com seção ativa |
| `requestAnimationFrame` | Brilho do cursor, parallax, spotlight dos cards, céu estrelado |
| **Canvas 2D** | `Starfield`: estrelas, constelações e estrelas cadentes |
| `@property` + `conic-gradient` | Borda giratória dos cards, anel do avatar |
| Propriedades `translate` / `scale` / `rotate` | Entrada dos elementos sem brigar com o tilt 3D |
| `perspective()` + `rotateX/Y` | Inclinação 3D dos cards |
| `clip-path: circle()` | Menu mobile que abre como um círculo |
| `background-clip: text` + `-webkit-text-stroke` | Títulos com gradiente e contorno |
| `mask-composite` | Borda de gradiente dos cards |
| `backdrop-filter` + `box-shadow` inset | Liquid glass (barra do topo, botões, pílulas de seleção) |
| **Web Animations API** | Partículas ao clicar, troca de idioma, envelope + caneta e carta-foguete (sequências com `await`) |
| `matchMedia` | Respeitar `prefers-reduced-motion` |
| **CSS counters** | Numeração de linhas do terminal |

### 🪝 Hooks próprios

`useInView` · `useTyped` · `useTypewriter` · `useCountUp` · `useActiveSection` · `useGlassLight` · `useReducedMotion`

---

## 🌍 Três idiomas

O site fala **Português 🇧🇷, English 🇺🇸 e Español 🇪🇸**. O idioma é detectado pelo navegador e a escolha fica salva.

```mermaid
flowchart LR
  A["👆 Clique em PT / EN / ES"] --> B["🎬 Cortina cobre a tela<br/>mostra bandeira e nome"]
  B --> C["📝 Texto troca por trás"]
  C --> D["🎬 Cortina abre"]
  D --> E["✨ Seções animam de novo"]
```

Os textos ficam em `src/i18n/dictionary.ts`, e o TypeScript garante que os três idiomas tenham exatamente as mesmas chaves.

---

## 🗂️ Estrutura do projeto

```text
src/
├─ 💀 boot/            Abertura: BootProvider (linha do tempo), Boot (overlay), Skeleton
├─ 🧩 components/
│  ├─ 🌌 fx/           Starfield, CursorGlow, BackgroundFX, ScrollProgress, BackToTop, LangTransition, MailFX
│  ├─ 🧭 layout/       Header, MobileMenu, LangSwitch, SideSocial, Footer
│  ├─ 📄 sections/     Hero, Marquee, Stats, Stack, Projects, Alpha, Contact
│  └─ 🎛️ ui/           Reveal, SplitText, Title, Card, Button, Magnetic, Icons
├─ 🗃️ data/            site (links e tempos), projects, stack
├─ 🪝 hooks/           useInView, useTyped, useTypewriter, useCountUp, useActiveSection, useReducedMotion
├─ 🌍 i18n/            dictionary (PT/EN/ES) + provider
├─ 🔧 lib/             photo (foto no CDN), css (helper de custom properties), mailFx (liga os botões às animações de e-mail)
└─ 🎨 styles/          fonts, tokens, base, background, boot, layout, hero, sections, mailfx, glass, motion
scripts/
├─ baixar-space-grotesk.mjs   baixa a fonte Space Grotesk
└─ preparar-cdn.mjs           junta em cdn-upload/ o que precisa subir no CDN
vite.config.ts         build apontando para o CDN (app.js e app.css na raiz)
```

---

## ☁️ CDN

**Tudo que o site carrega vem de `https://cdn.files.joaoricardo.space/<arquivo>`**, na raiz, sem pastas: foto, ícones, SVGs, fontes, **JS e CSS**. A base está em `src/data/site.ts` (`CDN` e `cdn()`) e no `vite.config.ts` (`base`).

<details>
<summary><b>📦 Ver a lista completa de arquivos</b></summary>

<br/>

| Tipo | Arquivos |
|---|---|
| 🖼️ Foto | `joao-ricardo.jpeg` |
| 🌐 Site | `favicon.svg`, `grain.svg`, `pen.svg`, `rocket-letter.svg` |
| 🚩 Bandeiras | `flag-br.svg`, `flag-us.svg`, `flag-es.svg` |
| 🔣 Ícones | `icon-github`, `icon-mail`, `icon-arrow`, `icon-arrow-up`, `icon-copy`, `icon-check`, `icon-send`, `icon-globe`, `icon-database`, `icon-code` (todos `.svg`) |
| 🔤 Inter | `inter-400.woff`, `inter-500.woff`, `inter-600.woff`, `inter-700.woff` |
| 🔤 JetBrains Mono | `jetbrains-mono-400.woff`, `jetbrains-mono-700.woff` |
| 🔤 Space Grotesk | `space-grotesk-500.woff2`, `space-grotesk-600.woff2`, `space-grotesk-700.woff2` (gerados por `node scripts/baixar-space-grotesk.mjs`) |
| ⚙️ Código do site | `app.js`, `app.css` (gerados pelo build: **`npm run build:cdn`**) |

</details>

### 🚢 Fluxo de deploy

```mermaid
flowchart LR
  A["💻 npm run build:cdn"] --> B["📁 cdn-upload/<br/>app.js + app.css"]
  B --> C["☁️ Enviar para o CDN"]
  C --> D["🚀 Deploy na Vercel<br/>(só o index.html)"]
```

1. Rode `npm run build:cdn`. Ele gera `dist/` e junta em `cdn-upload/` os arquivos que vão para o CDN.
2. Envie o conteúdo de `cdn-upload/` para a raiz do CDN, **substituindo** `app.js` e `app.css`.
3. Faça o deploy na Vercel.

Cada build coloca um `?v=<id>` no link do `app.js` e do `app.css` dentro do `index.html`, para o navegador não usar uma versão antiga em cache.

### 🛟 Rede de segurança

O `index.html` tem um pequeno script que, se o `app.js` ou o `app.css` falharem no CDN (fora do ar, sem CORS...), carrega a cópia de mesmo nome que a Vercel publica junto com o site. Assim o site nunca fica em branco.

### ⚠️ CORS (obrigatório)

Como o `app.js` é um módulo e as fontes são de outro domínio, o CDN **precisa** responder com `Access-Control-Allow-Origin: *`. Sem isso, o JS e o CSS caem na rede de segurança, as fontes usam a do sistema, e só as imagens (`<img>`) carregam normalmente.

<details>
<summary><b>🔧 Como ativar o CORS</b></summary>

<br/>

Next.js (`next.config.js` do projeto do CDN):

```js
module.exports = {
  async headers() {
    return [{ source: '/:path*', headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }] }]
  },
}
```

Vercel (`vercel.json`):

```json
{ "headers": [{ "source": "/(.*)", "headers": [{ "key": "Access-Control-Allow-Origin", "value": "*" }] }] }
```

Confira também os tipos servidos: `.js` → `text/javascript`, `.css` → `text/css`, `.svg` → `image/svg+xml`, `.woff` → `font/woff`, `.woff2` → `font/woff2`.

</details>

### 📌 O que não pode sair da Vercel

- **`index.html`**: é a página que o navegador abre primeiro.
- **`/.well-known/discord`**: precisa ficar no domínio principal.
- **Analytics**: o `@vercel/analytics` usa um endereço da própria Vercel (`/_vercel/insights`); em outro domínio ele deixa de contar os acessos.
- Dois SVGs animados ficam inline de propósito: o anel do botão "voltar ao topo" e o logo da abertura.

---

## ♿ Acessibilidade

- 🐢 **`prefers-reduced-motion`**: quem desativa animações no sistema recebe o site sem movimento (os links de e-mail e o envio abrem o app direto, sem animação).
- ⏭️ As animações de e-mail podem ser puladas com um clique ou a tecla Esc.
- ⌨️ **`inert`** na página enquanto o skeleton está na tela.
- 🗣️ Título em letras separadas tem versão `sr-only` com o texto inteiro para leitores de tela.
- 🎯 `:focus-visible` com contorno ciano, `aria-label`, `aria-pressed` e `aria-expanded` nos controles.
- 🔔 Avisos (como "E-mail copiado!") usam `role="status"` e `aria-live`.
- 📱 Sem rolagem horizontal no celular.

---

## 💻 Rodando localmente

Precisa de **Node.js 18+**.

```bash
# 1. instalar dependências
npm install

# 2. servidor de desenvolvimento
npm run dev

# 3. build de produção (checa os tipos e gera /dist)
npm run build

# 4. build + arquivos prontos para subir no CDN (cdn-upload/)
npm run build:cdn

# 5. testar o build (carrega app.js/app.css do CDN)
npm run preview
```

---

## 🎨 Personalizando

| Quero mudar... | Edite |
|---|---|
| Projetos em destaque | `src/data/projects.ts` |
| Tecnologias da Stack | `src/data/stack.ts` |
| Textos (PT/EN/ES) | `src/i18n/dictionary.ts` |
| Links, e-mail e domínio do CDN | `src/data/site.ts` |
| Tempo do skeleton e da abertura | `BOOT` em `src/data/site.ts` |
| Tempo da animação de idioma | `LANG_FX` em `src/data/site.ts` |
| Animações de e-mail (tempos e trajetória) | `src/components/fx/MailFX.tsx` e `src/styles/mailfx.css` |
| Cores e fontes | `src/styles/tokens.css` e `src/styles/fonts.css` |
| Intensidade do vidro | variáveis `--lg-*` em `src/styles/glass.css` |
| Foto de perfil | `joao-ricardo.jpeg` no CDN |

---

## 👤 Autor

<div align="center">

**João Ricardo Pontes Garbelini**

[![GitHub](https://img.shields.io/badge/GitHub-0jrpg-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/0jrpg)
[![Site](https://img.shields.io/badge/Site-joaoricardo.space-8b5cf6?style=for-the-badge&logo=googlechrome&logoColor=white)](https://www.joaoricardo.space)
[![E-mail](https://img.shields.io/badge/E--mail-mail%40joaoricardo.space-22d3ee?style=for-the-badge&logo=gmail&logoColor=white)](mailto:mail@joaoricardo.space)

<sub>© João Ricardo Pontes Garbelini. Todos os direitos reservados.</sub>

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=12,20,24&height=110&section=footer" alt="" width="100%" />

</div>
