# ASCII Cam 📷

Aplicativo web que captura a imagem da sua webcam em tempo real e a converte em arte ASCII diretamente no navegador — sem backend, sem instalação extra.

## Funcionalidades

- 🎥 **Feed ao vivo** — acessa a webcam via `getUserMedia` com espelhamento horizontal
- 🔡 **Conversão ASCII em tempo real** — mapeamento de brilho por pixel para caracteres em ~60 fps
- 🎨 **Seletor de cor** — 8 cores predefinidas (Verde Matrix, Âmbar, Ciano, Rosa e mais)
- 📐 **Seletor de tamanho** — 4 resoluções (S / M / L / XL) com cálculo automático de linhas baseado no aspect ratio real da câmera

## Stack

- [Nuxt 4](https://nuxt.com) + Vue 3 (Composition API / `<script setup>`)
- TypeScript
- CSS puro (sem frameworks de UI)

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
│   ├── SizePicker.vue   # Seletor de resolução ASCII
│   └── Navbar.vue       # Barra de navegação
├── pages/
│   └── index.vue        # Página principal
└── layouts/
    └── default.vue      # Layout global
nuxt.config.ts
```
