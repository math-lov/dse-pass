"""Source-faithful WS05 area and rectangle diagrams; no candidate roots are shown."""
from __future__ import annotations
import json
from pathlib import Path
from xml.sax.saxutils import escape

DATA = Path(__file__).resolve().parents[1] / "data" / "learn"


def text(x, y, label, anchor="middle"):
    return (f'<text x="{x}" y="{y}" font-size="13" text-anchor="{anchor}" '
            'fill="#221f1c" stroke="#fff" stroke-width="3" paint-order="stroke">'
            + escape(label) + "</text>")


def svg(title, content):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 260" '
            'role="img" aria-label="' + escape(title, {'"': '&quot;'}) +
            '" font-family="Georgia, serif"><title>' + escape(title) + '</title>' +
            '<g fill="none" stroke="#221f1c" stroke-width="1.7" stroke-linejoin="round">' +
            content + "</g></svg>")


def linear(value, variable):
    constant, coefficient = value
    if not coefficient:
        return str(constant)
    term = ("" if abs(coefficient) == 1 else str(abs(coefficient))) + variable
    return str(constant) + (" + " if coefficient > 0 else " − ") + term


def rectangle(dimensions, variable):
    a, b, d = (linear(v, variable) + " cm" for v in dimensions)
    content = ('<path d="M32 65 H222 V203 H32 Z"/>'
               '<path d="M32 203 L222 65" stroke-dasharray="5 4"/>'
               '<path d="M32 190 H45 V203"/>')
    content += text(127, 49, a) + text(233, 139, b, "end") + text(115, 122, d)
    return svg("Rectangle with given sides and diagonal: " + ", ".join((a, b, d)), content)


def trapezium():
    # Match the original: top x, bottom 6, perpendicular left side x.
    content = ('<path d="M73 60 H218 L181 207 H73 Z"/>'
               '<path d="M73 74 H87 V60 M73 193 H87 V207"/>')
    content += text(145, 44, "x cm") + text(45, 140, "x cm") + text(126, 231, "6 cm")
    return svg("Trapezium: parallel sides x cm and 6 cm, perpendicular height x cm", content)


def polygon():
    # The original is a rectangle with a triangle cut from its top-right corner.
    # Left 2x, bottom 4x, top 8, right x: missing triangle base 4x-8, height x.
    content = ('<path d="M48 60 H163 L223 130 V200 H48 Z"/>'
               '<path d="M48 74 H62 V60 M48 186 H62 V200 M209 200 V186 H223"/>')
    content += (text(106, 44, "8 cm") + text(26, 137, "2x cm") +
                text(136, 227, "4x cm") + text(244, 171, "x cm"))
    return svg("Cut-corner polygon: top 8 cm, left 2x cm, bottom 4x cm, right x cm", content)


def build(Frame):
    manifest = json.loads((DATA / "source-manifests/ws05.json").read_text())
    result = {}
    for qid, model in manifest["models"].items():
        if model["kind"] == "geometry":
            result[qid] = [{
                "svg": rectangle(model["dimensions"], model["variable"]),
                "caption": {
                    "zh": "已知邊長與對角線；圖不按比例繪製，請用題目中的代數長度列式。",
                    "en": "Given side lengths and diagonal. The diagram is not to scale; form the equation using the stated algebraic lengths."
                },
                "step": 1, "before": True
            }]
    result["eph-ws05-m03"] = [{
        "svg": trapezium(),
        "caption": {
            "zh": "平行邊是 $x$ 及 $6$，垂直高是 $x$；面積公式中不要漏掉二分之一。",
            "en": "The parallel sides are $x$ and $6$, and the perpendicular height is $x$. Retain the factor of one half in the area formula."
        }
    }]
    result["eph-ws05-m04"] = [{
        "svg": polygon(),
        "caption": {
            "zh": "完整長方形為 $4x$ 乘 $2x$，切去三角形的底為 $4x-8$、高為 $x$。",
            "en": "The full rectangle is $4x$ by $2x$. The missing triangle has base $4x-8$ and height $x$."
        }
    }]
    result["ws05-c8"] = [{k: v for k, v in result["eph-ws05-bex01"][0].items()
                          if k not in ("step", "before")}]
    curves = []
    for offset, condition, words in [
        (-1, r"\Delta>0", ("兩相異實根", "two distinct real roots")),
        (0, r"\Delta=0", ("兩相等實根", "two equal real roots")),
        (1, r"\Delta<0", ("沒有實根", "no real roots")),
    ]:
        frame = Frame(-3, 3, -2, 4, key="ws05-delta-" + str(offset), show_o=False)
        frame.curve(lambda x, c=offset: x*x+c, -2.3, 2.3)
        if offset < 0:
            frame.point(-1, 0)
            frame.point(1, 0)
        elif offset == 0:
            frame.point(0, 0)
        equation = "x^2" + ("-1" if offset == -1 else "+1" if offset == 1 else "")
        curves.append({
            "svg": frame.svg().replace('role="img"', 'role="img" aria-label="' + words[1] + '"'),
            "caption": {
                "zh": "$y=" + equation + "$ 與橫軸相交的情況，對應方程 $" + equation +
                      "=0$ 的實根：$" + condition + "$，" + words[0] + "。",
                "en": "Intersections of $y=" + equation + "$ with the horizontal axis represent real roots of $" +
                      equation + "=0$: $" + condition + "$, " + words[1] + "."
            }
        })
    result["ws05-c5"] = curves
    return result
