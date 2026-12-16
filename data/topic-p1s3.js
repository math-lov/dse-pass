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
         "zh": "第 1 步 · 展開括號",
         "en": "Step 1 · Expand the brackets"
        },
        "math": "3x^2-6x=5x+4",
        "zh": "先把 $3x$ 分別乘入括號的兩項，留意負號。",
        "en": "Multiply both terms in the bracket by $3x$, keeping the minus sign.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · 移項",
         "en": "Step 2 · Move terms"
        },
        "math": "3x^2-6x-5x-4=0\n3x^2-11x-4=0",
        "zh": "右邊兩項移到左邊後都變號，再合併一次項。",
        "en": "Both terms change sign when moved to the left. Combine the linear terms.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 找出拆項用的兩數",
         "en": "Step 3 · Find two numbers for the split"
        },
        "math": "(-12)\\times 1=3\\times (-4)\n-12+1=-11",
        "zh": "要拆中間項，找兩數相乘得首尾係數之積，相加得中間係數。",
        "en": "To split the middle term, find two numbers with product $3\\times (-4)$ and sum $-11$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · 拆開中間項",
         "en": "Step 4 · Split the middle term"
        },
        "math": "3x^2-12x+x-4=0",
        "zh": "把 $-11x$ 寫成 $-12x+x$，方便每兩項一組。",
        "en": "Write $-11x$ as $-12x+x$ to make two pairs.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · 抽出公因式",
         "en": "Step 5 · Take out the common factor"
        },
        "math": "3x(x-4)+(x-4)=0\n(3x+1)(x-4)=0",
        "zh": "前兩項抽出 $3x$，後兩項有相同的括號，再抽出 $x-4$。",
        "en": "Take $3x$ out of the first pair. Both pairs now contain $x-4$, so factor it out.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 6 步 · 令因式等於零",
         "en": "Step 6 · Set each factor to zero"
        },
        "math": "3x+1=0\\quad\\text{or}\\quad x-4=0\nx=-\\frac{1}{3}\\quad\\text{or}\\quad x=4",
        "zh": "逐一令因式等於零，第一式要先減一再除以三。",
        "en": "Set each factor to zero. In the first equation subtract one and divide by three.",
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
         "zh": "第 1 步 · (a) 寫出關係式",
         "en": "Step 1 · (a) Write the relationship"
        },
        "math": "18x+25(40-x)",
        "zh": "收入等於單價乘數量。書籤有 $x$ 個，餘下的才是鎖匙扣。",
        "en": "Multiply price by quantity. There are $x$ bookmarks and the rest are key rings.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 展開括號",
         "en": "Step 2 · (a) Expand the brackets"
        },
        "math": "18x+25(40-x)\\ge 860\n18x+1000-25x\\ge 860",
        "zh": "「不少於」包括剛好達標，展開時 $25$ 也要乘 $-x$。",
        "en": "“At least” includes equality. Multiply $-x$ by $25$ as well.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 整理同類項",
         "en": "Step 3 · (a) Collect like terms"
        },
        "math": "1000-7x\\ge 860\n-7x\\ge -140",
        "zh": "合併書籤數目的兩項，兩邊再減去 $1000$。",
        "en": "Combine the two terms in $x$, then subtract $1000$ on both sides.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 除以負數",
         "en": "Step 4 · (a) Divide by a negative number"
        },
        "math": "x\\le 20\n0\\le x\\le 20,\\quad x\\in \\mathbb{Z}",
        "zh": "除以 $-7$ 要反向。書籤數目還要是非負整數。",
        "en": "Reverse the inequality when dividing by $-7$. The number of bookmarks must be a nonnegative integer.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 寫出關係式",
         "en": "Step 5 · (b) Write the relationship"
        },
        "math": "x\\ge \\frac{40-x}{2}",
        "zh": "「一半」指鎖匙扣數目的一半，先把整個數量放在分子。",
        "en": "Take half of the number of key rings. Put the entire quantity on top.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 消去分母",
         "en": "Step 6 · (b) Clear the denominator"
        },
        "math": "2x\\ge 40-x\n3x\\ge 40\\Rightarrow  x\\ge 13\\frac{1}{3}",
        "zh": "兩邊乘二，再加 $x$。除以三後得到新的下限。",
        "en": "Multiply by two and add $x$ to both sides. Divide by three to find the new lower bound.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 按題意取捨",
         "en": "Step 7 · (b) Check the restrictions"
        },
        "math": "14\\le x\\le 20\n\\min x=14",
        "zh": "$13$ 未達下限，下一個整數 $14$ 亦符合第一部分的上限。",
        "en": "The integer $13$ is too small. The next integer $14$ also meets the upper limit from part (a).",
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
         "zh": "第 1 步 · 選取判別式條件",
         "en": "Step 1 · Choose the discriminant condition"
        },
        "math": "\\Delta=b^2-4ac\\ge 0",
        "zh": "「有實根」包括重根，所以根號內的數可以是零或正數。",
        "en": "Real roots include equal roots, so the expression under the square root can be zero or positive.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · 辨認係數",
         "en": "Step 2 · Identify the coefficients"
        },
        "math": "a=2,\\ b=-8,\\ c=3k+2",
        "zh": "對照 $ax^2+bx+c=0$，不含 $x$ 的整部分就是常數項。",
        "en": "Compare with $ax^2+bx+c=0$. The entire part without $x$ is the constant term.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · 代入已知值",
         "en": "Step 3 · Substitute the known values"
        },
        "math": "\\Delta= (-8)^2 - 4(2)(3k + 2) \\ge 0",
        "zh": "把一次項係數整個平方，常數項也用括號包好。",
        "en": "Square the entire coefficient of $x$ and put the constant term in brackets.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 4 步 · 展開括號",
         "en": "Step 4 · Expand the brackets"
        },
        "math": "64-8(3k+2)\\ge 0\n64-24k-16\\ge 0",
        "zh": "負八平方得 $64$，括號內兩項都要乘 $-8$。",
        "en": "Squaring negative eight gives $64$. Multiply both terms by $-8$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · 整理同類項",
         "en": "Step 5 · Collect like terms"
        },
        "math": "48-24k\\ge 0\n-24k\\ge -48",
        "zh": "先合併常數，再將兩邊同時減去 $48$。",
        "en": "Combine constants and subtract $48$ on both sides.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · 除以負數",
         "en": "Step 6 · Divide by a negative number"
        },
        "math": "k\\le 2",
        "zh": "除以負數 $-24$，不等號反向。等號代表重根，仍要保留。",
        "en": "Dividing by $-24$ reverses the inequality. Keep equality because a repeated root is real.",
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
         "zh": "第 1 步 · (a) 讀出斜率",
         "en": "Step 1 · (a) Read the gradient"
        },
        "math": "y=\\frac{2}{3}x+4\nm_2=m_1=\\frac{2}{3}",
        "zh": "把第一式改寫成斜截式，平行直線的斜率相等。",
        "en": "Write the first line in slope-intercept form. Parallel lines have equal gradients.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 寫出直線方程",
         "en": "Step 2 · (a) Write the line equation"
        },
        "math": "y-2=\\frac{2}{3}(x-6)",
        "zh": "把已知點 $(6,2)$ 放進點斜式 $y-y_1=m(x-x_1)$。",
        "en": "Put the known point $(6,2)$ in the point-gradient form $y-y_1=m(x-x_1)$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 消去分母",
         "en": "Step 3 · (a) Clear the denominator"
        },
        "math": "3y-6=2x-12\n2x-3y-6=0",
        "zh": "每項乘三去分母，再將各項放在同一邊。",
        "en": "Multiply through by three to clear the fraction and collect all terms on one side.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 找兩個橫截距",
         "en": "Step 4 · (b) Find both $x$-intercepts"
        },
        "math": "y=0:\\quad 2x=-12\\text{ or }2x=6\nA=(-6,0),\\quad D=(3,0)",
        "zh": "兩式分別代入 $y=0$，求出兩個 $x$ 軸截點。",
        "en": "Put $y=0$ in each line to find the two points on the $x$-axis.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 找兩個縱截距",
         "en": "Step 5 · (b) Find both $y$-intercepts"
        },
        "math": "x=0:\\quad 3y=12\\text{ or }3y=-6\nB=(0,4),\\quad E=(0,-2)",
        "zh": "這次兩式都代入 $x=0$，求出兩個 $y$ 軸截點。",
        "en": "This time put $x=0$ in both lines to find the two points on the $y$-axis.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 求差",
         "en": "Step 6 · (b) Find the difference"
        },
        "math": "AD=3-(-6)=9\nBE=4-(-2)=6",
        "zh": "兩條對角線都沿着軸，分別以較大坐標減較小坐標。",
        "en": "Both diagonals lie along the axes. Subtract the smaller coordinate from the larger on each axis.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 計算面積",
         "en": "Step 7 · (b) Find the area"
        },
        "math": "\\text{Area}=\\frac{1}{2}\\times 9\\times 6=27",
        "zh": "沿 $AD$ 分成兩個三角形，共用底邊，兩個高相加正是 $BE$。",
        "en": "Split along $AD$. The two triangles share a base and their heights add up to $BE$.",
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
         "zh": "第 1 步 · (a) 求和",
         "en": "Step 1 · (a) Add the terms"
        },
        "math": "14+22=36",
        "zh": "沿港鐵一欄，把中四和中五兩個人數加起來。",
        "en": "Read the MTR column and add the S4 and S5 counts.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 計算概率",
         "en": "Step 2 · (a) Find the probability"
        },
        "math": "P(\\text{MTR})=\\frac{36}{60}=\\frac{3}{5}",
        "zh": "從全體學生中隨機選一人，所以分母是六十。",
        "en": "The student is chosen from the entire group, so the denominator is sixty.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 讀取圖中資料",
         "en": "Step 3 · (b) Read the diagram"
        },
        "math": "n(\\text{S5}\\cap\\text{Bus})=8",
        "zh": "「中五且乘巴士」要同時符合兩項，只看中五一行和巴士一欄交會的一格。",
        "en": "Both conditions must hold. Read the single cell where the S5 row meets the bus column.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 計算概率",
         "en": "Step 4 · (b) Find the probability"
        },
        "math": "P(\\text{S5} \\cap \\text{Bus}) = \\frac{8}{60} = \\frac{2}{15}",
        "zh": "仍然從全體六十人中抽一人，分子只計剛才的八人。",
        "en": "The draw is still from all sixty students. Only the eight in that cell count on top.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 5 步 · (c) 找出所有可能",
         "en": "Step 5 · (c) Count all outcomes"
        },
        "math": "n(\\text{S5})=22+8=30",
        "zh": "這次是「或」，先把整行中五學生加起來。",
        "en": "For “or”, first count everyone in the S5 row.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (c) 找出重複部分",
         "en": "Step 6 · (c) Identify the overlap"
        },
        "math": "30+36-22=44",
        "zh": "中五乘港鐵的二十二人同時在兩組中，相加後要扣回一次。",
        "en": "The twenty-two S5 MTR users belong to both groups. Subtract them once after adding.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (c) 計算概率",
         "en": "Step 7 · (c) Find the probability"
        },
        "math": "P=\\frac{44}{60}=\\frac{11}{15}",
        "zh": "用不重複的人數除以總人數，分子分母同除以四。",
        "en": "Divide the distinct count by the total and simplify by four.",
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
         "zh": "第 1 步 · (a) 先處理限制",
         "en": "Step 1 · (a) Start with the restriction"
        },
        "math": "P^5_2=5\\times 4=20",
        "zh": "先排兩端。左端有五名教師可選，右端只剩四名。",
        "en": "Fill the ends first. Choose from five teachers on the left and four on the right.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 排列其餘位置",
         "en": "Step 2 · (a) Fill the remaining positions"
        },
        "math": "7!=5040",
        "zh": "餘下三名教師和四名學生可任意坐在中間七個位置。",
        "en": "The remaining three teachers and four students can sit in any order in the middle.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 運用乘法原理",
         "en": "Step 3 · (a) Use the multiplication rule"
        },
        "math": "20\\times 5040=100800",
        "zh": "每一種兩端安排都可配上全部中間排列。",
        "en": "Each choice of ends allows every arrangement of the middle.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 捆綁成一組",
         "en": "Step 4 · (b) Treat as one block"
        },
        "math": "(5+1)!=6!=720",
        "zh": "四名學生要相鄰，當成一組，跟五名教師一起排。",
        "en": "Treat the four adjacent students as one block and arrange it with the five teachers.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 排列組內成員",
         "en": "Step 5 · (b) Arrange the block internally"
        },
        "math": "4!=24",
        "zh": "同一組內，四名學生仍可互換座位。",
        "en": "The four students can still swap seats within the block.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 運用乘法原理",
         "en": "Step 6 · (b) Use the multiplication rule"
        },
        "math": "720\\times 24=17280",
        "zh": "每個組外排列都配上所有組內次序。",
        "en": "Each outer arrangement allows every order inside the block.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 7 步 · (c) 找出可用位置",
         "en": "Step 7 · (c) Find the available positions"
        },
        "math": "T\\,S\\,T\\,S\\,T\\,S\\,T\\,S\\,T",
        "zh": "教師比學生多一人。要交替而坐，首尾都必須是教師 $T$，學生 $S$ 坐在中間的空隙。",
        "en": "There is one more teacher than student. Alternation forces teachers $T$ at both ends and students $S$ in the gaps.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (c) 排列其餘位置",
         "en": "Step 8 · (c) Fill the remaining positions"
        },
        "math": "5!=120,\\quad4!=24",
        "zh": "五名教師排入教師位，四名學生排入學生位。",
        "en": "Arrange the five teachers in their slots and the four students in theirs.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 9 步 · (c) 運用乘法原理",
         "en": "Step 9 · (c) Use the multiplication rule"
        },
        "math": "120\\times 24=2880",
        "zh": "兩組排列可自由配搭，只有一種交替模式，不用再乘二。",
        "en": "Combine the two orders. There is only one alternating pattern, so no factor of two is needed.",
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
         "zh": "第 1 步 · (a) 找出 $A$ 處的直角",
         "en": "Step 1 · (a) Find the right angle at $A$"
        },
        "math": "\\angle OAP=90^\\circ",
        "zh": "找出切點 $A$。切線垂直於經過切點的半徑，所以這裏是直角。",
        "en": "Locate the point of contact $A$. The tangent is perpendicular to the radius through it.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 找出 $B$ 處的直角",
         "en": "Step 2 · (a) Find the right angle at $B$"
        },
        "math": "\\angle OBP=90^\\circ",
        "zh": "找出切點 $B$。切線垂直於經過切點的半徑，所以這裏是直角。",
        "en": "Locate the point of contact $B$. The tangent is perpendicular to the radius through it.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 求和",
         "en": "Step 3 · (a) Add the terms"
        },
        "math": "90^\\circ+90^\\circ+56^\\circ=236^\\circ",
        "zh": "看四邊形 $OAPB$，先加起兩個直角和已知的 $P$ 處的角。",
        "en": "In quadrilateral $OAPB$, add both right angles and the given angle at $P$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 求差",
         "en": "Step 4 · (a) Find the difference"
        },
        "math": "\\angle AOB=360^\\circ-236^\\circ=124^\\circ",
        "zh": "四邊形的內角和為 $360^\\circ$，扣去三個已知角，剩下圓心角。",
        "en": "Subtract the three known angles from the quadrilateral angle sum of $360^\\circ$ to get the central angle.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 求圓周角",
         "en": "Step 5 · (b) Find the angle at the circumference"
        },
        "math": "\\angle ACB=124^\\circ\\div 2=62^\\circ",
        "zh": "兩角都對弧 $AB$。圓周上的角是圓心角的一半。",
        "en": "Both angles stand on arc $AB$. The angle at the circumference is half the angle at the centre.",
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
         "ref": "(tangent ⊥ radius)",
         "arcs": [
          [
           "A",
           "O",
           "P",
           "90°",
           "claim",
           16
          ]
         ],
         "zh": "找出切點 $A$。切線垂直於經過切點的半徑，所以這裏是直角。",
         "en": "Locate the point of contact $A$. The tangent is perpendicular to the radius through it.",
         "mathLines": [
          "\\angle OAP=90^\\circ"
         ]
        },
        {
         "ref": "(tangent ⊥ radius)",
         "arcs": [
          [
           "B",
           "O",
           "P",
           "90°",
           "claim",
           16
          ]
         ],
         "zh": "找出切點 $B$。切線垂直於經過切點的半徑，所以這裏是直角。",
         "en": "Locate the point of contact $B$. The tangent is perpendicular to the radius through it.",
         "mathLines": [
          "\\angle OBP=90^\\circ"
         ]
        },
        {
         "polygons": [
          [
           "O",
           "A",
           "P",
           "B"
          ]
         ],
         "zh": "看四邊形 $OAPB$，先加起兩個直角和已知的 $P$ 處的角。",
         "en": "In quadrilateral $OAPB$, add both right angles and the given angle at $P$.",
         "mathLines": [
          "90^\\circ+90^\\circ+56^\\circ=236^\\circ"
         ]
        },
        {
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
          ]
         ],
         "zh": "四邊形的內角和為 $360^\\circ$，扣去三個已知角，剩下圓心角。",
         "en": "Subtract the three known angles from the quadrilateral angle sum of $360^\\circ$ to get the central angle.",
         "mathLines": [
          "\\angle AOB=360^\\circ-236^\\circ=124^\\circ"
         ]
        },
        {
         "circleArcs": [
          [
           "A",
           "B",
           "C",
           "accent"
          ]
         ],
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
         "answer": "(a) ∠AOB = 124°   (b) ∠ACB = 62°",
         "zh": "兩角都對弧 $AB$。圓周上的角是圓心角的一半。",
         "en": "Both angles stand on arc $AB$. The angle at the circumference is half the angle at the centre.",
         "mathLines": [
          "\\angle ACB=124^\\circ\\div 2=62^\\circ"
         ]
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
         "zh": "第 1 步 · (a) 比較兩條弦",
         "en": "Step 1 · (a) Compare the chords"
        },
        "math": "AB=CD",
        "zh": "先看兩條有相同刻痕的弦，它們的長度相等。",
        "en": "Start with the two chords with matching ticks. They have equal lengths.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 求圓心角",
         "en": "Step 2 · (a) Find the central angle"
        },
        "math": "\\angle COD=\\angle AOB=110^\\circ",
        "zh": "同圓內等弦所對的圓心角相等，分別把弦的兩端連到 $O$。",
        "en": "Equal chords in a circle give equal central angles. Join both ends of each chord to $O$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 按弧長分配角度",
         "en": "Step 3 · (b) Use the arc ratio"
        },
        "math": "\\widehat{AB}:\\widehat{BC}=110:80",
        "zh": "同圓內弧長與圓心角成正比，兩段弧和兩個角的次序要相同。",
        "en": "Arc lengths in a circle are proportional to their central angles. Keep the arcs and angles in matching order.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 計算比值",
         "en": "Step 4 · (b) Find the ratio"
        },
        "math": "\\widehat{AB}=16\\times \\frac{110}{80}=22\\text{ cm}",
        "zh": "十六厘米對應八十度，用它乘上剛才的比值。",
        "en": "Sixteen centimetres corresponds to eighty degrees. Multiply it by the ratio.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 5 步 · (c) 對照同一段弧",
         "en": "Step 5 · (c) Identify the common arc"
        },
        "math": "\\text{Reflex }\\angle AOC=110^\\circ+80^\\circ=190^\\circ",
        "zh": "所求角的頂點是 $D$，要取不經 $D$ 的弧 $ABC$，所以要把兩個圓心角相加。",
        "en": "The vertex is $D$, so use arc $ABC$ avoiding $D$. Add both central angles to get the reflex angle.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (c) 求圓周角",
         "en": "Step 6 · (c) Find the angle at the circumference"
        },
        "math": "\\angle ADC=190^\\circ\\div 2=95^\\circ",
        "zh": "兩角都對弧 $AC$。圓周上的角是圓心角的一半。",
        "en": "Both angles stand on arc $AC$. The angle at the circumference is half the angle at the centre.",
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
          ]
         ],
         "zh": "先看兩條有相同刻痕的弦，它們的長度相等。",
         "en": "Start with the two chords with matching ticks. They have equal lengths.",
         "mathLines": [
          "AB=CD"
         ]
        },
        {
         "arcs": [
          [
           "O",
           "D",
           "C",
           "110°",
           "claim",
           22
          ]
         ],
         "zh": "同圓內等弦所對的圓心角相等，分別把弦的兩端連到 $O$。",
         "en": "Equal chords in a circle give equal central angles. Join both ends of each chord to $O$.",
         "mathLines": [
          "\\angle COD=\\angle AOB=110^\\circ"
         ]
        },
        {
         "circleArcs": [
          [
           "A",
           "B",
           "D",
           "accent"
          ],
          [
           "B",
           "C",
           "D",
           "accent"
          ]
         ],
         "zh": "同圓內弧長與圓心角成正比，兩段弧和兩個角的次序要相同。",
         "en": "Arc lengths in a circle are proportional to their central angles. Keep the arcs and angles in matching order.",
         "mathLines": [
          "\\widehat{AB}:\\widehat{BC}=110:80"
         ]
        },
        {
         "circleArcs": [
          [
           "A",
           "B",
           "D",
           "accent"
          ]
         ],
         "zh": "十六厘米對應八十度，用它乘上剛才的比值。",
         "en": "Sixteen centimetres corresponds to eighty degrees. Multiply it by the ratio.",
         "mathLines": [
          "\\widehat{AB}=16\\times \\frac{110}{80}=22\\text{ cm}"
         ]
        },
        {
         "circleArcs": [
          [
           "A",
           "B",
           "D",
           "accent"
          ],
          [
           "B",
           "C",
           "D",
           "accent"
          ]
         ],
         "zh": "所求角的頂點是 $D$，要取不經 $D$ 的弧 $ABC$，所以要把兩個圓心角相加。",
         "en": "The vertex is $D$, so use arc $ABC$ avoiding $D$. Add both central angles to get the reflex angle.",
         "mathLines": [
          "\\text{Reflex }\\angle AOC=110^\\circ+80^\\circ=190^\\circ"
         ]
        },
        {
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
         "answer": "(a) 110°   (b) 22 cm   (c) ∠ADC = 95°",
         "zh": "兩角都對弧 $AC$。圓周上的角是圓心角的一半。",
         "en": "Both angles stand on arc $AC$. The angle at the circumference is half the angle at the centre.",
         "mathLines": [
          "\\angle ADC=190^\\circ\\div 2=95^\\circ"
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
         "zh": "第 1 步 · (a) 寫出變分關係",
         "en": "Step 1 · (a) Write the variation formula"
        },
        "math": "z=\\frac{kx^2}{\\sqrt{y}}",
        "zh": "正變的 $x^2$ 在分子，反變的 $\\sqrt{y}$ 在分母，乘入常數 $k$。",
        "en": "Put $x^2$ on top for direct variation and $\\sqrt{y}$ below for inverse variation. Include $k$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 代入已知值",
         "en": "Step 2 · (a) Substitute the known values"
        },
        "math": "32=\\frac{k(4^2)}{\\sqrt{9}}=\\frac{16k}{3}",
        "zh": "先用三個數值都已知的一組，平方和開平方要分清。",
        "en": "Use the complete set of values first. Square $4$ but take the square root of $9$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 求變分常數",
         "en": "Step 3 · (a) Find the constant"
        },
        "math": "96=16k\\Rightarrow  k=6\nz=\\frac{6x^2}{\\sqrt{y}}",
        "zh": "兩邊乘三再除以十六，然後把常數寫回關係式。",
        "en": "Multiply by three and divide by sixteen. Put the constant back into the formula.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 代入新數值",
         "en": "Step 4 · (a) Use the new values"
        },
        "math": "z=\\frac{6(5^2)}{\\sqrt{25}}=\\frac{150}{5}=30",
        "zh": "改用新數值，分母是二十五的平方根。",
        "en": "Substitute the new values. The denominator is the square root of twenty-five.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 代入新數值",
         "en": "Step 5 · (b) Use the new values"
        },
        "math": "x'=0.9x,\\quad y'=0.81y",
        "zh": "減少一成剩九成，減少百分之十九剩百分之八十一。",
        "en": "A ten percent decrease leaves ninety percent. A nineteen percent decrease leaves eighty-one percent.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 代入已知值",
         "en": "Step 6 · (b) Substitute the known values"
        },
        "math": "(0.9x)^2=0.81x^2\n\\sqrt{0.81y}=0.9\\sqrt{y}",
        "zh": "分子的倍數要平方，分母的倍數則要開平方。",
        "en": "Square the multiplier on top and take the square root of the multiplier below.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 計算比值",
         "en": "Step 7 · (b) Find the ratio"
        },
        "math": "\\frac{z'}{z}=\\frac{0.81}{0.9}=0.9",
        "zh": "用新值除以原值，相同的部分約去，只剩兩個倍數的比。",
        "en": "Divide the new value by the original. Common factors cancel, leaving the ratio of the multipliers.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (b) 換算百分變化",
         "en": "Step 8 · (b) Find the percentage change"
        },
        "math": "(0.9-1)\\times 100\\%=-10\\%",
        "zh": "新值只剩原來九成，所以 $z$ 減少一成。",
        "en": "The new value is ninety percent of the original, so $z$ decreases by ten percent.",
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
         "zh": "第 1 步 · (a) 選取代入的數",
         "en": "Step 1 · (a) Find the input"
        },
        "math": "x+2=0\\Rightarrow  x=-2\np(-2)=0",
        "zh": "整除表示餘數為零，由因式定理代入負二。",
        "en": "Exact division gives zero remainder. Use the factor theorem at negative two.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 代入已知值",
         "en": "Step 2 · (a) Substitute the known values"
        },
        "math": "-16+12-2c-6=0\n-10-2c=0\\Rightarrow  c=-5",
        "zh": "先計算負二的立方和平方，合併常數後解出 $c$。",
        "en": "Cube and square negative two first. Collect constants and solve for $c$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 找商式的第一項",
         "en": "Step 3 · (a) Find the first term of the quotient"
        },
        "math": "2x^3\\div x=2x^2\np(x)-2x^2(x+2)=-x^2-5x-6",
        "zh": "用 $x+2$ 作長除法，首項相除後，乘回除式再相減。",
        "en": "Divide by $x+2$. Divide the leading terms, multiply back and subtract.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 找商式餘下各項",
         "en": "Step 4 · (a) Find the remaining terms of the quotient"
        },
        "math": "-x^2\\div x=-x\n-x^2-5x-6+x(x+2)=-3(x+2)",
        "zh": "下一個商項是 $-x$，減去負數變成加。餘下是除式的負三倍。",
        "en": "The next term is $-x$, so subtracting the product becomes addition. The rest is negative three times the divisor.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (a) 找出因式",
         "en": "Step 5 · (a) Find the factors"
        },
        "math": "2x^2-x-3=2x^2+2x-3x-3\n=(2x-3)(x+1)",
        "zh": "把商式的 $-x$ 拆成 $2x-3x$，分組抽出 $x+1$。",
        "en": "Split the middle term of the quotient into $2x-3x$. Group and factor out $x+1$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (a) 合併結果",
         "en": "Step 6 · (a) Combine the results"
        },
        "math": "p(x)=(x+2)(x+1)(2x-3)",
        "zh": "把原來的因式和商式的兩個因式一起寫出。",
        "en": "Include the original factor and both factors of the quotient.",
        "marking": "(2M+2A)"
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 分解 $q(x)$",
         "en": "Step 7 · (b) Factorise $q(x)$"
        },
        "math": "q(x)=2x^2+4x-3x-6\n=(x+2)(2x-3)",
        "zh": "將中間項拆成 $4x-3x$，分組後出現相同的括號 $x+2$。",
        "en": "Split the middle term into $4x-3x$. Group the terms to expose the common bracket $x+2$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (b) 求最大公因式",
         "en": "Step 8 · (b) Find the H.C.F."
        },
        "math": "\\text{H.C.F.}=(x+2)(2x-3)",
        "zh": "兩式都有的因式取較低次方。整個 $q(x)$ 也是 $p(x)$ 的因式。",
        "en": "Take the lower power of each shared factor. All of $q(x)$ divides $p(x)$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 9 步 · (b) 求最小公倍式",
         "en": "Step 9 · (b) Find the L.C.M."
        },
        "math": "\\text{L.C.M.}=(x+2)(x+1)(2x-3)",
        "zh": "各因式取較高次方，$p(x)$ 已包含全部所需因式。",
        "en": "Take the higher power of each factor. The polynomial $p(x)$ already contains all of them.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 10 步 · (b) 兩邊同除",
         "en": "Step 10 · (b) Divide both sides"
        },
        "math": "\\frac{p(x)}{q(x)}=x+1",
        "zh": "在題目指定範圍內分母不為零，可約去剛才的兩個公因式。",
        "en": "On the stated domain the denominator is nonzero. Cancel both common factors.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 11 步 · (b) 分解第二個分子",
         "en": "Step 11 · (b) Factorise the second numerator"
        },
        "math": "x^2+2x-3=(x+3)(x-1)\n\\frac{(x+3)(x-1)}{x+3}=x-1",
        "zh": "第二個分子的兩個常數相乘得負三、相加得二。分解後約去 $x+3$。",
        "en": "The two constants multiply to negative three and add to two. Factor and cancel $x+3$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 12 步 · (b) 求和",
         "en": "Step 12 · (b) Add the terms"
        },
        "math": "(x+1)+(x-1)=2x",
        "zh": "最後將兩個簡化了的式子相加，正一和負一抵消。",
        "en": "Add the two simplified expressions. The constants cancel.",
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
         "zh": "第 1 步 · (a) 求和",
         "en": "Step 1 · (a) Add the terms"
        },
        "math": "2+3+4+6=15",
        "zh": "四段弧合成一個圓，先算全圓共有多少份。",
        "en": "The four arcs form a full circle. Count the total number of shares.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 兩邊同除",
         "en": "Step 2 · (a) Divide both sides"
        },
        "math": "360^\\circ\\div 15=24^\\circ",
        "zh": "圓心一周是 $360^\\circ$，先求每一份對應的圓心角。",
        "en": "A full turn is $360^\\circ$. Find the central angle for one share.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 平分總數",
         "en": "Step 3 · (a) Divide into two equal parts"
        },
        "math": "24^\\circ\\div 2=12^\\circ",
        "zh": "同弧所對的圓周角是圓心角的一半，之後每份用十二度。",
        "en": "An angle at the circumference is half the central angle on the same arc. Use twelve degrees per share.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 求 $\\angle ADC$",
         "en": "Step 4 · (a) Find $\\angle ADC$"
        },
        "math": "\\angle ADC=(2+3)\\times 12^\\circ=60^\\circ",
        "zh": "頂點在 $D$，取不經 $D$ 的弧 $ABC$，共五份。",
        "en": "The vertex is $D$. Use arc $ABC$ avoiding $D$, a total of five shares.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (a) 求 $\\angle BCD$",
         "en": "Step 5 · (a) Find $\\angle BCD$"
        },
        "math": "\\angle BCD=(2+6)\\times 12^\\circ=96^\\circ",
        "zh": "這次頂點在 $C$，取另一邊的弧 $BAD$，共八份。",
        "en": "Now the vertex is $C$. Arc $BAD$ avoids it and has eight shares.",
        "marking": "(2M+2A)"
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 求 $\\angle BAE$",
         "en": "Step 6 · (b) Find $\\angle BAE$"
        },
        "math": "\\angle BAE=\\angle BAC=3\\times 12^\\circ=36^\\circ",
        "zh": "$E$ 在 $AC$ 上，從 $A$ 看弧 $BC$，只用三份。",
        "en": "Point $E$ lies on $AC$. From $A$, arc $BC$ gives three shares.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 求 $\\angle ABE$",
         "en": "Step 7 · (b) Find $\\angle ABE$"
        },
        "math": "\\angle ABE=\\angle ABD=6\\times 12^\\circ=72^\\circ",
        "zh": "$E$ 在 $BD$ 上，從 $B$ 看弧 $AD$，這次用六份。",
        "en": "Point $E$ lies on $BD$. From $B$, arc $AD$ gives six shares.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (b) 求 $\\angle AEB$",
         "en": "Step 8 · (b) Find $\\angle AEB$"
        },
        "math": "\\angle AEB=180^\\circ-36^\\circ-72^\\circ=72^\\circ",
        "zh": "只看 $\\triangle AEB$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $E$ 處的角。",
        "en": "Focus on $\\triangle AEB$. Subtract the two known angles from $180^\\circ$ to find the angle at $E$.",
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
           "accent"
          ],
          [
           "C",
           "D",
           "A",
           "accent"
          ],
          [
           "D",
           "A",
           "B",
           "accent"
          ]
         ],
         "zh": "四段弧合成一個圓，先算全圓共有多少份。",
         "en": "The four arcs form a full circle. Count the total number of shares.",
         "mathLines": [
          "2+3+4+6=15"
         ]
        },
        {
         "circleArcs": [
          [
           "A",
           "B",
           "C",
           "accent"
          ]
         ],
         "zh": "圓心一周是 $360^\\circ$，先求每一份對應的圓心角。",
         "en": "A full turn is $360^\\circ$. Find the central angle for one share.",
         "mathLines": [
          "360^\\circ\\div 15=24^\\circ"
         ]
        },
        {
         "circleArcs": [
          [
           "A",
           "B",
           "C",
           "accent"
          ]
         ],
         "zh": "同弧所對的圓周角是圓心角的一半，之後每份用十二度。",
         "en": "An angle at the circumference is half the central angle on the same arc. Use twelve degrees per share.",
         "mathLines": [
          "24^\\circ\\div 2=12^\\circ"
         ]
        },
        {
         "circleArcs": [
          [
           "A",
           "C",
           "D",
           "accent"
          ]
         ],
         "arcs": [
          [
           "D",
           "A",
           "C",
           "60°",
           "claim",
           24
          ]
         ],
         "zh": "頂點在 $D$，取不經 $D$ 的弧 $ABC$，共五份。",
         "en": "The vertex is $D$. Use arc $ABC$ avoiding $D$, a total of five shares.",
         "mathLines": [
          "\\angle ADC=(2+3)\\times 12^\\circ=60^\\circ"
         ]
        },
        {
         "circleArcs": [
          [
           "B",
           "D",
           "C",
           "accent"
          ]
         ],
         "arcs": [
          [
           "C",
           "B",
           "D",
           "96°",
           "claim",
           24
          ]
         ],
         "zh": "這次頂點在 $C$，取另一邊的弧 $BAD$，共八份。",
         "en": "Now the vertex is $C$. Arc $BAD$ avoids it and has eight shares.",
         "mathLines": [
          "\\angle BCD=(2+6)\\times 12^\\circ=96^\\circ"
         ]
        },
        {
         "circleArcs": [
          [
           "B",
           "C",
           "A",
           "accent"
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
          ]
         ],
         "zh": "$E$ 在 $AC$ 上，從 $A$ 看弧 $BC$，只用三份。",
         "en": "Point $E$ lies on $AC$. From $A$, arc $BC$ gives three shares.",
         "mathLines": [
          "\\angle BAE=\\angle BAC=3\\times 12^\\circ=36^\\circ"
         ]
        },
        {
         "circleArcs": [
          [
           "D",
           "A",
           "B",
           "accent"
          ]
         ],
         "arcs": [
          [
           "B",
           "A",
           "D",
           "72°",
           "accent",
           22
          ]
         ],
         "zh": "$E$ 在 $BD$ 上，從 $B$ 看弧 $AD$，這次用六份。",
         "en": "Point $E$ lies on $BD$. From $B$, arc $AD$ gives six shares.",
         "mathLines": [
          "\\angle ABE=\\angle ABD=6\\times 12^\\circ=72^\\circ"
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
           "E",
           "A",
           "B",
           "72°",
           "claim",
           24
          ]
         ],
         "final": true,
         "answer": "(a) ∠ADC = 60°, ∠BCD = 96°   (b) ∠AEB = 72°",
         "zh": "只看 $\\triangle AEB$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $E$ 處的角。",
         "en": "Focus on $\\triangle AEB$. Subtract the two known angles from $180^\\circ$ to find the angle at $E$.",
         "mathLines": [
          "\\angle AEB=180^\\circ-36^\\circ-72^\\circ=72^\\circ"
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
         "zh": "第 1 步 · (a) 找出所有可能",
         "en": "Step 1 · (a) Count all outcomes"
        },
        "math": "5+4+3=12",
        "zh": "先把不同組別的人數相加，得到可選的總人數。",
        "en": "Add the group sizes to get the total number available.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 點算個數",
         "en": "Step 2 · (a) Count the values"
        },
        "math": "C^{12}_4 = 495",
        "zh": "只看選中了哪些人，沒有先後次序，所以用組合計算。",
        "en": "Only membership matters. Use combinations because order does not count.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 選四名女高音",
         "en": "Step 3 · (b) Choose four sopranos"
        },
        "math": "C^5_4=5",
        "zh": "同一聲部要有至少四人。五名女高音中可選四人。",
        "en": "A section needs at least four singers. Choose four of the five sopranos.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 檢查另外兩個聲部",
         "en": "Step 4 · (b) Check the other two voice parts"
        },
        "math": "C^4_4=1",
        "zh": "四名女低音只可全部選出。男高音只有三名，不能組成四人小組。",
        "en": "All four altos must be chosen together. Three tenors cannot form a quartet.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 求和",
         "en": "Step 5 · (b) Add the terms"
        },
        "math": "5+1=6",
        "zh": "全女高音或全女低音是互斥的選擇，將兩類相加。",
        "en": "All sopranos and all altos are mutually exclusive choices. Add their counts.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 計算概率",
         "en": "Step 6 · (b) Find the probability"
        },
        "math": "\\frac{6}{495}=\\frac{2}{165}",
        "zh": "分子是合要求的組數，分母是第一部分的總組數。",
        "en": "Divide the favourable count by the total from part (a).",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 7 步 · (c) 分配第四個名額",
         "en": "Step 7 · (c) Allocate the fourth place"
        },
        "math": "4-3=1",
        "zh": "三個聲部先各佔一個名額，餘下一個名額令其中一個聲部有兩人。",
        "en": "Reserve one place per section. The last place gives one section a second singer.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (c) 兩名女高音",
         "en": "Step 8 · (c) Two sopranos"
        },
        "math": "C^5_2 C^4_1 C^3_1=10\\times 4\\times 3=120",
        "zh": "若選兩名女高音，其餘兩個聲部各選一人。",
        "en": "Choose two sopranos and one singer from each other section.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 9 步 · (c) 兩名女低音",
         "en": "Step 9 · (c) Two altos"
        },
        "math": "C^5_1 C^4_2 C^3_1=5\\times 6\\times 3=90",
        "zh": "若選兩名女低音，改由四名女低音中選兩名。",
        "en": "For two altos choose two of the four in that section.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 10 步 · (c) 兩名男高音",
         "en": "Step 10 · (c) Two tenors"
        },
        "math": "C^5_1 C^4_1 C^3_2=5\\times 4\\times 3=60",
        "zh": "最後由三名男高音中選兩名，其他聲部各一名。",
        "en": "Finally choose two of the three tenors and one from each other section.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 11 步 · (c) 計算概率",
         "en": "Step 11 · (c) Find the probability"
        },
        "math": "\\frac{120+90+60}{495}=\\frac{6}{11}",
        "zh": "以上類別互不重疊，加起來再除以總組數。",
        "en": "These cases cannot overlap. Add their counts and divide by the total.",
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
         "zh": "第 1 步 · (a) 比較結果",
         "en": "Step 1 · (a) Compare the results"
        },
        "math": "y_{C_1}<y_{C_2}",
        "zh": "固定同一個 $x$，在下方的曲線有較小的 $y$ 值。交點不算在下方。",
        "en": "At the same $x$, the lower curve has the smaller $y$. Intersections do not count as below.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 代入已知值",
         "en": "Step 2 · (a) Substitute the known values"
        },
        "math": "2x^2-9x-3<x^2-3x+4",
        "zh": "按剛才的次序，把兩條曲線的式子放到不等號兩旁。",
        "en": "Put the two curve expressions on the respective sides of the inequality.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 移項",
         "en": "Step 3 · (a) Move terms"
        },
        "math": "2x^2-9x-3-x^2+3x-4<0\nx^2-6x-7<0",
        "zh": "移去右邊整個式子，要逐項變號，特別是 $-3x$ 變成 $+3x$。",
        "en": "Move the entire right side across. Reverse every sign, especially $-3x$ to $+3x$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 找出因式",
         "en": "Step 4 · (a) Find the factors"
        },
        "math": "(x-7)(x+1)<0",
        "zh": "用 $-7$ 和 $1$，兩數之積為負七，和為負六。",
        "en": "Use $-7$ and $1$ for a product of negative seven and a sum of negative six.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (a) 找出範圍",
         "en": "Step 5 · (a) Find the interval"
        },
        "math": "-1<x<7",
        "zh": "兩根之間兩因式異號。要嚴格小於零，所以剔除兩端。",
        "en": "Between the roots the factors have opposite signs. Strict negativity excludes both endpoints.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 比較結果",
         "en": "Step 6 · (b) Compare the results"
        },
        "math": "x^2-3x+4\\ge 2x-2",
        "zh": "第二條曲線在直線之上或相交，這次要包括等號。",
        "en": "The second curve is above or meets the line, so include equality this time.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 移項",
         "en": "Step 7 · (b) Move terms"
        },
        "math": "x^2-3x+4-2x+2\\ge 0\nx^2-5x+6\\ge 0",
        "zh": "把直線的兩項移到左邊，常數變成 $4+2$。",
        "en": "Move both terms of the line to the left. The constants become $4+2$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (b) 找出因式",
         "en": "Step 8 · (b) Find the factors"
        },
        "math": "(x-2)(x-3)\\ge 0",
        "zh": "兩個常數的積是六、和是負五，選負二和負三。",
        "en": "Use negative two and negative three for a product of six and a sum of negative five.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 9 步 · (b) 找出範圍",
         "en": "Step 9 · (b) Find the interval"
        },
        "math": "x\\le 2\\text{ or }x\\ge 3",
        "zh": "根外兩因式同號，乘積為正。這次包括兩個零點。",
        "en": "Outside the roots the factors have matching signs. Include both zeros this time.",
        "marking": "(2M)"
       },
       {
        "title": {
         "zh": "第 10 步 · (b) 與 $x\\le 2$ 取交集",
         "en": "Step 10 · (b) Intersect with $x\\le 2$"
        },
        "math": "-1<x<7,\\quad x\\le 2\n-1<x\\le 2",
        "zh": "先把左邊一段和第一部分的範圍重疊，只留下兩者都接受的數。",
        "en": "Intersect the left interval with part (a). Keep only numbers in both.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 11 步 · (b) 與 $x\\ge 3$ 取交集",
         "en": "Step 11 · (b) Intersect with $x\\ge 3$"
        },
        "math": "-1<x<7,\\quad x\\ge 3\n3\\le x<7",
        "zh": "右邊一段也要與第一部分重疊，所以仍然不能取七。",
        "en": "Intersect the right interval with part (a) too. Seven is still excluded.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 12 步 · (b) 取聯集",
         "en": "Step 12 · (b) Find the union"
        },
        "math": "-1<x\\le 2\\text{ or }3\\le x<7",
        "zh": "最後用「或」連接兩段，不要填滿二與三之間的空隙。",
        "en": "Join the intervals with “or”. Keep the gap between two and three.",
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
         "zh": "第 1 步 · (a) 找出所有可能",
         "en": "Step 1 · (a) Count all outcomes"
        },
        "math": "C^{16}_2=16\\times 15\\div 2=120",
        "zh": "同時選兩件，沒有次序，先計全部等可能的包裹組合。",
        "en": "The pair has no order. Count all equally likely pairs first.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 先看相反情況",
         "en": "Step 2 · (a) Consider the complement"
        },
        "math": "16-2=14\n\\quad C^{14}_2=91",
        "zh": "「至少一件」的相反是最輕兩件都沒選中，只從其餘十四件選兩件。",
        "en": "The complement of at least one is missing both lightest parcels. Choose the pair from the other fourteen.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 用一減去補集概率",
         "en": "Step 3 · (a) Subtract from one"
        },
        "math": "P=1-\\frac{91}{120}=\\frac{29}{120}",
        "zh": "從一扣去兩件都沒選中的概率，已包括兩件都選中的情況。",
        "en": "Subtract the chance of missing both from one. This also includes selecting both.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 4 步 · (b)(i) 分開情況",
         "en": "Step 4 · (b)(i) List the cases"
        },
        "math": "P(I_H)=3/5,\\quad P(I_L)=1/4",
        "zh": "已知一重一輕。$H$ 指超過一千克，$L$ 指其餘，$I_H,I_L$ 分別表示該件投保。",
        "en": "One parcel is known to be heavy. Use $H$ for over one kilogram and $L$ otherwise. Let $I_H,I_L$ mean each is insured.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (b)(i) 運用乘法原理",
         "en": "Step 5 · (b)(i) Use the multiplication rule"
        },
        "math": "P = \\frac{3}{5} \\times \\frac{1}{4} = \\frac{3}{20}",
        "zh": "重量類別已知，兩件投保互相獨立，只乘投保概率，毋須再乘抽中這組的概率。",
        "en": "The weight classes are given. Multiply the independent insurance probabilities without counting the chance of selecting this pair again.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 6 步 · (b)(ii) 讀取圖中資料",
         "en": "Step 6 · (b)(ii) Read the diagram"
        },
        "math": "n(L)=10,\\quad n(H)=6",
        "zh": "由表中最輕一件數至 $950$ 克，有十件不超過一千克，餘下六件較重。",
        "en": "Count up to $950$ grams. Ten parcels weigh at most one kilogram, leaving six heavier ones.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (b)(ii) 計算概率",
         "en": "Step 7 · (b)(ii) Find the probability"
        },
        "math": "P(LL)=\\frac{C^{10}_2}{120}=\\frac{45}{120}=\\frac{3}{8}",
        "zh": "這次要先抽中兩件輕件，從十件輕件選兩件，用全部配對作分母。",
        "en": "This time both light parcels must be selected. Choose two of ten and divide by all pairs.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (b)(ii) 運用乘法原理",
         "en": "Step 8 · (b)(ii) Use the multiplication rule"
        },
        "math": "\\frac{3}{8}\\times (\\frac{1}{4})^2\n=\\frac{3}{8}\\times \\frac{1}{16}=\\frac{3}{128}",
        "zh": "已抽中兩件輕件後，兩件都投保的概率是四分之一的平方，再乘抽中概率。",
        "en": "Given two light parcels, both are insured with probability one quarter squared. Multiply by the selection probability.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 9 步 · (b)(iii) 先算兩重的抽中概率",
         "en": "Step 9 · (b)(iii) Chance of selecting two heavy parcels"
        },
        "math": "P(HH)=C^6_2/120=15/120=1/8",
        "zh": "要比較所有包裹，先補回兩重的情況。六件重件中任選兩件。",
        "en": "For the overall comparison, include two heavy parcels. Choose two from the six heavy ones.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 10 步 · (b)(iii) 再算一重一輕的抽中概率",
         "en": "Step 10 · (b)(iii) Chance of selecting one of each"
        },
        "math": "P(HL)=6\\times 10/120=1/2",
        "zh": "一重一輕有六乘十種配對。連同兩重和兩輕，三類已齊全。",
        "en": "Six times ten pairs contain one of each. With two heavy and two light, this covers all cases.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 11 步 · (b)(iii) 兩重都投保",
         "en": "Step 11 · (b)(iii) Both heavy and insured"
        },
        "math": "\\frac{1}{8}\\times \\frac{3}{5}\\times \\frac{3}{5}=\\frac{9}{200}",
        "zh": "先抽中兩件重件，再讓兩件各自投保，所以要乘兩次五分之三。",
        "en": "Start with the chance of drawing two heavy parcels. Multiply by three fifths for each parcel to be insured.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 12 步 · (b)(iii) 一重一輕都投保",
         "en": "Step 12 · (b)(iii) One of each and both insured"
        },
        "math": "\\frac{1}{2}\\times \\frac{3}{20}=\\frac{3}{40}",
        "zh": "第 (b)(i) 部分已算出一重一輕時兩件都投保的概率，現在再乘抽中一重一輕的概率。",
        "en": "Part (b)(i) gives the chance that both are insured given one of each. Now multiply by the chance of drawing that pair type.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 13 步 · (b)(iii) 加總三類投保結果",
         "en": "Step 13 · (b)(iii) Add the three insured cases"
        },
        "math": "P(\\text{both insured})\n=\\frac{9}{200}+\\frac{3}{40}+\\frac{3}{128}\n=\\frac{144+240+75}{3200}=\\frac{459}{3200}",
        "zh": "兩輕都投保的概率已在第 (b)(ii) 部分算好。三類互斥，通分至 $3200$ 後相加。",
        "en": "Use the result from part (b)(ii) for two light insured parcels. The cases cannot overlap. Add them using a common denominator of $3200$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 14 步 · (b)(iii) 先看相反情況",
         "en": "Step 14 · (b)(iii) Consider the complement"
        },
        "math": "1-3/5=2/5,\\quad1-1/4=3/4",
        "zh": "改算兩件都不投保，先分別求重件和輕件不投保的概率。",
        "en": "For neither insured, first find the uninsured probability for each weight class.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 15 步 · (b)(iii) 兩重都不投保",
         "en": "Step 15 · (b)(iii) Both heavy and uninsured"
        },
        "math": "\\frac{1}{8}\\times \\frac{2}{5}\\times \\frac{2}{5}=\\frac{1}{50}",
        "zh": "抽中兩重的概率不變。每件重件都要不投保，故乘兩次五分之二。",
        "en": "The chance of two heavy parcels stays the same. Multiply by two fifths twice for both to be uninsured.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 16 步 · (b)(iii) 一重一輕都不投保",
         "en": "Step 16 · (b)(iii) One of each and neither insured"
        },
        "math": "\\frac{1}{2}\\times \\frac{2}{5}\\times \\frac{3}{4}=\\frac{3}{20}",
        "zh": "一重一輕，重件用五分之二，輕件用四分之三，各乘一次。",
        "en": "For a mixed pair, use two fifths for the heavy parcel and three quarters for the light one.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 17 步 · (b)(iii) 兩輕都不投保",
         "en": "Step 17 · (b)(iii) Both light and uninsured"
        },
        "math": "\\frac{3}{8}\\times \\frac{3}{4}\\times \\frac{3}{4}=\\frac{27}{128}",
        "zh": "沿用第 (b)(ii) 部分抽中兩輕的概率，這次兩件都要不投保。",
        "en": "Use the chance of drawing two light parcels from part (b)(ii). This time both must be uninsured.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 18 步 · (b)(iii) 加總三類不投保結果",
         "en": "Step 18 · (b)(iii) Add the three uninsured cases"
        },
        "math": "P(\\text{neither insured})\n=\\frac{1}{50}+\\frac{3}{20}+\\frac{27}{128}\n=\\frac{64+480+675}{3200}=\\frac{1219}{3200}",
        "zh": "三類互斥，可以直接相加。也用 $3200$ 作分母，方便下一步比較。",
        "en": "Add the three disjoint cases. Use the same denominator of $3200$ for an easy comparison.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 19 步 · (b)(iii) 比較結果",
         "en": "Step 19 · (b)(iii) Compare the results"
        },
        "math": "\\frac{459}{3200}<\\frac{1219}{3200}",
        "zh": "兩個分母相同，直接比較分子。兩件均投保的概率較小，所以答案是否定的。",
        "en": "Compare numerators since the denominators agree. Both insured is less likely, so the answer is no.",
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
         "zh": "第 1 步 · (a) 比較圓心為 $A$ 的圓的切線",
         "en": "Step 1 · (a) Compare tangents to the circle with centre $A$"
        },
        "math": "MS=MP",
        "zh": "先只看圓心為 $A$ 的圓。由 $M$ 引出的兩條切線段等長。",
        "en": "Start with the circle centred at $A$. The two tangent segments from $M$ are equal.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 比較圓心為 $B$ 的圓的切線",
         "en": "Step 2 · (a) Compare tangents to the circle with centre $B$"
        },
        "math": "MP=MT",
        "zh": "再看圓心為 $B$ 的圓，由同一外點 $M$ 再用一次等切線性質。",
        "en": "Now use equal tangents from $M$ to the circle centred at $B$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 以 $M$ 為圓心作輔助圓",
         "en": "Step 3 · (a) Use an auxiliary circle with centre $M$"
        },
        "math": "MS=MP=MT",
        "zh": "$M$ 到三點等距，所以可想像一個以 $M$ 為圓心、經 $S,P,T$ 的圓。$S,M,T$ 共線，故 $ST$ 是其直徑。",
        "en": "The three distances from $M$ are equal. Imagine a circle centred at $M$ through $S,P,T$. Since $S,M,T$ are collinear, $ST$ is its diameter.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 由直徑 $ST$ 找直角",
         "en": "Step 4 · (a) Use diameter $ST$ to find a right angle"
        },
        "math": "\\angle SPT=90^\\circ",
        "zh": "直徑 $ST$ 的兩端連到圓周上的 $P$，半圓內的圓周角是直角。",
        "en": "Join the ends of diameter $ST$ to $P$ on the circle. An angle in a semicircle is a right angle.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (a) 由直徑 $QP$ 找直角",
         "en": "Step 5 · (a) Use diameter $QP$ to find a right angle"
        },
        "math": "\\angle QSP=90^\\circ",
        "zh": "回到圓心為 $A$ 的圓。$QP$ 通過圓心，是直徑，所以在 $S$ 對直角。",
        "en": "Return to the circle centred at $A$. Diameter $QP$ passes through its centre, so the angle at $S$ is a right angle.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (a) 從 $\\angle QPM$ 扣去小角",
         "en": "Step 6 · (a) Subtract the smaller angle from $\\angle QPM$"
        },
        "math": "\\angle QPS=90^\\circ-\\angle MPS",
        "zh": "$MP$ 是切線，垂直於半徑 $AP$，所以從 $\\angle QPM$ 扣去 $\\angle MPS$。",
        "en": "Tangent $MP$ is perpendicular to radius $AP$. Subtract $\\angle MPS$ from the right angle $\\angle QPM$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (a) 從 $\\angle SPT$ 扣去同一個角",
         "en": "Step 7 · (a) Subtract the same angle from $\\angle SPT$"
        },
        "math": "\\angle MPT=90^\\circ-\\angle MPS\n\\angle QPS=\\angle MPT",
        "zh": "從另一個直角 $\\angle SPT$ 扣去相同的小角，兩個餘角便相等。",
        "en": "Subtract the same small angle from the other right angle $\\angle SPT$. The two remainders are equal.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (a) 找等腰三角形的底角",
         "en": "Step 8 · (a) Find equal base angles"
        },
        "math": "\\angle MPT=\\angle MTP=\\angle STP",
        "zh": "由 $MP=MT$ 得兩個底角相等。$M$ 在 $ST$ 上，所以 $\\angle MTP$ 就是 $\\angle STP$。",
        "en": "Since $MP=MT$, the base angles are equal. Point $M$ lies on $ST$, so $\\angle MTP$ is $\\angle STP$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 9 步 · (a) 證明三角形相似",
         "en": "Step 9 · (a) Show the triangles are similar"
        },
        "math": "\\angle QPS=\\angle STP\n\\triangle QSP\\sim \\triangle SPT",
        "zh": "剛找出第二對等角，加上之前的一對直角，由 AA 證得相似。",
        "en": "This second pair of equal angles and the pair of right angles give AA similarity.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 10 步 · (b) 找出 $S$ 處的直角",
         "en": "Step 10 · (b) Find the right angle at $S$"
        },
        "math": "\\angle ASM=90^\\circ",
        "zh": "找出切點 $S$。切線垂直於經過切點的半徑，所以這裏是直角。",
        "en": "Locate the point of contact $S$. The tangent is perpendicular to the radius through it.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 11 步 · (b) 找出 $P$ 處的直角",
         "en": "Step 11 · (b) Find the right angle at $P$"
        },
        "math": "\\angle APM=90^\\circ",
        "zh": "找出切點 $P$。切線垂直於經過切點的半徑，所以這裏是直角。",
        "en": "Locate the point of contact $P$. The tangent is perpendicular to the radius through it.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 12 步 · (b) 證明四點共圓",
         "en": "Step 12 · (b) Prove the points are concyclic"
        },
        "math": "\\angle ASM+\\angle APM=180^\\circ",
        "zh": "四邊形 $ASMP$ 的兩個對角互補，故 $A,S,M,P$ 四點共圓。",
        "en": "The opposite angles of $ASMP$ are supplementary. Hence $A,S,M,P$ are concyclic.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 13 步 · (c)(i) 加起兩段長度",
         "en": "Step 13 · (c)(i) Add the two lengths"
        },
        "math": "AB=9+16=25\\text{ cm}",
        "zh": "兩圓外切，切點 $P$ 在兩個圓心之間，故圓心距是半徑之和。",
        "en": "The circles touch externally. Point $P$ lies between the centres, so add the radii.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 14 步 · (c)(i) 加入輔助線",
         "en": "Step 14 · (c)(i) Draw a construction line"
        },
        "math": "AK\\perp BT,\\quad AK=ST",
        "zh": "從 $A$ 作垂線至 $BT$，垂足為 $K$。$AS$ 和 $BT$ 都垂直於 $ST$，所以 $ASTK$ 是長方形。",
        "en": "Drop $AK$ perpendicular to $BT$. Since $AS$ and $BT$ are perpendicular to $ST$, $ASTK$ is a rectangle.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 15 步 · (c)(i) 求差",
         "en": "Step 15 · (c)(i) Find the difference"
        },
        "math": "BK=BT-KT=16-9=7\\text{ cm}",
        "zh": "長方形對邊相等，$KT=AS$。從較長半徑扣去這段。",
        "en": "Opposite sides give $KT=AS$. Subtract it from the longer radius.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 16 步 · (c)(i) 寫出畢氏定理",
         "en": "Step 16 · (c)(i) Apply Pythagoras"
        },
        "math": "AK^2=25^2-7^2=576",
        "zh": "在直角三角形 $ABK$，斜邊是 $AB$，已知直角邊是 $BK$。",
        "en": "In right triangle $ABK$, the hypotenuse is $AB$ and the known leg is $BK$. Subtract their squares.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 17 步 · (c)(i) 開平方",
         "en": "Step 17 · (c)(i) Take square roots"
        },
        "math": "ST=AK=\\sqrt{576}=24\\text{ cm}",
        "zh": "取正平方根，再用長方形對邊相等，便得到 $ST$。",
        "en": "Take the positive root and use equal opposite sides of the rectangle to find $ST$.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 18 步 · (c)(ii) 平分總數",
         "en": "Step 18 · (c)(ii) Divide into two equal parts"
        },
        "math": "MP=MS=ST\\div 2=12\\text{ cm}",
        "zh": "已證 $MS=MT$，所以 $M$ 是 $ST$ 中點。再用 $MP=MS$。",
        "en": "Since $MS=MT$, point $M$ bisects $ST$. Now use $MP=MS$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 19 步 · (c)(ii) 寫出畢氏定理",
         "en": "Step 19 · (c)(ii) Apply Pythagoras"
        },
        "math": "AM=\\sqrt{9^2+12^2}=15\\text{ cm}",
        "zh": "連接 $AM$。$P$ 處是直角，求斜邊要把兩直角邊的平方相加。",
        "en": "Join $AM$. The right angle is at $P$. Add the squares of the two legs to find the hypotenuse.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 20 步 · (c)(ii) 找弦的中點",
         "en": "Step 20 · (c)(ii) Find the chord midpoint"
        },
        "math": "AP=AS,\\quad MP=MS\nAM\\perp PS,\\quad PH=HS",
        "zh": "設 $AM$ 與 $PS$ 相交於 $H$。$A,M$ 都與 $P,S$ 等距，故 $AM$ 是 $PS$ 的垂直平分線。",
        "en": "Let $AM$ meet $PS$ at $H$. Each of $A,M$ is equidistant from $P,S$, so $AM$ is the perpendicular bisector of $PS$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 21 步 · (c)(ii) 以 $AP$ 作底",
         "en": "Step 21 · (c)(ii) Use $AP$ as the base"
        },
        "math": "[AMP]=\\frac12\\times 9\\times 12=54\\text{ cm}^2",
        "zh": "先以互相垂直的 $AP$ 和 $MP$ 為底和高，算出面積。",
        "en": "Use perpendicular sides $AP$ and $MP$ as the base and height to find the area.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 22 步 · (c)(ii) 改用 $AM$ 作底",
         "en": "Step 22 · (c)(ii) Use $AM$ as the new base"
        },
        "math": "\\frac12\\times 15\\times PH=54",
        "zh": "同一個三角形改用 $AM$ 作底，對應的高就是 $PH$，面積不變。",
        "en": "Use $AM$ as the new base of the same triangle. Its height is $PH$ and the area stays the same.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 23 步 · (c)(ii) 解方程",
         "en": "Step 23 · (c)(ii) Solve the equation"
        },
        "math": "PH=108\\div 15=7.2\\text{ cm}",
        "zh": "兩邊乘二再除以十五，得到的只是弦長的一半。",
        "en": "Multiply by two and divide by fifteen. This gives only half the chord.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 24 步 · (c)(ii) 計算乘積",
         "en": "Step 24 · (c)(ii) Multiply"
        },
        "math": "PS=2\\times 7.2=14.4\\text{ cm}",
        "zh": "$H$ 是中點，把半條弦的長度加倍，才得到整條 $PS$。",
        "en": "Since $H$ is the midpoint, double the half-chord to get all of $PS$.",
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
         "ref": "(equal tangents)",
         "rays": [
          [
           "M",
           "S",
           "accent"
          ],
          [
           "M",
           "P",
           "accent"
          ]
         ],
         "zh": "先只看圓心為 $A$ 的圓。由 $M$ 引出的兩條切線段等長。",
         "en": "Start with the circle centred at $A$. The two tangent segments from $M$ are equal.",
         "mathLines": [
          "MS=MP"
         ]
        },
        {
         "ref": "(equal tangents)",
         "rays": [
          [
           "M",
           "P",
           "accent"
          ],
          [
           "M",
           "T",
           "accent"
          ]
         ],
         "zh": "再看圓心為 $B$ 的圓，由同一外點 $M$ 再用一次等切線性質。",
         "en": "Now use equal tangents from $M$ to the circle centred at $B$.",
         "mathLines": [
          "MP=MT"
         ]
        },
        {
         "rays": [
          [
           "M",
           "S",
           "accent"
          ],
          [
           "M",
           "P",
           "accent"
          ],
          [
           "M",
           "T",
           "accent"
          ]
         ],
         "zh": "$M$ 到三點等距，所以可想像一個以 $M$ 為圓心、經 $S,P,T$ 的圓。$S,M,T$ 共線，故 $ST$ 是其直徑。",
         "en": "The three distances from $M$ are equal. Imagine a circle centred at $M$ through $S,P,T$. Since $S,M,T$ are collinear, $ST$ is its diameter.",
         "mathLines": [
          "MS=MP=MT"
         ]
        },
        {
         "ref": "(angle in a semicircle)",
         "polygons": [
          [
           "S",
           "P",
           "T"
          ]
         ],
         "arcs": [
          [
           "P",
           "S",
           "T",
           "90°",
           "claim",
           16
          ]
         ],
         "zh": "直徑 $ST$ 的兩端連到圓周上的 $P$，半圓內的圓周角是直角。",
         "en": "Join the ends of diameter $ST$ to $P$ on the circle. An angle in a semicircle is a right angle.",
         "mathLines": [
          "\\angle SPT=90^\\circ"
         ]
        },
        {
         "ref": "(angle in a semicircle)",
         "polygons": [
          [
           "Q",
           "S",
           "P"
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
          ]
         ],
         "zh": "回到圓心為 $A$ 的圓。$QP$ 通過圓心，是直徑，所以在 $S$ 對直角。",
         "en": "Return to the circle centred at $A$. Diameter $QP$ passes through its centre, so the angle at $S$ is a right angle.",
         "mathLines": [
          "\\angle QSP=90^\\circ"
         ]
        },
        {
         "rays": [
          [
           "P",
           "Q",
           "accent"
          ],
          [
           "P",
           "M",
           "accent"
          ]
         ],
         "zh": "$MP$ 是切線，垂直於半徑 $AP$，所以從 $\\angle QPM$ 扣去 $\\angle MPS$。",
         "en": "Tangent $MP$ is perpendicular to radius $AP$. Subtract $\\angle MPS$ from the right angle $\\angle QPM$.",
         "mathLines": [
          "\\angle QPS=90^\\circ-\\angle MPS"
         ]
        },
        {
         "rays": [
          [
           "P",
           "S",
           "accent"
          ],
          [
           "P",
           "T",
           "accent"
          ]
         ],
         "zh": "從另一個直角 $\\angle SPT$ 扣去相同的小角，兩個餘角便相等。",
         "en": "Subtract the same small angle from the other right angle $\\angle SPT$. The two remainders are equal.",
         "mathLines": [
          "\\angle MPT=90^\\circ-\\angle MPS",
          "\\angle QPS=\\angle MPT"
         ]
        },
        {
         "ref": "(base angles of an isosceles triangle)",
         "polygons": [
          [
           "M",
           "P",
           "T"
          ]
         ],
         "zh": "由 $MP=MT$ 得兩個底角相等。$M$ 在 $ST$ 上，所以 $\\angle MTP$ 就是 $\\angle STP$。",
         "en": "Since $MP=MT$, the base angles are equal. Point $M$ lies on $ST$, so $\\angle MTP$ is $\\angle STP$.",
         "mathLines": [
          "\\angle MPT=\\angle MTP=\\angle STP"
         ]
        },
        {
         "ref": "(AA)",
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
         "zh": "剛找出第二對等角，加上之前的一對直角，由 AA 證得相似。",
         "en": "This second pair of equal angles and the pair of right angles give AA similarity.",
         "mathLines": [
          "\\angle QPS=\\angle STP",
          "\\triangle QSP\\sim \\triangle SPT"
         ]
        },
        {
         "ref": "(tangent ⊥ radius)",
         "rays": [
          [
           "A",
           "S",
           "accent"
          ],
          [
           "S",
           "M",
           "accent"
          ]
         ],
         "zh": "找出切點 $S$。切線垂直於經過切點的半徑，所以這裏是直角。",
         "en": "Locate the point of contact $S$. The tangent is perpendicular to the radius through it.",
         "mathLines": [
          "\\angle ASM=90^\\circ"
         ]
        },
        {
         "ref": "(tangent ⊥ radius)",
         "rays": [
          [
           "A",
           "P",
           "accent"
          ],
          [
           "P",
           "M",
           "accent"
          ]
         ],
         "zh": "找出切點 $P$。切線垂直於經過切點的半徑，所以這裏是直角。",
         "en": "Locate the point of contact $P$. The tangent is perpendicular to the radius through it.",
         "mathLines": [
          "\\angle APM=90^\\circ"
         ]
        },
        {
         "polygons": [
          [
           "A",
           "S",
           "M",
           "P"
          ]
         ],
         "zh": "四邊形 $ASMP$ 的兩個對角互補，故 $A,S,M,P$ 四點共圓。",
         "en": "The opposite angles of $ASMP$ are supplementary. Hence $A,S,M,P$ are concyclic.",
         "mathLines": [
          "\\angle ASM+\\angle APM=180^\\circ"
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
         "zh": "兩圓外切，切點 $P$ 在兩個圓心之間，故圓心距是半徑之和。",
         "en": "The circles touch externally. Point $P$ lies between the centres, so add the radii.",
         "mathLines": [
          "AB=9+16=25\\text{ cm}"
         ]
        },
        {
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
         "arcs": [
          [
           "K",
           "A",
           "B",
           "90°",
           "claim",
           16
          ]
         ],
         "zh": "從 $A$ 作垂線至 $BT$，垂足為 $K$。$AS$ 和 $BT$ 都垂直於 $ST$，所以 $ASTK$ 是長方形。",
         "en": "Drop $AK$ perpendicular to $BT$. Since $AS$ and $BT$ are perpendicular to $ST$, $ASTK$ is a rectangle.",
         "mathLines": [
          "AK\\perp BT,\\quad AK=ST"
         ]
        },
        {
         "rays": [
          [
           "B",
           "T",
           "accent"
          ],
          [
           "K",
           "T",
           "accent"
          ]
         ],
         "zh": "長方形對邊相等，$KT=AS$。從較長半徑扣去這段。",
         "en": "Opposite sides give $KT=AS$. Subtract it from the longer radius.",
         "mathLines": [
          "BK=BT-KT=16-9=7\\text{ cm}"
         ]
        },
        {
         "ref": "(Pythagoras)",
         "polygons": [
          [
           "A",
           "B",
           "K"
          ]
         ],
         "zh": "在直角三角形 $ABK$，斜邊是 $AB$，已知直角邊是 $BK$。",
         "en": "In right triangle $ABK$, the hypotenuse is $AB$ and the known leg is $BK$. Subtract their squares.",
         "mathLines": [
          "AK^2=25^2-7^2=576"
         ]
        },
        {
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
         "rays": [
          [
           "S",
           "T",
           "accent"
          ]
         ],
         "zh": "取正平方根，再用長方形對邊相等，便得到 $ST$。",
         "en": "Take the positive root and use equal opposite sides of the rectangle to find $ST$.",
         "mathLines": [
          "ST=AK=\\sqrt{576}=24\\text{ cm}"
         ]
        },
        {
         "rays": [
          [
           "M",
           "S",
           "accent"
          ],
          [
           "M",
           "P",
           "accent"
          ],
          [
           "M",
           "T",
           "accent"
          ]
         ],
         "zh": "已證 $MS=MT$，所以 $M$ 是 $ST$ 中點。再用 $MP=MS$。",
         "en": "Since $MS=MT$, point $M$ bisects $ST$. Now use $MP=MS$.",
         "mathLines": [
          "MP=MS=ST\\div 2=12\\text{ cm}"
         ]
        },
        {
         "ref": "(Pythagoras)",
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
         "zh": "連接 $AM$。$P$ 處是直角，求斜邊要把兩直角邊的平方相加。",
         "en": "Join $AM$. The right angle is at $P$. Add the squares of the two legs to find the hypotenuse.",
         "mathLines": [
          "AM=\\sqrt{9^2+12^2}=15\\text{ cm}"
         ]
        },
        {
         "show": [
          "H"
         ],
         "arcs": [
          [
           "H",
           "M",
           "P",
           "90°",
           "claim",
           16
          ]
         ],
         "zh": "設 $AM$ 與 $PS$ 相交於 $H$。$A,M$ 都與 $P,S$ 等距，故 $AM$ 是 $PS$ 的垂直平分線。",
         "en": "Let $AM$ meet $PS$ at $H$. Each of $A,M$ is equidistant from $P,S$, so $AM$ is the perpendicular bisector of $PS$.",
         "mathLines": [
          "AP=AS,\\quad MP=MS",
          "AM\\perp PS,\\quad PH=HS"
         ]
        },
        {
         "polygons": [
          [
           "A",
           "M",
           "P"
          ]
         ],
         "zh": "先以互相垂直的 $AP$ 和 $MP$ 為底和高，算出面積。",
         "en": "Use perpendicular sides $AP$ and $MP$ as the base and height to find the area.",
         "mathLines": [
          "[AMP]=\\frac12\\times 9\\times 12=54\\text{ cm}^2"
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
           "P",
           "H",
           "accent"
          ]
         ],
         "zh": "同一個三角形改用 $AM$ 作底，對應的高就是 $PH$，面積不變。",
         "en": "Use $AM$ as the new base of the same triangle. Its height is $PH$ and the area stays the same.",
         "mathLines": [
          "\\frac12\\times 15\\times PH=54"
         ]
        },
        {
         "rays": [
          [
           "P",
           "H",
           "accent"
          ]
         ],
         "zh": "兩邊乘二再除以十五，得到的只是弦長的一半。",
         "en": "Multiply by two and divide by fifteen. This gives only half the chord.",
         "mathLines": [
          "PH=108\\div 15=7.2\\text{ cm}"
         ]
        },
        {
         "rays": [
          [
           "P",
           "S",
           "accent"
          ]
         ],
         "final": true,
         "answer": "(c)(i) ST = 24 cm   (ii) PS = 14.4 cm",
         "zh": "$H$ 是中點，把半條弦的長度加倍，才得到整條 $PS$。",
         "en": "Since $H$ is the midpoint, double the half-chord to get all of $PS$.",
         "mathLines": [
          "PS=2\\times 7.2=14.4\\text{ cm}"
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
