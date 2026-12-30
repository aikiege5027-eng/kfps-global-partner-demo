import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  // GitHub Pages 发布在 /仓库名/ 下,由工作流设置 GITHUB_PAGES;本地开发仍然用 /
  base: process.env.GITHUB_PAGES ? '/kfps-global-partner-demo/' : '/',
  plugins: [vue()],
  server: { host: '127.0.0.1', port: 5190 },
})
