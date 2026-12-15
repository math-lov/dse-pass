// 自動生成，請勿手改（來源：data/learn/；重新生成：python tools/make_learn_data.py）
window.LEARN_TOPIC_P1S3 = {
 "id": "p1s3",
 "stage": 3,
 "unit": 5,
 "subtopic": "term1-exam-practice",
 "source": "S5 Term 1 Paper 1 Practice 3",
 "name": {
  "zh": "卷一模擬練習 3（15 題長題 · 100 分）",
  "en": "Paper 1 Practice 3 (15 Long Questions · 100 Marks)"
 },
 "intro": {
  "zh": "上學期考試卷一模擬練習第 3 份，共 15 題結構式長題目（甲(1)部 40 分、甲(2)部 30 分、乙部 30 分），附每部答案核對、1M/1A 評分步驟及圓形互動圖解。",
  "en": "1st Term Exam Paper 1 Practice 3: 15 structured questions (Section A(1) 40 marks, Section A(2) 30 marks, Section B 30 marks) with part checks, 1M/1A marking steps, and animated circle solutions."
 },
 "pdf": "papers/s5-t1-p1-set3.pdf",
 "cmdHints": [
  {
   "en": "show that",
   "zh": "「證明（Show that）」：須寫出完整幾何定理與步驟，不可只寫答案"
  },
  {
   "en": "explain your answer",
   "zh": "「解釋（Explain）」：算出兩邊具體數值並列比較後再寫同意／正確與否"
  },
  {
   "en": "for all real values",
   "zh": "「對所有實數恆成立」：無實根需 $\\Delta < 0$（嚴格大於／小於）或 $\\Delta \\le 0$（含等號）"
  },
  {
   "en": "exact or correct to 3 sig. fig.",
   "zh": "除另有說明外，數值答案須寫準確值（分數／根式）或準確至三位有效數字"
  }
 ],
 "lessons": [
  {
   "id": "p1s3-1",
   "title": {
    "zh": "甲(1)部 · 第 1 至 8 題（40 分）",
    "en": "Section A(1) · Questions 1–8 (40 marks)"
   },
   "cards": [],
   "long": [
    {
     "id": "p1s3-q01",
     "type": "long",
     "topic": "p1s3",
     "unit": 5,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "P1S3-Q01",
     "source": "上學期考試模擬卷三（卷一長題）· 第 1 題",
     "stem": {
      "text": "Solve $3x(x - 2) = 5x + 4$.",
      "en": "Solve $3x(x - 2) = 5x + 4$.",
      "zh": "解 $3x(x - 2) = 5x + 4$。"
     },
     "parts": [],
     "marks": 3,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 展開並移項成標準式",
         "en": "Step 1 · Expand and rewrite in standard form"
        },
        "math": "3x^2 - 6x = 5x + 4\n\\Rightarrow 3x^2 - 11x - 4 = 0",
        "zh": "先展開左邊 $3x(x-2)=3x^2-6x$，再將右邊各項移到左邊並合併同類項。",
        "en": "Expand the left-hand side to $3x^2 - 6x$, then move all terms to the left.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 十字相乘因式分解",
         "en": "Step 2 · Factorise by cross method"
        },
        "math": "3x^2-12x+x-4=0\n3x(x-4)+(x-4)=0\n(3x+1)(x-4)=0",
        "zh": "找兩數積為 $3(-4)=-12$、和為 $-11$，即 $-12$ 和 $1$。把 $-11x$ 拆開後分組抽出 $x-4$。",
        "en": "Find two numbers with product $3(-4)=-12$ and sum $-11$, namely $-12$ and $1$. Split $-11x$ accordingly and group to extract $x-4$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 求得兩個根",
         "en": "Step 3 · Obtain both roots"
        },
        "math": "x = -\\frac{1}{3} \\text{ or } x = 4",
        "zh": "由零因式性質解出兩個根 $x = -\\frac{1}{3}$ 或 $x = 4$。",
        "en": "Setting each factor to $0$ yields $x = -\\frac{1}{3}$ or $x = 4$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "展開時忘記將 3x 乘給 -2",
        "labelEn": "Forgetting to multiply 3x by -2",
        "zh": "$3x(x-2) = 3x^2 - 6x$，不可錯寫成 $3x^2 - 2$。",
        "en": "Expand carefully: $3x(x-2) = 3x^2 - 6x$, not $3x^2 - 2$."
       },
       {
        "label": "移項時未將 5x 變號",
        "labelEn": "Sign slip when moving 5x",
        "zh": "$-6x - 5x = -11x$，不是 $-x$。",
        "en": "Moving $+5x$ to the left gives $-6x - 5x = -11x$, not $-x$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "回代原方程驗算",
         "en": "Substitute roots back to check"
        },
        "zh": "代入 $x=4$：左 $= 12(2)=24$，右 $= 20+4=24$；代入 $x=-\\frac{1}{3}$：左 $= -1(-\\frac{7}{3})=\\frac{7}{3}$，右 $= -\\frac{5}{3}+4=\\frac{7}{3}$。",
        "en": "Check $x=4$: $12(2)=24$ and $20+4=24$; check $x=-\\frac{1}{3}$: $-1(-\\frac{7}{3})=\\frac{7}{3}$ and $-\\frac{5}{3}+4=\\frac{7}{3}$."
       }
      ],
      "tip": {
       "zh": "遇有括號的二次方程先展開再全部移去同一邊化成 $ax^2+bx+c=0$，之後才分解。",
       "en": "Expand brackets and gather all terms onto one side as $ax^2+bx+c=0$ before factorising."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x = -\\frac{1}{3} \\text{ or } x = 4",
        "x = \\frac{1}{3} \\text{ or } x = -4",
        "x = -\\frac{4}{3} \\text{ or } x = 1",
        "x = -1 \\text{ or } x = \\frac{4}{3}"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "p1s3-q02",
     "type": "long",
     "topic": "p1s3",
     "unit": 11,
     "subtopic": "compound-linear-inequalities",
     "difficulty": 2,
     "code": "P1S3-Q02",
     "source": "上學期考試模擬卷三（卷一長題）· 第 2 題",
     "stem": {
      "text": "A charity club prepares $40$ items for sale, consisting of $x$ bookmarks and $(40 - x)$ keychains. Each bookmark is sold at $18$ dollars and each keychain is sold at $25$ dollars.",
      "en": "A charity club prepares $40$ items for sale, consisting of $x$ bookmarks and $(40 - x)$ keychains. Each bookmark is sold at $18$ dollars and each keychain is sold at $25$ dollars.",
      "zh": "某慈善學會準備了 $40$ 件義賣品，其中包含 $x$ 個書籤及 $(40 - x)$ 個鎖匙扣。每個書籤售價為 $18$ 元，每個鎖匙扣售價為 $25$ 元。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 3,
       "text": "If the total revenue from selling all $40$ items is at least $860$ dollars, find the range of possible values of $x$.",
       "en": "If the total revenue from selling all $40$ items is at least $860$ dollars, find the range of possible values of $x$.",
       "zh": "若售出全部 $40$ 件義賣品的總收入不少於 $860$ 元，求 $x$ 的可能值範圍。"
      },
      {
       "label": "(b)",
       "marks": 2,
       "text": "If the number of bookmarks prepared is also at least half the number of keychains prepared, find the least possible number of bookmarks prepared.",
       "en": "If the number of bookmarks prepared is also at least half the number of keychains prepared, find the least possible number of bookmarks prepared.",
       "zh": "若所準備的書籤數目亦不少於鎖匙扣數目的一半，求所準備書籤的最少可能數目。"
      }
     ],
     "marks": 5,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 建立總收入不等式並求解",
         "en": "Step 1 · (a) Set up and solve revenue inequality"
        },
        "math": "18x+25(40-x)\\ge860\n1000-7x\\ge860\n-7x\\ge-140\\Rightarrow x\\le20\n0\\le x\\le20,\\quad x\\in\\mathbb{Z}",
        "zh": "「不少於」包括剛好 $860$ 元。展開後兩邊減 $1000$，再除以 $-7$，不等號反向。書籤數是非負整數，所以由 $0$ 至 $20$。",
        "en": "At least includes exactly 860 dollars. Expand, subtract $1000$ and divide by $-7$, reversing the sign. Bookmarks are counted in non-negative integers from $0$ to $20$.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 加入書籤數目下限條件求最小整數",
         "en": "Step 2 · (b) Apply minimum proportion condition"
        },
        "math": "2x\\ge40-x\\Rightarrow3x\\ge40\nx\\ge13\\frac13\n\\text{Least integer}=14",
        "zh": "由 $x \\ge \\frac{1}{2}(40 - x)$ 得 $3x \\ge 40 \\Rightarrow x \\ge 13\\frac{1}{3}$，因 $x$ 為整數，故最少須準備 $14$ 個書籤。",
        "en": "From $x \\ge \\frac{1}{2}(40 - x)$, $3x \\ge 40 \\Rightarrow x \\ge 13\\frac{1}{3}$; since $x$ is an integer, the least number is $14$.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "除法 -7x >= -140 忘記轉變不等號方向",
        "labelEn": "Forgetting to flip sign when dividing by -7",
        "zh": "兩邊同除以負數 $-7$ 時，不等號必須由 $\\ge$ 反轉為 $\\le$（$x \\le 20$）。",
        "en": "Dividing $-7x \\ge -140$ by $-7$ reverses the inequality sign to $x \\le 20$."
       },
       {
        "label": "把 40/3 ≈ 13.33 向下捨入成 13",
        "labelEn": "Rounding 13.33 down to 13",
        "zh": "$x = 13$ 時鎖匙扣有 $27$ 個，$13 < 13.5$ 不滿足「不少於一半」，必須向上進位取 $14$。",
        "en": "At $x = 13$, there are $27$ keychains and $13 < 13.5$, so you must round UP to $14$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "代入邊界 x = 14 與 x = 20 驗算",
         "en": "Verify x = 14 and x = 20"
        },
        "zh": "$x=14$ 時書籤 $14$ 個、鎖匙扣 $26$ 個（$14 \\ge 13$），總收入 $14(18)+26(25)=902 \\ge 860$；$x=20$ 時總收入 $360+500=860$，兩端皆成立。",
        "en": "Check $x=14$: $14 \\ge \\frac{1}{2}(26)$ and revenue $= 902 \\ge 860$; check $x=20$: revenue $= 360 + 500 = 860$."
       }
      ],
      "tip": {
       "zh": "不等式應用題最後一步一定記得兩件事：除以負數要轉向、實物數量是整數時依方向取進位或捨去。",
       "en": "In inequality word problems, reverse the sign when dividing by a negative and round integer counts in the valid direction."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "0 \\le x \\le 20",
        "x \\ge 20",
        "x \\le 14",
        "14 \\le x \\le 20"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "13",
        "14",
        "15",
        "20"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "p1s3-q03",
     "type": "long",
     "topic": "p1s3",
     "unit": 5,
     "subtopic": "discriminant",
     "difficulty": 1,
     "code": "P1S3-Q03",
     "source": "上學期考試模擬卷三（卷一長題）· 第 3 題",
     "stem": {
      "text": "If the quadratic equation $2x^2 - 8x + 3k + 2 = 0$ has real roots, find the range of values of $k$.",
      "en": "If the quadratic equation $2x^2 - 8x + 3k + 2 = 0$ has real roots, find the range of values of $k$.",
      "zh": "若二次方程 $2x^2 - 8x + 3k + 2 = 0$ 有實根，求 $k$ 值的範圍。"
     },
     "parts": [],
     "marks": 3,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 寫出有實根的判別式條件",
         "en": "Step 1 · Set Δ >= 0 for real roots"
        },
        "math": "\\Delta = (-8)^2 - 4(2)(3k + 2) \\ge 0",
        "zh": "「有實根」包含兩相異實根與重根兩種情況，因此判別式須滿足 $\\Delta \\ge 0$。",
        "en": "'Has real roots' includes both distinct and equal real roots, so $\\Delta \\ge 0$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 化簡並解出 k 的範圍",
         "en": "Step 2 · Simplify and solve for k"
        },
        "math": "64-8(3k+2)\\ge0\n48-24k\\ge0\n-24k\\ge-48\\Rightarrow k\\le2",
        "zh": "展開得 $48 - 24k \\ge 0$，移項除以 $24$，求得 $k \\le 2$。",
        "en": "Expanding gives $48 - 24k \\ge 0$, which simplifies to $k \\le 2$.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "把「有實根」誤寫成嚴格大於 Δ > 0",
        "labelEn": "Using Δ > 0 instead of Δ >= 0",
        "zh": "題目寫「has real roots」（沒寫 distinct），必須用 $\\Delta \\ge 0$，不可漏掉等號！",
        "en": "Without the word 'distinct', 'real roots' requires $\\Delta \\ge 0$, not strict $\\Delta > 0$."
       },
       {
        "label": "展開 -8(3k+2) 漏負號",
        "labelEn": "Sign error in -8(3k + 2)",
        "zh": "$-8(3k + 2) = -24k - 16$，常數部分為 $64 - 16 = 48$。",
        "en": "Note $-8(3k + 2) = -24k - 16$, so $64 - 16 = 48$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "代入 k = 2 驗算",
         "en": "Check boundary k = 2"
        },
        "zh": "當 $k = 2$，方程為 $2x^2 - 8x + 8 = 2(x-2)^2 = 0$，有重根 $x=2$；當 $k = 3$ 則無實根，證實邊界正確。",
        "en": "At $k=2$, $2x^2-8x+8 = 2(x-2)^2 = 0$ has real root $x=2$; at $k=3$, $\\Delta = -24 < 0$."
       }
      ],
      "tip": {
       "zh": "「有實根（real roots）」用 $\\Delta \\ge 0$，「有相異實根（distinct real roots）」才用 $\\Delta > 0$，差一個字差一個等號！",
       "en": "'Real roots' means $\\Delta \\ge 0$, while 'distinct real roots' means $\\Delta > 0$."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "k \\le 2",
        "k < 2",
        "k \\ge 2",
        "k \\le -2"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "p1s3-q04",
     "type": "long",
     "topic": "p1s3",
     "unit": 2,
     "subtopic": "straight-line-equations",
     "difficulty": 2,
     "code": "P1S3-Q04",
     "source": "上學期考試模擬卷三（卷一長題）· 第 4 題",
     "stem": {
      "text": "The straight line $L_1: 2x - 3y + 12 = 0$ cuts the $x$-axis at $A$ and the $y$-axis at $B$. The straight line $L_2$ passes through $(6, 2)$ and is parallel to $L_1$.",
      "en": "The straight line $L_1: 2x - 3y + 12 = 0$ cuts the $x$-axis at $A$ and the $y$-axis at $B$. The straight line $L_2$ passes through $(6, 2)$ and is parallel to $L_1$.",
      "zh": "直線 $L_1: 2x - 3y + 12 = 0$ 分別與 $x$ 軸及 $y$ 軸相交於 $A$ 及 $B$。直線 $L_2$ 通過點 $(6, 2)$ 且平行於 $L_1$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 2,
       "text": "Find the equation of $L_2$.",
       "en": "Find the equation of $L_2$.",
       "zh": "求 $L_2$ 的方程。"
      },
      {
       "label": "(b)",
       "marks": 3,
       "text": "If $L_2$ cuts the $x$-axis at $D$ and the $y$-axis at $E$, find the area of the quadrilateral $ABDE$.",
       "en": "If $L_2$ cuts the $x$-axis at $D$ and the $y$-axis at $E$, find the area of the quadrilateral $ABDE$.",
       "zh": "若 $L_2$ 分別與 $x$ 軸及 $y$ 軸相交於 $D$ 及 $E$，求四邊形 $ABDE$ 的面積。"
      }
     ],
     "marks": 5,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 利用平行斜率寫出 L2 方程",
         "en": "Step 1 · (a) Parallel slope and equation of L2"
        },
        "math": "m_1 = \\frac{2}{3} \\Rightarrow m_2 = \\frac{2}{3}\ny - 2 = \\frac{2}{3}(x - 6)\n\\Rightarrow 2x - 3y - 6 = 0",
        "zh": "$L_1$ 斜率為 $\\frac{2}{3}$，平行線 $L_2$ 斜率相同，代入點 $(6,2)$ 化簡得 $2x - 3y - 6 = 0$。",
        "en": "The slope of $L_1$ is $\\frac{2}{3}$, so $L_2$ has slope $\\frac{2}{3}$; through $(6,2)$ it simplifies to $2x - 3y - 6 = 0$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 求四點軸截距並計四邊形面積",
         "en": "Step 2 · (b) Find intercepts and compute area of ABDE"
        },
        "math": "A(-6, 0),\\; B(0, 4),\\; D(3, 0),\\; E(0, -2)\nAD = 9,\\; BE = 6\n\\text{Area} = \\frac{1}{2}(9)(6) = 27",
        "zh": "兩條對角線分別在兩軸上，互相垂直，可把四個小三角形的面積合併。求得四點 $A(-6,0)$、$B(0,4)$、$D(3,0)$、$E(0,-2)$。因對角線 $AD$（長 $9$）與 $BE$（長 $6$）沿兩坐標軸互相垂直，面積 $= \\frac{1}{2}\\times 9\\times 6 = 27$。",
        "en": "The diagonals lie along the two axes and are perpendicular. Combine the four small triangle areas. The intercepts are $A(-6,0)$, $B(0,4)$, $D(3,0)$, $E(0,-2)$. Since diagonals $AD = 9$ and $BE = 6$ are perpendicular along the axes, Area $= \\frac{1}{2}(9)(6) = 27$.",
        "marking": "(2M+1A)"
       }
      ],
      "traps": [
       {
        "label": "把四邊形面積錯減成兩三角形之差",
        "labelEn": "Subtracting instead of adding triangles around O",
        "zh": "原點 $O$ 位於四邊形 $ABDE$ 內部，兩條坐標軸把它分成四個直角三角形，總面積等於 $\\frac{1}{2} \\times AD \\times BE$。",
        "en": "Because $O$ lies inside quadrilateral $ABDE$, its area equals the sum of all four quadrant triangles $= \\frac{1}{2} AD \\cdot BE = 27$."
       },
       {
        "label": "平行線誤用負倒數斜率",
        "labelEn": "Using negative reciprocal -3/2 instead of 2/3",
        "zh": "$L_2 // L_1$ 是平行（斜率相等 $\\frac{2}{3}$），不是垂直。",
        "en": "$L_2$ is parallel to $L_1$ (equal slope $\\frac{2}{3}$), not perpendicular."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "分開計算四個象限直角三角形面積求和",
         "en": "Sum four right triangles directly"
        },
        "zh": "$\\triangle OAB(12) + \\triangle OBD(6) + \\triangle ODE(3) + \\triangle OEA(6) = 27$，結果一致。",
        "en": "Sum the four quadrant triangles: $12 + 6 + 3 + 6 = 27$."
       }
      ],
      "tip": {
       "zh": "四頂點恰好落在正負 $x$ 軸與正負 $y$ 軸的四邊形，用「對角線乘積的一半 $\\frac{1}{2}(x_2-x_1)(y_2-y_1)$」最快捷。",
       "en": "For a quadrilateral whose vertices lie on all four coordinate semi-axes, use $\\frac{1}{2} \\times \\text{diagonal}_x \\times \\text{diagonal}_y$."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "2x - 3y - 6 = 0",
        "2x - 3y + 6 = 0",
        "3x + 2y - 22 = 0",
        "2x + 3y - 18 = 0"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "15",
        "27",
        "54",
        "21"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "p1s3-q05",
     "type": "long",
     "topic": "p1s3",
     "unit": 17,
     "subtopic": "basic-probability",
     "difficulty": 2,
     "code": "P1S3-Q05",
     "source": "上學期考試模擬卷三（卷一長題）· 第 5 題",
     "stem": {
      "text": "A survey records the main modes of transport to school of $60$ S4 and S5 students (S4: $14$ MTR, $16$ bus; S5: $22$ MTR, $8$ bus). A student is randomly selected from these $60$ students.",
      "en": "A survey records the main modes of transport to school of $60$ S4 and S5 students (S4: $14$ MTR, $16$ bus; S5: $22$ MTR, $8$ bus). A student is randomly selected from these $60$ students.",
      "zh": "一項調查記錄了 $60$ 名中四及中五學生的主要上學交通工具（中四：$14$ 人乘港鐵、$16$ 人乘巴士；中五：$22$ 人乘港鐵、$8$ 人乘巴士）。現從該 $60$ 名學生中隨機選出一名學生。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 2,
       "text": "Find the probability that the selected student goes to school by MTR.",
       "en": "Find the probability that the selected student goes to school by MTR.",
       "zh": "求選出的學生乘港鐵上學的概率。"
      },
      {
       "label": "(b)",
       "marks": 2,
       "text": "Find the probability that the selected student is an S5 student who goes to school by bus.",
       "en": "Find the probability that the selected student is an S5 student who goes to school by bus.",
       "zh": "求選出的學生是乘巴士上學的中五學生的概率。"
      },
      {
       "label": "(c)",
       "marks": 2,
       "text": "Find the probability that the selected student is an S5 student or goes to school by MTR.",
       "en": "Find the probability that the selected student is an S5 student or goes to school by MTR.",
       "zh": "求選出的學生是中五學生或乘港鐵上學的概率。"
      }
     ],
     "marks": 6,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 計算乘港鐵學生總數及概率",
         "en": "Step 1 · (a) Total MTR riders and probability"
        },
        "math": "P(\\text{MTR}) = \\frac{14 + 22}{60} = \\frac{36}{60} = \\frac{3}{5}",
        "zh": "隨機挑選的對象來自全體學生，故三問的分母都是 $60$。乘港鐵共有 $14 + 22 = 36$ 人，除以總人數 $60$ 並約簡得 $\\frac{3}{5}$。",
        "en": "Selection is from the entire group, so all three denominators are $60$. In total $14 + 22 = 36$ students take the MTR, so $P = \\frac{36}{60} = \\frac{3}{5}$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 讀取「中五且乘巴士」格數",
         "en": "Step 2 · (b) Read S5 and bus cell"
        },
        "math": "P(\\text{S5} \\cap \\text{Bus}) = \\frac{8}{60} = \\frac{2}{15}",
        "zh": "中五乘巴士有 $8$ 人，故概率為 $\\frac{8}{60} = \\frac{2}{15}$。",
        "en": "There are $8$ S5 bus riders, giving $P = \\frac{8}{60} = \\frac{2}{15}$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (c) 加法法則扣減重複中五港鐵組",
         "en": "Step 3 · (c) Addition rule for S5 or MTR"
        },
        "math": "P(\\text{S5} \\cup \\text{MTR}) = \\frac{30 + 36 - 22}{60}\n= \\frac{44}{60} = \\frac{11}{15}",
        "zh": "中五共 $30$ 人、乘港鐵共 $36$ 人，減去重疊的「中五且乘港鐵」$22$ 人得 $44$ 人，概率為 $\\frac{44}{60} = \\frac{11}{15}$。",
        "en": "Subtracting the $22$ S5 MTR riders gives $30 + 36 - 22 = 44$ students, so $P = \\frac{44}{60} = \\frac{11}{15}$.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "(b) 把分母誤用中五人數 30 而寫成 8/30",
        "labelEn": "Using 30 instead of 60 as denominator in (b)",
        "zh": "題目從全體 $60$ 名學生中抽取，並沒有「已知是中五」條件，分母必須是 $60$。",
        "en": "The selection is from all $60$ students (unconditional), so the denominator is $60$, not $30$."
       },
       {
        "label": "(c) 直接把 30 + 36 加起超過 60",
        "labelEn": "Adding 30 + 36 without subtracting 22",
        "zh": "中五乘港鐵的 $22$ 人同時屬於兩欄，不可重複點算。",
        "en": "Do not double-count the $22$ students who are both in S5 and take the MTR."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "用互補格驗算 (c)",
         "en": "Check (c) via complement"
        },
        "zh": "唯一不屬於「中五或乘港鐵」的格只有「中四且乘巴士」的 $16$ 人，故 $1 - \\frac{16}{60} = \\frac{44}{60} = \\frac{11}{15}$。",
        "en": "Only the $16$ S4 bus riders lie outside (S5 or MTR), so $1 - \\frac{16}{60} = \\frac{11}{15}$."
       }
      ],
      "tip": {
       "zh": "各格等可能時，求「至少符合一項」可先數兩項都不符合的格，再用 $1$ 減去其概率。",
       "en": "For equally likely cells, count those satisfying neither condition and subtract their probability from $1$ to find the probability of at least one."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "\\frac{3}{5}",
        "\\frac{2}{5}",
        "\\frac{7}{30}",
        "\\frac{11}{30}"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "\\frac{4}{15}",
        "\\frac{2}{15}",
        "\\frac{1}{5}",
        "\\frac{11}{30}"
       ],
       "answer": "B"
      },
      {
       "part": "(c)",
       "options": [
        "\\frac{2}{3}",
        "\\frac{4}{5}",
        "\\frac{11}{15}",
        "\\frac{13}{15}"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "p1s3-q06",
     "type": "long",
     "topic": "p1s3",
     "unit": 18,
     "subtopic": "permutations",
     "difficulty": 3,
     "code": "P1S3-Q06",
     "source": "上學期考試模擬卷三（卷一長題）· 第 6 題",
     "stem": {
      "text": "$5$ teachers and $4$ students are arranged to sit in a row of $9$ seats.",
      "en": "$5$ teachers and $4$ students are arranged to sit in a row of $9$ seats.",
      "zh": "$5$ 名教師與 $4$ 名學生排成一列坐在 $9$ 個座位上。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 2,
       "text": "In how many ways can they be seated if both end seats are occupied by teachers?",
       "en": "In how many ways can they be seated if both end seats are occupied by teachers?",
       "zh": "若兩端的座位均由教師入座，有多少種入座方法？"
      },
      {
       "label": "(b)",
       "marks": 2,
       "text": "In how many ways can they be seated if all $4$ students sit together?",
       "en": "In how many ways can they be seated if all $4$ students sit together?",
       "zh": "若全部 $4$ 名學生相鄰而坐，有多少種入座方法？"
      },
      {
       "label": "(c)",
       "marks": 3,
       "text": "In how many ways can they be seated if teachers and students sit alternately?",
       "en": "In how many ways can they be seated if teachers and students sit alternately?",
       "zh": "若教師與學生梅花間竹（相間）而坐，有多少種入座方法？"
      }
     ],
     "marks": 7,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 先排兩端教師，再排其餘 7 人",
         "en": "Step 1 · (a) Seat both ends with teachers, then the remaining 7"
        },
        "math": "P^5_2 \\times 7! = 20 \\times 5040 = 100800",
        "zh": "從 $5$ 名教師選 $2$ 人排在左右兩端（$P^5_2 = 20$ 種），中間 $7$ 個座位任排餘下 $7$ 人（$7! = 5040$ 種），共 $100800$ 種。",
        "en": "Fill the two ends with teachers in $P^5_2 = 20$ ways and permute the remaining $7$ people in $7! = 5040$ ways, giving $100800$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 捆綁 4 名學生為一組",
         "en": "Step 2 · (b) Bundle all 4 students together"
        },
        "math": "6! \\times 4! = 720 \\times 24 = 17280",
        "zh": "把 $4$ 名學生綁成 $1$ 組，與 $5$ 名教師共 $6$ 個單位排列（$6!$），組內學生再自排（$4!$），共 $17280$ 種。",
        "en": "Treat the $4$ students as $1$ block with $5$ teachers ($6!$ ways) and arrange the $4$ students internally ($4!$ ways) to get $17280$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (c) 固定 T-S-T-S-T-S-T-S-T 交錯次序",
         "en": "Step 3 · (c) Alternate pattern T-S-T-S-T-S-T-S-T"
        },
        "math": "5! \\times 4! = 120 \\times 24 = 2880",
        "zh": "教師多一人，若兩類人交替排列，首尾必須同為教師。$5$ 名教師與 $4$ 名學生梅花間竹而坐，只能是「師-生-師-生-師-生-師-生-師」一種骨架，教師位 $5!$、學生位 $4!$，共 $2880$ 種。",
        "en": "There is one extra teacher, so an alternating arrangement must begin and end with teachers. With $5$ teachers and $4$ students, alternating forces the layout T-S-T-S-T-S-T-S-T, giving $5! \\times 4! = 2880$ ways.",
        "marking": "(2M+1A)"
       }
      ],
      "traps": [
       {
        "label": "(c) 誤乘 2 而算出 5760",
        "labelEn": "Multiplying by 2 in (c) when counts differ (5 vs 4)",
        "zh": "只有兩組人數相等（例如 $4$ 師 $4$ 生）才可乘 $2$；這裡教師比學生多 $1$ 人，只能由教師開頭與結尾。",
        "en": "Only equal-sized groups double ($\\times 2$); with $5$ teachers and $4$ students, teachers must occupy the odd positions."
       },
       {
        "label": "(b) 用 5! × 4! 算少一位物件",
        "labelEn": "Using 5! × 4! instead of 6! × 4! in (b)",
        "zh": "$5$ 名教師加 $1$ 組學生共是 $5 + 1 = 6$ 個物件，外面排法是 $6!$。",
        "en": "Five teachers plus one student bundle make $5+1=6$ objects, giving $6!$ outer arrangements."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "用插空法核對 (c)",
         "en": "Check (c) via gap insertion"
        },
        "zh": "先排 $5$ 名教師（$5!$），教師之間剛好產生 $4$ 個內空位，放進 $4$ 名學生（$4!$），沒有兩位教師或學生相鄰，正好 $5!\\times 4!=2880$。",
        "en": "Arrange $5$ teachers ($5!$ ways); placing the $4$ students into the $4$ gaps between them gives $5!\\times 4!=2880$."
       }
      ],
      "tip": {
       "zh": "排列先處理限制最嚴的位置，若要兩組人交替排列，先看兩組人數相差是否最多一人。",
       "en": "Fill the most restricted positions first. For alternating groups, first check that their sizes differ by at most one."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "100800",
        "50400",
        "120960",
        "40320"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "2880",
        "17280",
        "14400",
        "34560"
       ],
       "answer": "B"
      },
      {
       "part": "(c)",
       "options": [
        "5760",
        "1440",
        "2880",
        "17280"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "p1s3-q07",
     "type": "long",
     "topic": "p1s3",
     "unit": 13,
     "subtopic": "circles-and-tangents",
     "difficulty": 2,
     "code": "P1S3-Q07",
     "source": "上學期考試模擬卷三（卷一長題）· 第 7 題",
     "stem": {
      "text": "In the figure, $O$ is the centre of the circle $ABC$. $PA$ and $PB$ are the tangents to the circle at $A$ and $B$ respectively. It is given that $\\angle APB = 56^\\circ$.",
      "en": "In the figure, $O$ is the centre of the circle $ABC$. $PA$ and $PB$ are the tangents to the circle at $A$ and $B$ respectively. It is given that $\\angle APB = 56^\\circ$.",
      "zh": "圖中，$O$ 是圓 $ABC$ 的圓心。$PA$ 及 $PB$ 分別為圓於 $A$ 及 $B$ 的切線。已知 $\\angle APB = 56^\\circ$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 2,
       "text": "Find $\\angle AOB$.",
       "en": "Find $\\angle AOB$.",
       "zh": "求 $\\angle AOB$。"
      },
      {
       "label": "(b)",
       "marks": 2,
       "text": "Find $\\angle ACB$.",
       "en": "Find $\\angle ACB$.",
       "zh": "求 $\\angle ACB$。"
      }
     ],
     "marks": 4,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 用切線垂直半徑及四邊形內角和求 ∠AOB",
         "en": "Step 1 · (a) Use tangent perp radius and quad angle sum"
        },
        "math": "\\angle OAP = \\angle OBP = 90^\\circ\n\\angle AOB = 360^\\circ - 90^\\circ - 90^\\circ - 56^\\circ = 124^\\circ",
        "zh": "PA、PB 是切線，各與切點的半徑垂直。四邊形內角和為 $360^\\circ$，扣去兩個直角和 $\\angle APB$，餘下的就是 $\\angle AOB$。",
        "en": "Each tangent is perpendicular to its radius at contact. Subtract the two right angles and $\\angle APB$ from the quadrilateral angle sum of $360^\\circ$ to find $\\angle AOB$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 用圓心角與圓周角關係求 ∠ACB",
         "en": "Step 2 · (b) Use angle at centre twice angle at circumference"
        },
        "math": "\\angle ACB = \\frac{1}{2}\\angle AOB = \\frac{124^\\circ}{2} = 62^\\circ",
        "zh": "同弧 $\\widehat{AB}$ 的圓周角等於圓心角的一半，故 $\\angle ACB = 62^\\circ$。",
        "en": "The angle at the circumference is half the angle at the centre subtended by the same arc: $\\angle ACB = \\frac{124^\\circ}{2} = 62^\\circ$.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "忘記減 180° 而誤把 ∠AOB 寫成 56°",
        "labelEn": "Taking ∠AOB = ∠APB = 56°",
        "zh": "在四邊形 $OAPB$ 中，$\\angle AOB + \\angle APB = 180^\\circ$，故 $\\angle AOB = 180^\\circ - 56^\\circ = 124^\\circ$。",
        "en": "In quad $OAPB$, $\\angle AOB$ and $\\angle APB$ are supplementary, so $\\angle AOB = 180^\\circ - 56^\\circ = 124^\\circ$."
       },
       {
        "label": "誤以為 ∠ACB = 180° - 62°",
        "labelEn": "Taking the obtuse angle instead of acute ∠ACB",
        "zh": "$C$ 位於優弧 $\\widehat{AB}$ 上，對應劣弧的圓心角 $124^\\circ$，故 $\\angle ACB = 62^\\circ$ 為銳角。",
        "en": "$C$ lies on the major arc $\\widehat{AB}$, subtending the minor-arc central angle $124^\\circ$, so $\\angle ACB = 62^\\circ$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "連接 AB 用交錯弓形圓周角驗算",
         "en": "Check via alternate segment theorem"
        },
        "zh": "因為 $PA = PB$，$\\angle PAB = \\frac{180^\\circ - 56^\\circ}{2} = 62^\\circ$；由交錯弓形圓周角直接得 $\\angle ACB = \\angle PAB = 62^\\circ$。",
        "en": "Since $PA=PB$, $\\angle PAB = 62^\\circ$; by the alternate segment theorem, $\\angle ACB = \\angle PAB = 62^\\circ$."
       }
      ],
      "tip": {
       "zh": "兩條切線交於 $P$ 與圓心 $O$ 必組成「兩對角 $90^\\circ$ 的圓內接四邊形 $OAPB$」，其中圓心角 $\\angle AOB = 180^\\circ - \\angle P$。",
       "en": "Two tangents from $P$ and radii $OA, OB$ form quad $OAPB$ with $\\angle AOB = 180^\\circ - \\angle P$."
      },
      "anim": {
       "points": {
        "O": {
         "centre": true
        },
        "A": {
         "at": 61.625178
        },
        "B": {
         "at": 297.625178
        },
        "C": {
         "at": 191.625178
        },
        "P": {
         "at": 359.625178,
         "r": 2.130054
        }
       },
       "segments": [
        [
         "P",
         "A"
        ],
        [
         "P",
         "B"
        ],
        [
         "A",
         "C"
        ],
        [
         "B",
         "C"
        ],
        [
         "O",
         "A"
        ],
        [
         "O",
         "B"
        ]
       ],
       "intro": {
        "zh": "$PA$ 與 $PB$ 切圓 $ABC$ 於 $A$ 及 $B$，且 $\\angle APB = 56^\\circ$，求 $\\angle AOB$ 及 $\\angle ACB$。",
        "en": "$PA$ and $PB$ are tangents to circle $ABC$ at $A$ and $B$ with $\\angle APB = 56^\\circ$. Find $\\angle AOB$ and $\\angle ACB$."
       },
       "givens": {
        "arcs": [
         [
          "P",
          "B",
          "A",
          "56°",
          "given",
          28
         ]
        ]
       },
       "goal": [
        [
         "C",
         "A",
         "B",
         "?",
         "goal",
         26
        ]
       ],
       "steps": [
        {
         "zh": "切點 A、B 各有直角。從四邊形內角和扣去三個已知角。",
         "en": "Both contact points give right angles. Subtract the three known angles from the quadrilateral sum.",
         "mathLines": [
          "\\angle AOB = 360^\\circ - 90^\\circ - 90^\\circ - 56^\\circ = 124^\\circ"
         ],
         "ref": "(tangent ⊥ radius; ∠ sum of polygon)",
         "polygons": [
          [
           "O",
           "A",
           "P",
           "B"
          ]
         ],
         "arcs": [
          [
           "O",
           "B",
           "A",
           "124°",
           "claim",
           22
          ],
          [
           "A",
           "O",
           "P",
           "90°",
           "claim",
           16
          ],
          [
           "B",
           "O",
           "P",
           "90°",
           "claim",
           16
          ]
         ]
        },
        {
         "zh": "圓周角和圓心角都對弧 AB，因此取圓心角的一半。",
         "en": "Both angles subtend arc AB. Take half the central angle.",
         "mathLines": [
          "\\angle ACB = \\frac{124^\\circ}{2} = 62^\\circ"
         ],
         "ref": "(∠ at centre twice ∠ at circumference)",
         "arcs": [
          [
           "C",
           "A",
           "B",
           "62°",
           "claim",
           26
          ]
         ],
         "final": true,
         "answer": "(a) ∠AOB = 124°   (b) ∠ACB = 62°"
        }
       ],
       "cx": 149.348,
       "cy": 204.0,
       "r": 107.348,
       "layout": "side-by-side",
       "hideSolvedGoals": true,
       "readable": true
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "112^\\circ",
        "124^\\circ",
        "134^\\circ",
        "118^\\circ"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "56^\\circ",
        "68^\\circ",
        "62^\\circ",
        "118^\\circ"
       ],
       "answer": "C"
      }
     ],
     "figures": [
      {
       "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"94.0\" cy=\"132.0\" r=\"60.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"221.8\" y1=\"132.0\" x2=\"122.2\" y2=\"79.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"221.8\" y1=\"132.0\" x2=\"122.2\" y2=\"185.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"122.2\" y1=\"79.0\" x2=\"35.3\" y2=\"144.5\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"122.2\" y1=\"185.0\" x2=\"35.3\" y2=\"144.5\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"94.0\" y1=\"132.0\" x2=\"122.2\" y2=\"79.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"94.0\" y1=\"132.0\" x2=\"122.2\" y2=\"185.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 203.3,141.9 A 21.0,21.0 0 0 1 203.3,122.1\"/><text x=\"185.8\" y=\"136.0\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">56°</text><circle cx=\"94.0\" cy=\"132.0\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"82.0\" y=\"134.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"122.2\" cy=\"79.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"126.2\" y=\"67.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"122.2\" cy=\"185.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"126.2\" y=\"199.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"35.3\" cy=\"144.5\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"22.3\" y=\"148.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"221.8\" cy=\"132.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"235.8\" y=\"136.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text></svg>",
       "before": true,
       "step": 1,
       "caption": {
        "zh": "圓 $ABC$ 與兩條切線 $PA, PB$ 示意圖。",
        "en": "Diagram of circle $ABC$ with tangents $PA$ and $PB$."
       }
      }
     ]
    },
    {
     "id": "p1s3-q08",
     "type": "long",
     "topic": "p1s3",
     "unit": 13,
     "subtopic": "basic-properties-of-circles",
     "difficulty": 2,
     "code": "P1S3-Q08",
     "source": "上學期考試模擬卷三（卷一長題）· 第 8 題",
     "stem": {
      "text": "In the figure, $O$ is the centre of the circle $ABCD$. It is given that $AB = CD$, $\\angle AOB = 110^\\circ$, $\\angle BOC = 80^\\circ$ and $\\widehat{BC} = 16\\text{ cm}$.",
      "en": "In the figure, $O$ is the centre of the circle $ABCD$. It is given that $AB = CD$, $\\angle AOB = 110^\\circ$, $\\angle BOC = 80^\\circ$ and $\\widehat{BC} = 16\\text{ cm}$.",
      "zh": "圖中，$O$ 是圓 $ABCD$ 的圓心。已知 $AB = CD$、$\\angle AOB = 110^\\circ$、$\\angle BOC = 80^\\circ$ 及 $\\widehat{BC} = 16\\text{ cm}$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 2,
       "text": "Find $\\angle COD$.",
       "en": "Find $\\angle COD$.",
       "zh": "求 $\\angle COD$。"
      },
      {
       "label": "(b)",
       "marks": 2,
       "text": "Find $\\widehat{AB}$.",
       "en": "Find $\\widehat{AB}$.",
       "zh": "求 $\\widehat{AB}$。"
      },
      {
       "label": "(c)",
       "marks": 3,
       "text": "Find $\\angle ADC$.",
       "en": "Find $\\angle ADC$.",
       "zh": "求 $\\angle ADC$。"
      }
     ],
     "marks": 7,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 等弦對等圓心角",
         "en": "Step 1 · (a) Equal chords subtend equal angles at centre"
        },
        "math": "AB = CD \\Rightarrow \\angle COD = \\angle AOB = 110^\\circ",
        "zh": "同圓中相等的弦對等圓心角，故 $\\angle COD = 110^\\circ$。",
        "en": "Equal chords in the same circle subtend equal angles at the centre, so $\\angle COD = 110^\\circ$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 由弧長與圓心角比例求弧 AB",
         "en": "Step 2 · (b) Arc proportional to angle at centre"
        },
        "math": "\\frac{\\widehat{AB}}{\\widehat{BC}} = \\frac{\\angle AOB}{\\angle BOC}\n\\Rightarrow \\widehat{AB} = 16 \\times \\frac{110^\\circ}{80^\\circ} = 22\\text{ cm}",
        "zh": "同圓弧長與所對圓心角成正比，按 $110^\\circ : 80^\\circ$ 求得 $\\widehat{AB} = 22\\text{ cm}$。",
        "en": "Arcs are proportional to central angles: $\\widehat{AB} = 16 \\times \\frac{110^\\circ}{80^\\circ} = 22\\text{ cm}$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (c) 用弧 ABC 的圓心角求圓周角 ∠ADC",
         "en": "Step 3 · (c) Find ∠ADC from central angle ∠AOC"
        },
        "math": "\\text{Reflex }\\angle AOC=110^\\circ+80^\\circ=190^\\circ\n\\angle ADC=190^\\circ/2=95^\\circ",
        "zh": "先選不經頂點 D 的弧 ABC。它超過半圓，所以要用反角 $190^\\circ$。同弧的圓周角是該圓心角的一半。",
        "en": "Choose arc ABC, which avoids vertex D. It exceeds a semicircle, so use the reflex angle $190^\\circ$. The angle at the circumference on this arc is half that angle.",
        "marking": "(2M+1A)"
       }
      ],
      "traps": [
       {
        "label": "把 ∠AOC 誤當成劣角 170° 來除 2",
        "labelEn": "Using minor angle 170° instead of 190°",
        "zh": "$\\angle ADC$ 面對的是包含 $B$ 的大弧 $\\widehat{ABC}$（$190^\\circ$），不是面對 $D$ 的小弧 $\\widehat{ADC}$（$170^\\circ$）。",
        "en": "$\\angle ADC$ subtends arc $ABC$ ($190^\\circ$), not the smaller arc $ADC$ ($170^\\circ$)."
       },
       {
        "label": "弧長比例將 110 與 80 倒置",
        "labelEn": "Inverting the ratio 110/80",
        "zh": "$\\angle AOB = 110^\\circ$ 大於 $80^\\circ$，因此 $\\widehat{AB}$ 必須長於 $16\\text{ cm}$。",
        "en": "Since $110^\\circ > 80^\\circ$, $\\widehat{AB}$ must be longer than $16\\text{ cm}$, giving $22\\text{ cm}$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "用等腰三角形 △AOD 與 △COD 內角相加驗算",
         "en": "Verify ∠ADC by summing base angles"
        },
        "zh": "$\\angle AOD = 360^\\circ - 110^\\circ - 80^\\circ - 110^\\circ = 60^\\circ \\Rightarrow \\angle ADO = 60^\\circ$；又 $\\angle CDO = \\frac{180^\\circ - 110^\\circ}{2} = 35^\\circ$，相加得 $60^\\circ + 35^\\circ = 95^\\circ$。",
        "en": "$\\angle AOD = 60^\\circ \\Rightarrow \\angle ADO = 60^\\circ$, and $\\angle CDO = \\frac{180^\\circ-110^\\circ}{2} = 35^\\circ$, summing to $95^\\circ$."
       }
      ],
      "tip": {
       "zh": "多段連續弧的圓周角題，先沿弧找出端點（這裡是 $A$ 與 $C$）並加總對應圓心角，再除以 $2$。",
       "en": "For an inscribed angle spanning multiple arcs, sum the central angles along the subtended arc first, then halve."
      },
      "anim": {
       "points": {
        "O": {
         "centre": true
        },
        "A": {
         "at": 170.824495
        },
        "B": {
         "at": 60.824495
        },
        "C": {
         "at": 340.824495
        },
        "D": {
         "at": 230.824495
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
         "B"
        ],
        [
         "O",
         "C"
        ],
        [
         "O",
         "D"
        ]
       ],
       "intro": {
        "zh": "$AB = CD$、$\\angle AOB = 110^\\circ$、$\\angle BOC = 80^\\circ$ 且 $\\widehat{BC} = 16\\text{ cm}$，求 $\\angle COD$、$\\widehat{AB}$ 與 $\\angle ADC$。",
        "en": "$AB = CD$, $\\angle AOB = 110^\\circ$, $\\angle BOC = 80^\\circ$ and $\\widehat{BC} = 16\\text{ cm}$. Find $\\angle COD$, $\\widehat{AB}$ and $\\angle ADC$."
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
          "O",
          "B",
          "A",
          "110°",
          "given",
          22
         ],
         [
          "O",
          "C",
          "B",
          "80°",
          "given",
          28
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
         26
        ]
       ],
       "steps": [
        {
         "zh": "同一圓內，弦 AB 和 CD 等長，所對圓心角相等。",
         "en": "Equal chords AB and CD in the same circle subtend equal central angles.",
         "mathLines": [
          "\\angle COD = 110^\\circ"
         ],
         "ref": "(equal chords, equal angles)",
         "arcs": [
          [
           "O",
           "D",
           "C",
           "110°",
           "claim",
           22
          ]
         ]
        },
        {
         "zh": "把弧 BC 當作基準，用兩個圓心角的比放大弧長。",
         "en": "Use arc BC as the reference and scale its length by the central angle ratio.",
         "mathLines": [
          "\\widehat{AB} = 16 \\times \\frac{110^\\circ}{80^\\circ} = 22\\text{ cm}"
         ],
         "ref": "(arcs prop. to ∠s at centre)",
         "circleArcs": [
          [
           "A",
           "B",
           "D",
           "accent"
          ]
         ]
        },
        {
         "zh": "所對的弧 ABC 不經 D，超過半圓，故要取反角再減半。",
         "en": "Arc ABC avoids D and exceeds a semicircle. Halve the reflex angle.",
         "mathLines": [
          "\\angle ADC = \\frac{110^\\circ + 80^\\circ}{2} = 95^\\circ"
         ],
         "ref": "(∠ at centre twice ∠ at circumference)",
         "arcs": [
          [
           "D",
           "A",
           "C",
           "95°",
           "claim",
           26
          ]
         ],
         "final": true,
         "answer": "(a) 110°   (b) 22 cm   (c) ∠ADC = 95°"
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
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "110^\\circ",
        "80^\\circ",
        "100^\\circ",
        "95^\\circ"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "20\\text{ cm}",
        "22\\text{ cm}",
        "24\\text{ cm}",
        "18\\text{ cm}"
       ],
       "answer": "B"
      },
      {
       "part": "(c)",
       "options": [
        "85^\\circ",
        "90^\\circ",
        "95^\\circ",
        "105^\\circ"
       ],
       "answer": "C"
      }
     ],
     "figures": [
      {
       "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"132.0\" r=\"80.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"51.2\" y1=\"118.1\" x2=\"170.0\" y2=\"62.7\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"170.0\" y1=\"62.7\" x2=\"205.2\" y2=\"159.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"205.2\" y1=\"159.4\" x2=\"78.6\" y2=\"193.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"78.6\" y1=\"193.3\" x2=\"51.2\" y2=\"118.1\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"132.0\" x2=\"51.2\" y2=\"118.1\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"132.0\" x2=\"170.0\" y2=\"62.7\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"132.0\" x2=\"205.2\" y2=\"159.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"132.0\" x2=\"78.6\" y2=\"193.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 112.3,128.9 A 18.0,18.0 0 0 1 139.0,116.4\"/><text x=\"117.3\" y=\"108.8\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">110°</text><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 141.5,112.1 A 23.0,23.0 0 0 1 151.6,139.9\"/><text x=\"163.8\" y=\"123.7\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#24578a\" font-weight=\"600\">80°</text><line x1=\"108.7\" y1=\"86.3\" x2=\"112.5\" y2=\"94.5\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><line x1=\"143.0\" y1=\"180.7\" x2=\"140.7\" y2=\"172.0\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><circle cx=\"130.0\" cy=\"132.0\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"118.0\" y=\"140.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"51.2\" cy=\"118.1\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"38.2\" y=\"121.1\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"170.0\" cy=\"62.7\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"177.0\" y=\"51.7\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"205.2\" cy=\"159.4\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"218.2\" y=\"164.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"78.6\" cy=\"193.3\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"69.6\" y=\"206.3\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text></svg>",
       "before": true,
       "step": 1,
       "caption": {
        "zh": "圓 $ABCD$ 與等弦 $AB = CD$ 示意圖。",
        "en": "Diagram of circle $ABCD$ with equal chords $AB = CD$."
       }
      }
     ]
    }
   ],
   "pages": []
  },
  {
   "id": "p1s3-2",
   "title": {
    "zh": "甲(2)部 · 第 9 至 12 題（30 分）",
    "en": "Section A(2) · Questions 9–12 (30 marks)"
   },
   "cards": [],
   "long": [
    {
     "id": "p1s3-q09",
     "type": "long",
     "topic": "p1s3",
     "unit": 10,
     "subtopic": "joint-variation",
     "difficulty": 3,
     "code": "P1S3-Q09",
     "source": "上學期考試模擬卷三（卷一長題）· 第 9 題",
     "stem": {
      "text": "It is given that $z$ varies directly as $x^2$ and inversely as $\\sqrt{y}$, where $x > 0$ and $y > 0$. When $x = 4$ and $y = 9$, $z = 32$.",
      "en": "It is given that $z$ varies directly as $x^2$ and inversely as $\\sqrt{y}$, where $x > 0$ and $y > 0$. When $x = 4$ and $y = 9$, $z = 32$.",
      "zh": "已知 $z$ 隨 $x^2$ 正變且隨 $\\sqrt{y}$ 反變，其中 $x > 0$ 及 $y > 0$。當 $x = 4$ 及 $y = 9$ 時，$z = 32$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 3,
       "text": "Express $z$ in terms of $x$ and $y$, and find the value of $z$ when $x = 5$ and $y = 25$.",
       "en": "Express $z$ in terms of $x$ and $y$, and find the value of $z$ when $x = 5$ and $y = 25$.",
       "zh": "試以 $x$ 及 $y$ 表示 $z$，並求當 $x = 5$ 及 $y = 25$ 時 $z$ 的值。"
      },
      {
       "label": "(b)",
       "marks": 3,
       "text": "If $x$ decreases by $10\\%$ and $y$ decreases by $19\\%$, find the percentage change in $z$.",
       "en": "If $x$ decreases by $10\\%$ and $y$ decreases by $19\\%$, find the percentage change in $z$.",
       "zh": "若 $x$ 減少 $10\\%$ 且 $y$ 減少 $19\\%$，求 $z$ 的百分數變化。"
      }
     ],
     "marks": 6,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 建立聯變公式並代值求 z",
         "en": "Step 1 · (a) Find variation constant k and evaluate z"
        },
        "math": "z = \\frac{kx^2}{\\sqrt{y}}\n32 = \\frac{k(16)}{3} \\Rightarrow k = 6\nz = \\frac{6x^2}{\\sqrt{y}},\\; z(5, 25) = \\frac{6(25)}{5} = 30",
        "zh": "設 $z = \\frac{kx^2}{\\sqrt{y}}$，代入 $(4,9,32)$ 得 $k = 6$，故 $z = \\frac{6x^2}{\\sqrt{y}}$；代入 $x=5, y=25$ 得 $z = 30$。",
        "en": "Let $z = \\frac{kx^2}{\\sqrt{y}}$; substituting $(4,9,32)$ gives $k = 6$, so $z = \\frac{6x^2}{\\sqrt{y}}$ and at $(5,25)$ we get $z = 30$.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 計算新值比率與百分變化",
         "en": "Step 2 · (b) Compute new-to-old ratio and percentage change"
        },
        "math": "z_{\\text{new}} = \\frac{k(0.9x)^2}{\\sqrt{0.81y}} = \\frac{0.81}{0.9}z = 0.9z\n\\text{Change} = \\frac{0.9z - z}{z} \\times 100\\% = -10\\%",
        "zh": "先將減幅轉成餘下的倍率。分子用 $0.9^2$，分母用 $\\sqrt{0.81}$。$x$ 減 $10\\%$ 變成 $0.9x$，$y$ 減 $19\\%$ 變成 $0.81y$（開方為 $0.9\\sqrt{y}$），故新 $z$ 為原值的 $\\frac{0.81}{0.9} = 0.9$ 倍，即減少 $10\\%$（$-10\\%$）。",
        "en": "Convert decreases into remaining factors. Use $0.9^2$ in the numerator and $\\sqrt{0.81}$ in the denominator. Replacing $x$ with $0.9x$ and $y$ with $0.81y$ gives $z_{\\text{new}} = \\frac{0.81}{0.9}z = 0.9z$, a decrease of $10\\%$ ($-10\\%$).",
        "marking": "(2M+1A)"
       }
      ],
      "traps": [
       {
        "label": "忘記寫變化方向（減少或負號）",
        "labelEn": "Writing 10% instead of -10% or decrease of 10%",
        "zh": "百分數變化（percentage change）必須清楚標明正負號或「減少／增加」：$z$ 由 $1$ 變成 $0.9$ 是減少 $10\\%$（$-10\\%$）。",
        "en": "Always state sign/direction: $0.9z$ is a $10\\%$ decrease ($-10\\%$), not $+10\\%$."
       },
       {
        "label": "忘記先把 y 開平方根便直接除 0.81",
        "labelEn": "Dividing by 0.81 instead of √0.81 = 0.9",
        "zh": "分母是 $\\sqrt{y}$，所以 $0.81y$ 開平方根得 $0.9\\sqrt{y}$。",
        "en": "Since the denominator is $\\sqrt{y}$, $\\sqrt{0.81y} = 0.9\\sqrt{y}$, not $0.81\\sqrt{y}$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "代入具體數字檢驗 (b)",
         "en": "Check (b) with concrete values"
        },
        "zh": "取原值 $x=10, y=100 \\Rightarrow z=60$；減幅後 $x=9, y=81 \\Rightarrow z_{\\text{new}} = \\frac{6(81)}{9} = 54$，恰為 $60$ 減少 $10\\%$！",
        "en": "Take $x=10, y=100 \\Rightarrow z=60$; then $x=9, y=81 \\Rightarrow z=54$, which is $10\\%$ lower than $60$."
       }
      ],
      "tip": {
       "zh": "先把百分數變化寫成新舊倍率，照原式對倍率平方或開方，最後才換回百分數變化。",
       "en": "Convert each percentage change to a multiplier, apply the squares or roots in the formula and convert the final multiplier back to a percentage change."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "z = \\frac{6x^2}{\\sqrt{y}},\\; z = 30",
        "z = \\frac{2x^2}{\\sqrt{y}},\\; z = 10",
        "z = \\frac{18x^2}{y},\\; z = 18",
        "z = \\frac{6x^2}{\\sqrt{y}},\\; z = 15"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "+10\\%",
        "-10\\%",
        "-19\\%",
        "-9\\%"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "p1s3-q10",
     "type": "long",
     "topic": "p1s3",
     "unit": 6,
     "subtopic": "remainder-factor-theorem",
     "difficulty": 3,
     "code": "P1S3-Q10",
     "source": "上學期考試模擬卷三（卷一長題）· 第 10 題",
     "stem": {
      "text": "Let $p(x) = 2x^3 + 3x^2 + cx - 6$, where $c$ is a constant. It is given that $p(x)$ is divisible by $x + 2$.",
      "en": "Let $p(x) = 2x^3 + 3x^2 + cx - 6$, where $c$ is a constant. It is given that $p(x)$ is divisible by $x + 2$.",
      "zh": "設 $p(x) = 2x^3 + 3x^2 + cx - 6$，其中 $c$ 為常數。已知 $p(x)$ 可被 $x + 2$ 整除。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 4,
       "text": "Find $c$ and factorise $p(x)$ completely.",
       "en": "Find $c$ and factorise $p(x)$ completely.",
       "zh": "求 $c$ 並徹底因式分解 $p(x)$。"
      },
      {
       "label": "(b)",
       "marks": 4,
       "text": "Let $q(x) = 2x^2 + x - 6$. Find the H.C.F. and L.C.M. of $p(x)$ and $q(x)$, and simplify $\\frac{p(x)}{q(x)} + \\frac{x^2 + 2x - 3}{x + 3}$ (for $x \\ne -3, -2, \\frac{3}{2}$).",
       "en": "Let $q(x) = 2x^2 + x - 6$. Find the H.C.F. and L.C.M. of $p(x)$ and $q(x)$, and simplify $\\frac{p(x)}{q(x)} + \\frac{x^2 + 2x - 3}{x + 3}$ (for $x \\ne -3, -2, \\frac{3}{2}$).",
       "zh": "設 $q(x) = 2x^2 + x - 6$。求 $p(x)$ 與 $q(x)$ 的最大公因式（H.C.F.）及最小公倍式（L.C.M.），並化簡 $\\frac{p(x)}{q(x)} + \\frac{x^2 + 2x - 3}{x + 3}$（其中 $x \\ne -3, -2, \\frac{3}{2}$）。"
      }
     ],
     "marks": 8,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 用因式定理求 c 並徹底分解 p(x)",
         "en": "Step 1 · (a) Find c and factorise p(x) completely"
        },
        "math": "p(-2)=-16+12-2c-6=0\n-10-2c=0\\Rightarrow c=-5\np(x)-2x^2(x+2)=-x^2-5x-6\n-x^2-5x-6+x(x+2)=-3(x+2)\np(x)=(x+2)(2x^2-x-3)\n=(x+2)(x+1)(2x-3)",
        "zh": "「整除」表示 $p(-2)=0$，由此求 $c$。長除時依次扣去 $x+2$ 的 $2x^2$ 倍、$-x$ 倍和 $-3$ 倍。最後把商的 $-x$ 拆成 $2x-3x$，分組抽出 $x+1$。",
        "en": "Divisibility gives $p(-2)=0$, fixing $c$. In long division subtract multiples of $x+2$ with coefficients $2x^2,-x,-3$ in turn. Split the middle term of the quotient as $2x-3x$ and group to extract $x+1$.",
        "marking": "(2M+2A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 分解 q(x) 並寫出 H.C.F. 與 L.C.M.",
         "en": "Step 2 · (b) Factorise q(x) for H.C.F. and L.C.M."
        },
        "math": "q(x) = (x + 2)(2x - 3)\n\\text{H.C.F.} = (x + 2)(2x - 3)\n\\text{L.C.M.} = (x + 2)(x + 1)(2x - 3)",
        "zh": "分解 $q(x) = (x+2)(2x-3)$，見 $q(x)$ 正好整除 $p(x)$，故 H.C.F. 為 $q(x)$、L.C.M. 為 $p(x)$。",
        "en": "Factoring $q(x) = (x+2)(2x-3)$ shows $q(x) \\mid p(x)$, so $\\text{H.C.F.} = (x+2)(2x-3)$ and $\\text{L.C.M.} = (x+2)(x+1)(2x-3)$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 約簡兩個有理分式並相加",
         "en": "Step 3 · (b) Simplify both rational expressions"
        },
        "math": "\\frac{p(x)}{q(x)} = x + 1\n\\frac{x^2 + 2x - 3}{x + 3} = \\frac{(x+3)(x-1)}{x+3} = x - 1\n\\text{Sum} = (x + 1) + (x - 1) = 2x",
        "zh": "約分只在原分母不為零時成立，仍須排除 $-3,-2,3/2$。把 $p(x)/q(x)$ 約分得 $x + 1$，第二項分子分解 $(x+3)(x-1)$ 約去 $x+3$ 得 $x - 1$，相加得 $2x$。",
        "en": "Cancellation requires nonzero original denominators. Keep the exclusions $-3,-2,3/2$. Cancelling common factors gives $(x + 1) + (x - 1) = 2x$.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "在 (a) 只分解到 (x+2)(2x² - x - 3) 就停步",
        "labelEn": "Stopping before full linear factorisation",
        "zh": "二次式 $2x^2 - x - 3$ 仍可再十字相乘成 $(x + 1)(2x - 3)$，必須寫齊三個一次因式。",
        "en": "Factorise $2x^2 - x - 3$ completely into $(x + 1)(2x - 3)$."
       },
       {
        "label": "忘記把 H.C.F. 與 L.C.M. 寫出來只化簡分數",
        "labelEn": "Omitting H.C.F. or L.C.M. in (b)",
        "zh": "Part (b) 問了 H.C.F.、L.C.M. 及分式化簡共三項結果，務必全部寫明。",
        "en": "Ensure (b) answers all three parts: H.C.F., L.C.M., and the simplified sum $2x$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "代入 x = 1 數值驗算分式化簡",
         "en": "Check rational sum at x = 1"
        },
        "zh": "$p(1) = -6$、$q(1) = -3$，故 $\\frac{p(1)}{q(1)} + \\frac{0}{4} = 2 + 0 = 2$，與 $2(1) = 2$ 相符。",
        "en": "At $x = 1$: $\\frac{p(1)}{q(1)} + \\frac{0}{4} = \\frac{-6}{-3} + 0 = 2 = 2(1)$."
       }
      ],
      "tip": {
       "zh": "若一個多項式整除另一個，除式就是最高公因式，被除式就是最低公倍式。",
       "en": "When one polynomial divides the other, the divisor is their H.C.F. and the dividend is their L.C.M."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "c = -5,\\; (x+2)(x+1)(2x-3)",
        "c = 5,\\; (x+2)(x-1)(2x+3)",
        "c = -5,\\; (x+2)(x-1)(2x+3)",
        "c = -1,\\; (x+2)(2x^2-x-3)"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "\\begin{gathered}\\text{H.C.F.}=p(x)\\\\\\text{L.C.M.}=q(x)\\\\\\text{Sum}=x+1\\end{gathered}",
        "\\begin{gathered}\\text{H.C.F.}=q(x)\\\\\\text{L.C.M.}=p(x)\\\\\\text{Sum}=2x\\end{gathered}",
        "\\begin{gathered}\\text{H.C.F.}=q(x)\\\\\\text{L.C.M.}=p(x)\\\\\\text{Sum}=2x+2\\end{gathered}",
        "\\begin{gathered}\\text{H.C.F.}=x+2\\\\\\text{L.C.M.}=p(x)\\\\\\text{Sum}=x-1\\end{gathered}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "p1s3-q11",
     "type": "long",
     "topic": "p1s3",
     "unit": 13,
     "subtopic": "basic-properties-of-circles",
     "difficulty": 3,
     "code": "P1S3-Q11",
     "source": "上學期考試模擬卷三（卷一長題）· 第 11 題",
     "stem": {
      "text": "In the figure, $ABCD$ is a cyclic quadrilateral whose diagonals $AC$ and $BD$ intersect at $E$. It is given that $\\widehat{AB} : \\widehat{BC} : \\widehat{CD} : \\widehat{DA} = 2 : 3 : 4 : 6$.",
      "en": "In the figure, $ABCD$ is a cyclic quadrilateral whose diagonals $AC$ and $BD$ intersect at $E$. It is given that $\\widehat{AB} : \\widehat{BC} : \\widehat{CD} : \\widehat{DA} = 2 : 3 : 4 : 6$.",
      "zh": "圖中，$ABCD$ 是一個圓內接四邊形，其對角線 $AC$ 及 $BD$ 相交於 $E$。已知 $\\widehat{AB} : \\widehat{BC} : \\widehat{CD} : \\widehat{DA} = 2 : 3 : 4 : 6$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 4,
       "text": "Find $\\angle ADC$ and $\\angle BCD$.",
       "en": "Find $\\angle ADC$ and $\\angle BCD$.",
       "zh": "求 $\\angle ADC$ 及 $\\angle BCD$。"
      },
      {
       "label": "(b)",
       "marks": 4,
       "text": "Find $\\angle AEB$.",
       "en": "Find $\\angle AEB$.",
       "zh": "求 $\\angle AEB$。"
      }
     ],
     "marks": 8,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 用弧比與圓周角求 ∠ADC 及 ∠BCD",
         "en": "Step 1 · (a) Convert arc ratios to inscribed angles"
        },
        "math": "2+3+4+6=15\n360^\\circ/15=24^\\circ\n24^\\circ/2=12^\\circ\n\\angle ADC=(2+3)(12^\\circ)=60^\\circ\n\\angle BCD=(2+6)(12^\\circ)=96^\\circ",
        "zh": "由弧比知全圓有十五份，每份對圓心角 $24^\\circ$，同弧圓周角為一半，即 $12^\\circ$。選不經角頂點的弧，$\\angle ADC$ 對弧 ABC 共五份，$\\angle BCD$ 對弧 BAD 共八份。",
        "en": "The arc ratio gives fifteen units. Each subtends $24^\\circ$ at the centre and half that, $12^\\circ$, at the circumference. Exclude the vertex from the arc. Angle ADC uses five units on ABC and angle BCD uses eight on BAD.",
        "marking": "(2M+2A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 在 △ABE 中求 ∠AEB",
         "en": "Step 2 · (b) Find ∠AEB in △ABE"
        },
        "math": "\\angle BAE=\\angle BAC=3(12^\\circ)=36^\\circ\n\\angle ABE=\\angle ABD=6(12^\\circ)=72^\\circ\n\\angle AEB=180^\\circ-36^\\circ-72^\\circ\n=72^\\circ",
        "zh": "E 在圓內，改看 $\\triangle ABE$。E 在 AC 上，故 A 處的角對弧 BC。E 也在 BD 上，故 B 處的角對弧 DA。求出這兩角後，用三角形內角和求餘角。",
        "en": "E is inside the circle, so use $\\triangle ABE$. Since E lies on AC and BD, the angles at A and B subtend arcs BC and DA respectively. Subtract both angles from the triangle angle sum.",
        "marking": "(3M+1A)"
       }
      ],
      "traps": [
       {
        "label": "用 360° 而忘記除以 2 算圓周角",
        "labelEn": "Using 360° instead of 180° for inscribed angles",
        "zh": "全圓圓心角總和是 $360^\\circ$，對應的圓周角總和是一半即 $180^\\circ$，不要把 $\\angle ADC$ 算成 $120^\\circ$。",
        "en": "Inscribed angles are HALF the central angles: multiply arc fraction by $180^\\circ$, not $360^\\circ$."
       },
       {
        "label": "把 ∠AEB 當作對弧 AB 的圓周角",
        "labelEn": "Treating ∠AEB as an inscribed angle",
        "zh": "直接算 $2(12^\\circ)=24^\\circ$ 會把 E 當成圓周上的點。E 在圓內，應先找三角形另外兩角。",
        "en": "The calculation $2(12^\\circ)=24^\\circ$ treats E as a point on the circle. E is inside, so find the other two triangle angles first."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "快速驗算",
         "en": "Quick check"
        },
        "zh": "在 $\\triangle BCE$，外角 $\\angle AEB$ 等於 $\\angle EBC+\\angle BCE=48^\\circ+24^\\circ=72^\\circ$。",
        "en": "In $\\triangle BCE$, the exterior angle $\\angle AEB$ equals $\\angle EBC+\\angle BCE=48^\\circ+24^\\circ=72^\\circ$."
       }
      ],
      "tip": {
       "zh": "弧比先求每份的圓周角，遇到圓內交點便轉看三角形。",
       "en": "Find the angle at the circumference per arc unit, then use a triangle for an interior intersection."
      },
      "anim": {
       "points": {
        "O": {
         "centre": true,
         "hidden": true
        },
        "A": {
         "at": 156.367652
        },
        "B": {
         "at": 204.367652
        },
        "C": {
         "at": 276.367652
        },
        "D": {
         "at": 12.367652
        },
        "E": {
         "at": 210.367652,
         "r": 0.502754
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
         "B",
         "D"
        ]
       ],
       "intro": {
        "zh": "圓內接四邊形 $ABCD$ 對角線交於 $E$，弧比 $\\widehat{AB}:\\widehat{BC}:\\widehat{CD}:\\widehat{DA} = 2:3:4:6$。求 $\\angle ADC$、$\\angle BCD$ 及 $\\angle AEB$。",
        "en": "Diagonals of cyclic quad $ABCD$ meet at $E$ with $\\widehat{AB}:\\widehat{BC}:\\widehat{CD}:\\widehat{DA}=2:3:4:6$. Find $\\angle ADC$, $\\angle BCD$ and $\\angle AEB$."
       },
       "givens": {
        "circleArcs": [
         [
          "A",
          "B",
          "C",
          "accent"
         ]
        ]
       },
       "goal": [
        [
         "E",
         "A",
         "B",
         "?",
         "goal",
         24
        ]
       ],
       "steps": [
        {
         "zh": "把全圓分成十五份，每份的圓周角是相應圓心角的一半。兩角分別對弧 ABC 和 BAD。",
         "en": "Divide the circle into fifteen units and halve the central angle per unit. The angles subtend arcs ABC and BAD.",
         "mathLines": [
          "360^\\circ/15=24^\\circ,\\quad24^\\circ/2=12^\\circ",
          "\\angle ADC=5(12^\\circ)=60^\\circ",
          "\\angle BCD=8(12^\\circ)=96^\\circ"
         ],
         "ref": "(arcs prop. to ∠s at circumference)",
         "arcs": [
          [
           "D",
           "A",
           "C",
           "60°",
           "claim",
           24
          ],
          [
           "C",
           "B",
           "D",
           "96°",
           "claim",
           24
          ]
         ]
        },
        {
         "zh": "E 在圓內，改看三角形 ABE。由 E 在 AC 和 BD 上，用弧 BC 和 DA 求兩角。",
         "en": "E is inside the circle. In triangle ABE, E lies on AC and BD, so use arcs BC and DA to find the other two angles.",
         "mathLines": [
          "\\angle BAE=\\angle BAC=36^\\circ",
          "\\angle ABE=\\angle ABD=72^\\circ",
          "\\angle AEB=180^\\circ-36^\\circ-72^\\circ=72^\\circ"
         ],
         "ref": "(arcs prop. to ∠s at circumference; ∠ sum of △)",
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
           "36°",
           "accent",
           26
          ],
          [
           "B",
           "A",
           "D",
           "72°",
           "accent",
           22
          ],
          [
           "E",
           "A",
           "B",
           "72°",
           "claim",
           24
          ]
         ],
         "final": true,
         "answer": "(a) ∠ADC = 60°, ∠BCD = 96°   (b) ∠AEB = 72°"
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
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "\\angle ADC = 60^\\circ,\\; \\angle BCD = 96^\\circ",
        "\\angle ADC = 120^\\circ,\\; \\angle BCD = 96^\\circ",
        "\\angle ADC = 72^\\circ,\\; \\angle BCD = 84^\\circ",
        "\\angle ADC = 60^\\circ,\\; \\angle BCD = 108^\\circ"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "48^\\circ",
        "72^\\circ",
        "60^\\circ",
        "108^\\circ"
       ],
       "answer": "B"
      }
     ],
     "figures": [
      {
       "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"130.0\" r=\"82.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"55.1\" y1=\"96.6\" x2=\"55.1\" y2=\"163.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"55.1\" y1=\"163.4\" x2=\"138.6\" y2=\"211.6\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"138.6\" y1=\"211.6\" x2=\"210.2\" y2=\"113.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"210.2\" y1=\"113.0\" x2=\"55.1\" y2=\"96.6\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"55.1\" y1=\"96.6\" x2=\"138.6\" y2=\"211.6\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"55.1\" y1=\"163.4\" x2=\"210.2\" y2=\"113.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><circle cx=\"55.1\" cy=\"96.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"42.1\" y=\"92.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"55.1\" cy=\"163.4\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"43.1\" y=\"171.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"138.6\" cy=\"211.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"140.6\" y=\"225.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"210.2\" cy=\"113.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"223.2\" y=\"111.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"94.3\" cy=\"150.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"81.3\" y=\"154.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text></svg>",
       "before": true,
       "step": 1,
       "caption": {
        "zh": "圓內接四邊形 $ABCD$ 對角線相交於 $E$ 示意圖。",
        "en": "Diagram of cyclic quadrilateral $ABCD$ with diagonals intersecting at $E$."
       }
      }
     ]
    },
    {
     "id": "p1s3-q12",
     "type": "long",
     "topic": "p1s3",
     "unit": 18,
     "subtopic": "combinations-and-probability",
     "difficulty": 3,
     "code": "P1S3-Q12",
     "source": "上學期考試模擬卷三（卷一長題）· 第 12 題",
     "stem": {
      "text": "A school choir has $5$ sopranos, $4$ altos and $3$ tenors. A quartet of $4$ singers is randomly selected from the choir.",
      "en": "A school choir has $5$ sopranos, $4$ altos and $3$ tenors. A quartet of $4$ singers is randomly selected from the choir.",
      "zh": "學校合唱團共有 $5$ 名女高音、$4$ 名女低音及 $3$ 名男高音。現從合唱團中隨機選出 $4$ 人組成四重唱小組。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 2,
       "text": "Find the number of different quartets that can be formed.",
       "en": "Find the number of different quartets that can be formed.",
       "zh": "求可組成的不同四重唱小組數目。"
      },
      {
       "label": "(b)",
       "marks": 3,
       "text": "Find the probability that all $4$ singers selected are from the same voice part.",
       "en": "Find the probability that all $4$ singers selected are from the same voice part.",
       "zh": "求選出的 $4$ 名團員均屬同一聲部的概率。"
      },
      {
       "label": "(c)",
       "marks": 3,
       "text": "Find the probability that at least $1$ singer is selected from each of the three voice parts.",
       "en": "Find the probability that at least $1$ singer is selected from each of the three voice parts.",
       "zh": "求三個聲部皆至少各選出 $1$ 名團員的概率。"
      }
     ],
     "marks": 8,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 計算總組合數",
         "en": "Step 1 · (a) Total number of quartets"
        },
        "math": "C^{12}_4 = 495",
        "zh": "共 $5 + 4 + 3 = 12$ 名團員，任選 $4$ 人共有 $C^{12}_4 = 495$ 個不同組合。",
        "en": "Selecting $4$ singers from $5+4+3=12$ gives $C^{12}_4 = 495$ quartets.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 計算全屬同一聲部的概率",
         "en": "Step 2 · (b) All 4 from the same voice part"
        },
        "math": "P = \\frac{C^5_4 + C^4_4}{495} = \\frac{5 + 1}{495} = \\frac{2}{165}",
        "zh": "男高音只有 $3$ 人無法湊夠 $4$ 人，故只可能是全女高音（$C^5_4=5$）或全女低音（$C^4_4=1$），共 $6$ 種，概率為 $\\frac{6}{495} = \\frac{2}{165}$。",
        "en": "Only sopranos ($C^5_4=5$) and altos ($C^4_4=1$) have at least $4$ singers, so $P = \\frac{6}{495} = \\frac{2}{165}$.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (c) 計算三聲部各至少 1 人的概率",
         "en": "Step 3 · (c) At least 1 singer from each voice part"
        },
        "math": "C^5_2 C^4_1 C^3_1 = 120\nC^5_1 C^4_2 C^3_1 = 90\nC^5_1 C^4_1 C^3_2 = 60\nP = \\frac{120 + 90 + 60}{495} = \\frac{270}{495} = \\frac{6}{11}",
        "zh": "四人中三個聲部都要有人，所以只有 $2,1,1$ 的分配。按女高音、女低音、男高音哪一組佔兩人分類。三類互斥，組數相加後除以 $495$。",
        "en": "Four singers covering three parts force a $2,1,1$ split. Group by the doubled part, soprano, alto or tenor. Add the three disjoint counts and divide by $495$.",
        "marking": "(2M+1A)"
       }
      ],
      "traps": [
       {
        "label": "(c) 誤用 C(5,1)×C(4,1)×C(3,1)×C(9,1)",
        "labelEn": "Overcounting via C(5,1)C(4,1)C(3,1)C(9,1)",
        "zh": "先從三組各抽 $1$ 人再任抽第 $4$ 人，會將「$(2,1,1)$」組內兩人順序重複計算 $2$ 倍（會得出 $540 > 495$），必須按人數分配分三類列寫。",
        "en": "Picking $1$ from each then $1$ from the rest double-counts the repeated part ($540 > 495$!); split into $(2,1,1)$ cases."
       },
       {
        "label": "(b) 忘記男高音不足 4 人而多算其他項",
        "labelEn": "Trying to pick 4 tenors out of 3",
        "zh": "男高音只有 $3$ 名，不可能選出 $4$ 名。",
        "en": "With only $3$ tenors, no $4$-tenor quartet exists."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "快速驗算",
         "en": "Quick check"
        },
        "zh": "每聲部先挑一人，再從餘下九人選一人，得 $5(4)(3)(9)=540$。同聲部的兩人誰先選都一樣，每隊計了兩次，故 $540/2=270$。",
        "en": "Pick one per part and then one of the nine remaining singers, giving $5(4)(3)(9)=540$. Either singer from the doubled part could be first, so halve the count to get $270$."
       }
      ],
      "tip": {
       "zh": "三類各至少取一人而共選四人時，按哪一類佔兩席分成三種互斥情況。",
       "en": "When four places must cover three groups, split into three disjoint cases according to which group takes two places."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "495",
        "11880",
        "330",
        "792"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "\\frac{1}{99}",
        "\\frac{2}{165}",
        "\\frac{1}{165}",
        "\\frac{4}{165}"
       ],
       "answer": "B"
      },
      {
       "part": "(c)",
       "options": [
        "\\frac{12}{11}",
        "\\frac{5}{11}",
        "\\frac{6}{11}",
        "\\frac{4}{9}"
       ],
       "answer": "C"
      }
     ]
    }
   ],
   "pages": []
  },
  {
   "id": "p1s3-3",
   "title": {
    "zh": "乙部 · 第 13 至 15 題（30 分）",
    "en": "Section B · Questions 13–15 (30 marks)"
   },
   "cards": [],
   "long": [
    {
     "id": "p1s3-q13",
     "type": "long",
     "topic": "p1s3",
     "unit": 11,
     "subtopic": "quadratic-inequalities",
     "difficulty": 4,
     "code": "P1S3-Q13",
     "source": "上學期考試模擬卷三（卷一長題）· 第 13 題",
     "stem": {
      "text": "Consider the two curves $C_1: y = 2x^2 - 9x - 3$ and $C_2: y = x^2 - 3x + 4$. [Hint: For a given value of $x$, a curve $y = f(x)$ lies above (or on) another curve $y = g(x)$ when $f(x) > g(x)$ (or $f(x) \\ge g(x)$), and lies below it when $f(x) < g(x)$.]",
      "en": "Consider the two curves $C_1: y = 2x^2 - 9x - 3$ and $C_2: y = x^2 - 3x + 4$. [Hint: For a given value of $x$, a curve $y = f(x)$ lies above (or on) another curve $y = g(x)$ when $f(x) > g(x)$ (or $f(x) \\ge g(x)$), and lies below it when $f(x) < g(x)$.]",
      "zh": "考慮兩條曲線 $C_1: y = 2x^2 - 9x - 3$ 及 $C_2: y = x^2 - 3x + 4$。［提示：對於同一個 $x$ 值，若曲線 $y = f(x)$ 位於另一曲線 $y = g(x)$ 之上（或相交），則 $f(x) > g(x)$（或 $f(x) \\ge g(x)$）；若位於其下，則 $f(x) < g(x)$。］"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 3,
       "text": "Find the range of values of $x$ such that $C_1$ lies below $C_2$.",
       "en": "Find the range of values of $x$ such that $C_1$ lies below $C_2$.",
       "zh": "求 $x$ 值的範圍，使得 $C_1$ 位於 $C_2$ 之下。"
      },
      {
       "label": "(b)",
       "marks": 4,
       "text": "Hence, find the range of values of $x$ such that $C_1$ lies below $C_2$ and $C_2$ lies on or above the straight line $y = 2x - 2$.",
       "en": "Hence, find the range of values of $x$ such that $C_1$ lies below $C_2$ and $C_2$ lies on or above the straight line $y = 2x - 2$.",
       "zh": "由此，求 $x$ 值的範圍，使得 $C_1$ 位於 $C_2$ 之下且 $C_2$ 位於直線 $y = 2x - 2$ 之上或與該直線相交。"
      }
     ],
     "marks": 7,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 按曲線上下位置把文字轉成不等式",
         "en": "Step 1 · (a) Translate 'C1 lies below C2' into an inequality"
        },
        "math": "y_{C_1} < y_{C_2}\n2x^2 - 9x - 3 < x^2 - 3x + 4",
        "zh": "同一 $x$ 值下，$C_1$ 在 $C_2$ 之下代表 $C_1$ 的 $y$ 值較小，故列出 $2x^2 - 9x - 3 < x^2 - 3x + 4$。",
        "en": "For a given $x$, $C_1$ lying below $C_2$ means its $y$-value is smaller: $2x^2 - 9x - 3 < x^2 - 3x + 4$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 移項並解二次不等式",
         "en": "Step 2 · (a) Rearrange and solve the quadratic inequality"
        },
        "math": "x^2 - 6x - 7 < 0\n(x - 7)(x + 1) < 0 \\Rightarrow -1 < x < 7",
        "zh": "把右式全體移到左邊得 $x^2 - 6x - 7 < 0$，因式分解得 $(x-7)(x+1) < 0$，解在兩根之間，即 $-1 < x < 7$。",
        "en": "Moving all terms to the left gives $(x-7)(x+1) < 0$, so $-1 < x < 7$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 列寫並解 C2 >= 2x - 2",
         "en": "Step 3 · (b) Translate 'C2 lies on or above y = 2x - 2' and solve"
        },
        "math": "x^2 - 3x + 4 \\ge 2x - 2\nx^2 - 5x + 6 \\ge 0\n(x - 2)(x - 3) \\ge 0 \\Rightarrow x \\le 2 \\text{ or } x \\ge 3",
        "zh": "「在直線上或之上」容許相等。移項時把整個 $2x-2$ 放入括號才相減。$C_2$ 在直線之上或相交代表 $C_2$ 的 $y$ 值大於或等於直線上對應的 $y$ 值，列得 $x^2 - 3x + 4 \\ge 2x - 2$，分解 $(x-2)(x-3) \\ge 0$ 得 $x \\le 2$ 或 $x \\ge 3$。",
        "en": "On or above includes equality. Subtract the entire expression $2x-2$ in brackets. $C_2$ lying on or above $y = 2x - 2$ means $x^2 - 3x + 4 \\ge 2x - 2$, giving $(x-2)(x-3) \\ge 0$ ($x \\le 2$ or $x \\ge 3$).",
        "marking": "(2M)"
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 在數線上與 (a) 結果取交集",
         "en": "Step 4 · (b) Intersect both ranges on the number line"
        },
        "math": "-1 < x < 7 \\text{ and } (x \\le 2 \\text{ or } x \\ge 3)\n\\therefore -1 < x \\le 2 \\text{ or } 3 \\le x < 7",
        "zh": "兩個條件必須同時成立，在數線上將 $-1 < x < 7$ 與「$x \\le 2$ 或 $x \\ge 3$」取交集，得 $-1 < x \\le 2$ 或 $3 \\le x < 7$。",
        "en": "Intersecting $-1 < x < 7$ with ($x \\le 2$ or $x \\ge 3$) gives $-1 < x \\le 2$ or $3 \\le x < 7$.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "忘記把 $2x - 2$ 全體移項變號而錯算 $x^2 - 5x + 2 \\ge 0$",
        "labelEn": "Sign error moving -2 to the left side",
        "zh": "把 $2x - 2$ 移到左邊是 $-2x + 2$，常數項為 $4 + 2 = +6$，才可漂亮分解為 $(x-2)(x-3)$。",
        "en": "Moving $2x - 2$ to the left flips both signs: $+4 - (-2) = +6$, giving $(x-2)(x-3) \\ge 0$."
       },
       {
        "label": "把最終交集兩個半開區間漏寫等號或邊界寫成閉區間",
        "labelEn": "Mixing up open and closed endpoints",
        "zh": "$-1$ 及 $7$ 來自嚴格不等式 $C_1 < C_2$（開區間）；$2$ 及 $3$ 來自 $C_2 \\ge 2x-2$（閉端點）。",
        "en": "$-1$ and $7$ are strict ($<$), whereas $2$ and $3$ allow equality ($\\ge$)."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "快速驗算",
         "en": "Quick check"
        },
        "zh": "試 $x=0$ 時 $y_1=-3,y_2=4$，兩條件均成立。試 $x=2.5$ 時 $y_2=2.75<3$，正好落在兩段解之間的空隙。",
        "en": "At $x=0$, $y_1=-3,y_2=4$ pass both tests. At $x=2.5$, $y_2=2.75<3$ fails, confirming the gap between the two intervals."
       }
      ],
      "tip": {
       "zh": "比較兩條曲線時先在同一個 $x$ 比較兩個 $y$ 值，再用對齊的數線找出同時符合各條件的範圍。",
       "en": "Compare the two $y$ values at the same $x$, then line up the number lines to find where all conditions hold."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "-1 < x < 7",
        "-7 < x < 1",
        "x < -1 \\text{ or } x > 7",
        "-1 \\le x \\le 7"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "2 \\le x \\le 3",
        "-1 < x < 2 \\text{ or } 3 < x < 7",
        "-1 < x \\le 2 \\text{ or } 3 \\le x < 7",
        "-1 \\le x \\le 2 \\text{ or } 3 \\le x \\le 7"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "p1s3-q14",
     "type": "long",
     "topic": "p1s3",
     "unit": 17,
     "subtopic": "conditional-and-compound-probability",
     "difficulty": 4,
     "code": "P1S3-Q14",
     "source": "上學期考試模擬卷三（卷一長題）· 第 14 題",
     "stem": {
      "text": "The weights (correct to the nearest ten grams) of $16$ parcels at a courier centre are listed below: $320, 410, 480, 550$, $620, 690, 740, 810$, $880, 950, 1060, 1180$, $1290, 1420, 1580, 1750$. Two parcels are randomly selected from the $16$ parcels.",
      "en": "The weights (correct to the nearest ten grams) of $16$ parcels at a courier centre are listed below: $320, 410, 480, 550$, $620, 690, 740, 810$, $880, 950, 1060, 1180$, $1290, 1420, 1580, 1750$. Two parcels are randomly selected from the $16$ parcels.",
      "zh": "以下記錄了一個速遞中心內 $16$ 件包裹的重量（準確至十克）：$320, 410, 480, 550$, $620, 690, 740, 810$, $880, 950, 1060, 1180$, $1290, 1420, 1580, 1750$。現從該 $16$ 件包裹中隨機選出 $2$ 件。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 3,
       "text": "Find the probability that at least one of the two lightest parcels is selected.",
       "en": "Find the probability that at least one of the two lightest parcels is selected.",
       "zh": "求至少選出最輕的兩件包裹中其中一件的概率。"
      },
      {
       "label": "(b)(i)",
       "marks": 2,
       "text": "If a parcel weighs more than $1000\\text{ g}$, the probability that the parcel has priority insurance is $\\frac{3}{5}$. Otherwise, the probability that the parcel has priority insurance is $\\frac{1}{4}$. Given the weights of the parcels, assume that their insurance decisions are independent. One of the selected parcels is heavier than $1000\\text{ g}$ and the other is not heavier than $1000\\text{ g}$. Find the probability that both of them have priority insurance.",
       "en": "If a parcel weighs more than $1000\\text{ g}$, the probability that the parcel has priority insurance is $\\frac{3}{5}$. Otherwise, the probability that the parcel has priority insurance is $\\frac{1}{4}$. Given the weights of the parcels, assume that their insurance decisions are independent. One of the selected parcels is heavier than $1000\\text{ g}$ and the other is not heavier than $1000\\text{ g}$. Find the probability that both of them have priority insurance.",
       "zh": "若一件包裹的重量高於 $1000\\text{ g}$，其購買優先保險的概率為 $\\frac{3}{5}$；否則其購買優先保險的概率為 $\\frac{1}{4}$。假設在已知各包裹重量的情況下，各包裹是否投保互相獨立。若選出的兩件包裹中一件高於 $1000\\text{ g}$ 而另一件不高於 $1000\\text{ g}$，求兩件均購買優先保險的概率。"
      },
      {
       "label": "(b)(ii)",
       "marks": 2,
       "text": "Find the probability that neither of the selected parcels is heavier than $1000\\text{ g}$ and both of them have priority insurance.",
       "en": "Find the probability that neither of the selected parcels is heavier than $1000\\text{ g}$ and both of them have priority insurance.",
       "zh": "求選出的兩件包裹均不高於 $1000\\text{ g}$ 且兩件均購買優先保險的概率。"
      },
      {
       "label": "(b)(iii)",
       "marks": 4,
       "text": "Is the probability that both selected parcels have priority insurance greater than the probability that neither of them has priority insurance? Explain your answer.",
       "en": "Is the probability that both selected parcels have priority insurance greater than the probability that neither of them has priority insurance? Explain your answer.",
       "zh": "選出的兩件包裹均購買優先保險的概率是否大於兩件均不購買優先保險的概率？試解釋你的答案。"
      }
     ],
     "marks": 11,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 用互補事件求至少選中兩件最輕之一",
         "en": "Step 1 · (a) Complement for at least one of the two lightest"
        },
        "math": "P = 1 - \\frac{C^{14}_2}{C^{16}_2} = 1 - \\frac{91}{120} = \\frac{29}{120}",
        "zh": "兩件都不在最輕那兩件（$320\\text{ g}, 410\\text{ g}$）之中即從餘下 $14$ 件選 $2$ 件，用 $1$ 減去得 $\\frac{29}{120}$。",
        "en": "Subtract the probability of choosing both from the remaining $14$ parcels: $1 - \\frac{91}{120} = \\frac{29}{120}$.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b)(i) 一重一輕皆投保",
         "en": "Step 2 · (b)(i) Mixed pair, both insured"
        },
        "math": "P = \\frac{3}{5} \\times \\frac{1}{4} = \\frac{3}{20}",
        "zh": "由題設，已知重量後，兩件包裹是否投保互相獨立。已知一重一輕，毋須再乘抽中這個組合的概率。兩者均投保才合格，所以把兩個投保概率相乘。",
        "en": "The question states that the insurance decisions are independent given the weights. One heavy and one lighter parcel are already specified, so no selection factor is needed. Multiply their insurance probabilities for both to be insured.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b)(ii) 兩件均 ≤ 1000 g 且皆投保",
         "en": "Step 3 · (b)(ii) Both <= 1000 g and both insured"
        },
        "math": "P = \\frac{C^{10}_2}{C^{16}_2} \\times \\left(\\frac{1}{4}\\right)^2\n= \\frac{3}{8} \\times \\frac{1}{16} = \\frac{3}{128}",
        "zh": "這次沒有預先指定重量組合，須先計抽到兩件輕件的概率。$16$ 件中有 $10$ 件不高於 $1000\\text{ g}$，抽中兩件皆輕的概率為 $\\frac{45}{120} = \\frac{3}{8}$，再乘 $\\left(\\frac{1}{4}\\right)^2$ 得 $\\frac{3}{128}$。",
        "en": "Now the weights are unspecified. First find the probability of choosing two lighter parcels. There are $10$ parcels $\\le 1000\\text{ g}$; multiplying $\\frac{C^{10}_2}{C^{16}_2} = \\frac{3}{8}$ by $(\\frac{1}{4})^2$ gives $\\frac{3}{128}$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 4 步 · (b)(iii) 全概率分別計算「均投保」與「均不投保」",
         "en": "Step 4 · (b)(iii) Compare P(both insured) vs P(neither insured)"
        },
        "math": "P(HH)=15/120=1/8\nP(HL)=6(10)/120=1/2\nP(LL)=45/120=3/8\nP(\\text{both})=\\frac18(\\frac35)^2+\\frac12(\\frac3{20})\n+\\frac3{128}=\\frac{459}{3200}\nP(\\text{neither})=\\frac18(\\frac25)^2+\\frac12(\\frac3{10})\n+\\frac38(\\frac34)^2=\\frac{1219}{3200}",
        "zh": "按兩重、一重一輕、兩輕分組，分別有 $15,60,45$ 對。各組的選取概率乘該組兩件均投保的概率，再相加。求均不投保時改用 $2/5$ 和 $3/4$。由 $459<1219$，答案為否。",
        "en": "The heavy-heavy, mixed and light-light groups contain $15,60,45$ pairs. Weight the probability of both insured by each group probability and add. For neither, use $2/5$ and $3/4$ instead. Since $459<1219$, the answer is no.",
        "marking": "(3M+1A)"
       }
      ],
      "traps": [
       {
        "label": "數錯高於 1000 g 的件數",
        "labelEn": "Miscounting parcels > 1000 g",
        "zh": "高於 $1000\\text{ g}$ 有 $6$ 件（$1060$ 至 $1750$），不高於 $1000\\text{ g}$ 有 $10$ 件（$320$ 至 $950$），共 $16$ 件。",
        "en": "Count carefully: $6$ parcels exceed $1000\\text{ g}$ ($1060$–$1750$) and $10$ parcels are $\\le 1000\\text{ g}$."
       },
       {
        "label": "誤以為「均投保」與「均不投保」加起來等於 1",
        "labelEn": "Assuming P(both) + P(neither) = 1",
        "zh": "還有「恰好一件投保」的情況存在！不可只算 $1 - P(\\text{both})$ 當作 $P(\\text{neither})$。",
        "en": "There is also the 'exactly one insured' case, so $P(\\text{neither}) \\ne 1 - P(\\text{both})$!"
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "快速驗算",
         "en": "Quick check"
        },
        "zh": "先核對權重 $1/8+1/2+3/8=1$。兩件投保與兩件不投保的概率和是 $1678/3200$，餘下 $1522/3200$ 是恰一件投保。",
        "en": "Check the weights $1/8+1/2+3/8=1$. Both and neither total $1678/3200$, leaving $1522/3200$ for exactly one insured."
       }
      ],
      "tip": {
       "zh": "先分清重量組別是已知還是待抽，再按組別計算，並保留「恰一件投保」這個可能。",
       "en": "Distinguish given groups from random groups before weighting cases, and allow for exactly one insured parcel."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "\\frac{29}{120}",
        "\\frac{91}{120}",
        "\\frac{1}{8}",
        "\\frac{7}{30}"
       ],
       "answer": "A"
      },
      {
       "part": "(b)(i)",
       "options": [
        "\\frac{3}{10}",
        "\\frac{3}{20}",
        "\\frac{7}{20}",
        "\\frac{1}{5}"
       ],
       "answer": "B"
      },
      {
       "part": "(b)(ii)",
       "options": [
        "\\frac{3}{64}",
        "\\frac{9}{128}",
        "\\frac{3}{128}",
        "\\frac{27}{128}"
       ],
       "answer": "C"
      },
      {
       "part": "(b)(iii)",
       "options": [
        "\\text{Yes } (\\frac{1219}{3200} > \\frac{459}{3200})",
        "\\text{No } (\\frac{459}{3200} < \\frac{1219}{3200})",
        "\\text{No } (\\frac{459}{3200} < \\frac{2741}{3200})",
        "\\text{Yes } (\\frac{641}{3200} > \\frac{459}{3200})"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "p1s3-q15",
     "type": "long",
     "topic": "p1s3",
     "unit": 13,
     "subtopic": "circles-and-tangents-proof",
     "difficulty": 5,
     "code": "P1S3-Q15",
     "source": "上學期考試模擬卷三（卷一長題）· 第 15 題",
     "stem": {
      "text": "In the figure, $A$ and $B$ are the centres of two circles touching externally at $P$, and $QAPBU$ is a straight line. $Q$ and $U$ lie on the circles with centres $A$ and $B$ respectively. $ST$ is the common tangent to the circles at $S$ and $T$ respectively. The common tangent at $P$ meets $ST$ at $M$.",
      "en": "In the figure, $A$ and $B$ are the centres of two circles touching externally at $P$, and $QAPBU$ is a straight line. $Q$ and $U$ lie on the circles with centres $A$ and $B$ respectively. $ST$ is the common tangent to the circles at $S$ and $T$ respectively. The common tangent at $P$ meets $ST$ at $M$.",
      "zh": "圖中，$A$ 及 $B$ 分別為兩個外切於 $P$ 的圓的圓心，且 $QAPBU$ 是一條直線。$Q$ 及 $U$ 分別在以 $A$ 及 $B$ 為圓心的圓上。$ST$ 分別於 $S$ 及 $T$ 切兩圓。兩圓於 $P$ 的公切線與 $ST$ 相交於 $M$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 3,
       "text": "Show that $\\triangle QSP \\sim \\triangle SPT$.",
       "en": "Show that $\\triangle QSP \\sim \\triangle SPT$.",
       "zh": "證明 $\\triangle QSP \\sim \\triangle SPT$。"
      },
      {
       "label": "(b)",
       "marks": 3,
       "text": "Show that $A, S, M$ and $P$ are concyclic.",
       "en": "Show that $A, S, M$ and $P$ are concyclic.",
       "zh": "證明 $A$、$S$、$M$ 及 $P$ 共圓。"
      },
      {
       "label": "(c)",
       "marks": 6,
       "text": "If $AP = 9\\text{ cm}$ and $BP = 16\\text{ cm}$, find (i) $ST$, (ii) $PS$.",
       "en": "If $AP = 9\\text{ cm}$ and $BP = 16\\text{ cm}$, find (i) $ST$, (ii) $PS$.",
       "zh": "若 $AP = 9\\text{ cm}$ 及 $BP = 16\\text{ cm}$，求 (i) $ST$，(ii) $PS$。"
      }
     ],
     "marks": 12,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 用等切線證明 ∠SPT = 90° 及角相等",
         "en": "Step 1 · (a) Prove △QSP ~ △SPT via tangent properties"
        },
        "math": "MS=MP=MT,\\quad S,M,T\\text{ collinear}\n\\angle SPT=\\angle QSP=90^\\circ\n\\angle QPS=90^\\circ-\\angle MPS\n=\\angle MPT=\\angle MTP=\\angle STP\n\\triangle QSP\\sim\\triangle SPT\\quad(\\text{AA})",
        "zh": "由同一外點引出的切線等長，$MS=MP=MT$。故 M 是通過 S、P、T 的圓的圓心，ST 是直徑。由半圓圓周角，$\\angle SPT$ 和直徑 QP 所對的 $\\angle QSP$ 均為直角。因 $MP\\perp PQ$，$\\angle QPS$ 和 $\\angle MPT$ 都等於 $90^\\circ-\\angle MPS$。由 $MP=MT$ 得等腰底角相等，而 M 在 ST 上，故 $\\angle MPT=\\angle STP$。",
        "en": "Equal tangents give $MS=MP=MT$. Thus M is the centre of the circle through S, P and T, with diameter ST. The semicircles on ST and QP give right angles at P and S respectively. Since $MP\\perp PQ$, both $\\angle QPS$ and $\\angle MPT$ equal $90^\\circ-\\angle MPS$. Equal base angles from $MP=MT$ and M on ST give $\\angle MPT=\\angle STP$.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 用對角互補證 A, S, M, P 共圓",
         "en": "Step 2 · (b) Prove A, S, M, P concyclic"
        },
        "math": "\\angle ASM = 90^\\circ,\\; \\angle APM = 90^\\circ\n\\angle ASM + \\angle APM = 180^\\circ",
        "zh": "由切線垂直半徑得 $\\angle ASM = 90^\\circ$ 及 $\\angle APM = 90^\\circ$，四邊形 $ASMP$ 對角之和為 $180^\\circ$，故 $A, S, M, P$ 共圓。",
        "en": "Since tangent $\\perp$ radius, $\\angle ASM = 90^\\circ$ and $\\angle APM = 90^\\circ$; opposite angles sum to $180^\\circ$, so $A, S, M, P$ are concyclic.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (c)(i) 過 A 作 BT 的垂線用畢氏定理求 ST",
         "en": "Step 3 · (c)(i) Drop perp from A to BT to find ST"
        },
        "math": "AB = 9 + 16 = 25\\text{ cm}\nST = \\sqrt{25^2 - (16 - 9)^2} = \\sqrt{625 - 49} = 24\\text{ cm}",
        "zh": "連心線 $AB = 9 + 16 = 25\\text{ cm}$，兩圓半徑差為 $16 - 9 = 7\\text{ cm}$。過 $A$ 作垂線至 $BT$ 構成矩形與直角三角形，由畢氏定理得 $ST = 24\\text{ cm}$。",
        "en": "Distance between centres $AB = 9 + 16 = 25\\text{ cm}$ and radii difference is $16 - 9 = 7\\text{ cm}$. Dropping a perpendicular from $A$ to $BT$ gives $ST = \\sqrt{25^2 - 7^2} = 24\\text{ cm}$.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 4 步 · (c)(ii) 利用直角 △AMP 面積求弦 PS",
         "en": "Step 4 · (c)(ii) Find PS via right triangle AMP"
        },
        "math": "MP=ST/2=12,\\quad AM=\\sqrt{9^2+12^2}=15\n\\frac12(9)(12)=\\frac12(15)(PH)\nPH=108/15=7.2\nPS=2PH=14.4\\text{ cm}",
        "zh": "設 H 為 AM 與 PS 的交點。因 $AP=AS$ 且 $MP=MS$，AM 垂直平分 PS。以 AM 為底，$\\triangle AMP$ 的高為 PH。用兩種底高計同一面積，求得 $PH=7.2$ cm。這只是半弦，故要乘二。",
        "en": "Let H be where AM meets PS. Since $AP=AS$ and $MP=MS$, AM perpendicularly bisects PS. With base AM, triangle AMP has height PH. Equating the two area expressions gives $PH=7.2$ cm. Double this half-chord.",
        "marking": "(2M+1A)"
       }
      ],
      "traps": [
       {
        "label": "忘記減半徑差而錯用 16 + 9 作兩股之一",
        "labelEn": "Confusing R - r with R + r in Pythagoras",
        "zh": "計算外公切線 $ST$ 時，直角三角形的斜邊是 $R+r = 25$，另一直角邊是半徑差 $R-r = 7$。",
        "en": "For the common external tangent, the hypotenuse is $R+r = 25$ and the leg is the radii difference $R-r = 7$."
       },
       {
        "label": "算錯 PS 只寫一半 7.2 cm",
        "labelEn": "Giving half-chord 7.2 cm instead of PS",
        "zh": "$\\frac{9\\times 12}{15} = 7.2\\text{ cm}$ 只是 $PS$ 的一半，最後記得乘 $2$ 得 $14.4\\text{ cm}$。",
        "en": "$\\frac{9\\times 12}{15} = 7.2\\text{ cm}$ is only half of $PS$; multiply by $2$ to get $PS = 14.4\\text{ cm}$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "快速驗算",
         "en": "Quick check"
        },
        "zh": "反算半弦為 $14.4/2=7.2$，核對 $15(7.2)=108=9(12)$。兩個乘積都是 $\\triangle AMP$ 面積的兩倍。",
        "en": "Halve the chord to get $14.4/2=7.2$. Check $15(7.2)=108=9(12)$. Both products equal twice the area of $\\triangle AMP$."
       }
      ],
      "tip": {
       "zh": "同一外點的切線先標等長，若三個切點到該點等距，便可找出另一個圓及其直徑。",
       "en": "Mark equal tangents from one point. Three equidistant contacts identify another circle, and opposite contacts give a diameter."
      },
      "anim": {
       "points": {
        "A": {
         "centre": true
        },
        "Q": {
         "at": 178.955359
        },
        "P": {
         "at": 358.955359
        },
        "B": {
         "at": 358.955359,
         "r": 2.777778
        },
        "U": {
         "at": 358.955359,
         "r": 4.555556
        },
        "S": {
         "at": 105.215564
        },
        "T": {
         "at": 35.771609,
         "r": 2.848001
        },
        "M": {
         "at": 52.085461,
         "r": 1.666667
        },
        "H": {
         "at": 52.085461,
         "r": 0.6,
         "hidden": true
        },
        "K": {
         "at": 15.215564,
         "r": 2.666667,
         "hidden": true
        }
       },
       "circles": [
        {
         "c": "B",
         "r": 1.7777777777777777
        }
       ],
       "segments": [
        [
         "Q",
         "U"
        ],
        [
         "S",
         "T"
        ],
        [
         "M",
         "P"
        ],
        [
         "A",
         "S"
        ],
        [
         "B",
         "T"
        ],
        [
         "Q",
         "S"
        ],
        [
         "P",
         "S"
        ],
        [
         "P",
         "T"
        ]
       ],
       "intro": {
        "zh": "兩圓外切於 $P$，$ST$ 及 $PM$ 為公切線。順次證明相似與共圓，並求 $ST$ 與 $PS$。",
        "en": "Two circles touch externally at $P$ with common tangents $ST$ and $PM$. Prove (a)–(b) and find $ST$ and $PS$."
       },
       "givens": {
        "arcs": [
         [
          "S",
          "A",
          "T",
          "90°",
          "claim",
          16
         ],
         [
          "T",
          "B",
          "S",
          "90°",
          "claim",
          16
         ],
         [
          "P",
          "A",
          "M",
          "90°",
          "claim",
          16
         ]
        ]
       },
       "goal": [
        [
         "P",
         "S",
         "T",
         "?",
         "goal",
         22
        ]
       ],
       "steps": [
        {
         "zh": "等切線使 M 到 S、P、T 等距，故 ST 是過三點的圓的直徑。再用兩個半圓直角及等腰三角形 MPT 的底角證明相似。",
         "en": "Equal tangents make M equidistant from S, P and T, so ST is a diameter of their circle. Use both semicircles and the equal base angles of MPT for similarity.",
         "mathLines": [
          "MS=MP=MT",
          "\\angle QSP=\\angle SPT=90^\\circ",
          "\\angle QPS=\\angle MPT=\\angle STP",
          "\\triangle QSP\\sim\\triangle SPT\\ \\text{(AA)}"
         ],
         "ref": "(tangent properties; ∠ in semi-circle; AA)",
         "polygons": [
          [
           "Q",
           "S",
           "P"
          ],
          [
           "S",
           "P",
           "T"
          ]
         ],
         "arcs": [
          [
           "S",
           "Q",
           "P",
           "90°",
           "claim",
           16
          ],
          [
           "P",
           "S",
           "T",
           "90°",
           "claim",
           16
          ]
         ]
        },
        {
         "zh": "A 到切點的半徑垂直切線。S 和 P 處的直角互補，故四點共圓。",
         "en": "The radii from A are perpendicular to the tangents. The opposite right angles at S and P prove concyclicity.",
         "mathLines": [
          "\\angle ASM + \\angle APM = 180^\\circ"
         ],
         "ref": "(tangent ⊥ radius; opp. ∠s supp.)",
         "polygons": [
          [
           "A",
           "S",
           "M",
           "P"
          ]
         ]
        },
        {
         "zh": "從 A 向 BT 作垂線。直角三角形的斜邊是半徑和，一股是半徑差，另一股與 ST 等長。",
         "en": "Drop a perpendicular from A to BT. The hypotenuse is the sum of the radii, one leg is their difference and the other equals ST.",
         "mathLines": [
          "ST = \\sqrt{25^2 - 7^2} = 24\\text{ cm}"
         ],
         "ref": "(Pyth. thm.)",
         "show": [
          "K"
         ],
         "lines": [
          [
           "A",
           "K",
           "accent"
          ]
         ],
         "segmentLabels": [
          {
           "between": [
            "S",
            "T"
           ],
           "text": "24 cm",
           "dx": 0.2,
           "dy": -12.0
          }
         ],
         "arcs": [
          [
           "K",
           "A",
           "B",
           "90°",
           "claim",
           16
          ]
         ]
        },
        {
         "zh": "AM 垂直平分 PS。取 AM 為底，三角形 AMP 的高 PH 只有半條弦，最後要乘二。",
         "en": "AM perpendicularly bisects PS. With base AM, the height PH of triangle AMP is half the chord, so double it.",
         "mathLines": [
          "MP=12,\\quad AM=15",
          "PH=9(12)/15=7.2",
          "PS=2PH=14.4\\text{ cm}"
         ],
         "ref": "(Pyth. thm.; area of △)",
         "show": [
          "H"
         ],
         "lines": [
          [
           "A",
           "M",
           "accent"
          ]
         ],
         "polygons": [
          [
           "A",
           "M",
           "P"
          ]
         ],
         "final": true,
         "answer": "(c)(i) ST = 24 cm   (ii) PS = 14.4 cm",
         "arcs": [
          [
           "H",
           "M",
           "P",
           "90°",
           "claim",
           16
          ]
         ]
        }
       ],
       "cx": 102.485,
       "cy": 200.937,
       "r": 60.485,
       "layout": "side-by-side",
       "hideSolvedGoals": true,
       "readable": true
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "\\begin{gathered}\\angle QSP=\\angle SPT=90^\\circ\\\\\\angle QPS=\\angle STP\\end{gathered}",
        "\\begin{gathered}\\angle QSP=\\angle SPT=90^\\circ\\\\\\angle QPS=\\angle PST\\end{gathered}",
        "\\begin{gathered}\\angle QSP=\\angle SPT=90^\\circ\\\\\\angle PQS=\\angle STP\\end{gathered}",
        "\\begin{gathered}\\angle QSP=\\angle SPT=90^\\circ\\\\\\angle PQS=\\angle SPT\\end{gathered}"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "\\angle ASM=\\angle APM=90^\\circ",
        "\\angle ASM=\\angle AMP=90^\\circ",
        "\\angle SAP=\\angle APM=90^\\circ",
        "\\angle SAP=\\angle AMP=90^\\circ"
       ],
       "answer": "A"
      },
      {
       "part": "(c)",
       "options": [
        "ST = 24\\text{ cm},\\; PS = 14.4\\text{ cm}",
        "ST = 24\\text{ cm},\\; PS = 7.2\\text{ cm}",
        "ST = 12\\text{ cm},\\; PS = 14.4\\text{ cm}",
        "ST = 25\\text{ cm},\\; PS = 15\\text{ cm}"
       ],
       "answer": "A"
      }
     ],
     "figures": [
      {
       "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"72.0\" cy=\"152.0\" r=\"27.9\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.5\"/><circle cx=\"149.5\" cy=\"152.0\" r=\"49.6\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.5\"/><line x1=\"44.1\" y1=\"152.0\" x2=\"199.1\" y2=\"152.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"64.2\" y1=\"125.2\" x2=\"135.6\" y2=\"104.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"99.9\" y1=\"114.8\" x2=\"99.9\" y2=\"152.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"72.0\" y1=\"152.0\" x2=\"64.2\" y2=\"125.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"149.5\" y1=\"152.0\" x2=\"135.6\" y2=\"104.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"44.1\" y1=\"152.0\" x2=\"64.2\" y2=\"125.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"99.9\" y1=\"152.0\" x2=\"64.2\" y2=\"125.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"99.9\" y1=\"152.0\" x2=\"135.6\" y2=\"104.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.15\" points=\"66.4,132.9 74.1,130.7 71.9,123.0\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.15\" points=\"137.9,112.1 130.2,114.3 127.9,106.6\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.15\" points=\"91.9,152.0 91.9,144.0 99.9,144.0\"/><circle cx=\"44.1\" cy=\"152.0\" r=\"2.1\" fill=\"#221f1c\"/><text x=\"32.1\" y=\"156.0\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">Q</text><line x1=\"68.8\" y1=\"148.8\" x2=\"75.2\" y2=\"155.2\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><line x1=\"68.8\" y1=\"155.2\" x2=\"75.2\" y2=\"148.8\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><text x=\"72.0\" y=\"166.0\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">A</text><circle cx=\"99.9\" cy=\"152.0\" r=\"2.1\" fill=\"#221f1c\"/><text x=\"99.9\" y=\"166.0\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">P</text><line x1=\"146.3\" y1=\"148.8\" x2=\"152.7\" y2=\"155.2\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><line x1=\"146.3\" y1=\"155.2\" x2=\"152.7\" y2=\"148.8\" stroke=\"#221f1c\" stroke-width=\"1.2\"/><text x=\"149.5\" y=\"166.0\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">B</text><circle cx=\"199.1\" cy=\"152.0\" r=\"2.1\" fill=\"#221f1c\"/><text x=\"211.1\" y=\"156.0\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">U</text><circle cx=\"64.2\" cy=\"125.2\" r=\"2.1\" fill=\"#221f1c\"/><text x=\"55.2\" y=\"116.2\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">S</text><circle cx=\"99.9\" cy=\"114.8\" r=\"2.1\" fill=\"#221f1c\"/><text x=\"99.9\" y=\"104.8\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">M</text><circle cx=\"135.6\" cy=\"104.4\" r=\"2.1\" fill=\"#221f1c\"/><text x=\"143.6\" y=\"95.4\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\">T</text></svg>",
       "before": true,
       "step": 1,
       "caption": {
        "zh": "兩外切圓及其內、外公切線示意圖。",
        "en": "Diagram of two externally tangent circles with common tangents $ST$ and $PM$."
       }
      }
     ]
    }
   ],
   "pages": []
  }
 ],
 "stats": {
  "mc": 0,
  "long": 15,
  "cards": 0,
  "pages": 0
 }
};
