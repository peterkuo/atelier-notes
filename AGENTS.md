# `atelier-notes` 專案規範

- 顯示名稱：繁體中文「畫室手記」、英文「Atelier Notes」。
- 定位：【沿用 `world-words` 極簡紙卡母版，素描紙質感】收錄 1,000 則畫家、攝影師、建築師、音樂家、電影導演、作家與工業／平面／字體／陶藝工藝大師的真實工作筆記、書信、演講與訪談（五領域各 200 則，`zh-TW` / `en` 雙語引文與出處，外殼與說明支援 18 語系）。
- 目前狀態：`v003 · Beta`（`version.js` 保持標準格式 `const RELEASE = 'v003';`，畫面版號旁低調顯示 `· Beta`）。
- 嚴守 `../webapp-kit/docs/TASTE.md`：冷壓素描紙質感、赭石／熟褐墨色、零廉價心靈雞湯與假語錄、零滿屏 emoji、零外部執行期 CDN、零上傳隱私、主按鈕 ≥ 44×44px、桌機與手機直橫向零水平溢位。
- 資料保存：所有狀態（洗牌順序、領域篩選、書籤、語言、音效、雙語顯示偏好）僅存本機 `localStorage`（鍵名 `atelier-notes:state:v1`，帶 `schemaVersion: 1`，全部讀寫包 `try/catch`）。
- 單檔離線版：`offline.html` 由 `node tools/offline.mjs` 產生，保留 `feedback` 與 `otherApps` 官方連結白名單，Google 深挖作品連結由 `app.js` 動態透過 `setAttribute('href', ...)` 設定，離線靜態頁零外部資源請求。
- 發布流程：透過 `../webapp-kit/tools/publish-app.mjs atelier-notes --publish --auto-queue` 發布並投遞公開目錄佇列；建倉前須先通過 `../webapp-kit/tools/gh-throttle.mjs`。
- 詳見 `docs/HANDOFF.md`、`docs/KNOWLEDGE.md` 與 `docs/RIGHTS.md`。
