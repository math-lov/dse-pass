// 自動生成，請勿手改（來源：data/learn/；重新生成：python tools/make_learn_data.py）
window.LEARN_TOPIC_WS05 = {
 "id": "ws05",
 "stage": 1,
 "unit": 1,
 "subtopic": "quadratic-equations",
 "source": "EPH DSE Pass · Worksheet 5",
 "name": {
  "zh": "一元二次方程",
  "en": "Quadratic equations in one unknown"
 },
 "intro": {
  "zh": "由零因式法、平方開根及求根公式開始，學會以判別式判斷根的性質，再用根之和與積處理參數及文字應用。",
  "en": "Start with zero products, square roots and the quadratic formula, then use discriminants, root sums and products to handle parameters and word problems."
 },
 "cmdHints": [
  {
   "zh": "解二次方程：整理成零，求全部可能的根，再代回原式。",
   "en": "Solve the quadratic equation"
  },
  {
   "zh": "兩相等實根：用判別式等於零；二次項係數仍須不等於零。",
   "en": "two equal real roots"
  },
  {
   "zh": "兩相異實根：用判別式嚴格大於零，不包括重根。",
   "en": "two distinct real roots"
  },
  {
   "zh": "沒有實根：判別式小於零，最後檢查不等號方向。",
   "en": "has no real roots"
  },
  {
   "zh": "某數是根：把該數代入原方程便成立，可整塊代入。",
   "en": "is a root of"
  },
  {
   "zh": "以指定字母表示：消去中間的根，只留下題目要求的字母。",
   "en": "express ... in terms of ..."
  }
 ],
 "lessons": [
  {
   "id": "ws05-1",
   "title": {
    "zh": "解方程與幾何列式",
    "en": "Solving equations and geometry models"
   },
   "cards": [
    {
     "id": "ws05-c1",
     "topic": "ws05",
     "title": {
      "zh": "先整理成零，再用零因式法",
      "en": "Set the equation to zero before factoring"
     },
     "goal": {
      "zh": "二次方程的平方項係數不能為零。",
      "en": "A quadratic has a nonzero squared-term coefficient."
     },
     "body": {
      "zh": "二次方程的平方項係數不能為零。先把所有項移到同一邊、合併同類項，再把乘積等於零轉成各因式等於零。{{math:0}}",
      "en": "A quadratic has a nonzero squared-term coefficient. Move all terms to one side and combine like terms before setting each factor of a zero product equal to zero.{{math:0}}"
     },
     "math": [
      "ax^2+bx+c=0\\quad(a\\ne0)\n(x-2)(x+3)=0\nx=2\\ \\text{or}\\ x=-3"
     ],
     "warn": {
      "zh": "只有乘積等於零，才可令各因式等於零；右邊仍是非零數時，不能直接拆開。",
      "en": "The zero-product rule requires zero on the other side. Do not split a product equal to a nonzero number."
     },
     "recall": {
      "prompt": {
       "zh": "解方程 $(x-2)(x+3)=0$。",
       "en": "Solve $(x-2)(x+3)=0$."
      },
      "options": [
       {
        "math": "x=2"
       },
       {
        "math": "x=2\\ \\text{or}\\ x=-3"
       },
       {
        "math": "x=-3"
       }
      ],
      "answer": 1,
      "explanation": {
       "zh": "依本卡方法處理並核對原條件，得到 $x=2\\ \\text{or}\\ x=-3$。注意保留全部可能解及正確端點。",
       "en": "Apply this card method and check the original conditions to get $x=2\\ \\text{or}\\ x=-3$. Retain all possible solutions and the correct endpoints."
      }
     },
     "vocab": [
      {
       "zh": "零乘積性質",
       "en": "zero-product property"
      }
     ],
     "translate": {
      "caption": {
       "zh": "把標準式與因式對應",
       "en": "Match standard form to factors"
      },
      "rows": [
       {
        "clue": {
         "zh": "先移成右邊等於零",
         "en": "Move to a zero right-hand side"
        },
        "math": "x(x-8)-x=0"
       },
       {
        "clue": {
         "zh": "抽出共同因式",
         "en": "Factor out the common factor"
        },
        "math": "x(x-9)=0"
       },
       {
        "clue": {
         "zh": "每個因式各自等於零",
         "en": "Set each factor equal to zero"
        },
        "math": "x=0\\ \\text{or}\\ x=9"
       }
      ]
     }
    },
    {
     "id": "ws05-c2",
     "topic": "ws05",
     "title": {
      "zh": "保留可能為零的因式",
      "en": "Keep factors that may be zero"
     },
     "goal": {
      "zh": "方程兩邊都有同一個含未知數因式時，直接約去會漏掉令該因式為零的解。",
      "en": "Cancelling a shared factor containing the unknown can lose the value that makes it zero."
     },
     "body": {
      "zh": "方程兩邊都有同一個含未知數因式時，直接約去會漏掉令該因式為零的解。改為全部移到左邊，再抽出共同因式。{{math:0}}",
      "en": "Cancelling a shared factor containing the unknown can lose the value that makes it zero. Move everything to the left and factor out the common factor instead.{{math:0}}"
     },
     "math": [
      "x(x-8)=x\nx(x-9)=0\nx=0\\ \\text{or}\\ x=9"
     ],
     "warn": {
      "zh": "兩邊除以未知數只適用於它不等於零的情況；若要這樣做，必須另外處理等於零的情況。",
      "en": "Division by the unknown assumes it is nonzero. If you divide, the zero case must be handled separately."
     },
     "recall": {
      "prompt": {
       "zh": "解方程 $x(x-8)=x$，完整解集是？",
       "en": "What is the complete solution set of $x(x-8)=x$?"
      },
      "options": [
       {
        "math": "x=9"
       },
       {
        "math": "x=0\\ \\text{or}\\ x=8"
       },
       {
        "math": "x=0\\ \\text{or}\\ x=9"
       }
      ],
      "answer": 2,
      "explanation": {
       "zh": "依本卡方法處理並核對原條件，得到 $x=0\\ \\text{or}\\ x=9$。注意保留全部可能解及正確端點。",
       "en": "Apply this card method and check the original conditions to get $x=0\\ \\text{or}\\ x=9$. Retain all possible solutions and the correct endpoints."
      }
     },
     "vocab": [
      {
       "zh": "約去因式",
       "en": "cancel a factor"
      }
     ]
    },
    {
     "id": "ws05-c3",
     "topic": "ws05",
     "title": {
      "zh": "平方開根：保留正負兩支",
      "en": "Taking square roots: retain both signs"
     },
     "goal": {
      "zh": "先把平方項隔離，再取正、負兩個可能值，最後移走括號內的常數。",
      "en": "Isolate the square, take both possible signs, then undo the constant inside the bracket."
     },
     "body": {
      "zh": "先把平方項隔離，再取正、負兩個可能值，最後移走括號內的常數。平方等於零只有一個重根；平方等於負數則沒有實數解。{{math:0}}",
      "en": "Isolate the square, take both possible signs, then undo the constant inside the bracket. A square equal to zero gives a repeated root; a negative square value gives no real solution.{{math:0}}"
     },
     "math": [
      "(x-2)^2=7\nx-2=\\pm\\sqrt{7}\nx=2\\pm\\sqrt{7}"
     ],
     "warn": {
      "zh": "平方根符號本身指非負平方根；解平方方程時的正負號是兩個可能解，不能省去。",
      "en": "The radical denotes the nonnegative square root. The plus-minus sign is needed to represent both solutions of a squared equation."
     },
     "recall": {
      "prompt": {
       "zh": "解方程 $(x+2)^2=9$。",
       "en": "Solve $(x+2)^2=9$."
      },
      "options": [
       {
        "math": "x=1"
       },
       {
        "math": "x=1\\ \\text{or}\\ x=-5"
       },
       {
        "math": "x=-5"
       }
      ],
      "answer": 1,
      "explanation": {
       "zh": "依本卡方法處理並核對原條件，得到 $x=1\\ \\text{or}\\ x=-5$。注意保留全部可能解及正確端點。",
       "en": "Apply this card method and check the original conditions to get $x=1\\ \\text{or}\\ x=-5$. Retain all possible solutions and the correct endpoints."
      }
     },
     "vocab": [
      {
       "zh": "重根",
       "en": "repeated root"
      }
     ]
    },
    {
     "id": "ws05-c4",
     "topic": "ws05",
     "title": {
      "zh": "求根公式：先看標準式的係數",
      "en": "The quadratic formula: read standard-form coefficients"
     },
     "goal": {
      "zh": "不易因式分解時，可使用求根公式。",
      "en": "When factorisation is awkward, use the quadratic formula."
     },
     "body": {
      "zh": "不易因式分解時，可使用求根公式。先把右邊移成零，再連符號抄下三個係數，整個分子都要除以二倍二次項係數。{{math:0}}",
      "en": "When factorisation is awkward, use the quadratic formula. Set the right side to zero, copy all three signed coefficients, and divide the entire numerator by twice the quadratic coefficient.{{math:0}}"
     },
     "math": [
      "x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}"
     ],
     "warn": {
      "zh": "負係數要加括號後平方；分母不是只除最後一項，亦不能漏掉正負號的一支。",
      "en": "Bracket a negative coefficient before squaring. The denominator divides the whole numerator, and both signs must be retained."
     },
     "recall": {
      "prompt": {
       "zh": "方程 $x^2+5x+3=0$ 的判別式是？",
       "en": "What is the discriminant of $x^2+5x+3=0$?"
      },
      "options": [
       {
        "math": "13"
       },
       {
        "math": "37"
       },
       {
        "math": "-13"
       }
      ],
      "answer": 0,
      "explanation": {
       "zh": "依本卡方法處理並核對原條件，得到 $13$。注意保留全部可能解及正確端點。",
       "en": "Apply this card method and check the original conditions to get $13$. Retain all possible solutions and the correct endpoints."
      }
     },
     "vocab": [
      {
       "zh": "求根公式",
       "en": "quadratic formula"
      }
     ]
    },
    {
     "id": "ws05-c8",
     "topic": "ws05",
     "title": {
      "zh": "把幾何與文字變成方程，再篩選根",
      "en": "Model the problem, then filter roots"
     },
     "goal": {
      "zh": "先用面積、勾股定理或整數關係列方程，再求出候選值。",
      "en": "Use area, Pythagoras or integer relationships to form an equation, then solve for candidates."
     },
     "body": {
      "zh": "先用面積、勾股定理或整數關係列方程，再求出候選值。平方方程可能產生令原本長度為負數的根，最後必須回到題意篩選。{{math:0}}",
      "en": "Use area, Pythagoras or integer relationships to form an equation, then solve for candidates. Squaring can admit a value giving a negative original length, so filter the roots against the problem.{{math:0}}"
     },
     "math": [
      "L^2+W^2=d^2\nA_{\\rm trapezium}=\\frac{1}{2}(a+b)h"
     ],
     "warn": {
      "zh": "長度必須為正，對角線亦必須大於每條直角邊；只把根代入平方後的方程，不能排除負長度。",
      "en": "Lengths must be positive and the diagonal longer than either side. Checking only the squared equation cannot exclude negative lengths."
     },
     "recall": {
      "prompt": {
       "zh": "邊長是 $10+r$、$15-3r$，候選值為 $-3$ 及 $10$。哪個可用？",
       "en": "The sides are $10+r$ and $15-3r$, with candidates $-3$ and $10$. Which is valid?"
      },
      "options": [
       {
        "math": "r=-3"
       },
       {
        "math": "r=10"
       },
       {
        "math": "r=-3\\ \\text{or}\\ r=10"
       }
      ],
      "answer": 0,
      "explanation": {
       "zh": "依本卡方法處理並核對原條件，得到 $r=-3$。注意保留全部可能解及正確端點。",
       "en": "Apply this card method and check the original conditions to get $r=-3$. Retain all possible solutions and the correct endpoints."
      }
     },
     "vocab": [
      {
       "zh": "捨去不適用的根",
       "en": "reject a root"
      }
     ],
     "figures": [
      {
       "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 260\" role=\"img\" aria-label=\"Rectangle with given sides and diagonal: 12 cm, 13 + r cm, 7 − 2r cm\" font-family=\"Georgia, serif\"><title>Rectangle with given sides and diagonal: 12 cm, 13 + r cm, 7 − 2r cm</title><g fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.7\" stroke-linejoin=\"round\"><path d=\"M32 65 H222 V203 H32 Z\"/><path d=\"M32 203 L222 65\" stroke-dasharray=\"5 4\"/><path d=\"M32 190 H45 V203\"/><text x=\"127\" y=\"49\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">12 cm</text><text x=\"233\" y=\"139\" font-size=\"13\" text-anchor=\"end\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">13 + r cm</text><text x=\"115\" y=\"122\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">7 − 2r cm</text></g></svg>",
       "caption": {
        "zh": "已知邊長與對角線；圖不按比例繪製，請用題目中的代數長度列式。",
        "en": "Given side lengths and diagonal. The diagram is not to scale; form the equation using the stated algebraic lengths."
       }
      }
     ]
    }
   ],
   "long": [
    {
     "id": "eph-ws05-key01",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E01",
     "source": "概念重點 · 基礎示範",
     "stem": {
      "zh": "解方程 $7x^{2}-5x-2=0$。",
      "en": "Solve $7x^{2}-5x-2=0$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c1",
       "ws05-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "抽因式，令乘積等於零",
         "en": "Factorise the zero product"
        },
        "math": "(7x+2)(x-1)=0",
        "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
        "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
       },
       {
        "title": {
         "zh": "每個因式分別等於零",
         "en": "Set each factor equal to zero"
        },
        "math": "x=-\\frac{2}{7}\\ \\text{or}\\ x=1",
        "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
        "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       {
        "label": "檢查完整解集",
        "labelEn": "Check the complete solution set",
        "zh": "候選值代回原式要成立；但只驗證其中一個值，不能證明另一個根不存在。",
        "en": "Substitute candidates into the original equation. Checking one value does not prove there is no second root."
       }
      ],
      "tip": {
       "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
       "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=-\\frac{2}{7}\\ \\text{or}\\ x=1",
        "x=-\\frac{2}{7}",
        "x=1",
        "x=0"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws05-key02",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E02",
     "source": "概念重點 · 基礎示範",
     "stem": {
      "zh": "解方程 $(x-1)^{2}=6$。",
      "en": "Solve $(x-1)^{2}=6$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "先隔離平方項，再取兩個符號",
         "en": "Isolate the square and take both signs"
        },
        "math": "x-1=\\pm\\sqrt{6}",
        "zh": "平方相同的兩個數可以一正一負；先隔離平方項，再保留開方後的正、負兩個可能。",
        "en": "Two numbers with the same square may have opposite signs. Isolate the square, then retain both possible signs."
       },
       {
        "title": {
         "zh": "移走常數並寫出全部根",
         "en": "Undo the constant and state all roots"
        },
        "math": "x=1\\pm\\sqrt{6}",
        "zh": "對正、負兩個分支分別移項，必要時化簡分數或根式，最後把所有可能值列出。",
        "en": "Undo the constant in each branch, simplify fractions or radicals, and list every possible value."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先令平方項單獨留一邊，再取正、負兩個可能值；最後才移走括號內的常數。",
        "en": "Isolate the square, take both signs, then undo the constant inside the bracket."
       },
       {
        "label": "檢查完整解集",
        "labelEn": "Check the complete solution set",
        "zh": "候選值代回原式要成立；但只驗證其中一個值，不能證明另一個根不存在。",
        "en": "Substitute candidates into the original equation. Checking one value does not prove there is no second root."
       }
      ],
      "tip": {
       "zh": "先令平方項單獨留一邊，再取正、負兩個可能值；最後才移走括號內的常數。",
       "en": "Isolate the square, take both signs, then undo the constant inside the bracket."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=1\\mp\\sqrt{6}+1",
        "x=1\\pm\\sqrt{6}",
        "x=1+\\sqrt{6}",
        "x=1-\\sqrt{6}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws05-key03",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E03",
     "source": "概念重點 · 基礎示範",
     "stem": {
      "zh": "解方程 $x^{2}+3x-1=0$。",
      "en": "Solve $x^{2}+3x-1=0$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c4"
      ],
      "steps": [
       {
        "title": {
         "zh": "抄下帶符號的係數，再套公式",
         "en": "Substitute the signed coefficients"
        },
        "math": "x=\\frac{-3\\pm\\sqrt{3^2-4(1)(-1)}}{2(1)}",
        "zh": "係數連正負號一起代入；負係數要加括號，整個分子最後才除以兩倍二次項係數。",
        "en": "Substitute coefficients with their signs. Bracket negative values and divide the entire numerator by twice the quadratic coefficient."
       },
       {
        "title": {
         "zh": "保留正負兩支答案",
         "en": "Keep both branches"
        },
        "math": "x=\\frac{-3\\pm\\sqrt{13}}{2}",
        "zh": "平方根前的正負號代表兩個候選值；兩者都要保留，不能只寫較大的那個根。",
        "en": "The plus-minus sign represents two candidates. Retain both instead of reporting only the larger root."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先整理成標準式，連同正負號抄下三個係數；求根公式的正負兩支都要保留。",
        "en": "Write standard form and copy all three signed coefficients. Keep both signs in the quadratic formula."
       },
       {
        "label": "檢查完整解集",
        "labelEn": "Check the complete solution set",
        "zh": "候選值代回原式要成立；但只驗證其中一個值，不能證明另一個根不存在。",
        "en": "Substitute candidates into the original equation. Checking one value does not prove there is no second root."
       }
      ],
      "tip": {
       "zh": "先整理成標準式，連同正負號抄下三個係數；求根公式的正負兩支都要保留。",
       "en": "Write standard form and copy all three signed coefficients. Keep both signs in the quadratic formula."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=\\frac{-3-\\sqrt{13}}{2}",
        "x=\\frac{-3\\mp\\sqrt{13}}{2}+1",
        "x=\\frac{-3\\pm\\sqrt{13}}{2}",
        "x=\\frac{-3+\\sqrt{13}}{2}"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws05-key04",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E04",
     "source": "概念重點 · 基礎示範",
     "stem": {
      "zh": "解方程 $9x^{2}-6x+1=0$。",
      "en": "Solve $9x^{2}-6x+1=0$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c1",
       "ws05-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "抽因式，令乘積等於零",
         "en": "Factorise the zero product"
        },
        "math": "(3x-1)^2=0",
        "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
        "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
       },
       {
        "title": {
         "zh": "每個因式分別等於零",
         "en": "Set each factor equal to zero"
        },
        "math": "x=\\frac{1}{3}",
        "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
        "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       {
        "label": "檢查完整解集",
        "labelEn": "Check the complete solution set",
        "zh": "候選值代回原式要成立；但只驗證其中一個值，不能證明另一個根不存在。",
        "en": "Substitute candidates into the original equation. Checking one value does not prove there is no second root."
       }
      ],
      "tip": {
       "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
       "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=-(\\frac{1}{3})",
        "x=(\\frac{1}{3})+1",
        "x=(\\frac{1}{3})-1",
        "x=\\frac{1}{3}"
       ],
       "answer": "D"
      }
     ]
    },
    {
     "id": "eph-ws05-key05",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E05",
     "source": "概念重點 · 基礎示範",
     "stem": {
      "zh": "解方程 $x(2x+1)=x(x-2)$。",
      "en": "Solve $x(2x+1)=x(x-2)$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c1",
       "ws05-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "先整理成標準式",
         "en": "Write standard form"
        },
        "math": "x(2x+1)=x(x-2)\\quad\\Rightarrow\\quad x^2+3x=0",
        "zh": "把右邊全部移到左邊，同類項合併；零因式法和求根公式都要先看清整理後的二次式。",
        "en": "Move all terms to the left and combine like terms. Identify the resulting quadratic before factoring or using the formula."
       },
       {
        "title": {
         "zh": "抽因式，令乘積等於零",
         "en": "Factorise the zero product"
        },
        "math": "x(x+3)=0",
        "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
        "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
       },
       {
        "title": {
         "zh": "每個因式分別等於零",
         "en": "Set each factor equal to zero"
        },
        "math": "x=0\\ \\text{or}\\ x=-3",
        "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
        "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       {
        "label": "檢查完整解集",
        "labelEn": "Check the complete solution set",
        "zh": "候選值代回原式要成立；但只驗證其中一個值，不能證明另一個根不存在。",
        "en": "Substitute candidates into the original equation. Checking one value does not prove there is no second root."
       }
      ],
      "tip": {
       "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
       "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=0\\ \\text{or}\\ x=-3",
        "x=0",
        "x=-3",
        "x=0\\ \\text{or}\\ x=-3+4"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws05-a01",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E06",
     "source": "基礎練習",
     "stem": {
      "zh": "解方程 $x^{2}-4x-5=0$。",
      "en": "Solve $x^{2}-4x-5=0$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c1",
       "ws05-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "抽因式，令乘積等於零",
         "en": "Factorise the zero product"
        },
        "math": "(x-5)(x+1)=0",
        "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
        "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
       },
       {
        "title": {
         "zh": "每個因式分別等於零",
         "en": "Set each factor equal to zero"
        },
        "math": "x=-1\\ \\text{or}\\ x=5",
        "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
        "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       {
        "label": "檢查完整解集",
        "labelEn": "Check the complete solution set",
        "zh": "候選值代回原式要成立；但只驗證其中一個值，不能證明另一個根不存在。",
        "en": "Substitute candidates into the original equation. Checking one value does not prove there is no second root."
       }
      ],
      "tip": {
       "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
       "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=0",
        "x=-1\\ \\text{or}\\ x=5",
        "x=-1",
        "x=5"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws05-a02",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E07",
     "source": "基礎練習",
     "stem": {
      "zh": "解方程 $(x-2)^{2}=7$。",
      "en": "Solve $(x-2)^{2}=7$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "先隔離平方項，再取兩個符號",
         "en": "Isolate the square and take both signs"
        },
        "math": "x-2=\\pm\\sqrt{7}",
        "zh": "平方相同的兩個數可以一正一負；先隔離平方項，再保留開方後的正、負兩個可能。",
        "en": "Two numbers with the same square may have opposite signs. Isolate the square, then retain both possible signs."
       },
       {
        "title": {
         "zh": "移走常數並寫出全部根",
         "en": "Undo the constant and state all roots"
        },
        "math": "x=2\\pm\\sqrt{7}",
        "zh": "對正、負兩個分支分別移項，必要時化簡分數或根式，最後把所有可能值列出。",
        "en": "Undo the constant in each branch, simplify fractions or radicals, and list every possible value."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先令平方項單獨留一邊，再取正、負兩個可能值；最後才移走括號內的常數。",
        "en": "Isolate the square, take both signs, then undo the constant inside the bracket."
       },
       {
        "label": "檢查完整解集",
        "labelEn": "Check the complete solution set",
        "zh": "候選值代回原式要成立；但只驗證其中一個值，不能證明另一個根不存在。",
        "en": "Substitute candidates into the original equation. Checking one value does not prove there is no second root."
       }
      ],
      "tip": {
       "zh": "先令平方項單獨留一邊，再取正、負兩個可能值；最後才移走括號內的常數。",
       "en": "Isolate the square, take both signs, then undo the constant inside the bracket."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=2-\\sqrt{7}",
        "x=2\\mp\\sqrt{7}+1",
        "x=2\\pm\\sqrt{7}",
        "x=2+\\sqrt{7}"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws05-a03",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E08",
     "source": "基礎練習",
     "stem": {
      "zh": "解方程 $x^{2}+5x+3=0$。",
      "en": "Solve $x^{2}+5x+3=0$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c4"
      ],
      "steps": [
       {
        "title": {
         "zh": "抄下帶符號的係數，再套公式",
         "en": "Substitute the signed coefficients"
        },
        "math": "x=\\frac{-5\\pm\\sqrt{5^2-4(1)(3)}}{2}",
        "zh": "係數連正負號一起代入；負係數要加括號，整個分子最後才除以兩倍二次項係數。",
        "en": "Substitute coefficients with their signs. Bracket negative values and divide the entire numerator by twice the quadratic coefficient."
       },
       {
        "title": {
         "zh": "保留正負兩支答案",
         "en": "Keep both branches"
        },
        "math": "x=\\frac{-5\\pm\\sqrt{13}}{2}",
        "zh": "平方根前的正負號代表兩個候選值；兩者都要保留，不能只寫較大的那個根。",
        "en": "The plus-minus sign represents two candidates. Retain both instead of reporting only the larger root."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先整理成標準式，連同正負號抄下三個係數；求根公式的正負兩支都要保留。",
        "en": "Write standard form and copy all three signed coefficients. Keep both signs in the quadratic formula."
       },
       {
        "label": "檢查完整解集",
        "labelEn": "Check the complete solution set",
        "zh": "候選值代回原式要成立；但只驗證其中一個值，不能證明另一個根不存在。",
        "en": "Substitute candidates into the original equation. Checking one value does not prove there is no second root."
       }
      ],
      "tip": {
       "zh": "先整理成標準式，連同正負號抄下三個係數；求根公式的正負兩支都要保留。",
       "en": "Write standard form and copy all three signed coefficients. Keep both signs in the quadratic formula."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=\\frac{-5+\\sqrt{13}}{2}",
        "x=\\frac{-5-\\sqrt{13}}{2}",
        "x=\\frac{-5\\mp\\sqrt{13}}{2}+1",
        "x=\\frac{-5\\pm\\sqrt{13}}{2}"
       ],
       "answer": "D"
      }
     ]
    },
    {
     "id": "eph-ws05-a04",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E09",
     "source": "基礎練習",
     "stem": {
      "zh": "解方程 $x(x-8)=x$。",
      "en": "Solve $x(x-8)=x$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c1",
       "ws05-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "先整理成標準式",
         "en": "Write standard form"
        },
        "math": "x(x-8)=x\\quad\\Rightarrow\\quad x^2-9x=0",
        "zh": "把右邊全部移到左邊，同類項合併；零因式法和求根公式都要先看清整理後的二次式。",
        "en": "Move all terms to the left and combine like terms. Identify the resulting quadratic before factoring or using the formula."
       },
       {
        "title": {
         "zh": "抽因式，令乘積等於零",
         "en": "Factorise the zero product"
        },
        "math": "x(x-9)=0",
        "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
        "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown.",
        "think": {
         "prompt": {
          "zh": "可否直接約去兩邊共有的含未知數因式？",
          "en": "Can the shared factor containing the unknown be cancelled directly?"
         },
         "options": [
          {
           "zh": "不可，可能漏掉令因式為零的根",
           "en": "No; it may lose the root making that factor zero",
           "hint": {
            "zh": "保留因式，改用零乘積法逐一處理。",
            "en": "Keep the factor and use the zero-product rule."
           }
          },
          {
           "zh": "可以，只需解剩下的部分",
           "en": "Yes; only solve the remaining part",
           "hint": {
            "zh": "約去前等於假設該因式不為零，請先檢查被忽略的情況。",
            "en": "Cancellation assumes the factor is nonzero. Check the case being omitted."
           }
          }
         ],
         "answer": 0
        }
       },
       {
        "title": {
         "zh": "每個因式分別等於零",
         "en": "Set each factor equal to zero"
        },
        "math": "x=0\\ \\text{or}\\ x=9",
        "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
        "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       {
        "label": "檢查完整解集",
        "labelEn": "Check the complete solution set",
        "zh": "候選值代回原式要成立；但只驗證其中一個值，不能證明另一個根不存在。",
        "en": "Substitute candidates into the original equation. Checking one value does not prove there is no second root."
       }
      ],
      "tip": {
       "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
       "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=0\\ \\text{or}\\ x=9",
        "x=0",
        "x=9",
        "x=0\\ \\text{or}\\ x=9+4"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws05-a05",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E10",
     "source": "基礎練習",
     "stem": {
      "zh": "解方程 $x^{2}+10x+25=0$。",
      "en": "Solve $x^{2}+10x+25=0$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c1",
       "ws05-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "抽因式，令乘積等於零",
         "en": "Factorise the zero product"
        },
        "math": "(x+5)^2=0",
        "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
        "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
       },
       {
        "title": {
         "zh": "每個因式分別等於零",
         "en": "Set each factor equal to zero"
        },
        "math": "x=-5",
        "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
        "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       {
        "label": "檢查完整解集",
        "labelEn": "Check the complete solution set",
        "zh": "候選值代回原式要成立；但只驗證其中一個值，不能證明另一個根不存在。",
        "en": "Substitute candidates into the original equation. Checking one value does not prove there is no second root."
       }
      ],
      "tip": {
       "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
       "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=(-5)-1",
        "x=-5",
        "x=-(-5)",
        "x=(-5)+1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws05-a06",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E11",
     "source": "基礎練習",
     "stem": {
      "zh": "解方程 $6x^{2}-x-12=0$。",
      "en": "Solve $6x^{2}-x-12=0$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c1",
       "ws05-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "抽因式，令乘積等於零",
         "en": "Factorise the zero product"
        },
        "math": "(3x+4)(2x-3)=0",
        "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
        "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
       },
       {
        "title": {
         "zh": "每個因式分別等於零",
         "en": "Set each factor equal to zero"
        },
        "math": "x=-\\frac{4}{3}\\ \\text{or}\\ x=\\frac{3}{2}",
        "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
        "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       {
        "label": "檢查完整解集",
        "labelEn": "Check the complete solution set",
        "zh": "候選值代回原式要成立；但只驗證其中一個值，不能證明另一個根不存在。",
        "en": "Substitute candidates into the original equation. Checking one value does not prove there is no second root."
       }
      ],
      "tip": {
       "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
       "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=\\frac{3}{2}",
        "x=0",
        "x=-\\frac{4}{3}\\ \\text{or}\\ x=\\frac{3}{2}",
        "x=-\\frac{4}{3}"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws05-a07",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E12",
     "source": "基礎練習",
     "stem": {
      "zh": "解方程 $2x^{2}-x-7=1$。",
      "en": "Solve $2x^{2}-x-7=1$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c4"
      ],
      "steps": [
       {
        "title": {
         "zh": "先整理成標準式",
         "en": "Write standard form"
        },
        "math": "2x^{2}-x-7=1\\quad\\Rightarrow\\quad 2x^{2}-x-8=0",
        "zh": "把右邊全部移到左邊，同類項合併；零因式法和求根公式都要先看清整理後的二次式。",
        "en": "Move all terms to the left and combine like terms. Identify the resulting quadratic before factoring or using the formula."
       },
       {
        "title": {
         "zh": "抄下帶符號的係數，再套公式",
         "en": "Substitute the signed coefficients"
        },
        "math": "x=\\frac{1\\pm\\sqrt{(-1)^2-4(2)(-8)}}{4}",
        "zh": "係數連正負號一起代入；負係數要加括號，整個分子最後才除以兩倍二次項係數。",
        "en": "Substitute coefficients with their signs. Bracket negative values and divide the entire numerator by twice the quadratic coefficient."
       },
       {
        "title": {
         "zh": "保留正負兩支答案",
         "en": "Keep both branches"
        },
        "math": "x=\\frac{1\\pm\\sqrt{65}}{4}",
        "zh": "平方根前的正負號代表兩個候選值；兩者都要保留，不能只寫較大的那個根。",
        "en": "The plus-minus sign represents two candidates. Retain both instead of reporting only the larger root."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先整理成標準式，連同正負號抄下三個係數；求根公式的正負兩支都要保留。",
        "en": "Write standard form and copy all three signed coefficients. Keep both signs in the quadratic formula."
       },
       {
        "label": "檢查完整解集",
        "labelEn": "Check the complete solution set",
        "zh": "候選值代回原式要成立；但只驗證其中一個值，不能證明另一個根不存在。",
        "en": "Substitute candidates into the original equation. Checking one value does not prove there is no second root."
       }
      ],
      "tip": {
       "zh": "先整理成標準式，連同正負號抄下三個係數；求根公式的正負兩支都要保留。",
       "en": "Write standard form and copy all three signed coefficients. Keep both signs in the quadratic formula."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=\\frac{1+\\sqrt{65}}{4}",
        "x=\\frac{1-\\sqrt{65}}{4}",
        "x=\\frac{1\\mp\\sqrt{65}}{4}+1",
        "x=\\frac{1\\pm\\sqrt{65}}{4}"
       ],
       "answer": "D"
      }
     ]
    },
    {
     "id": "eph-ws05-a08",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E13",
     "source": "基礎練習",
     "stem": {
      "zh": "解方程 $4x^{2}+2=7x$。",
      "en": "Solve $4x^{2}+2=7x$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c4"
      ],
      "steps": [
       {
        "title": {
         "zh": "先整理成標準式",
         "en": "Write standard form"
        },
        "math": "4x^{2}+2=7x\\quad\\Rightarrow\\quad 4x^{2}-7x+2=0",
        "zh": "把右邊全部移到左邊，同類項合併；零因式法和求根公式都要先看清整理後的二次式。",
        "en": "Move all terms to the left and combine like terms. Identify the resulting quadratic before factoring or using the formula."
       },
       {
        "title": {
         "zh": "抄下帶符號的係數，再套公式",
         "en": "Substitute the signed coefficients"
        },
        "math": "x=\\frac{7\\pm\\sqrt{(-7)^2-4(4)(2)}}{8}",
        "zh": "係數連正負號一起代入；負係數要加括號，整個分子最後才除以兩倍二次項係數。",
        "en": "Substitute coefficients with their signs. Bracket negative values and divide the entire numerator by twice the quadratic coefficient."
       },
       {
        "title": {
         "zh": "保留正負兩支答案",
         "en": "Keep both branches"
        },
        "math": "x=\\frac{7\\pm\\sqrt{17}}{8}",
        "zh": "平方根前的正負號代表兩個候選值；兩者都要保留，不能只寫較大的那個根。",
        "en": "The plus-minus sign represents two candidates. Retain both instead of reporting only the larger root."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先整理成標準式，連同正負號抄下三個係數；求根公式的正負兩支都要保留。",
        "en": "Write standard form and copy all three signed coefficients. Keep both signs in the quadratic formula."
       },
       {
        "label": "檢查完整解集",
        "labelEn": "Check the complete solution set",
        "zh": "候選值代回原式要成立；但只驗證其中一個值，不能證明另一個根不存在。",
        "en": "Substitute candidates into the original equation. Checking one value does not prove there is no second root."
       }
      ],
      "tip": {
       "zh": "先整理成標準式，連同正負號抄下三個係數；求根公式的正負兩支都要保留。",
       "en": "Write standard form and copy all three signed coefficients. Keep both signs in the quadratic formula."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=\\frac{7\\pm\\sqrt{17}}{8}",
        "x=\\frac{7+\\sqrt{17}}{8}",
        "x=\\frac{7-\\sqrt{17}}{8}",
        "x=\\frac{7\\mp\\sqrt{17}}{8}+1"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws05-a09",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E14",
     "source": "基礎練習",
     "stem": {
      "zh": "解方程 $x(14-3x)=8$。",
      "en": "Solve $x(14-3x)=8$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c1",
       "ws05-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "先整理成標準式",
         "en": "Write standard form"
        },
        "math": "x(14-3x)=8\\quad\\Rightarrow\\quad 3x^{2}-14x+8=0",
        "zh": "把右邊全部移到左邊，同類項合併；零因式法和求根公式都要先看清整理後的二次式。",
        "en": "Move all terms to the left and combine like terms. Identify the resulting quadratic before factoring or using the formula."
       },
       {
        "title": {
         "zh": "抽因式，令乘積等於零",
         "en": "Factorise the zero product"
        },
        "math": "(3x-2)(x-4)=0",
        "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
        "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
       },
       {
        "title": {
         "zh": "每個因式分別等於零",
         "en": "Set each factor equal to zero"
        },
        "math": "x=\\frac{2}{3}\\ \\text{or}\\ x=4",
        "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
        "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       {
        "label": "檢查完整解集",
        "labelEn": "Check the complete solution set",
        "zh": "候選值代回原式要成立；但只驗證其中一個值，不能證明另一個根不存在。",
        "en": "Substitute candidates into the original equation. Checking one value does not prove there is no second root."
       }
      ],
      "tip": {
       "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
       "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=0",
        "x=\\frac{2}{3}\\ \\text{or}\\ x=4",
        "x=\\frac{2}{3}",
        "x=4"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws05-a10",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E15",
     "source": "基礎練習",
     "stem": {
      "zh": "解方程 $4(x+3)^{2}=9$。",
      "en": "Solve $4(x+3)^{2}=9$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "先整理成標準式",
         "en": "Write standard form"
        },
        "math": "4(x+3)^{2}=9\\quad\\Rightarrow\\quad (x+3)^{2}=9/4",
        "zh": "把右邊全部移到左邊，同類項合併；零因式法和求根公式都要先看清整理後的二次式。",
        "en": "Move all terms to the left and combine like terms. Identify the resulting quadratic before factoring or using the formula."
       },
       {
        "title": {
         "zh": "先隔離平方項，再取兩個符號",
         "en": "Isolate the square and take both signs"
        },
        "math": "x+3=\\pm\\frac{3}{2}",
        "zh": "平方相同的兩個數可以一正一負；先隔離平方項，再保留開方後的正、負兩個可能。",
        "en": "Two numbers with the same square may have opposite signs. Isolate the square, then retain both possible signs."
       },
       {
        "title": {
         "zh": "移走常數並寫出全部根",
         "en": "Undo the constant and state all roots"
        },
        "math": "x=-\\frac{9}{2}\\ \\text{or}\\ x=-\\frac{3}{2}",
        "zh": "對正、負兩個分支分別移項，必要時化簡分數或根式，最後把所有可能值列出。",
        "en": "Undo the constant in each branch, simplify fractions or radicals, and list every possible value."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先令平方項單獨留一邊，再取正、負兩個可能值；最後才移走括號內的常數。",
        "en": "Isolate the square, take both signs, then undo the constant inside the bracket."
       },
       {
        "label": "檢查完整解集",
        "labelEn": "Check the complete solution set",
        "zh": "候選值代回原式要成立；但只驗證其中一個值，不能證明另一個根不存在。",
        "en": "Substitute candidates into the original equation. Checking one value does not prove there is no second root."
       }
      ],
      "tip": {
       "zh": "先令平方項單獨留一邊，再取正、負兩個可能值；最後才移走括號內的常數。",
       "en": "Isolate the square, take both signs, then undo the constant inside the bracket."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=-\\frac{3}{2}",
        "x=0",
        "x=-\\frac{9}{2}\\ \\text{or}\\ x=-\\frac{3}{2}",
        "x=-\\frac{9}{2}"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws05-a11",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E16",
     "source": "基礎練習",
     "stem": {
      "zh": "解方程 $x(2x+3)=x(x-5)$。",
      "en": "Solve $x(2x+3)=x(x-5)$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c1",
       "ws05-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "先整理成標準式",
         "en": "Write standard form"
        },
        "math": "x(2x+3)=x(x-5)\\quad\\Rightarrow\\quad x^2+8x=0",
        "zh": "把右邊全部移到左邊，同類項合併；零因式法和求根公式都要先看清整理後的二次式。",
        "en": "Move all terms to the left and combine like terms. Identify the resulting quadratic before factoring or using the formula."
       },
       {
        "title": {
         "zh": "抽因式，令乘積等於零",
         "en": "Factorise the zero product"
        },
        "math": "x(x+8)=0",
        "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
        "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown.",
        "think": {
         "prompt": {
          "zh": "可否直接約去兩邊共有的含未知數因式？",
          "en": "Can the shared factor containing the unknown be cancelled directly?"
         },
         "options": [
          {
           "zh": "不可，可能漏掉令因式為零的根",
           "en": "No; it may lose the root making that factor zero",
           "hint": {
            "zh": "保留因式，改用零乘積法逐一處理。",
            "en": "Keep the factor and use the zero-product rule."
           }
          },
          {
           "zh": "可以，只需解剩下的部分",
           "en": "Yes; only solve the remaining part",
           "hint": {
            "zh": "約去前等於假設該因式不為零，請先檢查被忽略的情況。",
            "en": "Cancellation assumes the factor is nonzero. Check the case being omitted."
           }
          }
         ],
         "answer": 0
        }
       },
       {
        "title": {
         "zh": "每個因式分別等於零",
         "en": "Set each factor equal to zero"
        },
        "math": "x=0\\ \\text{or}\\ x=-8",
        "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
        "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       {
        "label": "檢查完整解集",
        "labelEn": "Check the complete solution set",
        "zh": "候選值代回原式要成立；但只驗證其中一個值，不能證明另一個根不存在。",
        "en": "Substitute candidates into the original equation. Checking one value does not prove there is no second root."
       }
      ],
      "tip": {
       "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
       "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=0",
        "x=-8",
        "x=0\\ \\text{or}\\ x=-8+4",
        "x=0\\ \\text{or}\\ x=-8"
       ],
       "answer": "D"
      }
     ]
    },
    {
     "id": "eph-ws05-a12",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E17",
     "source": "基礎練習",
     "stem": {
      "zh": "解方程 $(x+1)(x-2)=(x+1)(4-x)$。",
      "en": "Solve $(x+1)(x-2)=(x+1)(4-x)$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c1",
       "ws05-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "先整理成標準式",
         "en": "Write standard form"
        },
        "math": "(x+1)(x-2)=(x+1)(4-x)\\quad\\Rightarrow\\quad 2x^2-4x-6=0",
        "zh": "把右邊全部移到左邊，同類項合併；零因式法和求根公式都要先看清整理後的二次式。",
        "en": "Move all terms to the left and combine like terms. Identify the resulting quadratic before factoring or using the formula."
       },
       {
        "title": {
         "zh": "抽因式，令乘積等於零",
         "en": "Factorise the zero product"
        },
        "math": "(x+1)(2x-6)=0",
        "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
        "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown.",
        "think": {
         "prompt": {
          "zh": "可否直接約去兩邊共有的含未知數因式？",
          "en": "Can the shared factor containing the unknown be cancelled directly?"
         },
         "options": [
          {
           "zh": "不可，可能漏掉令因式為零的根",
           "en": "No; it may lose the root making that factor zero",
           "hint": {
            "zh": "保留因式，改用零乘積法逐一處理。",
            "en": "Keep the factor and use the zero-product rule."
           }
          },
          {
           "zh": "可以，只需解剩下的部分",
           "en": "Yes; only solve the remaining part",
           "hint": {
            "zh": "約去前等於假設該因式不為零，請先檢查被忽略的情況。",
            "en": "Cancellation assumes the factor is nonzero. Check the case being omitted."
           }
          }
         ],
         "answer": 0
        }
       },
       {
        "title": {
         "zh": "每個因式分別等於零",
         "en": "Set each factor equal to zero"
        },
        "math": "x=-1\\ \\text{or}\\ x=3",
        "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
        "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       {
        "label": "檢查完整解集",
        "labelEn": "Check the complete solution set",
        "zh": "候選值代回原式要成立；但只驗證其中一個值，不能證明另一個根不存在。",
        "en": "Substitute candidates into the original equation. Checking one value does not prove there is no second root."
       }
      ],
      "tip": {
       "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
       "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=-1\\ \\text{or}\\ x=3",
        "x=-1",
        "x=3",
        "x=0"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws05-bex01",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 2,
     "code": "LV2-E01",
     "source": "典型例題 [HKDSE 2019 Paper 1 Q3]",
     "stem": {
      "zh": "長方形的兩邊及對角線長度依次為 $12$、$13 + r$、$7 - 2r$ 厘米。求 $r$。",
      "en": "The length and the breadth of a rectangle are 12 cm and $(13 + r)$ cm respectively. If the length of a diagonal of the rectangle is $(7 - 2r)$ cm, find r."
     },
     "review": null,
     "marks": 3,
     "kind": "long",
     "solution": {
      "concepts": [
       "ws05-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "由直角三角形列出勾股關係",
         "en": "Form a Pythagoras equation"
        },
        "math": "12^2+(13+r)^2=(7-2r)^2",
        "zh": "長方形的對角線是直角三角形的斜邊；兩條邊長平方相加，等於對角線長度的平方。",
        "en": "The rectangle diagonal is the hypotenuse. The sum of the squared side lengths equals the squared diagonal.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "展開並整理成二次方程",
         "en": "Expand and collect a quadratic"
        },
        "math": "3r^2-54r-264=0",
        "zh": "先把每個括號完整平方，再移項合併。平方時的中間交叉項不能省略。",
        "en": "Expand every squared bracket fully before collecting terms. Include the middle cross term in each square.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "分解因式求所有候選值",
         "en": "Factorise to find every candidate"
        },
        "math": "(r+4)(r-22)=0\\quad\\Rightarrow\\quad r=-4\\ \\text{or}\\ r=22",
        "zh": "先保留二次方程給出的所有候選根；下一步才用幾何上的長度條件判斷是否適用。",
        "en": "Keep all algebraic candidates initially. The next step uses the geometric length restrictions to decide which is valid."
       },
       {
        "title": {
         "zh": "以正長度篩選候選根",
         "en": "Reject candidates giving nonpositive lengths"
        },
        "math": "r=-4\\quad\\Rightarrow\\quad 12,9,15",
        "zh": "另一候選值 $22$ 令某條長度不是正數，必須捨去。保留下來的兩邊與對角線分別為 $12$、$9$、$15$ 厘米。",
        "en": "The other candidate $22$ makes a length nonpositive and must be rejected. The valid side lengths and diagonal are $12$, $9$, $15$ cm.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先把文字或圖上的長度寫入面積或勾股定理；若求出多個數值，要逐一檢查長度必須為正。",
        "en": "Translate the given lengths into an area or Pythagoras equation. Check every candidate against positive lengths."
       }
      ],
      "tip": {
       "zh": "先把文字或圖上的長度寫入面積或勾股定理；若求出多個數值，要逐一檢查長度必須為正。",
       "en": "Translate the given lengths into an area or Pythagoras equation. Check every candidate against positive lengths."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "r=0",
        "r=-4",
        "r=22",
        "r=4"
       ],
       "answer": "B"
      }
     ],
     "figures": [
      {
       "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 260\" role=\"img\" aria-label=\"Rectangle with given sides and diagonal: 12 cm, 13 + r cm, 7 − 2r cm\" font-family=\"Georgia, serif\"><title>Rectangle with given sides and diagonal: 12 cm, 13 + r cm, 7 − 2r cm</title><g fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.7\" stroke-linejoin=\"round\"><path d=\"M32 65 H222 V203 H32 Z\"/><path d=\"M32 203 L222 65\" stroke-dasharray=\"5 4\"/><path d=\"M32 190 H45 V203\"/><text x=\"127\" y=\"49\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">12 cm</text><text x=\"233\" y=\"139\" font-size=\"13\" text-anchor=\"end\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">13 + r cm</text><text x=\"115\" y=\"122\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">7 − 2r cm</text></g></svg>",
       "caption": {
        "zh": "已知邊長與對角線；圖不按比例繪製，請用題目中的代數長度列式。",
        "en": "Given side lengths and diagonal. The diagram is not to scale; form the equation using the stated algebraic lengths."
       },
       "step": 1,
       "before": true
      }
     ]
    },
    {
     "id": "eph-ws05-bpr01",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 2,
     "code": "LV2-E02",
     "source": "配套練習",
     "stem": {
      "zh": "長方形的兩邊及對角線長度依次為 $10 + r$、$15 - 3r$、$25$ 厘米。求 $r$。",
      "en": "The breadth and the length of a rectangle are $(10 + r)$ cm and $(15 - 3r)$ cm respectively. If the length of a diagonal of the rectangle is 25 cm, find r."
     },
     "review": null,
     "marks": 3,
     "kind": "long",
     "solution": {
      "concepts": [
       "ws05-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "由直角三角形列出勾股關係",
         "en": "Form a Pythagoras equation"
        },
        "math": "(10+r)^2+(15-3r)^2=25^2",
        "zh": "長方形的對角線是直角三角形的斜邊；兩條邊長平方相加，等於對角線長度的平方。",
        "en": "The rectangle diagonal is the hypotenuse. The sum of the squared side lengths equals the squared diagonal.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "展開並整理成二次方程",
         "en": "Expand and collect a quadratic"
        },
        "math": "10r^2-70r-300=0",
        "zh": "先把每個括號完整平方，再移項合併。平方時的中間交叉項不能省略。",
        "en": "Expand every squared bracket fully before collecting terms. Include the middle cross term in each square.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "分解因式求所有候選值",
         "en": "Factorise to find every candidate"
        },
        "math": "(r+3)(r-10)=0\\quad\\Rightarrow\\quad r=-3\\ \\text{or}\\ r=10",
        "zh": "先保留二次方程給出的所有候選根；下一步才用幾何上的長度條件判斷是否適用。",
        "en": "Keep all algebraic candidates initially. The next step uses the geometric length restrictions to decide which is valid."
       },
       {
        "title": {
         "zh": "以正長度篩選候選根",
         "en": "Reject candidates giving nonpositive lengths"
        },
        "math": "r=-3\\quad\\Rightarrow\\quad 7,24,25",
        "zh": "另一候選值 $10$ 令某條長度不是正數，必須捨去。保留下來的兩邊與對角線分別為 $7$、$24$、$25$ 厘米。",
        "en": "The other candidate $10$ makes a length nonpositive and must be rejected. The valid side lengths and diagonal are $7$, $24$, $25$ cm.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先把文字或圖上的長度寫入面積或勾股定理；若求出多個數值，要逐一檢查長度必須為正。",
        "en": "Translate the given lengths into an area or Pythagoras equation. Check every candidate against positive lengths."
       }
      ],
      "tip": {
       "zh": "先把文字或圖上的長度寫入面積或勾股定理；若求出多個數值，要逐一檢查長度必須為正。",
       "en": "Translate the given lengths into an area or Pythagoras equation. Check every candidate against positive lengths."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "r=3",
        "r=0",
        "r=-3",
        "r=10"
       ],
       "answer": "C"
      }
     ],
     "figures": [
      {
       "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 260\" role=\"img\" aria-label=\"Rectangle with given sides and diagonal: 10 + r cm, 15 − 3r cm, 25 cm\" font-family=\"Georgia, serif\"><title>Rectangle with given sides and diagonal: 10 + r cm, 15 − 3r cm, 25 cm</title><g fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.7\" stroke-linejoin=\"round\"><path d=\"M32 65 H222 V203 H32 Z\"/><path d=\"M32 203 L222 65\" stroke-dasharray=\"5 4\"/><path d=\"M32 190 H45 V203\"/><text x=\"127\" y=\"49\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">10 + r cm</text><text x=\"233\" y=\"139\" font-size=\"13\" text-anchor=\"end\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">15 − 3r cm</text><text x=\"115\" y=\"122\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">25 cm</text></g></svg>",
       "caption": {
        "zh": "已知邊長與對角線；圖不按比例繪製，請用題目中的代數長度列式。",
        "en": "Given side lengths and diagonal. The diagram is not to scale; form the equation using the stated algebraic lengths."
       },
       "step": 1,
       "before": true
      }
     ]
    },
    {
     "id": "eph-ws05-b01",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 2,
     "code": "LV2-E03",
     "source": "卷一練習 [HKDSE 2019 Paper 1 Q3]",
     "stem": {
      "zh": "長方形的兩邊及對角線長度依次為 $24$、$14 + k$、$18 - 2k$ 厘米。求 $k$。",
      "en": "The length and the breadth of a rectangle are 24 cm and $(14 + k)$ cm respectively. If the length of a diagonal of the rectangle is $(18 - 2k)$ cm, find k."
     },
     "review": null,
     "marks": 3,
     "kind": "long",
     "solution": {
      "concepts": [
       "ws05-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "由直角三角形列出勾股關係",
         "en": "Form a Pythagoras equation"
        },
        "math": "24^2+(14+k)^2=(18-2k)^2",
        "zh": "長方形的對角線是直角三角形的斜邊；兩條邊長平方相加，等於對角線長度的平方。",
        "en": "The rectangle diagonal is the hypotenuse. The sum of the squared side lengths equals the squared diagonal.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "展開並整理成二次方程",
         "en": "Expand and collect a quadratic"
        },
        "math": "3k^2-100k-448=0",
        "zh": "先把每個括號完整平方，再移項合併。平方時的中間交叉項不能省略。",
        "en": "Expand every squared bracket fully before collecting terms. Include the middle cross term in each square.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "分解因式求所有候選值",
         "en": "Factorise to find every candidate"
        },
        "math": "(k+4)(3k-112)=0\\quad\\Rightarrow\\quad k=-4\\ \\text{or}\\ k=\\frac{112}{3}",
        "zh": "先保留二次方程給出的所有候選根；下一步才用幾何上的長度條件判斷是否適用。",
        "en": "Keep all algebraic candidates initially. The next step uses the geometric length restrictions to decide which is valid."
       },
       {
        "title": {
         "zh": "以正長度篩選候選根",
         "en": "Reject candidates giving nonpositive lengths"
        },
        "math": "k=-4\\quad\\Rightarrow\\quad 24,10,26",
        "zh": "另一候選值 $\\frac{112}{3}$ 令某條長度不是正數，必須捨去。保留下來的兩邊與對角線分別為 $24$、$10$、$26$ 厘米。",
        "en": "The other candidate $\\frac{112}{3}$ makes a length nonpositive and must be rejected. The valid side lengths and diagonal are $24$, $10$, $26$ cm.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先把文字或圖上的長度寫入面積或勾股定理；若求出多個數值，要逐一檢查長度必須為正。",
        "en": "Translate the given lengths into an area or Pythagoras equation. Check every candidate against positive lengths."
       }
      ],
      "tip": {
       "zh": "先把文字或圖上的長度寫入面積或勾股定理；若求出多個數值，要逐一檢查長度必須為正。",
       "en": "Translate the given lengths into an area or Pythagoras equation. Check every candidate against positive lengths."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "k=\\frac{112}{3}",
        "k=4",
        "k=0",
        "k=-4"
       ],
       "answer": "D"
      }
     ],
     "figures": [
      {
       "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 260\" role=\"img\" aria-label=\"Rectangle with given sides and diagonal: 24 cm, 14 + k cm, 18 − 2k cm\" font-family=\"Georgia, serif\"><title>Rectangle with given sides and diagonal: 24 cm, 14 + k cm, 18 − 2k cm</title><g fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.7\" stroke-linejoin=\"round\"><path d=\"M32 65 H222 V203 H32 Z\"/><path d=\"M32 203 L222 65\" stroke-dasharray=\"5 4\"/><path d=\"M32 190 H45 V203\"/><text x=\"127\" y=\"49\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">24 cm</text><text x=\"233\" y=\"139\" font-size=\"13\" text-anchor=\"end\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">14 + k cm</text><text x=\"115\" y=\"122\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">18 − 2k cm</text></g></svg>",
       "caption": {
        "zh": "已知邊長與對角線；圖不按比例繪製，請用題目中的代數長度列式。",
        "en": "Given side lengths and diagonal. The diagram is not to scale; form the equation using the stated algebraic lengths."
       },
       "step": 1,
       "before": true
      }
     ]
    },
    {
     "id": "eph-ws05-b02",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 2,
     "code": "LV2-E04",
     "source": "卷一練習 [HKDSE 2019 Paper 1 Q3]",
     "stem": {
      "zh": "長方形的兩邊及對角線長度依次為 $26 + 2r$、$10 - 4r$、$34$ 厘米。求 $r$。",
      "en": "The breadth and the length of a rectangle are $(26 + 2r)$ cm and $(10 - 4r)$ cm respectively. If the length of a diagonal of the rectangle is 34 cm, find r."
     },
     "review": null,
     "marks": 3,
     "kind": "long",
     "solution": {
      "concepts": [
       "ws05-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "由直角三角形列出勾股關係",
         "en": "Form a Pythagoras equation"
        },
        "math": "(26+2r)^2+(10-4r)^2=34^2",
        "zh": "長方形的對角線是直角三角形的斜邊；兩條邊長平方相加，等於對角線長度的平方。",
        "en": "The rectangle diagonal is the hypotenuse. The sum of the squared side lengths equals the squared diagonal.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "展開並整理成二次方程",
         "en": "Expand and collect a quadratic"
        },
        "math": "20r^2+24r-380=0",
        "zh": "先把每個括號完整平方，再移項合併。平方時的中間交叉項不能省略。",
        "en": "Expand every squared bracket fully before collecting terms. Include the middle cross term in each square.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "分解因式求所有候選值",
         "en": "Factorise to find every candidate"
        },
        "math": "(r+5)(5r-19)=0\\quad\\Rightarrow\\quad r=-5\\ \\text{or}\\ r=\\frac{19}{5}",
        "zh": "先保留二次方程給出的所有候選根；下一步才用幾何上的長度條件判斷是否適用。",
        "en": "Keep all algebraic candidates initially. The next step uses the geometric length restrictions to decide which is valid."
       },
       {
        "title": {
         "zh": "以正長度篩選候選根",
         "en": "Reject candidates giving nonpositive lengths"
        },
        "math": "r=-5\\quad\\Rightarrow\\quad 16,30,34",
        "zh": "另一候選值 $\\frac{19}{5}$ 令某條長度不是正數，必須捨去。保留下來的兩邊與對角線分別為 $16$、$30$、$34$ 厘米。",
        "en": "The other candidate $\\frac{19}{5}$ makes a length nonpositive and must be rejected. The valid side lengths and diagonal are $16$, $30$, $34$ cm.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先把文字或圖上的長度寫入面積或勾股定理；若求出多個數值，要逐一檢查長度必須為正。",
        "en": "Translate the given lengths into an area or Pythagoras equation. Check every candidate against positive lengths."
       }
      ],
      "tip": {
       "zh": "先把文字或圖上的長度寫入面積或勾股定理；若求出多個數值，要逐一檢查長度必須為正。",
       "en": "Translate the given lengths into an area or Pythagoras equation. Check every candidate against positive lengths."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "r=-5",
        "r=\\frac{19}{5}",
        "r=5",
        "r=0"
       ],
       "answer": "A"
      }
     ],
     "figures": [
      {
       "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 260\" role=\"img\" aria-label=\"Rectangle with given sides and diagonal: 26 + 2r cm, 10 − 4r cm, 34 cm\" font-family=\"Georgia, serif\"><title>Rectangle with given sides and diagonal: 26 + 2r cm, 10 − 4r cm, 34 cm</title><g fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.7\" stroke-linejoin=\"round\"><path d=\"M32 65 H222 V203 H32 Z\"/><path d=\"M32 203 L222 65\" stroke-dasharray=\"5 4\"/><path d=\"M32 190 H45 V203\"/><text x=\"127\" y=\"49\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">26 + 2r cm</text><text x=\"233\" y=\"139\" font-size=\"13\" text-anchor=\"end\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">10 − 4r cm</text><text x=\"115\" y=\"122\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">34 cm</text></g></svg>",
       "caption": {
        "zh": "已知邊長與對角線；圖不按比例繪製，請用題目中的代數長度列式。",
        "en": "Given side lengths and diagonal. The diagram is not to scale; form the equation using the stated algebraic lengths."
       },
       "step": 1,
       "before": true
      }
     ]
    }
   ],
   "pages": [
    [
     {
      "id": "eph-ws05-cex01",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-01",
      "source": "典型例題 · 選擇題 [HKDSE Sample Paper 2 Q6]",
      "stem": {
       "zh": "設 $a$ 為常數。解方程 $(x+a)(x-a-2)=(x+a)$。",
       "en": "Let a be a constant. Solve the equation $(x + a)(x - a - 2) = (x + a)$."
      },
      "review": null,
      "options": {
       "A": "$x = a + 2$",
       "B": "$x = a + 3$",
       "C": "$x = -a\\ \\text{or}\\ x = a + 2$",
       "D": "$x = -a\\ \\text{or}\\ x = a + 3$"
      },
      "solution": {
       "concepts": [
        "ws05-c1",
        "ws05-c2",
        "ws05-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把方程右邊整理成零",
          "en": "First set the right-hand side to zero"
         },
         "math": "(x+a)((x-a-2)-1)=0",
         "zh": "把右方整塊減到左邊，共同因式先保留；括號前的負號要分配到括號內每一項。",
         "en": "Subtract the entire right-hand expression while keeping the common factor. Distribute a minus sign to every term inside its bracket."
        },
        {
         "title": {
          "zh": "抽因式，令乘積等於零",
          "en": "Factorise the zero product"
         },
         "math": "(x+a)(x-a-3)=0",
         "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
         "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown.",
         "think": {
          "prompt": {
           "zh": "可否直接約去兩邊共有的含未知數因式？",
           "en": "Can the shared factor containing the unknown be cancelled directly?"
          },
          "options": [
           {
            "zh": "不可，可能漏掉令因式為零的根",
            "en": "No; it may lose the root making that factor zero",
            "hint": {
             "zh": "保留因式，改用零乘積法逐一處理。",
             "en": "Keep the factor and use the zero-product rule."
            }
           },
           {
            "zh": "可以，只需解剩下的部分",
            "en": "Yes; only solve the remaining part",
            "hint": {
             "zh": "約去前等於假設該因式不為零，請先檢查被忽略的情況。",
             "en": "Cancellation assumes the factor is nonzero. Check the case being omitted."
            }
           }
          ],
          "answer": 0
         }
        },
        {
         "title": {
          "zh": "每個因式分別等於零",
          "en": "Set each factor equal to zero"
         },
         "math": "x=-a\\ \\text{or}\\ x=a+3",
         "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
         "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "B",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "C",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        }
       ],
       "tip": {
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-cpr01",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-02",
      "source": "配套練習 · 選擇題",
      "stem": {
       "zh": "設 $k$ 為常數。解方程 $(x-k)(x-2k+1)=(x-k)$。",
       "en": "Let k be a constant. Solve the equation $(x - k)(x - 2k + 1) = (x - k)$."
      },
      "review": null,
      "options": {
       "A": "$x = 2k$",
       "B": "$x = 2k - 1$",
       "C": "$x = k\\ \\text{or}\\ x = 2k$",
       "D": "$x = k\\ \\text{or}\\ x = 2k - 1$"
      },
      "solution": {
       "concepts": [
        "ws05-c1",
        "ws05-c2",
        "ws05-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把方程右邊整理成零",
          "en": "First set the right-hand side to zero"
         },
         "math": "(x-k)((x-2k+1)-1)=0",
         "zh": "把右方整塊減到左邊，共同因式先保留；括號前的負號要分配到括號內每一項。",
         "en": "Subtract the entire right-hand expression while keeping the common factor. Distribute a minus sign to every term inside its bracket."
        },
        {
         "title": {
          "zh": "抽因式，令乘積等於零",
          "en": "Factorise the zero product"
         },
         "math": "(x-k)(x-2k)=0",
         "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
         "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
        },
        {
         "title": {
          "zh": "每個因式分別等於零",
          "en": "Set each factor equal to zero"
         },
         "math": "x=k\\ \\text{or}\\ x=2k",
         "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
         "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "B",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "D",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        }
       ],
       "tip": {
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m01",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-30",
      "source": "卷二選擇題 [HKCEE 2010 Paper 2 Q7, HKCEE 2007 Paper 2 Q4]",
      "stem": {
       "zh": "設 $x$ 為兩個連續整數中較小的一個。另一整數是 $x+1$，兩個平方的和比兩倍乘積多一。以下哪條方程符合題意？",
       "en": "Let x be the smaller one of two consecutive integers. If the sum of the squares of the two integers is more than two times the product of the two integers by 1, then"
      },
      "review": null,
      "options": {
       "A": "$x^{2} + (x + 1)^{2} = 2x(x + 1) - 1$",
       "B": "$x^{2} + (x + 1)^{2} = 2x(x + 1) + 1$",
       "C": "$2(x^{2}+(x+1)^{2}) = x(x + 1) - 1$",
       "D": "$2(x^{2}+(x+1)^{2}) = x(x + 1) + 1$"
      },
      "solution": {
       "concepts": [
        "ws05-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先寫出另一個整數",
          "en": "Write the other integer"
         },
         "math": "\\text{other integer}=x+1",
         "zh": "連續整數相差一，連續偶數相差二；已知的數是較大還是較小，決定加或減。",
         "en": "Consecutive integers differ by one and consecutive even integers by two. Add or subtract according to whether the given number is smaller or larger."
        },
        {
         "title": {
          "zh": "按比較句列出等式",
          "en": "Translate the comparison into an equation"
         },
         "math": "x^2+(x+1)^2=2x(x+1)+1",
         "zh": "把「多出」寫成在比較基準上加，把「少了」寫成減；括號內的整個數都需要平方。",
         "en": "More than means adding to the comparison quantity; less than means subtracting. Square the entire other-number expression."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先寫另一個整數，再翻譯「多出」或「少了」；連續偶數相差二，連續整數相差一。",
          "en": "Write the other integer first, then translate more or less. Consecutive even integers differ by two; consecutive integers differ by one."
         }
        },
        {
         "opt": "C",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先寫另一個整數，再翻譯「多出」或「少了」；連續偶數相差二，連續整數相差一。",
          "en": "Write the other integer first, then translate more or less. Consecutive even integers differ by two; consecutive integers differ by one."
         }
        },
        {
         "opt": "D",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先寫另一個整數，再翻譯「多出」或「少了」；連續偶數相差二，連續整數相差一。",
          "en": "Write the other integer first, then translate more or less. Consecutive even integers differ by two; consecutive integers differ by one."
         }
        }
       ],
       "tip": {
        "zh": "先寫另一個整數，再翻譯「多出」或「少了」；連續偶數相差二，連續整數相差一。",
        "en": "Write the other integer first, then translate more or less. Consecutive even integers differ by two; consecutive integers differ by one."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "B",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws05-w01",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 1,
      "code": "LV1-05",
      "source": "熱身練習（自編）",
      "stem": {
       "zh": "解方程 $x(x-3)=0$。",
       "en": "Solve $x(x-3)=0$."
      },
      "review": null,
      "options": {
       "A": "$x=3$",
       "B": "$x=0\\ \\text{or}\\ x=3$",
       "C": "$x=0$",
       "D": "$x=-3$"
      },
      "solution": {
       "concepts": [
        "ws05-c1",
        "ws05-c2",
        "ws05-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "抽因式，令乘積等於零",
          "en": "Factorise the zero product"
         },
         "math": "x(x-3)=0",
         "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
         "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
        },
        {
         "title": {
          "zh": "每個因式分別等於零",
          "en": "Set each factor equal to zero"
         },
         "math": "x=0\\ \\text{or}\\ x=3",
         "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
         "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "C",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "D",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        }
       ],
       "tip": {
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m02",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-31",
      "source": "卷二選擇題 [HKCEE 2010 Paper 2 Q7, HKCEE 2007 Paper 2 Q4]",
      "stem": {
       "zh": "設 $x$ 為兩個連續偶數中較大的一個。另一偶數是 $x-2$，兩個平方的和比三倍乘積少四。以下哪條方程符合題意？",
       "en": "Let x be the larger one of two consecutive even numbers. If the sum of the squares of the two even numbers is less than three times the product of the two even numbers by 4, then"
      },
      "review": null,
      "options": {
       "A": "$x^{2} + (x - 1)^{2} =3x(x - 1) + 4$",
       "B": "$x^{2} + (x - 1)^{2} =3x(x - 1) - 4$",
       "C": "$x^{2} + (x - 2)^{2} =3x(x - 2) + 4$",
       "D": "$x^{2} + (x - 2)^{2} =3x(x - 2) - 4$"
      },
      "solution": {
       "concepts": [
        "ws05-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先寫出另一個整數",
          "en": "Write the other integer"
         },
         "math": "\\text{other integer}=x-2",
         "zh": "連續整數相差一，連續偶數相差二；已知的數是較大還是較小，決定加或減。",
         "en": "Consecutive integers differ by one and consecutive even integers by two. Add or subtract according to whether the given number is smaller or larger."
        },
        {
         "title": {
          "zh": "按比較句列出等式",
          "en": "Translate the comparison into an equation"
         },
         "math": "x^2+(x-2)^2=3x(x-2)-4",
         "zh": "把「多出」寫成在比較基準上加，把「少了」寫成減；括號內的整個數都需要平方。",
         "en": "More than means adding to the comparison quantity; less than means subtracting. Square the entire other-number expression."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先寫另一個整數，再翻譯「多出」或「少了」；連續偶數相差二，連續整數相差一。",
          "en": "Write the other integer first, then translate more or less. Consecutive even integers differ by two; consecutive integers differ by one."
         }
        },
        {
         "opt": "B",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先寫另一個整數，再翻譯「多出」或「少了」；連續偶數相差二，連續整數相差一。",
          "en": "Write the other integer first, then translate more or less. Consecutive even integers differ by two; consecutive integers differ by one."
         }
        },
        {
         "opt": "C",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先寫另一個整數，再翻譯「多出」或「少了」；連續偶數相差二，連續整數相差一。",
          "en": "Write the other integer first, then translate more or less. Consecutive even integers differ by two; consecutive integers differ by one."
         }
        }
       ],
       "tip": {
        "zh": "先寫另一個整數，再翻譯「多出」或「少了」；連續偶數相差二，連續整數相差一。",
        "en": "Write the other integer first, then translate more or less. Consecutive even integers differ by two; consecutive integers differ by one."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-w02",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 1,
      "code": "LV1-06",
      "source": "熱身練習（自編）",
      "stem": {
       "zh": "解方程 $(x+2)^2=9$。",
       "en": "Solve $(x+2)^2=9$."
      },
      "review": null,
      "options": {
       "A": "$x=1$",
       "B": "$x=-5$",
       "C": "$x=1\\ \\text{or}\\ x=-5$",
       "D": "$x=5\\ \\text{or}\\ x=-1$"
      },
      "solution": {
       "concepts": [
        "ws05-c1",
        "ws05-c2",
        "ws05-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "抽因式，令乘積等於零",
          "en": "Factorise the zero product"
         },
         "math": "(x+2-3)(x+2+3)=0",
         "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
         "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
        },
        {
         "title": {
          "zh": "每個因式分別等於零",
          "en": "Set each factor equal to zero"
         },
         "math": "x=1\\ \\text{or}\\ x=-5",
         "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
         "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "B",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "D",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        }
       ],
       "tip": {
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws05-m03",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-32",
      "source": "卷二選擇題 [HKCEE 2005 Paper 2 Q5]",
      "stem": {
       "zh": "梯形平行邊長為 $x$ 及 $6$ 厘米，高為 $x$ 厘米，面積為 $80$ 平方厘米。以下哪條方程符合題意？",
       "en": "In the figure, the area of the trapezium is 80 $\\text{cm}^{2}$. Which of the following equations can be used to find x?"
      },
      "review": null,
      "options": {
       "A": "$x(x + 6) = 80$",
       "B": "$x(x + 6) = 160$",
       "C": "$x^{2} - x(x - 6) = 80$",
       "D": "$x^{2} - x(x - 6) = 160$"
      },
      "figBefore": true,
      "solution": {
       "concepts": [
        "ws05-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "從圖辨認面積公式",
          "en": "Identify the area formula"
         },
         "math": "\\frac{1}{2}(x+6)x=80",
         "zh": "梯形用平行邊之和乘垂直高再除二；切角多邊形則用完整長方形面積減去右上角三角形。",
         "en": "For a trapezium use half the sum of parallel sides times the height. For a cut-corner polygon subtract the missing triangle from the rectangle."
        },
        {
         "title": {
          "zh": "整理成與選項相同的式子",
          "en": "Rearrange into the printed option"
         },
         "math": "x(x+6)=160",
         "zh": "整條等式兩邊做相同運算，不能只把一個面積項乘二；先展開或約簡公式中的係數再對照。",
         "en": "Apply the same operation to both sides. Do not double only one area term; simplify the formula coefficients before comparing options."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把文字或圖上的長度寫入面積或勾股定理；若求出多個數值，要逐一檢查長度必須為正。",
          "en": "Translate the given lengths into an area or Pythagoras equation. Check every candidate against positive lengths."
         }
        },
        {
         "opt": "C",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把文字或圖上的長度寫入面積或勾股定理；若求出多個數值，要逐一檢查長度必須為正。",
          "en": "Translate the given lengths into an area or Pythagoras equation. Check every candidate against positive lengths."
         }
        },
        {
         "opt": "D",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把文字或圖上的長度寫入面積或勾股定理；若求出多個數值，要逐一檢查長度必須為正。",
          "en": "Translate the given lengths into an area or Pythagoras equation. Check every candidate against positive lengths."
         }
        }
       ],
       "tip": {
        "zh": "先把文字或圖上的長度寫入面積或勾股定理；若求出多個數值，要逐一檢查長度必須為正。",
        "en": "Translate the given lengths into an area or Pythagoras equation. Check every candidate against positive lengths."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "B",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 260\" role=\"img\" aria-label=\"Trapezium: parallel sides x cm and 6 cm, perpendicular height x cm\" font-family=\"Georgia, serif\"><title>Trapezium: parallel sides x cm and 6 cm, perpendicular height x cm</title><g fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.7\" stroke-linejoin=\"round\"><path d=\"M73 60 H218 L181 207 H73 Z\"/><path d=\"M73 74 H87 V60 M73 193 H87 V207\"/><text x=\"145\" y=\"44\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">x cm</text><text x=\"45\" y=\"140\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">x cm</text><text x=\"126\" y=\"231\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">6 cm</text></g></svg>",
        "caption": {
         "zh": "平行邊是 $x$ 及 $6$，垂直高是 $x$；面積公式中不要漏掉二分之一。",
         "en": "The parallel sides are $x$ and $6$, and the perpendicular height is $x$. Retain the factor of one half in the area formula."
        }
       }
      ]
     },
     {
      "id": "eph-ws05-w03",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 1,
      "code": "LV1-07",
      "source": "熱身練習（自編）",
      "stem": {
       "zh": "解方程 $2x^2-8=0$。",
       "en": "Solve $2x^2-8=0$."
      },
      "review": null,
      "options": {
       "A": "$x=2$",
       "B": "$x=-2$",
       "C": "$x=4\\ \\text{or}\\ x=-4$",
       "D": "$x=2\\ \\text{or}\\ x=-2$"
      },
      "solution": {
       "concepts": [
        "ws05-c1",
        "ws05-c2",
        "ws05-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "抽因式，令乘積等於零",
          "en": "Factorise the zero product"
         },
         "math": "2(x-2)(x+2)=0",
         "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
         "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
        },
        {
         "title": {
          "zh": "每個因式分別等於零",
          "en": "Set each factor equal to zero"
         },
         "math": "x=2\\ \\text{or}\\ x=-2",
         "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
         "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "B",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "C",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        }
       ],
       "tip": {
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m04",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-33",
      "source": "卷二選擇題 [HKCEE 2005 Paper 2 Q5]",
      "stem": {
       "zh": "圖中多邊形可看作 $4x$ 乘 $2x$ 的長方形，右上角切去三角形；頂邊為 $8$ 厘米，右邊為 $x$ 厘米。面積為 $900$ 平方厘米。以下哪條方程符合題意？",
       "en": "In the figure, the area of the polygon is 900 $\\text{cm}^{2}$. Which of the following equations can be used to find x?"
      },
      "review": null,
      "options": {
       "A": "$8x^{2} - x(2x - 4) = 900$",
       "B": "$8x^{2} - x(4x - 8) = 900$",
       "C": "$4x^{2} + x(4x + 8) = 900$",
       "D": "$4x^{2} + x(4x + 8) = 1800$"
      },
      "figBefore": true,
      "solution": {
       "concepts": [
        "ws05-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "從圖辨認面積公式",
          "en": "Identify the area formula"
         },
         "math": "(4x)(2x)-\\frac{1}{2}(4x-8)x=900",
         "zh": "梯形用平行邊之和乘垂直高再除二；切角多邊形則用完整長方形面積減去右上角三角形。",
         "en": "For a trapezium use half the sum of parallel sides times the height. For a cut-corner polygon subtract the missing triangle from the rectangle."
        },
        {
         "title": {
          "zh": "整理成與選項相同的式子",
          "en": "Rearrange into the printed option"
         },
         "math": "8x^2-x(2x-4)=900",
         "zh": "整條等式兩邊做相同運算，不能只把一個面積項乘二；先展開或約簡公式中的係數再對照。",
         "en": "Apply the same operation to both sides. Do not double only one area term; simplify the formula coefficients before comparing options."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把文字或圖上的長度寫入面積或勾股定理；若求出多個數值，要逐一檢查長度必須為正。",
          "en": "Translate the given lengths into an area or Pythagoras equation. Check every candidate against positive lengths."
         }
        },
        {
         "opt": "C",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把文字或圖上的長度寫入面積或勾股定理；若求出多個數值，要逐一檢查長度必須為正。",
          "en": "Translate the given lengths into an area or Pythagoras equation. Check every candidate against positive lengths."
         }
        },
        {
         "opt": "D",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把文字或圖上的長度寫入面積或勾股定理；若求出多個數值，要逐一檢查長度必須為正。",
          "en": "Translate the given lengths into an area or Pythagoras equation. Check every candidate against positive lengths."
         }
        }
       ],
       "tip": {
        "zh": "先把文字或圖上的長度寫入面積或勾股定理；若求出多個數值，要逐一檢查長度必須為正。",
        "en": "Translate the given lengths into an area or Pythagoras equation. Check every candidate against positive lengths."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "A",
      "verify": "checked",
      "figures": [
       {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 260\" role=\"img\" aria-label=\"Cut-corner polygon: top 8 cm, left 2x cm, bottom 4x cm, right x cm\" font-family=\"Georgia, serif\"><title>Cut-corner polygon: top 8 cm, left 2x cm, bottom 4x cm, right x cm</title><g fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.7\" stroke-linejoin=\"round\"><path d=\"M48 60 H163 L223 130 V200 H48 Z\"/><path d=\"M48 74 H62 V60 M48 186 H62 V200 M209 200 V186 H223\"/><text x=\"106\" y=\"44\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">8 cm</text><text x=\"26\" y=\"137\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">2x cm</text><text x=\"136\" y=\"227\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">4x cm</text><text x=\"244\" y=\"171\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">x cm</text></g></svg>",
        "caption": {
         "zh": "完整長方形為 $4x$ 乘 $2x$，切去三角形的底為 $4x-8$、高為 $x$。",
         "en": "The full rectangle is $4x$ by $2x$. The missing triangle has base $4x-8$ and height $x$."
        }
       }
      ]
     }
    ],
    [
     {
      "id": "eph-ws05-w04",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 1,
      "code": "LV1-08",
      "source": "熱身練習（自編）",
      "stem": {
       "zh": "解方程 $(x-1)^2=0$。",
       "en": "Solve $(x-1)^2=0$."
      },
      "review": null,
      "options": {
       "A": "$x=1$",
       "B": "$x=-1$",
       "C": "$x=0$",
       "D": "$x=2$"
      },
      "solution": {
       "concepts": [
        "ws05-c1",
        "ws05-c2",
        "ws05-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "抽因式，令乘積等於零",
          "en": "Factorise the zero product"
         },
         "math": "(x-1)(x-1)=0",
         "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
         "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
        },
        {
         "title": {
          "zh": "每個因式分別等於零",
          "en": "Set each factor equal to zero"
         },
         "math": "x=1",
         "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
         "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "C",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "D",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        }
       ],
       "tip": {
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m05",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 1,
      "code": "LV1-01",
      "source": "卷二選擇題 [HKCEE 2006 Paper 2 Q8]",
      "stem": {
       "zh": "解方程 $4x^2=24x$。",
       "en": "Solve $4x^{2} = 24x$."
      },
      "review": null,
      "options": {
       "A": "$x = 4$",
       "B": "$x = 6$",
       "C": "$x = 0\\ \\text{or}\\ x = 4$",
       "D": "$x = 0\\ \\text{or}\\ x = 6$"
      },
      "solution": {
       "concepts": [
        "ws05-c1",
        "ws05-c2",
        "ws05-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把方程右邊整理成零",
          "en": "First set the right-hand side to zero"
         },
         "math": "4x^2-24x=0",
         "zh": "把右方整塊減到左邊，共同因式先保留；括號前的負號要分配到括號內每一項。",
         "en": "Subtract the entire right-hand expression while keeping the common factor. Distribute a minus sign to every term inside its bracket."
        },
        {
         "title": {
          "zh": "抽因式，令乘積等於零",
          "en": "Factorise the zero product"
         },
         "math": "4x(x-6)=0",
         "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
         "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
        },
        {
         "title": {
          "zh": "每個因式分別等於零",
          "en": "Set each factor equal to zero"
         },
         "math": "x=0\\ \\text{or}\\ x=6",
         "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
         "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "B",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "C",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        }
       ],
       "tip": {
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m06",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 1,
      "code": "LV1-02",
      "source": "卷二選擇題 [HKCEE 2006 Paper 2 Q8]",
      "stem": {
       "zh": "解方程 $7x^2=14x$。",
       "en": "Solve $7x^{2} = 14x$."
      },
      "review": null,
      "options": {
       "A": "$x = 2$",
       "B": "$x = 7$",
       "C": "$x = 0\\ \\text{or}\\ x = 2$",
       "D": "$x = 0\\ \\text{or}\\ x = 7$"
      },
      "solution": {
       "concepts": [
        "ws05-c1",
        "ws05-c2",
        "ws05-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把方程右邊整理成零",
          "en": "First set the right-hand side to zero"
         },
         "math": "7x^2-14x=0",
         "zh": "把右方整塊減到左邊，共同因式先保留；括號前的負號要分配到括號內每一項。",
         "en": "Subtract the entire right-hand expression while keeping the common factor. Distribute a minus sign to every term inside its bracket."
        },
        {
         "title": {
          "zh": "抽因式，令乘積等於零",
          "en": "Factorise the zero product"
         },
         "math": "7x(x-2)=0",
         "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
         "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
        },
        {
         "title": {
          "zh": "每個因式分別等於零",
          "en": "Set each factor equal to zero"
         },
         "math": "x=0\\ \\text{or}\\ x=2",
         "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
         "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "B",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "D",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        }
       ],
       "tip": {
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws05-m07",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 1,
      "code": "LV1-03",
      "source": "卷二選擇題 [HKCEE 2004 Paper 2 Q7]",
      "stem": {
       "zh": "解方程 $x(x+5)=x$。",
       "en": "Solve $x(x + 5) = x$."
      },
      "review": null,
      "options": {
       "A": "$x = -4$",
       "B": "$x = -6$",
       "C": "$x = 0\\ \\text{or}\\ x = -4$",
       "D": "$x = 0\\ \\text{or}\\ x = -6$"
      },
      "solution": {
       "concepts": [
        "ws05-c1",
        "ws05-c2",
        "ws05-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把方程右邊整理成零",
          "en": "First set the right-hand side to zero"
         },
         "math": "x((x+5)-1)=0",
         "zh": "把右方整塊減到左邊，共同因式先保留；括號前的負號要分配到括號內每一項。",
         "en": "Subtract the entire right-hand expression while keeping the common factor. Distribute a minus sign to every term inside its bracket."
        },
        {
         "title": {
          "zh": "抽因式，令乘積等於零",
          "en": "Factorise the zero product"
         },
         "math": "x(x+4)=0",
         "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
         "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
        },
        {
         "title": {
          "zh": "每個因式分別等於零",
          "en": "Set each factor equal to zero"
         },
         "math": "x=0\\ \\text{or}\\ x=-4",
         "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
         "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "B",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "D",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        }
       ],
       "tip": {
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m08",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 1,
      "code": "LV1-04",
      "source": "卷二選擇題 [HKCEE 2004 Paper 2 Q7]",
      "stem": {
       "zh": "解方程 $x(x-2)=6x$。",
       "en": "Solve $x(x - 2) = 6x$."
      },
      "review": null,
      "options": {
       "A": "$x = 4$",
       "B": "$x = 8$",
       "C": "$x = 0\\ \\text{or}\\ x = 4$",
       "D": "$x = 0\\ \\text{or}\\ x = 8$"
      },
      "solution": {
       "concepts": [
        "ws05-c1",
        "ws05-c2",
        "ws05-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把方程右邊整理成零",
          "en": "First set the right-hand side to zero"
         },
         "math": "x((x-2)-6)=0",
         "zh": "把右方整塊減到左邊，共同因式先保留；括號前的負號要分配到括號內每一項。",
         "en": "Subtract the entire right-hand expression while keeping the common factor. Distribute a minus sign to every term inside its bracket."
        },
        {
         "title": {
          "zh": "抽因式，令乘積等於零",
          "en": "Factorise the zero product"
         },
         "math": "x(x-8)=0",
         "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
         "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
        },
        {
         "title": {
          "zh": "每個因式分別等於零",
          "en": "Set each factor equal to zero"
         },
         "math": "x=0\\ \\text{or}\\ x=8",
         "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
         "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "B",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "C",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        }
       ],
       "tip": {
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m09",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-03",
      "source": "卷二選擇題 [HKDSE 2013 Paper 2 Q6]",
      "stem": {
       "zh": "設 $k$ 為常數。解方程 $(x+k)^2=9k^2$。",
       "en": "Let k be a constant. Solve the equation $(x + k)^{2} = 9k^{2}$."
      },
      "review": null,
      "options": {
       "A": "$x = 2k$",
       "B": "$x = 8k$",
       "C": "$x = -4k\\ \\text{or}\\ x = 2k$",
       "D": "$x = -10k\\ \\text{or}\\ x = 8k$"
      },
      "solution": {
       "concepts": [
        "ws05-c1",
        "ws05-c2",
        "ws05-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把方程右邊整理成零",
          "en": "First set the right-hand side to zero"
         },
         "math": "(x+k)^2-9k^2=0",
         "zh": "把右方整塊減到左邊，共同因式先保留；括號前的負號要分配到括號內每一項。",
         "en": "Subtract the entire right-hand expression while keeping the common factor. Distribute a minus sign to every term inside its bracket."
        },
        {
         "title": {
          "zh": "抽因式，令乘積等於零",
          "en": "Factorise the zero product"
         },
         "math": "(x+k-3k)(x+k+3k)=0",
         "zh": "兩邊都是平方，改用平方差分解，便不用假定參數為正數；兩個線性因式都要檢查。",
         "en": "Use a difference of squares without assuming the parameter is positive. Check both resulting linear factors."
        },
        {
         "title": {
          "zh": "每個因式分別等於零",
          "en": "Set each factor equal to zero"
         },
         "math": "x=-4k\\ \\text{or}\\ x=2k",
         "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
         "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "B",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "D",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        }
       ],
       "tip": {
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws05-m10",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-04",
      "source": "卷二選擇題 [HKDSE 2013 Paper 2 Q6]",
      "stem": {
       "zh": "設 $a$ 為常數。解方程 $(x-5a)^2=4a^2$。",
       "en": "Let a be a constant. Solve the equation $(x - 5a)^{2} = 4a^{2}$."
      },
      "review": null,
      "options": {
       "A": "$x = 9a$",
       "B": "$x = 7a$",
       "C": "$x = a\\ \\text{or}\\ x = 9a$",
       "D": "$x = 3a\\ \\text{or}\\ x = 7a$"
      },
      "solution": {
       "concepts": [
        "ws05-c1",
        "ws05-c2",
        "ws05-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把方程右邊整理成零",
          "en": "First set the right-hand side to zero"
         },
         "math": "(x-5a)^2-4a^2=0",
         "zh": "把右方整塊減到左邊，共同因式先保留；括號前的負號要分配到括號內每一項。",
         "en": "Subtract the entire right-hand expression while keeping the common factor. Distribute a minus sign to every term inside its bracket."
        },
        {
         "title": {
          "zh": "抽因式，令乘積等於零",
          "en": "Factorise the zero product"
         },
         "math": "(x-7a)(x-3a)=0",
         "zh": "兩邊都是平方，改用平方差分解，便不用假定參數為正數；兩個線性因式都要檢查。",
         "en": "Use a difference of squares without assuming the parameter is positive. Check both resulting linear factors."
        },
        {
         "title": {
          "zh": "每個因式分別等於零",
          "en": "Set each factor equal to zero"
         },
         "math": "x=3a\\ \\text{or}\\ x=7a",
         "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
         "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "B",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "C",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        }
       ],
       "tip": {
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m11",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-05",
      "source": "卷二選擇題 [HKDSE Sample Paper 2 Q6]",
      "stem": {
       "zh": "設 $b$ 為常數。解方程 $(x-b)(x-b-8)=(x-b)$。",
       "en": "Let b be a constant. Solve the equation $(x - b)(x - b - 8) = (x - b)$."
      },
      "review": null,
      "options": {
       "A": "$x = b + 8$",
       "B": "$x = b + 9$",
       "C": "$x = b\\ \\text{or}\\ x = b + 8$",
       "D": "$x = b\\ \\text{or}\\ x = b + 9$"
      },
      "solution": {
       "concepts": [
        "ws05-c1",
        "ws05-c2",
        "ws05-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把方程右邊整理成零",
          "en": "First set the right-hand side to zero"
         },
         "math": "(x-b)((x-b-8)-1)=0",
         "zh": "把右方整塊減到左邊，共同因式先保留；括號前的負號要分配到括號內每一項。",
         "en": "Subtract the entire right-hand expression while keeping the common factor. Distribute a minus sign to every term inside its bracket."
        },
        {
         "title": {
          "zh": "抽因式，令乘積等於零",
          "en": "Factorise the zero product"
         },
         "math": "(x-b)(x-b-9)=0",
         "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
         "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
        },
        {
         "title": {
          "zh": "每個因式分別等於零",
          "en": "Set each factor equal to zero"
         },
         "math": "x=b\\ \\text{or}\\ x=b+9",
         "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
         "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "B",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "C",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        }
       ],
       "tip": {
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m12",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-06",
      "source": "卷二選擇題 [HKDSE Sample Paper 2 Q6]",
      "stem": {
       "zh": "設 $c$ 為常數。解方程 $(x+3c)(x-c+1)=(x+3c)$。",
       "en": "Let c be a constant. Solve the equation $(x + 3c)(x - c + 1) = (x + 3c)$."
      },
      "review": null,
      "options": {
       "A": "$x = c$",
       "B": "$x = c - 1$",
       "C": "$x = -3c\\ \\text{or}\\ x = c$",
       "D": "$x = -3c\\ \\text{or}\\ x = c - 1$"
      },
      "solution": {
       "concepts": [
        "ws05-c1",
        "ws05-c2",
        "ws05-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把方程右邊整理成零",
          "en": "First set the right-hand side to zero"
         },
         "math": "(x+3c)((x-c+1)-1)=0",
         "zh": "把右方整塊減到左邊，共同因式先保留；括號前的負號要分配到括號內每一項。",
         "en": "Subtract the entire right-hand expression while keeping the common factor. Distribute a minus sign to every term inside its bracket."
        },
        {
         "title": {
          "zh": "抽因式，令乘積等於零",
          "en": "Factorise the zero product"
         },
         "math": "(x+3c)(x-c)=0",
         "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
         "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
        },
        {
         "title": {
          "zh": "每個因式分別等於零",
          "en": "Set each factor equal to zero"
         },
         "math": "x=-3c\\ \\text{or}\\ x=c",
         "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
         "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "B",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "D",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        }
       ],
       "tip": {
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws05-m13",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-07",
      "source": "卷二選擇題 [HKDSE 2022 Paper 2 Q4]",
      "stem": {
       "zh": "設 $t$ 為常數。解方程 $(x-2t)(x-3t)=(6t-x)(x-3t)$。",
       "en": "Let t be a constant. Solve the equation $(x - 2t)(x - 3t) = (6t - x)(x - 3t)$."
      },
      "review": null,
      "options": {
       "A": "$x = 3t$",
       "B": "$x = 6t$",
       "C": "$x = 2t\\ \\text{or}\\ x = 6t$",
       "D": "$x = 3t\\ \\text{or}\\ x = 4t$"
      },
      "solution": {
       "concepts": [
        "ws05-c1",
        "ws05-c2",
        "ws05-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把方程右邊整理成零",
          "en": "First set the right-hand side to zero"
         },
         "math": "(x-3t)((x-2t)-(6t-x))=0",
         "zh": "把右方整塊減到左邊，共同因式先保留；括號前的負號要分配到括號內每一項。",
         "en": "Subtract the entire right-hand expression while keeping the common factor. Distribute a minus sign to every term inside its bracket."
        },
        {
         "title": {
          "zh": "抽因式，令乘積等於零",
          "en": "Factorise the zero product"
         },
         "math": "(x-3t)(2x-8t)=0",
         "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
         "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
        },
        {
         "title": {
          "zh": "每個因式分別等於零",
          "en": "Set each factor equal to zero"
         },
         "math": "x=3t\\ \\text{or}\\ x=4t",
         "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
         "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "B",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "C",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        }
       ],
       "tip": {
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m14",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-08",
      "source": "卷二選擇題 [HKDSE 2022 Paper 2 Q4]",
      "stem": {
       "zh": "設 $h$ 為常數。解方程 $(x+6h)(x+4h)=(8h-x)(x+4h)$。",
       "en": "Let h be a constant. Solve the equation $(x + 6h)(x + 4h) = (8h - x)(x + 4h)$."
      },
      "review": null,
      "options": {
       "A": "$x = 8h$",
       "B": "$x = -4h$",
       "C": "$x = -4h\\ \\text{or}\\ x = h$",
       "D": "$x = -6h\\ \\text{or}\\ x = 8h$"
      },
      "solution": {
       "concepts": [
        "ws05-c1",
        "ws05-c2",
        "ws05-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把方程右邊整理成零",
          "en": "First set the right-hand side to zero"
         },
         "math": "(x+4h)((x+6h)-(8h-x))=0",
         "zh": "把右方整塊減到左邊，共同因式先保留；括號前的負號要分配到括號內每一項。",
         "en": "Subtract the entire right-hand expression while keeping the common factor. Distribute a minus sign to every term inside its bracket."
        },
        {
         "title": {
          "zh": "抽因式，令乘積等於零",
          "en": "Factorise the zero product"
         },
         "math": "(x+4h)(2x-2h)=0",
         "zh": "一個乘積等於零，至少一個因式必須為零；先保留所有因式，不要約走含未知數的部分。",
         "en": "A zero product requires at least one zero factor. Keep every factor instead of cancelling one that contains the unknown."
        },
        {
         "title": {
          "zh": "每個因式分別等於零",
          "en": "Set each factor equal to zero"
         },
         "math": "x=-4h\\ \\text{or}\\ x=h",
         "zh": "分別解每個一次因式；若兩個因式相同，只得到一個重根，並非沒有答案。",
         "en": "Solve each linear factor. Identical factors give a repeated root rather than no solution."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "B",
         "zh": "這只列一個候選值，未必包含所有根；把方程整理成乘積為零，逐個因式檢查。",
         "en": "This lists only one candidate and may omit a root. Factorise to a zero product and check each factor.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        },
        {
         "opt": "D",
         "zh": "把此選項逐項對照題意，會有係數、間距或公式中的倍數未符合；先列式再比較。",
         "en": "Comparing this option with the stated data reveals a coefficient, gap or formula factor mismatch. Form the equation first.",
         "nudge": {
          "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
          "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
         }
        }
       ],
       "tip": {
        "zh": "先把右邊移至零，再抽公因式；不要直接約去可能等於零的含未知數因式。",
        "en": "Move everything to zero, then factorise. Never cancel a factor containing the unknown when it could be zero."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "C",
      "verify": "checked"
     }
    ]
   ]
  },
  {
   "id": "ws05-2",
   "title": {
    "zh": "判別式、代入與根的關係",
    "en": "Discriminants, substitution and root relationships"
   },
   "cards": [
    {
     "id": "ws05-c5",
     "topic": "ws05",
     "title": {
      "zh": "判別式與參數範圍",
      "en": "Discriminant and parameter ranges"
     },
     "goal": {
      "zh": "判別式決定實根的數目。",
      "en": "The discriminant determines the number of real roots."
     },
     "body": {
      "zh": "判別式決定實根的數目。「有實根」包含重根；「相異實根」不包含重根。解參數不等式時，除以負數要反轉方向，並保留二次項係數不為零的限制。{{math:0}}",
      "en": "The discriminant determines the number of real roots. Real roots include a repeated root; distinct roots exclude it. Reverse inequalities when dividing by a negative number and retain the nonzero quadratic coefficient restriction.{{math:0}}"
     },
     "math": [
      "\\Delta=b^2-4ac\n\\Delta>0:\\text{distinct real roots}\n\\Delta=0:\\text{repeated real root}\n\\Delta<0:\\text{no real roots}"
     ],
     "warn": {
      "zh": "不能只見到「實根」便用嚴格大於零；先看題目有沒有說相異或不相等。",
      "en": "Do not use a strictly positive discriminant whenever you see real roots. Check whether the question specifies distinct or unequal roots."
     },
     "recall": {
      "prompt": {
       "zh": "方程 $x^2-6x+k=0$ 沒有實根，條件是？",
       "en": "For $x^2-6x+k=0$ to have no real roots, which condition holds?"
      },
      "options": [
       {
        "math": "k<9"
       },
       {
        "math": "k=9"
       },
       {
        "math": "k>9"
       }
      ],
      "answer": 2,
      "explanation": {
       "zh": "依本卡方法處理並核對原條件，得到 $k>9$。注意保留全部可能解及正確端點。",
       "en": "Apply this card method and check the original conditions to get $k>9$. Retain all possible solutions and the correct endpoints."
      }
     },
     "vocab": [
      {
       "zh": "判別式",
       "en": "discriminant"
      }
     ],
     "figures": [
      {
       "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\" aria-label=\"two distinct real roots\"><defs><marker id=\"ar-ws05-delta--1\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"5.2\" markerHeight=\"5.2\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#221f1c\"/></marker><clipPath id=\"cp-ws05-delta--1\"><rect x=\"22.0\" y=\"22.0\" width=\"216.0\" height=\"216.0\"/></clipPath></defs><g stroke=\"#e9e2da\" stroke-width=\"1\"><line x1=\"22.0\" y1=\"238.0\" x2=\"22.0\" y2=\"22.0\"/><line x1=\"58.0\" y1=\"238.0\" x2=\"58.0\" y2=\"22.0\"/><line x1=\"94.0\" y1=\"238.0\" x2=\"94.0\" y2=\"22.0\"/><line x1=\"166.0\" y1=\"238.0\" x2=\"166.0\" y2=\"22.0\"/><line x1=\"202.0\" y1=\"238.0\" x2=\"202.0\" y2=\"22.0\"/><line x1=\"238.0\" y1=\"238.0\" x2=\"238.0\" y2=\"22.0\"/><line x1=\"22.0\" y1=\"238.0\" x2=\"238.0\" y2=\"238.0\"/><line x1=\"22.0\" y1=\"202.0\" x2=\"238.0\" y2=\"202.0\"/><line x1=\"22.0\" y1=\"130.0\" x2=\"238.0\" y2=\"130.0\"/><line x1=\"22.0\" y1=\"94.0\" x2=\"238.0\" y2=\"94.0\"/><line x1=\"22.0\" y1=\"58.0\" x2=\"238.0\" y2=\"58.0\"/><line x1=\"22.0\" y1=\"22.0\" x2=\"238.0\" y2=\"22.0\"/></g><g stroke=\"#d8cdc0\" stroke-width=\"1\"><line x1=\"130.0\" y1=\"238.0\" x2=\"130.0\" y2=\"22.0\"/><line x1=\"22.0\" y1=\"166.0\" x2=\"238.0\" y2=\"166.0\"/></g><g stroke=\"#b8afa3\" stroke-width=\"1\"><line x1=\"22.0\" y1=\"163.0\" x2=\"22.0\" y2=\"169.0\"/><line x1=\"58.0\" y1=\"163.0\" x2=\"58.0\" y2=\"169.0\"/><line x1=\"94.0\" y1=\"163.0\" x2=\"94.0\" y2=\"169.0\"/><line x1=\"130.0\" y1=\"163.0\" x2=\"130.0\" y2=\"169.0\"/><line x1=\"166.0\" y1=\"163.0\" x2=\"166.0\" y2=\"169.0\"/><line x1=\"202.0\" y1=\"163.0\" x2=\"202.0\" y2=\"169.0\"/><line x1=\"238.0\" y1=\"163.0\" x2=\"238.0\" y2=\"169.0\"/><line x1=\"127.0\" y1=\"238.0\" x2=\"133.0\" y2=\"238.0\"/><line x1=\"127.0\" y1=\"202.0\" x2=\"133.0\" y2=\"202.0\"/><line x1=\"127.0\" y1=\"166.0\" x2=\"133.0\" y2=\"166.0\"/><line x1=\"127.0\" y1=\"130.0\" x2=\"133.0\" y2=\"130.0\"/><line x1=\"127.0\" y1=\"94.0\" x2=\"133.0\" y2=\"94.0\"/><line x1=\"127.0\" y1=\"58.0\" x2=\"133.0\" y2=\"58.0\"/><line x1=\"127.0\" y1=\"22.0\" x2=\"133.0\" y2=\"22.0\"/></g><g stroke=\"#5b544c\" stroke-width=\"1.1\" fill=\"#5b544c\" stroke-linecap=\"round\"><line x1=\"22.0\" y1=\"166.0\" x2=\"238.0\" y2=\"166.0\" marker-end=\"url(#ar-ws05-delta--1)\"/><text x=\"244.0\" y=\"181.0\" font-size=\"12.5\" font-style=\"italic\" fill=\"#5b544c\">x</text><line x1=\"130.0\" y1=\"238.0\" x2=\"130.0\" y2=\"22.0\" marker-end=\"url(#ar-ws05-delta--1)\"/><text x=\"137.0\" y=\"21.0\" font-size=\"12.5\" font-style=\"italic\" fill=\"#5b544c\">y</text></g><polyline points=\"47.2,11.6 48.4,17.0 49.6,22.3 50.7,27.5 51.9,32.7 53.1,37.8 54.3,42.8 55.5,47.7 56.7,52.6 57.8,57.4 59.0,62.1 60.2,66.7 61.4,71.3 62.6,75.7 63.8,80.1 64.9,84.4 66.1,88.7 67.3,92.8 68.5,96.9 69.7,100.9 70.9,104.8 72.0,108.7 73.2,112.5 74.4,116.1 75.6,119.8 76.8,123.3 78.0,126.8 79.1,130.1 80.3,133.4 81.5,136.7 82.7,139.8 83.9,142.9 85.1,145.9 86.2,148.8 87.4,151.6 88.6,154.4 89.8,157.1 91.0,159.7 92.1,162.2 93.3,164.7 94.5,167.0 95.7,169.3 96.9,171.5 98.1,173.7 99.2,175.7 100.4,177.7 101.6,179.6 102.8,181.4 104.0,183.2 105.2,184.9 106.3,186.5 107.5,188.0 108.7,189.4 109.9,190.8 111.1,192.1 112.3,193.3 113.4,194.4 114.6,195.4 115.8,196.4 117.0,197.3 118.2,198.1 119.4,198.9 120.5,199.5 121.7,200.1 122.9,200.6 124.1,201.0 125.3,201.4 126.5,201.7 127.6,201.8 128.8,202.0 130.0,202.0 131.2,202.0 132.4,201.8 133.5,201.7 134.7,201.4 135.9,201.0 137.1,200.6 138.3,200.1 139.5,199.5 140.6,198.9 141.8,198.1 143.0,197.3 144.2,196.4 145.4,195.4 146.6,194.4 147.7,193.3 148.9,192.1 150.1,190.8 151.3,189.4 152.5,188.0 153.7,186.5 154.8,184.9 156.0,183.2 157.2,181.4 158.4,179.6 159.6,177.7 160.8,175.7 161.9,173.7 163.1,171.5 164.3,169.3 165.5,167.0 166.7,164.7 167.9,162.2 169.0,159.7 170.2,157.1 171.4,154.4 172.6,151.6 173.8,148.8 174.9,145.9 176.1,142.9 177.3,139.8 178.5,136.7 179.7,133.4 180.9,130.1 182.0,126.8 183.2,123.3 184.4,119.8 185.6,116.1 186.8,112.5 188.0,108.7 189.1,104.8 190.3,100.9 191.5,96.9 192.7,92.8 193.9,88.7 195.1,84.4 196.2,80.1 197.4,75.7 198.6,71.3 199.8,66.7 201.0,62.1 202.2,57.4 203.3,52.6 204.5,47.7 205.7,42.8 206.9,37.8 208.1,32.7 209.3,27.5 210.4,22.3 211.6,17.0 212.8,11.6\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.8\" stroke-linejoin=\"round\" clip-path=\"url(#cp-ws05-delta--1)\"/><circle cx=\"94.0\" cy=\"166.0\" r=\"4.0\" fill=\"#221f1c\"/><circle cx=\"166.0\" cy=\"166.0\" r=\"4.0\" fill=\"#221f1c\"/><g fill=\"#8a8178\" font-size=\"9.5\" stroke=\"#fff\" stroke-width=\"2.2\" paint-order=\"stroke\"><text x=\"16.8\" y=\"181.0\">-3</text><text x=\"52.8\" y=\"181.0\">-2</text><text x=\"199.4\" y=\"181.0\">2</text><text x=\"111.5\" y=\"241.4\">-2</text><text x=\"111.5\" y=\"205.4\">-1</text><text x=\"116.8\" y=\"133.4\">1</text><text x=\"116.8\" y=\"97.4\">2</text><text x=\"116.8\" y=\"61.4\">3</text><text x=\"116.8\" y=\"25.4\">4</text></g></svg>",
       "caption": {
        "zh": "$y=x^2-1$ 與橫軸相交的情況，對應方程 $x^2-1=0$ 的實根：$\\Delta>0$，兩相異實根。",
        "en": "Intersections of $y=x^2-1$ with the horizontal axis represent real roots of $x^2-1=0$: $\\Delta>0$, two distinct real roots."
       }
      },
      {
       "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\" aria-label=\"two equal real roots\"><defs><marker id=\"ar-ws05-delta-0\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"5.2\" markerHeight=\"5.2\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#221f1c\"/></marker><clipPath id=\"cp-ws05-delta-0\"><rect x=\"22.0\" y=\"22.0\" width=\"216.0\" height=\"216.0\"/></clipPath></defs><g stroke=\"#e9e2da\" stroke-width=\"1\"><line x1=\"22.0\" y1=\"238.0\" x2=\"22.0\" y2=\"22.0\"/><line x1=\"58.0\" y1=\"238.0\" x2=\"58.0\" y2=\"22.0\"/><line x1=\"94.0\" y1=\"238.0\" x2=\"94.0\" y2=\"22.0\"/><line x1=\"166.0\" y1=\"238.0\" x2=\"166.0\" y2=\"22.0\"/><line x1=\"202.0\" y1=\"238.0\" x2=\"202.0\" y2=\"22.0\"/><line x1=\"238.0\" y1=\"238.0\" x2=\"238.0\" y2=\"22.0\"/><line x1=\"22.0\" y1=\"238.0\" x2=\"238.0\" y2=\"238.0\"/><line x1=\"22.0\" y1=\"202.0\" x2=\"238.0\" y2=\"202.0\"/><line x1=\"22.0\" y1=\"130.0\" x2=\"238.0\" y2=\"130.0\"/><line x1=\"22.0\" y1=\"94.0\" x2=\"238.0\" y2=\"94.0\"/><line x1=\"22.0\" y1=\"58.0\" x2=\"238.0\" y2=\"58.0\"/><line x1=\"22.0\" y1=\"22.0\" x2=\"238.0\" y2=\"22.0\"/></g><g stroke=\"#d8cdc0\" stroke-width=\"1\"><line x1=\"130.0\" y1=\"238.0\" x2=\"130.0\" y2=\"22.0\"/><line x1=\"22.0\" y1=\"166.0\" x2=\"238.0\" y2=\"166.0\"/></g><g stroke=\"#b8afa3\" stroke-width=\"1\"><line x1=\"22.0\" y1=\"163.0\" x2=\"22.0\" y2=\"169.0\"/><line x1=\"58.0\" y1=\"163.0\" x2=\"58.0\" y2=\"169.0\"/><line x1=\"94.0\" y1=\"163.0\" x2=\"94.0\" y2=\"169.0\"/><line x1=\"130.0\" y1=\"163.0\" x2=\"130.0\" y2=\"169.0\"/><line x1=\"166.0\" y1=\"163.0\" x2=\"166.0\" y2=\"169.0\"/><line x1=\"202.0\" y1=\"163.0\" x2=\"202.0\" y2=\"169.0\"/><line x1=\"238.0\" y1=\"163.0\" x2=\"238.0\" y2=\"169.0\"/><line x1=\"127.0\" y1=\"238.0\" x2=\"133.0\" y2=\"238.0\"/><line x1=\"127.0\" y1=\"202.0\" x2=\"133.0\" y2=\"202.0\"/><line x1=\"127.0\" y1=\"166.0\" x2=\"133.0\" y2=\"166.0\"/><line x1=\"127.0\" y1=\"130.0\" x2=\"133.0\" y2=\"130.0\"/><line x1=\"127.0\" y1=\"94.0\" x2=\"133.0\" y2=\"94.0\"/><line x1=\"127.0\" y1=\"58.0\" x2=\"133.0\" y2=\"58.0\"/><line x1=\"127.0\" y1=\"22.0\" x2=\"133.0\" y2=\"22.0\"/></g><g stroke=\"#5b544c\" stroke-width=\"1.1\" fill=\"#5b544c\" stroke-linecap=\"round\"><line x1=\"22.0\" y1=\"166.0\" x2=\"238.0\" y2=\"166.0\" marker-end=\"url(#ar-ws05-delta-0)\"/><text x=\"244.0\" y=\"181.0\" font-size=\"12.5\" font-style=\"italic\" fill=\"#5b544c\">x</text><line x1=\"130.0\" y1=\"238.0\" x2=\"130.0\" y2=\"22.0\" marker-end=\"url(#ar-ws05-delta-0)\"/><text x=\"137.0\" y=\"21.0\" font-size=\"12.5\" font-style=\"italic\" fill=\"#5b544c\">y</text></g><polyline points=\"47.2,-24.4 48.4,-19.0 49.6,-13.7 50.7,-8.5 51.9,-3.3 53.1,1.8 54.3,6.8 55.5,11.7 56.7,16.6 57.8,21.4 59.0,26.1 60.2,30.7 61.4,35.3 62.6,39.7 63.8,44.1 64.9,48.4 66.1,52.7 67.3,56.8 68.5,60.9 69.7,64.9 70.9,68.8 72.0,72.7 73.2,76.5 74.4,80.1 75.6,83.8 76.8,87.3 78.0,90.8 79.1,94.1 80.3,97.4 81.5,100.7 82.7,103.8 83.9,106.9 85.1,109.9 86.2,112.8 87.4,115.6 88.6,118.4 89.8,121.1 91.0,123.7 92.1,126.2 93.3,128.7 94.5,131.0 95.7,133.3 96.9,135.5 98.1,137.7 99.2,139.7 100.4,141.7 101.6,143.6 102.8,145.4 104.0,147.2 105.2,148.9 106.3,150.5 107.5,152.0 108.7,153.4 109.9,154.8 111.1,156.1 112.3,157.3 113.4,158.4 114.6,159.4 115.8,160.4 117.0,161.3 118.2,162.1 119.4,162.9 120.5,163.5 121.7,164.1 122.9,164.6 124.1,165.0 125.3,165.4 126.5,165.7 127.6,165.8 128.8,166.0 130.0,166.0 131.2,166.0 132.4,165.8 133.5,165.7 134.7,165.4 135.9,165.0 137.1,164.6 138.3,164.1 139.5,163.5 140.6,162.9 141.8,162.1 143.0,161.3 144.2,160.4 145.4,159.4 146.6,158.4 147.7,157.3 148.9,156.1 150.1,154.8 151.3,153.4 152.5,152.0 153.7,150.5 154.8,148.9 156.0,147.2 157.2,145.4 158.4,143.6 159.6,141.7 160.8,139.7 161.9,137.7 163.1,135.5 164.3,133.3 165.5,131.0 166.7,128.7 167.9,126.2 169.0,123.7 170.2,121.1 171.4,118.4 172.6,115.6 173.8,112.8 174.9,109.9 176.1,106.9 177.3,103.8 178.5,100.7 179.7,97.4 180.9,94.1 182.0,90.8 183.2,87.3 184.4,83.8 185.6,80.1 186.8,76.5 188.0,72.7 189.1,68.8 190.3,64.9 191.5,60.9 192.7,56.8 193.9,52.7 195.1,48.4 196.2,44.1 197.4,39.7 198.6,35.3 199.8,30.7 201.0,26.1 202.2,21.4 203.3,16.6 204.5,11.7 205.7,6.8 206.9,1.8 208.1,-3.3 209.3,-8.5 210.4,-13.7 211.6,-19.0 212.8,-24.4\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.8\" stroke-linejoin=\"round\" clip-path=\"url(#cp-ws05-delta-0)\"/><circle cx=\"130.0\" cy=\"166.0\" r=\"4.0\" fill=\"#221f1c\"/><g fill=\"#8a8178\" font-size=\"9.5\" stroke=\"#fff\" stroke-width=\"2.2\" paint-order=\"stroke\"><text x=\"16.8\" y=\"181.0\">-3</text><text x=\"52.8\" y=\"181.0\">-2</text><text x=\"88.8\" y=\"181.0\">-1</text><text x=\"163.4\" y=\"181.0\">1</text><text x=\"199.4\" y=\"181.0\">2</text><text x=\"111.5\" y=\"241.4\">-2</text><text x=\"111.5\" y=\"205.4\">-1</text><text x=\"116.8\" y=\"133.4\">1</text><text x=\"116.8\" y=\"97.4\">2</text><text x=\"116.8\" y=\"61.4\">3</text><text x=\"116.8\" y=\"25.4\">4</text></g></svg>",
       "caption": {
        "zh": "$y=x^2$ 與橫軸相交的情況，對應方程 $x^2=0$ 的實根：$\\Delta=0$，兩相等實根。",
        "en": "Intersections of $y=x^2$ with the horizontal axis represent real roots of $x^2=0$: $\\Delta=0$, two equal real roots."
       }
      },
      {
       "svg": "<svg viewBox=\"0 0 260 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"'STIX Two Text', 'Source Serif 4', Georgia, 'Noto Sans TC', 'Microsoft JhengHei', serif\" role=\"img\" aria-label=\"no real roots\"><defs><marker id=\"ar-ws05-delta-1\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"5.2\" markerHeight=\"5.2\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#221f1c\"/></marker><clipPath id=\"cp-ws05-delta-1\"><rect x=\"22.0\" y=\"22.0\" width=\"216.0\" height=\"216.0\"/></clipPath></defs><g stroke=\"#e9e2da\" stroke-width=\"1\"><line x1=\"22.0\" y1=\"238.0\" x2=\"22.0\" y2=\"22.0\"/><line x1=\"58.0\" y1=\"238.0\" x2=\"58.0\" y2=\"22.0\"/><line x1=\"94.0\" y1=\"238.0\" x2=\"94.0\" y2=\"22.0\"/><line x1=\"166.0\" y1=\"238.0\" x2=\"166.0\" y2=\"22.0\"/><line x1=\"202.0\" y1=\"238.0\" x2=\"202.0\" y2=\"22.0\"/><line x1=\"238.0\" y1=\"238.0\" x2=\"238.0\" y2=\"22.0\"/><line x1=\"22.0\" y1=\"238.0\" x2=\"238.0\" y2=\"238.0\"/><line x1=\"22.0\" y1=\"202.0\" x2=\"238.0\" y2=\"202.0\"/><line x1=\"22.0\" y1=\"130.0\" x2=\"238.0\" y2=\"130.0\"/><line x1=\"22.0\" y1=\"94.0\" x2=\"238.0\" y2=\"94.0\"/><line x1=\"22.0\" y1=\"58.0\" x2=\"238.0\" y2=\"58.0\"/><line x1=\"22.0\" y1=\"22.0\" x2=\"238.0\" y2=\"22.0\"/></g><g stroke=\"#d8cdc0\" stroke-width=\"1\"><line x1=\"130.0\" y1=\"238.0\" x2=\"130.0\" y2=\"22.0\"/><line x1=\"22.0\" y1=\"166.0\" x2=\"238.0\" y2=\"166.0\"/></g><g stroke=\"#b8afa3\" stroke-width=\"1\"><line x1=\"22.0\" y1=\"163.0\" x2=\"22.0\" y2=\"169.0\"/><line x1=\"58.0\" y1=\"163.0\" x2=\"58.0\" y2=\"169.0\"/><line x1=\"94.0\" y1=\"163.0\" x2=\"94.0\" y2=\"169.0\"/><line x1=\"130.0\" y1=\"163.0\" x2=\"130.0\" y2=\"169.0\"/><line x1=\"166.0\" y1=\"163.0\" x2=\"166.0\" y2=\"169.0\"/><line x1=\"202.0\" y1=\"163.0\" x2=\"202.0\" y2=\"169.0\"/><line x1=\"238.0\" y1=\"163.0\" x2=\"238.0\" y2=\"169.0\"/><line x1=\"127.0\" y1=\"238.0\" x2=\"133.0\" y2=\"238.0\"/><line x1=\"127.0\" y1=\"202.0\" x2=\"133.0\" y2=\"202.0\"/><line x1=\"127.0\" y1=\"166.0\" x2=\"133.0\" y2=\"166.0\"/><line x1=\"127.0\" y1=\"130.0\" x2=\"133.0\" y2=\"130.0\"/><line x1=\"127.0\" y1=\"94.0\" x2=\"133.0\" y2=\"94.0\"/><line x1=\"127.0\" y1=\"58.0\" x2=\"133.0\" y2=\"58.0\"/><line x1=\"127.0\" y1=\"22.0\" x2=\"133.0\" y2=\"22.0\"/></g><g stroke=\"#5b544c\" stroke-width=\"1.1\" fill=\"#5b544c\" stroke-linecap=\"round\"><line x1=\"22.0\" y1=\"166.0\" x2=\"238.0\" y2=\"166.0\" marker-end=\"url(#ar-ws05-delta-1)\"/><text x=\"244.0\" y=\"181.0\" font-size=\"12.5\" font-style=\"italic\" fill=\"#5b544c\">x</text><line x1=\"130.0\" y1=\"238.0\" x2=\"130.0\" y2=\"22.0\" marker-end=\"url(#ar-ws05-delta-1)\"/><text x=\"137.0\" y=\"21.0\" font-size=\"12.5\" font-style=\"italic\" fill=\"#5b544c\">y</text></g><polyline points=\"47.2,-60.4 48.4,-55.0 49.6,-49.7 50.7,-44.5 51.9,-39.3 53.1,-34.2 54.3,-29.2 55.5,-24.3 56.7,-19.4 57.8,-14.6 59.0,-9.9 60.2,-5.3 61.4,-0.7 62.6,3.7 63.8,8.1 64.9,12.4 66.1,16.7 67.3,20.8 68.5,24.9 69.7,28.9 70.9,32.8 72.0,36.7 73.2,40.5 74.4,44.1 75.6,47.8 76.8,51.3 78.0,54.8 79.1,58.1 80.3,61.4 81.5,64.7 82.7,67.8 83.9,70.9 85.1,73.9 86.2,76.8 87.4,79.6 88.6,82.4 89.8,85.1 91.0,87.7 92.1,90.2 93.3,92.7 94.5,95.0 95.7,97.3 96.9,99.5 98.1,101.7 99.2,103.7 100.4,105.7 101.6,107.6 102.8,109.4 104.0,111.2 105.2,112.9 106.3,114.5 107.5,116.0 108.7,117.4 109.9,118.8 111.1,120.1 112.3,121.3 113.4,122.4 114.6,123.4 115.8,124.4 117.0,125.3 118.2,126.1 119.4,126.9 120.5,127.5 121.7,128.1 122.9,128.6 124.1,129.0 125.3,129.4 126.5,129.7 127.6,129.8 128.8,130.0 130.0,130.0 131.2,130.0 132.4,129.8 133.5,129.7 134.7,129.4 135.9,129.0 137.1,128.6 138.3,128.1 139.5,127.5 140.6,126.9 141.8,126.1 143.0,125.3 144.2,124.4 145.4,123.4 146.6,122.4 147.7,121.3 148.9,120.1 150.1,118.8 151.3,117.4 152.5,116.0 153.7,114.5 154.8,112.9 156.0,111.2 157.2,109.4 158.4,107.6 159.6,105.7 160.8,103.7 161.9,101.7 163.1,99.5 164.3,97.3 165.5,95.0 166.7,92.7 167.9,90.2 169.0,87.7 170.2,85.1 171.4,82.4 172.6,79.6 173.8,76.8 174.9,73.9 176.1,70.9 177.3,67.8 178.5,64.7 179.7,61.4 180.9,58.1 182.0,54.8 183.2,51.3 184.4,47.8 185.6,44.1 186.8,40.5 188.0,36.7 189.1,32.8 190.3,28.9 191.5,24.9 192.7,20.8 193.9,16.7 195.1,12.4 196.2,8.1 197.4,3.7 198.6,-0.7 199.8,-5.3 201.0,-9.9 202.2,-14.6 203.3,-19.4 204.5,-24.3 205.7,-29.2 206.9,-34.2 208.1,-39.3 209.3,-44.5 210.4,-49.7 211.6,-55.0 212.8,-60.4\" fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.8\" stroke-linejoin=\"round\" clip-path=\"url(#cp-ws05-delta-1)\"/><g fill=\"#8a8178\" font-size=\"9.5\" stroke=\"#fff\" stroke-width=\"2.2\" paint-order=\"stroke\"><text x=\"16.8\" y=\"181.0\">-3</text><text x=\"52.8\" y=\"181.0\">-2</text><text x=\"88.8\" y=\"181.0\">-1</text><text x=\"163.4\" y=\"181.0\">1</text><text x=\"199.4\" y=\"181.0\">2</text><text x=\"111.5\" y=\"241.4\">-2</text><text x=\"111.5\" y=\"205.4\">-1</text><text x=\"116.8\" y=\"133.4\">1</text><text x=\"116.8\" y=\"97.4\">2</text><text x=\"116.8\" y=\"61.4\">3</text><text x=\"116.8\" y=\"25.4\">4</text></g></svg>",
       "caption": {
        "zh": "$y=x^2+1$ 與橫軸相交的情況，對應方程 $x^2+1=0$ 的實根：$\\Delta<0$，沒有實根。",
        "en": "Intersections of $y=x^2+1$ with the horizontal axis represent real roots of $x^2+1=0$: $\\Delta<0$, no real roots."
       }
      }
     ]
    },
    {
     "id": "ws05-c6",
     "topic": "ws05",
     "title": {
      "zh": "已知一個根：整塊代入",
      "en": "A given root: substitute a whole block"
     },
     "goal": {
      "zh": "一個數是根，表示代入後方程成立。",
      "en": "A root satisfies its equation."
     },
     "body": {
      "zh": "一個數是根，表示代入後方程成立。目標式往往是平方項與一次項的某個倍數，先移走常數，再整塊代入，比先求根簡單。{{math:0}}",
      "en": "A root satisfies its equation. The target is often a multiple of the quadratic and linear terms. Move the constant, then substitute the whole block instead of solving for the root.{{math:0}}"
     },
     "math": [
      "3\\alpha^2-2\\alpha-4=0\n3\\alpha^2-2\\alpha=4\n6\\alpha^2-4\\alpha=2(4)=8"
     ],
     "warn": {
      "zh": "目標的兩個係數都要有同一個倍數；不能只比較平方項便忽略一次項的符號。",
      "en": "Both target coefficients must share the same multiplier. Do not compare only the squared term while ignoring the linear sign."
     },
     "recall": {
      "prompt": {
       "zh": "若 $3\\alpha^2-2\\alpha=4$，求 $-9\\alpha^2+6\\alpha$。",
       "en": "If $3\\alpha^2-2\\alpha=4$, find $-9\\alpha^2+6\\alpha$."
      },
      "options": [
       {
        "math": "12"
       },
       {
        "math": "-12"
       },
       {
        "math": "-4"
       }
      ],
      "answer": 1,
      "explanation": {
       "zh": "依本卡方法處理並核對原條件，得到 $-12$。注意保留全部可能解及正確端點。",
       "en": "Apply this card method and check the original conditions to get $-12$. Retain all possible solutions and the correct endpoints."
      }
     },
     "vocab": [
      {
       "zh": "方程的一個根",
       "en": "a root of an equation"
      }
     ]
    },
    {
     "id": "ws05-c7",
     "topic": "ws05",
     "title": {
      "zh": "根之和與積：不用先解兩個根",
      "en": "Sum and product: avoid solving individual roots"
     },
     "goal": {
      "zh": "兩根的和與積可由方程係數直接讀取。",
      "en": "Read the root sum and product directly from the coefficients."
     },
     "body": {
      "zh": "兩根的和與積可由方程係數直接讀取。把平方和或移位乘積展開成根之和與積，就能代入計算；根名與係數名要清楚分開。{{math:0}}",
      "en": "Read the root sum and product directly from the coefficients. Rewrite a sum of squares or shifted product using them, then substitute. Keep the root names separate from coefficient names.{{math:0}}"
     },
     "math": [
      "S=\\alpha+\\beta=-\\frac{b}{a}\nP=\\alpha\\beta=\\frac{c}{a}\n\\alpha^2+\\beta^2=S^2-2P\n(\\alpha-t)(\\beta-t)=P-tS+t^2"
     ],
     "warn": {
      "zh": "根之和有負號，根之積沒有額外負號；平方和不是根之和直接平方，還要減去兩倍根之積。",
      "en": "The sum carries a minus sign; the product does not add one. A sum of squares subtracts twice the product from the squared sum."
     },
     "recall": {
      "prompt": {
       "zh": "若兩根的和是 $3$、積是 $3/2$，平方和是？",
       "en": "If the roots have sum $3$ and product $3/2$, what is their sum of squares?"
      },
      "options": [
       {
        "math": "9"
       },
       {
        "math": "12"
       },
       {
        "math": "6"
       }
      ],
      "answer": 2,
      "explanation": {
       "zh": "依本卡方法處理並核對原條件，得到 $6$。注意保留全部可能解及正確端點。",
       "en": "Apply this card method and check the original conditions to get $6$. Retain all possible solutions and the correct endpoints."
      }
     },
     "vocab": [
      {
       "zh": "根之和與積",
       "en": "sum and product of roots"
      }
     ],
     "translate": {
      "caption": {
       "zh": "由英文目標辨認恆等式",
       "en": "Read the target identity"
      },
      "rows": [
       {
        "clue": {
         "zh": "根之和",
         "en": "sum of roots"
        },
        "math": "\\alpha+\\beta=-b/a"
       },
       {
        "clue": {
         "zh": "根之積",
         "en": "product of roots"
        },
        "math": "\\alpha\\beta=c/a"
       },
       {
        "clue": {
         "zh": "平方和",
         "en": "sum of squares"
        },
        "math": "\\alpha^2+\\beta^2=S^2-2P"
       }
      ]
     }
    }
   ],
   "long": [
    {
     "id": "eph-ws05-key06",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E27",
     "source": "概念重點 · 基礎示範",
     "stem": {
      "zh": "考慮方程 $4x^2-3x-5=0$。",
      "en": "Consider the quadratic equation $4x^2-3x-5=0$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "parts": [
      {
       "label": "(a)",
       "zh": "證明方程有兩不相等實根。",
       "en": "Show that the equation has two unequal real roots.",
       "text": "Show that the equation has two unequal real roots.",
       "marks": 0
      },
      {
       "label": "(b)",
       "zh": "若 $\\beta$ 是方程的根，求 $-8\\beta^2+6\\beta$。",
       "en": "If $\\beta$ is a root, find $-8\\beta^2+6\\beta$.",
       "text": "If $\\beta$ is a root, find $-8\\beta^2+6\\beta$.",
       "marks": 0
      }
     ],
     "solution": {
      "concepts": [
       "ws05-c5",
       "ws05-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "整理後計算判別式",
         "en": "Calculate the discriminant"
        },
        "math": "4x^2-3x-5=0\\quad\\Rightarrow\\quad\\Delta=(-3)^2-4(4)(-5)=89",
        "zh": "先令右邊等於零，才抄下三個帶符號的係數；常數移項後符號可能改變。",
        "en": "Set the right side to zero before reading the signed coefficients. Moving a constant across may change its sign."
       },
       {
        "title": {
         "zh": "以判別式的符號判斷根",
         "en": "Classify roots by the sign"
        },
        "math": "\\Delta=89>0\\quad\\Rightarrow\\quad\\text{two distinct real roots}",
        "zh": "判別式大於零代表兩相異實根，等於零代表重根，小於零代表沒有實根；本題為兩相異實根。",
        "en": "A positive discriminant gives distinct real roots, zero gives a repeated root, and negative gives no real roots. This equation has two distinct real roots."
       },
       {
        "title": {
         "zh": "把根代回原方程",
         "en": "Substitute the root into the equation"
        },
        "math": "4\\beta^2-3\\beta-5=0\\quad\\Rightarrow\\quad 4\\beta^2-3\\beta=5",
        "zh": "根的意思是代入後方程成立；把常數移到右邊，先保留平方與一次項的整塊關係。",
        "en": "A root makes the equation true. Move the constant across and keep the quadratic and linear terms together."
       },
       {
        "title": {
         "zh": "找出整塊的倍數",
         "en": "Match the common multiple"
        },
        "math": "-8\\beta^2+6\\beta=-2(4\\beta^2-3\\beta)=-10",
        "zh": "目標式的平方與一次項係數同時是原關係的相同倍數；整塊代入後才處理最後常數。",
        "en": "Both target coefficients share the same multiplier of the root relation. Substitute the whole block before adding any final constant."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "根代入原方程會等於零；先把平方與一次項湊成題目要的倍數，不必先求出根。",
        "en": "A root satisfies the equation. Match the requested quadratic and linear terms as a multiple; there is no need to solve for the root."
       }
      ],
      "tip": {
       "zh": "根代入原方程會等於零；先把平方與一次項湊成題目要的倍數，不必先求出根。",
       "en": "A root satisfies the equation. Match the requested quadratic and linear terms as a multiple; there is no need to solve for the root."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "\\Delta=-4,\\ \\text{no real roots}",
        "\\Delta=25,\\ \\text{two distinct real roots}",
        "\\Delta=89,\\ \\text{two distinct real roots}",
        "\\Delta=0,\\ \\text{two equal real roots}"
       ],
       "answer": "C"
      },
      {
       "part": "(b)",
       "options": [
        "-9",
        "-11",
        "-10",
        "10"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws05-key07",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E28",
     "source": "概念重點 · 基礎示範",
     "stem": {
      "zh": "考慮方程 $3x^2-6x+k=0$，其中 $k$ 為常數。按各小題條件求 $k$ 的範圍。",
      "en": "Consider the quadratic equation $3x^2-6x+k=0$, where k is a constant. Find the range of values of k in each case."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "parts": [
      {
       "label": "(i)",
       "zh": "方程沒有實根。",
       "en": "The equation has no real roots.",
       "text": "The equation has no real roots.",
       "marks": 0
      },
      {
       "label": "(ii)",
       "zh": "方程有實根。",
       "en": "The equation has real roots.",
       "text": "The equation has real roots.",
       "marks": 0
      }
     ],
     "solution": {
      "concepts": [
       "ws05-c5"
      ],
      "steps": [
       {
        "title": {
         "zh": "先選正確的判別式條件",
         "en": "Choose the discriminant condition"
        },
        "math": "\\Delta<0",
        "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
        "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
       },
       {
        "title": {
         "zh": "連符號代入三個係數",
         "en": "Substitute all three signed coefficients"
        },
        "math": "\\Delta=(-6)^2-4(3)(k)<0",
        "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
        "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs."
       },
       {
        "title": {
         "zh": "展開並合併常數項",
         "en": "Expand and combine constants"
        },
        "math": "36-12k<0",
        "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
        "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
       },
       {
        "title": {
         "zh": "求參數並檢查端點",
         "en": "Solve for the parameter and endpoints"
        },
        "math": "k>3",
        "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
        "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots."
       },
       {
        "title": {
         "zh": "先選正確的判別式條件",
         "en": "Choose the discriminant condition"
        },
        "math": "\\Delta\\ge0",
        "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
        "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
       },
       {
        "title": {
         "zh": "連符號代入三個係數",
         "en": "Substitute all three signed coefficients"
        },
        "math": "\\Delta=(-6)^2-4(3)(k)\\ge0",
        "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
        "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs."
       },
       {
        "title": {
         "zh": "展開並合併常數項",
         "en": "Expand and combine constants"
        },
        "math": "36-12k\\ge0",
        "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
        "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
       },
       {
        "title": {
         "zh": "求參數並檢查端點",
         "en": "Solve for the parameter and endpoints"
        },
        "math": "k\\le3",
        "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
        "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       {
        "label": "二次項與端點",
        "labelEn": "Quadratic term and endpoints",
        "zh": "二次項係數不能為零。「有實根」包含重根；「兩相異實根」則不包含判別式為零的邊界。",
        "en": "The quadratic coefficient must be nonzero. Real roots include a repeated root; distinct real roots exclude the zero-discriminant boundary."
       }
      ],
      "tip": {
       "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
       "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(i)",
       "options": [
        "k<3",
        "k\\ge 3",
        "k>3+1",
        "k>3"
       ],
       "answer": "D"
      },
      {
       "part": "(ii)",
       "options": [
        "k\\ge3",
        "k\\le3+1",
        "k\\le3+4",
        "k\\le3"
       ],
       "answer": "D"
      }
     ]
    },
    {
     "id": "eph-ws05-key08",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E29",
     "source": "概念重點 · 基礎示範",
     "stem": {
      "zh": "設 $\\alpha,\\beta$ 是方程 $2x^2-6x+3=0$ 的兩根，求下列各式。",
      "en": "Let $\\alpha,\\beta$ be the roots of $2x^2-6x+3=0$. Find the following."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "parts": [
      {
       "label": "(i)",
       "zh": "$(\\alpha-1)(\\beta-1)$",
       "en": "$(\\alpha-1)(\\beta-1)$",
       "text": "$(\\alpha-1)(\\beta-1)$",
       "marks": 0
      },
      {
       "label": "(ii)",
       "zh": "$\\alpha^2+\\beta^2$",
       "en": "$\\alpha^2+\\beta^2$",
       "text": "$\\alpha^2+\\beta^2$",
       "marks": 0
      }
     ],
     "solution": {
      "concepts": [
       "ws05-c7"
      ],
      "steps": [
       {
        "title": {
         "zh": "先寫兩根的和與積",
         "en": "Write the sum and product"
        },
        "math": "\\alpha+\\beta=-\\frac{-6}{2}=3,\\quad\\alpha\\beta=\\frac{3}{2}=\\frac{3}{2}",
        "zh": "根之和是一次項係數的相反數除以二次項係數；根之積是常數項除以二次項係數。",
        "en": "The sum is minus the linear coefficient divided by the quadratic coefficient. The product is the constant divided by the quadratic coefficient."
       },
       {
        "title": {
         "zh": "把目標改寫成和與積",
         "en": "Rewrite the target using sum and product"
        },
        "math": "(\\alpha-1)(\\beta-1)=\\alpha\\beta-(\\alpha+\\beta)+1",
        "zh": "先用恆等式整理目標，令它只包含根之和與根之積，便不必各自求出兩個根。",
        "en": "Use an identity to express the target entirely through the sum and product, avoiding the need to solve for the individual roots."
       },
       {
        "title": {
         "zh": "整塊代入並化簡",
         "en": "Substitute the whole expressions"
        },
        "math": "\\alpha\\beta-(\\alpha+\\beta)+1=\\frac{3}{2}-(3)+1=-\\frac{1}{2}",
        "zh": "把和與積各自加括號後代入；減去負數要變加，平方則要包括整個根之和。",
        "en": "Bracket the substituted sum and product. Subtracting a negative changes to addition, and the square applies to the entire sum."
       },
       {
        "title": {
         "zh": "先寫兩根的和與積",
         "en": "Write the sum and product"
        },
        "math": "\\alpha+\\beta=-\\frac{-6}{2}=3,\\quad\\alpha\\beta=\\frac{3}{2}=\\frac{3}{2}",
        "zh": "根之和是一次項係數的相反數除以二次項係數；根之積是常數項除以二次項係數。",
        "en": "The sum is minus the linear coefficient divided by the quadratic coefficient. The product is the constant divided by the quadratic coefficient."
       },
       {
        "title": {
         "zh": "把目標改寫成和與積",
         "en": "Rewrite the target using sum and product"
        },
        "math": "\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta",
        "zh": "先用恆等式整理目標，令它只包含根之和與根之積，便不必各自求出兩個根。",
        "en": "Use an identity to express the target entirely through the sum and product, avoiding the need to solve for the individual roots."
       },
       {
        "title": {
         "zh": "整塊代入並化簡",
         "en": "Substitute the whole expressions"
        },
        "math": "(\\alpha+\\beta)^2-2\\alpha\\beta=(3)^2-2(\\frac{3}{2})=6",
        "zh": "把和與積各自加括號後代入；減去負數要變加，平方則要包括整個根之和。",
        "en": "Bracket the substituted sum and product. Subtracting a negative changes to addition, and the square applies to the entire sum."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
        "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
       }
      ],
      "tip": {
       "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
       "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(i)",
       "options": [
        "-\\frac{1}{2}",
        "-\\frac{1}{2}+1",
        "-\\frac{1}{2}-1",
        "-(-\\frac{1}{2})"
       ],
       "answer": "A"
      },
      {
       "part": "(ii)",
       "options": [
        "6",
        "-6",
        "7",
        "5"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws05-a13",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E18",
     "source": "基礎練習",
     "stem": {
      "zh": "若 $\\alpha$ 是方程 $3x^{2}-2x-4=0$ 的根，求下列各式的值。",
      "en": "If $\\alpha$ is a root of the quadratic equation $3x^{2}-2x-4=0$, find the values of"
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "parts": [
      {
       "label": "(a)",
       "zh": "$6\\alpha^2-4\\alpha$",
       "en": "$6\\alpha^2-4\\alpha$",
       "text": "$6\\alpha^2-4\\alpha$",
       "marks": 0
      },
      {
       "label": "(b)",
       "zh": "$-9\\alpha^2+6\\alpha$",
       "en": "$-9\\alpha^2+6\\alpha$",
       "text": "$-9\\alpha^2+6\\alpha$",
       "marks": 0
      }
     ],
     "solution": {
      "concepts": [
       "ws05-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把根代回原方程",
         "en": "Substitute the root into the equation"
        },
        "math": "3\\alpha^2-2\\alpha-4=0\\quad\\Rightarrow\\quad 3\\alpha^2-2\\alpha=4",
        "zh": "根的意思是代入後方程成立；把常數移到右邊，先保留平方與一次項的整塊關係。",
        "en": "A root makes the equation true. Move the constant across and keep the quadratic and linear terms together."
       },
       {
        "title": {
         "zh": "找出整塊的倍數",
         "en": "Match the common multiple"
        },
        "math": "6\\alpha^2-4\\alpha=2(3\\alpha^2-2\\alpha)=8",
        "zh": "目標式的平方與一次項係數同時是原關係的相同倍數；整塊代入後才處理最後常數。",
        "en": "Both target coefficients share the same multiplier of the root relation. Substitute the whole block before adding any final constant."
       },
       {
        "title": {
         "zh": "把根代回原方程",
         "en": "Substitute the root into the equation"
        },
        "math": "3\\alpha^2-2\\alpha-4=0\\quad\\Rightarrow\\quad 3\\alpha^2-2\\alpha=4",
        "zh": "根的意思是代入後方程成立；把常數移到右邊，先保留平方與一次項的整塊關係。",
        "en": "A root makes the equation true. Move the constant across and keep the quadratic and linear terms together."
       },
       {
        "title": {
         "zh": "找出整塊的倍數",
         "en": "Match the common multiple"
        },
        "math": "-9\\alpha^2+6\\alpha=-3(3\\alpha^2-2\\alpha)=-12",
        "zh": "目標式的平方與一次項係數同時是原關係的相同倍數；整塊代入後才處理最後常數。",
        "en": "Both target coefficients share the same multiplier of the root relation. Substitute the whole block before adding any final constant."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "根代入原方程會等於零；先把平方與一次項湊成題目要的倍數，不必先求出根。",
        "en": "A root satisfies the equation. Match the requested quadratic and linear terms as a multiple; there is no need to solve for the root."
       }
      ],
      "tip": {
       "zh": "根代入原方程會等於零；先把平方與一次項湊成題目要的倍數，不必先求出根。",
       "en": "A root satisfies the equation. Match the requested quadratic and linear terms as a multiple; there is no need to solve for the root."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "7",
        "8",
        "-8",
        "9"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "-13",
        "-12",
        "12",
        "-11"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws05-a14",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E19",
     "source": "基礎練習",
     "stem": {
      "zh": "若 $\\beta$ 是方程 $-5x^{2}-4x+6=0$ 的根，求下列各式的值。",
      "en": "If $\\beta$ is a root of the quadratic equation $-5x^{2}-4x+6=0$, find the values of"
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "parts": [
      {
       "label": "(a)",
       "zh": "$-15\\beta^2-12\\beta$",
       "en": "$-15\\beta^2-12\\beta$",
       "text": "$-15\\beta^2-12\\beta$",
       "marks": 0
      },
      {
       "label": "(b)",
       "zh": "$20\\beta^2+16\\beta$",
       "en": "$20\\beta^2+16\\beta$",
       "text": "$20\\beta^2+16\\beta$",
       "marks": 0
      }
     ],
     "solution": {
      "concepts": [
       "ws05-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把根代回原方程",
         "en": "Substitute the root into the equation"
        },
        "math": "-5\\beta^2-4\\beta+6=0\\quad\\Rightarrow\\quad -5\\beta^2-4\\beta=-6",
        "zh": "根的意思是代入後方程成立；把常數移到右邊，先保留平方與一次項的整塊關係。",
        "en": "A root makes the equation true. Move the constant across and keep the quadratic and linear terms together."
       },
       {
        "title": {
         "zh": "找出整塊的倍數",
         "en": "Match the common multiple"
        },
        "math": "-15\\beta^2-12\\beta=3(-5\\beta^2-4\\beta)=-18",
        "zh": "目標式的平方與一次項係數同時是原關係的相同倍數；整塊代入後才處理最後常數。",
        "en": "Both target coefficients share the same multiplier of the root relation. Substitute the whole block before adding any final constant."
       },
       {
        "title": {
         "zh": "把根代回原方程",
         "en": "Substitute the root into the equation"
        },
        "math": "-5\\beta^2-4\\beta+6=0\\quad\\Rightarrow\\quad -5\\beta^2-4\\beta=-6",
        "zh": "根的意思是代入後方程成立；把常數移到右邊，先保留平方與一次項的整塊關係。",
        "en": "A root makes the equation true. Move the constant across and keep the quadratic and linear terms together."
       },
       {
        "title": {
         "zh": "找出整塊的倍數",
         "en": "Match the common multiple"
        },
        "math": "20\\beta^2+16\\beta=-4(-5\\beta^2-4\\beta)=24",
        "zh": "目標式的平方與一次項係數同時是原關係的相同倍數；整塊代入後才處理最後常數。",
        "en": "Both target coefficients share the same multiplier of the root relation. Substitute the whole block before adding any final constant."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "根代入原方程會等於零；先把平方與一次項湊成題目要的倍數，不必先求出根。",
        "en": "A root satisfies the equation. Match the requested quadratic and linear terms as a multiple; there is no need to solve for the root."
       }
      ],
      "tip": {
       "zh": "根代入原方程會等於零；先把平方與一次項湊成題目要的倍數，不必先求出根。",
       "en": "A root satisfies the equation. Match the requested quadratic and linear terms as a multiple; there is no need to solve for the root."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "-17",
        "-19",
        "-18",
        "18"
       ],
       "answer": "C"
      },
      {
       "part": "(b)",
       "options": [
        "25",
        "23",
        "24",
        "-24"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws05-a15",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E20",
     "source": "基礎練習",
     "stem": {
      "zh": "求判別式，從而判斷方程 $4x^{2}-12x+9=0$ 的根的性質。",
      "en": "Find the discriminant and hence determine the nature of the roots of $4x^{2}-12x+9=0$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c5"
      ],
      "steps": [
       {
        "title": {
         "zh": "整理後計算判別式",
         "en": "Calculate the discriminant"
        },
        "math": "4x^{2}-12x+9=0\\quad\\Rightarrow\\quad\\Delta=(-12)^2-4(4)(9)=0",
        "zh": "先令右邊等於零，才抄下三個帶符號的係數；常數移項後符號可能改變。",
        "en": "Set the right side to zero before reading the signed coefficients. Moving a constant across may change its sign."
       },
       {
        "title": {
         "zh": "以判別式的符號判斷根",
         "en": "Classify roots by the sign"
        },
        "math": "\\Delta=0\\quad\\Rightarrow\\quad\\text{two equal real roots}",
        "zh": "判別式大於零代表兩相異實根，等於零代表重根，小於零代表沒有實根；本題為兩相等實根。",
        "en": "A positive discriminant gives distinct real roots, zero gives a repeated root, and negative gives no real roots. This equation has two equal real roots."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       {
        "label": "二次項與端點",
        "labelEn": "Quadratic term and endpoints",
        "zh": "二次項係數不能為零。「有實根」包含重根；「兩相異實根」則不包含判別式為零的邊界。",
        "en": "The quadratic coefficient must be nonzero. Real roots include a repeated root; distinct real roots exclude the zero-discriminant boundary."
       }
      ],
      "tip": {
       "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
       "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "\\Delta=-4,\\ \\text{no real roots}",
        "\\Delta=89,\\ \\text{two distinct real roots}",
        "\\Delta=109,\\ \\text{two distinct real roots}",
        "\\Delta=0,\\ \\text{two equal real roots}"
       ],
       "answer": "D"
      }
     ]
    },
    {
     "id": "eph-ws05-a16",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E21",
     "source": "基礎練習",
     "stem": {
      "zh": "求判別式，從而判斷方程 $3x^{2}-5x-7=0$ 的根的性質。",
      "en": "Find the discriminant and hence determine the nature of the roots of $3x^{2}-5x-7=0$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c5"
      ],
      "steps": [
       {
        "title": {
         "zh": "整理後計算判別式",
         "en": "Calculate the discriminant"
        },
        "math": "3x^{2}-5x-7=0\\quad\\Rightarrow\\quad\\Delta=(-5)^2-4(3)(-7)=109",
        "zh": "先令右邊等於零，才抄下三個帶符號的係數；常數移項後符號可能改變。",
        "en": "Set the right side to zero before reading the signed coefficients. Moving a constant across may change its sign."
       },
       {
        "title": {
         "zh": "以判別式的符號判斷根",
         "en": "Classify roots by the sign"
        },
        "math": "\\Delta=109>0\\quad\\Rightarrow\\quad\\text{two distinct real roots}",
        "zh": "判別式大於零代表兩相異實根，等於零代表重根，小於零代表沒有實根；本題為兩相異實根。",
        "en": "A positive discriminant gives distinct real roots, zero gives a repeated root, and negative gives no real roots. This equation has two distinct real roots."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       {
        "label": "二次項與端點",
        "labelEn": "Quadratic term and endpoints",
        "zh": "二次項係數不能為零。「有實根」包含重根；「兩相異實根」則不包含判別式為零的邊界。",
        "en": "The quadratic coefficient must be nonzero. Real roots include a repeated root; distinct real roots exclude the zero-discriminant boundary."
       }
      ],
      "tip": {
       "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
       "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "\\Delta=109,\\ \\text{two distinct real roots}",
        "\\Delta=-4,\\ \\text{no real roots}",
        "\\Delta=0,\\ \\text{two equal real roots}",
        "\\Delta=89,\\ \\text{two distinct real roots}"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws05-a17",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E22",
     "source": "基礎練習",
     "stem": {
      "zh": "求判別式，從而判斷方程 $-2x^{2}+6x=5$ 的根的性質。",
      "en": "Find the discriminant and hence determine the nature of the roots of $-2x^{2}+6x=5$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c5"
      ],
      "steps": [
       {
        "title": {
         "zh": "先把方程右邊整理成零",
         "en": "First set the right-hand side to zero"
        },
        "math": "-2x^2+6x-5=0",
        "zh": "把右邊的項移到左邊，常數項要連符號合併；完成後才讀取三個係數計算判別式。",
        "en": "Move the right-hand terms to the left and combine signed constants. Only then read the three coefficients for the discriminant."
       },
       {
        "title": {
         "zh": "整理後計算判別式",
         "en": "Calculate the discriminant"
        },
        "math": "-2x^{2}+6x=5\\quad\\Rightarrow\\quad\\Delta=(6)^2-4(-2)(-5)=-4",
        "zh": "先令右邊等於零，才抄下三個帶符號的係數；常數移項後符號可能改變。",
        "en": "Set the right side to zero before reading the signed coefficients. Moving a constant across may change its sign."
       },
       {
        "title": {
         "zh": "以判別式的符號判斷根",
         "en": "Classify roots by the sign"
        },
        "math": "\\Delta=-4<0\\quad\\Rightarrow\\quad\\text{no real roots}",
        "zh": "判別式大於零代表兩相異實根，等於零代表重根，小於零代表沒有實根；本題為沒有實根。",
        "en": "A positive discriminant gives distinct real roots, zero gives a repeated root, and negative gives no real roots. This equation has no real roots."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       {
        "label": "二次項與端點",
        "labelEn": "Quadratic term and endpoints",
        "zh": "二次項係數不能為零。「有實根」包含重根；「兩相異實根」則不包含判別式為零的邊界。",
        "en": "The quadratic coefficient must be nonzero. Real roots include a repeated root; distinct real roots exclude the zero-discriminant boundary."
       }
      ],
      "tip": {
       "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
       "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "\\Delta=109,\\ \\text{two distinct real roots}",
        "\\Delta=-4,\\ \\text{no real roots}",
        "\\Delta=0,\\ \\text{two equal real roots}",
        "\\Delta=89,\\ \\text{two distinct real roots}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws05-a18",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E23",
     "source": "基礎練習",
     "stem": {
      "zh": "求判別式，從而判斷方程 $(2x-3)(x+4)=1$ 的根的性質。",
      "en": "Find the discriminant and hence determine the nature of the roots of $(2x-3)(x+4)=1$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws05-c5"
      ],
      "steps": [
       {
        "title": {
         "zh": "先把方程右邊整理成零",
         "en": "First set the right-hand side to zero"
        },
        "math": "2x^2+5x-13=0",
        "zh": "把右邊的項移到左邊，常數項要連符號合併；完成後才讀取三個係數計算判別式。",
        "en": "Move the right-hand terms to the left and combine signed constants. Only then read the three coefficients for the discriminant."
       },
       {
        "title": {
         "zh": "整理後計算判別式",
         "en": "Calculate the discriminant"
        },
        "math": "(2x-3)(x+4)=1\\quad\\Rightarrow\\quad\\Delta=(5)^2-4(2)(-13)=129",
        "zh": "先令右邊等於零，才抄下三個帶符號的係數；常數移項後符號可能改變。",
        "en": "Set the right side to zero before reading the signed coefficients. Moving a constant across may change its sign."
       },
       {
        "title": {
         "zh": "以判別式的符號判斷根",
         "en": "Classify roots by the sign"
        },
        "math": "\\Delta=129>0\\quad\\Rightarrow\\quad\\text{two distinct real roots}",
        "zh": "判別式大於零代表兩相異實根，等於零代表重根，小於零代表沒有實根；本題為兩相異實根。",
        "en": "A positive discriminant gives distinct real roots, zero gives a repeated root, and negative gives no real roots. This equation has two distinct real roots."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       {
        "label": "二次項與端點",
        "labelEn": "Quadratic term and endpoints",
        "zh": "二次項係數不能為零。「有實根」包含重根；「兩相異實根」則不包含判別式為零的邊界。",
        "en": "The quadratic coefficient must be nonzero. Real roots include a repeated root; distinct real roots exclude the zero-discriminant boundary."
       }
      ],
      "tip": {
       "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
       "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "\\Delta=0,\\ \\text{two equal real roots}",
        "\\Delta=89,\\ \\text{two distinct real roots}",
        "\\Delta=129,\\ \\text{two distinct real roots}",
        "\\Delta=-4,\\ \\text{no real roots}"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws05-a19",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E24",
     "source": "基礎練習",
     "stem": {
      "zh": "按每小題給定的根的條件，求 $k$ 的值。",
      "en": "If each of the following quadratic equations has two equal real roots, find k."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "parts": [
      {
       "label": "(a)",
       "zh": "$x^{2}+4x+k=0$ 有兩相等實根。",
       "en": "$x^{2}+4x+k=0$ has two equal real roots.",
       "text": "$x^{2}+4x+k=0$ has two equal real roots.",
       "marks": 0
      },
      {
       "label": "(b)",
       "zh": "$kx^{2}-30x+9=0$ 有兩相等實根。",
       "en": "$kx^{2}-30x+9=0$ has two equal real roots.",
       "text": "$kx^{2}-30x+9=0$ has two equal real roots.",
       "marks": 0
      }
     ],
     "solution": {
      "concepts": [
       "ws05-c5"
      ],
      "steps": [
       {
        "title": {
         "zh": "先選正確的判別式條件",
         "en": "Choose the discriminant condition"
        },
        "math": "\\Delta=0",
        "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
        "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
       },
       {
        "title": {
         "zh": "連符號代入三個係數",
         "en": "Substitute all three signed coefficients"
        },
        "math": "\\Delta=4^2-4(1)(k)=0",
        "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
        "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs."
       },
       {
        "title": {
         "zh": "展開並合併常數項",
         "en": "Expand and combine constants"
        },
        "math": "16-4k=0",
        "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
        "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
       },
       {
        "title": {
         "zh": "求參數並檢查端點",
         "en": "Solve for the parameter and endpoints"
        },
        "math": "k=4",
        "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
        "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots."
       },
       {
        "title": {
         "zh": "先選正確的判別式條件",
         "en": "Choose the discriminant condition"
        },
        "math": "\\Delta=0",
        "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
        "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
       },
       {
        "title": {
         "zh": "連符號代入三個係數",
         "en": "Substitute all three signed coefficients"
        },
        "math": "\\Delta=(-30)^2-4(k)(9)=0",
        "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
        "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs."
       },
       {
        "title": {
         "zh": "展開並合併常數項",
         "en": "Expand and combine constants"
        },
        "math": "900-36k=0",
        "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
        "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
       },
       {
        "title": {
         "zh": "求參數並檢查端點",
         "en": "Solve for the parameter and endpoints"
        },
        "math": "k=25",
        "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
        "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       {
        "label": "二次項與端點",
        "labelEn": "Quadratic term and endpoints",
        "zh": "二次項係數不能為零。「有實根」包含重根；「兩相異實根」則不包含判別式為零的邊界。",
        "en": "The quadratic coefficient must be nonzero. Real roots include a repeated root; distinct real roots exclude the zero-discriminant boundary."
       }
      ],
      "tip": {
       "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
       "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "k=-(4)",
        "k=(4)+1",
        "k=(4)-1",
        "k=4"
       ],
       "answer": "D"
      },
      {
       "part": "(b)",
       "options": [
        "k=-(25)",
        "k=(25)+1",
        "k=(25)-1",
        "k=25"
       ],
       "answer": "D"
      }
     ]
    },
    {
     "id": "eph-ws05-a20",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E25",
     "source": "基礎練習",
     "stem": {
      "zh": "按每小題給定的根的條件，求 $k$ 的取值範圍。",
      "en": "For each of the following quadratic equations, find the range of values of k."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "parts": [
      {
       "label": "(a)",
       "zh": "$x^{2}-6x+k=0$ 沒有實根。",
       "en": "$x^{2}-6x+k=0$ has no real roots.",
       "text": "$x^{2}-6x+k=0$ has no real roots.",
       "marks": 0
      },
      {
       "label": "(b)",
       "zh": "$9x^{2}+3x-k=0$ 有兩不相等實根。",
       "en": "$9x^{2}+3x-k=0$ has two unequal real roots.",
       "text": "$9x^{2}+3x-k=0$ has two unequal real roots.",
       "marks": 0
      }
     ],
     "solution": {
      "concepts": [
       "ws05-c5"
      ],
      "steps": [
       {
        "title": {
         "zh": "先選正確的判別式條件",
         "en": "Choose the discriminant condition"
        },
        "math": "\\Delta<0",
        "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
        "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
       },
       {
        "title": {
         "zh": "連符號代入三個係數",
         "en": "Substitute all three signed coefficients"
        },
        "math": "\\Delta=(-6)^2-4(1)(k)<0",
        "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
        "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs."
       },
       {
        "title": {
         "zh": "展開並合併常數項",
         "en": "Expand and combine constants"
        },
        "math": "36-4k<0",
        "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
        "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
       },
       {
        "title": {
         "zh": "求參數並檢查端點",
         "en": "Solve for the parameter and endpoints"
        },
        "math": "k>9",
        "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
        "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots."
       },
       {
        "title": {
         "zh": "先選正確的判別式條件",
         "en": "Choose the discriminant condition"
        },
        "math": "\\Delta>0",
        "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
        "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
       },
       {
        "title": {
         "zh": "連符號代入三個係數",
         "en": "Substitute all three signed coefficients"
        },
        "math": "\\Delta=3^2-4(9)(-k)>0",
        "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
        "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs."
       },
       {
        "title": {
         "zh": "展開並合併常數項",
         "en": "Expand and combine constants"
        },
        "math": "9+36k>0",
        "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
        "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
       },
       {
        "title": {
         "zh": "求參數並檢查端點",
         "en": "Solve for the parameter and endpoints"
        },
        "math": "k>-\\frac{1}{4}",
        "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
        "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       {
        "label": "二次項與端點",
        "labelEn": "Quadratic term and endpoints",
        "zh": "二次項係數不能為零。「有實根」包含重根；「兩相異實根」則不包含判別式為零的邊界。",
        "en": "The quadratic coefficient must be nonzero. Real roots include a repeated root; distinct real roots exclude the zero-discriminant boundary."
       }
      ],
      "tip": {
       "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
       "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "k>9",
        "k<9",
        "k\\ge 9",
        "k>9+1"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "k>-\\frac{1}{4}",
        "k<-\\frac{1}{4}",
        "k\\ge -\\frac{1}{4}",
        "k>-\\frac{1}{4}+1"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws05-a21",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 1,
     "code": "LV1-E26",
     "source": "基礎練習",
     "stem": {
      "zh": "按每小題給定的根的條件，求 $k$ 的取值範圍。",
      "en": "If each of the following quadratic equations has real roots, find the range of values of k."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "parts": [
      {
       "label": "(a)",
       "zh": "$x^{2}+8x-k=0$ 有實根。",
       "en": "$x^{2}+8x-k=0$ has real roots.",
       "text": "$x^{2}+8x-k=0$ has real roots.",
       "marks": 0
      },
      {
       "label": "(b)",
       "zh": "$2x^{2}-4x+k=1$ 有實根。",
       "en": "$2x^{2}-4x+k=1$ has real roots.",
       "text": "$2x^{2}-4x+k=1$ has real roots.",
       "marks": 0
      }
     ],
     "solution": {
      "concepts": [
       "ws05-c5"
      ],
      "steps": [
       {
        "title": {
         "zh": "先選正確的判別式條件",
         "en": "Choose the discriminant condition"
        },
        "math": "\\Delta\\ge0",
        "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
        "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
       },
       {
        "title": {
         "zh": "連符號代入三個係數",
         "en": "Substitute all three signed coefficients"
        },
        "math": "\\Delta=8^2-4(1)(-k)\\ge0",
        "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
        "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs."
       },
       {
        "title": {
         "zh": "展開並合併常數項",
         "en": "Expand and combine constants"
        },
        "math": "64+4k\\ge0",
        "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
        "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
       },
       {
        "title": {
         "zh": "求參數並檢查端點",
         "en": "Solve for the parameter and endpoints"
        },
        "math": "k\\ge-16",
        "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
        "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots."
       },
       {
        "title": {
         "zh": "先把方程右邊整理成零",
         "en": "First set the right-hand side to zero"
        },
        "math": "2x^2-4x+(k-1)=0",
        "zh": "在第二小題先把右方的一移到左方，常數項變成括號中的差，再計算判別式。",
        "en": "For part (b), first move the one from the right to the left. The constant is the bracketed difference."
       },
       {
        "title": {
         "zh": "先選正確的判別式條件",
         "en": "Choose the discriminant condition"
        },
        "math": "\\Delta\\ge0",
        "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
        "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
       },
       {
        "title": {
         "zh": "連符號代入三個係數",
         "en": "Substitute all three signed coefficients"
        },
        "math": "\\Delta=(-4)^2-4(2)(k-1)\\ge0",
        "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
        "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs."
       },
       {
        "title": {
         "zh": "展開並合併常數項",
         "en": "Expand and combine constants"
        },
        "math": "24-8k\\ge0",
        "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
        "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
       },
       {
        "title": {
         "zh": "求參數並檢查端點",
         "en": "Solve for the parameter and endpoints"
        },
        "math": "k\\le3",
        "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
        "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots."
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       {
        "label": "二次項與端點",
        "labelEn": "Quadratic term and endpoints",
        "zh": "二次項係數不能為零。「有實根」包含重根；「兩相異實根」則不包含判別式為零的邊界。",
        "en": "The quadratic coefficient must be nonzero. Real roots include a repeated root; distinct real roots exclude the zero-discriminant boundary."
       }
      ],
      "tip": {
       "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
       "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "k\\ge-16+4",
        "k\\ge-16",
        "k\\le-16",
        "k\\ge-16+1"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "k\\le3+4",
        "k\\le3",
        "k\\ge3",
        "k\\le3+1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws05-bex02",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 2,
     "code": "LV2-E09",
     "source": "典型例題 [HKDSE 2022 Paper 1 Q17(a)]",
     "stem": {
      "zh": "設 $\\alpha,\\beta$ 是 $x^{2} + cx - 10 = 0$ 的兩根，以 $c$ 表示 $\\alpha^2+\\beta^2$。",
      "en": "Let c be a real constant. The roots of the equation $x^{2} + cx - 10 = 0$ are α and β. Express $\\alpha ^{2} + \\beta ^{2}$ in terms of c."
     },
     "review": null,
     "marks": 3,
     "kind": "long",
     "solution": {
      "concepts": [
       "ws05-c7"
      ],
      "steps": [
       {
        "title": {
         "zh": "先寫兩根的和與積",
         "en": "Write the sum and product"
        },
        "math": "\\alpha+\\beta=-\\frac{c}{1}=-c,\\quad\\alpha\\beta=\\frac{-10}{1}=-10",
        "zh": "根之和是一次項係數的相反數除以二次項係數；根之積是常數項除以二次項係數。",
        "en": "The sum is minus the linear coefficient divided by the quadratic coefficient. The product is the constant divided by the quadratic coefficient.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把目標改寫成和與積",
         "en": "Rewrite the target using sum and product"
        },
        "math": "\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta",
        "zh": "先用恆等式整理目標，令它只包含根之和與根之積，便不必各自求出兩個根。",
        "en": "Use an identity to express the target entirely through the sum and product, avoiding the need to solve for the individual roots.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "整塊代入並化簡",
         "en": "Substitute the whole expressions"
        },
        "math": "(\\alpha+\\beta)^2-2\\alpha\\beta=(-c)^2-2(-10)=c^2+20",
        "zh": "把和與積各自加括號後代入；減去負數要變加，平方則要包括整個根之和。",
        "en": "Bracket the substituted sum and product. Subtracting a negative changes to addition, and the square applies to the entire sum.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
        "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
       }
      ],
      "tip": {
       "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
       "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "c^2+20-2",
        "c^2+20",
        "c^2-20",
        "c^2+20+2"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws05-bpr02",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 2,
     "code": "LV2-E10",
     "source": "配套練習",
     "stem": {
      "zh": "設 $\\alpha,\\beta$ 是 $x^{2} - cx + 11 = 0$ 的兩根，以 $c$ 表示 $\\alpha^2+\\beta^2$。",
      "en": "Let c be a real constant. The roots of the equation $x^{2} - cx + 11 = 0$ are α and β. Express $\\alpha ^{2} + \\beta ^{2}$ in terms of c."
     },
     "review": null,
     "marks": 3,
     "kind": "long",
     "solution": {
      "concepts": [
       "ws05-c7"
      ],
      "steps": [
       {
        "title": {
         "zh": "先寫兩根的和與積",
         "en": "Write the sum and product"
        },
        "math": "\\alpha+\\beta=-\\frac{-c}{1}=c,\\quad\\alpha\\beta=\\frac{11}{1}=11",
        "zh": "根之和是一次項係數的相反數除以二次項係數；根之積是常數項除以二次項係數。",
        "en": "The sum is minus the linear coefficient divided by the quadratic coefficient. The product is the constant divided by the quadratic coefficient.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把目標改寫成和與積",
         "en": "Rewrite the target using sum and product"
        },
        "math": "\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta",
        "zh": "先用恆等式整理目標，令它只包含根之和與根之積，便不必各自求出兩個根。",
        "en": "Use an identity to express the target entirely through the sum and product, avoiding the need to solve for the individual roots.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "整塊代入並化簡",
         "en": "Substitute the whole expressions"
        },
        "math": "(\\alpha+\\beta)^2-2\\alpha\\beta=(c)^2-2(11)=c^2-22",
        "zh": "把和與積各自加括號後代入；減去負數要變加，平方則要包括整個根之和。",
        "en": "Bracket the substituted sum and product. Subtracting a negative changes to addition, and the square applies to the entire sum.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
        "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
       }
      ],
      "tip": {
       "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
       "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "c^2-22+2",
        "c^2-22-2",
        "c^2-22",
        "c^2+22"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws05-b03",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 2,
     "code": "LV2-E05",
     "source": "卷一練習 [HKCEE 2007 Paper 1 Q5]",
     "stem": {
      "zh": "方程 $x^{2} - 12x + k = 0$ 沒有實根，求 $k$ 的取值範圍。",
      "en": "Let k be a constant. If the quadratic equation $x^{2} - 12x + k = 0$ has no real roots, find the range of values of k."
     },
     "review": null,
     "marks": 4,
     "kind": "long",
     "solution": {
      "concepts": [
       "ws05-c5"
      ],
      "steps": [
       {
        "title": {
         "zh": "先選正確的判別式條件",
         "en": "Choose the discriminant condition"
        },
        "math": "\\Delta<0",
        "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
        "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "連符號代入三個係數",
         "en": "Substitute all three signed coefficients"
        },
        "math": "\\Delta=(-12)^2-4(1)(k)<0",
        "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
        "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "展開並合併常數項",
         "en": "Expand and combine constants"
        },
        "math": "144-4k<0",
        "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
        "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "求參數並檢查端點",
         "en": "Solve for the parameter and endpoints"
        },
        "math": "k>36",
        "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
        "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       {
        "label": "二次項與端點",
        "labelEn": "Quadratic term and endpoints",
        "zh": "二次項係數不能為零。「有實根」包含重根；「兩相異實根」則不包含判別式為零的邊界。",
        "en": "The quadratic coefficient must be nonzero. Real roots include a repeated root; distinct real roots exclude the zero-discriminant boundary."
       }
      ],
      "tip": {
       "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
       "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "k>36+1",
        "k>36",
        "k<36",
        "k\\ge 36"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws05-b04",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 2,
     "code": "LV2-E06",
     "source": "卷一練習 [HKCEE 2007 Paper 1 Q5]",
     "stem": {
      "zh": "方程 $15x^{2} + 6x - k = 0$ 沒有實根，求 $k$ 的取值範圍。",
      "en": "Let k be a constant. If the quadratic equation $15x^{2} + 6x - k = 0$ has no real roots, find the range of values of k."
     },
     "review": null,
     "marks": 4,
     "kind": "long",
     "solution": {
      "concepts": [
       "ws05-c5"
      ],
      "steps": [
       {
        "title": {
         "zh": "先選正確的判別式條件",
         "en": "Choose the discriminant condition"
        },
        "math": "\\Delta<0",
        "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
        "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "連符號代入三個係數",
         "en": "Substitute all three signed coefficients"
        },
        "math": "\\Delta=6^2-4(15)(-k)<0",
        "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
        "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "展開並合併常數項",
         "en": "Expand and combine constants"
        },
        "math": "36+60k<0",
        "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
        "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "求參數並檢查端點",
         "en": "Solve for the parameter and endpoints"
        },
        "math": "k<-\\frac{3}{5}",
        "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
        "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       {
        "label": "二次項與端點",
        "labelEn": "Quadratic term and endpoints",
        "zh": "二次項係數不能為零。「有實根」包含重根；「兩相異實根」則不包含判別式為零的邊界。",
        "en": "The quadratic coefficient must be nonzero. Real roots include a repeated root; distinct real roots exclude the zero-discriminant boundary."
       }
      ],
      "tip": {
       "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
       "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "k\\le -\\frac{3}{5}",
        "k<-\\frac{3}{5}+1",
        "k<-\\frac{3}{5}",
        "k>-\\frac{3}{5}"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws05-b05",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 2,
     "code": "LV2-E07",
     "source": "卷一練習 [HKDSE Practice Paper 1 Q17(b)(ii)]",
     "stem": {
      "zh": "方程 $x^{2} - 4x + 9 = r$ 有實根，求 $r$ 的取值範圍。",
      "en": "Find the range of values of r such that the quadratic equation $x^{2} - 4x + 9 = r$ has real roots."
     },
     "review": null,
     "marks": 2,
     "kind": "long",
     "solution": {
      "concepts": [
       "ws05-c5"
      ],
      "steps": [
       {
        "title": {
         "zh": "先把方程右邊整理成零",
         "en": "First set the right-hand side to zero"
        },
        "math": "x^2-4x+(9-r)=0",
        "zh": "把右邊的項移到左邊，常數項要連符號合併；完成後才讀取三個係數計算判別式。",
        "en": "Move the right-hand terms to the left and combine signed constants. Only then read the three coefficients for the discriminant."
       },
       {
        "title": {
         "zh": "先選正確的判別式條件",
         "en": "Choose the discriminant condition"
        },
        "math": "\\Delta\\ge0",
        "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
        "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
       },
       {
        "title": {
         "zh": "連符號代入三個係數",
         "en": "Substitute all three signed coefficients"
        },
        "math": "\\Delta=(-4)^2-4(1)(9-r)\\ge0",
        "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
        "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "展開並合併常數項",
         "en": "Expand and combine constants"
        },
        "math": "-20+4r\\ge0",
        "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
        "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
       },
       {
        "title": {
         "zh": "求參數並檢查端點",
         "en": "Solve for the parameter and endpoints"
        },
        "math": "r\\ge5",
        "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
        "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       {
        "label": "二次項與端點",
        "labelEn": "Quadratic term and endpoints",
        "zh": "二次項係數不能為零。「有實根」包含重根；「兩相異實根」則不包含判別式為零的邊界。",
        "en": "The quadratic coefficient must be nonzero. Real roots include a repeated root; distinct real roots exclude the zero-discriminant boundary."
       }
      ],
      "tip": {
       "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
       "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "r\\le5",
        "r\\ge5+1",
        "r\\ge5+4",
        "r\\ge5"
       ],
       "answer": "D"
      }
     ]
    },
    {
     "id": "eph-ws05-b06",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 2,
     "code": "LV2-E08",
     "source": "卷一練習 [HKDSE Practice Paper 1 Q17(b)(ii)]",
     "stem": {
      "zh": "方程 $-5x^{2} + 10x - 2 = a$ 有實根，求 $a$ 的取值範圍。",
      "en": "Find the range of values of a such that the quadratic equation $-5x^{2} + 10x - 2 = a$ has real roots."
     },
     "review": null,
     "marks": 2,
     "kind": "long",
     "solution": {
      "concepts": [
       "ws05-c5"
      ],
      "steps": [
       {
        "title": {
         "zh": "先把方程右邊整理成零",
         "en": "First set the right-hand side to zero"
        },
        "math": "5x^2-10x+(a+2)=0",
        "zh": "先把右邊移到左邊，再把整條方程乘以負一。所有項一同變號，根保持不變。",
        "en": "Move the right side to the left, then multiply the entire equation by minus one. Every sign changes together and the roots stay unchanged."
       },
       {
        "title": {
         "zh": "先選正確的判別式條件",
         "en": "Choose the discriminant condition"
        },
        "math": "\\Delta\\ge0",
        "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
        "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
       },
       {
        "title": {
         "zh": "連符號代入三個係數",
         "en": "Substitute all three signed coefficients"
        },
        "math": "\\Delta=(-10)^2-4(5)(a+2)\\ge0",
        "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
        "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "展開並合併常數項",
         "en": "Expand and combine constants"
        },
        "math": "60-20a\\ge0",
        "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
        "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
       },
       {
        "title": {
         "zh": "求參數並檢查端點",
         "en": "Solve for the parameter and endpoints"
        },
        "math": "a\\le3",
        "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
        "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       {
        "label": "二次項與端點",
        "labelEn": "Quadratic term and endpoints",
        "zh": "二次項係數不能為零。「有實根」包含重根；「兩相異實根」則不包含判別式為零的邊界。",
        "en": "The quadratic coefficient must be nonzero. Real roots include a repeated root; distinct real roots exclude the zero-discriminant boundary."
       }
      ],
      "tip": {
       "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
       "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "a\\le3",
        "a\\ge3",
        "a\\le3+1",
        "a\\le3+4"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws05-b07",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 2,
     "code": "LV2-E11",
     "source": "卷一練習 [HKDSE 2022 Paper 1 Q17(a)]",
     "stem": {
      "zh": "設 $\\alpha,\\beta$ 是 $x^{2} + kx - 15 = 0$ 的兩根，以 $k$ 表示 $\\alpha^2+\\beta^2$。",
      "en": "Let k be a real constant. The roots of the equation $x^{2} + kx - 15 = 0$ are α and β. Express $\\alpha ^{2} + \\beta ^{2}$ in terms of k."
     },
     "review": null,
     "marks": 3,
     "kind": "long",
     "solution": {
      "concepts": [
       "ws05-c7"
      ],
      "steps": [
       {
        "title": {
         "zh": "先寫兩根的和與積",
         "en": "Write the sum and product"
        },
        "math": "\\alpha+\\beta=-\\frac{k}{1}=-k,\\quad\\alpha\\beta=\\frac{-15}{1}=-15",
        "zh": "根之和是一次項係數的相反數除以二次項係數；根之積是常數項除以二次項係數。",
        "en": "The sum is minus the linear coefficient divided by the quadratic coefficient. The product is the constant divided by the quadratic coefficient.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把目標改寫成和與積",
         "en": "Rewrite the target using sum and product"
        },
        "math": "\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta",
        "zh": "先用恆等式整理目標，令它只包含根之和與根之積，便不必各自求出兩個根。",
        "en": "Use an identity to express the target entirely through the sum and product, avoiding the need to solve for the individual roots.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "整塊代入並化簡",
         "en": "Substitute the whole expressions"
        },
        "math": "(\\alpha+\\beta)^2-2\\alpha\\beta=(-k)^2-2(-15)=k^2+30",
        "zh": "把和與積各自加括號後代入；減去負數要變加，平方則要包括整個根之和。",
        "en": "Bracket the substituted sum and product. Subtracting a negative changes to addition, and the square applies to the entire sum.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
        "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
       }
      ],
      "tip": {
       "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
       "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "k^2-30",
        "k^2+30+2",
        "k^2+30-2",
        "k^2+30"
       ],
       "answer": "D"
      }
     ]
    },
    {
     "id": "eph-ws05-b08",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 2,
     "code": "LV2-E12",
     "source": "卷一練習 [HKDSE 2022 Paper 1 Q17(a)]",
     "stem": {
      "zh": "設 $\\alpha,\\beta$ 是 $2x^{2} - bx + 8 = 0$ 的兩根，以 $b$ 表示 $\\alpha^2+\\beta^2$。",
      "en": "Let b be a real constant. The roots of the equation $2x^{2} - bx + 8 = 0$ are α and β. Express $\\alpha ^{2} + \\beta ^{2}$ in terms of b."
     },
     "review": null,
     "marks": 3,
     "kind": "long",
     "solution": {
      "concepts": [
       "ws05-c7"
      ],
      "steps": [
       {
        "title": {
         "zh": "先寫兩根的和與積",
         "en": "Write the sum and product"
        },
        "math": "\\alpha+\\beta=-\\frac{-b}{2}=\\frac{b}{2},\\quad\\alpha\\beta=\\frac{8}{2}=4",
        "zh": "根之和是一次項係數的相反數除以二次項係數；根之積是常數項除以二次項係數。",
        "en": "The sum is minus the linear coefficient divided by the quadratic coefficient. The product is the constant divided by the quadratic coefficient.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把目標改寫成和與積",
         "en": "Rewrite the target using sum and product"
        },
        "math": "\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta",
        "zh": "先用恆等式整理目標，令它只包含根之和與根之積，便不必各自求出兩個根。",
        "en": "Use an identity to express the target entirely through the sum and product, avoiding the need to solve for the individual roots.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "整塊代入並化簡",
         "en": "Substitute the whole expressions"
        },
        "math": "(\\alpha+\\beta)^2-2\\alpha\\beta=(\\frac{b}{2})^2-2(4)=\\frac{b^2}{4}-8",
        "zh": "把和與積各自加括號後代入；減去負數要變加，平方則要包括整個根之和。",
        "en": "Bracket the substituted sum and product. Subtracting a negative changes to addition, and the square applies to the entire sum.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
        "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
       }
      ],
      "tip": {
       "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
       "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "\\frac{b^2}{4}-8",
        "\\frac{b^2}{4}+8",
        "\\frac{b^2}{4}-8+2",
        "\\frac{b^2}{4}-8-2"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws05-challenge01",
     "type": "long",
     "topic": "ws05",
     "unit": 1,
     "subtopic": "quadratic-equations",
     "difficulty": 3,
     "code": "LV3-E01",
     "source": "挑戰題 [HKDSE 2023 Paper 1 Q16(a)]",
     "stem": {
      "zh": "方程 $x^2+rx+s=0$ 的兩根是 $2p$ 及 $3p$，其中 $r,s$ 是實常數。證明 $6r^2=25s$。",
      "en": "Let r and s be real constants. If the roots of the equation $x^{2} + rx + s = 0$ are 2p and 3p, prove that $6r^{2} = 25s$."
     },
     "review": null,
     "marks": 2,
     "kind": "long",
     "solution": {
      "concepts": [
       "ws05-c7"
      ],
      "steps": [
       {
        "title": {
         "zh": "用根之和與積建立兩條關係",
         "en": "Use the sum and product of roots"
        },
        "math": "2p+3p=5p=-r,\\quad(2p)(3p)=6p^2=s",
        "zh": "原方程二次項係數是正一，所以根之和等於一次項係數的相反數，根之積等於常數項。",
        "en": "The quadratic is monic, so the sum is minus the linear coefficient and the product is the constant term.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把根之和的關係平方",
         "en": "Square the sum relation"
        },
        "math": "(5p)^2=(-r)^2\\quad\\Rightarrow\\quad25p^2=r^2",
        "zh": "結論不應再含有中間字母；把和的關係平方，令兩條關係同樣含有平方項。",
        "en": "The final statement must eliminate the intermediate letter. Squaring the sum relation creates the same squared term as the product relation."
       },
       {
        "title": {
         "zh": "消去中間字母完成證明",
         "en": "Eliminate the intermediate letter"
        },
        "math": "6r^2=150p^2=25s",
        "zh": "第一條平方關係乘六，第二條積的關係乘二十五，兩者都等於同一個量，因此可連起等號。",
        "en": "Multiply the squared sum relation by six and the product relation by twenty-five. Both equal the same expression, proving the identity.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "本題關鍵",
        "labelEn": "Key check",
        "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
        "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
       }
      ],
      "tip": {
       "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
       "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
      },
      "alt": [
       {
        "name": {
         "zh": "代回條件驗算",
         "en": "Check the original condition"
        },
        "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
        "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
       }
      ],
      "reflect": {
       "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
       "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "6r^2=5s",
        "6r^2=25s",
        "25r^2=6s",
        "6r=25s"
       ],
       "answer": "B"
      }
     ]
    }
   ],
   "pages": [
    [
     {
      "id": "eph-ws05-cex02",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-21",
      "source": "典型例題 · 選擇題 [HKDSE 2018 Paper 2 Q36]",
      "stem": {
       "zh": "已知兩個不同的數滿足 $3m^{2} - 7m = 3n^{2} - 7n = 12$，求 $(m - 3)(n - 3)$。",
       "en": "If m ≠ n and $3m^{2} - 7m = 3n^{2} - 7n = 12$, then $(m - 3)(n - 3)$ ="
      },
      "review": null,
      "options": {
       "A": "$-2$",
       "B": "$6$",
       "C": "$12$",
       "D": "$20$"
      },
      "solution": {
       "concepts": [
        "ws05-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "辨認兩個數是同一方程的根",
          "en": "Identify roots of the same quadratic"
         },
         "math": "3x^2+(-7)x+(-12)=0",
         "zh": "把每個數滿足的關係移項到右邊為零；兩個不同的數便是這個二次方程的兩根。",
         "en": "Rearrange the shared relation into a quadratic equal to zero. The two distinct numbers are its roots."
        },
        {
         "title": {
          "zh": "先寫兩根的和與積",
          "en": "Write the sum and product"
         },
         "math": "m+n=-\\frac{-7}{3}=\\frac{7}{3},\\quad mn=\\frac{-12}{3}=-4",
         "zh": "根之和是一次項係數的相反數除以二次項係數；根之積是常數項除以二次項係數。",
         "en": "The sum is minus the linear coefficient divided by the quadratic coefficient. The product is the constant divided by the quadratic coefficient."
        },
        {
         "title": {
          "zh": "把目標改寫成和與積",
          "en": "Rewrite the target using sum and product"
         },
         "math": "(m-3)(n-3)=mn-3(m+n)+9",
         "zh": "先用恆等式整理目標，令它只包含根之和與根之積，便不必各自求出兩個根。",
         "en": "Use an identity to express the target entirely through the sum and product, avoiding the need to solve for the individual roots."
        },
        {
         "title": {
          "zh": "整塊代入並化簡",
          "en": "Substitute the whole expressions"
         },
         "math": "(-4)-3\\cdot (\\frac{7}{3})+9=-2",
         "zh": "把和與積各自加括號後代入；減去負數要變加，平方則要包括整個根之和。",
         "en": "Bracket the substituted sum and product. Subtracting a negative changes to addition, and the square applies to the entire sum."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "C",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "D",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        }
       ],
       "tip": {
        "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
        "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-cpr02",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-22",
      "source": "配套練習 · 選擇題",
      "stem": {
       "zh": "已知兩個不同的數滿足 $5a^{2} - 8a = 5b^{2} - 8b = 10$，求 $(a + 5)(b + 5)$。",
       "en": "If a ≠ b and $5a^{2} - 8a = 5b^{2} - 8b = 10$, then $(a + 5)(b + 5)$ ="
      },
      "review": null,
      "options": {
       "A": "$15$",
       "B": "$19$",
       "C": "$31$",
       "D": "$35$"
      },
      "solution": {
       "concepts": [
        "ws05-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "辨認兩個數是同一方程的根",
          "en": "Identify roots of the same quadratic"
         },
         "math": "5x^2+(-8)x+(-10)=0",
         "zh": "把每個數滿足的關係移項到右邊為零；兩個不同的數便是這個二次方程的兩根。",
         "en": "Rearrange the shared relation into a quadratic equal to zero. The two distinct numbers are its roots."
        },
        {
         "title": {
          "zh": "先寫兩根的和與積",
          "en": "Write the sum and product"
         },
         "math": "a+b=-\\frac{-8}{5}=\\frac{8}{5},\\quad ab=\\frac{-10}{5}=-2",
         "zh": "根之和是一次項係數的相反數除以二次項係數；根之積是常數項除以二次項係數。",
         "en": "The sum is minus the linear coefficient divided by the quadratic coefficient. The product is the constant divided by the quadratic coefficient."
        },
        {
         "title": {
          "zh": "把目標改寫成和與積",
          "en": "Rewrite the target using sum and product"
         },
         "math": "(a+5)(b+5)=ab+5(a+b)+25",
         "zh": "先用恆等式整理目標，令它只包含根之和與根之積，便不必各自求出兩個根。",
         "en": "Use an identity to express the target entirely through the sum and product, avoiding the need to solve for the individual roots."
        },
        {
         "title": {
          "zh": "整塊代入並化簡",
          "en": "Substitute the whole expressions"
         },
         "math": "(-2)+5\\cdot (\\frac{8}{5})+25=31",
         "zh": "把和與積各自加括號後代入；減去負數要變加，平方則要包括整個根之和。",
         "en": "Bracket the substituted sum and product. Subtracting a negative changes to addition, and the square applies to the entire sum."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "B",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "D",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        }
       ],
       "tip": {
        "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
        "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-w05",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 1,
      "code": "LV1-09",
      "source": "熱身練習（自編）",
      "stem": {
       "zh": "方程 $x^2-2x+1=0$ 的判別式是多少？",
       "en": "Find the discriminant of $x^2-2x+1=0$."
      },
      "review": null,
      "options": {
       "A": "$-4$",
       "B": "$0$",
       "C": "$4$",
       "D": "$8$"
      },
      "solution": {
       "concepts": [
        "ws05-c5",
        "ws05-c6",
        "ws05-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "代入三個帶符號的係數",
          "en": "Substitute the signed coefficients"
         },
         "math": "\\Delta=(-2)^2-4(1)(1)=0",
         "zh": "負二要先加括號再平方；平方得到正四，之後才減去後面的乘積。",
         "en": "Bracket minus two before squaring to get positive four, then subtract the coefficient product."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "C",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "D",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        }
       ],
       "tip": {
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "B",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws05-w06",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 1,
      "code": "LV1-10",
      "source": "熱身練習（自編）",
      "stem": {
       "zh": "若 $\\alpha$ 是 $x^2-3x-4=0$ 的根，求 $\\alpha^2-3\\alpha$。",
       "en": "If $\\alpha$ is a root of $x^2-3x-4=0$, find $\\alpha^2-3\\alpha$."
      },
      "review": null,
      "options": {
       "A": "$-4$",
       "B": "$0$",
       "C": "$3$",
       "D": "$4$"
      },
      "solution": {
       "concepts": [
        "ws05-c5",
        "ws05-c6",
        "ws05-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "把根代回原方程",
          "en": "Substitute the root into the equation"
         },
         "math": "1\\alpha^2-3\\alpha-4=0\\quad\\Rightarrow\\quad 1\\alpha^2-3\\alpha=4",
         "zh": "根的意思是代入後方程成立；把常數移到右邊，先保留平方與一次項的整塊關係。",
         "en": "A root makes the equation true. Move the constant across and keep the quadratic and linear terms together."
        },
        {
         "title": {
          "zh": "找出整塊的倍數",
          "en": "Match the common multiple"
         },
         "math": "1\\alpha^2-3\\alpha=1(1\\alpha^2-3\\alpha)=4",
         "zh": "目標式的平方與一次項係數同時是原關係的相同倍數；整塊代入後才處理最後常數。",
         "en": "Both target coefficients share the same multiplier of the root relation. Substitute the whole block before adding any final constant."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "這個值未符合由原方程得到的整塊代入關係；檢查倍數的符號及最後的常數。",
         "en": "This value does not satisfy the substitution relation from the original equation. Check the multiplier sign and final constant.",
         "nudge": {
          "zh": "根代入原方程會等於零；先把平方與一次項湊成題目要的倍數，不必先求出根。",
          "en": "A root satisfies the equation. Match the requested quadratic and linear terms as a multiple; there is no need to solve for the root."
         }
        },
        {
         "opt": "B",
         "zh": "這個值未符合由原方程得到的整塊代入關係；檢查倍數的符號及最後的常數。",
         "en": "This value does not satisfy the substitution relation from the original equation. Check the multiplier sign and final constant.",
         "nudge": {
          "zh": "根代入原方程會等於零；先把平方與一次項湊成題目要的倍數，不必先求出根。",
          "en": "A root satisfies the equation. Match the requested quadratic and linear terms as a multiple; there is no need to solve for the root."
         }
        },
        {
         "opt": "C",
         "zh": "這個值未符合由原方程得到的整塊代入關係；檢查倍數的符號及最後的常數。",
         "en": "This value does not satisfy the substitution relation from the original equation. Check the multiplier sign and final constant.",
         "nudge": {
          "zh": "根代入原方程會等於零；先把平方與一次項湊成題目要的倍數，不必先求出根。",
          "en": "A root satisfies the equation. Match the requested quadratic and linear terms as a multiple; there is no need to solve for the root."
         }
        }
       ],
       "tip": {
        "zh": "根代入原方程會等於零；先把平方與一次項湊成題目要的倍數，不必先求出根。",
        "en": "A root satisfies the equation. Match the requested quadratic and linear terms as a multiple; there is no need to solve for the root."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-w07",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 1,
      "code": "LV1-11",
      "source": "熱身練習（自編）",
      "stem": {
       "zh": "方程 $x^2-5x+6=0$ 的兩根為 $\\alpha,\\beta$，求根之和。",
       "en": "The roots of $x^2-5x+6=0$ are $\\alpha,\\beta$. Find their sum."
      },
      "review": null,
      "options": {
       "A": "$-5$",
       "B": "$5$",
       "C": "$6$",
       "D": "$-6$"
      },
      "solution": {
       "concepts": [
        "ws05-c5",
        "ws05-c6",
        "ws05-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "根之和要把一次項係數變號",
          "en": "Negate the linear coefficient for the sum"
         },
         "math": "\\alpha+\\beta=-\\frac{-5}{1}=5",
         "zh": "二次項係數是正一，一次項係數是負五；根之和取後者相反數，便是正五。",
         "en": "The quadratic coefficient is one and the linear coefficient is minus five. Negating the latter gives a sum of five."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "C",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "D",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        }
       ],
       "tip": {
        "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
        "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-w08",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 1,
      "code": "LV1-12",
      "source": "熱身練習（自編）",
      "stem": {
       "zh": "方程 $2x^2-7x+3=0$ 的兩根為 $\\alpha,\\beta$，求根之積。",
       "en": "The roots of $2x^2-7x+3=0$ are $\\alpha,\\beta$. Find their product."
      },
      "review": null,
      "options": {
       "A": "$\\frac{7}{2}$",
       "B": "$-\\frac{3}{2}$",
       "C": "$\\frac{3}{2}$",
       "D": "$3$"
      },
      "solution": {
       "concepts": [
        "ws05-c5",
        "ws05-c6",
        "ws05-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "常數項除以二次項係數",
          "en": "Divide the constant by the quadratic coefficient"
         },
         "math": "\\alpha\\beta=\\frac{3}{2}",
         "zh": "根之積不是常數項本身；二次項係數不等於一時，還需要除以這個係數。",
         "en": "The product is not just the constant term. Divide by the quadratic coefficient when it differs from one."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "B",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "D",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        }
       ],
       "tip": {
        "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
        "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws05-m15",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-09",
      "source": "卷二選擇題 [HKDSE 2015 Paper 2 Q7]",
      "stem": {
       "zh": "若 $\\alpha$ 是 $x^{2} - 4x - 2 = 0$ 的根，求 $3 + 8\\alpha  - 2\\alpha ^{2}$ 的值。",
       "en": "If α is a root of the equation $x^{2} - 4x - 2 = 0$, then $3 + 8\\alpha  - 2\\alpha ^{2}$ ="
      },
      "review": null,
      "options": {
       "A": "$-3$",
       "B": "$-1$",
       "C": "$7$",
       "D": "$9$"
      },
      "solution": {
       "concepts": [
        "ws05-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把根代回原方程",
          "en": "Substitute the root into the equation"
         },
         "math": "1\\alpha^2-4\\alpha-2=0\\quad\\Rightarrow\\quad 1\\alpha^2-4\\alpha=2",
         "zh": "根的意思是代入後方程成立；把常數移到右邊，先保留平方與一次項的整塊關係。",
         "en": "A root makes the equation true. Move the constant across and keep the quadratic and linear terms together."
        },
        {
         "title": {
          "zh": "找出整塊的倍數",
          "en": "Match the common multiple"
         },
         "math": "-2\\alpha^2+8\\alpha+3=-2(1\\alpha^2-4\\alpha)+3=-1",
         "zh": "目標式的平方與一次項係數同時是原關係的相同倍數；整塊代入後才處理最後常數。",
         "en": "Both target coefficients share the same multiplier of the root relation. Substitute the whole block before adding any final constant."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "這個值未符合由原方程得到的整塊代入關係；檢查倍數的符號及最後的常數。",
         "en": "This value does not satisfy the substitution relation from the original equation. Check the multiplier sign and final constant.",
         "nudge": {
          "zh": "根代入原方程會等於零；先把平方與一次項湊成題目要的倍數，不必先求出根。",
          "en": "A root satisfies the equation. Match the requested quadratic and linear terms as a multiple; there is no need to solve for the root."
         }
        },
        {
         "opt": "C",
         "zh": "這個值未符合由原方程得到的整塊代入關係；檢查倍數的符號及最後的常數。",
         "en": "This value does not satisfy the substitution relation from the original equation. Check the multiplier sign and final constant.",
         "nudge": {
          "zh": "根代入原方程會等於零；先把平方與一次項湊成題目要的倍數，不必先求出根。",
          "en": "A root satisfies the equation. Match the requested quadratic and linear terms as a multiple; there is no need to solve for the root."
         }
        },
        {
         "opt": "D",
         "zh": "這個值未符合由原方程得到的整塊代入關係；檢查倍數的符號及最後的常數。",
         "en": "This value does not satisfy the substitution relation from the original equation. Check the multiplier sign and final constant.",
         "nudge": {
          "zh": "根代入原方程會等於零；先把平方與一次項湊成題目要的倍數，不必先求出根。",
          "en": "A root satisfies the equation. Match the requested quadratic and linear terms as a multiple; there is no need to solve for the root."
         }
        }
       ],
       "tip": {
        "zh": "根代入原方程會等於零；先把平方與一次項湊成題目要的倍數，不必先求出根。",
        "en": "A root satisfies the equation. Match the requested quadratic and linear terms as a multiple; there is no need to solve for the root."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m16",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-10",
      "source": "卷二選擇題 [HKDSE 2015 Paper 2 Q7]",
      "stem": {
       "zh": "若 $\\beta$ 是 $3x^{2} - 5x - 7 = 0$ 的根，求 $4 + 10\\beta  - 6\\beta ^{2}$ 的值。",
       "en": "If β is a root of the equation $3x^{2} - 5x - 7 = 0$, then $4 + 10\\beta  - 6\\beta ^{2}$ ="
      },
      "review": null,
      "options": {
       "A": "$-10$",
       "B": "$-3$",
       "C": "$11$",
       "D": "$18$"
      },
      "solution": {
       "concepts": [
        "ws05-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把根代回原方程",
          "en": "Substitute the root into the equation"
         },
         "math": "3\\beta^2-5\\beta-7=0\\quad\\Rightarrow\\quad 3\\beta^2-5\\beta=7",
         "zh": "根的意思是代入後方程成立；把常數移到右邊，先保留平方與一次項的整塊關係。",
         "en": "A root makes the equation true. Move the constant across and keep the quadratic and linear terms together."
        },
        {
         "title": {
          "zh": "找出整塊的倍數",
          "en": "Match the common multiple"
         },
         "math": "-6\\beta^2+10\\beta+4=-2(3\\beta^2-5\\beta)+4=-10",
         "zh": "目標式的平方與一次項係數同時是原關係的相同倍數；整塊代入後才處理最後常數。",
         "en": "Both target coefficients share the same multiplier of the root relation. Substitute the whole block before adding any final constant."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "這個值未符合由原方程得到的整塊代入關係；檢查倍數的符號及最後的常數。",
         "en": "This value does not satisfy the substitution relation from the original equation. Check the multiplier sign and final constant.",
         "nudge": {
          "zh": "根代入原方程會等於零；先把平方與一次項湊成題目要的倍數，不必先求出根。",
          "en": "A root satisfies the equation. Match the requested quadratic and linear terms as a multiple; there is no need to solve for the root."
         }
        },
        {
         "opt": "C",
         "zh": "這個值未符合由原方程得到的整塊代入關係；檢查倍數的符號及最後的常數。",
         "en": "This value does not satisfy the substitution relation from the original equation. Check the multiplier sign and final constant.",
         "nudge": {
          "zh": "根代入原方程會等於零；先把平方與一次項湊成題目要的倍數，不必先求出根。",
          "en": "A root satisfies the equation. Match the requested quadratic and linear terms as a multiple; there is no need to solve for the root."
         }
        },
        {
         "opt": "D",
         "zh": "這個值未符合由原方程得到的整塊代入關係；檢查倍數的符號及最後的常數。",
         "en": "This value does not satisfy the substitution relation from the original equation. Check the multiplier sign and final constant.",
         "nudge": {
          "zh": "根代入原方程會等於零；先把平方與一次項湊成題目要的倍數，不必先求出根。",
          "en": "A root satisfies the equation. Match the requested quadratic and linear terms as a multiple; there is no need to solve for the root."
         }
        }
       ],
       "tip": {
        "zh": "根代入原方程會等於零；先把平方與一次項湊成題目要的倍數，不必先求出根。",
        "en": "A root satisfies the equation. Match the requested quadratic and linear terms as a multiple; there is no need to solve for the root."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m17",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-11",
      "source": "卷二選擇題 [HKDSE Practice Paper 2 Q6, HKCEE 2009 Paper 2 Q8]",
      "stem": {
       "zh": "方程 $x^{2} - mx + 6m = 0$ 有兩相等實根，求 $m$ 的值。",
       "en": "Let m be a constant. If the quadratic equation $x^{2} - mx + 6m = 0$ has equal roots, then m ="
      },
      "review": null,
      "options": {
       "A": "$6$",
       "B": "$24$",
       "C": "$0\\ \\text{or}\\ 6$",
       "D": "$0\\ \\text{or}\\ 24$"
      },
      "solution": {
       "concepts": [
        "ws05-c5"
       ],
       "steps": [
        {
         "title": {
          "zh": "先選正確的判別式條件",
          "en": "Choose the discriminant condition"
         },
         "math": "\\Delta=0",
         "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
         "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
        },
        {
         "title": {
          "zh": "連符號代入三個係數",
          "en": "Substitute all three signed coefficients"
         },
         "math": "\\Delta=(-m)^2-4(1)(6m)=0",
         "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
         "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs."
        },
        {
         "title": {
          "zh": "展開並合併常數項",
          "en": "Expand and combine constants"
         },
         "math": "m^2-24m=0",
         "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
         "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
        },
        {
         "title": {
          "zh": "求參數並檢查端點",
          "en": "Solve for the parameter and endpoints"
         },
         "math": "m=0\\ \\text{or}\\ m=24",
         "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
         "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "B",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "C",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        }
       ],
       "tip": {
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "D",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws05-m18",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-12",
      "source": "卷二選擇題 [HKDSE Practice Paper 2 Q6, HKCEE 2009 Paper 2 Q8]",
      "stem": {
       "zh": "方程 $8x^{2} + 4kx - k = 0$ 有兩相等實根，求 $k$ 的值。",
       "en": "Let k be a constant. If the quadratic equation $8x^{2} + 4kx - k = 0$ has equal roots, then k ="
      },
      "review": null,
      "options": {
       "A": "$-2$",
       "B": "$2$",
       "C": "$-2\\ \\text{or}\\ 0$",
       "D": "$0\\ \\text{or}\\ 2$"
      },
      "solution": {
       "concepts": [
        "ws05-c5"
       ],
       "steps": [
        {
         "title": {
          "zh": "先選正確的判別式條件",
          "en": "Choose the discriminant condition"
         },
         "math": "\\Delta=0",
         "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
         "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
        },
        {
         "title": {
          "zh": "連符號代入三個係數",
          "en": "Substitute all three signed coefficients"
         },
         "math": "\\Delta=(4k)^2-4(8)(-k)=0",
         "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
         "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs."
        },
        {
         "title": {
          "zh": "展開並合併常數項",
          "en": "Expand and combine constants"
         },
         "math": "16k^2+32k=0",
         "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
         "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
        },
        {
         "title": {
          "zh": "求參數並檢查端點",
          "en": "Solve for the parameter and endpoints"
         },
         "math": "k=-2\\ \\text{or}\\ k=0",
         "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
         "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "B",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "D",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        }
       ],
       "tip": {
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m19",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-13",
      "source": "卷二選擇題 [HKDSE 2016 Paper 2 Q8, HKCEE 2005 P2 Q8]",
      "stem": {
       "zh": "方程 $kx^{2} + 8x - (8 + k) = 0$ 有兩相等實根，求 $k$ 的值。",
       "en": "If the quadratic equation $kx^{2} + 8x - (8 + k) = 0$ has equal roots, then k ="
      },
      "review": null,
      "options": {
       "A": "$-8$",
       "B": "$-4$",
       "C": "$4$",
       "D": "$8$"
      },
      "solution": {
       "concepts": [
        "ws05-c5"
       ],
       "steps": [
        {
         "title": {
          "zh": "先選正確的判別式條件",
          "en": "Choose the discriminant condition"
         },
         "math": "\\Delta=0",
         "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
         "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
        },
        {
         "title": {
          "zh": "連符號代入三個係數",
          "en": "Substitute all three signed coefficients"
         },
         "math": "\\Delta=8^2-4(k)(-8-k)=0",
         "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
         "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs."
        },
        {
         "title": {
          "zh": "展開並合併常數項",
          "en": "Expand and combine constants"
         },
         "math": "4(k+4)^2=0",
         "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
         "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
        },
        {
         "title": {
          "zh": "求參數並檢查端點",
          "en": "Solve for the parameter and endpoints"
         },
         "math": "k=-4",
         "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
         "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "C",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "D",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        }
       ],
       "tip": {
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m20",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-14",
      "source": "卷二選擇題 [HKDSE 2016 Paper 2 Q8, HKCEE 2005 P2 Q8]",
      "stem": {
       "zh": "方程 $3x^{2} - kx + k + 9 = 0$ 有兩相等實根，求 $k$ 的值。",
       "en": "If k is a constant such that the quadratic equation $3x^{2} - kx + k + 9 = 0$ has equal roots, then k ="
      },
      "review": null,
      "options": {
       "A": "$-3$",
       "B": "$12$",
       "C": "$-6\\ \\text{or}\\ 18$",
       "D": "$-12\\ \\text{or}\\ 9$"
      },
      "solution": {
       "concepts": [
        "ws05-c5"
       ],
       "steps": [
        {
         "title": {
          "zh": "先選正確的判別式條件",
          "en": "Choose the discriminant condition"
         },
         "math": "\\Delta=0",
         "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
         "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
        },
        {
         "title": {
          "zh": "連符號代入三個係數",
          "en": "Substitute all three signed coefficients"
         },
         "math": "\\Delta=(-k)^2-4(3)(k+9)=0",
         "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
         "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs."
        },
        {
         "title": {
          "zh": "展開並合併常數項",
          "en": "Expand and combine constants"
         },
         "math": "k^2-12k-108=0",
         "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
         "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
        },
        {
         "title": {
          "zh": "求參數並檢查端點",
          "en": "Solve for the parameter and endpoints"
         },
         "math": "k=-6\\ \\text{or}\\ k=18",
         "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
         "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "B",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "D",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        }
       ],
       "tip": {
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws05-m21",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-15",
      "source": "卷二選擇題 [HKDSE Sample Paper 2 Q7, HKCEE 2010 Paper 2 Q10]",
      "stem": {
       "zh": "方程 $x^{2} - 2x = 9 + p$ 沒有實根，求 $p$ 的取值範圍。",
       "en": "Find the range of values of p such that the quadratic equation $x^{2} - 2x = 9 + p$ has no real roots."
      },
      "review": null,
      "options": {
       "A": "$p > -10$",
       "B": "$p < -10$",
       "C": "$p > -8$",
       "D": "$p < -8$"
      },
      "solution": {
       "concepts": [
        "ws05-c5"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把方程右邊整理成零",
          "en": "First set the right-hand side to zero"
         },
         "math": "x^2-2x-9-p=0",
         "zh": "把右邊的項移到左邊，常數項要連符號合併；完成後才讀取三個係數計算判別式。",
         "en": "Move the right-hand terms to the left and combine signed constants. Only then read the three coefficients for the discriminant."
        },
        {
         "title": {
          "zh": "先選正確的判別式條件",
          "en": "Choose the discriminant condition"
         },
         "math": "\\Delta<0",
         "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
         "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
        },
        {
         "title": {
          "zh": "連符號代入三個係數",
          "en": "Substitute all three signed coefficients"
         },
         "math": "\\Delta=(-2)^2-4(1)(-9-p)<0",
         "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
         "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs."
        },
        {
         "title": {
          "zh": "展開並合併常數項",
          "en": "Expand and combine constants"
         },
         "math": "40+4p<0",
         "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
         "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
        },
        {
         "title": {
          "zh": "求參數並檢查端點",
          "en": "Solve for the parameter and endpoints"
         },
         "math": "p<-10",
         "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
         "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "C",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "D",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        }
       ],
       "tip": {
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m22",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-16",
      "source": "卷二選擇題 [HKDSE Sample Paper 2 Q7, HKCEE 2010 Paper 2 Q10]",
      "stem": {
       "zh": "方程 $x^{2} - 4x + k = 1$ 沒有實根，求 $k$ 的取值範圍。",
       "en": "Find the range of values of k such that the quadratic equation $x^{2} - 4x + k = 1$ has no real roots."
      },
      "review": null,
      "options": {
       "A": "$k > 4$",
       "B": "$k < 4$",
       "C": "$k > 5$",
       "D": "$k < 5$"
      },
      "solution": {
       "concepts": [
        "ws05-c5"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把方程右邊整理成零",
          "en": "First set the right-hand side to zero"
         },
         "math": "x^2-4x+k-1=0",
         "zh": "把右邊的項移到左邊，常數項要連符號合併；完成後才讀取三個係數計算判別式。",
         "en": "Move the right-hand terms to the left and combine signed constants. Only then read the three coefficients for the discriminant."
        },
        {
         "title": {
          "zh": "先選正確的判別式條件",
          "en": "Choose the discriminant condition"
         },
         "math": "\\Delta<0",
         "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
         "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
        },
        {
         "title": {
          "zh": "連符號代入三個係數",
          "en": "Substitute all three signed coefficients"
         },
         "math": "\\Delta=(-4)^2-4(1)(k-1)<0",
         "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
         "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs."
        },
        {
         "title": {
          "zh": "展開並合併常數項",
          "en": "Expand and combine constants"
         },
         "math": "20-4k<0",
         "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
         "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
        },
        {
         "title": {
          "zh": "求參數並檢查端點",
          "en": "Solve for the parameter and endpoints"
         },
         "math": "k>5",
         "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
         "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "B",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "D",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        }
       ],
       "tip": {
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m23",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-17",
      "source": "卷二選擇題 [HKCEE 2006 Paper 2 Q9]",
      "stem": {
       "zh": "方程 $x^{2} + 8x - m = 7$ 有兩相異實根，求 $m$ 的取值範圍。",
       "en": "Find the range of values of m such that the quadratic equation $x^{2} + 8x - m = 7$ has two distinct real roots."
      },
      "review": null,
      "options": {
       "A": "$m > -23$",
       "B": "$m \\ge  -23$",
       "C": "$m > -16$",
       "D": "$m \\ge  -16$"
      },
      "solution": {
       "concepts": [
        "ws05-c5"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把方程右邊整理成零",
          "en": "First set the right-hand side to zero"
         },
         "math": "x^2+8x-m-7=0",
         "zh": "把右邊的項移到左邊，常數項要連符號合併；完成後才讀取三個係數計算判別式。",
         "en": "Move the right-hand terms to the left and combine signed constants. Only then read the three coefficients for the discriminant."
        },
        {
         "title": {
          "zh": "先選正確的判別式條件",
          "en": "Choose the discriminant condition"
         },
         "math": "\\Delta>0",
         "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
         "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
        },
        {
         "title": {
          "zh": "連符號代入三個係數",
          "en": "Substitute all three signed coefficients"
         },
         "math": "\\Delta=8^2-4(1)(-m-7)>0",
         "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
         "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs."
        },
        {
         "title": {
          "zh": "展開並合併常數項",
          "en": "Expand and combine constants"
         },
         "math": "92+4m>0",
         "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
         "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
        },
        {
         "title": {
          "zh": "求參數並檢查端點",
          "en": "Solve for the parameter and endpoints"
         },
         "math": "m>-23",
         "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
         "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "C",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "D",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        }
       ],
       "tip": {
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws05-m24",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-18",
      "source": "卷二選擇題 [HKCEE 2006 Paper 2 Q9]",
      "stem": {
       "zh": "方程 $x^{2} - 6x + h = -2$ 有兩相異實根，求 $h$ 的取值範圍。",
       "en": "Find the range of values of h such that the quadratic equation $x^{2} - 6x + h = -2$ has two distinct real roots."
      },
      "review": null,
      "options": {
       "A": "$h > 7$",
       "B": "$h < 7$",
       "C": "$h > 9$",
       "D": "$h < 9$"
      },
      "solution": {
       "concepts": [
        "ws05-c5"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把方程右邊整理成零",
          "en": "First set the right-hand side to zero"
         },
         "math": "x^2-6x+h+2=0",
         "zh": "把右邊的項移到左邊，常數項要連符號合併；完成後才讀取三個係數計算判別式。",
         "en": "Move the right-hand terms to the left and combine signed constants. Only then read the three coefficients for the discriminant."
        },
        {
         "title": {
          "zh": "先選正確的判別式條件",
          "en": "Choose the discriminant condition"
         },
         "math": "\\Delta>0",
         "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
         "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
        },
        {
         "title": {
          "zh": "連符號代入三個係數",
          "en": "Substitute all three signed coefficients"
         },
         "math": "\\Delta=(-6)^2-4(1)(h+2)>0",
         "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
         "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs."
        },
        {
         "title": {
          "zh": "展開並合併常數項",
          "en": "Expand and combine constants"
         },
         "math": "28-4h>0",
         "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
         "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
        },
        {
         "title": {
          "zh": "求參數並檢查端點",
          "en": "Solve for the parameter and endpoints"
         },
         "math": "h<7",
         "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
         "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "C",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "D",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        }
       ],
       "tip": {
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m25",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-19",
      "source": "卷二選擇題 [HKDSE 2014 Paper 2 Q4]",
      "stem": {
       "zh": "方程 $x^{2} + cx + c = -3$ 有兩相等實根，求 $c$ 的值。",
       "en": "Let c be a constant. If the quadratic equation $x^{2} + cx + c = -3$ has equal roots, then c ="
      },
      "review": null,
      "options": {
       "A": "$-6\\ \\text{or}\\ 2$",
       "B": "$-2\\ \\text{or}\\ 6$",
       "C": "$0\\ \\text{or}\\ -4$",
       "D": "$0\\ \\text{or}\\ 4$"
      },
      "solution": {
       "concepts": [
        "ws05-c5"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把方程右邊整理成零",
          "en": "First set the right-hand side to zero"
         },
         "math": "x^2+cx+c+3=0",
         "zh": "把右邊的項移到左邊，常數項要連符號合併；完成後才讀取三個係數計算判別式。",
         "en": "Move the right-hand terms to the left and combine signed constants. Only then read the three coefficients for the discriminant."
        },
        {
         "title": {
          "zh": "先選正確的判別式條件",
          "en": "Choose the discriminant condition"
         },
         "math": "\\Delta=0",
         "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
         "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
        },
        {
         "title": {
          "zh": "連符號代入三個係數",
          "en": "Substitute all three signed coefficients"
         },
         "math": "\\Delta=c^2-4(1)(c+3)=0",
         "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
         "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs."
        },
        {
         "title": {
          "zh": "展開並合併常數項",
          "en": "Expand and combine constants"
         },
         "math": "c^2-4c-12=0",
         "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
         "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
        },
        {
         "title": {
          "zh": "求參數並檢查端點",
          "en": "Solve for the parameter and endpoints"
         },
         "math": "c=-2\\ \\text{or}\\ c=6",
         "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
         "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "C",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "D",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        }
       ],
       "tip": {
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m26",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-20",
      "source": "卷二選擇題 [HKDSE 2014 Paper 2 Q4]",
      "stem": {
       "zh": "方程 $3x^{2} + kx - k = -24$ 有兩相等實根，求 $k$ 的值。",
       "en": "Let k be a constant. If the quadratic equation $3x^{2} + kx - k = -24$ has equal roots, then k ="
      },
      "review": null,
      "options": {
       "A": "$-24\\ \\text{or}\\ 12$",
       "B": "$-12\\ \\text{or}\\ 24$",
       "C": "$-12\\ \\text{or}\\ 8$",
       "D": "$-8\\ \\text{or}\\ 12$"
      },
      "solution": {
       "concepts": [
        "ws05-c5"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把方程右邊整理成零",
          "en": "First set the right-hand side to zero"
         },
         "math": "3x^2+kx+24-k=0",
         "zh": "把右邊的項移到左邊，常數項要連符號合併；完成後才讀取三個係數計算判別式。",
         "en": "Move the right-hand terms to the left and combine signed constants. Only then read the three coefficients for the discriminant."
        },
        {
         "title": {
          "zh": "先選正確的判別式條件",
          "en": "Choose the discriminant condition"
         },
         "math": "\\Delta=0",
         "zh": "無實根用小於零，重根用等於零，有實根用大於或等於零，兩相異實根則嚴格大於零。",
         "en": "Use a negative discriminant for no real roots, zero for repeated roots, nonnegative for real roots, and positive for distinct real roots."
        },
        {
         "title": {
          "zh": "連符號代入三個係數",
          "en": "Substitute all three signed coefficients"
         },
         "math": "\\Delta=k^2-4(3)(24-k)=0",
         "zh": "先把方程整理成右邊為零，代入平方項、一次項和常數項的係數；負數必須連同符號處理。",
         "en": "Write the equation equal to zero, then substitute the quadratic, linear and constant coefficients with their signs."
        },
        {
         "title": {
          "zh": "展開並合併常數項",
          "en": "Expand and combine constants"
         },
         "math": "k^2+12k-288=0",
         "zh": "平方項的負號要放進括號；計算乘積時先看清兩個負數相乘會變正。",
         "en": "Bracket a negative coefficient before squaring. Track the signs when multiplying the three coefficient factors."
        },
        {
         "title": {
          "zh": "求參數並檢查端點",
          "en": "Solve for the parameter and endpoints"
         },
         "math": "k=-24\\ \\text{or}\\ k=12",
         "zh": "解不等式時，若除以負數，必須反轉不等號；等號是否保留，由題目容許不容許重根決定。",
         "en": "Reverse the inequality if dividing by a negative number. Include equality only when the requested root condition permits repeated roots."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "C",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        },
        {
         "opt": "D",
         "zh": "此選項的邊界、方向或開閉端點未符合判別式條件；特別檢查等號是否應包含。",
         "en": "This boundary, direction or endpoint inclusion does not match the discriminant condition. Check whether equality belongs.",
         "nudge": {
          "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
          "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
         }
        }
       ],
       "tip": {
        "zh": "先整理成右邊為零的二次式，再分清無實根、重根或相異實根；除以負數時反轉不等號。",
        "en": "Write a quadratic equal to zero. Distinguish no real, repeated or distinct real roots, and reverse inequalities when dividing by a negative number."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws05-m27",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-23",
      "source": "卷二選擇題 [HKDSE 2013 Paper 2 Q35]",
      "stem": {
       "zh": "已知兩個不同的數滿足 $9\\alpha=\\alpha^2-7,\\quad9\\beta=\\beta^2-7$，求 $\\alpha  + \\beta$。",
       "en": "If α ≠ β and $9\\alpha=\\alpha^2-7,\\quad9\\beta=\\beta^2-7$, then $\\alpha  + \\beta$ ="
      },
      "review": null,
      "options": {
       "A": "$7$",
       "B": "$-7$",
       "C": "$9$",
       "D": "$-9$"
      },
      "solution": {
       "concepts": [
        "ws05-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "辨認兩個數是同一方程的根",
          "en": "Identify roots of the same quadratic"
         },
         "math": "1x^2+(-9)x+(-7)=0",
         "zh": "把每個數滿足的關係移項到右邊為零；兩個不同的數便是這個二次方程的兩根。",
         "en": "Rearrange the shared relation into a quadratic equal to zero. The two distinct numbers are its roots."
        },
        {
         "title": {
          "zh": "先寫兩根的和與積",
          "en": "Write the sum and product"
         },
         "math": "\\alpha+\\beta=-\\frac{-9}{1}=9,\\quad\\alpha\\beta=\\frac{-7}{1}=-7",
         "zh": "根之和是一次項係數的相反數除以二次項係數；根之積是常數項除以二次項係數。",
         "en": "The sum is minus the linear coefficient divided by the quadratic coefficient. The product is the constant divided by the quadratic coefficient."
        },
        {
         "title": {
          "zh": "整塊代入並化簡",
          "en": "Substitute the whole expressions"
         },
         "math": "\\alpha+\\beta=9",
         "zh": "把和與積各自加括號後代入；減去負數要變加，平方則要包括整個根之和。",
         "en": "Bracket the substituted sum and product. Subtracting a negative changes to addition, and the square applies to the entire sum."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "B",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "D",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        }
       ],
       "tip": {
        "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
        "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m28",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-24",
      "source": "卷二選擇題 [HKDSE 2013 Paper 2 Q35]",
      "stem": {
       "zh": "已知兩個不同的數滿足 $6\\alpha=5-2\\alpha^2,\\quad6\\beta=5-2\\beta^2$，求 $\\alpha \\beta$。",
       "en": "If α ≠ β and $6\\alpha=5-2\\alpha^2,\\quad6\\beta=5-2\\beta^2$, then $\\alpha \\beta$ ="
      },
      "review": null,
      "options": {
       "A": "$\\frac{5}{2}$",
       "B": "$-\\frac{5}{2}$",
       "C": "$3$",
       "D": "$-3$"
      },
      "solution": {
       "concepts": [
        "ws05-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "辨認兩個數是同一方程的根",
          "en": "Identify roots of the same quadratic"
         },
         "math": "2x^2+(6)x+(-5)=0",
         "zh": "把每個數滿足的關係移項到右邊為零；兩個不同的數便是這個二次方程的兩根。",
         "en": "Rearrange the shared relation into a quadratic equal to zero. The two distinct numbers are its roots."
        },
        {
         "title": {
          "zh": "先寫兩根的和與積",
          "en": "Write the sum and product"
         },
         "math": "\\alpha+\\beta=-\\frac{6}{2}=-3,\\quad\\alpha\\beta=\\frac{-5}{2}=-\\frac{5}{2}",
         "zh": "根之和是一次項係數的相反數除以二次項係數；根之積是常數項除以二次項係數。",
         "en": "The sum is minus the linear coefficient divided by the quadratic coefficient. The product is the constant divided by the quadratic coefficient."
        },
        {
         "title": {
          "zh": "整塊代入並化簡",
          "en": "Substitute the whole expressions"
         },
         "math": "\\alpha\\beta=-\\frac{5}{2}",
         "zh": "把和與積各自加括號後代入；減去負數要變加，平方則要包括整個根之和。",
         "en": "Bracket the substituted sum and product. Subtracting a negative changes to addition, and the square applies to the entire sum."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "C",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "D",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        }
       ],
       "tip": {
        "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
        "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m29",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-25",
      "source": "卷二選擇題 [HKDSE 2018 Paper 2 Q36, HKCEE 2004 Paper 2 Q42]",
      "stem": {
       "zh": "已知兩個不同的數滿足 $a^2=12-3a,\\quad b^2=12-3b$，求 $(a - 1)(b - 1)$。",
       "en": "If a ≠ b and $a^2=12-3a,\\quad b^2=12-3b$, then $(a - 1)(b - 1)$ ="
      },
      "review": null,
      "options": {
       "A": "$-14$",
       "B": "$-8$",
       "C": "$10$",
       "D": "$16$"
      },
      "solution": {
       "concepts": [
        "ws05-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "辨認兩個數是同一方程的根",
          "en": "Identify roots of the same quadratic"
         },
         "math": "1x^2+(3)x+(-12)=0",
         "zh": "把每個數滿足的關係移項到右邊為零；兩個不同的數便是這個二次方程的兩根。",
         "en": "Rearrange the shared relation into a quadratic equal to zero. The two distinct numbers are its roots."
        },
        {
         "title": {
          "zh": "先寫兩根的和與積",
          "en": "Write the sum and product"
         },
         "math": "a+b=-\\frac{3}{1}=-3,\\quad ab=\\frac{-12}{1}=-12",
         "zh": "根之和是一次項係數的相反數除以二次項係數；根之積是常數項除以二次項係數。",
         "en": "The sum is minus the linear coefficient divided by the quadratic coefficient. The product is the constant divided by the quadratic coefficient."
        },
        {
         "title": {
          "zh": "把目標改寫成和與積",
          "en": "Rewrite the target using sum and product"
         },
         "math": "(a-1)(b-1)=ab-(a+b)+1",
         "zh": "先用恆等式整理目標，令它只包含根之和與根之積，便不必各自求出兩個根。",
         "en": "Use an identity to express the target entirely through the sum and product, avoiding the need to solve for the individual roots."
        },
        {
         "title": {
          "zh": "整塊代入並化簡",
          "en": "Substitute the whole expressions"
         },
         "math": "(-12)-(-3)+1=-8",
         "zh": "把和與積各自加括號後代入；減去負數要變加，平方則要包括整個根之和。",
         "en": "Bracket the substituted sum and product. Subtracting a negative changes to addition, and the square applies to the entire sum."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "C",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "D",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        }
       ],
       "tip": {
        "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
        "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "B",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws05-m30",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-26",
      "source": "卷二選擇題 [HKDSE 2018 Paper 2 Q36, HKCEE 2004 Paper 2 Q42]",
      "stem": {
       "zh": "已知兩個不同的數滿足 $4m^{2} - 15m = 4n^{2} - 15n = 10$，求 $(m - 6)(n - 6)$。",
       "en": "If m ≠ n and $4m^{2} - 15m = 4n^{2} - 15n = 10$, then $(m - 6)(n - 6)$ ="
      },
      "review": null,
      "options": {
       "A": "$11$",
       "B": "$16$",
       "C": "$56$",
       "D": "$61$"
      },
      "solution": {
       "concepts": [
        "ws05-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "辨認兩個數是同一方程的根",
          "en": "Identify roots of the same quadratic"
         },
         "math": "4x^2+(-15)x+(-10)=0",
         "zh": "把每個數滿足的關係移項到右邊為零；兩個不同的數便是這個二次方程的兩根。",
         "en": "Rearrange the shared relation into a quadratic equal to zero. The two distinct numbers are its roots."
        },
        {
         "title": {
          "zh": "先寫兩根的和與積",
          "en": "Write the sum and product"
         },
         "math": "m+n=-\\frac{-15}{4}=\\frac{15}{4},\\quad mn=\\frac{-10}{4}=-\\frac{5}{2}",
         "zh": "根之和是一次項係數的相反數除以二次項係數；根之積是常數項除以二次項係數。",
         "en": "The sum is minus the linear coefficient divided by the quadratic coefficient. The product is the constant divided by the quadratic coefficient."
        },
        {
         "title": {
          "zh": "把目標改寫成和與積",
          "en": "Rewrite the target using sum and product"
         },
         "math": "(m-6)(n-6)=mn-6(m+n)+36",
         "zh": "先用恆等式整理目標，令它只包含根之和與根之積，便不必各自求出兩個根。",
         "en": "Use an identity to express the target entirely through the sum and product, avoiding the need to solve for the individual roots."
        },
        {
         "title": {
          "zh": "整塊代入並化簡",
          "en": "Substitute the whole expressions"
         },
         "math": "(-\\frac{5}{2})-6\\cdot (\\frac{15}{4})+36=11",
         "zh": "把和與積各自加括號後代入；減去負數要變加，平方則要包括整個根之和。",
         "en": "Bracket the substituted sum and product. Subtracting a negative changes to addition, and the square applies to the entire sum."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "C",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "D",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        }
       ],
       "tip": {
        "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
        "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m31",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-27",
      "source": "卷二選擇題 [HKCEE 2001 Paper 2 Q39]",
      "stem": {
       "zh": "已知兩個不同的數滿足 $a^2+2a-9=0,\\quad b^2+2b-9=0$，求 $a^{2} + b^{2}$。",
       "en": "If a, b are distinct real numbers and $a^2+2a-9=0,\\quad b^2+2b-9=0$, find $a^{2} + b^{2}$."
      },
      "review": null,
      "options": {
       "A": "$-14$",
       "B": "$4$",
       "C": "$22$",
       "D": "$81$"
      },
      "solution": {
       "concepts": [
        "ws05-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "辨認兩個數是同一方程的根",
          "en": "Identify roots of the same quadratic"
         },
         "math": "1x^2+(2)x+(-9)=0",
         "zh": "把每個數滿足的關係移項到右邊為零；兩個不同的數便是這個二次方程的兩根。",
         "en": "Rearrange the shared relation into a quadratic equal to zero. The two distinct numbers are its roots."
        },
        {
         "title": {
          "zh": "先寫兩根的和與積",
          "en": "Write the sum and product"
         },
         "math": "a+b=-\\frac{2}{1}=-2,\\quad ab=\\frac{-9}{1}=-9",
         "zh": "根之和是一次項係數的相反數除以二次項係數；根之積是常數項除以二次項係數。",
         "en": "The sum is minus the linear coefficient divided by the quadratic coefficient. The product is the constant divided by the quadratic coefficient."
        },
        {
         "title": {
          "zh": "把目標改寫成和與積",
          "en": "Rewrite the target using sum and product"
         },
         "math": "(a+b)^2-2ab",
         "zh": "先用恆等式整理目標，令它只包含根之和與根之積，便不必各自求出兩個根。",
         "en": "Use an identity to express the target entirely through the sum and product, avoiding the need to solve for the individual roots."
        },
        {
         "title": {
          "zh": "整塊代入並化簡",
          "en": "Substitute the whole expressions"
         },
         "math": "(-2)\\cdot (-2)-2\\cdot (-9)=22",
         "zh": "把和與積各自加括號後代入；減去負數要變加，平方則要包括整個根之和。",
         "en": "Bracket the substituted sum and product. Subtracting a negative changes to addition, and the square applies to the entire sum."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "B",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "D",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        }
       ],
       "tip": {
        "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
        "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws05-m32",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-28",
      "source": "卷二選擇題 [Modified from HKCEE 2001 Paper 2 Q39]",
      "stem": {
       "zh": "已知兩個不同的數滿足 $m^{2} - 8m = n^{2} - 8n = 5$，求 $m^{2} + n^{2}$。",
       "en": "If m ≠ n and $m^{2} - 8m = n^{2} - 8n = 5$, then $m^{2} + n^{2}$ ="
      },
      "review": null,
      "options": {
       "A": "$25$",
       "B": "$54$",
       "C": "$64$",
       "D": "$74$"
      },
      "solution": {
       "concepts": [
        "ws05-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "辨認兩個數是同一方程的根",
          "en": "Identify roots of the same quadratic"
         },
         "math": "1x^2+(-8)x+(-5)=0",
         "zh": "把每個數滿足的關係移項到右邊為零；兩個不同的數便是這個二次方程的兩根。",
         "en": "Rearrange the shared relation into a quadratic equal to zero. The two distinct numbers are its roots."
        },
        {
         "title": {
          "zh": "先寫兩根的和與積",
          "en": "Write the sum and product"
         },
         "math": "m+n=-\\frac{-8}{1}=8,\\quad mn=\\frac{-5}{1}=-5",
         "zh": "根之和是一次項係數的相反數除以二次項係數；根之積是常數項除以二次項係數。",
         "en": "The sum is minus the linear coefficient divided by the quadratic coefficient. The product is the constant divided by the quadratic coefficient."
        },
        {
         "title": {
          "zh": "把目標改寫成和與積",
          "en": "Rewrite the target using sum and product"
         },
         "math": "(m+n)^2-2mn",
         "zh": "先用恆等式整理目標，令它只包含根之和與根之積，便不必各自求出兩個根。",
         "en": "Use an identity to express the target entirely through the sum and product, avoiding the need to solve for the individual roots."
        },
        {
         "title": {
          "zh": "整塊代入並化簡",
          "en": "Substitute the whole expressions"
         },
         "math": "(8)\\cdot (8)-2\\cdot (-5)=74",
         "zh": "把和與積各自加括號後代入；減去負數要變加，平方則要包括整個根之和。",
         "en": "Bracket the substituted sum and product. Subtracting a negative changes to addition, and the square applies to the entire sum."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "B",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "C",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        }
       ],
       "tip": {
        "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
        "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws05-m33",
      "type": "mc",
      "topic": "ws05",
      "unit": 1,
      "subtopic": "quadratic-equations",
      "difficulty": 2,
      "code": "LV2-29",
      "source": "卷二選擇題 [HKDSE 2015 Paper 2 Q34]",
      "stem": {
       "zh": "方程 $x^2+qx+6=0$ 的兩根為 $\\alpha,\\beta$，求 $\\alpha^2+\\beta^2$。",
       "en": "Let q be a constant. If the roots of the quadratic equation $x^{2} + qx + 6 = 0$ are α and β, then $\\alpha ^{2} + \\beta ^{2}$ ="
      },
      "review": null,
      "options": {
       "A": "$q^{2}$",
       "B": "$q^{2} - 12$",
       "C": "$q^{2} + 12$",
       "D": "$q^{2} + 24$"
      },
      "solution": {
       "concepts": [
        "ws05-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "辨認兩個數是同一方程的根",
          "en": "Identify roots of the same quadratic"
         },
         "math": "1x^2+(q)x+(6)=0",
         "zh": "題目已給出方程的兩根，直接從標準式讀出三個係數；不必先算出每個根的數值。",
         "en": "The roots are already given as the roots of this equation. Read the three standard-form coefficients without solving for individual values."
        },
        {
         "title": {
          "zh": "先寫兩根的和與積",
          "en": "Write the sum and product"
         },
         "math": "\\alpha+\\beta=-\\frac{q}{1}=-q,\\quad\\alpha\\beta=\\frac{6}{1}=6",
         "zh": "根之和是一次項係數的相反數除以二次項係數；根之積是常數項除以二次項係數。",
         "en": "The sum is minus the linear coefficient divided by the quadratic coefficient. The product is the constant divided by the quadratic coefficient."
        },
        {
         "title": {
          "zh": "把目標改寫成和與積",
          "en": "Rewrite the target using sum and product"
         },
         "math": "(\\alpha+\\beta)^2-2\\alpha\\beta",
         "zh": "先用恆等式整理目標，令它只包含根之和與根之積，便不必各自求出兩個根。",
         "en": "Use an identity to express the target entirely through the sum and product, avoiding the need to solve for the individual roots."
        },
        {
         "title": {
          "zh": "整塊代入並化簡",
          "en": "Substitute the whole expressions"
         },
         "math": "(-q)\\cdot (-q)-2\\cdot (6)=q^2-12",
         "zh": "把和與積各自加括號後代入；減去負數要變加，平方則要包括整個根之和。",
         "en": "Bracket the substituted sum and product. Subtracting a negative changes to addition, and the square applies to the entire sum."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "C",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        },
        {
         "opt": "D",
         "zh": "此結果未正確結合兩根的和與積；檢查負號、常數項，以及展開後的交叉項。",
         "en": "This does not combine the sum and product correctly. Check signs, constants and cross terms after expansion.",
         "nudge": {
          "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
          "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
         }
        }
       ],
       "tip": {
        "zh": "先寫兩根的和與積，把目標展開成它們的組合；小心一次項係數前的負號。",
        "en": "Write the sum and product of the roots. Express the target using them, and remember the minus sign on the linear coefficient."
       },
       "alt": [
        {
         "name": {
          "zh": "代回條件驗算",
          "en": "Check the original condition"
         },
         "zh": "回到原題的方程或限制逐項核對；解方程時把每個根代回，求範圍時另測邊界及邊界兩側的數值。",
         "en": "Check the original equation or restrictions. Substitute every root, and for a range test the boundary and a value on each side."
        }
       ],
       "reflect": {
        "zh": "遮住步驟，先說出本題選用的方法及原因，再自己重做並核對全部根或範圍端點。",
        "en": "Hide the steps, explain why the method fits, then redo the question and check every root or range endpoint."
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
  "mc": 45,
  "long": 42,
  "cards": 8,
  "pages": 16
 }
};
