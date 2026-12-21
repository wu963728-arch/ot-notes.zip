# OT 活動紀錄小幫手

點選當天觀察到的表現，組成職能治療活動紀錄，並依床號和日期填入 Word 紀錄表。
另有「個案評估」分頁：點選問題原因與復健目標計畫，產生「個案問題」和「復健目標與計劃」兩張表，並提醒每兩個月重新評估。
純靜態網站，不需要伺服器、資料庫或安裝步驟。

## 部署到 GitHub Pages

1. 在 GitHub 建立新的 repository，例如 `ot-notes`，選 **Public**（免費帳號要公開才能使用 Pages）。
2. 選 **Add file → Upload files**，把這個資料夾**裡面的檔案**全部拖進去，按 **Commit changes**。`index.html` 要在最外層，不要連外層資料夾一起上傳。
3. 到 **Settings → Pages**，Source 選 **Deploy from a branch**，Branch 選 **main**、資料夾選 **/(root)**，按 **Save**。
4. 等幾分鐘後重新整理該頁，會出現網址：`https://您的帳號.github.io/ot-notes/`

## 檔案

| 檔案 | 用途 |
|---|---|
| `index.html` | 頁面內容 |
| `style.css` | 外觀 |
| `app.js` | 功能 |
| `phrases.js` | 每日紀錄句庫與個案評估句庫，要增刪句子改這裡 |
| `jszip.min.js` | 讀寫 .docx 的元件（JSZip 3.10.1，MIT 或 GPLv3 授權） |

## 資料與隱私

- 床號和紀錄只存在使用者的瀏覽器（localStorage），Word 檔也在瀏覽器裡處理。網站沒有後端，並以 Content-Security-Policy 禁止程式對外連線。
- 不同電腦、不同瀏覽器之間不會同步。清除瀏覽資料會一併刪除紀錄。
- 共用電腦用完後，請在「設定」按「清除全部資料」。
- **不要把 Word 紀錄表、備份文字或任何個案資料上傳到這個 repository。** 刪除檔案後，內容仍會留在版本歷史裡。
- 任何知道網址的人都能開啟網站，但看不到您瀏覽器裡的紀錄。
- 用於實際病歷前，請先取得院方資訊單位同意。
