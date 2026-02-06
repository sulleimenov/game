import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
		vue(),
		tailwindcss(),
	],
	resolve: {
    alias: {
      // Это связывает символ @ с папкой src
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
