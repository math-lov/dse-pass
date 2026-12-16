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
         "zh": "第 1 步 · 移項",
         "en": "Step 1 · Move terms"
        },
        "math": "(x+2)(3x-5)-2(x+2)=0",
        "zh": "兩邊都有 $x+2$，先移項保留它，直接約去會漏解。",
        "en": "Both sides contain $x+2$. Move the right side across so cancellation cannot lose a root.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · 找出因式",
         "en": "Step 2 · Find the factors"
        },
        "math": "(x+2)(3x-5-2)=0\n(x+2)(3x-7)=0",
        "zh": "抽出共同的 $x+2$，右邊移過來的一項還剩 $-2$。",
        "en": "Factor out $x+2$. The term moved from the right contributes $-2$ inside the other bracket.",
        "marking": "(2M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 令因式等於零",
         "en": "Step 3 · Set each factor to zero"
        },
        "math": "x+2=0\\quad\\text{or}\\quad3x-7=0",
        "zh": "乘積為零，至少一個因式是零，分開列式。",
        "en": "A zero product requires at least one zero factor. Write both possibilities.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · 解方程",
         "en": "Step 4 · Solve the equation"
        },
        "math": "x = -2 \\text{ or } x = \\frac{7}{3}",
        "zh": "第一式兩邊減 $2$，第二式兩邊加 $7$ 再除以 $3$。",
        "en": "Subtract $2$ in the first equation. In the second, add $7$ and divide by $3$.",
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
         "zh": "第 1 步 · (a) 消去分母",
         "en": "Step 1 · (a) Clear the denominator"
        },
        "math": "5x-3\\le 2(3x-4)\n5x-3\\le 6x-8",
        "zh": "第一式兩邊乘正數 $2$，不等號不變，右邊兩項都要乘。",
        "en": "Multiply both sides by positive $2$. Keep the inequality sign and multiply both terms on the right.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 解第一條不等式",
         "en": "Step 2 · (a) Solve the first inequality"
        },
        "math": "-3\\le x-8\n5\\le x",
        "zh": "先減 $5x$，再加 $8$，留下 $x$ 在右邊。",
        "en": "Subtract $5x$, then add $8$, leaving $x$ on the right.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 除以負數",
         "en": "Step 3 · (a) Divide by a negative number"
        },
        "math": "-2x>13-7=6\nx<-3",
        "zh": "第二式先減 $7$。除以負數 $-2$ 時，不等號反向。",
        "en": "Subtract $7$ in the second inequality. Dividing by $-2$ reverses the sign.",
        "marking": "(2M)"
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 取聯集",
         "en": "Step 4 · (a) Find the union"
        },
        "math": "x < -3 \\text{ or } x \\ge 5",
        "zh": "「或」表示符合其中一式便可，數線上保留左右兩段。",
        "en": "Either inequality suffices for “or”. Keep both outer intervals.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 先看相反情況",
         "en": "Step 5 · (b) Consider the complement"
        },
        "math": "-3\\le x<5",
        "zh": "現在求不滿足的部分。取中間空隙，原本不包括的 $-3$ 要補回，$5$ 則要剔除。",
        "en": "Take the gap for the values that fail. Include $-3$, which was excluded before, and leave out $5$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 點算個數",
         "en": "Step 6 · (b) Count the values"
        },
        "math": "x\\in \\{-3,-2,-1,0,1,2,3,4\\}\n4-(-3)+1=8",
        "zh": "最小整數是 $-3$，最大是 $4$。首尾都算，所以相減後加一。",
        "en": "The integers run from $-3$ to $4$. Add one to the difference to count both ends.",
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
         "zh": "第 1 步 · 選取判別式條件",
         "en": "Step 1 · Choose the discriminant condition"
        },
        "math": "\\Delta=b^2-4ac=0",
        "zh": "看到「重根」，求根公式中根號內的數要等於零。",
        "en": "For equal roots the expression under the square root in the quadratic formula is zero.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · 辨認係數",
         "en": "Step 2 · Identify the coefficients"
        },
        "math": "a=1,\\ b=2(k-1),\\ c=k+5",
        "zh": "對照 $ax^2+bx+c=0$，不含 $x$ 的整部分就是常數項。",
        "en": "Compare with $ax^2+bx+c=0$. The entire part without $x$ is the constant term.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · 代入已知值",
         "en": "Step 3 · Substitute the known values"
        },
        "math": "\\Delta= [2(k - 1)]^2 - 4(1)(k + 5) = 0",
        "zh": "把一次項係數整個平方，常數項也用括號包好。",
        "en": "Square the entire coefficient of $x$ and put the constant term in brackets.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 4 步 · 展開括號",
         "en": "Step 4 · Expand the brackets"
        },
        "math": "4(k^2-2k+1)-4k-20=0",
        "zh": "展開 $(k-1)^2$ 時，中間項是 $-2k$。",
        "en": "The middle term in the expansion of $(k-1)^2$ is $-2k$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · 整理同類項",
         "en": "Step 5 · Collect like terms"
        },
        "math": "k^2-2k+1-k-5=0\nk^2-3k-4=0",
        "zh": "全部除以四，再分別合併一次項和常數項。",
        "en": "Divide throughout by four, then collect the linear terms and constants.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · 找出因式",
         "en": "Step 6 · Find the factors"
        },
        "math": "(k-4)(k+1)=0",
        "zh": "兩數相乘得 $-4$，相加得 $-3$，所以選 $-4$ 和 $1$。",
        "en": "Use $-4$ and $1$ because their product is $-4$ and their sum is $-3$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · 令因式等於零",
         "en": "Step 7 · Set each factor to zero"
        },
        "math": "k=4\\quad\\text{or}\\quad k=-1",
        "zh": "分別令兩個因式等於零，兩個解都保留。",
        "en": "Set each factor to zero and keep both solutions.",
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
         "zh": "第 1 步 · (a) 讀出斜率",
         "en": "Step 1 · (a) Read the gradient"
        },
        "math": "4y=3x+10\ny=\\frac{3}{4}x+\\frac{5}{2}",
        "zh": "先找已知直線的斜率，把兩邊同除以 $4$，讀出 $x$ 的係數。",
        "en": "Divide by $4$ and read off the coefficient of $x$ for the gradient of the given line.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 找垂線斜率",
         "en": "Step 2 · (a) Find the perpendicular gradient"
        },
        "math": "m_2 = \\frac{3}{4}\n\\Rightarrow m_1 = -\\frac{4}{3}",
        "zh": "兩線垂直，斜率相乘是 $-1$。把分數倒轉再變號。",
        "en": "Perpendicular gradients multiply to $-1$. Take the reciprocal and change the sign.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 寫出直線方程",
         "en": "Step 3 · (a) Write the line equation"
        },
        "math": "y-(-3)=-\\frac{4}{3}(x-1)",
        "zh": "已知斜率和一點，用 $y-y_1=m(x-x_1)$。減去負三等於加三。",
        "en": "Use the point and gradient in $y-y_1=m(x-x_1)$. Subtracting negative three adds three.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 消去分母",
         "en": "Step 4 · (a) Clear the denominator"
        },
        "math": "3y+9=-4x+4\n4x+3y+5=0",
        "zh": "每項乘三，再把所有項移到左邊。",
        "en": "Multiply every term by three, then collect all terms on the left.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 消去一個未知數",
         "en": "Step 5 · (b) Eliminate one unknown"
        },
        "math": "9x-12y+30=0\n16x+12y+20=0",
        "zh": "交點同時滿足兩式。把 $L_2$ 乘三、$L_1$ 乘四，使兩個 $y$ 項剛好相反。",
        "en": "The intersection satisfies both equations. Multiply $L_2$ by three and $L_1$ by four for opposite terms in $y$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 求和",
         "en": "Step 6 · (b) Add the terms"
        },
        "math": "25x+50=0\nx=-50\\div 25=-2",
        "zh": "逐項相加時，$-12y$ 和 $12y$ 會抵消。",
        "en": "Add corresponding terms. The terms $-12y$ and $12y$ cancel.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 回代求值",
         "en": "Step 7 · (b) Substitute back"
        },
        "math": "3(-2)-4y+10=0\n4y=4\\Rightarrow  y=1\n(-2,1)",
        "zh": "把 $x$ 代回原來的 $L_2$，最後按先 $x$ 後 $y$ 寫交點。",
        "en": "Substitute $x$ back into the original $L_2$. Write the intersection with $x$ first and $y$ second.",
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
         "zh": "第 1 步 · (a) 找出所有可能",
         "en": "Step 1 · (a) Count all outcomes"
        },
        "math": "6\\times 6=36",
        "zh": "把兩枚骰子分為第一枚和第二枚，交換兩個不同點數會得到另一個結果。",
        "en": "Label the dice first and second. Swapping unequal scores gives another outcome.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 點算符合條件的情況",
         "en": "Step 2 · (a) Count favourable outcomes"
        },
        "math": "(3,6),(4,5),(5,4),(6,3)",
        "zh": "用九減去第一枚的點數，第二枚最多是六，所以第一枚由三開始。",
        "en": "Subtract the first score from nine. Since the second cannot exceed six, start the first at three.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 計算概率",
         "en": "Step 3 · (a) Find the probability"
        },
        "math": "P=\\frac{4}{36}=\\frac{1}{9}",
        "zh": "四組點數都符合，除以全部等可能的結果數。",
        "en": "Divide the four successful outcomes by all equally likely outcomes.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 先處理限制",
         "en": "Step 4 · (b) Start with the restriction"
        },
        "math": "3\\times 6=18<20",
        "zh": "第一枚最多擲出三點時，乘積不夠二十，所以由四點開始試。",
        "en": "If the first score is at most three, the product is too small. Start at four.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 分開情況",
         "en": "Step 5 · (b) List the cases"
        },
        "math": "4:\\ \\{5,6\\}\n5:\\ \\{4,5,6\\},\\quad6:\\ \\{4,5,6\\}",
        "zh": "固定第一枚點數，逐行列出第二枚可用的點數。「不少於」包括剛好二十。",
        "en": "Fix the first score and list possible second scores. Include products of exactly twenty.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 計算概率",
         "en": "Step 6 · (b) Find the probability"
        },
        "math": "P=\\frac{2+3+3}{36}=\\frac{2}{9}",
        "zh": "三行合共八個結果，分母仍是全部三十六個結果。",
        "en": "The three rows contain eight outcomes. The denominator is still thirty-six.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 7 步 · (c) 找出重複部分",
         "en": "Step 7 · (c) Identify the overlap"
        },
        "math": "(4,5),\\quad(5,4)",
        "zh": "對照兩份清單，只有這兩對同時滿足兩個條件。",
        "en": "Compare the lists. Only these two pairs meet both conditions.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (c) 扣除重複部分",
         "en": "Step 8 · (c) Remove double counting"
        },
        "math": "P = \\frac{4 + 8 - 2}{36} = \\frac{10}{36} = \\frac{5}{18}",
        "zh": "「或」包括兩者都符合。相加時重複算了兩對，所以各減去一次。",
        "en": "The union includes pairs satisfying both conditions. Each shared pair was counted twice, so subtract it once.",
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
         "zh": "第 1 步 · (a) 找出所有可能",
         "en": "Step 1 · (a) Count all outcomes"
        },
        "math": "9+7=16",
        "zh": "沒有限制時，把兩個年級組別合起來考慮。",
        "en": "With no restriction, pool both groups of members.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 點算個數",
         "en": "Step 2 · (a) Count the values"
        },
        "math": "C^{16}_6 = 8008",
        "zh": "選六人只看成員，次序不同仍是同一代表團，用組合。",
        "en": "Only membership matters. Use combinations to choose six without regard to order.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 分開情況",
         "en": "Step 3 · (b) List the cases"
        },
        "math": "6\\div 2=3",
        "zh": "人數相等，所以高低年級各佔三個名額。",
        "en": "Equal numbers mean three places for each group.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 點算個數",
         "en": "Step 4 · (b) Count the values"
        },
        "math": "C^9_3=84,\\quad C^7_3=35",
        "zh": "分別從九名高年級和七名低年級中各選三人。",
        "en": "Choose three of the nine seniors and three of the seven juniors.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 運用乘法原理",
         "en": "Step 5 · (b) Use the multiplication rule"
        },
        "math": "84\\times 35=2940",
        "zh": "兩組都要選出來，每一組高年級可配每一組低年級。",
        "en": "Each senior selection can be combined with any junior selection, so multiply.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 6 步 · (c) 沒有低年級學生",
         "en": "Step 6 · (c) No junior students"
        },
        "math": "C^9_6 C^7_0=84",
        "zh": "「至多兩名」包括零名。沒有低年級時，六人全從高年級選。",
        "en": "At most two includes zero. With no juniors, choose all six from the seniors.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (c) 一名低年級學生",
         "en": "Step 7 · (c) One junior student"
        },
        "math": "C^9_5 C^7_1=126\\times 7=882",
        "zh": "選一名低年級，還要五名高年級才夠六人。",
        "en": "One junior leaves five places for seniors.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (c) 兩名低年級學生",
         "en": "Step 8 · (c) Two junior students"
        },
        "math": "C^9_4 C^7_2=126\\times 21=2646",
        "zh": "選兩名低年級，餘下四個名額給高年級。",
        "en": "Two juniors leave four places for seniors.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 9 步 · (c) 求和",
         "en": "Step 9 · (c) Add the terms"
        },
        "math": "84+882+2646=3612",
        "zh": "三類的低年級人數不同，沒有重疊，將選法相加。",
        "en": "Different junior counts make these cases disjoint. Add the counts.",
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
         "zh": "第 1 步 · (a) 找半圓內的直角",
         "en": "Step 1 · (a) Find the angle in a semicircle"
        },
        "math": "\\angle ABC=90^\\circ",
        "zh": "直徑 $AC$ 的兩端連到圓周上的 $B$，半圓內的圓周角是直角。",
        "en": "Join the ends of diameter $AC$ to $B$ on the circle. An angle in a semicircle is a right angle.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 利用三角形內角和",
         "en": "Step 2 · (a) Use the triangle angle sum"
        },
        "math": "\\angle ACB=180^\\circ-90^\\circ-34^\\circ=56^\\circ",
        "zh": "只看 $\\triangle ACB$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $C$ 處的角。",
        "en": "Focus on $\\triangle ACB$. Subtract the two known angles from $180^\\circ$ to find the angle at $C$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 找切點的直角",
         "en": "Step 3 · (b) Find the right angle at contact"
        },
        "math": "\\angle ACP=90^\\circ",
        "zh": "直徑 $AC$ 經過圓心，切線 $CP$ 垂直於通過切點 $C$ 的半徑。",
        "en": "Diameter $AC$ passes through the centre. Tangent $CP$ is perpendicular to the radius at $C$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 扣去已知部分",
         "en": "Step 4 · (b) Subtract the known part"
        },
        "math": "\\angle BCP=90^\\circ-56^\\circ=34^\\circ",
        "zh": "在 $C$ 處，從整個大角減去已知的小角，餘下就是 $\\angle BCP$。",
        "en": "At $C$, subtract the known smaller angle from the whole angle. The part left is $\\angle BCP$.",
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
         "ref": "(angle in a semicircle)",
         "arcs": [
          [
           "B",
           "A",
           "C",
           "90°",
           "claim",
           16
          ]
         ],
         "zh": "直徑 $AC$ 的兩端連到圓周上的 $B$，半圓內的圓周角是直角。",
         "en": "Join the ends of diameter $AC$ to $B$ on the circle. An angle in a semicircle is a right angle.",
         "mathLines": [
          "\\angle ABC=90^\\circ"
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
           "C",
           "A",
           "B",
           "56°",
           "claim",
           26
          ]
         ],
         "zh": "只看 $\\triangle ACB$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $C$ 處的角。",
         "en": "Focus on $\\triangle ACB$. Subtract the two known angles from $180^\\circ$ to find the angle at $C$.",
         "mathLines": [
          "\\angle ACB=180^\\circ-90^\\circ-34^\\circ=56^\\circ"
         ]
        },
        {
         "ref": "(tangent ⊥ radius)",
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
         "zh": "直徑 $AC$ 經過圓心，切線 $CP$ 垂直於通過切點 $C$ 的半徑。",
         "en": "Diameter $AC$ passes through the centre. Tangent $CP$ is perpendicular to the radius at $C$.",
         "mathLines": [
          "\\angle ACP=90^\\circ"
         ]
        },
        {
         "arcs": [
          [
           "C",
           "B",
           "P",
           "34°",
           "claim",
           26
          ]
         ],
         "final": true,
         "answer": "(a) ∠ACB = 56°   (b) ∠BCP = 34°",
         "zh": "在 $C$ 處，從整個大角減去已知的小角，餘下就是 $\\angle BCP$。",
         "en": "At $C$, subtract the known smaller angle from the whole angle. The part left is $\\angle BCP$.",
         "mathLines": [
          "\\angle BCP=90^\\circ-56^\\circ=34^\\circ"
         ]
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
         "zh": "第 1 步 · (a) 求 $AM$",
         "en": "Step 1 · (a) Find $AM$"
        },
        "math": "AM=MB=24\\div 2=12\\text{ cm}",
        "zh": "圓心到弦的垂線會平分弦，所以 $M$ 是中點。",
        "en": "The perpendicular from the centre bisects the chord, so $M$ is the midpoint.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 求 $DN$",
         "en": "Step 2 · (a) Find $DN$"
        },
        "math": "DN=NC=10\\div 2=5\\text{ cm}",
        "zh": "圓心到弦的垂線會平分弦，所以 $N$ 是中點。",
        "en": "The perpendicular from the centre bisects the chord, so $N$ is the midpoint.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 找出相等的半徑",
         "en": "Step 3 · (a) Use equal radii"
        },
        "math": "OB=OC=13\\text{ cm}",
        "zh": "$OB$ 和 $OC$ 都從圓心連到圓周，是同一個圓的半徑，所以等長。",
        "en": "Both $OB$ and $OC$ run from the centre to the circle. Radii of the same circle are equal.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 求 $OM$",
         "en": "Step 4 · (a) Find $OM$"
        },
        "math": "OM^2=13^2-12^2=25\nOM=5\\text{ cm}",
        "zh": "先看 $\\triangle OMB$，斜邊是半徑 $OB$，減去半弦的平方再開平方。",
        "en": "In $\\triangle OMB$, the radius $OB$ is the hypotenuse. Subtract the square of half the chord and take the square root.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (a) 求 $ON$",
         "en": "Step 5 · (a) Find $ON$"
        },
        "math": "ON^2=13^2-5^2=144\nON=12\\text{ cm}",
        "zh": "再看 $\\triangle ONC$，斜邊同樣是半徑，但這次半條弦是五厘米。",
        "en": "In $\\triangle ONC$ the hypotenuse is again a radius, but this half-chord measures five centimetres.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 加起兩段長度",
         "en": "Step 6 · (b) Add the two lengths"
        },
        "math": "MN=5+12=17\\text{ cm}",
        "zh": "兩弦在圓心兩側，$O$ 在 $M,N$ 之間，所以梯形的高要用加法。",
        "en": "The chords are on opposite sides of $O$. Add the two distances for the height of the trapezium.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 計算面積",
         "en": "Step 7 · (b) Find the area"
        },
        "math": "\\text{Area}=\\frac{24+10}{2}\\times 17\n=289\\text{ cm}^2",
        "zh": "梯形面積等於兩條平行邊長的平均數乘垂直高度。",
        "en": "Multiply the average of the parallel side lengths by the perpendicular height.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 8 步 · (c) 加入輔助線",
         "en": "Step 8 · (c) Draw a construction line"
        },
        "math": "CH\\perp AB",
        "zh": "從 $C$ 作垂線至 $AB$，垂足記作 $H$，令所求的 $BC$ 成為斜邊。",
        "en": "Drop a perpendicular from $C$ to $AB$ at $H$. This makes $BC$ the hypotenuse.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 9 步 · (c) 配對對應邊",
         "en": "Step 9 · (c) Match corresponding sides"
        },
        "math": "CH=MN=17,\\quad MH=NC=5",
        "zh": "$MNCH$ 是長方形，兩對對邊分別相等。",
        "en": "Opposite sides of rectangle $MNCH$ are equal in pairs.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 10 步 · (c) 求差",
         "en": "Step 10 · (c) Find the difference"
        },
        "math": "BH=MB-MH=12-5=7",
        "zh": "從半條弦扣去長方形的邊，才是小三角形的底邊。",
        "en": "Subtract the rectangle side from the half-chord to get the base of the small triangle.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 11 步 · (c) 寫出畢氏定理",
         "en": "Step 11 · (c) Apply Pythagoras"
        },
        "math": "BC^2=7^2+17^2=338",
        "zh": "直角對面的一邊是斜邊。斜邊的平方等於另外兩邊的平方和。",
        "en": "The side opposite the right angle is the hypotenuse. Its square equals the sum of the squares of the two legs.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 12 步 · (c) 開平方",
         "en": "Step 12 · (c) Take square roots"
        },
        "math": "BC=\\sqrt{2\\times 13^2}=13\\sqrt{2}\\text{ cm}",
        "zh": "要求根式答案。把 $338$ 拆成二乘十三的平方。",
        "en": "Keep the answer in surd form. Write $338$ as twice the square of thirteen.",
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
         "rays": [
          [
           "A",
           "B",
           "accent"
          ],
          [
           "O",
           "M",
           "accent"
          ]
         ],
         "zh": "圓心到弦的垂線會平分弦，所以 $M$ 是中點。",
         "en": "The perpendicular from the centre bisects the chord, so $M$ is the midpoint.",
         "mathLines": [
          "AM=MB=24\\div 2=12\\text{ cm}"
         ]
        },
        {
         "rays": [
          [
           "C",
           "D",
           "accent"
          ],
          [
           "O",
           "N",
           "accent"
          ]
         ],
         "zh": "圓心到弦的垂線會平分弦，所以 $N$ 是中點。",
         "en": "The perpendicular from the centre bisects the chord, so $N$ is the midpoint.",
         "mathLines": [
          "DN=NC=10\\div 2=5\\text{ cm}"
         ]
        },
        {
         "ref": "(radii of the same circle)",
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
         "zh": "$OB$ 和 $OC$ 都從圓心連到圓周，是同一個圓的半徑，所以等長。",
         "en": "Both $OB$ and $OC$ run from the centre to the circle. Radii of the same circle are equal.",
         "mathLines": [
          "OB=OC=13\\text{ cm}"
         ]
        },
        {
         "ref": "(Pythagoras)",
         "polygons": [
          [
           "O",
           "M",
           "B"
          ]
         ],
         "zh": "先看 $\\triangle OMB$，斜邊是半徑 $OB$，減去半弦的平方再開平方。",
         "en": "In $\\triangle OMB$, the radius $OB$ is the hypotenuse. Subtract the square of half the chord and take the square root.",
         "mathLines": [
          "OM^2=13^2-12^2=25",
          "OM=5\\text{ cm}"
         ]
        },
        {
         "ref": "(Pythagoras)",
         "polygons": [
          [
           "O",
           "N",
           "C"
          ]
         ],
         "zh": "再看 $\\triangle ONC$，斜邊同樣是半徑，但這次半條弦是五厘米。",
         "en": "In $\\triangle ONC$ the hypotenuse is again a radius, but this half-chord measures five centimetres.",
         "mathLines": [
          "ON^2=13^2-5^2=144",
          "ON=12\\text{ cm}"
         ]
        },
        {
         "rays": [
          [
           "M",
           "N",
           "accent"
          ]
         ],
         "zh": "兩弦在圓心兩側，$O$ 在 $M,N$ 之間，所以梯形的高要用加法。",
         "en": "The chords are on opposite sides of $O$. Add the two distances for the height of the trapezium.",
         "mathLines": [
          "MN=5+12=17\\text{ cm}"
         ]
        },
        {
         "polygons": [
          [
           "A",
           "B",
           "C",
           "D"
          ]
         ],
         "zh": "梯形面積等於兩條平行邊長的平均數乘垂直高度。",
         "en": "Multiply the average of the parallel side lengths by the perpendicular height.",
         "mathLines": [
          "\\text{Area}=\\frac{24+10}{2}\\times 17",
          "=289\\text{ cm}^2"
         ]
        },
        {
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
         "arcs": [
          [
           "H",
           "B",
           "C",
           "90°",
           "claim",
           16
          ]
         ],
         "zh": "從 $C$ 作垂線至 $AB$，垂足記作 $H$，令所求的 $BC$ 成為斜邊。",
         "en": "Drop a perpendicular from $C$ to $AB$ at $H$. This makes $BC$ the hypotenuse.",
         "mathLines": [
          "CH\\perp AB"
         ]
        },
        {
         "polygons": [
          [
           "M",
           "N",
           "C",
           "H"
          ]
         ],
         "zh": "$MNCH$ 是長方形，兩對對邊分別相等。",
         "en": "Opposite sides of rectangle $MNCH$ are equal in pairs.",
         "mathLines": [
          "CH=MN=17,\\quad MH=NC=5"
         ]
        },
        {
         "rays": [
          [
           "B",
           "H",
           "accent"
          ]
         ],
         "zh": "從半條弦扣去長方形的邊，才是小三角形的底邊。",
         "en": "Subtract the rectangle side from the half-chord to get the base of the small triangle.",
         "mathLines": [
          "BH=MB-MH=12-5=7"
         ]
        },
        {
         "ref": "(Pythagoras)",
         "polygons": [
          [
           "B",
           "H",
           "C"
          ]
         ],
         "zh": "直角對面的一邊是斜邊。斜邊的平方等於另外兩邊的平方和。",
         "en": "The side opposite the right angle is the hypotenuse. Its square equals the sum of the squares of the two legs.",
         "mathLines": [
          "BC^2=7^2+17^2=338"
         ]
        },
        {
         "rays": [
          [
           "B",
           "C",
           "accent"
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
         "zh": "要求根式答案。把 $338$ 拆成二乘十三的平方。",
         "en": "Keep the answer in surd form. Write $338$ as twice the square of thirteen.",
         "mathLines": [
          "BC=\\sqrt{2\\times 13^2}=13\\sqrt{2}\\text{ cm}"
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
         "zh": "第 1 步 · (a) 寫出關係式",
         "en": "Step 1 · (a) Write the relationship"
        },
        "math": "C=k_1+k_2r^2",
        "zh": "成本由固定部分 $k_1$ 和隨半徑平方正變的部分組成。",
        "en": "Add the fixed cost $k_1$ to the part proportional to the square of the radius.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 代入第一組數值",
         "en": "Step 2 · (a) Use the first pair of values"
        },
        "math": "k_1+20^2k_2=620\nk_1+400k_2=620",
        "zh": "放入第一組已知數值，暫時保留兩個未知常數。",
        "en": "Insert the first pair of values. Keep both constants unknown for now.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 代入第二組數值",
         "en": "Step 3 · (a) Use the second pair of values"
        },
        "math": "k_1+40^2k_2=1220\nk_1+1600k_2=1220",
        "zh": "第二組數值用同一公式，留意兩式的固定部分相同。",
        "en": "Use the same formula with the second pair. The fixed part is identical in both equations.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 消去一個未知數",
         "en": "Step 4 · (a) Eliminate one unknown"
        },
        "math": "(1600-400)k_2=1220-620\n1200k_2=600\\Rightarrow  k_2=0.5",
        "zh": "第二式減第一式，固定部分抵消，再除以 $k_2$ 的係數。",
        "en": "Subtract the first equation from the second to cancel the fixed part. Divide by the coefficient of $k_2$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (a) 回代求值",
         "en": "Step 5 · (a) Substitute back"
        },
        "math": "k_1=620-400(0.5)=420",
        "zh": "把 $k_2$ 代回第一式，從總成本扣去隨數值改變的部分。",
        "en": "Put $k_2$ into the first equation. Subtract the variable cost from the total.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (a) 代入新數值",
         "en": "Step 6 · (a) Use the new values"
        },
        "math": "C(30)=420+0.5(30^2)\n=420+450=870",
        "zh": "用新半徑三十，先平方再乘 $0.5$，最後加固定成本，得 $870$ 元。",
        "en": "Square the new radius of thirty, multiply by $0.5$ and add the fixed cost to get $870$ dollars.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 代入新數值",
         "en": "Step 7 · (b) Use the new values"
        },
        "math": "C(60)=420+0.5(60^2)=2220",
        "zh": "先計一張大桌面，只收一次固定成本。",
        "en": "For one larger tabletop, include the fixed charge once.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (b) 運用乘法原理",
         "en": "Step 8 · (b) Use the multiplication rule"
        },
        "math": "2C(40)=2\\times 1220=2440",
        "zh": "半徑四十的成本題目已給出。兩張桌面要把整個成本加倍。",
        "en": "Use the given cost for radius forty. Double the entire cost for two tables.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 9 步 · (b) 比較結果",
         "en": "Step 9 · (b) Compare the results"
        },
        "math": "2220<2440",
        "zh": "一張大桌面反而較便宜，所以宣稱不正確。",
        "en": "One larger tabletop is cheaper, so the claim is false.",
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
         "zh": "第 1 步 · (a) 找出因式",
         "en": "Step 1 · (a) Find the factors"
        },
        "math": "x^2-x-2=(x-2)(x+1)",
        "zh": "找兩數相乘得負二、相加得負一，先把除式分解。",
        "en": "Factor the divisor using two numbers with product negative two and sum negative one.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 寫出關係式",
         "en": "Step 2 · (a) Write the relationship"
        },
        "math": "p(x)=(x-2)(x+1)Q(x)+(5x-8)",
        "zh": "被除式等於除式乘商式加餘式。代入 $2$ 或 $-1$ 就能消去未知的商式。",
        "en": "Write the dividend as divisor times quotient plus remainder. Using $2$ or $-1$ eliminates the unknown quotient.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 代入 $2$",
         "en": "Step 3 · (a) Substitute $2$"
        },
        "math": "p(2)=5(2)-8=2\n8+4a+2b-12=2\n2a+b=3",
        "zh": "先代入二，整理得 $4a+2b=6$，再除以二。",
        "en": "Use two first. Collect terms to obtain $4a+2b=6$ and divide by two.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 代入 $-1$",
         "en": "Step 4 · (a) Substitute $-1$"
        },
        "math": "p(-1)=5(-1)-8=-13\n-1+a-b-12=-13\na-b=0",
        "zh": "改代負一，小心立方為負，平方為正。",
        "en": "Now use negative one. The cube is negative but the square is positive.",
        "marking": "(2M)"
       },
       {
        "title": {
         "zh": "第 5 步 · (a) 消去一個未知數",
         "en": "Step 5 · (a) Eliminate one unknown"
        },
        "math": "(2a+b)+(a-b)=3\n3a=3\\Rightarrow  a=1",
        "zh": "把兩式相加，$b$ 項抵消，剩下 $3a$。",
        "en": "Add the equations to cancel the terms in $b$, leaving $3a$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (a) 回代求值",
         "en": "Step 6 · (a) Substitute back"
        },
        "math": "a-b=0\\Rightarrow  b=1",
        "zh": "第二式表示兩個常數相等，直接代回便可。",
        "en": "The second equation makes the constants equal. Substitute the value of $a$.",
        "marking": "(2A)"
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 求差",
         "en": "Step 7 · (b) Find the difference"
        },
        "math": "p(x)-(5x-8)\n=x^3+x^2+x-12-5x+8\n=x^3+x^2-4x-4",
        "zh": "先減去餘式，括號前的負號令兩項都變號。",
        "en": "Subtract the remainder first. The minus sign reverses both signs inside the bracket.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (b) 找商式的第一項",
         "en": "Step 8 · (b) Find the first term of the quotient"
        },
        "math": "x^3\\div x^2=x\nx^3+x^2-4x-4-x(x^2-x-2)\n=2x^2-2x-4",
        "zh": "首項相除得 $x$，乘回整個除式再相減。",
        "en": "Divide the leading terms to get $x$. Multiply by the entire divisor and subtract.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 9 步 · (b) 找商式的常數項",
         "en": "Step 9 · (b) Find the constant term of the quotient"
        },
        "math": "2x^2-2x-4=2(x^2-x-2)\nQ(x)=x+2",
        "zh": "剩下的式子剛好是除式的兩倍，所以商式還有常數二。",
        "en": "What remains is twice the divisor, so the next quotient term is two.",
        "marking": "(2M)"
       },
       {
        "title": {
         "zh": "第 10 步 · (b) 找出因式",
         "en": "Step 10 · (b) Find the factors"
        },
        "math": "p(x)-(5x-8)=0\n(x-2)(x+1)(x+2)=0",
        "zh": "原方程兩邊減去餘式，就只剩除式乘商式等於零。",
        "en": "Subtract the remainder from both sides of the equation. The divisor times the quotient is zero.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 11 步 · (b) 令因式等於零",
         "en": "Step 11 · (b) Set each factor to zero"
        },
        "math": "x=2,\\quad -1\\quad\\text{or}\\quad -2",
        "zh": "三個因式各自給出一個根，商式的根也要算入。",
        "en": "Each factor gives a root. Include the root from the quotient too.",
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
         "zh": "第 1 步 · (a) 找相等的切線",
         "en": "Step 1 · (a) Use equal tangents"
        },
        "math": "PA=PC",
        "zh": "由外點 $P$ 引出的兩條切線段等長，所以 $\\triangle PAC$ 是等腰三角形。",
        "en": "The tangent segments from $P$ are equal, so $\\triangle PAC$ is isosceles.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 求差",
         "en": "Step 2 · (a) Find the difference"
        },
        "math": "\\angle PAC+\\angle PCA=180^\\circ-44^\\circ=136^\\circ",
        "zh": "從三角形內角和扣去頂角，先得到兩個底角的和。",
        "en": "Subtract the vertex angle from the triangle angle sum to get the sum of the base angles.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 找等腰三角形的底角",
         "en": "Step 3 · (a) Find equal base angles"
        },
        "math": "\\angle PCA=136^\\circ\\div 2=68^\\circ",
        "zh": "兩個底角相等，所以剛才的和要平分。",
        "en": "The base angles are equal, so split the sum equally.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 用交錯弓形圓周角",
         "en": "Step 4 · (a) Use the alternate segment theorem"
        },
        "math": "\\angle ABC=\\angle PCA=68^\\circ",
        "zh": "找出切線與弦 $AC$ 形成的角。由交錯弓形圓周角定理，它等於 $B$ 處對着這條弦的角。",
        "en": "Find the angle between the tangent and chord $AC$. It equals the angle at $B$ standing on that chord in the alternate segment.",
        "marking": "(2M+2A)"
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 找內錯角",
         "en": "Step 5 · (b) Find alternate angles"
        },
        "math": "\\angle BAC=\\angle PCA=68^\\circ",
        "zh": "$AB$ 和 $PC$ 平行，以 $AC$ 作截線，這兩角是內錯角。",
        "en": "With $AB$ parallel to $PC$, transversal $AC$ gives equal alternate angles.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 利用三角形內角和",
         "en": "Step 6 · (b) Use the triangle angle sum"
        },
        "math": "\\angle ACB=180^\\circ-68^\\circ-68^\\circ=44^\\circ",
        "zh": "只看 $\\triangle ACB$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $C$ 處的角。",
        "en": "Focus on $\\triangle ACB$. Subtract the two known angles from $180^\\circ$ to find the angle at $C$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 找圓內接四邊形的對角",
         "en": "Step 7 · (b) Find opposite angles"
        },
        "math": "\\angle ADC=180^\\circ-\\angle ABC\n=180^\\circ-68^\\circ=112^\\circ",
        "zh": "四點同在一個圓上，$D$ 和 $B$ 處的對角和為 $180^\\circ$。",
        "en": "The four points lie on a circle. The opposite angles at $D$ and $B$ add to $180^\\circ$.",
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
         "ref": "(equal tangents)",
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
         "zh": "由外點 $P$ 引出的兩條切線段等長，所以 $\\triangle PAC$ 是等腰三角形。",
         "en": "The tangent segments from $P$ are equal, so $\\triangle PAC$ is isosceles.",
         "mathLines": [
          "PA=PC"
         ]
        },
        {
         "polygons": [
          [
           "P",
           "A",
           "C"
          ]
         ],
         "zh": "從三角形內角和扣去頂角，先得到兩個底角的和。",
         "en": "Subtract the vertex angle from the triangle angle sum to get the sum of the base angles.",
         "mathLines": [
          "\\angle PAC+\\angle PCA=180^\\circ-44^\\circ=136^\\circ"
         ]
        },
        {
         "ref": "(base angles of an isosceles triangle)",
         "polygons": [
          [
           "P",
           "A",
           "C"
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
          ]
         ],
         "zh": "兩個底角相等，所以剛才的和要平分。",
         "en": "The base angles are equal, so split the sum equally.",
         "mathLines": [
          "\\angle PCA=136^\\circ\\div 2=68^\\circ"
         ]
        },
        {
         "ref": "(angle in the alternate segment)",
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
         "zh": "找出切線與弦 $AC$ 形成的角。由交錯弓形圓周角定理，它等於 $B$ 處對着這條弦的角。",
         "en": "Find the angle between the tangent and chord $AC$. It equals the angle at $B$ standing on that chord in the alternate segment.",
         "mathLines": [
          "\\angle ABC=\\angle PCA=68^\\circ"
         ]
        },
        {
         "ref": "(alternate angles)",
         "arcs": [
          [
           "A",
           "B",
           "C",
           "68°",
           "accent",
           26
          ]
         ],
         "zh": "$AB$ 和 $PC$ 平行，以 $AC$ 作截線，這兩角是內錯角。",
         "en": "With $AB$ parallel to $PC$, transversal $AC$ gives equal alternate angles.",
         "mathLines": [
          "\\angle BAC=\\angle PCA=68^\\circ"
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
           "C",
           "A",
           "B",
           "44°",
           "claim",
           28
          ]
         ],
         "zh": "只看 $\\triangle ACB$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $C$ 處的角。",
         "en": "Focus on $\\triangle ACB$. Subtract the two known angles from $180^\\circ$ to find the angle at $C$.",
         "mathLines": [
          "\\angle ACB=180^\\circ-68^\\circ-68^\\circ=44^\\circ"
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
           "D",
           "A",
           "C",
           "112°",
           "claim",
           24
          ]
         ],
         "final": true,
         "answer": "(a) 68°   (b) ∠ACB = 44°, ∠ADC = 112°",
         "zh": "四點同在一個圓上，$D$ 和 $B$ 處的對角和為 $180^\\circ$。",
         "en": "The four points lie on a circle. The opposite angles at $D$ and $B$ add to $180^\\circ$.",
         "mathLines": [
          "\\angle ADC=180^\\circ-\\angle ABC",
          "=180^\\circ-68^\\circ=112^\\circ"
         ]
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
         "zh": "第 1 步 · (a) 找出所有可能",
         "en": "Step 1 · (a) Count all outcomes"
        },
        "math": "4+3=7",
        "zh": "先點算所有人。排隊時交換兩人的位置便是另一個排列。",
        "en": "Count everyone first. Swapping two people gives a different order.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 點算個數",
         "en": "Step 2 · (a) Count the values"
        },
        "math": "7!=7\\times 6\\times 5\\times 4\\times 3\\times 2\\times 1\n=5040",
        "zh": "第一個位置有七人可選，第二個剩六人，如此類推。",
        "en": "There are seven choices for the first position, then six for the second, and so on.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 捆綁成一組",
         "en": "Step 3 · (b) Treat as one block"
        },
        "math": "4+1=5",
        "zh": "三名女生必須相鄰，先當成一組，跟四名男生一起排。",
        "en": "Group the three girls as one block and arrange it with the four boys.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 排列組內成員",
         "en": "Step 4 · (b) Arrange the block internally"
        },
        "math": "5!\\times 3!=120\\times 6=720",
        "zh": "組內三人可交換位置，每一個外部排列有六個內部排列。",
        "en": "The three girls can swap places. Each outer order allows six internal orders.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 計算概率",
         "en": "Step 5 · (b) Find the probability"
        },
        "math": "P=\\frac{720}{5040}=\\frac{1}{7}",
        "zh": "分子只計三人相鄰的排列，分母用第一部分的所有排列。",
        "en": "Count adjacent arrangements on top and use all arrangements from part (a) below.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 6 步 · (c) 先處理限制",
         "en": "Step 6 · (c) Start with the restriction"
        },
        "math": "4!=24",
        "zh": "女生不能相鄰，先排四名男生做分隔。",
        "en": "To separate the girls, arrange the four boys first.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (c) 找出可用位置",
         "en": "Step 7 · (c) Find the available positions"
        },
        "math": "3+2=5",
        "zh": "男生中間有三個空隙，加上兩端共有五個，每格最多放一名女生。",
        "en": "Three internal gaps and two ends give five slots, each holding at most one girl.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (c) 排列其餘位置",
         "en": "Step 8 · (c) Fill the remaining positions"
        },
        "math": "P^5_3=5\\times 4\\times 3=60",
        "zh": "三名女生依次選不同空隙，每放一人少一個空隙。",
        "en": "The three girls choose distinct gaps in turn. Each girl uses one gap.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 9 步 · (c) 計算概率",
         "en": "Step 9 · (c) Find the probability"
        },
        "math": "P=\\frac{24\\times 60}{5040}=\\frac{2}{7}",
        "zh": "把男生排列數乘女生插空方法數，再除以所有排列數。",
        "en": "Multiply the boys’ orders by the ways to place the girls, then divide by all orders.",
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
         "zh": "第 1 步 · (a) 找出拆項用的兩數",
         "en": "Step 1 · (a) Find two numbers for the split"
        },
        "math": "(-10)(-5)=2(25)\n-10-5=-15",
        "zh": "要拆開中間項，找兩數相乘得 $50$、相加得 $-15$。",
        "en": "To split the middle term, find numbers with product $50$ and sum $-15$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 分組抽出公因式",
         "en": "Step 2 · (a) Factorise by grouping"
        },
        "math": "2x(x-5)-5(x-5)\\le 0\n(2x-5)(x-5)\\le 0",
        "zh": "把 $-15x$ 拆成 $-10x-5x$，分組抽出相同的 $x-5$。",
        "en": "Split $-15x$ into $-10x-5x$. Group in pairs to extract $x-5$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 令因式等於零",
         "en": "Step 3 · (a) Set each factor to zero"
        },
        "math": "2x-5=0\\Rightarrow  x=\\frac{5}{2}\nx-5=0\\Rightarrow  x=5",
        "zh": "找出令乘積為零的兩點，把數線分成三段。",
        "en": "Find the two zeros to divide the number line into three intervals.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 找出範圍",
         "en": "Step 4 · (a) Find the interval"
        },
        "math": "\\frac{5}{2}\\le x\\le 5",
        "zh": "兩根之間兩因式異號，乘積為負。題目有等號，兩端都包括。",
        "en": "Between the roots the signs differ and the product is negative. Equality includes both ends.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 求差",
         "en": "Step 5 · (b) Find the difference"
        },
        "math": "L=15-x-x=15-2x",
        "zh": "靠牆的一邊不用圍欄。扣去垂直於牆的兩邊，剩下長度 $L$。",
        "en": "The wall needs no fence. Subtract both perpendicular sides to find the remaining length $L$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 寫出關係式",
         "en": "Step 6 · (b) Write the relationship"
        },
        "math": "x(15-2x)\\ge 25\n-2x^2+15x-25\\ge 0",
        "zh": "長方形面積是兩邊長相乘。「不少於」包括剛好二十五。",
        "en": "Multiply the side lengths for the area. “At least” includes exactly twenty-five.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 除以負數",
         "en": "Step 7 · (b) Divide by a negative number"
        },
        "math": "2x^2-15x+25\\le 0\n\\frac{5}{2}\\le x\\le 5",
        "zh": "兩邊乘負一，不等號反向，就得到第一部分已解的不等式。",
        "en": "Multiply by negative one and reverse the inequality. This is the inequality solved in part (a).",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (b) 解第二條不等式",
         "en": "Step 8 · (b) Solve the second inequality"
        },
        "math": "15-2x\\ge 6\n-2x\\ge -9\\Rightarrow  x\\le \\frac{9}{2}",
        "zh": "平行於牆的一邊也有長度限制。減十五再除以負二，記得反向。",
        "en": "Apply the separate limit on the side parallel to the wall. Subtract fifteen and reverse the sign on dividing by negative two.",
        "marking": "(2M)"
       },
       {
        "title": {
         "zh": "第 9 步 · (b) 比較結果",
         "en": "Step 9 · (b) Compare the results"
        },
        "math": "\\frac{9}{2}=4.5<5",
        "zh": "兩個上限都要遵守，較小的上限更嚴格。",
        "en": "Both upper bounds must hold. The smaller one is stricter.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 10 步 · (b) 取交集",
         "en": "Step 10 · (b) Find the intersection"
        },
        "math": "\\frac{5}{2}\\le x\\le \\frac{9}{2}",
        "zh": "保留原來的下限，再用較嚴格的上限，兩端均可取。",
        "en": "Keep the original lower bound and the stricter upper bound. Both endpoints are allowed.",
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
         "zh": "第 1 步 · (a)(i) 先看相反情況",
         "en": "Step 1 · (a)(i) Consider the complement"
        },
        "math": "P(\\text{Alan misses})=1-3/4=1/4\nP(\\text{Ben misses})=1-2/3=1/3",
        "zh": "先用一減去各自命中的概率，記下兩人的投失概率，稍後也會用到。",
        "en": "Subtract each scoring probability from one. Keep both miss probabilities for later.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a)(i) 運用乘法原理",
         "en": "Step 2 · (a)(i) Use the multiplication rule"
        },
        "math": "P(A=2)=\\frac{3}{4}\\times \\frac{3}{4}=\\frac{9}{16}",
        "zh": "設 $A$ 是阿倫的命中次數。兩球互相獨立，兩球都中要相乘。",
        "en": "Let $A$ count Alan’s baskets. Both independent shots must score, so multiply.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (a)(ii) 分開情況",
         "en": "Step 3 · (a)(ii) List the cases"
        },
        "math": "(A,B)=(1,0),(2,0),(2,1)",
        "zh": "用 $B$ 表示阿明的命中次數。「嚴格多於」排除和局，先列出全部勝出比分。",
        "en": "Let $B$ count Ben’s baskets. A strict win excludes ties. List all winning scores.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a)(ii) 計算概率",
         "en": "Step 4 · (a)(ii) Find the probability"
        },
        "math": "P(A=1)=2(3/4)(1/4)=3/8",
        "zh": "阿倫只中一球，有先中後失和先失後中兩種次序。",
        "en": "Alan can score once in two orders, hit then miss or miss then hit.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (a)(ii) 阿倫只中一球而勝出",
         "en": "Step 5 · (a)(ii) Alan wins with one basket"
        },
        "math": "P(B=0)=(1/3)^2=1/9\nP(A=1,B=0)=(3/8)(1/9)=1/24",
        "zh": "阿倫只中一球時，阿明必須兩球都失。兩人結果獨立，相乘便得第一種比分的概率。",
        "en": "If Alan scores once, Ben must miss twice. Multiply the independent probabilities for the first score.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (a)(ii) 先看相反情況",
         "en": "Step 6 · (a)(ii) Consider the complement"
        },
        "math": "P(B\\le 1)=1-(2/3)^2=5/9",
        "zh": "阿倫兩球都中時，只需排除阿明也兩球都中的和局。",
        "en": "If Alan scores twice, exclude only the tie where Ben also scores twice.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (a)(ii) 阿倫兩球全中而勝出",
         "en": "Step 7 · (a)(ii) Alan wins with two baskets"
        },
        "math": "P(A=2,B\\le 1)=(9/16)(5/9)\n=5/16",
        "zh": "用第一部分的兩球命中概率，乘阿明最多中一球的概率。",
        "en": "Multiply Alan’s two-hit probability from part (a)(i) by the chance Ben scores at most once.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (a)(ii) 求和",
         "en": "Step 8 · (a)(ii) Add the terms"
        },
        "math": "1/24+5/16=2/48+15/48=17/48",
        "zh": "按阿倫中一球或兩球分成兩類，不會重疊，通分後相加。",
        "en": "Alan scores either once or twice. Add the disjoint cases using a common denominator.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 9 步 · (b)(i) 分開情況",
         "en": "Step 9 · (b)(i) List the cases"
        },
        "math": "P(\\text{win on shot 1})=3/4",
        "zh": "玩法改變，一命中便停止。阿倫第一球命中就立即勝出。",
        "en": "The rules now stop play at the first basket. Alan can win immediately on shot one.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 10 步 · (b)(i) 計算一條路徑",
         "en": "Step 10 · (b)(i) Follow one path"
        },
        "math": "P(\\text{win on shot 3})\n=(1/4)(1/3)(3/4)=1/16",
        "zh": "要由阿倫在第三球勝出，必須先是阿倫失、阿明失，最後阿倫中。",
        "en": "To win on shot three, Alan must miss, Ben must miss and then Alan must score.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 11 步 · (b)(i) 求和",
         "en": "Step 11 · (b)(i) Add the terms"
        },
        "math": "P(\\text{Alan wins})=3/4+1/16\n=13/16",
        "zh": "兩個勝出時機互斥，將兩條路徑的概率相加。",
        "en": "Alan cannot win on both shots in one round, so add the two path probabilities.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 12 步 · (b)(ii) 計算一條路徑",
         "en": "Step 12 · (b)(ii) Follow one path"
        },
        "math": "P(\\text{draw})=(1/4)(1/3)(1/4)\n=1/48",
        "zh": "只有三球全失才和局。阿倫投兩球，所以投失概率用兩次。",
        "en": "Only three misses give a draw. Alan shoots twice, so his miss probability appears twice.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 13 步 · (b)(ii) 先看相反情況",
         "en": "Step 13 · (b)(ii) Consider the complement"
        },
        "math": "P(\\text{no draw})=1-1/48=47/48",
        "zh": "題目已知不是和局，所以用所有非和局的概率作分母。",
        "en": "The round is known to have a winner. Use the probability of a non-draw as the denominator.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 14 步 · (b)(ii) 計算概率",
         "en": "Step 14 · (b)(ii) Find the probability"
        },
        "math": "\\frac{13/16}{47/48}=\\frac{39/48}{47/48}\n=\\frac{39}{47}",
        "zh": "阿倫勝出必然不是和局，故分子直接用剛求出的勝出概率。",
        "en": "Every Alan win is already a non-draw. Use his full win probability as the numerator.",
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
         "zh": "第 1 步 · (a) 找半圓內的直角",
         "en": "Step 1 · (a) Find the angle in a semicircle"
        },
        "math": "\\angle ADB=90^\\circ",
        "zh": "直徑 $AB$ 的兩端連到圓周上的 $D$，半圓內的圓周角是直角。",
        "en": "Join the ends of diameter $AB$ to $D$ on the circle. An angle in a semicircle is a right angle.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 找切點的直角",
         "en": "Step 2 · (a) Find the right angle at contact"
        },
        "math": "\\angle ABE=90^\\circ",
        "zh": "$BE$ 在 $B$ 點與圓相切，故垂直於半徑 $OB$。直徑 $AB$ 在同一直線上。",
        "en": "Tangent $BE$ is perpendicular to radius $OB$ at $B$. Diameter $AB$ is on that same line.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 對照同一段弧",
         "en": "Step 3 · (a) Identify the common arc"
        },
        "math": "\\angle BAD=\\angle EAB",
        "zh": "$D$ 在 $AE$ 上，兩三角形共用 $A$ 處的角。",
        "en": "Point $D$ lies on $AE$, so the angle at $A$ is common to both triangles.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 證明三角形相似",
         "en": "Step 4 · (a) Show the triangles are similar"
        },
        "math": "\\triangle ABD\\sim \\triangle AEB",
        "zh": "兩對角相等，故由 AA 得相似。直角頂點 $D$ 和 $B$ 要放在對應位置。",
        "en": "Two angle pairs give AA similarity. Place the right-angle vertices $D$ and $B$ in corresponding positions.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 找弦的中點",
         "en": "Step 5 · (b) Find the chord midpoint"
        },
        "math": "OM\\perp AD,\\quad\\angle OME=90^\\circ",
        "zh": "圓心至弦中點 $M$ 的連線垂直於 $AD$，而 $ME$ 和 $AD$ 在同一直線上。",
        "en": "The line from the centre to chord midpoint $M$ is perpendicular to $AD$. Segment $ME$ lies on that same line.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 找切點的直角",
         "en": "Step 6 · (b) Find the right angle at contact"
        },
        "math": "\\angle OBE=90^\\circ",
        "zh": "找出切點 $B$。切線垂直於經過切點的半徑，所以這裏是直角。",
        "en": "Locate the point of contact $B$. The tangent is perpendicular to the radius through it.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 證明四點共圓",
         "en": "Step 7 · (b) Prove the points are concyclic"
        },
        "math": "\\angle OME+\\angle OBE=90^\\circ+90^\\circ=180^\\circ",
        "zh": "$M$ 和 $B$ 是四邊形的對角頂點。對角互補，故 $O,M,E,B$ 共圓。",
        "en": "The angles at $M$ and $B$ are opposite and supplementary. By the converse, $O,M,E,B$ are concyclic.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 8 步 · (c)(i) 加起兩段長度",
         "en": "Step 8 · (c)(i) Add the two lengths"
        },
        "math": "AE=AD+DE=16+9=25\\text{ cm}",
        "zh": "$AD$ 延長到 $E$，所以整段長度是兩段之和。",
        "en": "Side $AD$ extends to $E$, so add the two parts for the total length.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 9 步 · (c)(i) 配對對應邊",
         "en": "Step 9 · (c)(i) Match corresponding sides"
        },
        "math": "\\frac{AB}{AE}=\\frac{AD}{AB}",
        "zh": "按相似次序，$AB$ 對應 $AE$，而 $AD$ 對應 $AB$。",
        "en": "Match $AB$ with $AE$ and $AD$ with $AB$ in the order of the similar triangles.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 10 步 · (c)(i) 計算乘積",
         "en": "Step 10 · (c)(i) Multiply"
        },
        "math": "AB^2=AD\\times AE=16\\times 25=400",
        "zh": "交叉相乘，兩個 $AB$ 相乘成為平方。",
        "en": "Cross multiply. The two copies of $AB$ give a square.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 11 步 · (c)(i) 開平方",
         "en": "Step 11 · (c)(i) Take square roots"
        },
        "math": "AB=\\sqrt{400}=20\\text{ cm}",
        "zh": "邊長是正數，取正平方根。",
        "en": "Use the positive square root for a length.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 12 步 · (c)(i) 平分總數",
         "en": "Step 12 · (c)(i) Divide into two equal parts"
        },
        "math": "OB=20\\div 2=10\\text{ cm}",
        "zh": "剛才求出的是直徑，半徑只佔一半。",
        "en": "The length just found is the diameter. Take half for the radius.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 13 步 · (c)(ii) 找弦的中點",
         "en": "Step 13 · (c)(ii) Find the chord midpoint"
        },
        "math": "AM=MD=16\\div 2=8\\text{ cm}",
        "zh": "$M$ 是弦中點，所以兩段各佔一半。",
        "en": "Point $M$ bisects the chord. Each part is half the full length.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 14 步 · (c)(ii) 求 $OM$",
         "en": "Step 14 · (c)(ii) Find $OM$"
        },
        "math": "OM=\\sqrt{10^2-8^2}=6\\text{ cm}",
        "zh": "在 $\\triangle OAM$，半徑 $OA$ 是斜邊，減去 $AM$ 的平方再開平方。",
        "en": "In $\\triangle OAM$, radius $OA$ is the hypotenuse. Subtract the square of $AM$ and take the square root.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 15 步 · (c)(ii) 加起兩段長度",
         "en": "Step 15 · (c)(ii) Add the two lengths"
        },
        "math": "ME=MD+DE=8+9=17\\text{ cm}",
        "zh": "由 $M$ 到 $E$ 先經過 $D$，把兩段相加。",
        "en": "From $M$ to $E$ we pass through $D$. Add the segments.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 16 步 · (c)(ii) 求 $BE$",
         "en": "Step 16 · (c)(ii) Find $BE$"
        },
        "math": "BE=\\sqrt{25^2-20^2}=15\\text{ cm}",
        "zh": "轉看 $\\triangle ABE$，這次 $AE$ 是斜邊，已知另一邊是直徑 $AB$。",
        "en": "In $\\triangle ABE$, the hypotenuse is $AE$. The other known leg is diameter $AB$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 17 步 · (c)(ii) 求 $\\triangle OME$ 的面積",
         "en": "Step 17 · (c)(ii) Find the area of $\\triangle OME$"
        },
        "math": "[OME]=\\frac12\\times 6\\times 17=51\\text{ cm}^2",
        "zh": "沿 $OE$ 分開四邊形，先用互相垂直的 $OM$ 和 $ME$ 作底和高。",
        "en": "Split along $OE$. Use perpendicular sides $OM$ and $ME$ as the first base and height.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 18 步 · (c)(ii) 求 $\\triangle OBE$ 的面積",
         "en": "Step 18 · (c)(ii) Find the area of $\\triangle OBE$"
        },
        "math": "[OBE]=\\frac12\\times 10\\times 15=75\\text{ cm}^2",
        "zh": "另一個三角形在 $B$ 處有直角，所以用 $OB$ 和 $BE$。",
        "en": "The other triangle has its right angle at $B$, so use $OB$ and $BE$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 19 步 · (c)(ii) 求和",
         "en": "Step 19 · (c)(ii) Add the terms"
        },
        "math": "[OMEB]=51+75=126\\text{ cm}^2",
        "zh": "兩個三角形沒有重疊，面積相加就是整個四邊形的面積。",
        "en": "The triangles do not overlap. Add their areas to get the whole quadrilateral.",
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
         "ref": "(angle in a semicircle)",
         "polygons": [
          [
           "A",
           "B",
           "D"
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
          ]
         ],
         "zh": "直徑 $AB$ 的兩端連到圓周上的 $D$，半圓內的圓周角是直角。",
         "en": "Join the ends of diameter $AB$ to $D$ on the circle. An angle in a semicircle is a right angle.",
         "mathLines": [
          "\\angle ADB=90^\\circ"
         ]
        },
        {
         "ref": "(tangent ⊥ radius)",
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
           "E",
           "90°",
           "claim",
           16
          ]
         ],
         "zh": "$BE$ 在 $B$ 點與圓相切，故垂直於半徑 $OB$。直徑 $AB$ 在同一直線上。",
         "en": "Tangent $BE$ is perpendicular to radius $OB$ at $B$. Diameter $AB$ is on that same line.",
         "mathLines": [
          "\\angle ABE=90^\\circ"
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
           "E",
           "accent"
          ]
         ],
         "zh": "$D$ 在 $AE$ 上，兩三角形共用 $A$ 處的角。",
         "en": "Point $D$ lies on $AE$, so the angle at $A$ is common to both triangles.",
         "mathLines": [
          "\\angle BAD=\\angle EAB"
         ]
        },
        {
         "ref": "(AA)",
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
         "zh": "兩對角相等，故由 AA 得相似。直角頂點 $D$ 和 $B$ 要放在對應位置。",
         "en": "Two angle pairs give AA similarity. Place the right-angle vertices $D$ and $B$ in corresponding positions.",
         "mathLines": [
          "\\triangle ABD\\sim \\triangle AEB"
         ]
        },
        {
         "arcs": [
          [
           "M",
           "O",
           "E",
           "90°",
           "claim",
           16
          ]
         ],
         "zh": "圓心至弦中點 $M$ 的連線垂直於 $AD$，而 $ME$ 和 $AD$ 在同一直線上。",
         "en": "The line from the centre to chord midpoint $M$ is perpendicular to $AD$. Segment $ME$ lies on that same line.",
         "mathLines": [
          "OM\\perp AD,\\quad\\angle OME=90^\\circ"
         ]
        },
        {
         "ref": "(tangent ⊥ radius)",
         "rays": [
          [
           "O",
           "B",
           "accent"
          ],
          [
           "B",
           "E",
           "accent"
          ]
         ],
         "zh": "找出切點 $B$。切線垂直於經過切點的半徑，所以這裏是直角。",
         "en": "Locate the point of contact $B$. The tangent is perpendicular to the radius through it.",
         "mathLines": [
          "\\angle OBE=90^\\circ"
         ]
        },
        {
         "polygons": [
          [
           "O",
           "M",
           "E",
           "B"
          ]
         ],
         "zh": "$M$ 和 $B$ 是四邊形的對角頂點。對角互補，故 $O,M,E,B$ 共圓。",
         "en": "The angles at $M$ and $B$ are opposite and supplementary. By the converse, $O,M,E,B$ are concyclic.",
         "mathLines": [
          "\\angle OME+\\angle OBE=90^\\circ+90^\\circ=180^\\circ"
         ]
        },
        {
         "rays": [
          [
           "A",
           "E",
           "accent"
          ]
         ],
         "zh": "$AD$ 延長到 $E$，所以整段長度是兩段之和。",
         "en": "Side $AD$ extends to $E$, so add the two parts for the total length.",
         "mathLines": [
          "AE=AD+DE=16+9=25\\text{ cm}"
         ]
        },
        {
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
         "zh": "按相似次序，$AB$ 對應 $AE$，而 $AD$ 對應 $AB$。",
         "en": "Match $AB$ with $AE$ and $AD$ with $AB$ in the order of the similar triangles.",
         "mathLines": [
          "\\frac{AB}{AE}=\\frac{AD}{AB}"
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
           "E",
           "accent"
          ]
         ],
         "zh": "交叉相乘，兩個 $AB$ 相乘成為平方。",
         "en": "Cross multiply. The two copies of $AB$ give a square.",
         "mathLines": [
          "AB^2=AD\\times AE=16\\times 25=400"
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
          "AB=\\sqrt{400}=20\\text{ cm}"
         ]
        },
        {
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
         ],
         "rays": [
          [
           "O",
           "B",
           "accent"
          ]
         ],
         "zh": "剛才求出的是直徑，半徑只佔一半。",
         "en": "The length just found is the diameter. Take half for the radius.",
         "mathLines": [
          "OB=20\\div 2=10\\text{ cm}"
         ]
        },
        {
         "rays": [
          [
           "A",
           "M",
           "accent"
          ],
          [
           "M",
           "D",
           "accent"
          ]
         ],
         "zh": "$M$ 是弦中點，所以兩段各佔一半。",
         "en": "Point $M$ bisects the chord. Each part is half the full length.",
         "mathLines": [
          "AM=MD=16\\div 2=8\\text{ cm}"
         ]
        },
        {
         "ref": "(Pythagoras)",
         "polygons": [
          [
           "O",
           "A",
           "M"
          ]
         ],
         "zh": "在 $\\triangle OAM$，半徑 $OA$ 是斜邊，減去 $AM$ 的平方再開平方。",
         "en": "In $\\triangle OAM$, radius $OA$ is the hypotenuse. Subtract the square of $AM$ and take the square root.",
         "mathLines": [
          "OM=\\sqrt{10^2-8^2}=6\\text{ cm}"
         ]
        },
        {
         "rays": [
          [
           "M",
           "E",
           "accent"
          ]
         ],
         "zh": "由 $M$ 到 $E$ 先經過 $D$，把兩段相加。",
         "en": "From $M$ to $E$ we pass through $D$. Add the segments.",
         "mathLines": [
          "ME=MD+DE=8+9=17\\text{ cm}"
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
         "zh": "轉看 $\\triangle ABE$，這次 $AE$ 是斜邊，已知另一邊是直徑 $AB$。",
         "en": "In $\\triangle ABE$, the hypotenuse is $AE$. The other known leg is diameter $AB$.",
         "mathLines": [
          "BE=\\sqrt{25^2-20^2}=15\\text{ cm}"
         ]
        },
        {
         "polygons": [
          [
           "O",
           "M",
           "E"
          ]
         ],
         "zh": "沿 $OE$ 分開四邊形，先用互相垂直的 $OM$ 和 $ME$ 作底和高。",
         "en": "Split along $OE$. Use perpendicular sides $OM$ and $ME$ as the first base and height.",
         "mathLines": [
          "[OME]=\\frac12\\times 6\\times 17=51\\text{ cm}^2"
         ]
        },
        {
         "polygons": [
          [
           "O",
           "B",
           "E"
          ]
         ],
         "zh": "另一個三角形在 $B$ 處有直角，所以用 $OB$ 和 $BE$。",
         "en": "The other triangle has its right angle at $B$, so use $OB$ and $BE$.",
         "mathLines": [
          "[OBE]=\\frac12\\times 10\\times 15=75\\text{ cm}^2"
         ]
        },
        {
         "polygons": [
          [
           "O",
           "M",
           "E",
           "B"
          ]
         ],
         "final": true,
         "answer": "(c)(i) r = 10 cm   (ii) Area = 126 cm²",
         "zh": "兩個三角形沒有重疊，面積相加就是整個四邊形的面積。",
         "en": "The triangles do not overlap. Add their areas to get the whole quadrilateral.",
         "mathLines": [
          "[OMEB]=51+75=126\\text{ cm}^2"
         ]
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
