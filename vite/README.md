# Vite

Frontend template.

[vitejs.dev](https://vitejs.dev)

## Usage

### Environment

- Core Tools: [Node](https://nodejs.org), [npm](https://npmjs.com), [Vite](https://vitejs.dev)
- Integrations: [Vituum](https://vituum.dev), [PostCSS](https://postcss.org), [PostHTML](https://posthtml.org)
- Code quality: [Prettier](https://prettier.io), [ESLint](https://eslint.org), [Stylelint](https://stylelint.io)
- Utilities: [simple-git-hooks](https://github.com/toplenboren/simple-git-hooks), [lint-staged](https://github.com/lint-staged/lint-staged)

### Structure

```shell
┌─ dist
├─ node_modules
│
│─ public
│  ├─ doc
│  └─ img
│     ├─ common
│     └─ icon
│
├─ src
│  ├─ assets
│  │  ├─ css
│  │  │  ├─ common
│  │  │  └─ main.css
│  │  └─ js
│  │     ├─ common
│  │     └─ main.js
│  │
│  ├─ components
│  ├─ layouts
│  └─ pages
│
└─ vite.config.js
```

### Command

| Command           | Action                                                   |
| ----------------- | -------------------------------------------------------- |
| `npm install`     | Installs dependencies                                    |
| `npm run dev`     | Starts local dev server                                  |
| `npm run build`   | Build production site                                    |
| `npm run preview` | Preview build locally, before deploying                  |
| `npm run prepare` | Prepare `simple-git-hooks`, `lint-staged`                |
| `npm run fix`     | Format, lint code with `prettier`, `eslint`, `stylelint` |
| `npm run clean`   | Remove `dist`, `node_modules`                            |

### Setup

```shell
# Vite
npm create vite@latest

# Integrations
npm i -D vituum @vituum/vite-plugin-postcss @vituum/vite-plugin-posthtml

# Code quality
npm i -D prettier
npm i -D eslint eslint-config-standard eslint-config-prettier
npm i -D stylelint stylelint-config-standard stylelint-config-recess-order

# Utilities
npm i -D lint-staged simple-git-hooks
```
