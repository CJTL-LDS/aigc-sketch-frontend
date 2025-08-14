import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: [
      {
        find: '@',
        replacement: resolve(__dirname, './src')
      },
      {
        find: '@images',
        replacement: resolve(__dirname, './src/assets/images')
      }
    ]
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: '@use "@/styles/variables.scss" as *;',
      }
    }
  },
  server: {
    host: true,
    proxy: {
      '/home': 'http://localhost:5000',
      '/generate': 'http://localhost:5000',
      '/save': 'http://localhost:5000',
      '/assets': 'http://localhost:5000',
      '/imgs': 'http://localhost:5000'
    }
  }
})
