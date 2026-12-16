// 自動生成，請勿手改（來源：data/learn/；重新生成：python tools/make_learn_data.py）
window.LEARN_TOPIC_EX01 = {
 "id": "ex01",
 "stage": 3,
 "unit": 5,
 "subtopic": "term1-exam-practice",
 "source": "S5 Term 1 Exam Practice 1",
 "name": {
  "zh": "卷二模擬練習 1（36 題 MC）",
  "en": "Paper 2 Practice 1 (36 MCQs)"
 },
 "intro": {
  "zh": "上學期考試卷二模擬練習第 1 份，共 36 題多項選擇題（甲部 24 題＋乙部 12 題），涵蓋中五上學期核心課題，直接開始作答並附逐步題解（圓形題附互動圖解）。",
  "en": "1st Term Exam Paper 2 Practice 1: 36 MCQs (Section A Q1–24, Section B Q25–36) covering S5 Term 1 topics. Go straight to the questions with worked solutions and animated circle explanations."
 },
 "pdf": "papers/s5-t1-p2-set1.pdf",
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
   "id": "ex01-1",
   "title": {
    "zh": "甲部 · 第 1 至 24 題",
    "en": "Section A · Questions 1–24"
   },
   "cards": [],
   "long": [],
   "pages": [
    [
     {
      "id": "ex1-m01",
      "type": "mc",
      "topic": "ex01",
      "unit": 5,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "EX1-Q01",
      "source": "S5 Term 1 Exam Practice 1 · Quadratic Equations",
      "stem": {
       "text": "Solve $(x-k)(3x-3k)=6(x-k)$.",
       "en": "Solve $(x-k)(3x-3k)=6(x-k)$.",
       "zh": "解 $(x-k)(3x-3k)=6(x-k)$。"
      },
      "options": {
       "A": "$x=k$",
       "B": "$x=k+2$",
       "C": "$x=k$ or $x=k+2$",
       "D": "$x=k$ or $x=k-2$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 移項",
          "en": "Step 1 · Move terms"
         },
         "math": "(x-k)(3x-3k)-6(x-k)=0",
         "zh": "兩邊都有相同的括號。先把右邊整項移到左邊，保留可能等於零的因式。",
         "en": "Both sides contain the same bracket. Move the whole right side to the left so we keep the factor that could be zero."
        },
        {
         "title": {
          "zh": "第 2 步 · 找出因式",
          "en": "Step 2 · Find the factors"
         },
         "math": "(x-k)(3x-3k-6)=0",
         "zh": "抽出兩項共有的括號，把剩下的兩部分相減。",
         "en": "Take out the common bracket. Subtract the two parts left behind."
        },
        {
         "title": {
          "zh": "第 3 步 · 令因式等於零",
          "en": "Step 3 · Set each factor to zero"
         },
         "math": "x-k=0\\quad\\text{or}\\quad 3x-3k-6=0",
         "zh": "兩個因式相乘得零，其中至少一個要等於零。",
         "en": "A product is zero if at least one factor is zero."
        },
        {
         "title": {
          "zh": "第 4 步 · 解方程",
          "en": "Step 4 · Solve the equation"
         },
         "math": "3x=3k+6\nx=k+2",
         "zh": "第二個方程兩邊同除以 $3$，右邊兩項都要除。",
         "en": "Divide both sides of the second equation by $3$, including both terms on the right."
        },
        {
         "title": {
          "zh": "第 5 步 · 合併結果",
          "en": "Step 5 · Combine the results"
         },
         "math": "x=k \\text{ or } x=k+2",
         "zh": "第一個括號給出另一個解 $x=k$，把兩個解一起寫下。選 C。",
         "en": "The first bracket gives $x=k$. Include it with the other solution. Choose C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "只取第一個因式會漏根。代 $x=k+2$ 也得到 $12=12$。",
         "en": "The first factor misses a root. Substituting $x=k+2$ also gives $12=12$."
        },
        {
         "opt": "B",
         "zh": "直接約去 $(x-k)$ 會漏掉根 $x=k$。",
         "en": "Dividing both sides by $(x-k)$ loses the root $x=k$."
        },
        {
         "opt": "D",
         "zh": "移項符號搞錯，把 $x-k-2=0$ 誤解為 $x=k-2$。",
         "en": "Sign error when solving $x-k-2=0$ as $x=k-2$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "代 $x=k$ 時兩邊均為 $0$，代 $x=k+2$ 時兩邊均為 $12$。",
         "en": "Both sides are $0$ at $x=k$ and $12$ at $x=k+2$."
        }
       ],
       "tip": {
        "zh": "方程兩邊有相同因式 $(x-k)$ 時必須移項抽公因式，絕不能直接約去。",
        "en": "Always transpose and factor out a common factor $(x-k)$ instead of cancelling it from both sides."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "ex1-m02",
      "type": "mc",
      "topic": "ex01",
      "unit": 5,
      "subtopic": "quadratic-graphs",
      "difficulty": 1,
      "code": "EX1-Q02",
      "source": "S5 Term 1 Exam Practice 1 · Quadratic Graphs",
      "stem": {
       "text": "Which of the following equations may be represented by the graph as shown?",
       "en": "Which of the following equations may be represented by the graph as shown?",
       "zh": "下列哪一個方程可由圖中所示的圖像表示？"
      },
      "options": {
       "A": "$y=x^2-3x-4$",
       "B": "$y=x^2+3x-4$",
       "C": "$y=x^2+3x+4$",
       "D": "$y=-x^2-3x+4$"
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 判斷開口方向",
          "en": "Step 1 · Check the opening"
         },
         "math": "a>0,\\quad a=1",
         "zh": "圖像向上開口，二次項係數為正。選項中只有 $1$ 符合。",
         "en": "The graph opens upwards. The only positive leading coefficient offered is $1$."
        },
        {
         "title": {
          "zh": "第 2 步 · 找截距",
          "en": "Step 2 · Find the intercepts"
         },
         "math": "x=-4,\\quad x=1",
         "zh": "沿 $x$ 軸找兩個交點。這兩處的 $y$ 都等於零。",
         "en": "Read the two crossings on the $x$-axis. At both points $y$ is zero."
        },
        {
         "title": {
          "zh": "第 3 步 · 找出因式",
          "en": "Step 3 · Find the factors"
         },
         "math": "y=(x+4)(x-1)",
         "zh": "每個根 $r$ 對應一個因式 $(x-r)$。兩個因式前面乘上第一步找到的係數。",
         "en": "Each root $r$ gives a factor $(x-r)$. Multiply the two factors by the coefficient from Step 1."
        },
        {
         "title": {
          "zh": "第 4 步 · 展開括號",
          "en": "Step 4 · Expand the brackets"
         },
         "math": "y=x^2-x+4x-4",
         "zh": "用第一個括號的每一項，分別乘第二個括號的兩項。",
         "en": "Multiply each term in the first bracket by both terms in the second."
        },
        {
         "title": {
          "zh": "第 5 步 · 整理同類項",
          "en": "Step 5 · Collect like terms"
         },
         "math": "y=x^2+3x-4",
         "zh": "把 $-x$ 和 $4x$ 合併，所得一次項是 $3x$。選 B。",
         "en": "Combine $-x$ and $4x$ to get $3x$. Choose B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "把兩根 $-4$ 與 $1$ 的括號寫成 $(x-4)(x+1)$。",
         "en": "Swapped the signs of the roots into $(x-4)(x+1)$."
        },
        {
         "opt": "C",
         "zh": "代 $x=0$ 得 $4$，但圖像在原點下方截軸。",
         "en": "At $x=0$ this gives $4$, but the graph cuts the axis below the origin."
        },
        {
         "opt": "D",
         "zh": "忽略拋物線開口向上，$x^2$ 係數不能是負數。",
         "en": "Ignored that the parabola opens upward, so the $x^2$ coefficient must be positive."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "把截點 $x=1$ 代入四式，只有 B、D 得 $y=0$。圖像開口向上，故選二次項係數為正的 B。",
         "en": "At the intercept $x=1$, only B and D give $y=0$. The graph opens upwards, so choose B with a positive leading coefficient."
        }
       ],
       "tip": {
        "zh": "從圖像讀出兩根後寫 $y=a(x-r_1)(x-r_2)$，再用開口定符號、已知點定大小。",
        "en": "Use $y=a(x-r_1)(x-r_2)$. The opening gives the sign of $a$ and a known point fixes its magnitude."
       }
      },
      "answer": "B",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><defs><marker id=\"ar-ex1q02\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"5.2\" markerHeight=\"5.2\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#221f1c\"/></marker><clipPath id=\"cp-ex1q02\"><rect x=\"26.0\" y=\"24.0\" width=\"212.0\" height=\"212.0\"/></clipPath></defs><line x1=\"26.0\" y1=\"72.5\" x2=\"244.0\" y2=\"72.5\" stroke=\"#221f1c\" stroke-width=\"1.35\" marker-end=\"url(#ar-ex1q02)\"/><line x1=\"165.8\" y1=\"236.0\" x2=\"165.8\" y2=\"18.0\" stroke=\"#221f1c\" stroke-width=\"1.35\" marker-end=\"url(#ar-ex1q02)\"/><text x=\"250.0\" y=\"76.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">x</text><text x=\"165.8\" y=\"13.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">y</text><text x=\"155.8\" y=\"86.5\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6d655c\" font-weight=\"500\" font-style=\"italic\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">O</text><g clip-path=\"url(#cp-ex1q02)\"><polyline fill=\"none\" stroke=\"#24578a\" stroke-width=\"2.1\" points=\"26.0,-234.6 28.4,-215.7 30.7,-197.4 33.1,-179.4 35.4,-161.8 37.8,-144.7 40.1,-128.0 42.5,-111.7 44.8,-95.9 47.2,-80.4 49.6,-65.4 51.9,-50.8 54.3,-36.7 56.6,-22.9 59.0,-9.6 61.3,3.3 63.7,15.8 66.0,27.8 68.4,39.5 70.8,50.7 73.1,61.4 75.5,71.8 77.8,81.7 80.2,91.3 82.5,100.4 84.9,109.0 87.2,117.3 89.6,125.1 92.0,132.5 94.3,139.5 96.7,146.0 99.0,152.2 101.4,157.9 103.7,163.2 106.1,168.0 108.4,172.5 110.8,176.5 113.2,180.1 115.5,183.2 117.9,186.0 120.2,188.3 122.6,190.2 124.9,191.7 127.3,192.8 129.6,193.4 132.0,193.6 134.4,193.4 136.7,192.8 139.1,191.7 141.4,190.2 143.8,188.3 146.1,186.0 148.5,183.2 150.8,180.1 153.2,176.5 155.6,172.5 157.9,168.0 160.3,163.2 162.6,157.9 165.0,152.2 167.3,146.0 169.7,139.5 172.0,132.5 174.4,125.1 176.8,117.3 179.1,109.0 181.5,100.4 183.8,91.3 186.2,81.7 188.5,71.8 190.9,61.4 193.2,50.7 195.6,39.5 198.0,27.8 200.3,15.8 202.7,3.3 205.0,-9.6 207.4,-22.9 209.7,-36.7 212.1,-50.8 214.4,-65.4 216.8,-80.4 219.2,-95.9 221.5,-111.7 223.9,-128.0 226.2,-144.7 228.6,-161.8 230.9,-179.4 233.3,-197.4 235.6,-215.7 238.0,-234.6\"/></g><line x1=\"75.6\" y1=\"69.5\" x2=\"75.6\" y2=\"75.5\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><text x=\"75.6\" y=\"87.5\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">-4</text><line x1=\"188.4\" y1=\"69.5\" x2=\"188.4\" y2=\"75.5\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><text x=\"188.4\" y=\"87.5\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">1</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex1-m03",
      "type": "mc",
      "topic": "ex01",
      "unit": 5,
      "subtopic": "discriminant",
      "difficulty": 2,
      "code": "EX1-Q03",
      "source": "S5 Term 1 Exam Practice 1 · Discriminant",
      "stem": {
       "text": "If the quadratic equation $2x^2-4kx+9k=0$ has equal roots, then $k=$",
       "en": "If the quadratic equation $2x^2-4kx+9k=0$ has equal roots, then $k=$",
       "zh": "若二次方程 $2x^2-4kx+9k=0$ 有重根，則 $k=$"
      },
      "options": {
       "A": "$\\frac{9}{2}$.",
       "B": "$0$ or $9$.",
       "C": "$0$ or $-\\frac{9}{2}$.",
       "D": "$0$ or $\\frac{9}{2}$."
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 選取判別式條件",
          "en": "Step 1 · Choose the discriminant condition"
         },
         "math": "\\Delta=B^2-4AC=0",
         "zh": "看到「重根」，想像求根公式中加減的部分變成零，兩個解便重合。",
         "en": "Equal roots mean the plus and minus signs in the quadratic formula give the same value. The discriminant must be zero."
        },
        {
         "title": {
          "zh": "第 2 步 · 辨認係數",
          "en": "Step 2 · Identify the coefficients"
         },
         "math": "A=2,\\ B=-4k,\\ C=9k",
         "zh": "對照 $Ax^2+Bx+C=0$。沒有 $x$ 的整部分就是 $C$。",
         "en": "Match $Ax^2+Bx+C=0$. All terms without $x$ belong to $C$."
        },
        {
         "title": {
          "zh": "第 3 步 · 代入已知值",
          "en": "Step 3 · Substitute the known values"
         },
         "math": "(-4k)^2-4(2)(9k)=0",
         "zh": "把帶負號的一次項係數放進括號，整個數平方。",
         "en": "Put the negative coefficient of $x$ in brackets before squaring it."
        },
        {
         "title": {
          "zh": "第 4 步 · 展開括號",
          "en": "Step 4 · Expand the brackets"
         },
         "math": "16k^2-72k=0",
         "zh": "負數平方得正數，再算 $4\\times 2\\times 9=72$。",
         "en": "Squaring gives a positive term. The other coefficient comes from $4\\times 2\\times 9=72$."
        },
        {
         "title": {
          "zh": "第 5 步 · 找出因式",
          "en": "Step 5 · Find the factors"
         },
         "math": "8k(2k-9)=0",
         "zh": "抽出公因式 $8k$，保留 $k=0$ 的可能。",
         "en": "Factor out $8k$ so that $k=0$ remains possible."
        },
        {
         "title": {
          "zh": "第 6 步 · 令因式等於零",
          "en": "Step 6 · Set each factor to zero"
         },
         "math": "k=0\\quad\\text{or}\\quad k=\\frac{9}{2}",
         "zh": "逐個因式令它等於零，解出兩個可能的參數值。選 D。",
         "en": "Set each factor to zero in turn to get both possible parameter values. Choose D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "直接除以 $k$ 會漏掉 $k=0$。",
         "en": "Dividing both sides by $k$ misses $k=0$."
        },
        {
         "opt": "B",
         "zh": "把 $4ac$ 多乘一次 $2$ 會得 $16k^2-144k=0$。先算 $4(2)(9k)=72k$。",
         "en": "Doubling $4ac$ again gives $16k^2-144k=0$. Check that $4(2)(9k)=72k$."
        },
        {
         "opt": "C",
         "zh": "代 $k=-9/2$ 時判別式的兩項均為正，無法相消。",
         "en": "At $k=-9/2$ both terms of the discriminant are positive, so they cannot cancel."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "代 $k=0$ 得 $2x^2=0$，代 $k=9/2$ 得 $2(x-9/2)^2=0$，兩式都有重根。",
         "en": "The two values give $2x^2=0$ and $2(x-9/2)^2=0$, both with repeated roots."
        }
       ],
       "tip": {
        "zh": "用 $\\Delta=0$ 求參數時先移項抽公因式，切忌直接把 $k$ 約走而漏掉 $k=0$。",
        "en": "Factor out $k$ when solving $\\Delta=0$ instead of dividing by $k$, which drops the solution $k=0$."
       }
      },
      "answer": "D",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "ex1-m04",
      "type": "mc",
      "topic": "ex01",
      "unit": 10,
      "subtopic": "straight-lines",
      "difficulty": 2,
      "code": "EX1-Q04",
      "source": "S5 Term 1 Exam Practice 1 · Straight Lines",
      "stem": {
       "text": "The straight line $L$ is perpendicular to the straight line $3x-5y+10=0$. If the $y$-intercept of $L$ is $-2$, find the equation of $L$.",
       "en": "The straight line $L$ is perpendicular to the straight line $3x-5y+10=0$. If the $y$-intercept of $L$ is $-2$, find the equation of $L$.",
       "zh": "直線 $L$ 垂直於直線 $3x-5y+10=0$。若 $L$ 的 $y$ 截距為 $-2$，求 $L$ 的方程。"
      },
      "options": {
       "A": "$5x+3y+6=0$",
       "B": "$5x+3y-6=0$",
       "C": "$5x-3y-6=0$",
       "D": "$3x-5y-10=0$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 寫出直線方程",
          "en": "Step 1 · Write the line equation"
         },
         "math": "-5y=-3x-10\ny=\\frac{3}{5}x+2",
         "zh": "要求垂線，先找原線的斜率。把 $y$ 單獨留在左邊，讀出 $x$ 的係數。",
         "en": "For a perpendicular line, first find the original gradient. Isolate $y$ and read off the coefficient of $x$."
        },
        {
         "title": {
          "zh": "第 2 步 · 找垂線斜率",
          "en": "Step 2 · Find the perpendicular gradient"
         },
         "math": "m_L=-\\frac{5}{3}",
         "zh": "兩條垂直直線的斜率之積是 $-1$，所以把原斜率的分子分母對調，再變號。",
         "en": "The gradients multiply to $-1$. Swap the numerator and denominator and change the sign."
        },
        {
         "title": {
          "zh": "第 3 步 · 代入已知值",
          "en": "Step 3 · Substitute the known values"
         },
         "math": "y=-\\frac{5}{3}x-2",
         "zh": "題目直接給出 $y$ 截距 $-2$，填入 $y=mx+c$ 的 $c$。",
         "en": "The given $y$-intercept is $-2$. Use this as $c$ in $y=mx+c$."
        },
        {
         "title": {
          "zh": "第 4 步 · 消去分母",
          "en": "Step 4 · Clear the denominator"
         },
         "math": "3y=-5x-6",
         "zh": "每項都乘 $3$ 去分母，常數項也要乘。",
         "en": "Multiply every term by $3$ to clear the denominator, including the constant."
        },
        {
         "title": {
          "zh": "第 5 步 · 移項",
          "en": "Step 5 · Move terms"
         },
         "math": "5x+3y+6=0",
         "zh": "把各項放在同一邊，讓 $x$ 的係數為正，方便核對選項。選 A。",
         "en": "Collect all terms on one side with a positive coefficient of $x$ to match the options. Choose A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "代入 $y$ 截距 $-2$ 時常數項符號搞反。",
         "en": "Sign error on the constant term from the $y$-intercept $-2$."
        },
        {
         "opt": "C",
         "zh": "斜率只取倒數而沒有變負號。",
         "en": "Took the reciprocal without negating the slope."
        },
        {
         "opt": "D",
         "zh": "斜率仍是 $3/5$，得到的是平行線。",
         "en": "The slope is still $3/5$, which makes the lines parallel."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "代 $(0,-2)$ 確認直線通過截點，再核對 $(-5/3)(3/5)=-1$。",
         "en": "Check the intercept $(0,-2)$ and the product $(-5/3)(3/5)=-1$."
        }
       ],
       "tip": {
        "zh": "兩線垂直時斜率要取「負倒數」；求出方程後代 $x=0$ 檢查 $y$ 截距是否為 $-2$。",
        "en": "For perpendicular lines, take the negative reciprocal of the slope, then check the $y$-intercept at $x=0$."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "ex1-m05",
      "type": "mc",
      "topic": "ex01",
      "unit": 10,
      "subtopic": "straight-lines",
      "difficulty": 3,
      "code": "EX1-Q05",
      "source": "S5 Term 1 Exam Practice 1 · Straight Lines",
      "stem": {
       "text": "In the figure, the equations of the straight lines $L_1$ and $L_2$ are $ax+y=b$ and $cx+y=d$ respectively. Which of the following are true?\nI. $a > 0$\nII. $c < 0$\nIII. $b > d$\nIV. $ad > 0$",
       "en": "In the figure, the equations of the straight lines $L_1$ and $L_2$ are $ax+y=b$ and $cx+y=d$ respectively. Which of the following are true?\nI. $a > 0$\nII. $c < 0$\nIII. $b > d$\nIV. $ad > 0$",
       "zh": "圖中直線 $L_1$ 和 $L_2$ 的方程分別為 $ax+y=b$ 和 $cx+y=d$。下列哪些正確？\nI. $a > 0$\nII. $c < 0$\nIII. $b > d$\nIV. $ad > 0$"
      },
      "options": {
       "A": "I, II and IV only",
       "B": "I, II and III only",
       "C": "I, III and IV only",
       "D": "II, III and IV only"
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 寫出直線方程",
          "en": "Step 1 · Write the line equation"
         },
         "math": "L_1:y=-ax+b\nL_2:y=-cx+d",
         "zh": "先把含 $x$ 的項移到右邊。斜率是 $-a$ 和 $-c$，小心負號。",
         "en": "Move the terms in $x$ to the right. Notice the minus signs in the gradients $-a$ and $-c$."
        },
        {
         "title": {
          "zh": "第 2 步 · 讀出斜率",
          "en": "Step 2 · Read the gradient"
         },
         "math": "-a<0\n\\Rightarrow a>0",
         "zh": "從左向右看，$L_1$ 向下斜，所以斜率為負。",
         "en": "From left to right, $L_1$ falls, so its gradient is negative."
        },
        {
         "title": {
          "zh": "第 3 步 · 比較結果",
          "en": "Step 3 · Compare the results"
         },
         "math": "-c>0\n\\Rightarrow c<0",
         "zh": "$L_2$ 向上斜，斜率為正，變號後 $c$ 為負。",
         "en": "The rising line $L_2$ has positive gradient, so $c$ is negative."
        },
        {
         "title": {
          "zh": "第 4 步 · 找截距",
          "en": "Step 4 · Find the intercepts"
         },
         "math": "b>0>d",
         "zh": "在 $y$ 軸上看，$L_1$ 的截距 $b$ 在上，$L_2$ 的截距 $d$ 在下。",
         "en": "On the $y$-axis, the intercept $b$ lies above the origin and $d$ below."
        },
        {
         "title": {
          "zh": "第 5 步 · 判斷正負",
          "en": "Step 5 · Check the signs"
         },
         "math": "ad<0",
         "zh": "$a$ 正、$d$ 負，乘積為負，所以只有 IV 錯。選 B。",
         "en": "Positive $a$ times negative $d$ gives a negative product. Only IV is false. Choose B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤以為 $a$ 與 $d$ 同號而選了 $ad>0$。",
         "en": "Mistakenly judged $a$ and $d$ to have the same sign."
        },
        {
         "opt": "C",
         "zh": "漏了 II。$L_2$ 向右上升，故 $-c>0$，即 $c<0$。",
         "en": "II is missing. The rising line has $-c>0$, giving $c<0$."
        },
        {
         "opt": "D",
         "zh": "把 $L_1$ 的負斜率誤當成 $a<0$。",
         "en": "Confused the negative slope $-a<0$ with $a<0$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "圖中 $L_1$ 向右下降，故 $a>0$。$L_2$ 在原點下方截軸，故 $d<0$。刪去含 IV 的組合。",
         "en": "The falling line gives $a>0$ and the negative intercept of $L_2$ gives $d<0$. Eliminate every choice containing IV."
        }
       ],
       "tip": {
        "zh": "遇到 $ax+y=b$ 先移項成 $y=-ax+b$，切記斜率是 $-a$ 而不是 $a$。",
        "en": "Always rewrite $ax+y=b$ as $y=-ax+b$ so you remember the slope is $-a$, not $a$."
       }
      },
      "answer": "B",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><defs><marker id=\"ar-ex1q05\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"5.2\" markerHeight=\"5.2\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#221f1c\"/></marker><clipPath id=\"cp-ex1q05\"><rect x=\"26.0\" y=\"24.0\" width=\"210.0\" height=\"212.0\"/></clipPath></defs><line x1=\"26.0\" y1=\"130.0\" x2=\"242.0\" y2=\"130.0\" stroke=\"#221f1c\" stroke-width=\"1.35\" marker-end=\"url(#ar-ex1q05)\"/><line x1=\"131.0\" y1=\"236.0\" x2=\"131.0\" y2=\"18.0\" stroke=\"#221f1c\" stroke-width=\"1.35\" marker-end=\"url(#ar-ex1q05)\"/><text x=\"249.0\" y=\"134.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">x</text><text x=\"131.0\" y=\"13.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">y</text><text x=\"122.0\" y=\"143.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6d655c\" font-weight=\"500\" font-style=\"italic\">O</text><line x1=\"26.0\" y1=\"-107.4\" x2=\"236.0\" y2=\"274.2\" stroke=\"#24578a\" stroke-width=\"2.0\" clip-path=\"url(#cp-ex1q05)\"/><line x1=\"26.0\" y1=\"233.9\" x2=\"236.0\" y2=\"85.5\" stroke=\"#b33c2e\" stroke-width=\"2.0\" clip-path=\"url(#cp-ex1q05)\"/><text x=\"82.0\" y=\"38.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#24578a\" font-weight=\"600\" font-style=\"italic\">L₁</text><text x=\"198.0\" y=\"128.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\" font-style=\"italic\">L₂</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex1-m06",
      "type": "mc",
      "topic": "ex01",
      "unit": 6,
      "subtopic": "remainder-theorem",
      "difficulty": 2,
      "code": "EX1-Q06",
      "source": "S5 Term 1 Exam Practice 1 · Polynomials",
      "stem": {
       "text": "Let $P(x)=x^{2027}-4x+k$, where $k$ is a constant. When $P(x)$ is divided by $x+1$, the remainder is $7$. Find the remainder when $P(x)$ is divided by $x-1$.",
       "en": "Let $P(x)=x^{2027}-4x+k$, where $k$ is a constant. When $P(x)$ is divided by $x+1$, the remainder is $7$. Find the remainder when $P(x)$ is divided by $x-1$.",
       "zh": "設 $P(x)=x^{2027}-4x+k$，其中 $k$ 為常數。當 $P(x)$ 除以 $x+1$ 時，餘數為 $7$。求當 $P(x)$ 除以 $x-1$ 時的餘數。"
      },
      "options": {
       "A": "$1$",
       "B": "$3$",
       "C": "$5$",
       "D": "$9$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 令第一個除式等於零",
          "en": "Step 1 · Set the first divisor to zero"
         },
         "math": "x+1=0\n\\Rightarrow x=-1\nP(-1)=7",
         "zh": "令除式等於零。由餘式定理，代入所得的數便得到已知餘數。",
         "en": "Set the divisor to zero. By the remainder theorem, evaluating at this input gives the stated remainder."
        },
        {
         "title": {
          "zh": "第 2 步 · 代入已知值",
          "en": "Step 2 · Substitute the known values"
         },
         "math": "(-1)^{2027}-4(-1)+k=7\n-1+4+k=7",
         "zh": "$2027$ 是奇數，所以 $-1$ 的這個次方仍是 $-1$。",
         "en": "The exponent $2027$ is odd, so the power of $-1$ is still $-1$."
        },
        {
         "title": {
          "zh": "第 3 步 · 解方程",
          "en": "Step 3 · Solve the equation"
         },
         "math": "k=7-3=4",
         "zh": "先合併常數項，再把未知數單獨留在左邊。",
         "en": "Collect the constants, then isolate the unknown coefficient."
        },
        {
         "title": {
          "zh": "第 4 步 · 令新除式等於零",
          "en": "Step 4 · Set the new divisor to zero"
         },
         "math": "x-1=0\n\\Rightarrow x=1",
         "zh": "現在換了除式，重新令新除式等於零，找出新的代入值。",
         "en": "The divisor has changed. Set the new divisor to zero to find the new input."
        },
        {
         "title": {
          "zh": "第 5 步 · 求餘數",
          "en": "Step 5 · Find the remainder"
         },
         "math": "P(1)=1^{2027}-4(1)+4=1",
         "zh": "用剛求出的係數，代入新數值。所得函數值就是所求餘數。選 A。",
         "en": "Use the coefficient just found and substitute the new input. The function value is the required remainder. Choose A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "$3$ 是 $-1+4$ 的值，只計了 $P(-1)$ 的兩項，仍須加上 $k$。",
         "en": "The value $3=-1+4$ is only part of $P(-1)$. The constant $k$ is still missing."
        },
        {
         "opt": "C",
         "zh": "$1+4=5$ 漏了 $-4(1)$，補回便得 $1$。",
         "en": "The sum $1+4=5$ omits $-4(1)$. Include it to obtain $1$."
        },
        {
         "opt": "D",
         "zh": "把 $-4(1)$ 寫成 $+4$ 會得 $1+4+4=9$。",
         "en": "Writing $-4(1)$ as $+4$ gives $1+4+4=9$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "相加 $P(1)+P(-1)$ 可消去兩個奇次項，餘下 $2k=8$，故所求為 $8-7=1$。",
         "en": "In $P(1)+P(-1)$ the odd powers cancel, leaving $2k=8$. Subtract $7$ to get $1$."
        }
       ],
       "tip": {
        "zh": "代入 $x+1=0$ 即 $x=-1$，並留意奇次方 $(-1)^{2027}=-1$（負數的奇數次方仍為負）。",
        "en": "Substitute $x=-1$ when dividing by $x+1$, and note that an odd power of $-1$ equals $-1$."
       }
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "ex1-m07",
      "type": "mc",
      "topic": "ex01",
      "unit": 11,
      "subtopic": "compound-inequalities",
      "difficulty": 2,
      "code": "EX1-Q07",
      "source": "S5 Term 1 Exam Practice 1 · Inequalities",
      "stem": {
       "text": "Solve $3(x-2) \\ge x+4$ or $2x+9 < 3$.",
       "en": "Solve $3(x-2) \\ge x+4$ or $2x+9 < 3$.",
       "zh": "解 $3(x-2) \\ge x+4$ 或 $2x+9 < 3$。"
      },
      "options": {
       "A": "$x \\ge 5$",
       "B": "$x < -3$",
       "C": "$x < -3$ or $x \\ge 5$",
       "D": "$-3 < x \\le 5$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 展開括號",
          "en": "Step 1 · Expand the brackets"
         },
         "math": "3x-6\\ge x+4",
         "zh": "先處理第一條不等式。括號內兩項都要乘 $3$。",
         "en": "Start with the first inequality. Multiply both terms inside the bracket by $3$."
        },
        {
         "title": {
          "zh": "第 2 步 · 移項",
          "en": "Step 2 · Move terms"
         },
         "math": "3x-x\\ge 4+6\n2x\\ge 10",
         "zh": "把含 $x$ 的項放在左邊，常數項放在右邊，移項時記得變號。",
         "en": "Collect terms in $x$ on the left and constants on the right. Change the sign of each term moved."
        },
        {
         "title": {
          "zh": "第 3 步 · 兩邊同除",
          "en": "Step 3 · Divide both sides"
         },
         "math": "x\\ge 5",
         "zh": "兩邊除以正數 $2$，不等號方向不變。",
         "en": "Dividing by positive $2$ keeps the direction."
        },
        {
         "title": {
          "zh": "第 4 步 · 解第二條不等式",
          "en": "Step 4 · Solve the second inequality"
         },
         "math": "2x<3-9\nx<-3",
         "zh": "第二式先減 $9$ 再除以 $2$，端點不包括在內。",
         "en": "In the second inequality, subtract $9$ and divide by $2$. Exclude the endpoint."
        },
        {
         "title": {
          "zh": "第 5 步 · 取聯集",
          "en": "Step 5 · Find the union"
         },
         "math": "x<-3\\text{ or }x\\ge 5",
         "zh": "「或」表示符合其中一條便可以，所以保留左右兩段。選 C。",
         "en": "Either condition is enough for “or”, so keep both outer intervals. Choose C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "只保留了其中一條不等式的解。",
         "en": "Kept only one branch of the union."
        },
        {
         "opt": "B",
         "zh": "試 $x=5$，第一式兩邊相等，已符合「或」。",
         "en": "At $x=5$ the first inequality holds with equality, which suffices for “or”."
        },
        {
         "opt": "D",
         "zh": "範圍包含 $0$，但 $0$ 代入兩式都不成立。",
         "en": "This interval includes $0$, which satisfies neither inequality."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "試 $-4,0,5$，依次為符合、不符合、符合，故取兩側並保留 $5$。",
         "en": "Test $-4,0,5$. They pass, fail and pass respectively, so keep both tails including $5$."
        }
       ],
       "tip": {
        "zh": "複合不等式連詞為「or」時取聯集（只要滿足其中一條即成立）。",
        "en": "For an 'or' compound inequality, take the union of the two solution sets."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "ex1-m08",
      "type": "mc",
      "topic": "ex01",
      "unit": 5,
      "subtopic": "quadratic-inequalities",
      "difficulty": 2,
      "code": "EX1-Q08",
      "source": "S5 Term 1 Exam Practice 1 · Quadratic Inequalities",
      "stem": {
       "text": "Refer to the graph of $y=ax^2+bx+c$, which touches the $x$-axis at $x=3$. The solutions of $ax^2+bx+c \\ge 0$ are",
       "en": "Refer to the graph of $y=ax^2+bx+c$, which touches the $x$-axis at $x=3$. The solutions of $ax^2+bx+c \\ge 0$ are",
       "zh": "參考拋物線 $y=ax^2+bx+c$ 的圖像（與 $x$ 軸相切於 $x=3$）。不等式 $ax^2+bx+c \\ge 0$ 的解為"
      },
      "options": {
       "A": "no solutions.",
       "B": "$x=3$.",
       "C": "all real values of $x$ except $x=3$.",
       "D": "all real values of $x$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 讀取圖中資料",
          "en": "Step 1 · Read the diagram"
         },
         "math": "y\\ge 0",
         "zh": "把左邊看成圖像的高度。要找在 $x$ 軸上或上方的部分。",
         "en": "Read the expression as the height. Look on or above the $x$-axis."
        },
        {
         "title": {
          "zh": "第 2 步 · 找截距",
          "en": "Step 2 · Find the intercepts"
         },
         "math": "y(3)=0",
         "zh": "先找圖像接觸 $x$ 軸的位置，這裏的高度剛好是零。",
         "en": "Find where the graph meets the $x$-axis. The height there is exactly zero."
        },
        {
         "title": {
          "zh": "第 3 步 · 找出範圍",
          "en": "Step 3 · Find the interval"
         },
         "math": "x<3\\text{ or }x>3",
         "zh": "切點兩旁的圖像都在軸上方，兩邊都合適。",
         "en": "The graph is above the axis on both sides of the contact point, so keep both sides."
        },
        {
         "title": {
          "zh": "第 4 步 · 檢查端點",
          "en": "Step 4 · Check the endpoints"
         },
         "math": "x\\in \\mathbb{R}",
         "zh": "題目容許等號，補回切點後便包括所有實數。選 D。",
         "en": "Equality is allowed. Including the contact point gives all real numbers. Choose D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "切點已有 $0\\ge0$，至少 $x=3$ 是解。",
         "en": "At the contact point $0\\ge0$, so at least $x=3$ is a solution."
        },
        {
         "opt": "B",
         "zh": "只讀出了相切的 $x$ 值而忽略整個上方曲線。",
         "en": "Read only the touching point $x=3$ instead of the whole curve."
        },
        {
         "opt": "C",
         "zh": "誤把 $\\ge 0$ 當成 $> 0$ 而排除了切點 $x=3$。",
         "en": "Confused $\\ge 0$ with $> 0$ and excluded $x=3$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "最低點的 $y$ 值是 $0$，任意其他點的 $y$ 值都更大。",
         "en": "The minimum value is $0$ and every other point has a greater value."
        }
       ],
       "tip": {
        "zh": "留意嚴格不等號（$>0$）要挖走切點 $x=3$，非嚴格不等號（$\\ge 0$）則包含切點。",
        "en": "Check whether the inequality includes equality: $\\ge 0$ includes the tangent point, whereas $> 0$ excludes it."
       }
      },
      "answer": "D",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><defs><marker id=\"ar-ex1q08\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"5.2\" markerHeight=\"5.2\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#221f1c\"/></marker><clipPath id=\"cp-ex1q08\"><rect x=\"26.0\" y=\"24.0\" width=\"212.0\" height=\"212.0\"/></clipPath></defs><line x1=\"26.0\" y1=\"192.4\" x2=\"244.0\" y2=\"192.4\" stroke=\"#221f1c\" stroke-width=\"1.35\" marker-end=\"url(#ar-ex1q08)\"/><line x1=\"89.0\" y1=\"236.0\" x2=\"89.0\" y2=\"18.0\" stroke=\"#221f1c\" stroke-width=\"1.35\" marker-end=\"url(#ar-ex1q08)\"/><text x=\"250.0\" y=\"196.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">x</text><text x=\"89.0\" y=\"13.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">y</text><text x=\"79.0\" y=\"206.4\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6d655c\" font-weight=\"500\" font-style=\"italic\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">O</text><g clip-path=\"url(#cp-ex1q08)\"><polyline fill=\"none\" stroke=\"#24578a\" stroke-width=\"2.1\" points=\"26.0,-182.3 28.4,-170.6 30.7,-159.0 33.1,-147.6 35.4,-136.4 37.8,-125.4 40.1,-114.6 42.5,-104.0 44.8,-93.5 47.2,-83.3 49.6,-73.2 51.9,-63.3 54.3,-53.6 56.6,-44.1 59.0,-34.8 61.3,-25.7 63.7,-16.7 66.0,-8.0 68.4,0.6 70.8,9.0 73.1,17.2 75.5,25.2 77.8,33.0 80.2,40.6 82.5,48.1 84.9,55.3 87.2,62.4 89.6,69.3 92.0,76.0 94.3,82.5 96.7,88.8 99.0,95.0 101.4,100.9 103.7,106.7 106.1,112.2 108.4,117.6 110.8,122.8 113.2,127.8 115.5,132.7 117.9,137.3 120.2,141.7 122.6,146.0 124.9,150.1 127.3,154.0 129.6,157.7 132.0,161.2 134.4,164.5 136.7,167.6 139.1,170.6 141.4,173.3 143.8,175.9 146.1,178.3 148.5,180.5 150.8,182.5 153.2,184.3 155.6,186.0 157.9,187.4 160.3,188.7 162.6,189.8 165.0,190.7 167.3,191.4 169.7,191.9 172.0,192.2 174.4,192.3 176.8,192.3 179.1,192.1 181.5,191.6 183.8,191.0 186.2,190.2 188.5,189.2 190.9,188.1 193.2,186.7 195.6,185.2 198.0,183.4 200.3,181.5 202.7,179.4 205.0,177.1 207.4,174.6 209.7,172.0 212.1,169.1 214.4,166.1 216.8,162.8 219.2,159.4 221.5,155.8 223.9,152.0 226.2,148.0 228.6,143.8 230.9,139.5 233.3,134.9 235.6,130.2 238.0,125.3\"/></g><line x1=\"175.0\" y1=\"189.4\" x2=\"175.0\" y2=\"195.4\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><text x=\"175.0\" y=\"207.4\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">3</text><text x=\"115.0\" y=\"34.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#24578a\" font-weight=\"500\" font-style=\"italic\">y = ax² + bx + c</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex1-m09",
      "type": "mc",
      "topic": "ex01",
      "unit": 11,
      "subtopic": "compound-inequalities",
      "difficulty": 2,
      "code": "EX1-Q09",
      "source": "S5 Term 1 Exam Practice 1 · Inequalities",
      "stem": {
       "text": "How many positive integral solutions does the compound inequality '$-x+5 \\ge 2x-4$ and $5x+17 > 2$' have?",
       "en": "How many positive integral solutions does the compound inequality '$-x+5 \\ge 2x-4$ and $5x+17 > 2$' have?",
       "zh": "複合不等式「$-x+5 \\ge 2x-4$ 及 $5x+17 > 2$」有多少個正整數解？"
      },
      "options": {
       "A": "$2$",
       "B": "$3$",
       "C": "$4$",
       "D": "$5$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 移項",
          "en": "Step 1 · Move terms"
         },
         "math": "-x-2x\\ge -4-5\n-3x\\ge -9",
         "zh": "先看第一式，把 $x$ 項留在左邊，常數移到右邊。",
         "en": "Start with the first inequality. Put the terms in $x$ on the left and the numbers on the right."
        },
        {
         "title": {
          "zh": "第 2 步 · 除以負數",
          "en": "Step 2 · Divide by a negative number"
         },
         "math": "x\\le 3",
         "zh": "除以負數 $-3$，不等號要反向。",
         "en": "Dividing by $-3$ reverses the inequality."
        },
        {
         "title": {
          "zh": "第 3 步 · 解第二條不等式",
          "en": "Step 3 · Solve the second inequality"
         },
         "math": "5x>2-17\nx>-3",
         "zh": "第二式兩邊先減去 $17$，再除以 $5$。",
         "en": "Subtract $17$ in the second inequality, then divide by $5$."
        },
        {
         "title": {
          "zh": "第 4 步 · 取交集",
          "en": "Step 4 · Find the intersection"
         },
         "math": "-3<x\\le 3",
         "zh": "「及」表示要同時符合兩式，左端點不取，右端點要取。",
         "en": "Both inequalities must hold. Exclude the left endpoint and include the right."
        },
        {
         "title": {
          "zh": "第 5 步 · 點算個數",
          "en": "Step 5 · Count the values"
         },
         "math": "x\\in \\{1,2,3\\}\nn=3",
         "zh": "只數正整數，從 $1$ 開始，零也不包括。選 B。",
         "en": "Count only positive integers. Start at $1$ because zero is excluded. Choose B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "漏了 $x \\le 3$ 的等號而少數了 $3$。",
         "en": "Excluded the endpoint $3$ even though the inequality is $\\le$."
        },
        {
         "opt": "C",
         "zh": "誤把 $0$ 也算成正整數。",
         "en": "Mistakenly counted $0$ as a positive integer."
        },
        {
         "opt": "D",
         "zh": "若只刪去 $0$ 便會數到 $5$ 個，當中 $-2,-1$ 也須刪去。",
         "en": "Removing only $0$ leaves five integers. Exclude $-2$ and $-1$ as well."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "正整數由 $1$ 開始，最後一個是 $3$，共 $3-1+1=3$ 個。",
         "en": "Count from the first positive integer $1$ to $3$ inclusive, giving $3-1+1=3$."
        }
       ],
       "tip": {
        "zh": "問「正整數解」時只數大於 $0$ 的整數（不包括 $0$ 與負整數），同時看清 $\\le$ 有否包含端點。",
        "en": "Positive integers start at $1$ (exclude $0$ and negative integers), and check whether endpoints are included."
       }
      },
      "answer": "B",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "ex1-m10",
      "type": "mc",
      "topic": "ex01",
      "unit": 15,
      "subtopic": "variations",
      "difficulty": 2,
      "code": "EX1-Q10",
      "source": "S5 Term 1 Exam Practice 1 · Variations",
      "stem": {
       "text": "It is given that $y$ varies directly as $x$ and inversely as $z^2$ ($z>0$). When $x=12$ and $z=2$, $y=6$. When $x=27$ and $y=6$, find $z$.",
       "en": "It is given that $y$ varies directly as $x$ and inversely as $z^2$ ($z>0$). When $x=12$ and $z=2$, $y=6$. When $x=27$ and $y=6$, find $z$.",
       "zh": "已知 $y$ 隨 $x$ 正變且隨 $z^2$ 反變（$z>0$）。當 $x=12$ 及 $z=2$ 時，$y=6$。當 $x=27$ 及 $y=6$ 時，求 $z$。"
      },
      "options": {
       "A": "$1.5$",
       "B": "$2$",
       "C": "$3$",
       "D": "$9$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 寫出變分關係",
          "en": "Step 1 · Write the variation formula"
         },
         "math": "y=\\frac{kx}{z^2}",
         "zh": "正變的 $x$ 放分子，反變的 $z^2$ 放分母，乘上常數 $k$。",
         "en": "Direct variation puts $x$ on top. Inverse variation puts $z^2$ below. Include the constant $k$."
        },
        {
         "title": {
          "zh": "第 2 步 · 代入已知值",
          "en": "Step 2 · Substitute the known values"
         },
         "math": "6=\\frac{12k}{2^2}=3k",
         "zh": "先用資料齊全的第一組數，算出 $k$ 前面的係數。",
         "en": "Use the complete first set of values to work out the coefficient of $k$."
        },
        {
         "title": {
          "zh": "第 3 步 · 求變分常數",
          "en": "Step 3 · Find the constant"
         },
         "math": "k=6\\div 3=2",
         "zh": "兩邊除以這個係數。換另一組數時，$k$ 仍然相同。",
         "en": "Divide by this coefficient. The same constant applies to the next set of values."
        },
        {
         "title": {
          "zh": "第 4 步 · 代入新數值",
          "en": "Step 4 · Use the new values"
         },
         "math": "6=\\frac{2(27)}{z^2}=\\frac{54}{z^2}",
         "zh": "代入第二組數，這次只有 $z$ 未知。",
         "en": "Substitute the second set of values. Now only $z$ is unknown."
        },
        {
         "title": {
          "zh": "第 5 步 · 消去分母",
          "en": "Step 5 · Clear the denominator"
         },
         "math": "6z^2=54\nz^2=9",
         "zh": "兩邊乘 $z^2$ 消去分母，再除以 $6$。",
         "en": "Multiply by $z^2$ to clear the denominator, then divide by $6$."
        },
        {
         "title": {
          "zh": "第 6 步 · 開平方",
          "en": "Step 6 · Take square roots"
         },
         "math": "z=\\sqrt{9}=3",
         "zh": "題目指定 $z>0$，所以只保留正根。選 C。",
         "en": "The question requires $z>0$, so keep only the positive root. Choose C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$1.5$ 是倍率，還要乘原值 $2$。",
         "en": "The factor $1.5$ must still be multiplied by the original $2$."
        },
        {
         "opt": "B",
         "zh": "保持 $z=2$ 會得 $y=54/4=13.5$，與已知的 $6$ 不符。",
         "en": "Keeping $z=2$ gives $y=54/4=13.5$, contradicting the given $6$."
        },
        {
         "opt": "D",
         "zh": "求出 $z^2=9$ 後忘記開方。",
         "en": "Forgot to take the square root of $z^2=9$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "兩次的 $y$ 相同，故 $z$ 的倍率為 $\\sqrt{27/12}=3/2$。原值 $2$ 乘此倍率得 $3$。",
         "en": "With $y$ fixed, $z$ scales by $\\sqrt{27/12}=3/2$. Multiply the original $2$ by this factor to get $3$."
        }
       ],
       "tip": {
        "zh": "反變量放在分母，且留意平方後要再開方求 $z$。",
        "en": "Put the inversely varying quantity in the denominator and remember to take the square root at the end."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "ex1-m11",
      "type": "mc",
      "topic": "ex01",
      "unit": 15,
      "subtopic": "variations",
      "difficulty": 3,
      "code": "EX1-Q11",
      "source": "S5 Term 1 Exam Practice 1 · Variations",
      "stem": {
       "text": "If $p$ varies directly as the square of $x$ and inversely as the square root of $y$, which of the following must be constant?",
       "en": "If $p$ varies directly as the square of $x$ and inversely as the square root of $y$, which of the following must be constant?",
       "zh": "若 $p$ 隨 $x$ 的平方正變且隨 $y$ 的平方根反變，則下列何者必為常數？"
      },
      "options": {
       "A": "$\\frac{p^2 x^4}{y}$",
       "B": "$\\frac{p y}{x^2}$",
       "C": "$\\frac{p^2 y}{x^2}$",
       "D": "$\\frac{p^2 y}{x^4}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 寫出變分關係",
          "en": "Step 1 · Write the variation formula"
         },
         "math": "p=\\frac{kx^2}{\\sqrt{y}}",
         "zh": "正變的部分放在分子，反變的部分放在分母，加入常數 $k$。",
         "en": "Put the direct factor on top and the inverse factor below. Include a constant $k$."
        },
        {
         "title": {
          "zh": "第 2 步 · 消去分母",
          "en": "Step 2 · Clear the denominator"
         },
         "math": "p\\sqrt{y}=kx^2",
         "zh": "先把兩邊乘以分母，令右邊只剩乘積。",
         "en": "Multiply both sides by the denominator to leave a product on the right."
        },
        {
         "title": {
          "zh": "第 3 步 · 求變分常數",
          "en": "Step 3 · Find the constant"
         },
         "math": "\\frac{p\\sqrt{y}}{x^2}=k",
         "zh": "要找固定不變的式子，把 $k$ 旁邊的因式除去。",
         "en": "To find a constant expression, divide both sides by the factor beside $k$."
        },
        {
         "title": {
          "zh": "第 4 步 · 兩邊平方",
          "en": "Step 4 · Square both sides"
         },
         "math": "(\\frac{p\\sqrt{y}}{x^2})^2=k^2",
         "zh": "選項沒有根號，兩邊一起平方，等號仍然成立。",
         "en": "The options contain no square root. Square both sides to keep the equality."
        },
        {
         "title": {
          "zh": "第 5 步 · 整理同類項",
          "en": "Step 5 · Collect like terms"
         },
         "math": "\\frac{p^2y}{x^4}=k^2",
         "zh": "分子平方後根號消去，分母的 $x^2$ 再平方變成 $x^4$。選 D。",
         "en": "Squaring removes the square root on top and changes $x^2$ below to $x^4$. Choose D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "把反變與正變的位置放錯。",
         "en": "Reversed the direct and inverse variables."
        },
        {
         "opt": "B",
         "zh": "代入後剩 $k\\sqrt y$，仍會隨 $y$ 改變。",
         "en": "Substitution leaves $k\\sqrt y$, which still varies with $y$."
        },
        {
         "opt": "C",
         "zh": "平方時忘記把 $x^2$ 也平方成 $x^4$。",
         "en": "Forgot to square $x^2$ into $x^4$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "固定 $y$，把 $x$ 加倍，$p$ 變成 $4$ 倍，只有 B、D 不變。再固定 $x$，把 $y$ 變成 $4$ 倍，$p$ 減半。B 的 $py$ 加倍，D 的 $p^2y$ 不變，故選 D。",
         "en": "Double $x$ at fixed $y$. Then $p$ quadruples and only B and D stay constant. Now quadruple $y$ at fixed $x$. Then $p$ halves, so $py$ in B doubles while $p^2y$ in D stays constant. Choose D."
        }
       ],
       "tip": {
        "zh": "把全部變數移到等號左邊等於 $k$ 後，兩邊同時平方或取倒數即可配對選項。",
        "en": "Isolate all variables on one side equal to $k$, then square both sides to match the options without radicals."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "ex1-m12",
      "type": "mc",
      "topic": "ex01",
      "unit": 14,
      "subtopic": "circle-properties",
      "difficulty": 2,
      "code": "EX1-Q12",
      "source": "S5 Term 1 Exam Practice 1 · Basic Properties of Circles",
      "stem": {
       "text": "In the figure, $O$ is the centre of the circle $ABCD$. $AD$ and $OC$ intersect at the point $E$. If $\\angle AOE = 76^\\circ$ and $\\angle AEC = 106^\\circ$, then $\\angle CBD =$",
       "en": "In the figure, $O$ is the centre of the circle $ABCD$. $AD$ and $OC$ intersect at the point $E$. If $\\angle AOE = 76^\\circ$ and $\\angle AEC = 106^\\circ$, then $\\angle CBD =$",
       "zh": "圖中 $O$ 為圓 $ABCD$ 的圓心。$AD$ 與 $OC$ 相交於點 $E$。若 $\\angle AOE = 76^\\circ$ 及 $\\angle AEC = 106^\\circ$，則 $\\angle CBD =$"
      },
      "options": {
       "A": "$22^\\circ$.",
       "B": "$30^\\circ$.",
       "C": "$38^\\circ$.",
       "D": "$44^\\circ$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 找三角形的外角",
          "en": "Step 1 · Use an exterior angle"
         },
         "math": "\\angle OAE+\\angle AOE=\\angle AEC",
         "zh": "先看 $\\triangle OAE$，$OE$ 延長到 $C$。外角等於兩個內對角之和。",
         "en": "In $\\triangle OAE$, side $OE$ extends to $C$. The exterior angle equals the sum of the two opposite interior angles."
        },
        {
         "title": {
          "zh": "第 2 步 · 求差",
          "en": "Step 2 · Find the difference"
         },
         "math": "\\angle OAE=106^\\circ-76^\\circ=30^\\circ",
         "zh": "外角減去其中一個內對角便找到另一角。",
         "en": "Subtract the known interior angle from the exterior angle to find the other one."
        },
        {
         "title": {
          "zh": "第 3 步 · 找出相等的半徑",
          "en": "Step 3 · Use equal radii"
         },
         "math": "OA=OD",
         "zh": "$OA$ 和 $OD$ 都從圓心連到圓周，是同一個圓的半徑，所以等長。",
         "en": "Both $OA$ and $OD$ run from the centre to the circle. Radii of the same circle are equal."
        },
        {
         "title": {
          "zh": "第 4 步 · 找等腰三角形的底角",
          "en": "Step 4 · Find equal base angles"
         },
         "math": "\\angle ODA=\\angle OAD=30^\\circ",
         "zh": "$E$ 在 $AD$ 上，剛求的角也是 $\\angle OAD$。兩腰相等，底角也相等。",
         "en": "Since $E$ lies on $AD$, the angle just found is also $\\angle OAD$. Equal sides give equal base angles."
        },
        {
         "title": {
          "zh": "第 5 步 · 利用三角形內角和",
          "en": "Step 5 · Use the triangle angle sum"
         },
         "math": "\\angle AOD=180^\\circ-30^\\circ-30^\\circ=120^\\circ",
         "zh": "只看 $\\triangle AOD$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $O$ 處的角。",
         "en": "Focus on $\\triangle AOD$. Subtract the two known angles from $180^\\circ$ to find the angle at $O$."
        },
        {
         "title": {
          "zh": "第 6 步 · 扣去已知部分",
          "en": "Step 6 · Subtract the known part"
         },
         "math": "\\angle COD=120^\\circ-76^\\circ=44^\\circ",
         "zh": "在 $O$ 處，從整個大角減去已知的小角，餘下就是 $\\angle COD$。",
         "en": "At $O$, subtract the known smaller angle from the whole angle. The part left is $\\angle COD$."
        },
        {
         "title": {
          "zh": "第 7 步 · 求圓周角",
          "en": "Step 7 · Find the angle at the circumference"
         },
         "math": "\\angle CBD=\\frac{1}{2}\\angle COD=22^\\circ",
         "zh": "兩角都對弧 $CD$。圓周上的角是圓心角的一半。選 A。",
         "en": "Both angles stand on arc $CD$. The angle at the circumference is half the angle at the centre. Choose A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "$30^\\circ$ 是 $\\angle OAD$，所求的角須對弧 $CD$。",
         "en": "The $30^\\circ$ angle is $\\angle OAD$. The required angle subtends arc $CD$."
        },
        {
         "opt": "C",
         "zh": "誤將 $\\angle AOE=76^\\circ$ 一半當成所求角。",
         "en": "Halved $\\angle AOE=76^\\circ$ directly instead of finding $\\angle COD$."
        },
        {
         "opt": "D",
         "zh": "算出圓心角 $\\angle COD=44^\\circ$ 後忘記除以 $2$。",
         "en": "Forgot to divide the angle at the centre $44^\\circ$ by $2$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "把答案加倍再加已知的 $76^\\circ$，得 $44^\\circ+76^\\circ=120^\\circ$，符合等腰三角形的頂角。",
         "en": "Double the answer and add $76^\\circ$. This gives $44^\\circ+76^\\circ=120^\\circ$, the apex angle of the isosceles triangle."
        }
       ],
       "tip": {
        "zh": "先用外角求半徑等腰三角形的底角，得出 $\\angle COD$ 後再除以 $2$。",
        "en": "Find the base angle of the isosceles radius triangle via the exterior angle, then halve $\\angle COD$."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true
         },
         "A": {
          "at": 240.996178
         },
         "D": {
          "at": 0.996178
         },
         "C": {
          "at": 316.996178
         },
         "B": {
          "at": 150.996178
         },
         "E": {
          "at": 316.996178,
          "r": 0.52015
         }
        },
        "segments": [
         [
          "A",
          "D"
         ],
         [
          "O",
          "C"
         ],
         [
          "O",
          "A"
         ],
         [
          "B",
          "C"
         ],
         [
          "B",
          "D"
         ]
        ],
        "intro": {
         "zh": "已知圓心 $O$、$\\angle AOE = 76^\\circ$ 及 $\\angle AEC = 106^\\circ$，求圓周角 $\\angle CBD$。",
         "en": "Given centre $O$, $\\angle AOE = 76^\\circ$ and $\\angle AEC = 106^\\circ$, find $\\angle CBD$."
        },
        "givens": {
         "arcs": [
          [
           "O",
           "A",
           "E",
           "76°",
           "given",
           28
          ],
          [
           "E",
           "A",
           "C",
           "106°",
           "given",
           24
          ]
         ]
        },
        "goal": [
         [
          "B",
          "C",
          "D",
          "?",
          "goal",
          36
         ]
        ],
        "steps": [
         {
          "ref": "(exterior angle of a triangle)",
          "polygons": [
           [
            "O",
            "A",
            "E"
           ]
          ],
          "zh": "先看 $\\triangle OAE$，$OE$ 延長到 $C$。外角等於兩個內對角之和。",
          "en": "In $\\triangle OAE$, side $OE$ extends to $C$. The exterior angle equals the sum of the two opposite interior angles.",
          "mathLines": [
           "\\angle OAE+\\angle AOE=\\angle AEC"
          ]
         },
         {
          "polygons": [
           [
            "O",
            "A",
            "E"
           ]
          ],
          "arcs": [
           [
            "A",
            "O",
            "D",
            "30°",
            "claim",
            30
           ]
          ],
          "zh": "外角減去其中一個內對角便找到另一角。",
          "en": "Subtract the known interior angle from the exterior angle to find the other one.",
          "mathLines": [
           "\\angle OAE=106^\\circ-76^\\circ=30^\\circ"
          ]
         },
         {
          "ref": "(radii of the same circle)",
          "lines": [
           [
            "O",
            "D",
            "radii"
           ]
          ],
          "radii": [
           "A",
           "D"
          ],
          "zh": "$OA$ 和 $OD$ 都從圓心連到圓周，是同一個圓的半徑，所以等長。",
          "en": "Both $OA$ and $OD$ run from the centre to the circle. Radii of the same circle are equal.",
          "mathLines": [
           "OA=OD"
          ]
         },
         {
          "ref": "(base angles of an isosceles triangle)",
          "polygons": [
           [
            "O",
            "A",
            "D"
           ]
          ],
          "zh": "$E$ 在 $AD$ 上，剛求的角也是 $\\angle OAD$。兩腰相等，底角也相等。",
          "en": "Since $E$ lies on $AD$, the angle just found is also $\\angle OAD$. Equal sides give equal base angles.",
          "mathLines": [
           "\\angle ODA=\\angle OAD=30^\\circ"
          ]
         },
         {
          "ref": "(angle sum of a triangle)",
          "polygons": [
           [
            "O",
            "A",
            "D"
           ]
          ],
          "zh": "只看 $\\triangle AOD$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $O$ 處的角。",
          "en": "Focus on $\\triangle AOD$. Subtract the two known angles from $180^\\circ$ to find the angle at $O$.",
          "mathLines": [
           "\\angle AOD=180^\\circ-30^\\circ-30^\\circ=120^\\circ"
          ]
         },
         {
          "arcs": [
           [
            "O",
            "C",
            "D",
            "44°",
            "accent",
            34
           ]
          ],
          "zh": "在 $O$ 處，從整個大角減去已知的小角，餘下就是 $\\angle COD$。",
          "en": "At $O$, subtract the known smaller angle from the whole angle. The part left is $\\angle COD$.",
          "mathLines": [
           "\\angle COD=120^\\circ-76^\\circ=44^\\circ"
          ]
         },
         {
          "circleArcs": [
           [
            "C",
            "D",
            "B",
            "accent"
           ]
          ],
          "arcs": [
           [
            "B",
            "C",
            "D",
            "22°",
            "claim",
            36
           ]
          ],
          "final": true,
          "answer": "∠CBD = 22° (A)",
          "zh": "兩角都對弧 $CD$。圓周上的角是圓心角的一半。選 A。",
          "en": "Both angles stand on arc $CD$. The angle at the circumference is half the angle at the centre. Choose A.",
          "mathLines": [
           "\\angle CBD=\\frac{1}{2}\\angle COD=22^\\circ"
          ]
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
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"130.0\" r=\"82.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"52.0\" y1=\"104.7\" x2=\"183.8\" y2=\"191.9\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"52.0\" y1=\"104.7\" x2=\"211.7\" y2=\"137.1\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"83.0\" y1=\"197.2\" x2=\"211.7\" y2=\"137.1\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"130.0\" x2=\"83.0\" y2=\"197.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"130.0\" x2=\"211.7\" y2=\"137.1\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"130.0\" x2=\"183.8\" y2=\"191.9\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 140.5,142.1 A 16.0,16.0 0 0 1 120.8,143.1\"/><text x=\"131.5\" y=\"162.0\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">76°</text><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 167.2,172.8 A 14.0,14.0 0 0 1 145.3,168.1\"/><text x=\"152.6\" y=\"191.6\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">106°</text><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 69.7,108.2 A 18.0,18.0 0 0 1 67.0,114.6\"/><circle cx=\"130.0\" cy=\"130.0\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"124.0\" y=\"118.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"83.0\" cy=\"197.2\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"75.5\" y=\"211.8\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"183.8\" cy=\"191.9\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"192.3\" y=\"205.7\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"211.7\" cy=\"137.1\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"224.6\" y=\"142.3\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"52.0\" cy=\"104.7\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"39.6\" y=\"104.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"158.0\" cy=\"162.2\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"167.0\" y=\"155.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text></svg>",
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
      "id": "ex1-m13",
      "type": "mc",
      "topic": "ex01",
      "unit": 14,
      "subtopic": "circle-properties",
      "difficulty": 3,
      "code": "EX1-Q13",
      "source": "S5 Term 1 Exam Practice 1 · Basic Properties of Circles",
      "stem": {
       "text": "In the figure, $ABCDE$ is a circle. It is given that $AC // ED$ and $AC$ is the angle bisector of $\\angle BAD$. If $\\angle ACB = \\angle DAE = 30^\\circ$, then $\\angle ADC =$",
       "en": "In the figure, $ABCDE$ is a circle. It is given that $AC // ED$ and $AC$ is the angle bisector of $\\angle BAD$. If $\\angle ACB = \\angle DAE = 30^\\circ$, then $\\angle ADC =$",
       "zh": "圖中 $ABCDE$ 為一圓。已知 $AC // ED$ 且 $AC$ 是 $\\angle BAD$ 的角平分線。若 $\\angle ACB = \\angle DAE = 30^\\circ$，則 $\\angle ADC =$"
      },
      "options": {
       "A": "$40^\\circ$.",
       "B": "$60^\\circ$.",
       "C": "$70^\\circ$.",
       "D": "$80^\\circ$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 找角平分線",
          "en": "Step 1 · Use the angle bisector"
         },
         "math": "\\angle BAC=\\angle CAD=x",
         "zh": "$AC$ 平分 $\\angle BAD$，所以把兩個小角都記作 $x$。",
         "en": "The line $AC$ bisects $\\angle BAD$. Label both halves $x$."
        },
        {
         "title": {
          "zh": "第 2 步 · 求 $\\angle ABC$",
          "en": "Step 2 · Find $\\angle ABC$"
         },
         "math": "\\angle ABC=180^\\circ-x-30^\\circ",
         "zh": "只看 $\\triangle ABC$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $B$ 處的角。",
         "en": "Focus on $\\triangle ABC$. Subtract the two known angles from $180^\\circ$ to find the angle at $B$."
        },
        {
         "title": {
          "zh": "第 3 步 · 用 $x$ 表示 $\\angle ADC$",
          "en": "Step 3 · Write $\\angle ADC$ in terms of $x$"
         },
         "math": "\\angle ADC=180^\\circ-\\angle ABC\n=x+30^\\circ",
         "zh": "圓內接四邊形的對角互補。代入上式，兩個 $180^\\circ$ 抵消。",
         "en": "Opposite angles of the cyclic quadrilateral are supplementary. Substitution cancels the two $180^\\circ$ terms."
        },
        {
         "title": {
          "zh": "第 4 步 · 找內錯角",
          "en": "Step 4 · Find alternate angles"
         },
         "math": "\\angle ADE=\\angle CAD=x",
         "zh": "$AC$ 和 $ED$ 平行，沿截線 $AD$ 找出一對內錯角。",
         "en": "With $AC$ parallel to $ED$, follow transversal $AD$ to match the alternate angles."
        },
        {
         "title": {
          "zh": "第 5 步 · 求 $\\angle EDC$",
          "en": "Step 5 · Find $\\angle EDC$"
         },
         "math": "\\angle EDC=x+(x+30^\\circ)=2x+30^\\circ",
         "zh": "$DA$ 在大角內，把剛才在 $D$ 找到的兩角相加。",
         "en": "Ray $DA$ splits the angle at $D$. Add the two parts just found."
        },
        {
         "title": {
          "zh": "第 6 步 · 求 $\\angle EAC$",
          "en": "Step 6 · Find $\\angle EAC$"
         },
         "math": "\\angle EAC=30^\\circ+x",
         "zh": "回到 $A$，由 $AE$ 轉到 $AD$，再轉到 $AC$。",
         "en": "At $A$, go from $AE$ to $AD$, then to $AC$. Add those two angles."
        },
        {
         "title": {
          "zh": "第 7 步 · 把兩個對角相加",
          "en": "Step 7 · Add the opposite angles"
         },
         "math": "\\angle EAC+\\angle EDC=180^\\circ\n(30^\\circ+x)+(2x+30^\\circ)=180^\\circ",
         "zh": "轉看圓內接四邊形 $AEDC$，把 $A$ 和 $D$ 的兩個對角相加。",
         "en": "Switch to cyclic quadrilateral $AEDC$. Its opposite angles at $A$ and $D$ add up to $180^\\circ$."
        },
        {
         "title": {
          "zh": "第 8 步 · 解方程",
          "en": "Step 8 · Solve the equation"
         },
         "math": "3x+60^\\circ=180^\\circ\nx=120^\\circ\\div 3=40^\\circ",
         "zh": "合併三個 $x$，兩邊減 $60^\\circ$ 再除以 $3$。",
         "en": "Combine the three copies of $x$, subtract $60^\\circ$ and divide by $3$."
        },
        {
         "title": {
          "zh": "第 9 步 · 回代求 $\\angle ADC$",
          "en": "Step 9 · Substitute back to find $\\angle ADC$"
         },
         "math": "\\angle ADC=40^\\circ+30^\\circ=70^\\circ",
         "zh": "題目求的是 $D$ 處的角，把 $x$ 放回第三步。選 C。",
         "en": "The target is at $D$. Put $x$ back into Step 3. Choose C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "求出 $x=40^\\circ$ 後直接選作答案，忘記加上 $30^\\circ$。",
         "en": "Selected $x=40^\\circ$ without adding $30^\\circ$."
        },
        {
         "opt": "B",
         "zh": "若答案為 $60^\\circ$，則 $x=30^\\circ$，但 $(30+30)+(60+30)=150$，對角不互補。",
         "en": "An answer of $60^\\circ$ gives $x=30^\\circ$. The opposite angles would total $60^\\circ+90^\\circ=150^\\circ$."
        },
        {
         "opt": "D",
         "zh": "$80^\\circ$ 是 $2x$，即 $\\angle BAD$。所求角要把 $x$ 加上 $30^\\circ$。",
         "en": "The angle $2x=80^\\circ$ is $\\angle BAD$. Add $30^\\circ$ to $x$ for the required angle."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "若 $\\angle ADC=70^\\circ$，則 $x=40^\\circ$，四邊形的另一對對角為 $70^\\circ,110^\\circ$，和為 $180^\\circ$。",
         "en": "With $\\angle ADC=70^\\circ$, $x=40^\\circ$. The other opposite angles are $70^\\circ,110^\\circ$, adding to $180^\\circ$."
        }
       ],
       "tip": {
        "zh": "遇到平行弦先找內錯角，再配合圓內接四邊形對角互補立一次方程。",
        "en": "Combine alternate interior angles from parallel chords with opposite angles of a cyclic quadrilateral."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true,
          "hidden": true
         },
         "A": {
          "at": 15.006432
         },
         "B": {
          "at": 315.006432
         },
         "C": {
          "at": 235.006432
         },
         "D": {
          "at": 155.006432
         },
         "E": {
          "at": 95.006432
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
          "A"
         ],
         [
          "A",
          "D"
         ],
         [
          "D",
          "C"
         ],
         [
          "A",
          "E"
         ],
         [
          "E",
          "D"
         ]
        ],
        "intro": {
         "zh": "圓內五點 $ABCDE$ 滿足 $AC // ED$、$AC$ 平分 $\\angle BAD$，且 $\\angle ACB = \\angle DAE = 30^\\circ$。",
         "en": "Points $A,B,C,D,E$ lie on a circle with $AC // ED$, $AC$ bisecting $\\angle BAD$, and $\\angle ACB = \\angle DAE = 30^\\circ$."
        },
        "givens": {
         "parallel": [
          [
           "C",
           "A"
          ],
          [
           "D",
           "E"
          ]
         ],
         "arcs": [
          [
           "C",
           "A",
           "B",
           "30°",
           "given",
           28
          ],
          [
           "A",
           "D",
           "E",
           "30°",
           "given",
           34
          ]
         ]
        },
        "goal": [
         [
          "D",
          "A",
          "C",
          "?",
          "goal",
          30
         ]
        ],
        "steps": [
         {
          "ref": "(angle bisector)",
          "arcs": [
           [
            "A",
            "B",
            "C",
            "x",
            "claim",
            28
           ],
           [
            "A",
            "C",
            "D",
            "x",
            "claim",
            36
           ]
          ],
          "zh": "$AC$ 平分 $\\angle BAD$，所以把兩個小角都記作 $x$。",
          "en": "The line $AC$ bisects $\\angle BAD$. Label both halves $x$.",
          "mathLines": [
           "\\angle BAC=\\angle CAD=x"
          ]
         },
         {
          "ref": "(angle sum of a triangle)",
          "polygons": [
           [
            "A",
            "B",
            "C"
           ]
          ],
          "zh": "只看 $\\triangle ABC$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $B$ 處的角。",
          "en": "Focus on $\\triangle ABC$. Subtract the two known angles from $180^\\circ$ to find the angle at $B$.",
          "mathLines": [
           "\\angle ABC=180^\\circ-x-30^\\circ"
          ]
         },
         {
          "ref": "(opp. angles, cyclic quad.)",
          "polygons": [
           [
            "A",
            "B",
            "C",
            "D"
           ]
          ],
          "zh": "圓內接四邊形的對角互補。代入上式，兩個 $180^\\circ$ 抵消。",
          "en": "Opposite angles of the cyclic quadrilateral are supplementary. Substitution cancels the two $180^\\circ$ terms.",
          "mathLines": [
           "\\angle ADC=180^\\circ-\\angle ABC",
           "=x+30^\\circ"
          ]
         },
         {
          "ref": "(alternate angles)",
          "rays": [
           [
            "A",
            "C",
            "accent"
           ],
           [
            "E",
            "D",
            "accent"
           ]
          ],
          "arcs": [
           [
            "D",
            "A",
            "E",
            "x",
            "accent",
            34
           ]
          ],
          "zh": "$AC$ 和 $ED$ 平行，沿截線 $AD$ 找出一對內錯角。",
          "en": "With $AC$ parallel to $ED$, follow transversal $AD$ to match the alternate angles.",
          "mathLines": [
           "\\angle ADE=\\angle CAD=x"
          ]
         },
         {
          "rays": [
           [
            "D",
            "E",
            "accent"
           ],
           [
            "D",
            "A",
            "accent"
           ],
           [
            "D",
            "C",
            "accent"
           ]
          ],
          "zh": "$DA$ 在大角內，把剛才在 $D$ 找到的兩角相加。",
          "en": "Ray $DA$ splits the angle at $D$. Add the two parts just found.",
          "mathLines": [
           "\\angle EDC=x+(x+30^\\circ)=2x+30^\\circ"
          ]
         },
         {
          "rays": [
           [
            "E",
            "A",
            "accent"
           ],
           [
            "A",
            "C",
            "accent"
           ]
          ],
          "zh": "回到 $A$，由 $AE$ 轉到 $AD$，再轉到 $AC$。",
          "en": "At $A$, go from $AE$ to $AD$, then to $AC$. Add those two angles.",
          "mathLines": [
           "\\angle EAC=30^\\circ+x"
          ]
         },
         {
          "ref": "(opp. angles, cyclic quad.)",
          "polygons": [
           [
            "A",
            "E",
            "D",
            "C"
           ]
          ],
          "zh": "轉看圓內接四邊形 $AEDC$，把 $A$ 和 $D$ 的兩個對角相加。",
          "en": "Switch to cyclic quadrilateral $AEDC$. Its opposite angles at $A$ and $D$ add up to $180^\\circ$.",
          "mathLines": [
           "\\angle EAC+\\angle EDC=180^\\circ",
           "(30^\\circ+x)+(2x+30^\\circ)=180^\\circ"
          ]
         },
         {
          "polygons": [
           [
            "A",
            "E",
            "D",
            "C"
           ]
          ],
          "zh": "合併三個 $x$，兩邊減 $60^\\circ$ 再除以 $3$。",
          "en": "Combine the three copies of $x$, subtract $60^\\circ$ and divide by $3$.",
          "mathLines": [
           "3x+60^\\circ=180^\\circ",
           "x=120^\\circ\\div 3=40^\\circ"
          ]
         },
         {
          "clearAngle": [
           "D"
          ],
          "arcs": [
           [
            "D",
            "A",
            "C",
            "70°",
            "claim",
            30
           ]
          ],
          "final": true,
          "answer": "∠ADC = 70° (C)",
          "zh": "題目求的是 $D$ 處的角，把 $x$ 放回第三步。選 C。",
          "en": "The target is at $D$. Put $x$ back into Step 3. Choose C.",
          "mathLines": [
           "\\angle ADC=40^\\circ+30^\\circ=70^\\circ"
          ]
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
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"130.0\" r=\"82.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"209.2\" y1=\"108.8\" x2=\"188.0\" y2=\"188.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"188.0\" y1=\"188.0\" x2=\"83.0\" y2=\"197.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"83.0\" y1=\"197.2\" x2=\"55.7\" y2=\"95.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"55.7\" y1=\"95.3\" x2=\"122.9\" y2=\"48.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"122.9\" y1=\"48.3\" x2=\"209.2\" y2=\"108.8\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"209.2\" y1=\"108.8\" x2=\"83.0\" y2=\"197.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"209.2\" y1=\"108.8\" x2=\"55.7\" y2=\"95.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 72.6,96.8 A 17.0,17.0 0 0 1 60.1,111.8\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.25\" points=\"150.6,154.1 143.6,154.7 146.5,148.4\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.25\" points=\"93.7,73.0 86.8,73.5 89.7,67.2\"/><circle cx=\"130.0\" cy=\"130.0\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"120.0\" y=\"123.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"209.2\" cy=\"108.8\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"221.8\" y=\"109.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"188.0\" cy=\"188.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"197.2\" y=\"201.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"83.0\" cy=\"197.2\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"75.5\" y=\"211.8\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"55.7\" cy=\"95.3\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"43.9\" y=\"93.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"122.9\" cy=\"48.3\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"121.7\" y=\"39.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex1-m14",
      "type": "mc",
      "topic": "ex01",
      "unit": 14,
      "subtopic": "circle-properties",
      "difficulty": 2,
      "code": "EX1-Q14",
      "source": "S5 Term 1 Exam Practice 1 · Basic Properties of Circles",
      "stem": {
       "text": "In the figure, $O$ is the centre of the circle. $BM = MC$, $AOM$ and $BMC$ are straight lines. $OM = 6\\text{ cm}$ and $OC = 10\\text{ cm}$. Find $AC$.",
       "en": "In the figure, $O$ is the centre of the circle. $BM = MC$, $AOM$ and $BMC$ are straight lines. $OM = 6\\text{ cm}$ and $OC = 10\\text{ cm}$. Find $AC$.",
       "zh": "圖中 $O$ 為圓心。$BM = MC$，$AOM$ 及 $BMC$ 均為直線。若 $OM = 6\\text{ cm}$ 及 $OC = 10\\text{ cm}$，求 $AC$。"
      },
      "options": {
       "A": "$8\\text{ cm}$",
       "B": "$8\\sqrt{2}\\text{ cm}$",
       "C": "$8\\sqrt{3}\\text{ cm}$",
       "D": "$8\\sqrt{5}\\text{ cm}$"
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 找弦的中點",
          "en": "Step 1 · Find the chord midpoint"
         },
         "math": "BM=MC,\\quad OM\\perp BC",
         "zh": "$M$ 是弦的中點，圓心至弦中點的連線垂直於弦。",
         "en": "The line from the centre to the chord midpoint $M$ is perpendicular to the chord."
        },
        {
         "title": {
          "zh": "第 2 步 · 求 $MC^2$",
          "en": "Step 2 · Find $MC^2$"
         },
         "math": "MC^2=OC^2-OM^2\n=10^2-6^2=64",
         "zh": "斜邊是 $OC$。求直角邊的平方要用減法。",
         "en": "The hypotenuse is $OC$. Subtract to find the square of a leg."
        },
        {
         "title": {
          "zh": "第 3 步 · 求 $MC$",
          "en": "Step 3 · Find $MC$"
         },
         "math": "MC=\\sqrt{64}=8\\text{ cm}",
         "zh": "邊長是正數，取正平方根。",
         "en": "Use the positive square root for a length."
        },
        {
         "title": {
          "zh": "第 4 步 · 找出相等的半徑",
          "en": "Step 4 · Use equal radii"
         },
         "math": "OA=OC=10\\text{ cm}",
         "zh": "$OA$ 和 $OC$ 都從圓心連到圓周，是同一個圓的半徑，所以等長。",
         "en": "Both $OA$ and $OC$ run from the centre to the circle. Radii of the same circle are equal."
        },
        {
         "title": {
          "zh": "第 5 步 · 加起兩段長度",
          "en": "Step 5 · Add the two lengths"
         },
         "math": "AM=OA+OM=10+6=16\\text{ cm}",
         "zh": "$O$ 在 $A$ 和 $M$ 之間，所以把兩段相加。",
         "en": "Point $O$ is between $A$ and $M$. Add the two pieces."
        },
        {
         "title": {
          "zh": "第 6 步 · 求 $AC^2$",
          "en": "Step 6 · Find $AC^2$"
         },
         "math": "AC^2=16^2+8^2=320",
         "zh": "直角對面的一邊是斜邊。斜邊的平方等於另外兩邊的平方和。",
         "en": "The side opposite the right angle is the hypotenuse. Its square equals the sum of the squares of the two legs."
        },
        {
         "title": {
          "zh": "第 7 步 · 求 $AC$",
          "en": "Step 7 · Find $AC$"
         },
         "math": "AC=\\sqrt{64\\times 5}=8\\sqrt{5}\\text{ cm}",
         "zh": "把 $320$ 拆成完全平方數 $64$ 乘 $5$，便可簡化根式。選 D。",
         "en": "Split $320$ into the perfect square $64$ times $5$ to simplify the root. Choose D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤以為 $8\\text{ cm}$ 是 $AC$（其實是 $MC$）。",
         "en": "Confused $MC=8\\text{ cm}$ with $AC$."
        },
        {
         "opt": "B",
         "zh": "$8\\sqrt2$ 把兩股都當作 $8$，但 $AM=10+6=16$。",
         "en": "The value $8\\sqrt2$ uses two legs of $8$, although $AM=10+6=16$."
        },
        {
         "opt": "C",
         "zh": "計算 $\\sqrt{16^2+8^2}$ 時錯將加號當成減號（得 $8\\sqrt{3}$）。",
         "en": "Subtracted instead of adding in Pythagoras' theorem."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "$AC$ 是斜邊，必長於 $AM=16$。四項中只有 $8\\sqrt5>16$。",
         "en": "The hypotenuse $AC$ exceeds $AM=16$. Only $8\\sqrt5$ exceeds $16$."
        }
       ],
       "tip": {
        "zh": "看清題目求的是 $AC$ 還是弦長 $BC$，並利用 $OA=OC$ 求出 $AM=r+OM$。",
        "en": "Use $OA=OC$ to get $AM=r+OM$, and check whether the question asks for $AC$ or $BC$."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true
         },
         "A": {
          "at": 90.325637
         },
         "M": {
          "at": 270.325637,
          "r": 0.6
         },
         "B": {
          "at": 217.195535
         },
         "C": {
          "at": 323.45574
         }
        },
        "segments": [
         [
          "A",
          "M"
         ],
         [
          "B",
          "C"
         ],
         [
          "O",
          "C"
         ],
         [
          "A",
          "C"
         ]
        ],
        "intro": {
         "zh": "弦 $BC$ 被半徑延線 $AOM$ 平分於 $M$（$BM=MC$），已知 $OM = 6\\text{ cm}$ 及 $OC = 10\\text{ cm}$，求 $AC$。",
         "en": "Chord $BC$ is bisected at $M$ ($BM=MC$) with $OM=6\\text{ cm}$ and $OC=10\\text{ cm}$. Find $AC$."
        },
        "givens": {
         "ticks": [
          [
           "B",
           "M",
           2
          ],
          [
           "M",
           "C",
           2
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
           "dx": -5.7,
           "dy": -11.3
          },
          {
           "id": "oc",
           "between": [
            "O",
            "C"
           ],
           "text": "10",
           "dx": 11.3,
           "dy": 5.6
          }
         ]
        },
        "steps": [
         {
          "arcs": [
           [
            "M",
            "O",
            "C",
            "90°",
            "claim",
            16
           ]
          ],
          "zh": "$M$ 是弦的中點，圓心至弦中點的連線垂直於弦。",
          "en": "The line from the centre to the chord midpoint $M$ is perpendicular to the chord.",
          "mathLines": [
           "BM=MC,\\quad OM\\perp BC"
          ]
         },
         {
          "ref": "(Pythagoras)",
          "polygons": [
           [
            "O",
            "M",
            "C"
           ]
          ],
          "zh": "斜邊是 $OC$。求直角邊的平方要用減法。",
          "en": "The hypotenuse is $OC$. Subtract to find the square of a leg.",
          "mathLines": [
           "MC^2=OC^2-OM^2",
           "=10^2-6^2=64"
          ]
         },
         {
          "polygons": [
           [
            "O",
            "M",
            "C"
           ]
          ],
          "segmentLabels": [
           {
            "id": "mc",
            "between": [
             "M",
             "C"
            ],
            "text": "8",
            "dx": -4.2,
            "dy": 15.6
           }
          ],
          "zh": "邊長是正數，取正平方根。",
          "en": "Use the positive square root for a length.",
          "mathLines": [
           "MC=\\sqrt{64}=8\\text{ cm}"
          ]
         },
         {
          "ref": "(radii of the same circle)",
          "radii": [
           "A",
           "C"
          ],
          "segmentLabels": [
           {
            "id": "oa",
            "between": [
             "O",
             "A"
            ],
            "text": "10",
            "dx": -5.7,
            "dy": -11.3
           }
          ],
          "zh": "$OA$ 和 $OC$ 都從圓心連到圓周，是同一個圓的半徑，所以等長。",
          "en": "Both $OA$ and $OC$ run from the centre to the circle. Radii of the same circle are equal.",
          "mathLines": [
           "OA=OC=10\\text{ cm}"
          ]
         },
         {
          "rays": [
           [
            "A",
            "M",
            "accent"
           ]
          ],
          "zh": "$O$ 在 $A$ 和 $M$ 之間，所以把兩段相加。",
          "en": "Point $O$ is between $A$ and $M$. Add the two pieces.",
          "mathLines": [
           "AM=OA+OM=10+6=16\\text{ cm}"
          ]
         },
         {
          "ref": "(Pythagoras)",
          "polygons": [
           [
            "A",
            "M",
            "C"
           ]
          ],
          "zh": "直角對面的一邊是斜邊。斜邊的平方等於另外兩邊的平方和。",
          "en": "The side opposite the right angle is the hypotenuse. Its square equals the sum of the squares of the two legs.",
          "mathLines": [
           "AC^2=16^2+8^2=320"
          ]
         },
         {
          "rays": [
           [
            "A",
            "C",
            "accent"
           ]
          ],
          "final": true,
          "answer": "AC = 8√5 cm (D)",
          "zh": "把 $320$ 拆成完全平方數 $64$ 乘 $5$，便可簡化根式。選 D。",
          "en": "Split $320$ into the perfect square $64$ times $5$ to simplify the root. Choose D.",
          "mathLines": [
           "AC=\\sqrt{64\\times 5}=8\\sqrt{5}\\text{ cm}"
          ]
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
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"130.0\" r=\"82.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"130.0\" y1=\"48.0\" x2=\"64.5\" y2=\"179.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"48.0\" x2=\"195.5\" y2=\"179.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"64.5\" y1=\"179.3\" x2=\"195.5\" y2=\"179.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"48.0\" x2=\"130.0\" y2=\"179.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"130.0\" x2=\"64.5\" y2=\"179.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"130.0\" x2=\"195.5\" y2=\"179.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"97.3\" y1=\"174.8\" x2=\"97.3\" y2=\"183.8\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><line x1=\"162.7\" y1=\"174.8\" x2=\"162.7\" y2=\"183.8\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><circle cx=\"130.0\" cy=\"130.0\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"119.0\" y=\"124.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"130.0\" cy=\"48.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"130.0\" y=\"39.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"64.5\" cy=\"179.3\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"54.1\" y=\"191.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"195.5\" cy=\"179.3\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"205.9\" y=\"191.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"130.0\" cy=\"179.3\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"130.0\" y=\"193.3\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">M</text><text x=\"112.0\" y=\"160.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#24578a\" font-weight=\"600\">6 cm</text><text x=\"176.0\" y=\"147.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#24578a\" font-weight=\"600\">10 cm</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex1-m15",
      "type": "mc",
      "topic": "ex01",
      "unit": 14,
      "subtopic": "circle-properties",
      "difficulty": 3,
      "code": "EX1-Q15",
      "source": "S5 Term 1 Exam Practice 1 · Basic Properties of Circles",
      "stem": {
       "text": "In the figure, $ABCDE$ is a circle. $AC$ and $BE$ are diameters of the circle. Let $P$ be the point of intersection of $AC$ and $BD$. If $\\angle ABE = 42^\\circ$ and $\\angle DBE = 20^\\circ$, then $\\angle APD =$",
       "en": "In the figure, $ABCDE$ is a circle. $AC$ and $BE$ are diameters of the circle. Let $P$ be the point of intersection of $AC$ and $BD$. If $\\angle ABE = 42^\\circ$ and $\\angle DBE = 20^\\circ$, then $\\angle APD =$",
       "zh": "圖中 $ABCDE$ 為一圓。$AC$ 及 $BE$ 均為該圓的直徑。設 $P$ 為 $AC$ 與 $BD$ 的交點。若 $\\angle ABE = 42^\\circ$ 及 $\\angle DBE = 20^\\circ$，則 $\\angle APD =$"
      },
      "options": {
       "A": "$96^\\circ$.",
       "B": "$104^\\circ$.",
       "C": "$112^\\circ$.",
       "D": "$124^\\circ$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 找出相等的半徑",
          "en": "Step 1 · Use equal radii"
         },
         "math": "OA=OB",
         "zh": "兩條直徑在圓心 $O$ 相交。連到 $A$ 和 $B$ 的兩段都是半徑。",
         "en": "The diameters meet at the centre $O$. The segments from $O$ to $A$ and $B$ are radii."
        },
        {
         "title": {
          "zh": "第 2 步 · 找等腰三角形的底角",
          "en": "Step 2 · Find equal base angles"
         },
         "math": "\\angle OAB=\\angle ABO=42^\\circ",
         "zh": "$O$ 在 $BE$ 上，$B$ 處的底角是已知的 $42^\\circ$。等腰三角形的兩底角相等。",
         "en": "Since $O$ lies on $BE$, the base angle at $B$ is the given $42^\\circ$. Both base angles are equal."
        },
        {
         "title": {
          "zh": "第 3 步 · 對照同一段弧",
          "en": "Step 3 · Identify the common arc"
         },
         "math": "\\angle BAP=\\angle OAB=42^\\circ",
         "zh": "$A,O,P$ 在同一直線，從 $A$ 望向 $P$ 就是望向 $O$ 的方向。",
         "en": "Points $A,O,P$ are collinear. Rays $AP$ and $AO$ point in the same direction."
        },
        {
         "title": {
          "zh": "第 4 步 · 合併相鄰的角",
          "en": "Step 4 · Add adjacent angles"
         },
         "math": "\\angle ABP=42^\\circ+20^\\circ=62^\\circ",
         "zh": "沿 $BE$ 把 $B$ 處的兩個小角合併，因為 $P$ 在 $BD$ 上。",
         "en": "Add the angles on either side of $BE$ at $B$, since $P$ lies on $BD$."
        },
        {
         "title": {
          "zh": "第 5 步 · 找三角形的外角",
          "en": "Step 5 · Use an exterior angle"
         },
         "math": "\\angle APD=\\angle BAP+\\angle ABP\n=42^\\circ+62^\\circ=104^\\circ",
         "zh": "$BP$ 延長至 $D$，所求角是 $\\triangle ABP$ 的外角，等於兩個內對角之和。選 B。",
         "en": "Extend $BP$ to $D$. The exterior angle of $\\triangle ABP$ equals the sum of the two opposite interior angles. Choose B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$96^\\circ=180^\\circ-2(42^\\circ)$ 是圓心角 $\\angle AOB$。$P$ 是 $AC$ 與 $BD$ 的交點。",
         "en": "The angle $96^\\circ=180^\\circ-2(42^\\circ)$ is $\\angle AOB$. Point $P$ is where $AC$ meets $BD$."
        },
        {
         "opt": "C",
         "zh": "若外角為 $112^\\circ$，則 $\\angle ABD$ 要有 $70^\\circ$，與 $42^\\circ+20^\\circ$ 不符。",
         "en": "An exterior angle of $112^\\circ$ requires $\\angle ABD=70^\\circ$, contradicting $42^\\circ+20^\\circ$."
        },
        {
         "opt": "D",
         "zh": "$124^\\circ=2(62^\\circ)$ 把兩個內對角都當成 $62^\\circ$，但 A 處只有 $42^\\circ$。",
         "en": "Doubling $62^\\circ$ gives $124^\\circ$, but the remote interior angle at A is only $42^\\circ$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "先算內角 $\\angle APB=180^\\circ-42^\\circ-62^\\circ=76^\\circ$。鄰角為 $104^\\circ$。",
         "en": "The interior angle $\\angle APB=180^\\circ-42^\\circ-62^\\circ=76^\\circ$. Its supplement is $104^\\circ$."
        }
       ],
       "tip": {
        "zh": "兩條直徑的交點必然是圓心 $O$，立刻得到半徑相等的等腰三角形。",
        "en": "Two diameters always intersect at the centre, giving isosceles triangles from equal radii."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true,
          "hidden": true
         },
         "B": {
          "at": 356.173713
         },
         "E": {
          "at": 176.173713
         },
         "A": {
          "at": 92.173713
         },
         "C": {
          "at": 272.173713
         },
         "D": {
          "at": 216.173713
         },
         "P": {
          "at": 272.173713,
          "r": 0.352491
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
          "E"
         ],
         [
          "E",
          "A"
         ],
         [
          "A",
          "C"
         ],
         [
          "B",
          "E"
         ],
         [
          "B",
          "D"
         ]
        ],
        "intro": {
         "zh": "$AC$ 與 $BE$ 均為圓的直徑且相交於圓心；已知 $\\angle ABE = 42^\\circ$ 及 $\\angle DBE = 20^\\circ$，求 $\\angle APD$。",
         "en": "$AC$ and $BE$ are diameters of the circle; given $\\angle ABE = 42^\\circ$ and $\\angle DBE = 20^\\circ$, find $\\angle APD$."
        },
        "givens": {
         "arcs": [
          [
           "B",
           "A",
           "E",
           "42°",
           "given",
           30
          ],
          [
           "B",
           "E",
           "D",
           "20°",
           "given",
           42
          ]
         ]
        },
        "goal": [
         [
          "P",
          "A",
          "D",
          "?",
          "goal",
          26
         ]
        ],
        "steps": [
         {
          "ref": "(radii of the same circle)",
          "show": [
           "O"
          ],
          "radii": [
           "A",
           "B"
          ],
          "zh": "兩條直徑在圓心 $O$ 相交。連到 $A$ 和 $B$ 的兩段都是半徑。",
          "en": "The diameters meet at the centre $O$. The segments from $O$ to $A$ and $B$ are radii.",
          "mathLines": [
           "OA=OB"
          ]
         },
         {
          "ref": "(base angles of an isosceles triangle)",
          "polygons": [
           [
            "O",
            "A",
            "B"
           ]
          ],
          "zh": "$O$ 在 $BE$ 上，$B$ 處的底角是已知的 $42^\\circ$。等腰三角形的兩底角相等。",
          "en": "Since $O$ lies on $BE$, the base angle at $B$ is the given $42^\\circ$. Both base angles are equal.",
          "mathLines": [
           "\\angle OAB=\\angle ABO=42^\\circ"
          ]
         },
         {
          "arcs": [
           [
            "A",
            "B",
            "P",
            "42°",
            "claim",
            28
           ]
          ],
          "zh": "$A,O,P$ 在同一直線，從 $A$ 望向 $P$ 就是望向 $O$ 的方向。",
          "en": "Points $A,O,P$ are collinear. Rays $AP$ and $AO$ point in the same direction.",
          "mathLines": [
           "\\angle BAP=\\angle OAB=42^\\circ"
          ]
         },
         {
          "rays": [
           [
            "B",
            "A",
            "accent"
           ],
           [
            "B",
            "E",
            "accent"
           ],
           [
            "B",
            "D",
            "accent"
           ]
          ],
          "zh": "沿 $BE$ 把 $B$ 處的兩個小角合併，因為 $P$ 在 $BD$ 上。",
          "en": "Add the angles on either side of $BE$ at $B$, since $P$ lies on $BD$.",
          "mathLines": [
           "\\angle ABP=42^\\circ+20^\\circ=62^\\circ"
          ]
         },
         {
          "ref": "(exterior angle of a triangle)",
          "polygons": [
           [
            "A",
            "B",
            "P"
           ]
          ],
          "arcs": [
           [
            "P",
            "A",
            "D",
            "104°",
            "claim",
            26
           ]
          ],
          "final": true,
          "answer": "∠APD = 104° (B)",
          "zh": "$BP$ 延長至 $D$，所求角是 $\\triangle ABP$ 的外角，等於兩個內對角之和。選 B。",
          "en": "Extend $BP$ to $D$. The exterior angle of $\\triangle ABP$ equals the sum of the two opposite interior angles. Choose B.",
          "mathLines": [
           "\\angle APD=\\angle BAP+\\angle ABP",
           "=42^\\circ+62^\\circ=104^\\circ"
          ]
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
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"130.0\" r=\"82.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"127.1\" y1=\"48.0\" x2=\"211.8\" y2=\"135.7\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"127.1\" y1=\"48.0\" x2=\"132.9\" y2=\"212.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"211.8\" y1=\"135.7\" x2=\"48.2\" y2=\"124.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"211.8\" y1=\"135.7\" x2=\"63.7\" y2=\"178.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 115.6,163.3 A 16.0,16.0 0 0 1 130.5,142.9\"/><circle cx=\"127.1\" cy=\"48.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"126.7\" y=\"39.1\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"211.8\" cy=\"135.7\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"224.8\" y=\"140.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"132.9\" cy=\"212.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"133.3\" y=\"228.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"63.7\" cy=\"178.2\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"53.1\" y=\"189.8\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"48.2\" cy=\"124.3\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"35.2\" y=\"127.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text><circle cx=\"131.0\" cy=\"158.9\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"141.0\" y=\"170.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text></svg>",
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
      "id": "ex1-m16",
      "type": "mc",
      "topic": "ex01",
      "unit": 14,
      "subtopic": "circle-properties",
      "difficulty": 2,
      "code": "EX1-Q16",
      "source": "S5 Term 1 Exam Practice 1 · Basic Properties of Circles",
      "stem": {
       "text": "In the figure, $PR$ is a diameter of the circle $PQRS$. $PR$ and $QS$ intersect at the point $T$. If $\\angle PSQ = 38^\\circ$ and $\\angle PTQ = 72^\\circ$, then $\\angle PQS =$",
       "en": "In the figure, $PR$ is a diameter of the circle $PQRS$. $PR$ and $QS$ intersect at the point $T$. If $\\angle PSQ = 38^\\circ$ and $\\angle PTQ = 72^\\circ$, then $\\angle PQS =$",
       "zh": "圖中 $PR$ 為圓 $PQRS$ 的直徑。$PR$ 與 $QS$ 相交於點 $T$。若 $\\angle PSQ = 38^\\circ$ 及 $\\angle PTQ = 72^\\circ$，則 $\\angle PQS =$"
      },
      "options": {
       "A": "$56^\\circ$.",
       "B": "$38^\\circ$.",
       "C": "$34^\\circ$.",
       "D": "$52^\\circ$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 找同弓形內的角",
          "en": "Step 1 · Match angles in the same segment"
         },
         "math": "\\angle PRQ=\\angle PSQ=38^\\circ",
         "zh": "兩角都對着弦 $PQ$，頂點 $R$ 和 $S$ 在弦的同一側，所以兩角相等。",
         "en": "Both angles stand on chord $PQ$. The vertices $R$ and $S$ are on the same side, so the angles are equal."
        },
        {
         "title": {
          "zh": "第 2 步 · 找三角形的外角",
          "en": "Step 2 · Use an exterior angle"
         },
         "math": "\\angle PTQ=\\angle PRQ+\\angle RQS",
         "zh": "在 $\\triangle QTR$，$RT$ 延長至 $P$。外角 $72^\\circ$ 等於 $R$ 和 $Q$ 兩個內對角之和。",
         "en": "In $\\triangle QTR$, extend $RT$ to $P$. The exterior angle of $72^\\circ$ equals the sum of the angles at $R$ and $Q$."
        },
        {
         "title": {
          "zh": "第 3 步 · 求差",
          "en": "Step 3 · Find the difference"
         },
         "math": "\\angle RQS=72^\\circ-38^\\circ=34^\\circ",
         "zh": "從外角減去已知的內對角，就得到另一個內對角。",
         "en": "Subtract the known opposite interior angle from the exterior angle to get the other one."
        },
        {
         "title": {
          "zh": "第 4 步 · 找半圓內的直角",
          "en": "Step 4 · Find the angle in a semicircle"
         },
         "math": "\\angle PQR=90^\\circ",
         "zh": "直徑 $PR$ 的兩端連到圓周上的 $Q$，半圓內的圓周角是直角。",
         "en": "Join the ends of diameter $PR$ to $Q$ on the circle. An angle in a semicircle is a right angle."
        },
        {
         "title": {
          "zh": "第 5 步 · 扣去已知部分",
          "en": "Step 5 · Subtract the known part"
         },
         "math": "\\angle PQS=90^\\circ-34^\\circ=56^\\circ",
         "zh": "在 $Q$ 處，從整個大角減去已知的小角，餘下就是 $\\angle PQS$。選 A。",
         "en": "At $Q$, subtract the known smaller angle from the whole angle. The part left is $\\angle PQS$. Choose A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "$38^\\circ$ 對弦 $PQ$，所求 $\\angle PQS$ 對弦 $PS$。",
         "en": "The given $38^\\circ$ subtends $PQ$, whereas $\\angle PQS$ subtends $PS$."
        },
        {
         "opt": "C",
         "zh": "算出 $\\angle RQS=34^\\circ$ 後未用 $90^\\circ$ 相減。",
         "en": "Stopped at $\\angle RQS=34^\\circ$ instead of subtracting from $90^\\circ$."
        },
        {
         "opt": "D",
         "zh": "誤以 $90^\\circ - 38^\\circ = 52^\\circ$ 作答。",
         "en": "Subtracted $38^\\circ$ from $90^\\circ$ directly."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "在 $\\triangle PQT$ 中，$52^\\circ+72^\\circ+56^\\circ=180^\\circ$，其中 $52^\\circ=90^\\circ-38^\\circ$。",
         "en": "In $\\triangle PQT$, $52^\\circ+72^\\circ+56^\\circ=180^\\circ$, where $52^\\circ=90^\\circ-38^\\circ$."
        }
       ],
       "tip": {
        "zh": "看到「直徑」先標出 $90^\\circ$，再把所求角拆成 $90^\\circ - \\angle RQS$。",
        "en": "Mark the $90^\\circ$ angle subtended by the diameter first, then subtract $\\angle RQS$."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true,
          "hidden": true
         },
         "P": {
          "at": 229.940745
         },
         "R": {
          "at": 49.940745
         },
         "Q": {
          "at": 153.940745
         },
         "S": {
          "at": 341.940745
         },
         "T": {
          "at": 49.940745,
          "r": 0.073346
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
         ],
         [
          "Q",
          "S"
         ]
        ],
        "intro": {
         "zh": "$PR$ 為圓的直徑，$\\angle PSQ = 38^\\circ$ 及 $\\angle PTQ = 72^\\circ$，求 $\\angle PQS$。",
         "en": "$PR$ is a diameter with $\\angle PSQ = 38^\\circ$ and $\\angle PTQ = 72^\\circ$. Find $\\angle PQS$."
        },
        "givens": {
         "arcs": [
          [
           "S",
           "P",
           "Q",
           "38°",
           "given",
           30
          ],
          [
           "T",
           "P",
           "Q",
           "72°",
           "given",
           22
          ]
         ]
        },
        "goal": [
         [
          "Q",
          "P",
          "S",
          "?",
          "goal",
          28
         ]
        ],
        "steps": [
         {
          "ref": "(angles in the same segment)",
          "arcs": [
           [
            "R",
            "P",
            "Q",
            "38°",
            "accent",
            30
           ]
          ],
          "zh": "兩角都對着弦 $PQ$，頂點 $R$ 和 $S$ 在弦的同一側，所以兩角相等。",
          "en": "Both angles stand on chord $PQ$. The vertices $R$ and $S$ are on the same side, so the angles are equal.",
          "mathLines": [
           "\\angle PRQ=\\angle PSQ=38^\\circ"
          ]
         },
         {
          "ref": "(exterior angle of a triangle)",
          "polygons": [
           [
            "Q",
            "T",
            "R"
           ]
          ],
          "zh": "在 $\\triangle QTR$，$RT$ 延長至 $P$。外角 $72^\\circ$ 等於 $R$ 和 $Q$ 兩個內對角之和。",
          "en": "In $\\triangle QTR$, extend $RT$ to $P$. The exterior angle of $72^\\circ$ equals the sum of the angles at $R$ and $Q$.",
          "mathLines": [
           "\\angle PTQ=\\angle PRQ+\\angle RQS"
          ]
         },
         {
          "polygons": [
           [
            "Q",
            "T",
            "R"
           ]
          ],
          "arcs": [
           [
            "Q",
            "S",
            "R",
            "34°",
            "accent",
            34
           ]
          ],
          "zh": "從外角減去已知的內對角，就得到另一個內對角。",
          "en": "Subtract the known opposite interior angle from the exterior angle to get the other one.",
          "mathLines": [
           "\\angle RQS=72^\\circ-38^\\circ=34^\\circ"
          ]
         },
         {
          "ref": "(angle in a semicircle)",
          "polygons": [
           [
            "P",
            "Q",
            "R"
           ]
          ],
          "arcs": [
           [
            "Q",
            "P",
            "R",
            "90°",
            "claim",
            16
           ]
          ],
          "zh": "直徑 $PR$ 的兩端連到圓周上的 $Q$，半圓內的圓周角是直角。",
          "en": "Join the ends of diameter $PR$ to $Q$ on the circle. An angle in a semicircle is a right angle.",
          "mathLines": [
           "\\angle PQR=90^\\circ"
          ]
         },
         {
          "arcs": [
           [
            "Q",
            "P",
            "S",
            "56°",
            "claim",
            28
           ]
          ],
          "final": true,
          "answer": "∠PQS = 56° (A)",
          "zh": "在 $Q$ 處，從整個大角減去已知的小角，餘下就是 $\\angle PQS$。選 A。",
          "en": "At $Q$, subtract the known smaller angle from the whole angle. The part left is $\\angle PQS$. Choose A.",
          "mathLines": [
           "\\angle PQS=90^\\circ-34^\\circ=56^\\circ"
          ]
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
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"130.0\" r=\"82.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"77.3\" y1=\"192.8\" x2=\"56.3\" y2=\"94.1\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"56.3\" y1=\"94.1\" x2=\"182.7\" y2=\"67.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"182.7\" y1=\"67.2\" x2=\"208.0\" y2=\"155.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"77.3\" y1=\"192.8\" x2=\"208.0\" y2=\"155.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"77.3\" y1=\"192.8\" x2=\"182.7\" y2=\"67.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"56.3\" y1=\"94.1\" x2=\"208.0\" y2=\"155.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 190.7,160.3 A 18.0,18.0 0 0 1 191.3,148.6\"/><text x=\"178.0\" y=\"157.8\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">38°</text><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 124.9,136.1 A 14.0,14.0 0 0 1 120.9,120.1\"/><text x=\"109.6\" y=\"135.4\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">72°</text><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 71.1,100.0 A 16.0,16.0 0 0 1 59.6,109.7\"/><circle cx=\"77.3\" cy=\"192.8\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"68.9\" y=\"206.8\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text><circle cx=\"56.3\" cy=\"94.1\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"44.6\" y=\"92.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">Q</text><circle cx=\"182.7\" cy=\"67.2\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"191.1\" y=\"61.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">R</text><circle cx=\"208.0\" cy=\"155.3\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"220.4\" y=\"163.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">S</text><circle cx=\"133.9\" cy=\"125.4\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"139.9\" y=\"139.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">T</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex1-m17",
      "type": "mc",
      "topic": "ex01",
      "unit": 14,
      "subtopic": "circle-properties",
      "difficulty": 2,
      "code": "EX1-Q17",
      "source": "S5 Term 1 Exam Practice 1 · Basic Properties of Circles",
      "stem": {
       "text": "In the figure, $AD$ is a diameter of the circle $ABCDE$. If $\\angle BAD = 52^\\circ$ and $BC = CD$, then $\\angle AEC =$",
       "en": "In the figure, $AD$ is a diameter of the circle $ABCDE$. If $\\angle BAD = 52^\\circ$ and $BC = CD$, then $\\angle AEC =$",
       "zh": "圖中 $AD$ 為圓 $ABCDE$ 的直徑。若 $\\angle BAD = 52^\\circ$ 及 $BC = CD$，則 $\\angle AEC =$"
      },
      "options": {
       "A": "$38^\\circ$.",
       "B": "$52^\\circ$.",
       "C": "$64^\\circ$.",
       "D": "$76^\\circ$."
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 連接 $AC$，找出兩個小角",
          "en": "Step 1 · Join $AC$ to make two smaller angles"
         },
         "math": "\\angle BAC+\\angle CAD=52^\\circ",
         "zh": "要求 $\\angle AEC$，先看它的兩邊通往哪兩點。連接這兩點 $A$、$C$，就把 $\\angle BAD$ 分成 $\\angle BAC$ 和 $\\angle CAD$。",
         "en": "Follow the arms of $\\angle AEC$ to $A$ and $C$. Join these two points. Now $AC$ splits $\\angle BAD$ into $\\angle BAC$ and $\\angle CAD$."
        },
        {
         "title": {
          "zh": "第 2 步 · 看刻痕，找出相等的角",
          "en": "Step 2 · Match the tick marks to the angles"
         },
         "math": "\\angle BAC=\\angle CAD",
         "zh": "從 $A$ 看，弦 $BC$ 所對的是 $\\angle BAC$，弦 $CD$ 所對的是 $\\angle CAD$。兩條弦有相同刻痕，表示它們等長，所以這兩個圓周角相等。",
         "en": "At $A$, chord $BC$ gives $\\angle BAC$ and chord $CD$ gives $\\angle CAD$. The matching ticks mean the chords are equal, so the two angles are equal."
        },
        {
         "title": {
          "zh": "第 3 步 · 把 $52^\\circ$ 平分",
          "en": "Step 3 · Halve the $52^\\circ$ angle"
         },
         "math": "\\angle CAD=52^\\circ\\div 2=26^\\circ",
         "zh": "兩個小角相等，合起來是 $52^\\circ$，所以每個佔一半。接下來要用的是靠近直徑 $AD$ 的 $\\angle CAD$。",
         "en": "The two equal angles add up to $52^\\circ$, so each is half of $52^\\circ$. We need $\\angle CAD$, the one next to the diameter $AD$."
        },
        {
         "title": {
          "zh": "第 4 步 · 找直徑所對的角",
          "en": "Step 4 · Find the angle opposite the diameter"
         },
         "math": "\\angle ACD=90^\\circ",
         "zh": "直徑 $AD$ 的兩端是 $A$ 和 $D$。沿 $CA$ 和 $CD$ 看，兩線在圓周上的 $C$ 相交。半圓內的圓周角是直角，所以直角在 $C$。",
         "en": "Trace $CA$ and $CD$ from $C$ to the ends of the diameter $AD$. Since $C$ lies on the circle, the angle at $C$ is an angle in a semicircle. It is a right angle."
        },
        {
         "title": {
          "zh": "第 5 步 · 先求另外兩角的和",
          "en": "Step 5 · Find the sum of the other two angles"
         },
         "math": "180^\\circ-90^\\circ=90^\\circ\n\\angle CAD+\\angle ADC=90^\\circ",
         "zh": "只看 $\\triangle ACD$。三個內角的和是 $180^\\circ$。扣去 $C$ 處的直角，餘下的就是 $A$ 和 $D$ 兩角的和。",
         "en": "Focus on $\\triangle ACD$. Its angles add up to $180^\\circ$. Subtract the right angle at $C$ to find how much is left for $A$ and $D$ together."
        },
        {
         "title": {
          "zh": "第 6 步 · 扣去 $A$ 處的小角",
          "en": "Step 6 · Subtract the small angle at $A$"
         },
         "math": "\\angle ADC=90^\\circ-26^\\circ=64^\\circ",
         "zh": "在 $\\triangle ACD$ 內，$A$ 處的角只佔 $26^\\circ$。從兩角的和 $90^\\circ$ 減去它，便得到 $D$ 處的角。",
         "en": "Only the $26^\\circ$ angle at $A$ lies inside $\\triangle ACD$. Subtract it from the $90^\\circ$ shared by the two angles to find the angle at $D$."
        },
        {
         "title": {
          "zh": "第 7 步 · 沿同一條弦 $AC$ 找答案",
          "en": "Step 7 · Find the angle at $E$ using chord $AC$"
         },
         "math": "\\angle AEC=\\angle ADC=64^\\circ",
         "zh": "從 $D$ 和 $E$ 分別望向 $A$ 和 $C$。兩角都對着弦 $AC$，而且 $D$ 和 $E$ 在弦的同一側。同弓形內的圓周角相等，所以選 C。",
         "en": "Look from $D$ and then from $E$ towards $A$ and $C$. Both angles stand on chord $AC$, with $D$ and $E$ on the same side of it. Angles in the same segment are equal. Choose C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "算出 $90^\\circ-52^\\circ=38^\\circ$？沿着三角形的邊看，$\\angle BAC$ 在三角形外，只應減去 $\\angle CAD=26^\\circ$。",
         "en": "Did you get $90^\\circ-52^\\circ=38^\\circ$? Trace the triangle. $\\angle BAC$ is outside it, so subtract only $\\angle CAD=26^\\circ$."
        },
        {
         "opt": "B",
         "zh": "$\\angle BAD$ 的兩邊通往 $B$、$D$，$\\angle AEC$ 的兩邊通往 $A$、$C$。所對的弦不同，不能直接照抄 $52^\\circ$。",
         "en": "The arms of $\\angle BAD$ end at $B$ and $D$. Those of $\\angle AEC$ end at $A$ and $C$. They stand on different chords, so we cannot simply copy $52^\\circ$."
        },
        {
         "opt": "D",
         "zh": "若取 $76^\\circ$，另一銳角只有 $14^\\circ$，加倍也得不到 $52^\\circ$。",
         "en": "With $76^\\circ$ the other acute angle is $14^\\circ$. Doubling it fails to give $52^\\circ$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "由 $64^\\circ$ 倒推，另一銳角是 $90^\\circ-64^\\circ=26^\\circ$。兩個小角合共 $26^\\circ+26^\\circ=52^\\circ$，符合題意。",
         "en": "Work backwards from $64^\\circ$. The other acute angle is $90^\\circ-64^\\circ=26^\\circ$. The two equal angles give $26^\\circ+26^\\circ=52^\\circ$, as required."
        }
       ],
       "tip": {
        "zh": "找同弓形內的角時，先看兩邊通往哪兩點，再看兩個頂點是否在該弦的同一側。",
        "en": "To spot angles in the same segment, match the two endpoints, then check that both vertices are on the same side of the chord."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true,
          "hidden": true
         },
         "A": {
          "at": 179.999127
         },
         "D": {
          "at": 359.999127
         },
         "B": {
          "at": 103.999127
         },
         "C": {
          "at": 51.999127
         },
         "E": {
          "at": 264.999127
         }
        },
        "segments": [
         [
          "A",
          "D"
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
          "D"
         ],
         [
          "D",
          "E"
         ],
         [
          "A",
          "E"
         ],
         [
          "E",
          "C"
         ]
        ],
        "intro": {
         "zh": "$AD$ 為圓的直徑，$\\angle BAD = 52^\\circ$ 且弦 $BC = CD$，求 $\\angle AEC$。",
         "en": "$AD$ is a diameter, $\\angle BAD = 52^\\circ$ and $BC = CD$. Find $\\angle AEC$."
        },
        "givens": {
         "ticks": [
          [
           "B",
           "C",
           1
          ],
          [
           "C",
           "D",
           1
          ]
         ],
         "arcs": [
          [
           "A",
           "B",
           "D",
           "52°",
           "given",
           23
          ]
         ]
        },
        "goal": [
         [
          "E",
          "A",
          "C",
          "?",
          "goal",
          28
         ]
        ],
        "steps": [
         {
          "zh": "沿着 $\\angle AEC$ 的兩邊找到 $A$ 和 $C$。連接 $AC$，看看 $52^\\circ$ 分成了哪兩個角。",
          "en": "Follow the arms of $\\angle AEC$ to $A$ and $C$. Join $AC$. Which two angles now make up the $52^\\circ$ angle?",
          "mathLines": [
           "\\angle BAC+\\angle CAD=52^\\circ"
          ],
          "ref": "",
          "lines": [
           [
            "A",
            "C",
            "claim"
           ]
          ]
         },
         {
          "zh": "看相同的刻痕。弦 $BC$ 和 $CD$ 等長，在 $A$ 所對的兩個小角也相等。",
          "en": "Look at the matching ticks. Chords $BC$ and $CD$ are equal, so they give equal angles at $A$.",
          "mathLines": [
           "\\angle BAC=\\angle CAD"
          ],
          "ref": "(equal chords, equal angles)",
          "rays": [
           [
            "B",
            "C",
            "accent"
           ],
           [
            "C",
            "D",
            "accent"
           ]
          ],
          "arcs": [
           [
            "A",
            "B",
            "C",
            "",
            "claim",
            57
           ],
           [
            "A",
            "C",
            "D",
            "",
            "claim",
            57
           ]
          ],
          "noRays": true
         },
         {
          "zh": "兩個相等的小角合共 $52^\\circ$。每個佔一半。下一步看靠近 $AD$ 的小角。",
          "en": "The two equal angles add up to $52^\\circ$. Halve it to find the angle next to $AD$.",
          "mathLines": [
           "\\angle CAD=52^\\circ\\div 2=26^\\circ"
          ],
          "ref": "",
          "arcs": [
           [
            "A",
            "B",
            "C",
            "26°",
            "claim",
            57
           ],
           [
            "A",
            "C",
            "D",
            "26°",
            "claim",
            57
           ]
          ]
         },
         {
          "zh": "找出直徑 $AD$ 的兩端。從 $A$ 和 $D$ 連到圓周上的 $C$，在 $C$ 形成直角。",
          "en": "Start at the ends of diameter $AD$. The lines from $A$ and $D$ meet at $C$ on the circle, forming a right angle.",
          "mathLines": [
           "\\angle ACD=90^\\circ"
          ],
          "ref": "(angle in a semicircle)",
          "rays": [
           [
            "A",
            "D",
            "claim"
           ]
          ],
          "arcs": [
           [
            "C",
            "A",
            "D",
            "90°",
            "accent",
            16
           ]
          ]
         },
         {
          "zh": "只看有底色的 $\\triangle ACD$。三個內角合共 $180^\\circ$，扣去 $C$ 處的直角，餘下兩角合共多少度？",
          "en": "Look at the shaded triangle $ACD$. Its angles add up to $180^\\circ$. After removing the right angle at $C$, how much is left for $A$ and $D$ together?",
          "mathLines": [
           "180^\\circ-90^\\circ=90^\\circ",
           "\\angle CAD+\\angle ADC=90^\\circ"
          ],
          "ref": "(angle sum of a triangle)",
          "polygons": [
           [
            "A",
            "C",
            "D"
           ]
          ],
          "arcs": [
           [
            "D",
            "A",
            "C",
            "",
            "accent",
            30
           ]
          ]
         },
         {
          "zh": "有底色的三角形只包含 $A$ 處其中一個小角。從 $90^\\circ$ 減去這個 $26^\\circ$，就得到 $D$ 處的角。",
          "en": "Only one of the two small angles at $A$ is inside the shaded triangle. Subtract that $26^\\circ$ from $90^\\circ$ to find the angle at $D$.",
          "mathLines": [
           "\\angle ADC=90^\\circ-26^\\circ=64^\\circ"
          ],
          "ref": "",
          "polygons": [
           [
            "A",
            "C",
            "D"
           ]
          ],
          "arcs": [
           [
            "D",
            "A",
            "C",
            "64°",
            "accent",
            30
           ]
          ]
         },
         {
          "zh": "從 $D$ 和 $E$ 望向同一條弦 $AC$。兩點都在弦的同一側，所以這兩個圓周角相等。",
          "en": "Look from $D$ and $E$ towards the same chord $AC$. Both points are on the same side of the chord, so the two angles are equal.",
          "mathLines": [
           "\\angle AEC=\\angle ADC=64^\\circ"
          ],
          "ref": "(angles in the same segment)",
          "rays": [
           [
            "A",
            "C",
            "claim"
           ],
           [
            "D",
            "A",
            "accent"
           ],
           [
            "D",
            "C",
            "accent"
           ]
          ],
          "arcs": [
           [
            "E",
            "A",
            "C",
            "64°",
            "claim",
            28
           ]
          ],
          "final": true,
          "answer": "∠AEC = 64° (C)"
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
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"130.0\" r=\"82.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"48.0\" y1=\"130.0\" x2=\"110.2\" y2=\"50.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"110.2\" y1=\"50.4\" x2=\"180.5\" y2=\"65.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"180.5\" y1=\"65.4\" x2=\"212.0\" y2=\"130.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"212.0\" y1=\"130.0\" x2=\"122.9\" y2=\"211.7\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"122.9\" y1=\"211.7\" x2=\"48.0\" y2=\"130.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"48.0\" y1=\"130.0\" x2=\"212.0\" y2=\"130.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"122.9\" y1=\"211.7\" x2=\"180.5\" y2=\"65.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 59.1,115.8 A 18.0,18.0 0 0 1 66.0,130.0\"/><text x=\"75.0\" y=\"120.8\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">52°</text><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 112.0,199.9 A 16.0,16.0 0 0 1 128.7,196.8\"/><line x1=\"146.3\" y1=\"53.5\" x2=\"144.4\" y2=\"62.3\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><line x1=\"200.3\" y1=\"95.7\" x2=\"192.2\" y2=\"99.7\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><circle cx=\"48.0\" cy=\"130.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"35.0\" y=\"134.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"110.2\" cy=\"50.4\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"107.0\" y=\"41.8\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"180.5\" cy=\"65.4\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"188.5\" y=\"59.1\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"212.0\" cy=\"130.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"225.0\" y=\"134.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"122.9\" cy=\"211.7\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"121.7\" y=\"228.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex1-m18",
      "type": "mc",
      "topic": "ex01",
      "unit": 11,
      "subtopic": "quadratic-inequalities",
      "difficulty": 2,
      "code": "EX1-Q18",
      "source": "S5 Term 1 Exam Practice 1 · Quadratic Inequalities",
      "stem": {
       "text": "Which of the following inequalities has its solutions represented by the number line shown?",
       "en": "Which of the following inequalities has its solutions represented by the number line shown?",
       "zh": "下列哪一個不等式的解由圖中的數線表示？"
      },
      "options": {
       "A": "$x^2+2x-8 \\le 0$",
       "B": "$x^2-2x-8 \\ge 0$",
       "C": "$x^2+2x-8 > 0$",
       "D": "$x^2+2x-8 \\ge 0$"
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 檢查端點",
          "en": "Step 1 · Check the endpoints"
         },
         "math": "x=-4,\\quad x=2",
         "zh": "先讀數線的兩個分界點。實心點代表包括端點。",
         "en": "Read the two boundary values. Filled dots include the endpoints."
        },
        {
         "title": {
          "zh": "第 2 步 · 找出範圍",
          "en": "Step 2 · Find the interval"
         },
         "math": "x \\le -4 \\text{ or } x \\ge 2",
         "zh": "箭嘴向外，取兩端以外的部分，兩段用「或」連接。",
         "en": "The arrows point outwards. Join the two outer intervals with “or”."
        },
        {
         "title": {
          "zh": "第 3 步 · 找出因式",
          "en": "Step 3 · Find the factors"
         },
         "math": "(x+4)(x-2)",
         "zh": "分界點 $r$ 令因式 $x-r$ 等於零，按兩點寫出乘積。",
         "en": "Each boundary value $r$ makes $x-r$ zero. Form the product of the two factors."
        },
        {
         "title": {
          "zh": "第 4 步 · 判斷正負",
          "en": "Step 4 · Check the signs"
         },
         "math": "(x+4)(x-2)\\ge 0",
         "zh": "外側兩因式同號，乘積為正，實心端點還要包括零。",
         "en": "Outside, the factors have the same sign. Include zero at the filled endpoints."
        },
        {
         "title": {
          "zh": "第 5 步 · 展開括號",
          "en": "Step 5 · Expand the brackets"
         },
         "math": "x^2-2x+4x-8\\ge 0\nx^2+2x-8\\ge 0",
         "zh": "逐項相乘，再合併中間兩個一次項。選 D。",
         "en": "Multiply term by term, then combine the two middle terms. Choose D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤將兩側延伸當成中間夾區間（$\\le 0$）。",
         "en": "Confused outer rays with the middle interval $\\le 0$."
        },
        {
         "opt": "B",
         "zh": "把兩根 $-4, 2$ 的中間項符號寫反。",
         "en": "Got the sign of the $x$ term wrong when expanding $(x+4)(x-2)$."
        },
        {
         "opt": "C",
         "zh": "實心點 $2$ 應包括在內，但 $0>0$ 不成立。",
         "en": "The filled endpoint $2$ belongs to the set, but $0>0$ fails there."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "試 $x=0$ 得 $-8$，不應入選。試 $x=2$ 得 $0$，應入選，故要用 $\\ge$。",
         "en": "At $0$ the value $-8$ must be excluded. At $2$ the value $0$ is included, so use $\\ge$."
        }
       ],
       "tip": {
        "zh": "二次項係數為正且有兩相異實根時，兩根之間為負、兩側為正，實心端點才包括等號。",
        "en": "With a positive leading coefficient and two distinct real roots, the sign is negative between the roots and positive outside. Filled endpoints include equality."
       }
      },
      "answer": "D",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><defs><marker id=\"ar-ex1q18\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"5.2\" markerHeight=\"5.2\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#221f1c\"/></marker></defs><line x1=\"22.0\" y1=\"152.0\" x2=\"238.0\" y2=\"152.0\" stroke=\"#221f1c\" stroke-width=\"1.5\" marker-start=\"url(#ar-ex1q18)\" marker-end=\"url(#ar-ex1q18)\"/><text x=\"248.0\" y=\"156.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"500\" font-style=\"italic\">x</text><line x1=\"146.0\" y1=\"148.0\" x2=\"146.0\" y2=\"156.0\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><text x=\"146.0\" y=\"170.0\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#6d655c\" font-weight=\"500\">0</text><line x1=\"82.0\" y1=\"148.0\" x2=\"82.0\" y2=\"156.0\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><line x1=\"82.0\" y1=\"152.0\" x2=\"82.0\" y2=\"108.0\" stroke=\"#24578a\" stroke-width=\"1.6\"/><text x=\"82.0\" y=\"170.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\">-4</text><line x1=\"178.0\" y1=\"148.0\" x2=\"178.0\" y2=\"156.0\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><line x1=\"178.0\" y1=\"152.0\" x2=\"178.0\" y2=\"108.0\" stroke=\"#24578a\" stroke-width=\"1.6\"/><text x=\"178.0\" y=\"170.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\">2</text><line x1=\"82.0\" y1=\"108.0\" x2=\"34.0\" y2=\"108.0\" stroke=\"#24578a\" stroke-width=\"2.2\" marker-end=\"url(#ar-ex1q18)\"/><line x1=\"178.0\" y1=\"108.0\" x2=\"226.0\" y2=\"108.0\" stroke=\"#24578a\" stroke-width=\"2.2\" marker-end=\"url(#ar-ex1q18)\"/><circle cx=\"82.0\" cy=\"108.0\" r=\"4.2\" fill=\"#24578a\" stroke=\"#24578a\" stroke-width=\"2\"/><circle cx=\"178.0\" cy=\"108.0\" r=\"4.2\" fill=\"#24578a\" stroke=\"#24578a\" stroke-width=\"2\"/></svg>",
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
      "id": "ex1-m19",
      "type": "mc",
      "topic": "ex01",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 2,
      "code": "EX1-Q19",
      "source": "S5 Term 1 Exam Practice 1 · Probability",
      "stem": {
       "text": "Two numbers are randomly drawn at the same time from six cards numbered $1, 2, 3, 4, 5$ and $6$ respectively. Find the probability that the product of the numbers drawn is not less than $10$.",
       "en": "Two numbers are randomly drawn at the same time from six cards numbered $1, 2, 3, 4, 5$ and $6$ respectively. Find the probability that the product of the numbers drawn is not less than $10$.",
       "zh": "同時從寫有數字 $1, 2, 3, 4, 5$ 及 $6$ 的六張卡中隨機抽出兩張。求所抽出兩個數字之積不少於 $10$ 的概率。"
      },
      "options": {
       "A": "$\\frac{8}{15}$",
       "B": "$\\frac{7}{15}$",
       "C": "$\\frac{2}{5}$",
       "D": "$\\frac{3}{5}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 找出所有可能",
          "en": "Step 1 · Count all outcomes"
         },
         "math": "C^6_2=\\frac{6\\times 5}{2}=15",
         "zh": "同時抽兩個，交換次序仍是同一對，所以要除以 $2$。",
         "en": "A simultaneous draw has no order. Divide by $2$ because reversing a pair gives the same draw."
        },
        {
         "title": {
          "zh": "第 2 步 · 分開情況",
          "en": "Step 2 · List the cases"
         },
         "math": "1\\times 6<10\n\\{2,5\\},\\{2,6\\}",
         "zh": "按較小的數分類。較小的數是 $1$ 時不可能，最小是 $2$ 時要配 $5$ 或 $6$。",
         "en": "Group by the smaller number. Even $6$ cannot work with $1$. With $2$, use $5$ or $6$."
        },
        {
         "title": {
          "zh": "第 3 步 · 點算符合條件的情況",
          "en": "Step 3 · Count favourable outcomes"
         },
         "math": "\\{3,4\\},\\{3,5\\},\\{3,6\\}\n\\{4,5\\},\\{4,6\\},\\{5,6\\}",
         "zh": "餘下最小的乘積是 $3\\times 4=12$，所以從 $3,4,5,6$ 任選兩張都可以。",
         "en": "The smallest remaining product is $3\\times 4=12$. Any two of $3,4,5,6$ work."
        },
        {
         "title": {
          "zh": "第 4 步 · 計算概率",
          "en": "Step 4 · Find the probability"
         },
         "math": "P=\\frac{2+6}{15}=\\frac{8}{15}",
         "zh": "把符合條件的配對數放在分子，全部等可能的配對數放在分母。選 A。",
         "en": "Put the number of successful pairs over the total number of equally likely pairs. Choose A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "誤當成嚴格大於 $10$（漏掉 $\\{2,5\\}$），或算成小於 $10$ 的補集。",
         "en": "Excluded $2\\times 5=10$, or computed the complement probability."
        },
        {
         "opt": "C",
         "zh": "只選 $3,4,5,6$ 中兩張有 $6$ 組，漏了 $\\{2,5\\},\\{2,6\\}$。",
         "en": "Choosing only from $3,4,5,6$ gives six pairs and misses $\\{2,5\\},\\{2,6\\}$."
        },
        {
         "opt": "D",
         "zh": "九組會多算一組。較小數為 $2$ 時，$2(4)=8$ 仍未達標。",
         "en": "Nine pairs include an extra case. For a smaller card of $2$, even $2(4)=8$ falls short."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "反數積小於 $10$ 的配對。含 $1$ 有五組，另有 $\\{2,3\\},\\{2,4\\}$，餘 $15-7=8$ 組。",
         "en": "Five pairs contain $1$. Only $\\{2,3\\},\\{2,4\\}$ also give products below $10$, leaving $15-7=8$."
        }
       ],
       "tip": {
        "zh": "「不少於 $10$」包含剛好等於 $10$（如 $2\\times 5=10$），按序枚舉最不易漏。",
        "en": "'Not less than 10' includes $10$ itself (such as $2\\times 5$); list pairs in ascending order to avoid missing any."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "ex1-m20",
      "type": "mc",
      "topic": "ex01",
      "unit": 16,
      "subtopic": "counting",
      "difficulty": 1,
      "code": "EX1-Q20",
      "source": "S5 Term 1 Exam Practice 1 · Counting",
      "stem": {
       "text": "A quiz has $6$ true-false questions and $8$ multiple-choice questions with $5$ options each. In how many ways can the quiz be answered by wild guessing?",
       "en": "A quiz has $6$ true-false questions and $8$ multiple-choice questions with $5$ options each. In how many ways can the quiz be answered by wild guessing?",
       "zh": "一個測驗有 $6$ 道是非題和 $8$ 道各有 $5$ 個選項的多項選擇題。若全卷亂猜作答，共有多少種不同的填寫方式？"
      },
      "options": {
       "A": "$6^2 \\times 8^5$",
       "B": "$6 \\times 2 + 8 \\times 5$",
       "C": "$2^6 \\times 5^8$",
       "D": "$2^8 \\times 5^6$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 點算個數",
          "en": "Step 1 · Count the values"
         },
         "math": "2\\times 2\\times 2\\times 2\\times 2\\times 2=2^6",
         "zh": "每道是非題有兩個選擇，六題就有六個 $2$ 相乘。",
         "en": "Each true-or-false question has two choices. Multiply six factors of $2$."
        },
        {
         "title": {
          "zh": "第 2 步 · 計算乘積",
          "en": "Step 2 · Multiply"
         },
         "math": "5^8",
         "zh": "再看八道選擇題，每題有五個選項，底數是 $5$，指數是 $8$。",
         "en": "For the eight multiple-choice questions, five choices give the base and eight questions give the exponent."
        },
        {
         "title": {
          "zh": "第 3 步 · 運用乘法原理",
          "en": "Step 3 · Use the multiplication rule"
         },
         "math": "2^6\\times 5^8",
         "zh": "每一種第一部分的填法都能配上第二部分的所有填法，所以兩個數要相乘。選 C。",
         "en": "Each choice for the first part goes with every choice for the second, so multiply the two counts. Choose C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "把底數和指數位置倒轉了。",
         "en": "Swapped the base and the exponent."
        },
        {
         "opt": "B",
         "zh": "誤把乘法原理寫成加法。",
         "en": "Added the counts instead of multiplying."
        },
        {
         "opt": "D",
         "zh": "把兩類的題數調換了。選項有五個的題目共有八道。",
         "en": "The two question counts are reversed. Eight questions have five options."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "把六題是非題分成三對，每對有四種答法，故有 $4^3=64$ 種，再乘 $5^8$。",
         "en": "Group the six binary questions into three pairs. Each pair gives four patterns, so multiply $4^3=64$ by $5^8$."
        }
       ],
       "tip": {
        "zh": "底數是「每題的選項數」，指數是「題目數量」，切勿把兩者對調。",
        "en": "The base is the number of choices per question and the exponent is the number of questions."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "ex1-m21",
      "type": "mc",
      "topic": "ex01",
      "unit": 16,
      "subtopic": "permutation",
      "difficulty": 2,
      "code": "EX1-Q21",
      "source": "S5 Term 1 Exam Practice 1 · Permutation",
      "stem": {
       "text": "How many $3$-digit even numbers can be formed by choosing '$1$', '$2$', '$4$', '$5$', '$7$' and '$8$' as the digits without repetition?",
       "en": "How many $3$-digit even numbers can be formed by choosing '$1$', '$2$', '$4$', '$5$', '$7$' and '$8$' as the digits without repetition?",
       "zh": "從「$1$」、「$2$」、「$4$」、「$5$」、「$7$」及「$8$」中選取數字（不可重複），可組成多少個 $3$ 位偶數？"
      },
      "options": {
       "A": "$20$",
       "B": "$60$",
       "C": "$108$",
       "D": "$120$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先處理限制",
          "en": "Step 1 · Start with the restriction"
         },
         "math": "\\{2,4,8\\}",
         "zh": "偶數由個位決定。先挑出可放在個位的三個偶數。",
         "en": "Evenness depends on the units digit. Pick out the three even digits first."
        },
        {
         "title": {
          "zh": "第 2 步 · 找出可用位置",
          "en": "Step 2 · Find the available positions"
         },
         "math": "6-1=5",
         "zh": "數字不能重複，選好受限制的一位後，可用數字少了一個。",
         "en": "Digits cannot repeat. Once the restricted place is filled, one fewer digit remains."
        },
        {
         "title": {
          "zh": "第 3 步 · 排列其餘位置",
          "en": "Step 3 · Fill the remaining positions"
         },
         "math": "5\\times 4=20",
         "zh": "百位有五個選擇，選好後十位剩四個。",
         "en": "There are five choices for the hundreds digit and then four for the tens digit."
        },
        {
         "title": {
          "zh": "第 4 步 · 運用乘法原理",
          "en": "Step 4 · Use the multiplication rule"
         },
         "math": "3\\times 20=60",
         "zh": "第一步每個選擇都能配上以上所有排列。選 B。",
         "en": "Each of the three starting choices works with every arrangement just counted. Choose B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$20$ 只計一個指定尾數，還有另外兩種尾數。",
         "en": "The count $20$ fixes one ending. Two other even endings are possible."
        },
        {
         "opt": "C",
         "zh": "誤以為可重複選字而算成 $6\\times 6\\times 3=108$。",
         "en": "Allowed digit repetition ($6\\times 6\\times 3$)."
        },
        {
         "opt": "D",
         "zh": "直接計算 $P^6_3=120$ 而忽略偶數限制。",
         "en": "Computed $P^6_3=120$ without restricting to even numbers."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "全部 $6(5)(4)=120$ 個數中，六種尾數各佔相同比例，三種是偶數，故取一半。",
         "en": "The six endings occur equally often among $6(5)(4)=120$ numbers. Three are even, so take half."
        }
       ],
       "tip": {
        "zh": "排列數字時要先安排「受限制的位置」（如個位奇偶性或首位不為 0）。",
        "en": "Always fill the restricted digit position first before arranging the remaining digits."
       }
      },
      "answer": "B",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "ex1-m22",
      "type": "mc",
      "topic": "ex01",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 3,
      "code": "EX1-Q22",
      "source": "S5 Term 1 Exam Practice 1 · Probability",
      "stem": {
       "text": "A letter is chosen randomly from each of the two words 'MATHEMATICS' and 'GEOMETRY'. Find the probability that the two letters chosen are different.",
       "en": "A letter is chosen randomly from each of the two words 'MATHEMATICS' and 'GEOMETRY'. Find the probability that the two letters chosen are different.",
       "zh": "從英文字「MATHEMATICS」與「GEOMETRY」中各自隨機抽出一個字母。求抽出的兩個字母不相同的概率。"
      },
      "options": {
       "A": "$\\frac{41}{44}$",
       "B": "$\\frac{3}{44}$",
       "C": "$\\frac{19}{22}$",
       "D": "$\\frac{43}{44}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 找出所有可能",
          "en": "Step 1 · Count all outcomes"
         },
         "math": "11\\times 8=88",
         "zh": "每個字各抽一個位置，重複的字母仍佔不同位置。",
         "en": "Pick one position from each word. Repeated letters still occupy different positions."
        },
        {
         "title": {
          "zh": "第 2 步 · 先看相反情況",
          "en": "Step 2 · Consider the complement"
         },
         "math": "M,\\ T,\\ E",
         "zh": "要找不同字母，先圈出兩個字都有的字母，這些才可能配成相同的一對。",
         "en": "To find different letters, first list the common letters. Only these can give a match."
        },
        {
         "title": {
          "zh": "第 3 步 · 點算符合條件的情況",
          "en": "Step 3 · Count favourable outcomes"
         },
         "math": "M:2\\times 1=2,\\quad T:2\\times 1=2\nE:1\\times 2=2",
         "zh": "逐個字母數它在兩個字中各出現多少次，再把這兩個次數相乘。",
         "en": "For each common letter, multiply its number of occurrences in one word by that in the other."
        },
        {
         "title": {
          "zh": "第 4 步 · 計算概率",
          "en": "Step 4 · Find the probability"
         },
         "math": "P(\\text{same})=\\frac{2+2+2}{88}=\\frac{3}{44}",
         "zh": "各種相同字母的配對互不重疊，先加起來再除以總配對數。",
         "en": "Matching pairs for different letters do not overlap. Add their counts and divide by all pairs."
        },
        {
         "title": {
          "zh": "第 5 步 · 用一減去補集概率",
          "en": "Step 5 · Subtract from one"
         },
         "math": "1 - \\frac{6}{88}\n= 1 - \\frac{3}{44}\n= \\frac{41}{44}",
         "zh": "兩個字母只可能相同或不同，兩個概率相加是 $1$。選 A。",
         "en": "The letters either match or differ. These two probabilities add to $1$. Choose A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "算出相同字母的概率 $\\frac{3}{44}$ 卻忘了用 $1$ 減去。",
         "en": "Found the probability of the same letter instead of different letters."
        },
        {
         "opt": "C",
         "zh": "$19/22$ 表示有 $12$ 組相同，重複計算了兩詞的先後次序。每組只須計一次。",
         "en": "The value $19/22$ implies twelve matches. Reversing the order counts each pair twice although the words are fixed."
        },
        {
         "opt": "D",
         "zh": "$43/44$ 只扣去兩組相同，單是 M 已有兩組，還有 T 和 E。",
         "en": "This removes only two matches. M alone gives two, with T and E still to count."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "直接數不同配對。甲詞中 M、T 的四個位置各有七種配法，E 有六種，其餘六個位置各有八種，合共 $28+6+48=82$。",
         "en": "Count unlike pairs directly. The four M and T positions allow seven choices each, E allows six, and six others allow eight each, giving $28+6+48=82$."
        }
       ],
       "tip": {
        "zh": "兩詞抽字母求不同，先把各共有字母的次數相乘再相加，除以總配對數後用 $1$ 減去。",
        "en": "For unlike letters, sum the products of matching counts, divide by all pairs and subtract from $1$."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "ex1-m23",
      "type": "mc",
      "topic": "ex01",
      "unit": 5,
      "subtopic": "sum-product-roots",
      "difficulty": 3,
      "code": "EX1-Q23",
      "source": "S5 Term 1 Exam Practice 1 · Quadratic Equations",
      "stem": {
       "text": "If $\\alpha$ and $\\beta$ are the roots of the quadratic equation $x^2-7x+k=0$, then $\\alpha^2+7\\beta =$",
       "en": "If $\\alpha$ and $\\beta$ are the roots of the quadratic equation $x^2-7x+k=0$, then $\\alpha^2+7\\beta =$",
       "zh": "若 $\\alpha$ 及 $\\beta$ 為二次方程 $x^2-7x+k=0$ 的根，則 $\\alpha^2+7\\beta =$"
      },
      "options": {
       "A": "$14-k$.",
       "B": "$49-k$.",
       "C": "$49+k$.",
       "D": "$7-k$."
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 把根 $\\alpha$ 代入方程",
          "en": "Step 1 · Substitute the root $\\alpha$"
         },
         "math": "\\alpha^2-7\\alpha+k=0",
         "zh": "根的意思是代入後等式成立，所以把每個 $x$ 換成 $\\alpha$。",
         "en": "A root satisfies the equation. Replace each $x$ with $\\alpha$."
        },
        {
         "title": {
          "zh": "第 2 步 · 移項",
          "en": "Step 2 · Move terms"
         },
         "math": "\\alpha^2=7\\alpha-k",
         "zh": "把其餘兩項移到右邊，便可把平方項換成一次式。",
         "en": "Move the other two terms to the right to replace the square with a linear expression."
        },
        {
         "title": {
          "zh": "第 3 步 · 找出因式",
          "en": "Step 3 · Find the factors"
         },
         "math": "\\alpha^2+7\\beta=7\\alpha-k+7\\beta\n=7(\\alpha+\\beta)-k",
         "zh": "在所求式換走平方項。兩個根前的係數一樣，抽出來便出現兩根之和。",
         "en": "Replace the square in the target. Factor out the matching coefficient to reveal the sum of the roots."
        },
        {
         "title": {
          "zh": "第 4 步 · 求和",
          "en": "Step 4 · Add the terms"
         },
         "math": "\\alpha+\\beta=-\\frac{-7}{1}=7",
         "zh": "兩根之和等於一次項係數的相反數除以二次項係數。",
         "en": "For the sum of roots, negate the coefficient of $x$ and divide by the coefficient of $x^2$."
        },
        {
         "title": {
          "zh": "第 5 步 · 代入兩根之和",
          "en": "Step 5 · Substitute the sum of the roots"
         },
         "math": "7(7)-k=49-k",
         "zh": "把括號內的兩根之和整體代入，常數項保留。選 B。",
         "en": "Substitute the sum as a single value and keep the constant term. Choose B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤把 $7\\times 7$ 當成 $7+7=14$。",
         "en": "Added $7+7$ instead of multiplying $7\\times 7$."
        },
        {
         "opt": "C",
         "zh": "移項 $\\alpha^2-7\\alpha+k=0$ 時把 $+k$ 移錯符號。",
         "en": "Sign error when transposing $+k$ to the right side."
        },
        {
         "opt": "D",
         "zh": "提出 $7$ 後還要乘根的和 $7$，故常數是 $49$。",
         "en": "After factoring out $7$, multiply by the root sum $7$ to get $49$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "取 $k=6$，兩根為 $1,6$。代入得 $1+7(6)=43=49-6$，只有 B 符合。",
         "en": "Set $k=6$ for roots $1,6$. Then $1+7(6)=43=49-6$, matching only B."
        }
       ],
       "tip": {
        "zh": "看見 $\\alpha^2$ 與 $\\beta$ 不同次方時，把 $\\alpha$ 代入原方程降次即可湊出 $\\alpha+\\beta$。",
        "en": "When $\\alpha^2$ and $\\beta$ have different degrees, substitute $\\alpha$ into the quadratic equation to reduce $\\alpha^2$."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "ex1-m24",
      "type": "mc",
      "topic": "ex01",
      "unit": 5,
      "subtopic": "complex-numbers",
      "difficulty": 2,
      "code": "EX1-Q24",
      "source": "S5 Term 1 Exam Practice 1 · Complex Numbers",
      "stem": {
       "text": "Let $k$ be a real number. If $\\frac{k+3i}{1-i}$ is a purely imaginary number, then $k=$",
       "en": "Let $k$ be a real number. If $\\frac{k+3i}{1-i}$ is a purely imaginary number, then $k=$",
       "zh": "設 $k$ 為實數。若 $\\frac{k+3i}{1-i}$ 為純虛數，則 $k=$"
      },
      "options": {
       "A": "$-3$.",
       "B": "$-1$.",
       "C": "$0$.",
       "D": "$3$."
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 取共軛複數",
          "en": "Step 1 · Use the conjugate"
         },
         "math": "\\frac{k+3i}{1-i}\\times \\frac{1+i}{1+i}",
         "zh": "要看清實部，先消去分母的 $i$。分子分母同乘分母的共軛複數。",
         "en": "To see the real part, remove $i$ from the denominator. Multiply top and bottom by its conjugate."
        },
        {
         "title": {
          "zh": "第 2 步 · 消去分母",
          "en": "Step 2 · Clear the denominator"
         },
         "math": "(1-i)(1+i)=1-i^2=2",
         "zh": "分母用平方差公式，再把 $i^2$ 換成 $-1$。",
         "en": "Use the difference of squares below, then replace $i^2$ with $-1$."
        },
        {
         "title": {
          "zh": "第 3 步 · 展開括號",
          "en": "Step 3 · Expand the brackets"
         },
         "math": "(k+3i)(1+i)=k+ki+3i+3i^2\n=(k-3)+(k+3)i",
         "zh": "展開分子，把不含 $i$ 的項和含 $i$ 的項分開。",
         "en": "Expand the numerator and separate the terms with and without $i$."
        },
        {
         "title": {
          "zh": "第 4 步 · 找實部",
          "en": "Step 4 · Find the real part"
         },
         "math": "\\frac{k-3}{2}+\\frac{k+3}{2}i",
         "zh": "分子兩部分都除以 $2$，不含 $i$ 的部分就是實部。",
         "en": "Divide both parts by $2$. The term without $i$ is the real part."
        },
        {
         "title": {
          "zh": "第 5 步 · 解方程",
          "en": "Step 5 · Solve the equation"
         },
         "math": "\\frac{k-3}{2}=0\n\\Rightarrow k=3",
         "zh": "純虛數的實部必須為零，所以只用實部列方程。選 D。",
         "en": "A purely imaginary number has zero real part. Set just the real part to zero. Choose D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "把純虛數當成實數，令虛部 $k+3=0$。",
         "en": "Set the imaginary part to zero instead of the real part."
        },
        {
         "opt": "B",
         "zh": "代 $-1$ 得實部 $(-1-3)/2=-2$，並未消去。",
         "en": "At $-1$ the real part is $(-1-3)/2=-2$, which does not vanish."
        },
        {
         "opt": "C",
         "zh": "即使分子為 $3i$，除以 $1-i$ 後仍有實部 $-3/2$。",
         "en": "Even with numerator $3i$, division by $1-i$ leaves real part $-3/2$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "試 $k=3$，由 $3i(1-i)=3+3i$ 可知商確是純虛數 $3i$。",
         "en": "Try $k=3$. Since $3i(1-i)=3+3i$, the quotient is purely imaginary, namely $3i$."
        }
       ],
       "tip": {
        "zh": "判斷分式是否為純虛數，可先乘分母的共軛複數，再檢查實部為零且虛部非零。",
        "en": "For a complex fraction, multiply top and bottom by the conjugate of the denominator, then check for zero real part and non-zero imaginary part."
       }
      },
      "answer": "D",
      "verify": "checked"
     }
    ]
   ]
  },
  {
   "id": "ex01-2",
   "title": {
    "zh": "乙部 · 第 25 至 36 題",
    "en": "Section B · Questions 25–36"
   },
   "cards": [],
   "long": [],
   "pages": [
    [
     {
      "id": "ex1-m25",
      "type": "mc",
      "topic": "ex01",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 3,
      "code": "EX1-Q25",
      "source": "S5 Term 1 Exam Practice 1 · Probability",
      "stem": {
       "text": "When a girl throws a dart, the probability that she hits the target is $0.7$. If she throws the dart $3$ times independently, find the probability that she hits the target at least $2$ times.",
       "en": "When a girl throws a dart, the probability that she hits the target is $0.7$. If she throws the dart $3$ times independently, find the probability that she hits the target at least $2$ times.",
       "zh": "一名女生擲飛鏢時命中目標的概率為 $0.7$。若她獨立擲飛鏢 $3$ 次，求她命中目標至少 $2$ 次的概率。"
      },
      "options": {
       "A": "$0.343$",
       "B": "$0.441$",
       "C": "$0.784$",
       "D": "$0.973$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 分開情況",
          "en": "Step 1 · List the cases"
         },
         "math": "X=2\\text{ or }3",
         "zh": "用 $X$ 表示命中次數。「至少兩次」包括剛好兩次和三次全中。",
         "en": "Let $X$ count hits. At least two means exactly two or all three."
        },
        {
         "title": {
          "zh": "第 2 步 · 先看相反情況",
          "en": "Step 2 · Consider the complement"
         },
         "math": "P(\\text{miss})=1-0.7=0.3",
         "zh": "剛好中兩次就有一次不中，先求單次不中的概率。",
         "en": "Exactly two hits require one miss. Find the probability of a miss first."
        },
        {
         "title": {
          "zh": "第 3 步 · 計算一條路徑",
          "en": "Step 3 · Follow one path"
         },
         "math": "0.7\\times 0.7\\times 0.3=0.147",
         "zh": "先指定最後一次不中。三次獨立，所以把三個概率相乘。",
         "en": "Fix the miss last. Multiply the three probabilities because the throws are independent."
        },
        {
         "title": {
          "zh": "第 4 步 · 恰好命中兩次",
          "en": "Step 4 · Exactly two hits"
         },
         "math": "P(X=2)=3\\times 0.147=0.441",
         "zh": "不中的那一次也可以在第一或第二次，共三種位置。",
         "en": "The miss can also come first or second, giving three possible positions."
        },
        {
         "title": {
          "zh": "第 5 步 · 三次全中",
          "en": "Step 5 · Three hits"
         },
         "math": "P(X=3)=0.7^3=0.343",
         "zh": "三次全中只有一種次序，把三個命中概率相乘。",
         "en": "Three hits have just one order. Multiply the three hit probabilities."
        },
        {
         "title": {
          "zh": "第 6 步 · 求和",
          "en": "Step 6 · Add the terms"
         },
         "math": "0.441+0.343=0.784",
         "zh": "兩種命中次數不會同時出現，可把概率相加。選 C。",
         "en": "The two hit counts cannot occur together, so add their probabilities. Choose C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$0.343$ 只計三次全中，漏掉三種恰中兩次的次序。",
         "en": "The value $0.343$ counts only three hits and misses the three orders with two hits."
        },
        {
         "opt": "B",
         "zh": "只計算了恰好命中 $2$ 次，漏加全部命中 $3$ 次。",
         "en": "Found the probability of exactly $2$ hits only."
        },
        {
         "opt": "D",
         "zh": "誤算成至少命中 $1$ 次（$1-0.3^3$）。",
         "en": "Computed the probability of at least $1$ hit instead of at least $2$ hits."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "至多中一次的概率為 $0.3^3+3(0.7)(0.3)^2=0.216$，與答案相加為 $1$。",
         "en": "At most one hit has probability $0.3^3+3(0.7)(0.3)^2=0.216$, which adds to the answer to give $1$."
        }
       ],
       "tip": {
        "zh": "算恰好 $2$ 次命中時別忘了乘以組合數 $C^3_2=3$。",
        "en": "Do not forget the binomial coefficient $C^3_2=3$ for the $2$-hit case."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "ex1-m26",
      "type": "mc",
      "topic": "ex01",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 3,
      "code": "EX1-Q26",
      "source": "S5 Term 1 Exam Practice 1 · Probability",
      "stem": {
       "text": "Bag $X$ contains $3$ red balls and $5$ green balls while bag $Y$ contains $2$ red balls and $4$ green balls. If a bag is randomly chosen and then a ball is randomly drawn from the bag, find the probability that a green ball is drawn.",
       "en": "Bag $X$ contains $3$ red balls and $5$ green balls while bag $Y$ contains $2$ red balls and $4$ green balls. If a bag is randomly chosen and then a ball is randomly drawn from the bag, find the probability that a green ball is drawn.",
       "zh": "袋 $X$ 載有 $3$ 個紅球及 $5$ 個綠球，而袋 $Y$ 載有 $2$ 個紅球及 $4$ 個綠球。若隨機選出一個袋，再從該袋隨機抽出一個球，求抽出綠球的概率。"
      },
      "options": {
       "A": "$\\frac{17}{48}$",
       "B": "$\\frac{9}{14}$",
       "C": "$\\frac{5}{12}$",
       "D": "$\\frac{31}{48}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 分開情況",
          "en": "Step 1 · List the cases"
         },
         "math": "P(X)=P(Y)=\\frac{1}{2}",
         "zh": "先選袋再抽球。兩個袋被選中的機會相同。",
         "en": "Choose a bag before drawing a ball. Each bag is equally likely."
        },
        {
         "title": {
          "zh": "第 2 步 · 從 $X$ 袋抽到綠球",
          "en": "Step 2 · Green from bag $X$"
         },
         "math": "P(X\\cap G)=\\frac{1}{2}\\times \\frac{5}{8}=\\frac{5}{16}",
         "zh": "用 $G$ 表示抽到綠球。選中 $X$ 後，八個球中有五個綠球。",
         "en": "Let $G$ mean green. After choosing $X$, five of its eight balls are green."
        },
        {
         "title": {
          "zh": "第 3 步 · 從 $Y$ 袋抽到綠球",
          "en": "Step 3 · Green from bag $Y$"
         },
         "math": "P(Y\\cap G)=\\frac{1}{2}\\times \\frac{4}{6}=\\frac{1}{3}",
         "zh": "選中 $Y$ 後，在該袋的六個球中有四個綠球。",
         "en": "After choosing $Y$, four of the six balls in that bag are green."
        },
        {
         "title": {
          "zh": "第 4 步 · 求和",
          "en": "Step 4 · Add the terms"
         },
         "math": "P(G)=\\frac{15}{48}+\\frac{16}{48}=\\frac{31}{48}",
         "zh": "抽到綠球的兩條路徑互斥，通分後相加。選 D。",
         "en": "The two paths to green are mutually exclusive. Use a common denominator and add. Choose D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "求成抽出紅球的概率。",
         "en": "Computed the probability of drawing a red ball instead."
        },
        {
         "opt": "B",
         "zh": "錯把兩袋球混在一起算成 $\\frac{5+4}{8+6}=\\frac{9}{14}$。",
         "en": "Combined both bags into one pool ($\\frac{9}{14}$) instead of weighting each bag equally."
        },
        {
         "opt": "C",
         "zh": "$5/12$ 小於兩袋各自抽綠球的概率，加權平均不會低於兩者。",
         "en": "The value $5/12$ lies below both green probabilities, so it cannot be their weighted average."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "兩袋等機會被選，答案要在 $5/8=30/48$ 與 $4/6=32/48$ 正中間。",
         "en": "The bags are equally likely, so take the midpoint of $5/8=30/48$ and $4/6=32/48$."
        }
       ],
       "tip": {
        "zh": "先選袋再抽球時，每條路徑都要把選袋概率乘以從該袋抽中目標球的概率。",
        "en": "When choosing a bag before drawing, multiply the probability of each bag by the chance of the required draw from that bag."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "ex1-m27",
      "type": "mc",
      "topic": "ex01",
      "unit": 14,
      "subtopic": "tangents",
      "difficulty": 3,
      "code": "EX1-Q27",
      "source": "S5 Term 1 Exam Practice 1 · Tangents to Circles",
      "stem": {
       "text": "In the figure, $AB$ and $AC$ are the tangents to the circle at $B$ and $C$ respectively. $BD$ is a diameter of the circle. $AC$ produced and $BD$ produced meet at $E$. If $AB = 30\\text{ cm}$ and $AE = 34\\text{ cm}$, then $BD =$",
       "en": "In the figure, $AB$ and $AC$ are the tangents to the circle at $B$ and $C$ respectively. $BD$ is a diameter of the circle. $AC$ produced and $BD$ produced meet at $E$. If $AB = 30\\text{ cm}$ and $AE = 34\\text{ cm}$, then $BD =$",
       "zh": "圖中 $AB$ 及 $AC$ 分別為圓於 $B$ 及 $C$ 的切線。$BD$ 為該圓的直徑。$AC$ 的延線與 $BD$ 的延線相交於 $E$。若 $AB = 30\\text{ cm}$ 及 $AE = 34\\text{ cm}$，則 $BD =$"
      },
      "options": {
       "A": "$12\\text{ cm}$",
       "B": "$15\\text{ cm}$",
       "C": "$16\\text{ cm}$",
       "D": "$18\\text{ cm}$"
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 找相等的切線",
          "en": "Step 1 · Use equal tangents"
         },
         "math": "AC=AB=30\\text{ cm}",
         "zh": "從同一外點 $A$ 向圓引出的兩條切線段等長。",
         "en": "The two tangent segments from the same external point $A$ are equal."
        },
        {
         "title": {
          "zh": "第 2 步 · 求差",
          "en": "Step 2 · Find the difference"
         },
         "math": "CE=AE-AC=34-30=4\\text{ cm}",
         "zh": "$C$ 在 $A$ 和 $E$ 之間，從全長扣除切線段。",
         "en": "Point $C$ is between $A$ and $E$. Subtract the tangent segment from the whole length."
        },
        {
         "title": {
          "zh": "第 3 步 · 找出 $B$ 處的直角",
          "en": "Step 3 · Find the right angle at $B$"
         },
         "math": "\\angle ABE=90^\\circ",
         "zh": "找出切點 $B$。切線垂直於經過切點的半徑，所以這裏是直角。",
         "en": "Locate the point of contact $B$. The tangent is perpendicular to the radius through it."
        },
        {
         "title": {
          "zh": "第 4 步 · 寫出畢氏定理",
          "en": "Step 4 · Apply Pythagoras"
         },
         "math": "BE^2=34^2-30^2=256\nBE=\\sqrt{256}=16\\text{ cm}",
         "zh": "在 $\\triangle ABE$ 中，$AE$ 是斜邊。兩邊平方相減後再開平方。",
         "en": "In $\\triangle ABE$, $AE$ is the hypotenuse. Subtract the squares and take the square root."
        },
        {
         "title": {
          "zh": "第 5 步 · 找出 $C$ 處的直角",
          "en": "Step 5 · Find the right angle at $C$"
         },
         "math": "\\angle OCE=90^\\circ",
         "zh": "找出切點 $C$。切線垂直於經過切點的半徑，所以這裏是直角。",
         "en": "Locate the point of contact $C$. The tangent is perpendicular to the radius through it."
        },
        {
         "title": {
          "zh": "第 6 步 · 證明三角形相似",
          "en": "Step 6 · Show the triangles are similar"
         },
         "math": "\\triangle OCE\\sim \\triangle ABE",
         "zh": "兩三角形各有一直角，又共用 $E$ 處的角，所以由 AA 得相似。",
         "en": "Both triangles have a right angle and share the angle at $E$. Use AA similarity."
        },
        {
         "title": {
          "zh": "第 7 步 · 配對對應邊",
          "en": "Step 7 · Match corresponding sides"
         },
         "math": "\\frac{OC}{CE}=\\frac{AB}{BE}\n\\frac{OC}{4}=\\frac{30}{16}",
         "zh": "按相似次序，$OC$ 對 $AB$，$CE$ 對 $BE$。",
         "en": "The similarity order pairs $OC$ with $AB$ and $CE$ with $BE$."
        },
        {
         "title": {
          "zh": "第 8 步 · 解方程",
          "en": "Step 8 · Solve the equation"
         },
         "math": "OC=\\frac{4\\times 30}{16}=7.5\\text{ cm}",
         "zh": "兩邊乘 $4$ 求出 $OC$，它是半徑。",
         "en": "Multiply both sides by $4$ to find the radius $OC$."
        },
        {
         "title": {
          "zh": "第 9 步 · 由半徑求直徑",
          "en": "Step 9 · Double the radius"
         },
         "math": "BD=2\\times 7.5=15\\text{ cm}",
         "zh": "題目求直徑，還要把半徑乘二。選 B。",
         "en": "The question asks for the diameter, so double the radius. Choose B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "若 $BD=12$，則 $OC/CE=6/4$，與 $30/16$ 不符。",
         "en": "For $BD=12$, the ratio $OC/CE=6/4$ disagrees with $30/16$."
        },
        {
         "opt": "C",
         "zh": "算出 $BE=16\\text{ cm}$ 後忘了減去 $DE$。",
         "en": "Selected $BE=16\\text{ cm}$ without subtracting $DE$."
        },
        {
         "opt": "D",
         "zh": "$BD$ 只是 $BE$ 的一部分，不能比 $16$ 更長。",
         "en": "Since $BD$ is part of $BE$, it cannot exceed $16$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "試 $BD=15$，則 $OE=16-7.5=8.5$。核對 $7.5^2+4^2=8.5^2$。",
         "en": "Try $BD=15$. Then $OE=16-7.5=8.5$. Check $7.5^2+4^2=8.5^2$."
        }
       ],
       "tip": {
        "zh": "記得由圓心 $O$ 連到切點 $C$ 產生 $\\angle OCE=90^\\circ$，立刻形成 $\\triangle OCE \\sim \\triangle ABE$。",
        "en": "Join $OC$ to get $\\angle OCE=90^\\circ$, which immediately forms $\\triangle OCE \\sim \\triangle ABE$."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true
         },
         "B": {
          "at": 342.284824
         },
         "D": {
          "at": 162.284824
         },
         "A": {
          "at": 58.248581,
          "r": 4.123106
         },
         "C": {
          "at": 134.212337
         },
         "E": {
          "at": 162.284824,
          "r": 1.133333
         }
        },
        "segments": [
         [
          "B",
          "E"
         ],
         [
          "A",
          "B"
         ],
         [
          "A",
          "E"
         ],
         [
          "O",
          "C"
         ]
        ],
        "intro": {
         "zh": "$AB$ 與 $AC$ 分別切圓於 $B$ 及 $C$，$BD$ 為直徑，且 $AB = 30\\text{ cm}$、$AE = 34\\text{ cm}$，求直徑 $BD$。",
         "en": "$AB$ and $AC$ are tangents at $B$ and $C$, $BD$ is a diameter, $AB = 30\\text{ cm}$ and $AE = 34\\text{ cm}$. Find $BD$."
        },
        "givens": {
         "segmentLabels": [
          {
           "id": "ab",
           "between": [
            "A",
            "B"
           ],
           "text": "30",
           "dx": 11.4,
           "dy": 3.7
          },
          {
           "id": "ae",
           "between": [
            "A",
            "E"
           ],
           "text": "34",
           "dx": -3.4,
           "dy": -15.8
          }
         ]
        },
        "steps": [
         {
          "ref": "(equal tangents)",
          "ticks": [
           [
            "A",
            "B",
            2
           ],
           [
            "A",
            "C",
            2
           ]
          ],
          "zh": "從同一外點 $A$ 向圓引出的兩條切線段等長。",
          "en": "The two tangent segments from the same external point $A$ are equal.",
          "mathLines": [
           "AC=AB=30\\text{ cm}"
          ]
         },
         {
          "rays": [
           [
            "C",
            "E",
            "accent"
           ]
          ],
          "segmentLabels": [
           {
            "id": "ce",
            "between": [
             "C",
             "E"
            ],
            "text": "4",
            "dx": -8.4,
            "dy": -13.2
           }
          ],
          "zh": "$C$ 在 $A$ 和 $E$ 之間，從全長扣除切線段。",
          "en": "Point $C$ is between $A$ and $E$. Subtract the tangent segment from the whole length.",
          "mathLines": [
           "CE=AE-AC=34-30=4\\text{ cm}"
          ]
         },
         {
          "ref": "(tangent ⊥ radius)",
          "arcs": [
           [
            "B",
            "A",
            "E",
            "90°",
            "claim",
            16
           ]
          ],
          "zh": "找出切點 $B$。切線垂直於經過切點的半徑，所以這裏是直角。",
          "en": "Locate the point of contact $B$. The tangent is perpendicular to the radius through it.",
          "mathLines": [
           "\\angle ABE=90^\\circ"
          ]
         },
         {
          "ref": "(Pythagoras)",
          "polygons": [
           [
            "A",
            "B",
            "E"
           ]
          ],
          "zh": "在 $\\triangle ABE$ 中，$AE$ 是斜邊。兩邊平方相減後再開平方。",
          "en": "In $\\triangle ABE$, $AE$ is the hypotenuse. Subtract the squares and take the square root.",
          "mathLines": [
           "BE^2=34^2-30^2=256",
           "BE=\\sqrt{256}=16\\text{ cm}"
          ]
         },
         {
          "ref": "(tangent ⊥ radius)",
          "radii": [
           "B",
           "C",
           "D"
          ],
          "arcs": [
           [
            "C",
            "O",
            "E",
            "90°",
            "accent",
            16
           ]
          ],
          "zh": "找出切點 $C$。切線垂直於經過切點的半徑，所以這裏是直角。",
          "en": "Locate the point of contact $C$. The tangent is perpendicular to the radius through it.",
          "mathLines": [
           "\\angle OCE=90^\\circ"
          ]
         },
         {
          "ref": "(AA)",
          "polygons": [
           [
            "O",
            "C",
            "E"
           ],
           [
            "A",
            "B",
            "E"
           ]
          ],
          "zh": "兩三角形各有一直角，又共用 $E$ 處的角，所以由 AA 得相似。",
          "en": "Both triangles have a right angle and share the angle at $E$. Use AA similarity.",
          "mathLines": [
           "\\triangle OCE\\sim \\triangle ABE"
          ]
         },
         {
          "rays": [
           [
            "O",
            "C",
            "accent"
           ],
           [
            "A",
            "B",
            "accent"
           ],
           [
            "C",
            "E",
            "accent"
           ],
           [
            "B",
            "E",
            "accent"
           ]
          ],
          "zh": "按相似次序，$OC$ 對 $AB$，$CE$ 對 $BE$。",
          "en": "The similarity order pairs $OC$ with $AB$ and $CE$ with $BE$.",
          "mathLines": [
           "\\frac{OC}{CE}=\\frac{AB}{BE}",
           "\\frac{OC}{4}=\\frac{30}{16}"
          ]
         },
         {
          "rays": [
           [
            "O",
            "C",
            "accent"
           ]
          ],
          "zh": "兩邊乘 $4$ 求出 $OC$，它是半徑。",
          "en": "Multiply both sides by $4$ to find the radius $OC$.",
          "mathLines": [
           "OC=\\frac{4\\times 30}{16}=7.5\\text{ cm}"
          ]
         },
         {
          "rays": [
           [
            "B",
            "D",
            "accent"
           ]
          ],
          "segmentLabels": [
           {
            "id": "bd",
            "between": [
             "B",
             "D"
            ],
            "text": "BD = 15",
            "dx": -8.5,
            "dy": 26.7
           }
          ],
          "final": true,
          "answer": "BD = 15 cm (B)",
          "zh": "題目求直徑，還要把半徑乘二。選 B。",
          "en": "The question asks for the diameter, so double the radius. Choose B.",
          "mathLines": [
           "BD=2\\times 7.5=15\\text{ cm}"
          ]
         }
        ],
        "cx": 170.808,
        "cy": 294.096,
        "r": 71.904,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "B",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"145.0\" cy=\"158.0\" r=\"50.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"195.0\" y1=\"68.0\" x2=\"195.0\" y2=\"158.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"195.0\" y1=\"68.0\" x2=\"50.4\" y2=\"158.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"195.0\" y1=\"158.0\" x2=\"50.4\" y2=\"158.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><circle cx=\"195.0\" cy=\"158.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"205.0\" y=\"170.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"95.0\" cy=\"158.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"89.0\" y=\"172.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"118.6\" cy=\"115.5\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"109.6\" y=\"105.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"195.0\" cy=\"68.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"203.0\" y=\"62.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"50.4\" cy=\"158.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"40.4\" y=\"170.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text></svg>",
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
      "id": "ex1-m28",
      "type": "mc",
      "topic": "ex01",
      "unit": 14,
      "subtopic": "tangents",
      "difficulty": 3,
      "code": "EX1-Q28",
      "source": "S5 Term 1 Exam Practice 1 · Tangents to Circles",
      "stem": {
       "text": "In the figure, $TA$ is the tangent to the circle $ABCD$ at the point $A$. $CD$ produced and $TA$ produced meet at the point $E$. It is given that $AB = CD$, $\\angle BAT = 28^\\circ$ and $\\angle AED = 64^\\circ$. Find $\\angle ABC$.",
       "en": "In the figure, $TA$ is the tangent to the circle $ABCD$ at the point $A$. $CD$ produced and $TA$ produced meet at the point $E$. It is given that $AB = CD$, $\\angle BAT = 28^\\circ$ and $\\angle AED = 64^\\circ$. Find $\\angle ABC$.",
       "zh": "圖中 $TA$ 為圓 $ABCD$ 於點 $A$ 的切線。$CD$ 的延線與 $TA$ 的延線相交於點 $E$。已知 $AB = CD$、$\\angle BAT = 28^\\circ$ 及 $\\angle AED = 64^\\circ$。求 $\\angle ABC$。"
      },
      "options": {
       "A": "$72^\\circ$",
       "B": "$64^\\circ$",
       "C": "$58^\\circ$",
       "D": "$76^\\circ$"
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 求 $\\angle ACB$",
          "en": "Step 1 · Find $\\angle ACB$"
         },
         "math": "\\angle ACB=\\angle BAT=28^\\circ",
         "zh": "找出切線與弦 $AB$ 形成的角。由交錯弓形圓周角定理，它等於 $C$ 處對着這條弦的角。",
         "en": "Find the angle between the tangent and chord $AB$. It equals the angle at $C$ standing on that chord in the alternate segment."
        },
        {
         "title": {
          "zh": "第 2 步 · 比較兩條弦",
          "en": "Step 2 · Compare the chords"
         },
         "math": "\\angle CBD=\\angle ACB=28^\\circ",
         "zh": "連接 $BD$。弦 $CD$ 和 $AB$ 等長，所以所對的圓周角相等。",
         "en": "Join $BD$. Equal chords $CD$ and $AB$ give equal angles at the circumference."
        },
        {
         "title": {
          "zh": "第 3 步 · 求 $\\angle ABC$",
          "en": "Step 3 · Find $\\angle ABC$"
         },
         "math": "\\angle ABC=x\n\\angle ABD=x-28^\\circ",
         "zh": "設整個角為 $x$。扣去靠近 $BC$ 的小角，便剩下 $\\angle ABD$。",
         "en": "Call the whole angle $x$. Subtract the smaller angle beside $BC$ to leave $\\angle ABD$."
        },
        {
         "title": {
          "zh": "第 4 步 · 求 $\\angle EAD$",
          "en": "Step 4 · Find $\\angle EAD$"
         },
         "math": "\\angle EAD=\\angle ABD=x-28^\\circ",
         "zh": "看切線 $AE$ 和弦 $AD$，交錯弓形內對着弦 $AD$ 的角是 $\\angle ABD$。",
         "en": "Use tangent $AE$ and chord $AD$. The angle standing on $AD$ in the alternate segment is $\\angle ABD$."
        },
        {
         "title": {
          "zh": "第 5 步 · 找圓內接四邊形的外角",
          "en": "Step 5 · Use the exterior angle"
         },
         "math": "\\angle ADE=\\angle ABC=x",
         "zh": "$CD$ 延長至 $E$，圓內接四邊形的外角等於內對角。",
         "en": "Extend $CD$ to $E$. The exterior angle of a cyclic quadrilateral equals the opposite interior angle."
        },
        {
         "title": {
          "zh": "第 6 步 · 利用三角形內角和",
          "en": "Step 6 · Use the triangle angle sum"
         },
         "math": "(x-28^\\circ)+x+64^\\circ=180^\\circ",
         "zh": "只看 $\\triangle ADE$，依次放入 $A,D,E$ 處的角，三角形內角和為 $180^\\circ$。",
         "en": "In $\\triangle ADE$, insert the angles at $A,D,E$ in order. They add to $180^\\circ$."
        },
        {
         "title": {
          "zh": "第 7 步 · 解方程",
          "en": "Step 7 · Solve the equation"
         },
         "math": "2x+36^\\circ=180^\\circ\nx=144^\\circ\\div 2=72^\\circ",
         "zh": "合併兩個 $x$，兩邊減 $36^\\circ$ 再除以二。選 A。",
         "en": "Combine the two copies of $x$. Subtract $36^\\circ$ and divide by two. Choose A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "誤把外角當成直接等於 $\\angle AED=64^\\circ$。",
         "en": "Assumed $\\angle ABC$ equals $\\angle AED$ directly."
        },
        {
         "opt": "C",
         "zh": "$58^\\circ=(180^\\circ-64^\\circ)/2$ 假定兩角相等，但兩角相差 $28^\\circ$。",
         "en": "Halving $180^\\circ-64^\\circ$ assumes equal angles. They differ by $28^\\circ$."
        },
        {
         "opt": "D",
         "zh": "試 $76^\\circ$，另一角為 $48^\\circ$，三角形角和變成 $188^\\circ$。",
         "en": "With $76^\\circ$ the other angle is $48^\\circ$, giving an impossible sum of $188^\\circ$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "試 $72^\\circ$，扣去 $28^\\circ$ 得 $44^\\circ$。在 $\\triangle ADE$ 核對 $44+72+64=180$。",
         "en": "Try $72^\\circ$ and subtract $28^\\circ$ to get $44^\\circ$. In $\\triangle ADE$ check $44+72+64=180$."
        }
       ],
       "tip": {
        "zh": "有圓內接四邊形的外角時，先用內對角表示它，再找一個含未知角的三角形列式。",
        "en": "Replace an exterior angle of a cyclic quadrilateral by its opposite interior angle, then form an equation in a triangle containing the unknown."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true,
          "hidden": true
         },
         "A": {
          "at": 271.879711
         },
         "B": {
          "at": 327.879711
         },
         "C": {
          "at": 127.879711
         },
         "D": {
          "at": 183.879711
         },
         "T": {
          "at": 316.879711,
          "r": 1.414214
         },
         "E": {
          "at": 216.10422,
          "r": 1.777976
         }
        },
        "segments": [
         [
          "T",
          "E"
         ],
         [
          "C",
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
          "A",
          "D"
         ],
         [
          "A",
          "C"
         ]
        ],
        "intro": {
         "zh": "$TA$ 為圓在 $A$ 點的切線，$CD$ 與 $TA$ 延線交於 $E$。已知 $AB = CD$、$\\angle BAT = 28^\\circ$ 及 $\\angle AED = 64^\\circ$，求 $\\angle ABC$。",
         "en": "$TA$ is tangent at $A$, $CD$ and $TA$ produced meet at $E$. Given $AB = CD$, $\\angle BAT = 28^\\circ$ and $\\angle AED = 64^\\circ$, find $\\angle ABC$."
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
          ]
         ],
         "arcs": [
          [
           "A",
           "B",
           "T",
           "28°",
           "given",
           28
          ],
          [
           "E",
           "D",
           "A",
           "64°",
           "given",
           26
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
          "ref": "(angle in the alternate segment)",
          "arcs": [
           [
            "C",
            "A",
            "B",
            "28°",
            "claim",
            26
           ]
          ],
          "zh": "找出切線與弦 $AB$ 形成的角。由交錯弓形圓周角定理，它等於 $C$ 處對着這條弦的角。",
          "en": "Find the angle between the tangent and chord $AB$. It equals the angle at $C$ standing on that chord in the alternate segment.",
          "mathLines": [
           "\\angle ACB=\\angle BAT=28^\\circ"
          ]
         },
         {
          "lines": [
           [
            "B",
            "D",
            "claim"
           ]
          ],
          "arcs": [
           [
            "B",
            "C",
            "D",
            "28°",
            "accent",
            28
           ]
          ],
          "zh": "連接 $BD$。弦 $CD$ 和 $AB$ 等長，所以所對的圓周角相等。",
          "en": "Join $BD$. Equal chords $CD$ and $AB$ give equal angles at the circumference.",
          "mathLines": [
           "\\angle CBD=\\angle ACB=28^\\circ"
          ]
         },
         {
          "rays": [
           [
            "B",
            "A",
            "accent"
           ],
           [
            "B",
            "D",
            "accent"
           ],
           [
            "B",
            "C",
            "accent"
           ]
          ],
          "zh": "設整個角為 $x$。扣去靠近 $BC$ 的小角，便剩下 $\\angle ABD$。",
          "en": "Call the whole angle $x$. Subtract the smaller angle beside $BC$ to leave $\\angle ABD$.",
          "mathLines": [
           "\\angle ABC=x",
           "\\angle ABD=x-28^\\circ"
          ]
         },
         {
          "ref": "(angle in the alternate segment)",
          "rays": [
           [
            "E",
            "A",
            "accent"
           ],
           [
            "A",
            "D",
            "accent"
           ]
          ],
          "zh": "看切線 $AE$ 和弦 $AD$，交錯弓形內對着弦 $AD$ 的角是 $\\angle ABD$。",
          "en": "Use tangent $AE$ and chord $AD$. The angle standing on $AD$ in the alternate segment is $\\angle ABD$.",
          "mathLines": [
           "\\angle EAD=\\angle ABD=x-28^\\circ"
          ]
         },
         {
          "ref": "(ext. angle, cyclic quad.)",
          "polygons": [
           [
            "A",
            "B",
            "C",
            "D"
           ]
          ],
          "rays": [
           [
            "D",
            "E",
            "accent"
           ]
          ],
          "zh": "$CD$ 延長至 $E$，圓內接四邊形的外角等於內對角。",
          "en": "Extend $CD$ to $E$. The exterior angle of a cyclic quadrilateral equals the opposite interior angle.",
          "mathLines": [
           "\\angle ADE=\\angle ABC=x"
          ]
         },
         {
          "ref": "(angle sum of a triangle)",
          "polygons": [
           [
            "A",
            "D",
            "E"
           ]
          ],
          "zh": "只看 $\\triangle ADE$，依次放入 $A,D,E$ 處的角，三角形內角和為 $180^\\circ$。",
          "en": "In $\\triangle ADE$, insert the angles at $A,D,E$ in order. They add to $180^\\circ$.",
          "mathLines": [
           "(x-28^\\circ)+x+64^\\circ=180^\\circ"
          ]
         },
         {
          "arcs": [
           [
            "B",
            "A",
            "C",
            "72°",
            "claim",
            24
           ]
          ],
          "final": true,
          "answer": "∠ABC = 72° (A)",
          "zh": "合併兩個 $x$，兩邊減 $36^\\circ$ 再除以二。選 A。",
          "en": "Combine the two copies of $x$. Subtract $36^\\circ$ and divide by two. Choose A.",
          "mathLines": [
           "2x+36^\\circ=180^\\circ",
           "x=144^\\circ\\div 2=72^\\circ"
          ]
         }
        ],
        "cx": 237.509,
        "cy": 200.755,
        "r": 136.1,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "A",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"145.0\" cy=\"115.0\" r=\"74.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"145.0\" y1=\"189.0\" x2=\"206.3\" y2=\"156.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"206.3\" y1=\"156.4\" x2=\"101.5\" y2=\"55.1\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"101.5\" y1=\"55.1\" x2=\"36.2\" y2=\"189.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"36.2\" y1=\"189.0\" x2=\"235.0\" y2=\"189.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 192.2,163.9 A 16.0,16.0 0 0 1 194.8,145.3\"/><line x1=\"173.6\" y1=\"168.7\" x2=\"177.8\" y2=\"176.7\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><line x1=\"90.3\" y1=\"88.3\" x2=\"82.2\" y2=\"84.4\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><circle cx=\"145.0\" cy=\"189.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"145.0\" y=\"204.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"206.3\" cy=\"156.4\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"217.1\" y=\"167.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"101.5\" cy=\"55.1\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"93.9\" y=\"48.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"71.0\" cy=\"117.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"58.1\" y=\"122.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"235.0\" cy=\"189.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"245.0\" y=\"193.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">T</text><circle cx=\"36.2\" cy=\"189.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"26.2\" y=\"201.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex1-m29",
      "type": "mc",
      "topic": "ex01",
      "unit": 14,
      "subtopic": "concyclic-points",
      "difficulty": 3,
      "code": "EX1-Q29",
      "source": "S5 Term 1 Exam Practice 1 · Tests for Concyclic Points",
      "stem": {
       "text": "In the figure, $A, B$ and $C$ are points on the sides of $\\triangle PQR$. Which of the following must be true?",
       "en": "In the figure, $A, B$ and $C$ are points on the sides of $\\triangle PQR$. Which of the following must be true?",
       "zh": "圖中 $A, B$ 及 $C$ 分別為 $\\triangle PQR$ 各邊上的點。下列哪一項必為正確？"
      },
      "options": {
       "A": "$P, C, A$ and $B$ are concyclic.",
       "B": "$Q, B, A$ and $C$ are concyclic.",
       "C": "$R, B, A$ and $C$ are concyclic.",
       "D": "None of the above"
      },
      "review": null,
      "figBefore": true,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 求 $\\angle ACP$",
          "en": "Step 1 · Find $\\angle ACP$"
         },
         "math": "\\angle ACP=180^\\circ-38^\\circ-52^\\circ=90^\\circ",
         "zh": "只看 $\\triangle ACP$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $C$ 處的角。",
         "en": "Focus on $\\triangle ACP$. Subtract the two known angles from $180^\\circ$ to find the angle at $C$."
        },
        {
         "title": {
          "zh": "第 2 步 · 求 $\\angle RBA$",
          "en": "Step 2 · Find $\\angle RBA$"
         },
         "math": "\\angle RBA=180^\\circ-90^\\circ=90^\\circ",
         "zh": "在 $B$ 處，直線上的兩個鄰角合共 $180^\\circ$，扣去已知的一角。",
         "en": "The adjacent angles on the straight line at $B$ total $180^\\circ$. Subtract the known angle."
        },
        {
         "title": {
          "zh": "第 3 步 · 求 $\\angle RCA$",
          "en": "Step 3 · Find $\\angle RCA$"
         },
         "math": "\\angle RCA=180^\\circ-90^\\circ=90^\\circ",
         "zh": "在 $C$ 處，直線上的兩個鄰角合共 $180^\\circ$，扣去已知的一角。",
         "en": "The adjacent angles on the straight line at $C$ total $180^\\circ$. Subtract the known angle."
        },
        {
         "title": {
          "zh": "第 4 步 · 證明四點共圓",
          "en": "Step 4 · Prove the points are concyclic"
         },
         "math": "\\angle RBA+\\angle RCA=90^\\circ+90^\\circ=180^\\circ",
         "zh": "在四邊形 $RBAC$，這兩個對角互補。由圓內接四邊形對角互補的逆定理，四點共圓。選 C。",
         "en": "The opposite angles of $RBAC$ are supplementary. By the converse cyclic quadrilateral theorem, the four points are concyclic. Choose C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "通過 A、B、C 的圓已在 R、C 兩點與直線 PR 相交，不能再通過 P。",
         "en": "The circle through A, B and C meets line PR at R and C. A third intersection at P is impossible."
        },
        {
         "opt": "B",
         "zh": "同一個圓與直線 QR 的交點是 R 和 B，不能再加上 Q。",
         "en": "The same circle already meets line QR at R and B. It cannot also contain Q."
        },
        {
         "opt": "D",
         "zh": "兩個直角相加為 $180^\\circ$，已足以證明 C 所列的四點共圓。",
         "en": "The two opposite right angles sum to $180^\\circ$, proving the four points in C are concyclic."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "想像以 $RA$ 為直徑畫圓。由 $\\angle RBA=\\angle RCA=90^\\circ$，B、C 都在這個圓上。",
         "en": "Draw a circle with diameter $RA$. Since $\\angle RBA=\\angle RCA=90^\\circ$, both B and C lie on it."
        }
       ],
       "tip": {
        "zh": "若兩點望向同一線段都成直角，便可用這線段作直徑證明四點共圓。",
        "en": "Two right angles subtending the same segment put their vertices on the circle with that diameter."
       },
       "anim": {
        "circle": false,
        "points": {
         "P": {
          "at": 327.520439,
          "r": 1.198874
         },
         "Q": {
          "at": 210.923299,
          "r": 1.198874
         },
         "R": {
          "at": 129.561819,
          "r": 0.650792
         },
         "A": {
          "at": 289.185683,
          "r": 0.670278
         },
         "B": {
          "at": 187.798945,
          "r": 0.753172
         },
         "C": {
          "at": 334.255161,
          "r": 0.583228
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
         ],
         [
          "A",
          "C"
         ],
         [
          "B",
          "C"
         ]
        ],
        "intro": {
         "zh": "$A, B, C$ 分別在 $\\triangle PQR$ 的邊上，已知 $\\angle APC = 38^\\circ$、$\\angle PAC = 52^\\circ$ 及 $\\angle QBA = 90^\\circ$。",
         "en": "$A, B, C$ lie on the sides of $\\triangle PQR$ with $\\angle APC = 38^\\circ$, $\\angle PAC = 52^\\circ$, and $\\angle QBA = 90^\\circ$."
        },
        "givens": {
         "arcs": [
          [
           "P",
           "A",
           "C",
           "38°",
           "given",
           28
          ],
          [
           "Q",
           "P",
           "R",
           "62°",
           "given",
           24
          ],
          [
           "B",
           "A",
           "C",
           "22°",
           "given",
           26
          ],
          [
           "A",
           "P",
           "C",
           "52°",
           "given",
           22
          ],
          [
           "B",
           "Q",
           "A",
           "90°",
           "given",
           16
          ]
         ]
        },
        "steps": [
         {
          "ref": "(angle sum of a triangle)",
          "polygons": [
           [
            "A",
            "P",
            "C"
           ]
          ],
          "arcs": [
           [
            "C",
            "A",
            "P",
            "90°",
            "claim",
            16
           ]
          ],
          "zh": "只看 $\\triangle ACP$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $C$ 處的角。",
          "en": "Focus on $\\triangle ACP$. Subtract the two known angles from $180^\\circ$ to find the angle at $C$.",
          "mathLines": [
           "\\angle ACP=180^\\circ-38^\\circ-52^\\circ=90^\\circ"
          ]
         },
         {
          "ref": "(angles on a straight line)",
          "rays": [
           [
            "Q",
            "B",
            "accent"
           ],
           [
            "B",
            "R",
            "accent"
           ]
          ],
          "arcs": [
           [
            "B",
            "R",
            "A",
            "90°",
            "accent",
            16
           ]
          ],
          "zh": "在 $B$ 處，直線上的兩個鄰角合共 $180^\\circ$，扣去已知的一角。",
          "en": "The adjacent angles on the straight line at $B$ total $180^\\circ$. Subtract the known angle.",
          "mathLines": [
           "\\angle RBA=180^\\circ-90^\\circ=90^\\circ"
          ]
         },
         {
          "ref": "(angles on a straight line)",
          "rays": [
           [
            "P",
            "C",
            "accent"
           ],
           [
            "C",
            "R",
            "accent"
           ]
          ],
          "arcs": [
           [
            "C",
            "R",
            "A",
            "90°",
            "accent",
            16
           ]
          ],
          "zh": "在 $C$ 處，直線上的兩個鄰角合共 $180^\\circ$，扣去已知的一角。",
          "en": "The adjacent angles on the straight line at $C$ total $180^\\circ$. Subtract the known angle.",
          "mathLines": [
           "\\angle RCA=180^\\circ-90^\\circ=90^\\circ"
          ]
         },
         {
          "polygons": [
           [
            "R",
            "B",
            "A",
            "C"
           ]
          ],
          "final": true,
          "answer": "R, B, A, C are concyclic (C)",
          "zh": "在四邊形 $RBAC$，這兩個對角互補。由圓內接四邊形對角互補的逆定理，四點共圓。選 C。",
          "en": "The opposite angles of $RBAC$ are supplementary. By the converse cyclic quadrilateral theorem, the four points are concyclic. Choose C.",
          "mathLines": [
           "\\angle RBA+\\angle RCA=90^\\circ+90^\\circ=180^\\circ"
          ]
         }
        ],
        "cx": 211.409,
        "cy": 192.299,
        "r": 164.721,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "C",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><line x1=\"87.9\" y1=\"80.4\" x2=\"28.0\" y2=\"193.0\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"28.0\" y1=\"193.0\" x2=\"232.0\" y2=\"193.0\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"232.0\" y1=\"193.0\" x2=\"87.9\" y2=\"80.4\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"55.5\" y1=\"141.2\" x2=\"152.9\" y2=\"193.0\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"152.9\" y1=\"193.0\" x2=\"182.9\" y2=\"154.6\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"55.5\" y1=\"141.2\" x2=\"182.9\" y2=\"154.6\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.15\" points=\"51.3,149.2 59.2,153.4 63.5,145.5\"/><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 36.5,177.1 A 18.0,18.0 0 0 1 46.0,193.0\"/><text x=\"53.7\" y=\"181.5\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">62°</text><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 73.4,143.1 A 18.0,18.0 0 0 1 71.4,149.7\"/><text x=\"87.1\" y=\"154.9\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">22°</text><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 162.1,181.2 A 15.0,15.0 0 0 1 167.9,193.0\"/><text x=\"175.4\" y=\"186.0\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">52°</text><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 212.0,193.0 A 20.0,20.0 0 0 1 216.2,180.7\"/><text x=\"196.1\" y=\"184.6\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">38°</text><circle cx=\"232.0\" cy=\"193.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"242.0\" y=\"205.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text><circle cx=\"28.0\" cy=\"193.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"18.0\" y=\"205.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">Q</text><circle cx=\"87.9\" cy=\"80.4\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"87.9\" y=\"70.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">R</text><circle cx=\"152.9\" cy=\"193.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"152.9\" y=\"208.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"55.5\" cy=\"141.2\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"43.5\" y=\"139.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"182.9\" cy=\"154.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"193.9\" y=\"149.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text></svg>",
        "caption": {
         "en": "Not drawn to scale.",
         "zh": "圖形未必按比例繪畫。"
        }
       }
      ]
     },
     {
      "id": "ex1-m30",
      "type": "mc",
      "topic": "ex01",
      "unit": 14,
      "subtopic": "tangents",
      "difficulty": 3,
      "code": "EX1-Q30",
      "source": "S5 Term 1 Exam Practice 1 · Tangents to Circles",
      "stem": {
       "text": "In the figure, $ABC$ and $CDE$ are circles such that $ADC$ is a straight line. $PQ$ is the common tangent to the two circles at $C$. $AB$ is the tangent to the circle $CDE$ at $E$. If $\\angle ADE = 108^\\circ$ and $\\angle BCQ = 32^\\circ$, then $\\angle ABC =$",
       "en": "In the figure, $ABC$ and $CDE$ are circles such that $ADC$ is a straight line. $PQ$ is the common tangent to the two circles at $C$. $AB$ is the tangent to the circle $CDE$ at $E$. If $\\angle ADE = 108^\\circ$ and $\\angle BCQ = 32^\\circ$, then $\\angle ABC =$",
       "zh": "圖中 $ABC$ 及 $CDE$ 為兩個圓，且 $ADC$ 為一直線。$PQ$ 為該兩圓於 $C$ 的公切線。$AB$ 為圓 $CDE$ 於 $E$ 的切線。若 $\\angle ADE = 108^\\circ$ 及 $\\angle BCQ = 32^\\circ$，則 $\\angle ABC =$"
      },
      "options": {
       "A": "$32^\\circ$.",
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
          "zh": "第 1 步 · 求 $\\angle BAC$",
          "en": "Step 1 · Find $\\angle BAC$"
         },
         "math": "\\angle BAC=\\angle BCQ=32^\\circ",
         "zh": "找出切線與弦 $BC$ 形成的角。由交錯弓形圓周角定理，它等於 $A$ 處對着這條弦的角。",
         "en": "Find the angle between the tangent and chord $BC$. It equals the angle at $A$ standing on that chord in the alternate segment."
        },
        {
         "title": {
          "zh": "第 2 步 · 求 $\\angle AED$",
          "en": "Step 2 · Find $\\angle AED$"
         },
         "math": "\\angle AED=180^\\circ-108^\\circ-32^\\circ=40^\\circ",
         "zh": "$D$ 在 $AC$ 上，$E$ 在 $AB$ 上，$\\triangle ADE$ 在 $A$ 處的角就是剛才的 $32^\\circ$。用內角和求餘角。",
         "en": "Since $D$ lies on $AC$ and $E$ on $AB$, the angle at $A$ in $\\triangle ADE$ is $32^\\circ$. Subtract both known angles from $180^\\circ$."
        },
        {
         "title": {
          "zh": "第 3 步 · 求 $\\angle ECD$",
          "en": "Step 3 · Find $\\angle ECD$"
         },
         "math": "\\angle ECD=\\angle AED=40^\\circ",
         "zh": "找出切線與弦 $ED$ 形成的角。由交錯弓形圓周角定理，它等於 $C$ 處對着這條弦的角。",
         "en": "Find the angle between the tangent and chord $ED$. It equals the angle at $C$ standing on that chord in the alternate segment."
        },
        {
         "title": {
          "zh": "第 4 步 · 求 $\\angle CDE$",
          "en": "Step 4 · Find $\\angle CDE$"
         },
         "math": "\\angle CDE=180^\\circ-108^\\circ=72^\\circ",
         "zh": "在 $D$ 處，直線上的兩個鄰角合共 $180^\\circ$，扣去已知的一角。",
         "en": "The adjacent angles on the straight line at $D$ total $180^\\circ$. Subtract the known angle."
        },
        {
         "title": {
          "zh": "第 5 步 · 求 $\\angle ECQ$",
          "en": "Step 5 · Find $\\angle ECQ$"
         },
         "math": "\\angle ECQ=\\angle CDE=72^\\circ",
         "zh": "再看小圓的弦 $CE$ 和切線 $CQ$，交錯弓形內的角是 $\\angle CDE$。",
         "en": "Use chord $CE$ of the small circle and tangent $CQ$. The angle in the alternate segment is $\\angle CDE$."
        },
        {
         "title": {
          "zh": "第 6 步 · 求 $\\angle BCE$",
          "en": "Step 6 · Find $\\angle BCE$"
         },
         "math": "\\angle BCE=72^\\circ-32^\\circ=40^\\circ",
         "zh": "在 $C$ 處，從整個大角減去已知的小角，餘下就是 $\\angle BCE$。",
         "en": "At $C$, subtract the known smaller angle from the whole angle. The part left is $\\angle BCE$."
        },
        {
         "title": {
          "zh": "第 7 步 · 求 $\\angle ACB$",
          "en": "Step 7 · Find $\\angle ACB$"
         },
         "math": "\\angle ACB=40^\\circ+40^\\circ=80^\\circ",
         "zh": "$D$ 在 $CA$ 上。把 $CE$ 兩旁的角合起來，得到大三角形在 $C$ 處的角。",
         "en": "Point $D$ lies on $CA$. Add the angles on either side of $CE$ for the angle at $C$ in the large triangle."
        },
        {
         "title": {
          "zh": "第 8 步 · 求 $\\angle ABC$",
          "en": "Step 8 · Find $\\angle ABC$"
         },
         "math": "\\angle ABC=180^\\circ-32^\\circ-80^\\circ=68^\\circ",
         "zh": "只看 $\\triangle ABC$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $B$ 處的角。選 D。",
         "en": "Focus on $\\triangle ABC$. Subtract the two known angles from $180^\\circ$ to find the angle at $B$. Choose D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$32^\\circ$ 是 A 處的角，由切線與弦 BC 所夾的角得到。",
         "en": "The $32^\\circ$ angle is at A, obtained from the tangent and chord BC."
        },
        {
         "opt": "B",
         "zh": "誤把 $\\angle ABC$ 算成 $90^\\circ - 32^\\circ$。",
         "en": "Mistakenly assumed $\\angle ACB = 90^\\circ$."
        },
        {
         "opt": "C",
         "zh": "若取 $64^\\circ$，C 處應有 $84^\\circ$，與 $40^\\circ+40^\\circ$ 不符。",
         "en": "An answer of $64^\\circ$ would require $84^\\circ$ at C, contradicting $40^\\circ+40^\\circ$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "由 $68^\\circ$ 倒推 $\\angle ACB=180^\\circ-32^\\circ-68^\\circ=80^\\circ$，恰為兩個 $40^\\circ$ 之和。",
         "en": "Working back from $68^\\circ$ gives $\\angle ACB=180^\\circ-32^\\circ-68^\\circ=80^\\circ$, the sum of two $40^\\circ$ angles."
        }
       ],
       "tip": {
        "zh": "遇到公切線，每次先認清所用的圓和弦，再把切線角轉到同一圓周上。",
        "en": "For a common tangent, identify the circle and chord each time before transferring the angle to that circle."
       },
       "anim": {
        "circle": false,
        "points": {
         "C": {
          "centre": true
         },
         "O": {
          "at": 89.982279,
          "r": 1.05,
          "hidden": true
         },
         "M": {
          "at": 89.982279,
          "r": 0.570364,
          "hidden": true
         },
         "A": {
          "at": 111.982279,
          "r": 1.947086
         },
         "B": {
          "at": 31.982279,
          "r": 1.11283
         },
         "D": {
          "at": 111.982279,
          "r": 1.057665
         },
         "E": {
          "at": 71.982279,
          "r": 1.084897
         },
         "P": {
          "at": 179.982279,
          "r": 0.9
         },
         "Q": {
          "at": 359.982279,
          "r": 1.2
         }
        },
        "circles": [
         {
          "c": "O",
          "r": 1.05
         },
         {
          "c": "M",
          "r": 0.570364
         }
        ],
        "segments": [
         [
          "P",
          "Q"
         ],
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
          "C"
         ],
         [
          "D",
          "E"
         ],
         [
          "C",
          "E"
         ]
        ],
        "intro": {
         "zh": "兩圓於 $C$ 點內切並有公切線 $PQ$，直線 $ADC$ 與切線 $AEB$ 相交，已知 $\\angle ADE = 108^\\circ$ 及 $\\angle BCQ = 32^\\circ$。",
         "en": "Two circles have common tangent $PQ$ at $C$, $ADC$ is a straight line, $AB$ touches circle $CDE$ at $E$, $\\angle ADE = 108^\\circ$ and $\\angle BCQ = 32^\\circ$."
        },
        "givens": {
         "arcs": [
          [
           "D",
           "A",
           "E",
           "108°",
           "given",
           20
          ],
          [
           "C",
           "B",
           "Q",
           "32°",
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
          "ref": "(angle in the alternate segment)",
          "arcs": [
           [
            "A",
            "B",
            "C",
            "32°",
            "claim",
            28
           ]
          ],
          "zh": "找出切線與弦 $BC$ 形成的角。由交錯弓形圓周角定理，它等於 $A$ 處對着這條弦的角。",
          "en": "Find the angle between the tangent and chord $BC$. It equals the angle at $A$ standing on that chord in the alternate segment.",
          "mathLines": [
           "\\angle BAC=\\angle BCQ=32^\\circ"
          ]
         },
         {
          "ref": "(angle sum of a triangle)",
          "polygons": [
           [
            "A",
            "D",
            "E"
           ]
          ],
          "arcs": [
           [
            "E",
            "A",
            "D",
            "40°",
            "accent",
            26
           ]
          ],
          "zh": "$D$ 在 $AC$ 上，$E$ 在 $AB$ 上，$\\triangle ADE$ 在 $A$ 處的角就是剛才的 $32^\\circ$。用內角和求餘角。",
          "en": "Since $D$ lies on $AC$ and $E$ on $AB$, the angle at $A$ in $\\triangle ADE$ is $32^\\circ$. Subtract both known angles from $180^\\circ$.",
          "mathLines": [
           "\\angle AED=180^\\circ-108^\\circ-32^\\circ=40^\\circ"
          ]
         },
         {
          "ref": "(angle in the alternate segment)",
          "arcs": [
           [
            "C",
            "E",
            "D",
            "40°",
            "accent",
            32
           ]
          ],
          "zh": "找出切線與弦 $ED$ 形成的角。由交錯弓形圓周角定理，它等於 $C$ 處對着這條弦的角。",
          "en": "Find the angle between the tangent and chord $ED$. It equals the angle at $C$ standing on that chord in the alternate segment.",
          "mathLines": [
           "\\angle ECD=\\angle AED=40^\\circ"
          ]
         },
         {
          "ref": "(angles on a straight line)",
          "rays": [
           [
            "A",
            "D",
            "accent"
           ],
           [
            "D",
            "C",
            "accent"
           ]
          ],
          "zh": "在 $D$ 處，直線上的兩個鄰角合共 $180^\\circ$，扣去已知的一角。",
          "en": "The adjacent angles on the straight line at $D$ total $180^\\circ$. Subtract the known angle.",
          "mathLines": [
           "\\angle CDE=180^\\circ-108^\\circ=72^\\circ"
          ]
         },
         {
          "ref": "(angle in the alternate segment)",
          "rays": [
           [
            "E",
            "C",
            "accent"
           ],
           [
            "C",
            "Q",
            "accent"
           ]
          ],
          "zh": "再看小圓的弦 $CE$ 和切線 $CQ$，交錯弓形內的角是 $\\angle CDE$。",
          "en": "Use chord $CE$ of the small circle and tangent $CQ$. The angle in the alternate segment is $\\angle CDE$.",
          "mathLines": [
           "\\angle ECQ=\\angle CDE=72^\\circ"
          ]
         },
         {
          "arcs": [
           [
            "C",
            "B",
            "E",
            "40°",
            "claim",
            44
           ]
          ],
          "zh": "在 $C$ 處，從整個大角減去已知的小角，餘下就是 $\\angle BCE$。",
          "en": "At $C$, subtract the known smaller angle from the whole angle. The part left is $\\angle BCE$.",
          "mathLines": [
           "\\angle BCE=72^\\circ-32^\\circ=40^\\circ"
          ]
         },
         {
          "rays": [
           [
            "C",
            "A",
            "accent"
           ],
           [
            "C",
            "E",
            "accent"
           ],
           [
            "C",
            "B",
            "accent"
           ]
          ],
          "zh": "$D$ 在 $CA$ 上。把 $CE$ 兩旁的角合起來，得到大三角形在 $C$ 處的角。",
          "en": "Point $D$ lies on $CA$. Add the angles on either side of $CE$ for the angle at $C$ in the large triangle.",
          "mathLines": [
           "\\angle ACB=40^\\circ+40^\\circ=80^\\circ"
          ]
         },
         {
          "ref": "(angle sum of a triangle)",
          "polygons": [
           [
            "A",
            "B",
            "C"
           ]
          ],
          "arcs": [
           [
            "B",
            "A",
            "C",
            "68°",
            "claim",
            26
           ]
          ],
          "final": true,
          "answer": "∠ABC = 68° (D)",
          "zh": "只看 $\\triangle ABC$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $B$ 處的角。選 D。",
          "en": "Focus on $\\triangle ABC$. Subtract the two known angles from $180^\\circ$ to find the angle at $B$. Choose D.",
          "mathLines": [
           "\\angle ABC=180^\\circ-32^\\circ-80^\\circ=68^\\circ"
          ]
         }
        ],
        "cx": 198.774,
        "cy": 360.795,
        "r": 149.355,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "D",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"118.0\" r=\"84.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.5\"/><circle cx=\"130.0\" cy=\"156.4\" r=\"45.6\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.5\"/><line x1=\"71.6\" y1=\"57.6\" x2=\"205.5\" y2=\"154.8\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"205.5\" y1=\"154.8\" x2=\"130.0\" y2=\"202.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"71.6\" y1=\"57.6\" x2=\"130.0\" y2=\"202.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"98.3\" y1=\"123.5\" x2=\"156.8\" y2=\"119.5\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"156.8\" y1=\"119.5\" x2=\"130.0\" y2=\"202.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"56.0\" y1=\"202.0\" x2=\"204.0\" y2=\"202.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 191.9,163.3 A 16.0,16.0 0 0 1 192.6,145.4\"/><circle cx=\"71.6\" cy=\"57.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"60.6\" y=\"52.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"205.5\" cy=\"154.8\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"216.5\" y=\"156.8\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"130.0\" cy=\"202.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"130.0\" y=\"217.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"98.3\" cy=\"123.5\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"86.3\" y=\"128.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"156.8\" cy=\"119.5\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"159.8\" y=\"108.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text><text x=\"47.0\" y=\"214.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text><text x=\"213.0\" y=\"214.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">Q</text></svg>",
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
      "id": "ex1-m31",
      "type": "mc",
      "topic": "ex01",
      "unit": 11,
      "subtopic": "quadratic-inequalities",
      "difficulty": 3,
      "code": "EX1-Q31",
      "source": "S5 Term 1 Exam Practice 1 · Quadratic Inequalities",
      "stem": {
       "text": "Let $m$ be a constant. Find the range of values of $m$ such that $x^2+2mx+2m+3 > 0$ for any real number $x$.",
       "en": "Let $m$ be a constant. Find the range of values of $m$ such that $x^2+2mx+2m+3 > 0$ for any real number $x$.",
       "zh": "設 $m$ 為常數。求 $m$ 值的範圍，使得對任意實數 $x$，均有 $x^2+2mx+2m+3 > 0$。"
      },
      "options": {
       "A": "$-1 < m < 3$",
       "B": "$-3 < m < 1$",
       "C": "$m < -1$ or $m > 3$",
       "D": "$-1 \\le m \\le 3$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 判斷開口方向",
          "en": "Step 1 · Check the opening"
         },
         "math": "a=1>0",
         "zh": "要整條拋物線在軸上方，必須向上開口，二次項正好符合。",
         "en": "The entire graph must be above the axis. The positive leading coefficient gives the required upward opening."
        },
        {
         "title": {
          "zh": "第 2 步 · 選取判別式條件",
          "en": "Step 2 · Choose the discriminant condition"
         },
         "math": "\\Delta=b^2-4ac<0",
         "zh": "對每個實數都嚴格成立，圖像連碰到 $x$ 軸也不可以，所以沒有實根。",
         "en": "The strict inequality must hold for every real input. The graph cannot even touch the axis, so there are no real roots."
        },
        {
         "title": {
          "zh": "第 3 步 · 代入已知值",
          "en": "Step 3 · Substitute the known values"
         },
         "math": "(2m)^2-4(2m+3)<0",
         "zh": "按 $x^2$、$x$ 和常數項辨認三個係數，再代入判別式。",
         "en": "Read off the coefficients of $x^2$, $x$ and the constant term, then substitute."
        },
        {
         "title": {
          "zh": "第 4 步 · 整理同類項",
          "en": "Step 4 · Collect like terms"
         },
         "math": "4m^2-8m-12<0\nm^2-2m-3<0",
         "zh": "展開後每項除以 $4$，除以正數時方向不變。",
         "en": "Expand and divide each term by positive $4$, keeping the inequality direction."
        },
        {
         "title": {
          "zh": "第 5 步 · 找出因式",
          "en": "Step 5 · Find the factors"
         },
         "math": "(m+1)(m-3)<0",
         "zh": "找兩數相乘得 $-3$ 而相加得 $-2$，就是 $1$ 和 $-3$。",
         "en": "The numbers $1$ and $-3$ multiply to $-3$ and add to $-2$."
        },
        {
         "title": {
          "zh": "第 6 步 · 找出範圍",
          "en": "Step 6 · Find the interval"
         },
         "math": "-1<m<3",
         "zh": "兩因式異號時乘積才是負數，取兩根之間，不取端點。選 A。",
         "en": "The factors have opposite signs between the roots. Exclude the endpoints. Choose A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "試 $m=-2,x=0$ 得 $-1$，未能恆正。",
         "en": "With $m=-2,x=0$ the value is $-1$, so positivity fails."
        },
        {
         "opt": "C",
         "zh": "誤用了 $\\Delta > 0$（代表有兩個實根，會出現負函數值）。",
         "en": "Used $\\Delta > 0$ instead of $\\Delta < 0$."
        },
        {
         "opt": "D",
         "zh": "誤加上了等號（$m=-1$ 或 $3$ 時函數值可等於 $0$）。",
         "en": "Included equality, which allows the expression to touch $0$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "取 $m=2$ 得 $(x+2)^2+3>0$，取 $m=3$ 得 $(x+3)^2$ 可為零，只有 A 符合。",
         "en": "At $m=2$ the expression is $(x+2)^2+3>0$. At $m=3$, $(x+3)^2$ can vanish. Only A fits."
        }
       ],
       "tip": {
        "zh": "嚴格大於 $0$ 時拋物線不能觸及 $x$ 軸，故判別式必須嚴格小於 $0$（不能帶等號）。",
        "en": "Strict inequality $>0$ requires $\\Delta < 0$ strictly (without equality)."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "ex1-m32",
      "type": "mc",
      "topic": "ex01",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 3,
      "code": "EX1-Q32",
      "source": "S5 Term 1 Exam Practice 1 · Probability",
      "stem": {
       "text": "There are $8$ cans of apple juice and $5$ cans of orange juice in a bag. If $4$ cans are randomly chosen from the bag at the same time, find the probability that at most $2$ cans of orange juice are chosen.",
       "en": "There are $8$ cans of apple juice and $5$ cans of orange juice in a bag. If $4$ cans are randomly chosen from the bag at the same time, find the probability that at most $2$ cans of orange juice are chosen.",
       "zh": "袋中有 $8$ 罐蘋果汁及 $5$ 罐橙汁。若同時從袋中隨機選出 $4$ 罐，求選出至多 $2$ 罐橙汁的概率。"
      },
      "options": {
       "A": "$\\frac{17}{143}$",
       "B": "$\\frac{127}{143}$",
       "C": "$\\frac{126}{143}$",
       "D": "$\\frac{16}{143}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 找出所有可能",
          "en": "Step 1 · Count all outcomes"
         },
         "math": "C^{13}_4=715",
         "zh": "從十三個中同時選四個，沒有先後次序，用組合計總數。",
         "en": "Choose four from thirteen. Order does not matter, so count combinations."
        },
        {
         "title": {
          "zh": "第 2 步 · 先看相反情況",
          "en": "Step 2 · Consider the complement"
         },
         "math": "X=3\\text{ or }4",
         "zh": "設 $X$ 是橙汁罐數。「至多兩罐」只排除三罐和四罐。",
         "en": "Let $X$ count orange drinks. At most two excludes only three and four."
        },
        {
         "title": {
          "zh": "第 3 步 · 三罐橙汁和一罐蘋果汁",
          "en": "Step 3 · Three orange juices and one apple juice"
         },
         "math": "C^5_3 C^8_1=10\\times 8=80",
         "zh": "選三罐橙汁，餘下一罐要從八罐蘋果汁中選。",
         "en": "Choose three orange drinks and one of the eight apple drinks."
        },
        {
         "title": {
          "zh": "第 4 步 · 四罐全是橙汁",
          "en": "Step 4 · Four cans of orange juice"
         },
         "math": "C^5_4=5",
         "zh": "四罐全是橙汁，已經選滿四罐。",
         "en": "Four orange drinks fill all four places."
        },
        {
         "title": {
          "zh": "第 5 步 · 計算概率",
          "en": "Step 5 · Find the probability"
         },
         "math": "\\frac{80+5}{715}=\\frac{17}{143}",
         "zh": "兩類選法互斥，加起來再除以總數，得到超過兩個的概率。",
         "en": "Add the two disjoint counts and divide by the total for the probability of more than two."
        },
        {
         "title": {
          "zh": "第 6 步 · 用一減去補集概率",
          "en": "Step 6 · Subtract from one"
         },
         "math": "1 - \\frac{17}{143} = \\frac{126}{143}",
         "zh": "從 $1$ 扣去超過兩個的概率，便得到至多兩個的概率。選 C。",
         "en": "Subtract the probability of more than two from $1$ to get the probability of at most two. Choose C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "算出補集概率 $\\frac{17}{143}$ 後忘了用 $1$ 減去。",
         "en": "Forgot to subtract the complement $\\frac{17}{143}$ from $1$."
        },
        {
         "opt": "B",
         "zh": "漏了全為 $4$ 罐橙汁的 $C^5_4=5$ 種。",
         "en": "Missed the $C^5_4=5$ all-orange case."
        },
        {
         "opt": "D",
         "zh": "$16/143=80/715$ 只計三罐橙汁，且仍未取補集。",
         "en": "The value $16/143=80/715$ counts exactly three orange cans and still needs the complement step."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "直接數選 $0,1,2$ 罐橙汁，分別有 $70,280,280$ 組。$630/715=126/143$。",
         "en": "Count zero, one and two orange cans directly. The counts $70,280,280$ give $630/715=126/143$."
        }
       ],
       "tip": {
        "zh": "求「至多」時，先比較正面和補集各有多少種情況，選較少的一邊計算。",
        "en": "For “at most”, count the cases for the event and its complement first, then calculate the shorter list."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "ex1-m33",
      "type": "mc",
      "topic": "ex01",
      "unit": 16,
      "subtopic": "combination",
      "difficulty": 3,
      "code": "EX1-Q33",
      "source": "S5 Term 1 Exam Practice 1 · Combination",
      "stem": {
       "text": "A club consists of $7$ boys and $11$ girls. If a team of $6$ students is selected from the club and the team consists of at least one boy, how many different teams can be formed?",
       "en": "A club consists of $7$ boys and $11$ girls. If a team of $6$ students is selected from the club and the team consists of at least one boy, how many different teams can be formed?",
       "zh": "一個學會由 $7$ 名男生及 $11$ 名女生組成。若從中選出 $6$ 名學生組成一隊，且該隊至少有 $1$ 名男生，問可組成多少支不同的隊伍？"
      },
      "options": {
       "A": "$462$",
       "B": "$18\\,102$",
       "C": "$18\\,564$",
       "D": "$19\\,026$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 找出所有可能",
          "en": "Step 1 · Count all outcomes"
         },
         "math": "7+11=18",
         "zh": "先忽略性別限制，算出可供選擇的總人數。",
         "en": "Set aside the restriction first and count everyone available."
        },
        {
         "title": {
          "zh": "第 2 步 · 點算個數",
          "en": "Step 2 · Count the values"
         },
         "math": "C^{18}_6=18564",
         "zh": "同一隊只是改變次序仍是同一隊，所以用組合。",
         "en": "Reordering the same people gives the same team, so use combinations."
        },
        {
         "title": {
          "zh": "第 3 步 · 先看相反情況",
          "en": "Step 3 · Consider the complement"
         },
         "math": "C^{11}_6=462",
         "zh": "不符合「至少一名男生」的只有全女生隊，從十一名女生中選六人。",
         "en": "Only all-girl teams fail. Choose six from the eleven girls."
        },
        {
         "title": {
          "zh": "第 4 步 · 求差",
          "en": "Step 4 · Find the difference"
         },
         "math": "18\\,564 - 462 = 18\\,102",
         "zh": "題目問隊伍數目，從全部隊伍扣去不合資格的隊伍便可。選 B。",
         "en": "The question asks for a count. Subtract the excluded teams from the total. Choose B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "算出全女生的數量 $C^{11}_6=462$。",
         "en": "Found only the number of all-girl teams."
        },
        {
         "opt": "C",
         "zh": "直接用 $C^{18}_6$ 而忘了減去全女生的情況。",
         "en": "Forgot to subtract the all-girl combinations."
        },
        {
         "opt": "D",
         "zh": "$19026$ 超過所有隊伍的總數，限制條件只會減少選法。",
         "en": "The count $19026$ exceeds the unrestricted total. A restriction can only reduce it."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "把不合格的 $462$ 隊加回，$18102+462=18564$，回復總數。",
         "en": "Restore the excluded teams. The sum $18102+462=18564$ recovers the total."
        }
       ],
       "tip": {
        "zh": "「至少 1 名」幾乎總是用「全部組合 $-$ 零名」最快；小心不要把男生 $C^7_1$ 乘以剩下組合而重複計數。",
        "en": "For 'at least one', subtract the all-girl count from the total instead of multiplying $C^7_1\\times C^{17}_5$ (which overcounts)."
       }
      },
      "answer": "B",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "ex1-m34",
      "type": "mc",
      "topic": "ex01",
      "unit": 16,
      "subtopic": "permutation",
      "difficulty": 3,
      "code": "EX1-Q34",
      "source": "S5 Term 1 Exam Practice 1 · Permutation",
      "stem": {
       "text": "A queue is formed by $5$ boys and $3$ girls. If no two girls are next to each other, how many different queues can be formed?",
       "en": "A queue is formed by $5$ boys and $3$ girls. If no two girls are next to each other, how many different queues can be formed?",
       "zh": "$5$ 名男生與 $3$ 名女生排成一列。若沒有兩名女生相鄰，問可排成多少種不同的隊列？"
      },
      "options": {
       "A": "$720$",
       "B": "$2400$",
       "C": "$7200$",
       "D": "$14\\,400$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先處理限制",
          "en": "Step 1 · Start with the restriction"
         },
         "math": "5!=120",
         "zh": "女生不可相鄰，先排好五名男生做分隔。",
         "en": "To separate the girls, arrange the five boys first."
        },
        {
         "title": {
          "zh": "第 2 步 · 找出可用位置",
          "en": "Step 2 · Find the available positions"
         },
         "math": "4+2=6",
         "zh": "先數人與人之間的空隙，再加隊首和隊尾兩個位置。",
         "en": "Count the gaps between people and include a space at each end."
        },
        {
         "title": {
          "zh": "第 3 步 · 排列其餘位置",
          "en": "Step 3 · Fill the remaining positions"
         },
         "math": "P^6_3=6\\times 5\\times 4=120",
         "zh": "每個空隙最多放一人。依次安排剩餘的人，每次少一個空隙。",
         "en": "Use each gap at most once. Place the remaining people in turn, with one fewer gap each time."
        },
        {
         "title": {
          "zh": "第 4 步 · 運用乘法原理",
          "en": "Step 4 · Use the multiplication rule"
         },
         "math": "120\\times 120=14400",
         "zh": "第一組每一種排列，都可配上所有插入空隙的方法。選 D。",
         "en": "Each arrangement of the first group can be paired with every way of filling the gaps. Choose D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$5!3!=720$ 固定了女生佔用的空隙，漏了選空隙的 $20$ 種方法。",
         "en": "The count $5!3!=720$ fixes the occupied gaps and misses $20$ ways of choosing them."
        },
        {
         "opt": "B",
         "zh": "用了 $C^6_3$ 而忘記排列女生（$120\\times 20=2400$）。",
         "en": "Used $C^6_3$ instead of $P^6_3$."
        },
        {
         "opt": "C",
         "zh": "只數五個空隙會得 $120(5)(4)(3)=7200$。隊首與隊尾都可插人。",
         "en": "Using only five gaps gives $120(5)(4)(3)=7200$. Include both ends."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "先選三個空隙，再排女生，得 $120(20)(6)=14400$。",
         "en": "Choose three gaps and then order the girls to get $120(20)(6)=14400$."
        }
       ],
       "tip": {
        "zh": "$n$ 個人排好後會有 $n+1$ 個可插空的位置（含最前及最後）。",
        "en": "Arranging $n$ items creates $n+1$ available slots (including both ends)."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "ex1-m35",
      "type": "mc",
      "topic": "ex01",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 3,
      "code": "EX1-Q35",
      "source": "S5 Term 1 Exam Practice 1 · Probability",
      "stem": {
       "text": "A box contains $2$ white balls, $1$ yellow ball and $3$ red balls. A boy and a girl take turns to draw one ball randomly from the box with replacement until one of them draws a white ball or a yellow ball. The boy draws a ball first. Find the probability that the girl draws a white ball.",
       "en": "A box contains $2$ white balls, $1$ yellow ball and $3$ red balls. A boy and a girl take turns to draw one ball randomly from the box with replacement until one of them draws a white ball or a yellow ball. The boy draws a ball first. Find the probability that the girl draws a white ball.",
       "zh": "盒內有 $2$ 個白球、$1$ 個黃球及 $3$ 個紅球。一名男生與一名女生輪流從盒中隨機抽出一球（每次抽後放回），直至其中一人抽出白球或黃球為止。男生先抽，求女生抽出白球的概率。"
      },
      "options": {
       "A": "$\\frac{2}{9}$",
       "B": "$\\frac{1}{6}$",
       "C": "$\\frac{4}{9}$",
       "D": "$\\frac{1}{3}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 分開情況",
          "en": "Step 1 · List the cases"
         },
         "math": "P(R)=3/6=1/2,\\quad P(W)=2/6=1/3",
         "zh": "用 $R$ 表示紅球，$W$ 表示白球。只有抽到紅球才輪到下一人。",
         "en": "Use $R$ for red and $W$ for white. Only red passes the turn to the other player."
        },
        {
         "title": {
          "zh": "第 2 步 · 先紅後白",
          "en": "Step 2 · Red then white"
         },
         "math": "P(RW)=\\frac{1}{2}\\times \\frac{1}{3}=\\frac{1}{6}",
         "zh": "一輪是男生先抽、女生再抽。女生要在這輪抽中白球，男生必須先抽紅球。",
         "en": "A round starts with the boy. For the girl to draw white this round, the boy must draw red first."
        },
        {
         "title": {
          "zh": "第 3 步 · 兩次都是紅球",
          "en": "Step 3 · Two reds"
         },
         "math": "P(RR)=\\frac{1}{2}\\times \\frac{1}{2}=\\frac{1}{4}",
         "zh": "兩人都抽紅球才會回到起點。每次放回，盒內組合不變。",
         "en": "Only two reds return the game to its start. Replacement keeps the contents unchanged."
        },
        {
         "title": {
          "zh": "第 4 步 · 寫出關係式",
          "en": "Step 4 · Write the relationship"
         },
         "math": "p=\\frac{1}{6}+\\frac{1}{4}p",
         "zh": "設女生最後抽中白球的概率為 $p$。可以這輪成功，也可以兩紅後重新開始，成功機會仍是 $p$。",
         "en": "Let $p$ be the chance the girl eventually draws white. She succeeds this round or restarts after two reds with the same chance $p$."
        },
        {
         "title": {
          "zh": "第 5 步 · 移項",
          "en": "Step 5 · Move terms"
         },
         "math": "p-\\frac{1}{4}p=\\frac{1}{6}\n\\frac{3}{4}p=\\frac{1}{6}",
         "zh": "兩邊減去重來的那一項，左邊剩四分之三個 $p$。",
         "en": "Subtract the restart term from both sides. Three quarters of $p$ remain."
        },
        {
         "title": {
          "zh": "第 6 步 · 解方程",
          "en": "Step 6 · Solve the equation"
         },
         "math": "p=\\frac{1}{6}\\times \\frac{4}{3}=\\frac{2}{9}",
         "zh": "除以分數等於乘它的倒數，最後約簡。選 A。",
         "en": "Divide by the fraction by multiplying by its reciprocal, then simplify. Choose A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "只算了女生第一輪抽中白球（$\\frac{1}{2}\\times\\frac{1}{3}=\\frac{1}{6}$），忽略後續輪次。",
         "en": "Included only the girl's first turn ($\\frac{1}{6}$) and ignored later rounds."
        },
        {
         "opt": "C",
         "zh": "$4/9$ 是先抽的男生抽得白球的概率。女生要先等男生抽紅球，故再乘 $1/2$。",
         "en": "The boy starts, so $4/9$ is his probability of drawing white. For the girl, first require red from him and multiply by $1/2$."
        },
        {
         "opt": "D",
         "zh": "$1/3$ 把女生抽黃球也算作成功。她抽到停止球時，只有 $2/3$ 的機會是白球。",
         "en": "The value $1/3$ includes yellow. When the girl stops the game, only $2/3$ of those draws are white."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "女生先要等男生抽紅球，故她抽白球的總概率是男生的一半。終局為白球的概率是 $2/3$，女生佔其中三分之一，得 $2/9$。",
         "en": "The girl needs an initial red from the boy, so her white probability is half his. White accounts for $2/3$ of stopping draws. Her share is one third of that, or $2/9$."
        }
       ],
       "tip": {
        "zh": "放回後若輪次和球數都回復原狀，便把這條分枝的概率乘原來的成功概率 $p$。",
        "en": "When replacement restores both the turn and the contents, multiply that branch probability by the original success probability $p$."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "ex1-m36",
      "type": "mc",
      "topic": "ex01",
      "unit": 17,
      "subtopic": "probability",
      "difficulty": 3,
      "code": "EX1-Q36",
      "source": "S5 Term 1 Exam Practice 1 · Probability",
      "stem": {
       "text": "A box contains $4$ red cups, $3$ blue cups and $3$ green cups. If two cups are drawn randomly from the box one by one without replacement, find the probability that the two cups are of the same colour.",
       "en": "A box contains $4$ red cups, $3$ blue cups and $3$ green cups. If two cups are drawn randomly from the box one by one without replacement, find the probability that the two cups are of the same colour.",
       "zh": "盒內有 $4$ 隻紅杯、$3$ 隻藍杯及 $3$ 隻綠杯。若不放回地從盒中逐一隨機抽出兩隻杯，求兩隻杯顏色相同的概率。"
      },
      "options": {
       "A": "$\\frac{17}{50}$",
       "B": "$\\frac{4}{15}$",
       "C": "$\\frac{11}{15}$",
       "D": "$\\frac{1}{5}$"
      },
      "review": null,
      "solution": {
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 找出所有可能",
          "en": "Step 1 · Count all outcomes"
         },
         "math": "4+3+3=10",
         "zh": "先算總數。不放回，所以第二次的分母比第一次少一。",
         "en": "Count all items first. Without replacement the second denominator is one smaller."
        },
        {
         "title": {
          "zh": "第 2 步 · 兩次都抽到紅杯",
          "en": "Step 2 · Two red cups"
         },
         "math": "\\frac{4}{10}\\times \\frac{3}{9}=\\frac{12}{90}",
         "zh": "先算兩隻紅杯。第一隻是紅杯後，只剩三隻紅杯。",
         "en": "Start with two red cups. After the first red, three red cups remain."
        },
        {
         "title": {
          "zh": "第 3 步 · 兩次都抽到藍杯",
          "en": "Step 3 · Two blue cups"
         },
         "math": "\\frac{3}{10}\\times \\frac{2}{9}=\\frac{6}{90}",
         "zh": "改算兩隻藍杯，藍杯由三隻減至兩隻。",
         "en": "For two blue cups, the blue count drops from three to two."
        },
        {
         "title": {
          "zh": "第 4 步 · 兩次都抽到綠杯",
          "en": "Step 4 · Two green cups"
         },
         "math": "\\frac{3}{10}\\times \\frac{2}{9}=\\frac{6}{90}",
         "zh": "綠杯和藍杯一樣多，所以兩隻綠杯的概率相同。",
         "en": "There are as many green cups as blue cups, so the two probabilities match."
        },
        {
         "title": {
          "zh": "第 5 步 · 求和",
          "en": "Step 5 · Add the terms"
         },
         "math": "\\frac{12+6+6}{90}=\\frac{4}{15}",
         "zh": "三種同色情況不會同時出現，把它們的概率相加。選 B。",
         "en": "The three matching colours are mutually exclusive. Add their probabilities. Choose B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤當成有放回而算成 $\\frac{4^2+3^2+3^2}{10^2}=\\frac{17}{50}$。",
         "en": "Treated the draws as with replacement ($\\frac{34}{100}=\\frac{17}{50}$)."
        },
        {
         "opt": "C",
         "zh": "求成兩隻杯顏色不同的概率 $1-\\frac{4}{15}=\\frac{11}{15}$。",
         "en": "Found the probability of different colours instead."
        },
        {
         "opt": "D",
         "zh": "$1/5=9/45$ 少了三對，兩組各有三隻杯的顏色都要計入。",
         "en": "The value $1/5=9/45$ misses three pairs. Count both groups of three cups."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "不計次序時共有 $45$ 對，同色有 $6+3+3=12$ 對，得 $12/45=4/15$。",
         "en": "Ignoring order gives $45$ pairs, of which $6+3+3=12$ match in colour. Thus $12/45=4/15$."
        }
       ],
       "tip": {
        "zh": "「逐一抽不放回」第二次分母要減 $1$（$10\\to 9$），同色分子也要減 $1$。",
        "en": "Without replacement, reduce both the denominator ($10\\to 9$) and the matching colour count by $1$ on the second draw."
       }
      },
      "answer": "B",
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
