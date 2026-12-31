# 小遊戲

純 HTML / CSS / JavaScript 的網頁小遊戲，一個遊戲一個資料夾，不需要安裝或打包。

| 遊戲 | 資料夾 | 說明 |
| --- | --- | --- |
| 蘅 紙筆手作 | `stationery-shop/` | 鋼筆淡彩風的文具店：逛貨架、試寫、蓋印章，依客人的需求和預算挑文具 |

## 在自己的電腦上執行

直接用瀏覽器打開 `index.html` 就可以玩，也可以起一個本機伺服器：

```bash
python -m http.server 8000
```

再打開 <http://localhost:8000>。

## 放上 GitHub Pages

Settings → Pages → Source 選「Deploy from a branch」，Branch 選 `main`、資料夾選 `/ (root)`。

## 文具店的檔案

| 檔案 | 內容 |
| --- | --- |
| `index.html` | 頁面結構 |
| `style.css` | 樣式 |
| `game.js` | 遊戲主程式：基本商品與客人、試寫引擎、印章、籃子、結帳、收據 |
| `goods.js` | 後來加的商品、分區名稱和客人 |
| `mart.js` | 賣場畫面：貨架陳列、水彩效果 |

- **改店名**：`game.js` 最上面的 `SHOP`，以及 `index.html` 的 `<title>` 和 `<h1>`。
- **加商品**：在 `goods.js` 的 `P` 陣列最後面加一筆。已經有的商品不要調換順序，玩家的鉛筆盒是用順序記錄的。
- **加客人**：在 `goods.js` 的 `M` 裡加一筆，`q` 是達成條件。預算會自動算，不用填。

遊戲紀錄存在玩家瀏覽器的 localStorage，不會傳到任何地方。
