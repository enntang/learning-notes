# Learning Notes

一個完全靜態的前端學習筆記 app，使用 React + Vite + TypeScript 打造。
筆記資料只存在瀏覽器記憶體中（React state），重新整理頁面後會消失，
沒有任何後端、資料庫或登入功能。

## 功能

- 新增筆記（含空白內容驗證，按下「新增筆記」才會顯示錯誤訊息）
- 顯示筆記列表（卡片式設計），每則筆記包含內容、建立時間、刪除按鈕
- 刪除單一筆記
- 沒有筆記時顯示空狀態畫面
- 響應式設計，手機與桌機皆可正常使用

## 專案結構

```
src/
  App.tsx              // 主畫面，管理 notes state
  main.tsx             // 進入點
  types/
    note.ts            // Note 型別定義
  components/
    NoteForm.tsx        // 新增筆記表單
    NoteList.tsx         // 筆記列表 / 空狀態
    NoteItem.tsx         // 單一筆記卡片
  styles/
    global.css          // 全域樣式
```

## 本機啟動

需要先安裝 [Node.js](https://nodejs.org/)（建議 18 以上版本）。

```bash
npm install
npm run dev
```

啟動後在終端機看到的網址（通常是 http://localhost:5173）用瀏覽器打開即可。

## 測試 Build

```bash
npm run build
```

會產生 `dist/` 資料夾，裡面是可以直接部署的靜態檔案。

想在本機預覽 build 後的結果，可以執行：

```bash
npm run preview
```

## 部署到 GitHub Pages

這個專案已經設定好 GitHub Actions（`.github/workflows/deploy.yml`），
只要 push 到 `main` branch 就會自動 build 並部署到 GitHub Pages。

部署前的設定步驟：

1. 在 GitHub 建立一個新的 repository（例如叫做 `learning-notes`）。
2. 把這個專案 push 上去：
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<你的帳號>/<repo 名稱>.git
   git push -u origin main
   ```
3. 到 GitHub repository 的 **Settings → Pages**，
   把 **Source** 設定為 **GitHub Actions**。
4. 之後每次 push 到 `main`，GitHub Actions 就會自動幫你 build 並部署。
5. 部署完成後，網址會是：
   ```
   https://<你的帳號>.github.io/<repo 名稱>/
   ```

### 如果 GitHub Pages 路徑錯誤（畫面空白 / 資源 404）

最常見的原因是 `vite.config.ts` 裡的 `base` 沒有設定成正確的 repo 名稱。

打開 [`vite.config.ts`](vite.config.ts)，把：

```ts
base: '/learning-notes/',
```

改成你實際的 repo 名稱，例如 repo 叫做 `my-notes-app`，就改成：

```ts
base: '/my-notes-app/',
```

**注意**：前後都要有斜線 `/`。

如果你是用 user/organization site（repo 名稱剛好是 `<你的帳號>.github.io`），
則不需要子路徑，`base` 要改成：

```ts
base: '/',
```

改完後重新 commit、push，GitHub Actions 會自動重新部署。

## 下一步：如果要接 Supabase

目前所有筆記都只存在 `App.tsx` 的 React state 裡（`useState<Note[]>`），
重新整理頁面資料就會消失。如果之後想要把資料永久保存，可以從這裡開始：

1. **先確認需求**：是否需要跨裝置同步？是否需要多人使用（登入）？
   如果只是想要「重新整理不消失」，也可以考慮先用 `localStorage`
   （不需要後端，改動也最小），再決定要不要進一步接 Supabase。
2. **安裝 Supabase client**：`npm install @supabase/supabase-js`
3. **建立 Supabase 專案**，在後台建立一張 `notes` 資料表
   （欄位對應 `src/types/note.ts` 的 `Note` 型別：`id`, `content`, `created_at`）。
4. **新增一個 `src/lib/supabaseClient.ts`**，初始化 Supabase client
   （用環境變數存放 API URL 和 anon key，不要直接寫死在程式碼裡）。
5. **把 `App.tsx` 裡新增/刪除筆記的邏輯**，從單純操作 `useState`
   改成呼叫 Supabase 的 `insert` / `delete`，並在 `useEffect` 裡
   於畫面載入時用 `select` 撈出現有筆記存進 state。
6. 如果之後要加登入功能，可以用 Supabase Auth，
   並在資料表上加上 Row Level Security（RLS）依使用者區分筆記。

這樣可以維持現在乾淨的元件結構，只需要把「資料來源」從 React state
換成 Supabase，UI 元件（`NoteForm` / `NoteList` / `NoteItem`）幾乎不需要更動。
