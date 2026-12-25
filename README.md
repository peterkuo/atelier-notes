# 畫室手記（Atelier Notes）

沿用 [`world-words`](https://peterkuo.github.io/world-words/) 的極簡紙卡母版，換上冷壓素描紙質感與熟褐／赭石配色。收錄 **120 則**畫家、建築師、音樂家、電影導演與工業設計師的真實工作筆記、書信、演講與訪談（五個領域各 24 則）。

- 狀態：`v001 · Beta`
- 線上網址：<https://peterkuo.github.io/atelier-notes/>
- 離線單檔：於說明視窗「？」或按 `Ctrl+S` / `⌘S` 下載獨立 `atelier-notes.html`
- 隱私：零帳號、零上傳、零外部執行期 CDN、零追蹤閱讀行為；書籤與洗牌狀態僅留存本機 `localStorage`

## 特色

- **核實出處、拒絕假語錄**：收錄葛飾北齋、達文西、梵谷、米開朗基羅、安藤忠雄、路易·康、彼得·卒姆托、巴哈、貝多芬、莫札特、約翰·凱吉、坂本龍一、黑澤明、小津安二郎、塔可夫斯基、布列松、迪特·拉姆斯、原研哉、柳宗理、深澤直人、伊姆斯夫婦、維涅利等 120 則真實記錄，逐則附年份、領域、原始出處與作品脈絡。
- **洗牌不重複**：Fisher-Yates 整副洗牌，抽完一輪前不重複；亦可在「？」偏好設定中依領域篩選（繪畫／建築／音樂／電影／設計）。
- **精準深挖與網址 `#id` 分享**：點擊「深挖作品 ↗」開啟針對作者與原始著作的 Google 關鍵字搜尋；「分享手記」鎖定網址 `#id`，對方開啟直達同一張紙卡。
- **本機書籤與雙語對照**：支援書籤收藏與復原 Toast，並可在「？」切換「單語／繁中 + EN」雙語對照閱讀。
- **18 語系系統外殼**：介面、說明、分享、更新與離線安裝指引支援 18 種語言；手記正文與出處提供繁體中文與英文。
- **合成翻頁音效**：以 Web Audio API 即時合成溫潤的素描紙翻頁聲，無外部音檔，可隨時靜音。

## 本機開發與驗收

```powershell
# 重新產生圖示與離線單檔
node tools/icons.mjs
node tools/offline.mjs

# 啟動本機預覽
node tools/preview.mjs

# 靜態與離線測試
node --test tools/verify.mjs

# 無頭瀏覽器煙霧測試（桌面 + 手機 + offline.html）
node tools/smoke.mjs

# 共用庫靜態規則與 5 關混沌煙霧測試
node ..\webapp-kit\tools\stability-lint.mjs atelier-notes
node ..\webapp-kit\tools\stability-smoke.mjs atelier-notes
```

## 授權

- 程式碼與原創整理：[MIT License](./LICENSE)（© 2026 TaiOne）
- 素材與資料來源聲明：詳見 [`docs/RIGHTS.md`](./docs/RIGHTS.md)
