// 自動生成，請勿手改（來源：data/learn/；重新生成：python tools/make_learn_data.py）
window.LEARN_TOPIC_P1S1 = {
 "id": "p1s1",
 "stage": 3,
 "unit": 5,
 "subtopic": "term1-exam-practice",
 "source": "S5 Term 1 Paper 1 Practice 1",
 "name": {
  "zh": "卷一模擬練習 1（15 題長題 · 100 分）",
  "en": "Paper 1 Practice 1 (15 Long Questions · 100 Marks)"
 },
 "intro": {
  "zh": "上學期考試卷一模擬練習第 1 份，共 15 題結構式長題目（甲(1)部 40 分、甲(2)部 30 分、乙部 30 分），附每部答案核對、1M/1A 評分步驟及圓形互動圖解。",
  "en": "1st Term Exam Paper 1 Practice 1: 15 structured questions (Section A(1) 40 marks, Section A(2) 30 marks, Section B 30 marks) with part checks, 1M/1A marking steps, and animated circle solutions."
 },
 "pdf": "papers/s5-t1-p1-set1.pdf",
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
   "id": "p1s1-1",
   "title": {
    "zh": "甲(1)部 · 第 1 至 8 題（40 分）",
    "en": "Section A(1) · Questions 1–8 (40 marks)"
   },
   "cards": [],
   "long": [
    {
     "id": "p1s1-q01",
     "type": "long",
     "topic": "p1s1",
     "unit": 5,
     "subtopic": "sum-and-product-of-roots",
     "difficulty": 2,
     "code": "P1S1-Q01",
     "source": "上學期考試模擬卷一（卷一長題）· 第 1 題",
     "stem": {
      "text": "Let $c$ be a real constant. The roots of the equation $x^2 - cx + 11 = 0$ are $\\alpha$ and $\\beta$.",
      "en": "Let $c$ be a real constant. The roots of the equation $x^2 - cx + 11 = 0$ are $\\alpha$ and $\\beta$.",
      "zh": "設 $c$ 為實常數。方程 $x^2 - cx + 11 = 0$ 的兩根為 $\\alpha$ 及 $\\beta$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 2,
       "text": "Express $\\alpha^2 + \\beta^2$ in terms of $c$.",
       "en": "Express $\\alpha^2 + \\beta^2$ in terms of $c$.",
       "zh": "試以 $c$ 表示 $\\alpha^2 + \\beta^2$。"
      },
      {
       "label": "(b)",
       "marks": 1,
       "text": "Find the value of $\\alpha^2 + \\beta^2$ when $c = 8$.",
       "en": "Find the value of $\\alpha^2 + \\beta^2$ when $c = 8$.",
       "zh": "當 $c = 8$ 時，求 $\\alpha^2 + \\beta^2$ 的值。"
      }
     ],
     "marks": 3,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 求和",
         "en": "Step 1 · (a) Add the terms"
        },
        "math": "\\alpha+\\beta=-\\frac{-c}{1}=c",
        "zh": "要求兩根的平方和，先找兩根之和。一次項係數是 $-c$，公式還要取相反數。",
        "en": "For the sum of squares, start with the sum of roots. Negate the coefficient $-c$ and divide by the leading coefficient.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 計算乘積",
         "en": "Step 2 · (a) Multiply"
        },
        "math": "\\alpha\\beta=\\frac{11}{1}=11",
        "zh": "兩根之積用常數項除以二次項係數，這次不用變號。",
        "en": "For the product of roots divide the constant term by the leading coefficient without changing its sign.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 展開括號",
         "en": "Step 3 · (a) Expand the brackets"
        },
        "math": "(\\alpha+\\beta)^2=\\alpha^2+2\\alpha\\beta+\\beta^2",
        "zh": "展開和的平方，可以看到所求的兩個平方項，還多出中間一項。",
        "en": "Expand the square of the sum. It contains the two squares we need and an extra middle term.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 移項",
         "en": "Step 4 · (a) Move terms"
        },
        "math": "\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta",
        "zh": "把多出的兩倍乘積減去，就只剩所求的平方和。",
        "en": "Subtract twice the product to leave just the sum of squares.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (a) 代入已知值",
         "en": "Step 5 · (a) Substitute the known values"
        },
        "math": "\\alpha^2+\\beta^2=c^2-2(11)=c^2-22",
        "zh": "把頭兩步的和與積代入，不用分別求出兩根。",
        "en": "Substitute the sum and product from the first two steps. There is no need to solve for the individual roots.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 算出數值",
         "en": "Step 6 · (b) Evaluate"
        },
        "math": "8^2 - 22 = 64 - 22 = 42",
        "zh": "現在才把 $c$ 換成 $8$，先平方再減 $22$。",
        "en": "Now replace $c$ with $8$. Square first and then subtract $22$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "忘記減去 2αβ",
        "labelEn": "Equating α² + β² to (α + β)²",
        "zh": "$(\\alpha + \\beta)^2 = \\alpha^2 + 2\\alpha\\beta + \\beta^2$，必須減回 $2\\alpha\\beta$ 才等於 $\\alpha^2 + \\beta^2$。",
        "en": "Remember $(\\alpha + \\beta)^2$ includes $+2\\alpha\\beta$, so subtract $2\\alpha\\beta$."
       },
       {
        "label": "兩根之和寫錯負號",
        "labelEn": "Sign error on α + β",
        "zh": "$x^2 - cx + 11 = 0$ 中 $b = -c$，故 $\\alpha + \\beta = -\\frac{-c}{1} = +c$，不是 $-c$。",
        "en": "In $x^2 - cx + 11 = 0$, $b = -c$, so $\\alpha + \\beta = -b/a = c$, not $-c$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "快速驗算",
         "en": "Quick check"
        },
        "zh": "在 (b) 把交叉項加回，$42+2(11)=64$，等於兩根之和的平方 $8^2$。",
        "en": "Restore the cross term in (b). The sum $42+2(11)=64$ equals the squared root sum $8^2$."
       }
      ],
      "tip": {
       "zh": "記熟兩根平方和公式 $\\alpha^2+\\beta^2 = (\\alpha+\\beta)^2 - 2\\alpha\\beta$，並留意一次項負號。",
       "en": "Use $\\alpha^2+\\beta^2 = (\\alpha+\\beta)^2 - 2\\alpha\\beta$ and double-check the sign of $-b/a$."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "c^2 - 22",
        "c^2 + 22",
        "c^2 - 11",
        "c^2 - 44"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "64",
        "42",
        "53",
        "20"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "p1s1-q02",
     "type": "long",
     "topic": "p1s1",
     "unit": 2,
     "subtopic": "straight-line-equations",
     "difficulty": 2,
     "code": "P1S1-Q02",
     "source": "上學期考試模擬卷一（卷一長題）· 第 2 題",
     "stem": {
      "text": "The straight line $L_1: x + 2y - 8 = 0$ cuts the $x$-axis at $A$ and the $y$-axis at $B$. The straight line $L_2$ passes through $B$ and is perpendicular to $L_1$.",
      "en": "The straight line $L_1: x + 2y - 8 = 0$ cuts the $x$-axis at $A$ and the $y$-axis at $B$. The straight line $L_2$ passes through $B$ and is perpendicular to $L_1$.",
      "zh": "直線 $L_1: x + 2y - 8 = 0$ 分別與 $x$ 軸及 $y$ 軸相交於 $A$ 及 $B$。直線 $L_2$ 通過 $B$ 且垂直於 $L_1$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 3,
       "text": "Find the equation of $L_2$.",
       "en": "Find the equation of $L_2$.",
       "zh": "求 $L_2$ 的方程。"
      },
      {
       "label": "(b)",
       "marks": 2,
       "text": "If $L_2$ cuts the $x$-axis at $C$, find the area of $\\triangle ABC$.",
       "en": "If $L_2$ cuts the $x$-axis at $C$, find the area of $\\triangle ABC$.",
       "zh": "若 $L_2$ 與 $x$ 軸相交於 $C$，求 $\\triangle ABC$ 的面積。"
      }
     ],
     "marks": 5,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 找截距",
         "en": "Step 1 · (a) Find the intercepts"
        },
        "math": "x=0\\Rightarrow 2y=8\nB=(0,4)",
        "zh": "$B$ 在 $y$ 軸上，橫坐標必為零，代入原式找縱坐標。",
        "en": "Point $B$ is on the $y$-axis. Put $x=0$ in the original equation to find its height.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 讀出斜率",
         "en": "Step 2 · (a) Read the gradient"
        },
        "math": "2y=8-x\ny=-\\frac{1}{2}x+4",
        "zh": "把 $y$ 獨立寫在左邊，$x$ 的係數就是原線的斜率。",
        "en": "Isolate $y$. The coefficient of $x$ gives the original gradient.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 找垂線斜率",
         "en": "Step 3 · (a) Find the perpendicular gradient"
        },
        "math": "m_1m_2=-1\nm_2=-1\\div (-\\frac{1}{2})=2",
        "zh": "兩線垂直，所以斜率之積為負一。",
        "en": "The two lines are perpendicular, so their gradients multiply to negative one.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 寫出直線方程",
         "en": "Step 4 · (a) Write the line equation"
        },
        "math": "y=2x+4",
        "zh": "兩線都通過 $B$，所以新直線的 $y$ 截距仍是 $4$。",
        "en": "Both lines pass through $B$, so the new line still has $y$-intercept $4$.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 求 $A$ 的橫坐標",
         "en": "Step 5 · (b) Find the $x$-coordinate of $A$"
        },
        "math": "y=0\\Rightarrow  x=8\nA=(8,0)",
        "zh": "$A$ 在 $x$ 軸上，把 $y=0$ 代入第一條直線。",
        "en": "Point $A$ lies on the $x$-axis. Put $y=0$ in the first line.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 求另一個橫截距",
         "en": "Step 6 · (b) Find the other $x$-intercept"
        },
        "math": "0=2x+4\\Rightarrow  x=-2\nC=(-2,0)",
        "zh": "同樣把 $y=0$ 放進第二條直線，求出另一截點。",
        "en": "Substitute $y=0$ in the second line for the other intercept.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 求差",
         "en": "Step 7 · (b) Find the difference"
        },
        "math": "AC=8-(-2)=10",
        "zh": "兩個截點在原點兩旁，右邊的橫坐標減左邊的橫坐標。",
        "en": "The intercepts lie on opposite sides of the origin. Subtract the left coordinate from the right.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (b) 計算面積",
         "en": "Step 8 · (b) Find the area"
        },
        "math": "\\text{Area}=\\frac{1}{2}\\times 10\\times 4=20",
        "zh": "底邊沿 $x$ 軸，高就是 $B$ 到軸的垂直距離 $4$。",
        "en": "The base lies on the $x$-axis, so the height is the vertical distance $4$ from $B$ to the axis.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "計算 AC 長度錯減成 8 - 2 = 6",
        "labelEn": "Computing 8 - 2 instead of 8 - (-2)",
        "zh": "$A$ 在正軸 $(8,0)$ 而 $C$ 在負軸 $(-2,0)$，兩點距離為 $8 - (-2) = 10$。",
        "en": "Since $A(8,0)$ and $C(-2,0)$ lie on opposite sides of $O$, $AC = 8 - (-2) = 10$, not $6$."
       },
       {
        "label": "垂線斜率忘記變正號",
        "labelEn": "Keeping a negative sign on m2",
        "zh": "$m_1 = -\\frac{1}{2}$ 的負倒數是 $+2$，不是 $-2$。",
        "en": "The negative reciprocal of $-\\frac{1}{2}$ is $+2$, not $-2$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "用直角 △ABC 兩股乘積驗算面積",
         "en": "Check area via legs AB and BC"
        },
        "zh": "$AB = \\sqrt{8^2 + 4^2} = 4\\sqrt{5}$，$BC = \\sqrt{2^2 + 4^2} = 2\\sqrt{5}$，直角 $\\triangle ABC$ 面積 $= \\frac{1}{2}(4\\sqrt{5})(2\\sqrt{5}) = 20$。",
        "en": "Since $\\angle ABC = 90^\\circ$, Area $= \\frac{1}{2} AB \\cdot BC = \\frac{1}{2}(4\\sqrt{5})(2\\sqrt{5}) = 20$."
       }
      ],
      "tip": {
       "zh": "以橫軸為底，底長用兩橫坐標之差的絕對值，高用頂點縱坐標的絕對值。",
       "en": "For a base on the horizontal axis, take the absolute difference of the horizontal coordinates and the absolute vertical coordinate of the opposite vertex."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "2x - y + 4 = 0",
        "2x + y - 4 = 0",
        "x - 2y + 8 = 0",
        "2x - y - 4 = 0"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "12",
        "20",
        "16",
        "40"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "p1s1-q03",
     "type": "long",
     "topic": "p1s1",
     "unit": 13,
     "subtopic": "basic-properties-of-circles",
     "difficulty": 2,
     "code": "P1S1-Q03",
     "source": "上學期考試模擬卷一（卷一長題）· 第 3 題",
     "stem": {
      "text": "In the figure, $O$ is the centre of the circle $ABCD$. $AD$ is produced to $E$ such that $\\angle CDE = 104^\\circ$.",
      "en": "In the figure, $O$ is the centre of the circle $ABCD$. $AD$ is produced to $E$ such that $\\angle CDE = 104^\\circ$.",
      "zh": "圖中，$O$ 是圓 $ABCD$ 的圓心。$AD$ 延長至 $E$，使得 $\\angle CDE = 104^\\circ$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 2,
       "text": "Find $\\angle ABC$.",
       "en": "Find $\\angle ABC$.",
       "zh": "求 $\\angle ABC$。"
      },
      {
       "label": "(b)",
       "marks": 2,
       "text": "Find obtuse $\\angle AOC$.",
       "en": "Find obtuse $\\angle AOC$.",
       "zh": "求鈍角 $\\angle AOC$。"
      }
     ],
     "marks": 4,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 讀取圖中資料",
         "en": "Step 1 · (a) Read the diagram"
        },
        "math": "\\angle CDE=104^\\circ",
        "zh": "$AD$ 延長至 $E$，所以題目給出的角是四邊形在 $D$ 處的外角。",
        "en": "Side $AD$ extends to $E$, so the given angle is the exterior angle at $D$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 找圓內接四邊形的外角",
         "en": "Step 2 · (a) Use the exterior angle"
        },
        "math": "\\angle ABC=\\angle CDE=104^\\circ",
        "zh": "圓內接四邊形的外角等於內對角。從 $D$ 找對面的頂點 $B$。",
        "en": "The exterior angle of a cyclic quadrilateral equals the opposite interior angle. Look across from $D$ to $B$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 找直線上的鄰角",
         "en": "Step 3 · (b) Use angles on a straight line"
        },
        "math": "\\angle ADC=180^\\circ-104^\\circ=76^\\circ",
        "zh": "在 $D$ 處，直線上的兩個鄰角合共 $180^\\circ$，扣去已知的一角。",
        "en": "The adjacent angles on the straight line at $D$ total $180^\\circ$. Subtract the known angle.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 對照同一段弧",
         "en": "Step 4 · (b) Identify the common arc"
        },
        "math": "\\angle ADC=76^\\circ",
        "zh": "鈍角 $\\angle AOC$ 對着不經 $D$ 的弧 $AC$，因此要配對頂點在 $D$ 的圓周角。",
        "en": "The obtuse angle $AOC$ stands on the arc $AC$ avoiding $D$. Match it with the angle at $D$ on that same arc.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 求圓心角",
         "en": "Step 5 · (b) Find the central angle"
        },
        "math": "\\angle AOC=2\\times 76^\\circ=152^\\circ",
        "zh": "兩角都對弧 $AC$。圓心角是圓周角的兩倍。",
        "en": "Both angles stand on arc $AC$. The central angle is twice the angle at the circumference.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "直接將 104° 乘 2 得 208°",
        "labelEn": "Doubling 104° instead of 76°",
        "zh": "$208^\\circ$ 是對著弧 $\\widehat{ADC}$ 的優角 $\\angle AOC$；題目要求的是「鈍角 $\\angle AOC$」（小於 $180^\\circ$），對應圓周角 $\\angle ADC = 76^\\circ$。",
        "en": "Doubling $\\angle ABC = 104^\\circ$ gives reflex $\\angle AOC = 208^\\circ$, whereas obtuse $\\angle AOC = 2(76^\\circ) = 152^\\circ$."
       },
       {
        "label": "忘記寫明圓內接四邊形外角原因",
        "labelEn": "Missing exterior-angle justification",
        "zh": "在 Paper 1 必須交代「圓內接四邊形外角（ext. $\\angle$, cyclic quad.）」或先求 $\\angle ADC = 76^\\circ$ 再用對角互補。",
        "en": "State 'ext. $\\angle$, cyclic quad.' (or find $\\angle ADC = 76^\\circ$ and use opposite angles) clearly."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "由優角 208° 反扣 360° 驗算",
         "en": "Check via reflex angle 208°"
        },
        "zh": "對著弧 $\\widehat{ADC}$ 的優角 $\\angle AOC = 2\\angle ABC = 208^\\circ$，故鈍角 $\\angle AOC = 360^\\circ - 208^\\circ = 152^\\circ$。",
        "en": "Reflex $\\angle AOC = 2\\angle ABC = 208^\\circ$, so obtuse $\\angle AOC = 360^\\circ - 208^\\circ = 152^\\circ$."
       }
      ],
      "tip": {
       "zh": "題目特別註明「obtuse $\\angle AOC$」或「reflex $\\angle AOC$」時，務必確認所求圓心角小於還是大於 $180^\\circ$。",
       "en": "When a question specifies obtuse vs reflex $\\angle AOC$, check which arc the angle at the centre subtends."
      },
      "anim": {
       "points": {
        "O": {
         "centre": true
        },
        "A": {
         "at": 241.646234
        },
        "B": {
         "at": 315.646234
        },
        "C": {
         "at": 33.646234
        },
        "D": {
         "at": 127.646234
        },
        "E": {
         "at": 114.758378,
         "r": 1.583903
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
         "A",
         "E"
        ],
        [
         "O",
         "A"
        ],
        [
         "O",
         "C"
        ]
       ],
       "intro": {
        "zh": "$O$ 為圓 $ABCD$ 的圓心，$AD$ 延長至 $E$ 且 $\\angle CDE = 104^\\circ$，求 $\\angle ABC$ 及鈍角 $\\angle AOC$。",
        "en": "$O$ is the centre of circle $ABCD$. $AD$ is produced to $E$ with $\\angle CDE = 104^\\circ$. Find $\\angle ABC$ and obtuse $\\angle AOC$."
       },
       "givens": {
        "arcs": [
         [
          "D",
          "E",
          "C",
          "104°",
          "given",
          24
         ]
        ]
       },
       "goal": [
        [
         "O",
         "A",
         "C",
         "?",
         "goal",
         24
        ]
       ],
       "steps": [
        {
         "rays": [
          [
           "D",
           "E",
           "accent"
          ],
          [
           "D",
           "C",
           "accent"
          ]
         ],
         "zh": "$AD$ 延長至 $E$，所以題目給出的角是四邊形在 $D$ 處的外角。",
         "en": "Side $AD$ extends to $E$, so the given angle is the exterior angle at $D$.",
         "mathLines": [
          "\\angle CDE=104^\\circ"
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
         "arcs": [
          [
           "B",
           "A",
           "C",
           "104°",
           "claim",
           26
          ]
         ],
         "zh": "圓內接四邊形的外角等於內對角。從 $D$ 找對面的頂點 $B$。",
         "en": "The exterior angle of a cyclic quadrilateral equals the opposite interior angle. Look across from $D$ to $B$.",
         "mathLines": [
          "\\angle ABC=\\angle CDE=104^\\circ"
         ]
        },
        {
         "ref": "(angles on a straight line)",
         "arcs": [
          [
           "D",
           "A",
           "C",
           "76°",
           "accent",
           24
          ]
         ],
         "zh": "在 $D$ 處，直線上的兩個鄰角合共 $180^\\circ$，扣去已知的一角。",
         "en": "The adjacent angles on the straight line at $D$ total $180^\\circ$. Subtract the known angle.",
         "mathLines": [
          "\\angle ADC=180^\\circ-104^\\circ=76^\\circ"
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
         "zh": "鈍角 $\\angle AOC$ 對着不經 $D$ 的弧 $AC$，因此要配對頂點在 $D$ 的圓周角。",
         "en": "The obtuse angle $AOC$ stands on the arc $AC$ avoiding $D$. Match it with the angle at $D$ on that same arc.",
         "mathLines": [
          "\\angle ADC=76^\\circ"
         ]
        },
        {
         "arcs": [
          [
           "O",
           "A",
           "C",
           "152°",
           "claim",
           22
          ]
         ],
         "circleArcs": [
          [
           "A",
           "C",
           "D",
           "accent"
          ]
         ],
         "final": true,
         "answer": "(a) ∠ABC = 104°   (b) ∠AOC = 152°",
         "zh": "兩角都對弧 $AC$。圓心角是圓周角的兩倍。",
         "en": "Both angles stand on arc $AC$. The central angle is twice the angle at the circumference.",
         "mathLines": [
          "\\angle AOC=2\\times 76^\\circ=152^\\circ"
         ]
        }
       ],
       "cx": 210.0,
       "cy": 233.121,
       "r": 132.879,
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
        "76^\\circ",
        "104^\\circ",
        "52^\\circ",
        "152^\\circ"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "208^\\circ",
        "104^\\circ",
        "152^\\circ",
        "128^\\circ"
       ],
       "answer": "C"
      }
     ],
     "figures": [
      {
       "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"132.0\" cy=\"146.0\" r=\"74.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"95.0\" y1=\"210.1\" x2=\"183.4\" y2=\"199.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"183.4\" y1=\"199.2\" x2=\"194.8\" y2=\"106.8\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"194.8\" y1=\"106.8\" x2=\"88.5\" y2=\"86.1\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"95.0\" y1=\"210.1\" x2=\"86.0\" y2=\"38.2\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"132.0\" y1=\"146.0\" x2=\"95.0\" y2=\"210.1\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"132.0\" y1=\"146.0\" x2=\"194.8\" y2=\"106.8\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 87.6,68.2 A 18.0,18.0 0 0 1 106.2,89.6\"/><text x=\"113.4\" y=\"68.5\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">104°</text><circle cx=\"132.0\" cy=\"146.0\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"144.0\" y=\"150.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"95.0\" cy=\"210.1\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"84.0\" y=\"223.1\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"183.4\" cy=\"199.2\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"195.4\" y=\"210.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"194.8\" cy=\"106.8\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"207.8\" y=\"102.8\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"88.5\" cy=\"86.1\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"74.5\" y=\"82.1\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><text x=\"74.0\" y=\"30.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text></svg>",
       "before": true,
       "step": 1,
       "caption": {
        "zh": "圓 $ABCD$ 與延線 $ADE$ 示意圖。",
        "en": "Diagram of circle $ABCD$ with $AD$ produced to $E$."
       }
      }
     ]
    },
    {
     "id": "p1s1-q04",
     "type": "long",
     "topic": "p1s1",
     "unit": 17,
     "subtopic": "basic-probability",
     "difficulty": 2,
     "code": "P1S1-Q04",
     "source": "上學期考試模擬卷一（卷一長題）· 第 4 題",
     "stem": {
      "text": "Box $A$ contains four cards numbered $1, 3, 5$ and $7$ respectively, while Box $B$ contains five cards numbered $2, 4, 6, 8$ and $9$ respectively. One card is randomly drawn from each box. Find the probability that",
      "en": "Box $A$ contains four cards numbered $1, 3, 5$ and $7$ respectively, while Box $B$ contains five cards numbered $2, 4, 6, 8$ and $9$ respectively. One card is randomly drawn from each box. Find the probability that",
      "zh": "甲箱內有 $4$ 張分別寫上 $1, 3, 5$ 及 $7$ 的卡片，而乙箱內有 $5$ 張分別寫上 $2, 4, 6, 8$ 及 $9$ 的卡片。從每個箱中隨機各抽出一張卡片。求出現以下結果的概率："
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 2,
       "text": "the sum of the two numbers drawn is less than $8$,",
       "en": "the sum of the two numbers drawn is less than $8$,",
       "zh": "抽出的兩數之和少於 $8$，"
      },
      {
       "label": "(b)",
       "marks": 2,
       "text": "the product of the two numbers drawn is odd,",
       "en": "the product of the two numbers drawn is odd,",
       "zh": "抽出的兩數之積為奇數，"
      },
      {
       "label": "(c)",
       "marks": 2,
       "text": "the sum of the two numbers drawn is greater than $10$.",
       "en": "the sum of the two numbers drawn is greater than $10$.",
       "zh": "抽出的兩數之和大於 $10$。"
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
        "math": "4\\times 5=20",
        "zh": "每張甲卡可配五張乙卡，這二十對同樣可能。",
        "en": "Each card from A pairs with five from B. All twenty pairs are equally likely.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 甲卡是 $1$",
         "en": "Step 2 · (a) Card A shows $1$"
        },
        "math": "(1,2),(1,4),(1,6)",
        "zh": "固定甲卡是 $1$，乙卡要小於 $8-1=7$。",
        "en": "Fix the first card at $1$. The second must be below $8-1=7$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 甲卡是 $3$、$5$ 或 $7$",
         "en": "Step 3 · (a) Card A shows $3$, $5$ or $7$"
        },
        "math": "(3,2),(3,4),(5,2)",
        "zh": "甲卡是 $3$ 或 $5$ 時，乙卡要分別小於 $5$ 或 $3$。甲卡是 $7$ 時沒有合適的乙卡。",
        "en": "With $3$ or $5$ first, the second must be below $5$ or $3$ respectively. Nothing works with $7$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 計算概率",
         "en": "Step 4 · (a) Find the probability"
        },
        "math": "P=\\frac{3+2+1}{20}=\\frac{3}{10}",
        "zh": "按甲卡分類的三組配對不重複，合起來放在分子。",
        "en": "The three groups of pairs do not overlap. Add them for the numerator.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 點算符合條件的情況",
         "en": "Step 5 · (b) Count favourable outcomes"
        },
        "math": "P(A\\text{ odd})=4/4\nP(B\\text{ odd})=1/5",
        "zh": "乘積要是奇數，兩張卡都要是奇數。甲箱全部是奇數，乙箱只有 $9$。",
        "en": "An odd product needs two odd numbers. All cards in A are odd, but only $9$ in B is odd.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 運用乘法原理",
         "en": "Step 6 · (b) Use the multiplication rule"
        },
        "math": "P = \\frac{4}{4} \\times \\frac{1}{5} = \\frac{1}{5}",
        "zh": "兩箱獨立抽取，兩件事要同時發生，概率相乘。",
        "en": "The draws are independent. Both events must occur, so multiply.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 7 步 · (c) 甲卡是 $1$ 或 $3$",
         "en": "Step 7 · (c) Card A shows $1$ or $3$"
        },
        "math": "A=1:\\ 0\n\\ A=3:\\ (3,8),(3,9)",
        "zh": "只看和大於十的情況。甲卡為 $1$ 時最大也只是十，為 $3$ 時乙卡要大於七。",
        "en": "The sum must exceed ten. With $1$ the maximum is ten. With $3$ the second card must exceed seven.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (c) 甲卡是 $5$ 或 $7$",
         "en": "Step 8 · (c) Card A shows $5$ or $7$"
        },
        "math": "A=5:\\ B\\in \\{6,8,9\\}\nA=7:\\ B\\in \\{4,6,8,9\\}",
        "zh": "同樣從十減去甲卡的數字，乙卡必須嚴格大於所得的數。",
        "en": "Subtract the first number from ten. The second must be strictly greater than the result.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 9 步 · (c) 計算概率",
         "en": "Step 9 · (c) Find the probability"
        },
        "math": "P=\\frac{0+2+3+4}{20}=\\frac{9}{20}",
        "zh": "把四種情況的數目相加，再除以全部配對數。",
        "en": "Add the four counts and divide by all possible pairs.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "把和等於 10 的配對也算入 (c)",
        "labelEn": "Including a sum of 10 in (c)",
        "zh": "$(1,9)$ 的和剛好是 $10$。若把它計入便誤得 $10/20$，但「大於」不包括等號。",
        "en": "The pair $(1,9)$ sums to exactly $10$. Including it gives $10/20$, but a strict inequality excludes equality."
       },
       {
        "label": "忘記看清乙箱含有一張奇數 9",
        "labelEn": "Assuming all cards in Box B are even",
        "zh": "乙箱並非全偶數，最後一張是 $9$（奇數），故積為奇數的概率不是 $0$。",
        "en": "Box $B$ contains $9$ (odd), so the odd-product probability is $\\frac{1}{5}$, not $0$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "快速驗算",
         "en": "Quick check"
        },
        "zh": "和為 $9$ 有四組，和為 $10$ 只有 $(1,9)$，沒有一組和為 $8$。三段共 $6+5+9=20$ 組。",
        "en": "Four pairs sum to $9$, only $(1,9)$ sums to $10$, and none sums to $8$. The three ranges cover $6+5+9=20$ pairs."
       }
      ],
      "tip": {
       "zh": "兩箱抽卡片題畫出 $4\\times 5$ 表格或按其中一箱逐一列舉，可防止漏計及邊界錯算。",
       "en": "Listing pairs systematically by Box $A$ (or drawing a $4\\times 5$ grid) prevents missing pairs or misreading strict bounds."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "\\frac{3}{10}",
        "\\frac{7}{20}",
        "\\frac{1}{4}",
        "\\frac{2}{5}"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "0",
        "\\frac{1}{5}",
        "\\frac{1}{4}",
        "\\frac{4}{5}"
       ],
       "answer": "B"
      },
      {
       "part": "(c)",
       "options": [
        "\\frac{1}{2}",
        "\\frac{2}{5}",
        "\\frac{9}{20}",
        "\\frac{11}{20}"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "p1s1-q05",
     "type": "long",
     "topic": "p1s1",
     "unit": 11,
     "subtopic": "compound-linear-inequalities",
     "difficulty": 2,
     "code": "P1S1-Q05",
     "source": "上學期考試模擬卷一（卷一長題）· 第 5 題",
     "stem": {
      "text": "Consider the inequalities $\\frac{4 - 3x}{2} < x + 7$ and $3x - 10 \\le 2$.",
      "en": "Consider the inequalities $\\frac{4 - 3x}{2} < x + 7$ and $3x - 10 \\le 2$.",
      "zh": "考慮不等式 $\\frac{4 - 3x}{2} < x + 7$ 及 $3x - 10 \\le 2$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 3,
       "text": "Find the range of values of $x$ which satisfy both inequalities.",
       "en": "Find the range of values of $x$ which satisfy both inequalities.",
       "zh": "求同時滿足該兩個不等式的 $x$ 值的範圍。"
      },
      {
       "label": "(b)",
       "marks": 2,
       "text": "How many integers satisfy both inequalities in (a)?",
       "en": "How many integers satisfy both inequalities in (a)?",
       "zh": "有多少個整數同時滿足 (a) 中的兩個不等式？"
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
        "math": "4-3x<2(x+7)\n4-3x<2x+14",
        "zh": "兩邊乘正數二去分母，右邊的 $7$ 也要乘二。",
        "en": "Multiply both sides by positive two to clear the fraction. Double the $7$ as well.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 移項",
         "en": "Step 2 · (a) Move terms"
        },
        "math": "-3x-2x<14-4\n-5x<10",
        "zh": "把含 $x$ 的項集中在左邊，常數項放在右邊。",
        "en": "Collect terms in $x$ on the left and constants on the right.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 除以負數",
         "en": "Step 3 · (a) Divide by a negative number"
        },
        "math": "x>\\frac{10}{-5}=-2",
        "zh": "除以負數時不等號反向，所以改用大於號。",
        "en": "Dividing by a negative reverses the inequality, giving a greater-than sign.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 解第二條不等式",
         "en": "Step 4 · (a) Solve the second inequality"
        },
        "math": "3x\\le 2+10\n3x\\le 12\\Rightarrow  x\\le 4",
        "zh": "第二式兩邊加十，再除以正數三，這次方向不變。",
        "en": "Add ten in the second inequality and divide by positive three. This time the direction stays the same.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (a) 取交集",
         "en": "Step 5 · (a) Find the intersection"
        },
        "math": "-2<x\\le 4",
        "zh": "「同時」表示只取重疊部分。左邊不包括等號，右邊包括。",
        "en": "Both conditions must hold. Keep the overlap, excluding the left endpoint and including the right.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 找出範圍",
         "en": "Step 6 · (b) Find the interval"
        },
        "math": "x \\in \\{-1, 0, 1, 2, 3, 4\\}",
        "zh": "由大於 $-2$ 的第一個整數開始，列至 $4$ 為止。",
        "en": "Start with the first integer above $-2$ and list values up to and including $4$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 點算個數",
         "en": "Step 7 · (b) Count the values"
        },
        "math": "4-(-1)+1=6",
        "zh": "最大減最小再加一，因為首尾兩個整數都計算在內。",
        "en": "Subtract the smallest from the largest and add one because both end values count.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "除以負數忘記轉號",
        "labelEn": "Forgetting to flip when dividing by -5",
        "zh": "由 $-5x < 10$ 除以 $-5$ 會得到 $x > -2$，若忘記反轉不等號會得出錯誤區間。",
        "en": "Dividing $-5x < 10$ by $-5$ reverses $<$ to $>$; forgetting this gives the wrong direction."
       },
       {
        "label": "多計邊界整數 -2",
        "labelEn": "Including the strict endpoint -2",
        "zh": "題目是 $-2 < x \\le 4$，$-2$ 並不在解集內，切勿誤算成 $7$ 個整數。",
        "en": "In $-2 < x \\le 4$, $x = -2$ is excluded, so there are $6$ integers, not $7$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "以數線檢視端點",
         "en": "Check endpoints on a number line"
        },
        "zh": "代入 $x=-2$ 到第一條式：左邊 $= 5$、右邊 $= 5$，不滿足嚴格小於；代入 $x=-1$ 時 $\\frac{7}{2} < 6$ 成立。",
        "en": "Testing $x=-2$ gives $5 < 5$ (false), while $x=-1$ gives $\\frac{7}{2} < 6$ (true), confirming $-2$ is excluded."
       }
      ],
      "tip": {
       "zh": "「同時滿足（both）」要取交集；負數乘除記得反號，數整數時留意開區間端點。",
       "en": "'Both' means intersection; flip the inequality when multiplying/dividing by a negative, and check strict endpoints."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "-2 < x \\le 4",
        "-2 \\le x < 4",
        "x > -2",
        "-1 < x \\le 4"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "5",
        "6",
        "7",
        "4"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "p1s1-q06",
     "type": "long",
     "topic": "p1s1",
     "unit": 5,
     "subtopic": "quadratic-word-problems",
     "difficulty": 2,
     "code": "P1S1-Q06",
     "source": "上學期考試模擬卷一（卷一長題）· 第 6 題",
     "stem": {
      "text": "The breadth and the length of a rectangle are $(r + 5)\\text{ cm}$ and $(4r + 3)\\text{ cm}$ respectively. If the length of a diagonal of the rectangle is $17\\text{ cm}$, find the value of $r$.",
      "en": "The breadth and the length of a rectangle are $(r + 5)\\text{ cm}$ and $(4r + 3)\\text{ cm}$ respectively. If the length of a diagonal of the rectangle is $17\\text{ cm}$, find the value of $r$.",
      "zh": "一個長方形的闊度及長度分別為 $(r + 5)\\text{ cm}$ 及 $(4r + 3)\\text{ cm}$。若該長方形的一條對角線長為 $17\\text{ cm}$，求 $r$ 的值。"
     },
     "parts": [],
     "marks": 3,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 寫出畢氏定理",
         "en": "Step 1 · Apply Pythagoras"
        },
        "math": "(r+5)^2+(4r+3)^2=17^2",
        "zh": "對角線把長方形分成直角三角形，長和闊是兩直角邊。",
        "en": "The diagonal makes a right triangle with the length and width as its legs.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · 展開括號",
         "en": "Step 2 · Expand the brackets"
        },
        "math": "(r+5)^2=r^2+10r+25\n(4r+3)^2=16r^2+24r+9",
        "zh": "分開展開兩個平方，中間一項是兩項乘積的兩倍。",
        "en": "Expand each square. The middle term is twice the product of the two terms.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · 整理同類項",
         "en": "Step 3 · Collect like terms"
        },
        "math": "17r^2+34r+34=289\n17r^2+34r-255=0",
        "zh": "合併同類項，兩邊同時減去 $17^2=289$。",
        "en": "Collect like terms and subtract $17^2=289$ from both sides.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · 兩邊同除",
         "en": "Step 4 · Divide both sides"
        },
        "math": "r^2+2r-15=0",
        "zh": "每一項都可除以 $17$，令因式分解更容易。",
        "en": "Divide every term by $17$ to make factoring easier.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 5 步 · 找出因式",
         "en": "Step 5 · Find the factors"
        },
        "math": "(r-3)(r+5)=0",
        "zh": "找相乘得 $-15$、相加得 $2$ 的兩數，即 $-3$ 和 $5$。",
        "en": "Use $-3$ and $5$ since they multiply to $-15$ and add to $2$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · 令因式等於零",
         "en": "Step 6 · Set each factor to zero"
        },
        "math": "r=3\\quad\\text{or}\\quad r=-5",
        "zh": "令兩個因式分別等於零，先列出所有代數解。",
        "en": "Set the two factors to zero separately to list all algebraic solutions.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · 按題意取捨",
         "en": "Step 7 · Check the restrictions"
        },
        "math": "-5+5=0\n\\therefore r=3",
        "zh": "若 $r=-5$，闊度變成零，不能構成長方形，故捨去。",
        "en": "When $r=-5$, the width is zero. This cannot form a rectangle, so reject that value.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "沒有捨去 r = -5",
        "labelEn": "Failing to reject r = -5",
        "zh": "幾何邊長必須嚴格大於 $0$，$r = -5$ 會令闊度為 $0$ 及長度為 $-17\\text{ cm}$，必須明確寫出捨去（rejected）。",
        "en": "Side lengths must be positive; $r = -5$ gives $0$ breadth and negative length, so it must be rejected."
       },
       {
        "label": "忘記把 17 平方",
        "labelEn": "Forgetting to square the diagonal 17",
        "zh": "畢氏定理右邊是 $17^2 = 289$，不是 $17$。",
        "en": "The right-hand side of Pythagoras' theorem is $17^2 = 289$, not $17$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "以常見畢氏數 8-15-17 驗算",
         "en": "Check with the 8-15-17 triple"
        },
        "zh": "當 $r = 3$ 時，闊 $= 8\\text{ cm}$、長 $= 15\\text{ cm}$，剛好是 $8\\text{–}15\\text{–}17$ 直角三角形：$8^2 + 15^2 = 64 + 225 = 289 = 17^2$。",
        "en": "At $r=3$, the sides are $8\\text{ cm}$ and $15\\text{ cm}$, forming the $8\\text{–}15\\text{–}17$ triple ($64 + 225 = 289$)."
       }
      ],
      "tip": {
       "zh": "應用題解出二次方程兩根後，必須逐個代回長、闊檢查是否皆為正數，再決定捨去與否。",
       "en": "Always substitute both quadratic roots back into physical lengths to reject non-positive solutions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "3",
        "-5",
        "3 \\text{ or } -5",
        "4"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "p1s1-q07",
     "type": "long",
     "topic": "p1s1",
     "unit": 13,
     "subtopic": "basic-properties-of-circles",
     "difficulty": 2,
     "code": "P1S1-Q07",
     "source": "上學期考試模擬卷一（卷一長題）· 第 7 題",
     "stem": {
      "text": "In the figure, $O$ is the centre of the circle $PQR$. $H$ and $K$ are points on $PQ$ and $PR$ respectively such that $OH \\perp PQ$ and $OK \\perp PR$. It is given that $OH = OK$, $\\angle PQR = 64^\\circ$ and $\\widehat{QR} = 13\\text{ cm}$.",
      "en": "In the figure, $O$ is the centre of the circle $PQR$. $H$ and $K$ are points on $PQ$ and $PR$ respectively such that $OH \\perp PQ$ and $OK \\perp PR$. It is given that $OH = OK$, $\\angle PQR = 64^\\circ$ and $\\widehat{QR} = 13\\text{ cm}$.",
      "zh": "圖中，$O$ 是圓 $PQR$ 的圓心。$H$ 及 $K$ 分別是 $PQ$ 及 $PR$ 上的點，使得 $OH \\perp PQ$ 及 $OK \\perp PR$。已知 $OH = OK$、$\\angle PQR = 64^\\circ$ 及 $\\widehat{QR} = 13\\text{ cm}$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 2,
       "text": "Find $\\angle QPR$.",
       "en": "Find $\\angle QPR$.",
       "zh": "求 $\\angle QPR$。"
      },
      {
       "label": "(b)",
       "marks": 2,
       "text": "Find $\\widehat{PQ}$.",
       "en": "Find $\\widehat{PQ}$.",
       "zh": "求 $\\widehat{PQ}$。"
      },
      {
       "label": "(c)",
       "marks": 3,
       "text": "Find the circumference of the circle $PQR$.",
       "en": "Find the circumference of the circle $PQR$.",
       "zh": "求圓 $PQR$ 的圓周。"
      }
     ],
     "marks": 7,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 比較圓心至兩弦的距離",
         "en": "Step 1 · (a) Compare distances from the centre to the chords"
        },
        "math": "OH=OK",
        "zh": "$OH$ 和 $OK$ 分別垂直於兩弦，所以它們量度的是圓心至兩弦的距離。",
        "en": "The perpendiculars $OH$ and $OK$ measure the distances from the centre to the two chords.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 由等距推得等弦",
         "en": "Step 2 · (a) Use equal distances to find equal chords"
        },
        "math": "PQ=PR",
        "zh": "同圓內，與圓心等距的弦等長，故 $\\triangle PQR$ 是等腰三角形。",
        "en": "Chords equally far from the centre of the same circle are equal, so $\\triangle PQR$ is isosceles.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 找等腰三角形的底角",
         "en": "Step 3 · (a) Find equal base angles"
        },
        "math": "\\angle PRQ=\\angle PQR=64^\\circ",
        "zh": "看 $\\triangle PRQ$。兩腰相等，所以對着兩腰的底角，即 $R$ 和 $Q$ 處的角，也相等。",
        "en": "In isosceles $\\triangle PRQ$ the angles at $R$ and $Q$ face equal sides, so they are equal.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 利用三角形內角和",
         "en": "Step 4 · (a) Use the triangle angle sum"
        },
        "math": "\\angle QPR=180^\\circ-64^\\circ-64^\\circ=52^\\circ",
        "zh": "只看 $\\triangle QPR$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $P$ 處的角。",
        "en": "Focus on $\\triangle QPR$. Subtract the two known angles from $180^\\circ$ to find the angle at $P$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 按弧長分配角度",
         "en": "Step 5 · (b) Use the arc ratio"
        },
        "math": "\\widehat{PQ}:\\widehat{QR}=64:52",
        "zh": "弧 $PQ$ 對着 $R$ 處的角，弧 $QR$ 對着 $P$ 處的角。同圓內弧長比等於所對圓周角之比。",
        "en": "Arc $PQ$ gives the angle at $R$ and arc $QR$ the angle at $P$. The arc lengths have the same ratio as these angles.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 計算比值",
         "en": "Step 6 · (b) Find the ratio"
        },
        "math": "\\widehat{PQ}=13\\times \\frac{64}{52}=16\\text{ cm}",
        "zh": "把已知的弧 $QR$ 長度乘以上一步的比值，較大的角對着較長的弧。",
        "en": "Multiply the known length of arc $QR$ by the ratio. The larger angle gives the longer arc.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 7 步 · (c) 比較兩條弦",
         "en": "Step 7 · (c) Compare the chords"
        },
        "math": "\\widehat{PR}=\\widehat{PQ}=16\\text{ cm}",
        "zh": "第一部分證得兩弦等長，對應的兩條劣弧也等長。",
        "en": "Part (a) gave equal chords, so their corresponding minor arcs are equal.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (c) 求和",
         "en": "Step 8 · (c) Add the terms"
        },
        "math": "\\text{Circumference}=16+16+13\n=45\\text{ cm}",
        "zh": "三段弧不重疊，剛好繞圓一周，所以長度相加。",
        "en": "The three arcs cover the circle once without overlap. Add their lengths.",
        "marking": "(2M+1A)"
       }
      ],
      "traps": [
       {
        "label": "把底角當作頂角對邊",
        "labelEn": "Using 52° for arc PQ",
        "zh": "面對 $\\widehat{PQ}$ 的圓周角是 $\\angle PRQ = 64^\\circ$，不是 $\\angle QPR = 52^\\circ$。",
        "en": "The inscribed angle subtended by $\\widehat{PQ}$ is $\\angle PRQ = 64^\\circ$, not $\\angle QPR = 52^\\circ$."
       },
       {
        "label": "把圓周角當成圓心角",
        "labelEn": "Using an inscribed angle as a central angle",
        "zh": "用 $13(360/52)$ 會得到 $90$ cm，剛好多一倍。分母若配全周 $360^\\circ$，便應用圓心角 $104^\\circ$。",
        "en": "Using $13(360/52)$ gives $90$ cm, twice the circumference. Pair a full turn of $360^\\circ$ with the central angle $104^\\circ$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "快速驗算",
         "en": "Quick check"
        },
        "zh": "弧 QR 所對的圓心角是 $2(52^\\circ)=104^\\circ$，圓周為 $13(360/104)=45$ cm。",
        "en": "Arc QR subtends $2(52^\\circ)=104^\\circ$ at the centre. The circumference is $13(360/104)=45$ cm."
       }
      ],
      "tip": {
       "zh": "在同一圓內，先由弦心距相等找出等弦，再用對應的等弧分配角度。",
       "en": "In one circle, equal distances from the centre give equal chords. Use the corresponding equal arcs to divide the angles."
      },
      "anim": {
       "points": {
        "O": {
         "centre": true
        },
        "P": {
         "at": 193.647223
        },
        "Q": {
         "at": 65.647223
        },
        "R": {
         "at": 321.647223
        },
        "H": {
         "at": 129.647223,
         "r": 0.438371
        },
        "K": {
         "at": 257.647223,
         "r": 0.438371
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
         "P",
         "R"
        ],
        [
         "O",
         "H"
        ],
        [
         "O",
         "K"
        ]
       ],
       "intro": {
        "zh": "$OH \\perp PQ$、$OK \\perp PR$ 且 $OH = OK$，已知 $\\angle PQR = 64^\\circ$ 及 $\\widehat{QR} = 13\\text{ cm}$，求 $\\angle QPR$、$\\widehat{PQ}$ 與圓周。",
        "en": "$OH \\perp PQ$, $OK \\perp PR$, $OH = OK$, $\\angle PQR = 64^\\circ$ and $\\widehat{QR} = 13\\text{ cm}$. Find $\\angle QPR$, $\\widehat{PQ}$ and circumference."
       },
       "givens": {
        "ticks": [
         [
          "O",
          "H",
          1
         ],
         [
          "O",
          "K",
          1
         ]
        ],
        "arcs": [
         [
          "Q",
          "P",
          "R",
          "64°",
          "given",
          26
         ],
         [
          "H",
          "O",
          "P",
          "90°",
          "claim",
          16
         ],
         [
          "K",
          "O",
          "P",
          "90°",
          "claim",
          16
         ]
        ]
       },
       "goal": [
        [
         "P",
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
           "O",
           "H",
           "accent"
          ],
          [
           "O",
           "K",
           "accent"
          ]
         ],
         "zh": "$OH$ 和 $OK$ 分別垂直於兩弦，所以它們量度的是圓心至兩弦的距離。",
         "en": "The perpendiculars $OH$ and $OK$ measure the distances from the centre to the two chords.",
         "mathLines": [
          "OH=OK"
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
           "R",
           "accent"
          ]
         ],
         "zh": "同圓內，與圓心等距的弦等長，故 $\\triangle PQR$ 是等腰三角形。",
         "en": "Chords equally far from the centre of the same circle are equal, so $\\triangle PQR$ is isosceles.",
         "mathLines": [
          "PQ=PR"
         ]
        },
        {
         "ref": "(base angles of an isosceles triangle)",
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
           "P",
           "Q",
           "64°",
           "accent",
           26
          ]
         ],
         "zh": "看 $\\triangle PRQ$。兩腰相等，所以對着兩腰的底角，即 $R$ 和 $Q$ 處的角，也相等。",
         "en": "In isosceles $\\triangle PRQ$ the angles at $R$ and $Q$ face equal sides, so they are equal.",
         "mathLines": [
          "\\angle PRQ=\\angle PQR=64^\\circ"
         ]
        },
        {
         "ref": "(angle sum of a triangle)",
         "polygons": [
          [
           "P",
           "Q",
           "R"
          ]
         ],
         "arcs": [
          [
           "P",
           "Q",
           "R",
           "52°",
           "claim",
           26
          ]
         ],
         "zh": "只看 $\\triangle QPR$。從內角和 $180^\\circ$ 扣去另外兩角，餘下就是 $P$ 處的角。",
         "en": "Focus on $\\triangle QPR$. Subtract the two known angles from $180^\\circ$ to find the angle at $P$.",
         "mathLines": [
          "\\angle QPR=180^\\circ-64^\\circ-64^\\circ=52^\\circ"
         ]
        },
        {
         "circleArcs": [
          [
           "P",
           "Q",
           "R",
           "accent"
          ]
         ],
         "zh": "弧 $PQ$ 對着 $R$ 處的角，弧 $QR$ 對着 $P$ 處的角。同圓內弧長比等於所對圓周角之比。",
         "en": "Arc $PQ$ gives the angle at $R$ and arc $QR$ the angle at $P$. The arc lengths have the same ratio as these angles.",
         "mathLines": [
          "\\widehat{PQ}:\\widehat{QR}=64:52"
         ]
        },
        {
         "circleArcs": [
          [
           "P",
           "Q",
           "R",
           "accent"
          ],
          [
           "Q",
           "R",
           "P",
           "accent"
          ]
         ],
         "zh": "把已知的弧 $QR$ 長度乘以上一步的比值，較大的角對着較長的弧。",
         "en": "Multiply the known length of arc $QR$ by the ratio. The larger angle gives the longer arc.",
         "mathLines": [
          "\\widehat{PQ}=13\\times \\frac{64}{52}=16\\text{ cm}"
         ]
        },
        {
         "circleArcs": [
          [
           "P",
           "R",
           "Q",
           "accent"
          ]
         ],
         "zh": "第一部分證得兩弦等長，對應的兩條劣弧也等長。",
         "en": "Part (a) gave equal chords, so their corresponding minor arcs are equal.",
         "mathLines": [
          "\\widehat{PR}=\\widehat{PQ}=16\\text{ cm}"
         ]
        },
        {
         "circleArcs": [
          [
           "P",
           "Q",
           "R",
           "accent"
          ],
          [
           "P",
           "R",
           "Q",
           "accent"
          ],
          [
           "Q",
           "R",
           "P",
           "accent"
          ]
         ],
         "final": true,
         "answer": "(a) 52°   (b) 16 cm   (c) 45 cm",
         "zh": "三段弧不重疊，剛好繞圓一周，所以長度相加。",
         "en": "The three arcs cover the circle once without overlap. Add their lengths.",
         "mathLines": [
          "\\text{Circumference}=16+16+13",
          "=45\\text{ cm}"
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
        "52^\\circ",
        "64^\\circ",
        "58^\\circ",
        "104^\\circ"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "13\\text{ cm}",
        "16\\text{ cm}",
        "15\\text{ cm}",
        "18\\text{ cm}"
       ],
       "answer": "B"
      },
      {
       "part": "(c)",
       "options": [
        "42\\text{ cm}",
        "48\\text{ cm}",
        "45\\text{ cm}",
        "39\\text{ cm}"
       ],
       "answer": "C"
      }
     ],
     "figures": [
      {
       "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"132.0\" cy=\"132.0\" r=\"82.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"52.8\" y1=\"153.2\" x2=\"164.0\" y2=\"56.5\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"164.0\" y1=\"56.5\" x2=\"197.5\" y2=\"181.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"52.8\" y1=\"153.2\" x2=\"197.5\" y2=\"181.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"132.0\" y1=\"132.0\" x2=\"108.4\" y2=\"104.9\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"132.0\" y1=\"132.0\" x2=\"125.1\" y2=\"167.3\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.15\" points=\"114.3,111.7 107.5,117.6 101.6,110.8\"/><polyline fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.15\" points=\"126.9,158.5 118.0,156.7 116.3,165.6\"/><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 169.5,76.8 A 21.0,21.0 0 0 1 148.2,70.3\"/><text x=\"154.1\" y=\"93.0\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">64°</text><line x1=\"116.8\" y1=\"121.4\" x2=\"123.6\" y2=\"115.5\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><line x1=\"133.0\" y1=\"150.5\" x2=\"124.2\" y2=\"148.8\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><circle cx=\"132.0\" cy=\"132.0\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"144.0\" y=\"130.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"52.8\" cy=\"153.2\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"38.8\" y=\"159.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text><circle cx=\"164.0\" cy=\"56.5\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"173.0\" y=\"45.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">Q</text><circle cx=\"197.5\" cy=\"181.3\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"208.5\" y=\"194.3\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">R</text><circle cx=\"108.4\" cy=\"104.9\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"96.4\" y=\"95.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">H</text><circle cx=\"125.1\" cy=\"167.3\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"114.1\" y=\"181.3\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">K</text></svg>",
       "before": true,
       "step": 1,
       "caption": {
        "zh": "圓 $PQR$ 與等距弦垂足 $H, K$ 示意圖。",
        "en": "Diagram of circle $PQR$ with perpendiculars $OH$ and $OK$."
       }
      }
     ]
    },
    {
     "id": "p1s1-q08",
     "type": "long",
     "topic": "p1s1",
     "unit": 18,
     "subtopic": "permutations",
     "difficulty": 2,
     "code": "P1S1-Q08",
     "source": "上學期考試模擬卷一（卷一長題）· 第 8 題",
     "stem": {
      "text": "Nick, Mary and $5$ other friends are arranged to sit in a row for taking a photo. Find the number of ways of arrangement if",
      "en": "Nick, Mary and $5$ other friends are arranged to sit in a row for taking a photo. Find the number of ways of arrangement if",
      "zh": "尼克（Nick）、瑪麗（Mary）與另外 $5$ 名朋友排成一列坐下拍照。求在下列各情況下排列的方法數目："
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 2,
       "text": "there are no restrictions,",
       "en": "there are no restrictions,",
       "zh": "沒有任何限制，"
      },
      {
       "label": "(b)",
       "marks": 2,
       "text": "Nick sits in the middle,",
       "en": "Nick sits in the middle,",
       "zh": "尼克坐在正中間，"
      },
      {
       "label": "(c)",
       "marks": 3,
       "text": "Nick and Mary do not sit next to each other.",
       "en": "Nick and Mary do not sit next to each other.",
       "zh": "尼克與瑪麗不相鄰而坐。"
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
        "math": "2+5=7",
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
         "zh": "第 3 步 · (b) 找出可用位置",
         "en": "Step 3 · (b) Find the available positions"
        },
        "math": "7-1=6",
        "zh": "先讓尼克坐正中間，餘下六個位置沒有其他限制。",
        "en": "Put Nick in the middle. The other six places have no restrictions.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 排列其餘位置",
         "en": "Step 4 · (b) Fill the remaining positions"
        },
        "math": "1\\times 6!=720",
        "zh": "尼克只有一個指定位置，其餘六人任意排列。",
        "en": "Nick has one fixed place. Arrange the other six freely.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 5 步 · (c) 捆綁成一組",
         "en": "Step 5 · (c) Treat as one block"
        },
        "math": "5+1=6",
        "zh": "要找不相鄰，先算相鄰。把尼克和瑪麗捆成一組，跟五名朋友一起排。",
        "en": "For non-adjacent seating, count adjacent cases first. Treat Nick and Mary as one unit alongside five friends.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (c) 排列組內成員",
         "en": "Step 6 · (c) Arrange the block internally"
        },
        "math": "6!\\times 2!=720\\times 2=1440",
        "zh": "六個單位有 $6!$ 種排法，尼克和瑪麗還可以互換位置。",
        "en": "Arrange the six units in $6!$ ways. Nick and Mary can also swap places.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (c) 求差",
         "en": "Step 7 · (c) Find the difference"
        },
        "math": "5040-1440=3600",
        "zh": "由全部排列扣去相鄰排列，就餘下不相鄰的排列。",
        "en": "Subtract adjacent arrangements from all arrangements to leave the non-adjacent ones.",
        "marking": "(2M+1A)"
       }
      ],
      "traps": [
       {
        "label": "忘記總人數是 7 人而非 5 人",
        "labelEn": "Using 5! instead of 7!",
        "zh": "除了 $5$ 名朋友外還有尼克與瑪麗兩人，總人數是 $7$ 人。",
        "en": "Total people = Nick, Mary, plus $5$ friends = $7$ people."
       },
       {
        "label": "捆綁法忘記乘以 2!",
        "labelEn": "Forgetting 2! inside the bundle",
        "zh": "尼克與瑪麗相鄰有「尼克在左」及「瑪麗在左」兩種次序，要乘 $2!$。",
        "en": "Nick and Mary can swap places inside the pair ($2!$ ways), giving $6! \\times 2! = 1440$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "用插空法直接驗算 (c)",
         "en": "Verify (c) via gap insertion"
        },
        "zh": "先排 $5$ 名朋友（$5! = 120$ 種），產生 $6$ 個空位；從中選 $2$ 個空位放入尼克與瑪麗（$P^6_2 = 30$），$120 \\times 30 = 3600$。",
        "en": "Arrange the $5$ friends ($5!=120$), then place Nick and Mary into $2$ of the $6$ gaps ($P^6_2=30$): $120\\times 30 = 3600$."
       }
      ],
      "tip": {
       "zh": "兩人不可相鄰時，先排其他人，再為這兩人選兩個不同的空位，兩端也算。",
       "en": "To keep two people apart, arrange the others first and put the pair in different gaps, counting both ends."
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
        "120",
        "2520"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "1440",
        "720",
        "120",
        "360"
       ],
       "answer": "B"
      },
      {
       "part": "(c)",
       "options": [
        "1440",
        "4320",
        "3600",
        "2880"
       ],
       "answer": "C"
      }
     ]
    }
   ],
   "pages": []
  },
  {
   "id": "p1s1-2",
   "title": {
    "zh": "甲(2)部 · 第 9 至 12 題（30 分）",
    "en": "Section A(2) · Questions 9–12 (30 marks)"
   },
   "cards": [],
   "long": [
    {
     "id": "p1s1-q09",
     "type": "long",
     "topic": "p1s1",
     "unit": 6,
     "subtopic": "remainder-factor-theorem",
     "difficulty": 3,
     "code": "P1S1-Q09",
     "source": "上學期考試模擬卷一（卷一長題）· 第 9 題",
     "stem": {
      "text": "Let $f(x) = 2x^3 + ax^2 + bx - 6$, where $a$ and $b$ are constants. It is given that $x - 1$ is a factor of $f(x)$, and when $f(x)$ is divided by $x + 1$, the remainder is $-2$.",
      "en": "Let $f(x) = 2x^3 + ax^2 + bx - 6$, where $a$ and $b$ are constants. It is given that $x - 1$ is a factor of $f(x)$, and when $f(x)$ is divided by $x + 1$, the remainder is $-2$.",
      "zh": "設 $f(x) = 2x^3 + ax^2 + bx - 6$，其中 $a$ 及 $b$ 為常數。已知 $x - 1$ 是 $f(x)$ 的因式，且當 $f(x)$ 除以 $x + 1$ 時，餘數為 $-2$。"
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
       "text": "Factorise $f(x)$ completely, and hence solve the equation $f(x) = 0$.",
       "en": "Factorise $f(x)$ completely, and hence solve the equation $f(x) = 0$.",
       "zh": "徹底因式分解 $f(x)$，並由此解方程 $f(x) = 0$。"
      }
     ],
     "marks": 8,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 找因式對應的根",
         "en": "Step 1 · (a) Find the root from the factor"
        },
        "math": "x-1=0\\Rightarrow  x=1\nf(1)=0",
        "zh": "已知 $x-1$ 是因式，除後沒有餘數，所以由因式定理代入 $1$。",
        "en": "The factor $x-1$ leaves zero remainder. Use the factor theorem at $1$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 代入 $1$",
         "en": "Step 2 · (a) Substitute $1$"
        },
        "math": "2+a+b-6=0\na+b=4",
        "zh": "每個 $x$ 都代入一，合併常數，得到第一式。",
        "en": "Substitute one for every $x$ and combine constants for the first equation.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 令第二個除式等於零",
         "en": "Step 3 · (a) Set the second divisor to zero"
        },
        "math": "x+1=0\\Rightarrow  x=-1\nf(-1)=-2",
        "zh": "另一條資料給出餘數。令第二個除式為零，得到新的代入值。",
        "en": "The other condition gives a remainder. Set the second divisor to zero for the new input.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 代入 $-1$",
         "en": "Step 4 · (a) Substitute $-1$"
        },
        "math": "-2+a-b-6=-2\na-b=6",
        "zh": "負一平方是正一，立方是負一，小心 $b$ 前面的負號。",
        "en": "Squaring negative one gives one, but cubing it gives negative one. Check the sign of $b$.",
        "marking": "(2M)"
       },
       {
        "title": {
         "zh": "第 5 步 · (a) 消去一個未知數",
         "en": "Step 5 · (a) Eliminate one unknown"
        },
        "math": "(a+b)+(a-b)=4+6\n2a=10\\Rightarrow  a=5",
        "zh": "兩式相加，正負兩個 $b$ 抵消，餘下兩個 $a$。",
        "en": "Add the equations. The two terms in $b$ cancel, leaving twice $a$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (a) 回代求值",
         "en": "Step 6 · (a) Substitute back"
        },
        "math": "b=4-5=-1\nf(x)=2x^3+5x^2-x-6",
        "zh": "把 $a$ 放回第一式求 $b$，再寫出完整多項式。",
        "en": "Use the first equation to find $b$ and write out the full polynomial.",
        "marking": "(2A)"
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 找商式的第一項",
         "en": "Step 7 · (b) Find the first term of the quotient"
        },
        "math": "2x^3\\div x=2x^2\nf(x)-2x^2(x-1)=7x^2-x-6",
        "zh": "已知因式是 $x-1$。用首項相除，乘回除式，再整行相減。",
        "en": "Divide leading terms using the known factor $x-1$. Multiply back and subtract the whole product.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (b) 找商式的第二項",
         "en": "Step 8 · (b) Find the second term of the quotient"
        },
        "math": "7x^2\\div x=7x\n7x^2-x-6-7x(x-1)=6x-6",
        "zh": "用新的首項重複剛才的做法，小心減去 $-7x$ 變成加 $7x$。",
        "en": "Repeat with the new leading term. Subtracting $-7x$ adds $7x$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 9 步 · (b) 找常數項及餘數",
         "en": "Step 9 · (b) Find the constant term and remainder"
        },
        "math": "6x-6=6(x-1)\nf(x)=(x-1)(2x^2+7x+6)",
        "zh": "最後一項是六，餘數為零，把三個商項合起來。",
        "en": "The last quotient term is six with no remainder. Collect all three quotient terms.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 10 步 · (b) 拆開 $7x$",
         "en": "Step 10 · (b) Split $7x$"
        },
        "math": "2x^2+4x+3x+6\n=2x(x+2)+3(x+2)",
        "zh": "把 $7x$ 拆成 $4x+3x$，兩組便有相同括號。",
        "en": "Split $7x$ into $4x+3x$ to make the brackets in both pairs match.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 11 步 · (b) 寫出全部因式",
         "en": "Step 11 · (b) Write down all factors"
        },
        "math": "f(x)=(x-1)(2x+3)(x+2)",
        "zh": "抽出 $x+2$，再寫回原來的因式 $x-1$。",
        "en": "Factor out $x+2$ and retain the original factor $x-1$.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 12 步 · (b) 令因式等於零",
         "en": "Step 12 · (b) Set each factor to zero"
        },
        "math": "x-1=0,\\quad2x+3=0,\\quad x+2=0",
        "zh": "乘積是零，逐一考慮哪個因式可以等於零。",
        "en": "For a zero product, consider each factor being zero in turn.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 13 步 · (b) 解方程",
         "en": "Step 13 · (b) Solve the equation"
        },
        "math": "x = 1,\\; x = -\\frac{3}{2} \\text{ or } x = -2",
        "zh": "中間一式先減三再除以二，連同另外兩個解一起寫下。",
        "en": "In the middle equation subtract three and divide by two. Include both other solutions.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "忘記題目要求「徹底」因式分解與解方程兩件事",
        "labelEn": "Stopping at (x-1)(2x²+7x+6) or forgetting roots",
        "zh": "Part (b) 有兩項要求：先徹底分解成三個一次因式，再寫出 $f(x)=0$ 的三個根。",
        "en": "Part (b) asks for both the complete factorisation into three linear factors AND the three roots of $f(x)=0$."
       },
       {
        "label": "代入 x = -1 時算錯 (-1)² 與 (-1)³ 符號",
        "labelEn": "Sign errors when evaluating f(-1)",
        "zh": "$2(-1)^3 + a(-1)^2 + b(-1) - 6 = -2 + a - b - 6$，注意 $a$ 前面是正號而 $b$ 前面是負號。",
        "en": "Note $f(-1) = -2 + a - b - 6$: $a$ stays positive while $b$ flips sign."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "用展開檢驗係數與常數項",
         "en": "Expand to verify factors"
        },
        "zh": "$(x-1)(2x+3)(x+2)$ 的首項為 $2x^3$、常數項為 $(-1)(3)(2) = -6$，展開得 $2x^3 + 5x^2 - x - 6$ 完全吻合。",
        "en": "Check $(x-1)(2x+3)(x+2)$: leading term $2x^3$, constant $(-1)(3)(2)=-6$, full expansion matches $2x^3 + 5x^2 - x - 6$."
       }
      ],
      "tip": {
       "zh": "先讓除式等於零求係數，再分解商式，最後把原因式和商式的根一併列出。",
       "en": "Use zeros of the divisors to find coefficients, factor the quotient and list roots from both the original factor and the quotient."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "a = 5,\\; b = -1",
        "a = -5,\\; b = 1",
        "a = 4,\\; b = 0",
        "a = 6,\\; b = -2"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "\\begin{gathered}(x+1)(2x-3)(x-2)\\\\x = -1,\\; \\frac{3}{2},\\; 2\\end{gathered}",
        "\\begin{gathered}(x-1)(2x+3)(x+2)\\\\x = 1,\\; -\\frac{3}{2},\\; -2\\end{gathered}",
        "\\begin{gathered}(x-1)(2x-3)(x+2)\\\\x = 1,\\; \\frac{3}{2},\\; -2\\end{gathered}",
        "\\begin{gathered}(x-1)(2x+3)(x+2)\\\\x = 1,\\; -\\frac{2}{3},\\; -2\\end{gathered}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "p1s1-q10",
     "type": "long",
     "topic": "p1s1",
     "unit": 10,
     "subtopic": "partial-variation",
     "difficulty": 3,
     "code": "P1S1-Q10",
     "source": "上學期考試模擬卷一（卷一長題）· 第 10 題",
     "stem": {
      "text": "Let $C$ dollars be the cost of painting a box of surface area $A\\text{ m}^2$. It is given that $C$ is the sum of two parts, one part is a constant and the other part varies directly as $A$. When $A = 3$, $C = 150$; when $A = 5$, $C = 210$.",
      "en": "Let $C$ dollars be the cost of painting a box of surface area $A\\text{ m}^2$. It is given that $C$ is the sum of two parts, one part is a constant and the other part varies directly as $A$. When $A = 3$, $C = 150$; when $A = 5$, $C = 210$.",
      "zh": "設油漆一個表面面積為 $A\\text{ m}^2$ 的盒子的成本為 $C$ 元。已知 $C$ 為兩部分之和，一部分為常數，另一部分隨 $A$ 正變。當 $A = 3$ 時，$C = 150$；當 $A = 5$ 時，$C = 210$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 4,
       "text": "Find the cost of painting a box of surface area $2\\text{ m}^2$.",
       "en": "Find the cost of painting a box of surface area $2\\text{ m}^2$.",
       "zh": "求油漆一個表面面積為 $2\\text{ m}^2$ 的盒子的成本。"
      },
      {
       "label": "(b)",
       "marks": 2,
       "text": "There is a larger box which is similar to the box described in (a), and the volume of the larger box is $8$ times that of the box described in (a). Find the cost of painting the larger box.",
       "en": "There is a larger box which is similar to the box described in (a), and the volume of the larger box is $8$ times that of the box described in (a). Find the cost of painting the larger box.",
       "zh": "另有一個與 (a) 所述盒子相似的較大盒子，且該較大盒子的體積為 (a) 所述盒子的體積的 $8$ 倍。求油漆該較大盒子的成本。"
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
        "math": "C=k_1+k_2A",
        "zh": "成本由固定部分 $k_1$ 和隨面積正變的部分組成。",
        "en": "Add the fixed cost $k_1$ to the part proportional to area.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 代入第一組數值",
         "en": "Step 2 · (a) Use the first pair of values"
        },
        "math": "k_1+3k_2=150",
        "zh": "放入第一組已知數值，暫時保留兩個未知常數。",
        "en": "Insert the first pair of values. Keep both constants unknown for now.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 代入第二組數值",
         "en": "Step 3 · (a) Use the second pair of values"
        },
        "math": "k_1+5k_2=210",
        "zh": "第二組數值用同一公式，留意兩式的固定部分相同。",
        "en": "Use the same formula with the second pair. The fixed part is identical in both equations.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 消去一個未知數",
         "en": "Step 4 · (a) Eliminate one unknown"
        },
        "math": "(5-3)k_2=210-150\n2k_2=60\\Rightarrow  k_2=30",
        "zh": "第二式減第一式，固定部分抵消，再除以 $k_2$ 的係數。",
        "en": "Subtract the first equation from the second to cancel the fixed part. Divide by the coefficient of $k_2$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (a) 回代求值",
         "en": "Step 5 · (a) Substitute back"
        },
        "math": "k_1=150-3(30)=60",
        "zh": "把 $k_2$ 代回第一式，從總成本扣去隨數值改變的部分。",
        "en": "Put $k_2$ into the first equation. Subtract the variable cost from the total.",
        "marking": "(3M)"
       },
       {
        "title": {
         "zh": "第 6 步 · (a) 代入新數值",
         "en": "Step 6 · (a) Use the new values"
        },
        "math": "C(2)=60+30(2)=120",
        "zh": "把面積二代入，先乘以每平方米的成本，再加固定成本，得 $120$ 元。",
        "en": "Multiply the area of two by the cost per square metre and add the fixed cost to get $120$ dollars.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 由體積比求長度比",
         "en": "Step 7 · (b) From volume ratio to length ratio"
        },
        "math": "s^3=8\\Rightarrow  s=\\sqrt[3]{8}=2",
        "zh": "相似立體的體積比是長度比的三次方，所以先開立方求長度倍數 $s$。",
        "en": "For similar solids, the volume factor is the cube of the length factor. Take the cube root to find $s$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (b) 由長度比求面積比",
         "en": "Step 8 · (b) From length ratio to area ratio"
        },
        "math": "s^2=2^2=4",
        "zh": "由長度轉到面積要平方，表面面積變成原來的四倍。",
        "en": "Square the length factor to find the area factor. The new surface area is four times the original.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 9 步 · (b) 代入新數值",
         "en": "Step 9 · (b) Use the new values"
        },
        "math": "A=2\\times 4=8\\text{ m}^2",
        "zh": "原來面積是兩平方米，乘剛求出的面積倍數。",
        "en": "Multiply the original two square metres by the area factor.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 10 步 · (b) 代入已知值",
         "en": "Step 10 · (b) Substitute the known values"
        },
        "math": "C(8)=60+30(8)=300",
        "zh": "把新面積代入成本式，固定成本仍只計一次，得到 $300$ 元。",
        "en": "Use the new area and count the fixed cost once. The cost is $300$ dollars.",
        "marking": "(1M+1A)"
       }
      ],
      "traps": [
       {
        "label": "直接把 (a) 的成本 120 乘以 4 或 8",
        "labelEn": "Multiplying cost 120 dollars by 4 or 8",
        "zh": "面積雖然放大 $4$ 倍，但成本包含固定常數 $60$ 元，不可把 $120$ 直接乘 $4$（否則會誤算成 $480$ 元），必須先求新面積 $8\\text{ m}^2$ 再代入公式。",
        "en": "Do NOT multiply $120$ by $4$ or $8$ because of the fixed cost $60$; find the new area $8\\text{ m}^2$ first, then evaluate $60 + 30(8)$."
       },
       {
        "label": "混淆體積比與面積比",
        "labelEn": "Multiplying area by 8 instead of 4",
        "zh": "體積比 $= l^3 = 8 \\Rightarrow l = 2 \\Rightarrow$ 面積比 $= l^2 = 4$，不是 $8$。",
        "en": "Volume ratio $8 = 2^3$ means linear scale factor $2$, so area scales by $2^2 = 4$, not $8$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "只把變動部分放大 4 倍驗算 (b)",
         "en": "Check (b) by scaling only the variable cost"
        },
        "zh": "小盒總成本 $120 = 60$（固定）$+ 60$（變動）；表面面積變 $4$ 倍後，變動成本變成 $4\\times 60 = 240$，加上固定成本 $60$ 即為 $300$ 元。",
        "en": "Variable cost at $A=2$ is $60$ dollars; scaling surface area by $4$ scales variable cost to $240$ dollars, plus fixed $60 = 300$ dollars."
       }
      ],
      "tip": {
       "zh": "相似立體先把體積比開三次方求邊長比，再平方求面積比，最後代入收費公式。",
       "en": "For similar solids, take the cube root of the volume ratio, square the length ratio and use the area ratio in the cost formula."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "120",
        "90",
        "150",
        "100"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "480",
        "960",
        "300",
        "540"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "p1s1-q11",
     "type": "long",
     "topic": "p1s1",
     "unit": 13,
     "subtopic": "basic-properties-of-circles",
     "difficulty": 3,
     "code": "P1S1-Q11",
     "source": "上學期考試模擬卷一（卷一長題）· 第 11 題",
     "stem": {
      "text": "In the figure, $ABCD$ is a cyclic quadrilateral. $AB$ and $DC$ are produced to meet at $E$, while $AD$ and $BC$ are produced to meet at $F$. It is given that $\\angle BEC = 28^\\circ$ and $\\angle AFB = 36^\\circ$.",
      "en": "In the figure, $ABCD$ is a cyclic quadrilateral. $AB$ and $DC$ are produced to meet at $E$, while $AD$ and $BC$ are produced to meet at $F$. It is given that $\\angle BEC = 28^\\circ$ and $\\angle AFB = 36^\\circ$.",
      "zh": "圖中，$ABCD$ 是一個圓內接四邊形。$AB$ 及 $DC$ 延長後相交於 $E$，而 $AD$ 及 $BC$ 延長後相交於 $F$。已知 $\\angle BEC = 28^\\circ$ 及 $\\angle AFB = 36^\\circ$。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 4,
       "text": "Find $\\angle BAD$.",
       "en": "Find $\\angle BAD$.",
       "zh": "求 $\\angle BAD$。"
      },
      {
       "label": "(b)",
       "marks": 4,
       "text": "Find $\\angle ABC$ and $\\angle BCD$.",
       "en": "Find $\\angle ABC$ and $\\angle BCD$.",
       "zh": "求 $\\angle ABC$ 及 $\\angle BCD$。"
      }
     ],
     "marks": 8,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 設未知數",
         "en": "Step 1 · (a) Define the unknown"
        },
        "math": "\\angle BAD=x",
        "zh": "所求角同時是兩個大三角形在 $A$ 處的角，先用 $x$ 表示。",
        "en": "The target is the angle at $A$ in both large triangles. Call it $x$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 求 $\\angle ADC$",
         "en": "Step 2 · (a) Find $\\angle ADC$"
        },
        "math": "\\angle ADC=180^\\circ-x-28^\\circ",
        "zh": "在 $\\triangle ADE$ 中，$B$ 在 $AE$ 上，$C$ 在 $DE$ 上，所以 $D$ 處的內角就是 $\\angle ADC$。",
        "en": "In $\\triangle ADE$, $B$ lies on $AE$ and $C$ on $DE$. The interior angle at $D$ is $\\angle ADC$. Subtract the other two angles.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 找圓內接四邊形的對角",
         "en": "Step 3 · (a) Find opposite angles"
        },
        "math": "\\angle ABC=180^\\circ-\\angle ADC\n=180^\\circ-(180^\\circ-x-28^\\circ)=x+28^\\circ",
        "zh": "圓內接四邊形的對角和是 $180^\\circ$，減去括號時每一項都要變號。",
        "en": "Opposite angles in a cyclic quadrilateral add to $180^\\circ$. Reverse each sign when subtracting the bracket.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 用內角和列方程",
         "en": "Step 4 · (a) Use the angle sum to form an equation"
        },
        "math": "x+(x+28^\\circ)+36^\\circ=180^\\circ",
        "zh": "轉看 $\\triangle ABF$。$D$ 在 $AF$ 上，$C$ 在 $BF$ 上，依次代入 $A,B,F$ 處的角。",
        "en": "Switch to $\\triangle ABF$. Since $D$ lies on $AF$ and $C$ on $BF$, insert the angles at $A,B,F$ in order.",
        "marking": "(2M)"
       },
       {
        "title": {
         "zh": "第 5 步 · (a) 整理同類項",
         "en": "Step 5 · (a) Collect like terms"
        },
        "math": "2x+64^\\circ=180^\\circ\n2x=116^\\circ",
        "zh": "合併兩個 $x$，把已知的兩個角相加後移到右邊。",
        "en": "Combine the two copies of $x$. Add the known angles and subtract their sum from both sides.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (a) 兩邊同除",
         "en": "Step 6 · (a) Divide both sides"
        },
        "math": "\\angle BAD=x=116^\\circ\\div 2=58^\\circ",
        "zh": "兩邊除以二，回到第一步所設的角。",
        "en": "Divide by two to recover the angle defined in Step 1.",
        "marking": "(2A)"
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 回代求值",
         "en": "Step 7 · (b) Substitute back"
        },
        "math": "\\angle ABC=58^\\circ+28^\\circ=86^\\circ",
        "zh": "把求得的角度代回 $x+28^\\circ$，先得到 $B$ 處的角。",
        "en": "Put the value into $x+28^\\circ$ to find the angle at $B$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (b) 找圓內接四邊形的對角",
         "en": "Step 8 · (b) Find opposite angles"
        },
        "math": "\\angle BCD=180^\\circ-\\angle BAD\n=180^\\circ-58^\\circ=122^\\circ",
        "zh": "四點同在一個圓上，$C$ 和 $A$ 處的對角和為 $180^\\circ$。",
        "en": "The four points lie on a circle. The opposite angles at $C$ and $A$ add to $180^\\circ$.",
        "marking": "(2M+2A)"
       }
      ],
      "traps": [
       {
        "label": "把四邊形外角對應到鄰角而非內對角",
        "labelEn": "Confusing adjacent and interior opposite angles",
        "zh": "延長 $BC$ 到 $F$ 所得的外角 $\\angle FCD$ 等於內對角 $\\angle BAD$（$x$），不是 $\\angle ABC$。",
        "en": "The exterior angle $\\angle FCD$ equals the interior opposite angle $\\angle BAD$, not $\\angle ABC$."
       },
       {
        "label": "解出 x = 58° 後忘記求 ∠ABC 與 ∠BCD",
        "labelEn": "Stopping after finding x = 58°",
        "zh": "Part (b) 要求兩個角 $\\angle ABC = 86^\\circ$ 與 $\\angle BCD = 122^\\circ$，缺一不可。",
        "en": "Make sure to evaluate both $\\angle ABC = 86^\\circ$ and $\\angle BCD = 122^\\circ$ in (b)."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "快速驗算",
         "en": "Quick check"
        },
        "zh": "改看 $\\triangle EBC$，兩個鄰補角為 $180^\\circ-86^\\circ=94^\\circ$、$180^\\circ-122^\\circ=58^\\circ$，核對 $94+58+28=180$。",
        "en": "In $\\triangle EBC$ the supplementary angles are $180^\\circ-86^\\circ=94^\\circ$ and $180^\\circ-122^\\circ=58^\\circ$. Check $94+58+28=180$."
       }
      ],
      "tip": {
       "zh": "對邊延長相交時，可設一個內角為 $x$，用圓內接四邊形的外角性質把 $x$ 帶入圓外的三角形。",
       "en": "When opposite sides meet outside the circle, call one interior angle $x$ and use the exterior angle of the cyclic quadrilateral to express angles in the outer triangles."
      },
      "anim": {
       "points": {
        "O": {
         "centre": true,
         "hidden": true
        },
        "A": {
         "at": 148.36805
        },
        "B": {
         "at": 274.36805
        },
        "C": {
         "at": 336.36805
        },
        "D": {
         "at": 30.36805
        },
        "E": {
         "at": 291.999557,
         "r": 2.788924
        },
        "F": {
         "at": 12.736543,
         "r": 2.227549
        }
       },
       "segments": [
        [
         "A",
         "E"
        ],
        [
         "D",
         "E"
        ],
        [
         "A",
         "F"
        ],
        [
         "B",
         "F"
        ],
        [
         "B",
         "C"
        ],
        [
         "C",
         "D"
        ]
       ],
       "intro": {
        "zh": "$ABCD$ 為圓內接四邊形，$AB$、$DC$ 延長相交於 $E$（$\\angle BEC=28^\\circ$），$AD$、$BC$ 延長相交於 $F$（$\\angle AFB=36^\\circ$）。求 $\\angle BAD$、$\\angle ABC$ 及 $\\angle BCD$。",
        "en": "Opposite sides of cyclic quad $ABCD$ meet at $E$ ($\\angle BEC=28^\\circ$) and $F$ ($\\angle AFB=36^\\circ$). Find $\\angle BAD$, $\\angle ABC$ and $\\angle BCD$."
       },
       "givens": {
        "arcs": [
         [
          "E",
          "C",
          "B",
          "28°",
          "given",
          24
         ],
         [
          "F",
          "D",
          "C",
          "36°",
          "accent",
          24
         ]
        ]
       },
       "goal": [
        [
         "A",
         "B",
         "D",
         "?",
         "goal",
         24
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
           "A",
           "D",
           "accent"
          ]
         ],
         "zh": "所求角同時是兩個大三角形在 $A$ 處的角，先用 $x$ 表示。",
         "en": "The target is the angle at $A$ in both large triangles. Call it $x$.",
         "mathLines": [
          "\\angle BAD=x"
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
         "zh": "在 $\\triangle ADE$ 中，$B$ 在 $AE$ 上，$C$ 在 $DE$ 上，所以 $D$ 處的內角就是 $\\angle ADC$。",
         "en": "In $\\triangle ADE$, $B$ lies on $AE$ and $C$ on $DE$. The interior angle at $D$ is $\\angle ADC$. Subtract the other two angles.",
         "mathLines": [
          "\\angle ADC=180^\\circ-x-28^\\circ"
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
           "B",
           "A",
           "C",
           "x+28°",
           "accent",
           24
          ]
         ],
         "zh": "圓內接四邊形的對角和是 $180^\\circ$，減去括號時每一項都要變號。",
         "en": "Opposite angles in a cyclic quadrilateral add to $180^\\circ$. Reverse each sign when subtracting the bracket.",
         "mathLines": [
          "\\angle ABC=180^\\circ-\\angle ADC",
          "=180^\\circ-(180^\\circ-x-28^\\circ)=x+28^\\circ"
         ]
        },
        {
         "ref": "(angle sum of a triangle)",
         "polygons": [
          [
           "A",
           "B",
           "F"
          ]
         ],
         "zh": "轉看 $\\triangle ABF$。$D$ 在 $AF$ 上，$C$ 在 $BF$ 上，依次代入 $A,B,F$ 處的角。",
         "en": "Switch to $\\triangle ABF$. Since $D$ lies on $AF$ and $C$ on $BF$, insert the angles at $A,B,F$ in order.",
         "mathLines": [
          "x+(x+28^\\circ)+36^\\circ=180^\\circ"
         ]
        },
        {
         "polygons": [
          [
           "A",
           "B",
           "F"
          ]
         ],
         "zh": "合併兩個 $x$，把已知的兩個角相加後移到右邊。",
         "en": "Combine the two copies of $x$. Add the known angles and subtract their sum from both sides.",
         "mathLines": [
          "2x+64^\\circ=180^\\circ",
          "2x=116^\\circ"
         ]
        },
        {
         "arcs": [
          [
           "A",
           "B",
           "D",
           "58°",
           "claim",
           24
          ]
         ],
         "zh": "兩邊除以二，回到第一步所設的角。",
         "en": "Divide by two to recover the angle defined in Step 1.",
         "mathLines": [
          "\\angle BAD=x=116^\\circ\\div 2=58^\\circ"
         ]
        },
        {
         "arcs": [
          [
           "B",
           "A",
           "C",
           "86°",
           "claim",
           24
          ]
         ],
         "zh": "把求得的角度代回 $x+28^\\circ$，先得到 $B$ 處的角。",
         "en": "Put the value into $x+28^\\circ$ to find the angle at $B$.",
         "mathLines": [
          "\\angle ABC=58^\\circ+28^\\circ=86^\\circ"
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
           "122°",
           "claim",
           22
          ]
         ],
         "final": true,
         "answer": "(a) 58°   (b) ∠ABC = 86°, ∠BCD = 122°",
         "zh": "四點同在一個圓上，$C$ 和 $A$ 處的對角和為 $180^\\circ$。",
         "en": "The four points lie on a circle. The opposite angles at $C$ and $A$ add to $180^\\circ$.",
         "mathLines": [
          "\\angle BCD=180^\\circ-\\angle BAD",
          "=180^\\circ-58^\\circ=122^\\circ"
         ]
        }
       ],
       "cx": 157.019,
       "cy": 132.355,
       "r": 90.355,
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
        "58^\\circ",
        "62^\\circ",
        "54^\\circ",
        "64^\\circ"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "\\angle ABC = 86^\\circ,\\; \\angle BCD = 122^\\circ",
        "\\angle ABC = 94^\\circ,\\; \\angle BCD = 122^\\circ",
        "\\angle ABC = 86^\\circ,\\; \\angle BCD = 118^\\circ",
        "\\angle ABC = 82^\\circ,\\; \\angle BCD = 126^\\circ"
       ],
       "answer": "A"
      }
     ],
     "figures": [
      {
       "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"96.0\" cy=\"96.0\" r=\"48.0\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"55.3\" y1=\"70.6\" x2=\"145.3\" y2=\"220.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"137.6\" y1=\"72.0\" x2=\"145.3\" y2=\"220.4\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"55.3\" y1=\"70.6\" x2=\"200.4\" y2=\"73.1\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"99.3\" y1=\"143.9\" x2=\"200.4\" y2=\"73.1\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><path fill=\"none\" stroke=\"#b33c2e\" stroke-width=\"1.35\" d=\"M 133.5,200.7 A 23.0,23.0 0 0 1 144.1,197.5\"/><text x=\"134.5\" y=\"189.1\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#b33c2e\" font-weight=\"600\">28°</text><path fill=\"none\" stroke=\"#24578a\" stroke-width=\"1.35\" d=\"M 181.6,86.3 A 23.0,23.0 0 0 1 177.4,72.7\"/><text x=\"164.1\" y=\"88.2\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#24578a\" font-weight=\"600\">36°</text><circle cx=\"55.3\" cy=\"70.6\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"42.3\" y=\"66.6\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"99.3\" cy=\"143.9\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"87.3\" y=\"153.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"139.9\" cy=\"115.5\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"152.9\" y=\"123.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"137.6\" cy=\"72.0\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"139.6\" y=\"59.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">D</text><circle cx=\"145.3\" cy=\"220.4\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"155.3\" y=\"231.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">E</text><circle cx=\"200.4\" cy=\"73.1\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"213.4\" y=\"77.1\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">F</text></svg>",
       "before": true,
       "step": 1,
       "caption": {
        "zh": "圓內接四邊形 $ABCD$ 兩組對邊延長線示意圖。",
        "en": "Diagram of cyclic quadrilateral $ABCD$ with opposite sides produced to $E$ and $F$."
       }
      }
     ]
    },
    {
     "id": "p1s1-q12",
     "type": "long",
     "topic": "p1s1",
     "unit": 18,
     "subtopic": "combinations-and-probability",
     "difficulty": 3,
     "code": "P1S1-Q12",
     "source": "上學期考試模擬卷一（卷一長題）· 第 12 題",
     "stem": {
      "text": "A running team of $5$ members is randomly selected from $6$ boys and $8$ girls.",
      "en": "A running team of $5$ members is randomly selected from $6$ boys and $8$ girls.",
      "zh": "從 $6$ 名男生及 $8$ 名女生中隨機選出 $5$ 人組成一支田徑隊。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 2,
       "text": "Find the number of different teams that can be formed.",
       "en": "Find the number of different teams that can be formed.",
       "zh": "求可組成的不同田徑隊數目。"
      },
      {
       "label": "(b)",
       "marks": 3,
       "text": "Find the probability that the team consists of $2$ boys and $3$ girls.",
       "en": "Find the probability that the team consists of $2$ boys and $3$ girls.",
       "zh": "求該隊由 $2$ 名男生及 $3$ 名女生組成的概率。"
      },
      {
       "label": "(c)",
       "marks": 3,
       "text": "Find the probability that the team consists of at least $4$ girls.",
       "en": "Find the probability that the team consists of at least $4$ girls.",
       "zh": "求該隊至少包括 $4$ 名女生的概率。"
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
        "math": "6+8=14",
        "zh": "先把不同組別的人數相加，得到可選的總人數。",
        "en": "Add the group sizes to get the total number available.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 點算個數",
         "en": "Step 2 · (a) Count the values"
        },
        "math": "C^{14}_5 = 2002",
        "zh": "只看選中了哪些人，沒有先後次序，所以用組合計算。",
        "en": "Only membership matters. Use combinations because order does not count.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 選兩名男生",
         "en": "Step 3 · (b) Choose two boys"
        },
        "math": "C^6_2=15",
        "zh": "先從六名男生中選出兩人。",
        "en": "First choose two of the six boys.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 選三名女生",
         "en": "Step 4 · (b) Choose three girls"
        },
        "math": "C^8_3=56",
        "zh": "餘下三個名額從八名女生中選。",
        "en": "Fill the three remaining places from eight girls.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 運用乘法原理",
         "en": "Step 5 · (b) Use the multiplication rule"
        },
        "math": "15\\times 56=840",
        "zh": "男女兩組要一起組隊，所以將兩組選法相乘。",
        "en": "Both groups are needed in the same team, so multiply their counts.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 計算概率",
         "en": "Step 6 · (b) Find the probability"
        },
        "math": "\\frac{840}{2002}=\\frac{60}{143}",
        "zh": "分子是合要求的組數，分母是第一部分的總組數。",
        "en": "Divide the favourable count by the total from part (a).",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 7 步 · (c) 分配最後一個名額",
         "en": "Step 7 · (c) Allocate the last place"
        },
        "math": "5-4=1",
        "zh": "至少四名女生，餘下一個位置可以是男生或女生。",
        "en": "With at least four girls, the last place can go to a boy or girl.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (c) 四女一男",
         "en": "Step 8 · (c) Four girls and one boy"
        },
        "math": "C^8_4 C^6_1=70\\times 6=420",
        "zh": "四女一男，要同時選兩組，選法相乘。",
        "en": "For four girls and one boy, multiply the two selection counts.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 9 步 · (c) 五名全是女生",
         "en": "Step 9 · (c) Five girls"
        },
        "math": "C^8_5=56",
        "zh": "五人全是女生，只需從八名女生中選五人。",
        "en": "For an all-girl team choose five of the eight girls.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 10 步 · (c) 計算概率",
         "en": "Step 10 · (c) Find the probability"
        },
        "math": "\\frac{420+56}{2002}=\\frac{34}{143}",
        "zh": "以上類別互不重疊，加起來再除以總組數。",
        "en": "These cases cannot overlap. Add their counts and divide by the total.",
        "marking": "(2M+1A)"
       }
      ],
      "traps": [
       {
        "label": "漏算全女班 C(8,5) 一類",
        "labelEn": "Omitting the all-girl 5G case in (c)",
        "zh": "「至少 $4$ 名女生」包括 $4$ 女 $1$ 男與 $5$ 女 $0$ 男，不可只算 $C^6_1 C^8_4$。",
        "en": "'At least $4$ girls' includes both $4$G+$1$B and $5$G+$0$B."
       },
       {
        "label": "分數未約簡至最簡分數",
        "labelEn": "Leaving 840/2002 or 476/2002 unreduced",
        "zh": "記得將分子與分母同除以 $14$ 約簡：$840/14 = 60$、$476/14 = 34$、$2002/14 = 143$。",
        "en": "Simplify fractions by dividing numerator and denominator by $14$: $\\frac{60}{143}$ and $\\frac{34}{143}$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "快速驗算",
         "en": "Quick check"
        },
        "zh": "(c) 的分子可寫成 $70(6)+56=476$。核對 $34(14)=476$ 和 $143(14)=2002$。",
        "en": "In (c) the count is $70(6)+56=476$. Check the reduction using $34(14)=476$ and $143(14)=2002$."
       }
      ],
      "tip": {
       "zh": "組合概率先算清楚分母 $C^{14}_5 = 2002$，再把分子的互斥情況按女生人數逐一列出並記得約分。",
       "en": "Compute the total denominator $C^{14}_5 = 2002$ once, list disjoint cases cleanly, and reduce final fractions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "2002",
        "240240",
        "1001",
        "3003"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "\\frac{34}{143}",
        "\\frac{60}{143}",
        "\\frac{40}{143}",
        "\\frac{60}{1001}"
       ],
       "answer": "B"
      },
      {
       "part": "(c)",
       "options": [
        "\\frac{30}{143}",
        "\\frac{60}{143}",
        "\\frac{34}{143}",
        "\\frac{4}{143}"
       ],
       "answer": "C"
      }
     ]
    }
   ],
   "pages": []
  },
  {
   "id": "p1s1-3",
   "title": {
    "zh": "乙部 · 第 13 至 15 題（30 分）",
    "en": "Section B · Questions 13–15 (30 marks)"
   },
   "cards": [],
   "long": [
    {
     "id": "p1s1-q13",
     "type": "long",
     "topic": "p1s1",
     "unit": 11,
     "subtopic": "quadratic-inequalities",
     "difficulty": 3,
     "code": "P1S1-Q13",
     "source": "上學期考試模擬卷一（卷一長題）· 第 13 題",
     "stem": {
      "text": "Consider the parabola $y = x^2 - 2x + 10$ and the straight line $y = kx + 1$, where $k$ is a constant.",
      "en": "Consider the parabola $y = x^2 - 2x + 10$ and the straight line $y = kx + 1$, where $k$ is a constant.",
      "zh": "考慮拋物線 $y = x^2 - 2x + 10$ 及直線 $y = kx + 1$，其中 $k$ 為常數。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 2,
       "text": "Express the discriminant of the quadratic equation obtained by eliminating $y$ in terms of $k$.",
       "en": "Express the discriminant of the quadratic equation obtained by eliminating $y$ in terms of $k$.",
       "zh": "消去 $y$ 後可得一二次方程。試以 $k$ 表示該二次方程的判別式。"
      },
      {
       "label": "(b)",
       "marks": 5,
       "text": "Find the range of values of $k$ such that the straight line intersects the parabola at two distinct points.",
       "en": "Find the range of values of $k$ such that the straight line intersects the parabola at two distinct points.",
       "zh": "求 $k$ 值的範圍，使得該直線與該拋物線相交於兩個不同的點。"
      }
     ],
     "marks": 7,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 消去一個未知數",
         "en": "Step 1 · (a) Eliminate one unknown"
        },
        "math": "x^2-2x+10=kx+1",
        "zh": "在交點兩式的 $y$ 相同，令右邊相等，就能消去 $y$。",
        "en": "Both equations give the same $y$ at an intersection. Equate their right sides to eliminate $y$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 移項",
         "en": "Step 2 · (a) Move terms"
        },
        "math": "x^2-2x-kx+10-1=0\nx^2-(k+2)x+9=0",
        "zh": "把直線的式子移到左邊，從兩個一次項抽出 $-x$。",
        "en": "Move the line expression to the left. Factor $-x$ from the two linear terms.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 代入已知值",
         "en": "Step 3 · (a) Substitute the known values"
        },
        "math": "\\Delta=[-(k+2)]^2-4(1)(9)",
        "zh": "一次項係數是整個 $-(k+2)$。代入 $b^2-4ac$ 時要全部平方。",
        "en": "The coefficient of $x$ is the entire expression $-(k+2)$. Square all of it in $b^2-4ac$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 4 步 · (a) 展開括號",
         "en": "Step 4 · (a) Expand the brackets"
        },
        "math": "\\Delta=k^2+4k+4-36\n=k^2+4k-32",
        "zh": "負號平方後消去，展開括號再合併常數。",
        "en": "Squaring removes the minus sign. Expand the square and combine constants.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 選取判別式條件",
         "en": "Step 5 · (b) Choose the discriminant condition"
        },
        "math": "\\Delta> 0\n\\Rightarrow k^2 + 4k - 32 > 0",
        "zh": "兩個不同交點代表兩個相異實根。判別式等於零只會相切，所以要嚴格大於零。",
        "en": "Two distinct intersections require two distinct real roots. A zero discriminant gives tangency, so use a strict inequality.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 找出因式",
         "en": "Step 6 · (b) Find the factors"
        },
        "math": "(k-4)(k+8)>0",
        "zh": "兩數相乘得 $-32$、相加得 $4$，所以用 $-4$ 和 $8$。",
        "en": "Use $-4$ and $8$ because their product is $-32$ and their sum is $4$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (b) 兩個因式同為正",
         "en": "Step 7 · (b) Both factors positive"
        },
        "math": "k-4>0,\\quad k+8>0\nk>4",
        "zh": "乘積為正的第一種情況是兩項都正，取較嚴格的下限。",
        "en": "For a positive product both factors can be positive. Take the stricter lower bound.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (b) 兩個因式同為負",
         "en": "Step 8 · (b) Both factors negative"
        },
        "math": "k-4<0,\\quad k+8<0\nk<-8",
        "zh": "兩項都負時乘積也是正數，這次取較嚴格的上限。",
        "en": "Two negative factors also give a positive product. Use the stricter upper bound.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 9 步 · (b) 取聯集",
         "en": "Step 9 · (b) Find the union"
        },
        "math": "k<-8\\text{ or }k>4",
        "zh": "兩種情況任一成立即可。端點會令乘積為零，所以不包括。",
        "en": "Either case works. Exclude the endpoints where the product is zero.",
        "marking": "(2M+2A)"
       }
      ],
      "traps": [
       {
        "label": "取兩根之間 -8 < k < 4",
        "labelEn": "Taking -8 < k < 4 instead of outer intervals",
        "zh": "這裡是 $\\Delta > 0$（相異實根）而非 $\\Delta < 0$（無實根），開口向上大於零必須取兩根外側，並用「or / 或」連接。",
        "en": "Two distinct points require $\\Delta > 0$, which corresponds to the outer intervals $k < -8$ or $k > 4$."
       },
       {
        "label": "忘記展開 (k+2)² - 36 的 2×2k 項",
        "labelEn": "Expanding (k+2)² as k² + 4",
        "zh": "$(k+2)^2 = k^2 + 4k + 4$，減去 $36$ 得 $k^2 + 4k - 32$。",
        "en": "Remember $(k+2)^2 = k^2 + 4k + 4$, so subtracting $36$ gives $k^2 + 4k - 32$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "用平方差公式直接分解 Δ > 0",
         "en": "Factorise via difference of squares"
        },
        "zh": "在 (b) 中直接保留 $(k+2)^2 - 6^2 > 0 \\Rightarrow [(k+2)-6][(k+2)+6] > 0 \\Rightarrow (k-4)(k+8) > 0$，更不易算錯。",
        "en": "Factoring $(k+2)^2 - 6^2 > 0$ directly as difference of squares gives $(k-4)(k+8) > 0$ immediately."
       }
      ],
      "tip": {
       "zh": "「兩個相異交點」表示消去 $y$ 後的二次方程有兩個相異實根，故要解 $\\Delta>0$。",
       "en": "Two distinct intersections mean two distinct real roots after eliminating $y$, so solve $\\Delta>0$."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "k^2 + 4k - 32",
        "k^2 - 4k - 32",
        "k^2 + 4k - 28",
        "k^2 - 32"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "-8 < k < 4",
        "k < -4 \\text{ or } k > 8",
        "k < -8 \\text{ or } k > 4",
        "k \\le -8 \\text{ or } k \\ge 4"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "p1s1-q14",
     "type": "long",
     "topic": "p1s1",
     "unit": 17,
     "subtopic": "conditional-and-compound-probability",
     "difficulty": 4,
     "code": "P1S1-Q14",
     "source": "上學期考試模擬卷一（卷一長題）· 第 14 題",
     "stem": {
      "text": "Bag $X$ contains $4$ red balls and $6$ white balls. Bag $Y$ contains $5$ red balls and $3$ white balls.",
      "en": "Bag $X$ contains $4$ red balls and $6$ white balls. Bag $Y$ contains $5$ red balls and $3$ white balls.",
      "zh": "甲袋內有 $4$ 個紅球及 $6$ 個白球。乙袋內有 $5$ 個紅球及 $3$ 個白球。"
     },
     "parts": [
      {
       "label": "(a)(i)",
       "marks": 2,
       "text": "Two balls are randomly drawn simultaneously from Bag $X$. Find the probability that both balls drawn are red.",
       "en": "Two balls are randomly drawn simultaneously from Bag $X$. Find the probability that both balls drawn are red.",
       "zh": "從甲袋中隨機同時抽出 $2$ 個球。求抽出的兩個球都是紅球的概率。"
      },
      {
       "label": "(a)(ii)",
       "marks": 2,
       "text": "Find the probability that the two balls drawn from Bag $X$ are of different colours.",
       "en": "Find the probability that the two balls drawn from Bag $X$ are of different colours.",
       "zh": "求從甲袋中抽出的兩個球顏色不相同的概率。"
      },
      {
       "label": "(b)(i)",
       "marks": 3,
       "text": "Now, starting with the original bags, one ball is randomly drawn from Bag $X$ and put into Bag $Y$. Then one ball is randomly drawn from Bag $Y$. Find the probability that the ball drawn from Bag $Y$ is red.",
       "en": "Now, starting with the original bags, one ball is randomly drawn from Bag $X$ and put into Bag $Y$. Then one ball is randomly drawn from Bag $Y$. Find the probability that the ball drawn from Bag $Y$ is red.",
       "zh": "現恢復兩袋原來的球數，從甲袋隨機抽出 $1$ 個球並放入乙袋，然後從乙袋隨機抽出 $1$ 個球。求從乙袋抽出的球是紅球的概率。"
      },
      {
       "label": "(b)(ii)",
       "marks": 4,
       "text": "Given that the ball drawn from Bag $Y$ in (b)(i) is red, find the probability that the ball transferred from Bag $X$ was red.",
       "en": "Given that the ball drawn from Bag $Y$ in (b)(i) is red, find the probability that the ball transferred from Bag $X$ was red.",
       "zh": "已知在 (b)(i) 中從乙袋抽出的球是紅球，求由甲袋轉移至乙袋的球是紅球的概率。"
      }
     ],
     "marks": 11,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a)(i) 找出所有可能",
         "en": "Step 1 · (a)(i) Count all outcomes"
        },
        "math": "C^{10}_2=\\frac{10\\times 9}{2}=45",
        "zh": "甲袋有十個球。同時抽兩個，交換次序仍是同一對，所以用組合。",
        "en": "Bag $X$ has ten balls. A simultaneous pair has no order, so use combinations.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a)(i) 點算符合條件的情況",
         "en": "Step 2 · (a)(i) Count favourable outcomes"
        },
        "math": "C^4_2=\\frac{4\\times 3}{2}=6",
        "zh": "若兩個都要紅色，只可以從四個紅球中選兩個。",
        "en": "For two reds, choose both from the four red balls.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a)(i) 計算概率",
         "en": "Step 3 · (a)(i) Find the probability"
        },
        "math": "P=\\frac{6}{45}=\\frac{2}{15}",
        "zh": "分子是紅球配對數，分母是所有配對數。",
        "en": "Put the red pairs over all possible pairs.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 4 步 · (a)(ii) 點算符合條件的情況",
         "en": "Step 4 · (a)(ii) Count favourable outcomes"
        },
        "math": "C^4_1 C^6_1=4\\times 6=24",
        "zh": "不同色只能一紅一白。每個紅球可配六個白球，毋須再算次序。",
        "en": "Different colours require one of each. Each red pairs with six whites. No order factor is needed.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (a)(ii) 計算概率",
         "en": "Step 5 · (a)(ii) Find the probability"
        },
        "math": "P=\\frac{24}{45}=\\frac{8}{15}",
        "zh": "仍是同時選兩球，沿用剛才四十五對作分母。",
        "en": "It is still a simultaneous draw. Use the same forty-five pairs below.",
        "marking": "(1M+1A)"
       },
       {
        "title": {
         "zh": "第 6 步 · (b)(i) 分開情況",
         "en": "Step 6 · (b)(i) List the cases"
        },
        "math": "P(R_X)=4/10,\\quad P(W_X)=6/10",
        "zh": "恢復原來球數。用 $R_X$ 和 $W_X$ 分別表示轉移紅球和白球，先分兩條路徑。",
        "en": "Restore the original contents. Split into transferring red $R_X$ and transferring white $W_X$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 7 步 · (b)(i) 轉入紅球後抽到紅球",
         "en": "Step 7 · (b)(i) Draw red after transferring red"
        },
        "math": "P(R_X\\cap R_Y)=\\frac{4}{10}\\times \\frac{6}{9}\n=\\frac{24}{90}",
        "zh": "用 $R_Y$ 表示乙袋抽到紅球。若轉入紅球，乙袋九球中有六紅，沿路徑相乘。",
        "en": "Let $R_Y$ mean drawing red from bag $Y$. Transferring red gives six reds in nine. Multiply along this path.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (b)(i) 轉入白球後抽到紅球",
         "en": "Step 8 · (b)(i) Draw red after transferring white"
        },
        "math": "P(W_X\\cap R_Y)=\\frac{6}{10}\\times \\frac{5}{9}\n=\\frac{30}{90}",
        "zh": "若轉入白球，乙袋仍有九球，但紅球只有原來的五個。",
        "en": "Transferring white also gives nine balls in $Y$, but only the original five are red.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 9 步 · (b)(i) 求和",
         "en": "Step 9 · (b)(i) Add the terms"
        },
        "math": "P(R_Y)=\\frac{24+30}{90}=\\frac{3}{5}",
        "zh": "兩條路徑互斥，卻都能在乙袋抽到紅球，所以相加。",
        "en": "Both paths lead to red from $Y$. Add them because they cannot happen together.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 10 步 · (b)(ii) 條件概率的分母",
         "en": "Step 10 · (b)(ii) Identify the denominator"
        },
        "math": "P(R_Y)=54/90",
        "zh": "「已知乙袋抽到紅球」縮小了範圍。只保留剛才兩條以紅球結束的路徑。",
        "en": "Given red from $Y$, restrict attention to the two paths that end in red.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 11 步 · (b)(ii) 條件概率的分子",
         "en": "Step 11 · (b)(ii) Identify the numerator"
        },
        "math": "P(R_X\\cap R_Y)=24/90",
        "zh": "在這兩條路徑中，只有第一條同時符合轉移紅球的要求。",
        "en": "Of those two paths, only the first also starts by transferring red.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 12 步 · (b)(ii) 計算概率",
         "en": "Step 12 · (b)(ii) Find the probability"
        },
        "math": "P(R_X\\mid R_Y)=\\frac{24/90}{54/90}\n=\\frac{24}{54}=\\frac{4}{9}",
        "zh": "用同時符合兩件事的概率除以已知事件的概率，約去共同分母。",
        "en": "Divide the probability of both events by that of the given event. Cancel the common denominator.",
        "marking": "(3M+1A)"
       }
      ],
      "traps": [
       {
        "label": "(b)(i) 忘記乙袋總球數由 8 變成 9",
        "labelEn": "Keeping Bag Y denominator at 8",
        "zh": "放入 $1$ 個球後乙袋總共有 $8 + 1 = 9$ 個球，且若放入紅球，紅球數亦由 $5$ 增至 $6$。",
        "en": "After transferring $1$ ball, Bag $Y$ has $8+1=9$ balls (and $6$ red balls if red was transferred)."
       },
       {
        "label": "(b)(ii) 忘記除以總概率只寫出聯合概率 4/15",
        "labelEn": "Giving joint probability 4/15 instead of conditional 4/9",
        "zh": "題目寫「Given that（已知）乙袋抽出紅球」，分母必須是 (b)(i) 的 $\\frac{3}{5}$，不是 $1$。",
        "en": "'Given that' makes $P(R_Y) = \\frac{3}{5}$ the new denominator, giving $\\frac{4/15}{3/5} = \\frac{4}{9}$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "快速驗算",
         "en": "Quick check"
        },
        "zh": "在已知乙袋抽紅球的情況下，轉移白球的概率是 $30/54=5/9$。核對 $4/9+5/9=1$。",
        "en": "Given red from Y, a white transfer has probability $30/54=5/9$. Check $4/9+5/9=1$."
       }
      ],
      "tip": {
       "zh": "見到「已知」，先圈出符合條件的所有分枝，再用目標分枝的概率除以它們的概率總和。",
       "en": "For “given that”, keep all paths satisfying the condition and divide the target path probability by their total probability."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)(i)",
       "options": [
        "\\frac{2}{15}",
        "\\frac{4}{25}",
        "\\frac{1}{3}",
        "\\frac{1}{15}"
       ],
       "answer": "A"
      },
      {
       "part": "(a)(ii)",
       "options": [
        "\\frac{7}{15}",
        "\\frac{8}{15}",
        "\\frac{12}{25}",
        "\\frac{2}{5}"
       ],
       "answer": "B"
      },
      {
       "part": "(b)(i)",
       "options": [
        "\\frac{5}{8}",
        "\\frac{11}{18}",
        "\\frac{3}{5}",
        "\\frac{5}{9}"
       ],
       "answer": "C"
      },
      {
       "part": "(b)(ii)",
       "options": [
        "\\frac{4}{15}",
        "\\frac{5}{9}",
        "\\frac{2}{5}",
        "\\frac{4}{9}"
       ],
       "answer": "D"
      }
     ]
    },
    {
     "id": "p1s1-q15",
     "type": "long",
     "topic": "p1s1",
     "unit": 13,
     "subtopic": "circles-and-tangents-proof",
     "difficulty": 5,
     "code": "P1S1-Q15",
     "source": "上學期考試模擬卷一（卷一長題）· 第 15 題",
     "stem": {
      "text": "In the figure, $O$ is the centre of the circle $ABC$. $PA$ is the tangent to the circle at $A$, and $PBC$ is a straight line. $M$ is the mid-point of $BC$.",
      "en": "In the figure, $O$ is the centre of the circle $ABC$. $PA$ is the tangent to the circle at $A$, and $PBC$ is a straight line. $M$ is the mid-point of $BC$.",
      "zh": "圖中，$O$ 是圓 $ABC$ 的圓心。$PA$ 是該圓於 $A$ 的切線，且 $PBC$ 是一條直線。$M$ 是 $BC$ 的中點。"
     },
     "parts": [
      {
       "label": "(a)",
       "marks": 3,
       "text": "Show that $\\triangle PAB \\sim \\triangle PCA$.",
       "en": "Show that $\\triangle PAB \\sim \\triangle PCA$.",
       "zh": "證明 $\\triangle PAB \\sim \\triangle PCA$。"
      },
      {
       "label": "(b)",
       "marks": 3,
       "text": "Show that $O, A, P$ and $M$ are concyclic.",
       "en": "Show that $O, A, P$ and $M$ are concyclic.",
       "zh": "證明 $O$、$A$、$P$ 及 $M$ 共圓。"
      },
      {
       "label": "(c)",
       "marks": 6,
       "text": "If $PB = 8\\text{ cm}$, $BC = 24\\text{ cm}$ and $OM = 5\\text{ cm}$, find (i) $PA$, (ii) the area of the quadrilateral $OAPM$.",
       "en": "If $PB = 8\\text{ cm}$, $BC = 24\\text{ cm}$ and $OM = 5\\text{ cm}$, find (i) $PA$, (ii) the area of the quadrilateral $OAPM$.",
       "zh": "若 $PB = 8\\text{ cm}$、$BC = 24\\text{ cm}$ 及 $OM = 5\\text{ cm}$，求 (i) $PA$，(ii) 四邊形 $OAPM$ 的面積。"
      }
     ],
     "marks": 12,
     "review": null,
     "solution": {
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 用交錯弓形圓周角",
         "en": "Step 1 · (a) Use the alternate segment theorem"
        },
        "math": "\\angle PAB=\\angle PCA",
        "zh": "$PA$ 是切線，$AB$ 是弦。由交錯弓形圓周角定理，$\\angle PAB=\\angle BCA$。因 $P,B,C$ 共線，$\\angle BCA$ 也就是 $\\angle PCA$。",
        "en": "Use tangent $PA$ and chord $AB$. The alternate segment theorem gives $\\angle PAB=\\angle BCA$. Since $P,B,C$ are collinear, $\\angle BCA$ is also $\\angle PCA$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 對照同一段弧",
         "en": "Step 2 · (a) Identify the common arc"
        },
        "math": "\\angle APB=\\angle CPA",
        "zh": "從 $P$ 望向 $B$ 和 $C$ 是同一方向，所以兩個三角形共用 $P$ 處的角。",
        "en": "Rays $PB$ and $PC$ point in the same direction. The triangles share the angle at $P$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 3 步 · (a) 證明三角形相似",
         "en": "Step 3 · (a) Show the triangles are similar"
        },
        "math": "\\triangle PAB\\sim \\triangle PCA",
        "zh": "兩對角相等，符合 AA。寫次序時，先配對 $P$ 和 $P$，再配對 $A$ 和 $C$。",
        "en": "Two matching pairs of angles give AA similarity. Match $P$ with $P$ and $A$ with $C$ when ordering the vertices.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 找切點的直角",
         "en": "Step 4 · (b) Find the right angle at contact"
        },
        "math": "\\angle OAP=90^\\circ",
        "zh": "找出切點 $A$。切線垂直於經過切點的半徑，所以這裏是直角。",
        "en": "Locate the point of contact $A$. The tangent is perpendicular to the radius through it.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 5 步 · (b) 找弦的中點",
         "en": "Step 5 · (b) Find the chord midpoint"
        },
        "math": "OM\\perp BC,\\quad \\angle OMP=90^\\circ",
        "zh": "$M$ 是弦 $BC$ 的中點，圓心至弦中點的連線垂直於弦。$P$ 也在這直線上。",
        "en": "The line from the centre to the midpoint $M$ of chord $BC$ is perpendicular to the chord. Point $P$ lies on line $BC$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 6 步 · (b) 證明四點共圓",
         "en": "Step 6 · (b) Prove the points are concyclic"
        },
        "math": "\\angle OAP+\\angle OMP=90^\\circ+90^\\circ=180^\\circ",
        "zh": "四邊形 $OAPM$ 的一對對角互補，由逆定理，$O,A,P,M$ 四點共圓。",
        "en": "One pair of opposite angles in $OAPM$ is supplementary. By the converse, $O,A,P,M$ are concyclic.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 7 步 · (c)(i) 加起兩段長度",
         "en": "Step 7 · (c)(i) Add the two lengths"
        },
        "math": "PC=PB+BC=8+24=32\\text{ cm}",
        "zh": "$B$ 在 $P$ 和 $C$ 之間，求整條割線段要把兩段相加。",
        "en": "Point $B$ lies between $P$ and $C$. Add both parts for the full secant segment.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 8 步 · (c)(i) 配對對應邊",
         "en": "Step 8 · (c)(i) Match corresponding sides"
        },
        "math": "\\frac{PA}{PC}=\\frac{PB}{PA}",
        "zh": "依第一部分的相似次序，$PA$ 對應 $PC$，$PB$ 對應 $PA$，兩個比都用小除以大。",
        "en": "Follow the similarity order in part (a). Match $PA$ with $PC$ and $PB$ with $PA$. Divide small by large both times.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 9 步 · (c)(i) 計算乘積",
         "en": "Step 9 · (c)(i) Multiply"
        },
        "math": "PA^2=PB\\times PC=8\\times 32=256",
        "zh": "交叉相乘，左邊是兩個 $PA$ 相乘，所以出現平方。",
        "en": "Cross multiply. The two copies of $PA$ multiply to give a square.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 10 步 · (c)(i) 開平方",
         "en": "Step 10 · (c)(i) Take square roots"
        },
        "math": "PA=\\sqrt{256}=16\\text{ cm}",
        "zh": "邊長是正數，取正平方根。",
        "en": "Use the positive square root for a length.",
        "marking": "(2M+1A)"
       },
       {
        "title": {
         "zh": "第 11 步 · (c)(ii) 找弦的中點",
         "en": "Step 11 · (c)(ii) Find the chord midpoint"
        },
        "math": "BM=24\\div 2=12\\text{ cm}",
        "zh": "$M$ 是弦中點，所以直角三角形只用一半弦長。",
        "en": "Point $M$ is the midpoint. Use half the chord in the right triangle.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 12 步 · (c)(ii) 寫出畢氏定理",
         "en": "Step 12 · (c)(ii) Apply Pythagoras"
        },
        "math": "OB=\\sqrt{5^2+12^2}=13\\text{ cm}\nOA=OB=13\\text{ cm}",
        "zh": "連接 $OB$，由畢氏定理求斜邊 $OB$。同圓半徑相等，所以也求得 $OA$。",
        "en": "Join $OB$. Pythagoras gives the hypotenuse $OB$. Radius $OA$ has the same length.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 13 步 · (c)(ii) 加起兩段長度",
         "en": "Step 13 · (c)(ii) Add the two lengths"
        },
        "math": "PM=PB+BM=8+12=20\\text{ cm}",
        "zh": "由 $P$ 到 $M$ 先經過 $B$，所以用加法。",
        "en": "The path from $P$ to $M$ passes through $B$. Add the two lengths.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 14 步 · (c)(ii) 求 $\\triangle OAP$ 的面積",
         "en": "Step 14 · (c)(ii) Find the area of $\\triangle OAP$"
        },
        "math": "[OAP]=\\frac12\\times 13\\times 16=104\\text{ cm}^2",
        "zh": "沿 $OP$ 分開四邊形。先看 $A$ 處的直角，以 $OA$ 和 $AP$ 為底和高。",
        "en": "Split the quadrilateral along $OP$. The right angle at $A$ lets us use $OA$ and $AP$ as base and height.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 15 步 · (c)(ii) 求 $\\triangle OMP$ 的面積",
         "en": "Step 15 · (c)(ii) Find the area of $\\triangle OMP$"
        },
        "math": "[OMP]=\\frac12\\times 5\\times 20=50\\text{ cm}^2",
        "zh": "另一個直角在 $M$，這次用互相垂直的 $OM$ 和 $MP$。",
        "en": "The other right angle is at $M$. Use perpendicular sides $OM$ and $MP$.",
        "marking": ""
       },
       {
        "title": {
         "zh": "第 16 步 · (c)(ii) 求和",
         "en": "Step 16 · (c)(ii) Add the terms"
        },
        "math": "[OAPM]=104+50=154\\text{ cm}^2",
        "zh": "兩個三角形剛好拼成整個四邊形，面積相加。",
        "en": "The two triangles fill the quadrilateral without overlap. Add their areas.",
        "marking": "(2M+1A)"
       }
      ],
      "traps": [
       {
        "label": "忘記把 PB 與 BC 相加求 PC",
        "labelEn": "Using BC = 24 instead of PC = 32",
        "zh": "切割線關係是 $PA^2 = PB \\cdot PC$，其中 $PC = PB + BC = 8 + 24 = 32\\text{ cm}$。",
        "en": "Notice $PC = PB + BC = 8 + 24 = 32\\text{ cm}$, not $24\\text{ cm}$."
       },
       {
        "label": "求面積時誤當 OAPM 為矩形",
        "labelEn": "Treating OAPM as a rectangle or trapezium",
        "zh": "$OAPM$ 只有一對對角為 $90^\\circ$，並非矩形，必須拆成直角 $\\triangle OAP$ 與直角 $\\triangle OMP$ 相加。",
        "en": "$OAPM$ only has two opposite right angles; split it into right triangles $\\triangle OAP$ and $\\triangle OMP$."
       }
      ],
      "alt": [
       {
        "name": {
         "zh": "用斜邊 OP 平方雙重驗算 (c)(i) 與 (c)(ii)",
         "en": "Verify with OP² in both right triangles"
        },
        "zh": "於 $\\triangle OAP$ 得 $OP^2 = 13^2 + 16^2 = 169 + 256 = 425$；於 $\\triangle OMP$ 得 $OP^2 = 5^2 + 20^2 = 25 + 400 = 425$，兩條直角三角形斜邊完全一致！",
        "en": "Check $OP^2$ in both right triangles: $13^2 + 16^2 = 425$ and $5^2 + 20^2 = 425$, confirming every length."
       }
      ],
      "tip": {
       "zh": "切線與割線交於圓外時，先標出共用角，再用交錯弓形圓周角找第二對等角證相似。",
       "en": "When a tangent meets a secant outside a circle, mark the common angle and use the alternate segment theorem for the second equal pair needed for similarity."
      },
      "anim": {
       "points": {
        "O": {
         "centre": true
        },
        "A": {
         "at": 142.015174
        },
        "B": {
         "at": 201.504937
        },
        "C": {
         "at": 336.265207
        },
        "M": {
         "at": 268.885072,
         "r": 0.384615
        },
        "P": {
         "at": 192.921315,
         "r": 1.58581
        }
       },
       "segments": [
        [
         "P",
         "C"
        ],
        [
         "P",
         "A"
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
         "O",
         "A"
        ],
        [
         "O",
         "M"
        ]
       ],
       "intro": {
        "zh": "$PA$ 切圓 $ABC$ 於 $A$，$PBC$ 為割線且 $M$ 為 $BC$ 中點。依序證明 $\\triangle PAB \\sim \\triangle PCA$、$O, A, P, M$ 共圓，並求 $PA$ 與四邊形 $OAPM$ 面積。",
        "en": "$PA$ touches circle $ABC$ at $A$, $PBC$ is a secant and $M$ bisects $BC$. Prove similarity, concyclicity of $O, A, P, M$, then find $PA$ and Area($OAPM$)."
       },
       "givens": {
        "ticks": [
         [
          "B",
          "M",
          1
         ],
         [
          "M",
          "C",
          1
         ]
        ]
       },
       "goal": [
        [
         "A",
         "O",
         "P",
         "?",
         "goal",
         20
        ]
       ],
       "steps": [
        {
         "ref": "(angle in the alternate segment)",
         "arcs": [
          [
           "A",
           "P",
           "B",
           "α",
           "accent",
           24
          ],
          [
           "C",
           "P",
           "A",
           "α",
           "accent",
           26
          ]
         ],
         "zh": "$PA$ 是切線，$AB$ 是弦。由交錯弓形圓周角定理，$\\angle PAB=\\angle BCA$。因 $P,B,C$ 共線，$\\angle BCA$ 也就是 $\\angle PCA$。",
         "en": "Use tangent $PA$ and chord $AB$. The alternate segment theorem gives $\\angle PAB=\\angle BCA$. Since $P,B,C$ are collinear, $\\angle BCA$ is also $\\angle PCA$.",
         "mathLines": [
          "\\angle PAB=\\angle PCA"
         ]
        },
        {
         "rays": [
          [
           "P",
           "A",
           "accent"
          ],
          [
           "P",
           "B",
           "accent"
          ]
         ],
         "zh": "從 $P$ 望向 $B$ 和 $C$ 是同一方向，所以兩個三角形共用 $P$ 處的角。",
         "en": "Rays $PB$ and $PC$ point in the same direction. The triangles share the angle at $P$.",
         "mathLines": [
          "\\angle APB=\\angle CPA"
         ]
        },
        {
         "ref": "(AA)",
         "polygons": [
          [
           "P",
           "A",
           "B"
          ],
          [
           "P",
           "C",
           "A"
          ]
         ],
         "zh": "兩對角相等，符合 AA。寫次序時，先配對 $P$ 和 $P$，再配對 $A$ 和 $C$。",
         "en": "Two matching pairs of angles give AA similarity. Match $P$ with $P$ and $A$ with $C$ when ordering the vertices.",
         "mathLines": [
          "\\triangle PAB\\sim \\triangle PCA"
         ]
        },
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
         "arcs": [
          [
           "M",
           "O",
           "P",
           "90°",
           "claim",
           16
          ]
         ],
         "zh": "$M$ 是弦 $BC$ 的中點，圓心至弦中點的連線垂直於弦。$P$ 也在這直線上。",
         "en": "The line from the centre to the midpoint $M$ of chord $BC$ is perpendicular to the chord. Point $P$ lies on line $BC$.",
         "mathLines": [
          "OM\\perp BC,\\quad \\angle OMP=90^\\circ"
         ]
        },
        {
         "polygons": [
          [
           "O",
           "A",
           "P",
           "M"
          ]
         ],
         "zh": "四邊形 $OAPM$ 的一對對角互補，由逆定理，$O,A,P,M$ 四點共圓。",
         "en": "One pair of opposite angles in $OAPM$ is supplementary. By the converse, $O,A,P,M$ are concyclic.",
         "mathLines": [
          "\\angle OAP+\\angle OMP=90^\\circ+90^\\circ=180^\\circ"
         ]
        },
        {
         "rays": [
          [
           "P",
           "C",
           "accent"
          ]
         ],
         "zh": "$B$ 在 $P$ 和 $C$ 之間，求整條割線段要把兩段相加。",
         "en": "Point $B$ lies between $P$ and $C$. Add both parts for the full secant segment.",
         "mathLines": [
          "PC=PB+BC=8+24=32\\text{ cm}"
         ]
        },
        {
         "polygons": [
          [
           "P",
           "A",
           "B"
          ],
          [
           "P",
           "C",
           "A"
          ]
         ],
         "zh": "依第一部分的相似次序，$PA$ 對應 $PC$，$PB$ 對應 $PA$，兩個比都用小除以大。",
         "en": "Follow the similarity order in part (a). Match $PA$ with $PC$ and $PB$ with $PA$. Divide small by large both times.",
         "mathLines": [
          "\\frac{PA}{PC}=\\frac{PB}{PA}"
         ]
        },
        {
         "rays": [
          [
           "P",
           "A",
           "accent"
          ],
          [
           "P",
           "C",
           "accent"
          ]
         ],
         "zh": "交叉相乘，左邊是兩個 $PA$ 相乘，所以出現平方。",
         "en": "Cross multiply. The two copies of $PA$ multiply to give a square.",
         "mathLines": [
          "PA^2=PB\\times PC=8\\times 32=256"
         ]
        },
        {
         "segmentLabels": [
          {
           "between": [
            "P",
            "A"
           ],
           "text": "16 cm",
           "dx": -13.8,
           "dy": -8.3
          }
         ],
         "zh": "邊長是正數，取正平方根。",
         "en": "Use the positive square root for a length.",
         "mathLines": [
          "PA=\\sqrt{256}=16\\text{ cm}"
         ]
        },
        {
         "rays": [
          [
           "B",
           "M",
           "accent"
          ],
          [
           "M",
           "C",
           "accent"
          ]
         ],
         "zh": "$M$ 是弦中點，所以直角三角形只用一半弦長。",
         "en": "Point $M$ is the midpoint. Use half the chord in the right triangle.",
         "mathLines": [
          "BM=24\\div 2=12\\text{ cm}"
         ]
        },
        {
         "ref": "(Pythagoras)",
         "lines": [
          [
           "O",
           "B",
           "radii"
          ]
         ],
         "polygons": [
          [
           "O",
           "B",
           "M"
          ]
         ],
         "zh": "連接 $OB$，由畢氏定理求斜邊 $OB$。同圓半徑相等，所以也求得 $OA$。",
         "en": "Join $OB$. Pythagoras gives the hypotenuse $OB$. Radius $OA$ has the same length.",
         "mathLines": [
          "OB=\\sqrt{5^2+12^2}=13\\text{ cm}",
          "OA=OB=13\\text{ cm}"
         ]
        },
        {
         "rays": [
          [
           "P",
           "M",
           "accent"
          ]
         ],
         "zh": "由 $P$ 到 $M$ 先經過 $B$，所以用加法。",
         "en": "The path from $P$ to $M$ passes through $B$. Add the two lengths.",
         "mathLines": [
          "PM=PB+BM=8+12=20\\text{ cm}"
         ]
        },
        {
         "lines": [
          [
           "O",
           "P",
           "aux"
          ]
         ],
         "polygons": [
          [
           "O",
           "A",
           "P"
          ]
         ],
         "zh": "沿 $OP$ 分開四邊形。先看 $A$ 處的直角，以 $OA$ 和 $AP$ 為底和高。",
         "en": "Split the quadrilateral along $OP$. The right angle at $A$ lets us use $OA$ and $AP$ as base and height.",
         "mathLines": [
          "[OAP]=\\frac12\\times 13\\times 16=104\\text{ cm}^2"
         ]
        },
        {
         "polygons": [
          [
           "O",
           "M",
           "P"
          ]
         ],
         "zh": "另一個直角在 $M$，這次用互相垂直的 $OM$ 和 $MP$。",
         "en": "The other right angle is at $M$. Use perpendicular sides $OM$ and $MP$.",
         "mathLines": [
          "[OMP]=\\frac12\\times 5\\times 20=50\\text{ cm}^2"
         ]
        },
        {
         "polygons": [
          [
           "O",
           "A",
           "P",
           "M"
          ]
         ],
         "final": true,
         "answer": "(c)(i) PA = 16 cm   (ii) Area = 154 cm²",
         "zh": "兩個三角形剛好拼成整個四邊形，面積相加。",
         "en": "The two triangles fill the quadrilateral without overlap. Add their areas.",
         "mathLines": [
          "[OAPM]=104+50=154\\text{ cm}^2"
         ]
        }
       ],
       "cx": 246.01,
       "cy": 204.0,
       "r": 131.99,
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
        "\\begin{gathered}\\angle APB=\\angle CPA\\\\\\angle PAB=\\angle PCA\\end{gathered}",
        "\\begin{gathered}\\angle APB=\\angle CPA\\\\\\angle PAB=\\angle PAC\\end{gathered}",
        "\\begin{gathered}\\angle APB=\\angle CPA\\\\\\angle PBA=\\angle PCA\\end{gathered}",
        "\\begin{gathered}\\angle APB=\\angle CPA\\\\\\angle PAB=\\angle APC\\end{gathered}"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "\\angle OAP=\\angle OMP=90^\\circ",
        "\\angle OAP=\\angle OPM=90^\\circ",
        "\\angle AOP=\\angle OMP=90^\\circ",
        "\\angle AOP=\\angle OPM=90^\\circ"
       ],
       "answer": "A"
      },
      {
       "part": "(c)",
       "options": [
        "PA = 16\\text{ cm},\\; \\text{Area} = 154\\text{ cm}^2",
        "PA = 8\\sqrt{3}\\text{ cm},\\; \\text{Area} = 154\\text{ cm}^2",
        "PA = 16\\text{ cm},\\; \\text{Area} = 104\\text{ cm}^2",
        "PA = 12\\text{ cm},\\; \\text{Area} = 128\\text{ cm}^2"
       ],
       "answer": "A"
      }
     ],
     "figures": [
      {
       "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\"><circle cx=\"152.0\" cy=\"116.0\" r=\"58.5\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.6\"/><line x1=\"62.0\" y1=\"138.5\" x2=\"206.0\" y2=\"138.5\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"62.0\" y1=\"138.5\" x2=\"105.2\" y2=\"80.9\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"105.2\" y1=\"80.9\" x2=\"98.0\" y2=\"138.5\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"105.2\" y1=\"80.9\" x2=\"206.0\" y2=\"138.5\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"152.0\" y1=\"116.0\" x2=\"105.2\" y2=\"80.9\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"152.0\" y1=\"116.0\" x2=\"152.0\" y2=\"138.5\" stroke=\"#221f1c\" stroke-width=\"1.35\"/><line x1=\"125.0\" y1=\"134.0\" x2=\"125.0\" y2=\"143.0\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><line x1=\"179.0\" y1=\"134.0\" x2=\"179.0\" y2=\"143.0\" stroke=\"#221f1c\" stroke-width=\"1.3\"/><circle cx=\"152.0\" cy=\"116.0\" r=\"2.4\" fill=\"#221f1c\"/><text x=\"163.0\" y=\"110.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">O</text><circle cx=\"105.2\" cy=\"80.9\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"94.2\" y=\"71.9\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">A</text><circle cx=\"98.0\" cy=\"138.5\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"88.0\" y=\"152.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">B</text><circle cx=\"206.0\" cy=\"138.5\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"217.0\" y=\"150.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">C</text><circle cx=\"152.0\" cy=\"138.5\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"152.0\" y=\"152.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">M</text><circle cx=\"62.0\" cy=\"138.5\" r=\"2.2\" fill=\"#221f1c\"/><text x=\"50.0\" y=\"142.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#221f1c\" font-weight=\"600\" font-style=\"italic\">P</text></svg>",
       "before": true,
       "step": 1,
       "caption": {
        "zh": "圓 $ABC$、切線 $PA$ 與割線 $PBC$ 示意圖。",
        "en": "Diagram of circle $ABC$ with tangent $PA$, secant $PBC$, and mid-point $M$."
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
