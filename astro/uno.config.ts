import {
  defineConfig,
  presetUno,
  presetWebFonts,
  presetIcons,
  presetTagify,
  presetAttributify,
  transformerVariantGroup
} from 'unocss'
import { FileSystemIconLoader } from '@iconify/utils/lib/loader/node-loaders'

export default defineConfig({
  presets: [
    presetUno(),
    presetWebFonts({
      provider: 'google',
      fonts: {
        roboto: 'Roboto'
      }
    }),
    presetIcons({
      cdn: 'https://esm.sh/',
      collections: { icon: FileSystemIconLoader('./public/img/icon') }
    }),
    presetTagify(),
    presetAttributify({ prefix: 'u-', prefixedOnly: true })
  ],

  transformers: [transformerVariantGroup()],

  theme: {
    colors: {
      white: '#fff',
      black: '#000'
    },
    fontFamily: {
      roboto: 'Roboto'
    },
    breakpoints: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px'
    }
  },

  preflights: [
    {
      getCSS: ({ theme }) => `
        /* settings */
        body {
          font-family: ${theme.fontFamily.roboto};
          color: ${theme.colors.white};
          background-color: ${theme.colors.black};
        }
        *::selection {
          color: ${theme.colors.black};
          background-color: ${theme.colors.white};
        }

        /* base */
        [x-cloak] { 
          display: none;
        }
      `
    }
  ],

  shortcuts: []
})
