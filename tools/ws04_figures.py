"""WS04 diagrams derived from the question manifest, using the shared square grid."""
from __future__ import annotations
import json
import math
import re
from pathlib import Path
from fractions import Fraction

DATA = Path(__file__).resolve().parents[1] / "data" / "learn"


def transform(p, op):
    x, y = p
    if op[0] == "t":
        return (x + op[1], y + op[2])
    if op[0] == "v":
        return (2 * op[1] - x, y)
    if op[0] == "h":
        return (x, 2 * op[1] - y)
    return ((x, y), (-y, x), (-x, -y), (y, -x))[op[1] % 4]


def pair(p):
    return "(" + ",".join(str(v) for v in p) + ")"


def number(value):
    match = re.fullmatch(r"(-?)\\frac\{(\d+)\}\{(\d+)\}", str(value))
    if match:
        return (-1 if match[1] else 1) * Fraction(int(match[2]), int(match[3]))
    return Fraction(value)


def geometry(frame_for, key, model):
    """Draw the exact lines or segments used in the geometric conclusion."""
    task = model["task"]
    lines = [[tuple(number(v) for v in p) for p in line] for line in task["lines"]]
    f = frame_for([p for line in lines for p in line], key=key, pad=4)
    names = {}
    for path in model["paths"]:
        p = tuple(path["start"])
        names[p] = path["names"][0]
        for i, op in enumerate(path["ops"]):
            p = transform(p, op)
            names[p] = path["names"][i + 1]
    if task["kind"] == "mid-perp":
        mid = tuple(number(v) for v in task["midpoint"])
        names[mid] = "M"
    plotted = []
    for i, (a, b) in enumerate(lines):
        if task["kind"] == "equal":
            f.seg(*a, *b, dash="4 3" if i else None, width=1.8)
        elif a[0] == b[0]:
            f.seg(a[0], f.ymin, a[0], f.ymax, width=1.8)
        else:
            slope = (b[1] - a[1]) / (b[0] - a[0])
            f.line_by_eq(float(slope), float(a[1] - slope * a[0]))
        for p in (a, b):
            if p != (0, 0) and p not in [x[0] for x in plotted]:
                plotted.append((p, names.get(p, "M"), i > 0))
    labels(f, plotted)
    return f.svg().replace('role="img"', 'role="img" aria-label="Lines used in the geometric conclusion"')


def labels(frame, points):
    """Place short names after all points, avoiding axes, points and other labels."""
    for p, name, hollow in points:
        frame.point(*p, hollow=hollow)
    for p, name, _ in points:
        cx, cy = frame.px(p[0]), frame.py(p[1])
        width = len(name) * 6.1
        found = None
        for dy in (-12, 22, -26, 36):
            for dx in (10, -width - 10, 20, -width - 20):
                x, y = cx + dx, cy + dy
                box = (x - 3, y - 13, x + width + 3, y + 5)
                if x < 4 or x + width > 254 or y < 15 or y > 252:
                    continue
                if any(not (box[2] < a or c < box[0] or box[3] < b or d < box[1])
                       for a, b, c, d in frame._labels):
                    continue
                if any(box[0] - 5 <= a <= box[2] + 5 and box[1] - 5 <= b <= box[3] + 5
                       for a, b, _ in frame._pts):
                    continue
                found = (x, y)
                break
            if found:
                break
        if not found:
            raise ValueError("No free label position: " + frame.key + " " + name)
        frame._t(*found, name, 11)


def diagram(Frame, frame_for, key, p, op, names, before=False):
    out = transform(p, op)
    points = [(p, names[0], False)]
    if not before:
        points.append((out, names[1], True))
    if op[0] == "r":
        radius = max(abs(v) for v in (*p, *out)) + 3
        f = Frame(-radius, radius, -radius, radius, key=key, show_o=False)
        if not before:
            f.seg(0, 0, *p)
            f.seg(0, 0, *out)
            angle = math.degrees(math.atan2(p[1], p[0]))
            # Preserve the actual signed turn, including clockwise 270 degrees.
            f.arc(min(40, math.hypot(*p) * f.scale * 0.55),
                  angle, angle + 90 * op[1])
    else:
        extra = (op[1], 0) if op[0] == "v" else (0, op[1]) if op[0] == "h" else (0, 0)
        f = frame_for([p, out, extra], key=key, pad=4)
        if op[0] == "v":
            f.mirror_v(op[1])
        elif op[0] == "h":
            f.mirror_h(op[1])
        if not before:
            if op[0] == "t":
                f.arrow(*p, *out)
            else:
                f.seg(*p, *out, dash="4 3")
    labels(f, points)
    title = ("Given point " + names[0] + pair(p) if before else
             names[0] + pair(p) + " to " + names[1] + pair(out))
    return f.svg().replace('role="img"', 'role="img" aria-label="' + title + '"')


def build(Frame, frame_for):
    manifest = json.loads((DATA / "source-manifests/ws04.json").read_text())
    bank = {q["id"]: q for q in json.loads((DATA / "bank.json").read_text())["questions"]}
    solutions = json.loads((DATA / "solutions.json").read_text())["solutions"]
    result = {}
    for qid, model in manifest["models"].items():
        figs = []
        index = 0
        for j, path in enumerate(model["paths"]):
            p = tuple(path["start"])
            for k, op in enumerate(path["ops"]):
                index += 1
                names = path["names"][k:k + 2]
                out = transform(p, op)
                cap = {"zh": "$" + names[0] + pair(p) + "$ → $" + names[1] + pair(out) + "$。實心點為原來的點，空心點為影像。",
                       "en": "$" + names[0] + pair(p) + "$ → $" + names[1] + pair(out) + "$. Solid: original point; hollow: image."}
                # qid + index makes marker IDs unique when several diagrams share a page.
                fig = {"svg": diagram(Frame, frame_for, qid + "-" + str(index), p, op, names),
                       "caption": cap}
                if bank[qid]["type"] == "long":
                    fig["step"] = index
                figs.append(fig)
                p = out
        # Source questions referring to a figure show only the given information.
        suf = model["source"]
        if bank[qid]["type"] == "long" and ("In the figure" in bank[qid]["stem"]["en"]):
            if suf in ("key13", "key15"):
                path = model["paths"][0]
                p, op = path["start"], path["ops"][0]
                svg = diagram(Frame, frame_for, qid + "-given", p, op, path["names"][:2], True)
                eq = ("y=" if op[0] == "h" else "x=") + str(op[1])
                caption = {"zh": "已知位置與鏡軸 $" + eq + "$；先自行找出等距的影像。",
                           "en": "Given point and mirror $" + eq + "$; locate the equally distant image."}
            else:
                given = []
                for path in model["paths"]:
                    point = tuple(path["start"])
                    if point not in [x[0] for x in given]:
                        given.append((point, path["names"][0], False))
                f = frame_for([x[0] for x in given], key=qid + "-given", pad=4)
                labels(f, given)
                svg = f.svg().replace('role="img"', 'role="img" aria-label="Given points only"')
                caption = {"zh": "題目已知的點；變換後的影像會隨解題步驟出現。",
                           "en": "Given points only. Images are revealed with their worked steps."}
            figs.insert(0, {"svg": svg, "caption": caption, "step": 1, "before": True})
        result[qid] = figs
        task = model.get("task")
        if task and "lines" in task:
            count = len(solutions[qid]["solution"]["steps"])
            figs.append({
                "svg": geometry(frame_for, qid + "-geometry", model),
                "caption": {
                    "zh": "把題目指定的端點連起來，再以計算所得的長度或斜率核對結論；圖只輔助理解。",
                    "en": "Join the specified endpoints and justify the conclusion with calculated lengths or slopes; the diagram supports the calculation."
                },
                "step": count
            })
    # Concept diagrams use matching worked examples, with their own unique SVG IDs.
    sources = ("w01", "a03", "w02", "w03", "w05", "w07", "b21", "bpr02")
    for i, suffix in enumerate(sources, 1):
        figs = []
        for j, source in enumerate(result["eph-ws04-" + suffix]):
            if source.get("before"):
                continue
            if i in (7, 8) and "-geometry" not in source["svg"]:
                continue
            item = {k: v for k, v in source.items() if k not in ("step", "before")}
            item["svg"] = item["svg"].replace("eph-ws04-" + suffix, "ws04-c" + str(i))
            figs.append(item)
        result["ws04-c" + str(i)] = figs
    return result
