import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import {fileURLToPath} from 'node:url'
import {tsImport} from 'tsx/esm/api'
import {packageSchool} from './tools/package-school.ts'

export default defineConfig(async ({command})=>{
  const release=command==='build'
  const reader=fileURLToPath(new URL('./src/release.ts',import.meta.url))
  const courses=release?packageSchool(
    (await tsImport('./content/school.ts',import.meta.url)).content,
    (await tsImport('./content/solutions.ts',import.meta.url)).solutions,
    (await tsImport('./content/coaching.ts',import.meta.url)).guides,
  ):null
  return {
  base: './',
  plugins: [react(),courses],
  resolve:{alias:release?[{find:/^\.\/reader$/,replacement:reader}]:[]},
  server: { watch: { ignored: ['**/tmp/**','**/content/catalog/**','**/content/higher-ed/**'] }, fs: {deny:['**/.env*','**/*.{crt,pem}','**/.git/**','**/tmp/**']} },
  optimizeDeps: { entries: ['index.html'] },
  build: {
    target: 'es2022',
    assetsInlineLimit: 2000,
  },
  }
})
