# Astro

Frontend template.

[astro.build](https://astro.build)

## Usage

### Environment

- Core Tools: [Node](https://nodejs.org), [pnpm](https://pnpm.io), [Astro](https://astro.build)
- Integrations: [AlpineJS](https://alpinejs.dev), [UnoCSS](https://unocss.dev)
- Code quality: [Biome](https://biomejs.dev)
- Utilities: [simple-git-hooks](https://github.com/toplenboren/simple-git-hooks), [lint-staged](https://github.com/lint-staged/lint-staged)

### Structure

```shell
┌─ dist
├─ node_modules
│
├─ public
│  ├─ doc
│  └─ img
│     ├─ common
│     └─ icon
│
├─ src
│  ├─ components
│  ├─ layouts
│  └─ pages
│
│─ alpine.config.ts
│─ uno.config.ts
│─ tsconfig.json
└─ astro.config.mjs
```

### Command

| Command            | Action                                    |
| ------------------ | ----------------------------------------- |
| `pnpm install`     | Installs dependencies                     |
| `pnpm run dev`     | Starts local dev server                   |
| `pnpm run build`   | Build production site                     |
| `pnpm run preview` | Preview build locally, before deploying   |
| `pnpm run prepare` | Prepare `simple-git-hooks`, `lint-staged` |
| `pnpm run fix`     | Format, lint code with `biome`            |
| `pnpm run clean`   | Remove `dist`, `node_modules`             |

### Setup

```shell
# Astro
pnpm create astro@latest

# Integrations
pnpm add --save-dev alpinejs @types/alpinejs @astrojs/alpinejs @alpinejs/persist
pnpm add --save-dev unocss @unocss/reset @iconify/utils

# Code quality
pnpm add --save-dev --save-exact @biomejs/biome

# Utilities
pnpm add --save-dev lint-staged simple-git-hooks
```
