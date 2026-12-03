#!/usr/bin/env python3
"""Independent exact audit of WS04 source coverage, transformations and answer checks.

Authoring uses coordinate rules; this audit uses homogeneous matrices (including
inverse matrices), squared lengths and exact rational arithmetic. It validates
the displayed mathematical results and selected options, not only a stored key.
Source documents are optional in a fresh clone; when present their hashes and
original numbered question text/options are also checked.
"""
from __future__ import annotations
import hashlib
import json
import math
import re
from fractions import Fraction as F
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "learn"
SOURCE_MC = {"cex01": "B", "cpr01": "B", "cex02": "A", "cpr02": "B"}
# Explicit sequence, checked against the original answer sheet:
SOURCE_MC.update(dict(zip([f"m{i:02}" for i in range(1, 21)], [
    "A", "D", "A", "D", "D", "C", "A", "C", "D", "D",
    "C", "A", "B", "C", "A", "C", "A", "B", "D", "A",
])))


def load(name):
    return json.loads((DATA / name).read_text())


def tex(n):
    n = F(n)
    if n.denominator == 1:
        return str(n.numerator)
    return ("-" if n < 0 else "") + r"\frac{" + str(abs(n.numerator)) + "}{" + str(n.denominator) + "}"


def pair(p):
    return "(" + ",".join(tex(v) for v in p) + ")"


def rational(s):
    match = re.fullmatch(r"(-?)\\frac\{(\d+)\}\{(\d+)\}", str(s))
    if match:
        return (-1 if match[1] else 1) * F(int(match[2]), int(match[3]))
    return F(s)


def squared(a, b):
    return sum((x - y) ** 2 for x, y in zip(a, b))


def slope(a, b):
    return (b[1] - a[1]) / (b[0] - a[0])


def radical(n):
    n = int(n)
    for k in range(math.isqrt(n), 0, -1):
        if n % (k * k) == 0:
            rest = n // (k * k)
            return str(k) if rest == 1 else (str(k) if k > 1 else "") + r"\sqrt{" + str(rest) + "}"
    raise ValueError(n)


def matrix(op):
    kind = op[0]
    if kind == "t":
        return ((1, 0, op[1]), (0, 1, op[2]), (0, 0, 1))
    if kind == "v":
        return ((-1, 0, 2 * op[1]), (0, 1, 0), (0, 0, 1))
    if kind == "h":
        return ((1, 0, 0), (0, -1, 2 * op[1]), (0, 0, 1))
    # Exact sin/cos values, independent of the authoring swap/sign implementation.
    c = (1, 0, -1, 0)[op[1] % 4]
    s = (0, 1, 0, -1)[op[1] % 4]
    return ((c, -s, 0), (s, c, 0), (0, 0, 1))


def transform(p, op):
    v = (*p, F(1))
    return tuple(sum(F(a) * b for a, b in zip(row, v)) for row in matrix(op)[:2])


def inverse(op):
    if op[0] == "t":
        return ("t", -op[1], -op[2])
    if op[0] == "r":
        return ("r", -op[1])
    return op


def normalized(s):
    s = s.replace("−", "-").replace("–", "-").replace("′", "'")
    return re.sub(r"\s+", "", s.replace("$", "").replace(r"^\circ", "°"))


def audit_source_text(bank, require):
    raw = DATA / "raw" / "WS04.json"
    if not raw.exists():
        return
    blocks = json.loads(raw.read_text())["blocks"]
    ranges = {
        "a": [631, 648, 665, 669, 670, 689, 691, 700, 710, 733, 758, 768, 774],
        "b": [845, 870, 876, 899, 904, 916, 932, 957, 962, 983, 988, 1001,
              1006, 1011, 1016, 1021, 1026, 1031, 1036, 1041, 1046, 1051, 1056, 1062],
        "m": [1101, 1108, 1140, 1146, 1151, 1156, 1161, 1188, 1193, 1198,
              1204, 1231, 1236, 1241, 1247, 1274, 1280, 1285, 1291, 1310, 1315],
    }
    for section, starts in ranges.items():
        for i, (start, end) in enumerate(zip(starts, starts[1:]), 1):
            qid = f"eph-ws04-{section}{i:02}"
            q = bank[qid]
            text = blocks[start]["text"]
            if section == "m" and i == 16:
                text += " " + blocks[start + 1]["text"]
            text = re.sub(r"^\d+\.\s*", "", text.strip())
            require(normalized(text) == normalized(q["stem"]["en"]),
                    qid + ": original English stem retained")
            paras = [b.get("text", "").strip() for b in blocks[start:end] if b["type"] == "para"]
            if section == "m":
                for para in paras:
                    match = re.match(r"([A-D])\.\s*(.*)", para)
                    if match:
                        original = re.sub(r"\s*\[.*", "", match[2]).rstrip(". ")
                        require(normalized(q["options"][match[1]]) == normalized(original),
                                qid + ": original option " + match[1])
            else:
                for part in q.get("parts", []):
                    original = next(p for p in paras if p.startswith(part["label"]))
                    original = original[len(part["label"]):].strip()
                    original = re.sub(r"\s*\(\d+ marks?\)\s*$", "", original)
                    if original.endswith("your"):
                        original += " answer."
                    if section == "a" and i == 11 and part["label"] == "(b)":
                        original += " (Leave the answer in surd form.)"
                    if section == "a" and i == 10 and part["label"] == "(a)":
                        original = original.replace("through 90.", "through 90°.")
                    require(normalized(part["en"]) == normalized(original),
                            qid + ": original part " + part["label"])
    for suffix, index in {"bex01": 810, "bex02": 820, "cex01": 1082,
                          "cpr01": 1085, "cex02": 1087, "cpr02": 1090}.items():
        qid = "eph-ws04-" + suffix
        q = bank[qid]
        text = "\n".join(row[0] for row in blocks[index]["rows"]).split("Solution")[0]
        lines = [line.strip() for line in text.splitlines() if line.strip()]
        lines = [line for line in lines if not line.startswith(("[", "Practice"))]
        if q["type"] == "mc":
            boundary = next(i for i, line in enumerate(lines) if line.startswith("A."))
            require(normalized(q["stem"]["en"]) == normalized(" ".join(lines[:boundary])),
                    qid + ": original table stem retained")
            for line in lines[boundary:]:
                match = re.match(r"([A-D])\.\s*(.*)", line)
                if match:
                    require(normalized(q["options"][match[1]]) == normalized(match[2].rstrip(". ")),
                            qid + ": original table option " + match[1])
        else:
            text = " ".join(lines)
            stem, rest = text.split("(a)", 1)
            part_a, part_b = rest.split("(b)", 1)
            part_b = re.sub(r"\(\d+ marks\).*$", "", part_b).strip()
            require(normalized(q["stem"]["en"]) == normalized(stem), qid + ": original table stem")
            require([normalized(p["en"]) for p in q["parts"]] ==
                    [normalized(part_a), normalized(part_b)], qid + ": original table parts")
    for suffix, indices in {"bpr01": (799, 800, 801, 802),
                            "bpr02": (834, 835, 836, 837)}.items():
        qid = "eph-ws04-" + suffix
        q = bank[qid]
        a, b, c, d = indices
        require(normalized(q["stem"]["en"]) ==
                normalized(blocks[a]["text"] + " " + blocks[b]["text"]), qid + ": original practice stem")
        require([normalized(p["en"]) for p in q["parts"]] ==
                [normalized(re.sub(r"^\([ab]\)\s*", "", blocks[i]["text"].strip())) for i in (c, d)],
                qid + ": original practice parts")


def audit(data_dir=DATA):
    # data_dir supports fault-injection in the accompanying contract tests.
    def read(name):
        return json.loads((data_dir / name).read_text())
    errors = []
    def require(condition, message):
        if not condition:
            errors.append(message)
    bank = {q["id"]: q for q in read("bank.json")["questions"] if q["topic"] == "ws04"}
    solutions = read("solutions.json")["solutions"]
    checks = read("checks.json")["checks"]
    manifest = read("source-manifests/ws04.json")
    figs = read("figures.json")["figures"]
    models = manifest["models"]
    expected = ({f"key{i:02}" for i in range(1, 29)} |
                {f"a{i:02}" for i in range(1, 13)} |
                {f"b{i:02}" for i in range(1, 24)} |
                {f"m{i:02}" for i in range(1, 21)} |
                {"bex01", "bex02", "bpr01", "bpr02", "cex01", "cex02", "cpr01", "cpr02"} |
                {f"w{i:02}" for i in range(1, 9)})
    require(set(bank) == {"eph-ws04-" + x for x in expected}, "Complete original inventory + 8 warm-ups")
    require(set(bank) == set(models), "Every question has exactly one mathematical model")
    require(sum(q["type"] == "long" for q in bank.values()) == 67, "67 worked questions")
    require(sum(q["type"] == "mc" for q in bank.values()) == 32, "32 MC questions")
    cards = [c for c in read("concepts.json")["cards"] if c["topic"] == "ws04"]
    require(len(cards) == 8, "8 concept cards")
    topic = next(t for t in read("lessons.json")["topics"] if t["id"] == "ws04")
    require(len(topic["lessons"]) == 2, "2 lessons")
    assigned = []
    for lesson in topic["lessons"]:
        assigned += lesson["longQuestionIds"] + sum(lesson["mcPages"], [])
        require(all(2 <= len(p) <= 3 for p in lesson["mcPages"]), "MC pages have 2 or 3 questions")
    require(len(assigned) == len(set(assigned)) and set(assigned) == set(bank), "Every question assigned exactly once")
    for qid, q in bank.items():
        if qid not in models:
            continue
        model = models[qid]
        sol = solutions[qid]["solution"]
        maths = [s["math"] for s in sol["steps"]]
        actual = []
        terminals = []
        for pth in model["paths"]:
            start = tuple(map(F, pth["start"]))
            p = start
            for j, op in enumerate(pth["ops"]):
                p = transform(p, op)
                token = pth["names"][j + 1] + "=" + pair(p)
                require(any(token in s for s in maths), qid + ": derived image missing/wrong: " + token)
                actual.append(p)
            terminals.append(p)
            for op in reversed(pth["ops"]):
                p = transform(p, inverse(op))
            require(p == start, qid + ": inverse transformation")
        task = model.get("task")
        expected_b = None
        if task:
            kind = task["kind"]
            if kind.startswith("mc-"):
                p = terminals[0]
                value = (pair(p) if kind == "mc-point" else
                         tex(p[0]) if kind == "mc-x" else
                         tex(p[1]) if kind == "mc-y" else
                         radical(squared(tuple(map(F, model["paths"][0]["start"])), p)))
                require(task["tex"] == value, qid + ": model result disagrees with independent calculation")
                key = solutions[qid]["answer"]
                require(key in q["options"] and q["options"][key] == "$" + value + "$", qid + ": MC key/result")
                opts = list(q["options"].values())
                require(len(opts) == len(set(opts)) == 4, qid + ": four distinct options")
                if model["source"] in SOURCE_MC:
                    require(key == SOURCE_MC[model["source"]], qid + ": original answer-sheet key")
                wrong = [t for t in sol["traps"] if t.get("opt") != key and t.get("nudge", {}).get("en")]
                require(len(wrong) == 3, qid + ": all wrong options have bilingual diagnosis")
            elif "lines" not in task:
                u, v = [tuple(map(F, x)) for x in task["points"]]
                expected_b = radical(squared(u, v)) if kind == "distance" else tex(slope(u, v))
                require(task["tex"] == expected_b, qid + ": basic geometry result")
            else:
                lines = [[tuple(rational(v) for v in p) for p in line] for line in task["lines"]]
                if kind == "slope":
                    expected_b = tex(slope(*lines[1]))
                elif kind == "equal":
                    values = [squared(*line) for line in lines]
                    yes = values[0] == values[1]
                    expected_b = r"\text{" + ("Yes" if yes else "No") + r"},\quad " + ",".join(radical(n) for n in values)
                    require(values == task["squares"] and yes == task["result"], qid + ": squared length comparison")
                else:
                    ms = [slope(*line) for line in lines]
                    # Cross and dot products give an independent geometric criterion.
                    vectors = [(v[0] - u[0], v[1] - u[1]) for u, v in lines]
                    a, b = vectors
                    yes = a[0] * b[1] == a[1] * b[0] if kind in ("parallel", "collinear") else sum(x*y for x, y in zip(a, b)) == 0
                    expected_b = r"\text{" + ("Yes" if yes else "No") + r"},\quad m_1=" + tex(ms[0]) + r",\ m_2=" + tex(ms[1])
                    require([tex(n) for n in ms] == task["slopes"] and yes == task["result"], qid + ": slopes/cross or dot product")
                    require(("Yes" if yes else "No") in maths[-1], qid + ": final displayed conclusion")
                # Ensure geometry uses the transformed endpoints, not unrelated points.
                known = set(actual + [tuple(map(F, p["start"])) for p in model["paths"]] + [(F(0), F(0))])
                if kind == "mid-perp":
                    u, v = [tuple(map(F, x)) for x in task["midpointOf"]]
                    mid = tuple((x+y)/2 for x,y in zip(u,v))
                    require(mid == tuple(rational(v) for v in task["midpoint"]), qid + ": midpoint")
                    require("M=" in "".join(maths) and pair(mid) in "".join(maths), qid + ": displayed midpoint")
                    known.add(mid)
                require(all(p in known for line in lines for p in line), qid + ": correct geometry endpoints")
        if q["type"] == "long":
            cs = checks[qid]
            wanted_parts = [p["label"] for p in q.get("parts", [])] or [""]
            require([c["part"] for c in cs] == wanted_parts, qid + ": every part checked once")
            for c in cs:
                require(len(set(c["options"])) == len(c["options"]) == 4, qid + ": four distinct check options")
            chosen = [c["options"]["ABCD".index(c["answer"])] for c in cs]
            if expected_b is not None:
                require(chosen[-1] == expected_b, qid + ": geometry check selected answer")
            if task and task["kind"] == "mid-perp":
                first = pair(tuple(rational(v) for v in task["midpoint"]))
            elif len(model["paths"]) == 2:
                first = r"\big(" + ",".join(pair(p) for p in terminals) + r"\big)"
                if len(cs) == 2 and not task:
                    require(chosen == [pair(p) for p in terminals], qid + ": independent branch checks")
                    first = chosen[0]
            elif model["source"] in ("a03", "a09", "a10"):
                first = pair(actual[0])
            else:
                first = pair(actual[-1])
                if task and task["kind"] == "chain-perp":
                    first = r"\big(" + ",".join(pair(p) for p in actual) + r"\big)"
            require(chosen[0] == first, qid + ": transformation/midpoint check selected answer")
            score = sum(int(n) for s in sol["steps"] for n in re.findall(r"(\d+)\s*[MA]", s.get("marking", "")))
            require(score == q["marks"], qid + ": marking total")
            if model["source"].startswith(("key", "a")):
                require(q["marks"] == 0, qid + ": unmarked source remains unscored")
        for fig in figs.get(qid, []):
            if fig.get("before"):
                require('fill="#fff" stroke=' not in fig["svg"], qid + ": no image in given diagram")
        require(bool(sol["alt"]) and bool(sol["tip"]), qid + ": alternative check and takeaway")
    for file in manifest["sourceFiles"]:
        source = ROOT / "inbox" / "Exercise" / file["name"]
        if source.exists():
            require(hashlib.sha256(source.read_bytes()).hexdigest() == file["sha256"], "Source hash: " + file["name"])
    audit_source_text(bank, require)
    return errors


if __name__ == "__main__":
    failures = audit()
    for failure in failures:
        print("FAIL", failure)
    print(f"WS04: {len(failures)} error(s); 99 questions, 8 concepts, all transformation and geometry results checked.")
    raise SystemExit(bool(failures))
