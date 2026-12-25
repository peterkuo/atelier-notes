# 專案交接

## 目標與使用情境
- 專案名稱：`atelier-notes`（繁體中文顯示名「畫室手記」、英文「Atelier Notes」）
- 定位：沿用 `world-words` 極簡紙卡母版，換上冷壓素描紙質感與熟褐／赭石配色。收錄 120 則畫家、建築師、音樂家、電影導演與工業設計師的真實工作筆記、書信、演講與訪談（五領域各 24 則）。
- 適用裝置：全裝置（手機單手拇指友善、桌機優雅置中、橫向手機精簡留白）。
- 目前版本：`v001 · Beta`（`version.js` 為 `const RELEASE = 'v001';`，畫面低調標註 `· Beta`）。

## 使用者已確認的偏好、專案例外及原因
- 由總控對話全權授權自主設計、實作、驗收、本機提交、發布 GitHub Pages、送入公開目錄投遞箱並完成收尾。
- 嚴守 `TASTE.md`：極簡素描紙質感、拒絕心靈雞湯與假語錄、拒絕滿屏 emoji 與霓虹塑料感、100% 零上傳隱私、零外部執行期 CDN。
- 領域篩選收納於「？」偏好設定區內（主舞台維持與 `world-words` 一致的極簡純淨 3 顆操作鍵）。

## 檔案分工、資料保存、版本與快取機制
- `index.html` / `style.css` / `app.js`：主紙卡介面與核心邏輯（Fisher-Yates 洗牌不重複、領域篩選、書籤＋復原、URL `#id` 深鏈分享、雙語引文切換、Web Audio 合成素描紙翻頁音效、全域錯誤逃生門）。
- `notes.js`：120 則五領域（繪畫／建築／音樂／電影／設計各 24 則）真實核實語料庫，雙語 `zh-TW` / `en`。
- `locales.js`：18 語系系統說明／分享／安裝／更新／歷史版本外殼。
- `sw.js` / `site.js` / `download.js` / `versions.js` / `version.js`：雙軌快取（瀏覽器自動查版 vs 已安裝手動更新）、GoatCounter 公開頁面統計（排除本機、離線與 `#id`）、離線下載與歷史版本檢視。
- 儲存鍵：`atelier-notes:state:v1`（`schemaVersion: 1`，全部 `localStorage` 讀寫包 `try/catch`）。

## 單檔離線版產生與驗收、授權和素材來源
- `offline.html` 由 `node tools/offline.mjs` 產生，內嵌 CSS/JS/`LICENSE`，保留 `feedback` 與 `otherApps` 官方連結白名單，`searchBtn` 初始為 `#search` 並由 `app.js` 動態指向 Google 搜尋，零靜態外部資源請求。
- 圖示由 `node tools/icons.mjs` 純程式生成（`icons/app-180.png`、`192`、`512`）。
- 權利紀錄見 `docs/RIGHTS.md`。

## 本次更新的通用偏好與範本同步狀態
- 2026-12-25：新建專案，已對齊 `C:\projects\webApp\AGENTS.md`、`webapp-kit/AGENTS.md`、`webapp-kit/docs/TASTE.md`，並唯讀對齊 `world-words` 母版架構與工具鏈。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- 2026-12-25：已執行 `node ..\webapp-kit\tools\publish-app.mjs atelier-notes --sync --queue` 成功投遞公開目錄佇列（`ok: true`，`directory: "queued"`，佇列編號 `id: 42`，版本 `v001`，SHA `11d3bc2a54154ad221667abfaea031411ecf44de`，網址 `https://peterkuo.github.io/atelier-notes/`）。當時 `webApps` 鎖由他案持有，故採佇列模式避免搶鎖。

## 本機預覽、測試、建置及發布指令
- `node tools/icons.mjs`
- `node tools/offline.mjs`
- `node tools/preview.mjs`
- `node --test tools/verify.mjs`
- `node tools/smoke.mjs`
- `node ..\webapp-kit\tools\stability-lint.mjs atelier-notes`
- `node ..\webapp-kit\tools\stability-smoke.mjs atelier-notes`
- `node ..\webapp-kit\tools\publish-app.mjs atelier-notes --publish --auto-queue`

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 儲存庫：`https://github.com/peterkuo/atelier-notes`（`public`，`main` 分支）
- 發布提交：`11d3bc2a54154ad221667abfaea031411ecf44de`（`feat: initial release v001 Beta of atelier-notes`）
- Pages 來源：`legacy`，分支 `main`，路徑 `/`，`https_enforced: true`
- Pages 建置結果：GitHub API 回報 `status: "built"`（`duration: 28170 ms`，`error: null`，`2026-12-25T11:18:58Z`）
- 正式網址：<https://peterkuo.github.io/atelier-notes/>

## 如何查核線上版本與本機待發布內容
- 線上查核：`node tools/smoke.mjs --url https://peterkuo.github.io/atelier-notes/`

## 統計、搜尋驗證及索引狀態
- 已內建 GoatCounter 固定路徑 `/atelier-notes/` 公開瀏覽統計（排除 `#id`、查詢參數、本機與離線單檔）。

## 已測項目與結果、實機待測項目
- `node --test tools/verify.mjs`：15/15 PASS（含 120 則五領域各 24 則唯一性與假語錄防護、18 語系完整度、`offline.html` 一致性與白名單、SW/manifest/preview 資產對齊、孤兒控件掃描、GoatCounter 隱私隔離、歷史封存 CSP）。
- `node ..\webapp-kit\tools\stability-lint.mjs atelier-notes`：PASS（0 error, 0 warn）。
- `node ..\webapp-kit\tools\stability-smoke.mjs atelier-notes`：PASS（5/5 gates）。
- 無頭 Edge CDP 深度互動巡檢（桌機 1280×800 / 手機直式 390×844 / `de` / `ar` RTL / `en`）：全過；零水平溢位、主按鈕高度 ≥ 48px、領域篩選 24 則不重複、書籤重整持久化、雙語引文切換、`#id` 深鏈覆蓋篩選皆正常；已檢視截圖並修正手機版 Toast 不遮蔽主按鈕與 `text-wrap: balance/pretty`、`line-break: strict` 排版細節。
- 線上查核限制：本機環境直連 `peterkuo.github.io:443` 逾時（對照組 `world-words` 亦同回 `000`），故尚未由本機直接取得 HTTP 200；GitHub Pages API 已確認 `status: "built"` 且無錯誤，建議於可連 `github.io` 網路環境或手機實機再執行一次 `node tools/smoke.mjs --url https://peterkuo.github.io/atelier-notes/` 補齊線上 HTTP 驗收。
- 實機待測：iPhone Safari / Android Chrome 加入主畫面、深淺色系統環境對比與長按選字手感。

## 已知限制與下一步
- 語料引文與出處以繁體中文與英文撰寫，其餘 16 語系共用英文引文並完整本地化介面外殼。
- 因目前本機 GitHub OAuth 憑證權限僅含 `gist`、`read:org`、`repo`（不含 `workflow` scope），首次推送已移除 `.github/workflows/verify.yml`；所有靜態與無頭瀏覽器驗證（`verify.mjs`、`smoke.mjs`、`stability-lint`、`stability-smoke`）仍完整保留於本機與 `tools/`。若日後補授 `workflow` scope，可再加回 CI workflow。
- 發布 `v001 · Beta` 後，待日後升級正式版前建議執行 `PERSONA-QA.md` 5 角色黑盒假人驗貨。
