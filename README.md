# ASCII Cam 📷

Aplicativo web que captura a imagem da sua webcam em tempo real e a converte em arte ASCII diretamente no navegador — sem backend, sem instalação extra.

**[▶ Demo](https://ascii-cam-lg.vercel.app/)**

## Funcionalidades

- 🎥 **Feed ao vivo** — acessa a webcam via `getUserMedia` com espelhamento horizontal
- 🔡 **Conversão ASCII em tempo real** — mapeamento de brilho por pixel para caracteres em ~60 fps
- 🎨 **Seletor de cor** — 8 cores predefinidas (Verde Matrix, Âmbar, Ciano, Rosa e mais)
- 🔍 **Controle de detalhe** — slider que ajusta a densidade de colunas e auto-dimensiona o tamanho da fonte para preencher o container
- 🌙 **Dark / Light mode** — toggle na navbar, persistido via `@nuxtjs/color-mode`

## Stack

- [Nuxt 4](https://nuxt.com) + Vue 3 (Composition API / `<script setup>`)
- TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)

## Desenvolvimento local

### Pré-requisitos

- Node.js ≥ 18
- [pnpm](https://pnpm.io)

### Instalação

```bash
pnpm install
```

### Servidor de desenvolvimento

```bash
pnpm dev
```

A aplicação estará disponível em `http://localhost:3000`.

> O browser solicitará permissão de acesso à câmera ao abrir a página.

### Build de produção

```bash
pnpm build
```

### Preview do build

```bash
pnpm preview
```

## Estrutura relevante

```
app/
├── components/
│   ├── Camera.vue       # Captura da webcam + renderização ASCII
│   ├── ColorPicker.vue  # Seletor de cor do desenho
│   ├── SizePicker.vue   # Controle de detalhe (slider)
│   └── Navbar.vue       # Barra de navegação + dark mode toggle
├── pages/
│   └── index.vue        # Página principal
└── layouts/
    └── default.vue      # Layout global
nuxt.config.ts
```
