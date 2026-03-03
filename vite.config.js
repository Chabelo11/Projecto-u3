import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: '/projecto-u3/', // ← Cambia esto por el nombre de tu repositorio en GitHub
})
