import { defineConfig } from 'vite'
import vituum from 'vituum'
import postcss from '@vituum/vite-plugin-postcss'
import posthtml from '@vituum/vite-plugin-posthtml'
import hmr from './src/assets/js/plugins/hmr'

export default defineConfig({
  plugins: [
    vituum(),
    postcss(),
    posthtml({
      root: './src'
    }),

    hmr() // Custom HMR plugin
  ]
})
