# WS05：一元二次方程

課程入口：<https://math-lov.github.io/dse-pass/topic.html?course=quadratic-equations>。

使用 EPH_DSEPass_WS05_e.docx 與對應的解答檔，完整保留 79 道原題／示例，另加 8 題標示「熱身練習（自編）」的練習。共 87 題、8 張概念卡、50 部長題答案核對。

| 來源 | 數量 | 題庫 ID 後綴 |
|---|---:|---|
| 概念重點示例 | 8 | key01–key08 |
| 5A 基礎練習 | 21 | a01–a21 |
| 卷一例題與配套練習 | 4 | bex01–02、bpr01–02 |
| 5B 卷一練習 | 8 | b01–b08 |
| 挑戰題 | 1 | challenge01 |
| 卷二例題與配套練習 | 4 | cex01–02、cpr01–02 |
| 5C 卷二選擇題 | 33 | m01–m33 |
| 自編熱身 | 8 | w01–w08 |

兩節分別為「解方程與幾何列式」（21 條示範、20 題 MC）與「判別式、代入與根的關係」（21 條示範、25 題 MC）。每條示範獨佔一頁，MC 每頁 2–3 題。程度編號不顯示內部工作紙代號，原卷未標分的概念示例及基礎題維持不計分。

解法按小步驟加入雙語理由、常見錯誤、驗算及重做提示。含未知數因式的題目保留零根，平方開根保留兩支答案，參數題區分嚴格與包含重根的邊界；幾何題逐一檢查候選值是否產生正長度。求根公式保留精確分數與根式。

本機另有 DSEL5 系列的同號工作紙。抽取器新增 --series 選項，輸出名稱重複時會在寫入前停止，避免不同系列互相覆寫。Symbol 字型的 α、β、Δ 會按字型轉成正確 Unicode，保留它們與拉丁係數的區別。來源檔雜湊、逐題模型、嵌圖公式的 LaTeX 轉寫與正規化記錄存於 [ws05.json](../data/learn/source-manifests/ws05.json)。

新增 10 幅 SVG：四個長方形的已知長度圖、兩幅原卷面積題圖、三幅判別式概念圖及一幅幾何概念圖。原卷梯形與切角多邊形依 Word 原生圖形的邊與標籤重繪。全站共 213 幅示意圖，原有圖形保持相同。圖形由 [ws05_figures.py](../tools/ws05_figures.py) 生成。

驗證內容：

- 標準庫的精確根式運算獨立覆核完整根集，包含重根、零根與參數令兩根重合的情況。
- 從判別式多項式導出參數值或範圍，核對所有開閉端點及二次項係數非零限制。
- 以精確分數核對根之和／積、平方和、移位乘積、根的整塊代入及幾何篩根。
- 檢查解方程步驟中的標準式與分解因式、Vieta 等式鏈，以及根代入的每個等式。
- 每條 MC 與長題核對必須恰有一個正確選項，並比對原卷答案鍵、英文題幹與原選項。
- 五種故障注入：漏零根、錯誤端點、負長度候選值、兩個正確選項及「最後根正確但中間分解錯誤」，均須被攔下；另驗證精確根式與重根運算。
- 四項來源抽取回歸測試，涵蓋字型內碼歧義、希臘根名／拉丁係數，以及來源衝突與明確選擇系列。
- 結構零錯誤零警告、繁體字檢查、真 KaTeX、SVG 標籤檢查及實際光柵化檢視。
- 學生流程涵蓋概念回想進度隔離、求根公式、可跳過的漏根思考題、幾何核對重試、面積圖揭示、三種語言及問 AI 的希臘字母題幹。

常用指令：

~~~bash
python3 tools/extract_eph.py --files WS05 --series DSEPass
python3 tools/eph_digest.py --files WS05 --variant both --max-len 0
python3 tools/extract_eph_test.py
python3 tools/ws05_check.py
python3 tools/ws05_check_test.py
python3 tools/make_learn_figures.py
python3 tools/learn_figure_check.py
python3 tools/make_learn_data.py
python3 tools/learn_check.py --quiet
python3 tools/learn_lang_check.py --site
node tools/learn_katex_check.js
node tools/learn_smoke_test.js
~~~
