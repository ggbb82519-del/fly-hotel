# 我在上面飛妳在下面吹｜賽博迷幻感官摩鐵網站

> **Vite + React + TypeScript + Tailwind CSS** 靜態網站專案，已預先配置 **GitHub Actions 自動建置與部署至 GitHub Pages**。

## 核心功能一覽

- **18+ 入場警告閘門**：進站確認法定成年年齡，可選擇一鍵開啟迷幻電音或靜音模式進入。
- **Web Audio API 迷幻電音合成器**：無需任何外部 MP3 音檔，直接在瀏覽器合成 `FLOAT`（深沉漂浮）與 `PULSE`（92 BPM 霓虹脈衝）兩種氛圍音場。
- **全館燈光即時切換**：一鍵切換「賽博迷幻紫 / 激情血紅脈衝 / 高空 UV 極光」，整個網站霓虹光影同步換色。
- **5 大階梯式主題房型**：包含房型分類篩選、刺激等級顯示、詳細設施彈窗，並預留 `public/images/rooms/` 圖片資料夾（未放圖時自動呈現賽博漸層預覽框）。
- **休息 / 過夜即時試算 & Telegram 一鍵預約**：支援選擇房型、時段、車庫/步行入場、加購選物，自動生成預約密語明細，支援一鍵複製與直接跳轉 Telegram 私訊。

---

## 上線前 2 個必改設定

### 1. 修改你的 Telegram 接收帳號
打開 `src/config/siteConfig.ts`，將 `telegramUsername` 改成你的真實 Telegram 帳號（不含 `@`）：

```ts
telegramUsername: '你的Telegram帳號',
```

### 2. 放入房型實拍圖片（可選）
將圖片放進 `public/images/rooms/`，對應檔名如下：
- `room-1.jpg`（雲霧初飛房）
- `room-2.jpg`（鏡面水床雙人房）
- `room-3.jpg`（「我在上面飛」零重力懸吊套房）
- `room-4.jpg`（赤紅賽博調教密室）
- `room-5.jpg`（極樂高空頂樓派對套房）

---

## 部署到 GitHub Pages（免費公開瀏覽）

本專案已附帶 `.github/workflows/deploy.yml`，推送到 GitHub 後會由雲端自動編譯並發布，本機沒有安裝 Node.js 也能順利部署：

1. 在 GitHub 建立一個新的 Repository（建議設為 Public，免費用戶即可開通 GitHub Pages）。
2. 在本機專案資料夾執行以下指令推送程式碼：
   ```bash
   git init
   git add .
   git commit -m "feat: initial cyber motel website"
   git branch -M main
   git remote add origin https://github.com/<你的帳號>/<你的Repo名稱>.git
   git push -u origin main
   ```
3. 進入 GitHub Repository 頁面 → **Settings** → 左側選單 **Pages** → **Build and deployment** 的 **Source** 選擇 **GitHub Actions**。
4. 切到 **Actions** 分頁，等待 `Deploy to GitHub Pages` 工作流程跑完（約 1～2 分鐘），即可點擊產生的 `https://<你的帳號>.github.io/<你的Repo名稱>/` 網址瀏覽網站！

---

## 本機開發預覽（需安裝 Node.js 18+）

```bash
npm install
npm run dev
```
