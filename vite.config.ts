import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Relative base: the build works on any host and in any sub-folder.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { target: 'es2022' },
})
