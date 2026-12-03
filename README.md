# 自學追上站 · DSE Pass

首頁以兩張入口卡分流：**數學拆解 · Maths Unpacked**（直接按課題學習）與
**測考溫習 · Test & Exam Revision**（年級 → 溫習包 → 精選練習）。
數學拆解每課可自由切換 **概念卡／逐步示範／練習**，MC 維持每頁 3 題。題目照原檔（英文）、題解中英對照，
可重做、可重置；進度只存在學生自己的瀏覽器（無計時、不計分、無排名）。

| 項目 | 值 |
|---|---|
| 線上 | `https://math-lov.github.io/dse-pass/`（網站就在 repo 根目錄） |
| Repo | `https://github.com/math-lov/dse-pass` |
| 本機 | `C:\Code Buddy\DSEPass` |
| 來源課題 | **第一階段 · 數學基礎**：`ws01`（18 MC ＋ 7 條示範）、`ws01b`（27 題 MC）、`ws01c`（卷一 32 題，四節）、`ws02` 二元一次方程、`ws03` 公式與恆等式、`ws04` 坐標變換、`ws05` 一元二次方程、`ws06` 多項式的進一步探討<br>**第二階段 · 統測前哨戰**：`as01` 二次方程與複數（兩節）、`as02` 直線方程（讀圖題）、`as03` 不等式、`as04` 排列與組合 |
| 規模 | 12 個來源課題 · 681 題（MC 323 ＋ 長題 358）· 69 張概念卡 · 681 份題解 |
| 進度 | 只存學生瀏覽器，不收集任何資料 |

## 頁面與檔案

| 檔案 | 用途 |
|---|---|
| `index.html` | 首頁（兩張入口卡、使用指南、工具與設定） |
| `foundations.html` | 數學拆解：直接列出 6 個課程，因式分解三份原有內容合為一個入口 |
| `revision.html` | 測考溫習：年級清單；`?grade=s5` 列溫習包；`?pack=uniform-test` 開啟溫習包 |
| `topic.html?course=<course>&p=N` | 合併課程頁，按概念卡／示範／練習編排；仍使用原有題目與進度 key |
| `data/learn/navigation.json` | 手改：課程與來源課題的對應、年級、溫習包與相關基礎課程 |
| `topic.html?t=<topic>&p=N` | 課題頁：概念卡 → 示範頁 → MC 練習頁（多節課題有「第 N 節」分隔） |
| `wrong.html` | 弱點升級庫（兩次都答錯的 MC ＋ 學生自己加入的長／短答） |
| `start.html` | 開始之前（使用指南） |
| `quadratic-inequalities.html` | 二次不等式探索器（獨立互動頁） |
| `data/learn/*.json` | ✅ **手改**：`bank`／`concepts`／`solutions`／`lessons`／`figures`／`prompt-templates`／`checks`（長題答案核對） |
| `docs/LONG-CHECK-REVIEW.md` | 長題答案核對的覆核表（每批簽核後才 push） |
| `data/*.js` | ❌ 生成檔（下次生成會覆蓋） |
| `tools/make_learn_data.py` | 生成 `data/*.js` ＋ 寫版本戳（**內容 hash**；算 hash 時會剔走 `generatedAt`，所以無改動時 `?v=` 不會亂跳） |
| `tools/learn_material.py` | 生成器、結構檢查器及面板共用的教材規則：引用診斷、題解合併、公開過濾、編輯視角及統計；不讀寫檔案或修改來源 |
| `tools/learn_material_test.py` | 教材投影與命令列契約測試；以暫存目錄驗證錯誤時保留舊檔、預覽、版本戳及面板讀取 |
| `tools/learn_check.py` | 結構／契約／雙語／數式／排版規則（S1–S10、I1–I12、R1–R2）→ **必須 0 錯 0 警** |
| `tools/ws04_figures.py` | 由 WS04 來源模型生成坐標圖：題幹只顯示已知點，影像與幾何比較隨解題步驟揭示 |
| `tools/learn_figure_check.py` | 示意圖 SVG 檢查（只准來源可控的標籤；禁 `script`／事件屬性） |
| `tools/learn_katex_check.js` | 用真 KaTeX 逐條解析所有數學式 |
| `tools/learn_smoke_test.js` | 學生全流程測試（jsdom ＋ 真 KaTeX） |
| `assets/learn-progress.js` | 學習進度及作答 module：沿用 `dse-learn:v1`，集中 MC／長題核對、弱點加入、重練與清空規則；由 `app.js` 呈現結果 |
| `tools/learn_progress_test.js` | 作答生命週期契約測試（Node 內置測試工具，無額外相依）；覆蓋重開、舊記錄相容、跳過及跨記錄清除 |
| `assets/learn-reading.js` | 閱讀位置 module：集中網址與返回來源、課程載入、頁序、題／卡定位、分頁導覽及來源提示；畫面維持以邏輯頁碼標記進度 |
| `assets/learn-math.js` | 瀏覽器與 KaTeX 檢查器共用的數學標記 module：分開散文貨幣與數式內貨幣，處理巢狀重點標記及來源位置診斷 |
| `tools/learn_reading_test.js`、`tools/learn_math_test.js` | 閱讀與數學契約測試；包含課程部分載入失敗、位置優先序、金額顯示及 KaTeX 延遲載入 |
| `tools/learn_lang_check.py` | 繁體中文（台灣／大陸字形）檢查 |
| `docs/LEARN-ADD-TOPICS-HANDOFF.md` | **加課題的完整交接文件**：現況統計、過渡題做法、頁碼對照、硬規則、可直接貼的開場白 |

## 工作紙移植進度

WS01 因式分解已完成；WS02 二元一次方程新增 70 道原題與示例（A 12 題＋3 個示例、B 31、C 24）、6 道熱身及 8 張概念卡。WS03 公式與恆等式已加入 128 題（59 條示範、69 題 MC）及 8 張概念卡；`python tools/ws03_check.py` 獨立核對通過。WS04 坐標變換已加入 99 題（67 條示範、32 題 MC，包含 8 題自編熱身）及 8 張概念卡；`python3 tools/ws04_check.py` 以矩陣、精確分數及向量內／外積獨立覆核答案，並核對原題與原選項。WS05 一元二次方程已加入 87 題（42 條示範、45 題 MC，包含 8 題自編熱身）及 8 張概念卡；`python3 tools/ws05_check.py` 獨立覆核完整根集、判別式範圍、根與係數關係、正長度限制及原題選項。WS06 多項式的進一步探討已加入 163 題（97 條示範、66 題 MC，包含 8 題課前練習）及 8 張概念卡；`python3 tools/ws06_check.py` 用標準庫的精確多項式運算，獨立覆核長除法、餘式／因式、根的性質、公因式／公倍式及原分式定義限制。完整交付記錄見 [WS06-DELIVERY.md](docs/WS06-DELIVERY.md)。長除法概念與示範使用含商、除式、除號橫線及逐輪相減的標準直式，窄畫面可在式內捲動。WS07–WS19 已抽取來源草稿，按工作紙次序逐課整理與驗證；不會先建立空白課程入口。WS09 原檔只有 A、C，沒有 B 部分。

進度記錄在 `data/learn/migration.json`。WS02 原題對應及數學模型在 `data/learn/source-manifests/ws02.json`；`python tools/ws02_check.py` 以精確分數獨立覆核所有原題、答案及覆蓋數量。WS05 使用 DSEPass 原卷；完整覆蓋與來源處理見 [WS05-DELIVERY.md](docs/WS05-DELIVERY.md)。抽取時使用 `python3 tools/extract_eph.py --files WS05 --series DSEPass`，遇同題號多個系列會先要求明確選擇，並保留 Symbol 字型的希臘字母。新增的 `learningMode: "guided"` 沿用因式分解的概念選單、可選核對與綠色成功按鈕；不同課程的回想紀錄分開儲存。

## 維護兩區導覽

`data/learn/navigation.json` 的 `courses[].topicIds` 引用既有 `lessons.json` 課題。
同一份題目可用於完整課程與溫習包，無需複製題庫。加入內容後，更新此檔再跑生成與檢查。
`packs[].grade` 對應 `grades[].id`，`relatedCourseIds` 對應基礎課程。只有有內容的課程、溫習包及年級才顯示。

舊 `topic.html?t=...&p=...`／`?q=...` 網址與 `dse-learn:v1` 進度保持相容。
溫習包練習使用 `?t=...&pack=...`；相關基礎課程使用 `?course=...&from=...`，翻頁及重新載入後保留返回原包的入口。
首批整理現有中五統測前哨戰，未新增題目；逐題概念對應留待後續加入。

## 日常流程

```powershell
cd "C:\Code Buddy\DSEPass"

python -X utf8 tools/make_learn_data.py      # 生成（同時更新網站 HTML 的版本戳）
python -X utf8 tools/learn_material_test.py  # 教材規則與生成契約（只寫暫存目錄）
python -X utf8 tools/learn_check.py          # 0 錯 0 警
python -X utf8 tools/ws04_check.py           # 坐標變換與原題覆蓋獨立核對
python -X utf8 tools/ws05_check.py           # 二次方程、範圍、根與係數及幾何篩根核對
python -X utf8 tools/ws06_check.py           # 多項式、根的分類、分式及原題核對
python -X utf8 tools/ws06_check_test.py      # 數學與來源故障注入
python -X utf8 tools/learn_lang_check.py --site
python -X utf8 tools/learn_figure_check.py   # 只有加／改過示意圖才需要（例：as02 讀圖題）

$env:NODE_PATH = "C:\Code Buddy\DSEPass\node_modules"
node tools\learn_katex_check.js              # all LaTeX renders cleanly
node --test tools\learn_progress_test.js      # 作答與進度契約
node --test tools\learn_reading_test.js tools\learn_math_test.js # 閱讀及數學契約
node tools\learn_smoke_test.js               # all DSE Pass smoke tests passed

git add -A; git commit -m "…"; git push      # 約 1 分鐘上線
```

公開生成會先檢查全部來源教材的引用、重複 ID 與題型位置；有結構錯誤時回傳非零，
保留原有生成檔及 HTML 版本戳。`--out` 指向其他目錄時可容錯預覽，並印出診斷；
未覆核題目與暫緩課題沿用既有過濾規則，`--include-review` 可在預覽時納入未覆核題目。
`learn_check.py` 仍獨立檢查完整來源的內容契約，`--quiet` 只影響顯示，不改變通過與否。
教材用語見 [GLOSSARY.md](GLOSSARY.md)。

## 換電腦／第二部電腦編輯

網站、可編輯資料層（`data/learn/*.json`）、工具與自托管 KaTeX（`vendor/`）全部都在 GitHub，
所以新電腦只要 clone 就可以繼續改：

```powershell
# 先裝：Git、Node.js ≥ 22（package.json 指定）、Python 3（日常工具只用標準庫）
# push 需要一次 GitHub 登入（Git Credential Manager 或 Personal Access Token；密碼已不支援）
git clone https://github.com/math-lov/dse-pass.git "C:\Code Buddy\DSEPass"
cd "C:\Code Buddy\DSEPass"
npm install                    # jsdom 30 ＋ katex 0.16（冒煙測試與 KaTeX 檢查要用）

# 確認 clone 健康：跑一次上面的「日常流程」，全部綠燈才開始改
```

| 不入庫的項目 | 原因 | 新電腦怎辦 |
|---|---|---|
| `inbox/`（來源 docx：試卷、課本練習等） | `.gitignore` 排除，永不發佈 | 要就地參考就用雲端硬碟／USB 複製過去 |
| `node_modules/` | 依賴不入庫 | `npm install` 重建 |
| `data/learn/raw/`、`tools/__pycache__/` | 抽取草稿／Python 快取 | 可重生，不用帶 |

**兩部電腦的節奏**：開工前先 `git pull`（另一部機可能已 push）；改完 → 跑日常流程 →
`git add -A; git commit -m "…"; git push`；離開前一定要 push，回到另一部機先 pull。
同一時間只在一部機改，就不會有衝突。
（只改 `data/learn/*.json` 的話，記得跑 `python tools/make_learn_data.py` 重新生成 `data/*.js`。）

**抽新試卷的工具**（`cut_questions.py`／`recut_figures.py`／`panel_server.py` 等）另外需要
`pip install pymupdf rapidocr-onnxruntime`；日常編輯不需要。

**接上 AI 協作**：把 **`docs/CONTINUE-EDITING-PROMPT.md`** 內那段 prompt 貼給 AI
（已包含環境、閘門、架構與硬規則），在最後一節寫上這次要做的事就可以繼續。

## 內容規則（2026-09-28 老師指示，四個站共用）

1. **題目照原檔**（通常全英）；**解說中英齊全**（缺英文 = I1–I7 錯誤，不可發佈）。
2. **數式一律英文** —— `math`／`highlight` 與散文 `$…$` 內不可有中文（「或」寫 `\text{or}`）；中文只在解說。
3. **數式要分行** —— 一行過長要在 `=`／`\Rightarrow` **之前**斷行，運算符留在續行開頭。
4. **不標籤學生** —— 不寫「補底／落後／後進生／基礎較弱」等；改為描述做法。
5. **不可用 Markdown `**`**（前端不 render，會原樣顯示）。

自動防線：`learn_check` 的 **I9**（`**`）、**I10**（數式內中文）＝錯誤；**I11**（單行過長）、
**I12**（概念卡排版：公式方塊之後不可留句子尾巴／標點）＝警告；**S4** 會擋「`traps` 指向正確答案」
與「步驟寫『答案是 X』但 `answer` 鍵不同」；`learn_smoke_test.js` 亦會掃 `**` 與數式內中文。

## 加課題

見 **`docs/LEARN-ADD-TOPICS-HANDOFF.md`**（先讀它；內有現況、頁碼對照表與硬規則）。
現時 9 個來源課題已完成（第一階段 `ws01`／`ws01b`／`ws01c`／`ws02`／`ws03`；第二階段 `as01`–`as04`）；
下一個課題照該文件的流程加入即可。
（註：該交接文件的頁碼／路徑未必對應本站現況，數字要按本站對照。）

## 與其他站的關係（首頁有跳轉列）

| 站 | 網址 |
|---|---|
| **自學追上站**（本站） | `https://math-lov.github.io/dse-pass/` |
| 5A 數學溫習站 | `https://math-lov.github.io/s5a-maths/` |
| Endeavour 研習站 | `https://math-lov.github.io/endeavour/` |
