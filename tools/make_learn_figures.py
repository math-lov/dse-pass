#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""自學追上站 · 概念卡示意圖產生器（SVG，教科書方格紙風）

為什麼用 SVG 而唔係 Word 入面嘅圖：
  WS04.docx 嘅坐標平面圖係 Word 自選圖形＋文字框砌出嚟，.docx 入面冇對應嘅圖片檔；
  嵌入嘅 13 張圖只係 Worksheet 標誌同斜率／距離公式。所以呢度直接畫向量圖 ——
  放大唔會濛、每張得 1–3 KB、圖入面嘅點必定等於題目嘅點。

重要：畫布係正方形，而且 x／y 用同一個比例縮放 —— **每格方格必定係正方形**，
  唔會出現「長方形格仔」嘅怪樣。座標範圍唔同時，內容會置中、兩邊留白。

圖例（統一）
  ● 實心黑點 = 原本的點      ○ 空心點 = 變換後的影像
  ┈ 虛線     = 對稱連線／移動路徑／等距圓
  ▬ 粗黑線   = 鏡軸（反射軸）  ↷ 弧形箭嘴 = 旋轉方向

視覺規格（克制、似教科書）
  淺暖灰方格（每 1 格）＋ 每 5 格深少少；座標軸 1.1px 幼線＋細箭嘴；
  軸上每格有短刻度，夠位才標數字（9.5px 灰、自動避開點同標籤）；
  數據線 1.9px 暖黑、圓端；文字用襯線體（同 KaTeX 一系），
  軸名 x／y 同方程用斜體，方程加白色描邊墊底，壓住方格都讀得清。

輸出
  data/learn/figures.json   { "<id>": [ {"svg": …, "caption": …, "step": ?}, … ] }（自動產生，勿手改）
  概念卡／MC 題唔會有 step → 前端一次過顯示全部圖；
  長題示範會有 step（1 起算）→ 圖跟住題解第 step 步出場（逐步揭示，唔會一次過爆出來）。
  before: true 表示題幹已知圖，進入題目即顯示；step 仍保留供資料契約檢查，
  解答步驟不會再重複顯示這幅圖。caption 可用字串或 {zh, en} 雙語物件。
改完圖要跑：
  python tools/make_learn_figures.py
  python tools/learn_figure_check.py        （自動驗標籤出界／互疊／壓點）
  python tools/make_learn_data.py
"""
from __future__ import annotations

import io
import json
import math
import os
from xml.sax.saxutils import escape as xml_escape

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(BASE, "data", "learn")
OUT = os.path.join(DATA, "figures.json")

W, H = 260, 260          # 畫布（正方形）
PAD = 22                 # 邊界留白（放座標標籤）

# 一套色只做一件事：數據線最深、座標軸其次、方格最淺（走網站的暖色系）
INK = "#221f1c"          # 數據線／點（暖黑，比純黑柔和）
AXIS = "#5b544c"         # 座標軸
MID = "#8a8178"          # 輔助線、註釋
GRID = "#e9e2da"         # 方格（每 1 格）
GRID_MAJOR = "#d8cdc0"   # 方格（每 5 格，深少少，方便讀座標）
TICK = "#b8afa3"         # 刻度短線
FONT = ("'STIX Two Text', 'Source Serif 4', Georgia, "
        "'Noto Sans TC', 'Microsoft JhengHei', serif")


class Frame:
    """正方格紙座標系：x／y 等比例，內容按範圍置中。"""

    def __init__(self, xmin: float, xmax: float, ymin: float, ymax: float,
                 w: int = W, h: int = H, pad: int = PAD, key: str = "f",
                 show_o: bool = True, xlabel: str = "x", ylabel: str = "y"):
        self.xmin, self.xmax, self.ymin, self.ymax = xmin, xmax, ymin, ymax
        self.w, self.h, self.pad = w, h, pad
        self.key = key
        # 等比例：取兩軸可用空間中較細嘅一邊，格仔先會係正方形
        self.show_o = show_o
        self.xlabel, self.ylabel = xlabel, ylabel
        self.scale = min((w - 2 * pad) / (xmax - xmin), (h - 2 * pad) / (ymax - ymin))
        self.cx = (xmin + xmax) / 2.0
        self.cy = (ymin + ymax) / 2.0
        self.parts: list[str] = []          # 數據層（線、點、註釋）
        self._labels: list[tuple] = []      # 已畫的文字框，畀刻度數字避位
        self._pts: list[tuple] = []         # 已畫的點 (cx, cy, r)
        self._shade = ""                    # 底色（畫喺方格下面）
        self._grid_svg = self._grid()
        self._axes_svg = self._axes()

    # ── 座標轉換 ──
    def px(self, x: float) -> float:
        return self.w / 2 + (x - self.cx) * self.scale

    def py(self, y: float) -> float:
        return self.h / 2 - (y - self.cy) * self.scale

    def sx(self, dx: float) -> float:
        return dx * self.scale

    # ── 底層 ──
    def _grid(self) -> str:
        """方格紙：每 1 格一條淺線、每 5 格一條深少少（同真嘅方格簿一樣）。"""
        minor, major = [], []
        x0, y0 = int(math.floor(self.xmin)), int(math.floor(self.ymin))
        for x in range(x0, int(math.ceil(self.xmax)) + 1):
            ln = ('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f"/>'
                  % (self.px(x), self.py(self.ymin), self.px(x), self.py(self.ymax)))
            (major if x % 5 == 0 else minor).append(ln)
        for y in range(y0, int(math.ceil(self.ymax)) + 1):
            ln = ('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f"/>'
                  % (self.px(self.xmin), self.py(y), self.px(self.xmax), self.py(y)))
            (major if y % 5 == 0 else minor).append(ln)
        return ('<g stroke="%s" stroke-width="1">%s</g>'
                '<g stroke="%s" stroke-width="1">%s</g>'
                % (GRID, "".join(minor), GRID_MAJOR, "".join(major)))

    def _axes(self) -> str:
        """座標軸：幼線＋細箭咀，軸名用斜體襯線（同 KaTeX 的數學字同一家族）。"""
        a = []
        if self.ymin <= 0 <= self.ymax:
            # x 軸：箭咀指住正方向（右）
            a.append('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" marker-end="url(#ar-%s)"/>'
                     % (self.px(self.xmin), self.py(0), self.px(self.xmax), self.py(0), self.key))
            a.append('<text x="%.1f" y="%.1f" font-size="12.5" font-style="italic" '
                     'fill="%s">%s</text>'
                     % (self.px(self.xmax) + 6, self.py(0) + 15, AXIS, self.xlabel))
            self._book(self.px(self.xmax) + 6, self.py(0) + 15, self.xlabel, 12.5)
        if self.xmin <= 0 <= self.xmax:
            # y 軸：箭咀指住正方向（上）
            a.append('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" marker-end="url(#ar-%s)"/>'
                     % (self.px(0), self.py(self.ymin), self.px(0), self.py(self.ymax), self.key))
            a.append('<text x="%.1f" y="%.1f" font-size="12.5" font-style="italic" '
                     'fill="%s">%s</text>'
                     % (self.px(0) + 7, self.py(self.ymax) - 1, AXIS, self.ylabel))
            self._book(self.px(0) + 7, self.py(self.ymax) - 1, self.ylabel, 12.5)
        if self.xmin <= 0 <= self.xmax and self.ymin <= 0 <= self.ymax and self.show_o:
            # 放喺原點右下（避開左下／左上常見嘅點標籤）
            a.append('<text x="%.1f" y="%.1f" font-size="10" font-style="italic" '
                     'fill="%s">O</text>'
                     % (self.px(0) + 6, self.py(0) + 14, AXIS))
            self._book(self.px(0) + 6, self.py(0) + 14, "O", 10)
        return ('<g stroke="%s" stroke-width="1.1" fill="%s" stroke-linecap="round">%s</g>'
                % (AXIS, AXIS, "".join(a)))

    # ── 文字（全部經呢一個入口，順便記住個框，刻度數字先識避位）──
    def _book(self, x: float, y: float, s: str, fs: float,
              anchor: str = "start") -> None:
        w = label_width(s, fs)
        x0 = x - (w if anchor == "end" else w / 2.0 if anchor == "middle" else 0)
        self._labels.append((x0, y - fs * 0.95, x0 + w, y + fs * 0.3))

    def _t(self, x: float, y: float, s: str, fs: float = 11, color: str = INK,
           italic: bool = False, anchor: str = "start", halo: bool = False) -> None:
        self._book(x, y, s, fs, anchor)
        self.parts.append(
            '<text x="%.1f" y="%.1f" font-size="%.1f" fill="%s"%s%s%s>%s</text>'
            % (x, y, fs, color,
               ' font-style="italic"' if italic else "",
               ' text-anchor="%s"' % anchor if anchor != "start" else "",
               ' stroke="#fff" stroke-width="2.6" paint-order="stroke"' if halo else "",
               xml_escape(s)))    # 「y < 0」之類要跳出，否則 SVG 唔係合法 XML

    # ── 元件 ──
    def point(self, x: float, y: float, label: str = "", hollow: bool = False,
              dx: float = 8, dy: float = -10, halo: bool = False) -> None:
        cx, cy = self.px(x), self.py(y)
        r = 4.0
        if hollow:
            self.parts.append('<circle cx="%.1f" cy="%.1f" r="%.1f" fill="#fff" stroke="%s" '
                              'stroke-width="1.5"/>' % (cx, cy, r, INK))
        else:
            self.parts.append('<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s"/>'
                              % (cx, cy, r, INK))
        self._pts.append((cx, cy, r))
        if label:
            fs = 11
            tx, ty = cx + dx, cy + dy
            w = label_width(label, fs)
            # 右邊留 18px 俾座標軸嘅「x」標籤：會出界或太貼 → 改放點嘅左邊
            if tx + w > self.w - 18:
                tx = cx - dx - w
            if tx < 2:
                tx = 2
            if ty < 12:                             # 上邊出界 → 改放點嘅下面
                ty = cy + 20
            self._t(tx, ty, label, fs, INK, halo=halo)

    def seg(self, x1, y1, x2, y2, color: str = MID, width: float = 1.2,
            dash: str | None = None) -> None:
        d = ' stroke-dasharray="%s"' % dash if dash else ""
        self.parts.append('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" '
                          'stroke-width="%.1f" stroke-linecap="round"%s/>'
                          % (self.px(x1), self.py(y1), self.px(x2), self.py(y2), color, width, d))

    def arrow(self, x1, y1, x2, y2, color: str = INK, width: float = 1.6) -> None:
        self.parts.append('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" '
                          'stroke-width="%.1f" stroke-linecap="round" marker-end="url(#ar-%s)"/>'
                          % (self.px(x1), self.py(y1), self.px(x2), self.py(y2),
                             color, width, self.key))

    def mirror_h(self, y: float, label: str = "") -> None:
        self.seg(self.xmin, y, self.xmax, y, color=INK, width=2.4)
        if label:
            self._t(self.px(self.xmax) - 66, self.py(y) - 7, label, 11, INK)

    def mirror_v(self, x: float, label: str = "") -> None:
        self.seg(x, self.ymin, x, self.ymax, color=INK, width=2.4)
        if label:
            self._t(self.px(x) + 6, self.py(self.ymax) + 14, label, 11, INK)

    def arc(self, r_px: float, t1_deg: float, t2_deg: float, label: str = "") -> None:
        """以原點為圓心、由角度 t1 畫到 t2（數學角，逆時針為正）。"""
        cx, cy = self.px(0), self.py(0)
        t1, t2 = math.radians(t1_deg), math.radians(t2_deg)
        p1 = (cx + r_px * math.cos(t1), cy - r_px * math.sin(t1))
        p2 = (cx + r_px * math.cos(t2), cy - r_px * math.sin(t2))
        large = 1 if abs(t2_deg - t1_deg) > 180 else 0
        sweep = 0 if t2_deg > t1_deg else 1
        self.parts.append('<path d="M %.1f %.1f A %.1f %.1f 0 %d %d %.1f %.1f" fill="none" '
                          'stroke="%s" stroke-width="1.5" marker-end="url(#ar-%s)"/>'
                          % (p1[0], p1[1], r_px, r_px, large, sweep, p2[0], p2[1], INK, self.key))
        if label:
            tm = math.radians((t1_deg + t2_deg) / 2.0)
            self._t(cx + (r_px + 15) * math.cos(tm),
                    cy - (r_px + 15) * math.sin(tm) + 4, label, 11, INK)

    def shade_below(self, color: str = "#f0b27a", opacity: float = 0.20) -> None:
        """把 y<0 嘅半平面淡淡填色 —— 即「不等式 <0 有解」嘅區域。"""
        if not (self.ymin < 0 < self.ymax):
            return
        self._shade = ('<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s" '
                       'fill-opacity="%.2f"/>'
                       % (self.px(self.xmin), self.py(0),
                          self.px(self.xmax) - self.px(self.xmin),
                          self.py(self.ymin) - self.py(0), color, opacity))

    def circle(self, r: float, dash: str = "4 3") -> None:
        """以原點為圓心、半徑 r（數學單位）嘅圓（x／y 等比例，一定係正圓）。"""
        self.parts.append('<circle cx="%.1f" cy="%.1f" r="%.1f" fill="none" stroke="%s" '
                          'stroke-width="1.1" stroke-dasharray="%s"/>'
                          % (self.px(0), self.py(0), self.sx(r), MID, dash))

    def text(self, x: float, y: float, s: str, size: float = 11, color: str = INK,
             italic: bool = False, halo: bool = False, anchor: str = "start") -> None:
        self._t(self.px(x), self.py(y), s, size, color,
                italic=italic, halo=halo, anchor=anchor)

    def line_by_eq(self, slope: float, intercept: float, color: str = INK, width: float = 1.9) -> None:
        """整條直線 y = mx + c（裁到畫面範圍內）。"""
        pts = []
        for x in (self.xmin, self.xmax):
            y = slope * x + intercept
            if self.ymin - 1 <= y <= self.ymax + 1:
                pts.append((x, y))
        for y in (self.ymin, self.ymax):
            if abs(slope) > 1e-9:
                x = (y - intercept) / slope
                if self.xmin - 1 <= x <= self.xmax + 1:
                    pts.append((x, y))
        if len(pts) >= 2:
            self.seg(pts[0][0], pts[0][1], pts[1][0], pts[1][1], color=color, width=width)

    def curve(self, fn, x1: float, x2: float, color: str = INK, width: float = 1.8,
              n: int = 140, dash: str | None = None) -> None:
        """畫一段函數曲線 y = fn(x)（x 由 x1 到 x2）。

        超出方格範圍嘅部分會自動裁走（clip-path），所以出界都唔會壓到軸名。
        """
        pts = []
        for i in range(n + 1):
            x = x1 + (x2 - x1) * i / float(n)
            pts.append("%.1f,%.1f" % (self.px(x), self.py(fn(x))))
        self.parts.append('<polyline points="%s" fill="none" stroke="%s" stroke-width="%.1f" '
                          'stroke-linejoin="round"%s clip-path="url(#cp-%s)"/>'
                          % (" ".join(pts), color, width,
                             ' stroke-dasharray="%s"' % dash if dash else "", self.key))

    def vline(self, x: float, label: str = "") -> None:
        """垂直虛線（例如拋物線的對稱軸）。"""
        self.seg(x, self.ymin, x, self.ymax, color=INK, width=1.4, dash="4 3")
        if label:
            self._t(self.px(x) + 5, self.py(self.ymax) + 14, label, 11, INK)

    def _ticks(self) -> tuple[str, str]:
        """刻度（軸上短線）同數字。數字畫喺數據線之上，並會避開已有文字同點。"""
        on_x = self.ymin <= 0 <= self.ymax
        on_y = self.xmin <= 0 <= self.xmax
        if not (on_x or on_y):
            return "", ""
        step = 1
        while self.scale * step < 15:            # 太密就隔 2／5 格先標數字
            step += 1
        boxes = list(self._labels)
        fs = 9.5

        def free(x0: float, y0: float, x1: float, y1: float) -> bool:
            if x0 < 1 or x1 > self.w - 1 or y0 < 5 or y1 > self.h - 1:
                return False
            for a, b, c, d in boxes:
                if not (x1 < a - 4 or c < x0 - 4 or y1 < b - 4 or d < y0 - 4):
                    return False
            for cx, cy, r in self._pts:
                if x0 - 6 <= cx <= x1 + 6 and y0 - 6 <= cy <= y1 + 6:
                    return False
            return True

        marks, nums = [], []
        if on_x:
            ay = self.py(0)
            for x in range(int(math.floor(self.xmin)), int(math.ceil(self.xmax)) + 1):
                cx = self.px(x)
                marks.append('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f"/>'
                             % (cx, ay - 3, cx, ay + 3))
                if x == 0 or x % step:
                    continue
                s = str(x)
                w = label_width(s, fs)
                bx0, by0 = cx - w / 2.0, ay + 6
                if free(bx0, by0, bx0 + w, by0 + fs):
                    nums.append((bx0, ay + 15, s))
                    boxes.append((bx0, by0, bx0 + w, by0 + fs))
        if on_y:
            ax = self.px(0)
            for y in range(int(math.floor(self.ymin)), int(math.ceil(self.ymax)) + 1):
                cy = self.py(y)
                marks.append('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f"/>'
                             % (ax - 3, cy, ax + 3, cy))
                if y == 0 or y % step:
                    continue
                s = str(y)
                w = label_width(s, fs)
                bx0, by0 = ax - 8 - w, cy - fs / 2.0
                if free(bx0, by0, bx0 + w, by0 + fs):
                    nums.append((bx0, cy + fs * 0.36, s))
                    boxes.append((bx0, by0, bx0 + w, by0 + fs))
        marks_svg = '<g stroke="%s" stroke-width="1">%s</g>' % (TICK, "".join(marks))
        nums_svg = ""
        if nums:
            # 白邊墊底：就算數據線穿過數字，都仍然讀得清
            nums_svg = ('<g fill="%s" font-size="9.5" stroke="#fff" stroke-width="2.2" '
                        'paint-order="stroke">%s</g>'
                        % (MID, "".join('<text x="%.1f" y="%.1f">%s</text>' % n for n in nums)))
        return marks_svg, nums_svg

    def svg(self) -> str:
        defs = ('<defs><marker id="ar-%s" viewBox="0 0 10 10" refX="8.5" refY="5" '
                'markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">'
                '<path d="M0,0 L10,5 L0,10 z" fill="%s"/></marker>'
                '<clipPath id="cp-%s"><rect x="%.1f" y="%.1f" width="%.1f" height="%.1f"/>'
                '</clipPath></defs>'
                % (self.key, INK, self.key, self.px(self.xmin), self.py(self.ymax),
                   self.px(self.xmax) - self.px(self.xmin),
                   self.py(self.ymin) - self.py(self.ymax)))
        marks, nums = self._ticks()
        return ('<svg viewBox="0 0 %d %d" xmlns="http://www.w3.org/2000/svg" '
                'font-family="%s" role="img">%s%s%s%s%s%s%s</svg>'
                % (self.w, self.h, FONT, defs, self._grid_svg, self._shade, marks,
                   self._axes_svg, "".join(self.parts), nums))


# ──────────────────────────────────────────────────────────────────────────
# 六張概念卡嘅圖
# ──────────────────────────────────────────────────────────────────────────
def fig_translation_left() -> str:
    """c1 圖一：A(−7, 3) 向左 6 單位 → A′(−13, 3)"""
    f = Frame(-15, 1, -4, 6, key="c1a")
    f.arrow(-7, 3, -13, 3)                                   # 向左 6
    f.point(-7, 3, "A(−7, 3)", dx=6, dy=-12)
    f.point(-13, 3, "A′(−13, 3)", hollow=True, dx=-8, dy=-12)
    f.text(-10, 1.9, "左 6", size=10.5, color=MID)
    return f.svg()


def fig_translation_up() -> str:
    """c1 圖二：B(−2, −6) 向上 3 單位 → B′(−2, −3)"""
    f = Frame(-8, 4, -9, 1, key="c1b")
    f.arrow(-2, -6, -2, -3)                                  # 向上 3
    f.point(-2, -6, "B(−2, −6)", dx=8, dy=18)
    f.point(-2, -3, "B′(−2, −3)", hollow=True, dx=8, dy=-8)
    f.text(-1.7, -4.6, "上 3", size=10.5, color=MID)
    return f.svg()


def fig_reflect_axes() -> str:
    """c2 對 y 軸反射：P(−4, 2) → P′(4, 2)"""
    f = Frame(-6, 6, -6, 6, key="c2")
    f.mirror_v(0, "y 軸（鏡軸）")
    f.seg(-4, 2, 0, 2, dash="4 3")
    f.seg(0, 2, 4, 2, dash="4 3")
    f.point(-4, 2, "P(−4, 2)")
    f.point(4, 2, "P′(4, 2)", hollow=True)
    f.text(-2.2, 1.35, "4", size=10.5, color=MID)      # 放喺虛線下面，避免同點標籤撞位
    f.text(1.9, 1.35, "4", size=10.5, color=MID)
    return f.svg()


def fig_reflect_line() -> str:
    """c3 對水平線反射：B(3, 2) 對 y = 6 → B′(3, 10)"""
    f = Frame(-1, 7, 0, 12, key="c3")
    f.mirror_h(6, "L：y = 6")
    f.seg(3, 2, 3, 10, dash="4 3")
    f.point(3, 2, "B(3, 2)")
    f.point(3, 10, "B′(3, 10)", hollow=True)
    f.text(3.35, 4, "4", size=10.5, color=MID)
    f.text(3.35, 8, "4", size=10.5, color=MID)
    return f.svg()


def fig_rotate90() -> str:
    """c4 旋轉 90°：A(4, 6) → A′(−6, 4)"""
    f = Frame(-8, 8, -8, 8, key="c4")
    f.seg(0, 0, 4, 6, color=MID, width=1.1)
    f.seg(0, 0, -6, 4, color=MID, width=1.1)
    f.arc(52, math.degrees(math.atan2(6, 4)), math.degrees(math.atan2(4, -6)), "90°")
    f.point(4, 6, "A(4, 6)")
    f.point(-6, 4, "A′(−6, 4)", hollow=True, dx=-6, dy=-10)
    return f.svg()


def fig_rotate180_270() -> str:
    """c5 180° 與 270°：同一個圓周上（旋轉唔改到原點嘅距離）"""
    f = Frame(-6, 6, -6, 6, key="c5")
    f.circle(math.sqrt(13))
    f.seg(0, 0, 3, 2, color=MID, width=1.1)
    f.seg(0, 0, -3, -2, color=MID, width=1.1)
    f.seg(0, 0, 2, -3, color=MID, width=1.1)
    f.point(3, 2, "P(3, 2)")
    f.point(-3, -2, "180°", hollow=True, dx=-10, dy=18)
    f.point(2, -3, "270°", hollow=True, dx=8, dy=18)
    return f.svg()


def fig_slope_perp() -> str:
    """c6 斜率與垂直：m₁ = 2、m₂ = −½"""
    # 原點附近有斜率三角形（1、2 兩個標籤），所以唔畫 O，避免疊字
    f = Frame(-6, 8, -6, 8, key="c6", show_o=False)
    f.line_by_eq(2, 0)                     # L1：y = 2x
    f.line_by_eq(-0.5, 0)                  # L2：y = −x/2
    # 斜率三角形（行 1、升 2）
    f.seg(0, 0, 1, 0, dash="3 2.5")
    f.seg(1, 0, 1, 2, dash="3 2.5")
    f.text(0.5, -0.85, "1", size=10, color=MID)
    f.text(1.35, 1, "2", size=10, color=MID)
    # 直角標記（原點處）
    u1 = (1 / math.sqrt(5), 2 / math.sqrt(5))          # L1 方向
    u2 = (2 / math.sqrt(5), -1 / math.sqrt(5))         # L2 方向
    k = 0.95
    p1 = (u1[0] * k, u1[1] * k)
    p2 = (u1[0] * k + u2[0] * k, u1[1] * k + u2[1] * k)
    p3 = (u2[0] * k, u2[1] * k)
    f.parts.append('<polygon points="%.1f,%.1f %.1f,%.1f %.1f,%.1f %.1f,%.1f" fill="none" '
                   'stroke="%s" stroke-width="1.2"/>'
                   % (f.px(0), f.py(0), f.px(p1[0]), f.py(p1[1]),
                      f.px(p2[0]), f.py(p2[1]), f.px(p3[0]), f.py(p3[1]), INK))
    f.text(2.8, 7.4, "L₁：m₁ = 2", size=11)
    f.text(-5.8, 3.4, "L₂：m₂ = −½", size=11)
    return f.svg()


# ──────────────────────────────────────────────────────────────────────────
# MC 題嘅圖：淨係畫「有需要」嘅題（變換題、兩次變換題、倒推題）
# 兩次變換嘅題目畫兩幅 —— 一次變換一幅，弱生逐步跟得住
# ──────────────────────────────────────────────────────────────────────────
def label_width(s: str, fs: float) -> float:
    """粗略估計文字闊度：中日韓全形字 1.0em、其他 0.55em。"""
    return sum(fs * (1.0 if ord(ch) > 0x2E80 else 0.55) for ch in s)


def frame_for(points, key: str = "q", pad: int = 3) -> Frame:
    """由一組點自動計出座標範圍（必定包埋原點，旋轉題要用）。

    範圍太闊時收窄留白，避免格仔太密（畫面得 260px）。
    """
    xs = [p[0] for p in points] + [0]
    ys = [p[1] for p in points] + [0]
    span = max(max(xs) - min(xs), max(ys) - min(ys))
    if span > 18:
        pad = 2
    return Frame(int(min(xs)) - pad, int(max(xs)) + pad,
                 int(min(ys)) - pad, int(max(ys)) + pad, key=key)


def _fmt(pt) -> str:
    return "(%d, %d)" % (pt[0], pt[1])


def reflect_v_fig(p, pi, xm, d, key, lp="", li="") -> str:
    """對垂直線 x = xm 反射：原本的點 p → 影像 pi，兩邊距離 d"""
    f = frame_for([p, pi, (xm, 0)], key=key, pad=4)
    f.mirror_v(xm, "L：x = %d" % xm)
    f.seg(p[0], p[1], pi[0], pi[1], dash="4 3")
    # 兩個點同一水平線 → 標籤一上（原本）一下（影像），「距離」放連線上面
    f.point(p[0], p[1], lp or _fmt(p), dy=-30)
    f.point(pi[0], pi[1], li or _fmt(pi), hollow=True, dy=20)
    f.text((p[0] + xm) / 2.0, p[1] + 1.0, str(d), size=10.5, color=MID)
    f.text((pi[0] + xm) / 2.0, p[1] + 1.0, str(d), size=10.5, color=MID)
    return f.svg()


def reflect_h_fig(p, pi, ym, d, key, lp="", li="") -> str:
    """對水平線 y = ym 反射：原本的點 p → 影像 pi，兩邊距離 d"""
    f = frame_for([p, pi, (0, ym)], key=key, pad=4)
    f.mirror_h(ym, "L：y = %d" % ym)
    f.seg(p[0], p[1], pi[0], pi[1], dash="4 3")
    # 原本的點放下面、影像放上面（避免同「距離」標籤撞位）
    f.point(p[0], p[1], lp or _fmt(p), dy=20)
    f.point(pi[0], pi[1], li or _fmt(pi), hollow=True, dy=-10)
    f.text(p[0] - 0.75, (p[1] + ym) / 2.0, str(d), size=10.5, color=MID)
    f.text(p[0] - 0.75, (pi[1] + ym) / 2.0, str(d), size=10.5, color=MID)
    return f.svg()


def translate_fig(p, pi, note, key, lp="", li="") -> str:
    """平移：p → pi，箭嘴旁寫 note（例如「左 4」）"""
    f = frame_for([p, pi], key=key)
    f.arrow(p[0], p[1], pi[0], pi[1])
    horizontal = abs(pi[0] - p[0]) >= abs(pi[1] - p[1])
    # 橫向平移：兩個點可能淨係差 1 格 → 兩個標籤一上一下（高度唔同）＋註解放箭嘴下面
    f.point(p[0], p[1], lp or _fmt(p), dy=-14 if horizontal else -10)
    f.point(pi[0], pi[1], li or _fmt(pi), hollow=True, dy=-28 if horizontal else -10)
    mx, my = (p[0] + pi[0]) / 2.0, (p[1] + pi[1]) / 2.0
    if horizontal:                                     # 橫向 → 註解放箭嘴下面
        f.text(mx, my - 0.85, note, size=10.5, color=MID)
    else:                                              # 縱向 → 註解放右邊
        f.text(mx + 0.35, my, note, size=10.5, color=MID)
    return f.svg()


def rotate_fig(p, pi, t1, t2, note, key, lp="", li="") -> str:
    """繞原點旋轉：p → pi，弧形箭嘴由角度 t1 畫到 t2（數學角，逆時針為正）"""
    f = frame_for([p, pi], key=key)
    f.seg(0, 0, p[0], p[1], color=MID, width=1.1)
    f.seg(0, 0, pi[0], pi[1], color=MID, width=1.1)
    f.arc(46, t1, t2, note)
    f.point(p[0], p[1], lp or _fmt(p))
    f.point(pi[0], pi[1], li or _fmt(pi), hollow=True)
    return f.svg()


def _ang(x, y) -> float:
    return math.degrees(math.atan2(y, x))


# ──────────────────────────────────────────────────────────────────────────
# 長題示範（WS04）：一幅圖配題解的一步
#   每幅圖都標明 step（1 起算）＝題解的第幾步；前端逐步揭示題解時，
#   圖就會跟住那一步出場，弱生唔會一次過被兩三個變換淹沒。
# ──────────────────────────────────────────────────────────────────────────
def _du(f: Frame, px_off: float) -> float:
    """把像素偏移換成資料單位（每幅圖縮放不同，唔可以寫死）。"""
    return px_off / f.scale


def _right_angle(f: Frame, pt, d1, d2, k: float = 0.7) -> None:
    """在 pt 畫直角標記；d1、d2 是兩條線的單位方向向量。"""
    a = (pt[0] + d1[0] * k, pt[1] + d1[1] * k)
    b = (pt[0] + (d1[0] + d2[0]) * k, pt[1] + (d1[1] + d2[1]) * k)
    c = (pt[0] + d2[0] * k, pt[1] + d2[1] * k)
    f.parts.append('<polygon points="%.1f,%.1f %.1f,%.1f %.1f,%.1f %.1f,%.1f" fill="none" '
                   'stroke="%s" stroke-width="1.2"/>'
                   % (f.px(pt[0]), f.py(pt[1]), f.px(a[0]), f.py(a[1]),
                      f.px(b[0]), f.py(b[1]), f.px(c[0]), f.py(c[1]), INK))


def long_ex01_s1() -> str:
    """EX1 第 1 步：A(9, −13) 逆時針轉 90° → A′(13, 9)"""
    f = Frame(-2, 15, -15, 11, key="ex1a", show_o=False)
    du = _du(f, 8)
    f.seg(0, 0, 9, -13, color=MID, width=1.1)
    f.seg(0, 0, 13, 9, color=MID, width=1.1)
    f.arc(46, _ang(9, -13), _ang(13, 9), "90°")
    f.point(9, -13, "A(9, −13)")
    f.point(13, 9, "A′(13, 9)", hollow=True, dx=-8, dy=-12)
    f.text(-du, du, "O", size=10, color=AXIS)      # 手動放 O，避開弧形標籤
    return f.svg()


def long_ex01_s2() -> str:
    """EX1 第 2 步：B(−7, 5) 對 y 軸反射 → B′(7, 5)"""
    f = Frame(-10, 10, -5, 10, key="ex1b")
    f.mirror_v(0)                                  # 粗黑線＝鏡軸（就係 y 軸）
    f.seg(-7, 5, 7, 5, dash="4 3")
    f.point(-7, 5, "B(−7, 5)", dy=-30)
    f.point(7, 5, "B′(7, 5)", hollow=True, dy=24)
    f.text(-9.5, 9.5, "y 軸（鏡軸）", size=11)
    f.text(-3.5, 6.0, "7", size=10.5, color=MID)
    f.text(3.3, 6.0, "7", size=10.5, color=MID)
    return f.svg()


def long_ex01_s3() -> str:
    """EX1 第 3 步：A′B′ 的斜率（水平 6、垂直 4）"""
    f = Frame(-2, 16, -2, 12, key="ex1c")
    f.line_by_eq(2.0 / 3.0, 1.0 / 3.0)
    f.seg(7, 5, 13, 5, dash="3 2.5")
    f.seg(13, 5, 13, 9, dash="3 2.5")
    f.point(13, 9, "A′(13, 9)", dx=8, dy=-12)
    f.point(7, 5, "B′(7, 5)", dx=8, dy=-12)
    f.text(9.4, 4.6, "6", size=10.5, color=MID)
    f.text(13.3, 7.2, "4", size=10.5, color=MID)
    return f.svg()


def long_ex02_s1() -> str:
    """EX2 第 1 步：順 270° ＝ 逆 90°，R(−5, −3) → R′(3, −5)"""
    f = Frame(-9, 7, -9, 4, key="ex2a")
    f.seg(0, 0, -5, -3, color=MID, width=1.1)
    f.seg(0, 0, 3, -5, color=MID, width=1.1)
    f.arc(44, _ang(-5, -3), _ang(3, -5), "90°")
    f.point(-5, -3, "R(−5, −3)", dx=-8, dy=-12)
    f.point(3, -5, "R′(3, −5)", hollow=True, dx=-8, dy=20)
    return f.svg()


def long_ex02_s2() -> str:
    """EX2 第 2 步：R′ 與 S′（旋轉 + 平移）"""
    f = Frame(-16, 6, -8, 9, key="ex2b")
    f.seg(0, 0, -5, -3, color=MID, width=1.1, dash="3 2.5")
    f.seg(0, 0, 3, -5, color=MID, width=1.1, dash="3 2.5")
    f.arrow(0, 5, -13, 5)                          # S 向左 13
    f.point(-5, -3, "R(−5, −3)", dx=-8, dy=-14)
    f.point(3, -5, "R′(3, −5)", hollow=True, dx=8, dy=10)
    f.point(0, 5, "S(0, 5)", dx=8, dy=-10)
    f.point(-13, 5, "S′(−13, 5)", hollow=True, dx=-8, dy=-10)
    f.text(-8.5, 4.1, "左 13", size=10.5, color=MID)
    return f.svg()


def long_ex02_s3() -> str:
    """EX2 第 3 步：RS 與 R′S′ 的斜率（RS 畫斜率三角形 5、8）"""
    f = Frame(-16, 6, -8, 9, key="ex2c")
    f.seg(-5, -3, 0, 5, color=INK, width=1.6)      # RS
    f.seg(3, -5, -13, 5, color=INK, width=1.6)     # R′S′
    f.seg(-5, -3, 0, -3, dash="3 2.5")             # 水平 5
    f.seg(0, -3, 0, 5, dash="3 2.5")               # 垂直 8
    f.point(-5, -3, "R(−5, −3)", dx=-8, dy=-10)
    f.point(0, 5, "S(0, 5)", dx=8, dy=-10)
    f.point(3, -5, "R′(3, −5)", hollow=True, dx=8, dy=12)
    f.point(-13, 5, "S′(−13, 5)", hollow=True, dx=-8, dy=-10)
    f.text(-2.5, -3.9, "5", size=10.5, color=MID)
    f.text(0.4, 1.0, "8", size=10.5, color=MID)
    return f.svg()


def long_ex02_s4() -> str:
    """EX2 第 4 步：兩斜率相乘 = −1 → RS ⟂ R′S′（畫直角標記）"""
    f = Frame(-16, 6, -8, 9, key="ex2d")
    f.seg(-5, -3, 0, 5, color=INK, width=1.6)
    f.seg(3, -5, -13, 5, color=INK, width=1.6)
    _right_angle(f, (-3.652, -0.843), (0.530, 0.848), (-0.848, 0.530))
    f.point(-5, -3, "R(−5, −3)", dx=-8, dy=-10)
    f.point(0, 5, "S(0, 5)", dx=8, dy=-10)
    f.point(3, -5, "R′(3, −5)", hollow=True, dx=8, dy=12)
    f.point(-13, 5, "S′(−13, 5)", hollow=True, dx=-8, dy=-10)
    return f.svg()


def long_ex03_s1() -> str:
    """EX3 第 1 步：P(4, 2) 向左 3 單位 → P′(1, 2)"""
    f = Frame(-2, 7, -2, 5, key="ex3a")
    f.arrow(4, 2, 1, 2)
    f.point(4, 2, "P(4, 2)", dx=8, dy=-12)
    f.point(1, 2, "P′(1, 2)", hollow=True, dx=-8, dy=-12)
    f.text(2.4, 1.1, "左 3", size=10.5, color=MID)
    return f.svg()


def long_ex03_s2() -> str:
    """EX3 第 2 步：Q(6, 5) 逆時針轉 90° → Q′(−5, 6)"""
    f = Frame(-8, 8, 0, 8, key="ex3b")
    f.seg(0, 0, 6, 5, color=MID, width=1.1)
    f.seg(0, 0, -5, 6, color=MID, width=1.1)
    f.arc(44, _ang(6, 5), _ang(-5, 6), "90°")
    f.point(6, 5, "Q(6, 5)", dx=8, dy=-12)
    f.point(-5, 6, "Q′(−5, 6)", hollow=True, dx=-8, dy=-12)
    return f.svg()


def long_ex03_s3() -> str:
    """EX3 第 3 步：PQ 與 P′Q′ 的斜率（PQ 畫斜率三角形 2、3）"""
    f = Frame(-8, 9, -2, 9, key="ex3c")
    f.seg(4, 2, 6, 5, color=INK, width=1.6)        # PQ
    f.seg(1, 2, -5, 6, color=INK, width=1.6)       # P′Q′
    f.seg(4, 2, 6, 2, dash="3 2.5")                # 水平 2
    f.seg(6, 2, 6, 5, dash="3 2.5")                # 垂直 3
    f.point(4, 2, "P(4, 2)", dx=8, dy=14)
    f.point(6, 5, "Q(6, 5)", dx=8, dy=-12)
    f.point(1, 2, "P′(1, 2)", hollow=True, dx=-8, dy=-12)
    f.point(-5, 6, "Q′(−5, 6)", hollow=True, dx=-8, dy=-12)
    f.text(5.0, 2.9, "2", size=10.5, color=MID)
    f.text(6.35, 3.4, "3", size=10.5, color=MID)
    return f.svg()


def long_ex03_s4() -> str:
    """EX3 第 4 步：兩斜率相乘 = −1 → PQ ⟂ P′Q′（畫直角標記）"""
    f = Frame(-8, 9, -2, 9, key="ex3d")
    f.seg(4, 2, 6, 5, color=INK, width=1.6)
    f.seg(1, 2, -5, 6, color=INK, width=1.6)
    _right_angle(f, (3.077, 0.615), (2 / 3.606, 3 / 3.606), (-6 / 7.211, 4 / 7.211))
    f.point(4, 2, "P(4, 2)", dx=8, dy=-12)
    f.point(6, 5, "Q(6, 5)", dx=8, dy=-12)
    f.point(1, 2, "P′(1, 2)", hollow=True, dx=-8, dy=22)
    f.point(-5, 6, "Q′(−5, 6)", hollow=True, dx=-8, dy=-12)
    return f.svg()


# ──────────────────────────────────────────────────────────────────────────
# WS04 過渡題（Bridging）：單一動作各一幅，先建立「左減右加」、「對邊軸反射」、
# 「90° 調位變號」、「180° 兩個號一齊改」的直覺。
# ──────────────────────────────────────────────────────────────────────────
def bridge_ws04_w1() -> str:
    """W01 平移：向左 4 單位 (3, −5) → P(−1, −5)"""
    f = Frame(-4, 6, -9, 4, key="bw1")
    f.arrow(3, -5, -1, -5)
    f.point(3, -5, "(3, −5)", dy=-26)
    f.point(-1, -5, "P(−1, −5)", hollow=True, dy=-40)
    f.text(0.1, -3.6, "左 4", size=10.5, color=MID)
    return f.svg()


def bridge_ws04_w2() -> str:
    """W02 對 x 軸反射：(−4, 7) → (−4, −7)"""
    f = Frame(-9, 3, -9, 9, key="bw2")
    f.seg(f.xmin, 0, f.xmax, 0, color=INK, width=2.6)    # 加粗＝鏡軸（就是 x 軸）
    f.text(0.6, 1.7, "鏡軸", size=11)
    f.seg(-4, 7, -4, -7, dash="4 3")
    f.point(-4, 7, "(−4, 7)", dy=-12)
    f.point(-4, -7, "(−4, −7)", hollow=True, dy=20)
    f.text(-3.55, 3.4, "7", size=10.5, color=MID)
    f.text(-3.55, -3.4, "7", size=10.5, color=MID)
    return f.svg()


def bridge_ws04_w3() -> str:
    """W03 逆時針 90°：(2, 5) → R(−5, 2)"""
    f = Frame(-8, 5, -6, 8, key="bw3", show_o=False)
    du = _du(f, 8)
    f.seg(0, 0, 2, 5, color=MID, width=1.1)
    f.seg(0, 0, -5, 2, color=MID, width=1.1)
    f.arc(44, _ang(2, 5), _ang(-5, 2), "90°")
    f.point(2, 5, "(2, 5)")
    f.point(-5, 2, "R(−5, 2)", hollow=True, dx=-8, dy=-12)
    f.text(-du, du, "O", size=10, color=AXIS)          # 手動放 O，避開弧形標籤
    return f.svg()


def bridge_ws04_w4() -> str:
    """W04 旋轉 180°：(−6, 1) → S(6, −1)"""
    f = Frame(-9, 9, -5, 5, key="bw4", show_o=False)
    du = _du(f, 8)
    f.seg(0, 0, -6, 1, color=MID, width=1.1)
    f.seg(0, 0, 6, -1, color=MID, width=1.1)
    f.arc(40, _ang(-6, 1), _ang(-6, 1) + 180, "180°")
    f.point(-6, 1, "(−6, 1)", dx=-8, dy=-12)
    f.point(6, -1, "S(6, −1)", hollow=True, dx=8, dy=12)
    f.text(-du, du, "O", size=10, color=AXIS)
    return f.svg()


# ──────────────────────────────────────────────────────────────────────────
# WS06（函數與圖像）：二次函數圖像 —— 開口方向、y 截距、x 截距與對稱軸、頂點
#   拋物線用 curve() 畫；對稱軸用 vline() 畫成垂直虛線。
#   標籤盡量少：一個圖形文字 ＋ 一個關鍵點標籤，其餘交給圖下面的說明。
# ──────────────────────────────────────────────────────────────────────────
def fig_ws06_c2_up() -> str:
    """c2 圖一：a>0 開口向上，y 截距 = c"""
    f = Frame(-4, 4, -3, 4, key="c2a")
    f.curve(lambda x: 0.5 * x * x - 2, -3.2, 3.2)
    f.point(0, -2, "c", dx=8, dy=16)
    f.text(-3.6, 3.4, "a > 0")
    return f.svg()


def fig_ws06_c2_down() -> str:
    """c2 圖二：a<0 開口向下，y 截距 = c"""
    f = Frame(-4, 4, -4, 4, key="c2b")
    f.curve(lambda x: -0.5 * x * x + 2, -3.2, 3.2)
    f.point(0, 2, "c", dx=8, dy=-12)
    f.text(-3.6, 3.4, "a &lt; 0")
    return f.svg()


def fig_ws06_c3() -> str:
    """c3：兩個 x 截距 α、β → 對稱軸 x = (α+β)/2、頂點在中間"""
    f = Frame(-1, 7, -5, 7, key="c3")
    f.curve(lambda x: (x - 1) * (x - 5), 0.2, 5.8)
    f.vline(3)
    f.point(1, 0, "α")
    f.point(5, 0, "β")
    f.point(3, -4, "vertex", dx=8, dy=-10)
    f.text(3.2, 6.4, "x = 3")
    return f.svg()


def fig_ws06_c4() -> str:
    """c4：頂點式 y = a(x−h)²+k，頂點 (h, k)、對稱軸 x = h"""
    f = Frame(-2, 6, -5, 5, key="c4")
    f.curve(lambda x: 0.8 * (x - 2) ** 2 - 4, -1.3, 5.3)
    f.vline(2)
    f.point(2, -4, "(h, k)", dx=8, dy=-10)
    f.text(2.3, 4.4, "x = h")
    return f.svg()


def fig_ws06_c6() -> str:
    """c6：a<0 時的最大值 k（頂點的 y 座標）"""
    f = Frame(-2, 6, -5, 5, key="c6")
    f.curve(lambda x: -0.8 * (x - 2) ** 2 + 4, -1.32, 5.32)
    f.vline(2)
    f.point(2, 4, "(h, k)", dx=8, dy=-10)
    f.text(-1.6, 4.2, "max. = k")
    return f.svg()


def fig_ws06_q06() -> str:
    """q06：y=(x+h)²+k，頂點在第四象限 → h<0、k<0"""
    f = Frame(0, 7, -5, 6, key="w6q6")
    f.curve(lambda x: (x - 3) ** 2 - 4, 0.3, 5.7)
    f.vline(3)
    f.point(3, -4, "vertex", dx=8, dy=-10)
    f.text(0.35, 5.4, "y = (x + h)² + k")
    return f.svg()


def fig_ws06_q13() -> str:
    """q13：y=p(x+q)² 開口向下、頂點在 y 軸左邊 → p<0、q>0"""
    f = Frame(-5, 3, -6, 4, key="w6q13")
    f.curve(lambda x: -0.5 * (x + 2) ** 2, -5, 1)
    f.vline(-2)
    f.point(-2, 0, "vertex", dx=8, dy=16)
    f.text(-4.8, 3.4, "y = p(x + q)²")
    return f.svg()


# ──────────────────────────────────────────────────────────────────────────
# AS03（二次不等式）：為什麼「無解」要包等號（Δ ≤ 0，不是 Δ < 0）
#   m09：x²+4x+k<0 無實數解 → 學生常選 k>4，漏了 k=4 相切這一格。
# ──────────────────────────────────────────────────────────────────────────
def fig_as03_m09_touch() -> str:
    """k=4 時曲線只「掂」住 x 軸（頂點 (−2,0)），冇一段跌入陰影區 y<0。"""
    f = Frame(-6, 2, -3, 6, key="a3m09a")
    f.shade_below()                                   # y<0：不等式有解嘅區域
    f.curve(lambda x: x * x + 4 * x + 2, -6, 2, color=MID, width=1.7, dash="5 4")
    f.curve(lambda x: x * x + 4 * x + 4, -6, 2, color=INK, width=2.1)
    f.point(-2, 0)                                    # 頂點啱啱落喺 x 軸上
    # 兩個標籤都放喺各自頂點嘅正上／正下：一眼睇到「最低點喺邊」
    f.text(-2, 1.15, "k = 4", size=11, color=INK, anchor="middle", halo=True)
    f.text(-2, -2.55, "k = 2", size=11, color=MID, anchor="middle")
    f.text(0.55, -2.35, "y < 0", size=10.5, color=MID, italic=True, halo=True)
    return f.svg()


def fig_as03_m09_min() -> str:
    """最小值 m = k − 4：冇解 ⇔ m ≥ 0 ⇔ k ≥ 4（k=4 時 m=0，仍然冇解）。"""
    f = Frame(-1, 8, -3, 5, key="a3m09b", xlabel="k", ylabel="m")
    f.shade_below()                                   # m<0：仍然有解
    f.line_by_eq(1, -4)                               # m = k − 4
    f.point(4, 0, "k = 4", dx=9, dy=-13, halo=True)   # 標籤壓住條線 → 加白邊
    f.text(5.2, 3.2, "m = k − 4", size=11, italic=True, halo=True)
    return f.svg()


# ──────────────────────────────────────────────────────────────────────────
# AS02（直線方程）：讀圖題 —— 線往哪一邊斜、兩個截距在原點之上還是之下
#   MC 題的圖在作答之後才出（防劇透），所以只放 figures.json。
#   空心點 ＝ 線與座標軸的交點：讓學生自己讀正負，圖上不寫答案。
# ──────────────────────────────────────────────────────────────────────────
def _as02_line(slope: float, intercept: float, key: str,
               xr: tuple[float, float], yr: tuple[float, float],
               pos: str = "tl") -> str:
    f = Frame(xr[0], xr[1], yr[0], yr[1], key=key)
    f.line_by_eq(slope, intercept)
    if abs(slope) > 1e-9:
        xi = -intercept / slope
        if xr[0] <= xi <= xr[1]:
            f.point(xi, 0, "", hollow=True)
    if yr[0] <= intercept <= yr[1]:
        f.point(0, intercept, "", hollow=True)
    # 標籤放在線沒有經過、又不會撞到 y 軸標籤的一角
    # （y 軸標籤在畫面最頂，所以「左上」要再低一格；升線放左上、降線放左下）
    # 方程用斜體襯線＋白色描邊墊底，壓在方格上仍然讀得清（同教科書一樣）
    label = dict(size=11.5, italic=True, halo=True)
    if pos == "tl":
        f.text(xr[0] + 0.3, yr[1] - 1.6, "ax + y + b = 0", **label)
    else:
        f.text(xr[0] + 0.3, yr[0] + 0.6, "ax + y + b = 0", **label)
    return f.svg()


def fig_as02_m04() -> str:
    """m04：往右上斜（斜率 > 0）、y 截距在負、x 截距在正"""
    return _as02_line(0.5, -1, "a2m04", (-4, 7), (-3, 3), "tl")


def fig_as02_m05() -> str:
    """m05：往右下斜（斜率 < 0）、y 截距在正、x 截距在正"""
    return _as02_line(-0.5, 1, "a2m05", (-4, 7), (-3, 3), "bl")


def fig_as02_m06() -> str:
    """m06：往右下斜（斜率 < 0）、兩個截距都在負"""
    return _as02_line(-0.5, -1, "a2m06", (-6, 4), (-3, 3), "bl")


# WS04 uses its source manifest to keep every plotted coordinate tied to its question.
FIGURES = {
    "eph-as03-m09": [(fig_as03_m09_touch,
                      "實線 $k=4$：$y=(x+2)^2$，頂點 $(-2,0)$ 啱啱好掂住 $x$ 軸 —— "
                      "曲線冇一段跌入陰影區（$y<0$），所以 $x^2+4x+4<0$ 仍然冇解，"
                      "$k=4$ 要包。虛線 $k=2$：曲線穿過 $x$ 軸、跌入陰影區，"
                      "$x^2+4x+2<0$ 有解。"),
                     (fig_as03_m09_min,
                      "最小值 $m=k-4$。無解 ⇔ 曲線唔跌入 $y<0$ ⇔ $m\\ge 0$ ⇔ $k\\ge 4$；"
                      "$k=4$ 時 $m=0$，曲線只掂軸、仍然無解，所以等號要保留（答案 B）。")],
    "eph-as02-m04": [(fig_as02_m04,
                      "讀圖：線往右上斜 → 斜率 $>0$；與 $y$ 軸交於原點之下 → $y$ 截距 $<0$；"
                      "與 $x$ 軸交於原點之右 → $x$ 截距 $>0$")],
    "eph-as02-m05": [(fig_as02_m05,
                      "讀圖：線往右下斜 → 斜率 $<0$；與 $y$ 軸交於原點之上 → $y$ 截距 $>0$；"
                      "與 $x$ 軸交於原點之右 → $x$ 截距 $>0$")],
    "eph-as02-m06": [(fig_as02_m06,
                      "讀圖：線往右下斜 → 斜率 $<0$；兩個截距都在原點之下 → "
                      "$y$ 截距 $<0$、$x$ 截距 $<0$")],
}



def main() -> int:
    out: dict[str, list[dict]] = {}
    for cid, items in FIGURES.items():
        figs = []
        for it in items:
            fn, cap = it[0], it[1]
            fig = {"svg": fn(), "caption": cap}
            if len(it) > 2 and it[2] is not None:   # 長題示範：標明屬於第幾步
                fig["step"] = int(it[2])
            figs.append(fig)
        out[cid] = figs
    from ws04_figures import build as build_ws04_figures
    out.update(build_ws04_figures(Frame, frame_for))
    from ws05_figures import build as build_ws05_figures
    out.update(build_ws05_figures(Frame))
    from ws06_figures import build as build_ws06_figures
    out.update(build_ws06_figures(Frame))
    with io.open(OUT, "w", encoding="utf-8") as f:
        json.dump({"_note": "自動產生（python tools/make_learn_figures.py），請勿手改。"
                            "一張卡可以有多幅圖（例如變換多於一次）；"
                            "長題示範的圖帶 step＝題解的第幾步（逐步揭示時出場）",
                   "figures": out}, f, ensure_ascii=False, indent=1)
        f.write("\n")
    n = sum(len(v) for v in out.values())
    print("已產生 %d 張示意圖（%d 幅圖） → data/learn/figures.json"
          % (len(out), n))
    for k, v in out.items():
        print("  %-10s %d 幅  %s" % (k, len(v), "／".join(
            ("%.1f KB" % (x["svg"].__len__() / 1024.0)) for x in v)))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
