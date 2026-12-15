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
          "zh": "第 1 步 · 全部搬到同一邊",
          "en": "Step 1 · Move all terms to one side"
         },
         "math": "(x-k)(3x-3k)-6(x-k)=0",
         "zh": "切勿直接把兩邊除以 $(x-k)$，否則會漏掉 $x=k$ 這個根。先把右邊移到左邊。",
         "en": "Do not divide both sides by $(x-k)$, or you will lose the root $x=k$. Move all terms to the left side first."
        },
        {
         "title": {
          "zh": "第 2 步 · 抽公因式並因式分解",
          "en": "Step 2 · Factorise out the common factor"
         },
         "math": "(x-k)[3(x-k)-6]=0\n\\Rightarrow 3(x-k)(x-k-2)=0",
         "zh": "抽出公因式 $(x-k)$ 後化簡中括號，得 $3(x-k)(x-k-2)=0$。",
         "en": "Factor out $(x-k)$ and simplify the bracket to obtain $3(x-k)(x-k-2)=0$."
        },
        {
         "title": {
          "zh": "第 3 步 · 求全部實根",
          "en": "Step 3 · Solve each factor"
         },
         "math": "x=k \\text{ or } x=k+2",
         "zh": "令兩個一次因式分別等於 $0$，得 $x=k$ 或 $x=k+2$。答案是 C。",
         "en": "Setting each linear factor to zero gives $x=k$ or $x=k+2$. The answer is C."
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
          "zh": "第 1 步 · 判斷開口方向與 $x$ 軸截距",
          "en": "Step 1 · Read opening direction and $x$-intercepts"
         },
         "math": "a>0, \\quad x=-4 \\text{ or } x=1",
         "zh": "拋物線開口向上，故 $x^2$ 係數為正；圖像與 $x$ 軸交於 $-4$ 及 $1$。",
         "en": "The parabola opens upward, so the coefficient of $x^2$ is positive, and its $x$-intercepts are $-4$ and $1$."
        },
        {
         "title": {
          "zh": "第 2 步 · 寫出截距式並展開",
          "en": "Step 2 · Expand from factorised form"
         },
         "math": "y=(x+4)(x-1)=x^2+3x-4",
         "zh": "每個截點 $r$ 給出因式 $x-r$，再按選項和開口方向定首項係數。由兩根得 $y=(x+4)(x-1)=x^2+3x-4$（$y$ 截距為 $-4<0$，與圖吻合）。答案是 B。",
         "en": "Each intercept $r$ gives a factor $x-r$. Use the choices and opening direction for the leading coefficient. From the roots we get $y=(x+4)(x-1)=x^2+3x-4$, whose negative $y$-intercept matches the graph. The answer is B."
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
          "zh": "第 1 步 · 列出判別式等於零",
          "en": "Step 1 · Set the discriminant to zero"
         },
         "math": "\\Delta=(-4k)^2-4(2)(9k)=0",
         "zh": "重根表示兩個解重合，求根公式中的根號部分須為零。方程有重根，表示判別式 $\\Delta = b^2-4ac = 0$。",
         "en": "Equal roots coincide, so the square-root term in the quadratic formula must vanish. Equal roots occur when the discriminant $\\Delta = b^2-4ac = 0$."
        },
        {
         "title": {
          "zh": "第 2 步 · 化簡並抽公因式求解",
          "en": "Step 2 · Simplify and factorise"
         },
         "math": "16k^2-72k=0\n\\Rightarrow 8k(2k-9)=0\n\\Rightarrow k=0 \\text{ or } k=\\frac{9}{2}",
         "zh": "整理得 $8k(2k-9)=0$，故 $k=0$ 或 $k=\\frac{9}{2}$（題目沒有規定 $k\\ne 0$）。答案是 D。",
         "en": "Simplifying gives $8k(2k-9)=0$, so $k=0$ or $k=\\frac{9}{2}$ since $k$ is not restricted to be non-zero. The answer is D."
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
          "zh": "第 1 步 · 求已知直線的斜率",
          "en": "Step 1 · Find the slope of the given line"
         },
         "math": "3x-5y+10=0\n\\Rightarrow y=\\frac{3}{5}x+2",
         "zh": "將已知方程改寫成斜截式 $y=mx+c$，讀出斜率為 $\\frac{3}{5}$。",
         "en": "Rewrite the given equation in slope-intercept form to read its slope as $\\frac{3}{5}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 取負倒數並代入 $y$ 截距",
          "en": "Step 2 · Take the negative reciprocal and use the $y$-intercept"
         },
         "math": "m_L=-\\frac{5}{3}\ny=-\\frac{5}{3}x-2\n\\Rightarrow 5x+3y+6=0",
         "zh": "已知斜率非零，垂線的斜率是它的負倒數。垂直線斜率為 $-\\frac{5}{3}$，配合 $y$ 截距 $-2$ 得 $y=-\\frac{5}{3}x-2$，化簡為 $5x+3y+6=0$。答案是 A。",
         "en": "For a nonzero slope, take its negative reciprocal for the perpendicular. The perpendicular slope is $-\\frac{5}{3}$. Using $y$-intercept $-2$ gives $y=-\\frac{5}{3}x-2$, which rearranges to $5x+3y+6=0$. The answer is A."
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
          "zh": "第 1 步 · 改寫為斜截式讀出斜率與截距",
          "en": "Step 1 · Rewrite in slope-intercept form"
         },
         "math": "L_1: y=-ax+b, \\qquad L_2: y=-cx+d",
         "zh": "先把 $y$ 單獨放在左邊，留意移項後 $x$ 的係數變號。兩條線的斜率分別是 $-a$ 與 $-c$，而 $y$ 截距分別是 $b$ 與 $d$。",
         "en": "Isolate $y$ first. Moving the term in $x$ across changes its sign. The slopes of $L_1$ and $L_2$ are $-a$ and $-c$, and their $y$-intercepts are $b$ and $d$ respectively."
        },
        {
         "title": {
          "zh": "第 2 步 · 逐項判斷 I 至 IV 的正誤",
          "en": "Step 2 · Check statements I to IV"
         },
         "math": "-a<0\n\\Rightarrow a>0\n-c>0\n\\Rightarrow c<0\nb>0>d\n\\Rightarrow b>d, \\; ad<0",
         "zh": "$L_1$ 斜率為負且 $y$ 截距為正，故 $a>0$、$b>0$（I 正確）；$L_2$ 斜率為正且 $y$ 截距為負，故 $c<0$、$d<0$（II、III 正確）。由於 $a>0$ 而 $d<0$，故 $ad<0$，IV 錯誤。答案是 B。",
         "en": "$L_1$ has negative slope and positive $y$-intercept, so $a>0$ and $b>0$ (I is true). $L_2$ has positive slope and negative $y$-intercept, so $c<0$ and $d<0$ (II and III are true). Since $a>0$ and $d<0$, $ad<0$, so IV is false. The answer is B."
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
          "zh": "第 1 步 · 用餘式定理求 $k$",
          "en": "Step 1 · Find $k$ using the remainder theorem"
         },
         "math": "P(-1)=(-1)^{2027}-4(-1)+k=7\n\\Rightarrow -1+4+k=7\n\\Rightarrow k=4",
         "zh": "除以 $x+1$ 餘 $7$，即 $P(-1)=7$；留意 $2027$ 是奇數，故 $(-1)^{2027}=-1$，解得 $k=4$。",
         "en": "Since the remainder upon dividing by $x+1$ is $7$, $P(-1)=7$. As $2027$ is odd, $(-1)^{2027}=-1$, giving $k=4$."
        },
        {
         "title": {
          "zh": "第 2 步 · 計算 $P(1)$",
          "en": "Step 2 · Evaluate $P(1)$"
         },
         "math": "P(1)=1^{2027}-4(1)+4=1",
         "zh": "除以 $x-1$ 的餘數為 $P(1)=1-4+4=1$。答案是 A。",
         "en": "The remainder when divided by $x-1$ is $P(1)=1-4+4=1$. The answer is A."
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
          "zh": "第 1 步 · 分別解兩條一次不等式",
          "en": "Step 1 · Solve each linear inequality"
         },
         "math": "3x-6 \\ge x+4\n\\Rightarrow 2x \\ge 10\n\\Rightarrow x \\ge 5\n2x < -6\n\\Rightarrow x < -3",
         "zh": "「或」表示符合其中一式便可。先分別解出 $x\\ge5$ 和 $x<-3$。",
         "en": "With “or”, either inequality is sufficient. Solve separately to get $x\\ge5$ and $x<-3$."
        },
        {
         "title": {
          "zh": "第 2 步 · 取「或」的聯集",
          "en": "Step 2 · Take the union for 'or'"
         },
         "math": "x < -3 \\text{ or } x \\ge 5",
         "zh": "兩段沒有重疊，「或（or）」直接保留兩側範圍。答案是 C。",
         "en": "The two rays are disjoint, so 'or' takes their union: $x < -3$ or $x \\ge 5$. The answer is C."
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
          "zh": "第 1 步 · 觀察圖像與 $x$ 軸的位置關係",
          "en": "Step 1 · Observe the graph relative to the $x$-axis"
         },
         "math": "y\n= ax^2+bx+c \\ge 0 \\text{ for all } x \\in \\mathbb{R}",
         "zh": "不等式比較的是 $y$ 和零，所以先看曲線與橫軸的相對位置。拋物線開口向上，且頂點剛好在 $(3,0)$ 與 $x$ 軸相切，表示對所有實數 $x$，圖像上的點都在 $x$ 軸上或其上方。",
         "en": "The inequality compares $y$ with zero, so read the curve relative to the horizontal axis. The parabola opens upward and touches the $x$-axis at $(3,0)$, so every point on the curve lies on or above the $x$-axis."
        },
        {
         "title": {
          "zh": "第 2 步 · 檢查等號是否包含切點",
          "en": "Step 2 · Check whether the tangent point is included"
         },
         "math": "y(3)=0 \\ge 0 \\; (\\text{true})",
         "zh": "不等號為 $\\ge 0$，包含等於 $0$ 的切點 $x=3$，因此解為所有實數 $x$。答案是 D。",
         "en": "Since the inequality is $\\ge 0$, the point $x=3$ where $y=0$ is included, so all real values of $x$ satisfy it. The answer is D."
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
          "zh": "第 1 步 · 分別解兩條不等式",
          "en": "Step 1 · Solve both inequalities"
         },
         "math": "-3x \\ge -9\n\\Rightarrow x \\le 3\n5x > -15\n\\Rightarrow x > -3",
         "zh": "兩式須同時成立。第一式除以 $-3$ 要反向，第二式除以 $5$ 保持方向。",
         "en": "Both inequalities must hold. Division by $-3$ reverses the first sign, while division by $5$ preserves the second."
        },
        {
         "title": {
          "zh": "第 2 步 · 取交集並數出正整數解",
          "en": "Step 2 · Take the intersection and count positive integers"
         },
         "math": "-3 < x \\le 3\n\\Rightarrow x \\in \\{1, 2, 3\\}",
         "zh": "「及（and）」取交集得 $-3 < x \\le 3$，當中的正整數為 $1, 2, 3$，共 $3$ 個。答案是 B。",
         "en": "Taking the intersection gives $-3 < x \\le 3$. The positive integers in this range are $1, 2, 3$, giving $3$ solutions. The answer is B."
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
          "zh": "第 1 步 · 設變分方程並求常數 $k$",
          "en": "Step 1 · Set up the variation equation and find $k$"
         },
         "math": "y=\\frac{kx}{z^2}\n\\Rightarrow 6=\\frac{k(12)}{2^2}\n\\Rightarrow k=2",
         "zh": "題目說隨 $z^2$ 反變，所以把整個平方放在分母。設 $y=\\frac{kx}{z^2}$（$k\\ne 0$），代入 $x=12, z=2, y=6$ 得 $k=2$。",
         "en": "Inverse variation with $z^2$ places the whole square in the denominator. Let $y=\\frac{kx}{z^2}$ ($k\\ne 0$). Substituting $x=12, z=2, y=6$ yields $k=2$."
        },
        {
         "title": {
          "zh": "第 2 步 · 代入新值求 $z$",
          "en": "Step 2 · Substitute the new values to find $z$"
         },
         "math": "6=\\frac{2(27)}{z^2}\n\\Rightarrow z^2=9\n\\Rightarrow z=3 \\; (z>0)",
         "zh": "代入 $x=27, y=6$ 得 $z^2=9$，因 $z>0$ 故 $z=3$。答案是 C。",
         "en": "Substituting $x=27, y=6$ gives $z^2=9$, so $z=3$ since $z>0$. The answer is C."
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
          "zh": "第 1 步 · 寫出變分公式",
          "en": "Step 1 · Write the variation formula"
         },
         "math": "p=\\frac{k x^2}{\\sqrt{y}}\n\\Rightarrow \\frac{p\\sqrt{y}}{x^2}=k",
         "zh": "在 $y>0$ 且 $x\\ne0$ 時才可作以下除法。由題意設 $p=\\frac{kx^2}{\\sqrt{y}}$（$k$ 為非零常數），移項得 $\\frac{p\\sqrt{y}}{x^2}=k$。",
         "en": "These divisions require $y>0$ and $x\\ne0$. Write $p=\\frac{kx^2}{\\sqrt{y}}$ for a non-zero constant $k$, so $\\frac{p\\sqrt{y}}{x^2}=k$."
        },
        {
         "title": {
          "zh": "第 2 步 · 兩邊平方消去根號",
          "en": "Step 2 · Square both sides to remove the radical"
         },
         "math": "\\left(\\frac{p\\sqrt{y}}{x^2}\\right)^2\n= \\frac{p^2 y}{x^4}\n= k^2",
         "zh": "把常數式兩邊平方後仍為常數，得 $\\frac{p^2 y}{x^4}$ 必為常數。答案是 D。",
         "en": "Squaring a constant still gives a constant, so $\\frac{p^2 y}{x^4}$ must be constant. The answer is D."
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
          "zh": "第 1 步 · 利用 $\\triangle OAE$ 的外角求 $\\angle OAD$",
          "en": "Step 1 · Find $\\angle OAD$ using the exterior angle"
         },
         "math": "\\angle OAE + \\angle AOE = \\angle AEC\n\\Rightarrow \\angle OAE\n= 106^\\circ - 76^\\circ\n= 30^\\circ",
         "zh": "$\\angle AEC$ 是 $\\triangle OAE$ 的外角，故 $\\angle OAD = 106^\\circ - 76^\\circ = 30^\\circ$。",
         "en": "Since $\\angle AEC$ is an exterior angle of $\\triangle OAE$, $\\angle OAD = 106^\\circ - 76^\\circ = 30^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 等腰半徑三角形求 $\\angle COD$",
          "en": "Step 2 · Use isosceles $\\triangle OAD$ to find $\\angle COD$"
         },
         "math": "\\angle ODA = \\angle OAD = 30^\\circ\n\\Rightarrow \\angle AOD\n= 180^\\circ - 2(30^\\circ)\n= 120^\\circ\n\\Rightarrow \\angle COD\n= 120^\\circ - 76^\\circ\n= 44^\\circ",
         "zh": "由於 $OA=OD$（半徑），$\\angle AOD = 120^\\circ$，因此 $\\angle COD = 120^\\circ - 76^\\circ = 44^\\circ$。",
         "en": "Since $OA=OD$ (radii), $\\angle AOD = 120^\\circ$, so $\\angle COD = 120^\\circ - 76^\\circ = 44^\\circ$."
        },
        {
         "title": {
          "zh": "第 3 步 · 同弧所對的圓周角等於圓心角的一半",
          "en": "Step 3 · Apply angle at circumference half angle at centre"
         },
         "math": "\\angle CBD\n= \\frac{1}{2}\\angle COD\n= 22^\\circ",
         "zh": "圓周角 $\\angle CBD$ 與圓心角 $\\angle COD$ 同對弧 $CD$，故 $\\angle CBD = \\frac{1}{2}(44^\\circ) = 22^\\circ$。答案是 A。",
         "en": "Since $\\angle CBD$ and $\\angle COD$ subtend the same arc $CD$, $\\angle CBD = \\frac{1}{2}(44^\\circ) = 22^\\circ$. The answer is A."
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
          "zh": "看三角形 OAE 的外角。扣去 O 處的角，就得到 A 處的角。",
          "en": "Use the exterior angle of triangle OAE. Subtract the angle at O to find the angle at A.",
          "mathLines": [
           "\\angle OAE = 106^\\circ - 76^\\circ = 30^\\circ"
          ],
          "ref": "(ext. ∠ of △)",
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
          ]
         },
         {
          "zh": "OA 和 OD 是半徑，底角相等。從頂角扣去 AOC 的部分。",
          "en": "Equal radii OA and OD give equal base angles. Remove angle AOC from the apex angle.",
          "mathLines": [
           "\\angle AOD = 180^\\circ - 2(30^\\circ) = 120^\\circ",
           "\\angle COD = 120^\\circ - 76^\\circ = 44^\\circ"
          ],
          "ref": "(base ∠s, isos. △; ∠ sum of △)",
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
          "arcs": [
           [
            "O",
            "C",
            "D",
            "44°",
            "accent",
            34
           ]
          ]
         },
         {
          "zh": "兩角同對弧 CD。由圓心轉到圓周，角度減半。",
          "en": "Both angles subtend arc CD. Halve the central angle at the circumference.",
          "mathLines": [
           "\\angle CBD = \\frac{1}{2}(44^\\circ) = 22^\\circ"
          ],
          "ref": "(∠ at centre twice ∠ at circumference)",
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
          "answer": "∠CBD = 22° (A)"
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
          "zh": "第 1 步 · 設角平分線並用圓內接四邊形求 $\\angle ADC$",
          "en": "Step 1 · Express $\\angle ADC$ via cyclic quad $ABCD$"
         },
         "math": "\\text{Let } \\angle BAC=\\angle CAD=x. \\quad \\angle ABC\n= 180^\\circ - x - 30^\\circ\n\\Rightarrow \\angle ADC = x + 30^\\circ",
         "zh": "設 $\\angle BAC = \\angle CAD = x$。在 $\\triangle ABC$ 中 $\\angle ABC = 150^\\circ - x$，由圓內接四邊形對角互補得 $\\angle ADC = x + 30^\\circ$。",
         "en": "Let $\\angle BAC = \\angle CAD = x$. In $\\triangle ABC$, $\\angle ABC = 150^\\circ - x$, so by opposite angles of cyclic quad $ABCD$, $\\angle ADC = x + 30^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 利用平行線與圓內接四邊形 $AEDC$ 列方程",
          "en": "Step 2 · Use parallel lines and cyclic quad $AEDC$"
         },
         "math": "\\angle ADE=\\angle CAD=x\n\\angle EDC=x+(x+30^\\circ)\n(30^\\circ+x)+(2x+30^\\circ)=180^\\circ\n3x=120^\\circ\n\\Rightarrow x=40^\\circ",
         "zh": "由平行線內錯角得 $\\angle ADE=x$。把 D 處的兩角相加得 $\\angle EDC=2x+30^\\circ$。它與 $\\angle EAC$ 是圓內接四邊形的對角，故兩者之和為 $180^\\circ$。",
         "en": "Alternate angles give $\\angle ADE=x$. Adding the two angles at D gives $\\angle EDC=2x+30^\\circ$. It is opposite $\\angle EAC$ in the cyclic quadrilateral, so their sum is $180^\\circ$."
        },
        {
         "title": {
          "zh": "第 3 步 · 計算 $\\angle ADC$",
          "en": "Step 3 · Compute $\\angle ADC$"
         },
         "math": "\\angle ADC\n= 40^\\circ + 30^\\circ\n= 70^\\circ",
         "zh": "代回得 $\\angle ADC = 40^\\circ + 30^\\circ = 70^\\circ$。答案是 C。",
         "en": "Substituting back gives $\\angle ADC = 40^\\circ + 30^\\circ = 70^\\circ$. The answer is C."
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
          "zh": "AC 平分 A 處的角，設兩半各為 $x$。用三角形 ABC 和圓內接四邊形的對角關係。",
          "en": "Let each half at A be $x$. Use triangle ABC and the supplementary opposite angles of ABCD.",
          "mathLines": [
           "\\angle ABC = 150^\\circ - x",
           "\\angle ADC = x + 30^\\circ"
          ],
          "ref": "(∠ sum of △; opp. ∠s, cyclic quad.)",
          "polygons": [
           [
            "A",
            "B",
            "C"
           ]
          ],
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
          ]
         },
         {
          "zh": "由平行線內錯角得 ADE 也是 $x$。把 EAC 和 EDC 這對對角相加。",
          "en": "Alternate angles make angle ADE equal to $x$. Add the opposite angles EAC and EDC.",
          "mathLines": [
           "(30^\\circ + x) + (2x + 30^\\circ) = 180^\\circ",
           "\\Rightarrow x = 40^\\circ"
          ],
          "ref": "(alt. ∠s, AC // ED; opp. ∠s, cyclic quad.)",
          "polygons": [
           [
            "A",
            "E",
            "D",
            "C"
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
          ]
         },
         {
          "zh": "求得的是半角，代回第一步才得到所求的角。",
          "en": "The value found is a half-angle. Substitute it into the first step to obtain the target.",
          "mathLines": [
           "\\angle ADC = 40^\\circ + 30^\\circ = 70^\\circ"
          ],
          "ref": "(∠ sum)",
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
          "answer": "∠ADC = 70° (C)"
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
          "zh": "第 1 步 · 圓心至弦中點連線垂直於弦",
          "en": "Step 1 · Line from centre to mid-point of chord"
         },
         "math": "OM \\perp BC\n\\Rightarrow MC\n= \\sqrt{10^2-6^2}\n= 8\\text{ cm}",
         "zh": "因 $BM=MC$，故 $OM \\perp BC$。在直角 $\\triangle OMC$ 中，由畢氏定理得 $MC=8\\text{ cm}$。",
         "en": "Since $BM=MC$, $OM \\perp BC$. By Pythagoras' theorem in $\\triangle OMC$, $MC=\\sqrt{10^2-6^2}=8\\text{ cm}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 計算 $AM$ 與 $AC$",
          "en": "Step 2 · Find $AM$ and $AC$"
         },
         "math": "AM = OA + OM = 10 + 6 = 16\\text{ cm}\nAC\n= \\sqrt{16^2+8^2}\n= 8\\sqrt{5}\\text{ cm}",
         "zh": "半徑 $OA=OC=10\\text{ cm}$，故 $AM=16\\text{ cm}$。在直角 $\\triangle AMC$ 中，$AC=\\sqrt{16^2+8^2}=8\\sqrt{5}\\text{ cm}$。答案是 D。",
         "en": "Since radius $OA=OC=10\\text{ cm}$, $AM=16\\text{ cm}$. In right $\\triangle AMC$, $AC=\\sqrt{16^2+8^2}=8\\sqrt{5}\\text{ cm}$. The answer is D."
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
          "zh": "M 是弦中點，OM 垂直 BC。先在直角三角形 OMC 求半弦。",
          "en": "M bisects the chord, so OM is perpendicular to BC. Find the half-chord in right triangle OMC.",
          "mathLines": [
           "MC = \\sqrt{10^2 - 6^2} = 8\\text{ cm}"
          ],
          "ref": "(line joining centre to mid-pt. of chord ⊥ chord)",
          "polygons": [
           [
            "O",
            "M",
            "C"
           ]
          ],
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
          ]
         },
         {
          "zh": "O 在 A、M 之間。先求整段 AM，再用畢氏定理求斜邊 AC。",
          "en": "O lies between A and M. Find AM first, then use Pythagoras for hypotenuse AC.",
          "mathLines": [
           "AM = 10 + 6 = 16\\text{ cm}",
           "AC = \\sqrt{16^2 + 8^2} = 8\\sqrt{5}\\text{ cm}"
          ],
          "ref": "(Pyth. theorem)",
          "radii": [
           "A",
           "C"
          ],
          "polygons": [
           [
            "A",
            "M",
            "C"
           ]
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
          "final": true,
          "answer": "AC = 8√5 cm (D)"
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
          "zh": "第 1 步 · 利用圓心等腰三角形求 $\\angle BAP$",
          "en": "Step 1 · Find $\\angle BAP$ from equal radii"
         },
         "math": "\\angle BAP = \\angle ABE = 42^\\circ",
         "zh": "兩條直徑交於圓心 O。因 $OA=OB$，$\\triangle AOB$ 的兩底角相等。P 在 AC 上，而 O 在 BE 上，故 $\\angle BAP=\\angle ABE=42^\\circ$。",
         "en": "The diameters meet at O. Since $OA=OB$, triangle AOB has equal base angles. P lies on AC and O lies on BE, so $\\angle BAP=\\angle ABE=42^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 利用外角求 $\\angle APD$",
          "en": "Step 2 · Find $\\angle APD$ using exterior angle of $\\triangle ABP$"
         },
         "math": "\\angle ABD\n= 42^\\circ + 20^\\circ\n= 62^\\circ\n\\Rightarrow \\angle APD\n= \\angle BAP + \\angle ABD\n= 42^\\circ + 62^\\circ\n= 104^\\circ",
         "zh": "$\\angle APD$ 是 $\\triangle ABP$ 的外角，故 $\\angle APD = 42^\\circ + (42^\\circ+20^\\circ) = 104^\\circ$。答案是 B。",
         "en": "$\\angle APD$ is an exterior angle of $\\triangle ABP$, so $\\angle APD = 42^\\circ + (42^\\circ+20^\\circ) = 104^\\circ$. The answer is B."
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
          "zh": "兩條直徑交於 O。連接半徑 OA、OB，利用等腰三角形的底角相等。",
          "en": "The diameters meet at O. Radii OA and OB give equal base angles in triangle AOB.",
          "mathLines": [
           "\\angle BAP = \\angle ABE = 42^\\circ"
          ],
          "ref": "(base ∠s, isos. △)",
          "show": [
           "O"
          ],
          "radii": [
           "A",
           "B"
          ],
          "arcs": [
           [
            "A",
            "B",
            "P",
            "42°",
            "claim",
            28
           ]
          ]
         },
         {
          "zh": "把 B 處兩角合併，再用三角形 ABP 的外角定理。",
          "en": "Combine the two angles at B and use the exterior angle of triangle ABP.",
          "mathLines": [
           "\\angle ABD = 42^\\circ + 20^\\circ = 62^\\circ",
           "\\angle APD = 42^\\circ + 62^\\circ = 104^\\circ"
          ],
          "ref": "(ext. ∠ of △)",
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
          "answer": "∠APD = 104° (B)"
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
          "zh": "第 1 步 · 同弓形圓周角與三角形外角求 $\\angle RQS$",
          "en": "Step 1 · Find $\\angle RQS$ via same segment and exterior angle"
         },
         "math": "\\angle PRQ = \\angle PSQ = 38^\\circ\n\\angle RQS\n= \\angle PTQ - \\angle PRQ\n= 72^\\circ - 38^\\circ\n= 34^\\circ",
         "zh": "由同弓形內的圓周角得 $\\angle PRQ = 38^\\circ$，再以 $\\angle PTQ$ 為 $\\triangle QTR$ 的外角求出 $\\angle RQS = 34^\\circ$。",
         "en": "Angles in the same segment give $\\angle PRQ = 38^\\circ$. Since $\\angle PTQ$ is an exterior angle of $\\triangle QTR$, $\\angle RQS = 72^\\circ - 38^\\circ = 34^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 利用半圓上的圓周角求 $\\angle PQS$",
          "en": "Step 2 · Use angle in semi-circle"
         },
         "math": "\\angle PQR = 90^\\circ\n\\Rightarrow \\angle PQS\n= 90^\\circ - 34^\\circ\n= 56^\\circ",
         "zh": "因 $PR$ 是直徑，故 $\\angle PQR = 90^\\circ$，因此 $\\angle PQS = 90^\\circ - 34^\\circ = 56^\\circ$。答案是 A。",
         "en": "Since $PR$ is a diameter, $\\angle PQR = 90^\\circ$, so $\\angle PQS = 90^\\circ - 34^\\circ = 56^\\circ$. The answer is A."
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
          "zh": "弦 PQ 給出同弓形內的等角，再看三角形 QTR 在 T 處的外角。",
          "en": "Use equal angles subtended by PQ in the same segment, then the exterior angle at T in triangle QTR.",
          "mathLines": [
           "\\angle PRQ = 38^\\circ",
           "\\angle RQS = 72^\\circ - 38^\\circ = 34^\\circ"
          ],
          "ref": "(∠s in the same segment; ext. ∠ of △)",
          "polygons": [
           [
            "Q",
            "T",
            "R"
           ]
          ],
          "arcs": [
           [
            "R",
            "P",
            "Q",
            "38°",
            "accent",
            30
           ],
           [
            "Q",
            "S",
            "R",
            "34°",
            "accent",
            34
           ]
          ]
         },
         {
          "zh": "直徑 PR 在 Q 處對直角，扣去剛求得的一部分。",
          "en": "Diameter PR gives a right angle at Q. Subtract the part just found.",
          "mathLines": [
           "\\angle PQR = 90^\\circ",
           "\\angle PQS = 90^\\circ - 34^\\circ = 56^\\circ"
          ],
          "ref": "(∠ in semi-circle)",
          "arcs": [
           [
            "Q",
            "P",
            "R",
            "90°",
            "claim",
            16
           ],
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
          "answer": "∠PQS = 56° (A)"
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
          "zh": "第 1 步 · 連接 $AC$ 利用等弦對等角",
          "en": "Step 1 · Join $AC$ and use equal chords"
         },
         "math": "\\angle BAC\n= \\angle CAD\n= \\frac{52^\\circ}{2}\n= 26^\\circ",
         "zh": "連接 $AC$。因等弦 $BC=CD$ 對等圓周角，故 $\\angle BAC = \\angle CAD = 26^\\circ$。",
         "en": "Join $AC$. Since equal chords $BC=CD$ subtend equal angles at the circumference, $\\angle BAC = \\angle CAD = 26^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 利用半圓直角與同弓形圓周角",
          "en": "Step 2 · Use angle in semi-circle and angles in the same segment"
         },
         "math": "\\angle ACD = 90^\\circ\n\\Rightarrow \\angle ADC\n= 90^\\circ - 26^\\circ\n= 64^\\circ\n\\Rightarrow \\angle AEC\n= \\angle ADC\n= 64^\\circ",
         "zh": "因 $AD$ 為直徑，故 $\\angle ACD = 90^\\circ$，得 $\\angle ADC = 90^\\circ - 26^\\circ = 64^\\circ$。由同弓形內的圓周角得 $\\angle AEC = \\angle ADC = 64^\\circ$。答案是 C。",
         "en": "Since $AD$ is a diameter, $\\angle ACD = 90^\\circ$, giving $\\angle ADC = 64^\\circ$. By angles in the same segment, $\\angle AEC = \\angle ADC = 64^\\circ$. The answer is C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤將 $90^\\circ - 52^\\circ = 38^\\circ$ 當作答案。",
         "en": "Subtracted $52^\\circ$ directly from $90^\\circ$."
        },
        {
         "opt": "B",
         "zh": "誤以為 $\\angle AEC = \\angle BAD = 52^\\circ$。",
         "en": "Assumed $\\angle AEC = \\angle BAD$."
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
         "zh": "由直角三角形倒推，$90^\\circ-64^\\circ=26^\\circ$。兩倍為 $52^\\circ$，符合角平分關係。",
         "en": "Check backwards. Twice $90^\\circ-64^\\circ=26^\\circ$ gives the original $52^\\circ$."
        }
       ],
       "tip": {
        "zh": "等弦先找相等的圓周角，再利用直徑找直角。",
        "en": "Use equal chords to find equal angles at the circumference, then a diameter to find a right angle."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true,
          "hidden": true
         },
         "A": {
          "at": 184.962647
         },
         "D": {
          "at": 4.962647
         },
         "B": {
          "at": 108.962647
         },
         "C": {
          "at": 56.962647
         },
         "E": {
          "at": 248.962647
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
           28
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
          "zh": "連接 AC。等弦 BC、CD 在 A 所對的兩角相等。",
          "en": "Join AC. Equal chords BC and CD subtend equal angles at A.",
          "mathLines": [
           "\\angle BAC = \\angle CAD = \\frac{52^\\circ}{2} = 26^\\circ"
          ],
          "ref": "(equal chords, equal angles)",
          "lines": [
           [
            "A",
            "C",
            "claim"
           ]
          ],
          "clearAngle": [
           "A"
          ],
          "arcs": [
           [
            "A",
            "C",
            "D",
            "26°",
            "claim",
            34
           ]
          ]
         },
         {
          "zh": "直徑 AD 在 C 處對直角，再以同弓形將 D 處的角轉到 E。",
          "en": "Diameter AD gives a right angle at C. Transfer the angle at D to E using the same segment.",
          "mathLines": [
           "\\angle ADC = 90^\\circ - 26^\\circ = 64^\\circ",
           "\\angle AEC = \\angle ADC = 64^\\circ"
          ],
          "ref": "(∠ in semi-circle; ∠s in the same segment)",
          "arcs": [
           [
            "C",
            "A",
            "D",
            "90°",
            "accent",
            16
           ],
           [
            "D",
            "A",
            "C",
            "64°",
            "accent",
            26
           ],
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
          "zh": "第 1 步 · 由數線寫出不等式解集",
          "en": "Step 1 · Read the solution set from the number line"
         },
         "math": "x \\le -4 \\text{ or } x \\ge 2",
         "zh": "數線兩端為實心點且向兩側延伸，代表 $x \\le -4$ 或 $x \\ge 2$。",
         "en": "Solid dots at $-4$ and $2$ pointing outward represent $x \\le -4$ or $x \\ge 2$."
        },
        {
         "title": {
          "zh": "第 2 步 · 還原成二次不等式",
          "en": "Step 2 · Convert back to a quadratic inequality"
         },
         "math": "(x+4)(x-2) \\ge 0\n\\Rightarrow x^2+2x-8 \\ge 0",
         "zh": "先寫出兩個在端點等於零的因式，再看所選範圍內它們是否同號。以根 $-4, 2$ 構成二次式 $(x+4)(x-2) = x^2+2x-8$，取兩側故為 $\\ge 0$。答案是 D。",
         "en": "Write factors that vanish at the endpoints and test whether their signs agree in the shaded range. The roots $-4$ and $2$ give $(x+4)(x-2) = x^2+2x-8$, and the outer rays correspond to $\\ge 0$. The answer is D."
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
          "zh": "第 1 步 · 列出總組合數",
          "en": "Step 1 · Count total outcomes"
         },
         "math": "C^6_2 = 15",
         "zh": "從 $6$ 張卡同時抽 $2$ 張，共有 $C^6_2 = 15$ 種等可能組合。",
         "en": "Drawing $2$ cards simultaneously from $6$ gives $C^6_2 = 15$ equally likely pairs."
        },
        {
         "title": {
          "zh": "第 2 步 · 點算積不少於 $10$ 的組合",
          "en": "Step 2 · Count favourable pairs"
         },
         "math": "\\{2,5\\},\\{2,6\\},\\{3,4\\},\\{3,5\\},\n\\{3,6\\},\\{4,5\\},\\{4,6\\},\\{5,6\\}\n\\Rightarrow P = \\frac{8}{15}",
         "zh": "按較小的數字分類。由 $1$ 至 $5$ 開始的合資格組數依次為 $0,2,3,2,1$，合共 $8$ 組。答案是 A。",
         "en": "Group by smaller card. Starting from $1$ through $5$ gives $0,2,3,2,1$ qualifying pairs, eight in total. The answer is A."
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
          "zh": "第 1 步 · 分開計算每題的選擇數",
          "en": "Step 1 · Count choices for each question"
         },
         "math": "2^6 \\text{ and } 5^8",
         "zh": "每一格都要填，且每個選擇都可配下一格的所有選擇，所以要相乘。每道是非題有 $2$ 種答法，$6$ 題共有 $2^6$ 種；每道選擇題有 $5$ 種答法，$8$ 題共有 $5^8$ 種。",
         "en": "Each position must be filled and permits every choice at the next position, so multiply the counts. Each true-false question has $2$ choices ($2^6$ ways for $6$ questions) and each MC question has $5$ choices ($5^8$ ways for $8$ questions)."
        },
        {
         "title": {
          "zh": "第 2 步 · 運用乘法計數原理",
          "en": "Step 2 · Apply the multiplication rule"
         },
         "math": "2^6 \\times 5^8",
         "zh": "全部題目必須逐題作答，由乘法原理得 $2^6 \\times 5^8$ 種。答案是 C。",
         "en": "By the multiplication rule of counting, the total number of ways is $2^6 \\times 5^8$. The answer is C."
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
          "zh": "第 1 步 · 先處理有限制的個位數字",
          "en": "Step 1 · Fix the units digit first"
         },
         "math": "\\text{Units digit} \\in \\{2, 4, 8\\} \\; (3 \\text{ choices})",
         "zh": "先處理限制最多的一位，填好後便不能重用該數字。三位偶數的個位必須為偶數，可選 $2, 4, 8$，共 $3$ 種選擇。",
         "en": "Start with the most restricted position and remove that digit from the choices. To be even, the units digit must be chosen from $\\{2, 4, 8\\}$, giving $3$ choices."
        },
        {
         "title": {
          "zh": "第 2 步 · 排列其餘兩位數字",
          "en": "Step 2 · Arrange the remaining two digits"
         },
         "math": "P^5_2 \\times 3 = 20 \\times 3 = 60",
         "zh": "從剩下的 $5$ 個數字中取 $2$ 個排於百位與十位，共有 $P^5_2 \\times 3 = 60$ 個。答案是 B。",
         "en": "Choose and arrange $2$ of the remaining $5$ digits for the hundreds and tens places: $P^5_2 \\times 3 = 60$. The answer is B."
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
          "zh": "第 1 步 · 找出兩詞共有的字母次數",
          "en": "Step 1 · Count matching letter pairs"
         },
         "math": "\\text{Total} = 11 \\times 8 = 88\n\\text{Same: } M(2\\times 1)+T(2\\times 1)+E(1\\times 2)=6",
         "zh": "共有字母很少，先數相同的配對較快。「MATHEMATICS」有 $11$ 個字母，「GEOMETRY」有 $8$ 個字母。兩詞共有的字母為 M（$2\\times 1$）、T（$2\\times 1$）和 E（$1\\times 2$），共有 $6$ 種相同配對。",
         "en": "Few letters overlap, so count matches first. 'MATHEMATICS' has $11$ letters and 'GEOMETRY' has $8$. Shared letters are M ($2\\times 1$), T ($2\\times 1$), and E ($1\\times 2$), giving $6$ matching pairs."
        },
        {
         "title": {
          "zh": "第 2 步 · 用互補事件求不同字母之概率",
          "en": "Step 2 · Use complementary probability"
         },
         "math": "1 - \\frac{6}{88}\n= 1 - \\frac{3}{44}\n= \\frac{41}{44}",
         "zh": "不同字母的概率為 $1 - \\frac{6}{88} = \\frac{41}{44}$。答案是 A。",
         "en": "The probability that they are different is $1 - \\frac{6}{88} = \\frac{41}{44}$. The answer is A."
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
          "zh": "第 1 步 · 用根的定義降次",
          "en": "Step 1 · Reduce $\\alpha^2$ using the equation"
         },
         "math": "\\alpha^2-7\\alpha+k=0\n\\Rightarrow \\alpha^2=7\\alpha-k",
         "zh": "目標含 $\\alpha^2$，先用原方程把平方降為一次項。因為 $\\alpha$ 是方程的根，代入得 $\\alpha^2=7\\alpha-k$。",
         "en": "Use the equation to replace $\\alpha^2$ by a linear expression. Since $\\alpha$ is a root of the equation, $\\alpha^2=7\\alpha-k$."
        },
        {
         "title": {
          "zh": "第 2 步 · 代入並運用兩根之和",
          "en": "Step 2 · Substitute and apply the sum of roots"
         },
         "math": "\\alpha^2+7\\beta\n= 7(\\alpha+\\beta)-k\n= 7(7)-k\n= 49-k",
         "zh": "由兩根之和 $\\alpha+\\beta = 7$，故原式 $=7(7)-k = 49-k$。答案是 B。",
         "en": "Since $\\alpha+\\beta = 7$, we get $7(7)-k = 49-k$. The answer is B."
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
          "zh": "第 1 步 · 將分母實數化",
          "en": "Step 1 · Multiply by the conjugate of the denominator"
         },
         "math": "\\frac{(k+3i)(1+i)}{(1-i)(1+i)}\n= \\frac{(k-3)+(k+3)i}{2}",
         "zh": "分子分母同乘 $1+i$，利用 $i^2=-1$ 整理出實部與虛部。",
         "en": "Multiply numerator and denominator by $1+i$ and use $i^2=-1$ to separate real and imaginary parts."
        },
        {
         "title": {
          "zh": "第 2 步 · 令實部等於零",
          "en": "Step 2 · Set the real part to zero"
         },
         "math": "\\frac{k-3}{2}=0\n\\Rightarrow k=3",
         "zh": "純虛數的實部為 $0$（且虛部 $\\frac{3+3}{2}=3\\ne 0$），故 $k=3$。答案是 D。",
         "en": "A purely imaginary number has zero real part (and non-zero imaginary part), so $k-3=0$, giving $k=3$. The answer is D."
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
          "zh": "第 1 步 · 拆成命中 $2$ 次與命中 $3$ 次兩情況",
          "en": "Step 1 · Split into 2 hits and 3 hits"
         },
         "math": "P(2\\text{ hits})\n= C^3_2(0.7)^2(0.3)\n= 3(0.49)(0.3)\n= 0.441",
         "zh": "「至少兩次」包括恰中兩次和三次全中，兩類不會重疊。命中 $2$ 次可發生在 $3$ 次中的任意 $2$ 次，概率為 $C^3_2(0.7)^2(0.3)=0.441$。",
         "en": "At least two hits splits into disjoint cases of exactly two and all three. Hitting twice can occur in $C^3_2=3$ ways, giving $3(0.7)^2(0.3)=0.441$."
        },
        {
         "title": {
          "zh": "第 2 步 · 加上全中 $3$ 次的概率",
          "en": "Step 2 · Add the probability of 3 hits"
         },
         "math": "P(\\ge 2\\text{ hits})\n= 0.441 + (0.7)^3\n= 0.441 + 0.343\n= 0.784",
         "zh": "「至少 $2$ 次」包含 $2$ 次和 $3$ 次，合計 $0.441+0.343=0.784$。答案是 C。",
         "en": "Adding the probability of hitting all $3$ times gives $0.441+0.343=0.784$. The answer is C."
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
          "zh": "第 1 步 · 分別列出由袋 $X$ 與袋 $Y$ 抽出綠球的概率",
          "en": "Step 1 · Find the probability for each bag"
         },
         "math": "P(X\\text{ and green})\n= \\frac{1}{2}\\times\\frac{5}{8}=\\frac{5}{16}\nP(Y\\text{ and green})\n= \\frac{1}{2}\\times\\frac{4}{6}=\\frac{1}{3}",
         "zh": "選中每個袋的概率各為 $\\frac{1}{2}$，再分別乘以該袋抽綠球的概率。",
         "en": "Each bag is chosen with probability $\\frac{1}{2}$, multiplied by the probability of a green ball from that bag."
        },
        {
         "title": {
          "zh": "第 2 步 · 相加兩條互斥路徑",
          "en": "Step 2 · Sum the two mutually exclusive cases"
         },
         "math": "\\frac{5}{16}+\\frac{1}{3}\n= \\frac{15+16}{48}\n= \\frac{31}{48}",
         "zh": "兩情況互斥，相加得 $\\frac{31}{48}$。答案是 D。",
         "en": "Adding the two mutually exclusive cases gives $\\frac{31}{48}$. The answer is D."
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
          "zh": "第 1 步 · 利用切線性質與畢氏定理求 $BE$ 與 $CE$",
          "en": "Step 1 · Find $BE$ and $CE$ using tangent properties"
         },
         "math": "AC = AB = 30\\text{ cm}\n\\Rightarrow CE = 34 - 30 = 4\\text{ cm}\nBE = \\sqrt{34^2 - 30^2} = 16\\text{ cm}",
         "zh": "由外點引出的切線等長得 $AC = AB = 30\\text{ cm}$，故 $CE = 4\\text{ cm}$。又因切線垂直半徑，在直角 $\\triangle ABE$ 中求得 $BE = 16\\text{ cm}$。",
         "en": "By tangents from an external point, $AC=AB=30\\text{ cm}$, so $CE=4\\text{ cm}$. Since $\\angle ABE=90^\\circ$, Pythagoras' theorem gives $BE=16\\text{ cm}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 由相似三角形求直徑",
          "en": "Step 2 · Find the diameter by similarity"
         },
         "math": "\\triangle OCE\\sim\\triangle ABE\n\\frac{OC}{4}=\\frac{30}{16}\nOC=\\frac{4(30)}{16}=7.5\nBD=2(7.5)=15\\text{ cm}",
         "zh": "連接 $OC$。切線垂直半徑，兩三角形分別在 C、B 有直角，又共用 E 處的角，故由 AA 得相似。$OC$ 對應 $AB$，$CE$ 對應 $BE$。求得半徑後乘二。答案是 B。",
         "en": "Join $OC$. Tangents are perpendicular to radii, so the angles at C and B are right angles. The angle at E is common, giving AA similarity. Match $OC$ with $AB$ and $CE$ with $BE$. Double the radius. The answer is B."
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
          "zh": "由 A 引出的兩條切線等長。AB 垂直半徑，故可在三角形 ABE 用畢氏定理。",
          "en": "Tangents from A are equal. AB is perpendicular to the radius, so use Pythagoras in triangle ABE.",
          "mathLines": [
           "CE = 34 - 30 = 4\\text{ cm}",
           "BE = \\sqrt{34^2 - 30^2} = 16\\text{ cm}"
          ],
          "ref": "(tangent properties; tangent ⊥ radius; Pyth. theorem)",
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
          ]
         },
         {
          "zh": "連接 OC。三角形 OCE 和 ABE 在 C、B 有直角，又共用 E 處的角。由相似比求半徑，再倍增。",
          "en": "Join OC. Triangles OCE and ABE have right angles at C and B and share angle E. Use similarity to find the radius, then double it.",
          "mathLines": [
           "\\frac{r}{4} = \\frac{30}{16} \\Rightarrow r = 7.5\\text{ cm}",
           "BD = 2r = 15\\text{ cm}"
          ],
          "ref": "(similar △s)",
          "polygons": [
           [
            "O",
            "C",
            "E"
           ]
          ],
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
          "answer": "BD = 15 cm (B)"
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
          "zh": "第 1 步 · 用交錯弓形圓周角與等弦表示 $\\angle ABD$ 及 $\\angle CBD$",
          "en": "Step 1 · Express $\\angle ABD$ and $\\angle CBD$"
         },
         "math": "\\angle ACB = \\angle BAT = 28^\\circ\n\\Rightarrow \\angle CBD\n= \\angle ACB\n= 28^\\circ\n\\angle ABD = \\angle EAD",
         "zh": "連接 $BD$。由交錯弓形圓周角得 $\\angle ACB = 28^\\circ$；因 $AB=CD$，故 $\\angle CBD = 28^\\circ$。又由交錯弓形圓周角得 $\\angle ABD = \\angle EAD$。",
         "en": "Join $BD$. By angles in the alternate segment, $\\angle ACB = 28^\\circ$; since $AB=CD$, $\\angle CBD = 28^\\circ$. Also $\\angle ABD = \\angle EAD$ by the alternate segment theorem."
        },
        {
         "title": {
          "zh": "第 2 步 · 在 $\\triangle ADE$ 利用外角列方程",
          "en": "Step 2 · Set up an equation in $\\triangle ADE$"
         },
         "math": "\\angle ADE = \\angle ABC\n\\angle EAD = \\angle ABC - 28^\\circ\n\\Rightarrow (\\angle ABC - 28^\\circ) + \\angle ABC + 64^\\circ\n= 180^\\circ",
         "zh": "設 $\\angle ABC=x$。由 $\\angle ABD=x-28^\\circ$，可把 $\\angle EAD$ 也寫成 $x-28^\\circ$。圓內接四邊形外角 $\\angle ADE = \\angle ABC$，而 $\\angle EAD = \\angle ABC - 28^\\circ$。在 $\\triangle ADE$ 中得 $2\\angle ABC = 144^\\circ$，故 $\\angle ABC = 72^\\circ$。答案是 A。",
         "en": "Let $\\angle ABC=x$. Since $\\angle ABD=x-28^\\circ$, write $\\angle EAD=x-28^\\circ$ as well. By exterior angle of cyclic quad $ABCD$, $\\angle ADE = \\angle ABC$, while $\\angle EAD = \\angle ABC - 28^\\circ$. From $\\triangle ADE$, $2\\angle ABC = 144^\\circ$, so $\\angle ABC = 72^\\circ$. The answer is A."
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
          "zh": "連 BD，利用切線角和等弦找出 B 處的兩部分。",
          "en": "Join BD and use the tangent angles and equal chords to identify the two parts at B.",
          "mathLines": [
           "\\angle ACB = \\angle CBD = 28^\\circ",
           "\\angle ABD = \\angle EAD"
          ],
          "ref": "(∠ in alt. segment; equal chords, equal ∠s)",
          "lines": [
           [
            "B",
            "D",
            "claim"
           ]
          ],
          "arcs": [
           [
            "C",
            "A",
            "B",
            "28°",
            "claim",
            26
           ],
           [
            "B",
            "C",
            "D",
            "28°",
            "accent",
            28
           ]
          ]
         },
         {
          "zh": "圓內接四邊形的外角 ADE 等於內對角 ABC。把三角形 ADE 的兩角都用 ABC 表示。",
          "en": "Exterior angle ADE equals opposite angle ABC in the cyclic quadrilateral. Express two angles of triangle ADE in terms of ABC.",
          "mathLines": [
           "(\\angle ABC - 28^\\circ) + \\angle ABC + 64^\\circ = 180^\\circ",
           "\\Rightarrow \\angle ABC = 72^\\circ"
          ],
          "ref": "(ext. ∠, cyclic quad.; ∠ sum of △)",
          "polygons": [
           [
            "A",
            "D",
            "E"
           ]
          ],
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
          "answer": "∠ABC = 72° (A)"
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
          "zh": "第 1 步 · 計算 $\\triangle APC$ 中的未知角",
          "en": "Step 1 · Compute the third angle in $\\triangle APC$"
         },
         "math": "\\angle ACP\n= 180^\\circ - 38^\\circ - 52^\\circ\n= 90^\\circ",
         "zh": "在 $\\triangle APC$ 中，由三角形內角和得 $\\angle ACP = 180^\\circ - 38^\\circ - 52^\\circ = 90^\\circ$。",
         "en": "In $\\triangle APC$, the angle sum of triangle gives $\\angle ACP = 180^\\circ - 38^\\circ - 52^\\circ = 90^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 檢查兩個對角的和",
          "en": "Step 2 · Check the sum of opposite angles"
         },
         "math": "\\angle RBA\n= 180^\\circ - 90^\\circ\n= 90^\\circ\n\\angle RCA\n= 180^\\circ - 90^\\circ\n= 90^\\circ\n\\Rightarrow \\angle RBA + \\angle RCA\n= 180^\\circ",
         "zh": "因 $R,B,Q$ 共線且 $R,C,P$ 共線，兩個直角的鄰角也各為直角。在四邊形 $RBAC$ 中，$\\angle RBA + \\angle RCA = 90^\\circ + 90^\\circ = 180^\\circ$（或外角 $\\angle QBA = 90^\\circ = \\angle RCA$），故 $R, B, A, C$ 共圓。答案是 C。",
         "en": "Since $R,B,Q$ and $R,C,P$ are collinear, the supplements of both right angles are also right angles. In quadrilateral $RBAC$, $\\angle RBA + \\angle RCA = 90^\\circ + 90^\\circ = 180^\\circ$, so $R, B, A$ and $C$ are concyclic. The answer is C."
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
          "zh": "已知兩角的和恰好是直角，先在三角形 APC 求 C 處的角。",
          "en": "The two given angles add to a right angle. Find the angle at C in triangle APC.",
          "mathLines": [
           "\\angle ACP = 180^\\circ - 38^\\circ - 52^\\circ = 90^\\circ"
          ],
          "ref": "(∠ sum of △)",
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
          ]
         },
         {
          "zh": "B 在 RQ 上，C 在 RP 上。兩個直角的鄰角也是直角，故四邊形 RBAC 對角互補，四點共圓。",
          "en": "B lies on RQ and C on RP. Each right angle has a right-angled supplement. Opposite angles of RBAC are supplementary, so the four points are concyclic.",
          "mathLines": [
           "\\angle RBA + \\angle RCA = 90^\\circ + 90^\\circ = 180^\\circ"
          ],
          "ref": "(opp. ∠s supp.)",
          "polygons": [
           [
            "R",
            "B",
            "A",
            "C"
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
           ],
           [
            "C",
            "R",
            "A",
            "90°",
            "accent",
            16
           ]
          ],
          "final": true,
          "answer": "R, B, A, C are concyclic (C)"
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
          "zh": "第 1 步 · 用大圓的交錯弓形圓周角求 $\\angle BAC$",
          "en": "Step 1 · Find $\\angle BAC$ via alternate segment on circle $ABC$"
         },
         "math": "\\angle BAC = \\angle BCQ = 32^\\circ",
         "zh": "對圓 $ABC$ 而言，$PQ$ 為切線，由交錯弓形圓周角得 $\\angle BAC = \\angle BCQ = 32^\\circ$。",
         "en": "With tangent $PQ$ to circle $ABC$, the alternate segment theorem gives $\\angle BAC = \\angle BCQ = 32^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 在 $\\triangle ADE$ 與小圓求 $\\angle ACE$ 及 $\\angle BCE$",
          "en": "Step 2 · Find $\\angle ACE$ and $\\angle BCE$ via circle $CDE$"
         },
         "math": "\\angle AED=180^\\circ-108^\\circ-32^\\circ=40^\\circ\n\\angle ECD=40^\\circ\n\\angle CDE=180^\\circ-108^\\circ=72^\\circ",
         "zh": "在 $\\triangle ADE$ 求得 $\\angle AED=40^\\circ$。AE 切小圓於 E，由交錯弓形得 $\\angle ECD=40^\\circ$。又因 A、D、C 共線，$\\angle CDE=72^\\circ$。",
         "en": "In $\\triangle ADE$, $\\angle AED=40^\\circ$. Since AE touches the smaller circle at E, the alternate segment gives $\\angle ECD=40^\\circ$. Collinearity of A, D and C gives $\\angle CDE=72^\\circ$."
        },
        {
         "title": {
          "zh": "第 3 步 · 用另一條切線找角",
          "en": "Step 3 · Use the second tangent"
         },
         "math": "\\angle ECQ=\\angle CDE=72^\\circ\n\\angle BCE=72^\\circ-32^\\circ=40^\\circ",
         "zh": "改看切線 CQ 和弦 CE。由交錯弓形求 $\\angle ECQ$，再扣去 $\\angle BCQ$。",
         "en": "Use tangent CQ and chord CE. Transfer the angle from the alternate segment to $\\angle ECQ$, then subtract $\\angle BCQ$."
        },
        {
         "title": {
          "zh": "第 4 步 · 回到大圓的三角形",
          "en": "Step 4 · Return to the larger circle"
         },
         "math": "\\angle ACB\n= 40^\\circ + 40^\\circ\n= 80^\\circ\n\\Rightarrow \\angle ABC\n= 180^\\circ - 32^\\circ - 80^\\circ\n= 68^\\circ",
         "zh": "故 $\\angle ACB = 80^\\circ$，在 $\\triangle ABC$ 中得 $\\angle ABC = 180^\\circ - 32^\\circ - 80^\\circ = 68^\\circ$。答案是 D。",
         "en": "Hence $\\angle ACB = 80^\\circ$, and $\\triangle ABC$ yields $\\angle ABC = 180^\\circ - 32^\\circ - 80^\\circ = 68^\\circ$. The answer is D."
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
          "zh": "先看大圓。把公切線與弦 BC 所夾的角轉到 A。",
          "en": "Start with the larger circle. Transfer the angle between the common tangent and BC to A.",
          "mathLines": [
           "\\angle BAC = \\angle BCQ = 32^\\circ"
          ],
          "ref": "(∠ in alt. segment)",
          "arcs": [
           [
            "A",
            "B",
            "C",
            "32°",
            "claim",
            28
           ]
          ]
         },
         {
          "zh": "改看小圓。先用 E 處的切線把角轉到 C，再由 D 處的鄰角及 C 處的切線求另一部分。",
          "en": "Switch to the smaller circle. Use the tangent at E to transfer an angle to C, then use the supplement at D and the tangent at C.",
          "mathLines": [
           "\\angle AED=180^\\circ-108^\\circ-32^\\circ=40^\\circ",
           "\\angle ECD=40^\\circ",
           "\\angle ECQ=\\angle CDE=180^\\circ-108^\\circ=72^\\circ",
           "\\angle BCE=72^\\circ-32^\\circ=40^\\circ"
          ],
          "ref": "(∠ sum of △; ∠ in alt. segment)",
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
           ],
           [
            "C",
            "E",
            "D",
            "40°",
            "accent",
            32
           ],
           [
            "C",
            "B",
            "E",
            "40°",
            "claim",
            44
           ]
          ]
         },
         {
          "zh": "在 C 處合併兩角，回到大圓內的三角形 ABC 求餘角。",
          "en": "Combine the two angles at C and return to triangle ABC in the larger circle.",
          "mathLines": [
           "\\angle ACB = 40^\\circ + 40^\\circ = 80^\\circ",
           "\\angle ABC = 180^\\circ - 32^\\circ - 80^\\circ = 68^\\circ"
          ],
          "ref": "(∠ sum of △)",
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
          "answer": "∠ABC = 68° (D)"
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
          "zh": "第 1 步 · 恆正條件對應 $\\Delta < 0$",
          "en": "Step 1 · Always positive requires $\\Delta < 0$"
         },
         "math": "\\Delta = (2m)^2 - 4(1)(2m+3) < 0",
         "zh": "二次式開口向上，若對所有實數 $x$ 恆大於 $0$，方程 $x^2+2mx+2m+3=0$ 必須沒有實根，即 $\\Delta < 0$。",
         "en": "Since the quadratic opens upward, $x^2+2mx+2m+3>0$ for all real $x$ requires no real roots, so $\\Delta < 0$."
        },
        {
         "title": {
          "zh": "第 2 步 · 解二次不等式",
          "en": "Step 2 · Solve the quadratic inequality in $m$"
         },
         "math": "4m^2 - 8m - 12 < 0\n\\Rightarrow m^2 - 2m - 3 < 0\n\\Rightarrow (m+1)(m-3) < 0\n\\Rightarrow -1 < m < 3",
         "zh": "化簡並因式分解得 $(m+1)(m-3)<0$，解為 $-1 < m < 3$。答案是 A。",
         "en": "Simplifying gives $(m+1)(m-3)<0$, which yields $-1 < m < 3$. The answer is A."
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
          "zh": "第 1 步 · 計算超過 $2$ 罐橙汁的互補情況",
          "en": "Step 1 · Compute the complement (more than 2 orange cans)"
         },
         "math": "P(\\text{3 or 4 orange})\n= \\frac{C^5_3 C^8_1 + C^5_4}{C^{13}_4}\n= \\frac{10\\times 8 + 5}{715}\n= \\frac{85}{715}\n= \\frac{17}{143}",
         "zh": "同時抽取，交換次序仍是同一組，故用組合數。「至多 $2$ 罐橙汁」的補集是「$3$ 罐或 $4$ 罐橙汁」，共 $C^5_3 C^8_1 + C^5_4 = 85$ 種。",
         "en": "Drawing together makes order irrelevant, so use combinations. The complement of 'at most $2$ orange' is '$3$ or $4$ orange', giving $C^5_3 C^8_1 + C^5_4 = 85$ ways out of $C^{13}_4 = 715$."
        },
        {
         "title": {
          "zh": "第 2 步 · 用 $1$ 減去補集概率",
          "en": "Step 2 · Subtract from $1$"
         },
         "math": "1 - \\frac{17}{143} = \\frac{126}{143}",
         "zh": "所求概率為 $1 - \\frac{17}{143} = \\frac{126}{143}$。答案是 C。",
         "en": "Subtracting from $1$ gives $\\frac{126}{143}$. The answer is C."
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
          "zh": "第 1 步 · 計算全體選法與全女生選法",
          "en": "Step 1 · Count all teams and all-girl teams"
         },
         "math": "C^{18}_6 = 18\\,564\nC^{11}_6 = 462",
         "zh": "「至少一名男生」只排除全女生一類。無限制共可選 $C^{18}_6 = 18\\,564$ 隊；全數為女生共有 $C^{11}_6 = 462$ 隊。",
         "en": "At least one boy excludes only all-girl teams. There are $C^{18}_6 = 18\\,564$ teams in total, and $C^{11}_6 = 462$ all-girl teams."
        },
        {
         "title": {
          "zh": "第 2 步 · 全部減去全女生",
          "en": "Step 2 · Subtract all-girl teams"
         },
         "math": "18\\,564 - 462 = 18\\,102",
         "zh": "至少有 $1$ 名男生的隊數為 $18\\,564 - 462 = 18\\,102$。答案是 B。",
         "en": "Teams with at least one boy total $18\\,564 - 462 = 18\\,102$. The answer is B."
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
          "zh": "第 1 步 · 先排 $5$ 名男生製造 $6$ 個空隙",
          "en": "Step 1 · Arrange the $5$ boys to form $6$ gaps"
         },
         "math": "5! = 120",
         "zh": "先分清哪些人可以互換位置，再決定如何安排受限制的一組。先把 $5$ 名男生排成一列，有 $5!=120$ 種排法，並在兩側及男與男之間產生 $6$ 個空位。",
         "en": "Keep individuals distinct when arranging the group subject to the restriction. Arrange the $5$ boys in $5!=120$ ways, creating $6$ slots between and beside them."
        },
        {
         "title": {
          "zh": "第 2 步 · 把 $3$ 名女生插入不同空隙",
          "en": "Step 2 · Insert the $3$ girls into distinct slots"
         },
         "math": "5! \\times P^6_3\n= 120 \\times 120\n= 14\\,400",
         "zh": "從 $6$ 個空位選 $3$ 個排列女生，共 $120 \\times 120 = 14\\,400$ 種。答案是 D。",
         "en": "Place the $3$ girls in $P^6_3=120$ ways, giving $120 \\times 120 = 14\\,400$ queues. The answer is D."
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
          "zh": "第 1 步 · 找出一輪何時結束",
          "en": "Step 1 · Examine one round"
         },
         "math": "P(R)=3/6=1/2\nP(W)=2/6=1/3",
         "zh": "設男生先抽時，女生最終抽得白球的概率為 $p$。只有抽到紅球才繼續，且每次放回，所以下一次各色的概率不變。",
         "en": "Let $p$ be the probability that the girl eventually draws white when the boy starts. Only red continues play. Replacement keeps the probabilities unchanged."
        },
        {
         "title": {
          "zh": "第 2 步 · 分開成功和重新開始",
          "en": "Step 2 · Separate success and restart"
         },
         "math": "P(RW)=(1/2)(1/3)=1/6\nP(RR)=(1/2)^2=1/4",
         "zh": "男生紅、女生白便成功。兩人都抽紅球時又輪到男生，盒內也回復原狀，之後的成功概率仍為 $p$。其餘情況都已停止且女生沒有抽得白球。",
         "en": "Red then white succeeds. Two reds restore both the box and the starting player, so the remaining chance is again $p$. Every other outcome ends play without a white draw by the girl."
        },
        {
         "title": {
          "zh": "第 3 步 · 用一次方程求概率",
          "en": "Step 3 · Solve a linear equation"
         },
         "math": "p=\\frac16+\\frac14p\n\\frac34p=\\frac16\np=\\frac16\\times\\frac43=\\frac29",
         "zh": "立即成功的概率加上重新開始後成功的概率，就是所求的 $p$。兩邊減去 $p/4$ 再除以 $3/4$。答案是 A。",
         "en": "Add immediate success to success after a restart. Subtract $p/4$ from both sides and divide by $3/4$. The answer is A."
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
          "zh": "第 1 步 · 分三色計算同色情況",
          "en": "Step 1 · Compute each same-colour case"
         },
         "math": "\\frac{4}{10}\\times\\frac{3}{9} + \\frac{3}{10}\\times\\frac{2}{9} + \\frac{3}{10}\\times\\frac{2}{9}",
         "zh": "第一件取出後不放回，第二次的總數與剛抽中那種顏色的數量都減一。共 $10$ 隻杯；不放回抽兩隻同色分為皆紅、皆藍及皆綠三類。",
         "en": "Without replacement, reduce both the total and the count of the colour drawn by one. There are $10$ cups; without replacement, same colour splits into both red, both blue, or both green."
        },
        {
         "title": {
          "zh": "第 2 步 · 化簡分數",
          "en": "Step 2 · Simplify the sum"
         },
         "math": "\\frac{12+6+6}{90}\n= \\frac{24}{90}\n= \\frac{4}{15}",
         "zh": "相加得 $\\frac{24}{90} = \\frac{4}{15}$。答案是 B。",
         "en": "Adding them gives $\\frac{24}{90} = \\frac{4}{15}$. The answer is B."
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
