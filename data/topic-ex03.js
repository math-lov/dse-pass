// 自動生成，請勿手改（來源：data/learn/；重新生成：python tools/make_learn_data.py）
window.LEARN_TOPIC_EX03 = {
 "id": "ex03",
 "stage": 3,
 "unit": 5,
 "subtopic": "term1-exam-practice",
 "source": "S5 Term 1 Exam Practice 3",
 "name": {
  "zh": "卷二模擬練習 3（36 題 MC）",
  "en": "Paper 2 Practice 3 (36 MCQs)"
 },
 "intro": {
  "zh": "上學期考試卷二模擬練習第 3 份，共 36 題多項選擇題（甲部 24 題＋乙部 12 題），涵蓋中五上學期核心課題，直接開始作答並附逐步題解（圓形題附互動圖解）。",
  "en": "1st Term Exam Paper 2 Practice 3: 36 MCQs (Section A Q1–24, Section B Q25–36) covering S5 Term 1 topics. Go straight to the questions with worked solutions and animated circle explanations."
 },
 "pdf": "papers/s5-t1-p2-set3.pdf",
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
   "id": "ex03-1",
   "title": {
    "zh": "甲部 · 第 1 至 24 題",
    "en": "Section A · Questions 1–24"
   },
   "cards": [],
   "long": [],
   "pages": [
    [
     {
      "id": "ex3-m01",
      "type": "mc",
      "topic": "ex03",
      "unit": 5,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "EX3-Q01",
      "source": "S5 Term 1 Exam Practice 3 · Quadratic Equations",
      "stem": {
       "text": "Let $m$ be a constant. Solve $(x-2m)(x+m)=2(x-2m)$.",
       "en": "Let $m$ be a constant. Solve $(x-2m)(x+m)=2(x-2m)$.",
       "zh": "設 $m$ 為常數。解 $(x-2m)(x+m)=2(x-2m)$。"
      },
      "options": {
       "A": "$x=2-m$",
       "B": "$x=2m$ or $x=2-m$",
       "C": "$x=2m$ or $x=-m-2$",
       "D": "$x=-2m$ or $x=2-m$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 移項並抽出公因式",
          "en": "Step 1 · Transpose and factor out the common factor"
         },
         "math": "(x-2m)(x+m)-2(x-2m)=0\n\\Rightarrow (x-2m)(x+m-2)=0",
         "zh": "兩邊都有 $x-2m$，直接約去會漏掉它等於零的情況。把 $2(x-2m)$ 移到左邊並抽出公因式 $(x-2m)$。",
         "en": "Both sides contain $x-2m$. Cancelling could lose the case where it is zero. Move $2(x-2m)$ to the left side and factor out $(x-2m)$."
        },
        {
         "title": {
          "zh": "第 2 步 · 分別解兩個一次因式",
          "en": "Step 2 · Solve both linear factors"
         },
         "math": "x=2m \\text{ or } x=2-m",
         "zh": "令兩因式各自等於 $0$，得 $x=2m$ 或 $x=2-m$。答案是 B。",
         "en": "Setting each factor to zero gives $x=2m$ or $x=2-m$. The answer is B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "直接除以 $(x-2m)$ 而遺漏 $x=2m$。",
         "en": "Divided by $(x-2m)$ and lost $x=2m$."
        },
        {
         "opt": "C",
         "zh": "移項 $-2$ 到右邊時忘記變號。",
         "en": "Forgot to flip the sign of $-2$ when solving $x+m-2=0$."
        },
        {
         "opt": "D",
         "zh": "令 $x-2m=0$ 時，兩邊加上 $2m$ 才得 $x=2m$。",
         "en": "Add $2m$ to both sides of $x-2m=0$ to obtain $x=2m$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "取 $m=1$，原式移項後為 $(x-2)(x-1)=0$，檢查哪項同時給出 $2,1$。",
         "en": "Set $m=1$. Rearrangement gives $(x-2)(x-1)=0$. Check which choice gives both $2$ and $1$."
        }
       ],
       "tip": {
        "zh": "兩邊有共同因式 $(x-2m)$ 時不能約分，應移項抽公因式以保留所有根。",
        "en": "Factor out $(x-2m)$ after transposing instead of cancelling it from both sides."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "ex3-m02",
      "type": "mc",
      "topic": "ex03",
      "unit": 5,
      "subtopic": "quadratic-graphs",
      "difficulty": 1,
      "code": "EX3-Q02",
      "source": "S5 Term 1 Exam Practice 3 · Quadratic Graphs",
      "stem": {
       "text": "Which of the following equations may be represented by the graph as shown?",
       "en": "Which of the following equations may be represented by the graph as shown?",
       "zh": "下列哪一個方程可由圖中所示的圖像表示？"
      },
      "options": {
       "A": "$y=x^2+6x+5$",
       "B": "$y=-x^2+6x-5$",
       "C": "$y=x^2-6x-5$",
       "D": "$y=x^2-6x+5$"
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
         "math": "a>0, \\quad x=1 \\text{ or } x=5",
         "zh": "拋物線開口向上（$x^2$ 係數為正），且與 $x$ 軸交於 $1$ 及 $5$。",
         "en": "The parabola opens upward ($x^2$ coefficient is positive) with $x$-intercepts $1$ and $5$."
        },
        {
         "title": {
          "zh": "第 2 步 · 展開截距式",
          "en": "Step 2 · Expand from the roots"
         },
         "math": "y=(x-1)(x-5)=x^2-6x+5",
         "zh": "每個截點 $r$ 給出因式 $x-r$，再按選項和開口方向定首項係數。展開 $y=(x-1)(x-5)$ 得 $y=x^2-6x+5$（$y$ 截距為 $+5>0$）。答案是 D。",
         "en": "Each intercept $r$ gives a factor $x-r$. Use the choices and opening direction for the leading coefficient. Expanding $y=(x-1)(x-5)$ gives $y=x^2-6x+5$, matching the positive $y$-intercept. The answer is D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤用 $(x+1)(x+5)$ 而得到 $+6x$。",
         "en": "Used $(x+1)(x+5)$ with the wrong sign for the roots."
        },
        {
         "opt": "B",
         "zh": "忽略拋物線開口向上。",
         "en": "Ignored that the parabola opens upward."
        },
        {
         "opt": "C",
         "zh": "兩根的積為 $5$，所以首項係數為 $1$ 時常數應為正 $5$。",
         "en": "The roots multiply to $5$, so a monic quadratic must have constant term $+5$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "把截點 $x=1$ 代入四式，只有 B、D 得 $y=0$。圖像開口向上，故選二次項係數為正的 D。",
         "en": "At the intercept $x=1$, only B and D give $y=0$. The graph opens upwards, so choose D with a positive leading coefficient."
        }
       ],
       "tip": {
        "zh": "從圖像讀出兩根後寫 $y=a(x-r_1)(x-r_2)$，再用開口定符號、已知點定大小。",
        "en": "Use $y=a(x-r_1)(x-r_2)$. The opening gives the sign of $a$ and a known point fixes its magnitude."
       }
      },
      "answer": "D",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><defs><marker id=\"ar-ex3q02\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"5.2\" markerHeight=\"5.2\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#221f1c\"/></marker><clipPath id=\"cp-ex3q02\"><rect x=\"26.0\" y=\"24.0\" width=\"212.0\" height=\"212.0\"/></clipPath></defs><line x1=\"26.0\" y1=\"136.9\" x2=\"244.0\" y2=\"136.9\" stroke=\"#221f1c\" stroke-width=\"1.35\" marker-end=\"url(#ar-ex3q02)\"/><line x1=\"75.6\" y1=\"236.0\" x2=\"75.6\" y2=\"18.0\" stroke=\"#221f1c\" stroke-width=\"1.35\" marker-end=\"url(#ar-ex3q02)\"/><text x=\"250.0\" y=\"140.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">x</text><text x=\"75.6\" y=\"13.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">y</text><text x=\"65.6\" y=\"150.9\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6d655c\" font-weight=\"500\" font-style=\"italic\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">O</text><g clip-path=\"url(#cp-ex3q02)\"><polyline fill=\"none\" stroke=\"#24578a\" stroke-width=\"2.1\" points=\"26.0,-182.3 28.4,-167.4 30.7,-152.8 33.1,-138.5 35.4,-124.5 37.8,-110.8 40.1,-97.5 42.5,-84.4 44.8,-71.6 47.2,-59.1 49.6,-46.9 51.9,-35.0 54.3,-23.5 56.6,-12.2 59.0,-1.2 61.3,9.4 63.7,19.8 66.0,29.9 68.4,39.6 70.8,49.1 73.1,58.2 75.5,67.1 77.8,75.6 80.2,83.9 82.5,91.8 84.9,99.5 87.2,106.8 89.6,113.9 92.0,120.6 94.3,127.0 96.7,133.2 99.0,139.0 101.4,144.5 103.7,149.8 106.1,154.7 108.4,159.3 110.8,163.6 113.2,167.6 115.5,171.4 117.9,174.8 120.2,177.9 122.6,180.7 124.9,183.2 127.3,185.4 129.6,187.3 132.0,188.9 134.4,190.2 136.7,191.2 139.1,191.9 141.4,192.3 143.8,192.3 146.1,192.1 148.5,191.6 150.8,190.8 153.2,189.7 155.6,188.2 157.9,186.5 160.3,184.5 162.6,182.2 165.0,179.5 167.3,176.6 169.7,173.3 172.0,169.8 174.4,166.0 176.8,161.8 179.1,157.4 181.5,152.6 183.8,147.6 186.2,142.2 188.5,136.6 190.9,130.6 193.2,124.3 195.6,117.8 198.0,110.9 200.3,103.7 202.7,96.3 205.0,88.5 207.4,80.4 209.7,72.0 212.1,63.4 214.4,54.4 216.8,45.1 219.2,35.5 221.5,25.6 223.9,15.4 226.2,4.9 228.6,-5.9 230.9,-17.0 233.3,-28.4 235.6,-40.1 238.0,-52.1\"/></g><line x1=\"98.2\" y1=\"133.9\" x2=\"98.2\" y2=\"139.9\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><text x=\"98.2\" y=\"151.9\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">1</text><line x1=\"188.4\" y1=\"133.9\" x2=\"188.4\" y2=\"139.9\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><text x=\"188.4\" y=\"151.9\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">5</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex3-m03",
      "type": "mc",
      "topic": "ex03",
      "unit": 5,
      "subtopic": "discriminant",
      "difficulty": 2,
      "code": "EX3-Q03",
      "source": "S5 Term 1 Exam Practice 3 · Discriminant",
      "stem": {
       "text": "If the quadratic equation $x^2-4bx+12b=0$ has equal roots, then $b=$",
       "en": "If the quadratic equation $x^2-4bx+12b=0$ has equal roots, then $b=$",
       "zh": "若二次方程 $x^2-4bx+12b=0$ 有重根，則 $b=$"
      },
      "options": {
       "A": "$0$ or $3$.",
       "B": "$3$.",
       "C": "$0$ or $12$.",
       "D": "$12$."
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 令判別式等於零",
          "en": "Step 1 · Set $\\Delta = 0$"
         },
         "math": "\\Delta\n= (-4b)^2 - 4(1)(12b)\n= 16b^2 - 48b\n= 0",
         "zh": "重根表示兩個解重合，求根公式中的根號部分須為零。有重根表示判別式 $\\Delta = 0$，整理得 $16b^2 - 48b = 0$。",
         "en": "Equal roots coincide, so the square-root term in the quadratic formula must vanish. Equal roots mean $\\Delta = 0$, which simplifies to $16b^2 - 48b = 0$."
        },
        {
         "title": {
          "zh": "第 2 步 · 抽公因式求解",
          "en": "Step 2 · Factor out $16b$ to solve"
         },
         "math": "16b(b-3)=0\n\\Rightarrow b=0 \\text{ or } b=3",
         "zh": "抽公因式得 $16b(b-3)=0$，故 $b=0$ 或 $b=3$。答案是 A。",
         "en": "Factoring out $16b$ gives $16b(b-3)=0$, so $b=0$ or $b=3$. The answer is A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "兩邊同除以 $b$ 而漏了 $b=0$。",
         "en": "Divided by $b$ and dropped the solution $b=0$."
        },
        {
         "opt": "C",
         "zh": "計算 $(-4b)^2$ 時誤算成 $4b^2$ 而解出 $b=12$。",
         "en": "Squared $-4b$ as $4b^2$ instead of $16b^2$."
        },
        {
         "opt": "D",
         "zh": "代 $b=12$ 得 $16(12)(9)>0$，有兩個相異實根。",
         "en": "At $b=12$ the discriminant is $16(12)(9)>0$, giving two distinct real roots."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "代 $b=0,3$ 分別得 $x^2=0$ 和 $(x-6)^2=0$，均有重根。",
         "en": "The values $b=0,3$ give $x^2=0$ and $(x-6)^2=0$, both with repeated roots."
        }
       ],
       "tip": {
        "zh": "二次方程首項係數為 $1$（不含 $b$），故 $b=0$ 時仍為有效方程 $x^2=0$（有重根 $0$），不能捨去。",
        "en": "Since the leading coefficient is $1$ (not $b$), $b=0$ gives $x^2=0$, which is still a valid quadratic with equal roots."
       }
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "ex3-m04",
      "type": "mc",
      "topic": "ex03",
      "unit": 10,
      "subtopic": "straight-lines",
      "difficulty": 2,
      "code": "EX3-Q04",
      "source": "S5 Term 1 Exam Practice 3 · Straight Lines",
      "stem": {
       "text": "The straight line $L$ is perpendicular to the straight line $3x+2y-5=0$. If $L$ passes through $(6, -1)$, find the equation of $L$.",
       "en": "The straight line $L$ is perpendicular to the straight line $3x+2y-5=0$. If $L$ passes through $(6, -1)$, find the equation of $L$.",
       "zh": "直線 $L$ 垂直於直線 $3x+2y-5=0$。若 $L$ 通過 $(6, -1)$，求 $L$ 的方程。"
      },
      "options": {
       "A": "$2x-3y+15=0$",
       "B": "$3x+2y-16=0$",
       "C": "$2x-3y-15=0$",
       "D": "$2x+3y-9=0$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 求已知線斜率並取負倒數",
          "en": "Step 1 · Find the slope and its negative reciprocal"
         },
         "math": "3x+2y-5=0\n\\Rightarrow m_1 = -\\frac{3}{2}\n\\Rightarrow m_L = \\frac{2}{3}",
         "zh": "已知線斜率為 $-\\frac{3}{2}$，故垂直線 $L$ 的斜率為 $\\frac{2}{3}$。",
         "en": "The given line has slope $-\\frac{3}{2}$, so the perpendicular slope of $L$ is $\\frac{2}{3}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 用點斜式求直線方程",
          "en": "Step 2 · Use point-slope form"
         },
         "math": "y - (-1) = \\frac{2}{3}(x-6)\n\\Rightarrow 3y+3=2x-12\n\\Rightarrow 2x-3y-15=0",
         "zh": "代入點 $(6,-1)$ 的點斜式並化為一般式得 $2x-3y-15=0$。答案是 C。",
         "en": "Substituting $(6, -1)$ into point-slope form gives $2x-3y-15=0$. The answer is C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "點斜式移項時常數項正負號搞反。",
         "en": "Sign error on the constant term when rearranging."
        },
        {
         "opt": "B",
         "zh": "雖通過指定點，斜率卻同為 $-3/2$，兩線平行。",
         "en": "This passes through the point but has the same slope $-3/2$, making the lines parallel."
        },
        {
         "opt": "D",
         "zh": "斜率只取倒數忘記變號。",
         "en": "Took the reciprocal without changing the sign."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "代入 $(6,-1)$ 得 $12+3-15=0$，再核對斜率積 $(2/3)(-3/2)=-1$。",
         "en": "Check $12+3-15=0$ at $(6,-1)$ and the slope product $(2/3)(-3/2)=-1$."
        }
       ],
       "tip": {
        "zh": "直線方程選擇題先用已知點篩選，再用斜率分辨餘下選項。",
        "en": "For a line equation, test the given point first and use the gradient to distinguish the remaining options."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "ex3-m05",
      "type": "mc",
      "topic": "ex03",
      "unit": 10,
      "subtopic": "straight-lines",
      "difficulty": 3,
      "code": "EX3-Q05",
      "source": "S5 Term 1 Exam Practice 3 · Straight Lines",
      "stem": {
       "text": "In the figure, the equations of the straight lines $L_1$ and $L_2$ are $ax+y=b$ and $cx+y=d$ respectively. Which of the following are true?\nI. $a < 0$\nII. $c > 0$\nIII. $b > d$\nIV. $ac < 0$",
       "en": "In the figure, the equations of the straight lines $L_1$ and $L_2$ are $ax+y=b$ and $cx+y=d$ respectively. Which of the following are true?\nI. $a < 0$\nII. $c > 0$\nIII. $b > d$\nIV. $ac < 0$",
       "zh": "圖中直線 $L_1$ 和 $L_2$ 的方程分別為 $ax+y=b$ 和 $cx+y=d$。下列哪些正確？\nI. $a < 0$\nII. $c > 0$\nIII. $b > d$\nIV. $ac < 0$"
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
          "zh": "第 1 步 · 改寫成斜截式判別 $a, b, c, d$ 符號",
          "en": "Step 1 · Rewrite in slope-intercept form"
         },
         "math": "L_1: y=-ax+b, \\qquad L_2: y=-cx+d",
         "zh": "先把 $y$ 單獨放在左邊，留意移項後 $x$ 的係數變號。$L_1$ 斜率為正且 $y$ 截距為正，故 $-a>0 \\Rightarrow a<0$（I 正確）；$L_2$ 斜率為負，故 $-c<0 \\Rightarrow c>0$（II 正確）。",
         "en": "Isolate $y$ first. Moving the term in $x$ across changes its sign. $L_1$ has positive slope so $-a>0 \\Rightarrow a<0$ (I is true); $L_2$ has negative slope so $-c<0 \\Rightarrow c>0$ (II is true)."
        },
        {
         "title": {
          "zh": "第 2 步 · 比較 $y$ 截距並檢查乘積 $ac$",
          "en": "Step 2 · Compare $y$-intercepts and $ac$"
         },
         "math": "0 < b < d, \\qquad a<0,\\; c>0\n\\Rightarrow ac<0",
         "zh": "由圖可見 $L_2$ 的 $y$ 截距高於 $L_1$，即 $d > b$，故 III 錯誤；一負一正相乘 $ac < 0$，故 IV 正確。答案是 B。",
         "en": "From the graph, $L_2$ has a higher $y$-intercept than $L_1$, so $b < d$ (III is false). Since $a<0$ and $c>0$, $ac<0$ (IV is true). The answer is B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤把 $L_1$ 與 $L_2$ 的 $y$ 截距高低看反。",
         "en": "Swapped which line has the higher $y$-intercept."
        },
        {
         "opt": "C",
         "zh": "弄反了 $L_2$ 負斜率中 $-c<0$ 的正負號。",
         "en": "Reversed the sign of $c$ from the negative slope of $L_2$."
        },
        {
         "opt": "D",
         "zh": "漏了 I。上升的 $L_1$ 有 $-a>0$，所以 $a<0$。",
         "en": "I is missing. The rising line $L_1$ has $-a>0$, so $a<0$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "先看縱軸，$L_1$ 截點較低，故 III 錯。刪去含 III 的選項。",
         "en": "On the vertical axis $L_1$ cuts lower, so III is false. Eliminate choices containing III."
        }
       ],
       "tip": {
        "zh": "從圖像比較 $b$ 與 $d$ 只需看哪一條直線與 $y$ 軸的交點較高即可。",
        "en": "To compare $b$ and $d$, simply see which line crosses the $y$-axis higher up."
       }
      },
      "answer": "B",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><defs><marker id=\"ar-ex3q05\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"5.2\" markerHeight=\"5.2\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#221f1c\"/></marker><clipPath id=\"cp-ex3q05\"><rect x=\"26.0\" y=\"24.0\" width=\"210.0\" height=\"212.0\"/></clipPath></defs><line x1=\"26.0\" y1=\"130.0\" x2=\"242.0\" y2=\"130.0\" stroke=\"#221f1c\" stroke-width=\"1.35\" marker-end=\"url(#ar-ex3q05)\"/><line x1=\"131.0\" y1=\"236.0\" x2=\"131.0\" y2=\"18.0\" stroke=\"#221f1c\" stroke-width=\"1.35\" marker-end=\"url(#ar-ex3q05)\"/><text x=\"249.0\" y=\"134.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">x</text><text x=\"131.0\" y=\"13.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">y</text><text x=\"122.0\" y=\"143.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6d655c\" font-weight=\"500\" font-style=\"italic\">O</text><line x1=\"26.0\" y1=\"276.3\" x2=\"236.0\" y2=\"-41.7\" stroke=\"#24578a\" stroke-width=\"2.0\" clip-path=\"url(#cp-ex3q05)\"/><line x1=\"26.0\" y1=\"-3.6\" x2=\"236.0\" y2=\"144.8\" stroke=\"#b33c2e\" stroke-width=\"2.0\" clip-path=\"url(#cp-ex3q05)\"/><text x=\"196.0\" y=\"40.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#24578a\" font-weight=\"600\" font-style=\"italic\">L₁</text><text x=\"56.0\" y=\"44.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\" font-style=\"italic\">L₂</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex3-m06",
      "type": "mc",
      "topic": "ex03",
      "unit": 6,
      "subtopic": "remainder-theorem",
      "difficulty": 2,
      "code": "EX3-Q06",
      "source": "S5 Term 1 Exam Practice 3 · Polynomials",
      "stem": {
       "text": "Let $P(x)=x^3+kx^2-7x+4$, where $k$ is a constant. When $P(x)$ is divided by $x-2$, the remainder is $10$. Find the remainder when $P(x)$ is divided by $x+2$.",
       "en": "Let $P(x)=x^3+kx^2-7x+4$, where $k$ is a constant. When $P(x)$ is divided by $x-2$, the remainder is $10$. Find the remainder when $P(x)$ is divided by $x+2$.",
       "zh": "設 $P(x)=x^3+kx^2-7x+4$，其中 $k$ 為常數。當 $P(x)$ 除以 $x-2$ 時，餘數為 $10$。求當 $P(x)$ 除以 $x+2$ 時的餘數。"
      },
      "options": {
       "A": "$-2$",
       "B": "$10$",
       "C": "$14$",
       "D": "$22$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 利用餘式定理求 $k$",
          "en": "Step 1 · Find $k$ via the remainder theorem"
         },
         "math": "P(2)=2^3+k(2)^2-7(2)+4=10\n\\Rightarrow 4k-2=10\n\\Rightarrow k=3",
         "zh": "除式 $x-2$ 在 $x=2$ 時等於零，故由餘式定理得 $P(2)=10$。整理得 $4k-2=10$，所以 $k=3$。",
         "en": "The divisor $x-2$ vanishes at $2$. The remainder theorem gives $P(2)=10$, so $4k-2=10$ and $k=3$."
        },
        {
         "title": {
          "zh": "第 2 步 · 計算 $P(-2)$",
          "en": "Step 2 · Compute $P(-2)$"
         },
         "math": "P(-2)=(-2)^3+3(-2)^2-7(-2)+4=-8+12+14+4=22",
         "zh": "除以 $x+2$ 的餘數為 $P(-2)=22$。答案是 D。",
         "en": "The remainder when divided by $x+2$ is $P(-2)=22$. The answer is D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "計算 $(-2)^2$ 或 $-7(-2)$ 時符號算反。",
         "en": "Sign error when evaluating $(-2)^2$ or $-7(-2)$."
        },
        {
         "opt": "B",
         "zh": "$10$ 是 $P(2)$。把 $2$ 換成 $-2$ 時，奇次項要變號。",
         "en": "The value $10$ is $P(2)$. Odd powers change sign when $2$ becomes $-2$."
        },
        {
         "opt": "C",
         "zh": "求解 $4k-2=10$ 時錯算成 $k=1$（得 $P(-2)=14$）。",
         "en": "Solved $4k-2=10$ as $k=1$ instead of $k=3$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "相減可消去偶次項。$P(-2)-P(2)=-16+28=12$，所以 $P(-2)=10+12=22$。",
         "en": "Subtract to cancel even powers. Since $P(-2)-P(2)=-16+28=12$, we get $P(-2)=10+12=22$."
        }
       ],
       "tip": {
        "zh": "比較 $P(a)$ 與 $P(-a)$ 時，相加消去奇次項，相減消去偶次項。",
        "en": "Add $P(a)$ and $P(-a)$ to cancel odd powers or subtract them to cancel even powers."
       }
      },
      "answer": "D",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "ex3-m07",
      "type": "mc",
      "topic": "ex03",
      "unit": 11,
      "subtopic": "compound-inequalities",
      "difficulty": 2,
      "code": "EX3-Q07",
      "source": "S5 Term 1 Exam Practice 3 · Inequalities",
      "stem": {
       "text": "The solution of $5(x-1) \\le 3x+3$ and $\\frac{x+7}{2} > 1$ is",
       "en": "The solution of $5(x-1) \\le 3x+3$ and $\\frac{x+7}{2} > 1$ is",
       "zh": "$5(x-1) \\le 3x+3$ 及 $\\frac{x+7}{2} > 1$ 的解為"
      },
      "options": {
       "A": "$-5 < x \\le 4$.",
       "B": "$-5 \\le x < 4$.",
       "C": "$x > -5$.",
       "D": "$x \\le 4$."
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 分別解兩條一次不等式",
          "en": "Step 1 · Solve both linear inequalities"
         },
         "math": "5x-5 \\le 3x+3\n\\Rightarrow 2x \\le 8\n\\Rightarrow x \\le 4\nx+7 > 2\n\\Rightarrow x > -5",
         "zh": "「及」表示要同時符合兩式。第一式減去 $3x$ 再加 $5$ 得 $2x\\le8$，第二式減 $7$ 得 $x>-5$。",
         "en": "Both inequalities must hold. Subtract $3x$ then add $5$ in the first to get $2x\\le8$. Subtract $7$ in the second to get $x>-5$."
        },
        {
         "title": {
          "zh": "第 2 步 · 取「及」的交集",
          "en": "Step 2 · Take the intersection for 'and'"
         },
         "math": "-5 < x \\le 4",
         "zh": "連詞為「及（and）」，取兩範圍的共同重疊部分得 $-5 < x \\le 4$。答案是 A。",
         "en": "Since the connective is 'and', take the overlap $-5 < x \\le 4$. The answer is A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "把兩端點的等號位置弄反。",
         "en": "Swapped which endpoint includes equality."
        },
        {
         "opt": "C",
         "zh": "$5$ 符合 $x>-5$，卻使第一式變成 $20\\le18$。",
         "en": "The value $5$ satisfies $x>-5$ but fails the first test $20\\le18$."
        },
        {
         "opt": "D",
         "zh": "只保留了其中一條不等式。",
         "en": "Kept only one of the two inequalities."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "代 $-5$ 得 $2>2$，不成立。代 $4$ 得 $15\\le15$ 且 $11>2$，故左開右閉。",
         "en": "At $-5$ the test $2>2$ fails. At $4$, both $15\\le15$ and $11>2$ hold, so only the right endpoint is included."
        }
       ],
       "tip": {
        "zh": "複合不等式連詞為「and」時取交集，且保持各自嚴格／非嚴格符號（$<$ 與 $\\le$）。",
        "en": "For 'and', take the intersection while preserving strict ($<$) vs. non-strict ($\\le$) endpoints."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "ex3-m08",
      "type": "mc",
      "topic": "ex03",
      "unit": 5,
      "subtopic": "quadratic-inequalities",
      "difficulty": 2,
      "code": "EX3-Q08",
      "source": "S5 Term 1 Exam Practice 3 · Quadratic Inequalities",
      "stem": {
       "text": "Refer to the graph of $y=ax^2+bx+c$, which cuts the $x$-axis at $-1$ and $4$. The solutions of $ax^2+bx+c \\le 0$ are",
       "en": "Refer to the graph of $y=ax^2+bx+c$, which cuts the $x$-axis at $-1$ and $4$. The solutions of $ax^2+bx+c \\le 0$ are",
       "zh": "參考拋物線 $y=ax^2+bx+c$ 的圖像（與 $x$ 軸交於 $-1$ 及 $4$）。不等式 $ax^2+bx+c \\le 0$ 的解為"
      },
      "options": {
       "A": "$x \\le -1$ or $x \\ge 4$.",
       "B": "$-1 < x < 4$.",
       "C": "$-1 \\le x \\le 4$.",
       "D": "no solutions."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 找出圖像位於 $x$ 軸下方或上的區間",
          "en": "Step 1 · Read where the curve is on or below the $x$-axis"
         },
         "math": "y \\le 0 \\text{ between } -1 \\text{ and } 4",
         "zh": "不等式比較的是 $y$ 和零，所以先看曲線與橫軸的相對位置。拋物線開口向上，在 $-1$ 與 $4$ 之間的曲線位於 $x$ 軸下方（$y<0$），並在 $-1$ 和 $4$ 處等於 $0$。",
         "en": "The inequality compares $y$ with zero, so read the curve relative to the horizontal axis. The parabola opens upward, so it lies below the $x$-axis between $-1$ and $4$ and equals $0$ at $-1$ and $4$."
        },
        {
         "title": {
          "zh": "第 2 步 · 寫出包含端點的解集",
          "en": "Step 2 · Include both endpoints"
         },
         "math": "-1 \\le x \\le 4",
         "zh": "因不等號為 $\\le 0$，包含兩端點，故解為 $-1 \\le x \\le 4$。答案是 C。",
         "en": "Since the inequality is $\\le 0$, both endpoints are included, giving $-1 \\le x \\le 4$. The answer is C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤把在 $x$ 軸下方當成上方兩側。",
         "en": "Picked the intervals above the $x$-axis instead of below."
        },
        {
         "opt": "B",
         "zh": "漏了 $\\le 0$ 的等號。",
         "en": "Omitted equality on the endpoints."
        },
        {
         "opt": "D",
         "zh": "只要找到一點便可排除無解，例如 $x=0$ 的高度為負。",
         "en": "One example rules out no solutions. At $x=0$ the height is negative."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "試 $x=0$，圖像在軸下。再看兩個截點的高度都為 $0$，也符合條件。",
         "en": "At $x=0$ the curve lies below the axis. At both intercepts its height is $0$, which also qualifies."
        }
       ],
       "tip": {
        "zh": "$ax^2+bx+c \\le 0$ 對應「曲線在 $x$ 軸上或下方」的 $x$ 範圍。",
        "en": "$ax^2+bx+c \\le 0$ corresponds to the $x$-interval where the graph is on or below the $x$-axis."
       }
      },
      "answer": "C",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><defs><marker id=\"ar-ex3q08\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"5.2\" markerHeight=\"5.2\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#221f1c\"/></marker><clipPath id=\"cp-ex3q08\"><rect x=\"26.0\" y=\"24.0\" width=\"212.0\" height=\"212.0\"/></clipPath></defs><line x1=\"26.0\" y1=\"72.5\" x2=\"244.0\" y2=\"72.5\" stroke=\"#221f1c\" stroke-width=\"1.35\" marker-end=\"url(#ar-ex3q08)\"/><line x1=\"98.2\" y1=\"236.0\" x2=\"98.2\" y2=\"18.0\" stroke=\"#221f1c\" stroke-width=\"1.35\" marker-end=\"url(#ar-ex3q08)\"/><text x=\"250.0\" y=\"76.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">x</text><text x=\"98.2\" y=\"13.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">y</text><text x=\"88.2\" y=\"86.5\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6d655c\" font-weight=\"500\" font-style=\"italic\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">O</text><g clip-path=\"url(#cp-ex3q08)\"><polyline fill=\"none\" stroke=\"#24578a\" stroke-width=\"2.1\" points=\"26.0,-234.6 28.4,-215.7 30.7,-197.4 33.1,-179.4 35.4,-161.8 37.8,-144.7 40.1,-128.0 42.5,-111.7 44.8,-95.9 47.2,-80.4 49.6,-65.4 51.9,-50.8 54.3,-36.7 56.6,-22.9 59.0,-9.6 61.3,3.3 63.7,15.8 66.0,27.8 68.4,39.5 70.8,50.7 73.1,61.4 75.5,71.8 77.8,81.7 80.2,91.3 82.5,100.4 84.9,109.0 87.2,117.3 89.6,125.1 92.0,132.5 94.3,139.5 96.7,146.0 99.0,152.2 101.4,157.9 103.7,163.2 106.1,168.0 108.4,172.5 110.8,176.5 113.2,180.1 115.5,183.2 117.9,186.0 120.2,188.3 122.6,190.2 124.9,191.7 127.3,192.8 129.6,193.4 132.0,193.6 134.4,193.4 136.7,192.8 139.1,191.7 141.4,190.2 143.8,188.3 146.1,186.0 148.5,183.2 150.8,180.1 153.2,176.5 155.6,172.5 157.9,168.0 160.3,163.2 162.6,157.9 165.0,152.2 167.3,146.0 169.7,139.5 172.0,132.5 174.4,125.1 176.8,117.3 179.1,109.0 181.5,100.4 183.8,91.3 186.2,81.7 188.5,71.8 190.9,61.4 193.2,50.7 195.6,39.5 198.0,27.8 200.3,15.8 202.7,3.3 205.0,-9.6 207.4,-22.9 209.7,-36.7 212.1,-50.8 214.4,-65.4 216.8,-80.4 219.2,-95.9 221.5,-111.7 223.9,-128.0 226.2,-144.7 228.6,-161.8 230.9,-179.4 233.3,-197.4 235.6,-215.7 238.0,-234.6\"/></g><line x1=\"75.6\" y1=\"69.5\" x2=\"75.6\" y2=\"75.5\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><text x=\"75.6\" y=\"87.5\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">-1</text><line x1=\"188.4\" y1=\"69.5\" x2=\"188.4\" y2=\"75.5\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><text x=\"188.4\" y=\"87.5\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">4</text><text x=\"115.0\" y=\"34.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#24578a\" font-weight=\"500\" font-style=\"italic\">y = ax² + bx + c</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex3-m09",
      "type": "mc",
      "topic": "ex03",
      "unit": 11,
      "subtopic": "compound-inequalities",
      "difficulty": 2,
      "code": "EX3-Q09",
      "source": "S5 Term 1 Exam Practice 3 · Inequalities",
      "stem": {
       "text": "How many negative integral solutions does the compound inequality '$3x+14 > 2$ and $2x-5 \\le -3$' have?",
       "en": "How many negative integral solutions does the compound inequality '$3x+14 > 2$ and $2x-5 \\le -3$' have?",
       "zh": "複合不等式「$3x+14 > 2$ 及 $2x-5 \\le -3$」有多少個負整數解？"
      },
      "options": {
       "A": "$5$",
       "B": "$4$",
       "C": "$2$",
       "D": "$3$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 解兩條不等式並取交集",
          "en": "Step 1 · Solve both inequalities and intersect"
         },
         "math": "3x > -12\n\\Rightarrow x > -4\n2x \\le 2\n\\Rightarrow x \\le 1\n\\Rightarrow -4 < x \\le 1",
         "zh": "先取兩式的交集，再加「負整數」限制。兩式分別除以正數 $3,2$，方向不變。",
         "en": "Intersect the two ranges before restricting to negative integers. Dividing by positive $3$ and $2$ preserves the signs."
        },
        {
         "title": {
          "zh": "第 2 步 · 點算負整數解",
          "en": "Step 2 · Count negative integers"
         },
         "math": "x \\in \\{-3, -2, -1\\} \\; (3 \\text{ solutions})",
         "zh": "題目只問「負整數解」（小於 $0$ 且不含 $-4$），只有 $-3, -2, -1$ 共 $3$ 個。答案是 D。",
         "en": "The negative integers strictly greater than $-4$ are $-3, -2, -1$, giving $3$ solutions. The answer is D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤點算所有整數解 $\\{-3,-2,-1,0,1\\}$。",
         "en": "Counted all integers $\\{-3,-2,-1,0,1\\}$ instead of negative integers only."
        },
        {
         "opt": "B",
         "zh": "誤把 $0$ 或 $-4$ 也數入負整數。",
         "en": "Included $0$ or the strict endpoint $-4$."
        },
        {
         "opt": "C",
         "zh": "逐個試 $-3,-2,-1$，三者都大於 $-4$ 且不超過 $1$。",
         "en": "All three values $-3,-2,-1$ exceed $-4$ and are at most $1$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "範圍內最小負整數是 $-3$，最大是 $-1$，共有 $-1-(-3)+1=3$ 個。",
         "en": "The negative integers run from $-3$ to $-1$, giving $-1-(-3)+1=3$ values."
        }
       ],
       "tip": {
        "zh": "數「負整數解」時要小心排除 $0$ 及 $1$，亦不可包含空心端點 $-4$。",
        "en": "For negative integers, exclude $0$, positive integers, and the strict endpoint $-4$."
       }
      },
      "answer": "D",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "ex3-m10",
      "type": "mc",
      "topic": "ex03",
      "unit": 15,
      "subtopic": "variations",
      "difficulty": 2,
      "code": "EX3-Q10",
      "source": "S5 Term 1 Exam Practice 3 · Variations",
      "stem": {
       "text": "It is given that $x$ varies as $y^2$ and $\\sqrt{z}$. When $y=4$ and $z=9$, $x=48$. When $x=36$ and $y=3$, $z=$",
       "en": "It is given that $x$ varies as $y^2$ and $\\sqrt{z}$. When $y=4$ and $z=9$, $x=48$. When $x=36$ and $y=3$, $z=$",
       "zh": "已知 $x$ 隨 $y^2$ 及 $\\sqrt{z}$ 聯變。當 $y=4$ 及 $z=9$ 時，$x=48$。當 $x=36$ 及 $y=3$ 時，$z=$"
      },
      "options": {
       "A": "$4$.",
       "B": "$16$.",
       "C": "$64$.",
       "D": "$144$."
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 求變分常數 $k$",
          "en": "Step 1 · Find the variation constant $k$"
         },
         "math": "x = ky^2\\sqrt{z}\n\\Rightarrow 48 = k(4)^2\\sqrt{9} = 48k\n\\Rightarrow k=1",
         "zh": "聯變的兩個因子是 $y^2$ 和 $\\sqrt z$，兩者相乘。設 $x = ky^2\\sqrt{z}$，代入 $y=4, z=9, x=48$ 得 $48 = 48k$，故 $k=1$。",
         "en": "Multiply the two factors of joint variation, $y^2$ and $\\sqrt z$. Let $x = ky^2\\sqrt{z}$. Substituting $y=4, z=9, x=48$ gives $48 = 48k$, so $k=1$."
        },
        {
         "title": {
          "zh": "第 2 步 · 代入 $x=36, y=3$ 求 $z$",
          "en": "Step 2 · Find $z$ when $x=36$ and $y=3$"
         },
         "math": "36 = 1(3)^2\\sqrt{z}\n\\Rightarrow \\sqrt{z}=4\n\\Rightarrow z=16",
         "zh": "代入得 $9\\sqrt{z}=36$，即 $\\sqrt{z}=4$，兩邊平方得 $z=16$。答案是 B。",
         "en": "Substituting $x=36, y=3$ gives $9\\sqrt{z}=36$, so $\\sqrt{z}=4$ and $z=16$. The answer is B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "算出 $\\sqrt{z}=4$ 後忘記平方。",
         "en": "Stopped at $\\sqrt{z}=4$ without squaring."
        },
        {
         "opt": "C",
         "zh": "試 $64$ 得 $9\\sqrt{64}=72$，是所需值的兩倍。",
         "en": "Testing $64$ gives $9\\sqrt{64}=72$, twice the required value."
        },
        {
         "opt": "D",
         "zh": "漏了 $3$ 的平方會得 $3\\sqrt z=36$，再平方便誤得 $144$。",
         "en": "Omitting the square on $3$ gives $3\\sqrt z=36$, leading to $144$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "代 $z=16$ 得 $3^2\\sqrt{16}=9(4)=36$，與已知值相符。",
         "en": "Substitution gives $3^2\\sqrt{16}=9(4)=36$, as required."
        }
       ],
       "tip": {
        "zh": "求完 $\\sqrt{z}=4$ 後切記兩邊平方得出 $z=16$。",
        "en": "Do not forget to square $\\sqrt{z}=4$ at the final step to obtain $z=16$."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "ex3-m11",
      "type": "mc",
      "topic": "ex03",
      "unit": 15,
      "subtopic": "variations",
      "difficulty": 3,
      "code": "EX3-Q11",
      "source": "S5 Term 1 Exam Practice 3 · Variations",
      "stem": {
       "text": "If $w$ varies directly as the cube of $x$ and inversely as the square of $y$, which of the following must be constant?",
       "en": "If $w$ varies directly as the cube of $x$ and inversely as the square of $y$, which of the following must be constant?",
       "zh": "若 $w$ 隨 $x$ 的立方正變且隨 $y$ 的平方反變，則下列何者必為常數？"
      },
      "options": {
       "A": "$\\frac{x^3}{w y^2}$",
       "B": "$\\frac{w x^3}{y^2}$",
       "C": "$\\frac{w y}{x^3}$",
       "D": "$\\frac{w^2 y^2}{x^6}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 寫出變分方程",
          "en": "Step 1 · Write the variation equation"
         },
         "math": "w = \\frac{k x^3}{y^2}\n\\Rightarrow \\frac{w y^2}{x^3} = k",
         "zh": "以下除法和取倒數要求 $x,y,w$ 均非零。由題意設 $w = \\frac{kx^3}{y^2}$（$k\\ne 0$），移項得 $\\frac{wy^2}{x^3} = k$。",
         "en": "The divisions and reciprocal below require nonzero $x,y,w$. Set $w = \\frac{kx^3}{y^2}$ ($k\\ne 0$), which rearranges to $\\frac{wy^2}{x^3} = k$."
        },
        {
         "title": {
          "zh": "第 2 步 · 取倒數配對選項",
          "en": "Step 2 · Take the reciprocal to match the options"
         },
         "math": "\\frac{x^3}{w y^2}\n= \\frac{1}{k} \\; (\\text{constant})",
         "zh": "非零常數的倒數依然是常數，故 $\\frac{x^3}{w y^2}$ 必為常數。答案是 A。",
         "en": "The reciprocal of a non-zero constant is still constant, so $\\frac{x^3}{w y^2}$ is constant. The answer is A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "誤把正變和反變位置調換。",
         "en": "Swapped the direct and inverse variables."
        },
        {
         "opt": "C",
         "zh": "代入後得到 $k/y$，改變 $y$ 就會改變結果。",
         "en": "Substitution gives $k/y$, which changes with $y$."
        },
        {
         "opt": "D",
         "zh": "平方時分母 $x^3$ 變成了 $x^6$，但分子 $y^2$ 忘了平方成 $y^4$。",
         "en": "Squared $w$ and $x^3$ but forgot to square $y^2$ into $y^4$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "固定 $x$，把 $y$ 加倍，$w$ 變為四分之一。分母 $wy^2$ 維持不變。",
         "en": "Hold $x$ fixed and double $y$. Then $w$ falls to one quarter, leaving the denominator $wy^2$ unchanged."
        }
       ],
       "tip": {
        "zh": "把變數集中後，選項常把分數倒轉寫（$\\frac{1}{k}$）或整條式平方（$k^2$），兩者都仍為常數。",
        "en": "Both the reciprocal $\\frac{1}{k}$ and the square $k^2$ of a non-zero constant remain constant."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "ex3-m12",
      "type": "mc",
      "topic": "ex03",
      "unit": 14,
      "subtopic": "circle-properties",
      "difficulty": 2,
      "code": "EX3-Q12",
      "source": "S5 Term 1 Exam Practice 3 · Basic Properties of Circles",
      "stem": {
       "text": "In the figure, $PQ$ is a diameter of the circle $PQRS$. If $QR = RS$ and $\\angle PQS = 32^\\circ$, then $\\angle SQR =$",
       "en": "In the figure, $PQ$ is a diameter of the circle $PQRS$. If $QR = RS$ and $\\angle PQS = 32^\\circ$, then $\\angle SQR =$",
       "zh": "圖中 $PQ$ 為圓 $PQRS$ 的直徑。若 $QR = RS$ 及 $\\angle PQS = 32^\\circ$，則 $\\angle SQR =$"
      },
      "options": {
       "A": "$26^\\circ$.",
       "B": "$32^\\circ$.",
       "C": "$29^\\circ$.",
       "D": "$58^\\circ$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 半圓直角與圓內接四邊形對角互補",
          "en": "Step 1 · Angle in semi-circle and cyclic quad"
         },
         "math": "\\angle PSQ = 90^\\circ\n\\Rightarrow \\angle QPS\n= 90^\\circ - 32^\\circ\n= 58^\\circ\n\\Rightarrow \\angle QRS\n= 180^\\circ - 58^\\circ\n= 122^\\circ",
         "zh": "因 $PQ$ 為直徑，故 $\\angle PSQ = 90^\\circ$，得 $\\angle QPS = 58^\\circ$；由圓內接四邊形對角互補得 $\\angle QRS = 122^\\circ$。",
         "en": "Since $PQ$ is a diameter, $\\angle PSQ = 90^\\circ$, giving $\\angle QPS = 58^\\circ$. Opposite angles of cyclic quad $PQRS$ give $\\angle QRS = 122^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 等腰 $\\triangle QRS$ 求 $\\angle SQR$",
          "en": "Step 2 · Find $\\angle SQR$ in isosceles $\\triangle QRS$"
         },
         "math": "QR = RS\n\\Rightarrow \\angle SQR\n= \\frac{180^\\circ - 122^\\circ}{2}\n= 29^\\circ",
         "zh": "因 $QR=RS$，由等腰三角形底角相等得 $\\angle SQR = 29^\\circ$。答案是 C。",
         "en": "Since $QR=RS$, the base angles of isosceles $\\triangle QRS$ are equal, so $\\angle SQR = 29^\\circ$. The answer is C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "若兩底角各 $26^\\circ$，則 $26+26+122=174$，不足 $180$。",
         "en": "Two base angles of $26^\\circ$ give $26+26+122=174$, short of $180$ degrees."
        },
        {
         "opt": "B",
         "zh": "誤以為 $QS$ 平分 $\\angle PQR$。",
         "en": "Assumed $\\angle SQR = \\angle PQS = 32^\\circ$."
        },
        {
         "opt": "D",
         "zh": "算出 $\\angle QPS = 58^\\circ$ 後忘了除以 $2$。",
         "en": "Stopped at $\\angle QPS = 58^\\circ$ instead of halving it."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "連接 $PR$。等弦 $QR,RS$ 使 $PR$ 平分 $\\angle QPS$，再由同弓形得 $\\angle SQR=\\angle RPS=29^\\circ$。",
         "en": "Join $PR$. Equal chords $QR,RS$ make $PR$ bisect $\\angle QPS$. Angles in the same segment give $\\angle SQR=\\angle RPS=29^\\circ$."
        }
       ],
       "tip": {
        "zh": "用等弦找相等的圓周角時，先確認兩角所對的都是小弧或都是大弧。",
        "en": "For equal chords, check that the two angles subtend either two minor arcs or two major arcs before equating them."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true,
          "hidden": true
         },
         "P": {
          "at": 180.001444
         },
         "Q": {
          "at": 0.001444
         },
         "S": {
          "at": 116.001444
         },
         "R": {
          "at": 58.001444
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
          "S",
          "P"
         ],
         [
          "Q",
          "S"
         ]
        ],
        "intro": {
         "zh": "$PQ$ 為直徑，已知 $QR = RS$ 及 $\\angle PQS = 32^\\circ$，求 $\\angle SQR$。",
         "en": "$PQ$ is a diameter with $QR = RS$ and $\\angle PQS = 32^\\circ$. Find $\\angle SQR$."
        },
        "givens": {
         "ticks": [
          [
           "Q",
           "R",
           1
          ],
          [
           "R",
           "S",
           1
          ]
         ],
         "arcs": [
          [
           "Q",
           "P",
           "S",
           "32°",
           "given",
           30
          ]
         ]
        },
        "goal": [
         [
          "Q",
          "S",
          "R",
          "?",
          "goal",
          32
         ]
        ],
        "steps": [
         {
          "zh": "直徑 PQ 在 S 處對直角，先求 P 處的角，再用圓內接四邊形對角互補。",
          "en": "Diameter PQ gives a right angle at S. Find the angle at P, then use supplementary opposite angles.",
          "mathLines": [
           "\\angle QPS = 90^\\circ - 32^\\circ = 58^\\circ",
           "\\angle QRS = 180^\\circ - 58^\\circ = 122^\\circ"
          ],
          "ref": "(∠ in semi-circle; opp. ∠s, cyclic quad.)",
          "polygons": [
           [
            "P",
            "Q",
            "S"
           ]
          ],
          "arcs": [
           [
            "S",
            "P",
            "Q",
            "90°",
            "accent",
            16
           ],
           [
            "P",
            "Q",
            "S",
            "58°",
            "accent",
            26
           ],
           [
            "R",
            "Q",
            "S",
            "122°",
            "claim",
            22
           ]
          ]
         },
         {
          "zh": "QR、RS 等長，把餘下角度平均分給兩個底角。",
          "en": "Equal lengths QR and RS let us share the remaining angle sum equally between the base angles.",
          "mathLines": [
           "\\angle SQR = \\frac{180^\\circ - 122^\\circ}{2} = 29^\\circ"
          ],
          "ref": "(base ∠s, isos. △)",
          "polygons": [
           [
            "Q",
            "R",
            "S"
           ]
          ],
          "arcs": [
           [
            "Q",
            "S",
            "R",
            "29°",
            "claim",
            34
           ]
          ],
          "final": true,
          "answer": "∠SQR = 29° (C)"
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
      "answer": "C",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"130.0\" r=\"82.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"48.0\" y1=\"130.0\" x2=\"212.0\" y2=\"130.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"212.0\" y1=\"130.0\" x2=\"173.5\" y2=\"60.5\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"173.5\" y1=\"60.5\" x2=\"94.1\" y2=\"56.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"94.1\" y1=\"56.3\" x2=\"48.0\" y2=\"130.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"212.0\" y1=\"130.0\" x2=\"94.1\" y2=\"56.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 194.0,130.0 A 18.0,18.0 0 0 1 196.7,120.5\"/><text x=\"180.3\" y=\"124.9\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">32°</text><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 191.6,117.3 A 24.0,24.0 0 0 1 200.4,109.0\"/><line x1=\"188.8\" y1=\"97.4\" x2=\"196.7\" y2=\"93.0\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><line x1=\"133.5\" y1=\"62.9\" x2=\"134.0\" y2=\"53.9\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><circle cx=\"48.0\" cy=\"130.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"35.0\" y=\"134.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text><circle cx=\"212.0\" cy=\"130.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"225.0\" y=\"134.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">Q</text><circle cx=\"173.5\" cy=\"60.5\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"180.3\" y=\"53.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">R</text><circle cx=\"94.1\" cy=\"56.3\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"88.4\" y=\"48.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">S</text></svg>",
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
      "id": "ex3-m13",
      "type": "mc",
      "topic": "ex03",
      "unit": 14,
      "subtopic": "circle-properties",
      "difficulty": 3,
      "code": "EX3-Q13",
      "source": "S5 Term 1 Exam Practice 3 · Basic Properties of Circles",
      "stem": {
       "text": "In the figure, $AB$ is a diameter of the circle $ABCD$. If $DC // AB$ and $\\angle CAB = 28^\\circ$, then $\\angle CAD =$",
       "en": "In the figure, $AB$ is a diameter of the circle $ABCD$. If $DC // AB$ and $\\angle CAB = 28^\\circ$, then $\\angle CAD =$",
       "zh": "圖中 $AB$ 為圓 $ABCD$ 的直徑。若 $DC // AB$ 及 $\\angle CAB = 28^\\circ$，則 $\\angle CAD =$"
      },
      "options": {
       "A": "$28^\\circ$.",
       "B": "$34^\\circ$.",
       "C": "$56^\\circ$.",
       "D": "$62^\\circ$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 半圓直角與圓內接四邊形",
          "en": "Step 1 · Angle in semi-circle and cyclic quad $ABCD$"
         },
         "math": "\\angle ACB = 90^\\circ\n\\Rightarrow \\angle ABC\n= 90^\\circ - 28^\\circ\n= 62^\\circ\n\\Rightarrow \\angle ADC\n= 180^\\circ - 62^\\circ\n= 118^\\circ",
         "zh": "直徑 $AB$ 所對的 $\\angle ACB=90^\\circ$，故 $\\angle ABC=90^\\circ-28^\\circ=62^\\circ$。圓內接四邊形對角互補，得 $\\angle ADC=118^\\circ$。",
         "en": "Diameter $AB$ gives $\\angle ACB=90^\\circ$, so $\\angle ABC=90^\\circ-28^\\circ=62^\\circ$. Opposite angles of the cyclic quadrilateral give $\\angle ADC=118^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 平行線內錯角與三角形內角和",
          "en": "Step 2 · Alternate angles and $\\triangle ACD$"
         },
         "math": "\\angle ACD = \\angle CAB = 28^\\circ\n\\Rightarrow \\angle CAD\n= 180^\\circ - 118^\\circ - 28^\\circ\n= 34^\\circ",
         "zh": "因 $DC // AB$，內錯角 $\\angle ACD = 28^\\circ$。在 $\\triangle ACD$ 中得 $\\angle CAD = 180^\\circ - 118^\\circ - 28^\\circ = 34^\\circ$。答案是 B。",
         "en": "Since $DC // AB$, alternate angle $\\angle ACD = 28^\\circ$. In $\\triangle ACD$, $\\angle CAD = 180^\\circ - 118^\\circ - 28^\\circ = 34^\\circ$. The answer is B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤以為 $AC$ 平分 $\\angle DAB$ 而選了 $28^\\circ$。",
         "en": "Assumed $AC$ bisects $\\angle DAB$."
        },
        {
         "opt": "C",
         "zh": "把 $28^\\circ$ 加倍得到 $56^\\circ$，但所求角的頂點在圓周上，不能用圓心角的倍數關係。",
         "en": "Doubling $28^\\circ$ gives $56^\\circ$. The target vertex is on the circumference, so the centre-angle rule cannot justify this."
        },
        {
         "opt": "D",
         "zh": "算出 $\\angle DAB=62^\\circ$ 後忘了減去 $\\angle CAB=28^\\circ$。",
         "en": "Found $\\angle DAB=62^\\circ$ without subtracting $28^\\circ$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "由平行線同旁內角互補，$\\angle DAB=180^\\circ-118^\\circ=62^\\circ$。減去 $28^\\circ$ 得 $34^\\circ$。",
         "en": "Co-interior angles give $\\angle DAB=180^\\circ-118^\\circ=62^\\circ$. Subtract $28^\\circ$ to get $34^\\circ$."
        }
       ],
       "tip": {
        "zh": "也可用同旁內角直接得 $\\angle DAB = 180^\\circ - \\angle ADC = 62^\\circ$，減去 $28^\\circ$ 即得 $34^\\circ$。",
        "en": "Alternatively, interior angles ($DC // AB$) give $\\angle DAB = 180^\\circ - 118^\\circ = 62^\\circ$, so $\\angle CAD = 62^\\circ - 28^\\circ = 34^\\circ$."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true,
          "hidden": true
         },
         "A": {
          "at": 180.0
         },
         "B": {
          "at": 0.0
         },
         "C": {
          "at": 56.0
         },
         "D": {
          "at": 124.0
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
         ]
        ],
        "intro": {
         "zh": "$AB$ 為圓的直徑，$DC // AB$ 且 $\\angle CAB = 28^\\circ$，求 $\\angle CAD$。",
         "en": "$AB$ is a diameter, $DC // AB$ and $\\angle CAB = 28^\\circ$. Find $\\angle CAD$."
        },
        "givens": {
         "parallel": [
          [
           "D",
           "C"
          ],
          [
           "A",
           "B"
          ]
         ],
         "arcs": [
          [
           "A",
           "B",
           "C",
           "28°",
           "given",
           32
          ]
         ]
        },
        "goal": [
         [
          "A",
          "C",
          "D",
          "?",
          "goal",
          32
         ]
        ],
        "steps": [
         {
          "zh": "用直徑 AB 所對的直角求 B 處的角，再轉到圓內接四邊形的內對角 D。",
          "en": "Use the right angle on diameter AB to find the angle at B, then its opposite angle at D in the cyclic quadrilateral.",
          "mathLines": [
           "\\angle ABC = 90^\\circ - 28^\\circ = 62^\\circ",
           "\\angle ADC = 180^\\circ - 62^\\circ = 118^\\circ"
          ],
          "ref": "(∠ in semi-circle; opp. ∠s, cyclic quad.)",
          "arcs": [
           [
            "C",
            "A",
            "B",
            "90°",
            "accent",
            16
           ],
           [
            "B",
            "A",
            "C",
            "62°",
            "accent",
            26
           ],
           [
            "D",
            "A",
            "C",
            "118°",
            "claim",
            22
           ]
          ]
         },
         {
          "zh": "平行線的內錯角相等，在三角形 ACD 求餘角。",
          "en": "Use alternate angles between parallel lines and the angle sum in triangle ACD.",
          "mathLines": [
           "\\angle ACD = 28^\\circ",
           "\\angle CAD = 180^\\circ - 118^\\circ - 28^\\circ = 34^\\circ"
          ],
          "ref": "(alt. ∠s, DC // AB; ∠ sum of △)",
          "polygons": [
           [
            "A",
            "C",
            "D"
           ]
          ],
          "arcs": [
           [
            "C",
            "A",
            "D",
            "28°",
            "accent",
            32
           ],
           [
            "A",
            "C",
            "D",
            "34°",
            "claim",
            32
           ]
          ],
          "final": true,
          "answer": "∠CAD = 34° (B)"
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
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"130.0\" r=\"82.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"48.0\" y1=\"130.0\" x2=\"212.0\" y2=\"130.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"212.0\" y1=\"130.0\" x2=\"175.9\" y2=\"62.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"175.9\" y1=\"62.0\" x2=\"84.1\" y2=\"62.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"84.1\" y1=\"62.0\" x2=\"48.0\" y2=\"130.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"48.0\" y1=\"130.0\" x2=\"175.9\" y2=\"62.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 67.4,119.7 A 22.0,22.0 0 0 1 70.0,130.0\"/><text x=\"85.8\" y=\"124.6\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">28°</text><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 55.5,115.9 A 16.0,16.0 0 0 1 62.1,122.5\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.25\" points=\"127.0,58.5 133.0,62.0 127.0,65.5\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.25\" points=\"127.0,126.5 133.0,130.0 127.0,133.5\"/><circle cx=\"48.0\" cy=\"130.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"35.0\" y=\"134.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"212.0\" cy=\"130.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"225.0\" y=\"134.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"175.9\" cy=\"62.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"183.1\" y=\"55.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"84.1\" cy=\"62.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"76.9\" y=\"55.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex3-m14",
      "type": "mc",
      "topic": "ex03",
      "unit": 14,
      "subtopic": "circle-properties",
      "difficulty": 2,
      "code": "EX3-Q14",
      "source": "S5 Term 1 Exam Practice 3 · Basic Properties of Circles",
      "stem": {
       "text": "In the figure, $O$ is the centre of the circle of radius $13\\text{ cm}$. $OMC$ is a straight line perpendicular to the chord $AB$ at $M$. If $AB = 24\\text{ cm}$, find $MC$.",
       "en": "In the figure, $O$ is the centre of the circle of radius $13\\text{ cm}$. $OMC$ is a straight line perpendicular to the chord $AB$ at $M$. If $AB = 24\\text{ cm}$, find $MC$.",
       "zh": "圖中 $O$ 為半徑 $13\\text{ cm}$ 的圓心。$OMC$ 為一直線且於 $M$ 垂直於弦 $AB$。若 $AB = 24\\text{ cm}$，求 $MC$。"
      },
      "options": {
       "A": "$5\\text{ cm}$",
       "B": "$12\\text{ cm}$",
       "C": "$18\\text{ cm}$",
       "D": "$8\\text{ cm}$"
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 圓心至弦垂線平分弦",
          "en": "Step 1 · Perpendicular from centre bisects the chord"
         },
         "math": "MB = \\frac{24}{2} = 12\\text{ cm}",
         "zh": "因 $OM \\perp AB$，故 $M$ 為 $AB$ 中點，$MB = 12\\text{ cm}$。",
         "en": "Since $OM \\perp AB$, $M$ is the midpoint of $AB$, so $MB = 12\\text{ cm}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 畢氏定理求 $OM$ 再求 $MC$",
          "en": "Step 2 · Use Pythagoras to find $OM$ and $MC$"
         },
         "math": "OM = \\sqrt{13^2 - 12^2} = 5\\text{ cm}\n\\Rightarrow MC\n= OC - OM\n= 13 - 5\n= 8\\text{ cm}",
         "zh": "在直角 $\\triangle OMB$ 中得 $OM = 5\\text{ cm}$，故 $MC = 13 - 5 = 8\\text{ cm}$。答案是 D。",
         "en": "In right $\\triangle OMB$, $OM = 5\\text{ cm}$, so $MC = OC - OM = 13 - 5 = 8\\text{ cm}$. The answer is D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "算出 $OM=5\\text{ cm}$ 後直接當作 $MC$。",
         "en": "Confused $OM=5\\text{ cm}$ with $MC$."
        },
        {
         "opt": "B",
         "zh": "$12$ 是半弦 $MB$，所求 $MC$ 在半徑上。",
         "en": "The length $12$ is the half-chord $MB$. The target $MC$ lies along the radius."
        },
        {
         "opt": "C",
         "zh": "誤把 $MC$ 算成 $13+5=18\\text{ cm}$。",
         "en": "Added $13+5$ instead of subtracting."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "試 $MC=8$ 得 $OM=13-8=5$，正好組成 $5,12,13$ 直角三角形。",
         "en": "With $MC=8$ we have $OM=13-8=5$, completing a $5,12,13$ right triangle."
        }
       ],
       "tip": {
        "zh": "切記 $OC$ 整條都是半徑（$13\\text{ cm}$），先算 $OM$ 再用 $OC-OM$ 求箭高 $MC$。",
        "en": "Remember $OC$ is the full radius ($13\\text{ cm}$), so $MC = OC - OM$."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true
         },
         "C": {
          "at": 271.267816
         },
         "M": {
          "at": 271.267816,
          "r": 0.384615
         },
         "A": {
          "at": 203.887681
         },
         "B": {
          "at": 338.647951
         }
        },
        "segments": [
         [
          "A",
          "B"
         ],
         [
          "O",
          "C"
         ],
         [
          "O",
          "B"
         ]
        ],
        "intro": {
         "zh": "圓半徑為 $13\\text{ cm}$，$OMC \\perp AB$ 於 $M$ 且 $AB = 24\\text{ cm}$，求 $MC$。",
         "en": "The circle has radius $13\\text{ cm}$, $OMC \\perp AB$ at $M$, and $AB = 24\\text{ cm}$. Find $MC$."
        },
        "givens": {
         "arcs": [
          [
           "M",
           "O",
           "B",
           "90°",
           "given",
           16
          ]
         ],
         "segmentLabels": [
          {
           "id": "ob",
           "between": [
            "O",
            "B"
           ],
           "text": "13",
           "dx": 13.9,
           "dy": -4.3
          }
         ]
        },
        "steps": [
         {
          "zh": "圓心到弦的垂線平分弦，先求半弦。",
          "en": "A perpendicular from the centre bisects the chord. Find the half-chord first.",
          "mathLines": [
           "MB = \\frac{24}{2} = 12\\text{ cm}"
          ],
          "ref": "(line from centre ⊥ chord bisects chord)",
          "ticks": [
           [
            "A",
            "M",
            1
           ],
           [
            "M",
            "B",
            1
           ]
          ],
          "segmentLabels": [
           {
            "id": "mb",
            "between": [
             "M",
             "B"
            ],
            "text": "12",
            "dx": -0.2,
            "dy": -10.0
           }
          ]
         },
         {
          "zh": "以半徑為斜邊求弦心距，再從半徑扣去這段距離。",
          "en": "Use the radius as hypotenuse to find the chord distance, then subtract this distance from the radius.",
          "mathLines": [
           "OM = \\sqrt{13^2 - 12^2} = 5\\text{ cm}",
           "MC = 13 - 5 = 8\\text{ cm}"
          ],
          "ref": "(Pyth. theorem)",
          "polygons": [
           [
            "O",
            "M",
            "B"
           ]
          ],
          "segmentLabels": [
           {
            "id": "om",
            "between": [
             "O",
             "M"
            ],
            "text": "5",
            "dx": -12.0,
            "dy": 0.3
           },
           {
            "id": "mc",
            "between": [
             "M",
             "C"
            ],
            "text": "MC = 8",
            "dx": -23.9,
            "dy": 2.5
           }
          ],
          "final": true,
          "answer": "MC = 8 cm (D)"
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
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"130.0\" r=\"82.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"54.5\" y1=\"162.0\" x2=\"205.5\" y2=\"162.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"130.0\" x2=\"130.0\" y2=\"212.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"130.0\" x2=\"205.5\" y2=\"162.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.15\" points=\"130.0,153.0 139.0,153.0 139.0,162.0\"/><circle cx=\"130.0\" cy=\"130.0\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"120.0\" y=\"120.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"54.5\" cy=\"162.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"42.6\" y=\"171.1\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"205.5\" cy=\"162.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"217.4\" y=\"171.1\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"130.0\" cy=\"212.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"130.0\" y=\"226.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"130.0\" cy=\"162.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"120.0\" y=\"152.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">M</text><text x=\"174.0\" y=\"134.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#24578a\" font-weight=\"600\">13 cm</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex3-m15",
      "type": "mc",
      "topic": "ex03",
      "unit": 14,
      "subtopic": "circle-properties",
      "difficulty": 3,
      "code": "EX3-Q15",
      "source": "S5 Term 1 Exam Practice 3 · Basic Properties of Circles",
      "stem": {
       "text": "In the figure, $PQRS$ is a circle. It is given that $PQ = QR$, $\\angle PQR = 104^\\circ$ and $\\angle QPS = 120^\\circ$. Find $\\angle PRS$.",
       "en": "In the figure, $PQRS$ is a circle. It is given that $PQ = QR$, $\\angle PQR = 104^\\circ$ and $\\angle QPS = 120^\\circ$. Find $\\angle PRS$.",
       "zh": "圖中 $PQRS$ 為一圓。已知 $PQ = QR$、$\\angle PQR = 104^\\circ$ 及 $\\angle QPS = 120^\\circ$。求 $\\angle PRS$。"
      },
      "options": {
       "A": "$16^\\circ$",
       "B": "$38^\\circ$",
       "C": "$22^\\circ$",
       "D": "$60^\\circ$"
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 圓內接四邊形求 $\\angle QRS$",
          "en": "Step 1 · Find $\\angle QRS$ using cyclic quad $PQRS$"
         },
         "math": "\\angle QRS\n= 180^\\circ - \\angle QPS\n= 180^\\circ - 120^\\circ\n= 60^\\circ",
         "zh": "在圓內接四邊形 $PQRS$ 中，對角互補得 $\\angle QRS = 60^\\circ$。",
         "en": "In cyclic quad $PQRS$, opposite angles are supplementary, so $\\angle QRS = 180^\\circ - 120^\\circ = 60^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 等腰 $\\triangle PQR$ 求 $\\angle QRP$ 後相減",
          "en": "Step 2 · Subtract $\\angle QRP$ from $\\angle QRS$"
         },
         "math": "\\angle QRP\n= \\frac{180^\\circ - 104^\\circ}{2}\n= 38^\\circ\n\\Rightarrow \\angle PRS\n= 60^\\circ - 38^\\circ\n= 22^\\circ",
         "zh": "因 $PQ=QR$，故 $\\angle QRP = 38^\\circ$，因此 $\\angle PRS = 60^\\circ - 38^\\circ = 22^\\circ$。答案是 C。",
         "en": "Since $PQ=QR$, $\\angle QRP = 38^\\circ$, so $\\angle PRS = 60^\\circ - 38^\\circ = 22^\\circ$. The answer is C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$120^\\circ-104^\\circ=16^\\circ$ 是兩個不同頂點的角之差。先把兩角都轉到 R。",
         "en": "The difference $120^\\circ-104^\\circ=16^\\circ$ uses different vertices. First find both angles at R."
        },
        {
         "opt": "B",
         "zh": "算出 $\\angle QRP = 38^\\circ$ 後忘了相減。",
         "en": "Found $\\angle QRP = 38^\\circ$ and stopped there."
        },
        {
         "opt": "D",
         "zh": "算出 $\\angle QRS = 60^\\circ$ 後誤當成答案。",
         "en": "Selected $\\angle QRS = 60^\\circ$ without subtracting $\\angle QRP$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "反算 $2(60^\\circ-22^\\circ)+104^\\circ=180^\\circ$，符合等腰三角形內角和。",
         "en": "Check $2(60^\\circ-22^\\circ)+104^\\circ=180^\\circ$, the angle sum in the isosceles triangle."
        }
       ],
       "tip": {
        "zh": "把所求角 $\\angle PRS$ 看成「$\\angle QRS - \\angle QRP$」，兩者分別來自圓內接四邊形及等腰三角形。",
        "en": "Express $\\angle PRS$ as $\\angle QRS - \\angle QRP$, using the cyclic quadrilateral and isosceles $\\triangle PQR$."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true,
          "hidden": true
         },
         "Q": {
          "at": 109.985144
         },
         "P": {
          "at": 185.985144
         },
         "R": {
          "at": 33.985144
         },
         "S": {
          "at": 229.985144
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
          "S",
          "P"
         ],
         [
          "P",
          "R"
         ]
        ],
        "intro": {
         "zh": "圓內接四邊形 $PQRS$ 中 $PQ = QR$、$\\angle PQR = 104^\\circ$ 及 $\\angle QPS = 120^\\circ$，求 $\\angle PRS$。",
         "en": "In cyclic quad $PQRS$, $PQ = QR$, $\\angle PQR = 104^\\circ$ and $\\angle QPS = 120^\\circ$. Find $\\angle PRS$."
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
          ]
         ],
         "arcs": [
          [
           "Q",
           "P",
           "R",
           "104°",
           "given",
           24
          ],
          [
           "P",
           "Q",
           "S",
           "120°",
           "given",
           22
          ]
         ]
        },
        "goal": [
         [
          "R",
          "P",
          "S",
          "?",
          "goal",
          32
         ]
        ],
        "steps": [
         {
          "zh": "先用圓內接四邊形對角互補求出 R 處的整個角。",
          "en": "Use supplementary opposite angles of the cyclic quadrilateral to find the whole angle at R.",
          "mathLines": [
           "\\angle QRS = 180^\\circ - 120^\\circ = 60^\\circ"
          ],
          "ref": "(opp. ∠s, cyclic quad.)",
          "arcs": [
           [
            "R",
            "Q",
            "S",
            "60°",
            "claim",
            22
           ]
          ]
         },
         {
          "zh": "等弦 PQ 和 QR 形成等腰三角形。從整個角扣去底角。",
          "en": "Equal chords PQ and QR form an isosceles triangle. Subtract its base angle from the whole angle.",
          "mathLines": [
           "\\angle QRP = \\frac{180^\\circ - 104^\\circ}{2} = 38^\\circ",
           "\\angle PRS = 60^\\circ - 38^\\circ = 22^\\circ"
          ],
          "ref": "(base ∠s, isos. △)",
          "polygons": [
           [
            "P",
            "Q",
            "R"
           ]
          ],
          "arcs": [
           [
            "R",
            "Q",
            "P",
            "38°",
            "accent",
            34
           ],
           [
            "R",
            "P",
            "S",
            "22°",
            "claim",
            32
           ]
          ],
          "final": true,
          "answer": "∠PRS = 22° (C)"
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
      "answer": "C",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"130.0\" r=\"82.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"48.4\" y1=\"138.6\" x2=\"102.0\" y2=\"52.9\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"102.0\" y1=\"52.9\" x2=\"198.0\" y2=\"84.1\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"198.0\" y1=\"84.1\" x2=\"77.3\" y2=\"192.8\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"77.3\" y1=\"192.8\" x2=\"48.4\" y2=\"138.6\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"48.4\" y1=\"138.6\" x2=\"198.0\" y2=\"84.1\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 117.2,57.9 A 16.0,16.0 0 0 1 93.5,66.5\"/><text x=\"111.9\" y=\"84.2\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">104°</text><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 184.6,96.2 A 18.0,18.0 0 0 1 181.1,90.3\"/><line x1=\"71.4\" y1=\"93.4\" x2=\"79.0\" y2=\"98.1\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><line x1=\"151.4\" y1=\"64.3\" x2=\"148.6\" y2=\"72.8\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><circle cx=\"48.4\" cy=\"138.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"35.5\" y=\"143.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text><circle cx=\"102.0\" cy=\"52.9\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"97.5\" y=\"44.7\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">Q</text><circle cx=\"198.0\" cy=\"84.1\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"208.8\" y=\"80.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">R</text><circle cx=\"77.3\" cy=\"192.8\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"68.9\" y=\"206.8\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">S</text></svg>",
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
      "id": "ex3-m16",
      "type": "mc",
      "topic": "ex03",
      "unit": 14,
      "subtopic": "circle-properties",
      "difficulty": 2,
      "code": "EX3-Q16",
      "source": "S5 Term 1 Exam Practice 3 · Basic Properties of Circles",
      "stem": {
       "text": "In the figure, $O$ is the centre of the circle. $AD$ is a diameter of the circle. $ADC$ is a straight line. $DB = DC$ and $\\angle DCB = 28^\\circ$. Find $x$.",
       "en": "In the figure, $O$ is the centre of the circle. $AD$ is a diameter of the circle. $ADC$ is a straight line. $DB = DC$ and $\\angle DCB = 28^\\circ$. Find $x$.",
       "zh": "圖中 $O$ 為圓心。$AD$ 為圓的直徑，$ADC$ 為一直線。若 $DB = DC$ 及 $\\angle DCB = 28^\\circ$，求 $x$。"
      },
      "options": {
       "A": "$34^\\circ$",
       "B": "$28^\\circ$",
       "C": "$56^\\circ$",
       "D": "$62^\\circ$"
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 等腰三角形與外角求 $\\angle ADB$",
          "en": "Step 1 · Use isosceles $\\triangle BDC$ and exterior angle"
         },
         "math": "\\angle DBC = \\angle DCB = 28^\\circ\n\\Rightarrow \\angle ADB\n= 28^\\circ + 28^\\circ\n= 56^\\circ",
         "zh": "因 $DB=DC$，底角 $\\angle DBC = 28^\\circ$；$\\angle ADB$ 為 $\\triangle BDC$ 的外角，故 $\\angle ADB = 56^\\circ$。",
         "en": "Since $DB=DC$, $\\angle DBC = 28^\\circ$, and exterior angle $\\angle ADB = 28^\\circ + 28^\\circ = 56^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 半圓上的圓周角求 $x$",
          "en": "Step 2 · Use angle in semi-circle"
         },
         "math": "\\angle ABD = 90^\\circ\n\\Rightarrow x\n= 180^\\circ - 90^\\circ - 56^\\circ\n= 34^\\circ",
         "zh": "因 $AD$ 為直徑，故 $\\angle ABD = 90^\\circ$，於 $\\triangle ABD$ 中得 $x = 34^\\circ$。答案是 A。",
         "en": "Since $AD$ is a diameter, $\\angle ABD = 90^\\circ$, so in $\\triangle ABD$, $x = 90^\\circ - 56^\\circ = 34^\\circ$. The answer is A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "$28^\\circ$ 是 $\\triangle BDC$ 的底角，$x$ 則在另一個直角三角形內。",
         "en": "The $28^\\circ$ base angle belongs to $\\triangle BDC$, whereas $x$ lies in the other right triangle."
        },
        {
         "opt": "C",
         "zh": "算出 $\\angle ADB=56^\\circ$ 後忘了用 $90^\\circ$ 相減。",
         "en": "Stopped at $\\angle ADB=56^\\circ$ without subtracting from $90^\\circ$."
        },
        {
         "opt": "D",
         "zh": "直接算成 $90^\\circ - 28^\\circ = 62^\\circ$。",
         "en": "Subtracted $28^\\circ$ directly from $90^\\circ$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "試 $x=34^\\circ$，則 $\\angle ADB=56^\\circ$，其鄰角為 $124^\\circ$，與兩個 $28^\\circ$ 合共 $180^\\circ$。",
         "en": "With $x=34^\\circ$, $\\angle ADB=56^\\circ$. Its supplement $124^\\circ$ and two angles of $28^\\circ$ total $180^\\circ$."
        }
       ],
       "tip": {
        "zh": "把 $28^\\circ$ 透過等腰三角形與外角帶入 $\\angle ADB=56^\\circ$，再配直徑所對的 $90^\\circ$ 即可求出 $x$。",
        "en": "Bring $28^\\circ$ into $\\triangle ABD$ via the exterior angle $\\angle ADB=56^\\circ$, then subtract from $90^\\circ$."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true
         },
         "A": {
          "at": 143.662874
         },
         "D": {
          "at": 323.662874
         },
         "B": {
          "at": 255.662874
         },
         "C": {
          "at": 323.662874,
          "r": 2.118386
         }
        },
        "segments": [
         [
          "A",
          "C"
         ],
         [
          "A",
          "B"
         ],
         [
          "B",
          "D"
         ],
         [
          "B",
          "C"
         ]
        ],
        "intro": {
         "zh": "$AD$ 為圓的直徑，$ADC$ 成一直線，且 $DB = DC$、$\\angle DCB = 28^\\circ$，求 $x = \\angle DAB$。",
         "en": "$AD$ is a diameter, $ADC$ is a straight line, $DB = DC$ and $\\angle DCB = 28^\\circ$. Find $x = \\angle DAB$."
        },
        "givens": {
         "ticks": [
          [
           "D",
           "B",
           1
          ],
          [
           "D",
           "C",
           1
          ]
         ],
         "arcs": [
          [
           "C",
           "D",
           "B",
           "28°",
           "given",
           34
          ]
         ]
        },
        "goal": [
         [
          "A",
          "D",
          "B",
          "x",
          "goal",
          32
         ]
        ],
        "steps": [
         {
          "zh": "等腰三角形 BDC 的兩個底角相等，兩者相加便得到 D 處的外角。",
          "en": "The equal base angles of triangle BDC add to the exterior angle at D.",
          "mathLines": [
           "\\angle DBC = 28^\\circ",
           "\\angle ADB = 28^\\circ + 28^\\circ = 56^\\circ"
          ],
          "ref": "(base ∠s, isos. △; ext. ∠ of △)",
          "polygons": [
           [
            "B",
            "D",
            "C"
           ]
          ],
          "arcs": [
           [
            "B",
            "D",
            "C",
            "28°",
            "accent",
            32
           ],
           [
            "D",
            "A",
            "B",
            "56°",
            "claim",
            26
           ]
          ]
         },
         {
          "zh": "直徑 AD 在 B 處對直角，餘下兩銳角互餘。",
          "en": "Diameter AD gives a right angle at B, so the remaining acute angles are complementary.",
          "mathLines": [
           "\\angle ABD = 90^\\circ",
           "x = 90^\\circ - 56^\\circ = 34^\\circ"
          ],
          "ref": "(∠ in semi-circle; ∠ sum of △)",
          "polygons": [
           [
            "A",
            "B",
            "D"
           ]
          ],
          "arcs": [
           [
            "B",
            "A",
            "D",
            "90°",
            "accent",
            16
           ],
           [
            "A",
            "D",
            "B",
            "34°",
            "claim",
            32
           ]
          ],
          "final": true,
          "answer": "x = 34° (A)"
         }
        ],
        "cx": 166.148,
        "cy": 188.158,
        "r": 124.148,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "A",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"104.0\" cy=\"118.0\" r=\"62.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"55.1\" y1=\"79.8\" x2=\"86.9\" y2=\"177.6\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"55.1\" y1=\"79.8\" x2=\"207.5\" y2=\"198.9\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"86.9\" y1=\"177.6\" x2=\"152.9\" y2=\"156.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"86.9\" y1=\"177.6\" x2=\"207.5\" y2=\"198.9\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 67.8,89.7 A 16.0,16.0 0 0 1 60.1,95.0\"/><text x=\"71.2\" y=\"106.8\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#24578a\" font-weight=\"600\">x</text><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 189.8,195.7 A 18.0,18.0 0 0 1 193.3,187.8\"/><text x=\"176.4\" y=\"189.0\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">28°</text><line x1=\"118.5\" y1=\"162.6\" x2=\"121.3\" y2=\"171.2\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><line x1=\"182.9\" y1=\"174.0\" x2=\"177.4\" y2=\"181.1\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><circle cx=\"104.0\" cy=\"118.0\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"110.0\" y=\"108.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"55.1\" cy=\"79.8\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"44.1\" y=\"73.8\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"152.9\" cy=\"156.2\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"158.9\" y=\"145.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"86.9\" cy=\"177.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"78.9\" y=\"191.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"207.5\" cy=\"198.9\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"218.5\" y=\"203.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex3-m17",
      "type": "mc",
      "topic": "ex03",
      "unit": 14,
      "subtopic": "circle-properties",
      "difficulty": 2,
      "code": "EX3-Q17",
      "source": "S5 Term 1 Exam Practice 3 · Basic Properties of Circles",
      "stem": {
       "text": "In the figure, $O$ is the centre of the circle. $\\widehat{AB} : \\widehat{BC} = 3 : 4$. The arc from $C$ to $A$ that does not pass through $B$ is twice as long as arc $BC$. Find $\\angle BOC$.",
       "en": "In the figure, $O$ is the centre of the circle. $\\widehat{AB} : \\widehat{BC} = 3 : 4$. The arc from $C$ to $A$ that does not pass through $B$ is twice as long as arc $BC$. Find $\\angle BOC$.",
       "zh": "圖中 $O$ 為圓心。$\\widehat{AB} : \\widehat{BC} = 3 : 4$。由 $C$ 至 $A$ 而不經 $B$ 的弧長是弧 $BC$ 長度的兩倍。求 $\\angle BOC$。"
      },
      "options": {
       "A": "$72^\\circ$",
       "B": "$48^\\circ$",
       "C": "$80^\\circ$",
       "D": "$96^\\circ$"
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 統一三段弧的連比",
          "en": "Step 1 · Combine into a three-part arc ratio"
         },
         "math": "\\widehat{BC} : \\widehat{CA}\n= 1 : 2\n= 4 : 8\n\\Rightarrow \\widehat{AB} : \\widehat{BC} : \\widehat{CA}\n= 3 : 4 : 8",
         "zh": "按圖沿圓周依次看三段弧，最後一段由 C 到 A 而不經 B。將 $2\\widehat{BC}=\\widehat{CA}$ 寫成 $\\widehat{BC}:\\widehat{CA}=1:2=4:8$，合併得三弧連比 $3:4:8$。",
         "en": "Follow the three consecutive arcs in the diagram, ending with the arc from C to A that avoids B. Rewrite $2\\widehat{BC}=\\widehat{CA}$ as $\\widehat{BC}:\\widehat{CA}=4:8$, giving $\\widehat{AB}:\\widehat{BC}:\\widehat{CA}=3:4:8$."
        },
        {
         "title": {
          "zh": "第 2 步 · 弧長與圓心角成正比",
          "en": "Step 2 · Arcs are proportional to angles at the centre"
         },
         "math": "\\angle BOC\n= \\frac{4}{3+4+8}\\times 360^\\circ\n= \\frac{4}{15}\\times 360^\\circ\n= 96^\\circ",
         "zh": "圓心角之和為 $360^\\circ$，按比例分配得 $\\angle BOC = 96^\\circ$。答案是 D。",
         "en": "Angles around $O$ sum to $360^\\circ$, so $\\angle BOC = \\frac{4}{15}\\times 360^\\circ = 96^\\circ$. The answer is D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "按比例分配時誤選了分子 $3$（算成 $\\angle AOB=72^\\circ$）。",
         "en": "Found $\\angle AOB = 72^\\circ$ instead of $\\angle BOC$."
        },
        {
         "opt": "B",
         "zh": "$48^\\circ$ 是把 $96^\\circ$ 除以二所得。頂點 O 在圓心，毋須減半。",
         "en": "Halving $96^\\circ$ gives $48^\\circ$. Vertex O is the centre, so no halving is needed."
        },
        {
         "opt": "C",
         "zh": "若四份為 $80^\\circ$，十五份只有 $300^\\circ$，不足一周。",
         "en": "If four parts are $80^\\circ$, fifteen parts total only $300^\\circ$, short of a full turn."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "以 $96^\\circ$ 為四份，三段弧對應 $72^\\circ,96^\\circ,192^\\circ$，合共 $360^\\circ$。",
         "en": "With $96^\\circ$ for four parts, the three arcs give $72^\\circ,96^\\circ,192^\\circ$, totalling $360^\\circ$."
        }
       ],
       "tip": {
        "zh": "把 $2\\widehat{BC}=\\widehat{CA}$ 化成比 $\\widehat{BC}:\\widehat{CA}=1:2$ 時要注意別反寫成 $2:1$。",
        "en": "Be careful not to reverse $2\\widehat{BC}=\\widehat{CA}$ into $\\widehat{BC}:\\widehat{CA}=2:1$; it is $1:2$."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true
         },
         "A": {
          "at": 188.553284
         },
         "B": {
          "at": 260.553284
         },
         "C": {
          "at": 356.553284
         }
        },
        "segments": [
         [
          "O",
          "A"
         ],
         [
          "O",
          "B"
         ],
         [
          "O",
          "C"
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
         ]
        ],
        "intro": {
         "zh": "圓心為 $O$，已知 $\\widehat{AB} : \\widehat{BC} = 3 : 4$ 及 $2\\widehat{BC} = \\widehat{CA}$，求 $\\angle BOC$。",
         "en": "$O$ is the centre with $\\widehat{AB} : \\widehat{BC} = 3 : 4$ and $2\\widehat{BC} = \\widehat{CA}$. Find $\\angle BOC$."
        },
        "goal": [
         [
          "O",
          "B",
          "C",
          "?",
          "goal",
          26
         ]
        ],
        "steps": [
         {
          "zh": "兩個比都包含弧 BC，先統一它的份數。由 C 返回 A 的弧不經 B。",
          "en": "Match the units of arc BC in both ratios. Take the arc from C back to A that avoids B.",
          "mathLines": [
           "\\widehat{BC} : \\widehat{CA} = 1 : 2 = 4 : 8",
           "\\widehat{AB} : \\widehat{BC} : \\widehat{CA} = 3 : 4 : 8"
          ],
          "ref": "(ratio)",
          "circleArcs": [
           [
            "A",
            "B",
            "C",
            "accent"
           ],
           [
            "B",
            "C",
            "A",
            "claim"
           ]
          ]
         },
         {
          "zh": "頂點 O 是圓心，以完整一周分配給三段弧，取 BC 所佔的四份。",
          "en": "O is the centre. Divide a full turn among the three arcs and take the four units for BC.",
          "mathLines": [
           "\\angle BOC = \\frac{4}{3+4+8}\\times 360^\\circ = 96^\\circ"
          ],
          "ref": "(arcs prop. to ∠s at centre; ∠s at a pt.)",
          "radii": [
           "B",
           "C"
          ],
          "arcs": [
           [
            "O",
            "B",
            "C",
            "96°",
            "claim",
            26
           ]
          ],
          "final": true,
          "answer": "∠BOC = 96° (D)"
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
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"130.0\" r=\"82.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"48.8\" y1=\"141.4\" x2=\"115.8\" y2=\"210.8\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"115.8\" y1=\"210.8\" x2=\"211.8\" y2=\"135.7\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"211.8\" y1=\"135.7\" x2=\"48.8\" y2=\"141.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"130.0\" x2=\"115.8\" y2=\"210.8\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"130.0\" x2=\"211.8\" y2=\"135.7\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 148.0,131.3 A 18.0,18.0 0 0 1 126.9,147.7\"/><circle cx=\"130.0\" cy=\"130.0\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"124.0\" y=\"118.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"48.8\" cy=\"141.4\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"35.9\" y=\"147.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"115.8\" cy=\"210.8\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"113.5\" y=\"227.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"211.8\" cy=\"135.7\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"224.8\" y=\"140.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex3-m18",
      "type": "mc",
      "topic": "ex03",
      "unit": 11,
      "subtopic": "quadratic-inequalities",
      "difficulty": 2,
      "code": "EX3-Q18",
      "source": "S5 Term 1 Exam Practice 3 · Quadratic Inequalities",
      "stem": {
       "text": "Which of the following inequalities has its solutions represented by the number line shown?",
       "en": "Which of the following inequalities has its solutions represented by the number line shown?",
       "zh": "下列哪一個不等式的解由圖中的數線表示？"
      },
      "options": {
       "A": "$x^2+4x-5 \\ge 0$",
       "B": "$x^2-4x-5 \\ge 0$",
       "C": "$x^2+4x-5 \\le 0$",
       "D": "$x^2+4x-5 > 0$"
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 讀出數線解集",
          "en": "Step 1 · Read the solution set"
         },
         "math": "x \\le -5 \\text{ or } x \\ge 1",
         "zh": "實心點向兩側延伸代表 $x \\le -5$ 或 $x \\ge 1$。",
         "en": "Solid dots pointing outward represent $x \\le -5$ or $x \\ge 1$."
        },
        {
         "title": {
          "zh": "第 2 步 · 還原成二次不等式",
          "en": "Step 2 · Form the quadratic inequality"
         },
         "math": "(x+5)(x-1) \\ge 0\n\\Rightarrow x^2+4x-5 \\ge 0",
         "zh": "先寫出兩個在端點等於零的因式，再看所選範圍內它們是否同號。展開 $(x+5)(x-1)$ 並配合兩側區間取 $\\ge 0$，得 $x^2+4x-5 \\ge 0$。答案是 A。",
         "en": "Write factors that vanish at the endpoints and test whether their signs agree in the shaded range. Expanding $(x+5)(x-1)$ and taking outer intervals gives $x^2+4x-5 \\ge 0$. The answer is A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "誤寫成 $(x-5)(x+1)$ 使一次項符號反轉。",
         "en": "Got the sign of the $x$ term backward."
        },
        {
         "opt": "C",
         "zh": "把兩側區間誤當成中間夾區間（$\\le 0$）。",
         "en": "Confused outer rays with the bounded interval $\\le 0$."
        },
        {
         "opt": "D",
         "zh": "嚴格大於不包括兩根，與兩個實心點不符。",
         "en": "Strict positivity excludes both roots, contrary to the two filled endpoints."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "代 $1$ 得 $0$，符合實心點。代 $0$ 得 $-5$，正好排除兩根之間的點。",
         "en": "At $1$ the value $0$ fits a filled endpoint. At $0$ the value $-5$ excludes a point between the roots."
        }
       ],
       "tip": {
        "zh": "二次項係數為正且有兩相異實根時，兩根之間為負、兩側為正，實心端點才包括等號。",
        "en": "With a positive leading coefficient and two distinct real roots, the sign is negative between the roots and positive outside. Filled endpoints include equality."
       }
      },
      "answer": "A",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><defs><marker id=\"ar-ex3q18\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"5.2\" markerHeight=\"5.2\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#221f1c\"/></marker></defs><line x1=\"22.0\" y1=\"152.0\" x2=\"238.0\" y2=\"152.0\" stroke=\"#221f1c\" stroke-width=\"1.5\" marker-start=\"url(#ar-ex3q18)\" marker-end=\"url(#ar-ex3q18)\"/><text x=\"248.0\" y=\"156.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">x</text><line x1=\"82.0\" y1=\"148.0\" x2=\"82.0\" y2=\"156.0\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><line x1=\"82.0\" y1=\"152.0\" x2=\"82.0\" y2=\"108.0\" stroke=\"#24578a\" stroke-width=\"1.6\"/><text x=\"82.0\" y=\"170.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\">-5</text><line x1=\"178.0\" y1=\"148.0\" x2=\"178.0\" y2=\"156.0\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><line x1=\"178.0\" y1=\"152.0\" x2=\"178.0\" y2=\"108.0\" stroke=\"#24578a\" stroke-width=\"1.6\"/><text x=\"178.0\" y=\"170.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\">1</text><line x1=\"82.0\" y1=\"108.0\" x2=\"34.0\" y2=\"108.0\" stroke=\"#24578a\" stroke-width=\"2.2\" marker-end=\"url(#ar-ex3q18)\"/><line x1=\"178.0\" y1=\"108.0\" x2=\"226.0\" y2=\"108.0\" stroke=\"#24578a\" stroke-width=\"2.2\" marker-end=\"url(#ar-ex3q18)\"/><circle cx=\"82.0\" cy=\"108.0\" r=\"4.2\" fill=\"#24578a\" stroke=\"#24578a\" stroke-width=\"2\"/><circle cx=\"178.0\" cy=\"108.0\" r=\"4.2\" fill=\"#24578a\" stroke=\"#24578a\" stroke-width=\"2\"/></svg>",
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
      "id": "ex3-m19",
      "type": "mc",
      "topic": "ex03",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 2,
      "code": "EX3-Q19",
      "source": "S5 Term 1 Exam Practice 3 · Probability",
      "stem": {
       "text": "A bag contains five cards numbered $1, 3, 3, 4$ and $6$ respectively. Two cards are randomly drawn from the bag at the same time. Find the probability that the sum of the numbers drawn is greater than $7$.",
       "en": "A bag contains five cards numbered $1, 3, 3, 4$ and $6$ respectively. Two cards are randomly drawn from the bag at the same time. Find the probability that the sum of the numbers drawn is greater than $7$.",
       "zh": "袋中有五張分別寫有 $1, 3, 3, 4$ 及 $6$ 的卡。同時從袋中隨機抽出兩張卡。求所抽出兩數之和大於 $7$ 的概率。"
      },
      "options": {
       "A": "$\\frac{1}{5}$",
       "B": "$\\frac{3}{10}$",
       "C": "$\\frac{2}{5}$",
       "D": "$\\frac{1}{2}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 視所有卡為相異個體列舉 $C^5_2=10$ 種組合",
          "en": "Step 1 · Treat the two $3$'s as distinct cards ($10$ pairs)"
         },
         "math": "C^5_2=10\n3_a+6=9,\\quad 3_b+6=9\n4+6=10",
         "zh": "即使有兩張卡寫著 $3$，抽卡時仍屬於兩張不同的實體卡，共有 $10$ 種等可能組合，其中和大於 $7$ 只有 $3$ 組。",
         "en": "Treat the two $3$'s as distinct physical cards, giving $10$ equally likely pairs. Only $3$ pairs have a sum strictly greater than $7$."
        },
        {
         "title": {
          "zh": "第 2 步 · 計算概率",
          "en": "Step 2 · Compute the probability"
         },
         "math": "\\frac{3}{10}",
         "zh": "所求概率為 $\\frac{3}{10}$。答案是 B。",
         "en": "The required probability is $\\frac{3}{10}$. The answer is B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "把兩張寫有 $3$ 的卡合併只算一次。",
         "en": "Merged the two $3$-cards into a single outcome."
        },
        {
         "opt": "C",
         "zh": "若把 $(1,6)$ 也算入便多一組，和是 $7$，不合嚴格大於。",
         "en": "Counting $(1,6)$ adds one pair, but its sum is exactly $7$."
        },
        {
         "opt": "D",
         "zh": "若計五組，便至少多計兩組。兩張 $3$ 各配 $4$ 都只有 $7$，兩組都要刪去。",
         "en": "Five pairs include at least two extras. Pairing each $3$ with $4$ gives only $7$ in both cases."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "不抽 $6$ 時最大和只有 $4+3=7$。抽了 $6$ 後，另一張可為兩張 $3$ 或一張 $4$，共三組。",
         "en": "Without $6$ the maximum is $4+3=7$. With $6$, either $3$ or the $4$ works, giving three pairs."
        }
       ],
       "tip": {
        "zh": "寫有相同數字的兩張卡在抽樣時仍佔兩個等可能名額，切勿合併當成 $1$ 張；同時留意「大於 $7$」不含 $3+4=7$。",
        "en": "Treat identical-numbered cards as distinct equally likely cards, and note 'greater than 7' excludes $3+4=7$."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "ex3-m20",
      "type": "mc",
      "topic": "ex03",
      "unit": 16,
      "subtopic": "counting",
      "difficulty": 1,
      "code": "EX3-Q20",
      "source": "S5 Term 1 Exam Practice 3 · Counting",
      "stem": {
       "text": "A survey has $8$ yes-no questions and $6$ multiple-choice questions with $3$ options each. If every question must be answered with one choice, in how many ways can the survey be completed?",
       "en": "A survey has $8$ yes-no questions and $6$ multiple-choice questions with $3$ options each. If every question must be answered with one choice, in how many ways can the survey be completed?",
       "zh": "一份問卷有 $8$ 道「是／否」問題和 $6$ 道各有 $3$ 個選項的多項選擇題。若每題必須選答一個選項，問共有多少種不同的填寫方式？"
      },
      "options": {
       "A": "$8^2 \\times 6^3$",
       "B": "$8 \\times 2 + 6 \\times 3$",
       "C": "$2^8 \\times 3^6$",
       "D": "$2^6 \\times 3^8$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 分別計數兩部分選項數",
          "en": "Step 1 · Count ways for each part"
         },
         "math": "2^8 \\text{ and } 3^6",
         "zh": "每一格都要填，且每個選擇都可配下一格的所有選擇，所以要相乘。$8$ 道是非題有 $2^8$ 種答法，$6$ 道三選題有 $3^6$ 種答法。",
         "en": "Each position must be filled and permits every choice at the next position, so multiply the counts. There are $2^8$ ways for the $8$ yes-no questions and $3^6$ ways for the $6$ three-option questions."
        },
        {
         "title": {
          "zh": "第 2 步 · 運用乘法原理",
          "en": "Step 2 · Multiply the counts"
         },
         "math": "2^8 \\times 3^6",
         "zh": "由乘法原理得總方法數為 $2^8 \\times 3^6$。答案是 C。",
         "en": "By the multiplication rule, the total number of ways is $2^8 \\times 3^6$. The answer is C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "將底數與指數倒轉。",
         "en": "Swapped the base and exponent."
        },
        {
         "opt": "B",
         "zh": "誤把乘法原理寫成加法。",
         "en": "Added instead of multiplying."
        },
        {
         "opt": "D",
         "zh": "兩類的題數互換了。八道是非題對應 $2^8$。",
         "en": "The counts are swapped. Eight binary questions give $2^8$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "把是非題每兩題一組有 $4^4$ 種，三選題每兩題一組有 $9^3$ 種，乘積是 $2^8\\times3^6$。",
         "en": "Pair the binary questions for $4^4$ patterns and the others for $9^3$. Their product is $2^8\\times3^6$."
        }
       ],
       "tip": {
        "zh": "每題都有 $n$ 個選項且每題選一項，$r$ 題便有 $n^r$ 種作答方法。",
        "en": "With $n$ choices per question and one choice required for each of $r$ questions, there are $n^r$ answer patterns."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "ex3-m21",
      "type": "mc",
      "topic": "ex03",
      "unit": 16,
      "subtopic": "permutation",
      "difficulty": 3,
      "code": "EX3-Q21",
      "source": "S5 Term 1 Exam Practice 3 · Permutation",
      "stem": {
       "text": "How many $4$-digit even numbers can be formed by choosing '$0$', '$1$', '$3$', '$4$' and '$7$' as the digits without repetition?",
       "en": "How many $4$-digit even numbers can be formed by choosing '$0$', '$1$', '$3$', '$4$' and '$7$' as the digits without repetition?",
       "zh": "從「$0$」、「$1$」、「$3$」、「$4$」及「$7$」中選取數字（不可重複），可組成多少個 $4$ 位偶數？"
      },
      "options": {
       "A": "$42$",
       "B": "$48$",
       "C": "$36$",
       "D": "$24$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 分開「個位為 0」與「個位為 4」兩類",
          "en": "Step 1 · Split into units digit 0 and units digit 4"
         },
         "math": "\\text{Units } 0: P^4_3 = 24\n\\text{Units } 4: 3 \\times P^3_2 = 18",
         "zh": "先處理限制最多的一位，填好後便不能重用該數字。偶數個位只能是 $0$ 或 $4$。當個位為 $0$ 時，千位自然不為 $0$，其餘三位有 $P^4_3=24$ 種；當個位為 $4$ 時，千位只能選 $1,3,7$（$3$ 種），十位及百位有 $P^3_2=6$ 種，共 $18$ 種。",
         "en": "Start with the most restricted position and remove that digit from the choices. If the units digit is $0$, the remaining $3$ places have $P^4_3=24$ ways. If the units digit is $4$, the thousands digit cannot be $0$ ($3$ choices from $\\{1,3,7\\}$), giving $3\\times P^3_2=18$ ways."
        },
        {
         "title": {
          "zh": "第 2 步 · 相加兩類互斥情況",
          "en": "Step 2 · Sum both cases"
         },
         "math": "24 + 18 = 42",
         "zh": "合計 $24 + 18 = 42$ 個。答案是 A。",
         "en": "Adding the two cases gives $24 + 18 = 42$. The answer is A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "忘記排除千位為 $0$ 的情況，算成 $2 \\times P^4_3 = 48$。",
         "en": "Forgot that the thousands digit cannot be $0$ ($2 \\times P^4_3 = 48$)."
        },
        {
         "opt": "C",
         "zh": "$2(3)(3)(2)=36$ 把兩類都當成千位只有三種選擇，尾數為 $0$ 時其實有四種。",
         "en": "The count $2(3)(3)(2)=36$ allows three leading digits in both cases. A final $0$ leaves four."
        },
        {
         "opt": "D",
         "zh": "只算了其中一類情況（$24$）。",
         "en": "Counted only the units-digit-$0$ case."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "暫准 $0$ 開頭有 $2(4)(3)(2)=48$ 種。首位 $0$、尾位 $4$ 有 $3(2)=6$ 種，扣去得 $42$。",
         "en": "Allow a leading zero for $2(4)(3)(2)=48$ strings. Remove $3(2)=6$ starting in $0$ and ending in $4$ to get $42$."
        }
       ],
       "tip": {
        "zh": "數字中同時出現「$0$」和「偶數限制」時，$0$ 放在個位與不放在個位會影響千位選法，必須分開兩類計算。",
        "en": "When $0$ is available in even-digit permutations, always split into cases: units digit $0$ vs. non-zero even digit."
       }
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "ex3-m22",
      "type": "mc",
      "topic": "ex03",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 3,
      "code": "EX3-Q22",
      "source": "S5 Term 1 Exam Practice 3 · Probability",
      "stem": {
       "text": "A letter is chosen randomly from each of the two words 'SUCCESS' and 'SCHOOL'. Find the probability that the two letters chosen are different.",
       "en": "A letter is chosen randomly from each of the two words 'SUCCESS' and 'SCHOOL'. Find the probability that the two letters chosen are different.",
       "zh": "從英文字「SUCCESS」與「SCHOOL」中各自隨機抽出一個字母。求抽出的兩個字母不相同的概率。"
      },
      "options": {
       "A": "$\\frac{5}{42}$",
       "B": "$\\frac{19}{21}$",
       "C": "$\\frac{11}{14}$",
       "D": "$\\frac{37}{42}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 點算兩詞抽出相同字母的配對數",
          "en": "Step 1 · Count matching letter pairs"
         },
         "math": "\\text{Total}=7\\times 6=42\n\\text{Same: } S(3\\times 1) + C(2\\times 1)\n= 5",
         "zh": "只有兩個字母在兩詞都出現，先數相同的配對。「SUCCESS」有 $7$ 個字母，「SCHOOL」有 $6$ 個字母，共有 $42$ 種配對。兩詞共有的字母為 S（$3\\times 1$）與 C（$2\\times 1$），共 $5$ 種相同配對。",
         "en": "Only two letters occur in both words, so count matching pairs first. 'SUCCESS' has $7$ letters and 'SCHOOL' has $6$, giving $42$ pairs. Shared letters are S ($3\\times 1$) and C ($2\\times 1$), making $5$ identical pairs."
        },
        {
         "title": {
          "zh": "第 2 步 · 用補集求不同字母之概率",
          "en": "Step 2 · Subtract from $1$"
         },
         "math": "1 - \\frac{5}{42} = \\frac{37}{42}",
         "zh": "不同字母的概率為 $1 - \\frac{5}{42} = \\frac{37}{42}$。答案是 D。",
         "en": "The probability of choosing different letters is $1 - \\frac{5}{42} = \\frac{37}{42}$. The answer is D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "算出相同字母的概率 $\\frac{5}{42}$ 卻忘了用 $1$ 減去。",
         "en": "Found the probability of matching letters instead of different letters."
        },
        {
         "opt": "B",
         "zh": "數錯「SUCCESS」裡 S 或 C 的次數。",
         "en": "Miscounted the occurrences of S or C in 'SUCCESS'."
        },
        {
         "opt": "C",
         "zh": "$11/14$ 表示有 $9$ 組相同，但 S 只有三組，C 只有兩組。",
         "en": "This implies nine matches. S gives only three and C only two."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "由第一詞的位置數不同配對。五個 S 或 C 各可配五個位置，其餘兩個各可配六個，得 $25+12=37$。",
         "en": "Count unlike pairs by positions in the first word. Five S or C positions allow five choices each and two others allow six, giving $25+12=37$."
        }
       ],
       "tip": {
        "zh": "求不同字母的概率，先把相同配對數除以全部配對數（本題為 $42$），再用 $1$ 減去。",
        "en": "Divide matching pairs by the total number of pairs ($42$ here), then subtract from $1$ to find the probability of different letters."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "ex3-m23",
      "type": "mc",
      "topic": "ex03",
      "unit": 5,
      "subtopic": "sum-product-roots",
      "difficulty": 3,
      "code": "EX3-Q23",
      "source": "S5 Term 1 Exam Practice 3 · Quadratic Equations",
      "stem": {
       "text": "If $\\alpha$ and $\\beta$ are the roots of the quadratic equation $x^2+6x+q=0$, then $\\alpha^2-6\\beta =$",
       "en": "If $\\alpha$ and $\\beta$ are the roots of the quadratic equation $x^2+6x+q=0$, then $\\alpha^2-6\\beta =$",
       "zh": "若 $\\alpha$ 及 $\\beta$ 為二次方程 $x^2+6x+q=0$ 的根，則 $\\alpha^2-6\\beta =$"
      },
      "options": {
       "A": "$-36-q$.",
       "B": "$36+q$.",
       "C": "$36-q$.",
       "D": "$-6-q$."
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入 $\\alpha$ 降次並寫出兩根之和",
          "en": "Step 1 · Reduce $\\alpha^2$ and state the sum of roots"
         },
         "math": "\\alpha^2 = -6\\alpha - q\n\\alpha + \\beta = -6",
         "zh": "要把兩個根合併成 $\\alpha+\\beta$，先用原方程消去平方。將 $x=\\alpha$ 代入方程得 $\\alpha^2 = -6\\alpha - q$；由根與係數關係得 $\\alpha+\\beta=-6$。",
         "en": "To form $\\alpha+\\beta$, first use the original equation to eliminate the square. Substituting $\\alpha$ gives $\\alpha^2 = -6\\alpha - q$, and the sum of roots is $\\alpha+\\beta=-6$."
        },
        {
         "title": {
          "zh": "第 2 步 · 合併求值",
          "en": "Step 2 · Combine and evaluate"
         },
         "math": "\\alpha^2 - 6\\beta\n= -6\\alpha - q - 6\\beta\n= -6(\\alpha+\\beta) - q\n= -6(-6) - q\n= 36 - q",
         "zh": "代入得 $-6(-6)-q = 36-q$。答案是 C。",
         "en": "Substituting $\\alpha+\\beta=-6$ gives $-6(-6)-q = 36-q$. The answer is C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤把 $\\alpha+\\beta$ 當成 $+6$（得出 $-36-q$）。",
         "en": "Used $+6$ for $\\alpha+\\beta$ instead of $-6$."
        },
        {
         "opt": "B",
         "zh": "移項 $+q$ 時沒有變負號。",
         "en": "Forgot to change the sign of $+q$ when transposing."
        },
        {
         "opt": "D",
         "zh": "提出 $-6$ 後還須乘根的和 $-6$，故常數是 $36$。",
         "en": "After factoring out $-6$, multiply by the root sum $-6$ to obtain $36$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "取 $q=5$，兩根是 $-1,-5$，代入得 $1+30=31$，只有 $36-5$ 符合。",
         "en": "Set $q=5$. The roots $-1,-5$ give $1+30=31$, matching only $36-5$."
        }
       ],
       "tip": {
        "zh": "對 $ax^2+bx+c=0$，先用原式消去根的平方，再代入根的和 $-b/a$。",
        "en": "For $ax^2+bx+c=0$, eliminate the squared root using the equation, then substitute the sum $-b/a$."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "ex3-m24",
      "type": "mc",
      "topic": "ex03",
      "unit": 5,
      "subtopic": "complex-numbers",
      "difficulty": 2,
      "code": "EX3-Q24",
      "source": "S5 Term 1 Exam Practice 3 · Complex Numbers",
      "stem": {
       "text": "Let $k$ be a real number. If $2k + \\frac{25}{4-3i}$ is a purely imaginary number, then $k=$",
       "en": "Let $k$ be a real number. If $2k + \\frac{25}{4-3i}$ is a purely imaginary number, then $k=$",
       "zh": "設 $k$ 為實數。若 $2k + \\frac{25}{4-3i}$ 為純虛數，則 $k=$"
      },
      "options": {
       "A": "$-4$.",
       "B": "$-2$.",
       "C": "$0$.",
       "D": "$2$."
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 將複數分母實數化",
          "en": "Step 1 · Rationalise the denominator"
         },
         "math": "\\frac{25}{4-3i}\n= \\frac{25(4+3i)}{4^2-(3i)^2}\n= \\frac{25(4+3i)}{25}\n= 4+3i",
         "zh": "分子分母同乘 $4+3i$，因 $4^2-(3i)^2 = 16+9 = 25$，約分得 $4+3i$。",
         "en": "Multiply top and bottom by $4+3i$. Since $4^2-(3i)^2 = 25$, this simplifies to $4+3i$."
        },
        {
         "title": {
          "zh": "第 2 步 · 令實部等於零",
          "en": "Step 2 · Set the real part to zero"
         },
         "math": "(2k+4) + 3i \\text{ purely imaginary}\n\\Rightarrow 2k+4=0\n\\Rightarrow k=-2",
         "zh": "原式化簡為 $(2k+4)+3i$；純虛數的實部為 $0$，解得 $k=-2$。答案是 B。",
         "en": "The expression becomes $(2k+4)+3i$. Setting the real part $2k+4=0$ gives $k=-2$. The answer is B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "忘了除以 $2k$ 的係數 $2$，得出 $k=-4$。",
         "en": "Forgot to divide by $2$ when solving $2k+4=0$."
        },
        {
         "opt": "C",
         "zh": "代 $0$ 仍有實部 $4$，要用 $2k$ 抵消。",
         "en": "At $0$ the real part remains $4$. It must be cancelled by $2k$."
        },
        {
         "opt": "D",
         "zh": "移項 $+4$ 時忘記變負號。",
         "en": "Forgot the minus sign when solving $2k+4=0$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "由 $(4-3i)(4+3i)=25$，分式正好是 $4+3i$。試 $k=-2$ 只餘 $3i$。",
         "en": "Since $(4-3i)(4+3i)=25$, the fraction equals $4+3i$. At $k=-2$ only $3i$ remains."
        }
       ],
       "tip": {
        "zh": "分母出現 $a-bi$ 時乘上共軛複數 $a+bi$，分母會化為 $a^2+b^2$（加號不是減號）。",
        "en": "Multiplying $(a-bi)(a+bi)$ yields $a^2+b^2$ (a sum of squares, not a difference)."
       }
      },
      "answer": "B",
      "verify": "checked"
     }
    ]
   ]
  },
  {
   "id": "ex03-2",
   "title": {
    "zh": "乙部 · 第 25 至 36 題",
    "en": "Section B · Questions 25–36"
   },
   "cards": [],
   "long": [],
   "pages": [
    [
     {
      "id": "ex3-m25",
      "type": "mc",
      "topic": "ex03",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 3,
      "code": "EX3-Q25",
      "source": "S5 Term 1 Exam Practice 3 · Probability",
      "stem": {
       "text": "Kelly shoots four free throws in a basketball practice. If the probability of each throw scoring is $\\frac{2}{3}$ independently, find the probability that Kelly misses at least one throw.",
       "en": "Kelly shoots four free throws in a basketball practice. If the probability of each throw scoring is $\\frac{2}{3}$ independently, find the probability that Kelly misses at least one throw.",
       "zh": "凱莉在籃球練習中投籃四次。若每次投中籃的概率獨立為 $\\frac{2}{3}$，求凱莉至少投失一球的概率。"
      },
      "options": {
       "A": "$\\frac{16}{81}$",
       "B": "$\\frac{1}{81}$",
       "C": "$\\frac{65}{81}$",
       "D": "$\\frac{80}{81}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先求四次全中的概率",
          "en": "Step 1 · Find the probability of four hits"
         },
         "math": "P(\\text{all 4 score})\n= \\left(\\frac{2}{3}\\right)^4\n= \\frac{16}{81}",
         "zh": "「至少投失一球」的補集是「四球全中」，概率為 $\\left(\\frac{2}{3}\\right)^4 = \\frac{16}{81}$。",
         "en": "The complement of missing at least once is scoring all $4$ throws, with probability $\\left(\\frac{2}{3}\\right)^4 = \\frac{16}{81}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 用 $1$ 減去補集",
          "en": "Step 2 · Subtract from $1$"
         },
         "math": "1 - \\frac{16}{81} = \\frac{65}{81}",
         "zh": "因此所求概率為 $1 - \\frac{16}{81} = \\frac{65}{81}$。答案是 C。",
         "en": "Hence the probability is $1 - \\frac{16}{81} = \\frac{65}{81}$. The answer is C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "算出全中概率 $\\frac{16}{81}$ 卻忘了用 $1$ 減去。",
         "en": "Stopped at the probability of all $4$ scoring."
        },
        {
         "opt": "B",
         "zh": "$1/81$ 要四次全失，題目只要求至少一次投失。",
         "en": "The value $1/81$ requires four misses. A single miss already qualifies."
        },
        {
         "opt": "D",
         "zh": "誤算成 $1 - \\left(\\frac{1}{3}\\right)^4 = \\frac{80}{81}$（那是至少命中一球）。",
         "en": "Computed $1 - (1/3)^4$, which is the probability of scoring at least once."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "按首次投失的位置相加，得 $1/3+2/9+4/27+8/81=(27+18+12+8)/81$。",
         "en": "Sum by the first miss to get $1/3+2/9+4/27+8/81=(27+18+12+8)/81$."
        }
       ],
       "tip": {
        "zh": "至少錯 $1$ 次的題型不用逐一算錯 $1, 2, 3, 4$ 次，直接用 $1 - P(\\text{all 4 score})$。",
        "en": "Compute $1 - P(\\text{all succeed})$ instead of summing the $1, 2, 3,$ and $4$ miss cases."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "ex3-m26",
      "type": "mc",
      "topic": "ex03",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 3,
      "code": "EX3-Q26",
      "source": "S5 Term 1 Exam Practice 3 · Probability",
      "stem": {
       "text": "David has $7$ keys in which $2$ of them can open a door. If he tries the keys one by one without replacement, find the probability that he can open the door with no more than $2$ trials.",
       "en": "David has $7$ keys in which $2$ of them can open a door. If he tries the keys one by one without replacement, find the probability that he can open the door with no more than $2$ trials.",
       "zh": "大衛有 $7$ 把鎖匙，其中 $2$ 把能打開門鎖。若他不放回地逐一嘗試，求他在不超過 $2$ 次試驗內打開門鎖的概率。"
      },
      "options": {
       "A": "$\\frac{10}{21}$",
       "B": "$\\frac{2}{7}$",
       "C": "$\\frac{24}{49}$",
       "D": "$\\frac{11}{21}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 計算前兩次都打不開的概率",
          "en": "Step 1 · Find the probability that both trials fail"
         },
         "math": "P(\\text{first 2 fail})\n= \\frac{5}{7}\\times\\frac{4}{6}\n= \\frac{10}{21}",
         "zh": "打不開的鎖匙有 $5$ 把；不放回地連試兩把皆失敗的概率為 $\\frac{5}{7}\\times\\frac{4}{6} = \\frac{10}{21}$。",
         "en": "There are $5$ wrong keys; failing on both of the first two draws without replacement has probability $\\frac{5}{7}\\times\\frac{4}{6} = \\frac{10}{21}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 用 $1$ 減去補集",
          "en": "Step 2 · Subtract from $1$"
         },
         "math": "1 - \\frac{10}{21} = \\frac{11}{21}",
         "zh": "「不超過 $2$ 次成功」即「非前 $2$ 次皆敗」，概率為 $1 - \\frac{10}{21} = \\frac{11}{21}$。答案是 D。",
         "en": "Opening the door in at most $2$ trials has probability $1 - \\frac{10}{21} = \\frac{11}{21}$. The answer is D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "算出兩次皆失敗的概率 $\\frac{10}{21}$ 後忘了用 $1$ 減。",
         "en": "Forgot to subtract $\\frac{10}{21}$ from $1$."
        },
        {
         "opt": "B",
         "zh": "$2/7$ 只計首次成功，還要加第二次才成功的一條分枝。",
         "en": "The value $2/7$ counts first-try success only. Include the branch succeeding on the second try."
        },
        {
         "opt": "C",
         "zh": "忘記是不放回抽樣而算成 $1-\\left(\\frac{5}{7}\\right)^2 = \\frac{24}{49}$。",
         "en": "Treated the trials as with replacement ($1-(5/7)^2$)."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "直接加首試成功及先失敗後成功，得 $2/7+(5/7)(2/6)=11/21$。",
         "en": "Add first success and failure then success to get $2/7+(5/7)(2/6)=11/21$."
        }
       ],
       "tip": {
        "zh": "求至少一次成功，可先沿着每次都失敗的路徑相乘，再用 $1$ 減去所得概率。",
        "en": "For at least one success, multiply along the path where every trial fails, then subtract that probability from $1$."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "ex3-m27",
      "type": "mc",
      "topic": "ex03",
      "unit": 14,
      "subtopic": "tangents",
      "difficulty": 3,
      "code": "EX3-Q27",
      "source": "S5 Term 1 Exam Practice 3 · Tangents to Circles",
      "stem": {
       "text": "In the figure, $O$ is the centre of the circle $ABC$. $DE$ is the tangent to the circle at $A$. If $\\angle BAD = 70^\\circ$ and $\\angle BCO = 26^\\circ$, then $\\angle ABC =$",
       "en": "In the figure, $O$ is the centre of the circle $ABC$. $DE$ is the tangent to the circle at $A$. If $\\angle BAD = 70^\\circ$ and $\\angle BCO = 26^\\circ$, then $\\angle ABC =$",
       "zh": "圖中 $O$ 為圓 $ABC$ 的圓心。$DE$ 為圓於 $A$ 的切線。若 $\\angle BAD = 70^\\circ$ 及 $\\angle BCO = 26^\\circ$，則 $\\angle ABC =$"
      },
      "options": {
       "A": "$44^\\circ$.",
       "B": "$46^\\circ$.",
       "C": "$52^\\circ$.",
       "D": "$64^\\circ$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 交錯弓形圓周角求 $\\angle ACB$ 及 $\\angle ACO$",
          "en": "Step 1 · Find $\\angle ACB$ and $\\angle ACO$"
         },
         "math": "\\angle ACB = \\angle BAD = 70^\\circ\n\\Rightarrow \\angle ACO\n= 70^\\circ - 26^\\circ\n= 44^\\circ",
         "zh": "連接 $AC$。由交錯弓形圓周角得 $\\angle ACB = \\angle BAD = 70^\\circ$，減去 $\\angle BCO$ 得 $\\angle ACO = 44^\\circ$。",
         "en": "Join $AC$. By the alternate segment theorem, $\\angle ACB = \\angle BAD = 70^\\circ$, so $\\angle ACO = 70^\\circ - 26^\\circ = 44^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 等腰 $\\triangle OAC$ 與圓心角定理",
          "en": "Step 2 · Isosceles $\\triangle OAC$ and angle at centre"
         },
         "math": "\\angle AOC\n= 180^\\circ - 2(44^\\circ)\n= 92^\\circ\n\\Rightarrow \\angle ABC\n= \\frac{1}{2}\\angle AOC\n= 46^\\circ",
         "zh": "因 $OA=OC$，故 $\\angle AOC = 92^\\circ$，圓周角 $\\angle ABC = \\frac{1}{2}(92^\\circ) = 46^\\circ$。答案是 B。",
         "en": "Since $OA=OC$, $\\angle AOC = 92^\\circ$, so $\\angle ABC = \\frac{1}{2}(92^\\circ) = 46^\\circ$. The answer is B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "求出 $\\angle ACO=44^\\circ$ 後直接當成答案。",
         "en": "Stopped at $\\angle ACO = 44^\\circ$ instead of finding $\\angle ABC$."
        },
        {
         "opt": "C",
         "zh": "誤把 $\\angle BCO=26^\\circ$ 乘 $2$。",
         "en": "Doubled $\\angle BCO=26^\\circ$."
        },
        {
         "opt": "D",
         "zh": "$64^\\circ=90^\\circ-26^\\circ$ 使用了 $\\angle BCO$，應使用 $\\angle ACO$。",
         "en": "The value $64^\\circ=90^\\circ-26^\\circ$ uses $\\angle BCO$ where $\\angle ACO$ is needed."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "等腰三角形給出 $\\angle ABC=90^\\circ-\\angle ACO=90^\\circ-44^\\circ=46^\\circ$。",
         "en": "The isosceles triangle gives $\\angle ABC=90^\\circ-\\angle ACO=90^\\circ-44^\\circ=46^\\circ$."
        }
       ],
       "tip": {
        "zh": "切線角先轉為圓周角，再連半徑找等腰三角形。",
        "en": "Transfer the tangent angle to the circumference, then join radii to form an isosceles triangle."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true
         },
         "A": {
          "at": 270.246944
         },
         "B": {
          "at": 130.246944
         },
         "C": {
          "at": 2.246944
         },
         "D": {
          "at": 220.052515,
          "r": 1.56205
         },
         "E": {
          "at": 320.441373,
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
          "O",
          "C"
         ]
        ],
        "intro": {
         "zh": "$DE$ 切圓 $ABC$ 於 $A$，已知 $\\angle BAD = 70^\\circ$ 及 $\\angle BCO = 26^\\circ$，求 $\\angle ABC$。",
         "en": "$DE$ is tangent at $A$, $\\angle BAD = 70^\\circ$ and $\\angle BCO = 26^\\circ$. Find $\\angle ABC$."
        },
        "givens": {
         "arcs": [
          [
           "A",
           "B",
           "D",
           "70°",
           "given",
           28
          ],
          [
           "C",
           "B",
           "O",
           "26°",
           "given",
           34
          ]
         ]
        },
        "goal": [
         [
          "B",
          "A",
          "C",
          "?",
          "goal",
          26
         ]
        ],
        "steps": [
         {
          "zh": "由交錯弓形把切線角移到 C，然後扣去 BCO。",
          "en": "Transfer the tangent angle to C using the alternate segment, then subtract angle BCO.",
          "mathLines": [
           "\\angle ACB = 70^\\circ",
           "\\angle ACO = 70^\\circ - 26^\\circ = 44^\\circ"
          ],
          "ref": "(∠ in alt. segment)",
          "lines": [
           [
            "A",
            "C",
            "claim"
           ]
          ],
          "clearAngle": [
           "C"
          ],
          "arcs": [
           [
            "C",
            "A",
            "O",
            "44°",
            "claim",
            30
           ]
          ]
         },
         {
          "zh": "半徑 OA、OC 相等。先找頂角，再求同弧所對的圓周角。",
          "en": "Equal radii OA and OC give the apex angle. Halve it for the angle at the circumference on the same arc.",
          "mathLines": [
           "\\angle AOC = 180^\\circ - 2(44^\\circ) = 92^\\circ",
           "\\angle ABC = \\frac{92^\\circ}{2} = 46^\\circ"
          ],
          "ref": "(base ∠s, isos. △; ∠ at centre twice ∠ at circumference)",
          "radii": [
           "A",
           "C"
          ],
          "polygons": [
           [
            "O",
            "A",
            "C"
           ]
          ],
          "arcs": [
           [
            "O",
            "A",
            "C",
            "92°",
            "accent",
            24
           ],
           [
            "B",
            "A",
            "C",
            "46°",
            "claim",
            26
           ]
          ],
          "final": true,
          "answer": "∠ABC = 46° (B)"
         }
        ],
        "cx": 209.397,
        "cy": 203.639,
        "r": 140.001,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "B",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"120.0\" r=\"76.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"206.0\" y1=\"196.0\" x2=\"54.0\" y2=\"196.0\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"130.0\" y1=\"196.0\" x2=\"81.1\" y2=\"61.8\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"81.1\" y1=\"61.8\" x2=\"206.0\" y2=\"117.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"120.0\" x2=\"206.0\" y2=\"117.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"120.0\" x2=\"130.0\" y2=\"196.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 95.8,68.3 A 16.0,16.0 0 0 1 86.6,76.8\"/><circle cx=\"130.0\" cy=\"120.0\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"119.0\" y=\"125.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"130.0\" cy=\"196.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"130.0\" y=\"211.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"81.1\" cy=\"61.8\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"72.8\" y=\"55.8\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"206.0\" cy=\"117.3\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"218.9\" y=\"120.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><text x=\"216.0\" y=\"200.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text><text x=\"44.0\" y=\"200.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text></svg>",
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
      "id": "ex3-m28",
      "type": "mc",
      "topic": "ex03",
      "unit": 14,
      "subtopic": "tangents",
      "difficulty": 3,
      "code": "EX3-Q28",
      "source": "S5 Term 1 Exam Practice 3 · Tangents to Circles",
      "stem": {
       "text": "In the figure, $TA$ is the tangent to the circle $ABCDE$ at the point $A$. $BC$ produced and $ED$ produced meet at the point $P$. If $\\angle ACB = 40^\\circ$, $\\angle DAT = 52^\\circ$ and $\\angle CPD = 26^\\circ$, then $\\angle CBE =$",
       "en": "In the figure, $TA$ is the tangent to the circle $ABCDE$ at the point $A$. $BC$ produced and $ED$ produced meet at the point $P$. If $\\angle ACB = 40^\\circ$, $\\angle DAT = 52^\\circ$ and $\\angle CPD = 26^\\circ$, then $\\angle CBE =$",
       "zh": "圖中 $TA$ 為圓 $ABCDE$ 於點 $A$ 的切線。$BC$ 的延線與 $ED$ 的延線相交於點 $P$。若 $\\angle ACB = 40^\\circ$、$\\angle DAT = 52^\\circ$ 及 $\\angle CPD = 26^\\circ$，則 $\\angle CBE =$"
      },
      "options": {
       "A": "$66^\\circ$.",
       "B": "$64^\\circ$.",
       "C": "$78^\\circ$.",
       "D": "$88^\\circ$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 交錯弓形圓周角求 $\\angle BCD$",
          "en": "Step 1 · Find $\\angle BCD$ via alternate segment theorem"
         },
         "math": "\\angle ACD = \\angle DAT = 52^\\circ\n\\Rightarrow \\angle BCD\n= 40^\\circ + 52^\\circ\n= 92^\\circ",
         "zh": "連接 $CD$，由交錯弓形圓周角得 $\\angle ACD = \\angle DAT = 52^\\circ$，故 $\\angle BCD = 40^\\circ + 52^\\circ = 92^\\circ$。",
         "en": "Join $CD$. By the alternate segment theorem, $\\angle ACD = \\angle DAT = 52^\\circ$, so $\\angle BCD = 40^\\circ + 52^\\circ = 92^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 外角與圓內接四邊形 $BCDE$ 求 $\\angle CBE$",
          "en": "Step 2 · Exterior angle and cyclic quad $BCDE$"
         },
         "math": "\\angle PCD\n= 180^\\circ - 92^\\circ\n= 88^\\circ\n\\Rightarrow \\angle EDC\n= 88^\\circ + 26^\\circ\n= 114^\\circ\n\\Rightarrow \\angle CBE\n= 180^\\circ - 114^\\circ\n= 66^\\circ",
         "zh": "鄰角 $\\angle PCD = 88^\\circ$；在 $\\triangle PCD$ 中外角 $\\angle EDC = 88^\\circ + 26^\\circ = 114^\\circ$。由圓內接四邊形 $BCDE$ 對角互補得 $\\angle CBE = 66^\\circ$。答案是 A。",
         "en": "Adjacent angle $\\angle PCD = 88^\\circ$, so exterior angle $\\angle EDC = 88^\\circ + 26^\\circ = 114^\\circ$. Opposite angles of cyclic quad $BCDE$ give $\\angle CBE = 66^\\circ$. The answer is A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "代 $64^\\circ$ 入 $\\triangle PCD$ 得 $64+88+26=178$，少了兩度。",
         "en": "Testing $64^\\circ$ in $\\triangle PCD$ gives $64+88+26=178$, two degrees short."
        },
        {
         "opt": "C",
         "zh": "$78^\\circ=52^\\circ+26^\\circ$ 漏了 C 處的另一部分 $40^\\circ$，也沒有處理鄰角。",
         "en": "Adding $52^\\circ+26^\\circ$ ignores the other $40^\\circ$ at C and the supplementary angle."
        },
        {
         "opt": "D",
         "zh": "算出 $\\angle PCD=88^\\circ$ 後誤當成答案。",
         "en": "Stopped at $\\angle PCD = 88^\\circ$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "由圓內接四邊形外角定理，$\\angle CBE=\\angle CDP$。在 $\\triangle PCD$ 得 $180^\\circ-88^\\circ-26^\\circ=66^\\circ$。",
         "en": "The exterior angle of the cyclic quadrilateral gives $\\angle CBE=\\angle CDP$. In $\\triangle PCD$ this is $180^\\circ-88^\\circ-26^\\circ=66^\\circ$."
        }
       ],
       "tip": {
        "zh": "看到圓外相交點 $P$ 構成 $\\triangle PCD$，利用圓內接四邊形 $BCDE$ 的內外角把角度傳遞過去。",
        "en": "Join $CD$ to form $\\triangle PCD$ and link it to cyclic quad $BCDE$ via exterior/opposite angles."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true,
          "hidden": true
         },
         "A": {
          "at": 34.93472
         },
         "B": {
          "at": 314.93472
         },
         "C": {
          "at": 230.93472
         },
         "D": {
          "at": 138.93472
         },
         "E": {
          "at": 98.93472
         },
         "P": {
          "at": 194.39015,
          "r": 3.741812
         },
         "T": {
          "at": 79.93472,
          "r": 1.414214
         }
        },
        "segments": [
         [
          "A",
          "T"
         ],
         [
          "A",
          "D"
         ],
         [
          "A",
          "C"
         ],
         [
          "B",
          "P"
         ],
         [
          "E",
          "P"
         ],
         [
          "B",
          "E"
         ],
         [
          "B",
          "C"
         ]
        ],
        "intro": {
         "zh": "$TA$ 為切線，$BC$ 與 $ED$ 延線交於 $P$。已知 $\\angle ACB=40^\\circ$、$\\angle DAT=52^\\circ$ 及 $\\angle CPD=26^\\circ$，求 $\\angle CBE$。",
         "en": "$TA$ is tangent at $A$, $BC$ and $ED$ produced meet at $P$, $\\angle ACB=40^\\circ$, $\\angle DAT=52^\\circ$ and $\\angle CPD=26^\\circ$. Find $\\angle CBE$."
        },
        "givens": {
         "arcs": [
          [
           "C",
           "A",
           "B",
           "40°",
           "given",
           30
          ],
          [
           "A",
           "D",
           "T",
           "52°",
           "given",
           28
          ],
          [
           "P",
           "C",
           "D",
           "26°",
           "given",
           34
          ]
         ]
        },
        "goal": [
         [
          "B",
          "C",
          "E",
          "?",
          "goal",
          26
         ]
        ],
        "steps": [
         {
          "zh": "連 CD，把切線角轉到 C，再合併 C 處的兩部分。",
          "en": "Join CD, transfer the tangent angle to C and combine the two parts at C.",
          "mathLines": [
           "\\angle ACD = 52^\\circ",
           "\\angle BCD = 40^\\circ + 52^\\circ = 92^\\circ"
          ],
          "ref": "(∠ in alt. segment)",
          "lines": [
           [
            "C",
            "D",
            "claim"
           ]
          ],
          "arcs": [
           [
            "C",
            "A",
            "D",
            "52°",
            "claim",
            28
           ]
          ]
         },
         {
          "zh": "取 C 處的鄰補角，再用三角形 PCD 的外角和圓內接四邊形的對角關係。",
          "en": "Take the supplement at C. Use the exterior angle of triangle PCD and the opposite angles of the cyclic quadrilateral.",
          "mathLines": [
           "\\angle PCD=180^\\circ-92^\\circ=88^\\circ",
           "\\angle EDC=88^\\circ+26^\\circ=114^\\circ",
           "\\angle CBE=180^\\circ-114^\\circ=66^\\circ"
          ],
          "ref": "(adj. ∠s on st. line; ext. ∠ of △; opp. ∠s, cyclic quad.)",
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
            "D",
            "E",
            "C",
            "114°",
            "accent",
            24
           ],
           [
            "B",
            "C",
            "E",
            "66°",
            "claim",
            26
           ]
          ],
          "final": true,
          "answer": "∠CBE = 66° (A)"
         }
        ],
        "cx": 305.342,
        "cy": 218.257,
        "r": 72.658,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "A",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"183.0\" cy=\"126.0\" r=\"46.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"220.2\" y1=\"99.0\" x2=\"186.1\" y2=\"52.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"220.2\" y1=\"99.0\" x2=\"147.8\" y2=\"96.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"220.2\" y1=\"99.0\" x2=\"149.9\" y2=\"158.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"21.6\" y1=\"158.0\" x2=\"216.1\" y2=\"158.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"21.6\" y1=\"158.0\" x2=\"181.4\" y2=\"80.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"181.4\" y1=\"80.0\" x2=\"216.1\" y2=\"158.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 200.1,158.0 A 16.0,16.0 0 0 1 209.6,143.3\"/><circle cx=\"220.2\" cy=\"99.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"232.2\" y=\"101.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"216.1\" cy=\"158.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"226.1\" y=\"170.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"149.9\" cy=\"158.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"151.9\" y=\"173.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"147.8\" cy=\"96.4\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"137.8\" y=\"88.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"181.4\" cy=\"80.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"181.4\" y=\"69.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text><circle cx=\"21.6\" cy=\"158.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"10.6\" y=\"163.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text><text x=\"178.1\" y=\"44.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">T</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex3-m29",
      "type": "mc",
      "topic": "ex03",
      "unit": 14,
      "subtopic": "tangents",
      "difficulty": 3,
      "code": "EX3-Q29",
      "source": "S5 Term 1 Exam Practice 3 · Tangents to Circles",
      "stem": {
       "text": "In the figure, $TA$ is the tangent to the circle $ABCDE$ at the point $A$. If $\\angle BAD = 62^\\circ$, $\\angle EAT = 40^\\circ$ and $\\angle DCE = 24^\\circ$, then $\\angle ADB =$",
       "en": "In the figure, $TA$ is the tangent to the circle $ABCDE$ at the point $A$. If $\\angle BAD = 62^\\circ$, $\\angle EAT = 40^\\circ$ and $\\angle DCE = 24^\\circ$, then $\\angle ADB =$",
       "zh": "圖中 $TA$ 為圓 $ABCDE$ 於點 $A$ 的切線。若 $\\angle BAD = 62^\\circ$、$\\angle EAT = 40^\\circ$ 及 $\\angle DCE = 24^\\circ$，則 $\\angle ADB =$"
      },
      "options": {
       "A": "$48^\\circ$.",
       "B": "$52^\\circ$.",
       "C": "$54^\\circ$.",
       "D": "$64^\\circ$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 同弓形圓周角與平角求切線夾角",
          "en": "Step 1 · Find $\\angle BAS$ using same segment and straight angle"
         },
         "math": "\\angle DAE=\\angle DCE=24^\\circ\n\\angle BAS=180^\\circ-62^\\circ-24^\\circ-40^\\circ\n=54^\\circ",
         "zh": "由同弓形內的圓周角得 $\\angle DAE = \\angle DCE = 24^\\circ$。將切線 $TA$ 向 $A$ 另一側延長至 $S$，得 $\\angle BAS = 180^\\circ - 62^\\circ - 24^\\circ - 40^\\circ = 54^\\circ$。",
         "en": "Angles in the same segment give $\\angle DAE = \\angle DCE = 24^\\circ$. Extending tangent $TA$ past $A$ to $S$ gives $\\angle BAS = 180^\\circ - 62^\\circ - 24^\\circ - 40^\\circ = 54^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 交錯弓形圓周角求 $\\angle ADB$",
          "en": "Step 2 · Apply alternate segment theorem"
         },
         "math": "\\angle ADB = \\angle BAS = 54^\\circ",
         "zh": "由交錯弓形圓周角得 $\\angle ADB = \\angle BAS = 54^\\circ$。答案是 C。",
         "en": "By the alternate segment theorem, $\\angle ADB = \\angle BAS = 54^\\circ$. The answer is C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "試 $48^\\circ$ 得 $48+62+24+40=174$，未能拼成平角。",
         "en": "Using $48^\\circ$ gives $48+62+24+40=174$, short of a straight angle."
        },
        {
         "opt": "B",
         "zh": "若用 $52^\\circ$，四角之和為 $178^\\circ$，少了兩度。",
         "en": "With $52^\\circ$ the sum is $178^\\circ$, two degrees short."
        },
        {
         "opt": "D",
         "zh": "$64^\\circ=40^\\circ+24^\\circ$ 是 $\\angle DAT$，對應弦 AD。所求角對弦 AB。",
         "en": "The sum $40^\\circ+24^\\circ=64^\\circ$ gives $\\angle DAT$ for chord AD. The target subtends AB."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "把 A 處四個角重新拼回平角，$54+62+24+40=180$。",
         "en": "Reassemble the four angles at A into a straight angle. Check $54+62+24+40=180$."
        }
       ],
       "tip": {
        "zh": "把點 $A$ 的切線向兩邊延長成直線後，點 $A$ 旁的四個角加起來等於 $180^\\circ$，立刻配合交錯弓形圓周角求解。",
        "en": "Extend the tangent past $A$ so the four adjacent angles at $A$ sum to $180^\\circ$, then use the alternate segment theorem."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true,
          "hidden": true
         },
         "A": {
          "at": 305.000013
         },
         "E": {
          "at": 25.000013
         },
         "D": {
          "at": 73.000013
         },
         "C": {
          "at": 137.000013
         },
         "B": {
          "at": 197.000013
         },
         "T": {
          "at": 355.194442,
          "r": 1.56205
         },
         "S": {
          "at": 254.805584,
          "r": 1.56205
         }
        },
        "segments": [
         [
          "T",
          "S"
         ],
         [
          "A",
          "B"
         ],
         [
          "A",
          "D"
         ],
         [
          "A",
          "E"
         ],
         [
          "B",
          "D"
         ],
         [
          "C",
          "D"
         ],
         [
          "C",
          "E"
         ]
        ],
        "intro": {
         "zh": "$TA$ 切圓於 $A$，已知 $\\angle BAD = 62^\\circ$、$\\angle EAT = 40^\\circ$ 及 $\\angle DCE = 24^\\circ$，求 $\\angle ADB$。",
         "en": "$TA$ is tangent at $A$, $\\angle BAD = 62^\\circ$, $\\angle EAT = 40^\\circ$ and $\\angle DCE = 24^\\circ$. Find $\\angle ADB$."
        },
        "givens": {
         "arcs": [
          [
           "A",
           "B",
           "D",
           "62°",
           "given",
           24
          ],
          [
           "A",
           "E",
           "T",
           "40°",
           "given",
           28
          ],
          [
           "C",
           "D",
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
          "B",
          "?",
          "goal",
          26
         ]
        ],
        "steps": [
         {
          "zh": "同弓形內對弦 DE 的角相等。把切線延長至 S，在 A 處從平角扣去三個已知角。",
          "en": "Equal angles subtend DE in the same segment. Extend the tangent to S and subtract the three known angles at A from a straight angle.",
          "mathLines": [
           "\\angle DAE = 24^\\circ",
           "\\angle BAS = 180^\\circ - 62^\\circ - 24^\\circ - 40^\\circ = 54^\\circ"
          ],
          "ref": "(∠s in the same segment; adj. ∠s on st. line)",
          "arcs": [
           [
            "A",
            "D",
            "E",
            "24°",
            "accent",
            34
           ],
           [
            "A",
            "B",
            "S",
            "54°",
            "claim",
            28
           ]
          ]
         },
         {
          "zh": "找出切線與弦 AB 的夾角所對應的交錯弓形圓周角。",
          "en": "Transfer the angle between the tangent and AB to the alternate segment.",
          "mathLines": [
           "\\angle ADB = \\angle BAS = 54^\\circ"
          ],
          "ref": "(∠ in alt. segment)",
          "arcs": [
           [
            "D",
            "A",
            "B",
            "54°",
            "claim",
            26
           ]
          ],
          "final": true,
          "answer": "∠ADB = 54° (C)"
         }
        ],
        "cx": 174.042,
        "cy": 171.215,
        "r": 129.215,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "C",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"125.0\" cy=\"125.0\" r=\"74.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"224.8\" y1=\"145.5\" x2=\"130.6\" y2=\"211.4\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"167.4\" y1=\"185.6\" x2=\"54.2\" y2=\"146.6\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"54.2\" y1=\"146.6\" x2=\"68.3\" y2=\"77.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"68.3\" y1=\"77.4\" x2=\"146.6\" y2=\"54.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"146.6\" y1=\"54.2\" x2=\"192.1\" y2=\"93.7\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"192.1\" y1=\"93.7\" x2=\"167.4\" y2=\"185.6\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"167.4\" y1=\"185.6\" x2=\"146.6\" y2=\"54.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"54.2\" y1=\"146.6\" x2=\"146.6\" y2=\"54.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"68.3\" y1=\"77.4\" x2=\"192.1\" y2=\"93.7\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 149.1,70.0 A 16.0,16.0 0 0 1 135.3,65.5\"/><circle cx=\"167.4\" cy=\"185.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"177.4\" y=\"197.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"54.2\" cy=\"146.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"41.8\" y=\"154.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"68.3\" cy=\"77.4\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"58.4\" y=\"73.1\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"146.6\" cy=\"54.2\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"150.4\" y=\"45.8\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"192.1\" cy=\"93.7\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"203.8\" y=\"92.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text><text x=\"234.8\" y=\"141.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">T</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex3-m30",
      "type": "mc",
      "topic": "ex03",
      "unit": 14,
      "subtopic": "tangents",
      "difficulty": 3,
      "code": "EX3-Q30",
      "source": "S5 Term 1 Exam Practice 3 · Tangents to Circles",
      "stem": {
       "text": "In the figure, $PQS$ is a circle. $PQ$ is produced to $R$ such that $RS$ is the tangent to the circle at $S$. $I$ is the in-centre of $\\triangle QRS$. If $\\angle IRQ = 14^\\circ$ and $\\angle PSQ = 68^\\circ$, then $\\angle QPS =$",
       "en": "In the figure, $PQS$ is a circle. $PQ$ is produced to $R$ such that $RS$ is the tangent to the circle at $S$. $I$ is the in-centre of $\\triangle QRS$. If $\\angle IRQ = 14^\\circ$ and $\\angle PSQ = 68^\\circ$, then $\\angle QPS =$",
       "zh": "圖中 $PQS$ 為一圓。延長 $PQ$ 至 $R$ 使 $RS$ 為圓於 $S$ 的切線。$I$ 為 $\\triangle QRS$ 的內心。若 $\\angle IRQ = 14^\\circ$ 及 $\\angle PSQ = 68^\\circ$，則 $\\angle QPS =$"
      },
      "options": {
       "A": "$28^\\circ$.",
       "B": "$34^\\circ$.",
       "C": "$56^\\circ$.",
       "D": "$42^\\circ$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 內心平分角與交錯弓形圓周角",
          "en": "Step 1 · In-centre bisects angle and alternate segment"
         },
         "math": "\\angle QRS = 2\\angle IRQ = 28^\\circ\n\\angle RSQ = \\angle QPS",
         "zh": "因 $I$ 為 $\\triangle QRS$ 的內心，$RI$ 平分 $\\angle QRS$，故 $\\angle QRS = 28^\\circ$；又由交錯弓形圓周角得 $\\angle RSQ = \\angle QPS$。",
         "en": "Since $I$ is the in-centre of $\\triangle QRS$, $RI$ bisects $\\angle QRS$, so $\\angle QRS = 28^\\circ$. By the alternate segment theorem, $\\angle RSQ = \\angle QPS$."
        },
        {
         "title": {
          "zh": "第 2 步 · 利用外角與 $\\triangle PQS$ 內角和列方程",
          "en": "Step 2 · Use exterior angle and $\\triangle PQS$"
         },
         "math": "\\angle PQS=\\angle QPS+28^\\circ\n2\\angle QPS+28^\\circ+68^\\circ=180^\\circ\n2\\angle QPS=84^\\circ\n\\angle QPS=42^\\circ",
         "zh": "因 P、Q、R 共線，$\\angle PQS$ 是 $\\triangle QRS$ 的外角，等於 R 和 S 兩個內對角之和。外角 $\\angle PQS = \\angle QPS + 28^\\circ$，代入 $\\triangle PQS$ 內角和得 $2\\angle QPS = 84^\\circ$，故 $\\angle QPS = 42^\\circ$。答案是 D。",
         "en": "As P, Q and R are collinear, $\\angle PQS$ is exterior to $\\triangle QRS$ and equals the sum of the interior angles at R and S. Exterior angle $\\angle PQS = \\angle QPS + 28^\\circ$. From $\\triangle PQS$, $2\\angle QPS + 28^\\circ + 68^\\circ = 180^\\circ$, giving $\\angle QPS = 42^\\circ$. The answer is D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$28^\\circ$ 是 $\\angle QRS$，頂點在 R，還要用外角定理。",
         "en": "The $28^\\circ$ angle is at R. Apply the exterior angle theorem next."
        },
        {
         "opt": "B",
         "zh": "$34^\\circ$ 是 $68^\\circ$ 的一半，內心條件所平分的卻是 R 處的角。",
         "en": "Halving $68^\\circ$ gives $34^\\circ$. The incentre condition here bisects the angle at R."
        },
        {
         "opt": "C",
         "zh": "算 $180^\\circ - 68^\\circ = 112^\\circ$ 後直接除以 $2$ 而忘記先減 $28^\\circ$。",
         "en": "Halved $180^\\circ - 68^\\circ = 112^\\circ$ without subtracting $28^\\circ$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "代 $42^\\circ$ 得 $\\angle PQS=42^\\circ+28^\\circ=70^\\circ$。核對 $42+70+68=180$。",
         "en": "Using $42^\\circ$ gives $\\angle PQS=42^\\circ+28^\\circ=70^\\circ$. Check $42+70+68=180$."
        }
       ],
       "tip": {
        "zh": "內心在每條內角平分線上，若已知頂點處的半角，先乘 $2$ 求整個內角。",
        "en": "The incentre lies on every internal angle bisector, so double a given half-angle at a vertex to recover the whole angle."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true,
          "hidden": true
         },
         "P": {
          "at": 227.895548
         },
         "Q": {
          "at": 3.895548
         },
         "S": {
          "at": 87.895548
         },
         "R": {
          "at": 18.367214,
          "r": 2.859233
         },
         "I": {
          "at": 27.328121,
          "r": 1.211065
         }
        },
        "segments": [
         [
          "P",
          "R"
         ],
         [
          "R",
          "S"
         ],
         [
          "P",
          "S"
         ],
         [
          "Q",
          "S"
         ],
         [
          "I",
          "R"
         ],
         [
          "I",
          "Q"
         ],
         [
          "I",
          "S"
         ]
        ],
        "intro": {
         "zh": "$PQ$ 延線交切線 $RS$ 於 $R$，$I$ 為 $\\triangle QRS$ 的內心，已知 $\\angle IRQ = 14^\\circ$ 及 $\\angle PSQ = 68^\\circ$，求 $\\angle QPS$。",
         "en": "$PQ$ produced meets tangent $RS$ at $R$, $I$ is the incentre of $\\triangle QRS$, $\\angle IRQ = 14^\\circ$ and $\\angle PSQ = 68^\\circ$. Find $\\angle QPS$."
        },
        "givens": {
         "arcs": [
          [
           "R",
           "I",
           "Q",
           "14°",
           "given",
           42
          ],
          [
           "S",
           "P",
           "Q",
           "68°",
           "given",
           26
          ]
         ]
        },
        "goal": [
         [
          "P",
          "Q",
          "S",
          "?",
          "goal",
          28
         ]
        ],
        "steps": [
         {
          "zh": "由內心找角平分線 RI，再把切線角轉到 P。",
          "en": "Use the incentre to identify bisector RI, then transfer the tangent angle to P.",
          "mathLines": [
           "\\angle QRS = 2(14^\\circ) = 28^\\circ",
           "\\angle RSQ = \\angle QPS"
          ],
          "ref": "(incentre; ∠ in alt. segment)",
          "arcs": [
           [
            "R",
            "Q",
            "S",
            "28°",
            "claim",
            26
           ],
           [
            "S",
            "Q",
            "R",
            "∠QPS",
            "accent",
            34
           ]
          ]
         },
         {
          "zh": "PQS 是三角形 QRS 在 Q 處的外角。用 P 處的角表示它，再代入三角形 PQS。",
          "en": "Angle PQS is exterior to triangle QRS at Q. Express it using the angle at P, then use triangle PQS.",
          "mathLines": [
           "\\angle QPS + (\\angle QPS + 28^\\circ) + 68^\\circ = 180^\\circ",
           "\\Rightarrow \\angle QPS = 42^\\circ"
          ],
          "ref": "(ext. ∠ of △; ∠ sum of △)",
          "polygons": [
           [
            "P",
            "Q",
            "S"
           ]
          ],
          "arcs": [
           [
            "P",
            "Q",
            "S",
            "42°",
            "claim",
            28
           ]
          ],
          "final": true,
          "answer": "∠QPS = 42° (D)"
         }
        ],
        "cx": 132.479,
        "cy": 204.0,
        "r": 90.479,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "D",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"81.0\" cy=\"128.0\" r=\"58.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"43.7\" y1=\"172.4\" x2=\"81.0\" y2=\"70.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"43.7\" y1=\"172.4\" x2=\"236.4\" y2=\"70.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"138.7\" y1=\"121.9\" x2=\"81.0\" y2=\"70.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"81.0\" y1=\"70.0\" x2=\"236.4\" y2=\"70.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"236.4\" y1=\"70.0\" x2=\"142.2\" y2=\"93.5\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 49.2,157.4 A 16.0,16.0 0 0 1 57.8,164.9\"/><circle cx=\"43.7\" cy=\"172.4\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"32.7\" y=\"180.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text><circle cx=\"138.7\" cy=\"121.9\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"147.7\" y=\"133.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">Q</text><circle cx=\"81.0\" cy=\"70.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"81.0\" y=\"59.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">S</text><circle cx=\"236.4\" cy=\"70.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"246.4\" y=\"74.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">R</text><circle cx=\"142.2\" cy=\"93.5\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"139.2\" y=\"83.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">I</text></svg>",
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
      "id": "ex3-m31",
      "type": "mc",
      "topic": "ex03",
      "unit": 11,
      "subtopic": "quadratic-inequalities",
      "difficulty": 3,
      "code": "EX3-Q31",
      "source": "S5 Term 1 Exam Practice 3 · Quadratic Inequalities",
      "stem": {
       "text": "Let $p$ be a constant. Find the range of values of $p$ such that $2x^2-4px+5p-3 > 0$ for any real number $x$.",
       "en": "Let $p$ be a constant. Find the range of values of $p$ such that $2x^2-4px+5p-3 > 0$ for any real number $x$.",
       "zh": "設 $p$ 為常數。求 $p$ 值的範圍，使得對任意實數 $x$，均有 $2x^2-4px+5p-3 > 0$。"
      },
      "options": {
       "A": "$p < 1$ or $p > \\frac{3}{2}$",
       "B": "$1 < p < \\frac{3}{2}$",
       "C": "$1 \\le p \\le \\frac{3}{2}$",
       "D": "$-\\frac{3}{2} < p < -1$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 列出無實根條件 $\\Delta < 0$",
          "en": "Step 1 · Apply $\\Delta < 0$"
         },
         "math": "\\Delta = (-4p)^2 - 4(2)(5p-3) < 0",
         "zh": "開口向上的二次式要恆正，判別式必須嚴格小於 $0$。",
         "en": "Since $2>0$, the upward parabola stays strictly positive iff $\\Delta < 0$."
        },
        {
         "title": {
          "zh": "第 2 步 · 化簡並解二次不等式",
          "en": "Step 2 · Simplify and solve for $p$"
         },
         "math": "16p^2 - 40p + 24 < 0\n\\Rightarrow 2p^2 - 5p + 3 < 0\n\\Rightarrow (2p-3)(p-1) < 0\n\\Rightarrow 1 < p < \\frac{3}{2}",
         "zh": "兩邊除以 $8$ 並因式分解得 $(2p-3)(p-1)<0$，解為 $1 < p < \\frac{3}{2}$。答案是 B。",
         "en": "Dividing by $8$ and factorising gives $(2p-3)(p-1)<0$, so $1 < p < \\frac{3}{2}$. The answer is B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤用了 $\\Delta > 0$（代表有兩個實根）。",
         "en": "Used $\\Delta > 0$ instead of $\\Delta < 0$."
        },
        {
         "opt": "C",
         "zh": "誤包含端點（等於 $0$ 時並不滿足嚴格大於 $0$）。",
         "en": "Included the endpoints where the quadratic touches $0$."
        },
        {
         "opt": "D",
         "zh": "取 $x=0$ 得 $5p-3$，負的 $p$ 一定不符合。",
         "en": "At $x=0$ we obtain $5p-3$, which fails for every negative $p$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "取 $p=5/4$ 得 $2(x-5/4)^2+1/8>0$。取 $p=1$ 得 $2(x-1)^2$ 可為零。",
         "en": "At $p=5/4$ the expression is $2(x-5/4)^2+1/8>0$. At $p=1$, $2(x-1)^2$ can vanish."
        }
       ],
       "tip": {
        "zh": "解二次不等式前，可先同除各項的正公因式，既能簡化係數，又不用反轉不等號。",
        "en": "Before solving a quadratic inequality, divide every term by a common positive factor to simplify the coefficients without reversing the inequality."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "ex3-m32",
      "type": "mc",
      "topic": "ex03",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 3,
      "code": "EX3-Q32",
      "source": "S5 Term 1 Exam Practice 3 · Probability",
      "stem": {
       "text": "There are $7$ boys and $6$ girls in a class committee. If $4$ students are randomly chosen at the same time, find the probability that at most $2$ boys are chosen.",
       "en": "There are $7$ boys and $6$ girls in a class committee. If $4$ students are randomly chosen at the same time, find the probability that at most $2$ boys are chosen.",
       "zh": "一個班會中有 $7$ 名男生及 $6$ 名女生。若同時隨機選出 $4$ 名學生，求選出至多 $2$ 名男生的概率。"
      },
      "options": {
       "A": "$\\frac{94}{143}$",
       "B": "$\\frac{49}{143}$",
       "C": "$\\frac{108}{143}$",
       "D": "$\\frac{1}{13}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 計算補集（3 名或 4 名男生）之概率",
          "en": "Step 1 · Compute the complement (3 or 4 boys)"
         },
         "math": "P(3\\text{ or } 4\\text{ boys})\n= \\frac{C^7_3 C^6_1 + C^7_4}{C^{13}_4}\n= \\frac{35\\times 6 + 35}{715}\n= \\frac{245}{715}\n= \\frac{49}{143}",
         "zh": "同時抽取，交換次序仍是同一組，故用組合數。「至多 $2$ 名男生」的反面是「$3$ 名或 $4$ 名男生」，概率為 $\\frac{49}{143}$。",
         "en": "Drawing together makes order irrelevant, so use combinations. The complement of 'at most $2$ boys' is '$3$ or $4$ boys', which has probability $\\frac{49}{143}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 用 $1$ 減去補集",
          "en": "Step 2 · Subtract from $1$"
         },
         "math": "1 - \\frac{49}{143} = \\frac{94}{143}",
         "zh": "因此所求概率為 $1 - \\frac{49}{143} = \\frac{94}{143}$。答案是 A。",
         "en": "Hence the probability is $1 - \\frac{49}{143} = \\frac{94}{143}$. The answer is A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "忘記用 $1$ 減去補集 $\\frac{49}{143}$。",
         "en": "Forgot to subtract the complement $\\frac{49}{143}$ from $1$."
        },
        {
         "opt": "C",
         "zh": "$108/143$ 只扣 $175$ 組，但單是三男一女已有 $35(6)=210$ 組。",
         "en": "This removes only $175$ groups. Three boys and one girl alone give $35(6)=210$."
        },
        {
         "opt": "D",
         "zh": "$1/13=55/715$ 太小，單是一男三女已有 $7(20)=140$ 組。",
         "en": "The value $1/13=55/715$ is too small. One boy and three girls alone give $7(20)=140$ groups."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "直接數 $0,1,2$ 名男生，分別有 $15,140,315$ 組。$470/715=94/143$。",
         "en": "With zero, one and two boys the counts are $15,140,315$. Thus $470/715=94/143$."
        }
       ],
       "tip": {
        "zh": "用補集時要看清總數 $4$ 人包含「$3$ 男 $1$ 女」與「$4$ 男 $0$ 女」兩項。",
        "en": "Remember both the $3$-boy and $4$-boy cases in the complement."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "ex3-m33",
      "type": "mc",
      "topic": "ex03",
      "unit": 16,
      "subtopic": "combination",
      "difficulty": 3,
      "code": "EX3-Q33",
      "source": "S5 Term 1 Exam Practice 3 · Combination",
      "stem": {
       "text": "A group of $5$ volunteers is selected from $8$ boys and $10$ girls. If the group must consist of at least one girl, how many different groups can be formed?",
       "en": "A group of $5$ volunteers is selected from $8$ boys and $10$ girls. If the group must consist of at least one girl, how many different groups can be formed?",
       "zh": "從 $8$ 名男生及 $10$ 名女生中選出 $5$ 名義工組成一小隊。若小隊須包含至少 $1$ 名女生，問可組成多少個不同的小隊？"
      },
      "options": {
       "A": "$56$",
       "B": "$8568$",
       "C": "$8316$",
       "D": "$8512$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 計算全體組合數與全男生組合數",
          "en": "Step 1 · Count total groups and all-boy groups"
         },
         "math": "C^{18}_5 = 8568, \\qquad C^8_5 = 56",
         "zh": "「至少一名女生」的反面是全男生。無限制共可選 $C^{18}_5 = 8568$ 個；全為男生共 $C^8_5 = 56$ 個。",
         "en": "The complement of at least one girl is an all-boy team. There are $C^{18}_5 = 8568$ unconstrained groups and $C^8_5 = 56$ all-boy groups."
        },
        {
         "title": {
          "zh": "第 2 步 · 相減求至少 1 名女生",
          "en": "Step 2 · Subtract all-boy groups"
         },
         "math": "8568 - 56 = 8512",
         "zh": "至少有 $1$ 名女生的小隊共有 $8568 - 56 = 8512$ 個。答案是 D。",
         "en": "The number of groups with at least one girl is $8568 - 56 = 8512$. The answer is D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$56$ 只計沒有女生的隊伍，正是要扣除的組別。",
         "en": "The count $56$ includes only teams without girls, exactly those to remove."
        },
        {
         "opt": "B",
         "zh": "直接選了 $C^{18}_5 = 8568$ 而忘記減去全男生。",
         "en": "Forgot to subtract the all-boy groups from $C^{18}_5$."
        },
        {
         "opt": "C",
         "zh": "誤減了全女生 $C^{10}_5=252$（得出 $8568-252=8316$）。",
         "en": "Subtracted the all-girl count $C^{10}_5$ instead of the all-boy count."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "全男生五人隊等於八名男生中剔除三人，共 $56$ 隊。核對 $8512+56=8568$。",
         "en": "An all-boy team omits three of eight boys, giving $56$ teams. Check $8512+56=8568$."
        }
       ],
       "tip": {
        "zh": "用 $C^{18}_5 - C^8_5$ 只需算兩個組合數，比逐項加 $1,2,3,4,5$ 名女生快得多。",
        "en": "Subtracting $C^8_5$ from $C^{18}_5$ is much faster than summing the $1$- to $5$-girl cases."
       }
      },
      "answer": "D",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "ex3-m34",
      "type": "mc",
      "topic": "ex03",
      "unit": 16,
      "subtopic": "permutation",
      "difficulty": 3,
      "code": "EX3-Q34",
      "source": "S5 Term 1 Exam Practice 3 · Permutation",
      "stem": {
       "text": "A queue is formed by $4$ boys and $4$ girls. If no two boys are next to each other, how many different queues can be formed?",
       "en": "A queue is formed by $4$ boys and $4$ girls. If no two boys are next to each other, how many different queues can be formed?",
       "zh": "$4$ 名男生與 $4$ 名女生排成一列。若沒有兩名男生相鄰，問可排成多少種不同的隊列？"
      },
      "options": {
       "A": "$576$",
       "B": "$1152$",
       "C": "$2880$",
       "D": "$40\\,320$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先排 $4$ 名女生製造 $5$ 個空位",
          "en": "Step 1 · Arrange the 4 girls to create 5 slots"
         },
         "math": "4! = 24",
         "zh": "先分清哪些人可以互換位置，再決定如何安排受限制的一組。先把 $4$ 名女生排成一列，有 $4!=24$ 種排法，並在女生之間與兩端產生 $5$ 個空位。",
         "en": "Keep individuals distinct when arranging the group subject to the restriction. Arrange the $4$ girls in $4!=24$ ways, forming $5$ slots around and between them."
        },
        {
         "title": {
          "zh": "第 2 步 · 把 $4$ 名男生插入空位",
          "en": "Step 2 · Insert the 4 boys into 5 slots"
         },
         "math": "4! \\times P^5_4 = 24 \\times 120 = 2880",
         "zh": "從 $5$ 個空位選 $4$ 個排列男生，共有 $24 \\times 120 = 2880$ 種排法。答案是 C。",
         "en": "Place the $4$ boys into the $5$ slots in $P^5_4 = 120$ ways, giving $24 \\times 120 = 2880$. The answer is C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "只選了 $4$ 個空隙而算成 $4!\\times 4! = 576$。",
         "en": "Used only $4$ slots instead of $5$."
        },
        {
         "opt": "B",
         "zh": "誤以為必須男女嚴格交替，算成 $2 \\times 4! \\times 4! = 1152$。",
         "en": "Assumed strict alternation ($2\\times 4!\\times 4! = 1152$), missing cases where two girls are adjacent."
        },
        {
         "opt": "D",
         "zh": "$8!$ 包括男生相鄰的排法，例如首兩位都是男生。",
         "en": "The count $8!$ includes adjacent boys, for example two boys at the front."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "五個空隙只留一個不用，有五種選擇，再分別排男女，得 $5(4!)(4!)=2880$。",
         "en": "Choose the single unused gap in five ways and order each group to get $5(4!)(4!)=2880$."
        }
       ],
       "tip": {
        "zh": "一組人不可相鄰時，先排另一組，再把受限制者逐一放進不同空隙。",
        "en": "Arrange the unrestricted group first, then put the restricted people into distinct gaps."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "ex3-m35",
      "type": "mc",
      "topic": "ex03",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 3,
      "code": "EX3-Q35",
      "source": "S5 Term 1 Exam Practice 3 · Probability",
      "stem": {
       "text": "Eric, Fiona and $4$ other runners compete in a race with no ties. If all finishing orders are equally likely, find the probability that Fiona finishes immediately before Eric.",
       "en": "Eric, Fiona and $4$ other runners compete in a race with no ties. If all finishing orders are equally likely, find the probability that Fiona finishes immediately before Eric.",
       "zh": "艾歷、菲奧娜及另外 $4$ 名跑手參加比賽（沒有並列名次）。若所有名次排列機會均等，求菲奧娜緊接在艾歷之前衝線的概率。"
      },
      "options": {
       "A": "$\\frac{1}{3}$",
       "B": "$\\frac{1}{6}$",
       "C": "$\\frac{1}{15}$",
       "D": "$\\frac{1}{30}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 計算全體排列數與指定相鄰次序數",
          "en": "Step 1 · Count total and ordered adjacent permutations"
         },
         "math": "\\text{Total} = 6!\n\\text{Favourable} = 5!",
         "zh": "共 $6$ 人有 $6!$ 種名次排列；將「菲奧娜緊接在艾歷之前」綁成單一順序單位（不可對調），共得 $5!$ 種排法。",
         "en": "There are $6!$ total orders. Fixing (Fiona, Eric) as a single ordered block gives $5!$ favourable orders."
        },
        {
         "title": {
          "zh": "第 2 步 · 計算概率",
          "en": "Step 2 · Compute the probability"
         },
         "math": "\\frac{5!}{6!} = \\frac{1}{6}",
         "zh": "所求概率為 $\\frac{5!}{6!} = \\frac{1}{6}$。答案是 B。",
         "en": "Dividing gives $\\frac{5!}{6!} = \\frac{1}{6}$. The answer is B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤乘了 $2!$ 變成兩人任意順序相鄰（$\\frac{2}{6}=\\frac{1}{3}$）。",
         "en": "Multiplied by $2!$ even though the order between Fiona and Eric is fixed."
        },
        {
         "opt": "C",
         "zh": "$1/15$ 相當於只計一對指定位置，其實相鄰位置有五對，還要考慮先後。",
         "en": "The value $1/15$ fixes one unordered pair. Five adjacent pairs are possible and order matters."
        },
        {
         "opt": "D",
         "zh": "分子誤算成 $4!$ 導致結果變小。",
         "en": "Used $4!$ in the numerator instead of $5!$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "兩人有 $6(5)=30$ 個有序位置組合，符合指定先後且相鄰的有五個，故 $5/30=1/6$。",
         "en": "There are $6(5)=30$ ordered position pairs. Five are consecutive in the required order, giving $5/30=1/6$."
        }
       ],
       "tip": {
        "zh": "「緊接在某人之前」才可依指定次序捆綁，若只說「之前」便容許中間有人。",
        "en": "Bundle in a fixed order for “immediately before”. The word “before” alone allows people in between."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "ex3-m36",
      "type": "mc",
      "topic": "ex03",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 3,
      "code": "EX3-Q36",
      "source": "S5 Term 1 Exam Practice 3 · Probability",
      "stem": {
       "text": "A box contains $4$ red pens, $5$ blue pens and $6$ green pens. If two pens are drawn randomly from the box one by one without replacement, then the probability that the two pens are of the same colour is",
       "en": "A box contains $4$ red pens, $5$ blue pens and $6$ green pens. If two pens are drawn randomly from the box one by one without replacement, then the probability that the two pens are of the same colour is",
       "zh": "盒內有 $4$ 支紅筆、$5$ 支藍筆及 $6$ 支綠筆。若不放回地從盒中逐一隨機抽出兩支筆，則兩支筆顏色相同的概率為"
      },
      "options": {
       "A": "$\\frac{31}{105}$.",
       "B": "$\\frac{74}{105}$.",
       "C": "$\\frac{77}{225}$.",
       "D": "$\\frac{1}{3}$."
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 分三色計算不放回抽兩支同色的概率",
          "en": "Step 1 · Compute each same-colour probability"
         },
         "math": "\\frac{4}{15}\\cdot\\frac{3}{14} + \\frac{5}{15}\\cdot\\frac{4}{14} + \\frac{6}{15}\\cdot\\frac{5}{14}",
         "zh": "第一件取出後不放回，第二次的總數與剛抽中那種顏色的數量都減一。總筆數為 $15$ 支；不放回抽兩支同色分皆紅、皆藍、皆綠三種互斥情況。",
         "en": "Without replacement, reduce both the total and the count of the colour drawn by one. Out of $15$ pens, drawing two of the same colour splits into both red, both blue, or both green."
        },
        {
         "title": {
          "zh": "第 2 步 · 加總並化簡",
          "en": "Step 2 · Sum and simplify"
         },
         "math": "\\frac{12 + 20 + 30}{210}\n= \\frac{62}{210}\n= \\frac{31}{105}",
         "zh": "加總約簡得 $\\frac{31}{105}$。答案是 A。",
         "en": "Summing and reducing gives $\\frac{62}{210} = \\frac{31}{105}$. The answer is A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "誤算成兩支筆顏色不同的概率 $1-\\frac{31}{105}=\\frac{74}{105}$。",
         "en": "Computed the probability of different colours instead."
        },
        {
         "opt": "C",
         "zh": "誤當成有放回計算（$\\frac{16+25+36}{225}=\\frac{77}{225}$）。",
         "en": "Treated the draws as with replacement ($\\frac{77}{225}$)."
        },
        {
         "opt": "D",
         "zh": "三色數量不同，抽第二支時又少了一支，不能直接把同色機會當作 $1/3$。",
         "en": "The three counts differ and one pen has been removed. Equal odds of $1/3$ are unjustified."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "不計次序時，同色有 $6+10+15=31$ 對，總數為 $15(14)/2=105$ 對。",
         "en": "Ignoring order gives $6+10+15=31$ same-colour pairs among $15(14)/2=105$ pairs."
        }
       ],
       "tip": {
        "zh": "只問抽出的兩件是否同色時，可用各色的同色配對數之和除以全部配對數。",
        "en": "For two draws without replacement, divide the sum of same-colour pair counts by the total number of pairs."
       }
      },
      "answer": "A",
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
