import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 部署到 GitHub Pages 的 project site 時，網址會是
  // https://<你的帳號>.github.io/<repo 名稱>/
  // 所以 base 必須設定成 "/<repo 名稱>/"（前後都要有斜線）。
  // 請把下面的 "learning-notes" 換成你實際的 GitHub repo 名稱。
  // 如果之後改用 user/organization site（repo 名稱是 <帳號>.github.io），
  // 則 base 要改回 "/"。
  base: '/learning-notes/',
})
