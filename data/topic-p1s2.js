// 自動生成，請勿手改（來源：data/learn/；重新生成：python tools/make_learn_data.py）
window.LEARN_TOPIC_P1S2 = {
 "id": "p1s2",
 "stage": 3,
 "unit": 5,
 "subtopic": "term1-exam-practice",
 "source": "S5 Term 1 Paper 1 Practice 2",
 "name": {
  "zh": "卷一模擬練習 2（15 題長題 · 100 分）",
  "en": "Paper 1 Practice 2 (15 Long Questions · 100 Marks)"
 },
 "intro": {
  "zh": "上學期考試卷一模擬練習第 2 份，共 15 題結構式長題目（甲(1)部 40 分、甲(2)部 30 分、乙部 30 分），附每部答案核對、1M/1A 評分步驟及圓形互動圖解。",
  "en": "1st Term Exam Paper 1 Practice 2: 15 structured questions (Section A(1) 40 marks, Section A(2) 30 marks, Section B 30 marks) with part checks, 1M/1A marking steps, and animated circle solutions."
 },
 "pdf": "papers/s5-t1-p1-set2.pdf",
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
   "id": "p1s2-1",
   "title": {
    "zh": "甲(1)部 · 第 1 至 8 題（40 分）",
    "en": "Section A(1) · Questions 1–8 (40 marks)"
   },
   "cards": [],
   "long": [
    {
     "id": "p1s2-q01",
     "type": "long",
     "topic": "p1s2",
     "unit": 5,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "P1S2-Q01",
     "source": "上學期考試模擬卷二（卷一長題）· 第 1 題",
     "stem": {
      "text": "Solve $(x + 2)(3x - 5) = 2(x + 2)$.",
      "en": "Solve $(x + 2)(3x - 5) = 2(x + 2)$.",
      "zh": "解 $(x + 2)(3x - 5) = 2(x + 2)$。"
     },
     "parts": [],
     "marks": 3,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 移項並抽出公因式",
         "en": "Step 1 · Move all terms left and factor out (x + 2)"
        },
        "math": "(x + 2)(3x - 5) - 2(x + 2) = 0\n\\Rightarrow (x + 2)(3x - 7) = 0",
        "zh": "不可直接約去兩邊的 $(x+2)$！應將右式移到左邊並抽出公因式 $(x + 2)$。",
        "en": "Do not cancel $(x+2)$ on both sides! Move $2(x+2)$ to the left and factor out $(x+2)$.",
        "marking": "(2M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 求得兩個根",
         "en": "Step 2 · Obtain both roots"
        },
        "math": "x = -2 \\text{ or } x = \\frac{7}{3}",
        "zh": "令 $(x+2)=0$ 或 $(3x-7)=0$，得兩根 $x = -2$ 或 $x = \\frac{7}{3}$。",
        "en": "Setting each factor to zero gives $x = -2$ or $x = \\frac{7}{3}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "約去公因式而漏根",
        "labelEn": "Cancelling a possible zero factor",
        "zh": "直接除以 $x+2$ 只會得到 $7/3$。代 $-2$ 入原式，兩邊同為零，所以也要保留。",
        "en": "Dividing by $x+2$ leaves only $7/3$. At $-2$ both original sides vanish, so keep that root too."
       },
       {
        "label": "拆括號算錯常數項",
        "labelEn": "Arithmetic slip in (3x - 5) - 2",
        "zh": "$(3x - 5) - 2 = 3x - 7$，不是 $3x - 3$。",
        "en": "Note that $(3x - 5) - 2 = 3x - 7$, not $3x - 3$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "快速驗算",
         "en": "Quick check"
        },
        "zh": "代 $-2$ 時兩邊為零。代 $7/3$ 時 $3x-5=2$，兩邊同為 $2(x+2)$。",
        "en": "Both sides vanish at $-2$. At $7/3$, $3x-5=2$, so both sides equal $2(x+2)$."
       }
      ],
      "tip": {
       "zh": "兩邊出現相同因式 $(x+a)$ 時，永遠是「移項、抽公因式」，絕不直接約去。",
       "en": "When both sides share $(x+a)$, always transpose and factorise rather than cancelling."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x = -2 \\text{ or } x = \\frac{7}{3}",
        "x = \\frac{7}{3}",
        "x = 2 \\text{ or } x = \\frac{7}{3}",
        "x = -2 \\text{ or } x = 1"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "p1s2-q02",
     "type": "long",
     "topic": "p1s2",
     "unit": 11,
     "subtopic": "compound-linear-inequalities",
     "difficulty": 2,
     "code": "P1S2-Q02",
     "source": "上學期考試模擬卷二（卷一長題）· 第 2 題",
     "stem": {
      "text": "Consider the compound inequality $\\frac{5x - 3}{2} \\le 3x - 4$ or $7 - 2x > 13$.",
      "en": "Consider the compound inequality $\\frac{5x - 3}{2} \\le 3x - 4$ or $7 - 2x > 13$.",
      "zh": "考慮複合不等式 $\\frac{5x - 3}{2} \\le 3x - 4$ 或 $7 - 2x > 13$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 3,
       "text": "Solve the compound inequality.",
       "en": "Solve the compound inequality.",
       "zh": "解該複合不等式。"
      },
      {
       "label": "(b)",
       "marks": 2,
       "text": "Find the number of integers which do NOT satisfy the compound inequality.",
       "en": "Find the number of integers which do NOT satisfy the compound inequality.",
       "zh": "求不滿足該複合不等式的整數數目。"
      }
     ],
     "marks": 5,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 分別解兩條不等式",
         "en": "Step 1 · (a) Solve each inequality separately"
        },
        "math": "5x - 3 \\le 6x - 8 \\Rightarrow x \\ge 5\n-2x > 6 \\Rightarrow x < -3",
        "zh": "第一式乘 $2$ 得 $5x - 3 \\le 6x - 8 \\Rightarrow x \\ge 5$；第二式得 $-2x > 6$，兩邊同除 $-2$ 反號得 $x < -3$。",
        "en": "Multiplying the first by $2$ gives $x \\ge 5$; dividing $-2x > 6$ by $-2$ flips the sign to $x < -3$.",
        "marking": "(2M)"
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 用「或」寫出並集解",
         "en": "Step 2 · (a) Take the union with 'or'"
        },
        "math": "x < -3 \\text{ or } x \\ge 5",
        "zh": "因題目以「或（or）」連接，取兩者的並集得 $x < -3$ 或 $x \\ge 5$。",
        "en": "Since the inequalities are joined by 'or', take their union: $x < -3 \\text{ or } x \\ge 5$.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 數出不在解集內的整數個數",
         "en": "Step 3 · (b) Count integers not satisfying (a)"
        },
        "math": "x\\ge-3\\quad\\text{and}\\quad x<5\n-3\\le x<5\n4-(-3)+1=8",
        "zh": "要不符合「或」，兩條不等式必須同時不成立。排除 $x<-3$ 留下 $x\\ge-3$，再排除 $x\\ge5$ 留下 $x<5$。整數由 $-3$ 至 $4$。",
        "en": "For “or” to fail, both inequalities must fail. Excluding $x<-3$ leaves $x\\ge-3$ and excluding $x\\ge5$ leaves $x<5$. The integers run from $-3$ to $4$.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "把「或」題錯取成「及」而答無解",
        "labelEn": "Taking intersection instead of union",
        "zh": "「或（or）」求並集，不要求兩條同時成立，保留兩個分開的區間。",
        "en": "'or' requires the union of the two ranges, not their intersection."
       },
       {
        "label": "數補集整數時遺漏端點 -3 或誤包 5",
        "labelEn": "Miscounting boundary integers -3 and 5",
        "zh": "$x < -3$ 不含 $-3$，故補集包含 $-3$；$x \\ge 5$ 含 $5$，故補集不含 $5$。",
        "en": "$-3$ fails $x < -3$ so it is included in the complement; $5$ satisfies $x \\ge 5$ so it is excluded."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "數線補區間直接驗算整數個數",
         "en": "Check complement on number line"
        },
        "zh": "半開區間 $[-3, 5)$ 的長度為 $5 - (-3) = 8$，包含整數個數正好是 $8$ 個。",
        "en": "The half-open complement $[-3, 5)$ has length $5 - (-3) = 8$, confirming $8$ integers."
       }
      ],
      "tip": {
       "zh": "「或」取並集，求其補集時把兩個條件分別否定，再用「及」連接。",
       "en": "Take the union for “or”. For its complement, negate each condition and join them with “and”."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "x < -3 \\text{ or } x \\ge 5",
        "x \\le -3 \\text{ or } x > 5",
        "-3 < x \\le 5",
        "\\text{No solution}"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "6",
        "7",
        "8",
        "9"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "p1s2-q03",
     "type": "long",
     "topic": "p1s2",
     "unit": 5,
     "subtopic": "discriminant",
     "difficulty": 2,
     "code": "P1S2-Q03",
     "source": "上學期考試模擬卷二（卷一長題）· 第 3 題",
     "stem": {
      "text": "If the quadratic equation $x^2 + 2(k - 1)x + k + 5 = 0$ has equal real roots, find the possible values of $k$.",
      "en": "If the quadratic equation $x^2 + 2(k - 1)x + k + 5 = 0$ has equal real roots, find the possible values of $k$.",
      "zh": "若二次方程 $x^2 + 2(k - 1)x + k + 5 = 0$ 有重根（相等實根），求 $k$ 的可能值。"
     },
     "parts": [],
     "marks": 3,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 寫出判別式等於 0",
         "en": "Step 1 · Set the discriminant to 0"
        },
        "math": "\\Delta = [2(k - 1)]^2 - 4(1)(k + 5) = 0",
        "zh": "有相等實根代表 $\\Delta = b^2 - 4ac = 0$，代入 $a=1$、$b=2(k-1)$、$c=k+5$。",
        "en": "Equal real roots require $\\Delta = b^2 - 4ac = 0$ with $a=1$, $b=2(k-1)$, $c=k+5$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 展開、因式分解並求得 k",
         "en": "Step 2 · Expand, factorise and solve for k"
        },
        "math": "4(k^2 - 2k + 1) - 4k - 20 = 0\n\\Rightarrow k^2 - 3k - 4 = 0\n\\Rightarrow (k - 4)(k + 1) = 0\n\\Rightarrow k = -1 \\text{ or } k = 4",
        "zh": "先把 $2(k-1)$ 整體平方，再將每一項除以 $4$。兩邊同除以 $4$ 得 $k^2 - 3k - 4 = 0$，十字相乘分解得出兩個可能值 $k = -1$ 或 $k = 4$。",
        "en": "Square the whole coefficient $2(k-1)$ before dividing every term by $4$. Dividing by $4$ gives $k^2 - 3k - 4 = 0$, which factorises to give $k = -1$ or $k = 4$.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "忘記把係數 2 也平方",
        "labelEn": "Forgetting to square the factor 2",
        "zh": "$[2(k-1)]^2 = 4(k-1)^2$，不可漏寫前面的 $4$ 而變成 $(k-1)^2 - 4(k+5) = 0$。",
        "en": "$[2(k-1)]^2 = 4(k-1)^2$; do not drop the factor $4$."
       },
       {
        "label": "忘記減 4(k+5) 要全式變號",
        "labelEn": "Sign error on -4(k + 5)",
        "zh": "$-4(k+5) = -4k - 20$，常數項是 $-20$ 而非 $+20$。",
        "en": "Be careful: $-4(k+5) = -4k - 20$, not $-4k + 20$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "回代原方程驗算",
         "en": "Verify by substituting back"
        },
        "zh": "當 $k = -1$，方程為 $x^2 - 4x + 4 = (x-2)^2 = 0$；當 $k = 4$，方程為 $x^2 + 6x + 9 = (x+3)^2 = 0$，皆為完全平方式。",
        "en": "When $k=-1$, $x^2-4x+4=(x-2)^2=0$; when $k=4$, $x^2+6x+9=(x+3)^2=0$."
       }
      ],
      "tip": {
       "zh": "把整個 $b$ 連同正負號與數字括起來才平方，並把得出的 $k$ 代回原式看是否變成完全平方式。",
       "en": "Bracket the entire $b$ term before squaring, and plug the $k$ values back to verify perfect squares."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "k = -1 \\text{ or } k = 4",
        "k = 1 \\text{ or } k = -4",
        "k = 4",
        "k = -1 \\text{ or } k = 5"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "p1s2-q04",
     "type": "long",
     "topic": "p1s2",
     "unit": 4,
     "subtopic": "straight-line-equations",
     "difficulty": 2,
     "code": "P1S2-Q04",
     "source": "上學期考試模擬卷二（卷一長題）· 第 4 題",
     "stem": {
      "text": "The straight line $L_1$ passes through the point $(1, -3)$ and is perpendicular to the straight line $L_2: 3x - 4y + 10 = 0$.",
      "en": "The straight line $L_1$ passes through the point $(1, -3)$ and is perpendicular to the straight line $L_2: 3x - 4y + 10 = 0$.",
      "zh": "直線 $L_1$ 通過點 $(1, -3)$ 且垂直於直線 $L_2: 3x - 4y + 10 = 0$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 3,
       "text": "Find the equation of $L_1$.",
       "en": "Find the equation of $L_1$.",
       "zh": "求 $L_1$ 的方程。"
      },
      {
       "label": "(b)",
       "marks": 2,
       "text": "Find the coordinates of the point of intersection of $L_1$ and $L_2$.",
       "en": "Find the coordinates of the point of intersection of $L_1$ and $L_2$.",
       "zh": "求 $L_1$ 與 $L_2$ 的交點坐標。"
      }
     ],
     "marks": 5,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 求 L2 斜率與 L1 垂線斜率",
         "en": "Step 1 · (a) Find slopes of L2 and L1"
        },
        "math": "m_2 = \\frac{3}{4}\n\\Rightarrow m_1 = -\\frac{4}{3}",
        "zh": "把 $3x - 4y + 10 = 0$ 化為 $y = \\frac{3}{4}x + \\frac{5}{2}$，得 $L_2$ 斜率為 $\\frac{3}{4}$，故垂直線 $L_1$ 斜率為 $-\\frac{4}{3}$。",
        "en": "Rewriting $L_2$ gives slope $m_2 = \\frac{3}{4}$, so the perpendicular line $L_1$ has slope $m_1 = -\\frac{4}{3}$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 用點斜式寫出 L1 方程",
         "en": "Step 2 · (a) Write equation of L1"
        },
        "math": "y - (-3) = -\\frac{4}{3}(x - 1)\n\\Rightarrow 4x + 3y + 5 = 0",
        "zh": "將點 $(1, -3)$ 與斜率 $-\\frac{4}{3}$ 代入點斜式並去分母，得 $4x + 3y + 5 = 0$。",
        "en": "Using point-slope form with $(1, -3)$ and slope $-\\frac{4}{3}$ gives $4x + 3y + 5 = 0$.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 聯立兩直線方程求交點",
         "en": "Step 3 · (b) Solve simultaneous equations for intersection"
        },
        "math": "3x-4y+10=0,\\quad4x+3y+5=0\n9x-12y+30=0\n16x+12y+20=0\n25x+50=0\\Rightarrow x=-2\n3(-2)-4y+10=0\\Rightarrow y=1",
        "zh": "第一式乘 $3$，第二式乘 $4$，相加便可消去 $y$。用加減消元法解聯立方程（第一式乘 $3$ 加第二式乘 $4$ 得 $25x + 50 = 0$），求得交點為 $(-2, 1)$。",
        "en": "Multiply the first equation by $3$ and the second by $4$, then add to eliminate $y$. Eliminating $y$ ($3\\times L_2 + 4\\times L_1$) gives $25x + 50 = 0$, so the intersection is $(-2, 1)$.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "把一般式斜率公式寫成 +A/B",
        "labelEn": "Using +A/B instead of -A/B for slope",
        "zh": "對於 $Ax + By + C = 0$，斜率是 $-\\frac{A}{B}$；對 $3x - 4y + 10 = 0$，$m_2 = -\\frac{3}{-4} = \\frac{3}{4}$。",
        "en": "For $Ax + By + C = 0$, slope is $-\\frac{A}{B}$, so for $3x - 4y + 10 = 0$, $m_2 = \\frac{3}{4}$, not $-\\frac{3}{4}$."
       },
       {
        "label": "移項時忘記給常數項變號",
        "labelEn": "Sign slip when rearranging general form",
        "zh": "將 $3y + 9 = -4x + 4$ 整理為一般式得 $4x + 3y + 5 = 0$，常數是 $+5$。",
        "en": "Rearranging $3y + 9 = -4x + 4$ gives $4x + 3y + 5 = 0$, with constant $+5$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "回代兩條直線方程驗算交點",
         "en": "Check (-2, 1) in both equations"
        },
        "zh": "代入 $L_2$: $3(-2)-4(1)+10=0$；代入 $L_1$: $4(-2)+3(1)+5=0$，同時成立。",
        "en": "Check $(-2, 1)$: $3(-2)-4(1)+10=0$ and $4(-2)+3(1)+5=0$, both satisfied."
       }
      ],
      "tip": {
       "zh": "垂直直線求交點：先求垂線斜率與方程，再解聯立方程，最後把交點同時代入兩條式驗算。",
       "en": "Find the perpendicular slope and line equation, solve simultaneously, and verify the point in both equations."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "4x + 3y + 5 = 0",
        "4x - 3y - 13 = 0",
        "3x + 4y + 9 = 0",
        "4x + 3y - 5 = 0"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "(2, 4)",
        "(-2, 1)",
        "(-1, 2)",
        "(1, -3)"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "p1s2-q05",
     "type": "long",
     "topic": "p1s2",
     "unit": 17,
     "subtopic": "basic-probability",
     "difficulty": 2,
     "code": "P1S2-Q05",
     "source": "上學期考試模擬卷二（卷一長題）· 第 5 題",
     "stem": {
      "text": "Two fair $6$-sided dice are thrown simultaneously. Find the probability that",
      "en": "Two fair $6$-sided dice are thrown simultaneously. Find the probability that",
      "zh": "同時擲兩枚均勻的六面骰子。求出現以下結果的概率："
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 2,
       "text": "the sum of the two numbers obtained is $9$,",
       "en": "the sum of the two numbers obtained is $9$,",
       "zh": "所得兩數之和為 $9$，"
      },
      {
       "label": "(b)",
       "marks": 2,
       "text": "the product of the two numbers obtained is at least $20$,",
       "en": "the product of the two numbers obtained is at least $20$,",
       "zh": "所得兩數之積不少於 $20$，"
      },
      {
       "label": "(c)",
       "marks": 2,
       "text": "the sum is $9$ or the product is at least $20$.",
       "en": "the sum is $9$ or the product is at least $20$.",
       "zh": "兩數之和為 $9$ 或兩數之積不少於 $20$。"
      }
     ],
     "marks": 6,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 列舉和為 9 的組合",
         "en": "Step 1 · (a) List pairs with sum 9"
        },
        "math": "\\{(3,6), (4,5), (5,4), (6,3)\\}\nP = \\frac{4}{36} = \\frac{1}{9}",
        "zh": "先分第一枚和第二枚，$(3,6)$ 與 $(6,3)$ 是兩個不同結果。兩枚骰子共有 $6\\times 6 = 36$ 種等可能結果，和為 $9$ 有 $4$ 種，故概率為 $\\frac{4}{36}=\\frac{1}{9}$。",
        "en": "Distinguish the first and second dice. The outcomes $(3,6)$ and $(6,3)$ are distinct. There are $36$ equally likely outcomes; $4$ have sum $9$, giving $P = \\frac{4}{36} = \\frac{1}{9}$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 列舉積 ≥ 20 的組合",
         "en": "Step 2 · (b) List pairs with product >= 20"
        },
        "math": "\\{(4,5),(4,6),(5,4),(5,5),\n(5,6),(6,4),(6,5),(6,6)\\}\nP = \\frac{8}{36} = \\frac{2}{9}",
        "zh": "積不少於 $20$（即 $\\ge 20$）共有 $8$ 組（注意 $(4,5)$ 與 $(5,4)$ 之積剛好是 $20$），概率為 $\\frac{8}{36}=\\frac{2}{9}$。",
        "en": "Count all pairs with product $\\ge 20$ ($8$ pairs, including $(4,5)$ and $(5,4)$), giving $P = \\frac{8}{36} = \\frac{2}{9}$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (c) 減去重疊情況 (4,5) 與 (5,4)",
         "en": "Step 3 · (c) Subtract overlap {(4,5), (5,4)}"
        },
        "math": "P = \\frac{4 + 8 - 2}{36} = \\frac{10}{36} = \\frac{5}{18}",
        "zh": "把 (a) 和 (b) 的數目相加時，$(4,5)$ 和 $(5,4)$ 同時符合兩個條件，各被計了兩次，所以各扣一次。",
        "en": "When adding the counts, $(4,5)$ and $(5,4)$ each satisfy both conditions and are each counted twice. Subtract one copy of each.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "把「不少於 20」誤看成「大於 20」",
        "labelEn": "Misreading 'at least 20' as '> 20'",
        "zh": "「at least 20」包含積等於 $20$ 的 $(4,5)$ 與 $(5,4)$，共 $8$ 個而非 $6$ 個。",
        "en": "'At least $20$' includes product $= 20$, namely $(4,5)$ and $(5,4)$, giving $8$ pairs, not $6$."
       },
       {
        "label": "將兩枚骰子當成無序而少算",
        "labelEn": "Treating (3,6) and (6,3) as one outcome",
        "zh": "兩枚骰子的位置需分開計算，樣本空間為 $36$ 個有序對。",
        "en": "Always treat the two dice as ordered pairs out of $36$ equally likely outcomes."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "快速驗算",
         "en": "Quick check"
        },
        "zh": "先取積不少於 $20$ 的八組，再補和為 $9$ 而積不足 $20$ 的 $(3,6),(6,3)$，合共十組。",
        "en": "Start with eight products of at least $20$. Add $(3,6),(6,3)$, the two pairs summing to $9$ with smaller products, for ten outcomes."
       }
      ],
      "tip": {
       "zh": "兩枚骰子固定用 $36$ 個有序結果；「at least」包含等號，算聯集時務必先找出重疊項目。",
       "en": "Use $36$ ordered pairs for two dice; remember 'at least' includes equality, and subtract overlaps for unions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "\\frac{1}{9}",
        "\\frac{1}{12}",
        "\\frac{1}{6}",
        "\\frac{5}{36}"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "\\frac{1}{6}",
        "\\frac{2}{9}",
        "\\frac{7}{36}",
        "\\frac{1}{4}"
       ],
       "answer": "B"
      },
      {
       "part": "(c)",
       "options": [
        "\\frac{1}{3}",
        "\\frac{7}{18}",
        "\\frac{5}{18}",
        "\\frac{11}{36}"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "p1s2-q06",
     "type": "long",
     "topic": "p1s2",
     "unit": 18,
     "subtopic": "combinations",
     "difficulty": 3,
     "code": "P1S2-Q06",
     "source": "上學期考試模擬卷二（卷一長題）· 第 6 題",
     "stem": {
      "text": "A school robotics club has $9$ senior members and $7$ junior members. A delegation of $6$ members is selected to attend a competition. In how many ways can the delegation be selected if",
      "en": "A school robotics club has $9$ senior members and $7$ junior members. A delegation of $6$ members is selected to attend a competition. In how many ways can the delegation be selected if",
      "zh": "某校機械人學會共有 $9$ 名高年級會員及 $7$ 名低年級會員。現選出 $6$ 名會員組成代表團參賽。求在下列各情況下選出代表團的方法數目："
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 2,
       "text": "there are no restrictions?",
       "en": "there are no restrictions?",
       "zh": "沒有任何限制？"
      },
      {
       "label": "(b)",
       "marks": 2,
       "text": "the numbers of senior and junior members are equal?",
       "en": "the numbers of senior and junior members are equal?",
       "zh": "高年級與低年級會員人數相等？"
      },
      {
       "label": "(c)",
       "marks": 3,
       "text": "at most $2$ junior members are included?",
       "en": "at most $2$ junior members are included?",
       "zh": "至多包括 $2$ 名低年級會員？"
      }
     ],
     "marks": 7,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 無限制總選法",
         "en": "Step 1 · (a) Total selections without restrictions"
        },
        "math": "C^{16}_6 = 8008",
        "zh": "從共 $9 + 7 = 16$ 名會員中任選 $6$ 人，方法數目為 $C^{16}_6 = 8008$。",
        "en": "Choose $6$ members from $9 + 7 = 16$ with no restrictions: $C^{16}_6 = 8008$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 高低年級各選 3 人",
         "en": "Step 2 · (b) Equal numbers: 3 seniors and 3 juniors"
        },
        "math": "C^9_3 \\times C^7_3 = 84 \\times 35 = 2940",
        "zh": "代表團共 $6$ 人且人數相等，即選 $3$ 名高年級及 $3$ 名低年級，共 $84 \\times 35 = 2940$ 種。",
        "en": "Equal numbers in a $6$-member team means $3$ seniors and $3$ juniors: $84 \\times 35 = 2940$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (c) 按「至多 2 名低年級」分三類",
         "en": "Step 3 · (c) Split 'at most 2 juniors' into 3 cases"
        },
        "math": "C^9_6 C^7_0 + C^9_5 C^7_1 + C^9_4 C^7_2\n= 84 + 882 + 2646 = 3612",
        "zh": "「至多兩名」包括沒有低年級會員。每一類先定低年級人數，再由高年級補足六名。「至多 $2$ 名低年級」包含 $0, 1, 2$ 名低年級三種情況（對應 $6, 5, 4$ 名高年級），相加得 $3612$。",
        "en": "At most two includes zero juniors. Fix the junior count in each case and fill the six places with seniors. Sum the cases of $0, 1,$ and $2$ junior members: $84 + 126(7) + 126(21) = 3612$.",
        "marking": "(2M+1A)"
       }
      ],
      "traps": [
       {
        "label": "將「至多 2 名」算成只選 2 名",
        "labelEn": "Computing only 2 juniors for 'at most 2'",
        "zh": "「至多 $2$ 名」包括 $0$ 名與 $1$ 名低年級的情況，不可只算 $C^9_4 C^7_2$。",
        "en": "'At most $2$' includes $0$ and $1$ junior member as well as $2$."
       },
       {
        "label": "忘記總人數是 16 而非 15",
        "labelEn": "Misadding 9 + 7",
        "zh": "高年級 $9$ 人加低年級 $7$ 人共 $16$ 人，不是 $15$ 人。",
        "en": "Total members = $9 + 7 = 16$, so part (a) is $C^{16}_6$, not $C^{15}_6$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "快速驗算",
         "en": "Quick check"
        },
        "zh": "以低年級人數 $0,1,2$ 核對三類。後兩類都可提出 $126$，總數為 $84+126(7+21)=3612$。",
        "en": "Check the cases of $0,1,2$ juniors. The last two counts share a factor of $126$, giving $84+126(7+21)=3612$."
       }
      ],
      "tip": {
       "zh": "「至多 $k$ 個」要由 $0$ 數到 $k$ 逐類相加，每一類的兩組人數總和必須等於代表團總人數。",
       "en": "For 'at most $k$', sum cases from $0$ to $k$, checking that each case totals the required team size."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "8008",
        "5005",
        "11440",
        "4004"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "1470",
        "2940",
        "5880",
        "2520"
       ],
       "answer": "B"
      },
      {
       "part": "(c)",
       "options": [
        "2646",
        "3528",
        "3612",
        "4396"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "p1s2-q07",
     "type": "long",
     "topic": "p1s2",
     "unit": 13,
     "subtopic": "circles-and-tangents",
     "difficulty": 2,
     "code": "P1S2-Q07",
     "source": "上學期考試模擬卷二（卷一長題）· 第 7 題",
     "stem": {
      "text": "In the figure, $PQ$ is the tangent to the circle $ABC$ at $C$ and $AC$ is a diameter of the circle. It is given that $\\angle BAC = 34^\\circ$.",
      "en": "In the figure, $PQ$ is the tangent to the circle $ABC$ at $C$ and $AC$ is a diameter of the circle. It is given that $\\angle BAC = 34^\\circ$.",
      "zh": "圖中，$PQ$ 是圓 $ABC$ 於 $C$ 的切線，且 $AC$ 為該圓的一條直徑。已知 $\\angle BAC = 34^\\circ$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 2,
       "text": "Find $\\angle ACB$.",
       "en": "Find $\\angle ACB$.",
       "zh": "求 $\\angle ACB$。"
      },
      {
       "label": "(b)",
       "marks": 2,
       "text": "Find $\\angle BCP$.",
       "en": "Find $\\angle BCP$.",
       "zh": "求 $\\angle BCP$。"
      }
     ],
     "marks": 4,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 用半圓圓周角求 ∠ACB",
         "en": "Step 1 · (a) Use angle in semi-circle for ∠ACB"
        },
        "math": "\\angle ABC = 90^\\circ\n\\angle ACB = 180^\\circ - 90^\\circ - 34^\\circ = 56^\\circ",
        "zh": "因為 $AC$ 是直徑，半圓圓周角 $\\angle ABC = 90^\\circ$；於 $\\triangle ABC$ 內角和得 $\\angle ACB = 56^\\circ$。",
        "en": "Since $AC$ is a diameter, $\\angle ABC = 90^\\circ$ ($\\angle$ in semi-circle), giving $\\angle ACB = 56^\\circ$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 用交錯弓形圓周角或切線垂直直徑求 ∠BCP",
         "en": "Step 2 · (b) Find ∠BCP via tangent perp diameter"
        },
        "math": "\\angle ACP = 90^\\circ\n\\angle BCP = 90^\\circ - 56^\\circ = 34^\\circ",
        "zh": "先在切點 C 標出切線與直徑所成的直角，CB 把它分成兩部分。切線 $PQ$ 垂直直徑 $AC$ 得 $\\angle ACP = 90^\\circ$，故 $\\angle BCP = 90^\\circ - 56^\\circ = 34^\\circ$。",
        "en": "At C mark the right angle between the tangent and diameter. CB splits it into two parts. Since tangent $PQ \\perp AC$, $\\angle ACP = 90^\\circ$, so $\\angle BCP = 90^\\circ - 56^\\circ = 34^\\circ$.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "把 ∠BCP 誤算成 ∠ACB = 56°",
        "labelEn": "Taking ∠BCP = ∠ACB = 56°",
        "zh": "由交錯弓形圓周角定理，弦 $BC$ 與切線 $CP$ 所夾的 $\\angle BCP$ 等於對角 $\\angle BAC = 34^\\circ$，而非 $\\angle ACB$。",
        "en": "By the alternate segment theorem, $\\angle BCP$ equals the opposite inscribed angle $\\angle BAC = 34^\\circ$, not $\\angle ACB$."
       },
       {
        "label": "忽略 AC 是直徑",
        "labelEn": "Missing that AC is a diameter",
        "zh": "只有 $AC$ 是直徑才能推出 $\\angle ABC = 90^\\circ$ 與 $\\angle ACP = 90^\\circ$。",
        "en": "Both $\\angle ABC = 90^\\circ$ and $\\angle ACP = 90^\\circ$ rely on $AC$ being a diameter."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "交錯弓形圓周角一步得出 ∠BCP",
         "en": "Direct alternate segment theorem"
        },
        "zh": "利用「交錯弓形上的圓周角」，直接由切線 $PC$ 與弦 $CB$ 夾角得 $\\angle BCP = \\angle BAC = 34^\\circ$。",
        "en": "Directly by angle in the alternate segment, $\\angle BCP = \\angle BAC = 34^\\circ$."
       }
      ],
      "tip": {
       "zh": "直徑配切線時，半圓圓周角為 $90^\\circ$ 與切線垂直直徑成 $90^\\circ$ 往往聯手出現。",
       "en": "When a diameter meets a tangent at its endpoint, combine $\\angle$ in semi-circle $= 90^\\circ$ with tangent $\\perp$ diameter."
      },
      "anim": {
       "points": {
        "O": {
         "centre": true
        },
        "A": {
         "at": 208.156499
        },
        "C": {
         "at": 28.156499
        },
        "B": {
         "at": 320.156499
        },
        "P": {
         "at": 346.169287,
         "r": 1.345362
        },
        "Q": {
         "at": 70.143711,
         "r": 1.345362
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
         "C"
        ],
        [
         "P",
         "Q"
        ]
       ],
       "intro": {
        "zh": "$PQ$ 切圓 $ABC$ 於 $C$，$AC$ 為直徑且 $\\angle BAC = 34^\\circ$，求 $\\angle ACB$ 及 $\\angle BCP$。",
        "en": "$PQ$ is tangent to circle $ABC$ at $C$, $AC$ is a diameter and $\\angle BAC = 34^\\circ$. Find $\\angle ACB$ and $\\angle BCP$."
       },
       "givens": {
        "arcs": [
         [
          "A",
          "B",
          "C",
          "34°",
          "given",
          28
         ]
        ]
       },
       "goal": [
        [
         "C",
         "B",
         "P",
         "?",
         "goal",
         26
        ]
       ],
       "steps": [
        {
         "zh": "直徑 AC 在 B 處對直角，另外兩個銳角互餘。",
         "en": "Diameter AC gives a right angle at B. The other two angles are complementary.",
         "mathLines": [
          "\\angle ABC = 90^\\circ",
          "\\angle ACB = 56^\\circ"
         ],
         "ref": "(∠ in semi-circle; ∠ sum of △)",
         "arcs": [
          [
           "C",
           "A",
           "B",
           "56°",
           "claim",
           26
          ],
          [
           "B",
           "A",
           "C",
           "90°",
           "claim",
           16
          ]
         ]
        },
        {
         "zh": "切線垂直直徑。也可由交錯弓形直接讀出 A 處的等角。",
         "en": "The tangent is perpendicular to the diameter. The alternate segment also gives the equal angle at A.",
         "mathLines": [
          "\\angle BCP = 90^\\circ - 56^\\circ = 34^\\circ"
         ],
         "ref": "(tangent ⊥ radius / ∠ in alt. segment)",
         "arcs": [
          [
           "C",
           "B",
           "P",
           "34°",
           "claim",
           26
          ],
          [
           "C",
           "A",
           "P",
           "90°",
           "claim",
           16
          ]
         ],
         "final": true,
         "answer": "(a) ∠ACB = 56°   (b) ∠BCP = 34°"
        }
       ],
       "cx": 188.092,
       "cy": 222.977,
       "r": 143.023,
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
        "34^\\circ",
        "56^\\circ",
        "68^\\circ",
        "45^\\circ"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "56^\\circ",
        "45^\\circ",
        "34^\\circ",
        "28^\\circ"
       ],
       "answer": "C"
      }
     ],
     "figures": [
      {
       "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"135.0\" r=\"76.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"160.8\" y1=\"36.4\" x2=\"233.3\" y2=\"162.0\" stroke=\"#221f1c\" stroke-width=\"1.4\"/><line x1=\"64.2\" y1=\"173.0\" x2=\"195.8\" y2=\"97.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"64.2\" y1=\"173.0\" x2=\"119.4\" y2=\"59.7\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"119.4\" y1=\"59.7\" x2=\"195.8\" y2=\"97.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 73.4,154.1 A 21.0,21.0 0 0 1 82.4,162.5\"/><text x=\"88.1\" y=\"151.4\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">34°</text><circle cx=\"130.0\" cy=\"135.0\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"136.0\" y=\"149.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"64.2\" cy=\"173.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"51.2\" y=\"181.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"195.8\" cy=\"97.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"208.8\" y=\"101.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"119.4\" cy=\"59.7\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"115.4\" y=\"47.7\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><text x=\"171.8\" y=\"44.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">Q</text><text x=\"224.3\" y=\"152.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text></svg>",
       "before": true,
       "step": 1,
       "caption": {
        "zh": "圓 $ABC$ 直徑 $AC$ 與切線 $PQ$ 示意圖。",
        "en": "Diagram of circle $ABC$ with diameter $AC$ and tangent $PQ$."
       }
      }
     ]
    },
    {
     "id": "p1s2-q08",
     "type": "long",
     "topic": "p1s2",
     "unit": 13,
     "subtopic": "basic-properties-of-circles",
     "difficulty": 2,
     "code": "P1S2-Q08",
     "source": "上學期考試模擬卷二（卷一長題）· 第 8 題",
     "stem": {
      "text": "In the figure, $O$ is the centre of the circle $ABCD$ of radius $13\\text{ cm}$. $AB$ and $CD$ are two parallel chords on opposite sides of $O$ with $AB = 24\\text{ cm}$ and $CD = 10\\text{ cm}$. $MON$ is a straight line perpendicular to both $AB$ and $CD$, where $M$ lies on $AB$ and $N$ lies on $CD$.",
      "en": "In the figure, $O$ is the centre of the circle $ABCD$ of radius $13\\text{ cm}$. $AB$ and $CD$ are two parallel chords on opposite sides of $O$ with $AB = 24\\text{ cm}$ and $CD = 10\\text{ cm}$. $MON$ is a straight line perpendicular to both $AB$ and $CD$, where $M$ lies on $AB$ and $N$ lies on $CD$.",
      "zh": "圖中，$O$ 是半徑為 $13\\text{ cm}$ 的圓 $ABCD$ 的圓心。$AB$ 及 $CD$ 是位於 $O$ 兩側的兩條平行弦，其中 $AB = 24\\text{ cm}$ 及 $CD = 10\\text{ cm}$。$MON$ 是一條同時垂直於 $AB$ 及 $CD$ 的直線，其中 $M$ 在 $AB$ 上而 $N$ 在 $CD$ 上。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 3,
       "text": "Find $OM$ and $ON$.",
       "en": "Find $OM$ and $ON$.",
       "zh": "求 $OM$ 及 $ON$。"
      },
      {
       "label": "(b)",
       "marks": 2,
       "text": "Find the area of trapezium $ABCD$.",
       "en": "Find the area of trapezium $ABCD$.",
       "zh": "求梯形 $ABCD$ 的面積。"
      },
      {
       "label": "(c)",
       "marks": 2,
       "text": "Find $BC$, leaving your answer in surd form.",
       "en": "Find $BC$, leaving your answer in surd form.",
       "zh": "求 $BC$，答案以根式表示。"
      }
     ],
     "marks": 7,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 用垂徑定理與畢氏定理求弦心距 OM、ON",
         "en": "Step 1 · (a) Chord bisector + Pythagoras for OM and ON"
        },
        "math": "MB = 12\\text{ cm},\\; NC = 5\\text{ cm}\nOM = \\sqrt{13^2 - 12^2} = 5\\text{ cm}\nON = \\sqrt{13^2 - 5^2} = 12\\text{ cm}",
        "zh": "由圓心至弦的垂線平分弦，得 $MB = 12\\text{ cm}$ 及 $NC = 5\\text{ cm}$；在直角 $\\triangle OMB$ 與 $\\triangle ONC$ 中，用畢氏定理求得 $OM = 5\\text{ cm}$ 及 $ON = 12\\text{ cm}$。",
        "en": "Perpendiculars from $O$ bisect the chords ($MB = 12\\text{ cm}$, $NC = 5\\text{ cm}$); Pythagoras' theorem gives $OM = 5\\text{ cm}$ and $ON = 12\\text{ cm}$.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 計算梯形高 MN 及面積",
         "en": "Step 2 · (b) Height MN and trapezium area"
        },
        "math": "MN = 5 + 12 = 17\\text{ cm}\n\\text{Area} = \\frac{(24 + 10) \\times 17}{2} = 289\\text{ cm}^2",
        "zh": "兩弦位於圓心兩側，故兩弦距 $MN = 5 + 12 = 17\\text{ cm}$，梯形 $ABCD$ 面積為 $\\frac{(24+10)\\times 17}{2} = 289\\text{ cm}^2$。",
        "en": "Since the chords lie on opposite sides of $O$, $MN = 5 + 12 = 17\\text{ cm}$, giving trapezium area $= \\frac{(24+10)(17)}{2} = 289\\text{ cm}^2$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (c) 用水平與垂直投影距離求 BC",
         "en": "Step 3 · (c) Find BC by horizontal and vertical steps"
        },
        "math": "BH=MB-NC=12-5=7\nCH=MN=17\nBC^2=7^2+17^2=338=2(13^2)\nBC=13\\sqrt2\\text{ cm}",
        "zh": "從 C 向 AB 作垂線，垂足為 H。矩形 MHCN 給出 $MH=NC=5$ 和 $CH=MN=17$，故 $BH=12-5=7$。在直角 $\\triangle BHC$ 用畢氏定理。",
        "en": "Drop CH perpendicular to AB at H. Rectangle MHCN gives $MH=NC=5$ and $CH=MN=17$, so $BH=12-5=7$. Apply Pythagoras in right triangle BHC.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "把兩弦距離誤算成 ON - OM = 7 cm",
        "labelEn": "Subtracting OM from ON instead of adding",
        "zh": "題目清楚寫明兩條平行弦位於圓心 $O$ 的「相反兩側」（opposite sides），因此距離為 $OM + ON = 17\\text{ cm}$。",
        "en": "Since the chords are on opposite sides of $O$, their distance is $OM + ON = 17\\text{ cm}$, not $ON - OM$."
       },
       {
        "label": "忘記化簡 √338 為最簡根式 13√2",
        "labelEn": "Leaving √338 unsimplified",
        "zh": "$338 = 169 \\times 2 = 13^2 \\times 2$，應化簡為 $13\\sqrt{2}\\text{ cm}$。",
        "en": "Simplify $\\sqrt{338} = \\sqrt{169 \\times 2} = 13\\sqrt{2}\\text{ cm}$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "快速驗算",
         "en": "Quick check"
        },
        "zh": "核對兩股平方和 $49+289=338$，而 $(13\\sqrt2)^2=2(169)=338$，兩者相等。",
        "en": "Check the sum of squares $49+289=338$ against $(13\\sqrt2)^2=2(169)=338$."
       }
      ],
      "tip": {
       "zh": "求兩平行弦的距離時，先看兩弦在圓心的哪一側，同側取弦心距之差的絕對值，異側則相加。",
       "en": "For parallel chords on the same side of the centre, take the absolute difference of their distances from it. For opposite sides, add the distances."
      },
      "anim": {
       "points": {
        "O": {
         "centre": true
        },
        "A": {
         "at": 157.168275
        },
        "B": {
         "at": 22.408005
        },
        "C": {
         "at": 292.408005
        },
        "D": {
         "at": 247.168275
        },
        "M": {
         "at": 89.78814,
         "r": 0.384615
        },
        "N": {
         "at": 269.78814,
         "r": 0.923077
        },
        "H": {
         "at": 44.78814,
         "r": 0.543928,
         "hidden": true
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
         "M",
         "N"
        ]
       ],
       "intro": {
        "zh": "圓 $ABCD$ 半徑 $13\\text{ cm}$，平行弦 $AB = 24\\text{ cm}$ 與 $CD = 10\\text{ cm}$ 位於 $O$ 兩側且 $MON \\perp AB, CD$。求 $OM, ON$、梯形面積與 $BC$。",
        "en": "Circle $ABCD$ has radius $13\\text{ cm}$. Parallel chords $AB=24\\text{ cm}$ and $CD=10\\text{ cm}$ lie on opposite sides of $O$ with $MON \\perp AB, CD$. Find OM, ON, the area of the trapezium and BC."
       },
       "givens": {
        "parallel": [
         [
          "A",
          "B"
         ],
         [
          "D",
          "C"
         ]
        ],
        "arcs": [
         [
          "M",
          "O",
          "B",
          "90°",
          "claim",
          16
         ],
         [
          "N",
          "O",
          "C",
          "90°",
          "claim",
          16
         ]
        ]
       },
       "steps": [
        {
         "zh": "兩弦都被垂線平分。以半徑為斜邊，分別用半弦求兩個弦心距。",
         "en": "The perpendicular bisects each chord. Use the radius as hypotenuse and the half-chords to find both distances.",
         "mathLines": [
          "OM = \\sqrt{13^2 - 12^2} = 5\\text{ cm}",
          "ON = \\sqrt{13^2 - 5^2} = 12\\text{ cm}"
         ],
         "ref": "(line from centre ⊥ chord bisects chord; Pyth. thm.)",
         "lines": [
          [
           "O",
           "B",
           "radii"
          ],
          [
           "O",
           "C",
           "radii"
          ]
         ],
         "polygons": [
          [
           "O",
           "M",
           "B"
          ],
          [
           "O",
           "N",
           "C"
          ]
         ]
        },
        {
         "zh": "兩弦在圓心兩側，兩段距離相加才是梯形的高。",
         "en": "The chords lie on opposite sides of the centre. Add their distances for the trapezium height.",
         "mathLines": [
          "MN = 17\\text{ cm}",
          "\\text{Area} = \\frac{(24 + 10)(17)}{2} = 289\\text{ cm}^2"
         ],
         "ref": "(area of trapezium)",
         "polygons": [
          [
           "A",
           "B",
           "C",
           "D"
          ]
         ]
        },
        {
         "zh": "從 C 作垂線 CH 至 AB。兩股分別是半弦之差和梯形的高。",
         "en": "Drop CH perpendicular to AB. The two legs are the difference of the half-chords and the trapezium height.",
         "mathLines": [
          "BH=12-5=7,\\quad CH=17",
          "BC=\\sqrt{7^2+17^2}=13\\sqrt{2}\\text{ cm}"
         ],
         "ref": "(Pyth. thm.)",
         "show": [
          "H"
         ],
         "lines": [
          [
           "C",
           "H",
           "accent"
          ]
         ],
         "polygons": [
          [
           "B",
           "H",
           "C"
          ]
         ],
         "segmentLabels": [
          {
           "between": [
            "B",
            "C"
           ],
           "text": "13√2 cm",
           "dx": 12.0,
           "dy": 4.0
          }
         ],
         "final": true,
         "answer": "(a) OM = 5 cm, ON = 12 cm   (b) 289 cm²   (c) 13√2 cm",
         "arcs": [
          [
           "H",
           "B",
           "C",
           "90°",
           "claim",
           16
          ]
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
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "OM = 5\\text{ cm},\\; ON = 12\\text{ cm}",
        "OM = 12\\text{ cm},\\; ON = 5\\text{ cm}",
        "OM = 11\\text{ cm},\\; ON = 3\\text{ cm}",
        "OM = 5\\text{ cm},\\; ON = 8\\text{ cm}"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "119\\text{ cm}^2",
        "238\\text{ cm}^2",
        "289\\text{ cm}^2",
        "578\\text{ cm}^2"
       ],
       "answer": "C"
      },
      {
       "part": "(c)",
       "options": [
        "17\\text{ cm}",
        "13\\sqrt{2}\\text{ cm}",
        "\\sqrt{290}\\text{ cm}",
        "13\\sqrt{3}\\text{ cm}"
       ],
       "answer": "B"
      }
     ],
     "figures": [
      {
       "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"130.0\" cy=\"130.0\" r=\"84.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"52.5\" y1=\"97.7\" x2=\"207.5\" y2=\"97.7\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"207.5\" y1=\"97.7\" x2=\"162.3\" y2=\"207.5\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"162.3\" y1=\"207.5\" x2=\"97.7\" y2=\"207.5\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"97.7\" y1=\"207.5\" x2=\"52.5\" y2=\"97.7\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"130.0\" y1=\"97.7\" x2=\"130.0\" y2=\"207.5\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.15\" points=\"130.0,106.7 139.0,106.7 139.0,97.7\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.15\" points=\"130.0,198.5 139.0,198.5 139.0,207.5\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.25\" points=\"127.0,94.2 133.0,97.7 127.0,101.2\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.25\" points=\"127.0,204.0 133.0,207.5 127.0,211.0\"/><circle cx=\"130.0\" cy=\"130.0\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"140.0\" y=\"134.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"52.5\" cy=\"97.7\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"39.5\" y=\"91.7\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"207.5\" cy=\"97.7\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"219.5\" y=\"91.7\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"162.3\" cy=\"207.5\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"174.3\" y=\"218.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"97.7\" cy=\"207.5\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"85.7\" y=\"218.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"130.0\" cy=\"97.7\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"130.0\" y=\"87.7\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">M</text><circle cx=\"130.0\" cy=\"207.5\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"130.0\" y=\"220.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">N</text></svg>",
       "before": true,
       "step": 1,
       "caption": {
        "zh": "圓 $ABCD$ 內兩條位於圓心兩側的平行弦示意圖。",
        "en": "Diagram of circle $ABCD$ with parallel chords $AB$ and $CD$ on opposite sides of $O$."
       }
      }
     ]
    }
   ],
   "pages": []
  },
  {
   "id": "p1s2-2",
   "title": {
    "zh": "甲(2)部 · 第 9 至 12 題（30 分）",
    "en": "Section A(2) · Questions 9–12 (30 marks)"
   },
   "cards": [],
   "long": [
    {
     "id": "p1s2-q09",
     "type": "long",
     "topic": "p1s2",
     "unit": 10,
     "subtopic": "partial-variation",
     "difficulty": 3,
     "code": "P1S2-Q09",
     "source": "上學期考試模擬卷二（卷一長題）· 第 9 題",
     "stem": {
      "text": "The manufacturing cost of a circular glass tabletop of radius $r\\text{ cm}$ is $\\$C$. $C$ is partly constant and partly varies as $r^2$. When $r = 20$, $C = 620$ and when $r = 40$, $C = 1220$.",
      "en": "The manufacturing cost of a circular glass tabletop of radius $r\\text{ cm}$ is $\\$C$. $C$ is partly constant and partly varies as $r^2$. When $r = 20$, $C = 620$ and when $r = 40$, $C = 1220$.",
      "zh": "製作一張半徑為 $r\\text{ cm}$ 的圓形玻璃桌面的成本為 $C$ 元。$C$ 一部分為常數，另一部分隨 $r^2$ 正變。當 $r = 20$ 時，$C = 620$；當 $r = 40$ 時，$C = 1220$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 4,
       "text": "Find the manufacturing cost of a tabletop of radius $30\\text{ cm}$.",
       "en": "Find the manufacturing cost of a tabletop of radius $30\\text{ cm}$.",
       "zh": "求製作一張半徑為 $30\\text{ cm}$ 的桌面的成本。"
      },
      {
       "label": "(b)",
       "marks": 2,
       "text": "Someone claims that the manufacturing cost of one tabletop of radius $60\\text{ cm}$ is higher than the total manufacturing cost of two tabletops of radius $40\\text{ cm}$. Is the claim correct? Explain your answer.",
       "en": "Someone claims that the manufacturing cost of one tabletop of radius $60\\text{ cm}$ is higher than the total manufacturing cost of two tabletops of radius $40\\text{ cm}$. Is the claim correct? Explain your answer.",
       "zh": "有人宣稱製作一張半徑為 $60\\text{ cm}$ 的桌面的成本高於製作兩張半徑為 $40\\text{ cm}$ 的桌面的總成本。該宣稱是否正確？試解釋你的答案。"
      }
     ],
     "marks": 6,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 建立部分變關係並代入條件",
         "en": "Step 1 · (a) Set up partial variation equation"
        },
        "math": "C = k_1 + k_2 r^2\nk_1 + 400k_2 = 620\nk_1 + 1600k_2 = 1220",
        "zh": "成本包含固定部分。圓面積與半徑平方成正比，可把圓周率併入變分常數。設 $C = k_1 + k_2 r^2$（$k_1, k_2 \\ne 0$），代入 $r=20, C=620$ 及 $r=40, C=1220$。",
        "en": "There is a fixed cost. Since area scales with the square of the radius, absorb the circle constant into the coefficient. Let $C = k_1 + k_2 r^2$ ($k_1, k_2 \\ne 0$) and substitute $(20, 620)$ and $(40, 1220)$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 解常數並計算 r = 30 成本",
         "en": "Step 2 · (a) Solve constants and find C(30)"
        },
        "math": "1200k_2 = 600 \\Rightarrow k_2 = 0.5\nk_1 = 420\nC(30) = 420 + 0.5(30)^2 = 870",
        "zh": "相減消元得 $k_2 = 0.5$ 及 $k_1 = 420$；代入 $r = 30$ 得製作成本為 870 元。",
        "en": "Eliminating $k_1$ gives $k_2 = 0.5$ and $k_1 = 420$; thus $C(30) = 420 + 0.5(900) = 870$ dollars.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 比較一張 60 cm 與兩張 40 cm 成本",
         "en": "Step 3 · (b) Compare one 60 cm vs two 40 cm tabletops"
        },
        "math": "C(60) = 420 + 0.5(60)^2 = 2220\n2 \\times 1220 = 2440\n2220 < 2440",
        "zh": "一張 $60\\text{ cm}$ 桌面成本為 2220 元，而兩張 $40\\text{ cm}$ 桌面總成本為 2440 元，因為 $2220 < 2440$，所以該宣稱不正確。",
        "en": "One $60\\text{ cm}$ tabletop costs 2220 dollars while two $40\\text{ cm}$ tabletops cost 2440 dollars; since $2220 < 2440$, the claim is incorrect.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "忘記將 r 平方",
        "labelEn": "Using r instead of r²",
        "zh": "變分項目是 $r^2$，代入 $r=20, 40, 30, 60$ 時須寫 $400, 1600, 900, 3600$。",
        "en": "The term varies as $r^2$, so use $400, 1600, 900, 3600$, not $20, 40, 30, 60$."
       },
       {
        "label": "直接用半徑比例放大成本",
        "labelEn": "Scaling cost proportionally by (60/40)²",
        "zh": "因為存在固定成本 $k_1 = 420$，不可把 $C(40)$ 直接乘以 $(60/40)^2$，必須代回公式計算。",
        "en": "Because of the fixed constant $420$, you cannot scale $C(40)$ by $(60/40)^2$; evaluate the full formula."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "留意兩張桌面要計兩次固定成本",
         "en": "Fixed cost applies twice for two tabletops"
        },
        "zh": "兩張 $40\\text{ cm}$ 桌面含 $2\\times 420 = 840$ 固定成本與 $0.5\\times 2\\times 1600 = 1600$ 變動成本；一張 $60\\text{ cm}$ 只有 $420 + 1800 = 2220$，自然較便宜。",
        "en": "Two $40\\text{ cm}$ tabletops incur the fixed cost $420$ twice ($840 + 1600 = 2440$), exceeding $420 + 1800 = 2220$."
       }
      ],
      "tip": {
       "zh": "宣稱比較題一定要把兩邊確切金額算出來並列比較，切勿只憑直覺「半徑大所以貴」作答。",
       "en": "Always compute both total amounts explicitly and compare them directly rather than guessing by scaling."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "C = 870",
        "C = 920",
        "C = 840",
        "C = 900"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{Yes } (2220 > 2140)",
        "\\text{No } (2220 < 2440)",
        "\\text{Yes } (2440 > 2220)",
        "\\text{No } (1800 < 2440)"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "p1s2-q10",
     "type": "long",
     "topic": "p1s2",
     "unit": 6,
     "subtopic": "remainder-factor-theorem",
     "difficulty": 3,
     "code": "P1S2-Q10",
     "source": "上學期考試模擬卷二（卷一長題）· 第 10 題",
     "stem": {
      "text": "Let $p(x) = x^3 + ax^2 + bx - 12$, where $a$ and $b$ are constants. When $p(x)$ is divided by $x^2 - x - 2$, the remainder is $5x - 8$.",
      "en": "Let $p(x) = x^3 + ax^2 + bx - 12$, where $a$ and $b$ are constants. When $p(x)$ is divided by $x^2 - x - 2$, the remainder is $5x - 8$.",
      "zh": "設 $p(x) = x^3 + ax^2 + bx - 12$，其中 $a$ 及 $b$ 為常數。當 $p(x)$ 除以 $x^2 - x - 2$ 時，餘數為 $5x - 8$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 4,
       "text": "Find $a$ and $b$.",
       "en": "Find $a$ and $b$.",
       "zh": "求 $a$ 及 $b$。"
      },
      {
       "label": "(b)",
       "marks": 4,
       "text": "Find the quotient when $p(x)$ is divided by $x^2 - x - 2$, and hence solve the equation $p(x) = 5x - 8$.",
       "en": "Find the quotient when $p(x)$ is divided by $x^2 - x - 2$, and hence solve the equation $p(x) = 5x - 8$.",
       "zh": "求當 $p(x)$ 除以 $x^2 - x - 2$ 時所得的商式，並由此解方程 $p(x) = 5x - 8$。"
      }
     ],
     "marks": 8,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 分解除式並代入根求方程組",
         "en": "Step 1 · (a) Factorise divisor and apply Remainder Theorem"
        },
        "math": "x^2 - x - 2 = (x - 2)(x + 1)\np(2) = 5(2) - 8 = 2 \\Rightarrow 2a + b = 3\np(-1) = 5(-1) - 8 = -13 \\Rightarrow a - b = 0",
        "zh": "選使除式等於零的數值，商式一項便會消失，只餘題給的餘式。由除法算式 $p(x) = (x-2)(x+1)Q(x) + 5x - 8$，分別代入 $x = 2$ 與 $x = -1$ 得 $2a + b = 3$ 及 $a - b = 0$。",
        "en": "Use zeros of the divisor to cancel the quotient term and leave the given remainder. Using $p(x) = (x-2)(x+1)Q(x) + 5x - 8$, substituting $x = 2$ and $x = -1$ yields $2a + b = 3$ and $a - b = 0$.",
        "marking": "(2M)"
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 解聯立方程求 a 與 b",
         "en": "Step 2 · (a) Solve simultaneously for a and b"
        },
        "math": "3a = 3 \\Rightarrow a = 1,\\; b = 1",
        "zh": "兩式相加得 $3a = 3 \\Rightarrow a = 1$，代回得 $b = 1$。",
        "en": "Adding gives $3a = 3$, so $a = 1$ and $b = 1$.",
        "marking": "(2A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 先減去餘式求商式",
         "en": "Step 3 · (b) Subtract the remainder to find the quotient"
        },
        "math": "p(x)-(5x-8)=x^3+x^2-4x-4\n=x(x^2-x-2)+(2x^2-2x-4)\n=(x+2)(x^2-x-2)\nQ(x)=x+2",
        "zh": "先減去餘式。首項 $x^3$ 除以 $x^2$ 得 $x$，扣去 $x$ 倍除式後餘下 $2x^2-2x-4$，剛好是除式的兩倍，故商為 $x+2$。",
        "en": "Subtract the remainder. Dividing $x^3$ by $x^2$ gives $x$. Subtract $x$ times the divisor to leave $2x^2-2x-4$, twice the divisor. The quotient is $x+2$.",
        "marking": "(2M)"
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 寫出三個實根",
         "en": "Step 4 · (b) State all three roots"
        },
        "math": "p(x)=5x-8\\iff p(x)-(5x-8)=0\n(x-2)(x+1)(x+2)=0\nx=2,\\;-1\\text{ or }-2",
        "zh": "現在才用指定方程，令上一步的乘積等於零。三個一次因式各給一個根。",
        "en": "Now impose the given equation by setting the product equal to zero. Each linear factor gives one root.",
        "marking": "(2A)"
       }
      ],
      "traps": [
       {
        "label": "忘記把 x = 2 和 x = -1 同時代入餘式 5x - 8",
        "labelEn": "Setting p(2)=0 instead of p(2)=5(2)-8",
        "zh": "除式是二次多項式，餘式是一次式 $5x - 8$，因此 $p(2) = 5(2)-8 = 2$ 及 $p(-1) = 5(-1)-8 = -13$，並非 $0$。",
        "en": "Evaluate $5x - 8$ at $x=2$ and $x=-1$ to get $2$ and $-13$, not $0$."
       },
       {
        "label": "在 (b) 中解 p(x) = 0 而非 p(x) = 5x - 8",
        "labelEn": "Solving p(x) = 0 instead of p(x) = 5x - 8",
        "zh": "$p(x) = 5x - 8 \\iff p(x) - (5x - 8) = 0 \\iff (x^2 - x - 2)Q(x) = 0$，直接沿用 (b) 前半的除式與商式。",
        "en": "Rewrite $p(x) = 5x - 8$ as $p(x) - (5x - 8) = (x^2 - x - 2)Q(x) = 0$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "比較首末項秒出商式 Q(x) = x + 2",
         "en": "Match leading and constant terms for Q(x)"
        },
        "zh": "$p(x) - (5x - 8) = (x^2 - x - 2)(x + k)$ 中常數項 $-12 - (-8) = -4 = (-2)k \\Rightarrow k = 2$，商式即為 $x + 2$！",
        "en": "In $p(x) - (5x-8) = (x^2-x-2)(x+k)$, matching the constant term $-4 = -2k$ gives $k = 2$ immediately."
       }
      ],
      "tip": {
       "zh": "二次除式有兩個相異實根時，把兩根分別代入除法恆等式，商式那一項便會消失。",
       "en": "When a quadratic divisor has two distinct real roots, substitute each into the division identity to eliminate the term containing the quotient."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "a = 1,\\; b = 1",
        "a = -1,\\; b = 5",
        "a = 2,\\; b = -1",
        "a = 1,\\; b = -1"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "Q(x) = x - 2,\\; x = \\pm 2,\\; -1",
        "Q(x) = x + 2,\\; x = 2,\\; -1,\\; -2",
        "Q(x) = x + 6,\\; x = 2,\\; -1,\\; -6",
        "Q(x) = x + 2,\\; x = -2,\\; 1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "p1s2-q11",
     "type": "long",
     "topic": "p1s2",
     "unit": 13,
     "subtopic": "circles-and-tangents",
     "difficulty": 3,
     "code": "P1S2-Q11",
     "source": "上學期考試模擬卷二（卷一長題）· 第 11 題",
     "stem": {
      "text": "In the figure, $PA$ and $PC$ are the tangents to the circle $ABCD$ at $A$ and $C$ respectively. It is given that $AB // PC$ and $\\angle APC = 44^\\circ$.",
      "en": "In the figure, $PA$ and $PC$ are the tangents to the circle $ABCD$ at $A$ and $C$ respectively. It is given that $AB // PC$ and $\\angle APC = 44^\\circ$.",
      "zh": "圖中，$PA$ 及 $PC$ 分別是圓 $ABCD$ 於 $A$ 及 $C$ 的切線。已知 $AB // PC$ 及 $\\angle APC = 44^\\circ$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 4,
       "text": "Find $\\angle ABC$.",
       "en": "Find $\\angle ABC$.",
       "zh": "求 $\\angle ABC$。"
      },
      {
       "label": "(b)",
       "marks": 4,
       "text": "Find $\\angle ACB$ and $\\angle ADC$.",
       "en": "Find $\\angle ACB$ and $\\angle ADC$.",
       "zh": "求 $\\angle ACB$ 及 $\\angle ADC$。"
      }
     ],
     "marks": 8,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 用等切線與交錯弓形圓周角求 ∠ABC",
         "en": "Step 1 · (a) Use equal tangents and alternate segment"
        },
        "math": "PA = PC\n\\angle PCA = \\frac{180^\\circ - 44^\\circ}{2} = 68^\\circ\n\\angle ABC = \\angle PCA = 68^\\circ",
        "zh": "兩條切線來自同一外點 P，先連 AC，把已知頂角轉成底角。由切線性質 $PA = PC$，等腰 $\\triangle PAC$ 底角 $\\angle PCA = 68^\\circ$；再由交錯弓形圓周角得 $\\angle ABC = \\angle PCA = 68^\\circ$。",
        "en": "Both tangents start at P. Join AC to turn the given apex angle into a base angle. By tangent properties, $PA = PC$, so $\\angle PCA = 68^\\circ$; by the angle in the alternate segment, $\\angle ABC = \\angle PCA = 68^\\circ$.",
        "marking": "(2M+2A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 用平行線與內角和求 ∠ACB",
         "en": "Step 2 · (b) Use parallel lines and △ABC angle sum"
        },
        "math": "\\angle BAC = \\angle PCA = 68^\\circ\n\\angle ACB = 180^\\circ - 68^\\circ - 68^\\circ = 44^\\circ",
        "zh": "由於 $AB // PC$，內錯角 $\\angle BAC = \\angle PCA = 68^\\circ$；於 $\\triangle ABC$ 內角和得 $\\angle ACB = 44^\\circ$。",
        "en": "Since $AB // PC$, alternate angles give $\\angle BAC = \\angle PCA = 68^\\circ$; in $\\triangle ABC$, $\\angle ACB = 44^\\circ$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 用圓內接四邊形求 ∠ADC",
         "en": "Step 3 · (b) Use cyclic quadrilateral ABCD for ∠ADC"
        },
        "math": "\\angle ADC = 180^\\circ - 68^\\circ = 112^\\circ",
        "zh": "四邊形 $ABCD$ 為圓內接四邊形，對角互補，故 $\\angle ADC = 180^\\circ - \\angle ABC = 112^\\circ$。",
        "en": "In cyclic quadrilateral $ABCD$, opposite angles are supplementary: $\\angle ADC = 180^\\circ - 68^\\circ = 112^\\circ$.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "把 ∠ADC 誤當作等於 ∠ABC",
        "labelEn": "Assuming ∠ADC = ∠ABC",
        "zh": "圓內接四邊形對角之和為 $180^\\circ$（互補），並不是相等，故 $\\angle ADC = 180^\\circ - 68^\\circ = 112^\\circ$。",
        "en": "Opposite angles in a cyclic quadrilateral are supplementary ($180^\\circ - 68^\\circ = 112^\\circ$), not equal."
       },
       {
        "label": "錯認交錯弓形圓周角對應頂點",
        "labelEn": "Misidentifying the alternate segment angle",
        "zh": "切線 $PC$ 與弦 $AC$ 所夾之角 $\\angle PCA$ 對應優弧上的 $\\angle ABC$，而非劣弧上的 $\\angle ADC$。",
        "en": "The acute angle $\\angle PCA$ between tangent $PC$ and chord $AC$ equals $\\angle ABC$ in the major arc, not $\\angle ADC$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "連接圓心 O 雙重驗算",
         "en": "Verify via centre O"
        },
        "zh": "設圓心為 $O$，則 $\\angle AOC = 180^\\circ - 44^\\circ = 136^\\circ$，故 $\\angle ABC = \\frac{136^\\circ}{2} = 68^\\circ$，優弧圓心角 $224^\\circ \\Rightarrow \\angle ADC = 112^\\circ$。",
        "en": "With centre $O$, $\\angle AOC = 180^\\circ - 44^\\circ = 136^\\circ$, so $\\angle ABC = 68^\\circ$ and $\\angle ADC = \\frac{224^\\circ}{2} = 112^\\circ$."
       }
      ],
      "tip": {
       "zh": "見到同一外點引出的兩條切線，先連接兩個切點，找出等腰三角形的底角。",
       "en": "For two tangents from the same point, join the points of contact to find the base angles of an isosceles triangle."
      },
      "anim": {
       "points": {
        "O": {
         "centre": true,
         "hidden": true
        },
        "A": {
         "at": 71.306111
        },
        "B": {
         "at": 159.306111
        },
        "C": {
         "at": 295.306111
        },
        "D": {
         "at": 11.306111
        },
        "P": {
         "at": 3.306111,
         "r": 2.669467
        }
       },
       "segments": [
        [
         "P",
         "A"
        ],
        [
         "P",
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
        "zh": "$PA$ 與 $PC$ 切圓 $ABCD$ 於 $A$ 及 $C$，$AB // PC$ 且 $\\angle APC = 44^\\circ$，求 $\\angle ABC$、$\\angle ACB$ 與 $\\angle ADC$。",
        "en": "$PA$ and $PC$ are tangents at $A$ and $C$ with $AB // PC$ and $\\angle APC = 44^\\circ$. Find $\\angle ABC$, $\\angle ACB$ and $\\angle ADC$."
       },
       "givens": {
        "parallel": [
         [
          "A",
          "B"
         ],
         [
          "C",
          "P"
         ]
        ],
        "arcs": [
         [
          "P",
          "C",
          "A",
          "44°",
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
         "zh": "同一外點的切線等長，先求等腰三角形底角，再利用交錯弓形。",
         "en": "Equal tangents give equal base angles. Transfer the angle to the alternate segment.",
         "mathLines": [
          "\\angle PCA = \\frac{180^\\circ - 44^\\circ}{2} = 68^\\circ",
          "\\angle ABC = \\angle PCA = 68^\\circ"
         ],
         "ref": "(tangent properties; ∠ in alt. segment)",
         "ticks": [
          [
           "P",
           "A",
           1
          ],
          [
           "P",
           "C",
           1
          ]
         ],
         "arcs": [
          [
           "C",
           "P",
           "A",
           "68°",
           "accent",
           26
          ],
          [
           "B",
           "A",
           "C",
           "68°",
           "claim",
           26
          ]
         ]
        },
        {
         "zh": "AB 平行 PC，利用內錯角把角移到 A，便可在三角形 ABC 求餘角。",
         "en": "Since AB is parallel to PC, use alternate angles at A, then find the remaining angle in triangle ABC.",
         "mathLines": [
          "\\angle BAC = 68^\\circ",
          "\\angle ACB = 180^\\circ - 68^\\circ - 68^\\circ = 44^\\circ"
         ],
         "ref": "(alt. ∠s, AB // PC; ∠ sum of △)",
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
           "68°",
           "accent",
           26
          ],
          [
           "C",
           "A",
           "B",
           "44°",
           "claim",
           28
          ]
         ]
        },
        {
         "zh": "B、D 在圓內接四邊形中相對，兩角互補。",
         "en": "B and D are opposite vertices of the cyclic quadrilateral, so their angles are supplementary.",
         "mathLines": [
          "\\angle ADC = 180^\\circ - 68^\\circ = 112^\\circ"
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
           "D",
           "A",
           "C",
           "112°",
           "claim",
           24
          ]
         ],
         "final": true,
         "answer": "(a) 68°   (b) ∠ACB = 44°, ∠ADC = 112°"
        }
       ],
       "cx": 133.677,
       "cy": 204.0,
       "r": 91.677,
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
        "44^\\circ",
        "68^\\circ",
        "112^\\circ",
        "56^\\circ"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\angle ACB = 44^\\circ,\\; \\angle ADC = 112^\\circ",
        "\\angle ACB = 68^\\circ,\\; \\angle ADC = 112^\\circ",
        "\\angle ACB = 44^\\circ,\\; \\angle ADC = 68^\\circ",
        "\\angle ACB = 46^\\circ,\\; \\angle ADC = 136^\\circ"
       ],
       "answer": "A"
      }
     ],
     "figures": [
      {
       "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"80.0\" cy=\"132.0\" r=\"60.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"240.2\" y1=\"132.0\" x2=\"102.5\" y2=\"76.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"240.2\" y1=\"132.0\" x2=\"102.5\" y2=\"187.6\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"102.5\" y1=\"76.4\" x2=\"25.2\" y2=\"107.6\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"25.2\" y1=\"107.6\" x2=\"102.5\" y2=\"187.6\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"102.5\" y1=\"187.6\" x2=\"139.4\" y2=\"123.6\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"139.4\" y1=\"123.6\" x2=\"102.5\" y2=\"76.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"102.5\" y1=\"76.4\" x2=\"102.5\" y2=\"187.6\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 219.8,140.2 A 22.0,22.0 0 0 1 219.8,123.8\"/><text x=\"205.2\" y=\"136.0\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">44°</text><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.25\" points=\"67.9,94.1 61.1,93.1 65.3,87.6\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.25\" points=\"167.2,157.7 174.1,158.7 169.9,164.2\"/><circle cx=\"102.5\" cy=\"76.4\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"105.5\" y=\"64.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"25.2\" cy=\"107.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"12.2\" y=\"107.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"102.5\" cy=\"187.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"104.5\" y=\"202.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"139.4\" cy=\"123.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"151.4\" y=\"120.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"240.2\" cy=\"132.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"240.2\" y=\"118.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text></svg>",
       "before": true,
       "step": 1,
       "caption": {
        "zh": "圓 $ABCD$ 與兩條切線 $PA, PC$ 示意圖。",
        "en": "Diagram of circle $ABCD$ with tangents $PA$ and $PC$."
       }
      }
     ]
    },
    {
     "id": "p1s2-q12",
     "type": "long",
     "topic": "p1s2",
     "unit": 18,
     "subtopic": "permutations-and-probability",
     "difficulty": 3,
     "code": "P1S2-Q12",
     "source": "上學期考試模擬卷二（卷一長題）· 第 12 題",
     "stem": {
      "text": "$4$ boys and $3$ girls are randomly arranged in a row to take a photo.",
      "en": "$4$ boys and $3$ girls are randomly arranged in a row to take a photo.",
      "zh": "將 $4$ 名男生及 $3$ 名女生隨機排成一列拍照。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 2,
       "text": "Find the number of ways of arranging the $7$ students.",
       "en": "Find the number of ways of arranging the $7$ students.",
       "zh": "求這 $7$ 名學生排隊的方法數目。"
      },
      {
       "label": "(b)",
       "marks": 3,
       "text": "Find the probability that all $3$ girls stand next to each other.",
       "en": "Find the probability that all $3$ girls stand next to each other.",
       "zh": "求所有 $3$ 名女生排在一起的概率。"
      },
      {
       "label": "(c)",
       "marks": 3,
       "text": "Find the probability that no two girls stand next to each other.",
       "en": "Find the probability that no two girls stand next to each other.",
       "zh": "求沒有兩名女生相鄰而排的概率。"
      }
     ],
     "marks": 8,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 無限制全排列",
         "en": "Step 1 · (a) Total permutations of 7 students"
        },
        "math": "7! = 5040",
        "zh": "$7$ 名不同學生排成一列，總排列數為 $7! = 5040$。",
        "en": "Arranging $7$ distinct students in a row gives $7! = 5040$ ways.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 捆綁法求女生相鄰概率",
         "en": "Step 2 · (b) Bundle method for girls together"
        },
        "math": "P = \\frac{5! \\times 3!}{7!} = \\frac{720}{5040} = \\frac{1}{7}",
        "zh": "把 $3$ 名女生綁成 $1$ 個整體，與 $4$ 名男生共 $5$ 組作全排列 $5!$，內部再排 $3!$，除以 $7!$ 得 $\\frac{1}{7}$。",
        "en": "Treat the $3$ girls as $1$ block ($5!$ arrangements) and permute the girls internally ($3!$): $P = \\frac{5!\\times 3!}{7!} = \\frac{1}{7}$.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (c) 插空法求女生不相鄰概率",
         "en": "Step 3 · (c) Gap-insertion method for no adjacent girls"
        },
        "math": "P = \\frac{4! \\times P^5_3}{7!} = \\frac{24 \\times 60}{5040} = \\frac{2}{7}",
        "zh": "不相鄰要求每個空隙最多容納一名女生，包括隊首和隊尾。先排 $4$ 名男生（$4!$ 種），產生前後共 $5$ 個空位；從中選 $3$ 個空位排入 $3$ 名女生（$P^5_3$），得概率 $\\frac{2}{7}$。",
        "en": "For no adjacent girls, allow at most one girl per gap, including the two ends. Arrange $4$ boys ($4!$) creating $5$ gaps, then place $3$ girls into $3$ gaps ($P^5_3$): $P = \\frac{24\\times 60}{5040} = \\frac{2}{7}$.",
        "marking": "(2M+1A)"
       }
      ],
      "traps": [
       {
        "label": "直接用 1 減「全排在一起」當作「不相鄰」",
        "labelEn": "Taking 1 - P(all together) for 'no two adjacent'",
        "zh": "$1 - \\frac{1}{7} = \\frac{6}{7}$ 包含了「恰好 $2$ 名女生相鄰」的情況，並不是「沒有兩名相鄰」，必須用插空法！",
        "en": "$1 - \\frac{1}{7}$ still allows $2$ girls to be adjacent; 'no two girls adjacent' requires the gap method."
       },
       {
        "label": "捆綁法忘記乘以內部排列 3!",
        "labelEn": "Forgetting 3! inside the bundle",
        "zh": "$3$ 名女生各有先後次序，整體排好後還要乘 $3!$。",
        "en": "The $3$ girls can be ordered among themselves in $3!$ ways inside the block."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "快速驗算",
         "en": "Quick check"
        },
        "zh": "只看三名女生佔用的位置，共 $35$ 種。連續三位有五種，不相鄰有 $C^5_3=10$ 種，故得 $5/35,10/35$。",
        "en": "Of the $35$ sets of positions for three girls, five are consecutive and $C^5_3=10$ are separated. The probabilities are $5/35,10/35$."
       }
      ],
      "tip": {
       "zh": "「全部相鄰」要把整組捆綁再排組內次序，「互不相鄰」則每個空位最多放一人。",
       "en": "For a group together, arrange the block and its members. To keep them all apart, put at most one member in each gap."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "5040",
        "720",
        "1440",
        "2520"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "\\frac{1}{7}",
        "\\frac{1}{42}",
        "\\frac{2}{7}",
        "\\frac{5}{42}"
       ],
       "answer": "A"
      },
      {
       "part": "(c)",
       "options": [
        "\\frac{6}{7}",
        "\\frac{2}{7}",
        "\\frac{1}{7}",
        "\\frac{3}{7}"
       ],
       "answer": "B"
      }
     ]
    }
   ],
   "pages": []
  },
  {
   "id": "p1s2-3",
   "title": {
    "zh": "乙部 · 第 13 至 15 題（30 分）",
    "en": "Section B · Questions 13–15 (30 marks)"
   },
   "cards": [],
   "long": [
    {
     "id": "p1s2-q13",
     "type": "long",
     "topic": "p1s2",
     "unit": 11,
     "subtopic": "quadratic-inequalities",
     "difficulty": 4,
     "code": "P1S2-Q13",
     "source": "上學期考試模擬卷二（卷一長題）· 第 13 題",
     "stem": {
      "text": "Consider a rectangular flowerbed built against a straight wall using $15\\text{ m}$ of fencing for the three remaining sides.",
      "en": "Consider a rectangular flowerbed built against a straight wall using $15\\text{ m}$ of fencing for the three remaining sides.",
      "zh": "考慮以 $15\\text{ m}$ 長的圍欄靠著一幅直牆圍出一個三面圍邊的長方形花圃。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 3,
       "text": "Solve the inequality $2x^2 - 15x + 25 \\le 0$.",
       "en": "Solve the inequality $2x^2 - 15x + 25 \\le 0$.",
       "zh": "解不等式 $2x^2 - 15x + 25 \\le 0$。"
      },
      {
       "label": "(b)",
       "marks": 4,
       "text": "Each side of the flowerbed perpendicular to the wall has length $x\\text{ m}$. If the area of the flowerbed is at least $25\\text{ m}^2$ and the side parallel to the wall is at least $6\\text{ m}$ long, find the range of possible values of $x$.",
       "en": "Each side of the flowerbed perpendicular to the wall has length $x\\text{ m}$. If the area of the flowerbed is at least $25\\text{ m}^2$ and the side parallel to the wall is at least $6\\text{ m}$ long, find the range of possible values of $x$.",
       "zh": "已知花圃兩條垂直於牆的邊長均為 $x\\text{ m}$。若花圃的面積不少於 $25\\text{ m}^2$，且平行於牆的一邊長度不少於 $6\\text{ m}$，求 $x$ 的可能值範圍。"
      }
     ],
     "marks": 7,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 十字相乘因式分解並求閉區間解",
         "en": "Step 1 · (a) Factorise and solve quadratic inequality"
        },
        "math": "2x^2-10x-5x+25\\le0\n(2x-5)(x-5)\\le0\n\\frac52\\le x\\le5",
        "zh": "十字相乘得 $(2x - 5)(x - 5) \\le 0$，開口向上小於等於零取兩根之間（含端點），即 $\\frac{5}{2} \\le x \\le 5$。",
        "en": "Factorising gives $(2x - 5)(x - 5) \\le 0$, so $\\frac{5}{2} \\le x \\le 5$.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 根據面積與牆邊長度列兩條不等式",
         "en": "Step 2 · (b) Set up area and length inequalities"
        },
        "math": "x(15-2x)\\ge25\n-2x^2+15x-25\\ge0\n2x^2-15x+25\\le0\n15-2x\\ge6\\Rightarrow -2x\\ge-9\nx\\le\\frac92",
        "zh": "兩條垂直牆的邊共用去 $2x$，餘下 $15-2x$ 是平行邊。面積不少於 $25$，整理後乘 $-1$ 要轉號。另要求平行邊至少長 $6$，除以 $-2$ 時也要轉號。",
        "en": "The two sides perpendicular to the wall use $2x$, leaving $15-2x$ for the parallel side. For area at least $25$, reverse the sign when multiplying by $-1$. For parallel length at least $6$, reverse it again when dividing that inequality by $-2$.",
        "marking": "(2M)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 取交集寫出 x 範圍",
         "en": "Step 3 · (b) Intersect ranges from (a) and length limit"
        },
        "math": "\\frac{5}{2} \\le x \\le 5 \\text{ and } x \\le \\frac{9}{2}\n\\Rightarrow \\frac{5}{2} \\le x \\le \\frac{9}{2}",
        "zh": "結合 (a) 的結果 $\\frac{5}{2} \\le x \\le 5$ 與 $x \\le \\frac{9}{2}$，取交集得 $\\frac{5}{2} \\le x \\le \\frac{9}{2}$。",
        "en": "Intersecting $\\frac{5}{2} \\le x \\le 5$ with $x \\le \\frac{9}{2}$ yields $\\frac{5}{2} \\le x \\le \\frac{9}{2}$.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "忘記減去兩條垂直邊長，把平行邊誤寫成 15 - x",
        "labelEn": "Writing 15 - x instead of 15 - 2x",
        "zh": "花圃有兩條垂直於牆的邊各長 $x\\text{ m}$，故平行於牆的邊長是 $15 - 2x$，不是 $15 - x$。",
        "en": "Two sides are perpendicular to the wall, so the remaining side is $15 - 2x$, not $15 - x$."
       },
       {
        "label": "忘記考慮平行邊長度 >= 6 m 而直接抄 (a) 的 5/2 <= x <= 5",
        "labelEn": "Ignoring 15 - 2x >= 6",
        "zh": "當 $x = 5$ 時平行邊只長 $5\\text{ m} < 6\\text{ m}$，不合題意，上界必須收窄至 $\\frac{9}{2}$。",
        "en": "At $x = 5$, the parallel side is only $5\\text{ m} < 6\\text{ m}$, so the upper bound tightens to $\\frac{9}{2}$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "代入邊界 x = 2.5 與 x = 4.5 驗算面積",
         "en": "Check endpoints x = 2.5 and x = 4.5"
        },
        "zh": "$x=2.5$ 時平行邊為 $10\\text{ m}$，面積 $2.5\\times 10=25\\text{ m}^2$；$x=4.5$ 時平行邊為 $6\\text{ m}$，面積 $4.5\\times 6=27\\ge 25\\text{ m}^2$，兩個端點皆吻合！",
        "en": "At $x=2.5$, side $=10$, area $=25$; at $x=4.5$, side $=6$, area $=27 \\ge 25$. Both boundaries match!"
       }
      ],
      "tip": {
       "zh": "應用題中出現 (a) 的完全一樣不等式時，只需把文字條件整理成該式，並同時檢查邊長本身的額外限制。",
       "en": "When (b) reuses the quadratic inequality from (a), verify both the rearranged area condition and the extra side-length constraint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "\\frac{5}{2} \\le x \\le 5",
        "x \\le \\frac{5}{2} \\text{ or } x \\ge 5",
        "-5 \\le x \\le -\\frac{5}{2}",
        "\\frac{5}{2} < x < 5"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "\\frac{5}{2} \\le x \\le 5",
        "3 \\le x \\le \\frac{9}{2}",
        "\\frac{5}{2} \\le x \\le \\frac{9}{2}",
        "x \\le \\frac{9}{2}"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "p1s2-q14",
     "type": "long",
     "topic": "p1s2",
     "unit": 17,
     "subtopic": "conditional-and-compound-probability",
     "difficulty": 4,
     "code": "P1S2-Q14",
     "source": "上學期考試模擬卷二（卷一長題）· 第 14 題",
     "stem": {
      "text": "In a basketball free-throw challenge, Alan and Ben take free throws. The outcomes of all shots are independent. For each shot, the probabilities that Alan and Ben score are $\\frac{3}{4}$ and $\\frac{2}{3}$ respectively.",
      "en": "In a basketball free-throw challenge, Alan and Ben take free throws. The outcomes of all shots are independent. For each shot, the probabilities that Alan and Ben score are $\\frac{3}{4}$ and $\\frac{2}{3}$ respectively.",
      "zh": "阿倫與阿明參加一項籃球罰球挑戰，所有投籃的結果互相獨立。每次投籃中，阿倫及阿明命中的概率分別為 $\\frac{3}{4}$ 及 $\\frac{2}{3}$。"
     },
     "parts": [
      {
       "label": "(a)(i)",
       "marks": 2,
       "text": "Alan and Ben each take $2$ shots. Find the probability that Alan scores on both shots.",
       "en": "Alan and Ben each take $2$ shots. Find the probability that Alan scores on both shots.",
       "zh": "阿倫與阿明各投籃 $2$ 次。求阿倫兩次均命中的概率。"
      },
      {
       "label": "(a)(ii)",
       "marks": 3,
       "text": "Find the probability that Alan scores strictly more times than Ben in (a)(i).",
       "en": "Find the probability that Alan scores strictly more times than Ben in (a)(i).",
       "zh": "求在 (a)(i) 中阿倫命中次數嚴格多於阿明的概率。"
      },
      {
       "label": "(b)(i)",
       "marks": 3,
       "text": "They now play a $3$-shot round in the order: Alan shoots 1st, Ben shoots 2nd, and Alan shoots 3rd. The round ends immediately once a player scores and that player wins; if all $3$ shots miss, the round ends in a draw. Find the probability that Alan wins the round.",
       "en": "They now play a $3$-shot round in the order: Alan shoots 1st, Ben shoots 2nd, and Alan shoots 3rd. The round ends immediately once a player scores and that player wins; if all $3$ shots miss, the round ends in a draw. Find the probability that Alan wins the round.",
       "zh": "二人現改玩一回合最多 $3$ 球的賽事，順序為：阿倫投第 $1$ 球、阿明投第 $2$ 球、阿倫投第 $3$ 球。一旦有球員命中，比賽立即結束並由該球員勝出；若 $3$ 球全失則作和局。求阿倫贏得該回合的概率。"
      },
      {
       "label": "(b)(ii)",
       "marks": 3,
       "text": "Given that the $3$-shot round in (b)(i) does not end in a draw, find the probability that Alan wins the round.",
       "en": "Given that the $3$-shot round in (b)(i) does not end in a draw, find the probability that Alan wins the round.",
       "zh": "已知 (b)(i) 的回合沒有以和局結束，求阿倫贏得該回合的概率。"
      }
     ],
     "marks": 11,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a)(i) 阿倫兩投皆中概率",
         "en": "Step 1 · (a)(i) Probability Alan scores both shots"
        },
        "math": "P = \\left(\\frac{3}{4}\\right)^2 = \\frac{9}{16}",
        "zh": "兩次投籃相互獨立，均命中的概率為 $\\left(\\frac{3}{4}\\right)^2 = \\frac{9}{16}$。",
        "en": "Shots are independent, so $P = \\left(\\frac{3}{4}\\right)^2 = \\frac{9}{16}$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (a)(ii) 枚舉阿倫勝出阿明的三組情況",
         "en": "Step 2 · (a)(ii) List cases where Alan > Ben"
        },
        "math": "P(A=1)=2(3/4)(1/4)=3/8\nP(A=1,B=0)=(3/8)(1/9)=1/24\nP(B\\le1)=1-(2/3)^2=5/9\nP(A=2,B\\le1)=(9/16)(5/9)=5/16\n1/24+5/16=17/48",
        "zh": "以兩人命中次數記錄結果。阿倫只中一次，必須是 $(1,0)$，而他可先中或後中。若他兩次全中，阿明可中零或一次，概率是 $1-(2/3)^2$。兩類互斥，最後相加。",
        "en": "Record scores as ordered pairs. One hit by Alan requires $(1,0)$, with either shot scoring. If he scores twice, Ben may score zero or once, with probability $1-(2/3)^2$. Add the two disjoint cases.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b)(i) 第 1 球或第 3 球勝出之和",
         "en": "Step 3 · (b)(i) Alan wins on shot 1 or shot 3"
        },
        "math": "P(\\text{A wins}) = \\frac{3}{4} + \\frac{1}{4}\\cdot\\frac{1}{3}\\cdot\\frac{3}{4}\n= \\frac{3}{4} + \\frac{1}{16} = \\frac{13}{16}",
        "zh": "阿倫可於第 $1$ 球直接勝出（$\\frac{3}{4}$），或第 $1$、$2$ 球皆失手後於第 $3$ 球命中勝出（$\\frac{1}{4}\\times\\frac{1}{3}\\times\\frac{3}{4}=\\frac{1}{16}$），共 $\\frac{13}{16}$。",
        "en": "Alan wins on shot 1 ($\\frac{3}{4}$) or after both miss shots 1–2 and Alan scores shot 3 ($\\frac{1}{4}\\cdot\\frac{1}{3}\\cdot\\frac{3}{4}$), giving $\\frac{13}{16}$.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 4 步 · (b)(ii) 非和局條件下阿倫勝出概率",
         "en": "Step 4 · (b)(ii) Conditional probability given no draw"
        },
        "math": "P(\\text{not draw}) = 1 - \\frac{1}{4}\\cdot\\frac{1}{3}\\cdot\\frac{1}{4} = \\frac{47}{48}\nP(A \\mid \\text{not draw}) = \\frac{13/16}{47/48} = \\frac{39}{47}",
        "zh": "「非和局」把三球全失的 $1/48$ 剔除。阿倫勝出的 $13/16=39/48$ 全部屬於非和局，故在餘下 $47$ 份中佔 $39$ 份。",
        "en": "Exclude the draw, three misses with probability $1/48$. Every Alan win belongs to the remaining outcomes. His $13/16=39/48$ represents $39$ of the remaining $47$ parts.",
        "marking": "(2M+1A)"
       }
      ],
      "traps": [
       {
        "label": "(a)(ii) 算 A = 1 時漏乘組合數 C(2,1) = 2",
        "labelEn": "Omitting factor 2 for P(A = 1)",
        "zh": "$2$ 次投籃中恰中 $1$ 次有「中失」與「失中」兩種順序，故 $P(A=1) = 2\\cdot\\frac{3}{4}\\cdot\\frac{1}{4} = \\frac{3}{8}$。",
        "en": "Exactly $1$ hit in $2$ shots can happen as hit-miss or miss-hit, so multiply by $2$."
       },
       {
        "label": "(b)(i) 誤以為第 2 球阿明必定要命中或沒算阿明失手 1/3",
        "labelEn": "Using 2/3 instead of 1/3 for Ben missing shot 2",
        "zh": "要讓比賽進入第 $3$ 球，阿明在第 $2$ 球必須射失，概率是 $1 - \\frac{2}{3} = \\frac{1}{3}$。",
        "en": "To reach shot 3, Ben must MISS shot 2, which has probability $1 - \\frac{2}{3} = \\frac{1}{3}$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "快速驗算",
         "en": "Quick check"
        },
        "zh": "阿明勝出的概率為 $(1/4)(2/3)=8/48$。只比較勝出的兩人，阿倫佔 $39/(39+8)=39/47$。",
        "en": "Ben wins with probability $(1/4)(2/3)=8/48$. Among wins only, Alan has $39/(39+8)=39/47$."
       }
      ],
      "tip": {
       "zh": "比較兩人的命中次數時，先按其中一人的命中次數分行，再列出另一人可勝出的次數。",
       "en": "To compare scores, make one row for each possible score of one player and list the winning scores of the other."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)(i)",
       "options": [
        "\\frac{9}{16}",
        "\\frac{3}{8}",
        "\\frac{3}{4}",
        "\\frac{1}{16}"
       ],
       "answer": "A"
      },
      {
       "part": "(a)(ii)",
       "options": [
        "\\frac{1}{3}",
        "\\frac{17}{48}",
        "\\frac{5}{16}",
        "\\frac{3}{8}"
       ],
       "answer": "B"
      },
      {
       "part": "(b)(i)",
       "options": [
        "\\frac{3}{4}",
        "\\frac{7}{8}",
        "\\frac{13}{16}",
        "\\frac{5}{8}"
       ],
       "answer": "C"
      },
      {
       "part": "(b)(ii)",
       "options": [
        "\\frac{13}{16}",
        "\\frac{37}{47}",
        "\\frac{40}{47}",
        "\\frac{39}{47}"
       ],
       "answer": "D"
      }
     ]
    },
    {
     "id": "p1s2-q15",
     "type": "long",
     "topic": "p1s2",
     "unit": 13,
     "subtopic": "circles-and-tangents-proof",
     "difficulty": 5,
     "code": "P1S2-Q15",
     "source": "上學期考試模擬卷二（卷一長題）· 第 15 題",
     "stem": {
      "text": "In the figure, $O$ is the centre of the circle $ABD$ and $AB$ is a diameter. $M$ is the mid-point of $AD$. $AD$ produced meets the tangent to the circle at $B$ at $E$.",
      "en": "In the figure, $O$ is the centre of the circle $ABD$ and $AB$ is a diameter. $M$ is the mid-point of $AD$. $AD$ produced meets the tangent to the circle at $B$ at $E$.",
      "zh": "圖中，$O$ 是圓 $ABD$ 的圓心，且 $AB$ 為一條直徑。$M$ 是 $AD$ 的中點。$AD$ 的延長線與圓於 $B$ 的切線相交於 $E$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 3,
       "text": "Show that $\\triangle ABD \\sim \\triangle AEB$.",
       "en": "Show that $\\triangle ABD \\sim \\triangle AEB$.",
       "zh": "證明 $\\triangle ABD \\sim \\triangle AEB$。"
      },
      {
       "label": "(b)",
       "marks": 3,
       "text": "Show that $O, M, E$ and $B$ are concyclic.",
       "en": "Show that $O, M, E$ and $B$ are concyclic.",
       "zh": "證明 $O$、$M$、$E$ 及 $B$ 共圓。"
      },
      {
       "label": "(c)",
       "marks": 6,
       "text": "If $AD = 16\\text{ cm}$ and $DE = 9\\text{ cm}$, find (i) the radius of the circle $ABD$, (ii) the area of the quadrilateral $OMEB$.",
       "en": "If $AD = 16\\text{ cm}$ and $DE = 9\\text{ cm}$, find (i) the radius of the circle $ABD$, (ii) the area of the quadrilateral $OMEB$.",
       "zh": "若 $AD = 16\\text{ cm}$ 及 $DE = 9\\text{ cm}$，求 (i) 圓 $ABD$ 的半徑，(ii) 四邊形 $OMEB$ 的面積。"
      }
     ],
     "marks": 12,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 用半圓圓周角與切線垂直半徑證相似",
         "en": "Step 1 · (a) Prove △ABD ~ △AEB by AA"
        },
        "math": "\\angle ADB = 90^\\circ,\\; \\angle ABE = 90^\\circ\n\\angle BAD = \\angle EAB\n\\therefore \\triangle ABD \\sim \\triangle AEB \\text{ (AA)}",
        "zh": "由半圓圓周角得 $\\angle ADB = 90^\\circ$，切線垂直半徑得 $\\angle ABE = 90^\\circ$，再加上公共角 $\\angle BAD = \\angle EAB$，兩對角相等（AA），證得 $\\triangle ABD \\sim \\triangle AEB$。",
        "en": "Since $AB$ is a diameter, $\\angle ADB = 90^\\circ$; since $BE$ is tangent at $B$, $\\angle ABE = 90^\\circ$. Together with common angle $\\angle BAD = \\angle EAB$, $\\triangle ABD \\sim \\triangle AEB$ (AA).",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 用弦中點垂線與對角互補證共圓",
         "en": "Step 2 · (b) Prove O, M, E, B concyclic"
        },
        "math": "OM \\perp AD \\Rightarrow \\angle OME = 90^\\circ\n\\angle OBE = 90^\\circ\n\\angle OME + \\angle OBE = 180^\\circ",
        "zh": "因為 $M$ 是弦 $AD$ 中點，圓心至弦中點的連線垂直於弦（$OM \\perp AD$），所以 $\\angle OME = 90^\\circ$；又 $\\angle OBE = 90^\\circ$，對角互補，故 $O, M, E, B$ 共圓。",
        "en": "Since $M$ is the mid-point of chord $AD$, $OM \\perp AD$ so $\\angle OME = 90^\\circ$. With $\\angle OBE = 90^\\circ$, opposite angles sum to $180^\\circ$, so $O, M, E, B$ are concyclic.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (c)(i) 用相似三角形比例求直徑及半徑",
         "en": "Step 3 · (c)(i) Use similarity ratio to find radius"
        },
        "math": "\\frac{AB}{AE} = \\frac{AD}{AB}\n\\Rightarrow AB^2 = 16 \\times (16 + 9) = 400\n\\Rightarrow AB = 20\\text{ cm}\n\\Rightarrow OB = 10\\text{ cm}",
        "zh": "依相似三角形的頂點次序，AB 對應 AE，AD 對應 AB。先求整段 AE。由 (a) 的相似關係得 $AB^2 = AD \\cdot AE = 16 \\times 25 = 400$，解出直徑 $AB = 20\\text{ cm}$，故半徑 $OB = 10\\text{ cm}$。",
        "en": "In the similarity order, AB matches AE and AD matches AB. Find the entire segment AE first. From (a), $AB^2 = AD \\cdot AE = 16 \\times 25 = 400$, so $AB = 20\\text{ cm}$ and the radius $OB = 10\\text{ cm}$.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 4 步 · (c)(ii) 拆成兩個直角三角形求四邊形面積",
         "en": "Step 4 · (c)(ii) Split quad OMEB into two right triangles"
        },
        "math": "OM = \\sqrt{10^2 - 8^2} = 6\\text{ cm},\\; ME = 8 + 9 = 17\\text{ cm}\nBE = \\sqrt{25^2 - 20^2} = 15\\text{ cm}\n\\text{Area} = \\frac{1}{2}(6)(17) + \\frac{1}{2}(10)(15) = 126\\text{ cm}^2",
        "zh": "連 OE 分成兩個直角三角形。M 是 AD 中點，故 $AM=MD=8$。於直角 $\\triangle OAM$ 中 $OA=10, AM=8 \\Rightarrow OM=6\\text{ cm}$，且 $ME = 8+9=17\\text{ cm}$；於直角 $\\triangle ABE$ 得 $BE = 15\\text{ cm}$。將四邊形面積拆成 $\\triangle OME + \\triangle OBE$ 計算得 $126\\text{ cm}^2$。",
        "en": "Join OE to form two right triangles. The midpoint M gives $AM=MD=8$. In right $\\triangle OAM$, $OM = \\sqrt{10^2 - 8^2} = 6\\text{ cm}$ and $ME = 8 + 9 = 17\\text{ cm}$. In right $\\triangle ABE$, $BE = 15\\text{ cm}$. Thus Area $= \\frac{1}{2}(6)(17) + \\frac{1}{2}(10)(15) = 126\\text{ cm}^2$.",
        "marking": "(2M+1A)"
       }
      ],
      "traps": [
       {
        "label": "忘記把 AD 與 DE 相加求 AE",
        "labelEn": "Using DE = 9 instead of AE = 25",
        "zh": "$AE = AD + DE = 16 + 9 = 25\\text{ cm}$，若誤代 $AE = 9$ 會得出錯直徑 $12\\text{ cm}$。",
        "en": "Notice $AE = AD + DE = 16 + 9 = 25\\text{ cm}$, not $9\\text{ cm}$."
       },
       {
        "label": "把四邊形當成梯形直接代面積公式",
        "labelEn": "Treating OMEB as a trapezium",
        "zh": "$OMEB$ 並非梯形（$OM$ 不平行於 $EB$），必須沿對角線 $OE$ 分成兩個直角三角形計算。",
        "en": "$OMEB$ is not a trapezium; split it along diagonal $OE$ into right triangles $\\triangle OME$ and $\\triangle OBE$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "以大三角形面積相減驗算 (c)(ii)",
         "en": "Check Area(OMEB) via △ABE - △AMO"
        },
        "zh": "$\\text{Area}(\\triangle ABE) = \\frac{1}{2}(20)(15) = 150\\text{ cm}^2$，減去 $\\text{Area}(\\triangle AMO) = \\frac{1}{2}(8)(6) = 24\\text{ cm}^2$，亦得 $150 - 24 = 126\\text{ cm}^2$。",
        "en": "Subtracting $\\text{Area}(\\triangle AMO) = \\frac{1}{2}(8)(6) = 24$ from $\\text{Area}(\\triangle ABE) = \\frac{1}{2}(20)(15) = 150$ gives $126\\text{ cm}^2$."
       }
      ],
      "tip": {
       "zh": "見到弦中點和切點，分別連到圓心找兩個直角，再看它們是否為四邊形的對角。",
       "en": "Join the chord midpoint and the point of contact to the centre. Check whether the two right angles are opposite angles of a quadrilateral."
      },
      "anim": {
       "points": {
        "O": {
         "centre": true
        },
        "A": {
         "at": 178.402031
        },
        "B": {
         "at": 358.402031
        },
        "D": {
         "at": 72.141826
        },
        "M": {
         "at": 125.271929,
         "r": 0.6
        },
        "E": {
         "at": 54.711963,
         "r": 1.802776
        }
       },
       "segments": [
        [
         "A",
         "B"
        ],
        [
         "A",
         "E"
        ],
        [
         "B",
         "E"
        ],
        [
         "B",
         "D"
        ],
        [
         "O",
         "M"
        ],
        [
         "O",
         "E"
        ]
       ],
       "intro": {
        "zh": "$AB$ 為圓 $ABD$ 直徑，$M$ 為弦 $AD$ 中點，$BE$ 切圓於 $B$。證明相似與共圓並求半徑及 $OMEB$ 面積。",
        "en": "$AB$ is a diameter, $M$ is the mid-point of $AD$, and tangent $BE$ meets $AD$ produced at $E$. Prove similarity and concyclicity, then find the radius and the area of OMEB."
       },
       "givens": {
        "ticks": [
         [
          "A",
          "M",
          1
         ],
         [
          "M",
          "D",
          1
         ]
        ]
       },
       "steps": [
        {
         "zh": "直徑在 D 處對直角，切線在 B 處垂直半徑。再用 A 處的公共角證明相似。",
         "en": "The diameter gives a right angle at D and the tangent gives one at B. Use the common angle at A for similarity.",
         "mathLines": [
          "\\angle ADB = \\angle ABE = 90^\\circ",
          "\\triangle ABD \\sim \\triangle AEB \\text{ (AA)}"
         ],
         "ref": "(∠ in semi-circle; tangent ⊥ radius; AA)",
         "polygons": [
          [
           "A",
           "B",
           "D"
          ],
          [
           "A",
           "E",
           "B"
          ]
         ],
         "arcs": [
          [
           "D",
           "A",
           "B",
           "90°",
           "claim",
           16
          ],
          [
           "B",
           "A",
           "E",
           "90°",
           "claim",
           16
          ]
         ]
        },
        {
         "zh": "M 是弦中點，OM 垂直 AD。M 和 B 處的直角互補，故四點共圓。",
         "en": "M bisects the chord, so OM is perpendicular to AD. The opposite right angles at M and B prove concyclicity.",
         "mathLines": [
          "\\angle OME + \\angle OBE = 90^\\circ + 90^\\circ = 180^\\circ"
         ],
         "ref": "(line joining centre to mid-pt ⊥ chord; opp. ∠s supp.)",
         "polygons": [
          [
           "O",
           "M",
           "E",
           "B"
          ]
         ],
         "arcs": [
          [
           "M",
           "O",
           "E",
           "90°",
           "claim",
           16
          ]
         ]
        },
        {
         "zh": "按相似次序配對，AB 對應 AE，AD 對應 AB。求出直徑後才減半。",
         "en": "Match AB with AE and AD with AB. Halve the diameter to obtain the radius.",
         "mathLines": [
          "AB^2 = 16 \\times 25 = 400 \\Rightarrow AB = 20\\text{ cm}",
          "OB = 10\\text{ cm}"
         ],
         "ref": "(corr. sides, ~ △s)",
         "segmentLabels": [
          {
           "between": [
            "O",
            "B"
           ],
           "text": "10 cm",
           "dx": -0.4,
           "dy": 14.0
          }
         ]
        },
        {
         "zh": "沿 OE 分開四邊形，分別以 OM 和 OB 作底，對應的高為 ME 和 BE。",
         "en": "Split along OE. Use OM and OB as bases with respective heights ME and BE.",
         "mathLines": [
          "OM = 6,\\; ME = 17,\\; BE = 15",
          "\\text{Area} = 51 + 75 = 126\\text{ cm}^2"
         ],
         "ref": "(Pyth. thm.; area of △)",
         "polygons": [
          [
           "O",
           "M",
           "E"
          ],
          [
           "O",
           "B",
           "E"
          ]
         ],
         "final": true,
         "answer": "(c)(i) r = 10 cm   (ii) Area = 126 cm²"
        }
       ],
       "cx": 207.284,
       "cy": 234.907,
       "r": 131.093,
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
        "\\begin{gathered}\\angle BAD\\!=\\!\\angle EAB\\\\\\angle ADB\\!=\\!\\angle ABE\\!=\\!90^\\circ\\end{gathered}",
        "\\begin{gathered}\\angle BAD\\!=\\!\\angle EAB\\\\\\angle ABD\\!=\\!\\angle ABE\\!=\\!90^\\circ\\end{gathered}",
        "\\begin{gathered}\\angle BAD\\!=\\!\\angle EAB\\\\\\angle ADB\\!=\\!\\angle AEB\\!=\\!90^\\circ\\end{gathered}",
        "\\begin{gathered}\\angle BAD\\!=\\!\\angle EAB\\\\\\angle ABD\\!=\\!\\angle AEB\\!=\\!90^\\circ\\end{gathered}"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "\\angle OME=\\angle OBE=90^\\circ",
        "\\angle OME=\\angle OEB=90^\\circ",
        "\\angle MOE=\\angle OBE=90^\\circ",
        "\\angle MOE=\\angle OEB=90^\\circ"
       ],
       "answer": "A"
      },
      {
       "part": "(c)",
       "options": [
        "r = 10\\text{ cm},\\; \\text{Area} = 126\\text{ cm}^2",
        "r = 10\\text{ cm},\\; \\text{Area} = 150\\text{ cm}^2",
        "r = 12\\text{ cm},\\; \\text{Area} = 126\\text{ cm}^2",
        "r = 10\\text{ cm},\\; \\text{Area} = 102\\text{ cm}^2"
       ],
       "answer": "A"
      }
     ],
     "figures": [
      {
       "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"102.0\" cy=\"178.0\" r=\"68.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"34.0\" y1=\"178.0\" x2=\"170.0\" y2=\"178.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"34.0\" y1=\"178.0\" x2=\"170.0\" y2=\"76.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"170.0\" y1=\"178.0\" x2=\"170.0\" y2=\"76.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"170.0\" y1=\"178.0\" x2=\"121.0\" y2=\"112.7\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"102.0\" y1=\"178.0\" x2=\"77.5\" y2=\"145.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"102.0\" y1=\"178.0\" x2=\"170.0\" y2=\"76.0\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"53.1\" y1=\"158.1\" x2=\"58.5\" y2=\"165.3\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><line x1=\"96.6\" y1=\"125.4\" x2=\"102.0\" y2=\"132.6\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><circle cx=\"102.0\" cy=\"178.0\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"102.0\" y=\"192.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"34.0\" cy=\"178.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"22.0\" y=\"182.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"170.0\" cy=\"178.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"181.0\" y=\"188.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"121.0\" cy=\"112.7\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"116.0\" y=\"101.7\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"77.5\" cy=\"145.4\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"65.5\" y=\"137.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">M</text><circle cx=\"170.0\" cy=\"76.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"181.0\" y=\"73.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text></svg>",
       "before": true,
       "step": 1,
       "caption": {
        "zh": "圓 $ABD$、弦中點 $M$ 與切線 $BE$ 示意圖。",
        "en": "Diagram of circle $ABD$ with diameter $AB$, mid-point $M$, and tangent $BE$."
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
