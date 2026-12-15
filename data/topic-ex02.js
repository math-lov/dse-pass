// 自動生成，請勿手改（來源：data/learn/；重新生成：python tools/make_learn_data.py）
window.LEARN_TOPIC_EX02 = {
 "id": "ex02",
 "stage": 3,
 "unit": 5,
 "subtopic": "term1-exam-practice",
 "source": "S5 Term 1 Exam Practice 2",
 "name": {
  "zh": "卷二模擬練習 2（36 題 MC）",
  "en": "Paper 2 Practice 2 (36 MCQs)"
 },
 "intro": {
  "zh": "上學期考試卷二模擬練習第 2 份，共 36 題多項選擇題（甲部 24 題＋乙部 12 題），涵蓋中五上學期核心課題，直接開始作答並附逐步題解（圓形題附互動圖解）。",
  "en": "1st Term Exam Paper 2 Practice 2: 36 MCQs (Section A Q1–24, Section B Q25–36) covering S5 Term 1 topics. Go straight to the questions with worked solutions and animated circle explanations."
 },
 "pdf": "papers/s5-t1-p2-set2.pdf",
 "cmdHints": [
  {
   "en": "has equal roots",
   "zh": "「有重根」：設判別式 $\\Delta = b^2 - 4ac = 0$"
  },
  {
   "en": "perpendicular",
   "zh": "「垂直」：兩直線斜率乘積 $= -1$"
  },
  {
   "en": "for any real number",
   "zh": "「對任意實數」：開口向上且恆正需 $\\Delta < 0$"
  },
  {
   "en": "at least one",
   "zh": "「至少一個」：用 $1 -$「零個」或「全數 $-$ 零個」更快"
  },
  {
   "en": "without replacement",
   "zh": "「不放回」：第二次抽樣總數及同類數量各減 $1$"
  }
 ],
 "lessons": [
  {
   "id": "ex02-1",
   "title": {
    "zh": "甲部 · 第 1 至 24 題",
    "en": "Section A · Questions 1–24"
   },
   "cards": [],
   "long": [],
   "pages": [
    [
     {
      "id": "ex2-m01",
      "type": "mc",
      "topic": "ex02",
      "unit": 5,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "EX2-Q01",
      "source": "S5 Term 1 Exam Practice 2 · Quadratic Equations",
      "stem": {
       "text": "Let $k$ be a constant. Solve $(x+2k)(x-k)=4(x+2k)$.",
       "en": "Let $k$ be a constant. Solve $(x+2k)(x-k)=4(x+2k)$.",
       "zh": "設 $k$ 為常數。解 $(x+2k)(x-k)=4(x+2k)$。"
      },
      "options": {
       "A": "$x=k+4$",
       "B": "$x=-2k$ or $x=k-4$",
       "C": "$x=2k$ or $x=k+4$",
       "D": "$x=-2k$ or $x=k+4$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 移項並抽公因式",
          "en": "Step 1 · Transpose and factor out the common factor"
         },
         "math": "(x+2k)(x-k)-4(x+2k)=0\n\\Rightarrow (x+2k)(x-k-4)=0",
         "zh": "把右式移到左邊並抽出公因式 $(x+2k)$，得 $(x+2k)(x-k-4)=0$。",
         "en": "Move the right side to the left and factor out $(x+2k)$ to get $(x+2k)(x-k-4)=0$."
        },
        {
         "title": {
          "zh": "第 2 步 · 求全部實根",
          "en": "Step 2 · Solve both factors"
         },
         "math": "x=-2k \\text{ or } x=k+4",
         "zh": "令兩個因式各自為 $0$，得 $x=-2k$ 或 $x=k+4$。答案是 D。",
         "en": "Setting each factor to zero gives $x=-2k$ or $x=k+4$. The answer is D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "約去 $(x+2k)$ 而漏掉 $x=-2k$。",
         "en": "Cancelled $(x+2k)$ and missed $x=-2k$."
        },
        {
         "opt": "C",
         "zh": "解 $x+2k=0$ 時忘了變負號。",
         "en": "Forgot the minus sign when solving $x+2k=0$."
        }
       ],
       "tip": {
        "zh": "不要兩邊同除 $(x+2k)$，以免失去 $x=-2k$ 這一個根。",
        "en": "Never cancel $(x+2k)$ from both sides; factorise instead so you do not lose $x=-2k$."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "ex2-m02",
      "type": "mc",
      "topic": "ex02",
      "unit": 5,
      "subtopic": "quadratic-graphs",
      "difficulty": 1,
      "code": "EX2-Q02",
      "source": "S5 Term 1 Exam Practice 2 · Quadratic Graphs",
      "stem": {
       "text": "Which of the following equations may be represented by the graph as shown?",
       "en": "Which of the following equations may be represented by the graph as shown?",
       "zh": "下列哪一個方程可由圖中所示的圖像表示？"
      },
      "options": {
       "A": "$y=-x^2+x+6$",
       "B": "$y=-x^2-x+6$",
       "C": "$y=-x^2-x-6$",
       "D": "$y=x^2+x-6$"
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 讀出開口方向與 $x$ 軸截距",
          "en": "Step 1 · Read opening direction and $x$-intercepts"
         },
         "math": "a<0, \\quad x=-3 \\text{ or } x=2",
         "zh": "圖像開口向下（$x^2$ 係數為負），且與 $x$ 軸交於 $-3$ 及 $2$。",
         "en": "The parabola opens downward ($x^2$ coefficient is negative) with $x$-intercepts at $-3$ and $2$."
        },
        {
         "title": {
          "zh": "第 2 步 · 展開截距式",
          "en": "Step 2 · Expand the factorised equation"
         },
         "math": "y=-(x+3)(x-2)=-(x^2+x-6)=-x^2-x+6",
         "zh": "代入 $y=-(x+3)(x-2)$ 展開得 $y=-x^2-x+6$（$y$ 截距為 $+6>0$）。答案是 B。",
         "en": "Expanding $y=-(x+3)(x-2)$ yields $y=-x^2-x+6$, matching the positive $y$-intercept. The answer is B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤把兩根寫成 $-(x-3)(x+2)$ 而得出 $+x$。",
         "en": "Swapped the root signs into $-(x-3)(x+2)$."
        },
        {
         "opt": "D",
         "zh": "忽略拋物線開口向下。",
         "en": "Ignored that the parabola opens downward."
        }
       ],
       "tip": {
        "zh": "先用開口方向排除 $x^2$ 係數為正的選項，再把兩根寫成 $-(x-r_1)(x-r_2)$ 展開。",
        "en": "Eliminate upward-opening equations first, then expand $-(x-r_1)(x-r_2)$."
       }
      },
      "answer": "B",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><defs><marker id=\"ar-ex2q02\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"5.2\" markerHeight=\"5.2\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#221f1c\"/></marker><clipPath id=\"cp-ex2q02\"><rect x=\"26.0\" y=\"24.0\" width=\"212.0\" height=\"212.0\"/></clipPath></defs><line x1=\"26.0\" y1=\"187.5\" x2=\"244.0\" y2=\"187.5\" stroke=\"#221f1c\" stroke-width=\"1.35\" marker-end=\"url(#ar-ex2q02)\"/><line x1=\"143.3\" y1=\"236.0\" x2=\"143.3\" y2=\"18.0\" stroke=\"#221f1c\" stroke-width=\"1.35\" marker-end=\"url(#ar-ex2q02)\"/><text x=\"250.0\" y=\"191.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">x</text><text x=\"143.3\" y=\"13.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">y</text><text x=\"133.3\" y=\"201.5\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6d655c\" font-weight=\"500\" font-style=\"italic\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">O</text><g clip-path=\"url(#cp-ex2q02)\"><polyline fill=\"none\" stroke=\"#24578a\" stroke-width=\"2.1\" points=\"26.0,494.6 28.4,475.7 30.7,457.4 33.1,439.4 35.4,421.8 37.8,404.7 40.1,388.0 42.5,371.7 44.8,355.9 47.2,340.4 49.6,325.4 51.9,310.8 54.3,296.7 56.6,282.9 59.0,269.6 61.3,256.7 63.7,244.2 66.0,232.2 68.4,220.5 70.8,209.3 73.1,198.6 75.5,188.2 77.8,178.3 80.2,168.7 82.5,159.6 84.9,151.0 87.2,142.7 89.6,134.9 92.0,127.5 94.3,120.5 96.7,114.0 99.0,107.8 101.4,102.1 103.7,96.8 106.1,92.0 108.4,87.5 110.8,83.5 113.2,79.9 115.5,76.8 117.9,74.0 120.2,71.7 122.6,69.8 124.9,68.3 127.3,67.2 129.6,66.6 132.0,66.4 134.4,66.6 136.7,67.2 139.1,68.3 141.4,69.8 143.8,71.7 146.1,74.0 148.5,76.8 150.8,79.9 153.2,83.5 155.6,87.5 157.9,92.0 160.3,96.8 162.6,102.1 165.0,107.8 167.3,114.0 169.7,120.5 172.0,127.5 174.4,134.9 176.8,142.7 179.1,151.0 181.5,159.6 183.8,168.7 186.2,178.3 188.5,188.2 190.9,198.6 193.2,209.3 195.6,220.5 198.0,232.2 200.3,244.2 202.7,256.7 205.0,269.6 207.4,282.9 209.7,296.7 212.1,310.8 214.4,325.4 216.8,340.4 219.2,355.9 221.5,371.7 223.9,388.0 226.2,404.7 228.6,421.8 230.9,439.4 233.3,457.4 235.6,475.7 238.0,494.6\"/></g><line x1=\"75.6\" y1=\"184.5\" x2=\"75.6\" y2=\"190.5\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><text x=\"75.6\" y=\"202.5\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">-3</text><line x1=\"188.4\" y1=\"184.5\" x2=\"188.4\" y2=\"190.5\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><text x=\"188.4\" y=\"202.5\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">2</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex2-m03",
      "type": "mc",
      "topic": "ex02",
      "unit": 5,
      "subtopic": "discriminant",
      "difficulty": 2,
      "code": "EX2-Q03",
      "source": "S5 Term 1 Exam Practice 2 · Discriminant",
      "stem": {
       "text": "If the quadratic equation $x^2-4kx+4k+3=0$ has equal roots, find the value(s) of $k$.",
       "en": "If the quadratic equation $x^2-4kx+4k+3=0$ has equal roots, find the value(s) of $k$.",
       "zh": "若二次方程 $x^2-4kx+4k+3=0$ 有重根，求 $k$ 的值。"
      },
      "options": {
       "A": "$-\\frac{1}{2}$ or $\\frac{3}{2}$",
       "B": "$\\frac{1}{2}$ or $-\\frac{3}{2}$",
       "C": "$\\frac{3}{2}$",
       "D": "$-1$ or $3$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 列出判別式等於零",
          "en": "Step 1 · Set the discriminant equal to zero"
         },
         "math": "\\Delta = (-4k)^2 - 4(1)(4k+3) = 0",
         "zh": "方程有重根，故 $\\Delta = b^2 - 4ac = 0$。",
         "en": "For equal roots, the discriminant $\\Delta = b^2 - 4ac = 0$."
        },
        {
         "title": {
          "zh": "第 2 步 · 化簡並十字相乘解 $k$",
          "en": "Step 2 · Simplify and factorise"
         },
         "math": "16k^2 - 16k - 12 = 0\n\\Rightarrow 4k^2 - 4k - 3 = 0\n\\Rightarrow (2k+1)(2k-3)=0",
         "zh": "約去 $4$ 得 $4k^2-4k-3=0$，因式分解得 $k=-\\frac{1}{2}$ 或 $k=\\frac{3}{2}$。答案是 A。",
         "en": "Dividing by $4$ gives $4k^2-4k-3=0$, which factors as $(2k+1)(2k-3)=0$, giving $k=-\\frac{1}{2}$ or $\\frac{3}{2}$. The answer is A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "因式分解 $(2k+1)(2k-3)=0$ 時正負號反了。",
         "en": "Reversed the signs of the roots when solving $(2k+1)(2k-3)=0$."
        },
        {
         "opt": "D",
         "zh": "忘記除以 $2$，直接取了 $-1$ 及 $3$。",
         "en": "Forgot to divide by $2$ in $2k+1=0$ and $2k-3=0$."
        }
       ],
       "tip": {
        "zh": "展開 $-4(1)(4k+3)$ 時，負號要分配到括號內每一項（得 $-16k-12$）。",
        "en": "Distribute the minus sign across all terms in $-4(4k+3) = -16k-12$."
       }
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "ex2-m04",
      "type": "mc",
      "topic": "ex02",
      "unit": 10,
      "subtopic": "straight-lines",
      "difficulty": 2,
      "code": "EX2-Q04",
      "source": "S5 Term 1 Exam Practice 2 · Straight Lines",
      "stem": {
       "text": "If the two straight lines $L_1: mx+4y=0$ and $L_2: mx-16y=0$ are perpendicular to each other, find the value(s) of $m$.",
       "en": "If the two straight lines $L_1: mx+4y=0$ and $L_2: mx-16y=0$ are perpendicular to each other, find the value(s) of $m$.",
       "zh": "若兩條直線 $L_1: mx+4y=0$ 及 $L_2: mx-16y=0$ 互相垂直，求 $m$ 的值。"
      },
      "options": {
       "A": "$0$",
       "B": "$8$",
       "C": "$-8$ or $8$",
       "D": "$-4$ or $4$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 寫出兩條直線的斜率",
          "en": "Step 1 · Find the slopes of both lines"
         },
         "math": "m_1 = -\\frac{m}{4}\nm_2 = \\frac{m}{16}",
         "zh": "$L_1$ 可寫為 $y=-\\frac{m}{4}x$，$L_2$ 可寫為 $y=\\frac{m}{16}x$，讀出兩斜率。",
         "en": "Rewrite $L_1$ and $L_2$ in slope-intercept form to get slopes $-\\frac{m}{4}$ and $\\frac{m}{16}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 由垂直條件解 $m$",
          "en": "Step 2 · Apply $m_1 m_2 = -1$"
         },
         "math": "\\left(-\\frac{m}{4}\\right)\\left(\\frac{m}{16}\\right)=-1\n\\Rightarrow m^2=64\n\\Rightarrow m=-8 \\text{ or } 8",
         "zh": "兩線垂直則斜率積為 $-1$，解得 $m^2=64$，開方得 $m=-8$ 或 $8$。答案是 C。",
         "en": "Setting $m_1 m_2 = -1$ gives $m^2=64$, so $m=-8$ or $8$. The answer is C."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "開方時只取了正根 $8$，漏掉 $-8$。",
         "en": "Kept only the positive square root $8$."
        },
        {
         "opt": "D",
         "zh": "把 $4\\times 16=64$ 錯算成 $16$，得出 $\\pm 4$。",
         "en": "Miscalculated $4\\times 16$ as $16$."
        }
       ],
       "tip": {
        "zh": "開平方 $m^2=64$ 有正負兩個解，不要漏掉負數解 $m=-8$。",
        "en": "Taking the square root of $m^2=64$ yields both $-8$ and $8$."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "ex2-m05",
      "type": "mc",
      "topic": "ex02",
      "unit": 10,
      "subtopic": "straight-lines",
      "difficulty": 3,
      "code": "EX2-Q05",
      "source": "S5 Term 1 Exam Practice 2 · Straight Lines",
      "stem": {
       "text": "In the figure, the equations of the straight lines $L_1$ and $L_2$ are $ax+y=b$ and $cx+y=d$ respectively. Which of the following are true?\nI. $a > 0$\nII. $c > a$\nIII. $b < d$\nIV. $bd > 0$",
       "en": "In the figure, the equations of the straight lines $L_1$ and $L_2$ are $ax+y=b$ and $cx+y=d$ respectively. Which of the following are true?\nI. $a > 0$\nII. $c > a$\nIII. $b < d$\nIV. $bd > 0$",
       "zh": "圖中直線 $L_1$ 和 $L_2$ 的方程分別為 $ax+y=b$ 和 $cx+y=d$。下列哪些正確？\nI. $a > 0$\nII. $c > a$\nIII. $b < d$\nIV. $bd > 0$"
      },
      "options": {
       "A": "I, II and III only",
       "B": "I, II and IV only",
       "C": "I, III and IV only",
       "D": "II, III and IV only"
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 讀出兩直線斜率與 $y$ 截距的符號",
          "en": "Step 1 · Read slopes and $y$-intercepts"
         },
         "math": "L_1: y=-ax+b, \\qquad L_2: y=-cx+d",
         "zh": "兩條線都向右下傾斜（斜率為負），故 $-a<0 \\Rightarrow a>0$ 且 $-c<0 \\Rightarrow c>0$（I 正確）。又 $b<0<d$，所以 $b<d$（III 正確）且 $bd<0$（IV 錯誤）。",
         "en": "Both lines slope downward, so $-a<0 \\Rightarrow a>0$ and $-c<0 \\Rightarrow c>0$ (I is true). Also $b<0<d$, so $b<d$ (III is true) and $bd<0$ (IV is false)."
        },
        {
         "title": {
          "zh": "第 2 步 · 比較斜率大小判斷 II",
          "en": "Step 2 · Compare the slopes for II"
         },
         "math": "\\text{slope}(L_1) > \\text{slope}(L_2)\n\\Rightarrow -a > -c\n\\Rightarrow a < c",
         "zh": "由於 $L_2$ 比 $L_1$ 更陡峭向下（斜率更負），故 $-a > -c$，兩邊乘 $-1$ 得 $c > a$（II 正確）。答案是 A。",
         "en": "Since $L_2$ slopes downward more steeply, $-a > -c$, which gives $c > a$ (II is true). The answer is A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "誤以為兩個截距同號而選了 $bd>0$。",
         "en": "Thought $b$ and $d$ have the same sign so $bd>0$."
        },
        {
         "opt": "C",
         "zh": "比較負斜率大小時方向搞反。",
         "en": "Reversed the comparison between the two negative slopes."
        }
       ],
       "tip": {
        "zh": "負斜率愈陡峭，數值其實愈小（例如 $-0.6 > -1.8$）；移項乘 $-1$ 時不等號要反轉。",
        "en": "For downward-sloping lines, a steeper line has a smaller (more negative) slope; reversing signs flips the inequality."
       }
      },
      "answer": "A",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><defs><marker id=\"ar-ex2q05\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"5.2\" markerHeight=\"5.2\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#221f1c\"/></marker><clipPath id=\"cp-ex2q05\"><rect x=\"26.0\" y=\"24.0\" width=\"210.0\" height=\"212.0\"/></clipPath></defs><line x1=\"26.0\" y1=\"130.0\" x2=\"242.0\" y2=\"130.0\" stroke=\"#221f1c\" stroke-width=\"1.35\" marker-end=\"url(#ar-ex2q05)\"/><line x1=\"131.0\" y1=\"236.0\" x2=\"131.0\" y2=\"18.0\" stroke=\"#221f1c\" stroke-width=\"1.35\" marker-end=\"url(#ar-ex2q05)\"/><text x=\"249.0\" y=\"134.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">x</text><text x=\"131.0\" y=\"13.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">y</text><text x=\"122.0\" y=\"143.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6d655c\" font-weight=\"500\" font-style=\"italic\">O</text><line x1=\"26.0\" y1=\"83.4\" x2=\"236.0\" y2=\"210.6\" stroke=\"#24578a\" stroke-width=\"2.0\" clip-path=\"url(#cp-ex2q05)\"/><line x1=\"26.0\" y1=\"-107.4\" x2=\"236.0\" y2=\"274.2\" stroke=\"#b33c2e\" stroke-width=\"2.0\" clip-path=\"url(#cp-ex2q05)\"/><text x=\"202.0\" y=\"165.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#24578a\" font-weight=\"600\" font-style=\"italic\">L₁</text><text x=\"96.0\" y=\"38.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\" font-style=\"italic\">L₂</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex2-m06",
      "type": "mc",
      "topic": "ex02",
      "unit": 6,
      "subtopic": "factor-remainder-theorem",
      "difficulty": 2,
      "code": "EX2-Q06",
      "source": "S5 Term 1 Exam Practice 2 · Polynomials",
      "stem": {
       "text": "Let $P(x)=2x^3+ax^2-5x+6$, where $a$ is a constant. If $P(x)$ is divisible by $x-2$, find the remainder when $P(x)$ is divided by $x+1$.",
       "en": "Let $P(x)=2x^3+ax^2-5x+6$, where $a$ is a constant. If $P(x)$ is divisible by $x-2$, find the remainder when $P(x)$ is divided by $x+1$.",
       "zh": "設 $P(x)=2x^3+ax^2-5x+6$，其中 $a$ 為常數。若 $P(x)$ 可被 $x-2$ 整除，求當 $P(x)$ 除以 $x+1$ 時的餘數。"
      },
      "options": {
       "A": "$-6$",
       "B": "$6$",
       "C": "$12$",
       "D": "$0$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 用因式定理求常數 $a$",
          "en": "Step 1 · Find $a$ using the factor theorem"
         },
         "math": "P(2) = 2(8) + a(4) - 5(2) + 6 = 0\n\\Rightarrow 4a + 12 = 0\n\\Rightarrow a = -3",
         "zh": "可被 $x-2$ 整除代表 $P(2)=0$，代入解得 $a=-3$。",
         "en": "Divisibility by $x-2$ means $P(2)=0$, which solves to $a=-3$."
        },
        {
         "title": {
          "zh": "第 2 步 · 用餘式定理求 $P(-1)$",
          "en": "Step 2 · Find $P(-1)$ using the remainder theorem"
         },
         "math": "P(-1)\n= 2(-1)^3 - 3(-1)^2 - 5(-1) + 6\n= -2 - 3 + 5 + 6\n= 6",
         "zh": "除以 $x+1$ 的餘數為 $P(-1)=6$。答案是 B。",
         "en": "The remainder upon dividing by $x+1$ is $P(-1)=6$. The answer is B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "代入 $P(-1)$ 時把符號算反。",
         "en": "Sign error when evaluating $P(-1)$."
        },
        {
         "opt": "C",
         "zh": "求出 $a=-3$ 後誤代入了 $a=+3$ 去算 $P(-1)$。",
         "en": "Used $a=+3$ instead of $a=-3$ when computing $P(-1)$."
        }
       ],
       "tip": {
        "zh": "算 $P(-1)$ 時，留意 $(-1)^3=-1$、$(-1)^2=+1$ 以及 $-5(-1)=+5$。",
        "en": "Watch the signs of powers and products when evaluating $P(-1)$."
       }
      },
      "answer": "B",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "ex2-m07",
      "type": "mc",
      "topic": "ex02",
      "unit": 11,
      "subtopic": "compound-inequalities",
      "difficulty": 2,
      "code": "EX2-Q07",
      "source": "S5 Term 1 Exam Practice 2 · Inequalities",
      "stem": {
       "text": "The solution of $\\frac{2x+3}{3} \\le 3x+8$ or $7-3x < 16$ is",
       "en": "The solution of $\\frac{2x+3}{3} \\le 3x+8$ or $7-3x < 16$ is",
       "zh": "$\\frac{2x+3}{3} \\le 3x+8$ 或 $7-3x < 16$ 的解為"
      },
      "options": {
       "A": "$x > -3$.",
       "B": "$x < -3$.",
       "C": "$x \\ne -3$.",
       "D": "$x \\ge -3$."
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 分別解兩條一次不等式",
          "en": "Step 1 · Solve each linear inequality"
         },
         "math": "2x+3 \\le 9x+24\n\\Rightarrow -7x \\le 21\n\\Rightarrow x \\ge -3\n-3x < 9\n\\Rightarrow x > -3",
         "zh": "注意兩邊乘以或除以負數時不等號要反轉，分別得 $x \\ge -3$ 及 $x > -3$。",
         "en": "Remember to reverse the inequality sign when dividing by a negative number, giving $x \\ge -3$ and $x > -3$."
        },
        {
         "title": {
          "zh": "第 2 步 · 取「或」的聯集",
          "en": "Step 2 · Take the union"
         },
         "math": "(x \\ge -3) \\text{ or } (x > -3) \\iff x \\ge -3",
         "zh": "由於 $x \\ge -3$ 已包含 $x > -3$ 及端點 $-3$，聯集為 $x \\ge -3$。答案是 D。",
         "en": "Since $x \\ge -3$ already covers $x > -3$ as well as $-3$, their union is $x \\ge -3$. The answer is D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤把「或」當成「及」，取了交集 $x > -3$。",
         "en": "Took the intersection ($x > -3$) instead of the union."
        },
        {
         "opt": "B",
         "zh": "除以負數 $-7$ 或 $-3$ 時忘記反轉不等號。",
         "en": "Forgot to reverse the inequality sign when dividing by a negative number."
        }
       ],
       "tip": {
        "zh": "「$x \\ge -3$ 或 $x > -3$」取較寬鬆的範圍（包含 $-3$）；若是「及」才取較嚴格的 $x > -3$。",
        "en": "For 'or', keep the broader condition ($x \\ge -3$, which includes $-3$); 'and' would keep $x > -3$."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "ex2-m08",
      "type": "mc",
      "topic": "ex02",
      "unit": 5,
      "subtopic": "quadratic-inequalities",
      "difficulty": 2,
      "code": "EX2-Q08",
      "source": "S5 Term 1 Exam Practice 2 · Quadratic Inequalities",
      "stem": {
       "text": "Refer to the graph of $y=ax^2+bx+c$, which touches the $x$-axis at $x=2$. The solutions of $ax^2+bx+c < 0$ are",
       "en": "Refer to the graph of $y=ax^2+bx+c$, which touches the $x$-axis at $x=2$. The solutions of $ax^2+bx+c < 0$ are",
       "zh": "參考拋物線 $y=ax^2+bx+c$ 的圖像（與 $x$ 軸相切於 $x=2$）。不等式 $ax^2+bx+c < 0$ 的解為"
      },
      "options": {
       "A": "no solutions.",
       "B": "all real values of $x$.",
       "C": "all real values of $x$ except $x=2$.",
       "D": "$x=2$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 讀取圖像與 $x$ 軸的位置關係",
          "en": "Step 1 · Read the position of the curve"
         },
         "math": "y \\le 0 \\text{ for all } x\ny=0 \\text{ only at } x=2",
         "zh": "拋物線開口向下且僅在 $x=2$ 處觸及 $x$ 軸，其餘所有點都在 $x$ 軸下方（$y<0$）。",
         "en": "The parabola opens downward and touches the $x$-axis only at $x=2$; everywhere else it lies strictly below the $x$-axis."
        },
        {
         "title": {
          "zh": "第 2 步 · 剔除令 $y=0$ 的切點",
          "en": "Step 2 · Exclude the tangent point"
         },
         "math": "ax^2+bx+c < 0 \\iff x \\ne 2",
         "zh": "題目要求嚴格小於 $0$（不含等於 $0$），故解為除 $x=2$ 外的所有實數。答案是 C。",
         "en": "Because the inequality is strict ($<0$), we exclude $x=2$ where $y=0$. The answer is C."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "忘了嚴格小於 $0$ 不能包含 $y=0$ 的切點 $x=2$。",
         "en": "Forgot to exclude $x=2$ where $y=0$."
        },
        {
         "opt": "A",
         "zh": "誤把開口向下的圖像當成開口向上。",
         "en": "Treated the downward-opening parabola as opening upward."
        }
       ],
       "tip": {
        "zh": "嚴格不等號（$<0$）表示圖像必須嚴格在 $x$ 軸下方，不能包含落在 $x$ 軸上的切點。",
        "en": "Strict inequality ($<0$) requires points strictly below the $x$-axis, excluding the point of tangency."
       }
      },
      "answer": "C",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><defs><marker id=\"ar-ex2q08\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"5.2\" markerHeight=\"5.2\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#221f1c\"/></marker><clipPath id=\"cp-ex2q08\"><rect x=\"26.0\" y=\"24.0\" width=\"212.0\" height=\"212.0\"/></clipPath></defs><line x1=\"26.0\" y1=\"91.1\" x2=\"244.0\" y2=\"91.1\" stroke=\"#221f1c\" stroke-width=\"1.35\" marker-end=\"url(#ar-ex2q08)\"/><line x1=\"98.9\" y1=\"236.0\" x2=\"98.9\" y2=\"18.0\" stroke=\"#221f1c\" stroke-width=\"1.35\" marker-end=\"url(#ar-ex2q08)\"/><text x=\"250.0\" y=\"95.1\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">x</text><text x=\"98.9\" y=\"13.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">y</text><text x=\"88.9\" y=\"105.1\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6d655c\" font-weight=\"500\" font-style=\"italic\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">O</text><g clip-path=\"url(#cp-ex2q08)\"><polyline fill=\"none\" stroke=\"#24578a\" stroke-width=\"2.1\" points=\"26.0,564.5 28.4,548.6 30.7,532.9 33.1,517.6 35.4,502.5 37.8,487.7 40.1,473.2 42.5,458.9 44.8,444.9 47.2,431.2 49.6,417.7 51.9,404.6 54.3,391.7 56.6,379.0 59.0,366.6 61.3,354.6 63.7,342.7 66.0,331.2 68.4,319.9 70.8,308.9 73.1,298.2 75.5,287.7 77.8,277.5 80.2,267.6 82.5,257.9 84.9,248.5 87.2,239.4 89.6,230.6 92.0,222.0 94.3,213.7 96.7,205.7 99.0,198.0 101.4,190.5 103.7,183.3 106.1,176.3 108.4,169.7 110.8,163.3 113.2,157.1 115.5,151.3 117.9,145.7 120.2,140.4 122.6,135.4 124.9,130.6 127.3,126.1 129.6,121.9 132.0,117.9 134.4,114.2 136.7,110.8 139.1,107.7 141.4,104.8 143.8,102.2 146.1,99.9 148.5,97.9 150.8,96.1 153.2,94.6 155.6,93.3 157.9,92.4 160.3,91.7 162.6,91.2 165.0,91.1 167.3,91.2 169.7,91.6 172.0,92.3 174.4,93.2 176.8,94.4 179.1,95.9 181.5,97.6 183.8,99.6 186.2,101.9 188.5,104.5 190.9,107.3 193.2,110.4 195.6,113.8 198.0,117.4 200.3,121.4 202.7,125.6 205.0,130.0 207.4,134.8 209.7,139.8 212.1,145.0 214.4,150.6 216.8,156.4 219.2,162.5 221.5,168.8 223.9,175.5 226.2,182.4 228.6,189.6 230.9,197.0 233.3,204.7 235.6,212.7 238.0,221.0\"/></g><line x1=\"165.1\" y1=\"88.1\" x2=\"165.1\" y2=\"94.1\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><text x=\"165.1\" y=\"106.1\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">2</text><text x=\"100.0\" y=\"224.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#24578a\" font-weight=\"500\" font-style=\"italic\">y = ax² + bx + c</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex2-m09",
      "type": "mc",
      "topic": "ex02",
      "unit": 11,
      "subtopic": "compound-inequalities",
      "difficulty": 2,
      "code": "EX2-Q09",
      "source": "S5 Term 1 Exam Practice 2 · Inequalities",
      "stem": {
       "text": "How many integers satisfy the compound inequality '$3(x+1) > 2x-1$ and $5x-7 \\le 3x+1$'?",
       "en": "How many integers satisfy the compound inequality '$3(x+1) > 2x-1$ and $5x-7 \\le 3x+1$'?",
       "zh": "有多少個整數滿足複合不等式「$3(x+1) > 2x-1$ 及 $5x-7 \\le 3x+1$」？"
      },
      "options": {
       "A": "$8$",
       "B": "$7$",
       "C": "$9$",
       "D": "$4$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 解兩條一元一次不等式",
          "en": "Step 1 · Solve both linear inequalities"
         },
         "math": "3x+3 > 2x-1\n\\Rightarrow x > -4\n2x \\le 8\n\\Rightarrow x \\le 4",
         "zh": "第一式得 $x > -4$，第二式得 $x \\le 4$。",
         "en": "The first gives $x > -4$ and the second gives $x \\le 4$."
        },
        {
         "title": {
          "zh": "第 2 步 · 取交集並點算整數個數",
          "en": "Step 2 · Count integers in the intersection"
         },
         "math": "-4 < x \\le 4\n\\Rightarrow x \\in \\{-3, -2, -1, 0, 1, 2, 3, 4\\}",
         "zh": "注意題目問「整數」（含負整數與 $0$），不包含 $-4$ 但包含 $4$，共 $4 - (-3) + 1 = 8$ 個。答案是 A。",
         "en": "The question asks for integers (including negatives and $0$), excluding $-4$ and including $4$, giving $8$ integers. The answer is A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "誤以為 $4$ 不在範圍內而少算了 $1$ 個。",
         "en": "Excluded the right endpoint $4$."
        },
        {
         "opt": "D",
         "zh": "只數了正整數 $\\{1,2,3,4\\}$ 而漏了 $0$ 與負整數。",
         "en": "Counted only positive integers $\\{1,2,3,4\\}$."
        }
       ],
       "tip": {
        "zh": "看清問的是「整數（integers）」還是「正整數（positive integers）」，並核對兩端是否帶等號。",
        "en": "Check carefully whether the question asks for all integers or only positive integers, and check each endpoint."
       }
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "ex2-m10",
      "type": "mc",
      "topic": "ex02",
      "unit": 15,
      "subtopic": "variations",
      "difficulty": 2,
      "code": "EX2-Q10",
      "source": "S5 Term 1 Exam Practice 2 · Variations",
      "stem": {
       "text": "$y$ is partly constant and partly varies directly as $x^2$. When $x=2$, $y=13$; when $x=3$, $y=23$. Find $y$ when $x=4$.",
       "en": "$y$ is partly constant and partly varies directly as $x^2$. When $x=2$, $y=13$; when $x=3$, $y=23$. Find $y$ when $x=4$.",
       "zh": "$y$ 的一部分為常數，另一部分隨 $x^2$ 正變。當 $x=2$ 時，$y=13$；當 $x=3$ 時，$y=23$。求當 $x=4$ 時 $y$ 的值。"
      },
      "options": {
       "A": "$33$",
       "B": "$37$",
       "C": "$41$",
       "D": "$52$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 設部分變方程並聯立求解",
          "en": "Step 1 · Set up and solve simultaneous equations"
         },
         "math": "y = a + bx^2\n\\begin{cases} a+4b=13 \\\\ a+9b=23 \\end{cases}\n\\Rightarrow 5b=10\n\\Rightarrow b=2,\\; a=5",
         "zh": "設 $y = a + bx^2$（$a, b$ 為非零常數），代入兩組數值相減得 $b=2, a=5$。",
         "en": "Let $y = a + bx^2$. Substituting the two pairs and subtracting gives $5b=10$, so $b=2$ and $a=5$."
        },
        {
         "title": {
          "zh": "第 2 步 · 代入 $x=4$ 求 $y$",
          "en": "Step 2 · Evaluate $y$ at $x=4$"
         },
         "math": "y = 5 + 2(4)^2 = 5 + 32 = 37",
         "zh": "因此 $y = 5 + 2(16) = 37$。答案是 B。",
         "en": "Hence $y = 5 + 2(16) = 37$. The answer is B."
        }
       ],
       "traps": [
        {
         "opt": "D",
         "zh": "誤當成純粹正變 $y=kx^2$（得 $\\frac{13}{4}\\times 16=52$）。",
         "en": "Treated it as pure direct variation $y=kx^2$."
        },
        {
         "opt": "A",
         "zh": "設成隨 $x$ 正變而忘記平方 $x^2$（線性推算得 $33$）。",
         "en": "Used linear variation $a+bx$ instead of $a+bx^2$."
        }
       ],
       "tip": {
        "zh": "部分變需要設兩個未知常數（$a + bx^2$），絕對不能設成單一變分 $kx^2$。",
        "en": "Partial variation requires two constants ($y = a + bx^2$), not a single constant $kx^2$."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "ex2-m11",
      "type": "mc",
      "topic": "ex02",
      "unit": 15,
      "subtopic": "variations",
      "difficulty": 3,
      "code": "EX2-Q11",
      "source": "S5 Term 1 Exam Practice 2 · Variations",
      "stem": {
       "text": "It is given that $y$ varies directly as $x$ and inversely as $z^2$. If $x$ is increased by $20\\%$ and $z$ is decreased by $20\\%$, find the percentage change in $y$.",
       "en": "It is given that $y$ varies directly as $x$ and inversely as $z^2$. If $x$ is increased by $20\\%$ and $z$ is decreased by $20\\%$, find the percentage change in $y$.",
       "zh": "已知 $y$ 隨 $x$ 正變且隨 $z^2$ 反變。若 $x$ 增加 $20\\%$ 而 $z$ 減少 $20\\%$，求 $y$ 的百分變化。"
      },
      "options": {
       "A": "$+40\\%$",
       "B": "$+50\\%$",
       "C": "$+87.5\\%$",
       "D": "$-23.2\\%$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 寫出新舊值之比",
          "en": "Step 1 · Express the ratio of new to old $y$"
         },
         "math": "y_{\\text{new}}\n= \\frac{k(1.2x)}{(0.8z)^2}\n= \\frac{1.2}{0.64}\\cdot\\frac{kx}{z^2}\n= 1.875y",
         "zh": "將 $x$ 換成 $1.2x$、$z$ 換成 $0.8z$，注意分母是 $(0.8z)^2 = 0.64z^2$。",
         "en": "Replace $x$ by $1.2x$ and $z$ by $0.8z$, noting that the denominator becomes $(0.8z)^2 = 0.64z^2$."
        },
        {
         "title": {
          "zh": "第 2 步 · 換算為百分變化",
          "en": "Step 2 · Convert to percentage change"
         },
         "math": "(1.875 - 1)\\times 100\\% = +87.5\\%",
         "zh": "新值是原值的 $1.875$ 倍，即增加 $87.5\\%$。答案是 C。",
         "en": "The new value is $1.875$ times the original, an increase of $87.5\\%$. The answer is C."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "分母忘記平方，直接算 $\\frac{1.2}{0.8}=1.5$（$+50\\%$）。",
         "en": "Forgot to square $0.8$ in the denominator."
        },
        {
         "opt": "D",
         "zh": "誤把 $z^2$ 放在分子算成 $1.2\\times 0.64 = 0.768$（$-23.2\\%$）。",
         "en": "Multiplied by $0.8^2$ instead of dividing by it."
        }
       ],
       "tip": {
        "zh": "百分變化題最忌把分母的平方忘掉；$(0.8)^2=0.64$ 後才除上分子 $1.2$。",
        "en": "Do not forget to square the scale factor in the denominator: $(0.8)^2 = 0.64$."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "ex2-m12",
      "type": "mc",
      "topic": "ex02",
      "unit": 14,
      "subtopic": "circle-properties",
      "difficulty": 2,
      "code": "EX2-Q12",
      "source": "S5 Term 1 Exam Practice 2 · Basic Properties of Circles",
      "stem": {
       "text": "In the figure, $O$ is the centre of the circle $ABCD$. If $\\angle BCD = 84^\\circ$ and $\\angle OAB = 52^\\circ$, then $\\angle AOD =$",
       "en": "In the figure, $O$ is the centre of the circle $ABCD$. If $\\angle BCD = 84^\\circ$ and $\\angle OAB = 52^\\circ$, then $\\angle AOD =$",
       "zh": "圖中 $O$ 為圓 $ABCD$ 的圓心。若 $\\angle BCD = 84^\\circ$ 及 $\\angle OAB = 52^\\circ$，則 $\\angle AOD =$"
      },
      "options": {
       "A": "$84^\\circ$.",
       "B": "$88^\\circ$.",
       "C": "$104^\\circ$.",
       "D": "$92^\\circ$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 圓內接四邊形對角互補",
          "en": "Step 1 · Opposite angles of a cyclic quadrilateral"
         },
         "math": "\\angle BAD\n= 180^\\circ - 84^\\circ\n= 96^\\circ\n\\Rightarrow \\angle OAD\n= 96^\\circ - 52^\\circ\n= 44^\\circ",
         "zh": "在圓內接四邊形 $ABCD$ 中，$\\angle BAD + 84^\\circ = 180^\\circ$，得 $\\angle BAD = 96^\\circ$，減去 $\\angle OAB$ 得 $\\angle OAD = 44^\\circ$。",
         "en": "In cyclic quad $ABCD$, $\\angle BAD = 180^\\circ - 84^\\circ = 96^\\circ$, so $\\angle OAD = 96^\\circ - 52^\\circ = 44^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 利用半徑等腰 $\\triangle OAD$",
          "en": "Step 2 · Use isosceles $\\triangle OAD$"
         },
         "math": "\\angle ODA = \\angle OAD = 44^\\circ\n\\Rightarrow \\angle AOD\n= 180^\\circ - 44^\\circ - 44^\\circ\n= 92^\\circ",
         "zh": "因 $OA=OD$（半徑），$\\angle ODA = 44^\\circ$，故 $\\angle AOD = 180^\\circ - 88^\\circ = 92^\\circ$。答案是 D。",
         "en": "Since $OA=OD$ (radii), $\\angle ODA = 44^\\circ$, giving $\\angle AOD = 180^\\circ - 88^\\circ = 92^\\circ$. The answer is D."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "求出兩底角之和 $88^\\circ$ 後誤當作 $\\angle AOD$。",
         "en": "Confused $2\\times 44^\\circ = 88^\\circ$ with $\\angle AOD$."
        },
        {
         "opt": "C",
         "zh": "誤把 $\\angle OAB=52^\\circ$ 直接乘 $2$。",
         "en": "Doubled $52^\\circ$ directly."
        }
       ],
       "tip": {
        "zh": "用圓內接四邊形對角互補求出 $\\angle BAD$ 後，減去 $\\angle OAB$ 便進入半徑等腰三角形 $\\triangle OAD$。",
        "en": "Find $\\angle BAD$ via opposite angles of the cyclic quad, subtract $\\angle OAB$, then use isosceles $\\triangle OAD$."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true
         },
         "A": {
          "at": 162.567331
         },
         "D": {
          "at": 70.567331
         },
         "B": {
          "at": 238.567331
         },
         "C": {
          "at": 319.567331
         }
        },
        "segments": [
         [
          "A",
          "B"
         ],
         [
          "B",
          "C"
         ],
         [
          "C",
          "D"
         ],
         [
          "D",
          "A"
         ],
         [
          "O",
          "A"
         ],
         [
          "O",
          "D"
         ]
        ],
        "intro": {
         "zh": "圓心為 $O$，圓內接四邊形 $ABCD$ 中 $\\angle BCD = 84^\\circ$ 及 $\\angle OAB = 52^\\circ$，求 $\\angle AOD$。",
         "en": "In circle $ABCD$ with centre $O$, $\\angle BCD = 84^\\circ$ and $\\angle OAB = 52^\\circ$. Find $\\angle AOD$."
        },
        "givens": {
         "arcs": [
          [
           "C",
           "D",
           "B",
           "84°",
           "given",
           28
          ],
          [
           "A",
           "O",
           "B",
           "52°",
           "given",
           32
          ]
         ]
        },
        "goal": [
         [
          "O",
          "A",
          "D",
          "?",
          "goal",
          28
         ]
        ],
        "steps": [
         {
          "zh": "由圓內接四邊形對角互補求 $\\angle BAD = 96^\\circ$，再減去 $\\angle OAB = 52^\\circ$ 得 $\\angle OAD = 44^\\circ$。",
          "en": "Opposite angles of cyclic quad $ABCD$ give $\\angle BAD = 96^\\circ$, so $\\angle OAD = 96^\\circ - 52^\\circ = 44^\\circ$.",
          "mathLines": [
           "\\angle BAD = 180^\\circ - 84^\\circ = 96^\\circ",
           "\\angle OAD = 96^\\circ - 52^\\circ = 44^\\circ"
          ],
          "ref": "(opp. ∠s, cyclic quad.)",
          "polygons": [
           [
            "A",
            "B",
            "C",
            "D"
           ]
          ],
          "arcs": [
           [
            "A",
            "O",
            "D",
            "44°",
            "claim",
            28
           ]
          ]
         },
         {
          "zh": "因 $OA = OD$（半徑）得 $\\angle ODA = 44^\\circ$，故 $\\angle AOD = 180^\\circ - 44^\\circ - 44^\\circ = 92^\\circ$。",
          "en": "Since $OA = OD$ (radii), $\\angle ODA = 44^\\circ$, giving $\\angle AOD = 92^\\circ$.",
          "mathLines": [
           "\\angle ODA = 44^\\circ",
           "\\angle AOD = 180^\\circ - 88^\\circ = 92^\\circ"
          ],
          "ref": "(base ∠s, isos. △; ∠ sum of △)",
          "radii": [
           "A",
           "D"
          ],
          "polygons": [
           [
            "O",
            "A",
            "D"
           ]
          ],
          "arcs": [
           [
            "D",
            "O",
            "A",
            "44°",
            "accent",
            28
           ],
           [
            "O",
            "A",
            "D",
            "92°",
            "claim",
            28
           ]
          ],
          "final": true,
          "answer": "∠AOD = 92° (D)"
         }
        ],
        "cx": 210.0,
        "cy": 204.0,
        "r": 162.0,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "D",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"130.0\" r=\"82.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"49.2\" y1=\"115.8\" x2=\"96.6\" y2=\"204.9\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"96.6\" y1=\"204.9\" x2=\"168.5\" y2=\"202.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"168.5\" y1=\"202.4\" x2=\"147.0\" y2=\"49.8\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"147.0\" y1=\"49.8\" x2=\"49.2\" y2=\"115.8\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"130.0\" x2=\"49.2\" y2=\"115.8\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"130.0\" x2=\"147.0\" y2=\"49.8\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 152.5,203.0 A 16.0,16.0 0 0 1 166.3,186.6\"/><text x=\"147.0\" y=\"188.4\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">84°</text><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 66.0,118.7 A 17.0,17.0 0 0 1 57.2,130.8\"/><text x=\"73.5\" y=\"137.4\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">52°</text><circle cx=\"130.0\" cy=\"130.0\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"130.0\" y=\"144.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"49.2\" cy=\"115.8\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"36.4\" y=\"117.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"96.6\" cy=\"204.9\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"91.4\" y=\"220.8\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"168.5\" cy=\"202.4\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"174.6\" y=\"217.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"147.0\" cy=\"49.8\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"149.8\" y=\"41.1\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     }
    ],
    [
     {
      "id": "ex2-m13",
      "type": "mc",
      "topic": "ex02",
      "unit": 14,
      "subtopic": "circle-properties",
      "difficulty": 3,
      "code": "EX2-Q13",
      "source": "S5 Term 1 Exam Practice 2 · Basic Properties of Circles",
      "stem": {
       "text": "In the figure, $PQRS$ is a rhombus. $R$ is the centre of the circle $QST$ and $PST$ is a straight line. $QT$ and $RS$ intersect at $U$. If $\\angle PSR = 114^\\circ$, then $\\angle SUT =$",
       "en": "In the figure, $PQRS$ is a rhombus. $R$ is the centre of the circle $QST$ and $PST$ is a straight line. $QT$ and $RS$ intersect at $U$. If $\\angle PSR = 114^\\circ$, then $\\angle SUT =$",
       "zh": "圖中 $PQRS$ 為一菱形。$R$ 為圓 $QST$ 的圓心，且 $PST$ 為一直線。$QT$ 與 $RS$ 相交於 $U$。若 $\\angle PSR = 114^\\circ$，則 $\\angle SUT =$"
      },
      "options": {
       "A": "$57^\\circ$.",
       "B": "$66^\\circ$.",
       "C": "$81^\\circ$.",
       "D": "$99^\\circ$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 利用菱形鄰角互補及半徑等腰 $\\triangle RST$",
          "en": "Step 1 · Use rhombus angles and isosceles $\\triangle RST$"
         },
         "math": "\\angle QRS\n= 180^\\circ - 114^\\circ\n= 66^\\circ\n\\angle RST\n= 180^\\circ - 114^\\circ\n= 66^\\circ\n\\Rightarrow \\angle SRT\n= 180^\\circ - 2(66^\\circ)\n= 48^\\circ",
         "zh": "在菱形 $PQRS$ 中，同旁內角互補得 $\\angle QRS = 66^\\circ$，而鄰角 $\\angle RST = 66^\\circ$。因 $RS=RT$，故 $\\angle SRT = 48^\\circ$。",
         "en": "In rhombus $PQRS$, $\\angle QRS = 180^\\circ - 114^\\circ = 66^\\circ$ and $\\angle RST = 66^\\circ$. Since $RS=RT$, $\\angle SRT = 48^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 利用半徑等腰 $\\triangle RQT$ 求 $\\angle RQT$",
          "en": "Step 2 · Find $\\angle RQT$ in isosceles $\\triangle RQT$"
         },
         "math": "\\angle QRT\n= 66^\\circ + 48^\\circ\n= 114^\\circ\n\\Rightarrow \\angle RQT\n= \\frac{180^\\circ - 114^\\circ}{2}\n= 33^\\circ",
         "zh": "由於 $RQ=RT$（半徑），故 $\\angle RQT = \\frac{180^\\circ - 114^\\circ}{2} = 33^\\circ$。",
         "en": "Since $RQ=RT$ (radii), $\\angle RQT = \\frac{180^\\circ - 114^\\circ}{2} = 33^\\circ$."
        },
        {
         "title": {
          "zh": "第 3 步 · 求 $\\angle SUT$",
          "en": "Step 3 · Find $\\angle SUT$"
         },
         "math": "\\angle SUT\n= \\angle QUR\n= 180^\\circ - 66^\\circ - 33^\\circ\n= 81^\\circ",
         "zh": "在 $\\triangle RQU$ 中得 $\\angle QUR = 81^\\circ$，由對頂角得 $\\angle SUT = 81^\\circ$。答案是 C。",
         "en": "In $\\triangle RQU$, $\\angle QUR = 81^\\circ$, so vertically opposite $\\angle SUT = 81^\\circ$. The answer is C."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "算出 $\\angle RST=66^\\circ$ 後誤以為等於 $\\angle SUT$。",
         "en": "Confused $\\angle RST=66^\\circ$ with $\\angle SUT$."
        },
        {
         "opt": "D",
         "zh": "誤求成補角 $180^\\circ - 81^\\circ = 99^\\circ$。",
         "en": "Found the supplementary angle $99^\\circ$ instead."
        }
       ],
       "tip": {
        "zh": "圓心在 $R$ 上且菱形四邊等長，意味著 $RQ=RS=RT$ 都是圓半徑，連續使用等腰三角形即可。",
        "en": "Since $R$ is the centre and $PQRS$ is a rhombus, $RQ=RS=RT$ are all radii."
       },
       "anim": {
        "points": {
         "R": {
          "centre": true
         },
         "S": {
          "at": 358.819923
         },
         "Q": {
          "at": 292.819923
         },
         "P": {
          "at": 325.819923,
          "r": 1.677341
         },
         "T": {
          "at": 46.819923
         },
         "U": {
          "at": 358.819923,
          "r": 0.551428
         }
        },
        "segments": [
         [
          "P",
          "Q"
         ],
         [
          "Q",
          "R"
         ],
         [
          "R",
          "S"
         ],
         [
          "P",
          "T"
         ],
         [
          "Q",
          "T"
         ]
        ],
        "intro": {
         "zh": "$PQRS$ 為菱形，$R$ 為圓 $QST$ 的圓心且 $PST$ 成一直線，已知 $\\angle PSR = 114^\\circ$，求 $\\angle SUT$。",
         "en": "$PQRS$ is a rhombus, $R$ is the centre of circle $QST$, $PST$ is a straight line, and $\\angle PSR = 114^\\circ$. Find $\\angle SUT$."
        },
        "givens": {
         "ticks": [
          [
           "P",
           "Q",
           1
          ],
          [
           "Q",
           "R",
           1
          ],
          [
           "R",
           "S",
           1
          ],
          [
           "P",
           "S",
           1
          ]
         ],
         "arcs": [
          [
           "S",
           "P",
           "R",
           "114°",
           "given",
           24
          ]
         ]
        },
        "goal": [
         [
          "U",
          "S",
          "T",
          "?",
          "goal",
          26
         ]
        ],
        "steps": [
         {
          "zh": "由菱形性質得 $\\angle QRS = 66^\\circ$ 及鄰角 $\\angle RST = 66^\\circ$；又因 $RS = RT$（半徑），求得 $\\angle SRT = 48^\\circ$。",
          "en": "In rhombus $PQRS$, $\\angle QRS = 66^\\circ$ and $\\angle RST = 66^\\circ$. With radii $RS = RT$, $\\angle SRT = 48^\\circ$.",
          "mathLines": [
           "\\angle QRS = \\angle RST = 66^\\circ",
           "\\angle SRT = 180^\\circ - 2(66^\\circ) = 48^\\circ"
          ],
          "ref": "(rhombus properties; base ∠s, isos. △)",
          "lines": [
           [
            "R",
            "T",
            "radii"
           ]
          ],
          "ticks": [
           [
            "R",
            "S",
            1
           ],
           [
            "R",
            "T",
            1
           ]
          ],
          "arcs": [
           [
            "R",
            "Q",
            "S",
            "66°",
            "accent",
            24
           ],
           [
            "S",
            "R",
            "T",
            "66°",
            "accent",
            26
           ],
           [
            "R",
            "S",
            "T",
            "48°",
            "claim",
            28
           ]
          ]
         },
         {
          "zh": "合併得 $\\angle QRT = 114^\\circ$，因 $RQ = RT$（半徑），故 $\\angle RQT = 33^\\circ$。",
          "en": "Thus $\\angle QRT = 114^\\circ$; since $RQ = RT$ (radii), $\\angle RQT = 33^\\circ$.",
          "mathLines": [
           "\\angle QRT = 66^\\circ + 48^\\circ = 114^\\circ",
           "\\angle RQT = \\frac{180^\\circ - 114^\\circ}{2} = 33^\\circ"
          ],
          "ref": "(base ∠s, isos. △)",
          "polygons": [
           [
            "R",
            "Q",
            "T"
           ]
          ],
          "arcs": [
           [
            "Q",
            "R",
            "T",
            "33°",
            "claim",
            30
           ]
          ]
         },
         {
          "zh": "在 $\\triangle RQU$ 求得 $\\angle QUR = 81^\\circ$，由對頂角相等得 $\\angle SUT = 81^\\circ$。",
          "en": "In $\\triangle RQU$, $\\angle QUR = 81^\\circ$, so vertically opposite angle $\\angle SUT = 81^\\circ$.",
          "mathLines": [
           "\\angle SUT = \\angle QUR = 180^\\circ - 66^\\circ - 33^\\circ = 81^\\circ"
          ],
          "ref": "(∠ sum of △; vert. opp. ∠s)",
          "polygons": [
           [
            "R",
            "Q",
            "U"
           ]
          ],
          "arcs": [
           [
            "U",
            "S",
            "T",
            "81°",
            "claim",
            26
           ]
          ],
          "final": true,
          "answer": "∠SUT = 81° (C)"
         }
        ],
        "cx": 182.726,
        "cy": 204.0,
        "r": 140.726,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "C",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"102.0\" cy=\"128.0\" r=\"68.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"197.7\" y1=\"190.1\" x2=\"129.7\" y2=\"190.1\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"129.7\" y1=\"190.1\" x2=\"102.0\" y2=\"128.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"102.0\" y1=\"128.0\" x2=\"170.0\" y2=\"128.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"197.7\" y1=\"190.1\" x2=\"147.5\" y2=\"77.5\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"129.7\" y1=\"190.1\" x2=\"147.5\" y2=\"77.5\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 141.7,114.2 A 14.0,14.0 0 0 1 153.5,128.0\"/><circle cx=\"197.7\" cy=\"190.1\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"207.7\" y=\"200.1\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text><circle cx=\"129.7\" cy=\"190.1\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"119.7\" y=\"202.1\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">Q</text><circle cx=\"102.0\" cy=\"128.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"90.0\" y=\"131.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">R</text><circle cx=\"170.0\" cy=\"128.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"182.0\" y=\"124.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">S</text><circle cx=\"147.5\" cy=\"77.5\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"153.5\" y=\"66.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">T</text><circle cx=\"139.5\" cy=\"128.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"128.5\" y=\"118.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">U</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex2-m14",
      "type": "mc",
      "topic": "ex02",
      "unit": 14,
      "subtopic": "circle-properties",
      "difficulty": 2,
      "code": "EX2-Q14",
      "source": "S5 Term 1 Exam Practice 2 · Basic Properties of Circles",
      "stem": {
       "text": "In the figure, $O$ is the centre of the circle and $OM \\perp PQ$. If $PQ = 16\\text{ cm}$ and $OM = 6\\text{ cm}$, find the diameter of the circle.",
       "en": "In the figure, $O$ is the centre of the circle and $OM \\perp PQ$. If $PQ = 16\\text{ cm}$ and $OM = 6\\text{ cm}$, find the diameter of the circle.",
       "zh": "圖中 $O$ 為圓心，且 $OM \\perp PQ$。若 $PQ = 16\\text{ cm}$ 及 $OM = 6\\text{ cm}$，求該圓的直徑。"
      },
      "options": {
       "A": "$20\\text{ cm}$",
       "B": "$10\\text{ cm}$",
       "C": "$12\\text{ cm}$",
       "D": "$32\\text{ cm}$"
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 圓心至弦垂線平分弦",
          "en": "Step 1 · Perpendicular from centre bisects chord"
         },
         "math": "MQ = \\frac{16}{2} = 8\\text{ cm}",
         "zh": "因 $OM \\perp PQ$，圓心至弦的垂線平分弦，故 $MQ = 8\\text{ cm}$。",
         "en": "Since $OM \\perp PQ$, the perpendicular from the centre bisects the chord, so $MQ = 8\\text{ cm}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 求半徑並乘 $2$ 得直徑",
          "en": "Step 2 · Find radius and multiply by 2"
         },
         "math": "OQ = \\sqrt{8^2 + 6^2} = 10\\text{ cm}\n\\Rightarrow \\text{Diameter}\n= 2\\times 10\n= 20\\text{ cm}",
         "zh": "由畢氏定理求得半徑 $OQ = 10\\text{ cm}$，題目求直徑故乘以 $2$ 得 $20\\text{ cm}$。答案是 A。",
         "en": "By Pythagoras' theorem, radius $OQ = 10\\text{ cm}$, so the diameter is $20\\text{ cm}$. The answer is A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "算出半徑 $10\\text{ cm}$ 後忘記乘以 $2$。",
         "en": "Found the radius $10\\text{ cm}$ instead of the diameter."
        },
        {
         "opt": "D",
         "zh": "未把弦長 $PQ=16$ 除以 $2$ 就套入計算。",
         "en": "Forgot to halve $PQ=16\\text{ cm}$."
        }
       ],
       "tip": {
        "zh": "算出半徑 $10\\text{ cm}$ 後要看清題目最後問「半徑」還是「直徑」。",
        "en": "Double-check whether the question asks for the radius or the diameter after finding $OQ=10\\text{ cm}$."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true
         },
         "P": {
          "at": 218.545878
         },
         "Q": {
          "at": 324.806083
         },
         "M": {
          "at": 271.675981,
          "r": 0.6
         }
        },
        "segments": [
         [
          "P",
          "Q"
         ],
         [
          "O",
          "M"
         ],
         [
          "O",
          "Q"
         ]
        ],
        "intro": {
         "zh": "圓心為 $O$ 且 $OM \\perp PQ$，已知弦 $PQ = 16\\text{ cm}$ 及弦心距 $OM = 6\\text{ cm}$，求直徑。",
         "en": "$O$ is the centre and $OM \\perp PQ$. Given $PQ = 16\\text{ cm}$ and $OM = 6\\text{ cm}$, find the diameter."
        },
        "givens": {
         "arcs": [
          [
           "M",
           "O",
           "Q",
           "90°",
           "given",
           16
          ]
         ],
         "segmentLabels": [
          {
           "id": "om",
           "between": [
            "O",
            "M"
           ],
           "text": "6",
           "dx": -12.0,
           "dy": 0.4
          }
         ]
        },
        "steps": [
         {
          "zh": "由圓心至弦的垂線平分弦，故 $MQ = \\frac{16}{2} = 8\\text{ cm}$。",
          "en": "The perpendicular from the centre bisects the chord, so $MQ = 8\\text{ cm}$.",
          "mathLines": [
           "MQ = \\frac{16}{2} = 8\\text{ cm}"
          ],
          "ref": "(line from centre ⊥ chord bisects chord)",
          "ticks": [
           [
            "P",
            "M",
            1
           ],
           [
            "M",
            "Q",
            1
           ]
          ],
          "segmentLabels": [
           {
            "id": "mq",
            "between": [
             "M",
             "Q"
            ],
            "text": "8",
            "dx": 0.4,
            "dy": 15.0
           }
          ]
         },
         {
          "zh": "在直角 $\\triangle OMQ$ 用畢氏定理求得半徑 $OQ = 10\\text{ cm}$，故直徑 $= 20\\text{ cm}$。",
          "en": "Pythagoras in $\\triangle OMQ$ gives radius $OQ = 10\\text{ cm}$, so diameter $= 20\\text{ cm}$.",
          "mathLines": [
           "OQ = \\sqrt{8^2 + 6^2} = 10\\text{ cm}",
           "\\text{Diameter} = 2\\times 10 = 20\\text{ cm}"
          ],
          "ref": "(Pyth. theorem)",
          "polygons": [
           [
            "O",
            "M",
            "Q"
           ]
          ],
          "segmentLabels": [
           {
            "id": "oq",
            "between": [
             "O",
             "Q"
            ],
            "text": "10",
            "dx": 12.1,
            "dy": 1.6
           }
          ],
          "final": true,
          "answer": "Diameter = 20 cm (A)"
         }
        ],
        "cx": 210.0,
        "cy": 204.0,
        "r": 162.0,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "A",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"130.0\" r=\"82.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"64.5\" y1=\"179.3\" x2=\"195.5\" y2=\"179.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"130.0\" x2=\"130.0\" y2=\"179.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"130.0\" x2=\"195.5\" y2=\"179.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.15\" points=\"130.0,170.3 139.0,170.3 139.0,179.3\"/><circle cx=\"130.0\" cy=\"130.0\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"120.0\" y=\"120.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"64.5\" cy=\"179.3\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"54.1\" y=\"191.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text><circle cx=\"195.5\" cy=\"179.3\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"205.9\" y=\"191.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">Q</text><circle cx=\"130.0\" cy=\"179.3\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"130.0\" y=\"193.3\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">M</text><text x=\"112.0\" y=\"158.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#24578a\" font-weight=\"600\">6 cm</text><text x=\"174.0\" y=\"150.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#24578a\" font-weight=\"600\">r</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex2-m15",
      "type": "mc",
      "topic": "ex02",
      "unit": 14,
      "subtopic": "circle-properties",
      "difficulty": 3,
      "code": "EX2-Q15",
      "source": "S5 Term 1 Exam Practice 2 · Basic Properties of Circles",
      "stem": {
       "text": "In the figure, $ABCDE$ is a circle. It is given that $AB // ED$. $AD$ and $BE$ intersect at the point $F$. If $\\angle BCD = 138^\\circ$, then $\\angle DFE =$",
       "en": "In the figure, $ABCDE$ is a circle. It is given that $AB // ED$. $AD$ and $BE$ intersect at the point $F$. If $\\angle BCD = 138^\\circ$, then $\\angle DFE =$",
       "zh": "圖中 $ABCDE$ 為一圓。已知 $AB // ED$。$AD$ 與 $BE$ 相交於點 $F$。若 $\\angle BCD = 138^\\circ$，則 $\\angle DFE =$"
      },
      "options": {
       "A": "$84^\\circ$.",
       "B": "$96^\\circ$.",
       "C": "$102^\\circ$.",
       "D": "$108^\\circ$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 圓內接四邊形 $BCDE$ 與同弓形內的圓周角",
          "en": "Step 1 · Cyclic quad $BCDE$ and angles in the same segment"
         },
         "math": "\\angle BED\n= 180^\\circ - 138^\\circ\n= 42^\\circ\n\\angle BAD = \\angle BED = 42^\\circ",
         "zh": "由圓內接四邊形對角互補得 $\\angle BED = 42^\\circ$；又由同弓形內的圓周角得 $\\angle BAD = \\angle BED = 42^\\circ$。",
         "en": "Opposite angles of cyclic quad $BCDE$ give $\\angle BED = 42^\\circ$, and angles in the same segment give $\\angle BAD = \\angle BED = 42^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 平行線內錯角及 $\\triangle DFE$ 內角和",
          "en": "Step 2 · Alternate angles and angle sum of $\\triangle DFE$"
         },
         "math": "\\angle ADE = \\angle BAD = 42^\\circ\n\\angle DFE\n= 180^\\circ - 42^\\circ - 42^\\circ\n= 96^\\circ",
         "zh": "由 $AB // ED$ 的內錯角得 $\\angle ADE = 42^\\circ$，故 $\\angle DFE = 180^\\circ - 42^\\circ - 42^\\circ = 96^\\circ$。答案是 B。",
         "en": "Alternate angles ($AB // ED$) give $\\angle ADE = 42^\\circ$, so $\\angle DFE = 180^\\circ - 42^\\circ - 42^\\circ = 96^\\circ$. The answer is B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤求成鄰角 $\\angle AFE = 84^\\circ$。",
         "en": "Found the adjacent angle $\\angle AFE = 84^\\circ$ instead of $\\angle DFE$."
        },
        {
         "opt": "C",
         "zh": "在平行線轉角或等腰減算時出現角度誤差。",
         "en": "Made an arithmetic slip when transferring the alternate angle."
        }
       ],
       "tip": {
        "zh": "先用圓內接四邊形 $BCDE$ 求出 $\\angle BED$，再利用同弓形內的圓周角與平行線內錯角把兩個 $42^\\circ$ 集中到 $\\triangle DFE$。",
        "en": "Find $\\angle BED$ from cyclic quad $BCDE$, then transfer it via angles in the same segment and parallel lines into $\\triangle DFE$."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true,
          "hidden": true
         },
         "A": {
          "at": 148.578914
         },
         "B": {
          "at": 32.578914
         },
         "C": {
          "at": 345.578914
         },
         "D": {
          "at": 308.578914
         },
         "E": {
          "at": 232.578914
         },
         "F": {
          "at": 270.578914,
          "r": 0.233667
         }
        },
        "segments": [
         [
          "A",
          "B"
         ],
         [
          "B",
          "C"
         ],
         [
          "C",
          "D"
         ],
         [
          "E",
          "D"
         ],
         [
          "A",
          "D"
         ],
         [
          "B",
          "E"
         ]
        ],
        "intro": {
         "zh": "圓 $ABCDE$ 中 $AB // ED$，$AD$ 與 $BE$ 交於 $F$，已知 $\\angle BCD = 138^\\circ$，求 $\\angle DFE$。",
         "en": "In circle $ABCDE$, $AB // ED$, $AD$ and $BE$ intersect at $F$, and $\\angle BCD = 138^\\circ$. Find $\\angle DFE$."
        },
        "givens": {
         "parallel": [
          [
           "A",
           "B"
          ],
          [
           "E",
           "D"
          ]
         ],
         "arcs": [
          [
           "C",
           "B",
           "D",
           "138°",
           "given",
           24
          ]
         ]
        },
        "goal": [
         [
          "F",
          "D",
          "E",
          "?",
          "goal",
          26
         ]
        ],
        "steps": [
         {
          "zh": "在圓內接四邊形 $BCDE$ 求 $\\angle BED = 42^\\circ$，再由同弓形圓周角得 $\\angle BAD = 42^\\circ$。",
          "en": "In cyclic quad $BCDE$, $\\angle BED = 180^\\circ - 138^\\circ = 42^\\circ$; same segment gives $\\angle BAD = 42^\\circ$.",
          "mathLines": [
           "\\angle BED = 180^\\circ - 138^\\circ = 42^\\circ",
           "\\angle BAD = \\angle BED = 42^\\circ"
          ],
          "ref": "(opp. ∠s, cyclic quad.; ∠s in the same segment)",
          "polygons": [
           [
            "B",
            "C",
            "D",
            "E"
           ]
          ],
          "arcs": [
           [
            "E",
            "B",
            "D",
            "42°",
            "claim",
            28
           ],
           [
            "A",
            "B",
            "D",
            "42°",
            "accent",
            28
           ]
          ]
         },
         {
          "zh": "由 $AB // ED$ 得內錯角 $\\angle ADE = 42^\\circ$，最後於 $\\triangle DFE$ 求得 $\\angle DFE = 96^\\circ$。",
          "en": "Alternate angles ($AB // ED$) give $\\angle ADE = 42^\\circ$, so $\\angle DFE = 180^\\circ - 42^\\circ - 42^\\circ = 96^\\circ$.",
          "mathLines": [
           "\\angle ADE = 42^\\circ",
           "\\angle DFE = 180^\\circ - 42^\\circ - 42^\\circ = 96^\\circ"
          ],
          "ref": "(alt. ∠s, AB // ED; ∠ sum of △)",
          "polygons": [
           [
            "D",
            "F",
            "E"
           ]
          ],
          "arcs": [
           [
            "D",
            "A",
            "E",
            "42°",
            "accent",
            26
           ],
           [
            "F",
            "D",
            "E",
            "96°",
            "claim",
            26
           ]
          ],
          "final": true,
          "answer": "∠DFE = 96° (B)"
         }
        ],
        "cx": 210.0,
        "cy": 204.0,
        "r": 162.0,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "B",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"130.0\" r=\"82.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"60.5\" y1=\"86.5\" x2=\"199.5\" y2=\"86.5\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"199.5\" y1=\"86.5\" x2=\"209.2\" y2=\"151.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"209.2\" y1=\"151.2\" x2=\"180.5\" y2=\"194.6\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"180.5\" y1=\"194.6\" x2=\"79.5\" y2=\"194.6\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"60.5\" y1=\"86.5\" x2=\"180.5\" y2=\"194.6\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"199.5\" y1=\"86.5\" x2=\"79.5\" y2=\"194.6\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 201.5,162.9 A 14.0,14.0 0 0 1 207.1,137.4\"/><text x=\"181.9\" y=\"149.2\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">138°</text><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 140.4,158.5 A 14.0,14.0 0 0 1 119.6,158.5\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.25\" points=\"127.0,83.0 133.0,86.5 127.0,90.0\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.25\" points=\"127.0,191.1 133.0,194.6 127.0,198.1\"/><circle cx=\"60.5\" cy=\"86.5\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"49.4\" y=\"83.7\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"199.5\" cy=\"86.5\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"210.6\" y=\"83.7\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"209.2\" cy=\"151.2\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"222.2\" y=\"154.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"180.5\" cy=\"194.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"191.5\" y=\"204.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"79.5\" cy=\"194.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"71.5\" y=\"208.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text><circle cx=\"130.0\" cy=\"149.2\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"130.0\" y=\"138.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">F</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     }
    ],
    [
     {
      "id": "ex2-m16",
      "type": "mc",
      "topic": "ex02",
      "unit": 14,
      "subtopic": "circle-properties",
      "difficulty": 3,
      "code": "EX2-Q16",
      "source": "S5 Term 1 Exam Practice 2 · Basic Properties of Circles",
      "stem": {
       "text": "In the figure, $O$ is the centre of the circle $ABCDEF$. $\\triangle PQR$ intersects the circle at $A, B, C, D, E$ and $F$. If $\\angle QPR = 42^\\circ$ and $AB = CD = EF$, then $\\angle QOR =$",
       "en": "In the figure, $O$ is the centre of the circle $ABCDEF$. $\\triangle PQR$ intersects the circle at $A, B, C, D, E$ and $F$. If $\\angle QPR = 42^\\circ$ and $AB = CD = EF$, then $\\angle QOR =$",
       "zh": "圖中 $O$ 為圓 $ABCDEF$ 的圓心。$\\triangle PQR$ 與該圓相交於 $A, B, C, D, E$ 及 $F$。若 $\\angle QPR = 42^\\circ$ 及 $AB = CD = EF$，則 $\\angle QOR =$"
      },
      "options": {
       "A": "$42^\\circ$.",
       "B": "$84^\\circ$.",
       "C": "$138^\\circ$.",
       "D": "$111^\\circ$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 等弦距圓心等距推出角平分線",
          "en": "Step 1 · Equal chords imply $O$ is the incentre"
         },
         "math": "AB = CD = EF\n\\Rightarrow O \\text{ is equidistant from } PQ, QR, RP\n\\Rightarrow OQ, OR \\text{ bisect } \\angle PQR, \\angle PRQ",
         "zh": "等弦與圓心的距離相等，故 $O$ 到三邊距離相等，即 $O$ 為 $\\triangle PQR$ 的內心，因此 $OQ$ 與 $OR$ 分別平分 $\\angle PQR$ 及 $\\angle PRQ$。",
         "en": "Equal chords are equidistant from $O$, so $O$ is the incentre of $\\triangle PQR$, meaning $OQ$ and $OR$ bisect $\\angle PQR$ and $\\angle PRQ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 求 $\\angle QOR$",
          "en": "Step 2 · Compute $\\angle QOR$"
         },
         "math": "\\angle OQR + \\angle ORQ\n= \\frac{180^\\circ - 42^\\circ}{2}\n= 69^\\circ\n\\Rightarrow \\angle QOR\n= 180^\\circ - 69^\\circ\n= 111^\\circ",
         "zh": "在 $\\triangle PQR$ 中 $\\angle PQR+\\angle PRQ = 138^\\circ$，取一半得 $\\angle OQR+\\angle ORQ=69^\\circ$，故 $\\angle QOR = 180^\\circ - 69^\\circ = 111^\\circ$。答案是 D。",
         "en": "In $\\triangle PQR$, $\\angle PQR+\\angle PRQ = 138^\\circ$, so $\\angle OQR+\\angle ORQ=69^\\circ$, giving $\\angle QOR = 180^\\circ - 69^\\circ = 111^\\circ$. The answer is D."
        }
       ],
       "traps": [
        {
         "opt": "C",
         "zh": "忘了取角平分線的一半，直接算出 $180^\\circ - 42^\\circ = 138^\\circ$。",
         "en": "Forgot to halve $\\angle PQR + \\angle PRQ$, getting $138^\\circ$."
        },
        {
         "opt": "B",
         "zh": "誤當成圓心角為圓周角兩倍，算成 $2\\times 42^\\circ=84^\\circ$。",
         "en": "Mistakenly doubled $42^\\circ$ to $84^\\circ$."
        }
       ],
       "tip": {
        "zh": "「三條弦相等」在圓與三角形綜合題中是標準信號：代表圓心 $O$ 是內心，立刻用 $90^\\circ + \\frac{1}{2}\\angle P$。",
        "en": "Equal chords on all three sides mean $O$ is the incentre of $\\triangle PQR$, giving $\\angle QOR = 90^\\circ + \\frac{1}{2}\\angle P$."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true
         },
         "P": {
          "at": 96.332207,
          "r": 2.009108
         },
         "Q": {
          "at": 328.832207,
          "r": 1.377994
         },
         "R": {
          "at": 217.832207,
          "r": 1.182729
         },
         "A": {
          "at": 71.277727
         },
         "B": {
          "at": 343.386687
         },
         "C": {
          "at": 314.277727
         },
         "D": {
          "at": 226.386687
         },
         "E": {
          "at": 209.277727
         },
         "F": {
          "at": 121.386687
         }
        },
        "segments": [
         [
          "P",
          "Q"
         ],
         [
          "Q",
          "R"
         ],
         [
          "R",
          "P"
         ]
        ],
        "intro": {
         "zh": "$O$ 為圓心且 $\\triangle PQR$ 三邊截出等弦 $AB = CD = EF$，已知 $\\angle QPR = 42^\\circ$，求 $\\angle QOR$。",
         "en": "$O$ is the centre of the circle and equal chords $AB = CD = EF$ are cut on $\\triangle PQR$. Given $\\angle QPR = 42^\\circ$, find $\\angle QOR$."
        },
        "givens": {
         "ticks": [
          [
           "A",
           "B",
           1
          ],
          [
           "C",
           "D",
           1
          ],
          [
           "E",
           "F",
           1
          ]
         ],
         "arcs": [
          [
           "P",
           "Q",
           "R",
           "42°",
           "given",
           28
          ]
         ]
        },
        "goal": [
         [
          "O",
          "Q",
          "R",
          "?",
          "goal",
          26
         ]
        ],
        "steps": [
         {
          "zh": "等弦與圓心等距，故 $O$ 到三邊距離相等而為 $\\triangle PQR$ 的內心，$OQ$ 與 $OR$ 分別平分 $\\angle PQR$ 及 $\\angle PRQ$。",
          "en": "Equal chords are equidistant from centre $O$, so $O$ is the incentre of $\\triangle PQR$; $OQ$ and $OR$ bisect $\\angle PQR$ and $\\angle PRQ$.",
          "mathLines": [
           "OQ, OR \\text{ bisect } \\angle PQR, \\angle PRQ"
          ],
          "ref": "(equal chords, equidistant from centre)",
          "lines": [
           [
            "O",
            "Q",
            "claim"
           ],
           [
            "O",
            "R",
            "claim"
           ]
          ]
         },
         {
          "zh": "先求 $\\angle OQR + \\angle ORQ = \\frac{180^\\circ - 42^\\circ}{2} = 69^\\circ$，於 $\\triangle OQR$ 得 $\\angle QOR = 111^\\circ$。",
          "en": "Compute $\\angle OQR + \\angle ORQ = 69^\\circ$, so $\\angle QOR = 180^\\circ - 69^\\circ = 111^\\circ$.",
          "mathLines": [
           "\\angle OQR + \\angle ORQ = \\frac{180^\\circ - 42^\\circ}{2} = 69^\\circ",
           "\\angle QOR = 180^\\circ - 69^\\circ = 111^\\circ"
          ],
          "ref": "(∠ sum of △)",
          "polygons": [
           [
            "O",
            "Q",
            "R"
           ]
          ],
          "arcs": [
           [
            "O",
            "Q",
            "R",
            "111°",
            "claim",
            26
           ]
          ],
          "final": true,
          "answer": "∠QOR = 111° (D)"
         }
        ],
        "cx": 200.319,
        "cy": 257.887,
        "r": 108.113,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "D",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"119.8\" cy=\"149.5\" r=\"64.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"108.0\" y1=\"42.0\" x2=\"228.0\" y2=\"204.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"228.0\" y1=\"204.0\" x2=\"36.0\" y2=\"204.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"36.0\" y1=\"204.0\" x2=\"108.0\" y2=\"42.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"119.8\" y1=\"149.5\" x2=\"228.0\" y2=\"204.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"119.8\" y1=\"149.5\" x2=\"36.0\" y2=\"204.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 134.1,156.7 A 16.0,16.0 0 0 1 106.4,158.2\"/><circle cx=\"119.8\" cy=\"149.5\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"119.8\" y=\"139.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"108.0\" cy=\"42.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"108.0\" y=\"32.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text><circle cx=\"228.0\" cy=\"204.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"238.0\" y=\"212.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">Q</text><circle cx=\"36.0\" cy=\"204.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"26.0\" y=\"212.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">R</text><circle cx=\"143.6\" cy=\"90.1\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"153.6\" y=\"86.1\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"183.6\" cy=\"144.1\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"193.6\" y=\"140.1\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"153.4\" cy=\"204.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"153.4\" y=\"218.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"86.3\" cy=\"204.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"86.3\" y=\"218.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"56.4\" cy=\"158.1\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"45.4\" y=\"160.1\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text><circle cx=\"83.7\" cy=\"96.7\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"72.7\" y=\"93.7\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">F</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex2-m17",
      "type": "mc",
      "topic": "ex02",
      "unit": 14,
      "subtopic": "circle-properties",
      "difficulty": 3,
      "code": "EX2-Q17",
      "source": "S5 Term 1 Exam Practice 2 · Basic Properties of Circles",
      "stem": {
       "text": "In the figure, $PQR$ is a right-angled triangle with $\\angle PQR = 90^\\circ$. Let $A$ and $B$ be points lying on $PR$ and $QR$ respectively such that $PQBA$ is a cyclic quadrilateral. If $PQ = 15\\text{ cm}$, $PA = 13\\text{ cm}$ and $QB = 5\\text{ cm}$, then $AR =$",
       "en": "In the figure, $PQR$ is a right-angled triangle with $\\angle PQR = 90^\\circ$. Let $A$ and $B$ be points lying on $PR$ and $QR$ respectively such that $PQBA$ is a cyclic quadrilateral. If $PQ = 15\\text{ cm}$, $PA = 13\\text{ cm}$ and $QB = 5\\text{ cm}$, then $AR =$",
       "zh": "圖中 $PQR$ 為一直角三角形且 $\\angle PQR = 90^\\circ$。設 $A$ 及 $B$ 分別為 $PR$ 及 $QR$ 上的點，使得 $PQBA$ 為圓內接四邊形。若 $PQ = 15\\text{ cm}$、$PA = 13\\text{ cm}$ 及 $QB = 5\\text{ cm}$，則 $AR =$"
      },
      "options": {
       "A": "$12\\text{ cm}$.",
       "B": "$10\\text{ cm}$.",
       "C": "$15\\text{ cm}$.",
       "D": "$16\\text{ cm}$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 找出相似三角形 $\\triangle RBA \\sim \\triangle RPQ$",
          "en": "Step 1 · Show $\\triangle RBA \\sim \\triangle RPQ$"
         },
         "math": "\\angle RBA = \\angle P\n\\angle R = \\angle R\n\\Rightarrow \\triangle RBA \\sim \\triangle RPQ \\\n(\\text{AAA})",
         "zh": "因 $PQBA$ 為圓內接四邊形，外角 $\\angle RBA = \\angle P$，且 $\\angle R$ 為公共角，故 $\\triangle RBA \\sim \\triangle RPQ$（亦知 $\\angle RAB = 90^\\circ$）。",
         "en": "Since $PQBA$ is cyclic, exterior angle $\\angle RBA = \\angle P$, and $\\angle R$ is common, so $\\triangle RBA \\sim \\triangle RPQ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 利用畢氏定理與相似比列方程",
          "en": "Step 2 · Use Pythagoras and similar ratios"
         },
         "math": "\\frac{AR}{QR} = \\frac{BR}{PR}\nPR = x+13\nQR = \\sqrt{(x+13)^2 - 15^2}",
         "zh": "設 $AR = x$，則 $PR = x+13$。由相似比知 $x(x+13) = QR(QR-5)$。檢驗整數解 $x=12$ 得 $PR=25$、$QR=20$（$15^2+20^2=25^2$），且 $12\\times 25 = 300 = 20\\times 15$ 成立。答案是 A。",
         "en": "Let $AR = x$, so $PR = x+13$ and $x(x+13) = QR(QR-5)$. Checking $x=12$ gives $PR=25, QR=20$ ($15^2+20^2=25^2$), and $12\\times 25 = 20\\times 15 = 300$ holds. The answer is A."
        }
       ],
       "traps": [
        {
         "opt": "C",
         "zh": "誤以為 $QR=15$ 或直接取了 $PQ$ 的長度。",
         "en": "Assumed $AR = PQ = 15\\text{ cm}$."
        },
        {
         "opt": "B",
         "zh": "錯把 $AR$ 當成與 $QB=5$ 成兩倍關係。",
         "en": "Guessed $AR = 2 \\times QB$."
        }
       ],
       "tip": {
        "zh": "遇見圓內接四邊形嵌在三角形一角，立刻聯想到「外角＝內對角」造出相似三角形 $\\triangle RBA \\sim \\triangle RPQ$。",
        "en": "A cyclic quadrilateral sharing a corner of a triangle immediately gives similar triangles via exterior angle = interior opposite angle."
       },
       "anim": {
        "circle": false,
        "points": {
         "Q": {
          "at": 100.159358,
          "r": 1.140175
         },
         "P": {
          "at": 179.667881,
          "r": 1.204159
         },
         "R": {
          "at": 350.505534,
          "r": 1.30384
         },
         "B": {
          "at": 77.779223,
          "r": 0.806226
         },
         "A": {
          "at": 309.90424,
          "r": 0.141421
         }
        },
        "segments": [
         [
          "P",
          "Q"
         ],
         [
          "Q",
          "R"
         ],
         [
          "R",
          "P"
         ],
         [
          "A",
          "B"
         ]
        ],
        "intro": {
         "zh": "直角 $\\triangle PQR$ 中 $\\angle PQR = 90^\\circ$，且 $PQBA$ 為圓內接四邊形；$PQ=15$、$PA=13$、$QB=5$，求 $AR$。",
         "en": "In right $\\triangle PQR$ ($\\angle PQR = 90^\\circ$), $PQBA$ is cyclic with $PQ=15\\text{ cm}$, $PA=13\\text{ cm}$, $QB=5\\text{ cm}$. Find $AR$."
        },
        "givens": {
         "arcs": [
          [
           "Q",
           "P",
           "R",
           "90°",
           "given",
           16
          ]
         ],
         "segmentLabels": [
          {
           "id": "pq",
           "between": [
            "P",
            "Q"
           ],
           "text": "15",
           "dx": -10.4,
           "dy": -9.4
          },
          {
           "id": "pa",
           "between": [
            "P",
            "A"
           ],
           "text": "13",
           "dx": 2.1,
           "dy": 12.6
          },
          {
           "id": "qb",
           "between": [
            "Q",
            "B"
           ],
           "text": "5",
           "dx": 10.0,
           "dy": -11.2
          }
         ]
        },
        "steps": [
         {
          "zh": "由圓內接四邊形 $PQBA$ 的外角得 $\\angle RBA = \\angle P$，加上共用角 $\\angle R$，得 $\\triangle RBA \\sim \\triangle RPQ$（AAA）。",
          "en": "Exterior angle of cyclic quad $PQBA$ gives $\\angle RBA = \\angle P$; with common $\\angle R$, $\\triangle RBA \\sim \\triangle RPQ$.",
          "mathLines": [
           "\\angle RBA = \\angle P",
           "\\Rightarrow \\triangle RBA \\sim \\triangle RPQ\\ (\\text{AAA})"
          ],
          "ref": "(ext. ∠, cyclic quad.; similar △s)",
          "polygons": [
           [
            "R",
            "B",
            "A"
           ]
          ],
          "arcs": [
           [
            "B",
            "R",
            "A",
            "θ",
            "claim",
            22
           ],
           [
            "P",
            "Q",
            "R",
            "θ",
            "claim",
            22
           ]
          ]
         },
         {
          "zh": "利用相似邊比例 $\\frac{AR}{QR} = \\frac{BR}{PR}$，代入 $QR=\\sqrt{(x+13)^2-15^2}$ 解得 $AR = 12\\text{ cm}$。",
          "en": "Use $\\frac{AR}{QR} = \\frac{BR}{PR}$ with $BR = QR - 5$ and $PR = x+13$; solving yields $AR = 12\\text{ cm}$ ($15$-$20$-$25$).",
          "mathLines": [
           "\\frac{x}{QR} = \\frac{QR - 5}{x + 13}",
           "x(x+13) = QR(QR-5)",
           "\\Rightarrow AR = 12\\text{ cm}"
          ],
          "ref": "(corr. sides, similar △s)",
          "segmentLabels": [
           {
            "id": "ar",
            "between": [
             "A",
             "R"
            ],
            "text": "AR = 12",
            "dx": 11.0,
            "dy": 20.7
           }
          ],
          "final": true,
          "answer": "AR = 12 cm (A)"
         }
        ],
        "cx": 204.478,
        "cy": 265.208,
        "r": 134.933,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "A",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><line x1=\"36.0\" y1=\"198.0\" x2=\"118.0\" y2=\"48.0\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"118.0\" y1=\"48.0\" x2=\"228.0\" y2=\"198.0\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"36.0\" y1=\"198.0\" x2=\"228.0\" y2=\"198.0\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"128.0\" y1=\"198.0\" x2=\"146.0\" y2=\"86.0\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.15\" points=\"113.7,55.9 119.0,63.2 123.3,55.3\"/><circle cx=\"118.0\" cy=\"48.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"118.0\" y=\"38.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">Q</text><circle cx=\"36.0\" cy=\"198.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"26.0\" y=\"208.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text><circle cx=\"228.0\" cy=\"198.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"238.0\" y=\"208.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">R</text><circle cx=\"146.0\" cy=\"86.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"157.0\" y=\"82.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"128.0\" cy=\"198.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"128.0\" y=\"212.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex2-m18",
      "type": "mc",
      "topic": "ex02",
      "unit": 11,
      "subtopic": "quadratic-inequalities",
      "difficulty": 2,
      "code": "EX2-Q18",
      "source": "S5 Term 1 Exam Practice 2 · Quadratic Inequalities",
      "stem": {
       "text": "Which of the following inequalities has its solutions represented by the number line shown?",
       "en": "Which of the following inequalities has its solutions represented by the number line shown?",
       "zh": "下列哪一個不等式的解由圖中的數線表示？"
      },
      "options": {
       "A": "$x^2-3x-10 \\le 0$",
       "B": "$x^2-3x-10 < 0$",
       "C": "$x^2+3x-10 < 0$",
       "D": "$x^2-3x-10 > 0$"
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 由數線寫出不等式範圍",
          "en": "Step 1 · Read the interval from the number line"
         },
         "math": "-2 < x < 5",
         "zh": "兩個端點為空心圓圈且線段夾在 $-2$ 與 $5$ 中間，故解集為 $-2 < x < 5$。",
         "en": "Open circles at $-2$ and $5$ with the segment between them represent $-2 < x < 5$."
        },
        {
         "title": {
          "zh": "第 2 步 · 展開二次不等式",
          "en": "Step 2 · Form the quadratic inequality"
         },
         "math": "(x+2)(x-5) < 0\n\\Rightarrow x^2-3x-10 < 0",
         "zh": "取中間夾區間對應 $<0$，展開 $(x+2)(x-5) = x^2-3x-10 < 0$。答案是 B。",
         "en": "The bounded interval corresponds to $<0$, giving $(x+2)(x-5) = x^2-3x-10 < 0$. The answer is B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "忽略兩端點是空心圈而誤選 $\\le 0$。",
         "en": "Used $\\le 0$ despite the open circles."
        },
        {
         "opt": "C",
         "zh": "展開 $(x+2)(x-5)$ 時把一次項符號搞錯。",
         "en": "Got the wrong sign on the $x$ term when expanding $(x+2)(x-5)$."
        }
       ],
       "tip": {
        "zh": "空心圈不含等號（$<$ 或 $>$）；中間相連區間對應二次式 $<0$。",
        "en": "Open circles mean strict inequality; a bounded interval between two roots corresponds to $<0$."
       }
      },
      "answer": "B",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><defs><marker id=\"ar-ex2q18\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"5.2\" markerHeight=\"5.2\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#221f1c\"/></marker></defs><line x1=\"22.0\" y1=\"152.0\" x2=\"238.0\" y2=\"152.0\" stroke=\"#221f1c\" stroke-width=\"1.5\" marker-start=\"url(#ar-ex2q18)\" marker-end=\"url(#ar-ex2q18)\"/><text x=\"248.0\" y=\"156.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">x</text><line x1=\"109.4\" y1=\"148.0\" x2=\"109.4\" y2=\"156.0\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><text x=\"109.4\" y=\"170.0\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#6d655c\" font-weight=\"500\">0</text><line x1=\"82.0\" y1=\"148.0\" x2=\"82.0\" y2=\"156.0\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><line x1=\"82.0\" y1=\"152.0\" x2=\"82.0\" y2=\"108.0\" stroke=\"#24578a\" stroke-width=\"1.6\"/><text x=\"82.0\" y=\"170.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\">-2</text><line x1=\"178.0\" y1=\"148.0\" x2=\"178.0\" y2=\"156.0\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><line x1=\"178.0\" y1=\"152.0\" x2=\"178.0\" y2=\"108.0\" stroke=\"#24578a\" stroke-width=\"1.6\"/><text x=\"178.0\" y=\"170.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\">5</text><line x1=\"82.0\" y1=\"108.0\" x2=\"178.0\" y2=\"108.0\" stroke=\"#24578a\" stroke-width=\"2.4\"/><circle cx=\"82.0\" cy=\"108.0\" r=\"4.2\" fill=\"#ffffff\" stroke=\"#24578a\" stroke-width=\"2\"/><circle cx=\"178.0\" cy=\"108.0\" r=\"4.2\" fill=\"#ffffff\" stroke=\"#24578a\" stroke-width=\"2\"/></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     }
    ],
    [
     {
      "id": "ex2-m19",
      "type": "mc",
      "topic": "ex02",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 2,
      "code": "EX2-Q19",
      "source": "S5 Term 1 Exam Practice 2 · Probability",
      "stem": {
       "text": "Two numbers are randomly drawn at the same time from five balls numbered $2, 4, 6, 8$ and $10$ respectively. Find the probability that the sum of the numbers drawn is a multiple of $4$.",
       "en": "Two numbers are randomly drawn at the same time from five balls numbered $2, 4, 6, 8$ and $10$ respectively. Find the probability that the sum of the numbers drawn is a multiple of $4$.",
       "zh": "同時從分別寫有 $2, 4, 6, 8$ 及 $10$ 的五個球中隨機抽出兩個數字。求所抽出兩個數字之和為 $4$ 的倍數之概率。"
      },
      "options": {
       "A": "$\\frac{3}{10}$",
       "B": "$\\frac{1}{2}$",
       "C": "$\\frac{2}{5}$",
       "D": "$\\frac{3}{5}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 列出全部 $C^5_2 = 10$ 個組合之和",
          "en": "Step 1 · List all $10$ pairs and their sums"
         },
         "math": "\\{2,6\\}:8,\\\n\\{2,10\\}:12,\\\n\\{4,8\\}:12,\\\n\\{6,10\\}:16",
         "zh": "從 $5$ 個球抽 $2$ 個共有 $10$ 種組合；其中兩數之和為 $4$ 的倍數只有 $\\{2,6\\},\\{2,10\\},\\{4,8\\},\\{6,10\\}$ 共 $4$ 組。",
         "en": "There are $C^5_2=10$ pairs in total, and $4$ of them have a sum divisible by $4$: $\\{2,6\\},\\{2,10\\},\\{4,8\\},\\{6,10\\}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 計算概率",
          "en": "Step 2 · Compute the probability"
         },
         "math": "\\frac{4}{10} = \\frac{2}{5}",
         "zh": "所求概率為 $\\frac{4}{10} = \\frac{2}{5}$。答案是 C。",
         "en": "The required probability is $\\frac{4}{10} = \\frac{2}{5}$. The answer is C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "枚舉時漏數了其中一組（例如 $\\{4,8\\}$）。",
         "en": "Missed one of the four favourable pairs."
        },
        {
         "opt": "B",
         "zh": "誤多算了其他偶數和（如 $6$ 或 $10$）。",
         "en": "Counted an even sum that is not a multiple of $4$."
        }
       ],
       "tip": {
        "zh": "用小數字列表（例如從小到大配對）能確保不漏不重。",
        "en": "List pairs systematically in increasing order to avoid missing or double-counting outcomes."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "ex2-m20",
      "type": "mc",
      "topic": "ex02",
      "unit": 16,
      "subtopic": "counting",
      "difficulty": 1,
      "code": "EX2-Q20",
      "source": "S5 Term 1 Exam Practice 2 · Counting",
      "stem": {
       "text": "A passcode consists of $2$ English uppercase letters (from A to Z) followed by $4$ digits (from $0$ to $9$). If repetition of letters and digits is allowed, how many different passcodes can be formed?",
       "en": "A passcode consists of $2$ English uppercase letters (from A to Z) followed by $4$ digits (from $0$ to $9$). If repetition of letters and digits is allowed, how many different passcodes can be formed?",
       "zh": "一個密碼由 $2$ 個英文字母（A 至 Z）及隨後的 $4$ 個數字（$0$ 至 $9$）組成。若字母和數字均允許重複，問可組成多少個不同的密碼？"
      },
      "options": {
       "A": "$26 \\times 2 + 10 \\times 4$",
       "B": "$2^{26} \\times 4^{10}$",
       "C": "$P^{26}_2 \\times P^{10}_4$",
       "D": "$26^2 \\times 10^4$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 計算每位字母與數字的選擇數",
          "en": "Step 1 · Count choices per position"
         },
         "math": "26 \\times 26 \\times 10 \\times 10 \\times 10 \\times 10",
         "zh": "前兩位各有 $26$ 種字母選法，後四位各有 $10$ 種數字選法（允許重複）。",
         "en": "Each of the $2$ letter positions has $26$ choices and each of the $4$ digit positions has $10$ choices (with repetition)."
        },
        {
         "title": {
          "zh": "第 2 步 · 以乘方表示總數",
          "en": "Step 2 · Express as powers"
         },
         "math": "26^2 \\times 10^4",
         "zh": "由乘法原理得 $26^2 \\times 10^4$。答案是 D。",
         "en": "By the multiplication rule, the total number of passcodes is $26^2 \\times 10^4$. The answer is D."
        }
       ],
       "traps": [
        {
         "opt": "C",
         "zh": "忽略「允許重複」而錯用了 $P^{26}_2 \\times P^{10}_4$。",
         "en": "Used $P^{26}_2 \\times P^{10}_4$ even though repetition is allowed."
        },
        {
         "opt": "B",
         "zh": "把選項數與位數對調了。",
         "en": "Swapped the base and exponent."
        }
       ],
       "tip": {
        "zh": "允許重複使用 $n^r$，不允許重複才使用 $P^n_r$。",
        "en": "Use $n^r$ when repetition is allowed, and $P^n_r$ when repetition is forbidden."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "ex2-m21",
      "type": "mc",
      "topic": "ex02",
      "unit": 16,
      "subtopic": "permutation",
      "difficulty": 2,
      "code": "EX2-Q21",
      "source": "S5 Term 1 Exam Practice 2 · Permutation",
      "stem": {
       "text": "How many $4$-digit numbers greater than $5000$ can be formed by choosing '$2$', '$3$', '$5$', '$6$' and '$8$' as the digits without repetition?",
       "en": "How many $4$-digit numbers greater than $5000$ can be formed by choosing '$2$', '$3$', '$5$', '$6$' and '$8$' as the digits without repetition?",
       "zh": "從「$2$」、「$3$」、「$5$」、「$6$」及「$8$」中選取數字（不可重複），可組成多少個大於 $5000$ 的 $4$ 位數？"
      },
      "options": {
       "A": "$72$",
       "B": "$48$",
       "C": "$120$",
       "D": "$375$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 確定千位數字的限制",
          "en": "Step 1 · Fix the thousands digit"
         },
         "math": "\\text{Thousands digit} \\in \\{5, 6, 8\\} \\\n(3 \\text{ choices})",
         "zh": "要組成大於 $5000$ 的四位數，千位只能選 $5, 6$ 或 $8$，共 $3$ 種選擇。",
         "en": "To be greater than $5000$, the thousands digit must be $5, 6$, or $8$ ($3$ choices)."
        },
        {
         "title": {
          "zh": "第 2 步 · 排列其餘三位數字",
          "en": "Step 2 · Arrange the remaining three digits"
         },
         "math": "3 \\times P^4_3 = 3 \\times 24 = 72",
         "zh": "從餘下 $4$ 個數字選 $3$ 個排列，共 $3 \\times P^4_3 = 72$ 個。答案是 A。",
         "en": "Arrange $3$ of the remaining $4$ digits in $P^4_3 = 24$ ways, giving $3 \\times 24 = 72$. The answer is A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "誤以為千位不能選 $5$，只算了 $6$ 和 $8$（$2\\times 24=48$）。",
         "en": "Excluded $5$ from the thousands digit ($2 \\times 24 = 48$)."
        },
        {
         "opt": "C",
         "zh": "忽略大於 $5000$ 的限制直接算 $P^5_4=120$。",
         "en": "Computed $P^5_4=120$ without restricting the thousands digit."
        }
       ],
       "tip": {
        "zh": "「大於 $5000$」只要千位大於或等於 $5$（$5xxx$ 無論後面是什麼都大於 $5000$）。",
        "en": "Any $4$-digit number starting with $5$ (using distinct digits) is already greater than $5000$."
       }
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "ex2-m22",
      "type": "mc",
      "topic": "ex02",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 3,
      "code": "EX2-Q22",
      "source": "S5 Term 1 Exam Practice 2 · Probability",
      "stem": {
       "text": "Box $A$ contains five cards numbered $1, 2, 3, 4$ and $5$ respectively while box $B$ contains four cards numbered $4, 5, 6$ and $7$ respectively. If a card is randomly drawn from each box, find the probability that the product of the two numbers drawn is divisible by $4$.",
       "en": "Box $A$ contains five cards numbered $1, 2, 3, 4$ and $5$ respectively while box $B$ contains four cards numbered $4, 5, 6$ and $7$ respectively. If a card is randomly drawn from each box, find the probability that the product of the two numbers drawn is divisible by $4$.",
       "zh": "盒 $A$ 載有分別寫有 $1, 2, 3, 4$ 及 $5$ 的五張卡，而盒 $B$ 載有分別寫有 $4, 5, 6$ 及 $7$ 的四張卡。若從每個盒各自隨機抽出一張卡，求抽出兩數之積可被 $4$ 整除的概率。"
      },
      "options": {
       "A": "$\\frac{7}{20}$",
       "B": "$\\frac{2}{5}$",
       "C": "$\\frac{1}{2}$",
       "D": "$\\frac{9}{20}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 按盒 $B$ 抽出的數字分類計數",
          "en": "Step 1 · Count favourable pairs by box $B$'s card"
         },
         "math": "B=4: 5 \\text{ ways}\nB=6: \\{2,4\\} \\\n(2)\nB=5\\text{ or }7: A=4 \\\n(1+1=2)",
         "zh": "共有 $5\\times 4 = 20$ 種配對。若 $B$ 抽中 $4$，則 $A$ 任抽皆可（$5$ 種）；若 $B=6$（含一個因數 $2$），則 $A$ 須抽偶數 $2,4$（$2$ 種）；若 $B=5$ 或 $7$（奇數），則 $A$ 須抽 $4$（各 $1$ 種）。",
         "en": "There are $20$ pairs. If $B=4$, any card from $A$ works ($5$); if $B=6$, $A$ must be even ($2,4$, giving $2$); if $B=5$ or $7$, $A$ must be $4$ ($2$)."
        },
        {
         "title": {
          "zh": "第 2 步 · 計算概率",
          "en": "Step 2 · Compute the probability"
         },
         "math": "\\frac{5 + 2 + 2}{20} = \\frac{9}{20}",
         "zh": "合計 $9$ 種有利配對，概率為 $\\frac{9}{20}$。答案是 D。",
         "en": "In total $9$ pairs work, so the probability is $\\frac{9}{20}$. The answer is D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "忘記「兩個偶數相乘」（$2\\times 6$）也是 $4$ 的倍數，少算了配對。",
         "en": "Forgot that the product of two even numbers ($2\\times 6$) is divisible by $4$."
        },
        {
         "opt": "B",
         "zh": "列表點算時漏數了 $(4,5)$ 或 $(4,7)$ 其中一個。",
         "en": "Missed one of the pairs $(4,5)$ or $(4,7)$."
        }
       ],
       "tip": {
        "zh": "兩數之積要被 $4$ 整除，除了其中一數本身是 $4$ 的倍數外，別忘了「兩個偶數相乘」也行（例如 $2\\times 6=12$）。",
        "en": "A product is divisible by $4$ if either factor is a multiple of $4$ OR both factors are even (like $2\\times 6$)."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "ex2-m23",
      "type": "mc",
      "topic": "ex02",
      "unit": 5,
      "subtopic": "quadratic-equations",
      "difficulty": 3,
      "code": "EX2-Q23",
      "source": "S5 Term 1 Exam Practice 2 · Quadratic Equations",
      "stem": {
       "text": "If $\\alpha$ is a root of the quadratic equation $3x^2-6x+2=0$, then $6\\alpha^2-12\\alpha+7=$",
       "en": "If $\\alpha$ is a root of the quadratic equation $3x^2-6x+2=0$, then $6\\alpha^2-12\\alpha+7=$",
       "zh": "若 $\\alpha$ 為二次方程 $3x^2-6x+2=0$ 的根，則 $6\\alpha^2-12\\alpha+7=$"
      },
      "options": {
       "A": "$1$.",
       "B": "$3$.",
       "C": "$5$.",
       "D": "$11$."
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入根並整理出整體式",
          "en": "Step 1 · Substitute $\\alpha$ and isolate $3\\alpha^2-6\\alpha$"
         },
         "math": "3\\alpha^2 - 6\\alpha + 2 = 0\n\\Rightarrow 3\\alpha^2 - 6\\alpha = -2",
         "zh": "把 $x=\\alpha$ 代入方程得 $3\\alpha^2 - 6\\alpha = -2$。",
         "en": "Substituting $x=\\alpha$ gives $3\\alpha^2 - 6\\alpha = -2$."
        },
        {
         "title": {
          "zh": "第 2 步 · 整體代入求值",
          "en": "Step 2 · Substitute as a whole expression"
         },
         "math": "6\\alpha^2 - 12\\alpha + 7\n= 2(3\\alpha^2 - 6\\alpha) + 7\n= 2(-2) + 7\n= 3",
         "zh": "把前兩項抽公因式 $2$，代入 $-2$ 得 $2(-2)+7=3$。答案是 B。",
         "en": "Factoring $2$ from the first two terms gives $2(-2)+7=3$. The answer is B."
        }
       ],
       "traps": [
        {
         "opt": "D",
         "zh": "把 $3\\alpha^2-6\\alpha+2=0$ 移項時錯寫成 $+2$（得 $2(2)+7=11$）。",
         "en": "Forgot to change the sign of $+2$ when moving it to the right side."
        },
        {
         "opt": "C",
         "zh": "只代了 $-2$ 而忘了乘以倍數 $2$（得 $-2+7=5$）。",
         "en": "Forgot the factor of $2$ when substituting $-2$."
        }
       ],
       "tip": {
        "zh": "不必用求根公式硬算 $\\alpha$；看準 $6\\alpha^2-12\\alpha$ 剛好是 $3\\alpha^2-6\\alpha$ 的 $2$ 倍。",
        "en": "Do not solve for $\\alpha$ with the quadratic formula; notice $6\\alpha^2-12\\alpha = 2(3\\alpha^2-6\\alpha)$."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "ex2-m24",
      "type": "mc",
      "topic": "ex02",
      "unit": 5,
      "subtopic": "complex-numbers",
      "difficulty": 2,
      "code": "EX2-Q24",
      "source": "S5 Term 1 Exam Practice 2 · Complex Numbers",
      "stem": {
       "text": "Let $k$ be a real number. If $(3+i)(k-2i)$ is a real number, then $k=$",
       "en": "Let $k$ be a real number. If $(3+i)(k-2i)$ is a real number, then $k=$",
       "zh": "設 $k$ 為實數。若 $(3+i)(k-2i)$ 為實數，則 $k=$"
      },
      "options": {
       "A": "$-\\frac{2}{3}$.",
       "B": "$2$.",
       "C": "$6$.",
       "D": "$-6$."
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 展開複數乘積",
          "en": "Step 1 · Expand the product"
         },
         "math": "(3+i)(k-2i)\n= 3k - 6i + ki - 2i^2\n= (3k+2) + (k-6)i",
         "zh": "展開並利用 $i^2=-1$ 整理出實部與虛部。",
         "en": "Expand and simplify using $i^2=-1$ to separate real and imaginary parts."
        },
        {
         "title": {
          "zh": "第 2 步 · 令虛部等於零",
          "en": "Step 2 · Set the imaginary part to zero"
         },
         "math": "k - 6 = 0\n\\Rightarrow k = 6",
         "zh": "該複數為實數即虛部為 $0$，故 $k-6=0 \\Rightarrow k=6$。答案是 C。",
         "en": "For the product to be real, its imaginary part must be $0$, giving $k-6=0$ and $k=6$. The answer is C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤令實部 $3k+2=0$（那是純虛數的條件）。",
         "en": "Set the real part $3k+2=0$ instead of the imaginary part."
        },
        {
         "opt": "D",
         "zh": "正負號出錯，把 $-6i+ki=0$ 寫成 $k=-6$。",
         "en": "Sign error when equating the imaginary part to $0$."
        }
       ],
       "tip": {
        "zh": "「是實數」表示虛部 $=0$；展開時記得 $-2i^2 = +2$。",
        "en": "A complex number is real when its imaginary part is $0$; remember $-2i^2 = +2$."
       }
      },
      "answer": "C",
      "verify": "checked"
     }
    ]
   ]
  },
  {
   "id": "ex02-2",
   "title": {
    "zh": "乙部 · 第 25 至 36 題",
    "en": "Section B · Questions 25–36"
   },
   "cards": [],
   "long": [],
   "pages": [
    [
     {
      "id": "ex2-m25",
      "type": "mc",
      "topic": "ex02",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 3,
      "code": "EX2-Q25",
      "source": "S5 Term 1 Exam Practice 2 · Probability",
      "stem": {
       "text": "There are three questions in a mathematics quiz. The probabilities that Amy answers the first, second and third questions correctly are $\\frac{1}{3}$, $\\frac{1}{4}$ and $\\frac{1}{6}$ respectively, and the events are independent. Find the probability that Amy answers at most $2$ questions correctly.",
       "en": "There are three questions in a mathematics quiz. The probabilities that Amy answers the first, second and third questions correctly are $\\frac{1}{3}$, $\\frac{1}{4}$ and $\\frac{1}{6}$ respectively, and the events are independent. Find the probability that Amy answers at most $2$ questions correctly.",
       "zh": "一個數學測驗共有三題。美美獨立答對第一、第二及第三題的概率分別為 $\\frac{1}{3}$、$\\frac{1}{4}$ 及 $\\frac{1}{6}$。求美美至多答對 $2$ 題的概率。"
      },
      "options": {
       "A": "$\\frac{1}{72}$",
       "B": "$\\frac{71}{72}$",
       "C": "$\\frac{5}{12}$",
       "D": "$\\frac{7}{12}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 計算全對（3 題皆對）的補集概率",
          "en": "Step 1 · Find the complement (all 3 correct)"
         },
         "math": "P(\\text{all 3 correct})\n= \\frac{1}{3}\\times\\frac{1}{4}\\times\\frac{1}{6}\n= \\frac{1}{72}",
         "zh": "「至多答對 $2$ 題」的反面就是「$3$ 題全對」，概率為三者相乘 $\\frac{1}{72}$。",
         "en": "The complement of 'at most $2$ correct' is 'all $3$ correct', with probability $\\frac{1}{3}\\times\\frac{1}{4}\\times\\frac{1}{6}=\\frac{1}{72}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 用 $1$ 減去補集",
          "en": "Step 2 · Subtract from $1$"
         },
         "math": "1 - \\frac{1}{72} = \\frac{71}{72}",
         "zh": "所求概率為 $1 - \\frac{1}{72} = \\frac{71}{72}$。答案是 B。",
         "en": "Subtracting from $1$ gives $\\frac{71}{72}$. The answer is B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "算出了全對概率 $\\frac{1}{72}$，卻忘了用 $1$ 減去。",
         "en": "Computed $P(\\text{all 3 correct})$ without subtracting from $1$."
        },
        {
         "opt": "C",
         "zh": "誤把三題全錯的概率 $\\frac{2}{3}\\times\\frac{3}{4}\\times\\frac{5}{6}=\\frac{5}{12}$ 當作答案。",
         "en": "Computed the probability of getting all $3$ wrong ($\\frac{5}{12}$)."
        }
       ],
       "tip": {
        "zh": "總題數為 $3$ 時，「至多答對 $2$ 題」只漏了「全對」這 $1$ 種情況，直接用 $1 - P(\\text{all 3})$ 一步完成。",
        "en": "Out of $3$ questions, 'at most $2$ correct' excludes only 'all $3$ correct', so use $1 - P(\\text{all 3})$."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "ex2-m26",
      "type": "mc",
      "topic": "ex02",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 3,
      "code": "EX2-Q26",
      "source": "S5 Term 1 Exam Practice 2 · Probability",
      "stem": {
       "text": "A box contains $4$ blue cards and $2$ yellow cards. If cards are drawn one by one without replacement, find the probability that the first blue card is drawn in at most $2$ trials.",
       "en": "A box contains $4$ blue cards and $2$ yellow cards. If cards are drawn one by one without replacement, find the probability that the first blue card is drawn in at most $2$ trials.",
       "zh": "盒內有 $4$ 張藍卡及 $2$ 張黃卡。若不放回地逐一抽卡，求在至多 $2$ 次抽卡內抽出第一張藍卡的概率。"
      },
      "options": {
       "A": "$\\frac{14}{15}$",
       "B": "$\\frac{1}{15}$",
       "C": "$\\frac{4}{5}$",
       "D": "$\\frac{13}{15}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 計算前兩次皆抽出黃卡的補集",
          "en": "Step 1 · Compute the complement (first two yellow)"
         },
         "math": "P(\\text{both yellow})\n= \\frac{2}{6}\\times\\frac{1}{5}\n= \\frac{1}{15}",
         "zh": "「至多 $2$ 次內抽到藍卡」的反面是「前 $2$ 次全抽黃卡」，不放回時概率為 $\\frac{2}{6}\\times\\frac{1}{5}=\\frac{1}{15}$。",
         "en": "The complement of getting a blue card in at most $2$ draws is drawing yellow both times, with probability $\\frac{2}{6}\\times\\frac{1}{5}=\\frac{1}{15}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 用 $1$ 減去補集",
          "en": "Step 2 · Subtract from $1$"
         },
         "math": "1 - \\frac{1}{15} = \\frac{14}{15}",
         "zh": "因此所求概率為 $1 - \\frac{1}{15} = \\frac{14}{15}$。答案是 A。",
         "en": "Hence the probability is $1 - \\frac{1}{15} = \\frac{14}{15}$. The answer is A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "求成前兩張皆為黃卡的概率。",
         "en": "Stopped at the complement $\\frac{1}{15}$."
        },
        {
         "opt": "D",
         "zh": "第二次抽卡忘記分母要減 $1$（算成 $1-\\frac{2}{6}\\times\\frac{1}{6}$ 或錯計有放回）。",
         "en": "Forgot to reduce the denominator without replacement."
        }
       ],
       "tip": {
        "zh": "也可以正面加總：$\\frac{4}{6} + \\frac{2}{6}\\times\\frac{4}{5} = \\frac{2}{3} + \\frac{4}{15} = \\frac{14}{15}$，與補集法互相驗算。",
        "en": "You can cross-check directly: $\\frac{4}{6} + \\frac{2}{6}\\times\\frac{4}{5} = \\frac{14}{15}$."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "ex2-m27",
      "type": "mc",
      "topic": "ex02",
      "unit": 14,
      "subtopic": "tangents",
      "difficulty": 3,
      "code": "EX2-Q27",
      "source": "S5 Term 1 Exam Practice 2 · Tangents to Circles",
      "stem": {
       "text": "In the figure, $AC$ is a diameter of the circle $ABCD$. Denote the point of intersection of $AC$ and $BD$ by $E$. It is given that $TD$ is the tangent to the circle at $D$. If $\\angle BEC = 102^\\circ$ and $\\angle CDT = 37^\\circ$, then $\\angle CDE =$",
       "en": "In the figure, $AC$ is a diameter of the circle $ABCD$. Denote the point of intersection of $AC$ and $BD$ by $E$. It is given that $TD$ is the tangent to the circle at $D$. If $\\angle BEC = 102^\\circ$ and $\\angle CDT = 37^\\circ$, then $\\angle CDE =$",
       "zh": "圖中 $AC$ 為圓 $ABCD$ 的直徑。將 $AC$ 與 $BD$ 的交點記為 $E$。已知 $TD$ 為圓於 $D$ 的切線。若 $\\angle BEC = 102^\\circ$ 及 $\\angle CDT = 37^\\circ$，則 $\\angle CDE =$"
      },
      "options": {
       "A": "$37^\\circ$.",
       "B": "$41^\\circ$.",
       "C": "$53^\\circ$.",
       "D": "$49^\\circ$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 交錯弓形圓周角與內角和求 $\\angle ADE$",
          "en": "Step 1 · Use alternate segment and triangle angle sum"
         },
         "math": "\\angle CAD = \\angle CDT = 37^\\circ\n\\angle AED = \\angle BEC = 102^\\circ\n\\Rightarrow \\angle ADE\n= 180^\\circ - 102^\\circ - 37^\\circ\n= 41^\\circ",
         "zh": "由交錯弓形圓周角得 $\\angle CAD = 37^\\circ$，再由對頂角 $\\angle AED = 102^\\circ$，於 $\\triangle AED$ 得 $\\angle ADE = 41^\\circ$。",
         "en": "By the alternate segment theorem, $\\angle CAD = 37^\\circ$. Since $\\angle AED = \\angle BEC = 102^\\circ$, $\\triangle AED$ gives $\\angle ADE = 41^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 利用半圓上的圓周角求 $\\angle CDE$",
          "en": "Step 2 · Use angle in semi-circle"
         },
         "math": "\\angle ADC = 90^\\circ\n\\Rightarrow \\angle CDE\n= 90^\\circ - 41^\\circ\n= 49^\\circ",
         "zh": "因 $AC$ 為直徑，故 $\\angle ADC = 90^\\circ$，從而 $\\angle CDE = 90^\\circ - 41^\\circ = 49^\\circ$。答案是 D。",
         "en": "Since $AC$ is a diameter, $\\angle ADC = 90^\\circ$, so $\\angle CDE = 90^\\circ - 41^\\circ = 49^\\circ$. The answer is D."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "算出 $\\angle ADE=41^\\circ$ 後忘了用 $90^\\circ$ 相減。",
         "en": "Stopped at $\\angle ADE=41^\\circ$ without subtracting from $90^\\circ$."
        },
        {
         "opt": "C",
         "zh": "直接用 $90^\\circ - 37^\\circ = 53^\\circ$ 而忽略 $\\angle ADE$。",
         "en": "Subtracted $37^\\circ$ directly from $90^\\circ$."
        }
       ],
       "tip": {
        "zh": "用交錯弓形圓周角把切線外的 $37^\\circ$ 搬進 $\\triangle AED$，再用直徑造出 $90^\\circ$ 即可收尾。",
        "en": "Bring $\\angle CDT$ into $\\triangle AED$ using the alternate segment theorem, then subtract $\\angle ADE$ from $90^\\circ$."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true,
          "hidden": true
         },
         "A": {
          "at": 178.862679
         },
         "C": {
          "at": 358.862679
         },
         "D": {
          "at": 72.862679
         },
         "B": {
          "at": 260.862679
         },
         "E": {
          "at": 358.862679,
          "r": 0.071315
         },
         "T": {
          "at": 30.875467,
          "r": 1.345362
         }
        },
        "segments": [
         [
          "A",
          "C"
         ],
         [
          "B",
          "D"
         ],
         [
          "A",
          "D"
         ],
         [
          "C",
          "D"
         ],
         [
          "D",
          "T"
         ]
        ],
        "intro": {
         "zh": "$AC$ 為直徑，$AC$ 與 $BD$ 交於 $E$，$TD$ 為切線。已知 $\\angle BEC = 102^\\circ$ 及 $\\angle CDT = 37^\\circ$，求 $\\angle CDE$。",
         "en": "$AC$ is a diameter, $AC$ and $BD$ meet at $E$, $TD$ is tangent at $D$, $\\angle BEC = 102^\\circ$ and $\\angle CDT = 37^\\circ$. Find $\\angle CDE$."
        },
        "givens": {
         "arcs": [
          [
           "E",
           "B",
           "C",
           "102°",
           "given",
           22
          ],
          [
           "D",
           "C",
           "T",
           "37°",
           "given",
           30
          ]
         ]
        },
        "goal": [
         [
          "D",
          "C",
          "E",
          "?",
          "goal",
          28
         ]
        ],
        "steps": [
         {
          "zh": "交錯弓形圓周角得 $\\angle CAD = 37^\\circ$，對頂角 $\\angle AED = 102^\\circ$，故於 $\\triangle AED$ 得 $\\angle ADE = 41^\\circ$。",
          "en": "Alternate segment gives $\\angle CAD = 37^\\circ$, and $\\angle AED = 102^\\circ$ gives $\\angle ADE = 41^\\circ$ in $\\triangle AED$.",
          "mathLines": [
           "\\angle CAD = 37^\\circ, \\quad \\angle AED = 102^\\circ",
           "\\angle ADE = 180^\\circ - 102^\\circ - 37^\\circ = 41^\\circ"
          ],
          "ref": "(∠ in alt. segment; vert. opp. ∠s; ∠ sum of △)",
          "polygons": [
           [
            "A",
            "E",
            "D"
           ]
          ],
          "arcs": [
           [
            "A",
            "C",
            "D",
            "37°",
            "accent",
            32
           ],
           [
            "D",
            "A",
            "E",
            "41°",
            "claim",
            28
           ]
          ]
         },
         {
          "zh": "因 $AC$ 為直徑得 $\\angle ADC = 90^\\circ$，故 $\\angle CDE = 90^\\circ - 41^\\circ = 49^\\circ$。",
          "en": "Diameter $AC$ gives $\\angle ADC = 90^\\circ$, so $\\angle CDE = 90^\\circ - 41^\\circ = 49^\\circ$.",
          "mathLines": [
           "\\angle ADC = 90^\\circ",
           "\\angle CDE = 90^\\circ - 41^\\circ = 49^\\circ"
          ],
          "ref": "(∠ in semi-circle)",
          "arcs": [
           [
            "D",
            "A",
            "C",
            "90°",
            "accent",
            16
           ],
           [
            "D",
            "C",
            "E",
            "49°",
            "claim",
            28
           ]
          ],
          "final": true,
          "answer": "∠CDE = 49° (D)"
         }
        ],
        "cx": 197.938,
        "cy": 204.0,
        "r": 155.938,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "D",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"122.0\" cy=\"128.0\" r=\"74.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"118.4\" y1=\"50.0\" x2=\"202.0\" y2=\"74.0\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"48.0\" y1=\"128.0\" x2=\"196.0\" y2=\"128.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"111.7\" y1=\"201.3\" x2=\"142.4\" y2=\"56.9\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"48.0\" y1=\"128.0\" x2=\"142.4\" y2=\"56.9\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"196.0\" y1=\"128.0\" x2=\"142.4\" y2=\"56.9\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 152.0,69.6 A 16.0,16.0 0 0 1 139.1,72.5\"/><circle cx=\"48.0\" cy=\"128.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"35.0\" y=\"132.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"196.0\" cy=\"128.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"208.0\" y=\"132.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"142.4\" cy=\"56.9\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"142.4\" y=\"43.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"111.7\" cy=\"201.3\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"105.7\" y=\"216.3\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"127.3\" cy=\"128.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"119.3\" y=\"117.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text><circle cx=\"202.0\" cy=\"74.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"212.0\" y=\"80.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">T</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     }
    ],
    [
     {
      "id": "ex2-m28",
      "type": "mc",
      "topic": "ex02",
      "unit": 14,
      "subtopic": "tangents",
      "difficulty": 3,
      "code": "EX2-Q28",
      "source": "S5 Term 1 Exam Practice 2 · Tangents to Circles",
      "stem": {
       "text": "In the figure, $ABCD$ is a circle. $AC$ and $BD$ intersect at the point $E$. $BD$ is produced to the point $T$ such that $TC$ is tangent to the circle. It is given that $AB // TC$. If $\\angle AED = 82^\\circ$ and $\\angle CTE = 24^\\circ$, then $\\angle ADE =$",
       "en": "In the figure, $ABCD$ is a circle. $AC$ and $BD$ intersect at the point $E$. $BD$ is produced to the point $T$ such that $TC$ is tangent to the circle. It is given that $AB // TC$. If $\\angle AED = 82^\\circ$ and $\\angle CTE = 24^\\circ$, then $\\angle ADE =$",
       "zh": "圖中 $ABCD$ 為一圓。$AC$ 與 $BD$ 相交於點 $E$。延長 $BD$ 至點 $T$ 使 $TC$ 為圓的切線。已知 $AB // TC$。若 $\\angle AED = 82^\\circ$ 及 $\\angle CTE = 24^\\circ$，則 $\\angle ADE =$"
      },
      "options": {
       "A": "$34^\\circ$.",
       "B": "$58^\\circ$.",
       "C": "$64^\\circ$.",
       "D": "$68^\\circ$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 平行線內錯角與同弓形圓周角",
          "en": "Step 1 · Parallel lines and same segment"
         },
         "math": "\\angle ABD = \\angle CTE = 24^\\circ\n\\Rightarrow \\angle BAC\n= 180^\\circ - (180^\\circ-82^\\circ) - 24^\\circ\n= 58^\\circ",
         "zh": "因 $AB // TC$，內錯角 $\\angle ABD = \\angle CTE = 24^\\circ$。在 $\\triangle ABE$ 中，$\\angle AEB = 98^\\circ$，故 $\\angle BAC = 58^\\circ$。",
         "en": "Since $AB // TC$, alternate angle $\\angle ABD = \\angle CTE = 24^\\circ$. In $\\triangle ABE$, $\\angle AEB = 98^\\circ$, so $\\angle BAC = 58^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 求 $\\angle DCT$ 並用交錯弓形圓周角",
          "en": "Step 2 · Find $\\angle DCT$ and apply alternate segment"
         },
         "math": "\\angle ACT = \\angle BAC = 58^\\circ\n\\angle ACD = \\angle ABD = 24^\\circ\n\\Rightarrow \\angle DCT\n= 58^\\circ - 24^\\circ\n= 34^\\circ",
         "zh": "由 $AB // TC$ 得 $\\angle ACT = 58^\\circ$，由同弓形圓周角得 $\\angle ACD = 24^\\circ$，相減得 $\\angle DCT = 34^\\circ$，再由交錯弓形圓周角得 $\\angle DAC = 34^\\circ$。",
         "en": "By $AB // TC$, $\\angle ACT = 58^\\circ$; by same segment, $\\angle ACD = 24^\\circ$, so $\\angle DCT = 34^\\circ$, giving $\\angle DAC = 34^\\circ$ by the alternate segment theorem."
        },
        {
         "title": {
          "zh": "第 3 步 · 在 $\\triangle ADE$ 中求 $\\angle ADE$",
          "en": "Step 3 · Find $\\angle ADE$ in $\\triangle ADE$"
         },
         "math": "\\angle ADE\n= 180^\\circ - 82^\\circ - 34^\\circ\n= 64^\\circ",
         "zh": "在 $\\triangle ADE$ 中，$\\angle ADE = 180^\\circ - 82^\\circ - 34^\\circ = 64^\\circ$。答案是 C。",
         "en": "In $\\triangle ADE$, $\\angle ADE = 180^\\circ - 82^\\circ - 34^\\circ = 64^\\circ$. The answer is C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "算出 $\\angle DAC=34^\\circ$ 後直接選作答案。",
         "en": "Stopped after finding $\\angle DAC = 34^\\circ$."
        },
        {
         "opt": "B",
         "zh": "誤把 $\\angle BAC=58^\\circ$ 當作 $\\angle ADE$。",
         "en": "Confused $\\angle BAC=58^\\circ$ with $\\angle ADE$."
        }
       ],
       "tip": {
        "zh": "兩次運用 $AB // TC$ 的內錯角：一次求 $\\angle ABD$，另一次把 $\\angle BAC$ 傳給 $\\angle ACT$。",
        "en": "Use alternate angles with $AB // TC$ twice: once for $\\angle ABD$ and once to transfer $\\angle BAC$ to $\\angle ACT$."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true,
          "hidden": true
         },
         "A": {
          "at": 48.078314
         },
         "B": {
          "at": 176.078314
         },
         "C": {
          "at": 292.078314
         },
         "D": {
          "at": 0.078314
         },
         "E": {
          "at": 1.775905,
          "r": 0.541158
         },
         "T": {
          "at": 358.866443,
          "r": 2.537219
         }
        },
        "segments": [
         [
          "A",
          "B"
         ],
         [
          "A",
          "C"
         ],
         [
          "B",
          "T"
         ],
         [
          "A",
          "D"
         ],
         [
          "C",
          "T"
         ]
        ],
        "intro": {
         "zh": "$TC$ 為圓的切線且 $AB // TC$，對角線 $AC$ 與 $BD$ 交於 $E$。已知 $\\angle AED = 82^\\circ$ 及 $\\angle CTE = 24^\\circ$，求 $\\angle ADE$。",
         "en": "$TC$ is tangent to the circle with $AB // TC$, $\\angle AED = 82^\\circ$ and $\\angle CTE = 24^\\circ$. Find $\\angle ADE$."
        },
        "givens": {
         "parallel": [
          [
           "A",
           "B"
          ],
          [
           "C",
           "T"
          ]
         ],
         "arcs": [
          [
           "E",
           "A",
           "D",
           "82°",
           "given",
           24
          ],
          [
           "T",
           "C",
           "E",
           "24°",
           "given",
           34
          ]
         ]
        },
        "goal": [
         [
          "D",
          "A",
          "E",
          "?",
          "goal",
          26
         ]
        ],
        "steps": [
         {
          "zh": "由 $AB // TC$ 得內錯角 $\\angle ABD = 24^\\circ$；又於 $\\triangle ABE$ 得 $\\angle BAC = 58^\\circ$。",
          "en": "Alternate angles ($AB // TC$) give $\\angle ABD = 24^\\circ$; $\\triangle ABE$ gives $\\angle BAC = 58^\\circ$.",
          "mathLines": [
           "\\angle ABD = 24^\\circ",
           "\\angle BAC = 180^\\circ - 98^\\circ - 24^\\circ = 58^\\circ"
          ],
          "ref": "(alt. ∠s, AB // TC; ∠ sum of △)",
          "polygons": [
           [
            "A",
            "B",
            "E"
           ]
          ],
          "arcs": [
           [
            "B",
            "A",
            "D",
            "24°",
            "accent",
            28
           ],
           [
            "A",
            "B",
            "C",
            "58°",
            "claim",
            26
           ]
          ]
         },
         {
          "zh": "再由 $AB // TC$ 得 $\\angle ACT = 58^\\circ$，減同弓形角 $\\angle ACD = 24^\\circ$ 得 $\\angle DCT = 34^\\circ$，故 $\\angle DAC = 34^\\circ$。",
          "en": "Parallel lines give $\\angle ACT = 58^\\circ$; subtract $\\angle ACD = 24^\\circ$ to get $\\angle DCT = 34^\\circ$, so $\\angle DAC = 34^\\circ$.",
          "mathLines": [
           "\\angle DCT = 58^\\circ - 24^\\circ = 34^\\circ",
           "\\angle DAC = \\angle DCT = 34^\\circ"
          ],
          "ref": "(alt. ∠s; ∠s in the same segment; ∠ in alt. segment)",
          "lines": [
           [
            "C",
            "D",
            "ink"
           ]
          ],
          "arcs": [
           [
            "C",
            "D",
            "T",
            "34°",
            "accent",
            28
           ],
           [
            "A",
            "D",
            "C",
            "34°",
            "claim",
            28
           ]
          ]
         },
         {
          "zh": "最後在 $\\triangle ADE$ 求得 $\\angle ADE = 180^\\circ - 82^\\circ - 34^\\circ = 64^\\circ$。",
          "en": "Finally in $\\triangle ADE$, $\\angle ADE = 180^\\circ - 82^\\circ - 34^\\circ = 64^\\circ$.",
          "mathLines": [
           "\\angle ADE = 180^\\circ - 82^\\circ - 34^\\circ = 64^\\circ"
          ],
          "ref": "(∠ sum of △)",
          "polygons": [
           [
            "A",
            "D",
            "E"
           ]
          ],
          "arcs": [
           [
            "D",
            "A",
            "E",
            "64°",
            "claim",
            26
           ]
          ],
          "final": true,
          "answer": "∠ADE = 64° (C)"
         }
        ],
        "cx": 137.003,
        "cy": 204.0,
        "r": 95.003,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "C",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"102.0\" cy=\"122.0\" r=\"70.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"148.8\" y1=\"70.0\" x2=\"32.2\" y2=\"117.1\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"148.8\" y1=\"70.0\" x2=\"128.2\" y2=\"186.9\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"32.2\" y1=\"117.1\" x2=\"279.6\" y2=\"125.8\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"148.8\" y1=\"70.0\" x2=\"172.0\" y2=\"122.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"128.2\" y1=\"186.9\" x2=\"279.6\" y2=\"125.8\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 158.0,121.5 A 14.0,14.0 0 0 1 166.3,109.2\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.25\" points=\"94.6,95.7 87.7,94.7 92.0,89.2\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.25\" points=\"199.8,154.2 206.7,155.2 202.4,160.7\"/><circle cx=\"148.8\" cy=\"70.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"157.5\" y=\"64.3\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"32.2\" cy=\"117.1\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"20.2\" y=\"120.1\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"128.2\" cy=\"186.9\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"128.2\" y=\"200.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"172.0\" cy=\"122.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"181.0\" y=\"111.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"279.6\" cy=\"125.8\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"248.0\" y=\"129.8\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">T</text><circle cx=\"139.9\" cy=\"120.9\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"130.9\" y=\"132.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex2-m29",
      "type": "mc",
      "topic": "ex02",
      "unit": 14,
      "subtopic": "tangents",
      "difficulty": 3,
      "code": "EX2-Q29",
      "source": "S5 Term 1 Exam Practice 2 · Tangents to Circles",
      "stem": {
       "text": "In the figure, $ABCD$ is a circle. $PA$ and $QB$ are the tangents to the circle at $A$ and $B$ respectively. If $\\angle ADC = 76^\\circ$, $\\angle CBQ = 41^\\circ$ and $\\angle DAP = 44^\\circ$, then $\\angle BCD =$",
       "en": "In the figure, $ABCD$ is a circle. $PA$ and $QB$ are the tangents to the circle at $A$ and $B$ respectively. If $\\angle ADC = 76^\\circ$, $\\angle CBQ = 41^\\circ$ and $\\angle DAP = 44^\\circ$, then $\\angle BCD =$",
       "zh": "圖中 $ABCD$ 為一圓。$PA$ 及 $QB$ 分別為圓於 $A$ 及 $B$ 的切線。若 $\\angle ADC = 76^\\circ$、$\\angle CBQ = 41^\\circ$ 及 $\\angle DAP = 44^\\circ$，則 $\\angle BCD =$"
      },
      "options": {
       "A": "$79^\\circ$.",
       "B": "$76^\\circ$.",
       "C": "$82^\\circ$.",
       "D": "$101^\\circ$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 用交錯弓形圓周角把切線角轉進圓內",
          "en": "Step 1 · Transfer tangent angles via alternate segment"
         },
         "math": "\\angle ACD = \\angle DAP = 44^\\circ\n\\angle BAC = \\angle CBQ = 41^\\circ",
         "zh": "由交錯弓形圓周角，切線 $PA$ 得 $\\angle ACD = 44^\\circ$，切線 $QB$ 得 $\\angle BAC = 41^\\circ$。",
         "en": "By the alternate segment theorem, tangent $PA$ gives $\\angle ACD = 44^\\circ$ and tangent $QB$ gives $\\angle BAC = 41^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 在 $\\triangle ACD$ 求 $\\angle CAD$ 並用圓內接四邊形",
          "en": "Step 2 · Find $\\angle CAD$ and use cyclic quad $ABCD$"
         },
         "math": "\\angle CAD\n= 180^\\circ - 76^\\circ - 44^\\circ\n= 60^\\circ\n\\Rightarrow \\angle BAD\n= 41^\\circ + 60^\\circ\n= 101^\\circ\n\\Rightarrow \\angle BCD\n= 180^\\circ - 101^\\circ\n= 79^\\circ",
         "zh": "於 $\\triangle ACD$ 得 $\\angle CAD = 60^\\circ$，故 $\\angle BAD = 101^\\circ$，由圓內接四邊形對角互補得 $\\angle BCD = 79^\\circ$。答案是 A。",
         "en": "In $\\triangle ACD$, $\\angle CAD = 60^\\circ$, so $\\angle BAD = 101^\\circ$. Opposite angles of cyclic quad $ABCD$ give $\\angle BCD = 79^\\circ$. The answer is A."
        }
       ],
       "traps": [
        {
         "opt": "D",
         "zh": "求出 $\\angle BAD=101^\\circ$ 後忘了用 $180^\\circ$ 相減。",
         "en": "Stopped at $\\angle BAD=101^\\circ$ instead of subtracting from $180^\\circ$."
        },
        {
         "opt": "C",
         "zh": "把 $\\angle CBQ$ 與 $\\angle DAP$ 方向搞反。",
         "en": "Reversed the two tangent angles."
        }
       ],
       "tip": {
        "zh": "切線條件配交錯弓形圓周角可以把 $\\angle DAP$ 換成 $\\angle ACD$、$\\angle CBQ$ 換成 $\\angle BAC$，再與 $\\angle ADC$ 匯聚到 $\\angle BAD$。",
        "en": "Use the alternate segment theorem on both tangents to bring all angles around vertex $A$ and $\\triangle ACD$."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true,
          "hidden": true
         },
         "A": {
          "at": 303.294341
         },
         "B": {
          "at": 233.294341
         },
         "C": {
          "at": 151.294341
         },
         "D": {
          "at": 31.294341
         },
         "P": {
          "at": 345.281553,
          "r": 1.345362
         },
         "Q": {
          "at": 191.307129,
          "r": 1.345362
         }
        },
        "segments": [
         [
          "A",
          "B"
         ],
         [
          "B",
          "C"
         ],
         [
          "C",
          "D"
         ],
         [
          "D",
          "A"
         ],
         [
          "A",
          "C"
         ],
         [
          "A",
          "P"
         ],
         [
          "B",
          "Q"
         ]
        ],
        "intro": {
         "zh": "$PA$ 與 $QB$ 分別切圓於 $A$ 及 $B$，已知 $\\angle ADC = 76^\\circ$、$\\angle CBQ = 41^\\circ$ 及 $\\angle DAP = 44^\\circ$，求 $\\angle BCD$。",
         "en": "$PA$ and $QB$ are tangents at $A$ and $B$. Given $\\angle ADC = 76^\\circ$, $\\angle CBQ = 41^\\circ$ and $\\angle DAP = 44^\\circ$, find $\\angle BCD$."
        },
        "givens": {
         "arcs": [
          [
           "D",
           "A",
           "C",
           "76°",
           "given",
           24
          ],
          [
           "B",
           "C",
           "Q",
           "41°",
           "given",
           28
          ],
          [
           "A",
           "D",
           "P",
           "44°",
           "given",
           28
          ]
         ]
        },
        "goal": [
         [
          "C",
          "B",
          "D",
          "?",
          "goal",
          26
         ]
        ],
        "steps": [
         {
          "zh": "分別對切線 $PA$ 及 $QB$ 應用交錯弓形圓周角，得 $\\angle ACD = 44^\\circ$ 及 $\\angle BAC = 41^\\circ$。",
          "en": "Apply the alternate segment theorem to tangents $PA$ and $QB$: $\\angle ACD = 44^\\circ$ and $\\angle BAC = 41^\\circ$.",
          "mathLines": [
           "\\angle ACD = 44^\\circ, \\quad \\angle BAC = 41^\\circ"
          ],
          "ref": "(∠ in alt. segment)",
          "arcs": [
           [
            "C",
            "A",
            "D",
            "44°",
            "claim",
            26
           ],
           [
            "A",
            "B",
            "C",
            "41°",
            "accent",
            30
           ]
          ]
         },
         {
          "zh": "於 $\\triangle ACD$ 得 $\\angle CAD = 60^\\circ$，合算 $\\angle BAD = 101^\\circ$，再由圓內接四邊形對角互補得 $\\angle BCD = 79^\\circ$。",
          "en": "In $\\triangle ACD$, $\\angle CAD = 60^\\circ$, so $\\angle BAD = 101^\\circ$; opposite angles of cyclic $ABCD$ give $\\angle BCD = 79^\\circ$.",
          "mathLines": [
           "\\angle CAD = 180^\\circ - 76^\\circ - 44^\\circ = 60^\\circ",
           "\\angle BCD = 180^\\circ - (41^\\circ + 60^\\circ) = 79^\\circ"
          ],
          "ref": "(∠ sum of △; opp. ∠s, cyclic quad.)",
          "polygons": [
           [
            "A",
            "C",
            "D"
           ]
          ],
          "arcs": [
           [
            "A",
            "C",
            "D",
            "60°",
            "accent",
            26
           ],
           [
            "C",
            "B",
            "D",
            "79°",
            "claim",
            26
           ]
          ],
          "final": true,
          "answer": "∠BCD = 79° (A)"
         }
        ],
        "cx": 211.156,
        "cy": 204.0,
        "r": 128.222,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "A",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"114.0\" r=\"74.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"211.5\" y1=\"160.9\" x2=\"141.0\" y2=\"189.4\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"119.0\" y1=\"189.4\" x2=\"48.5\" y2=\"160.9\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"157.7\" y1=\"182.6\" x2=\"102.3\" y2=\"182.6\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"102.3\" y1=\"182.6\" x2=\"67.2\" y2=\"74.8\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"67.2\" y1=\"74.8\" x2=\"195.3\" y2=\"79.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"195.3\" y1=\"79.3\" x2=\"157.7\" y2=\"182.6\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 83.2,75.3 A 16.0,16.0 0 0 1 72.2,90.0\"/><circle cx=\"157.7\" cy=\"182.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"163.7\" y=\"197.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"102.3\" cy=\"182.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"96.3\" y=\"197.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"67.2\" cy=\"74.8\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"56.2\" y=\"71.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"195.3\" cy=\"79.3\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"206.8\" y=\"77.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"211.5\" cy=\"160.9\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"221.5\" y=\"156.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text><circle cx=\"48.5\" cy=\"160.9\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"38.5\" y=\"156.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">Q</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex2-m30",
      "type": "mc",
      "topic": "ex02",
      "unit": 14,
      "subtopic": "tangents",
      "difficulty": 3,
      "code": "EX2-Q30",
      "source": "S5 Term 1 Exam Practice 2 · Tangents to Circles",
      "stem": {
       "text": "In the figure, $O$ is the centre of the circle $ABC$. $DE$ is the tangent to the circle at $A$. If $AB$ is the angle bisector of $\\angle CAE$ and $\\angle BOC = 116^\\circ$, then $\\angle ACO =$",
       "en": "In the figure, $O$ is the centre of the circle $ABC$. $DE$ is the tangent to the circle at $A$. If $AB$ is the angle bisector of $\\angle CAE$ and $\\angle BOC = 116^\\circ$, then $\\angle ACO =$",
       "zh": "圖中 $O$ 為圓 $ABC$ 的圓心。$DE$ 為圓於 $A$ 的切線。若 $AB$ 是 $\\angle CAE$ 的角平分線且 $\\angle BOC = 116^\\circ$，則 $\\angle ACO =$"
      },
      "options": {
       "A": "$24^\\circ$.",
       "B": "$26^\\circ$.",
       "C": "$29^\\circ$.",
       "D": "$32^\\circ$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 圓心角是圓周角兩倍並利用角平分線",
          "en": "Step 1 · Angle at centre and angle bisector"
         },
         "math": "\\angle BAC\n= \\frac{116^\\circ}{2}\n= 58^\\circ\n\\Rightarrow \\angle BAE\n= \\angle BAC\n= 58^\\circ",
         "zh": "圓周角 $\\angle BAC = \\frac{1}{2}\\angle BOC = 58^\\circ$；因 $AB$ 平分 $\\angle CAE$，故 $\\angle BAE = 58^\\circ$。",
         "en": "Angle at circumference $\\angle BAC = \\frac{1}{2}\\angle BOC = 58^\\circ$. Since $AB$ bisects $\\angle CAE$, $\\angle BAE = 58^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 交錯弓形圓周角與等腰 $\\triangle OBC$",
          "en": "Step 2 · Alternate segment theorem and isosceles $\\triangle OBC$"
         },
         "math": "\\angle ACB = \\angle BAE = 58^\\circ\n\\angle OCB\n= \\frac{180^\\circ - 116^\\circ}{2}\n= 32^\\circ\n\\Rightarrow \\angle ACO\n= 58^\\circ - 32^\\circ\n= 26^\\circ",
         "zh": "由交錯弓形圓周角得 $\\angle ACB = 58^\\circ$；又在等腰 $\\triangle OBC$ 中 $\\angle OCB = 32^\\circ$，故 $\\angle ACO = 58^\\circ - 32^\\circ = 26^\\circ$。答案是 B。",
         "en": "By the alternate segment theorem, $\\angle ACB = 58^\\circ$. In isosceles $\\triangle OBC$, $\\angle OCB = 32^\\circ$, so $\\angle ACO = 58^\\circ - 32^\\circ = 26^\\circ$. The answer is B."
        }
       ],
       "traps": [
        {
         "opt": "D",
         "zh": "誤把 $\\angle OCB=32^\\circ$ 當作 $\\angle ACO$。",
         "en": "Confused $\\angle OCB=32^\\circ$ with $\\angle ACO$."
        },
        {
         "opt": "C",
         "zh": "錯把 $58^\\circ$ 直接除以 $2$。",
         "en": "Halved $58^\\circ$ directly."
        }
       ],
       "tip": {
        "zh": "亦可在 $\\triangle OAC$ 中直接算：由 $\\angle BAE=58^\\circ$ 得圓心角 $\\angle AOB=116^\\circ$，故 $\\angle AOC = 360^\\circ-116^\\circ-116^\\circ=128^\\circ$，等腰底角 $\\angle ACO = (180^\\circ-128^\\circ)/2 = 26^\\circ$！",
        "en": "Alternatively, in $\\triangle OAC$, $\\angle AOB = 2\\angle ACB = 116^\\circ$, so $\\angle AOC = 128^\\circ$ and $\\angle ACO = (180^\\circ-128^\\circ)/2 = 26^\\circ$."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true
         },
         "A": {
          "at": 270.333489
         },
         "B": {
          "at": 26.333489
         },
         "C": {
          "at": 142.333489
         },
         "D": {
          "at": 220.13906,
          "r": 1.56205
         },
         "E": {
          "at": 320.527918,
          "r": 1.56205
         }
        },
        "segments": [
         [
          "D",
          "E"
         ],
         [
          "A",
          "B"
         ],
         [
          "B",
          "C"
         ],
         [
          "C",
          "A"
         ],
         [
          "O",
          "B"
         ],
         [
          "O",
          "C"
         ]
        ],
        "intro": {
         "zh": "$DE$ 切圓於 $A$，$AB$ 平分 $\\angle CAE$，且 $\\angle BOC = 116^\\circ$，求 $\\angle ACO$。",
         "en": "$DE$ is tangent at $A$, $AB$ bisects $\\angle CAE$, and $\\angle BOC = 116^\\circ$. Find $\\angle ACO$."
        },
        "givens": {
         "arcs": [
          [
           "O",
           "B",
           "C",
           "116°",
           "given",
           24
          ]
         ]
        },
        "goal": [
         [
          "C",
          "A",
          "O",
          "?",
          "goal",
          30
         ]
        ],
        "steps": [
         {
          "zh": "由圓心角與圓周角關係得 $\\angle BAC = 58^\\circ$，因 $AB$ 平分 $\\angle CAE$ 得 $\\angle BAE = 58^\\circ$。",
          "en": "Angle at circumference $\\angle BAC = 58^\\circ$; since $AB$ bisects $\\angle CAE$, $\\angle BAE = 58^\\circ$.",
          "mathLines": [
           "\\angle BAC = \\frac{116^\\circ}{2} = 58^\\circ",
           "\\angle BAE = \\angle BAC = 58^\\circ"
          ],
          "ref": "(∠ at centre twice ∠ at circumference)",
          "arcs": [
           [
            "A",
            "B",
            "C",
            "58°",
            "claim",
            26
           ],
           [
            "A",
            "B",
            "E",
            "58°",
            "accent",
            28
           ]
          ]
         },
         {
          "zh": "由交錯弓形圓周角得 $\\angle ACB = 58^\\circ$；又於等腰 $\\triangle OBC$ 得 $\\angle OCB = 32^\\circ$，相減即得 $\\angle ACO = 26^\\circ$。",
          "en": "Alternate segment gives $\\angle ACB = 58^\\circ$. In isosceles $\\triangle OBC$, $\\angle OCB = 32^\\circ$, so $\\angle ACO = 26^\\circ$.",
          "mathLines": [
           "\\angle ACB = 58^\\circ",
           "\\angle OCB = \\frac{180^\\circ - 116^\\circ}{2} = 32^\\circ",
           "\\angle ACO = 58^\\circ - 32^\\circ = 26^\\circ"
          ],
          "ref": "(∠ in alt. segment; base ∠s, isos. △)",
          "radii": [
           "B",
           "C"
          ],
          "polygons": [
           [
            "O",
            "B",
            "C"
           ]
          ],
          "arcs": [
           [
            "C",
            "O",
            "B",
            "32°",
            "accent",
            34
           ],
           [
            "C",
            "A",
            "O",
            "26°",
            "claim",
            30
           ]
          ],
          "final": true,
          "answer": "∠ACO = 26° (B)"
         }
        ],
        "cx": 209.185,
        "cy": 203.512,
        "r": 140.002,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "B",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"120.0\" r=\"76.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"205.0\" y1=\"196.0\" x2=\"55.0\" y2=\"196.0\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"130.0\" y1=\"196.0\" x2=\"198.3\" y2=\"86.7\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"196.0\" x2=\"70.1\" y2=\"73.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"198.3\" y1=\"86.7\" x2=\"70.1\" y2=\"73.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"120.0\" x2=\"198.3\" y2=\"86.7\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"120.0\" x2=\"70.1\" y2=\"73.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"120.0\" x2=\"130.0\" y2=\"196.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 117.4,110.1 A 16.0,16.0 0 0 1 144.4,113.0\"/><text x=\"133.0\" y=\"95.2\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">116°</text><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 84.3,84.3 A 18.0,18.0 0 0 1 78.0,89.4\"/><circle cx=\"130.0\" cy=\"120.0\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"118.0\" y=\"125.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"130.0\" cy=\"196.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"130.0\" y=\"211.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"198.3\" cy=\"86.7\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"210.0\" y=\"85.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"70.1\" cy=\"73.2\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"59.9\" y=\"69.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><text x=\"215.0\" y=\"200.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text><text x=\"45.0\" y=\"200.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     }
    ],
    [
     {
      "id": "ex2-m31",
      "type": "mc",
      "topic": "ex02",
      "unit": 11,
      "subtopic": "quadratic-inequalities",
      "difficulty": 3,
      "code": "EX2-Q31",
      "source": "S5 Term 1 Exam Practice 2 · Quadratic Inequalities",
      "stem": {
       "text": "Let $k$ be a non-zero constant. Find the range of values of $k$ such that $kx^2+6x+k < 0$ for any real number $x$.",
       "en": "Let $k$ be a non-zero constant. Find the range of values of $k$ such that $kx^2+6x+k < 0$ for any real number $x$.",
       "zh": "設 $k$ 為非零常數。求 $k$ 值的範圍，使得對任意實數 $x$，均有 $kx^2+6x+k < 0$。"
      },
      "options": {
       "A": "$k < -3$ or $k > 3$",
       "B": "$-3 < k < 3$",
       "C": "$k > 3$",
       "D": "$k < -3$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 檢查開口方向條件",
          "en": "Step 1 · Check the opening direction"
         },
         "math": "k < 0",
         "zh": "要使二次函數對所有實數 $x$ 恆小於 $0$，拋物線必須開口向下，即 $k < 0$。",
         "en": "For a quadratic expression to be negative for all real $x$, it must open downward, so $k < 0$."
        },
        {
         "title": {
          "zh": "第 2 步 · 配合無實根條件 $\\Delta < 0$",
          "en": "Step 2 · Apply $\\Delta < 0$ and intersect"
         },
         "math": "6^2 - 4(k)(k) < 0\n\\Rightarrow k^2 > 9\n\\Rightarrow k < -3 \\text{ or } k > 3",
         "zh": "同時曲線不能觸及 $x$ 軸，故 $\\Delta < 0$ 得 $k<-3$ 或 $k>3$；結合 $k<0$ 得 $k < -3$。答案是 D。",
         "en": "Also $\\Delta < 0$ gives $36 - 4k^2 < 0$, so $k<-3$ or $k>3$. Combining with $k<0$ yields $k < -3$. The answer is D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "只解了 $\\Delta < 0$ 而忘了加上 $k < 0$ 的條件。",
         "en": "Solved $\\Delta < 0$ but forgot the leading-coefficient condition $k<0$."
        },
        {
         "opt": "B",
         "zh": "誤把 $\\Delta < 0$ 的方向搞反成 $k^2 < 9$。",
         "en": "Reversed the inequality sign in $36 - 4k^2 < 0$."
        }
       ],
       "tip": {
        "zh": "二次項係數含未知數 $k$ 時，一定要同時寫出開口方向（$k<0$）與判別式（$\\Delta<0$），否則會多出正區間 $k>3$。",
        "en": "When the leading coefficient contains $k$, you must check BOTH $k<0$ (opening downward) and $\\Delta < 0$."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "ex2-m32",
      "type": "mc",
      "topic": "ex02",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 3,
      "code": "EX2-Q32",
      "source": "S5 Term 1 Exam Practice 2 · Probability",
      "stem": {
       "text": "There are $2$ green cups, $6$ blue cups and $7$ red cups in a box. If $4$ cups are randomly drawn from the box at the same time, find the probability that at least $1$ blue cup is drawn.",
       "en": "There are $2$ green cups, $6$ blue cups and $7$ red cups in a box. If $4$ cups are randomly drawn from the box at the same time, find the probability that at least $1$ blue cup is drawn.",
       "zh": "盒內有 $2$ 隻綠杯、$6$ 隻藍杯及 $7$ 隻紅杯。若同時從盒中隨機抽出 $4$ 隻杯，求抽出至少 $1$ 隻藍杯的概率。"
      },
      "options": {
       "A": "$\\frac{6}{65}$",
       "B": "$\\frac{1}{91}$",
       "C": "$\\frac{59}{65}$",
       "D": "$\\frac{90}{91}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 計算「一隻藍杯都沒有」的概率",
          "en": "Step 1 · Find the probability of no blue cups"
         },
         "math": "P(\\text{no blue})\n= \\frac{C^{9}_4}{C^{15}_4}\n= \\frac{126}{1365}\n= \\frac{6}{65}",
         "zh": "共 $15$ 隻杯中非藍杯有 $2+7=9$ 隻；全不抽到藍杯的概率為 $\\frac{C^9_4}{C^{15}_4}=\\frac{6}{65}$。",
         "en": "Among $15$ cups, $2+7=9$ are non-blue. The probability of drawing no blue cups is $\\frac{C^9_4}{C^{15}_4}=\\frac{6}{65}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 用互補事件求至少 $1$ 隻藍杯",
          "en": "Step 2 · Subtract from $1$"
         },
         "math": "1 - \\frac{6}{65} = \\frac{59}{65}",
         "zh": "故至少抽中 $1$ 隻藍杯的概率為 $1 - \\frac{6}{65} = \\frac{59}{65}$。答案是 C。",
         "en": "Thus the probability of at least $1$ blue cup is $1 - \\frac{6}{65} = \\frac{59}{65}$. The answer is C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "算出沒有藍杯的概率 $\\frac{6}{65}$ 後忘了用 $1$ 減去。",
         "en": "Found the probability of no blue cups instead of subtracting from $1$."
        },
        {
         "opt": "D",
         "zh": "誤只從紅杯算 $C^7_4$ 而漏了綠杯（得 $1-\\frac{35}{1365}=\\frac{38}{39}$）。",
         "en": "Forgot to include the green cups among the non-blue cups."
        }
       ],
       "tip": {
        "zh": "「至少 $1$ 隻」一律先算「$0$ 隻（全從非藍杯選）」，再用 $1$ 減去。",
        "en": "For 'at least one', compute the 'none' case from the non-blue cups and subtract from $1$."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "ex2-m33",
      "type": "mc",
      "topic": "ex02",
      "unit": 16,
      "subtopic": "combination",
      "difficulty": 3,
      "code": "EX2-Q33",
      "source": "S5 Term 1 Exam Practice 2 · Combination",
      "stem": {
       "text": "A committee of $5$ members is formed from $6$ boys and $8$ girls. If the committee must consist of at least $2$ boys and at least $2$ girls, how many different committees can be formed?",
       "en": "A committee of $5$ members is formed from $6$ boys and $8$ girls. If the committee must consist of at least $2$ boys and at least $2$ girls, how many different committees can be formed?",
       "zh": "從 $6$ 名男生及 $8$ 名女生中選出 $5$ 人組成一個委員會。若委員會須包含至少 $2$ 名男生及至少 $2$ 名女生，問可組成多少個不同的委員會？"
      },
      "options": {
       "A": "$1400$",
       "B": "$2002$",
       "C": "$560$",
       "D": "$840$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 列出所有符合條件的人數分配",
          "en": "Step 1 · List all valid gender splits"
         },
         "math": "(3\\text{ boys}, 2\\text{ girls}) \\text{ or } (2\\text{ boys}, 3\\text{ girls})",
         "zh": "共選 $5$ 人且男女皆至少 $2$ 人，只有「$3$ 男 $2$ 女」及「$2$ 男 $3$ 女」兩種情況。",
         "en": "Choosing $5$ members with at least $2$ of each leaves only $(3\\text{ boys}, 2\\text{ girls})$ and $(2\\text{ boys}, 3\\text{ girls})$."
        },
        {
         "title": {
          "zh": "第 2 步 · 分別計算組合數並相加",
          "en": "Step 2 · Compute and sum the combinations"
         },
         "math": "C^6_3 C^8_2 + C^6_2 C^8_3\n= 20\\times 28 + 15\\times 56\n= 560 + 840\n= 1400",
         "zh": "兩類互斥情況相加得 $560 + 840 = 1400$。答案是 A。",
         "en": "Adding the two cases gives $560 + 840 = 1400$. The answer is A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "忽略男女名額限制，直接算 $C^{14}_5=2002$。",
         "en": "Ignored the constraints and computed $C^{14}_5=2002$."
        },
        {
         "opt": "D",
         "zh": "只計算了「$2$ 男 $3$ 女」單一情況。",
         "en": "Counted only the $(2\\text{ boys}, 3\\text{ girls})$ case."
        }
       ],
       "tip": {
        "zh": "亦可用補集驗算：總數 $C^{14}_5 = 2002$ 減去 $0$ 男 $5$ 女、$1$ 男 $4$ 女、$4$ 男 $1$ 女及 $5$ 男 $0$ 女，結果同樣是 $1400$。",
        "en": "You can cross-check by subtracting the $0$-boy, $1$-boy, $4$-boy, and $5$-boy cases from $C^{14}_5 = 2002$."
       }
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "ex2-m34",
      "type": "mc",
      "topic": "ex02",
      "unit": 16,
      "subtopic": "permutation",
      "difficulty": 3,
      "code": "EX2-Q34",
      "source": "S5 Term 1 Exam Practice 2 · Permutation",
      "stem": {
       "text": "$5$ adults and $3$ children stand in a row for a photograph. If all $3$ children must stand next to each other, how many different arrangements can be formed?",
       "en": "$5$ adults and $3$ children stand in a row for a photograph. If all $3$ children must stand next to each other, how many different arrangements can be formed?",
       "zh": "$5$ 名成人及 $3$ 名小童排成一橫行拍照。若該 $3$ 名小童必須全部相鄰而立，問可排出多少種不同的排列方式？"
      },
      "options": {
       "A": "$720$",
       "B": "$4320$",
       "C": "$1440$",
       "D": "$40\\,320$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 把 $3$ 名小童綁成一個整體",
          "en": "Step 1 · Group the 3 children into one unit"
         },
         "math": "(5+1)! = 6! = 720",
         "zh": "將 $3$ 名小童視為 $1$ 個單位，與 $5$ 名成人共 $6$ 個單位排列，有 $6!$ 種排法。",
         "en": "Treat the $3$ children as $1$ block, giving $5+1=6$ units to arrange in $6!$ ways."
        },
        {
         "title": {
          "zh": "第 2 步 · 乘以小童內部的排列數",
          "en": "Step 2 · Multiply by internal arrangements of the children"
         },
         "math": "6! \\times 3! = 720 \\times 6 = 4320",
         "zh": "小童內部還可互換次序，有 $3!$ 種排法，故總數為 $720 \\times 6 = 4320$。答案是 B。",
         "en": "The $3$ children can be ordered internally in $3!$ ways, giving $720 \\times 6 = 4320$. The answer is B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "綁成一團後忘記乘以小童內部的 $3!$。",
         "en": "Forgot to multiply by $3!$ for ordering the children inside the block."
        },
        {
         "opt": "D",
         "zh": "忽略相鄰限制，直接計算 $8! = 40\\,320$。",
         "en": "Computed $8!$ without the adjacency restriction."
        }
       ],
       "tip": {
        "zh": "「必須全部相鄰」用捆綁法（打包當成 1 個整體），最後別忘了乘以包內的排列階乘 $3!$。",
        "en": "For 'must stand together', bundle them into one block and remember to multiply by the internal $3!$ arrangements."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "ex2-m35",
      "type": "mc",
      "topic": "ex02",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 3,
      "code": "EX2-Q35",
      "source": "S5 Term 1 Exam Practice 2 · Probability",
      "stem": {
       "text": "Alex, Ben and $5$ other students queue in a straight line randomly. Find the probability that Alex and Ben stand next to each other.",
       "en": "Alex, Ben and $5$ other students queue in a straight line randomly. Find the probability that Alex and Ben stand next to each other.",
       "zh": "亞歷、阿斌及另外 $5$ 名學生隨機排成一直線。求亞歷與阿斌相鄰而立的概率。"
      },
      "options": {
       "A": "$\\frac{1}{7}$",
       "B": "$\\frac{1}{6}$",
       "C": "$\\frac{2}{7}$",
       "D": "$\\frac{5}{7}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 計算全體排列數與相鄰排列數",
          "en": "Step 1 · Count total and adjacent permutations"
         },
         "math": "\\text{Total} = 7!\n\\text{Adjacent} = 6! \\times 2!",
         "zh": "共 $7$ 人排成一列有 $7!$ 種排法；將亞歷與阿斌捆綁成 $1$ 個單位（內部 $2!$ 種排法），共 $6!\\times 2!$ 種。",
         "en": "There are $7!$ total queues. Bundling Alex and Ben together (with $2!$ internal orders) gives $6!\\times 2!$ favourable queues."
        },
        {
         "title": {
          "zh": "第 2 步 · 計算概率",
          "en": "Step 2 · Divide to get the probability"
         },
         "math": "\\frac{6! \\times 2!}{7!} = \\frac{2}{7}",
         "zh": "相除約簡得 $\\frac{2}{7}$。答案是 C。",
         "en": "Dividing and cancelling $6!$ gives $\\frac{2}{7}$. The answer is C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "忘記兩人可以交換左右位置（得出 $\\frac{1}{7}$）。",
         "en": "Forgot the factor of $2!$ for swapping Alex and Ben."
        },
        {
         "opt": "D",
         "zh": "求成兩人不相鄰的概率 $1 - \\frac{2}{7} = \\frac{5}{7}$。",
         "en": "Found the probability that they are not adjacent."
        }
       ],
       "tip": {
        "zh": "沒有指定「誰在誰前面」只問「相鄰」，兩人可交換位置，記得乘以 $2!$。",
        "en": "When order between the two adjacent people is not fixed, remember the factor of $2!$."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "ex2-m36",
      "type": "mc",
      "topic": "ex02",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 3,
      "code": "EX2-Q36",
      "source": "S5 Term 1 Exam Practice 2 · Probability",
      "stem": {
       "text": "A box contains $4$ white balls, $3$ black balls and $5$ orange balls. If two balls are drawn randomly from the box one by one without replacement, find the probability that the two balls are of different colours.",
       "en": "A box contains $4$ white balls, $3$ black balls and $5$ orange balls. If two balls are drawn randomly from the box one by one without replacement, find the probability that the two balls are of different colours.",
       "zh": "盒內有 $4$ 個白球、$3$ 個黑球及 $5$ 個橙球。若不放回地從盒中逐一隨機抽出兩個球，求兩個球顏色不同的概率。"
      },
      "options": {
       "A": "$\\frac{19}{66}$",
       "B": "$\\frac{47}{72}$",
       "C": "$\\frac{25}{72}$",
       "D": "$\\frac{47}{66}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先求兩球同色的概率",
          "en": "Step 1 · Find the probability of the same colour"
         },
         "math": "P(\\text{same colour})\n= \\frac{4}{12}\\cdot\\frac{3}{11} + \\frac{3}{12}\\cdot\\frac{2}{11} + \\frac{5}{12}\\cdot\\frac{4}{11}\n= \\frac{12+6+20}{132}\n= \\frac{19}{66}",
         "zh": "共有 $12$ 個球；同色共有全白、全黑、全橙三種，合計 $\\frac{38}{132} = \\frac{19}{66}$。",
         "en": "There are $12$ balls; the same-colour cases (both white, both black, both orange) sum to $\\frac{38}{132} = \\frac{19}{66}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 用 $1$ 減去同色概率",
          "en": "Step 2 · Subtract from $1$"
         },
         "math": "1 - \\frac{19}{66} = \\frac{47}{66}",
         "zh": "不同顏色的概率為 $1 - \\frac{19}{66} = \\frac{47}{66}$。答案是 D。",
         "en": "The probability of different colours is $1 - \\frac{19}{66} = \\frac{47}{66}$. The answer is D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "算出同色概率 $\\frac{19}{66}$ 後忘記用 $1$ 減去。",
         "en": "Stopped at the same-colour probability $\\frac{19}{66}$."
        },
        {
         "opt": "B",
         "zh": "誤把第二次抽球的分母保持 $12$（有放回算法得 $\\frac{94}{144}=\\frac{47}{72}$）。",
         "en": "Used denominator $12$ on the second draw as if with replacement."
        }
       ],
       "tip": {
        "zh": "三種顏色要抽「不同色」有 $6$ 種有序配對，用「$1 -$ 同色（只有 $3$ 種）」最不容易算漏。",
        "en": "Computing $1 - P(\\text{same colour})$ avoids listing all $6$ ordered different-colour pairs."
       }
      },
      "answer": "D",
      "verify": "checked"
     }
    ]
   ]
  }
 ],
 "stats": {
  "mc": 36,
  "long": 0,
  "cards": 0,
  "pages": 12
 }
};
