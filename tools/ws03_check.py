#!/usr/bin/env python3
"""Independent mathematical & structural audit for WS03 (Formulas and Identities).

Checks:
1. Source .docx SHA-256 hashes match data/learn/source-manifests/ws03.json.
2. Exact inventory counts: 8 concept cards, 2 lessons, 59 worked demos, 69 MC (8 warm-ups + 61 Section 3C).
3. All 69 MC questions have 4 unique options, valid answer key matching the independent answer key,
   complete traps + bilingual nudges for every wrong option, and at least one alt check.
4. All 59 long/short questions have matching parts/marking sums, valid 4-option checks, alt checks, and reflect.
5. Independent exact Fraction / multi-point algebraic verification of warm-ups, Paper 1 value-change
   questions (Q31-Q33), Section 3A identities (Key Point 2 + Q7-Q18), and Ratio Identities (Q50-Q53).
"""
import hashlib
import json
import os
import re
import sys
from fractions import Fraction

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data", "learn")


def load_json(rel):
    with open(os.path.join(DATA, rel), encoding="utf-8") as f:
        return json.load(f)


# Independent answer key verified against EPH_DSEPass_WS03_e_sol.docx & exact Fraction algebra
EXPECTED_MC_KEYS = {
    # 8 integrated warm-ups
    "eph-ws03-w01": "A",
    "eph-ws03-w02": "A",
    "eph-ws03-w03": "B",
    "eph-ws03-w04": "B",
    "eph-ws03-w05": "A",
    "eph-ws03-w06": "C",
    "eph-ws03-w07": "A",
    "eph-ws03-w08": "B",
    # Section 3C Examples & Practices
    "eph-ws03-cex01": "A",
    "eph-ws03-cpr01": "B",
    "eph-ws03-cex02": "A",
    "eph-ws03-cpr02": "C",
    "eph-ws03-cex03": "C",
    "eph-ws03-cpr03": "C",
    "eph-ws03-cex04": "A",
    "eph-ws03-cpr04": "D",
    # Section 3C Paper 2 Q1-Q53
    "eph-ws03-m01": "C",
    "eph-ws03-m02": "B",
    "eph-ws03-m03": "B",
    "eph-ws03-m04": "A",
    "eph-ws03-m05": "D",
    "eph-ws03-m06": "A",
    "eph-ws03-m07": "C",
    "eph-ws03-m08": "B",
    "eph-ws03-m09": "D",
    "eph-ws03-m10": "A",
    "eph-ws03-m11": "A",
    "eph-ws03-m12": "D",
    "eph-ws03-m13": "C",
    "eph-ws03-m14": "D",
    "eph-ws03-m15": "B",
    "eph-ws03-m16": "C",
    "eph-ws03-m17": "A",
    "eph-ws03-m18": "C",
    "eph-ws03-m19": "D",
    "eph-ws03-m20": "B",
    "eph-ws03-m21": "A",
    "eph-ws03-m22": "B",
    "eph-ws03-m23": "C",
    "eph-ws03-m24": "A",
    "eph-ws03-m25": "A",
    "eph-ws03-m26": "C",
    "eph-ws03-m27": "C",
    "eph-ws03-m28": "D",
    "eph-ws03-m29": "D",
    "eph-ws03-m30": "A",
    "eph-ws03-m31": "C",
    "eph-ws03-m32": "A",
    "eph-ws03-m33": "C",
    "eph-ws03-m34": "B",
    "eph-ws03-m35": "B",
    "eph-ws03-m36": "A",
    "eph-ws03-m37": "C",
    "eph-ws03-m38": "B",
    "eph-ws03-m39": "A",
    "eph-ws03-m40": "B",
    "eph-ws03-m41": "B",
    "eph-ws03-m42": "A",
    "eph-ws03-m43": "C",
    "eph-ws03-m44": "B",
    "eph-ws03-m45": "D",
    "eph-ws03-m46": "D",
    "eph-ws03-m47": "B",
    "eph-ws03-m48": "B",
    "eph-ws03-m49": "C",
    "eph-ws03-m50": "D",
    "eph-ws03-m51": "D",
    "eph-ws03-m52": "A",
    "eph-ws03-m53": "A",
}


def verify_exact_algebra(errors):
    """Independent Fraction/polynomial identity checks on core WS03 problems."""
    # 1. Paper 1 value-change Q31-Q33
    # Q31: (a) 2x + 3y = 12 => y = (12 - 2x)/3; (b) x increases by 6 => delta_y = -4 (decreases by 4)
    for x0 in (Fraction(0), Fraction(3, 2), Fraction(-5)):
        y0 = (12 - 2 * x0) / 3
        y1 = (12 - 2 * (x0 + 6)) / 3
        if y1 - y0 != Fraction(-4):
            errors.append("Q31 value-change mismatch")
    # Q32: (a) 3a + 4b = 20 => b = (20 - 3a)/4; (b) a decreases by 8 => delta_b = +6 (increases by 6)
    for a0 in (Fraction(0), Fraction(5, 3), Fraction(10)):
        b0 = (20 - 3 * a0) / 4
        b1 = (20 - 3 * (a0 - 8)) / 4
        if b1 - b0 != Fraction(6):
            errors.append("Q32 value-change mismatch")
    # Q33: (a) 3p - 5q = 15 => q = (3p - 15)/5; (b) p decreases by 10 => delta_q = -6 (decreases by 6)
    for p0 in (Fraction(0), Fraction(7, 2), Fraction(-4)):
        q0 = (3 * p0 - 15) / 5
        q1 = (3 * (p0 - 10) - 15) / 5
        if q1 - q0 != Fraction(-6):
            errors.append("Q33 value-change mismatch")

    # 2. Section 3A identities (Key Point 2a/2b + Q7-Q18) verified at 3 primes
    id_checks = [
        ("key2a", lambda x: 3 * x + 2 * (x - 4), lambda x: 5 * x - 8),
        ("key2b", lambda x: (3 * x - 2) * (3 * x + 4), lambda x: 9 * x**2 + 6 * x - 8),
        ("a07", lambda x: 7 * (x - 2) + 3 * x, lambda x: 10 * x - 14),
        ("a08", lambda x: 5 * (2 * x + 1) - 3 * x, lambda x: 7 * x + 5),
        ("a09", lambda x: 8 * (x - 3) + 12, lambda x: 8 * x - 12),
        ("a10", lambda x: 6 * (3 - 2 * x) - 7, lambda x: 11 - 12 * x),
        ("a11", lambda x: (x + 2) * (x - 5), lambda x: x**2 - 3 * x - 10),
        ("a12", lambda x: (2 * x - 3) * (x + 4), lambda x: 2 * x**2 + 5 * x - 12),
        ("a13", lambda x: (3 * x + 1) * (2 * x - 5), lambda x: 6 * x**2 - 13 * x - 5),
        ("a14", lambda x: (4 * x - 1) * (3 * x + 2), lambda x: 12 * x**2 + 5 * x - 2),
        ("a15", lambda x: (x + 4) * (x - 2) + 5, lambda x: x**2 + 2 * x - 3),
        ("a16", lambda x: 2 * (x + 3) ** 2 - 7, lambda x: 2 * x**2 + 12 * x + 11),
        ("a17", lambda x: (2 * x + 1) * (x - 3) - 2 * x, lambda x: 2 * x**2 - 7 * x - 3),
        ("a18", lambda x: 3 * (x - 2) ** 2 + 4 * x, lambda x: 3 * x**2 - 8 * x + 12),
    ]
    for name, lhs, rhs in id_checks:
        for x in (7, 13, 29):
            if lhs(x) != rhs(x):
                errors.append(f"Identity {name} failed at x={x}: {lhs(x)} != {rhs(x)}")

    # 3. Ratio identities Q50-Q53
    for x in (7, 13):
        # Q50: a:b = 7:1 => a=7, b=1, c=a+2b=9
        if 7 * (x + 9) + 1 * (2 * x + 9) != 9 * (x + 8):
            errors.append("Q50 ratio identity failed")
        # Q51: a:b = 3:2 => a=3, b=2, c=2a+b=8
        if 2 * 3 * (x - 2) + 2 * (x + 2) != 8 * (x - 1):
            errors.append("Q51 ratio identity failed")
        # Q52: a:b:c = 3:4:1
        if x * (x + 4 * 3) + 3 != x**2 + 3 * (4 * x + 1):
            errors.append("Q52 ratio identity failed")
        # Q53: a:b:c = 3:2:4
        if 4 * 3 - x * (x - 2 * 3) != 3 * (2 * x + 4) - x**2:
            errors.append("Q53 ratio identity failed")


def main():
    errors = []

    manifest = load_json("source-manifests/ws03.json")
    for sf in manifest.get("sourceFiles", []):
        fpath = os.path.join(ROOT, "inbox", "Exercise", sf["name"])
        if os.path.exists(fpath):
            with open(fpath, "rb") as f:
                digest = hashlib.sha256(f.read()).hexdigest()
            if digest != sf["sha256"]:
                errors.append(f"SHA-256 mismatch for {sf['name']}: {digest} != {sf['sha256']}")

    nav = load_json("navigation.json")
    lessons = load_json("lessons.json")
    concepts = load_json("concepts.json")
    bank = load_json("bank.json")
    sols = load_json("solutions.json")["solutions"]
    checks = load_json("checks.json")["checks"]

    if not any(c["id"] == "formulas-and-identities" for c in nav.get("courses", [])):
        errors.append("navigation.json missing course formulas-and-identities")

    ws03_topic = next((t for t in lessons["topics"] if t["id"] == "ws03"), None)
    if not ws03_topic:
        errors.append("lessons.json missing topic ws03")
    else:
        if len(ws03_topic.get("lessons", [])) != 2:
            errors.append(f"ws03 expected 2 lessons, got {len(ws03_topic.get('lessons', []))}")
        hints = ws03_topic.get("cmdHints", [])
        if len(hints) < 4:
            errors.append(f"ws03 cmdHints expected >= 4, got {len(hints)}")

    ws03_cards = [c for c in concepts["cards"] if c.get("topic") == "ws03"]
    if len(ws03_cards) != manifest["cards"]:
        errors.append(f"ws03 cards count {len(ws03_cards)} != {manifest['cards']}")

    ws03_qs = [q for q in bank["questions"] if q.get("topic") == "ws03"]
    ws03_mc = [q for q in ws03_qs if q["type"] == "mc"]
    ws03_long = [q for q in ws03_qs if q["type"] == "long"]

    if len(ws03_mc) != manifest["mcQuestions"]:
        errors.append(f"ws03 MC count {len(ws03_mc)} != {manifest['mcQuestions']}")
    if len(ws03_long) != manifest["longQuestions"]:
        errors.append(f"ws03 long count {len(ws03_long)} != {manifest['longQuestions']}")

    seen_codes = set()
    for q in ws03_qs:
        code = q.get("code") or ""
        src = q.get("source") or ""
        d = q.get("difficulty")
        if code in seen_codes:
            errors.append(f"Duplicate ws03 code {code!r}")
        seen_codes.add(code)
        pat = rf"^LV{d}-E\d{{2}}$" if q["type"] == "long" else rf"^LV{d}-\d{{2}}$"
        if not re.match(pat, code):
            errors.append(f"{q['id']} code {code!r} does not match {pat} (difficulty={d})")
        if "WS3" in code or "WS03" in src:
            errors.append(f"{q['id']} still contains internal worksheet tag in code/source: {code!r} / {src!r}")
        sol_src = (sols.get(q["id"]) or {}).get("source")
        if sol_src != src:
            errors.append(f"{q['id']} solution source {sol_src!r} != bank source {src!r}")

    # Check every MC
    seen_mc = set()
    for q in ws03_mc:
        qid = q["id"]
        seen_mc.add(qid)
        sol = sols.get(qid)
        if not sol:
            errors.append(f"Missing solution for MC {qid}")
            continue
        ans = sol.get("answer")
        if ans not in ("A", "B", "C", "D"):
            errors.append(f"MC {qid} invalid answer {ans!r}")
        if qid in EXPECTED_MC_KEYS and ans != EXPECTED_MC_KEYS[qid]:
            errors.append(f"MC {qid} answer {ans} != expected {EXPECTED_MC_KEYS[qid]}")
        opts = q.get("options", {})
        if set(opts.keys()) != {"A", "B", "C", "D"}:
            errors.append(f"MC {qid} options keys invalid: {opts.keys()}")
        norm_opts = [v.replace(" ", "") for v in opts.values()]
        if len(set(norm_opts)) != 4:
            errors.append(f"MC {qid} duplicate option values: {opts}")
        traps = sol["solution"].get("traps", [])
        trap_opts = {t.get("opt") for t in traps}
        expected_wrongs = {"A", "B", "C", "D"} - {ans}
        if trap_opts != expected_wrongs:
            errors.append(f"MC {qid} traps {trap_opts} != wrong options {expected_wrongs}")
        for t in traps:
            nudge = t.get("nudge") or {}
            if not (nudge.get("zh") and nudge.get("en")):
                errors.append(f"MC {qid} trap {t.get('opt')} missing bilingual nudge")
        if not sol["solution"].get("alt"):
            errors.append(f"MC {qid} missing alt check")

    missing_keys = set(EXPECTED_MC_KEYS.keys()) - seen_mc
    if missing_keys:
        errors.append(f"Missing expected MC IDs: {sorted(missing_keys)}")

    # Check every long/short demo
    for q in ws03_long:
        qid = q["id"]
        sol = sols.get(qid)
        if not sol:
            errors.append(f"Missing solution for long {qid}")
            continue
        s = sol["solution"]
        if not s.get("alt"):
            errors.append(f"Long {qid} missing alt check")
        if not (s.get("reflect") and s["reflect"].get("zh") and s["reflect"].get("en")):
            errors.append(f"Long {qid} missing bilingual reflect")
        parts = q.get("parts") or []
        if parts:
            pm = sum(int(p.get("marks") or 0) for p in parts)
            if pm != int(q.get("marks") or 0):
                errors.append(f"Long {qid} parts marks sum {pm} != marks {q.get('marks')}")
        step_marks = []
        for st in s.get("steps", []):
            mk = st.get("marking")
            if isinstance(mk, dict) and mk.get("score") is not None:
                step_marks.append(int(mk["score"]))
            elif isinstance(mk, str):
                for num in re.findall(r"\d+", mk):
                    step_marks.append(int(num))
        if step_marks and int(q.get("marks") or 0) > 0:
            if sum(step_marks) != int(q["marks"]):
                errors.append(f"Long {qid} step marking sum {sum(step_marks)} != marks {q['marks']}")
        chk_list = checks.get(qid)
        if not chk_list:
            errors.append(f"Long {qid} missing checks.json entry")
        else:
            for item in chk_list:
                if item.get("answer") not in ("A", "B", "C", "D"):
                    errors.append(f"Long {qid} check invalid answer {item.get('answer')!r}")
                copts = item.get("options") or []
                if len(copts) != 4 or len(set(c.replace(" ", "") for c in copts)) != 4:
                    errors.append(f"Long {qid} check options not 4 distinct entries: {copts}")

    verify_exact_algebra(errors)

    if errors:
        for e in errors:
            print("✗", e)
        sys.exit(1)
    print(
        f"✓ WS03 獨立核對通過：{len(ws03_cards)} 張概念卡 · "
        f"{len(ws03_long)} 題長題示範 · {len(ws03_mc)} 題 MC（全部核實鍵值、選項唯一性、分值及代數恆等式）"
    )


if __name__ == "__main__":
    main()
