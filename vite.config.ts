import vue from '@vitejs/plugin-vue'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'VueUniversalContainer',
      formats: ['es', 'umd'],
      fileName: format => `vue-universal-container.${format === 'es' ? 'js' : 'umd.js'}`,
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        globals: {
          vue: 'Vue',
        },
      },
    },
  },
  plugins: [
    vue(),
    dts({
      tsconfigPath: './tsconfig.module.json',
      rollupTypes: true,
    }),
  ],
})
