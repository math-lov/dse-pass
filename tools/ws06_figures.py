"""Given curve and rectangle for the WS06 coordinate-area question."""
from ws05_figures import svg, text


def build(Frame):
    # A schematic uses independent axis scales, as in the original source.
    # Q is an arbitrary point, not one of the three answer positions.
    px = lambda x: 38 + 61*x
    py = lambda y: 223 - 7*y
    curve = ' '.join(f'{px(x):.2f},{py(6*x*x-21*x+21):.2f}' for x in [i/100 for i in range(326)])
    qx = 2.65
    qy = 6*qx*qx - 21*qx + 21
    content = ('<path d="M24 223 H244 M38 239 V24"/>'
               '<path d="M239 220 L244 223 L239 226 M35 29 L38 24 L41 29"/>'
               f'<polyline points="{curve}" stroke="#226d66"/>'
               f'<path d="M38 {py(qy):.2f} H{px(qx):.2f} V223" stroke-dasharray="4 3"/>'
               f'<circle cx="{px(qx):.2f}" cy="{py(qy):.2f}" r="3" fill="#221f1c"/>')
    content += (text(25, 240, 'O') + text(244, 242, 'x') + text(22, 24, 'y') +
                text(px(qx), 242, 'P (m, 0)') + text(px(qx)+14, py(qy)-5, 'Q') +
                text(25, py(qy)+4, 'R') + text(158, 42, 'y = 6x² − 21x + 21'))
    return {'eph-ws06-b26': [{'svg': svg('Given parabola with variable first-quadrant point Q and perpendicular feet P and R; schematic, not to scale', content), 'caption': {
        'zh': '原題示意圖，不按比例繪製。$Q$ 是第一象限動點，$P,R$ 為垂足；以曲線方程求實際邊長。',
        'en': 'Source schematic, not to scale. Q varies in the first quadrant; P and R are perpendicular feet. Use the curve equation for actual side lengths.'
    }, 'before': True, 'step': 1}]}
