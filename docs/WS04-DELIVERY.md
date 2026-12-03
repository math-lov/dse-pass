# WS04：坐標平面上的點的變換

課程入口：<https://math-lov.github.io/dse-pass/topic.html?course=coordinate-transformations>。

完整原題共 91 題，另加 8 題明確標示「熱身練習（自編）」的練習；共 99 題、8 張概念卡、104 部長題答案核對。

| 來源 | 數量 | 題庫 ID 後綴 |
|---|---:|---|
| 概念重點示例 | 28 | key01–key28 |
| 4A 基礎練習 | 12 | a01–a12 |
| 卷一例題與配套練習 | 4 | bex01–02、bpr01–02 |
| 4B 卷一練習 | 23 | b01–b23 |
| 卷二例題與配套練習 | 4 | cex01–02、cpr01–02 |
| 4C 卷二選擇題 | 20 | m01–m20 |
| 自編熱身 | 8 | w01–w08 |

兩節分為「平移與反射」（24 條示範、10 題 MC）和「旋轉、複合變換與幾何判斷」（43 條示範、22 題 MC）。每條示範獨佔一頁，MC 每頁 2–3 題，避免尾頁只剩一題。

原英文題幹、選項及考試引用保留；中文題幹、步驟理由、常見錯誤、逆向驗算與圖說均有英語對照。概念重點的圖文示例改寫為完整的單獨題幹，保留原來的點、方向、角度與鏡軸條件。4A Q10(a) 原檔的「90.」按解答正規化為 90 度。原檔未標分的概念示例及 4A 維持不計分，卷一題按來源標分。

來源檔雜湊、原題清單及逐題運算模型存於 [ws04.json](../data/learn/source-manifests/ws04.json)。原始 Word 與抽取草稿仍留在本機的忽略目錄。

新增 198 幅 SVG 示意圖；全站共 203 幅。坐標軸採相同比例，圖中短標籤配雙語圖說。題幹圖只列已知點與鏡軸，影像和幾何比較圖隨題解逐步出現。隱藏題解後只保留已知圖。圖由 [ws04_figures.py](../tools/ws04_figures.py) 依題目模型生成，透過原有圖形生成器更新。

驗證包括：

- 獨立矩陣運算覆核每個影像及逆變換；精確分數、距離平方、向量內積／外積覆核斜率、距離、中點、平行、垂直及共線結論。
- 對照來源抽取稿檢查原英文題幹、分部與選項；原卷 MC 答案鍵另行比對。
- 四項故障注入：錯 MC 鍵、旋轉符號錯誤、中點核對鍵錯誤、原題條件被改動，均須被攔下。
- 結構零錯誤、零警告，繁體字檢查、真 KaTeX 渲染及全部 SVG 標籤檢查。
- 學生流程涵蓋新課程入口、概念回想與進度隔離、已知圖／解答圖揭示、逆向題答錯提示與改正、分部核對及隱藏題解。
- 代表圖另有實際 SVG 光柵化檢視，涵蓋反射、順時針旋轉、中點與垂直線。

常用指令：

~~~bash
python3 tools/ws04_check.py
python3 tools/ws04_check_test.py
python3 tools/make_learn_figures.py
python3 tools/learn_figure_check.py
python3 tools/make_learn_data.py
python3 tools/learn_check.py --quiet
python3 tools/learn_lang_check.py --site
node tools/learn_katex_check.js
node tools/learn_smoke_test.js
~~~
