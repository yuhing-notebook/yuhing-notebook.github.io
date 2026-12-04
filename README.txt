育英課堂筆記助手 V2 — PAGES-V2.0.0
====================================
以校長提供的 GitHub Pages 六份檔案為基礎，重用校徽、藍金風格、PWA、直接錄音與本機錄音暫存的設計；重寫前端資料管理及 Gemini 呼叫。無 GAS、Sheets、Drive、校方 AI 金鑰或 Trigger。

【部署】
1. 解壓縮 Yuhing-ClassNote-Pages-V2.zip。ZIP 根目錄即網站根目錄。保留 vendor/ 子目錄及全部內容。
2. 進入 https://github.com/yuhing-notebook/yuhing-notebook.github.io ，選 Add file > Upload files。將解壓縮後的檔案及 vendor/ 資料夾上傳到 main 根目錄，不是上傳 ZIP 或包一層資料夾。若網頁上傳無法保留 vendor 子目錄，請用 GitHub Desktop 或 Git，確認路徑 vendor/opencc.js。 .nojekyll 是隱藏檔，若網頁不接受可省略（本專案未使用 Jekyll 特殊路徑）。
3. Commit changes。Settings > Pages > Deploy from a branch > main > / (root)，Save，確認 Enforce HTTPS。
4. Actions 確認 pages build and deployment 成功，再開啟 https://yuhing-notebook.github.io/。
5. 先驗收本機筆記、錄音、備份、手機畫面。公開部署預設 aiEnabled:false；只在學校已確認成人限定且符合 Gemini API 條款的部署範圍時，才將 config.js 中 aiEnabled:false 改為 aiEnabled:true。此設定不是權限機制，不能限制公開網站的實際訪客；靜態網站無法獨立驗證年齡或校內身分。若面向混合年齡學生，不要開放 Gemini 功能，使用合適的 Workspace 教育工具或經確認的其他服務。不得將聲明或 Workspace 標籤當作獨立年齡驗證。
6. 在合格的成年試行環境，用自己的受限 Gemini Authentication Key 驗證（新版 AQ. 格式，實際是否可用由 Google 決定），測試 F5、關閉重開、短音檔、長音檔、PDF/圖片、PPTX。驗證會用一次小型生成請求。模型優先採 gemini-3.8-flash、gemini-3.5-flash-lite、gemini-2.5-flash，以 models.list 實際回應選擇，未支援時顯示錯誤；不跨用校方金鑰。無法從金鑰驗證判斷免費方案或年齡，請自行確認專案計費，勿啟用不需要的付費功能。
7. 後續更新時請一起更新所有檔案並更改 sw.js CACHE 與 config.js version，關閉其他舊分頁再開啟；已安裝 PWA 有可能保留前一版直到更新完成。

【金鑰及本機資料】
首次驗證成功，私人裝置勾選「記住金鑰」，將金鑰存於 localStorage（明文，畫面遮蔽，非加密保管庫）。同一網站、瀏覽器及設定檔下重開可自動略過第一關。沒有 Google Workspace 登入、跨裝置同步或永久保存保證。更換裝置、瀏覽器設定檔、網址、清除網站資料、條款版本變更、模型移除或未記住金鑰，可能需重新設定。公共電腦請取消記住，離開前清除本站資料。網站程式及同來源腳本可讀本機金鑰，因此維護者要保護 GitHub 帳號、啟用 MFA、限制 repo 寫入權、審核每次更新；正式服務建議安全後端。沒有把金鑰存入 GitHub、Sheets、備份 JSON 或 URL 的設計。API 以 x-goog-api-key header 送至 Google HTTPS。
筆記、自訂字典及錄音暫存使用 IndexedDB；不限制 8 筆，但受裝置配額及瀏覽器回收影響。錄音暫存需定期下載與刪除。備份 JSON 僅含筆記、詞彙，匯入另建副本，不備份金鑰或錄音。新網址無法讀取舊 github.io 來源的 localStorage 或 IndexedDB；既有資料不自動搬移。

【AI 與檔案】
錄音：60 MB、60 分鐘，使用 AudioContext 解碼後在本機每 180 秒轉成 16 kHz mono WAV，每段完成即寫入筆記，長錄音中斷保留已完成段落，沒有自動續傳或重啟背景任務。手機記憶體不足、編碼不支援時需縮短或轉成 MP3/WAV。手機熄屏、離開頁面可能中斷錄音；無法保證當機後所有容器格式可完整重組。請保持頁面開啟，關閉網頁後不會繼續 AI 處理。
教材：最多 5 份；PDF/JPG/PNG/WebP 每份 10 MB 由 Gemini 擷取；PPTX 20 MB 本機解析投影片 XML 文字（依檔案編號排列，非保證實際投影片順序；不含圖表、圖片、講者備忘稿）；TXT/MD 2 MB。合計擷取文字 80,000 字上限。PDF、圖片文字擷取可能不完整。生成摘要時傳送逐字稿及教材文字，不重送原始錄音。
校正：OpenCC-JS cn->tw；本機及 AI 建議局部替換，人工選取才套用，原始逐字稿正文保留，時間標記經格式化且為 AI 估計。數字、單位、否定詞保護是啟發式檢查，不是醫療正確性保證。不得使用 AI 內容作臨床決策。
免費 API 輸入輸出可能由 Google 用於改善產品或人工審閱；不送個資、病患可辨識資料、敏感機密資料或未授權教材。https://ai.google.dev/gemini-api/terms
金鑰安全：https://ai.google.dev/gemini-api/docs/api-key

【驗收狀態】
Node 核心 21 項通過；Chromium 離線 DOM 20 項通過（Gemini、localStorage、IndexedDB 以合成 fixture 模擬；實際 WAV 解碼與 PPTX 解析）。本機 Chromium 管理政策阻擋 localhost 導航及麥克風，未進行真正網站導航、持久儲存、Service Worker/PWA 安裝、真實麥克風、iOS Safari 或真實 Gemini API/CORS 驗證。請先驗收，勿視為已正式上線或獨立資安審查完成。
OpenCC-JS 1.4.2 由既有使用者提供的 bundle 擷取，附 MIT、Apache-2.0 授權文字及來源說明；公開發布前請核對官方套件原始授權及任何額外 NOTICE，並確認校長同意在新公開 repo 使用原校徽與程式。
