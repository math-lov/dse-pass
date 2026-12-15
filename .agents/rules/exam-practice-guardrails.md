---
description: Confidentiality boundaries, SymPy verification invariants, and DSEPass publishing gates for practice paper authoring.
---

# 試卷與練習包編製護欄（Exam Practice Guardrails）

## 1. 保密與公開 Repo 邊界
- `inbox/` 與 `local-teacher/` 均為**僅限本機**的教師工作目錄，嚴禁將原始試卷、教師版答案／題解、或私人對照紀錄複製或匯入 `data/learn/`、`data/`、`learn/` 或任何受 git 追蹤的路徑。
- 任何 `git add` 或提交動作前，必須先檢查 `git status` 與 `git check-ignore`，確認機密檔及僅限本機的客製化目錄未被意外追蹤。

## 2. 數學正確性與選擇題規範
- 每道新增或改編的選擇題（MC）都必須通過 Python（`sympy`）程式驗算，確認：
  1. A–D 四個選項中**有且僅有一個**數學上正確的答案；
  2. 四個選項數值／表達式互不重複且干擾項合理；
  3. 同一份 36 題練習卷的 Section A（24 題）與 Section B（12 題）之正確選項（A/B/C/D）分佈均勻。
- 幾何與圖像題的配圖須使用清晰、標註準確的向量圖（SVG），圖中數據與題幹及題解完全一致。

## 3. DSEPass 網站發佈前檢查門檻
- 在將任何溫習包納入網站資料前，必須通過以下全部檢查且要求 **0 錯誤、0 警告**：
  - `python tools/learn_check.py`
  - `python tools/learn_figure_check.py`
  - `node tools/learn_katex_check.js`
- 新建網站溫習包先在本機建置與預覽確認無誤，未經教師明確指示前，不得執行 `git push` 上線。
