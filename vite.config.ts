import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project sites: set VITE_BASE_PATH=/your-repo-name/ before build
// User sites (<username>.github.io): use VITE_BASE_PATH=/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  return {
    plugins: [react()],
    base: env.VITE_BASE_PATH || '/',
  }
})
