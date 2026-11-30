import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
// `vite build` = single-file artifact build; `vite build --mode site` = production site for the domain
export default defineConfig(({ mode }) => mode === 'site'
  ? { plugins: [react()], base: '/', build: { outDir: 'site', assetsDir: 'assets', emptyOutDir: true } }
  : { plugins: [react(), viteSingleFile()], base: './' })
