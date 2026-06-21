import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Set base to './' so the build works on any static host
// (Netlify, Vercel, GitHub Pages subfolders, etc.)
export default defineConfig({
  plugins: [react()],
  base: './',
})
