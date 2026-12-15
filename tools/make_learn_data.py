#!/usr/bin/env python3
"""自學追上站資料生成器 —— data/learn/*.json → data/*.js

教材規則由 learn_material 提供：
  * 只輸出「可以出站」的內容（review 旗標未清的題目一律剔除）
  * 教師欄位不進公開檔；缺引用、重複 id 或題型錯配會在寫檔前中止公開生成
  * 每課題一個 .js 檔（首頁只載入 index.js，進入課題才載入該課題的檔）

輸出
    data/index.js            首頁用：Stage、課題清單、統計
    data/topic-<id>.js       單一課題的完整內容（概念卡＋長題示範＋MC 頁）
    data/meta.js             版本與產生時間（除錯用）

用法
    python tools/make_learn_data.py
    python tools/make_learn_data.py --out build/learn-preview   # 本機預覽
    python tools/make_learn_data.py --include-review            # 連未覆核題目一併輸出（只限本機預覽）

--out 指向其他目錄時保留容錯預覽並印出結構診斷，不修改公開 HTML 版本戳。
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import sys
from datetime import datetime, timezone

from learn_material import LearnMaterial, MaterialError

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(BASE, "data", "learn")
OUT_ROOT = BASE          # 網站就在 repo 根目錄（Pages 由 root 提供）→ 直接寫入 data/

# ── 版本戳（cache stamp）──────────────────────────────────────────────────────
# 以前是「按小時」產生 ?v=（window.__V = YYYYMMDDHH）：同一小時內再部署，URL 完全一樣，
# 瀏覽器與 GitHub Pages 的 CDN 就用回自己的舊檔 —— 學生「老師改了，但我看不到」。
# 現在改成依內容算 hash：內容一變，?v= 必變，下次載入一定取到新檔。
STAMP_RE = re.compile(r'window\.__V\s*=\s*[^;]+;')
# 樣式表本身都要帶 ?v=：只計入 hash 而 link 冇 query，瀏覽器仍會用舊 CSS。
CSS_LINK_RE = re.compile(r'href="assets/style\.css(?:\?v=[^"]*)?"')
STAMP_HTML = ("index.html", "foundations.html", "revision.html", "topic.html", "wrong.html")
STAMP_ASSETS = ("assets/app.js", "assets/circle.js", "assets/learn-progress.js", "assets/learn-math.js", "assets/learn-reading.js", "assets/i18n.js", "assets/style.css",
                "data/learn/bank.json", "data/learn/lessons.json",
                "data/learn/solutions.json", "data/learn/concepts.json",
                "data/learn/checks.json", "data/learn/prompt-templates.json",
                "data/learn/navigation.json")

# 生成檔內有 "generatedAt" 時間戳：算內容 hash 時要剔走它，否則 ?v= 每次生成都會變
# （變相退回「時間戳」），只有內容真的改了才應該變。
TS_RE = re.compile(rb'"generatedAt"\s*:\s*"[^"]*"')


def content_stamp(out: str) -> str:
    h = hashlib.sha1()
    files = []
    for rel in STAMP_ASSETS:
        p = os.path.join(BASE, rel)
        if os.path.exists(p):
            files.append((rel, p))
    data_dir = os.path.join(out, "data")
    if os.path.isdir(data_dir):
        for name in sorted(os.listdir(data_dir)):
            if name.endswith(".js"):          # index.js／meta.js／topic-<id>.js
                files.append((os.path.join("data", name), os.path.join(data_dir, name)))
    for rel, p in files:
        h.update(rel.encode("utf-8"))
        with open(p, "rb") as f:
            h.update(TS_RE.sub(b'"generatedAt":""', f.read()))
    return h.hexdigest()[:8]


def write_stamp(stamp: str) -> list:
    changed = []
    # start.html 沒有 window.__V（不載入 app.js），但一樣要換 CSS 的 ?v=
    for name in STAMP_HTML + ("start.html",):
        path = os.path.join(BASE, name)
        if not os.path.exists(path):
            continue
        with open(path, encoding="utf-8") as f:
            src = f.read()
        new = STAMP_RE.sub('window.__V = "%s";' % stamp, src, count=1)
        new = CSS_LINK_RE.sub('href="assets/style.css?v=%s"' % stamp, new)
        if new != src:
            with open(path, "w", encoding="utf-8", newline="\n") as f:
                f.write(new)
            changed.append(name)
    return changed


def _load(name: str, default=None):
    path = os.path.join(DATA, name)
    if not os.path.exists(path):
        if default is None:
            raise SystemExit("缺少資料檔：%s" % path)
        return default
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def write_js(path: str, var: str, obj) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write("// 自動生成，請勿手改（來源：data/learn/；重新生成：python tools/make_learn_data.py）\n")
        f.write("window.%s = " % var)
        json.dump(obj, f, ensure_ascii=False, indent=1)
        f.write(";\n")


def main(argv: list[str] | None = None) -> int:
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

    ap = argparse.ArgumentParser(description="data/learn → data/*.js")
    ap.add_argument("--out", default=OUT_ROOT, help="輸出根目錄（預設 repo 根）")
    ap.add_argument("--include-review", action="store_true",
                    help="連 review 未覆核的題目一併輸出（只限本機預覽，切勿發佈）")
    args = ap.parse_args(argv)

    documents = {
        "bank": _load("bank.json"),
        "lessons": _load("lessons.json"),
        "concepts": _load("concepts.json", {"cards": []}),
        "solutions": _load("solutions.json", {"solutions": {}}),
        "checks": _load("checks.json", {"checks": {}}),
        "figures": _load("figures.json", {"figures": {}}),
        "publish": _load("publish.json", {"holdTopics": []}),
        "navigation": _load("navigation.json", {}),
        "prompt-templates": _load("prompt-templates.json", {}),
    }
    material = LearnMaterial(documents)
    out = args.out if os.path.isabs(args.out) else os.path.join(BASE, args.out)
    is_public = os.path.realpath(out) == os.path.realpath(OUT_ROOT)
    try:
        view = material.public_view(include_review=args.include_review, strict=is_public)
    except MaterialError as exc:
        print("教材結構檢查不通過，保留原有生成檔：\n%s" % exc, file=sys.stderr)
        return 1
    if not is_public:
        for issue in view["issues"]:
            if not issue.warning and issue.rule != "S5":
                print("預覽診斷：%s" % issue, file=sys.stderr)
    out_data = os.path.join(out, "data")
    kept_files = set()
    for payload in view["topics"]:
        tid = payload["id"]
        name = "topic-%s.js" % tid
        kept_files.add(name)
        write_js(os.path.join(out_data, name),
                 "LEARN_TOPIC_%s" % str(tid).upper().replace("-", "_"), payload)

    index_obj = view["index"]
    counts = index_obj.pop("counts")
    index_obj["generatedAt"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    index_obj["counts"] = counts
    blocked = view["blocked"]
    hold = material.held
    removed = view["teacherFieldsRemoved"]
    merged = view["mergedSolutions"]
    figures = material.figures
    tpl_doc = documents["prompt-templates"]

    # 清掉已暫緩／已刪除課題的殘留資料檔（否則學生仍載入得到舊內容）
    stale = 0
    if os.path.isdir(out_data):
        for fn in os.listdir(out_data):
            if fn.startswith("topic-") and fn.endswith(".js") and fn not in kept_files:
                os.remove(os.path.join(out_data, fn))
                stale += 1
    if stale:
        print("已移除 %d 個暫緩／不再使用課題的資料檔" % stale)
    write_js(os.path.join(out_data, "index.js"), "LEARN_INDEX", index_obj)
    write_js(os.path.join(out_data, "meta.js"), "LEARN_META",
             {"generatedAt": index_obj["generatedAt"],
              "blockedQuestions": sorted(blocked),
              "teacherFieldsRemoved": removed})

    # 題圖（本階段暫無；保留未來使用）
    img_src = os.path.join(BASE, "images", "questions")
    if os.path.isdir(img_src):
        os.makedirs(os.path.join(out, "images", "questions"), exist_ok=True)

    # KaTeX 自托管資源：learn/vendor/katex 若不存在，從每日站的 copy 過來
    # （離線可用，不依賴 CDN；只需做一次，之後可提交入庫）
    vendor_dst = os.path.join(out, "vendor", "katex")
    vendor_src = os.path.join(BASE, "site", "vendor", "katex")
    if not os.path.isdir(vendor_dst) and os.path.isdir(vendor_src):
        shutil.copytree(vendor_src, vendor_dst)
        print("已複製 KaTeX 自托管資源 → %s" % os.path.relpath(vendor_dst, BASE))

    if is_public:
        stamp = content_stamp(out)
        touched = write_stamp(stamp)
        print("版本戳（內容 hash）%s → %s"
              % (stamp, "、".join(touched) if touched else "HTML 無變動"))

    print("輸出目錄：%s" % os.path.relpath(out, BASE))
    print("課題 %d 個 · MC %d 題 · 長題示範 %d 題 · 概念卡 %d 張"
          % (index_obj["counts"]["topics"], index_obj["counts"]["mc"],
             index_obj["counts"]["long"], index_obj["counts"]["cards"]))
    if blocked:
        print("暫緩出站（review 未覆核）：%d 題 → %s" % (len(blocked), ", ".join(sorted(blocked))))
    if hold:
        print("暫緩出站（面板開關）：課題 %s" % ", ".join(sorted(hold)))
    if figures:
        n_card = sum(1 for k in figures if not k.startswith("eph-"))
        print("示意圖（SVG）：概念卡 %d 張 · 題目 %d 題 · 共 %d 幅"
              % (n_card, len(figures) - n_card, sum(len(v) for v in figures.values())))
    print("已剔除教師欄位 %d 個；題解已併入題目 %d 題" % (removed, merged))
    if tpl_doc.get("zh") and tpl_doc.get("en"):
        print("問 AI 提問模板：中英各 1 份已內嵌")
    else:
        print("⚠ 問 AI 提問模板缺少 zh 或 en（前端會隱藏「問 AI」按鈕）")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
