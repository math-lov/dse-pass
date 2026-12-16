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
          "zh": "第 1 步 · 移項",
          "en": "Step 1 · Move terms"
         },
         "math": "(x+2k)(x-k)-4(x+2k)=0",
         "zh": "兩邊都有相同的括號。先把右邊整項移到左邊，保留可能等於零的因式。",
         "en": "Both sides contain the same bracket. Move the whole right side to the left so we keep the factor that could be zero."
        },
        {
         "title": {
          "zh": "第 2 步 · 找出因式",
          "en": "Step 2 · Find the factors"
         },
         "math": "(x+2k)(x-k-4)=0",
         "zh": "抽出兩項共有的括號，把剩下的兩部分相減。",
         "en": "Take out the common bracket. Subtract the two parts left behind."
        },
        {
         "title": {
          "zh": "第 3 步 · 令因式等於零",
          "en": "Step 3 · Set each factor to zero"
         },
         "math": "x+2k=0\\quad\\text{or}\\quad x-k-4=0",
         "zh": "兩個因式相乘得零，其中至少一個要等於零。",
         "en": "A product is zero if at least one factor is zero."
        },
        {
         "title": {
          "zh": "第 4 步 · 合併結果",
          "en": "Step 4 · Combine the results"
         },
         "math": "x=-2k \\text{ or } x=k+4",
         "zh": "把兩條方程的常數項分別移到右邊，兩個解都要保留。選 D。",
         "en": "Move the constant terms in each equation to the right. Keep both solutions. Choose D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "約去 $(x+2k)$ 而漏掉 $x=-2k$。",
         "en": "Cancelled $(x+2k)$ and missed $x=-2k$."
        },
        {
         "opt": "B",
         "zh": "由 $x-k-4=0$ 應把 $4$ 加回兩邊，得 $k+4$。",
         "en": "Add $4$ to both sides of $x-k-4=0$ to obtain $k+4$."
        },
        {
         "opt": "C",
         "zh": "解 $x+2k=0$ 時忘了變負號。",
         "en": "Forgot the minus sign when solving $x+2k=0$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "試 $k=1$，原式變成 $(x+2)(x-5)=0$，兩根為 $-2,5$，只有 D 符合。",
         "en": "Set $k=1$. Rearrangement gives $(x+2)(x-5)=0$, with roots $-2,5$ as in D alone."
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
          "zh": "第 1 步 · 判斷開口方向",
          "en": "Step 1 · Check the opening"
         },
         "math": "a<0,\\quad a=-1",
         "zh": "圖像向下開口，二次項係數為負。選項中只有 $-1$ 符合。",
         "en": "The graph opens downwards. The only negative leading coefficient offered is $-1$."
        },
        {
         "title": {
          "zh": "第 2 步 · 找截距",
          "en": "Step 2 · Find the intercepts"
         },
         "math": "x=-3,\\quad x=2",
         "zh": "沿 $x$ 軸找兩個交點。這兩處的 $y$ 都等於零。",
         "en": "Read the two crossings on the $x$-axis. At both points $y$ is zero."
        },
        {
         "title": {
          "zh": "第 3 步 · 找出因式",
          "en": "Step 3 · Find the factors"
         },
         "math": "y=-(x+3)(x-2)",
         "zh": "每個根 $r$ 對應一個因式 $(x-r)$。兩個因式前面乘上第一步找到的係數。",
         "en": "Each root $r$ gives a factor $(x-r)$. Multiply the two factors by the coefficient from Step 1."
        },
        {
         "title": {
          "zh": "第 4 步 · 展開括號",
          "en": "Step 4 · Expand the brackets"
         },
         "math": "y=-(x^2-2x+3x-6)",
         "zh": "用第一個括號的每一項，分別乘第二個括號的兩項。",
         "en": "Multiply each term in the first bracket by both terms in the second."
        },
        {
         "title": {
          "zh": "第 5 步 · 整理同類項",
          "en": "Step 5 · Collect like terms"
         },
         "math": "y=-(x^2+x-6)\n=-x^2-x+6",
         "zh": "先合併中間兩項，再把括號內每一項變號。選 B。",
         "en": "Combine the middle terms, then reverse every sign inside the bracket. Choose B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤把兩根寫成 $-(x-3)(x+2)$ 而得出 $+x$。",
         "en": "Swapped the root signs into $-(x-3)(x+2)$."
        },
        {
         "opt": "C",
         "zh": "代 $x=0$ 得 $-6$，與圖中正截距矛盾。",
         "en": "At $x=0$ this gives $-6$, contrary to the positive intercept."
        },
        {
         "opt": "D",
         "zh": "忽略拋物線開口向下。",
         "en": "Ignored that the parabola opens downward."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "把截點 $x=2$ 代入四式，只有 B、D 得 $y=0$。圖像開口向下，故選二次項係數為負的 B。",
         "en": "At the intercept $x=2$, only B and D give $y=0$. The graph opens downwards, so choose B with a negative leading coefficient."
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
         "math": "A=1,\\ B=-4k,\\ C=4k+3",
         "zh": "對照 $Ax^2+Bx+C=0$。沒有 $x$ 的整部分就是 $C$。",
         "en": "Match $Ax^2+Bx+C=0$. All terms without $x$ belong to $C$."
        },
        {
         "title": {
          "zh": "第 3 步 · 代入已知值",
          "en": "Step 3 · Substitute the known values"
         },
         "math": "(-4k)^2-4(4k+3)=0",
         "zh": "把帶負號的一次項係數放進括號，整個數平方。",
         "en": "Put the negative coefficient of $x$ in brackets before squaring it."
        },
        {
         "title": {
          "zh": "第 4 步 · 展開括號",
          "en": "Step 4 · Expand the brackets"
         },
         "math": "16k^2-16k-12=0\n4k^2-4k-3=0",
         "zh": "把 $-4$ 乘入兩項，然後整條方程除以 $4$。",
         "en": "Multiply both terms by $-4$, then divide the whole equation by $4$."
        },
        {
         "title": {
          "zh": "第 5 步 · 找出因式",
          "en": "Step 5 · Find the factors"
         },
         "math": "(2k+1)(2k-3)=0",
         "zh": "試用 $1$ 和 $-3$，交叉相乘得 $2k-6k=-4k$，正好是中間項。",
         "en": "Try $1$ and $-3$. The cross terms give $2k-6k=-4k$, as required."
        },
        {
         "title": {
          "zh": "第 6 步 · 令因式等於零",
          "en": "Step 6 · Set each factor to zero"
         },
         "math": "2k=-1\\quad\\text{or}\\quad2k=3\nk=-\\frac{1}{2}\\quad\\text{or}\\quad k=\\frac{3}{2}",
         "zh": "逐個因式令它等於零，解出兩個可能的參數值。選 A。",
         "en": "Set each factor to zero in turn to get both possible parameter values. Choose A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "因式分解 $(2k+1)(2k-3)=0$ 時正負號反了。",
         "en": "Reversed the signs of the roots when solving $(2k+1)(2k-3)=0$."
        },
        {
         "opt": "C",
         "zh": "漏了 $2k+1=0$ 得出的負根。",
         "en": "This misses the negative root from $2k+1=0$."
        },
        {
         "opt": "D",
         "zh": "忘記除以 $2$，直接取了 $-1$ 及 $3$。",
         "en": "Forgot to divide by $2$ in $2k+1=0$ and $2k-3=0$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "兩個 $k$ 值應滿足和為 $1$、積為 $-3/4$，A 兩項均符合。",
         "en": "The two values of $k$ must sum to $1$ and multiply to $-3/4$. A passes both checks."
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
          "zh": "第 1 步 · 找第一條直線的斜率",
          "en": "Step 1 · Find the gradient of the first line"
         },
         "math": "4y=-mx\nm_1=-\\frac{m}{4}",
         "zh": "第一條直線把 $mx$ 移到右邊，再除以 $4$ 讀出斜率。",
         "en": "Move $mx$ to the right in the first equation and divide by $4$ to read the gradient."
        },
        {
         "title": {
          "zh": "第 2 步 · 找第二條直線的斜率",
          "en": "Step 2 · Find the gradient of the second line"
         },
         "math": "16y=mx\nm_2=\\frac{m}{16}",
         "zh": "第二條直線把 $-16y$ 移到另一邊，除以 $16$。",
         "en": "Move $-16y$ across in the second equation and divide by $16$."
        },
        {
         "title": {
          "zh": "第 3 步 · 找垂線斜率",
          "en": "Step 3 · Find the perpendicular gradient"
         },
         "math": "(-\\frac{m}{4})(\\frac{m}{16})=-1",
         "zh": "「互相垂直」告訴我們兩個斜率相乘得 $-1$。",
         "en": "Perpendicular lines have gradients whose product is $-1$."
        },
        {
         "title": {
          "zh": "第 4 步 · 消去分母",
          "en": "Step 4 · Clear the denominator"
         },
         "math": "-\\frac{m^2}{64}=-1\nm^2=64",
         "zh": "分母相乘得 $64$，兩邊乘 $-64$ 消去負號和分母。",
         "en": "The denominators multiply to $64$. Multiply by $-64$ to remove the minus sign and denominator."
        },
        {
         "title": {
          "zh": "第 5 步 · 開平方",
          "en": "Step 5 · Take square roots"
         },
         "math": "m=8\\quad\\text{or}\\quad m=-8",
         "zh": "正數和負數平方都可以得到 $64$，兩個值都要寫。選 C。",
         "en": "Both a positive and a negative number square to $64$. Keep both values. Choose C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "代入 $0$ 後兩斜率均為 $0$，積也為 $0$。",
         "en": "At $0$ both slopes vanish, giving product $0$."
        },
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
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "代 $m=8$ 得斜率 $-2,1/2$。改用 $-8$ 時兩斜率同時變號，積仍是 $-1$。",
         "en": "At $m=8$ the slopes are $-2,1/2$. At $-8$ both signs change and the product stays $-1$."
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
         "math": "-a>-c\n\\Rightarrow a<c",
         "zh": "兩線都向下斜，$L_2$ 較陡，斜率更小。乘 $-1$ 時不等號反向。",
         "en": "Both lines fall. The steeper line $L_2$ has the smaller gradient. Reverse the inequality when multiplying by $-1$."
        },
        {
         "title": {
          "zh": "第 4 步 · 找截距",
          "en": "Step 4 · Find the intercepts"
         },
         "math": "b<0<d",
         "zh": "看兩線與 $y$ 軸的交點，$b$ 在原點下方，$d$ 在上方。",
         "en": "On the $y$-axis, $b$ is below the origin and $d$ above."
        },
        {
         "title": {
          "zh": "第 5 步 · 判斷正負",
          "en": "Step 5 · Check the signs"
         },
         "math": "bd<0",
         "zh": "$b$ 負、$d$ 正，乘積為負，所以只有 IV 錯。選 A。",
         "en": "Negative $b$ times positive $d$ gives a negative product. Only IV is false. Choose A."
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
        },
        {
         "opt": "D",
         "zh": "漏了 I。$L_1$ 向右下降，$-a<0$ 給出 $a>0$。",
         "en": "I is missing. The falling line has $-a<0$, so $a>0$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "兩截距分居原點上下，故 $bd<0$。刪去所有含 IV 的組合便只餘 A。",
         "en": "The intercepts straddle the origin, so $bd<0$. Reject every choice containing IV to leave A."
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
          "zh": "第 1 步 · 令第一個除式等於零",
          "en": "Step 1 · Set the first divisor to zero"
         },
         "math": "x-2=0\n\\Rightarrow x=2\nP(2)=0",
         "zh": "「整除」即餘數為零。令因式 $x-2$ 等於零，找出要代入的數。",
         "en": "Exact division means zero remainder. Set the factor $x-2$ to zero to find the input."
        },
        {
         "title": {
          "zh": "第 2 步 · 代入已知值",
          "en": "Step 2 · Substitute the known values"
         },
         "math": "2(2^3)+a(2^2)-5(2)+6=0\n16+4a-10+6=0",
         "zh": "每個 $x$ 都換成 $2$。先計算平方和立方，再乘係數。",
         "en": "Replace every $x$ by $2$. Evaluate the powers before multiplying by the coefficients."
        },
        {
         "title": {
          "zh": "第 3 步 · 解方程",
          "en": "Step 3 · Solve the equation"
         },
         "math": "4a+12=0\na=-12\\div 4=-3",
         "zh": "先合併常數項，再把未知數單獨留在左邊。",
         "en": "Collect the constants, then isolate the unknown coefficient."
        },
        {
         "title": {
          "zh": "第 4 步 · 令新除式等於零",
          "en": "Step 4 · Set the new divisor to zero"
         },
         "math": "x+1=0\n\\Rightarrow x=-1",
         "zh": "現在換了除式，重新令新除式等於零，找出新的代入值。",
         "en": "The divisor has changed. Set the new divisor to zero to find the new input."
        },
        {
         "title": {
          "zh": "第 5 步 · 求餘數",
          "en": "Step 5 · Find the remainder"
         },
         "math": "P(-1)=2(-1)^3-3(-1)^2-5(-1)+6\n=-2-3+5+6=6",
         "zh": "用剛求出的係數，代入新數值。所得函數值就是所求餘數。選 B。",
         "en": "Use the coefficient just found and substitute the new input. The function value is the required remainder. Choose B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "在 $-1$ 處，前三項 $-2-3+5=0$，常數項仍是正 $6$。",
         "en": "At $-1$ the first terms give $-2-3+5=0$. The constant remains positive $6$."
        },
        {
         "opt": "C",
         "zh": "求出 $a=-3$ 後誤代入了 $a=+3$ 去算 $P(-1)$。",
         "en": "Used $a=+3$ instead of $a=-3$ when computing $P(-1)$."
        },
        {
         "opt": "D",
         "zh": "零餘式只適用於已知因式 $x-2$，另一除式須另代 $-1$。",
         "en": "Zero is the remainder for the given factor $x-2$. Test $-1$ for the other divisor."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "由 $P(2)=0$ 得 $P(x)=(x-2)(2x^2+x-3)$，代 $-1$ 得 $(-3)(-2)=6$。",
         "en": "Factor as $P(x)=(x-2)(2x^2+x-3)$. At $-1$ this gives $(-3)(-2)=6$."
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
          "zh": "第 1 步 · 消去分母",
          "en": "Step 1 · Clear the denominator"
         },
         "math": "2x+3\\le 3(3x+8)\n2x+3\\le 9x+24",
         "zh": "兩邊乘正數 $3$ 去分母，右邊兩項都要乘，不等號方向不變。",
         "en": "Multiply both sides by positive $3$ to clear the denominator. Multiply both terms on the right and keep the inequality direction."
        },
        {
         "title": {
          "zh": "第 2 步 · 移項",
          "en": "Step 2 · Move terms"
         },
         "math": "2x-9x\\le 24-3\n-7x\\le 21",
         "zh": "把含 $x$ 的項放在左邊，常數項放在右邊，移項時記得變號。",
         "en": "Collect terms in $x$ on the left and constants on the right. Change the sign of each term moved."
        },
        {
         "title": {
          "zh": "第 3 步 · 除以負數",
          "en": "Step 3 · Divide by a negative number"
         },
         "math": "x\\ge -3",
         "zh": "兩邊除以負數 $-7$，所以小於或等於變成大於或等於。",
         "en": "Dividing by negative $-7$ reverses the inequality from $\\le $ to $\\ge $."
        },
        {
         "title": {
          "zh": "第 4 步 · 解第二條不等式",
          "en": "Step 4 · Solve the second inequality"
         },
         "math": "-3x<16-7\nx>-3",
         "zh": "第二式先減 $7$ 再除以 $-3$，不等號再次反向。",
         "en": "Subtract $7$ in the second inequality. Dividing by $-3$ reverses the sign again."
        },
        {
         "title": {
          "zh": "第 5 步 · 取聯集",
          "en": "Step 5 · Find the union"
         },
         "math": "x\\ge -3",
         "zh": "「或」取聯集。第一段已包含第二段，還多了端點 $-3$。選 D。",
         "en": "Take the union for “or”. The first interval includes all of the second and also the endpoint $-3$. Choose D."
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
         "zh": "試 $x=0$，第一式有 $1\\le8$，故不能只取 $-3$ 左側。",
         "en": "At $x=0$ the first test gives $1\\le8$, so the solution cannot lie entirely left of $-3$."
        },
        {
         "opt": "C",
         "zh": "$-3$ 使第一式取等號，符合「或」，不應剔除。",
         "en": "At $-3$ the first test holds with equality, so “or” includes it."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "試 $x=-3$，第一式左右均為 $-1$。再試 $-4$，兩式均不成立。",
         "en": "At $x=-3$ both sides of the first inequality equal $-1$. At $-4$ neither inequality holds."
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
          "zh": "第 1 步 · 讀取圖中資料",
          "en": "Step 1 · Read the diagram"
         },
         "math": "y<0",
         "zh": "把左邊看成圖像的高度。只找嚴格在 $x$ 軸下方的部分。",
         "en": "Read the expression as the height. Look strictly below the $x$-axis."
        },
        {
         "title": {
          "zh": "第 2 步 · 找截距",
          "en": "Step 2 · Find the intercepts"
         },
         "math": "y(2)=0",
         "zh": "先找圖像接觸 $x$ 軸的位置，這裏的高度剛好是零。",
         "en": "Find where the graph meets the $x$-axis. The height there is exactly zero."
        },
        {
         "title": {
          "zh": "第 3 步 · 找出範圍",
          "en": "Step 3 · Find the interval"
         },
         "math": "x<2\\text{ or }x>2",
         "zh": "切點兩旁的圖像都在軸下方，兩邊都合適。",
         "en": "The graph is below the axis on both sides of the contact point, so keep both sides."
        },
        {
         "title": {
          "zh": "第 4 步 · 檢查端點",
          "en": "Step 4 · Check the endpoints"
         },
         "math": "x\\ne 2",
         "zh": "嚴格小於零不包括切點，所以只排除 $2$。選 C。",
         "en": "Strictly negative excludes the point of contact. Only $2$ is left out. Choose C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤把開口向下的圖像當成開口向上。",
         "en": "Treated the downward-opening parabola as opening upward."
        },
        {
         "opt": "B",
         "zh": "忘了嚴格小於 $0$ 不能包含 $y=0$ 的切點 $x=2$。",
         "en": "Forgot to exclude $x=2$ where $y=0$."
        },
        {
         "opt": "D",
         "zh": "$x=2$ 正好使 $y=0$，是唯一不合嚴格不等式的值。",
         "en": "At $x=2$, $y=0$. This is the only value failing the strict inequality."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "在 $2$ 左右各看一點，兩點都在軸下，只有接觸點的高度為零。",
         "en": "Check a point on each side of $2$. Both lie below the axis, with zero height only at contact."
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
          "zh": "第 1 步 · 展開括號",
          "en": "Step 1 · Expand the brackets"
         },
         "math": "3x+3>2x-1\n3x-2x>-1-3",
         "zh": "先展開第一式，兩邊再減去 $2x$ 和 $3$。",
         "en": "Expand first, then subtract $2x$ and $3$ from both sides."
        },
        {
         "title": {
          "zh": "第 2 步 · 解第一條不等式",
          "en": "Step 2 · Solve the first inequality"
         },
         "math": "x>-4",
         "zh": "左邊只剩一個 $x$，右邊是兩個負數相加。",
         "en": "One $x$ remains on the left. Add the two negative numbers on the right."
        },
        {
         "title": {
          "zh": "第 3 步 · 解第二條不等式",
          "en": "Step 3 · Solve the second inequality"
         },
         "math": "5x-3x\\le 1+7\n2x\\le 8\n\\Rightarrow x\\le 4",
         "zh": "第二式兩邊減去 $3x$ 再加 $7$，最後除以 $2$。",
         "en": "Subtract $3x$, add $7$ and divide by $2$ in the second inequality."
        },
        {
         "title": {
          "zh": "第 4 步 · 取交集",
          "en": "Step 4 · Find the intersection"
         },
         "math": "-4<x\\le 4",
         "zh": "「及」表示要同時符合兩式，左端點不取，右端點要取。",
         "en": "Both inequalities must hold. Exclude the left endpoint and include the right."
        },
        {
         "title": {
          "zh": "第 5 步 · 點算個數",
          "en": "Step 5 · Count the values"
         },
         "math": "x\\in \\{-3,-2,-1,0,1,2,3,4\\}\nn=8",
         "zh": "從 $-3$ 數至 $4$，零也是整數，記得算在內。選 A。",
         "en": "Count from $-3$ to $4$. Zero is an integer too. Choose A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "誤以為 $4$ 不在範圍內而少算了 $1$ 個。",
         "en": "Excluded the right endpoint $4$."
        },
        {
         "opt": "C",
         "zh": "把兩端都計入會有 $9$ 個，但 $-4$ 須剔除。",
         "en": "Including both ends gives nine, but the strict lower bound excludes $-4$."
        },
        {
         "opt": "D",
         "zh": "只數了正整數 $\\{1,2,3,4\\}$ 而漏了 $0$ 與負整數。",
         "en": "Counted only positive integers $\\{1,2,3,4\\}$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "負整數有 $3$ 個，連同 $0$ 和 $4$ 個正整數，共 $3+1+4=8$ 個。",
         "en": "There are three negative integers, zero and four positive integers, giving $3+1+4=8$."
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
          "zh": "第 1 步 · 寫出變分關係",
          "en": "Step 1 · Write the variation formula"
         },
         "math": "y=a+bx^2",
         "zh": "固定部分用 $a$ 表示，隨 $x^2$ 正變的部分是 $bx^2$。",
         "en": "Write the fixed part as $a$ and the part proportional to $x^2$ as $bx^2$."
        },
        {
         "title": {
          "zh": "第 2 步 · 代入第一組數值",
          "en": "Step 2 · Use the first pair of values"
         },
         "math": "a+2^2b=13\n\\Rightarrow a+4b=13",
         "zh": "先放入第一對數值，留意只有 $2$ 要平方。",
         "en": "Use the first pair of values. Only $2$ is squared."
        },
        {
         "title": {
          "zh": "第 3 步 · 代入第二組數值",
          "en": "Step 3 · Use the second pair of values"
         },
         "math": "a+3^2b=23\n\\Rightarrow a+9b=23",
         "zh": "第二對數值也用同一條式，兩個常數不變。",
         "en": "Use the same formula for the second pair. Both constants stay the same."
        },
        {
         "title": {
          "zh": "第 4 步 · 消去一個未知數",
          "en": "Step 4 · Eliminate one unknown"
         },
         "math": "(9-4)b=23-13\n5b=10\n\\Rightarrow b=2",
         "zh": "第二式減第一式，兩個 $a$ 剛好抵消。",
         "en": "Subtract the first equation from the second to cancel $a$."
        },
        {
         "title": {
          "zh": "第 5 步 · 回代求值",
          "en": "Step 5 · Substitute back"
         },
         "math": "a=13-4(2)=5",
         "zh": "把 $b$ 放回第一式，餘下的未知數只有 $a$。",
         "en": "Put $b$ back into the first equation. Only $a$ remains unknown."
        },
        {
         "title": {
          "zh": "第 6 步 · 代入新數值",
          "en": "Step 6 · Use the new values"
         },
         "math": "y=5+2(4^2)=5+32=37",
         "zh": "代入新的 $x$，先平方，最後加固定部分。選 B。",
         "en": "Square the new value of $x$ first. Add the fixed part last. Choose B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "設成隨 $x$ 正變而忘記平方 $x^2$（線性推算得 $33$）。",
         "en": "Used linear variation $a+bx$ instead of $a+bx^2$."
        },
        {
         "opt": "C",
         "zh": "從 $23$ 增至 $41$ 需要增加 $18$，但平方的差只有 $7$，應增加 $14$。",
         "en": "A rise from $23$ to $41$ needs $18$, but the squared inputs differ by only $7$, giving a rise of $14$."
        },
        {
         "opt": "D",
         "zh": "誤當成純粹正變 $y=kx^2$（得 $\\frac{13}{4}\\times 16=52$）。",
         "en": "Treated it as pure direct variation $y=kx^2$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "$x^2$ 由 $9$ 增至 $16$，增加 $7$，所以 $y$ 應增加 $2(7)=14$，得 $23+14=37$。",
         "en": "As $x^2$ increases from $9$ to $16$, $y$ rises by $2(7)=14$ to $23+14=37$."
        }
       ],
       "tip": {
        "zh": "部分變先分清固定部分和隨量改變的部分，兩部分各設一個常數。",
        "en": "For partial variation, identify the fixed and varying parts and give each its own constant."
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
          "zh": "第 1 步 · 寫出變分關係",
          "en": "Step 1 · Write the variation formula"
         },
         "math": "y=\\frac{kx}{z^2}",
         "zh": "題目說 $z^2$ 反變，所以分母要放整個平方。",
         "en": "Inverse variation with $z^2$ puts the whole square in the denominator."
        },
        {
         "title": {
          "zh": "第 2 步 · 代入新數值",
          "en": "Step 2 · Use the new values"
         },
         "math": "x'=1.2x,\\quad z'=0.8z",
         "zh": "增加兩成是原來的 $120\\%$，減少兩成則剩 $80\\%$。",
         "en": "A rise of one fifth gives $120\\%$ of the original. A fall of one fifth leaves $80\\%$."
        },
        {
         "title": {
          "zh": "第 3 步 · 代入已知值",
          "en": "Step 3 · Substitute the known values"
         },
         "math": "y'=\\frac{k(1.2x)}{(0.8z)^2}\n=\\frac{1.2kx}{0.64z^2}",
         "zh": "分母的 $0.8$ 也要平方，所以變成 $0.64$。",
         "en": "The factor $0.8$ in the denominator must also be squared, giving $0.64$."
        },
        {
         "title": {
          "zh": "第 4 步 · 計算比值",
          "en": "Step 4 · Find the ratio"
         },
         "math": "\\frac{y'}{y}=\\frac{1.2}{0.64}=1.875",
         "zh": "新值除以原值，相同的 $k$、$x$ 和 $z^2$ 都約去。",
         "en": "Divide the new value by the old. The common factors $k$, $x$ and $z^2$ cancel."
        },
        {
         "title": {
          "zh": "第 5 步 · 換算百分變化",
          "en": "Step 5 · Find the percentage change"
         },
         "math": "(1.875-1)\\times 100\\%=87.5\\%",
         "zh": "減去代表原值的 $1$，餘下才是增加的部分。選 C。",
         "en": "Subtract $1$ for the original amount. The rest is the increase. Choose C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "把兩個 $20\\%$ 直接相加會得 $40\\%$，但分母要先平方再計倍率。",
         "en": "Adding the two changes gives $40\\%$. The denominator factor must be squared before division."
        },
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
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "取原值 $x=z=k=1$，原來 $y=1$，新值 $1.2/0.64=1.875$，增加 $0.875$。",
         "en": "Try $x=z=k=1$. Then $y$ rises from $1$ to $1.2/0.64=1.875$, an increase of $0.875$."
        }
       ],
       "tip": {
        "zh": "求百分變化先計新舊倍率，例如 $1.2\\div0.64$，再減 $1$ 並乘 $100\\%$。",
        "en": "Find the new-to-old ratio, here $1.2\\div0.64$, then subtract $1$ and multiply by $100\\%$."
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
          "zh": "第 1 步 · 找圓內接四邊形的對角",
          "en": "Step 1 · Find opposite angles"
         },
         "math": "\\angle BAD=180^\\circ-\\angle BCD\n=180^\\circ-84^\\circ=96^\\circ",
         "zh": "四點同在一個圓上，$A$ 和 $C$ 處的對角和為 $180^\\circ$。",
         "en": "The four points lie on a circle. The opposite angles at $A$ and $C$ add to $180^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 扣去已知部分",
          "en": "Step 2 · Subtract the known part"
         },
         "math": "\\angle OAD=96^\\circ-52^\\circ=44^\\circ",
         "zh": "在 $A$ 處，從整個大角減去已知的小角，餘下就是 $\\angle OAD$。",
         "en": "At $A$, subtract the known smaller angle from the whole angle. The part left is $\\angle OAD$."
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
         "math": "\\angle ODA=\\angle OAD=44^\\circ",
         "zh": "看 $\\triangle ODA$。兩腰相等，所以對着兩腰的底角，即 $D$ 和 $A$ 處的角，也相等。",
         "en": "In isosceles $\\triangle ODA$ the angles at $D$ and $A$ face equal sides, so they are equal."
        },
        {
         "title": {
          "zh": "第 5 步 · 利用三角形內角和",
          "en": "Step 5 · Use the triangle angle sum"
         },
         "math": "\\angle AOD=180^\\circ-44^\\circ-44^\\circ=92^\\circ",
         "zh": "只看 $\\triangle AOD$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $O$ 處的角。選 D。",
         "en": "Focus on $\\triangle AOD$. Subtract the two known angles from $180^\\circ$ to find the angle at $O$. Choose D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$84^\\circ$ 的頂點在 C，應先求其內對角 $\\angle BAD$。",
         "en": "The $84^\\circ$ angle is at C. Find its opposite angle $\\angle BAD$ first."
        },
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
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "由 $92^\\circ$ 倒推兩底角各為 $44^\\circ$，再加 $52^\\circ$ 得 $96^\\circ$，與 $84^\\circ$ 互補。",
         "en": "An apex angle of $92^\\circ$ gives base angles of $44^\\circ$. Adding $52^\\circ$ gives $96^\\circ$, supplementary to $84^\\circ$."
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
          "ref": "(opp. angles, cyclic quad.)",
          "polygons": [
           [
            "A",
            "B",
            "C",
            "D"
           ]
          ],
          "zh": "四點同在一個圓上，$A$ 和 $C$ 處的對角和為 $180^\\circ$。",
          "en": "The four points lie on a circle. The opposite angles at $A$ and $C$ add to $180^\\circ$.",
          "mathLines": [
           "\\angle BAD=180^\\circ-\\angle BCD",
           "=180^\\circ-84^\\circ=96^\\circ"
          ]
         },
         {
          "arcs": [
           [
            "A",
            "O",
            "D",
            "44°",
            "claim",
            28
           ]
          ],
          "zh": "在 $A$ 處，從整個大角減去已知的小角，餘下就是 $\\angle OAD$。",
          "en": "At $A$, subtract the known smaller angle from the whole angle. The part left is $\\angle OAD$.",
          "mathLines": [
           "\\angle OAD=96^\\circ-52^\\circ=44^\\circ"
          ]
         },
         {
          "ref": "(radii of the same circle)",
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
          "arcs": [
           [
            "D",
            "O",
            "A",
            "44°",
            "accent",
            28
           ]
          ],
          "zh": "看 $\\triangle ODA$。兩腰相等，所以對着兩腰的底角，即 $D$ 和 $A$ 處的角，也相等。",
          "en": "In isosceles $\\triangle ODA$ the angles at $D$ and $A$ face equal sides, so they are equal.",
          "mathLines": [
           "\\angle ODA=\\angle OAD=44^\\circ"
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
          "arcs": [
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
          "answer": "∠AOD = 92° (D)",
          "zh": "只看 $\\triangle AOD$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $O$ 處的角。選 D。",
          "en": "Focus on $\\triangle AOD$. Subtract the two known angles from $180^\\circ$ to find the angle at $O$. Choose D.",
          "mathLines": [
           "\\angle AOD=180^\\circ-44^\\circ-44^\\circ=92^\\circ"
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
          "zh": "第 1 步 · 求 $\\angle QRS$",
          "en": "Step 1 · Find $\\angle QRS$"
         },
         "math": "\\angle QRS=180^\\circ-114^\\circ=66^\\circ",
         "zh": "菱形也是平行四邊形，相鄰兩角互補。",
         "en": "A rhombus is a parallelogram. Adjacent angles add to $180^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 求 $\\angle RST$",
          "en": "Step 2 · Find $\\angle RST$"
         },
         "math": "\\angle RST=180^\\circ-114^\\circ=66^\\circ",
         "zh": "在 $S$ 處，直線上的兩個鄰角合共 $180^\\circ$，扣去已知的一角。",
         "en": "The adjacent angles on the straight line at $S$ total $180^\\circ$. Subtract the known angle."
        },
        {
         "title": {
          "zh": "第 3 步 · 求 $\\angle RTS$",
          "en": "Step 3 · Find $\\angle RTS$"
         },
         "math": "\\angle RTS=\\angle RST=66^\\circ",
         "zh": "$R$ 是圓心，$RS$ 和 $RT$ 是相等的半徑，所以兩個底角相等。",
         "en": "Since $R$ is the centre, $RS$ and $RT$ are equal radii. The base angles are equal."
        },
        {
         "title": {
          "zh": "第 4 步 · 求 $\\angle SRT$",
          "en": "Step 4 · Find $\\angle SRT$"
         },
         "math": "\\angle SRT=180^\\circ-66^\\circ-66^\\circ=48^\\circ",
         "zh": "只看 $\\triangle SRT$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $R$ 處的角。",
         "en": "Focus on $\\triangle SRT$. Subtract the two known angles from $180^\\circ$ to find the angle at $R$."
        },
        {
         "title": {
          "zh": "第 5 步 · 求 $\\angle QRT$",
          "en": "Step 5 · Find $\\angle QRT$"
         },
         "math": "\\angle QRT=66^\\circ+48^\\circ=114^\\circ",
         "zh": "沿 $RS$ 把 $R$ 處的兩個相鄰角合起來。",
         "en": "The two angles on either side of $RS$ make the whole angle at $R$."
        },
        {
         "title": {
          "zh": "第 6 步 · 找出相等的半徑",
          "en": "Step 6 · Use equal radii"
         },
         "math": "RQ=RT",
         "zh": "$RQ$ 和 $RT$ 都從圓心連到圓周，是同一個圓的半徑，所以等長。",
         "en": "Both $RQ$ and $RT$ run from the centre to the circle. Radii of the same circle are equal."
        },
        {
         "title": {
          "zh": "第 7 步 · 求 $\\angle RQT$",
          "en": "Step 7 · Find $\\angle RQT$"
         },
         "math": "\\angle RQT=(180^\\circ-114^\\circ)\\div 2=33^\\circ",
         "zh": "減去頂角後，餘下的 $66^\\circ$ 由兩個相等底角平分。",
         "en": "After removing the vertex angle, split the remaining $66^\\circ$ equally between the base angles."
        },
        {
         "title": {
          "zh": "第 8 步 · 求 $\\angle QUR$",
          "en": "Step 8 · Find $\\angle QUR$"
         },
         "math": "\\angle QUR=180^\\circ-66^\\circ-33^\\circ=81^\\circ",
         "zh": "$U$ 在 $RS$ 及 $QT$ 上，故可用 $R$ 處的 $66^\\circ$ 和 $Q$ 處的 $33^\\circ$。",
         "en": "Since $U$ lies on $RS$ and $QT$, use $66^\\circ$ at $R$ and $33^\\circ$ at $Q$ in the triangle."
        },
        {
         "title": {
          "zh": "第 9 步 · 找對頂角",
          "en": "Step 9 · Find vertically opposite angles"
         },
         "math": "\\angle SUT=\\angle QUR=81^\\circ",
         "zh": "兩線在 $U$ 相交，所求角與剛算出的角是對頂角，兩者相等。選 C。",
         "en": "The lines cross at $U$. The required angle is vertically opposite the one just found, so they are equal. Choose C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$57^\\circ$ 是 $114^\\circ$ 的一半，但 $U$ 在圓內，不能直接套用圓周角定理。",
         "en": "Halving $114^\\circ$ gives $57^\\circ$. Vertex $U$ lies inside the circle, so the inscribed angle theorem does not apply."
        },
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
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "在 $\\triangle SUT$，$\\angle UST=66^\\circ$。又 $\\angle RTS=66^\\circ$、$\\angle RTU=33^\\circ$，餘角為 $180^\\circ-66^\\circ-33^\\circ=81^\\circ$。",
         "en": "In $\\triangle SUT$, $\\angle UST=66^\\circ$. Since $\\angle RTS=66^\\circ$ and $\\angle RTU=33^\\circ$, the last angle is $180^\\circ-66^\\circ-33^\\circ=81^\\circ$."
        }
       ],
       "tip": {
        "zh": "菱形的邊和半徑若共用一段，先標出所有等長線段，再找等腰三角形。",
        "en": "When a side of a rhombus is also a radius, mark all the equal lengths and look for isosceles triangles."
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
          "polygons": [
           [
            "P",
            "Q",
            "R",
            "S"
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
           ]
          ],
          "zh": "菱形也是平行四邊形，相鄰兩角互補。",
          "en": "A rhombus is a parallelogram. Adjacent angles add to $180^\\circ$.",
          "mathLines": [
           "\\angle QRS=180^\\circ-114^\\circ=66^\\circ"
          ]
         },
         {
          "ref": "(angles on a straight line)",
          "arcs": [
           [
            "S",
            "R",
            "T",
            "66°",
            "accent",
            26
           ]
          ],
          "zh": "在 $S$ 處，直線上的兩個鄰角合共 $180^\\circ$，扣去已知的一角。",
          "en": "The adjacent angles on the straight line at $S$ total $180^\\circ$. Subtract the known angle.",
          "mathLines": [
           "\\angle RST=180^\\circ-114^\\circ=66^\\circ"
          ]
         },
         {
          "ref": "(base angles of an isosceles triangle)",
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
          "polygons": [
           [
            "R",
            "S",
            "T"
           ]
          ],
          "zh": "$R$ 是圓心，$RS$ 和 $RT$ 是相等的半徑，所以兩個底角相等。",
          "en": "Since $R$ is the centre, $RS$ and $RT$ are equal radii. The base angles are equal.",
          "mathLines": [
           "\\angle RTS=\\angle RST=66^\\circ"
          ]
         },
         {
          "ref": "(angle sum of a triangle)",
          "polygons": [
           [
            "R",
            "S",
            "T"
           ]
          ],
          "arcs": [
           [
            "R",
            "S",
            "T",
            "48°",
            "claim",
            28
           ]
          ],
          "zh": "只看 $\\triangle SRT$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $R$ 處的角。",
          "en": "Focus on $\\triangle SRT$. Subtract the two known angles from $180^\\circ$ to find the angle at $R$.",
          "mathLines": [
           "\\angle SRT=180^\\circ-66^\\circ-66^\\circ=48^\\circ"
          ]
         },
         {
          "rays": [
           [
            "R",
            "Q",
            "accent"
           ],
           [
            "R",
            "T",
            "accent"
           ]
          ],
          "zh": "沿 $RS$ 把 $R$ 處的兩個相鄰角合起來。",
          "en": "The two angles on either side of $RS$ make the whole angle at $R$.",
          "mathLines": [
           "\\angle QRT=66^\\circ+48^\\circ=114^\\circ"
          ]
         },
         {
          "ref": "(radii of the same circle)",
          "polygons": [
           [
            "R",
            "Q",
            "T"
           ]
          ],
          "rays": [
           [
            "R",
            "Q",
            "accent"
           ],
           [
            "R",
            "T",
            "accent"
           ]
          ],
          "zh": "$RQ$ 和 $RT$ 都從圓心連到圓周，是同一個圓的半徑，所以等長。",
          "en": "Both $RQ$ and $RT$ run from the centre to the circle. Radii of the same circle are equal.",
          "mathLines": [
           "RQ=RT"
          ]
         },
         {
          "ref": "(base angles of an isosceles triangle)",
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
          ],
          "zh": "減去頂角後，餘下的 $66^\\circ$ 由兩個相等底角平分。",
          "en": "After removing the vertex angle, split the remaining $66^\\circ$ equally between the base angles.",
          "mathLines": [
           "\\angle RQT=(180^\\circ-114^\\circ)\\div 2=33^\\circ"
          ]
         },
         {
          "ref": "(angle sum of a triangle)",
          "polygons": [
           [
            "R",
            "Q",
            "U"
           ]
          ],
          "zh": "$U$ 在 $RS$ 及 $QT$ 上，故可用 $R$ 處的 $66^\\circ$ 和 $Q$ 處的 $33^\\circ$。",
          "en": "Since $U$ lies on $RS$ and $QT$, use $66^\\circ$ at $R$ and $33^\\circ$ at $Q$ in the triangle.",
          "mathLines": [
           "\\angle QUR=180^\\circ-66^\\circ-33^\\circ=81^\\circ"
          ]
         },
         {
          "ref": "(vertically opposite angles)",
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
          "answer": "∠SUT = 81° (C)",
          "zh": "兩線在 $U$ 相交，所求角與剛算出的角是對頂角，兩者相等。選 C。",
          "en": "The lines cross at $U$. The required angle is vertically opposite the one just found, so they are equal. Choose C.",
          "mathLines": [
           "\\angle SUT=\\angle QUR=81^\\circ"
          ]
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
          "zh": "第 1 步 · 找弦的中點",
          "en": "Step 1 · Find the chord midpoint"
         },
         "math": "PM=MQ",
         "zh": "圓心到弦的垂線會平分弦，所以 $M$ 是中點。",
         "en": "The perpendicular from the centre bisects the chord, so $M$ is the midpoint."
        },
        {
         "title": {
          "zh": "第 2 步 · 平分總數",
          "en": "Step 2 · Divide into two equal parts"
         },
         "math": "MQ=16\\div 2=8\\text{ cm}",
         "zh": "兩部分相等，所以將剛才的總數除以二。",
         "en": "The two parts are equal. Divide the total by two."
        },
        {
         "title": {
          "zh": "第 3 步 · 寫出畢氏定理",
          "en": "Step 3 · Apply Pythagoras"
         },
         "math": "OQ^2=OM^2+MQ^2\n=6^2+8^2=100",
         "zh": "直角對面的一邊是斜邊。斜邊的平方等於另外兩邊的平方和。",
         "en": "The side opposite the right angle is the hypotenuse. Its square equals the sum of the squares of the two legs."
        },
        {
         "title": {
          "zh": "第 4 步 · 開平方",
          "en": "Step 4 · Take square roots"
         },
         "math": "OQ=\\sqrt{100}=10\\text{ cm}",
         "zh": "邊長是正數，取正平方根。",
         "en": "Use the positive square root for a length."
        },
        {
         "title": {
          "zh": "第 5 步 · 由半徑求直徑",
          "en": "Step 5 · Double the radius"
         },
         "math": "d=2\\times 10=20\\text{ cm}",
         "zh": "題目求直徑，還要把半徑乘二。選 A。",
         "en": "The question asks for the diameter, so double the radius. Choose A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "算出半徑 $10\\text{ cm}$ 後忘記乘以 $2$。",
         "en": "Found the radius $10\\text{ cm}$ instead of the diameter."
        },
        {
         "opt": "C",
         "zh": "$2(6)=12$ 把弦心距當成半徑，甚至比弦長 $16$ 短。",
         "en": "Doubling the chord distance gives $12$, shorter than the chord of length $16$."
        },
        {
         "opt": "D",
         "zh": "$2(16)=32$ 把弦長當半徑。半徑是直角三角形的斜邊 $OQ$。",
         "en": "Doubling $16$ treats the chord as a radius. The radius is the hypotenuse $OQ$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "把 $6,8$ 同除以 $2$，認出 $3,4,5$ 直角三角形。半徑是 $10$，直徑是 $20$。",
         "en": "Halve $6,8$ to see the $3,4,5$ triangle. The radius is $10$ and the diameter is $20$."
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
          "zh": "圓心到弦的垂線會平分弦，所以 $M$ 是中點。",
          "en": "The perpendicular from the centre bisects the chord, so $M$ is the midpoint.",
          "mathLines": [
           "PM=MQ"
          ]
         },
         {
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
          ],
          "zh": "兩部分相等，所以將剛才的總數除以二。",
          "en": "The two parts are equal. Divide the total by two.",
          "mathLines": [
           "MQ=16\\div 2=8\\text{ cm}"
          ]
         },
         {
          "ref": "(Pythagoras)",
          "polygons": [
           [
            "O",
            "M",
            "Q"
           ]
          ],
          "zh": "直角對面的一邊是斜邊。斜邊的平方等於另外兩邊的平方和。",
          "en": "The side opposite the right angle is the hypotenuse. Its square equals the sum of the squares of the two legs.",
          "mathLines": [
           "OQ^2=OM^2+MQ^2",
           "=6^2+8^2=100"
          ]
         },
         {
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
          "zh": "邊長是正數，取正平方根。",
          "en": "Use the positive square root for a length.",
          "mathLines": [
           "OQ=\\sqrt{100}=10\\text{ cm}"
          ]
         },
         {
          "rays": [
           [
            "O",
            "Q",
            "accent"
           ]
          ],
          "final": true,
          "answer": "Diameter = 20 cm (A)",
          "zh": "題目求直徑，還要把半徑乘二。選 A。",
          "en": "The question asks for the diameter, so double the radius. Choose A.",
          "mathLines": [
           "d=2\\times 10=20\\text{ cm}"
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
          "zh": "第 1 步 · 找圓內接四邊形的對角",
          "en": "Step 1 · Find opposite angles"
         },
         "math": "\\angle BED=180^\\circ-\\angle BCD\n=180^\\circ-138^\\circ=42^\\circ",
         "zh": "四點同在一個圓上，$E$ 和 $C$ 處的對角和為 $180^\\circ$。",
         "en": "The four points lie on a circle. The opposite angles at $E$ and $C$ add to $180^\\circ$."
        },
        {
         "title": {
          "zh": "第 2 步 · 找同弓形內的角",
          "en": "Step 2 · Match angles in the same segment"
         },
         "math": "\\angle BAD=\\angle BED=42^\\circ",
         "zh": "兩角都對着弦 $BD$，頂點 $A$ 和 $E$ 在弦的同一側，所以兩角相等。",
         "en": "Both angles stand on chord $BD$. The vertices $A$ and $E$ are on the same side, so the angles are equal."
        },
        {
         "title": {
          "zh": "第 3 步 · 找內錯角",
          "en": "Step 3 · Find alternate angles"
         },
         "math": "\\angle ADE=\\angle BAD=42^\\circ",
         "zh": "沿 $AD$ 找平行線 $AB$ 和 $ED$ 之間的內錯角。",
         "en": "Follow $AD$ to find alternate angles between parallel lines $AB$ and $ED$."
        },
        {
         "title": {
          "zh": "第 4 步 · 對照同一段弧",
          "en": "Step 4 · Identify the common arc"
         },
         "math": "\\angle FDE=\\angle FED=42^\\circ",
         "zh": "$F$ 在 $AD$ 和 $BE$ 上，剛才兩個角正好在小三角形的 $D$ 和 $E$ 處。",
         "en": "Point $F$ lies on $AD$ and $BE$. The angles just found are the ones at $D$ and $E$ of the small triangle."
        },
        {
         "title": {
          "zh": "第 5 步 · 利用三角形內角和",
          "en": "Step 5 · Use the triangle angle sum"
         },
         "math": "\\angle DFE=180^\\circ-42^\\circ-42^\\circ=96^\\circ",
         "zh": "只看 $\\triangle DFE$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $F$ 處的角。選 B。",
         "en": "Focus on $\\triangle DFE$. Subtract the two known angles from $180^\\circ$ to find the angle at $F$. Choose B."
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
         "zh": "若頂角是 $102^\\circ$，兩底角各為 $39^\\circ$，與已求的 $42^\\circ$ 不符。",
         "en": "An apex angle of $102^\\circ$ would give base angles of $39^\\circ$, contradicting $42^\\circ$."
        },
        {
         "opt": "D",
         "zh": "試把 $108^\\circ$ 放回三角形，$108+42+42=192$，超過 $180$。",
         "en": "Testing $108^\\circ$ gives $108+42+42=192$, exceeding the angle sum of $180$ degrees."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "$\\angle AFE$ 是 $\\triangle DFE$ 的外角，等於 $42^\\circ+42^\\circ=84^\\circ$，故鄰角是 $96^\\circ$。",
         "en": "The exterior angle $\\angle AFE$ of $\\triangle DFE$ is $42^\\circ+42^\\circ=84^\\circ$. Its supplement is $96^\\circ$."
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
          "ref": "(opp. angles, cyclic quad.)",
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
           ]
          ],
          "zh": "四點同在一個圓上，$E$ 和 $C$ 處的對角和為 $180^\\circ$。",
          "en": "The four points lie on a circle. The opposite angles at $E$ and $C$ add to $180^\\circ$.",
          "mathLines": [
           "\\angle BED=180^\\circ-\\angle BCD",
           "=180^\\circ-138^\\circ=42^\\circ"
          ]
         },
         {
          "ref": "(angles in the same segment)",
          "arcs": [
           [
            "A",
            "B",
            "D",
            "42°",
            "accent",
            28
           ]
          ],
          "zh": "兩角都對着弦 $BD$，頂點 $A$ 和 $E$ 在弦的同一側，所以兩角相等。",
          "en": "Both angles stand on chord $BD$. The vertices $A$ and $E$ are on the same side, so the angles are equal.",
          "mathLines": [
           "\\angle BAD=\\angle BED=42^\\circ"
          ]
         },
         {
          "ref": "(alternate angles)",
          "rays": [
           [
            "A",
            "B",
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
            "42°",
            "accent",
            26
           ]
          ],
          "zh": "沿 $AD$ 找平行線 $AB$ 和 $ED$ 之間的內錯角。",
          "en": "Follow $AD$ to find alternate angles between parallel lines $AB$ and $ED$.",
          "mathLines": [
           "\\angle ADE=\\angle BAD=42^\\circ"
          ]
         },
         {
          "polygons": [
           [
            "D",
            "F",
            "E"
           ]
          ],
          "zh": "$F$ 在 $AD$ 和 $BE$ 上，剛才兩個角正好在小三角形的 $D$ 和 $E$ 處。",
          "en": "Point $F$ lies on $AD$ and $BE$. The angles just found are the ones at $D$ and $E$ of the small triangle.",
          "mathLines": [
           "\\angle FDE=\\angle FED=42^\\circ"
          ]
         },
         {
          "ref": "(angle sum of a triangle)",
          "polygons": [
           [
            "D",
            "F",
            "E"
           ]
          ],
          "arcs": [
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
          "answer": "∠DFE = 96° (B)",
          "zh": "只看 $\\triangle DFE$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $F$ 處的角。選 B。",
          "en": "Focus on $\\triangle DFE$. Subtract the two known angles from $180^\\circ$ to find the angle at $F$. Choose B.",
          "mathLines": [
           "\\angle DFE=180^\\circ-42^\\circ-42^\\circ=96^\\circ"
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
          "zh": "第 1 步 · 比較兩條弦",
          "en": "Step 1 · Compare the chords"
         },
         "math": "AB=CD=EF",
         "zh": "三條弦有相同刻痕。同圓內等弦與圓心的垂直距離相等。",
         "en": "The three chords have matching ticks. Equal chords in a circle are the same perpendicular distance from the centre."
        },
        {
         "title": {
          "zh": "第 2 步 · 平分 $\\angle PQR$",
          "en": "Step 2 · Bisect $\\angle PQR$"
         },
         "math": "\\angle PQO=\\angle OQR",
         "zh": "$O$ 到 $QP$ 和 $QR$ 的距離相等，所以 $QO$ 平分 $Q$ 處的角。",
         "en": "Point $O$ is equally far from $QP$ and $QR$, so $QO$ bisects the angle at $Q$."
        },
        {
         "title": {
          "zh": "第 3 步 · 平分 $\\angle PRQ$",
          "en": "Step 3 · Bisect $\\angle PRQ$"
         },
         "math": "\\angle PRO=\\angle ORQ",
         "zh": "同樣，$O$ 到 $RP$ 和 $RQ$ 等距，$RO$ 也平分 $R$ 處的角。",
         "en": "Likewise $O$ is equally far from $RP$ and $RQ$. Thus $RO$ bisects the angle at $R$."
        },
        {
         "title": {
          "zh": "第 4 步 · 求差",
          "en": "Step 4 · Find the difference"
         },
         "math": "\\angle PQR+\\angle PRQ=180^\\circ-42^\\circ=138^\\circ",
         "zh": "先看大三角形，從內角和扣去 $P$ 處的已知角。",
         "en": "In the large triangle, subtract the given angle at $P$ from the angle sum."
        },
        {
         "title": {
          "zh": "第 5 步 · 平分總數",
          "en": "Step 5 · Divide into two equal parts"
         },
         "math": "\\angle OQR+\\angle ORQ=138^\\circ\\div 2=69^\\circ",
         "zh": "兩個角各取一半，加起來就是原來總和的一半。",
         "en": "Taking half of each angle gives half of their original sum."
        },
        {
         "title": {
          "zh": "第 6 步 · 利用三角形內角和",
          "en": "Step 6 · Use the triangle angle sum"
         },
         "math": "\\angle QOR=180^\\circ-69^\\circ=111^\\circ",
         "zh": "轉看小三角形，扣去剛求出的兩角之和，餘下是 $O$ 處的角。選 D。",
         "en": "In the smaller triangle, subtract the sum just found to leave the angle at $O$. Choose D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "若忘記平分兩底角，便會算成 $180^\\circ-138^\\circ=42^\\circ$。",
         "en": "Leaving both base angles unhalved gives $180^\\circ-138^\\circ=42^\\circ$."
        },
        {
         "opt": "B",
         "zh": "誤當成圓心角為圓周角兩倍，算成 $2\\times 42^\\circ=84^\\circ$。",
         "en": "Mistakenly doubled $42^\\circ$ to $84^\\circ$."
        },
        {
         "opt": "C",
         "zh": "$138^\\circ$ 是原三角形另外兩角之和。先平分這個和，再從 $180^\\circ$ 減去。",
         "en": "The other two original angles total $138^\\circ$. Halve their sum before subtracting it from $180^\\circ$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "內心與兩頂點所成的角為 $90^\\circ$ 加第三角的一半，得 $90^\\circ+21^\\circ=111^\\circ$。",
         "en": "The angle at the incentre equals $90^\\circ$ plus half the third angle, giving $90^\\circ+21^\\circ=111^\\circ$."
        }
       ],
       "tip": {
        "zh": "三邊在同一圓截出等弦時，圓心到三邊等距，若圓心在三角形內，它就是內心。",
        "en": "If the sides cut equal chords in one circle, the centre is equidistant from all three sides. If inside the triangle, it is the incentre."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true
         },
         "P": {
          "at": 90.373658,
          "r": 2.288151
         },
         "Q": {
          "at": 325.873658,
          "r": 1.447724
         },
         "R": {
          "at": 214.873658,
          "r": 1.447724
         },
         "A": {
          "at": 56.288864
         },
         "B": {
          "at": 346.458452
         },
         "C": {
          "at": 305.288864
         },
         "D": {
          "at": 235.458452
         },
         "E": {
          "at": 194.288864
         },
         "F": {
          "at": 124.458452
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
          "rays": [
           [
            "A",
            "B",
            "accent"
           ],
           [
            "C",
            "D",
            "accent"
           ],
           [
            "E",
            "F",
            "accent"
           ]
          ],
          "zh": "三條弦有相同刻痕。同圓內等弦與圓心的垂直距離相等。",
          "en": "The three chords have matching ticks. Equal chords in a circle are the same perpendicular distance from the centre.",
          "mathLines": [
           "AB=CD=EF"
          ]
         },
         {
          "ref": "(angle bisector)",
          "lines": [
           [
            "O",
            "Q",
            "claim"
           ]
          ],
          "zh": "$O$ 到 $QP$ 和 $QR$ 的距離相等，所以 $QO$ 平分 $Q$ 處的角。",
          "en": "Point $O$ is equally far from $QP$ and $QR$, so $QO$ bisects the angle at $Q$.",
          "mathLines": [
           "\\angle PQO=\\angle OQR"
          ]
         },
         {
          "ref": "(angle bisector)",
          "lines": [
           [
            "O",
            "R",
            "claim"
           ]
          ],
          "zh": "同樣，$O$ 到 $RP$ 和 $RQ$ 等距，$RO$ 也平分 $R$ 處的角。",
          "en": "Likewise $O$ is equally far from $RP$ and $RQ$. Thus $RO$ bisects the angle at $R$.",
          "mathLines": [
           "\\angle PRO=\\angle ORQ"
          ]
         },
         {
          "polygons": [
           [
            "P",
            "Q",
            "R"
           ]
          ],
          "zh": "先看大三角形，從內角和扣去 $P$ 處的已知角。",
          "en": "In the large triangle, subtract the given angle at $P$ from the angle sum.",
          "mathLines": [
           "\\angle PQR+\\angle PRQ=180^\\circ-42^\\circ=138^\\circ"
          ]
         },
         {
          "polygons": [
           [
            "O",
            "Q",
            "R"
           ]
          ],
          "zh": "兩個角各取一半，加起來就是原來總和的一半。",
          "en": "Taking half of each angle gives half of their original sum.",
          "mathLines": [
           "\\angle OQR+\\angle ORQ=138^\\circ\\div 2=69^\\circ"
          ]
         },
         {
          "ref": "(angle sum of a triangle)",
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
          "answer": "∠QOR = 111° (D)",
          "zh": "轉看小三角形，扣去剛求出的兩角之和，餘下是 $O$ 處的角。選 D。",
          "en": "In the smaller triangle, subtract the sum just found to leave the angle at $O$. Choose D.",
          "mathLines": [
           "\\angle QOR=180^\\circ-69^\\circ=111^\\circ"
          ]
         }
        ],
        "cx": 209.473,
        "cy": 267.463,
        "r": 98.537,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "D",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"164.9\" r=\"61.1\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"130.0\" y1=\"25.0\" x2=\"202.9\" y2=\"215.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"202.9\" y1=\"215.0\" x2=\"57.1\" y2=\"215.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"57.1\" y1=\"215.0\" x2=\"130.0\" y2=\"25.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"164.9\" x2=\"202.9\" y2=\"215.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"164.9\" x2=\"57.1\" y2=\"215.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 143.2,173.9 A 16.0,16.0 0 0 1 116.8,173.9\"/><circle cx=\"130.0\" cy=\"164.9\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"130.0\" y=\"154.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"130.0\" cy=\"25.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"130.0\" y=\"15.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text><circle cx=\"202.9\" cy=\"215.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"212.9\" y=\"223.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">Q</text><circle cx=\"57.1\" cy=\"215.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"47.1\" y=\"223.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">R</text><circle cx=\"164.3\" cy=\"114.2\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"174.3\" y=\"110.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"189.3\" cy=\"179.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"199.3\" y=\"175.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"165.0\" cy=\"215.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"165.0\" y=\"229.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"95.0\" cy=\"215.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"95.0\" y=\"229.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"70.7\" cy=\"179.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"59.7\" y=\"181.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text><circle cx=\"95.7\" cy=\"114.2\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"84.7\" y=\"111.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">F</text></svg>",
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
          "zh": "第 1 步 · 找圓內接四邊形的對角",
          "en": "Step 1 · Find opposite angles"
         },
         "math": "\\angle PAB=180^\\circ-\\angle PQB=90^\\circ",
         "zh": "$B$ 在 $QR$ 上，$Q$ 處是直角。圓內接四邊形的對角互補。",
         "en": "As $B$ lies on $QR$, the angle at $Q$ is a right angle. Opposite angles in the cyclic quadrilateral are supplementary."
        },
        {
         "title": {
          "zh": "第 2 步 · 加入輔助線",
          "en": "Step 2 · Draw a construction line"
         },
         "math": "PB^2=PQ^2+QB^2",
         "zh": "連接 $PB$，它是兩個直角三角形共用的斜邊。先在 $\\triangle PQB$ 用畢氏定理。",
         "en": "Join $PB$, the common hypotenuse of the two right triangles. Apply Pythagoras in $\\triangle PQB$ first."
        },
        {
         "title": {
          "zh": "第 3 步 · 算出數值",
          "en": "Step 3 · Evaluate"
         },
         "math": "PB^2=15^2+5^2=250",
         "zh": "下一步仍需要平方值，暫時保留 $250$，不用開平方。",
         "en": "Keep the squared length $250$ because the next calculation needs it."
        },
        {
         "title": {
          "zh": "第 4 步 · 寫出畢氏定理",
          "en": "Step 4 · Apply Pythagoras"
         },
         "math": "AB^2=PB^2-PA^2\n=250-13^2=81",
         "zh": "轉到 $\\triangle PAB$，由斜邊平方減去另一條直角邊的平方。",
         "en": "Switch to $\\triangle PAB$. Subtract the square of the known leg from the square of the hypotenuse."
        },
        {
         "title": {
          "zh": "第 5 步 · 開平方",
          "en": "Step 5 · Take square roots"
         },
         "math": "AB=\\sqrt{81}=9\\text{ cm}",
         "zh": "邊長是正數，取正平方根。",
         "en": "Use the positive square root for a length."
        },
        {
         "title": {
          "zh": "第 6 步 · 找直線上的鄰角",
          "en": "Step 6 · Use angles on a straight line"
         },
         "math": "\\angle RAB=180^\\circ-90^\\circ=90^\\circ",
         "zh": "在 $A$ 處，直線上的兩個鄰角合共 $180^\\circ$，扣去已知的一角。",
         "en": "The adjacent angles on the straight line at $A$ total $180^\\circ$. Subtract the known angle."
        },
        {
         "title": {
          "zh": "第 7 步 · 證明三角形相似",
          "en": "Step 7 · Show the triangles are similar"
         },
         "math": "\\angle BRA=\\angle PRQ\n\\triangle RBA\\sim \\triangle RPQ",
         "zh": "兩三角形在 $A$ 和 $Q$ 各有一直角，又共用 $R$ 處的角，故由 AA 得相似。",
         "en": "The right angles at $A$ and $Q$ match. The triangles share the angle at $R$, giving similarity by AA."
        },
        {
         "title": {
          "zh": "第 8 步 · 配對對應邊",
          "en": "Step 8 · Match corresponding sides"
         },
         "math": "\\frac{AR}{QR}=\\frac{BR}{PR}=\\frac{AB}{PQ}\n\\frac{AB}{PQ}=\\frac{9}{15}=\\frac{3}{5}",
         "zh": "依相似次序配對，各分數都是小三角形的邊除以大三角形的對應邊。",
         "en": "Use the similarity order. Each fraction is a small side divided by the corresponding large side."
        },
        {
         "title": {
          "zh": "第 9 步 · 設未知數",
          "en": "Step 9 · Define the unknown"
         },
         "math": "AR=x,\\quad QR=y\n\\frac{x}{y}=\\frac{3}{5}",
         "zh": "把所求長度記作 $x$，整段 $QR$ 記作 $y$，先寫出第一對邊的比例。",
         "en": "Let $x$ be the required length and $y$ the full length $QR$. Use the first pair of corresponding sides."
        },
        {
         "title": {
          "zh": "第 10 步 · 用 $x$ 表示 $y$",
          "en": "Step 10 · Write $y$ in terms of $x$"
         },
         "math": "5x=3y\ny=\\frac{5x}{3}",
         "zh": "交叉相乘後兩邊除以三，以便稍後把 $y$ 換成含 $x$ 的式子。",
         "en": "Cross multiply and divide by three so we can replace $y$ with an expression in $x$ later."
        },
        {
         "title": {
          "zh": "第 11 步 · 寫出關係式",
          "en": "Step 11 · Write the relationship"
         },
         "math": "BR=y-5,\\quad PR=x+13\n\\frac{y-5}{x+13}=\\frac{3}{5}",
         "zh": "第二對邊中，$BR$ 要從全長扣除 $QB$，$PR$ 則要加上 $PA$。",
         "en": "For the second pair, subtract $QB$ from the whole length for $BR$, but add $PA$ for $PR$."
        },
        {
         "title": {
          "zh": "第 12 步 · 消去分母",
          "en": "Step 12 · Clear the denominator"
         },
         "math": "5(y-5)=3(x+13)\n5y-25=3x+39",
         "zh": "交叉相乘，左右兩邊都要把括號內每一項乘開。",
         "en": "Cross multiply. Distribute each multiplier over both terms in its bracket."
        },
        {
         "title": {
          "zh": "第 13 步 · 代入已知值",
          "en": "Step 13 · Substitute the known values"
         },
         "math": "\\frac{25x}{3}-25=3x+39\n25x-75=9x+117",
         "zh": "以 $5x/3$ 代替 $y$，再將每一項都乘 $3$ 去分母。",
         "en": "Replace $y$ by $5x/3$, then multiply every term by $3$ to clear the denominator."
        },
        {
         "title": {
          "zh": "第 14 步 · 解出 $AR$ 的長度",
          "en": "Step 14 · Solve for the length of $AR$"
         },
         "math": "16x=192\nAR=x=192\\div 16=12\\text{ cm}",
         "zh": "兩邊減 $9x$ 再加 $75$，最後除以 $16$，這就是 $AR$ 的長度。選 A。",
         "en": "Subtract $9x$, add $75$ and divide by $16$. This gives the length $AR$. Choose A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "若 $AR=10$，由比例得 $QR=50/3$，但 $15^2+(50/3)^2\\ne23^2$。",
         "en": "If $AR=10$, similarity gives $QR=50/3$, but $15^2+(50/3)^2\\ne23^2$."
        },
        {
         "opt": "C",
         "zh": "若 $AR=15$，則 $QR=25$，但 $15^2+25^2\\ne28^2$。",
         "en": "Taking $AR=15$ gives $QR=25$, but $15^2+25^2\\ne28^2$."
        },
        {
         "opt": "D",
         "zh": "若 $AR=16$，則 $QR=80/3$，但 $15^2+(80/3)^2\\ne29^2$。",
         "en": "Taking $AR=16$ gives $QR=80/3$, but $15^2+(80/3)^2\\ne29^2$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "試 $AR=12$，則 $PR=25$，由 $15,20,25$ 得 $QR=20$。核對 $12/20=15/25$。",
         "en": "Try $AR=12$. Then $PR=25$ and the $15,20,25$ triangle gives $QR=20$. Check $12/20=15/25$."
        }
       ],
       "tip": {
        "zh": "圓內接四邊形有直角時，先標出另一個直角，再找共用斜邊的三角形。",
        "en": "Mark the opposite right angle in a cyclic quadrilateral, then look for triangles sharing a hypotenuse."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true,
          "hidden": true
         },
         "Q": {
          "at": 70.158731
         },
         "P": {
          "at": 213.288833
         },
         "R": {
          "at": 344.922373,
          "r": 2.408319
         },
         "B": {
          "at": 33.288833
         },
         "A": {
          "at": 323.898526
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
           "dx": -11.0,
           "dy": -8.7
          },
          {
           "id": "pa",
           "between": [
            "P",
            "A"
           ],
           "text": "13",
           "dx": 2.9,
           "dy": 12.5
          },
          {
           "id": "qb",
           "between": [
            "Q",
            "B"
           ],
           "text": "5",
           "dx": 9.3,
           "dy": -11.8
          }
         ]
        },
        "steps": [
         {
          "ref": "(opp. angles, cyclic quad.)",
          "polygons": [
           [
            "P",
            "Q",
            "B",
            "A"
           ]
          ],
          "arcs": [
           [
            "A",
            "P",
            "B",
            "90°",
            "claim",
            16
           ]
          ],
          "zh": "$B$ 在 $QR$ 上，$Q$ 處是直角。圓內接四邊形的對角互補。",
          "en": "As $B$ lies on $QR$, the angle at $Q$ is a right angle. Opposite angles in the cyclic quadrilateral are supplementary.",
          "mathLines": [
           "\\angle PAB=180^\\circ-\\angle PQB=90^\\circ"
          ]
         },
         {
          "lines": [
           [
            "P",
            "B",
            "accent"
           ]
          ],
          "polygons": [
           [
            "P",
            "Q",
            "B"
           ]
          ],
          "zh": "連接 $PB$，它是兩個直角三角形共用的斜邊。先在 $\\triangle PQB$ 用畢氏定理。",
          "en": "Join $PB$, the common hypotenuse of the two right triangles. Apply Pythagoras in $\\triangle PQB$ first.",
          "mathLines": [
           "PB^2=PQ^2+QB^2"
          ]
         },
         {
          "polygons": [
           [
            "P",
            "Q",
            "B"
           ]
          ],
          "zh": "下一步仍需要平方值，暫時保留 $250$，不用開平方。",
          "en": "Keep the squared length $250$ because the next calculation needs it.",
          "mathLines": [
           "PB^2=15^2+5^2=250"
          ]
         },
         {
          "ref": "(Pythagoras)",
          "polygons": [
           [
            "P",
            "A",
            "B"
           ]
          ],
          "zh": "轉到 $\\triangle PAB$，由斜邊平方減去另一條直角邊的平方。",
          "en": "Switch to $\\triangle PAB$. Subtract the square of the known leg from the square of the hypotenuse.",
          "mathLines": [
           "AB^2=PB^2-PA^2",
           "=250-13^2=81"
          ]
         },
         {
          "rays": [
           [
            "A",
            "B",
            "accent"
           ]
          ],
          "zh": "邊長是正數，取正平方根。",
          "en": "Use the positive square root for a length.",
          "mathLines": [
           "AB=\\sqrt{81}=9\\text{ cm}"
          ]
         },
         {
          "ref": "(angles on a straight line)",
          "arcs": [
           [
            "A",
            "R",
            "B",
            "90°",
            "claim",
            16
           ]
          ],
          "zh": "在 $A$ 處，直線上的兩個鄰角合共 $180^\\circ$，扣去已知的一角。",
          "en": "The adjacent angles on the straight line at $A$ total $180^\\circ$. Subtract the known angle.",
          "mathLines": [
           "\\angle RAB=180^\\circ-90^\\circ=90^\\circ"
          ]
         },
         {
          "ref": "(AA)",
          "polygons": [
           [
            "R",
            "B",
            "A"
           ],
           [
            "R",
            "P",
            "Q"
           ]
          ],
          "zh": "兩三角形在 $A$ 和 $Q$ 各有一直角，又共用 $R$ 處的角，故由 AA 得相似。",
          "en": "The right angles at $A$ and $Q$ match. The triangles share the angle at $R$, giving similarity by AA.",
          "mathLines": [
           "\\angle BRA=\\angle PRQ",
           "\\triangle RBA\\sim \\triangle RPQ"
          ]
         },
         {
          "rays": [
           [
            "A",
            "B",
            "accent"
           ],
           [
            "P",
            "Q",
            "accent"
           ]
          ],
          "zh": "依相似次序配對，各分數都是小三角形的邊除以大三角形的對應邊。",
          "en": "Use the similarity order. Each fraction is a small side divided by the corresponding large side.",
          "mathLines": [
           "\\frac{AR}{QR}=\\frac{BR}{PR}=\\frac{AB}{PQ}",
           "\\frac{AB}{PQ}=\\frac{9}{15}=\\frac{3}{5}"
          ]
         },
         {
          "rays": [
           [
            "A",
            "R",
            "accent"
           ],
           [
            "Q",
            "R",
            "accent"
           ]
          ],
          "zh": "把所求長度記作 $x$，整段 $QR$ 記作 $y$，先寫出第一對邊的比例。",
          "en": "Let $x$ be the required length and $y$ the full length $QR$. Use the first pair of corresponding sides.",
          "mathLines": [
           "AR=x,\\quad QR=y",
           "\\frac{x}{y}=\\frac{3}{5}"
          ]
         },
         {
          "rays": [
           [
            "A",
            "R",
            "accent"
           ],
           [
            "Q",
            "R",
            "accent"
           ]
          ],
          "zh": "交叉相乘後兩邊除以三，以便稍後把 $y$ 換成含 $x$ 的式子。",
          "en": "Cross multiply and divide by three so we can replace $y$ with an expression in $x$ later.",
          "mathLines": [
           "5x=3y",
           "y=\\frac{5x}{3}"
          ]
         },
         {
          "rays": [
           [
            "B",
            "R",
            "accent"
           ],
           [
            "P",
            "R",
            "accent"
           ]
          ],
          "zh": "第二對邊中，$BR$ 要從全長扣除 $QB$，$PR$ 則要加上 $PA$。",
          "en": "For the second pair, subtract $QB$ from the whole length for $BR$, but add $PA$ for $PR$.",
          "mathLines": [
           "BR=y-5,\\quad PR=x+13",
           "\\frac{y-5}{x+13}=\\frac{3}{5}"
          ]
         },
         {
          "rays": [
           [
            "B",
            "R",
            "accent"
           ],
           [
            "P",
            "R",
            "accent"
           ]
          ],
          "zh": "交叉相乘，左右兩邊都要把括號內每一項乘開。",
          "en": "Cross multiply. Distribute each multiplier over both terms in its bracket.",
          "mathLines": [
           "5(y-5)=3(x+13)",
           "5y-25=3x+39"
          ]
         },
         {
          "rays": [
           [
            "A",
            "R",
            "accent"
           ],
           [
            "Q",
            "R",
            "accent"
           ]
          ],
          "zh": "以 $5x/3$ 代替 $y$，再將每一項都乘 $3$ 去分母。",
          "en": "Replace $y$ by $5x/3$, then multiply every term by $3$ to clear the denominator.",
          "mathLines": [
           "\\frac{25x}{3}-25=3x+39",
           "25x-75=9x+117"
          ]
         },
         {
          "segmentLabels": [
           {
            "id": "ar",
            "between": [
             "A",
             "R"
            ],
            "text": "AR = 12",
            "dx": 7.9,
            "dy": 19.0
           }
          ],
          "final": true,
          "answer": "AR = 12 cm (A)",
          "zh": "兩邊減 $9x$ 再加 $75$，最後除以 $16$，這就是 $AR$ 的長度。選 A。",
          "en": "Subtract $9x$, add $75$ and divide by $16$. This gives the length $AR$. Choose A.",
          "mathLines": [
           "16x=192",
           "AR=x=192\\div 16=12\\text{ cm}"
          ]
         }
        ],
        "cx": 143.04,
        "cy": 204.0,
        "r": 101.04,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "A",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><line x1=\"30.0\" y1=\"190.0\" x2=\"102.0\" y2=\"94.0\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"102.0\" y1=\"94.0\" x2=\"230.0\" y2=\"190.0\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"30.0\" y1=\"190.0\" x2=\"230.0\" y2=\"190.0\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"134.0\" y1=\"190.0\" x2=\"134.0\" y2=\"118.0\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.15\" points=\"96.6,101.2 103.8,106.6 109.2,99.4\"/><circle cx=\"102.0\" cy=\"94.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"102.0\" y=\"84.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">Q</text><circle cx=\"30.0\" cy=\"190.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"20.0\" y=\"200.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text><circle cx=\"230.0\" cy=\"190.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"240.0\" y=\"200.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">R</text><circle cx=\"134.0\" cy=\"118.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"145.0\" y=\"114.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"134.0\" cy=\"190.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"134.0\" y=\"204.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text></svg>",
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
          "zh": "第 1 步 · 檢查端點",
          "en": "Step 1 · Check the endpoints"
         },
         "math": "x=-2,\\quad x=5",
         "zh": "先讀數線的兩個分界點。空心點代表不包括端點。",
         "en": "Read the two boundary values. Open dots exclude the endpoints."
        },
        {
         "title": {
          "zh": "第 2 步 · 找出範圍",
          "en": "Step 2 · Find the interval"
         },
         "math": "-2 < x < 5",
         "zh": "線段在兩點之間，只取嚴格介乎兩端的數。",
         "en": "The line joins the dots. Take only the values strictly between them."
        },
        {
         "title": {
          "zh": "第 3 步 · 找出因式",
          "en": "Step 3 · Find the factors"
         },
         "math": "(x+2)(x-5)",
         "zh": "分界點 $r$ 令因式 $x-r$ 等於零，按兩點寫出乘積。",
         "en": "Each boundary value $r$ makes $x-r$ zero. Form the product of the two factors."
        },
        {
         "title": {
          "zh": "第 4 步 · 判斷正負",
          "en": "Step 4 · Check the signs"
         },
         "math": "(x+2)(x-5)<0",
         "zh": "中間兩因式異號，乘積為負，空心端點排除零。",
         "en": "Between the roots the factors have opposite signs. Open endpoints exclude zero."
        },
        {
         "title": {
          "zh": "第 5 步 · 展開括號",
          "en": "Step 5 · Expand the brackets"
         },
         "math": "x^2-5x+2x-10<0\nx^2-3x-10<0",
         "zh": "逐項相乘，再合併中間兩個一次項。選 B。",
         "en": "Multiply term by term, then combine the two middle terms. Choose B."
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
        },
        {
         "opt": "D",
         "zh": "試 $x=0$，圖中包括這點，但 $-10>0$ 不成立。",
         "en": "The graph includes $0$, yet $-10>0$ fails."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "取區間內的 $0$ 得 $-10$。再試 $5$ 得 $0$，空心點不包括等號。",
         "en": "Inside the interval $0$ gives $-10$. At $5$ the value is $0$, excluded by the open endpoint."
        }
       ],
       "tip": {
        "zh": "二次項係數為正且有兩相異實根時，兩根之間為負、兩側為正，實心端點才包括等號。",
        "en": "With a positive leading coefficient and two distinct real roots, the sign is negative between the roots and positive outside. Filled endpoints include equality."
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
          "zh": "第 1 步 · 找出所有可能",
          "en": "Step 1 · Count all outcomes"
         },
         "math": "C^5_2=\\frac{5\\times 4}{2}=10",
         "zh": "同時抽兩個，交換次序仍是同一對，所以要除以 $2$。",
         "en": "A simultaneous draw has no order. Divide by $2$ because reversing a pair gives the same draw."
        },
        {
         "title": {
          "zh": "第 2 步 · 分開情況",
          "en": "Step 2 · List the cases"
         },
         "math": "2+6=8,\\quad2+10=12",
         "zh": "由最小的 $2$ 開始配對。配 $6$ 或 $10$ 才能令和是 $4$ 的倍數。",
         "en": "Start with $2$. Pairing it with $6$ or $10$ gives a multiple of $4$."
        },
        {
         "title": {
          "zh": "第 3 步 · 點算符合條件的情況",
          "en": "Step 3 · Count favourable outcomes"
         },
         "math": "4+8=12,\\quad6+10=16",
         "zh": "再從 $4$、$6$、$8$ 開始，只配更大的數，避免重複。",
         "en": "Continue with $4$, $6$ and $8$. Pair each with larger numbers only to avoid duplicates."
        },
        {
         "title": {
          "zh": "第 4 步 · 計算概率",
          "en": "Step 4 · Find the probability"
         },
         "math": "P=\\frac{2+2}{10}=\\frac{2}{5}",
         "zh": "把符合條件的配對數放在分子，全部等可能的配對數放在分母。選 C。",
         "en": "Put the number of successful pairs over the total number of equally likely pairs. Choose C."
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
        },
        {
         "opt": "D",
         "zh": "$6/10$ 是兩組各取一個的概率，這些和除以 $4$ 都餘 $2$。",
         "en": "The six cross-group pairs give $6/10$, but their sums all leave remainder $2$ on division by $4$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "把球分為 $\\{4,8\\}$ 和 $\\{2,6,10\\}$。同組才可湊成 $4$ 的倍數，故有 $1+3=4$ 組。",
         "en": "Split into $\\{4,8\\}$ and $\\{2,6,10\\}$. Only within-group pairs work, giving $1+3=4$ pairs."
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
          "zh": "第 1 步 · 點算個數",
          "en": "Step 1 · Count the values"
         },
         "math": "26\\times 26=26^2",
         "zh": "每個字母位置都有 $26$ 個選擇，可以重複，所以第二個位置仍有 $26$ 個選擇。",
         "en": "Each letter has $26$ choices. Repetition is allowed, so the second still has $26$."
        },
        {
         "title": {
          "zh": "第 2 步 · 計算乘積",
          "en": "Step 2 · Multiply"
         },
         "math": "10\\times 10\\times 10\\times 10=10^4",
         "zh": "由 $0$ 至 $9$ 共十個數字，四個位置各有十個選擇。",
         "en": "There are ten digits from $0$ to $9$, giving ten choices in each of four places."
        },
        {
         "title": {
          "zh": "第 3 步 · 運用乘法原理",
          "en": "Step 3 · Use the multiplication rule"
         },
         "math": "26^2\\times 10^4",
         "zh": "每一種第一部分的填法都能配上第二部分的所有填法，所以兩個數要相乘。選 D。",
         "en": "Each choice for the first part goes with every choice for the second, so multiply the two counts. Choose D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "每個前綴都可配所有後綴，用加法便漏掉這些配搭。",
         "en": "Every prefix can accompany every suffix. Addition misses these pairings."
        },
        {
         "opt": "B",
         "zh": "把選項數與位數對調了。",
         "en": "Swapped the base and exponent."
        },
        {
         "opt": "C",
         "zh": "忽略「允許重複」而錯用了 $P^{26}_2 \\times P^{10}_4$。",
         "en": "Used $P^{26}_2 \\times P^{10}_4$ even though repetition is allowed."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "固定一組字母時，數字可由 $0000$ 到 $9999$，共 $10000$ 種，再乘 $26^2$。",
         "en": "For a fixed letter pair, the digits run from $0000$ to $9999$, giving $10000$ strings. Multiply by $26^2$."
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
          "zh": "第 1 步 · 先處理限制",
          "en": "Step 1 · Start with the restriction"
         },
         "math": "\\{5,6,8\\}",
         "zh": "大於 $5000$，先決定千位。其餘數字都不是零，千位用 $5$ 也可以。",
         "en": "Start with the thousands digit to exceed $5000$. Even $5$ works because the remaining digits are nonzero."
        },
        {
         "title": {
          "zh": "第 2 步 · 找出可用位置",
          "en": "Step 2 · Find the available positions"
         },
         "math": "5-1=4",
         "zh": "數字不能重複，選好受限制的一位後，可用數字少了一個。",
         "en": "Digits cannot repeat. Once the restricted place is filled, one fewer digit remains."
        },
        {
         "title": {
          "zh": "第 3 步 · 排列其餘位置",
          "en": "Step 3 · Fill the remaining positions"
         },
         "math": "4\\times 3\\times 2=24",
         "zh": "按百位、十位、個位的次序填，每填一位便少一個選擇。",
         "en": "Fill hundreds, tens and units in order. Each place uses one more digit."
        },
        {
         "title": {
          "zh": "第 4 步 · 運用乘法原理",
          "en": "Step 4 · Use the multiplication rule"
         },
         "math": "3\\times 24=72",
         "zh": "第一步每個選擇都能配上以上所有排列。選 A。",
         "en": "Each of the three starting choices works with every arrangement just counted. Choose A."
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
        },
        {
         "opt": "D",
         "zh": "$3(5^3)=375$ 容許重用已選的數字。每填一位，選擇數應減一。",
         "en": "The count $3(5^3)=375$ reuses digits. Each filled place reduces the number available by one."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "全部有 $5(4)(3)(2)=120$ 個。扣除以 $2,3$ 開首的 $2(24)=48$ 個，餘 $72$ 個。",
         "en": "From $5(4)(3)(2)=120$ numbers remove the $2(24)=48$ starting with $2$ or $3$, leaving $72$."
        }
       ],
       "tip": {
        "zh": "先定千位，再檢查其餘數字能否剛好湊成界值。本題沒有 $0$，以 $5$ 開首也合格。",
        "en": "Fix the leading digit and check whether equality is possible. With no zero here, a leading $5$ qualifies."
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
          "zh": "第 1 步 · 找出所有可能",
          "en": "Step 1 · Count all outcomes"
         },
         "math": "5\\times 4=20",
         "zh": "甲盒的每張卡都能配乙盒任何一張，先算總配對數。",
         "en": "Each card in box A pairs with any card in box B. Count all pairs first."
        },
        {
         "title": {
          "zh": "第 2 步 · 當 $B=4$",
          "en": "Step 2 · When $B=4$"
         },
         "math": "B=4,\\quad A\\in \\{1,2,3,4,5\\}",
         "zh": "乙盒抽到 $4$，已經有因數 $4$，所以甲盒五張卡都合適。",
         "en": "A $4$ from box B already supplies the factor $4$, so all five cards in A work."
        },
        {
         "title": {
          "zh": "第 3 步 · 當 $B=6$",
          "en": "Step 3 · When $B=6$"
         },
         "math": "B=6,\\quad A\\in \\{2,4\\}",
         "zh": "$6$ 只提供一個因數 $2$，要湊成 $4$，甲盒必須抽到偶數。",
         "en": "The $6$ supplies one factor of $2$. To make $4$, the card from A must be even."
        },
        {
         "title": {
          "zh": "第 4 步 · 當 $B=5$ 或 $7$",
          "en": "Step 4 · When $B=5$ or $7$"
         },
         "math": "B\\in \\{5,7\\},\\quad A=4",
         "zh": "這兩個都是奇數，只能靠甲盒的 $4$，各有一種配法。",
         "en": "Both are odd. Each needs the $4$ from A, giving one pair each."
        },
        {
         "title": {
          "zh": "第 5 步 · 計算概率",
          "en": "Step 5 · Find the probability"
         },
         "math": "P=\\frac{5+2+1+1}{20}=\\frac{9}{20}",
         "zh": "按乙盒抽到的卡分類，四類沒有重疊，可直接相加。選 D。",
         "en": "The four cases use different cards from B, so add their counts before dividing by the total. Choose D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "若整欄漏去 $B=6$，便少了 $(2,6),(4,6)$，誤得 $7/20$。",
         "en": "Skipping the entire $B=6$ column loses $(2,6),(4,6)$ and gives $7/20$."
        },
        {
         "opt": "B",
         "zh": "列表點算時漏數了 $(4,5)$ 或 $(4,7)$ 其中一個。",
         "en": "Missed one of the pairs $(4,5)$ or $(4,7)$."
        },
        {
         "opt": "C",
         "zh": "直接算 $5+4+1=10$ 把 $(4,4)$ 計了兩次，須扣一。",
         "en": "The count $5+4+1=10$ includes $(4,4)$ twice. Subtract one copy."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "至少一張為 $4$ 有 $5+4-1=8$ 組。另加 $(2,6)$，共 $9$ 組。",
         "en": "A $4$ on either card gives $5+4-1=8$ pairs. Add $(2,6)$ for nine."
        }
       ],
       "tip": {
        "zh": "判斷乘積能否被 $4$ 整除，只需數兩個因數合共有沒有至少兩個質因數 $2$。",
        "en": "For a product to be divisible by $4$, look for at least two factors of $2$ across the two numbers."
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
          "zh": "第 1 步 · 把根 $\\alpha$ 代入方程",
          "en": "Step 1 · Substitute the root $\\alpha$"
         },
         "math": "3\\alpha^2-6\\alpha+2=0",
         "zh": "$\\alpha$ 是方程的根，代入後左邊等於零。",
         "en": "As $\\alpha$ is a root, substituting it gives zero on the left."
        },
        {
         "title": {
          "zh": "第 2 步 · 移項",
          "en": "Step 2 · Move terms"
         },
         "math": "3\\alpha^2-6\\alpha=-2",
         "zh": "先移走常數項，保留兩個含 $\\alpha$ 的項作為整體。",
         "en": "Move the constant and keep both terms in $\\alpha$ together."
        },
        {
         "title": {
          "zh": "第 3 步 · 找出因式",
          "en": "Step 3 · Find the factors"
         },
         "math": "6\\alpha^2-12\\alpha+7\n=2(3\\alpha^2-6\\alpha)+7",
         "zh": "目標式首兩項的係數都大了一倍，只從這兩項抽出 $2$。",
         "en": "The first two coefficients have doubled. Factor $2$ out of just those terms."
        },
        {
         "title": {
          "zh": "第 4 步 · 代入整個括號的值",
          "en": "Step 4 · Replace the entire bracket"
         },
         "math": "2(-2)+7=-4+7=3",
         "zh": "括號內正好是第二步的整體，直接換成 $-2$。選 B。",
         "en": "The bracket is exactly the expression from Step 2. Replace it with $-2$. Choose B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "原式乘二時常數也要乘二。比較常數應算 $7-4$，不能多扣 $2$。",
         "en": "Doubling the equation also doubles its constant. Use $7-4$ without subtracting another $2$."
        },
        {
         "opt": "C",
         "zh": "只代了 $-2$ 而忘了乘以倍數 $2$（得 $-2+7=5$）。",
         "en": "Forgot the factor of $2$ when substituting $-2$."
        },
        {
         "opt": "D",
         "zh": "把 $3\\alpha^2-6\\alpha+2=0$ 移項時錯寫成 $+2$（得 $2(2)+7=11$）。",
         "en": "Forgot to change the sign of $+2$ when moving it to the right side."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "把目標寫成 $2(3\\alpha^2-6\\alpha+2)+3$。括號等於零，只餘 $3$。",
         "en": "Write the target as $2(3\\alpha^2-6\\alpha+2)+3$. The bracket vanishes, leaving $3$."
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
          "zh": "第 1 步 · 展開括號",
          "en": "Step 1 · Expand the brackets"
         },
         "math": "(3+i)(k-2i)\n=3k-6i+ki-2i^2",
         "zh": "要判斷何時是實數，先逐項相乘，找出所有含 $i$ 的項。",
         "en": "To see when the product is real, expand to find all terms involving $i$."
        },
        {
         "title": {
          "zh": "第 2 步 · 代入已知值",
          "en": "Step 2 · Substitute the known values"
         },
         "math": "-2i^2=-2(-1)=2",
         "zh": "因為 $i^2=-1$，最後一項其實是實數。",
         "en": "Since $i^2=-1$, the last term is real."
        },
        {
         "title": {
          "zh": "第 3 步 · 整理同類項",
          "en": "Step 3 · Collect like terms"
         },
         "math": "(3k+2)+(k-6)i",
         "zh": "從 $-6i+ki$ 抽出 $i$，括號內就是虛部。",
         "en": "Factor $i$ out of $-6i+ki$. Its coefficient is the imaginary part."
        },
        {
         "title": {
          "zh": "第 4 步 · 解方程",
          "en": "Step 4 · Solve the equation"
         },
         "math": "k-6=0\n\\Rightarrow k=6",
         "zh": "要令整個乘積是實數，虛部必須等於零。選 C。",
         "en": "For a real product, the imaginary part must be zero. Choose C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤令實部 $3k+2=0$（那是純虛數的條件）。",
         "en": "Set the real part $3k+2=0$ instead of the imaginary part."
        },
        {
         "opt": "B",
         "zh": "代 $2$ 得虛部 $2-6=-4$，仍有 $-4i$。",
         "en": "At $2$ the imaginary part is $2-6=-4$, leaving $-4i$."
        },
        {
         "opt": "D",
         "zh": "正負號出錯，把 $-6i+ki=0$ 寫成 $k=-6$。",
         "en": "Sign error when equating the imaginary part to $0$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "代 $6$ 得 $(3+i)2(3-i)=2(9+1)=20$，沒有虛部。",
         "en": "At $6$ the product is $(3+i)2(3-i)=2(9+1)=20$, with zero imaginary part."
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
          "zh": "第 1 步 · 先看相反情況",
          "en": "Step 1 · Consider the complement"
         },
         "math": "X\\le 2\\quad\\text{vs.}\\quad X=3",
         "zh": "用 $X$ 表示答對題數。「至多兩題」只排除三題全對。",
         "en": "Let $X$ count correct answers. At most two excludes only three correct answers."
        },
        {
         "title": {
          "zh": "第 2 步 · 計算乘積",
          "en": "Step 2 · Multiply"
         },
         "math": "\\frac{1}{3}\\times \\frac{1}{4}\\times \\frac{1}{6}",
         "zh": "各題獨立，全對要把三題答對的概率相乘。",
         "en": "The answers are independent. Multiply the three probabilities of a correct answer."
        },
        {
         "title": {
          "zh": "第 3 步 · 計算概率",
          "en": "Step 3 · Find the probability"
         },
         "math": "\\frac{1}{3\\times 4\\times 6}=\\frac{1}{72}",
         "zh": "分子全部是 $1$，分母相乘，得到全對的概率。",
         "en": "All numerators are $1$. Multiply the denominators to get the probability of all correct."
        },
        {
         "title": {
          "zh": "第 4 步 · 用一減去補集概率",
          "en": "Step 4 · Subtract from one"
         },
         "math": "1 - \\frac{1}{72} = \\frac{71}{72}",
         "zh": "從總概率 $1$ 扣去剛才唯一排除的情況。選 B。",
         "en": "Subtract the only excluded case from the total probability of $1$. Choose B."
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
        },
        {
         "opt": "D",
         "zh": "$7/12$ 是至少一題答對的概率，與至多兩題答對的限制不同。",
         "en": "The value $7/12$ is the probability of at least one correct answer, which also allows three correct."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "用 $3,4,6$ 格分別表示三題的等可能結果，每題只有一格答對。共 $72$ 格組合，只有一組全對。",
         "en": "Model the questions with $3,4,6$ equally likely slots, one correct slot each. Only one of $72$ combinations is all correct."
        }
       ],
       "tip": {
        "zh": "若「至多」只排除全對，便用 $1$ 減去全對的概率。",
        "en": "If the upper limit excludes only a perfect score, subtract the probability of a perfect score from $1$."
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
          "zh": "第 1 步 · 先看相反情況",
          "en": "Step 1 · Consider the complement"
         },
         "math": "4+2=6,\\quad 6-4=2",
         "zh": "兩次內未抽到藍卡，表示兩次都是黃卡。六張卡中有兩張黃卡。",
         "en": "Failure within two draws means two yellow cards. Two of the six are yellow."
        },
        {
         "title": {
          "zh": "第 2 步 · 第一次失敗",
          "en": "Step 2 · First failure"
         },
         "math": "\\frac{2}{6}",
         "zh": "第一次失敗的概率是不能成功的數目除以總數。",
         "en": "For the first failure, divide the number of unsuccessful choices by the total."
        },
        {
         "title": {
          "zh": "第 3 步 · 第二次也失敗",
          "en": "Step 3 · Second failure"
         },
         "math": "\\frac{2-1}{6-1}=\\frac{1}{5}",
         "zh": "第一次失敗後不放回，剩下的失敗選擇和總數都少一個。",
         "en": "After a failure without replacement, both the unsuccessful count and the total drop by one."
        },
        {
         "title": {
          "zh": "第 4 步 · 計算概率",
          "en": "Step 4 · Find the probability"
         },
         "math": "\\frac{2}{6}\\times \\frac{1}{5}=\\frac{1}{15}",
         "zh": "沿着連續兩次失敗的路徑，將兩個概率相乘。",
         "en": "Multiply along the path of two successive failures."
        },
        {
         "title": {
          "zh": "第 5 步 · 用一減去補集概率",
          "en": "Step 5 · Subtract from one"
         },
         "math": "1 - \\frac{1}{15} = \\frac{14}{15}",
         "zh": "扣去兩次都失敗的情況，便包括第一次或第二次成功。選 A。",
         "en": "Remove two failures to include success on the first or second try. Choose A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "求成前兩張皆為黃卡的概率。",
         "en": "Stopped at the complement $\\frac{1}{15}$."
        },
        {
         "opt": "C",
         "zh": "$4/5$ 已假設首張黃卡，漏了首張就抽中藍卡的機會。",
         "en": "The value $4/5$ assumes a yellow first draw and misses success on the first draw."
        },
        {
         "opt": "D",
         "zh": "算 $1-(2/6)(2/5)=13/15$ 時忘了首張黃卡已取走，第二次只餘一張黃卡。",
         "en": "The expression $1-(2/6)(2/5)=13/15$ keeps both yellow cards. Only one remains after drawing yellow."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "首張藍或先黃後藍，概率為 $4/6+(2/6)(4/5)=14/15$。",
         "en": "Add first blue and yellow then blue to obtain $4/6+(2/6)(4/5)=14/15$."
        }
       ],
       "tip": {
        "zh": "不放回抽樣要同時更新餘下總數和已抽類別的數量。",
        "en": "Without replacement update both the total and the count of the type drawn."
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
          "zh": "第 1 步 · 用交錯弓形圓周角",
          "en": "Step 1 · Use the alternate segment theorem"
         },
         "math": "\\angle CAD=\\angle CDT=37^\\circ",
         "zh": "找出切線與弦 $CD$ 形成的角。由交錯弓形圓周角定理，它等於 $A$ 處對着這條弦的角。",
         "en": "Find the angle between the tangent and chord $CD$. It equals the angle at $A$ standing on that chord in the alternate segment."
        },
        {
         "title": {
          "zh": "第 2 步 · 找對頂角",
          "en": "Step 2 · Find vertically opposite angles"
         },
         "math": "\\angle AED=\\angle BEC=102^\\circ",
         "zh": "兩條弦在 $E$ 相交，交點兩旁的對頂角相等。",
         "en": "The chords cross at $E$. Vertically opposite angles are equal."
        },
        {
         "title": {
          "zh": "第 3 步 · 利用三角形內角和",
          "en": "Step 3 · Use the triangle angle sum"
         },
         "math": "\\angle ADE=180^\\circ-102^\\circ-37^\\circ=41^\\circ",
         "zh": "只看 $\\triangle ADE$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $D$ 處的角。",
         "en": "Focus on $\\triangle ADE$. Subtract the two known angles from $180^\\circ$ to find the angle at $D$."
        },
        {
         "title": {
          "zh": "第 4 步 · 找半圓內的直角",
          "en": "Step 4 · Find the angle in a semicircle"
         },
         "math": "\\angle ADC=90^\\circ",
         "zh": "直徑 $AC$ 的兩端連到圓周上的 $D$，半圓內的圓周角是直角。",
         "en": "Join the ends of diameter $AC$ to $D$ on the circle. An angle in a semicircle is a right angle."
        },
        {
         "title": {
          "zh": "第 5 步 · 扣去已知部分",
          "en": "Step 5 · Subtract the known part"
         },
         "math": "\\angle CDE=90^\\circ-41^\\circ=49^\\circ",
         "zh": "在 $D$ 處，從整個大角減去已知的小角，餘下就是 $\\angle CDE$。選 D。",
         "en": "At $D$, subtract the known smaller angle from the whole angle. The part left is $\\angle CDE$. Choose D."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$37^\\circ$ 對應 $\\angle CAD$，頂點在 A，題目所求角的頂點在 D。",
         "en": "The $37^\\circ$ angle is $\\angle CAD$ at A. The requested angle is at D."
        },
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
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "從答案倒推 $\\angle ADE=90^\\circ-49^\\circ=41^\\circ$，核對 $41+37+102=180$。",
         "en": "Work back to $\\angle ADE=90^\\circ-49^\\circ=41^\\circ$ and check $41+37+102=180$."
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
          "ref": "(angle in the alternate segment)",
          "arcs": [
           [
            "A",
            "C",
            "D",
            "37°",
            "accent",
            32
           ]
          ],
          "zh": "找出切線與弦 $CD$ 形成的角。由交錯弓形圓周角定理，它等於 $A$ 處對着這條弦的角。",
          "en": "Find the angle between the tangent and chord $CD$. It equals the angle at $A$ standing on that chord in the alternate segment.",
          "mathLines": [
           "\\angle CAD=\\angle CDT=37^\\circ"
          ]
         },
         {
          "ref": "(vertically opposite angles)",
          "polygons": [
           [
            "A",
            "E",
            "D"
           ]
          ],
          "zh": "兩條弦在 $E$ 相交，交點兩旁的對頂角相等。",
          "en": "The chords cross at $E$. Vertically opposite angles are equal.",
          "mathLines": [
           "\\angle AED=\\angle BEC=102^\\circ"
          ]
         },
         {
          "ref": "(angle sum of a triangle)",
          "polygons": [
           [
            "A",
            "E",
            "D"
           ]
          ],
          "arcs": [
           [
            "D",
            "A",
            "E",
            "41°",
            "claim",
            28
           ]
          ],
          "zh": "只看 $\\triangle ADE$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $D$ 處的角。",
          "en": "Focus on $\\triangle ADE$. Subtract the two known angles from $180^\\circ$ to find the angle at $D$.",
          "mathLines": [
           "\\angle ADE=180^\\circ-102^\\circ-37^\\circ=41^\\circ"
          ]
         },
         {
          "ref": "(angle in a semicircle)",
          "polygons": [
           [
            "A",
            "D",
            "C"
           ]
          ],
          "arcs": [
           [
            "D",
            "A",
            "C",
            "90°",
            "accent",
            16
           ]
          ],
          "zh": "直徑 $AC$ 的兩端連到圓周上的 $D$，半圓內的圓周角是直角。",
          "en": "Join the ends of diameter $AC$ to $D$ on the circle. An angle in a semicircle is a right angle.",
          "mathLines": [
           "\\angle ADC=90^\\circ"
          ]
         },
         {
          "arcs": [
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
          "answer": "∠CDE = 49° (D)",
          "zh": "在 $D$ 處，從整個大角減去已知的小角，餘下就是 $\\angle CDE$。選 D。",
          "en": "At $D$, subtract the known smaller angle from the whole angle. The part left is $\\angle CDE$. Choose D.",
          "mathLines": [
           "\\angle CDE=90^\\circ-41^\\circ=49^\\circ"
          ]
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
          "zh": "第 1 步 · 求 $\\angle ABD$",
          "en": "Step 1 · Find $\\angle ABD$"
         },
         "math": "\\angle ABD=\\angle CTE=24^\\circ",
         "zh": "$AB$ 與 $TC$ 平行，沿 $BT$ 找內錯角。",
         "en": "Since $AB$ and $TC$ are parallel, follow $BT$ to find alternate angles."
        },
        {
         "title": {
          "zh": "第 2 步 · 求 $\\angle AEB$",
          "en": "Step 2 · Find $\\angle AEB$"
         },
         "math": "\\angle AEB=180^\\circ-82^\\circ=98^\\circ",
         "zh": "在 $E$ 處，直線上的兩個鄰角合共 $180^\\circ$，扣去已知的一角。",
         "en": "The adjacent angles on the straight line at $E$ total $180^\\circ$. Subtract the known angle."
        },
        {
         "title": {
          "zh": "第 3 步 · 求 $\\angle BAE$",
          "en": "Step 3 · Find $\\angle BAE$"
         },
         "math": "\\angle BAE=180^\\circ-98^\\circ-24^\\circ=58^\\circ",
         "zh": "只看 $\\triangle BAE$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $A$ 處的角。",
         "en": "Focus on $\\triangle BAE$. Subtract the two known angles from $180^\\circ$ to find the angle at $A$."
        },
        {
         "title": {
          "zh": "第 4 步 · 求 $\\angle ACT$",
          "en": "Step 4 · Find $\\angle ACT$"
         },
         "math": "\\angle ACT=\\angle BAC=58^\\circ",
         "zh": "$E$ 在 $AC$ 上，剛求的就是 $\\angle BAC$。沿 $AC$ 再找一對內錯角。",
         "en": "Since $E$ lies on $AC$, the angle just found is $\\angle BAC$. Use $AC$ to find another pair of alternate angles."
        },
        {
         "title": {
          "zh": "第 5 步 · 找同弓形內的角",
          "en": "Step 5 · Match angles in the same segment"
         },
         "math": "\\angle ACD=\\angle ABD=24^\\circ",
         "zh": "連接 $CD$。兩角都對着弦 $AD$，而 $C$ 和 $B$ 在弦的同一側，故同弓形內的角相等。",
         "en": "Join $CD$. Both angles stand on chord $AD$, with $C$ and $B$ on the same side. Angles in the same segment are equal."
        },
        {
         "title": {
          "zh": "第 6 步 · 求 $\\angle DCT$",
          "en": "Step 6 · Find $\\angle DCT$"
         },
         "math": "\\angle DCT=58^\\circ-24^\\circ=34^\\circ",
         "zh": "在 $C$ 處，從整個大角減去已知的小角，餘下就是 $\\angle DCT$。",
         "en": "At $C$, subtract the known smaller angle from the whole angle. The part left is $\\angle DCT$."
        },
        {
         "title": {
          "zh": "第 7 步 · 用交錯弓形圓周角",
          "en": "Step 7 · Use the alternate segment theorem"
         },
         "math": "\\angle DAC=\\angle DCT=34^\\circ",
         "zh": "找出切線與弦 $DC$ 形成的角。由交錯弓形圓周角定理，它等於 $A$ 處對着這條弦的角。",
         "en": "Find the angle between the tangent and chord $DC$. It equals the angle at $A$ standing on that chord in the alternate segment."
        },
        {
         "title": {
          "zh": "第 8 步 · 求 $\\angle ADE$",
          "en": "Step 8 · Find $\\angle ADE$"
         },
         "math": "\\angle ADE=180^\\circ-82^\\circ-34^\\circ=64^\\circ",
         "zh": "只看 $\\triangle ADE$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $D$ 處的角。選 C。",
         "en": "Focus on $\\triangle ADE$. Subtract the two known angles from $180^\\circ$ to find the angle at $D$. Choose C."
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
        },
        {
         "opt": "D",
         "zh": "若答案為 $68^\\circ$，$\\angle DAC$ 只有 $30^\\circ$，不合 $58^\\circ-24^\\circ$。",
         "en": "An answer of $68^\\circ$ leaves only $30^\\circ$ for $\\angle DAC$, contradicting $58^\\circ-24^\\circ$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "由 $64^\\circ$ 倒推 $\\angle DAC=180^\\circ-82^\\circ-64^\\circ=34^\\circ$，與 $58^\\circ-24^\\circ$ 相符。",
         "en": "Work back from $64^\\circ$ to get $\\angle DAC=180^\\circ-82^\\circ-64^\\circ=34^\\circ$, matching $58^\\circ-24^\\circ$."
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
          "at": 48.21476
         },
         "B": {
          "at": 176.21476
         },
         "C": {
          "at": 292.21476
         },
         "D": {
          "at": 0.21476
         },
         "E": {
          "at": 1.912351,
          "r": 0.541158
         },
         "T": {
          "at": 359.002889,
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
          "ref": "(alternate angles)",
          "arcs": [
           [
            "B",
            "A",
            "D",
            "24°",
            "accent",
            28
           ]
          ],
          "zh": "$AB$ 與 $TC$ 平行，沿 $BT$ 找內錯角。",
          "en": "Since $AB$ and $TC$ are parallel, follow $BT$ to find alternate angles.",
          "mathLines": [
           "\\angle ABD=\\angle CTE=24^\\circ"
          ]
         },
         {
          "ref": "(angles on a straight line)",
          "polygons": [
           [
            "A",
            "B",
            "E"
           ]
          ],
          "zh": "在 $E$ 處，直線上的兩個鄰角合共 $180^\\circ$，扣去已知的一角。",
          "en": "The adjacent angles on the straight line at $E$ total $180^\\circ$. Subtract the known angle.",
          "mathLines": [
           "\\angle AEB=180^\\circ-82^\\circ=98^\\circ"
          ]
         },
         {
          "ref": "(angle sum of a triangle)",
          "polygons": [
           [
            "A",
            "B",
            "E"
           ]
          ],
          "arcs": [
           [
            "A",
            "B",
            "C",
            "58°",
            "claim",
            26
           ]
          ],
          "zh": "只看 $\\triangle BAE$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $A$ 處的角。",
          "en": "Focus on $\\triangle BAE$. Subtract the two known angles from $180^\\circ$ to find the angle at $A$.",
          "mathLines": [
           "\\angle BAE=180^\\circ-98^\\circ-24^\\circ=58^\\circ"
          ]
         },
         {
          "ref": "(alternate angles)",
          "rays": [
           [
            "A",
            "B",
            "accent"
           ],
           [
            "C",
            "T",
            "accent"
           ]
          ],
          "zh": "$E$ 在 $AC$ 上，剛求的就是 $\\angle BAC$。沿 $AC$ 再找一對內錯角。",
          "en": "Since $E$ lies on $AC$, the angle just found is $\\angle BAC$. Use $AC$ to find another pair of alternate angles.",
          "mathLines": [
           "\\angle ACT=\\angle BAC=58^\\circ"
          ]
         },
         {
          "ref": "(angles in the same segment)",
          "lines": [
           [
            "C",
            "D",
            "ink"
           ]
          ],
          "rays": [
           [
            "C",
            "A",
            "accent"
           ],
           [
            "C",
            "D",
            "accent"
           ]
          ],
          "zh": "連接 $CD$。兩角都對着弦 $AD$，而 $C$ 和 $B$ 在弦的同一側，故同弓形內的角相等。",
          "en": "Join $CD$. Both angles stand on chord $AD$, with $C$ and $B$ on the same side. Angles in the same segment are equal.",
          "mathLines": [
           "\\angle ACD=\\angle ABD=24^\\circ"
          ]
         },
         {
          "arcs": [
           [
            "C",
            "D",
            "T",
            "34°",
            "accent",
            28
           ]
          ],
          "zh": "在 $C$ 處，從整個大角減去已知的小角，餘下就是 $\\angle DCT$。",
          "en": "At $C$, subtract the known smaller angle from the whole angle. The part left is $\\angle DCT$.",
          "mathLines": [
           "\\angle DCT=58^\\circ-24^\\circ=34^\\circ"
          ]
         },
         {
          "ref": "(angle in the alternate segment)",
          "arcs": [
           [
            "A",
            "D",
            "C",
            "34°",
            "claim",
            28
           ]
          ],
          "zh": "找出切線與弦 $DC$ 形成的角。由交錯弓形圓周角定理，它等於 $A$ 處對着這條弦的角。",
          "en": "Find the angle between the tangent and chord $DC$. It equals the angle at $A$ standing on that chord in the alternate segment.",
          "mathLines": [
           "\\angle DAC=\\angle DCT=34^\\circ"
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
            "D",
            "A",
            "E",
            "64°",
            "claim",
            26
           ]
          ],
          "final": true,
          "answer": "∠ADE = 64° (C)",
          "zh": "只看 $\\triangle ADE$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $D$ 處的角。選 C。",
          "en": "Focus on $\\triangle ADE$. Subtract the two known angles from $180^\\circ$ to find the angle at $D$. Choose C.",
          "mathLines": [
           "\\angle ADE=180^\\circ-82^\\circ-34^\\circ=64^\\circ"
          ]
         }
        ],
        "cx": 137.0,
        "cy": 204.0,
        "r": 95.0,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "C",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"84.0\" cy=\"122.0\" r=\"59.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"123.5\" y1=\"78.2\" x2=\"25.1\" y2=\"117.9\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"123.5\" y1=\"78.2\" x2=\"106.1\" y2=\"176.7\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"25.1\" y1=\"117.9\" x2=\"233.7\" y2=\"125.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"123.5\" y1=\"78.2\" x2=\"143.0\" y2=\"122.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"106.1\" y1=\"176.7\" x2=\"233.7\" y2=\"125.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 129.0,121.5 A 14.0,14.0 0 0 1 137.3,109.2\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.25\" points=\"78.4,100.1 71.5,99.1 75.8,93.7\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.25\" points=\"165.8,148.8 172.7,149.8 168.4,155.3\"/><circle cx=\"123.5\" cy=\"78.2\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"132.2\" y=\"72.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"25.1\" cy=\"117.9\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"13.1\" y=\"120.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"106.1\" cy=\"176.7\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"106.1\" y=\"190.7\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"143.0\" cy=\"122.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"152.0\" y=\"111.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"233.7\" cy=\"125.2\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"243.7\" y=\"129.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">T</text><circle cx=\"115.9\" cy=\"121.1\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"106.9\" y=\"133.1\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text></svg>",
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
          "zh": "第 1 步 · 求 $\\angle ACD$",
          "en": "Step 1 · Find $\\angle ACD$"
         },
         "math": "\\angle ACD=\\angle DAP=44^\\circ",
         "zh": "找出切線與弦 $AD$ 形成的角。由交錯弓形圓周角定理，它等於 $C$ 處對着這條弦的角。",
         "en": "Find the angle between the tangent and chord $AD$. It equals the angle at $C$ standing on that chord in the alternate segment."
        },
        {
         "title": {
          "zh": "第 2 步 · 求 $\\angle BAC$",
          "en": "Step 2 · Find $\\angle BAC$"
         },
         "math": "\\angle BAC=\\angle CBQ=41^\\circ",
         "zh": "找出切線與弦 $BC$ 形成的角。由交錯弓形圓周角定理，它等於 $A$ 處對着這條弦的角。",
         "en": "Find the angle between the tangent and chord $BC$. It equals the angle at $A$ standing on that chord in the alternate segment."
        },
        {
         "title": {
          "zh": "第 3 步 · 求 $\\angle CAD$",
          "en": "Step 3 · Find $\\angle CAD$"
         },
         "math": "\\angle CAD=180^\\circ-76^\\circ-44^\\circ=60^\\circ",
         "zh": "只看 $\\triangle CAD$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $A$ 處的角。",
         "en": "Focus on $\\triangle CAD$. Subtract the two known angles from $180^\\circ$ to find the angle at $A$."
        },
        {
         "title": {
          "zh": "第 4 步 · 求 $\\angle BAD$",
          "en": "Step 4 · Find $\\angle BAD$"
         },
         "math": "\\angle BAD=41^\\circ+60^\\circ=101^\\circ",
         "zh": "沿 $AC$ 把 $A$ 處兩個相鄰的小角合起來。",
         "en": "Add the adjacent angles on either side of $AC$ at $A$."
        },
        {
         "title": {
          "zh": "第 5 步 · 求 $\\angle BCD$",
          "en": "Step 5 · Find $\\angle BCD$"
         },
         "math": "\\angle BCD=180^\\circ-\\angle BAD\n=180^\\circ-101^\\circ=79^\\circ",
         "zh": "四點同在一個圓上，$C$ 和 $A$ 處的對角和為 $180^\\circ$。選 A。",
         "en": "The four points lie on a circle. The opposite angles at $C$ and $A$ add to $180^\\circ$. Choose A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "$76^\\circ$ 是 D 處的角，與 C 處的角相鄰，沒有等角條件。",
         "en": "The angle of $76^\\circ$ at D is adjacent to the one at C. Equality is not given."
        },
        {
         "opt": "C",
         "zh": "$82^\\circ$ 把 $41^\\circ$ 加倍，但 BCD 的頂點 C 在圓周上，沒有圓心角的倍數關係。",
         "en": "Doubling $41^\\circ$ gives $82^\\circ$. Vertex C is on the circumference, so the centre-angle rule does not apply."
        },
        {
         "opt": "D",
         "zh": "求出 $\\angle BAD=101^\\circ$ 後忘了用 $180^\\circ$ 相減。",
         "en": "Stopped at $\\angle BAD=101^\\circ$ instead of subtracting from $180^\\circ$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "消去兩次出現的平角，直接算 $76^\\circ+44^\\circ-41^\\circ=79^\\circ$。",
         "en": "Cancel the two straight angles to get $76^\\circ+44^\\circ-41^\\circ=79^\\circ$."
        }
       ],
       "tip": {
        "zh": "有兩條切線時，逐個切點認清所夾的弦，再把兩個切線角轉成圓周角。",
        "en": "At each point of contact, identify the chord and use the alternate segment theorem to turn each tangent angle into an angle at the circumference."
       },
       "anim": {
        "points": {
         "O": {
          "centre": true,
          "hidden": true
         },
         "A": {
          "at": 292.972579
         },
         "B": {
          "at": 222.972579
         },
         "C": {
          "at": 140.972579
         },
         "D": {
          "at": 20.972579
         },
         "P": {
          "at": 334.959791,
          "r": 1.345362
         },
         "Q": {
          "at": 180.985367,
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
          "ref": "(angle in the alternate segment)",
          "arcs": [
           [
            "C",
            "A",
            "D",
            "44°",
            "claim",
            26
           ]
          ],
          "zh": "找出切線與弦 $AD$ 形成的角。由交錯弓形圓周角定理，它等於 $C$ 處對着這條弦的角。",
          "en": "Find the angle between the tangent and chord $AD$. It equals the angle at $C$ standing on that chord in the alternate segment.",
          "mathLines": [
           "\\angle ACD=\\angle DAP=44^\\circ"
          ]
         },
         {
          "ref": "(angle in the alternate segment)",
          "arcs": [
           [
            "A",
            "B",
            "C",
            "41°",
            "accent",
            30
           ]
          ],
          "zh": "找出切線與弦 $BC$ 形成的角。由交錯弓形圓周角定理，它等於 $A$ 處對着這條弦的角。",
          "en": "Find the angle between the tangent and chord $BC$. It equals the angle at $A$ standing on that chord in the alternate segment.",
          "mathLines": [
           "\\angle BAC=\\angle CBQ=41^\\circ"
          ]
         },
         {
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
            "A",
            "C",
            "D",
            "60°",
            "accent",
            26
           ]
          ],
          "zh": "只看 $\\triangle CAD$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $A$ 處的角。",
          "en": "Focus on $\\triangle CAD$. Subtract the two known angles from $180^\\circ$ to find the angle at $A$.",
          "mathLines": [
           "\\angle CAD=180^\\circ-76^\\circ-44^\\circ=60^\\circ"
          ]
         },
         {
          "rays": [
           [
            "A",
            "B",
            "accent"
           ],
           [
            "A",
            "C",
            "accent"
           ],
           [
            "A",
            "D",
            "accent"
           ]
          ],
          "zh": "沿 $AC$ 把 $A$ 處兩個相鄰的小角合起來。",
          "en": "Add the adjacent angles on either side of $AC$ at $A$.",
          "mathLines": [
           "\\angle BAD=41^\\circ+60^\\circ=101^\\circ"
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
          "arcs": [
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
          "answer": "∠BCD = 79° (A)",
          "zh": "四點同在一個圓上，$C$ 和 $A$ 處的對角和為 $180^\\circ$。選 A。",
          "en": "The four points lie on a circle. The opposite angles at $C$ and $A$ add to $180^\\circ$. Choose A.",
          "mathLines": [
           "\\angle BCD=180^\\circ-\\angle BAD",
           "=180^\\circ-101^\\circ=79^\\circ"
          ]
         }
        ],
        "cx": 218.272,
        "cy": 204.0,
        "r": 131.041,
        "layout": "side-by-side",
        "hideSolvedGoals": true,
        "readable": true
       }
      },
      "answer": "A",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"114.0\" r=\"74.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"211.5\" y1=\"160.9\" x2=\"141.0\" y2=\"189.4\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"87.1\" y1=\"176.9\" x2=\"36.2\" y2=\"120.4\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"157.7\" y1=\"182.6\" x2=\"75.0\" y2=\"163.5\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"75.0\" y1=\"163.5\" x2=\"73.3\" y2=\"66.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"73.3\" y1=\"66.4\" x2=\"199.5\" y2=\"88.7\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"199.5\" y1=\"88.7\" x2=\"157.7\" y2=\"182.6\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 89.1,69.2 A 16.0,16.0 0 0 1 73.6,82.4\"/><circle cx=\"157.7\" cy=\"182.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"163.7\" y=\"197.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"75.0\" cy=\"163.5\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"69.0\" y=\"178.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"73.3\" cy=\"66.4\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"63.4\" y=\"62.1\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"199.5\" cy=\"88.7\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"211.8\" y=\"88.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"211.5\" cy=\"160.9\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"221.5\" y=\"156.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text><circle cx=\"36.2\" cy=\"120.4\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"26.2\" y=\"116.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">Q</text></svg>",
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
          "zh": "第 1 步 · 求圓周角",
          "en": "Step 1 · Find the angle at the circumference"
         },
         "math": "\\angle BAC=116^\\circ\\div 2=58^\\circ",
         "zh": "兩角都對弧 $BC$。圓周上的角是圓心角的一半。",
         "en": "Both angles stand on arc $BC$. The angle at the circumference is half the angle at the centre."
        },
        {
         "title": {
          "zh": "第 2 步 · 找角平分線",
          "en": "Step 2 · Use the angle bisector"
         },
         "math": "\\angle BAE=\\angle BAC=58^\\circ",
         "zh": "$AB$ 是角平分線，所以兩旁的角一樣大。",
         "en": "Line $AB$ bisects the angle, so the two parts are equal."
        },
        {
         "title": {
          "zh": "第 3 步 · 用交錯弓形圓周角",
          "en": "Step 3 · Use the alternate segment theorem"
         },
         "math": "\\angle ACB=\\angle BAE=58^\\circ",
         "zh": "找出切線與弦 $AB$ 形成的角。由交錯弓形圓周角定理，它等於 $C$ 處對着這條弦的角。",
         "en": "Find the angle between the tangent and chord $AB$. It equals the angle at $C$ standing on that chord in the alternate segment."
        },
        {
         "title": {
          "zh": "第 4 步 · 找出相等的半徑",
          "en": "Step 4 · Use equal radii"
         },
         "math": "OB=OC",
         "zh": "$OB$ 和 $OC$ 都從圓心連到圓周，是同一個圓的半徑，所以等長。",
         "en": "Both $OB$ and $OC$ run from the centre to the circle. Radii of the same circle are equal."
        },
        {
         "title": {
          "zh": "第 5 步 · 求差",
          "en": "Step 5 · Find the difference"
         },
         "math": "\\angle OCB+\\angle OBC=180^\\circ-116^\\circ=64^\\circ",
         "zh": "從三角形內角和扣去頂角，餘下是兩個底角的和。",
         "en": "Subtract the vertex angle from the triangle angle sum to get the two base angles together."
        },
        {
         "title": {
          "zh": "第 6 步 · 找等腰三角形的底角",
          "en": "Step 6 · Find equal base angles"
         },
         "math": "\\angle OCB=64^\\circ\\div 2=32^\\circ",
         "zh": "兩腰都是半徑，兩個底角相等，各佔一半。",
         "en": "Both legs are radii. The two base angles are equal, so each takes half."
        },
        {
         "title": {
          "zh": "第 7 步 · 扣去已知部分",
          "en": "Step 7 · Subtract the known part"
         },
         "math": "\\angle ACO=58^\\circ-32^\\circ=26^\\circ",
         "zh": "在 $C$ 處，從整個大角減去已知的小角，餘下就是 $\\angle ACO$。選 B。",
         "en": "At $C$, subtract the known smaller angle from the whole angle. The part left is $\\angle ACO$. Choose B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "若答案是 $24^\\circ$，則 $\\angle ACB=24^\\circ+32^\\circ=56^\\circ$，少了 $2^\\circ$。",
         "en": "With $24^\\circ$ we get $\\angle ACB=24^\\circ+32^\\circ=56^\\circ$, two degrees short."
        },
        {
         "opt": "C",
         "zh": "錯把 $58^\\circ$ 直接除以 $2$。",
         "en": "Halved $58^\\circ$ directly."
        },
        {
         "opt": "D",
         "zh": "誤把 $\\angle OCB=32^\\circ$ 當作 $\\angle ACO$。",
         "en": "Confused $\\angle OCB=32^\\circ$ with $\\angle ACO$."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "把 $26^\\circ$ 與 $32^\\circ$ 合起來得 $58^\\circ$，正好等於交錯弓形的角。",
         "en": "Recombine $26^\\circ$ and $32^\\circ$ to get $58^\\circ$, matching the angle in the alternate segment."
        }
       ],
       "tip": {
        "zh": "切線角可先轉成圓周角，若還要找半徑與弦的夾角，便連接圓心找等腰三角形。",
        "en": "Convert the tangent angle to an angle at the circumference. For an angle between a radius and a chord, join the centre to both ends of the chord to form an isosceles triangle."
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
          "arcs": [
           [
            "A",
            "B",
            "C",
            "58°",
            "claim",
            26
           ]
          ],
          "zh": "兩角都對弧 $BC$。圓周上的角是圓心角的一半。",
          "en": "Both angles stand on arc $BC$. The angle at the circumference is half the angle at the centre.",
          "mathLines": [
           "\\angle BAC=116^\\circ\\div 2=58^\\circ"
          ]
         },
         {
          "ref": "(angle bisector)",
          "arcs": [
           [
            "A",
            "B",
            "E",
            "58°",
            "accent",
            28
           ]
          ],
          "zh": "$AB$ 是角平分線，所以兩旁的角一樣大。",
          "en": "Line $AB$ bisects the angle, so the two parts are equal.",
          "mathLines": [
           "\\angle BAE=\\angle BAC=58^\\circ"
          ]
         },
         {
          "ref": "(angle in the alternate segment)",
          "rays": [
           [
            "C",
            "A",
            "accent"
           ],
           [
            "C",
            "B",
            "accent"
           ]
          ],
          "zh": "找出切線與弦 $AB$ 形成的角。由交錯弓形圓周角定理，它等於 $C$ 處對着這條弦的角。",
          "en": "Find the angle between the tangent and chord $AB$. It equals the angle at $C$ standing on that chord in the alternate segment.",
          "mathLines": [
           "\\angle ACB=\\angle BAE=58^\\circ"
          ]
         },
         {
          "ref": "(radii of the same circle)",
          "radii": [
           "B",
           "C"
          ],
          "zh": "$OB$ 和 $OC$ 都從圓心連到圓周，是同一個圓的半徑，所以等長。",
          "en": "Both $OB$ and $OC$ run from the centre to the circle. Radii of the same circle are equal.",
          "mathLines": [
           "OB=OC"
          ]
         },
         {
          "polygons": [
           [
            "O",
            "B",
            "C"
           ]
          ],
          "zh": "從三角形內角和扣去頂角，餘下是兩個底角的和。",
          "en": "Subtract the vertex angle from the triangle angle sum to get the two base angles together.",
          "mathLines": [
           "\\angle OCB+\\angle OBC=180^\\circ-116^\\circ=64^\\circ"
          ]
         },
         {
          "ref": "(base angles of an isosceles triangle)",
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
           ]
          ],
          "zh": "兩腰都是半徑，兩個底角相等，各佔一半。",
          "en": "Both legs are radii. The two base angles are equal, so each takes half.",
          "mathLines": [
           "\\angle OCB=64^\\circ\\div 2=32^\\circ"
          ]
         },
         {
          "arcs": [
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
          "answer": "∠ACO = 26° (B)",
          "zh": "在 $C$ 處，從整個大角減去已知的小角，餘下就是 $\\angle ACO$。選 B。",
          "en": "At $C$, subtract the known smaller angle from the whole angle. The part left is $\\angle ACO$. Choose B.",
          "mathLines": [
           "\\angle ACO=58^\\circ-32^\\circ=26^\\circ"
          ]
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
          "zh": "第 1 步 · 判斷開口方向",
          "en": "Step 1 · Check the opening"
         },
         "math": "a=k<0",
         "zh": "負值表示圖像在軸下方，所以開口向下，要先記下這個限制。",
         "en": "The graph must stay below the axis, so it must open downwards. Keep this restriction."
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
         "math": "6^2-4(k)(k)<0",
         "zh": "按 $x^2$、$x$ 和常數項辨認三個係數，再代入判別式。",
         "en": "Read off the coefficients of $x^2$, $x$ and the constant term, then substitute."
        },
        {
         "title": {
          "zh": "第 4 步 · 整理同類項",
          "en": "Step 4 · Collect like terms"
         },
         "math": "36-4k^2<0\n36<4k^2\n\\Rightarrow k^2>9",
         "zh": "兩邊加 $4k^2$，再同除以正數 $4$。",
         "en": "Add $4k^2$ to both sides, then divide by positive $4$."
        },
        {
         "title": {
          "zh": "第 5 步 · 找出範圍",
          "en": "Step 5 · Find the interval"
         },
         "math": "k<-3\\text{ or }k>3",
         "zh": "平方大於 $9$ 表示離零的距離大於 $3$，左右兩側都要考慮。",
         "en": "A square above $9$ means a distance greater than $3$ from zero. Consider both sides."
        },
        {
         "title": {
          "zh": "第 6 步 · 取交集",
          "en": "Step 6 · Find the intersection"
         },
         "math": "k<-3",
         "zh": "第一步要求 $k<0$，所以只保留負數那一段。選 D。",
         "en": "Step 1 requires $k<0$. Keep only the negative interval. Choose D."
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
        },
        {
         "opt": "C",
         "zh": "取 $x=0$ 就得到正數 $k$，與恆負矛盾。",
         "en": "At $x=0$ this gives positive $k$, contradicting strict negativity."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "代 $x=0$ 必須有 $k<0$。再代 $x=1$ 得 $2k+6<0$，只有 D 符合兩項必要條件。",
         "en": "At $x=0$ we need $k<0$. At $x=1$ we need $2k+6<0$. Only D fits both necessary conditions."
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
          "zh": "第 1 步 · 找出所有可能",
          "en": "Step 1 · Count all outcomes"
         },
         "math": "C^{15}_4=1365",
         "zh": "共有 $2+6+7=15$ 隻杯，同時抽四隻用組合計數。",
         "en": "There are $2+6+7=15$ cups. Count combinations for a simultaneous draw of four."
        },
        {
         "title": {
          "zh": "第 2 步 · 先看相反情況",
          "en": "Step 2 · Consider the complement"
         },
         "math": "2+7=9",
         "zh": "「至少一隻藍杯」的相反情況是全無藍杯，只可選綠杯和紅杯。",
         "en": "The complement of at least one blue cup is no blue cups. Only green and red are allowed."
        },
        {
         "title": {
          "zh": "第 3 步 · 點算符合條件的情況",
          "en": "Step 3 · Count favourable outcomes"
         },
         "math": "C^9_4=126",
         "zh": "從這九隻非藍杯中選出全部四隻。",
         "en": "Choose all four cups from the nine non-blue cups."
        },
        {
         "title": {
          "zh": "第 4 步 · 計算概率",
          "en": "Step 4 · Find the probability"
         },
         "math": "\\frac{126}{1365}=\\frac{6}{65}",
         "zh": "用全無藍杯的選法數除以所有選法數。",
         "en": "Divide the number of selections without blue by all selections."
        },
        {
         "title": {
          "zh": "第 5 步 · 用一減去補集概率",
          "en": "Step 5 · Subtract from one"
         },
         "math": "1 - \\frac{6}{65} = \\frac{59}{65}",
         "zh": "扣去全無藍杯的概率，餘下便至少有一隻藍杯。選 C。",
         "en": "Remove the probability of no blue cups. Every remaining draw includes blue. Choose C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "算出沒有藍杯的概率 $\\frac{6}{65}$ 後忘了用 $1$ 減去。",
         "en": "Found the probability of no blue cups instead of subtracting from $1$."
        },
        {
         "opt": "B",
         "zh": "$1/91=15/1365$ 是四隻全藍，漏了只抽到一至三隻藍杯。",
         "en": "The value $1/91=15/1365$ counts four blue cups and omits one to three blue cups."
        },
        {
         "opt": "D",
         "zh": "$90/91$ 只扣除了全藍的情況，要求至少一藍應扣除全非藍。",
         "en": "This subtracts all blue. For at least one blue, subtract the case with no blue cups."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "改按次序抽，四隻都非藍的概率為 $(9/15)(8/14)(7/13)(6/12)=6/65$，與答案相加為 $1$。",
         "en": "Drawing in order gives $(9/15)(8/14)(7/13)(6/12)=6/65$ for no blue. This and the answer sum to $1$."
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
          "zh": "第 1 步 · 找出剩餘名額",
          "en": "Step 1 · Count the remaining places"
         },
         "math": "5-2-2=1",
         "zh": "男女各要兩人，餘下一個名額可給男生或女生。",
         "en": "Reserve two places for each group. The last place can go to either group."
        },
        {
         "title": {
          "zh": "第 2 步 · 三男兩女",
          "en": "Step 2 · Three boys and two girls"
         },
         "math": "C^6_3 C^8_2=20\\times 28=560",
         "zh": "多選一名男生時，要三男兩女，兩組選法相乘。",
         "en": "Giving the extra place to a boy means three boys and two girls. Multiply the counts."
        },
        {
         "title": {
          "zh": "第 3 步 · 兩男三女",
          "en": "Step 3 · Two boys and three girls"
         },
         "math": "C^6_2 C^8_3=15\\times 56=840",
         "zh": "多選一名女生時，改為兩男三女，組合的下標跟着改。",
         "en": "Giving it to a girl means two boys and three girls. Change the lower indices accordingly."
        },
        {
         "title": {
          "zh": "第 4 步 · 求和",
          "en": "Step 4 · Add the terms"
         },
         "math": "560+840=1400",
         "zh": "兩類委員會的男生人數不同，不會重複，直接相加。選 A。",
         "en": "The two cases have different numbers of boys. Add without double counting. Choose A."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "忽略男女名額限制，直接算 $C^{14}_5=2002$。",
         "en": "Ignored the constraints and computed $C^{14}_5=2002$."
        },
        {
         "opt": "C",
         "zh": "$560$ 只數三男兩女，兩男三女也合資格。",
         "en": "The count $560$ includes only three boys and two girls. Two boys and three girls qualify too."
        },
        {
         "opt": "D",
         "zh": "只計算了「$2$ 男 $3$ 女」單一情況。",
         "en": "Counted only the $(2\\text{ boys}, 3\\text{ girls})$ case."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "兩組選法的比是 $560:840=2:3$，合計應是 $560(5/2)=1400$。",
         "en": "The counts are in ratio $560:840=2:3$, so the total is $560(5/2)=1400$."
        }
       ],
       "tip": {
        "zh": "兩組人數都有下限時，先列出符合總人數的分配，每種分配內相乘，不同分配間相加。",
        "en": "When both groups have minimum sizes, list the splits that give the required total, multiply within each split and add across splits."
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
          "zh": "第 1 步 · 捆綁成一組",
          "en": "Step 1 · Treat as one block"
         },
         "math": "5+1=6",
         "zh": "三名小童相鄰，先把他們當成一個單位，跟五名成人一起排。",
         "en": "Treat the three children as one unit alongside five adults."
        },
        {
         "title": {
          "zh": "第 2 步 · 排列其餘位置",
          "en": "Step 2 · Fill the remaining positions"
         },
         "math": "6!=720",
         "zh": "先排這些單位，每放好一個，可用的位置就少一個。",
         "en": "Arrange the units first. Each placement uses one available position."
        },
        {
         "title": {
          "zh": "第 3 步 · 排列組內成員",
          "en": "Step 3 · Arrange the block internally"
         },
         "math": "3!=6",
         "zh": "三名小童在組內仍可交換位置，所以還有六種次序。",
         "en": "The three children can swap places inside the block, giving six orders."
        },
        {
         "title": {
          "zh": "第 4 步 · 運用乘法原理",
          "en": "Step 4 · Use the multiplication rule"
         },
         "math": "720\\times 6=4320",
         "zh": "每一個外部排列都配上六個內部排列，所以相乘。選 B。",
         "en": "Each outer arrangement allows six internal arrangements, so multiply. Choose B."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "綁成一團後忘記乘以小童內部的 $3!$。",
         "en": "Forgot to multiply by $3!$ for ordering the children inside the block."
        },
        {
         "opt": "C",
         "zh": "$6!(2)=1440$ 只容許兩種內部次序，三名小童有 $3!=6$ 種。",
         "en": "The count $6!(2)=1440$ allows only two internal orders. Three children have $3!=6$ orders."
        },
        {
         "opt": "D",
         "zh": "忽略相鄰限制，直接計算 $8! = 40\\,320$。",
         "en": "Computed $8!$ without the adjacency restriction."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "先排成人，再把小童整組放入六個空隙之一，得 $5!(6)(3!)=4320$。",
         "en": "Arrange the adults first, then put the children together into one of six gaps, giving $5!(6)(3!)=4320$."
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
          "zh": "第 1 步 · 找出所有可能",
          "en": "Step 1 · Count all outcomes"
         },
         "math": "7!",
         "zh": "七個人的位置有先後之分，分母用全部排列數。",
         "en": "Order matters for the seven students. Use all their arrangements as the denominator."
        },
        {
         "title": {
          "zh": "第 2 步 · 捆綁成一組",
          "en": "Step 2 · Treat as one block"
         },
         "math": "5+1=6",
         "zh": "兩人相鄰，先把他們當成一個單位，跟其餘五人一起排。",
         "en": "Treat the adjacent pair as one unit alongside the other five students."
        },
        {
         "title": {
          "zh": "第 3 步 · 排列其餘位置",
          "en": "Step 3 · Fill the remaining positions"
         },
         "math": "6!=720",
         "zh": "先排這些單位，每放好一個，可用的位置就少一個。",
         "en": "Arrange the units first. Each placement uses one available position."
        },
        {
         "title": {
          "zh": "第 4 步 · 排列組內成員",
          "en": "Step 4 · Arrange the block internally"
         },
         "math": "2!=2",
         "zh": "兩人都可站在前面，組內有兩種次序。",
         "en": "Either student can come first, giving two internal orders."
        },
        {
         "title": {
          "zh": "第 5 步 · 計算概率",
          "en": "Step 5 · Find the probability"
         },
         "math": "\\frac{6!\\times 2}{7!}=\\frac{2}{7}",
         "zh": "組外組內排列數相乘，再除以所有排列數。選 C。",
         "en": "Multiply the outer and inner counts, then divide by all arrangements. Choose C."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "忘記兩人可以交換左右位置（得出 $\\frac{1}{7}$）。",
         "en": "Forgot the factor of $2!$ for swapping Alex and Ben."
        },
        {
         "opt": "B",
         "zh": "$1/6$ 只考慮一人固定在端點。若在中間，左右都可相鄰。",
         "en": "The value $1/6$ assumes one person is at an end. An interior position has neighbours on both sides."
        },
        {
         "opt": "D",
         "zh": "求成兩人不相鄰的概率 $1 - \\frac{2}{7} = \\frac{5}{7}$。",
         "en": "Found the probability that they are not adjacent."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "兩人佔七個位置中的兩個，共 $21$ 對。相鄰位置有六對，故 $6/21=2/7$。",
         "en": "Two of seven positions give $21$ pairs. Six pairs are adjacent, so $6/21=2/7$."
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
          "zh": "第 1 步 · 找出所有可能",
          "en": "Step 1 · Count all outcomes"
         },
         "math": "4+3+5=12",
         "zh": "先算總數。不放回，所以第二次的分母比第一次少一。",
         "en": "Count all items first. Without replacement the second denominator is one smaller."
        },
        {
         "title": {
          "zh": "第 2 步 · 兩次都抽到白球",
          "en": "Step 2 · Two white balls"
         },
         "math": "\\frac{4}{12}\\times \\frac{3}{11}=\\frac{12}{132}",
         "zh": "要求不同色，先算同色。第一球是白球後，只剩三個白球。",
         "en": "For different colours, count matching colours first. Three white balls remain after one white."
        },
        {
         "title": {
          "zh": "第 3 步 · 兩次都抽到黑球",
          "en": "Step 3 · Two black balls"
         },
         "math": "\\frac{3}{12}\\times \\frac{2}{11}=\\frac{6}{132}",
         "zh": "再算兩個黑球，黑球由三個減至兩個。",
         "en": "For two black balls, the black count drops from three to two."
        },
        {
         "title": {
          "zh": "第 4 步 · 兩次都抽到橙球",
          "en": "Step 4 · Two orange balls"
         },
         "math": "\\frac{5}{12}\\times \\frac{4}{11}=\\frac{20}{132}",
         "zh": "最後算兩個橙球，橙球由五個減至四個。",
         "en": "For two orange balls, the orange count drops from five to four."
        },
        {
         "title": {
          "zh": "第 5 步 · 求和",
          "en": "Step 5 · Add the terms"
         },
         "math": "\\frac{12+6+20}{132}=\\frac{19}{66}",
         "zh": "三種同色情況不會同時出現，把它們的概率相加。",
         "en": "The three matching colours are mutually exclusive. Add their probabilities."
        },
        {
         "title": {
          "zh": "第 6 步 · 用一減去補集概率",
          "en": "Step 6 · Subtract from one"
         },
         "math": "1 - \\frac{19}{66} = \\frac{47}{66}",
         "zh": "同色和不同色是互補事件，從 $1$ 減去同色概率。選 D。",
         "en": "Matching and different colours are complementary. Subtract the matching probability from $1$. Choose D."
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
        },
        {
         "opt": "C",
         "zh": "$25/72=(16+9+25)/144$ 同時用了放回抽樣和同色事件。",
         "en": "The value $25/72=(16+9+25)/144$ counts matching colours with replacement."
        }
       ],
       "alt": [
        {
         "name": {
          "zh": "快速驗算",
          "en": "Quick check"
         },
         "zh": "不計次序，異色有 $4(3)+4(5)+3(5)=47$ 對，總數為 $66$ 對。",
         "en": "Ignoring order, unlike colours give $4(3)+4(5)+3(5)=47$ out of $66$ pairs."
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
