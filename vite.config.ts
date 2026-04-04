/// <reference types="vitest" />
import path from 'path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'

export default defineConfig({
  plugins: [
    vue(),
    dts({
      include: ['src/skymaps/**/*.ts', 'src/skymaps/**/*.d.ts'],
      copyDtsFiles: true,
      insertTypesEntry: true,
      beforeWriteFile: (filePath, content) => {
        if (filePath.endsWith('vendor.d.ts')) {
          return false
        }
        const withNode16Specifiers = content
          .replace(/(from\s+['"])(\.{1,2}\/[^'"]+?)(['"])/g, (match, start, specifier, end) => {
            return /\.[^/.]+$/.test(specifier) ? match : `${start}${specifier}.js${end}`
          })
          .replace(/(import\(['"])(\.{1,2}\/[^'"]+?)(['"]\))/g, (match, start, specifier, end) => {
            return /\.[^/.]+$/.test(specifier) ? match : `${start}${specifier}.js${end}`
          })
          .replace(/(['"])(\.{1,2}\/types)\.js(['"])/g, '$1$2/index.js$3')
          .replace(/\/\/\/\s*<reference path=".*vendor\.d\.ts"\s*\/>\n?/g, '')

        return {
          filePath: filePath.replace('/src/skymaps', ''),
          content: withNode16Specifiers
        }
      }
    })
  ],
  resolve: {
    alias: [
      { find: '@', replacement: path.resolve(__dirname, '/src') }
    ]
  },
  build: {
    lib: {
      name: 'skymaps-js',
      entry: path.resolve(__dirname, 'src/skymaps/index.ts'),
      fileName: 'skymaps-js'
    },
    rollupOptions: {
      // make sure to externalize deps that shouldn't be bundled
      // into your library
      external: ['vue', 'axios', 'aa-js', 'fflate', 'lodash'],
      output: {
        // Provide global variables to use in the UMD build
        // for externalized deps
        globals: {
          vue: 'Vue',
          axios: 'axios',
          'aa-js': 'aa-js',
          fflate: 'fflate',
          lodash: 'lodash'
        }
      }
    }
  },
  server: {
    port: 5174
  }
})
