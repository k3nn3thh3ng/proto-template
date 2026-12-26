import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves this repo at https://<user>.github.io/<repo>/.
// The deploy workflow passes BASE_PATH (for example "/proto-meal-planner")
// from actions/configure-pages. Locally it falls back to a relative base,
// which also works under any sub-path. Do not hard-code the repo name here.
const base = process.env.BASE_PATH ? `${process.env.BASE_PATH.replace(/\/$/, '')}/` : './'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
})
