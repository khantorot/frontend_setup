import { defineConfig } from 'astro/config'
import Alpine from '@astrojs/alpinejs'
import UnoCSS from 'unocss/astro'

export default defineConfig({
  integrations: [
    Alpine({ entrypoint: 'alpine.config' }),
    UnoCSS({ injectReset: true })
  ]
})
