// 自動生成，請勿手改（來源：data/learn/；重新生成：python tools/make_learn_data.py）
window.LEARN_TOPIC_WS06 = {
 "id": "ws06",
 "stage": 1,
 "unit": 3,
 "subtopic": "polynomials",
 "source": "EPH DSE Pass · Worksheet 6",
 "name": {
  "zh": "多項式的進一步探討",
  "en": "More about polynomials"
 },
 "intro": {
  "zh": "由按次方整理及長除法開始，運用餘式與因式定理求常數及判斷根的性質，最後處理最高公因式、最低公倍式與分式的定義限制。",
  "en": "Start with collecting powers and long division, use remainder and factor theorems to find constants and classify roots, then handle HCF, LCM and domain restrictions in rational operations."
 },
 "cmdHints": [
  {
   "zh": "求商與餘式：次方對齊，每輪相除、乘回及相減。",
   "en": "find the quotient and remainder"
  },
  {
   "zh": "可被整除：餘式整個等於零，不只是某一點為零。",
   "en": "is divisible by"
  },
  {
   "zh": "兩個餘式相等：令兩個對應函數值相等。",
   "en": "the two remainders are equal"
  },
  {
   "zh": "求有理根數目：分解後檢查全部因式，不要漏掉零根。",
   "en": "how many rational roots"
  },
  {
   "zh": "最高公因式與最低公倍式：先分解，再比較各次方。",
   "en": "the H.C.F. and the L.C.M."
  },
  {
   "zh": "化簡分式：只約整個因式，保留原式定義限制。",
   "en": "simplify the rational expression"
  }
 ],
 "lessons": [
  {
   "id": "ws06-1",
   "title": {
    "zh": "多項式運算與除法恆等式",
    "en": "Polynomial operations and division identities"
   },
   "cards": [
    {
     "id": "ws06-c1",
     "topic": "ws06",
     "title": {
      "zh": "多項式加減乘：先分配符號",
      "en": "Add, subtract and multiply polynomials"
     },
     "goal": {
      "zh": "加減只合併同類項；乘法要讓每項相乘，再依次方整理。",
      "en": "Combine like terms for addition and subtraction. For multiplication, distribute every term and then collect powers."
     },
     "body": {
      "zh": "加減只合併同類項；乘法要讓每項相乘，再依次方整理。{{math:0}}",
      "en": "Combine like terms for addition and subtraction. For multiplication, distribute every term and then collect powers.{{math:0}}"
     },
     "math": [
      "(3x^2-x+2)-(x^2+4x-3)=2x^2-5x+5(x+2)(x\n-3)=x^2-x-6"
     ],
     "warn": {
      "zh": "括號前的減號要改變括號內每項的符號；乘積的一次項往往來自兩個交叉乘積。",
      "en": "A minus before a bracket changes every sign. The linear term in a product often comes from two cross-products."
     },
     "vocab": [
      {
       "zh": "同類項",
       "en": "like terms"
      }
     ],
     "recall": {
      "prompt": {
       "zh": "化簡 $(2x^2+x)-(x^2-3x)$。",
       "en": "Simplify $(2x^2+x)-(x^2-3x)$."
      },
      "options": [
       {
        "math": "x^2+4x"
       },
       {
        "math": "x^2-2x"
       },
       {
        "math": "3x^2-2x"
       }
      ],
      "answer": 0,
      "explanation": {
       "zh": "按本卡的規則逐步計算，正確結果是 $x^2+4x$。括號前的減號要改變括號內每項的符號；乘積的一次項往往來自兩個交叉乘積。",
       "en": "Apply the rule in this card to obtain $x^2+4x$. A minus before a bracket changes every sign. The linear term in a product often comes from two cross-products."
      }
     }
    },
    {
     "id": "ws06-c2",
     "topic": "ws06",
     "title": {
      "zh": "多項式長除法：按次方對齊",
      "en": "Polynomial long division: align powers"
     },
     "goal": {
      "zh": "用標準長除法直式，看清楚商、除式、被除式與餘式的位置。",
      "en": "Read a standard long-division layout: quotient above, divisor on the left, and remainder below."
     },
     "body": {
      "zh": "以下把 $x^3-1$ 除以 $x-1$。先補上缺少的 $x^2$ 及 $x$ 項，再逐輪「相除、乘回、相減」。商項寫在該輪被除最高次項的上方；被除式、乘回行與餘式的同次方項則上下對齊。",
      "en": "Divide $x^3-1$ by $x-1$ below. Insert the missing $x^2$ and $x$ terms, then divide, multiply back and subtract. Place each quotient term above the leading dividend term used in that round. Align equal powers in the dividend, products and remainders."
     },
     "math": [],
     "warn": {
      "zh": "相減時要把下一整行加括號；負項也要一起變號。",
      "en": "Bracket the whole row being subtracted, including negative terms."
     },
     "vocab": [
      {
       "zh": "商與餘式",
       "en": "quotient and remainder"
      }
     ],
     "recall": {
      "prompt": {
       "zh": "三次式除以一次式，商通常是幾次式？",
       "en": "What is the quotient degree when a cubic is divided by a linear polynomial?"
      },
      "options": [
       {
        "math": "1"
       },
       {
        "math": "2"
       },
       {
        "math": "3"
       }
      ],
      "answer": 1,
      "explanation": {
       "zh": "按本卡的規則逐步計算，正確結果是 $2$。相減時要把下一整行加括號；負項也要一起變號。",
       "en": "Apply the rule in this card to obtain $2$. Bracket the whole row being subtracted, including negative terms."
      }
     },
     "division": {
      "divisor": "x - 1",
      "powers": [
       3,
       2,
       1,
       0
      ],
      "dividend": [
       "x^{3}",
       "+0x^{2}",
       "+0x",
       "-1"
      ],
      "quotient": [
       "x^{2}",
       "+x",
       "+1",
       ""
      ],
      "rounds": [
       {
        "term": "x^{2}",
        "product": [
         "x^{3}",
         "-x^{2}",
         "+0x",
         "+0"
        ],
        "remainder": [
         "",
         "x^{2}",
         "+0x",
         "-1"
        ]
       },
       {
        "term": "x",
        "product": [
         "",
         "x^{2}",
         "-x",
         "+0"
        ],
        "remainder": [
         "",
         "",
         "x",
         "-1"
        ]
       },
       {
        "term": "1",
        "product": [
         "",
         "",
         "x",
         "-1"
        ],
        "remainder": [
         "",
         "",
         "",
         "0"
        ]
       }
      ],
      "caption": {
       "zh": "完整直式：$x^3-1$ 除以 $x-1$",
       "en": "Complete working: $x^3-1$ divided by $x-1$"
      }
     }
    },
    {
     "id": "ws06-c3",
     "topic": "ws06",
     "title": {
      "zh": "除法恆等式與比較係數",
      "en": "Division identity and coefficient comparison"
     },
     "goal": {
      "zh": "被除式等於除式乘商加餘式。已知商餘式可還原原式；恆等式對所有自變量成立，所以每個同次項係數都相同。",
      "en": "Dividend equals divisor times quotient plus remainder. Reconstruct the dividend from these pieces. An identity holds for every variable value, so coefficients of like powers agree."
     },
     "body": {
      "zh": "被除式等於除式乘商加餘式。已知商餘式可還原原式；恆等式對所有自變量成立，所以每個同次項係數都相同。{{math:0}}",
      "en": "Dividend equals divisor times quotient plus remainder. Reconstruct the dividend from these pieces. An identity holds for every variable value, so coefficients of like powers agree.{{math:0}}"
     },
     "math": [
      "f(x)=g(x)Q(x)+R(x)\\deg R<\\deg g"
     ],
     "warn": {
      "zh": "餘式不應乘入除式；「商等於餘式」可抽出共同的商，不能把餘式當作零。",
      "en": "Do not multiply the remainder into the divisor. Equal quotient and remainder allow a common factor; the remainder is not zero."
     },
     "vocab": [
      {
       "zh": "恆等式",
       "en": "identity"
      }
     ],
     "recall": {
      "prompt": {
       "zh": "除式是 $x+1$，商是 $x-2$，餘式是 $3$。原式是？",
       "en": "The divisor is $x+1$, quotient $x-2$, remainder $3$. What is the dividend?"
      },
      "options": [
       {
        "math": "x^2-x-2"
       },
       {
        "math": "x^2-x+1"
       },
       {
        "math": "(x+1)(x+1)"
       }
      ],
      "answer": 1,
      "explanation": {
       "zh": "按本卡的規則逐步計算，正確結果是 $x^2-x+1$。餘式不應乘入除式；「商等於餘式」可抽出共同的商，不能把餘式當作零。",
       "en": "Apply the rule in this card to obtain $x^2-x+1$. Do not multiply the remainder into the divisor. Equal quotient and remainder allow a common factor; the remainder is not zero."
      }
     }
    }
   ],
   "long": [
    {
     "id": "eph-ws06-key01",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E17",
     "source": "重點例題",
     "stem": {
      "zh": "化簡 $(5x^2-2x+3)+(-2x^2+7x-4)$。",
      "en": "Simplify $(5x^2-2x+3)+(-2x^2+7x-4)$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "拆括號時保留每項的符號",
         "en": "Distribute signs to every term"
        },
        "math": "(5x^2-2x+3)+(-2x^2+7x-4)",
        "zh": "括號前是減號時，括號內每一項都要變號；相乘則令第一括號的每項乘第二括號的每項。",
        "en": "A minus before a bracket changes every sign inside. For multiplication, distribute every term of one bracket over every term of the other."
       },
       {
        "title": {
         "zh": "按次方合併同類項",
         "en": "Collect terms of the same degree"
        },
        "math": "3x^{2}+5x-1",
        "zh": "只把字母及次方完全相同的項合併，按照最高次至常數項排列；不同次方不能直接相加。",
        "en": "Combine only terms with identical variables and powers. Order from the highest power to the constant; unlike powers are not like terms."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
        "en": "Remove brackets, distribute every minus sign, then combine only like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
       "en": "Remove brackets, distribute every minus sign, then combine only like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "3 x^{2} + 5 x + 1",
        "3 x^{2} + 5 x - 1",
        "3 x^{2} + 5 x",
        "3 x^{2} + 5 x - 2"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key02",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E18",
     "source": "重點例題",
     "stem": {
      "zh": "化簡 $(3x^3+6x^2-5x-10)-(-x^3+8x+6)$。",
      "en": "Simplify $(3x^3+6x^2-5x-10)-(-x^3+8x+6)$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "拆括號時保留每項的符號",
         "en": "Distribute signs to every term"
        },
        "math": "(3x^3+6x^2-5x-10)-(-x^3+8x+6)",
        "zh": "括號前是減號時，括號內每一項都要變號；相乘則令第一括號的每項乘第二括號的每項。",
        "en": "A minus before a bracket changes every sign inside. For multiplication, distribute every term of one bracket over every term of the other."
       },
       {
        "title": {
         "zh": "按次方合併同類項",
         "en": "Collect terms of the same degree"
        },
        "math": "4x^{3}+6x^{2}-13x-16",
        "zh": "只把字母及次方完全相同的項合併，按照最高次至常數項排列；不同次方不能直接相加。",
        "en": "Combine only terms with identical variables and powers. Order from the highest power to the constant; unlike powers are not like terms."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
        "en": "Remove brackets, distribute every minus sign, then combine only like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
       "en": "Remove brackets, distribute every minus sign, then combine only like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "4 x^{3} + 6 x^{2} - 13 x - 14",
        "4 x^{3} + 6 x^{2} - 13 x - 16",
        "4 x^{3} + 6 x^{2} - 13 x - 15",
        "4 x^{3} + 6 x^{2} - 13 x - 17"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key03",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E19",
     "source": "重點例題",
     "stem": {
      "zh": "化簡 $(x+2)(x^2-3x+4)$。",
      "en": "Simplify $(x+2)(x^2-3x+4)$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "拆括號時保留每項的符號",
         "en": "Distribute signs to every term"
        },
        "math": "(x+2)(x^2-3x+4)",
        "zh": "括號前是減號時，括號內每一項都要變號；相乘則令第一括號的每項乘第二括號的每項。",
        "en": "A minus before a bracket changes every sign inside. For multiplication, distribute every term of one bracket over every term of the other."
       },
       {
        "title": {
         "zh": "按次方合併同類項",
         "en": "Collect terms of the same degree"
        },
        "math": "x^{3}-x^{2}-2x+8",
        "zh": "只把字母及次方完全相同的項合併，按照最高次至常數項排列；不同次方不能直接相加。",
        "en": "Combine only terms with identical variables and powers. Order from the highest power to the constant; unlike powers are not like terms."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
        "en": "Remove brackets, distribute every minus sign, then combine only like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
       "en": "Remove brackets, distribute every minus sign, then combine only like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x^{3} - x^{2} - 2 x + 10",
        "x^{3} - x^{2} - 2 x + 8",
        "x^{3} - x^{2} - 2 x + 9",
        "x^{3} - x^{2} - 2 x + 7"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key04",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E20",
     "source": "重點例題",
     "stem": {
      "zh": "化簡 $(3-5x+4x^2)(2x+6)$。",
      "en": "Simplify $(3-5x+4x^2)(2x+6)$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "拆括號時保留每項的符號",
         "en": "Distribute signs to every term"
        },
        "math": "(3-5x+4x^2)(2x+6)",
        "zh": "括號前是減號時，括號內每一項都要變號；相乘則令第一括號的每項乘第二括號的每項。",
        "en": "A minus before a bracket changes every sign inside. For multiplication, distribute every term of one bracket over every term of the other."
       },
       {
        "title": {
         "zh": "按次方合併同類項",
         "en": "Collect terms of the same degree"
        },
        "math": "8x^{3}+14x^{2}-24x+18",
        "zh": "只把字母及次方完全相同的項合併，按照最高次至常數項排列；不同次方不能直接相加。",
        "en": "Combine only terms with identical variables and powers. Order from the highest power to the constant; unlike powers are not like terms."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
        "en": "Remove brackets, distribute every minus sign, then combine only like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
       "en": "Remove brackets, distribute every minus sign, then combine only like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "8 x^{3} + 14 x^{2} - 24 x + 20",
        "8 x^{3} + 14 x^{2} - 24 x + 18",
        "8 x^{3} + 14 x^{2} - 24 x + 19",
        "8 x^{3} + 14 x^{2} - 24 x + 17"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key05",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E21",
     "source": "重點例題",
     "stem": {
      "zh": "求 $2x^3-7x^2+5x-2$ 除以 $x-2$ 的商及餘式。",
      "en": "Find the quotient and remainder when $2x^3-7x^2+5x-2$ is divided by $x-2$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }2x^{2}\n2x^{3}-7x^{2}+5x-2-(2x^{2}(x-2))=-3x^{2}+5x-2",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "division": {
         "divisor": "x - 2",
         "powers": [
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "2x^{3}",
          "-7x^{2}",
          "+5x",
          "-2"
         ],
         "quotient": [
          "2x^{2}",
          "",
          "",
          ""
         ],
         "rounds": [
          {
           "term": "2 x^{2}",
           "product": [
            "2x^{3}",
            "-4x^{2}",
            "+0x",
            "+0"
           ],
           "remainder": [
            "",
            "-3x^{2}",
            "+5x",
            "-2"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 1 輪",
          "en": "Long division · Round 1"
         }
        }
       },
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }-3x-3x^{2}+5x-2-(-3x(x\n-2))=-x-2",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "division": {
         "divisor": "x - 2",
         "powers": [
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "2x^{3}",
          "-7x^{2}",
          "+5x",
          "-2"
         ],
         "quotient": [
          "2x^{2}",
          "-3x",
          "",
          ""
         ],
         "rounds": [
          {
           "term": "2 x^{2}",
           "product": [
            "2x^{3}",
            "-4x^{2}",
            "+0x",
            "+0"
           ],
           "remainder": [
            "",
            "-3x^{2}",
            "+5x",
            "-2"
           ]
          },
          {
           "term": "- 3 x",
           "product": [
            "",
            "-3x^{2}",
            "+6x",
            "+0"
           ],
           "remainder": [
            "",
            "",
            "-x",
            "-2"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 2 輪",
          "en": "Long division · Round 2"
         }
        }
       },
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }-1-x-2-(2-x)=-4",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "division": {
         "divisor": "x - 2",
         "powers": [
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "2x^{3}",
          "-7x^{2}",
          "+5x",
          "-2"
         ],
         "quotient": [
          "2x^{2}",
          "-3x",
          "-1",
          ""
         ],
         "rounds": [
          {
           "term": "2 x^{2}",
           "product": [
            "2x^{3}",
            "-4x^{2}",
            "+0x",
            "+0"
           ],
           "remainder": [
            "",
            "-3x^{2}",
            "+5x",
            "-2"
           ]
          },
          {
           "term": "- 3 x",
           "product": [
            "",
            "-3x^{2}",
            "+6x",
            "+0"
           ],
           "remainder": [
            "",
            "",
            "-x",
            "-2"
           ]
          },
          {
           "term": "-1",
           "product": [
            "",
            "",
            "-x",
            "+2"
           ],
           "remainder": [
            "",
            "",
            "",
            "-4"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 3 輪",
          "en": "Long division · Round 3"
         }
        }
       },
       {
        "title": {
         "zh": "餘式次數較低便停止",
         "en": "Stop when the remainder degree is lower"
        },
        "math": "Q(x)=2x^{2}-3x-1,\\quad R(x)=-4",
        "zh": "當剩下多項式的次數低於除式，已不能再做下一次最高次項相除；把商與餘式分清楚寫出。",
        "en": "Stop once the remainder degree is below the divisor degree. State the quotient and remainder separately."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
        "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
       "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "Q(x)=2 x^{2} - 3 x + 1,\\quad R(x)=-4",
        "Q(x)=2 x^{2} - 3 x - 1,\\quad R(x)=-4",
        "Q(x)=2 x^{2} - 3 x,\\quad R(x)=-4",
        "Q(x)=2 x^{2} - 3 x - 2,\\quad R(x)=-4"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key06",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E22",
     "source": "重點例題",
     "stem": {
      "zh": "求 $x^3+8x^2-8$ 除以 $x+1$ 的商及餘式。",
      "en": "Find the quotient and remainder when $x^3+8x^2-8$ is divided by $x+1$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }x^{2}\nx^{3}+8x^{2}-8-(x^{2}(x+1))=7x^{2}-8",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "division": {
         "divisor": "x + 1",
         "powers": [
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "x^{3}",
          "+8x^{2}",
          "+0x",
          "-8"
         ],
         "quotient": [
          "x^{2}",
          "",
          "",
          ""
         ],
         "rounds": [
          {
           "term": "x^{2}",
           "product": [
            "x^{3}",
            "+x^{2}",
            "+0x",
            "+0"
           ],
           "remainder": [
            "",
            "7x^{2}",
            "+0x",
            "-8"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 1 輪",
          "en": "Long division · Round 1"
         }
        }
       },
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }7x\n7x^{2}-8-(7x(x+1))=-7x-8",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "division": {
         "divisor": "x + 1",
         "powers": [
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "x^{3}",
          "+8x^{2}",
          "+0x",
          "-8"
         ],
         "quotient": [
          "x^{2}",
          "+7x",
          "",
          ""
         ],
         "rounds": [
          {
           "term": "x^{2}",
           "product": [
            "x^{3}",
            "+x^{2}",
            "+0x",
            "+0"
           ],
           "remainder": [
            "",
            "7x^{2}",
            "+0x",
            "-8"
           ]
          },
          {
           "term": "7 x",
           "product": [
            "",
            "7x^{2}",
            "+7x",
            "+0"
           ],
           "remainder": [
            "",
            "",
            "-7x",
            "-8"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 2 輪",
          "en": "Long division · Round 2"
         }
        }
       },
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }-7-7x-8-(-7x-7)=-1",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "division": {
         "divisor": "x + 1",
         "powers": [
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "x^{3}",
          "+8x^{2}",
          "+0x",
          "-8"
         ],
         "quotient": [
          "x^{2}",
          "+7x",
          "-7",
          ""
         ],
         "rounds": [
          {
           "term": "x^{2}",
           "product": [
            "x^{3}",
            "+x^{2}",
            "+0x",
            "+0"
           ],
           "remainder": [
            "",
            "7x^{2}",
            "+0x",
            "-8"
           ]
          },
          {
           "term": "7 x",
           "product": [
            "",
            "7x^{2}",
            "+7x",
            "+0"
           ],
           "remainder": [
            "",
            "",
            "-7x",
            "-8"
           ]
          },
          {
           "term": "-7",
           "product": [
            "",
            "",
            "-7x",
            "-7"
           ],
           "remainder": [
            "",
            "",
            "",
            "-1"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 3 輪",
          "en": "Long division · Round 3"
         }
        }
       },
       {
        "title": {
         "zh": "餘式次數較低便停止",
         "en": "Stop when the remainder degree is lower"
        },
        "math": "Q(x)=x^{2}+7x-7,\\quad R(x)=-1",
        "zh": "當剩下多項式的次數低於除式，已不能再做下一次最高次項相除；把商與餘式分清楚寫出。",
        "en": "Stop once the remainder degree is below the divisor degree. State the quotient and remainder separately."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
        "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
       "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "Q(x)=x^{2} + 7 x - 5,\\quad R(x)=-1",
        "Q(x)=x^{2} + 7 x - 7,\\quad R(x)=-1",
        "Q(x)=x^{2} + 7 x - 6,\\quad R(x)=-1",
        "Q(x)=x^{2} + 7 x - 8,\\quad R(x)=-1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key07",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E23",
     "source": "重點例題",
     "stem": {
      "zh": "多項式除以 $x-2$，商為 $2x^2-3x-3$、餘式為 $-8$。求原多項式。",
      "en": "A polynomial divided by $x-2$ has quotient $2x^2-3x-3$ and remainder $-8$ . Find the polynomial."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "用除法恆等式還原被除式",
         "en": "Reconstruct the dividend using the division identity"
        },
        "math": "f(x)=(x-2)(2x^{2}-3x-3)+(-8)",
        "zh": "被除式等於除式乘商再加餘式；不要把餘式也乘進除式，並先確認餘式次數較低。",
        "en": "Dividend equals divisor times quotient plus remainder. Do not multiply the remainder by the divisor, and check the degree restriction."
       },
       {
        "title": {
         "zh": "展開並整理",
         "en": "Expand and collect"
        },
        "math": "f(x)=2x^{3}-7x^{2}+3x-2",
        "zh": "分配每個乘積後再合併同類項；可用求值法或重新相除，核對是否得到原來的商與餘式。",
        "en": "Distribute products, then combine like terms. Check by evaluation or division to recover the given quotient and remainder."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
        "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
       "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "f(x)=2 x^{3} - 7 x^{2} + 3 x",
        "f(x)=2 x^{3} - 7 x^{2} + 3 x - 2",
        "f(x)=2 x^{3} - 7 x^{2} + 3 x - 1",
        "f(x)=2 x^{3} - 7 x^{2} + 3 x - 3"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key08",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E24",
     "source": "重點例題",
     "stem": {
      "zh": "已知 $x^3+ax^2+4x-3\\equiv(x^2+bx)(x-4)+12x-3$，求 $a,b$。",
      "en": "Given $x^3+ax^2+4x-3\\equiv(x^2+bx)(x-4)+12x-3$ , find $a,b$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "a-b+4=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "4b-8=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "a=-2,\\quad b=2",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
        "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
       "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "a=0,\\quad b=2",
        "a=-2,\\quad b=2",
        "a=-1,\\quad b=2",
        "a=-3,\\quad b=2"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a01",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E01",
     "source": "基礎練習",
     "stem": {
      "zh": "化簡 $(2x^3-9x^2+6x+4)-(x^3-3x^2+6)$。",
      "en": "Simplify $(2x^3 - 9x^2 + 6x + 4) - (x^3 - 3x^2 + 6)$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "拆括號時保留每項的符號",
         "en": "Distribute signs to every term"
        },
        "math": "(2x^3-9x^2+6x+4)-(x^3-3x^2+6)",
        "zh": "括號前是減號時，括號內每一項都要變號；相乘則令第一括號的每項乘第二括號的每項。",
        "en": "A minus before a bracket changes every sign inside. For multiplication, distribute every term of one bracket over every term of the other."
       },
       {
        "title": {
         "zh": "按次方合併同類項",
         "en": "Collect terms of the same degree"
        },
        "math": "x^{3}-6x^{2}+6x-2",
        "zh": "只把字母及次方完全相同的項合併，按照最高次至常數項排列；不同次方不能直接相加。",
        "en": "Combine only terms with identical variables and powers. Order from the highest power to the constant; unlike powers are not like terms."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
        "en": "Remove brackets, distribute every minus sign, then combine only like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
       "en": "Remove brackets, distribute every minus sign, then combine only like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x^{3} - 6 x^{2} + 6 x",
        "x^{3} - 6 x^{2} + 6 x - 2",
        "x^{3} - 6 x^{2} + 6 x - 1",
        "x^{3} - 6 x^{2} + 6 x - 3"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a02",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E02",
     "source": "基礎練習",
     "stem": {
      "zh": "化簡 $(x-3)(x^2-8x+1)$。",
      "en": "Simplify $(x - 3)(x^2 - 8x + 1)$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "拆括號時保留每項的符號",
         "en": "Distribute signs to every term"
        },
        "math": "(x-3)(x^2-8x+1)",
        "zh": "括號前是減號時，括號內每一項都要變號；相乘則令第一括號的每項乘第二括號的每項。",
        "en": "A minus before a bracket changes every sign inside. For multiplication, distribute every term of one bracket over every term of the other."
       },
       {
        "title": {
         "zh": "按次方合併同類項",
         "en": "Collect terms of the same degree"
        },
        "math": "x^{3}-11x^{2}+25x-3",
        "zh": "只把字母及次方完全相同的項合併，按照最高次至常數項排列；不同次方不能直接相加。",
        "en": "Combine only terms with identical variables and powers. Order from the highest power to the constant; unlike powers are not like terms."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
        "en": "Remove brackets, distribute every minus sign, then combine only like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
       "en": "Remove brackets, distribute every minus sign, then combine only like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x^{3} - 11 x^{2} + 25 x - 1",
        "x^{3} - 11 x^{2} + 25 x - 3",
        "x^{3} - 11 x^{2} + 25 x - 2",
        "x^{3} - 11 x^{2} + 25 x - 4"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a03",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E03",
     "source": "基礎練習",
     "stem": {
      "zh": "化簡 $(3x+5)(x^2-2x+6)-9$。",
      "en": "Simplify $(3x + 5)(x^2 - 2x + 6) - 9$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "拆括號時保留每項的符號",
         "en": "Distribute signs to every term"
        },
        "math": "(3x+5)(x^2-2x+6)-9",
        "zh": "括號前是減號時，括號內每一項都要變號；相乘則令第一括號的每項乘第二括號的每項。",
        "en": "A minus before a bracket changes every sign inside. For multiplication, distribute every term of one bracket over every term of the other."
       },
       {
        "title": {
         "zh": "按次方合併同類項",
         "en": "Collect terms of the same degree"
        },
        "math": "3x^{3}-x^{2}+8x+21",
        "zh": "只把字母及次方完全相同的項合併，按照最高次至常數項排列；不同次方不能直接相加。",
        "en": "Combine only terms with identical variables and powers. Order from the highest power to the constant; unlike powers are not like terms."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
        "en": "Remove brackets, distribute every minus sign, then combine only like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
       "en": "Remove brackets, distribute every minus sign, then combine only like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "3 x^{3} - x^{2} + 8 x + 23",
        "3 x^{3} - x^{2} + 8 x + 21",
        "3 x^{3} - x^{2} + 8 x + 22",
        "3 x^{3} - x^{2} + 8 x + 20"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a04",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E04",
     "source": "基礎練習",
     "stem": {
      "zh": "化簡 $4x(x-2)^2-10x-7$。",
      "en": "Simplify $4x(x - 2)^2 - 10x - 7$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "拆括號時保留每項的符號",
         "en": "Distribute signs to every term"
        },
        "math": "4x(x-2)^2-10x-7",
        "zh": "括號前是減號時，括號內每一項都要變號；相乘則令第一括號的每項乘第二括號的每項。",
        "en": "A minus before a bracket changes every sign inside. For multiplication, distribute every term of one bracket over every term of the other."
       },
       {
        "title": {
         "zh": "按次方合併同類項",
         "en": "Collect terms of the same degree"
        },
        "math": "4x^{3}-16x^{2}+6x-7",
        "zh": "只把字母及次方完全相同的項合併，按照最高次至常數項排列；不同次方不能直接相加。",
        "en": "Combine only terms with identical variables and powers. Order from the highest power to the constant; unlike powers are not like terms."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
        "en": "Remove brackets, distribute every minus sign, then combine only like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
       "en": "Remove brackets, distribute every minus sign, then combine only like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "4 x^{3} - 16 x^{2} + 6 x - 5",
        "4 x^{3} - 16 x^{2} + 6 x - 7",
        "4 x^{3} - 16 x^{2} + 6 x - 6",
        "4 x^{3} - 16 x^{2} + 6 x - 8"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a05",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E01",
     "source": "基礎練習",
     "stem": {
      "zh": "已知恆等式 $(x - 3) (p x + q)\\equiv a - 2 x^{2} + 11 x$，求 $p,q$。",
      "en": "Let $a, p$ and $q$ be constants. If$(x - 3)(px + q) \\equiv -2x^2 + 11x + a$, find $p$ and $q$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "p+2=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-3p+q-11=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-a-3q=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "p=-2,\\quad q=5",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
        "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
       "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "p=0,\\quad q=5",
        "p=-2,\\quad q=5",
        "p=-1,\\quad q=5",
        "p=-3,\\quad q=5"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a06",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E02",
     "source": "基礎練習",
     "stem": {
      "zh": "已知恆等式 $p x^{2} + 3 x^{3} + 5 x - 2\\equiv (x + 1) (a x^{2} + b x + c)$，求 $a,b,c$。",
      "en": "Let $a, b, c$ and $p$ be constants. If $3x^3 + px^2 + 5x - 2 \\equiv (x + 1)(ax^2 + bx + c)$, find $a, b$ and $c$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "3-a=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-a-b+p=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-b-c+5=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-c-2=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "a=3,\\quad b=7,\\quad c=-2",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
        "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
       "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "a=5,\\quad b=7,\\quad c=-2",
        "a=3,\\quad b=7,\\quad c=-2",
        "a=4,\\quad b=7,\\quad c=-2",
        "a=2,\\quad b=7,\\quad c=-2"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a07",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E03",
     "source": "基礎練習",
     "stem": {
      "zh": "已知恆等式 $a x + b + (a x + b) (x^{2} - 2 x + 2)\\equiv a x^{3} + 3 b - 11 x^{2} + 18 x$，求 $a,b$。",
      "en": "Let $a$ and $b$ be constants. If$(ax + b)(x^2 - 2x + 2) + (ax + b) \\equiv ax^3 - 11x^2 + 18x + 3b$, find $a$ and $b$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-2a+b+11=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "3a-2b-18=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "a=4,\\quad b=-3",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
        "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
       "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "a=6,\\quad b=-3",
        "a=4,\\quad b=-3",
        "a=5,\\quad b=-3",
        "a=3,\\quad b=-3"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a08",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E04",
     "source": "基礎練習",
     "stem": {
      "zh": "求 $7x^3-29x^2+10x-6$ 除以 $x-4$ 所得的商及餘式。",
      "en": "Find the quotient and remainder when $7x^3 - 29x^2 + 10x - 6$ is divided by $x - 4$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }7x^{2}\n7x^{3}-29x^{2}+10x-6-(7x^{2}(x-4))=-x^{2}+10x-6",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "think": {
         "prompt": {
          "zh": "開始長除法時，先算哪一項？",
          "en": "Which calculation starts the long division?"
         },
         "options": [
          {
           "math": "7x^3\\div x=7x^2",
           "hint": {
            "zh": "先除最高次項，常數項不是這一步的除數。",
            "en": "Divide leading terms first; the constant is not the divisor at this step."
           }
          },
          {
           "math": "7x^3\\div(-4)=-\\frac74x^3",
           "hint": {
            "zh": "先除最高次項，常數項不是這一步的除數。",
            "en": "Divide leading terms first; the constant is not the divisor at this step."
           }
          }
         ],
         "answer": 0,
         "explanation": {
          "zh": "先除最高次項，常數項不是這一步的除數。",
          "en": "Divide leading terms first; the constant is not the divisor at this step."
         }
        },
        "division": {
         "divisor": "x - 4",
         "powers": [
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "7x^{3}",
          "-29x^{2}",
          "+10x",
          "-6"
         ],
         "quotient": [
          "7x^{2}",
          "",
          "",
          ""
         ],
         "rounds": [
          {
           "term": "7 x^{2}",
           "product": [
            "7x^{3}",
            "-28x^{2}",
            "+0x",
            "+0"
           ],
           "remainder": [
            "",
            "-x^{2}",
            "+10x",
            "-6"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 1 輪",
          "en": "Long division · Round 1"
         }
        }
       },
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }-x-x^{2}+10x-6-(-x(x\n-4))=6x-6",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "division": {
         "divisor": "x - 4",
         "powers": [
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "7x^{3}",
          "-29x^{2}",
          "+10x",
          "-6"
         ],
         "quotient": [
          "7x^{2}",
          "-x",
          "",
          ""
         ],
         "rounds": [
          {
           "term": "7 x^{2}",
           "product": [
            "7x^{3}",
            "-28x^{2}",
            "+0x",
            "+0"
           ],
           "remainder": [
            "",
            "-x^{2}",
            "+10x",
            "-6"
           ]
          },
          {
           "term": "- x",
           "product": [
            "",
            "-x^{2}",
            "+4x",
            "+0"
           ],
           "remainder": [
            "",
            "",
            "6x",
            "-6"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 2 輪",
          "en": "Long division · Round 2"
         }
        }
       },
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }6\n6x-6-(6x-24)=18",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "division": {
         "divisor": "x - 4",
         "powers": [
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "7x^{3}",
          "-29x^{2}",
          "+10x",
          "-6"
         ],
         "quotient": [
          "7x^{2}",
          "-x",
          "+6",
          ""
         ],
         "rounds": [
          {
           "term": "7 x^{2}",
           "product": [
            "7x^{3}",
            "-28x^{2}",
            "+0x",
            "+0"
           ],
           "remainder": [
            "",
            "-x^{2}",
            "+10x",
            "-6"
           ]
          },
          {
           "term": "- x",
           "product": [
            "",
            "-x^{2}",
            "+4x",
            "+0"
           ],
           "remainder": [
            "",
            "",
            "6x",
            "-6"
           ]
          },
          {
           "term": "6",
           "product": [
            "",
            "",
            "6x",
            "-24"
           ],
           "remainder": [
            "",
            "",
            "",
            "18"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 3 輪",
          "en": "Long division · Round 3"
         }
        }
       },
       {
        "title": {
         "zh": "餘式次數較低便停止",
         "en": "Stop when the remainder degree is lower"
        },
        "math": "Q(x)=7x^{2}-x+6,\\quad R(x)=18",
        "zh": "當剩下多項式的次數低於除式，已不能再做下一次最高次項相除；把商與餘式分清楚寫出。",
        "en": "Stop once the remainder degree is below the divisor degree. State the quotient and remainder separately."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
        "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
       "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "Q(x)=7 x^{2} - x + 8,\\quad R(x)=18",
        "Q(x)=7 x^{2} - x + 6,\\quad R(x)=18",
        "Q(x)=7 x^{2} - x + 7,\\quad R(x)=18",
        "Q(x)=7 x^{2} - x + 5,\\quad R(x)=18"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a09",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E05",
     "source": "基礎練習",
     "stem": {
      "zh": "求 $2x^3-5x^2-4x+7$ 除以 $2x-5$ 所得的商及餘式。",
      "en": "Find the quotient and remainder when $2x^3 - 5x^2 - 4x + 7$ is divided by $2x - 5$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }x^{2}\n2x^{3}-5x^{2}-4x+7-(x^{2}(2x-5))=7-4x",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "division": {
         "divisor": "2 x - 5",
         "powers": [
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "2x^{3}",
          "-5x^{2}",
          "-4x",
          "+7"
         ],
         "quotient": [
          "x^{2}",
          "",
          "",
          ""
         ],
         "rounds": [
          {
           "term": "x^{2}",
           "product": [
            "2x^{3}",
            "-5x^{2}",
            "+0x",
            "+0"
           ],
           "remainder": [
            "",
            "",
            "-4x",
            "+7"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 1 輪",
          "en": "Long division · Round 1"
         }
        }
       },
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }-2\n7-4x-(10-4x)=-3",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "division": {
         "divisor": "2 x - 5",
         "powers": [
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "2x^{3}",
          "-5x^{2}",
          "-4x",
          "+7"
         ],
         "quotient": [
          "x^{2}",
          "",
          "-2",
          ""
         ],
         "rounds": [
          {
           "term": "x^{2}",
           "product": [
            "2x^{3}",
            "-5x^{2}",
            "+0x",
            "+0"
           ],
           "remainder": [
            "",
            "",
            "-4x",
            "+7"
           ]
          },
          {
           "term": "-2",
           "product": [
            "",
            "",
            "-4x",
            "+10"
           ],
           "remainder": [
            "",
            "",
            "",
            "-3"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 2 輪",
          "en": "Long division · Round 2"
         }
        }
       },
       {
        "title": {
         "zh": "餘式次數較低便停止",
         "en": "Stop when the remainder degree is lower"
        },
        "math": "Q(x)=x^{2}-2,\\quad R(x)=-3",
        "zh": "當剩下多項式的次數低於除式，已不能再做下一次最高次項相除；把商與餘式分清楚寫出。",
        "en": "Stop once the remainder degree is below the divisor degree. State the quotient and remainder separately."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
        "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
       "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "Q(x)=x^{2},\\quad R(x)=-3",
        "Q(x)=x^{2} - 2,\\quad R(x)=-3",
        "Q(x)=x^{2} - 1,\\quad R(x)=-3",
        "Q(x)=x^{2} - 3,\\quad R(x)=-3"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a10",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E06",
     "source": "基礎練習",
     "stem": {
      "zh": "求 $4x^3-4x^2-9x-1$ 除以 $x^2-3x+2$ 所得的商及餘式。",
      "en": "Find the quotient and remainder when $4x^3 - 4x^2 - 9x - 1$ is divided by $x^2 - 3x + 2$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }4x\n4x^{3}-4x^{2}-9x-1-(4x(x^{2}-3x+2))=8x^{2}-17x-1",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "division": {
         "divisor": "x^{2} - 3 x + 2",
         "powers": [
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "4x^{3}",
          "-4x^{2}",
          "-9x",
          "-1"
         ],
         "quotient": [
          "4x",
          "",
          "",
          ""
         ],
         "rounds": [
          {
           "term": "4 x",
           "product": [
            "4x^{3}",
            "-12x^{2}",
            "+8x",
            "+0"
           ],
           "remainder": [
            "",
            "8x^{2}",
            "-17x",
            "-1"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 1 輪",
          "en": "Long division · Round 1"
         }
        }
       },
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }8\n8x^{2}-17x-1-(8x^{2}-24x+16)=7x-17",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "division": {
         "divisor": "x^{2} - 3 x + 2",
         "powers": [
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "4x^{3}",
          "-4x^{2}",
          "-9x",
          "-1"
         ],
         "quotient": [
          "4x",
          "+8",
          "",
          ""
         ],
         "rounds": [
          {
           "term": "4 x",
           "product": [
            "4x^{3}",
            "-12x^{2}",
            "+8x",
            "+0"
           ],
           "remainder": [
            "",
            "8x^{2}",
            "-17x",
            "-1"
           ]
          },
          {
           "term": "8",
           "product": [
            "",
            "8x^{2}",
            "-24x",
            "+16"
           ],
           "remainder": [
            "",
            "",
            "7x",
            "-17"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 2 輪",
          "en": "Long division · Round 2"
         }
        }
       },
       {
        "title": {
         "zh": "餘式次數較低便停止",
         "en": "Stop when the remainder degree is lower"
        },
        "math": "Q(x)=4x+8,\\quad R(x)=7x-17",
        "zh": "當剩下多項式的次數低於除式，已不能再做下一次最高次項相除；把商與餘式分清楚寫出。",
        "en": "Stop once the remainder degree is below the divisor degree. State the quotient and remainder separately."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
        "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
       "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "Q(x)=4 x + 10,\\quad R(x)=7 x - 17",
        "Q(x)=4 x + 8,\\quad R(x)=7 x - 17",
        "Q(x)=4 x + 9,\\quad R(x)=7 x - 17",
        "Q(x)=4 x + 7,\\quad R(x)=7 x - 17"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a11",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E07",
     "source": "基礎練習",
     "stem": {
      "zh": "求 $6x^4-4x^3+7x^2+2x-20$ 除以 $2x^2-2x+5$ 所得的商及餘式。",
      "en": "Find the quotient and remainder when $6x^4 - 4x^3 + 7x^2 + 2x - 20$ is divided by $2x^2 - 2x + 5$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }3x^{2}\n6x^{4}-4x^{3}+7x^{2}+2x-20-(3x^{2}(2x^{2}-2x+5))\n=2x^{3}-8x^{2}+2x-20",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "division": {
         "divisor": "2 x^{2} - 2 x + 5",
         "powers": [
          4,
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "6x^{4}",
          "-4x^{3}",
          "+7x^{2}",
          "+2x",
          "-20"
         ],
         "quotient": [
          "3x^{2}",
          "",
          "",
          "",
          ""
         ],
         "rounds": [
          {
           "term": "3 x^{2}",
           "product": [
            "6x^{4}",
            "-6x^{3}",
            "+15x^{2}",
            "+0x",
            "+0"
           ],
           "remainder": [
            "",
            "2x^{3}",
            "-8x^{2}",
            "+2x",
            "-20"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 1 輪",
          "en": "Long division · Round 1"
         }
        }
       },
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }x\n2x^{3}-8x^{2}+2x-20-(x(2x^{2}-2x+5))=-6x^{2}-3x-20",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "division": {
         "divisor": "2 x^{2} - 2 x + 5",
         "powers": [
          4,
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "6x^{4}",
          "-4x^{3}",
          "+7x^{2}",
          "+2x",
          "-20"
         ],
         "quotient": [
          "3x^{2}",
          "+x",
          "",
          "",
          ""
         ],
         "rounds": [
          {
           "term": "3 x^{2}",
           "product": [
            "6x^{4}",
            "-6x^{3}",
            "+15x^{2}",
            "+0x",
            "+0"
           ],
           "remainder": [
            "",
            "2x^{3}",
            "-8x^{2}",
            "+2x",
            "-20"
           ]
          },
          {
           "term": "x",
           "product": [
            "",
            "2x^{3}",
            "-2x^{2}",
            "+5x",
            "+0"
           ],
           "remainder": [
            "",
            "",
            "-6x^{2}",
            "-3x",
            "-20"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 2 輪",
          "en": "Long division · Round 2"
         }
        }
       },
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }-3-6x^{2}-3x-20-(-6x^{2}\n+6x-15)=-9x-5",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "division": {
         "divisor": "2 x^{2} - 2 x + 5",
         "powers": [
          4,
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "6x^{4}",
          "-4x^{3}",
          "+7x^{2}",
          "+2x",
          "-20"
         ],
         "quotient": [
          "3x^{2}",
          "+x",
          "-3",
          "",
          ""
         ],
         "rounds": [
          {
           "term": "3 x^{2}",
           "product": [
            "6x^{4}",
            "-6x^{3}",
            "+15x^{2}",
            "+0x",
            "+0"
           ],
           "remainder": [
            "",
            "2x^{3}",
            "-8x^{2}",
            "+2x",
            "-20"
           ]
          },
          {
           "term": "x",
           "product": [
            "",
            "2x^{3}",
            "-2x^{2}",
            "+5x",
            "+0"
           ],
           "remainder": [
            "",
            "",
            "-6x^{2}",
            "-3x",
            "-20"
           ]
          },
          {
           "term": "-3",
           "product": [
            "",
            "",
            "-6x^{2}",
            "+6x",
            "-15"
           ],
           "remainder": [
            "",
            "",
            "",
            "-9x",
            "-5"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 3 輪",
          "en": "Long division · Round 3"
         }
        }
       },
       {
        "title": {
         "zh": "餘式次數較低便停止",
         "en": "Stop when the remainder degree is lower"
        },
        "math": "Q(x)=3x^{2}+x-3,\\quad R(x)=-9x-5",
        "zh": "當剩下多項式的次數低於除式，已不能再做下一次最高次項相除；把商與餘式分清楚寫出。",
        "en": "Stop once the remainder degree is below the divisor degree. State the quotient and remainder separately."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
        "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
       "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "Q(x)=3 x^{2} + x - 1,\\quad R(x)=- 9 x - 5",
        "Q(x)=3 x^{2} + x - 3,\\quad R(x)=- 9 x - 5",
        "Q(x)=3 x^{2} + x - 2,\\quad R(x)=- 9 x - 5",
        "Q(x)=3 x^{2} + x - 4,\\quad R(x)=- 9 x - 5"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a12",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E05",
     "source": "基礎練習",
     "stem": {
      "zh": "多項式 $f(x)$ 除以 $x+1$ 的商為 $6x^2-7x+2$、餘式為 $5$。求 $f(x)$。",
      "en": "Let $f(x)$ be a polynomial. When $f(x)$ is divided by $x + 1$, the quotient is $6x^2 - 7x + 2$ and the remainder is $5$. Find $f(x)$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "用除法恆等式還原被除式",
         "en": "Reconstruct the dividend using the division identity"
        },
        "math": "f(x)=(x+1)(6x^{2}-7x+2)+(5)",
        "zh": "被除式等於除式乘商再加餘式；不要把餘式也乘進除式，並先確認餘式次數較低。",
        "en": "Dividend equals divisor times quotient plus remainder. Do not multiply the remainder by the divisor, and check the degree restriction."
       },
       {
        "title": {
         "zh": "展開並整理",
         "en": "Expand and collect"
        },
        "math": "f(x)=6x^{3}-x^{2}-5x+7",
        "zh": "分配每個乘積後再合併同類項；可用求值法或重新相除，核對是否得到原來的商與餘式。",
        "en": "Distribute products, then combine like terms. Check by evaluation or division to recover the given quotient and remainder."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
        "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
       "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "f(x)=6 x^{3} - x^{2} - 5 x + 9",
        "f(x)=6 x^{3} - x^{2} - 5 x + 7",
        "f(x)=6 x^{3} - x^{2} - 5 x + 8",
        "f(x)=6 x^{3} - x^{2} - 5 x + 6"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a13",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E06",
     "source": "基礎練習",
     "stem": {
      "zh": "多項式 $f(x)$ 除以 $x^2+9x-3$ 的商為 $x-5$、餘式為 $0$。求 $f(x)$。",
      "en": "Let $f(x)$ be a polynomial. It is given that $f(x)$ is divisible by $x^2 + 9x - 3$ and the corresponding quotient is $x - 5$. Find $f(x)$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "用除法恆等式還原被除式",
         "en": "Reconstruct the dividend using the division identity"
        },
        "math": "f(x)=(x^{2}+9x-3)(x-5)+(0)",
        "zh": "被除式等於除式乘商再加餘式；不要把餘式也乘進除式，並先確認餘式次數較低。",
        "en": "Dividend equals divisor times quotient plus remainder. Do not multiply the remainder by the divisor, and check the degree restriction."
       },
       {
        "title": {
         "zh": "展開並整理",
         "en": "Expand and collect"
        },
        "math": "f(x)=x^{3}+4x^{2}-48x+15",
        "zh": "分配每個乘積後再合併同類項；可用求值法或重新相除，核對是否得到原來的商與餘式。",
        "en": "Distribute products, then combine like terms. Check by evaluation or division to recover the given quotient and remainder."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
        "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
       "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "f(x)=x^{3} + 4 x^{2} - 48 x + 17",
        "f(x)=x^{3} + 4 x^{2} - 48 x + 15",
        "f(x)=x^{3} + 4 x^{2} - 48 x + 16",
        "f(x)=x^{3} + 4 x^{2} - 48 x + 14"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a14",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E08",
     "source": "基礎練習",
     "stem": {
      "zh": "利用除法關係 $- k x^{2} + 5 x^{3} + 17 x - 14\\equiv c + (5 x - 2) (a x^{2} + b - x)$，求 $a,b,c$。",
      "en": "Let $f(x) = 5x^3 - kx^2 + 17x - 14$, where $k$ is a constant. When $f(x)$ is divided by $5x - 2$, the quotient and the remainder are $ax^2 - x + b$ and $c$ respectively, where $a, b$ and $c$ are constants. Find $a, b$ and $c$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "5-5a=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "2a-k+5=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "15-5b=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "2b-c-14=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "a=1,\\quad b=3,\\quad c=-8",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
        "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
       "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "a=3,\\quad b=3,\\quad c=-8",
        "a=1,\\quad b=3,\\quad c=-8",
        "a=2,\\quad b=3,\\quad c=-8",
        "a=0,\\quad b=3,\\quad c=-8"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a15",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E09",
     "source": "基礎練習",
     "stem": {
      "zh": "利用除法關係 $6 x^{3} + 6 x^{2} - 10 x - 11\\equiv b x + c + (2 x + 4) (a x + 3 x^{2} - 1)$，求 $a,b,c$。",
      "en": "Let $f(x) = 6x^3 + 6x^2 - 10x - 11$. When $f(x)$ is divided by $3x^2 + ax - 1$, the quotient and the remainder are $2x + 4$ and $bx + c$ respectively, where $a, b$ and $c$ are constants. Find $a, b$ and $c$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c1",
       "ws06-c2",
       "ws06-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-2a-6=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-4a-b-8=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-c-7=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "a=-3,\\quad b=4,\\quad c=-7",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
        "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
       "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "a=-1,\\quad b=4,\\quad c=-7",
        "a=-3,\\quad b=4,\\quad c=-7",
        "a=-2,\\quad b=4,\\quad c=-7",
        "a=-4,\\quad b=4,\\quad c=-7"
       ],
       "answer": "B"
      }
     ]
    }
   ],
   "pages": [
    [
     {
      "id": "eph-ws06-m01",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 1,
      "code": "LV1-01",
      "source": "卷二練習 [HKDSE 2015 Paper 2 Q1]",
      "stem": {
       "zh": "展開 $(x-1)(x^2-x-1)$，結果是甚麼？",
       "en": "$(x - 1)(x^2 - x - 1) =$ MCQ ANSWER SHEET MCQ ANSWER SHEET"
      },
      "review": null,
      "options": {
       "A": "x^3 - 1",
       "B": "(x - 1)^3",
       "C": "x^3 - 2x^2 + 1",
       "D": "x^3 - 2x^2 - 2x - 1"
      },
      "solution": {
       "concepts": [
        "ws06-c1",
        "ws06-c2",
        "ws06-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "拆括號時保留每項的符號",
          "en": "Distribute signs to every term"
         },
         "math": "(x-1)(x^2-x-1)",
         "zh": "括號前是減號時，括號內每一項都要變號；相乘則令第一括號的每項乘第二括號的每項。",
         "en": "A minus before a bracket changes every sign inside. For multiplication, distribute every term of one bracket over every term of the other."
        },
        {
         "title": {
          "zh": "按次方合併同類項",
          "en": "Collect terms of the same degree"
         },
         "math": "x^{3}-2x^{2}+1",
         "zh": "只把字母及次方完全相同的項合併，按照最高次至常數項排列；不同次方不能直接相加。",
         "en": "Combine only terms with identical variables and powers. Order from the highest power to the constant; unlike powers are not like terms."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。 本題逐步運算後應得到 $x^{3} - 2 x^{2} + 1$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Remove brackets, distribute every minus sign, then combine only like powers. The calculation gives $x^{3} - 2 x^{2} + 1$; check every sign and required factor.",
         "nudge": {
          "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
          "en": "Remove brackets, distribute every minus sign, then combine only like powers."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。 本題逐步運算後應得到 $x^{3} - 2 x^{2} + 1$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Remove brackets, distribute every minus sign, then combine only like powers. The calculation gives $x^{3} - 2 x^{2} + 1$; check every sign and required factor.",
         "nudge": {
          "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
          "en": "Remove brackets, distribute every minus sign, then combine only like powers."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。 本題逐步運算後應得到 $x^{3} - 2 x^{2} + 1$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Remove brackets, distribute every minus sign, then combine only like powers. The calculation gives $x^{3} - 2 x^{2} + 1$; check every sign and required factor.",
         "nudge": {
          "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
          "en": "Remove brackets, distribute every minus sign, then combine only like powers."
         }
        }
       ],
       "tip": {
        "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
        "en": "Remove brackets, distribute every minus sign, then combine only like powers."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m02",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 1,
      "code": "LV1-02",
      "source": "卷二練習 [HKDSE 2019 Paper 2 Q1]",
      "stem": {
       "zh": "展開 $(a-b)(a^2-2a*b-b^2)$，結果是甚麼？",
       "en": "$(a - b)(a^2 - 2ab - b^2) =$"
      },
      "review": null,
      "options": {
       "A": "(a - b)^3",
       "B": "a^3 - 3a^2b - 3ab^2 - b^3",
       "C": "a^3 - 3a^2b - 3ab^2 + b^3",
       "D": "a^3 - 3a^2b + ab^2 + b^3"
      },
      "solution": {
       "concepts": [
        "ws06-c1",
        "ws06-c2",
        "ws06-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "拆括號時保留每項的符號",
          "en": "Distribute signs to every term"
         },
         "math": "(a-b)(a^2-2a\\cdot b-b^2)",
         "zh": "括號前是減號時，括號內每一項都要變號；相乘則令第一括號的每項乘第二括號的每項。",
         "en": "A minus before a bracket changes every sign inside. For multiplication, distribute every term of one bracket over every term of the other."
        },
        {
         "title": {
          "zh": "按次方合併同類項",
          "en": "Collect terms of the same degree"
         },
         "math": "a^{3}-3a^{2}b+a b^{2}+b^{3}",
         "zh": "只把字母及次方完全相同的項合併，按照最高次至常數項排列；不同次方不能直接相加。",
         "en": "Combine only terms with identical variables and powers. Order from the highest power to the constant; unlike powers are not like terms."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。 本題逐步運算後應得到 $a^{3} - 3 a^{2} b + a b^{2} + b^{3}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Remove brackets, distribute every minus sign, then combine only like powers. The calculation gives $a^{3} - 3 a^{2} b + a b^{2} + b^{3}$; check every sign and required factor.",
         "nudge": {
          "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
          "en": "Remove brackets, distribute every minus sign, then combine only like powers."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。 本題逐步運算後應得到 $a^{3} - 3 a^{2} b + a b^{2} + b^{3}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Remove brackets, distribute every minus sign, then combine only like powers. The calculation gives $a^{3} - 3 a^{2} b + a b^{2} + b^{3}$; check every sign and required factor.",
         "nudge": {
          "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
          "en": "Remove brackets, distribute every minus sign, then combine only like powers."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。 本題逐步運算後應得到 $a^{3} - 3 a^{2} b + a b^{2} + b^{3}$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Remove brackets, distribute every minus sign, then combine only like powers. The calculation gives $a^{3} - 3 a^{2} b + a b^{2} + b^{3}$; check every sign and required factor.",
         "nudge": {
          "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
          "en": "Remove brackets, distribute every minus sign, then combine only like powers."
         }
        }
       ],
       "tip": {
        "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
        "en": "Remove brackets, distribute every minus sign, then combine only like powers."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-w01",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 1,
      "code": "LV1-05",
      "source": "課前練習",
      "stem": {
       "zh": "化簡 $(2x^2-x+1)-(x^2+3x-2)$。",
       "en": "Simplify $(2x^2-x+1)-(x^2+3x-2)$ ."
      },
      "review": null,
      "options": {
       "A": "x^{2} - 4 x + 3",
       "B": "x^{2} - 4 x + 4",
       "C": "x^{2} - 4 x + 2",
       "D": "- x^{2} + 4 x - 3"
      },
      "solution": {
       "concepts": [
        "ws06-c1",
        "ws06-c2",
        "ws06-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "拆括號時保留每項的符號",
          "en": "Distribute signs to every term"
         },
         "math": "(2x^2-x+1)-(x^2+3x-2)",
         "zh": "括號前是減號時，括號內每一項都要變號；相乘則令第一括號的每項乘第二括號的每項。",
         "en": "A minus before a bracket changes every sign inside. For multiplication, distribute every term of one bracket over every term of the other."
        },
        {
         "title": {
          "zh": "按次方合併同類項",
          "en": "Collect terms of the same degree"
         },
         "math": "x^{2}-4x+3",
         "zh": "只把字母及次方完全相同的項合併，按照最高次至常數項排列；不同次方不能直接相加。",
         "en": "Combine only terms with identical variables and powers. Order from the highest power to the constant; unlike powers are not like terms."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。 本題逐步運算後應得到 $x^{2} - 4 x + 3$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Remove brackets, distribute every minus sign, then combine only like powers. The calculation gives $x^{2} - 4 x + 3$; check every sign and required factor.",
         "nudge": {
          "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
          "en": "Remove brackets, distribute every minus sign, then combine only like powers."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。 本題逐步運算後應得到 $x^{2} - 4 x + 3$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Remove brackets, distribute every minus sign, then combine only like powers. The calculation gives $x^{2} - 4 x + 3$; check every sign and required factor.",
         "nudge": {
          "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
          "en": "Remove brackets, distribute every minus sign, then combine only like powers."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。 本題逐步運算後應得到 $x^{2} - 4 x + 3$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Remove brackets, distribute every minus sign, then combine only like powers. The calculation gives $x^{2} - 4 x + 3$; check every sign and required factor.",
         "nudge": {
          "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
          "en": "Remove brackets, distribute every minus sign, then combine only like powers."
         }
        }
       ],
       "tip": {
        "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
        "en": "Remove brackets, distribute every minus sign, then combine only like powers."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-w02",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 1,
      "code": "LV1-06",
      "source": "課前練習",
      "stem": {
       "zh": "化簡 $(x+2)(x-3)$。",
       "en": "Simplify $(x+2)(x-3)$ ."
      },
      "review": null,
      "options": {
       "A": "x^{2} - x - 6",
       "B": "x^{2} - x - 5",
       "C": "x^{2} - x - 7",
       "D": "- x^{2} + x + 6"
      },
      "solution": {
       "concepts": [
        "ws06-c1",
        "ws06-c2",
        "ws06-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "拆括號時保留每項的符號",
          "en": "Distribute signs to every term"
         },
         "math": "(x+2)(x-3)",
         "zh": "括號前是減號時，括號內每一項都要變號；相乘則令第一括號的每項乘第二括號的每項。",
         "en": "A minus before a bracket changes every sign inside. For multiplication, distribute every term of one bracket over every term of the other."
        },
        {
         "title": {
          "zh": "按次方合併同類項",
          "en": "Collect terms of the same degree"
         },
         "math": "x^{2}-x-6",
         "zh": "只把字母及次方完全相同的項合併，按照最高次至常數項排列；不同次方不能直接相加。",
         "en": "Combine only terms with identical variables and powers. Order from the highest power to the constant; unlike powers are not like terms."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。 本題逐步運算後應得到 $x^{2} - x - 6$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Remove brackets, distribute every minus sign, then combine only like powers. The calculation gives $x^{2} - x - 6$; check every sign and required factor.",
         "nudge": {
          "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
          "en": "Remove brackets, distribute every minus sign, then combine only like powers."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。 本題逐步運算後應得到 $x^{2} - x - 6$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Remove brackets, distribute every minus sign, then combine only like powers. The calculation gives $x^{2} - x - 6$; check every sign and required factor.",
         "nudge": {
          "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
          "en": "Remove brackets, distribute every minus sign, then combine only like powers."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。 本題逐步運算後應得到 $x^{2} - x - 6$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Remove brackets, distribute every minus sign, then combine only like powers. The calculation gives $x^{2} - x - 6$; check every sign and required factor.",
         "nudge": {
          "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
          "en": "Remove brackets, distribute every minus sign, then combine only like powers."
         }
        }
       ],
       "tip": {
        "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
        "en": "Remove brackets, distribute every minus sign, then combine only like powers."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-w03",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 1,
      "code": "LV1-07",
      "source": "課前練習",
      "stem": {
       "zh": "化簡 $(x-1)(x^2+x+1)$。",
       "en": "Simplify $(x-1)(x^2+x+1)$ ."
      },
      "review": null,
      "options": {
       "A": "x^{3} - 1",
       "B": "x^{3}",
       "C": "x^{3} - 2",
       "D": "1 - x^{3}"
      },
      "solution": {
       "concepts": [
        "ws06-c1",
        "ws06-c2",
        "ws06-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "拆括號時保留每項的符號",
          "en": "Distribute signs to every term"
         },
         "math": "(x-1)(x^2+x+1)",
         "zh": "括號前是減號時，括號內每一項都要變號；相乘則令第一括號的每項乘第二括號的每項。",
         "en": "A minus before a bracket changes every sign inside. For multiplication, distribute every term of one bracket over every term of the other."
        },
        {
         "title": {
          "zh": "按次方合併同類項",
          "en": "Collect terms of the same degree"
         },
         "math": "x^{3}-1",
         "zh": "只把字母及次方完全相同的項合併，按照最高次至常數項排列；不同次方不能直接相加。",
         "en": "Combine only terms with identical variables and powers. Order from the highest power to the constant; unlike powers are not like terms."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。 本題逐步運算後應得到 $x^{3} - 1$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Remove brackets, distribute every minus sign, then combine only like powers. The calculation gives $x^{3} - 1$; check every sign and required factor.",
         "nudge": {
          "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
          "en": "Remove brackets, distribute every minus sign, then combine only like powers."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。 本題逐步運算後應得到 $x^{3} - 1$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Remove brackets, distribute every minus sign, then combine only like powers. The calculation gives $x^{3} - 1$; check every sign and required factor.",
         "nudge": {
          "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
          "en": "Remove brackets, distribute every minus sign, then combine only like powers."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。 本題逐步運算後應得到 $x^{3} - 1$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Remove brackets, distribute every minus sign, then combine only like powers. The calculation gives $x^{3} - 1$; check every sign and required factor.",
         "nudge": {
          "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
          "en": "Remove brackets, distribute every minus sign, then combine only like powers."
         }
        }
       ],
       "tip": {
        "zh": "先拆括號，再按字母及次方合併；括號前的負號要分配到每一項。",
        "en": "Remove brackets, distribute every minus sign, then combine only like powers."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     }
    ]
   ]
  },
  {
   "id": "ws06-2",
   "title": {
    "zh": "餘式、因式與根的性質",
    "en": "Remainders, factors and root classification"
   },
   "cards": [
    {
     "id": "ws06-c4",
     "topic": "ws06",
     "title": {
      "zh": "餘式定理：代入除式的零點",
      "en": "Remainder theorem: use the divisor zero"
     },
     "goal": {
      "zh": "一次式的餘式可直接求值。先令除式等於零，再把這個數代入多項式；兩個餘式相等，代表兩個對應函數值相等。",
      "en": "Find a linear-division remainder by evaluation. Set the divisor to zero, then substitute that value. Equal remainders give equal corresponding function values."
     },
     "body": {
      "zh": "一次式的餘式可直接求值。先令除式等於零，再把這個數代入多項式；兩個餘式相等，代表兩個對應函數值相等。{{math:0}}",
      "en": "Find a linear-division remainder by evaluation. Set the divisor to zero, then substitute that value. Equal remainders give equal corresponding function values.{{math:0}}"
     },
     "math": [
      "ax-b=0\\Rightarrow x=\\frac ba\nR=f(\\frac ba)\\quad(a\\ne0)"
     ],
     "warn": {
      "zh": "除以二倍自變量減一時，要代入二分之一，不能直接代入一。",
      "en": "For divisor two times the variable minus one, substitute one half, not one."
     },
     "vocab": [
      {
       "zh": "餘式定理",
       "en": "remainder theorem"
      }
     ],
     "recall": {
      "prompt": {
       "zh": "求 $f(x)=4x^2+3$ 除以 $2x-1$ 的餘式。",
       "en": "Find the remainder when $f(x)=4x^2+3$ is divided by $2x-1$."
      },
      "options": [
       {
        "math": "4"
       },
       {
        "math": "7"
       },
       {
        "math": "2"
       }
      ],
      "answer": 0,
      "explanation": {
       "zh": "按本卡的規則逐步計算，正確結果是 $4$。除以二倍自變量減一時，要代入二分之一，不能直接代入一。",
       "en": "Apply the rule in this card to obtain $4$. For divisor two times the variable minus one, substitute one half, not one."
      }
     }
    },
    {
     "id": "ws06-c5",
     "topic": "ws06",
     "title": {
      "zh": "因式定理：餘式必須等於零",
      "en": "Factor theorem: the remainder must be zero"
     },
     "goal": {
      "zh": "一次式是多項式的因式，當且僅當它的零點令多項式等於零。先用條件求常數，再以除法抽出因式。",
      "en": "A linear expression is a polynomial factor exactly when its zero makes the polynomial zero. Find any constant first, then divide out the factor."
     },
     "body": {
      "zh": "一次式是多項式的因式，當且僅當它的零點令多項式等於零。先用條件求常數，再以除法抽出因式。{{math:0}}",
      "en": "A linear expression is a polynomial factor exactly when its zero makes the polynomial zero. Find any constant first, then divide out the factor.{{math:0}}"
     },
     "math": [
      "x-c\\mid f(x)\\quad\\Longleftrightarrow\\quad f(c)=0"
     ],
     "warn": {
      "zh": "餘式等於某個非零常數，只能說明不整除；不要把已知餘式誤當作零。",
      "en": "A nonzero remainder disproves divisibility. Do not replace a stated remainder by zero."
     },
     "vocab": [
      {
       "zh": "因式定理",
       "en": "factor theorem"
      }
     ],
     "recall": {
      "prompt": {
       "zh": "若 $x+2$ 是 $f(x)$ 的因式，哪條式成立？",
       "en": "If $x+2$ is a factor of $f(x)$, which equation holds?"
      },
      "options": [
       {
        "math": "f(2)=0"
       },
       {
        "math": "f(-2)=0"
       },
       {
        "math": "f(0)=-2"
       }
      ],
      "answer": 1,
      "explanation": {
       "zh": "按本卡的規則逐步計算，正確結果是 $f(-2)=0$。餘式等於某個非零常數，只能說明不整除；不要把已知餘式誤當作零。",
       "en": "Apply the rule in this card to obtain $f(-2)=0$. A nonzero remainder disproves divisibility. Do not replace a stated remainder by zero."
      }
     }
    },
    {
     "id": "ws06-c6",
     "topic": "ws06",
     "title": {
      "zh": "三次與四次方程：逐個因式分類",
      "en": "Cubic and quartic roots: classify each factor"
     },
     "goal": {
      "zh": "先分解成一次及二次因式。一次因式提供有理根；二次因式以判別式判斷實根及有理性，再合併全部相異根。",
      "en": "Split into linear and quadratic factors. Linear factors give rational roots; use quadratic discriminants to classify real and rational roots, then combine distinct roots."
     },
     "body": {
      "zh": "先分解成一次及二次因式。一次因式提供有理根；二次因式以判別式判斷實根及有理性，再合併全部相異根。{{math:0}}",
      "en": "Split into linear and quadratic factors. Linear factors give rational roots; use quadratic discriminants to classify real and rational roots, then combine distinct roots.{{math:0}}"
     },
     "math": [
      "\\Delta>0,\\ \\sqrt\\Delta\\notin\\mathbb Q:\\text{ two irrational roots}\n\\Delta=0:\\text{ one repeated real root}\n\\Delta<0:\\text{ no real roots}"
     ],
     "warn": {
      "zh": "無理數必須是實數。非實根不是無理根；抽出自變量因式時也不要漏掉零根。",
      "en": "Irrational numbers are real. Nonreal roots are not irrational. Do not lose the zero root from a variable factor."
     },
     "vocab": [
      {
       "zh": "無理根與非實根",
       "en": "irrational and nonreal roots"
      }
     ],
     "recall": {
      "prompt": {
       "zh": "方程 $(x-1)(x^2+4)=0$ 有多少個有理根？",
       "en": "How many rational roots does $(x-1)(x^2+4)=0$ have?"
      },
      "options": [
       {
        "math": "0"
       },
       {
        "math": "1"
       },
       {
        "math": "3"
       }
      ],
      "answer": 1,
      "explanation": {
       "zh": "按本卡的規則逐步計算，正確結果是 $1$。無理數必須是實數。非實根不是無理根；抽出自變量因式時也不要漏掉零根。",
       "en": "Apply the rule in this card to obtain $1$. Irrational numbers are real. Nonreal roots are not irrational. Do not lose the zero root from a variable factor."
      }
     }
    }
   ],
   "long": [
    {
     "id": "eph-ws06-key09",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E25",
     "source": "重點例題",
     "stem": {
      "zh": "用餘式定理求 $2x^3+3x^2-1$ 在以下除法的餘式。",
      "en": "Use the remainder theorem to find the remainders for $2x^3+3x^2-1$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "parts": [
      {
       "label": "(a)",
       "zh": "除以 $x+3$。",
       "en": "Divided by $x+3$ .",
       "text": "Divided by $x+3$ .",
       "marks": 0
      },
      {
       "label": "(b)",
       "zh": "除以 $2x-1$。",
       "en": "Divided by $2x-1$ .",
       "text": "Divided by $2x-1$ .",
       "marks": 0
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "x+3=0\\quad\\Rightarrow\\quad x=-3",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(-3)=-28",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
       },
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "2x-1=0\\quad\\Rightarrow\\quad x=\\frac{1}{2}",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(\\frac{1}{2})=0",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
       "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "-26",
        "-28",
        "-27",
        "-29"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "2",
        "0",
        "1",
        "-1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key10",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E28",
     "source": "重點例題",
     "stem": {
      "zh": "多項式 $x^3+x^2+kx+3$ 除以 $x+2$ 的餘式為 $9$，求 $k$。",
      "en": "The remainder when $x^3+x^2+kx+3$ is divided by $x+2$ is $9$ . Find $k$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-2k-10=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "k=-5",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
       "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "k=-3",
        "k=-5",
        "k=-4",
        "k=-6"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key11",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E29",
     "source": "重點例題",
     "stem": {
      "zh": "用因式定理判斷以下一次式是否為 $2x^3-7x^2-7x+12$ 的因式，並解釋。",
      "en": "Use the factor theorem to $test$ the following linear factors of $2x^3-7x^2-7x+12$ . Explain."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "parts": [
      {
       "label": "(a)",
       "zh": "$x-4$ 是否為因式？",
       "en": "Is $x-4$ a factor?",
       "text": "Is $x-4$ a factor?",
       "marks": 0
      },
      {
       "label": "(b)",
       "zh": "$2x+1$ 是否為因式？",
       "en": "Is $2x+1$ a factor?",
       "text": "Is $2x+1$ a factor?",
       "marks": 0
      },
      {
       "label": "(c)",
       "zh": "$x+1$ 是否為因式？",
       "en": "Is $x+1$ a factor?",
       "text": "Is $x+1$ a factor?",
       "marks": 0
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "x-4=0\\quad\\Rightarrow\\quad x=4",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(4)=0",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
       },
       {
        "title": {
         "zh": "用餘式是否為零作結論",
         "en": "Conclude from a zero or nonzero remainder"
        },
        "math": "\\text{Yes},\\quad f(4)=0",
        "zh": "一次式是因式，當且僅當它的零點令多項式的值為零。算出不等於零的值便可否定，不必再做長除法。",
        "en": "A linear expression is a factor exactly when its zero makes the polynomial zero. A nonzero value disproves divisibility without long division."
       },
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "2x+1=0\\quad\\Rightarrow\\quad x=-\\frac{1}{2}",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(-\\frac{1}{2})=\\frac{27}{2}",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
       },
       {
        "title": {
         "zh": "用餘式是否為零作結論",
         "en": "Conclude from a zero or nonzero remainder"
        },
        "math": "\\text{No},\\quad f(-\\frac{1}{2})=\\frac{27}{2}",
        "zh": "一次式是因式，當且僅當它的零點令多項式的值為零。算出不等於零的值便可否定，不必再做長除法。",
        "en": "A linear expression is a factor exactly when its zero makes the polynomial zero. A nonzero value disproves divisibility without long division."
       },
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "x+1=0\\quad\\Rightarrow\\quad x=-1",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(-1)=10",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
       },
       {
        "title": {
         "zh": "用餘式是否為零作結論",
         "en": "Conclude from a zero or nonzero remainder"
        },
        "math": "\\text{No},\\quad f(-1)=10",
        "zh": "一次式是因式，當且僅當它的零點令多項式的值為零。算出不等於零的值便可否定，不必再做長除法。",
        "en": "A linear expression is a factor exactly when its zero makes the polynomial zero. A nonzero value disproves divisibility without long division."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
       "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "\\text{No},\\quad f(4)=-1",
        "\\text{Yes},\\quad f(4)=0",
        "\\text{No},\\quad f(4)=0",
        "\\text{Yes},\\quad f(4)=1"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{Yes},\\quad f(- \\frac{1}{2})=\\frac{25}{2}",
        "\\text{No},\\quad f(- \\frac{1}{2})=\\frac{27}{2}",
        "\\text{Yes},\\quad f(- \\frac{1}{2})=\\frac{27}{2}",
        "\\text{No},\\quad f(- \\frac{1}{2})=\\frac{29}{2}"
       ],
       "answer": "B"
      },
      {
       "part": "(c)",
       "options": [
        "\\text{Yes},\\quad f(-1)=9",
        "\\text{No},\\quad f(-1)=10",
        "\\text{Yes},\\quad f(-1)=10",
        "\\text{No},\\quad f(-1)=11"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key12",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E31",
     "source": "重點例題",
     "stem": {
      "zh": "設 $f(x)=3x^3+kx^2+x-20$，$k$ 為常數。已知 $x+5$ 是 $f(x)$ 的因式。",
      "en": "Let $f(x)=3x^3+kx^2+x-20$ , where $k$ is a constant. It is given that $x+5$ is a factor of $f(x)$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $k$。",
       "en": "Find $k$ .",
       "text": "Find $k$ .",
       "marks": 0
      },
      {
       "label": "(b)",
       "zh": "完全分解 $f(x)$。",
       "en": "Factorize $f(x)$ .",
       "text": "Factorize $f(x)$ .",
       "marks": 0
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "25k-400=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "k=16",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
       },
       {
        "title": {
         "zh": "核對完整因式分解",
         "en": "Verify the complete factorisation"
        },
        "math": "(x-1)(x+5)(3x+4)",
        "zh": "代回常數後相除並分解二次部分，確認原式確實含有所給因式。",
        "en": "Substitute the constant and factor the remaining quotient to confirm divisibility."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
       "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "k=18",
        "k=16",
        "k=17",
        "k=15"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "f(x)=3 x^{3} + 16 x^{2} + x - 18",
        "f(x)=(x - 1) (x + 5) (3 x + 4)",
        "f(x)=3 x^{3} + 16 x^{2} + x - 19",
        "f(x)=3 x^{3} + 16 x^{2} + x - 21"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key13",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E32",
     "source": "重點例題",
     "stem": {
      "zh": "考慮 $(x-1)(x+3)(4x-3)=0$。方程的所有根是否均為有理數？ 解釋答案。",
      "en": "Consider $(x-1)(x+3)(4x-3)=0$ . Are all roots rational? Explain."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "f(x)=(x-1)(x+3)(4x-3)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x-1=0\\quad\\Rightarrow\\quad x=1",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x+3=0\\quad\\Rightarrow\\quad x=-3",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "4x-3=0\\quad\\Rightarrow\\quad x=\\frac{3}{4}",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "\\text{Agree}",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "\\text{Disagree},\\quad N_{\\rm real}=5",
        "\\text{Agree},\\quad N_{\\rm real}=3",
        "\\text{Disagree},\\quad N_{\\rm real}=3",
        "\\text{Agree},\\quad N_{\\rm real}=4"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key14",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E33",
     "source": "重點例題",
     "stem": {
      "zh": "考慮 $(x-3)(x^2+5x-2)=0$。方程有多少個有理根？ 解釋答案。",
      "en": "Consider $(x-3)(x^2+5x-2)=0$ . How many rational roots are there? Explain."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "g(x)=(x-3)(x^{2}+5x-2)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x-3=0\\quad\\Rightarrow\\quad x=3",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "x^{2}+5x-2=0\n\\Delta=(5)^2-4(1)(-2)=33",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots."
       },
       {
        "title": {
         "zh": "列出二次因式的根",
         "en": "State the quadratic roots"
        },
        "math": "x=-\\frac{5}{2}+\\frac{\\sqrt{33}}{2}\\ \\text{or}\\ x=-\\frac{\\sqrt{33}}{2}-\\frac{5}{2}",
        "zh": "分別保留求根公式的兩支，再按是否有理或整數分類；不要因為用了根號便直接當作無理數。",
        "en": "Keep both branches, then classify them as rational or integer where applicable. A radical symbol alone does not imply irrationality."
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "1",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "3",
        "1",
        "2",
        "0"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key15",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E34",
     "source": "重點例題",
     "stem": {
      "zh": "考慮 $(x+2)(x^2-4x+7)=0$。方程有多少個實根？ 解釋答案。",
      "en": "Consider $(x+2)(x^2-4x+7)=0$ . How many real roots are there? Explain."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "g(x)=(x+2)(x^{2}-4x+7)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x+2=0\\quad\\Rightarrow\\quad x=-2",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "x^{2}-4x+7=0\n\\Delta=(-4)^2-4(1)(7)=-12",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots."
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "1",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "3",
        "1",
        "2",
        "0"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key22",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E26",
     "source": "重點例題",
     "stem": {
      "zh": "用餘式定理求 $x^3-6x^2+3x+14$ 在以下除法的餘式。",
      "en": "Use the remainder theorem to find the remainders for $x^3-6x^2+3x+14$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "x-3=0\\quad\\Rightarrow\\quad x=3",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(3)=-4",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
       "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "-2",
        "-4",
        "-3",
        "-5"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key23",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E27",
     "source": "重點例題",
     "stem": {
      "zh": "用餘式定理求 $16x^3+6x^2-5x-11$ 在以下除法的餘式。",
      "en": "Use the remainder theorem to find the remainders for $16x^3+6x^2-5x-11$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "2x+1=0\\quad\\Rightarrow\\quad x=-\\frac{1}{2}",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(-\\frac{1}{2})=-9",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
       "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "-7",
        "-9",
        "-8",
        "-10"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key24",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E30",
     "source": "重點例題",
     "stem": {
      "zh": "用因式定理判斷以下一次式是否為 $2x^3+7x^2-7x-12$ 的因式，並解釋。",
      "en": "Use the factor theorem to $test$ the following linear factors of $2x^3+7x^2-7x-12$ . Explain."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "parts": [
      {
       "label": "(a)",
       "zh": "$2x+1$ 是否為因式？",
       "en": "Is $2x+1$ a factor?",
       "text": "Is $2x+1$ a factor?",
       "marks": 0
      },
      {
       "label": "(b)",
       "zh": "$2x-3$ 是否為因式？",
       "en": "Is $2x-3$ a factor?",
       "text": "Is $2x-3$ a factor?",
       "marks": 0
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "2x+1=0\\quad\\Rightarrow\\quad x=-\\frac{1}{2}",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(-\\frac{1}{2})=-7",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
       },
       {
        "title": {
         "zh": "用餘式是否為零作結論",
         "en": "Conclude from a zero or nonzero remainder"
        },
        "math": "\\text{No},\\quad f(-\\frac{1}{2})=-7",
        "zh": "一次式是因式，當且僅當它的零點令多項式的值為零。算出不等於零的值便可否定，不必再做長除法。",
        "en": "A linear expression is a factor exactly when its zero makes the polynomial zero. A nonzero value disproves divisibility without long division."
       },
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "2x-3=0\\quad\\Rightarrow\\quad x=\\frac{3}{2}",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(\\frac{3}{2})=0",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
       },
       {
        "title": {
         "zh": "用餘式是否為零作結論",
         "en": "Conclude from a zero or nonzero remainder"
        },
        "math": "\\text{Yes},\\quad f(\\frac{3}{2})=0",
        "zh": "一次式是因式，當且僅當它的零點令多項式的值為零。算出不等於零的值便可否定，不必再做長除法。",
        "en": "A linear expression is a factor exactly when its zero makes the polynomial zero. A nonzero value disproves divisibility without long division."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
       "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "\\text{Yes},\\quad f(- \\frac{1}{2})=-8",
        "\\text{No},\\quad f(- \\frac{1}{2})=-7",
        "\\text{Yes},\\quad f(- \\frac{1}{2})=-7",
        "\\text{No},\\quad f(- \\frac{1}{2})=-6"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{No},\\quad f(\\frac{3}{2})=-1",
        "\\text{Yes},\\quad f(\\frac{3}{2})=0",
        "\\text{No},\\quad f(\\frac{3}{2})=0",
        "\\text{Yes},\\quad f(\\frac{3}{2})=1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a16",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E07",
     "source": "基礎練習",
     "stem": {
      "zh": "用餘式定理求 $x^3+4x^2-15x-3$ 除以 $x-2$ 的餘式。",
      "en": "Use the remainder theorem to find the remainder when $f(x) = x^3 + 4x^2 - 15x - 3$ is divided by $x - 2$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "x-2=0\\quad\\Rightarrow\\quad x=2",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(2)=-9",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
       "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "-7",
        "-9",
        "-8",
        "-10"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a17",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E08",
     "source": "基礎練習",
     "stem": {
      "zh": "用餘式定理求 $2x^4-6x^3-5x^2+13x+10$ 除以 $x+1$ 的餘式。",
      "en": "Use the remainder theorem to find the remainder when $f(x) = 2x^4 - 6x^3 - 5x^2 + 13x + 10$ is divided by $x + 1$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "x+1=0\\quad\\Rightarrow\\quad x=-1",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(-1)=0",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
       "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "2",
        "0",
        "1",
        "-1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a18",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E09",
     "source": "基礎練習",
     "stem": {
      "zh": "用餘式定理求 $(2x-3)^2(x+5)-8$ 除以 $2x-1$ 的餘式。",
      "en": "Use the remainder theorem to find the remainder when $f(x) = (2x - 3)^2(x + 5) - 8$ is divided by $2x - 1$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "2x-1=0\\quad\\Rightarrow\\quad x=\\frac{1}{2}",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(\\frac{1}{2})=14",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
       "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "16",
        "14",
        "15",
        "13"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a19",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E10",
     "source": "基礎練習",
     "stem": {
      "zh": "設 $f(x)=a x - 2 x^{3} + 6 x^{2} - 5$；$f(-2)=31$。求 $a$。",
      "en": "Let $f(x) = -2x^3 + 6x^2 + ax - 5$, where $a$ is a constant. When $f(x)$ is divided by $x + 2$, the remainder is $31$. Find $a$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "4-2a=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "a=2",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
       "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "a=4",
        "a=2",
        "a=3",
        "a=1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a20",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E11",
     "source": "基礎練習",
     "stem": {
      "zh": "設 $f(x)=- k x^{3} + x^{4} - 2 x^{2} + 3 x + 11$；$f(3)=-52$。求 $k$。",
      "en": "Let $f(x) = x^4 - kx^3 - 2x^2 + 3x + 11$, where $k$ is a constant. When $f(x)$ is divided by $3 - x$, the remainder is $-52$. Find $k$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "135-27k=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "k=5",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
       "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "k=7",
        "k=5",
        "k=6",
        "k=4"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a21",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E12",
     "source": "基礎練習",
     "stem": {
      "zh": "設 $f(x)=a x^{2} + b x - 4 x^{3} + 20$；$f(-1)=25$；$f(2)=10$。求 $a,b$。",
      "en": "Let $f(x) = -4x^3 + ax^2 + bx + 20$, where $a$ and $b$ are constants. When $f(x)$ is divided by $x + 1$, the remainder is $25$. When $f(x)$ is divided by $x - 2$, the remainder is $10$. Find $a$ and $b$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "a-b-1=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "4a+2b-22=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "a=4,\\quad b=3",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
       "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "a=6,\\quad b=3",
        "a=4,\\quad b=3",
        "a=5,\\quad b=3",
        "a=3,\\quad b=3"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a22",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E10",
     "source": "基礎練習",
     "stem": {
      "zh": "設 $f(x)=x^3+5x^2-2x-24$。用因式定理判斷各式是否為因式。",
      "en": "$f(x) = x^3 + 5x^2 - 2x - 24$ Use the factor theorem to determine whether each expression below is a factor of $f(x)$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "parts": [
      {
       "label": "(a)",
       "zh": "判斷 $x-1$ 是否為 $f(x)$ 的因式。",
       "en": "Determine whether $x-1$ is a factor of $f(x)$ .",
       "text": "Determine whether $x-1$ is a factor of $f(x)$ .",
       "marks": 0
      },
      {
       "label": "(b)",
       "zh": "判斷 $x+4$ 是否為 $f(x)$ 的因式。",
       "en": "Determine whether $x+4$ is a factor of $f(x)$ .",
       "text": "Determine whether $x+4$ is a factor of $f(x)$ .",
       "marks": 0
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "x-1=0\\quad\\Rightarrow\\quad x=1",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(1)=-20",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
       },
       {
        "title": {
         "zh": "用餘式是否為零作結論",
         "en": "Conclude from a zero or nonzero remainder"
        },
        "math": "\\text{No},\\quad f(1)=-20",
        "zh": "一次式是因式，當且僅當它的零點令多項式的值為零。算出不等於零的值便可否定，不必再做長除法。",
        "en": "A linear expression is a factor exactly when its zero makes the polynomial zero. A nonzero value disproves divisibility without long division."
       },
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "x+4=0\\quad\\Rightarrow\\quad x=-4",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(-4)=0",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
       },
       {
        "title": {
         "zh": "用餘式是否為零作結論",
         "en": "Conclude from a zero or nonzero remainder"
        },
        "math": "\\text{Yes},\\quad f(-4)=0",
        "zh": "一次式是因式，當且僅當它的零點令多項式的值為零。算出不等於零的值便可否定，不必再做長除法。",
        "en": "A linear expression is a factor exactly when its zero makes the polynomial zero. A nonzero value disproves divisibility without long division."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
       "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "\\text{Yes},\\quad f(1)=-21",
        "\\text{No},\\quad f(1)=-20",
        "\\text{Yes},\\quad f(1)=-20",
        "\\text{No},\\quad f(1)=-19"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{No},\\quad f(-4)=-1",
        "\\text{Yes},\\quad f(-4)=0",
        "\\text{No},\\quad f(-4)=0",
        "\\text{Yes},\\quad f(-4)=1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a23",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E11",
     "source": "基礎練習",
     "stem": {
      "zh": "設 $f(x)=-6x^3+23x^2+5x-4$。用因式定理判斷各式是否為因式。",
      "en": "$f(x) = -6x^3 + 23x^2 + 5x - 4$ Use the factor theorem to determine whether each expression below is a factor of $f(x)$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "parts": [
      {
       "label": "(a)",
       "zh": "判斷 $3x-1$ 是否為 $f(x)$ 的因式。",
       "en": "Determine whether $3x-1$ is a factor of $f(x)$ .",
       "text": "Determine whether $3x-1$ is a factor of $f(x)$ .",
       "marks": 0
      },
      {
       "label": "(b)",
       "zh": "判斷 $2x+3$ 是否為 $f(x)$ 的因式。",
       "en": "Determine whether $2x+3$ is a factor of $f(x)$ .",
       "text": "Determine whether $2x+3$ is a factor of $f(x)$ .",
       "marks": 0
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "3x-1=0\\quad\\Rightarrow\\quad x=\\frac{1}{3}",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(\\frac{1}{3})=0",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
       },
       {
        "title": {
         "zh": "用餘式是否為零作結論",
         "en": "Conclude from a zero or nonzero remainder"
        },
        "math": "\\text{Yes},\\quad f(\\frac{1}{3})=0",
        "zh": "一次式是因式，當且僅當它的零點令多項式的值為零。算出不等於零的值便可否定，不必再做長除法。",
        "en": "A linear expression is a factor exactly when its zero makes the polynomial zero. A nonzero value disproves divisibility without long division."
       },
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "2x+3=0\\quad\\Rightarrow\\quad x=-\\frac{3}{2}",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(-\\frac{3}{2})=\\frac{121}{2}",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
       },
       {
        "title": {
         "zh": "用餘式是否為零作結論",
         "en": "Conclude from a zero or nonzero remainder"
        },
        "math": "\\text{No},\\quad f(-\\frac{3}{2})=\\frac{121}{2}",
        "zh": "一次式是因式，當且僅當它的零點令多項式的值為零。算出不等於零的值便可否定，不必再做長除法。",
        "en": "A linear expression is a factor exactly when its zero makes the polynomial zero. A nonzero value disproves divisibility without long division."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
       "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "\\text{No},\\quad f(\\frac{1}{3})=-1",
        "\\text{Yes},\\quad f(\\frac{1}{3})=0",
        "\\text{No},\\quad f(\\frac{1}{3})=0",
        "\\text{Yes},\\quad f(\\frac{1}{3})=1"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{Yes},\\quad f(- \\frac{3}{2})=\\frac{119}{2}",
        "\\text{No},\\quad f(- \\frac{3}{2})=\\frac{121}{2}",
        "\\text{Yes},\\quad f(- \\frac{3}{2})=\\frac{121}{2}",
        "\\text{No},\\quad f(- \\frac{3}{2})=\\frac{123}{2}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a24",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E13",
     "source": "基礎練習",
     "stem": {
      "zh": "設 $f(x)=p x - x^{3} + 2 x^{2} - 12$；$f(-2)=0$。求 $p$。",
      "en": "Let $f(x) = -x^3 + 2x^2 + px - 12$, where $p$ is a constant. If $x + 2$ is a factor of $f(x)$, find $p$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "4-2p=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "p=2",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
       "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "p=4",
        "p=2",
        "p=3",
        "p=1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a25",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E14",
     "source": "基礎練習",
     "stem": {
      "zh": "設 $f(x)=k x^{2} + x^{3} - 2 x + 10$；$f(- k)=0$。求 $k$。",
      "en": "Let $f(x) = x^3 + kx^2 - 2x + 10$, where $k$ is a constant. If $f(x)$ is divisible by $x + k$, find $k$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "2k+10=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "k=-5",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
       "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "k=-3",
        "k=-5",
        "k=-4",
        "k=-6"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a26",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E15",
     "source": "基礎練習",
     "stem": {
      "zh": "設 $f(x)=a x + b + (x - 1)^{2} (2 x + 4)$；$f(-3)=0$；$f(2)=0$。求 $a,b$。",
      "en": "Let $f(x) = 2(x + 2)(x - 1)^2 + ax + b$, where $a$ and $b$ are constants. If $f(x)$ is divisible by $x + 3$ and $x - 2$, find $a$ and $b$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-3a+b-32=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "2a+b+8=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "a=-8,\\quad b=8",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
       "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "a=-6,\\quad b=8",
        "a=-8,\\quad b=8",
        "a=-7,\\quad b=8",
        "a=-9,\\quad b=8"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a27",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E16",
     "source": "基礎練習",
     "stem": {
      "zh": "考慮 $f(x)=(x+1)(x-6)(3x+2)$。判斷所有根都是有理數的說法是否正確，並解釋。",
      "en": "Consider $f(x) = (x + 1)(x - 6)(3x + 2)$. Someone claims that all the roots of the equation $f(x) = 0$ are rational numbers. Do you agree? Explain your answer."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "f(x)=(x-6)(x+1)(3x+2)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x-6=0\\quad\\Rightarrow\\quad x=6",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x+1=0\\quad\\Rightarrow\\quad x=-1",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "3x+2=0\\quad\\Rightarrow\\quad x=-\\frac{2}{3}",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "\\text{Agree}",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "\\text{Disagree},\\quad N_{\\rm real}=5",
        "\\text{Agree},\\quad N_{\\rm real}=3",
        "\\text{Disagree},\\quad N_{\\rm real}=3",
        "\\text{Agree},\\quad N_{\\rm real}=4"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a28",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E17",
     "source": "基礎練習",
     "stem": {
      "zh": "考慮 $f(x)=(x-7)(x^2+7x-11)$。方程 $f(x)=0$ 有多少個有理根？解釋答案。",
      "en": "Consider $f(x) = (x - 7)(x^2 + 7x - 11)$. How many rational roots does the equation $f(x) = 0$ have? Explain your answer."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "f(x)=(x-7)(x^{2}+7x-11)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x-7=0\\quad\\Rightarrow\\quad x=7",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "x^{2}+7x-11=0\n\\Delta=(7)^2-4(1)(-11)=93",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots."
       },
       {
        "title": {
         "zh": "列出二次因式的根",
         "en": "State the quadratic roots"
        },
        "math": "x=-\\frac{7}{2}+\\frac{\\sqrt{93}}{2}\\ \\text{or}\\ x=-\\frac{\\sqrt{93}}{2}-\\frac{7}{2}",
        "zh": "分別保留求根公式的兩支，再按是否有理或整數分類；不要因為用了根號便直接當作無理數。",
        "en": "Keep both branches, then classify them as rational or integer where applicable. A radical symbol alone does not imply irrationality."
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "1",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "3",
        "1",
        "2",
        "0"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a29",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E18",
     "source": "基礎練習",
     "stem": {
      "zh": "考慮 $f(x)=(x+5)(x^2-4x+9)$。判斷方程有兩個無理根的說法是否正確，並解釋。",
      "en": "Consider $f(x) = (x + 5)(x^2 - 4x + 9)$. Someone claims that the equation $f(x) = 0$ has two irrational roots. Do you agree? Explain your answer."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "f(x)=(x+5)(x^{2}-4x+9)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x+5=0\\quad\\Rightarrow\\quad x=-5",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "x^{2}-4x+9=0\n\\Delta=(-4)^2-4(1)(9)=-20",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots."
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "\\text{Disagree}",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "\\text{Agree},\\quad N_{\\rm real}=3",
        "\\text{Disagree},\\quad N_{\\rm real}=1",
        "\\text{Agree},\\quad N_{\\rm real}=1",
        "\\text{Disagree},\\quad N_{\\rm real}=2"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-bex01",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 3,
     "code": "LV3-E14",
     "source": "卷一例題",
     "stem": {
      "zh": "設 $f(x)=5x(x-3)^2+a*x+b$，其中 $a,b$ 為常數。已知 $x-2$ 是因式，而除以 $x+1$ 的餘式是 $3b-3$。",
      "en": "Let $f(x) = 5x(x - 3)^2 + ax + b$, where $a$ and $b$ are constants. It is given that $x - 2$ is a factor of $f(x)$. When $f(x)$ is divided by $x + 1$, the remainder is $3b - 3$."
     },
     "review": null,
     "marks": 7,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $a,b$。",
       "en": "Find $a$ and $b$ .",
       "text": "Find $a$ and $b$ .",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "有人聲稱方程 $f(x)=0$ 至少有一個無理根。你是否同意？解釋答案。",
       "en": "Someone claims that $f(x)=0$ has at least one irrational root. Do you agree? Explain your answer.",
       "text": "Someone claims that $f(x)=0$ has at least one irrational root. Do you agree? Explain your answer.",
       "marks": 4
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "2a+b+10=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-a-2b-77=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "a=19,\\quad b=-48",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "f(x)=(x-2)(5x^{2}-20x+24)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x-2=0\\quad\\Rightarrow\\quad x=2",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "5x^{2}-20x+24=0\n\\Delta=(-20)^2-4(5)(24)=-80",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "非實根不屬於無理根",
         "en": "Nonreal roots are not irrational roots"
        },
        "math": "\\Delta<0\\quad\\Rightarrow\\quad\\text{no real roots}",
        "zh": "無理數必須是實數。這個二次因式沒有實根，所以不能把它的兩個根當作無理根。",
        "en": "Irrational numbers must be real. This quadratic has no real roots, so its two roots cannot be called irrational.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "\\text{Disagree}",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "a=21,\\quad b=-48",
        "a=19,\\quad b=-48",
        "a=20,\\quad b=-48",
        "a=18,\\quad b=-48"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{Agree},\\quad N_{\\rm real}=3",
        "\\text{Disagree},\\quad N_{\\rm real}=1",
        "\\text{Agree},\\quad N_{\\rm real}=1",
        "\\text{Disagree},\\quad N_{\\rm real}=2"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-bex02",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 3,
     "code": "LV3-E16",
     "source": "卷一例題 · HKDSE 2023 Paper 1 Q13",
     "stem": {
      "zh": "定義 $f(x)=3x^3-5x^2-3x-1$。設 $g(x)=px^4-19x^3+qx^2+9x+r$，$p,q,r$ 為常數。$g(x)$ 除以 $f(x)$ 的商與餘式相等。",
      "en": "Define $f(x) = 3x^3 - 5x^2 - 3x - 1$. Let $g(x) = px^4 - 19x^3 + qx^2 + 9x + r$, where $p, q$ and $r$ are constants. When $g(x)$ is divided by $f(x)$, the quotient and the remainder are equal."
     },
     "review": null,
     "marks": 7,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求上述除法的商。",
       "en": "Find the quotient in the stated division.",
       "text": "Find the quotient in the stated division.",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "被除多項式等於零的方程有多少個有理根？解釋答案。",
       "en": "How many rational roots does the dividend equation have? Explain your answer.",
       "text": "How many rational roots does the dividend equation have? Explain your answer.",
       "marks": 4
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-3a+p=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "5a-3b-19=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "3a+5b+q=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "3b+9=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "r=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "Q(x)=2x-3",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "g(x)=x(2x-3)(3x^{2}-5x-3)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x=0\\quad\\Rightarrow\\quad x=0",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "2x-3=0\\quad\\Rightarrow\\quad x=\\frac{3}{2}",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "3x^{2}-5x-3=0\n\\Delta=(-5)^2-4(3)(-3)=61",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots."
       },
       {
        "title": {
         "zh": "列出二次因式的根",
         "en": "State the quadratic roots"
        },
        "math": "x=\\frac{5}{6}+\\frac{\\sqrt{61}}{6}\\ \\text{or}\\ x=\\frac{5}{6}-\\frac{\\sqrt{61}}{6}",
        "zh": "分別保留求根公式的兩支，再按是否有理或整數分類；不要因為用了根號便直接當作無理數。",
        "en": "Keep both branches, then classify them as rational or integer where applicable. A radical symbol alone does not imply irrationality.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "2",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
        "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
       "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "Q(x)=2 x - 1",
        "Q(x)=2 x - 3",
        "Q(x)=2 x - 2",
        "Q(x)=2 x - 4"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "4",
        "2",
        "3",
        "1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-bpr01",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 3,
     "code": "LV3-E15",
     "source": "卷一配對練習",
     "stem": {
      "zh": "設 $f(x)=x^2(4x+a)+b$，其中 $a,b$ 為常數。已知 $f(x)$ 可被 $x+3$ 整除，而除以 $x-2$ 的餘式是 $a+74$。",
      "en": "Let $f(x) = x^2(4x + a) + b$, where $a$ and $b$ are constants. It is given that $f(x)$ is divisible by $x + 3$. When $f(x)$ is divided by $x - 2$, the remainder is $a + 74$."
     },
     "review": null,
     "marks": 7,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $a,b$。",
       "en": "Find $a$ and $b$ .",
       "text": "Find $a$ and $b$ .",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "有人聲稱方程 $f(x)=0$ 有兩個無理根。你是否同意？解釋答案。",
       "en": "Someone claims that $f(x)=0$ has two irrational roots. Do you agree? Explain your answer.",
       "text": "Someone claims that $f(x)=0$ has two irrational roots. Do you agree? Explain your answer.",
       "marks": 4
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "9a+b-108=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "3a+b-42=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "a=11,\\quad b=9",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "f(x)=(x+3)(4x^{2}-x+3)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x+3=0\\quad\\Rightarrow\\quad x=-3",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "4x^{2}-x+3=0\n\\Delta=(-1)^2-4(4)(3)=-47",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "非實根不屬於無理根",
         "en": "Nonreal roots are not irrational roots"
        },
        "math": "\\Delta<0\\quad\\Rightarrow\\quad\\text{no real roots}",
        "zh": "無理數必須是實數。這個二次因式沒有實根，所以不能把它的兩個根當作無理根。",
        "en": "Irrational numbers must be real. This quadratic has no real roots, so its two roots cannot be called irrational.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "\\text{Disagree}",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "a=13,\\quad b=9",
        "a=11,\\quad b=9",
        "a=12,\\quad b=9",
        "a=10,\\quad b=9"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{Agree},\\quad N_{\\rm real}=3",
        "\\text{Disagree},\\quad N_{\\rm real}=1",
        "\\text{Agree},\\quad N_{\\rm real}=1",
        "\\text{Disagree},\\quad N_{\\rm real}=2"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-bpr02",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 3,
     "code": "LV3-E17",
     "source": "卷一配對練習",
     "stem": {
      "zh": "設除式 $g(x)=x^3-8x^2+10x-1$，被除式 $f(x)=2x^4+ax^3-4x^2+bx+c$。各字母參數為常數，已知 $f(x)$ 除以 $g(x)$ 的商與餘式相等。",
      "en": "Define $g(x) = x^3 - 8x^2 + 10x - 1$. Let $f(x) = 2x^4 + ax^3 - 4x^2 + bx + c$, where $a, b$ and $c$ are constants. When $f(x)$ is divided by $g(x)$, the quotient and the remainder are equal."
     },
     "review": null,
     "marks": 7,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求上述除法的商。",
       "en": "Find the quotient in the stated division.",
       "text": "Find the quotient in the stated division.",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "被除多項式等於零的方程有多少個有理根？解釋答案。",
       "en": "How many rational roots does the dividend equation have? Explain your answer.",
       "text": "How many rational roots does the dividend equation have? Explain your answer.",
       "marks": 4
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "2-u=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "a+8u-v=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-10u+8v-4=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "b-10v=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "c=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "Q(x)=2x+3",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "f(x)=x(2x+3)(x^{2}-8x+10)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x=0\\quad\\Rightarrow\\quad x=0",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "2x+3=0\\quad\\Rightarrow\\quad x=-\\frac{3}{2}",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "x^{2}-8x+10=0\n\\Delta=(-8)^2-4(1)(10)=24",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots."
       },
       {
        "title": {
         "zh": "列出二次因式的根",
         "en": "State the quadratic roots"
        },
        "math": "x=\\sqrt{6}+4\\ \\text{or}\\ x=4-\\sqrt{6}",
        "zh": "分別保留求根公式的兩支，再按是否有理或整數分類；不要因為用了根號便直接當作無理數。",
        "en": "Keep both branches, then classify them as rational or integer where applicable. A radical symbol alone does not imply irrationality.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "2",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
        "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
       "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "Q(x)=2 x + 5",
        "Q(x)=2 x + 3",
        "Q(x)=2 x + 4",
        "Q(x)=2 x + 2"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "4",
        "2",
        "3",
        "1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b04",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E30",
     "source": "卷一練習 [Modified from HKDSE Sample Paper 1 Q10]",
     "stem": {
      "zh": "求商後，再處理整除與方程。",
      "en": "Complete the following."
     },
     "review": null,
     "marks": 6,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $4x^3+4x^2-29x-15$ 除以 $2x-5$ 的商。",
       "en": "Find the quotient when $4x^3 + 4x^2 - 29x - 15$ is divided by $2x - 5$.",
       "text": "Find the quotient when $4x^3 + 4x^2 - 29x - 15$ is divided by $2x - 5$.",
       "marks": 2
      },
      {
       "label": "(b)(i)",
       "zh": "設 $f(x)=4x^3+4x^2-29x-12-a$，其中 $a$ 為常數。已知 $f(x)$ 可被 $2x-5$ 整除，寫出 $a$ 的值。",
       "en": "Let $f(x) = 4x^3 + 4x^2 - 29x - 12 - a$, where $a$ is a constant. It is given that $f(x)$ is divisible by $2x - 5$. $(i)$ Write $down$ the value of $a$.",
       "text": "Let $f(x) = 4x^3 + 4x^2 - 29x - 12 - a$, where $a$ is a constant. It is given that $f(x)$ is divisible by $2x - 5$. $(i)$ Write $down$ the value of $a$.",
       "marks": 1
      },
      {
       "label": "(b)(ii)",
       "zh": "解所得多項式等於零的方程。",
       "en": "Solve the equation $f(x) = 0$.",
       "text": "Solve the equation $f(x) = 0$.",
       "marks": 3
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }2x^{2}\n4x^{3}+4x^{2}-29x-15-(2x^{2}(2x-5))=14x^{2}-29x-15",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "marking": "(1M)",
        "division": {
         "divisor": "2 x - 5",
         "powers": [
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "4x^{3}",
          "+4x^{2}",
          "-29x",
          "-15"
         ],
         "quotient": [
          "2x^{2}",
          "",
          "",
          ""
         ],
         "rounds": [
          {
           "term": "2 x^{2}",
           "product": [
            "4x^{3}",
            "-10x^{2}",
            "+0x",
            "+0"
           ],
           "remainder": [
            "",
            "14x^{2}",
            "-29x",
            "-15"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 1 輪",
          "en": "Long division · Round 1"
         }
        }
       },
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }7x\n14x^{2}-29x-15-(7x(2x-5))=6x-15",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "division": {
         "divisor": "2 x - 5",
         "powers": [
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "4x^{3}",
          "+4x^{2}",
          "-29x",
          "-15"
         ],
         "quotient": [
          "2x^{2}",
          "+7x",
          "",
          ""
         ],
         "rounds": [
          {
           "term": "2 x^{2}",
           "product": [
            "4x^{3}",
            "-10x^{2}",
            "+0x",
            "+0"
           ],
           "remainder": [
            "",
            "14x^{2}",
            "-29x",
            "-15"
           ]
          },
          {
           "term": "7 x",
           "product": [
            "",
            "14x^{2}",
            "-35x",
            "+0"
           ],
           "remainder": [
            "",
            "",
            "6x",
            "-15"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 2 輪",
          "en": "Long division · Round 2"
         }
        }
       },
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }3\n6x-15-(6x-15)=0",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "division": {
         "divisor": "2 x - 5",
         "powers": [
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "4x^{3}",
          "+4x^{2}",
          "-29x",
          "-15"
         ],
         "quotient": [
          "2x^{2}",
          "+7x",
          "+3",
          ""
         ],
         "rounds": [
          {
           "term": "2 x^{2}",
           "product": [
            "4x^{3}",
            "-10x^{2}",
            "+0x",
            "+0"
           ],
           "remainder": [
            "",
            "14x^{2}",
            "-29x",
            "-15"
           ]
          },
          {
           "term": "7 x",
           "product": [
            "",
            "14x^{2}",
            "-35x",
            "+0"
           ],
           "remainder": [
            "",
            "",
            "6x",
            "-15"
           ]
          },
          {
           "term": "3",
           "product": [
            "",
            "",
            "6x",
            "-15"
           ],
           "remainder": [
            "",
            "",
            "",
            "0"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 3 輪",
          "en": "Long division · Round 3"
         }
        }
       },
       {
        "title": {
         "zh": "餘式次數較低便停止",
         "en": "Stop when the remainder degree is lower"
        },
        "math": "Q(x)=2x^{2}+7x+3",
        "zh": "當剩下多項式的次數低於除式，已不能再做下一次最高次項相除；把商與餘式分清楚寫出。",
        "en": "Stop once the remainder degree is below the divisor degree. State the quotient and remainder separately.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "3-a=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "a=3",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "利用整除條件寫成乘積為零",
         "en": "Use divisibility to write a zero product"
        },
        "math": "(2x-5)(2x^{2}+7x+3)=0",
        "zh": "前一小題已找出商；扣去餘式後，原式等於除式乘商，故可保留全部因式並令乘積為零。",
        "en": "The earlier quotient reconstructs the divisible polynomial after removing the remainder. Keep both divisor and quotient factors.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把二次因式繼續分解",
         "en": "Factor the quadratic part completely"
        },
        "math": "(x+3)(2x-5)(2x+1)=0",
        "zh": "一次因式與二次因式都要保留；若二次部分還能分解，要分解到底再逐一求根。",
        "en": "Keep the linear and quadratic factors. Factor the quadratic completely before solving each factor.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "列出所有根",
         "en": "List every root"
        },
        "math": "x=-3\\ \\text{or}\\ x=-\\frac{1}{2}\\ \\text{or}\\ x=\\frac{5}{2}",
        "zh": "每個因式等於零都會給出可能的根，不能只寫最先找到的一個；逐個代回可作驗算。",
        "en": "Every zero factor supplies a possible root. Retain every value and check it in the original polynomial.",
        "marking": "(1M)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
        "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
       "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "Q(x)=2 x^{2} + 7 x + 5",
        "Q(x)=2 x^{2} + 7 x + 3",
        "Q(x)=2 x^{2} + 7 x + 4",
        "Q(x)=2 x^{2} + 7 x + 2"
       ],
       "answer": "B"
      },
      {
       "part": "(b)(i)",
       "options": [
        "a=5",
        "a=3",
        "a=4",
        "a=2"
       ],
       "answer": "B"
      },
      {
       "part": "(b)(ii)",
       "options": [
        "x=-1\\ \\text{or}\\ x=\\frac{3}{2}\\ \\text{or}\\ x=\\frac{9}{2}",
        "x=-3\\ \\text{or}\\ x=- \\frac{1}{2}\\ \\text{or}\\ x=\\frac{5}{2}",
        "x=-2\\ \\text{or}\\ x=\\frac{1}{2}\\ \\text{or}\\ x=\\frac{7}{2}",
        "x=-4\\ \\text{or}\\ x=- \\frac{3}{2}\\ \\text{or}\\ x=\\frac{3}{2}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b05",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E31",
     "source": "卷一練習 [HKDSE Sample Paper 1 Q10]",
     "stem": {
      "zh": "求商後，再處理整除與方程。",
      "en": "Complete the following."
     },
     "review": null,
     "marks": 6,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $4x^3-9x^2-12x+5$ 除以 $x^2-2x-3$ 的商。",
       "en": "Find the quotient when $4x^3 - 9x^2 - 12x + 5$ is divided by $x^2 - 2x - 3$.",
       "text": "Find the quotient when $4x^3 - 9x^2 - 12x + 5$ is divided by $x^2 - 2x - 3$.",
       "marks": 2
      },
      {
       "label": "(b)(i)",
       "zh": "設 $f(x)=(4x^3-9x^2-12x+5)-(ax+b)$，其中 $a,b$ 為常數。已知 $f(x)$ 可被 $x^2-2x-3$ 整除，寫出 $a,b$ 的值。",
       "en": "Let $f(x) = (4x^3 - 9x^2 - 12x + 5) - (ax + b)$, where $a$ and $b$ are constants. It is given that $f(x)$ is divisible by $x^2 - 2x - 3$. $(i)$ Write $down$ the values of $a$ and $b$.",
       "text": "Let $f(x) = (4x^3 - 9x^2 - 12x + 5) - (ax + b)$, where $a$ and $b$ are constants. It is given that $f(x)$ is divisible by $x^2 - 2x - 3$. $(i)$ Write $down$ the values of $a$ and $b$.",
       "marks": 1
      },
      {
       "label": "(b)(ii)",
       "zh": "解所得多項式等於零的方程。",
       "en": "Solve the equation $f(x) = 0$.",
       "text": "Solve the equation $f(x) = 0$.",
       "marks": 3
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }4x\n4x^{3}-9x^{2}-12x+5-(4x(x^{2}-2x-3))=5-x^{2}",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "marking": "(1M)",
        "division": {
         "divisor": "x^{2} - 2 x - 3",
         "powers": [
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "4x^{3}",
          "-9x^{2}",
          "-12x",
          "+5"
         ],
         "quotient": [
          "4x",
          "",
          "",
          ""
         ],
         "rounds": [
          {
           "term": "4 x",
           "product": [
            "4x^{3}",
            "-8x^{2}",
            "-12x",
            "+0"
           ],
           "remainder": [
            "",
            "-x^{2}",
            "+0x",
            "+5"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 1 輪",
          "en": "Long division · Round 1"
         }
        }
       },
       {
        "title": {
         "zh": "用最高次項相除，再整組相減",
         "en": "Divide leading terms and subtract the whole product"
        },
        "math": "\\text{Next quotient term: }-1\n5-x^{2}-(-x^{2}+2x+3)=2-2x",
        "zh": "先以被除式目前的最高次項除以除式最高次項，把所得一項乘回整個除式，再逐項相減。缺少的次方用零項對齊。",
        "en": "Divide the current leading terms. Multiply that quotient term by the entire divisor, then subtract every term. Align missing powers using zero coefficients.",
        "division": {
         "divisor": "x^{2} - 2 x - 3",
         "powers": [
          3,
          2,
          1,
          0
         ],
         "dividend": [
          "4x^{3}",
          "-9x^{2}",
          "-12x",
          "+5"
         ],
         "quotient": [
          "4x",
          "-1",
          "",
          ""
         ],
         "rounds": [
          {
           "term": "4 x",
           "product": [
            "4x^{3}",
            "-8x^{2}",
            "-12x",
            "+0"
           ],
           "remainder": [
            "",
            "-x^{2}",
            "+0x",
            "+5"
           ]
          },
          {
           "term": "-1",
           "product": [
            "",
            "-x^{2}",
            "+2x",
            "+3"
           ],
           "remainder": [
            "",
            "",
            "-2x",
            "+2"
           ]
          }
         ],
         "caption": {
          "zh": "長除法直式 · 第 2 輪",
          "en": "Long division · Round 2"
         }
        }
       },
       {
        "title": {
         "zh": "餘式次數較低便停止",
         "en": "Stop when the remainder degree is lower"
        },
        "math": "Q(x)=4x-1",
        "zh": "當剩下多項式的次數低於除式，已不能再做下一次最高次項相除；把商與餘式分清楚寫出。",
        "en": "Stop once the remainder degree is below the divisor degree. State the quotient and remainder separately.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-a-2=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "2-b=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "a=-2,\\quad b=2",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "利用整除條件寫成乘積為零",
         "en": "Use divisibility to write a zero product"
        },
        "math": "(x^{2}-2x-3)(4x-1)=0",
        "zh": "前一小題已找出商；扣去餘式後，原式等於除式乘商，故可保留全部因式並令乘積為零。",
        "en": "The earlier quotient reconstructs the divisible polynomial after removing the remainder. Keep both divisor and quotient factors.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把二次因式繼續分解",
         "en": "Factor the quadratic part completely"
        },
        "math": "(x-3)(x+1)(4x-1)=0",
        "zh": "一次因式與二次因式都要保留；若二次部分還能分解，要分解到底再逐一求根。",
        "en": "Keep the linear and quadratic factors. Factor the quadratic completely before solving each factor.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "列出所有根",
         "en": "List every root"
        },
        "math": "x=-1\\ \\text{or}\\ x=\\frac{1}{4}\\ \\text{or}\\ x=3",
        "zh": "每個因式等於零都會給出可能的根，不能只寫最先找到的一個；逐個代回可作驗算。",
        "en": "Every zero factor supplies a possible root. Retain every value and check it in the original polynomial.",
        "marking": "(1M)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
        "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
       "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "Q(x)=4 x + 1",
        "Q(x)=4 x - 1",
        "Q(x)=4 x",
        "Q(x)=4 x - 2"
       ],
       "answer": "B"
      },
      {
       "part": "(b)(i)",
       "options": [
        "a=0,\\quad b=2",
        "a=-2,\\quad b=2",
        "a=-1,\\quad b=2",
        "a=-3,\\quad b=2"
       ],
       "answer": "B"
      },
      {
       "part": "(b)(ii)",
       "options": [
        "x=1\\ \\text{or}\\ x=\\frac{9}{4}\\ \\text{or}\\ x=5",
        "x=-1\\ \\text{or}\\ x=\\frac{1}{4}\\ \\text{or}\\ x=3",
        "x=0\\ \\text{or}\\ x=\\frac{5}{4}\\ \\text{or}\\ x=4",
        "x=-2\\ \\text{or}\\ x=- \\frac{3}{4}\\ \\text{or}\\ x=2"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b06",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E32",
     "source": "卷一練習 [Modified from HKDSE 2013 Paper 1 Q12]",
     "stem": {
      "zh": "設 $f(x)=3x^3+mx^2+nx-4$，$m,n$ 為常數。已知 $f(x)\\equiv(x+2)(ax^2-x+b)$，$a,b$ 為常數。",
      "en": "Let $f(x) = 3x^3 + mx^2 + nx - 4$, where $m$ and $n$ are constants. It is given that $f(x) \\equiv (x + 2)(ax^2 - x + b)$, where $a$ and $b$ are constants."
     },
     "review": null,
     "marks": 6,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $a,b$。",
       "en": "Find $a$ and $b$.",
       "text": "Find $a$ and $b$.",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "有人聲稱該多項式等於零的方程所有根都是有理數。你是否同意？解釋答案。",
       "en": "Someone claims that all the roots of the equation $f(x) = 0$ are rational numbers. Do you agree? Explain your answer.",
       "text": "Someone claims that all the roots of the equation $f(x) = 0$ are rational numbers. Do you agree? Explain your answer.",
       "marks": 3
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "比較最高次項係數",
         "en": "Compare leading coefficients"
        },
        "math": "a=3",
        "zh": "右邊最高次項由最高次的兩項相乘而成，係數必須與左邊相同。",
        "en": "The product of the leading terms must match the coefficient on the left.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "比較常數項",
         "en": "Compare constant terms"
        },
        "math": "2b=-4",
        "zh": "常數項只由兩個常數因式相乘得到，因此可直接列出這條條件。",
        "en": "Only the constant factors contribute to the constant term.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "求另一常數並核對",
         "en": "Find the other constant and check"
        },
        "math": "a=3,\\quad b=-2",
        "zh": "由常數項關係解出另一個常數，再代入原恆等式核對。",
        "en": "Solve the constant relation and substitute into the original identity.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "f(x)=(x-1)(x+2)(3x+2)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x-1=0\\quad\\Rightarrow\\quad x=1",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x+2=0\\quad\\Rightarrow\\quad x=-2",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "3x+2=0\\quad\\Rightarrow\\quad x=-\\frac{2}{3}",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "\\text{Agree}",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1M + 1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "a=5,\\quad b=-2",
        "a=3,\\quad b=-2",
        "a=4,\\quad b=-2",
        "a=2,\\quad b=-2"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{Disagree},\\quad N_{\\rm real}=5",
        "\\text{Agree},\\quad N_{\\rm real}=3",
        "\\text{Disagree},\\quad N_{\\rm real}=3",
        "\\text{Agree},\\quad N_{\\rm real}=4"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b07",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E33",
     "source": "卷一練習 [HKDSE 2013 Paper 1 Q12]",
     "stem": {
      "zh": "設 $f(x)=2x^3+6x^2+kx+12$，$k$ 為常數。已知 $f(x)\\equiv(x+4)(ax^2+bx+c)$，$a,b,c$ 為常數。",
      "en": "Let $f(x) = 2x^3 + 6x^2 + kx + 12$, where $k$ is a constant. It is given that $f(x) \\equiv (x + 4)(ax^2 + bx + c)$, where $a, b$ and $c$ are constants."
     },
     "review": null,
     "marks": 7,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $a,b,c$。",
       "en": "Find $a, b$ and $c$.",
       "text": "Find $a, b$ and $c$.",
       "marks": 4
      },
      {
       "label": "(b)",
       "zh": "有人聲稱該多項式等於零的方程所有根都是實數。你是否同意？解釋答案。",
       "en": "Someone claims that all the roots of the equation $f(x) = 0$ are real numbers. Do you agree? Explain your answer.",
       "text": "Someone claims that all the roots of the equation $f(x) = 0$ are real numbers. Do you agree? Explain your answer.",
       "marks": 3
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先比較最高次項",
         "en": "Start with the leading term"
        },
        "math": "a=2",
        "zh": "最高次項的係數直接對應，先找出第一個常數。",
        "en": "Match the leading coefficient to determine the first constant.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "再比較平方項",
         "en": "Compare squared terms"
        },
        "math": "4a+b=6",
        "zh": "右邊平方項有兩個來源，先相加，再令它等於左邊的係數。",
        "en": "Add both contributions to the squared term before matching the left coefficient.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "求中間常數",
         "en": "Find the middle constant"
        },
        "math": "b=-2",
        "zh": "把已知的第一個常數代入平方項關係，再移項求出第二個常數。",
        "en": "Substitute the first constant into the squared-term relation and solve.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "最後比較常數項",
         "en": "Finish with constant terms"
        },
        "math": "a=2,\\quad b=-2,\\quad c=3",
        "zh": "常數項要求四倍最後一個常數等於十二，據此完成所有所求值。",
        "en": "The constant term gives four times the last constant equal to twelve.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "f(x)=(x+4)(2x^{2}-2x+3)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x+4=0\\quad\\Rightarrow\\quad x=-4",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "2x^{2}-2x+3=0\n\\Delta=(-2)^2-4(2)(3)=-20",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "\\text{Disagree}",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1M + 1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "a=4,\\quad b=-2,\\quad c=3",
        "a=2,\\quad b=-2,\\quad c=3",
        "a=3,\\quad b=-2,\\quad c=3",
        "a=1,\\quad b=-2,\\quad c=3"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{Agree},\\quad N_{\\rm real}=3",
        "\\text{Disagree},\\quad N_{\\rm real}=1",
        "\\text{Agree},\\quad N_{\\rm real}=1",
        "\\text{Disagree},\\quad N_{\\rm real}=2"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b08",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E34",
     "source": "卷一練習 [HKDSE 2013 Paper 1 Q12]",
     "stem": {
      "zh": "設 $f(x)=3x^3+x^2+kx+24$，$k$ 為常數。已知 $f(x)\\equiv(ax^2+bx-8)(x+c)$，$a,b,c$ 為常數。",
      "en": "Let $f(x) = 3x^3 + x^2 + kx + 24$, where $k$ is a constant. It is given that $f(x) \\equiv (ax^2 + bx - 8)(x + c)$, where $a, b$ and $c$ are constants."
     },
     "review": null,
     "marks": 7,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $a,b,c$。",
       "en": "Find $a, b$ and $c$.",
       "text": "Find $a, b$ and $c$.",
       "marks": 4
      },
      {
       "label": "(b)",
       "zh": "有人聲稱該多項式等於零的方程所有根都是整數。你是否同意？解釋答案。",
       "en": "Someone claims that all the roots of the equation $f(x) = 0$ are integers. Do you agree? Explain your answer.",
       "text": "Someone claims that all the roots of the equation $f(x) = 0$ are integers. Do you agree? Explain your answer.",
       "marks": 3
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "比較最高次項",
         "en": "Compare leading terms"
        },
        "math": "a=3",
        "zh": "先由最高次項的係數對應求出第一個常數。",
        "en": "Use the leading coefficient to find the first constant.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "比較常數項",
         "en": "Compare constant terms"
        },
        "math": "-8c=24\nc=-3",
        "zh": "右邊常數項是負八乘最後一個常數，連負號一起處理。",
        "en": "The constant term is minus eight times the last constant; retain the sign.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "比較平方項係數",
         "en": "Compare the squared-term coefficient"
        },
        "math": "3c+b=1",
        "zh": "最高次因式與一次因式各自提供平方項，把兩項係數合併。",
        "en": "Combine both contributions to the squared term in the product.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "代入求其餘常數",
         "en": "Substitute to finish"
        },
        "math": "a=3,\\quad b=10,\\quad c=-3",
        "zh": "把已知常數代入係數關係，求出餘下的常數並完整列出。",
        "en": "Substitute the known constants and state the complete result.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "f(x)=(x-3)(x+4)(3x-2)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x-3=0\\quad\\Rightarrow\\quad x=3",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x+4=0\\quad\\Rightarrow\\quad x=-4",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "3x-2=0\\quad\\Rightarrow\\quad x=\\frac{2}{3}",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "\\text{Disagree}",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1M + 1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "a=5,\\quad b=10,\\quad c=-3",
        "a=3,\\quad b=10,\\quad c=-3",
        "a=4,\\quad b=10,\\quad c=-3",
        "a=2,\\quad b=10,\\quad c=-3"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{Agree},\\quad N_{\\rm real}=5",
        "\\text{Disagree},\\quad N_{\\rm real}=3",
        "\\text{Agree},\\quad N_{\\rm real}=3",
        "\\text{Disagree},\\quad N_{\\rm real}=4"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b09",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E35",
     "source": "卷一練習 [HKDSE 2014 Paper 1 Q7]",
     "stem": {
      "zh": "設 $f(x)=3x^3-x^2+x+c$，$c$ 為常數。$f(x)$ 除以 $x+2$ 的餘式是 $-52$。",
      "en": "Let $f(x) = 3x^3 - x^2 + x + c$, where $c$ is a constant. When $f(x)$ is divided by $x + 2$, the remainder is $-52$."
     },
     "review": null,
     "marks": 5,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "判斷 $x - 2$ 是不是該多項式的因式，並解釋。",
       "en": "Is $x - 2 a$ factor of $f(x)$? Explain your answer.",
       "text": "Is $x - 2 a$ factor of $f(x)$? Explain your answer.",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "有人聲稱該多項式等於零的方程所有根都是有理數。你是否同意？解釋答案。",
       "en": "Someone claims that all the roots of the equation $f(x) = 0$ are rational numbers. Do you agree? Explain your answer.",
       "text": "Someone claims that all the roots of the equation $f(x) = 0$ are rational numbers. Do you agree? Explain your answer.",
       "marks": 2
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "c+22=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "c=-22",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
       },
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "x-2=0\\quad\\Rightarrow\\quad x=2",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(2)=0",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
       },
       {
        "title": {
         "zh": "用餘式是否為零作結論",
         "en": "Conclude from a zero or nonzero remainder"
        },
        "math": "\\text{Yes},\\quad f(2)=0",
        "zh": "一次式是因式，當且僅當它的零點令多項式的值為零。算出不等於零的值便可否定，不必再做長除法。",
        "en": "A linear expression is a factor exactly when its zero makes the polynomial zero. A nonzero value disproves divisibility without long division.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "f(x)=(x-2)(3x^{2}+5x+11)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x-2=0\\quad\\Rightarrow\\quad x=2",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "3x^{2}+5x+11=0\n\\Delta=(5)^2-4(3)(11)=-107",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots."
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "\\text{Disagree}",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "\\text{No},\\quad f(2)=-1",
        "\\text{Yes},\\quad f(2)=0",
        "\\text{No},\\quad f(2)=0",
        "\\text{Yes},\\quad f(2)=1"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{Agree},\\quad N_{\\rm real}=3",
        "\\text{Disagree},\\quad N_{\\rm real}=1",
        "\\text{Agree},\\quad N_{\\rm real}=1",
        "\\text{Disagree},\\quad N_{\\rm real}=2"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b10",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E36",
     "source": "卷一練習 [HKDSE 2014 Paper 1 Q7]",
     "stem": {
      "zh": "設 $f(x)=kx^3+7x^2-34x+2k$，$k$ 為常數。$f(x)$ 除以 $x+3$ 的餘式是 $65$。",
      "en": "Let $f(x) = kx^3 + 7x^2 - 34x + 2k$, where $k$ is a constant. When $f(x)$ is divided by $x + 3$, the remainder is $65$."
     },
     "review": null,
     "marks": 5,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "判斷 $x + 4$ 是不是該多項式的因式，並解釋。",
       "en": "Is $x + 4 a$ factor of $f(x)$? Explain your answer.",
       "text": "Is $x + 4 a$ factor of $f(x)$? Explain your answer.",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "有人聲稱該多項式等於零的方程所有根都是有理數。你是否同意？解釋答案。",
       "en": "Someone claims that all the roots of the equation $f(x) = 0$ are rational numbers. Do you agree? Explain your answer.",
       "text": "Someone claims that all the roots of the equation $f(x) = 0$ are rational numbers. Do you agree? Explain your answer.",
       "marks": 2
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "100-25k=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "k=4",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
       },
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "x+4=0\\quad\\Rightarrow\\quad x=-4",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(-4)=0",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
       },
       {
        "title": {
         "zh": "用餘式是否為零作結論",
         "en": "Conclude from a zero or nonzero remainder"
        },
        "math": "\\text{Yes},\\quad f(-4)=0",
        "zh": "一次式是因式，當且僅當它的零點令多項式的值為零。算出不等於零的值便可否定，不必再做長除法。",
        "en": "A linear expression is a factor exactly when its zero makes the polynomial zero. A nonzero value disproves divisibility without long division.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "f(x)=(x-2)(x+4)(4x-1)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x-2=0\\quad\\Rightarrow\\quad x=2",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x+4=0\\quad\\Rightarrow\\quad x=-4",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "4x-1=0\\quad\\Rightarrow\\quad x=\\frac{1}{4}",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "\\text{Agree}",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "\\text{No},\\quad f(-4)=-1",
        "\\text{Yes},\\quad f(-4)=0",
        "\\text{No},\\quad f(-4)=0",
        "\\text{Yes},\\quad f(-4)=1"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{Disagree},\\quad N_{\\rm real}=5",
        "\\text{Agree},\\quad N_{\\rm real}=3",
        "\\text{Disagree},\\quad N_{\\rm real}=3",
        "\\text{Agree},\\quad N_{\\rm real}=4"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b11",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E37",
     "source": "卷一練習 [HKDSE 2018 Paper 1 Q12, HKDSE 2015 Paper 1 Q11]",
     "stem": {
      "zh": "設 $f(x)=4x^3+bx^2+cx+15$，$b,c$ 為常數。除以 $x-2$ 的餘式是 $-27$，且 $x-3$ 是 $f(x)$ 的因式。",
      "en": "Let $f(x) = 4x^3 + bx^2 + cx + 15$, where $b$ and $c$ are constants. When $f(x)$ is divided by $x - 2$, the remainder is $-27$. It is given that $x - 3$ is a factor of $f(x)$."
     },
     "review": null,
     "marks": 6,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $b,c$。",
       "en": "Find $b$ and $c$.",
       "text": "Find $b$ and $c$.",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "有人聲稱該多項式等於零的方程所有根都是整數。你是否同意？解釋答案。",
       "en": "Someone claims that all the roots of the equation $f(x) = 0$ are integers. Do you agree? Explain your answer.",
       "text": "Someone claims that all the roots of the equation $f(x) = 0$ are integers. Do you agree? Explain your answer.",
       "marks": 3
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "4b+2c+74=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "9b+3c+123=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "b=-4,\\quad c=-29",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先抽出已知一次因式",
         "en": "First remove the known linear factor"
        },
        "math": "(x-3)(4x^{2}+8x-5)=0",
        "zh": "由已知因式先作除法，再把剩餘二次因式進一步分解。",
        "en": "Use the known factor first, then factor the remaining quadratic.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "f(x)=(x-3)(2x-1)(2x+5)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x-3=0\\quad\\Rightarrow\\quad x=3",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "2x-1=0\\quad\\Rightarrow\\quad x=\\frac{1}{2}",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "2x+5=0\\quad\\Rightarrow\\quad x=-\\frac{5}{2}",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "\\text{Disagree}",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "b=-2,\\quad c=-29",
        "b=-4,\\quad c=-29",
        "b=-3,\\quad c=-29",
        "b=-5,\\quad c=-29"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{Agree},\\quad N_{\\rm real}=5",
        "\\text{Disagree},\\quad N_{\\rm real}=3",
        "\\text{Agree},\\quad N_{\\rm real}=3",
        "\\text{Disagree},\\quad N_{\\rm real}=4"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b12",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E38",
     "source": "卷一練習 [HKDSE 2018 Paper 1 Q12, HKDSE 2015 Paper 1 Q11]",
     "stem": {
      "zh": "設 $f(x)=(x+3)^2(x+a)+b$，$a,b$ 為常數。除以 $x$ 的餘式是 $-20$，且 $f(x)$ 可被 $x+4$ 整除。",
      "en": "Let $f(x) = (x + 3)^2(x + a) + b$, where $a$ and $b$ are constants. When $f(x)$ is divided by $x$, the remainder is $-20$. It is given that $f(x)$ is divisible by $x + 4$."
     },
     "review": null,
     "marks": 6,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $a,b$。",
       "en": "Find $a$ and $b$.",
       "text": "Find $a$ and $b$.",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "有人聲稱該多項式等於零的方程所有根都是有理數。你是否同意？解釋答案。",
       "en": "Someone claims that all the roots of the equation $f(x) = 0$ are rational numbers. Do you agree? Explain your answer.",
       "text": "Someone claims that all the roots of the equation $f(x) = 0$ are rational numbers. Do you agree? Explain your answer.",
       "marks": 3
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "9a+b+20=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "a+b-4=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "a=-3,\\quad b=7",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把原式展開",
         "en": "First expand the original expression"
        },
        "math": "x^{3}+3x^{2}-9x-20=0",
        "zh": "先把平方括號及乘積完整展開，再合併同類項，方便識別已知因式。",
        "en": "Expand the squared bracket and product before combining like terms.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "f(x)=(x+4)(x^{2}-x-5)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x+4=0\\quad\\Rightarrow\\quad x=-4",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "x^{2}-x-5=0\n\\Delta=(-1)^2-4(1)(-5)=21",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots."
       },
       {
        "title": {
         "zh": "列出二次因式的根",
         "en": "State the quadratic roots"
        },
        "math": "x=\\frac{1}{2}+\\frac{\\sqrt{21}}{2}\\ \\text{or}\\ x=\\frac{1}{2}-\\frac{\\sqrt{21}}{2}",
        "zh": "分別保留求根公式的兩支，再按是否有理或整數分類；不要因為用了根號便直接當作無理數。",
        "en": "Keep both branches, then classify them as rational or integer where applicable. A radical symbol alone does not imply irrationality."
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "\\text{Disagree}",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "a=-1,\\quad b=7",
        "a=-3,\\quad b=7",
        "a=-2,\\quad b=7",
        "a=-4,\\quad b=7"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{Agree},\\quad N_{\\rm real}=5",
        "\\text{Disagree},\\quad N_{\\rm real}=3",
        "\\text{Agree},\\quad N_{\\rm real}=3",
        "\\text{Disagree},\\quad N_{\\rm real}=4"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b13",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E39",
     "source": "卷一練習 [HKDSE 2018 Paper 1 Q12, HKDSE 2015 Paper 1 Q11]",
     "stem": {
      "zh": "設 $f(x)=2(x-4)(x+3)^2+ax+b$，$a,b$ 為常數。除以 $x+2$ 的餘式是 $2a-50$，且 $x-2$ 是因式。",
      "en": "Let $f(x) = 2(x - 4)(x + 3)^2 + ax + b$, where $a$ and $b$ are constants. When $f(x)$ is divided by $x + 2$, the remainder is $2a - 50$. It is given that $x - 2$ is a factor of $f(x)$."
     },
     "review": null,
     "marks": 7,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $a,b$。",
       "en": "Find $a$ and $b$.",
       "text": "Find $a$ and $b$.",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "有人聲稱該多項式等於零的方程至少有一個無理根。你是否同意？解釋答案。",
       "en": "Someone claims that the equation $f(x) = 0$ has at least one irrational root. Do you agree? Explain your answer.",
       "text": "Someone claims that the equation $f(x) = 0$ has at least one irrational root. Do you agree? Explain your answer.",
       "marks": 4
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-4a+b+38=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "2a+b-100=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "a=23,\\quad b=54",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "f(x)=(x-2)(2x^{2}+8x+9)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x-2=0\\quad\\Rightarrow\\quad x=2",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "2x^{2}+8x+9=0\n\\Delta=(8)^2-4(2)(9)=-8",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "非實根不屬於無理根",
         "en": "Nonreal roots are not irrational roots"
        },
        "math": "\\Delta<0\\quad\\Rightarrow\\quad\\text{no real roots}",
        "zh": "無理數必須是實數。這個二次因式沒有實根，所以不能把它的兩個根當作無理根。",
        "en": "Irrational numbers must be real. This quadratic has no real roots, so its two roots cannot be called irrational.",
        "marking": "(1M)",
        "think": {
         "prompt": {
          "zh": "判別式為負時，二次因式有兩個無理根嗎？",
          "en": "Does a negative discriminant give two irrational roots?"
         },
         "options": [
          {
           "zh": "沒有實根，不能叫作無理根",
           "en": "No real roots; they are not irrational roots",
           "hint": {
            "zh": "無理數屬於實數。負判別式給出非實根。",
            "en": "Irrational numbers are real. A negative discriminant gives nonreal roots."
           }
          },
          {
           "zh": "有，因為根號內是負數",
           "en": "Yes, because the radicand is negative",
           "hint": {
            "zh": "無理數屬於實數。負判別式給出非實根。",
            "en": "Irrational numbers are real. A negative discriminant gives nonreal roots."
           }
          }
         ],
         "answer": 0,
         "explanation": {
          "zh": "無理數屬於實數。負判別式給出非實根。",
          "en": "Irrational numbers are real. A negative discriminant gives nonreal roots."
         }
        }
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "\\text{Disagree}",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "a=25,\\quad b=54",
        "a=23,\\quad b=54",
        "a=24,\\quad b=54",
        "a=22,\\quad b=54"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{Agree},\\quad N_{\\rm real}=3",
        "\\text{Disagree},\\quad N_{\\rm real}=1",
        "\\text{Agree},\\quad N_{\\rm real}=1",
        "\\text{Disagree},\\quad N_{\\rm real}=2"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b14",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 3,
     "code": "LV3-E01",
     "source": "卷一練習 [Modified from HKDSE 2016 Paper 1 Q14]",
     "stem": {
      "zh": "設 $g(x)=10x^4+x^3+ax^2+bx+c$，$a,b,c$ 為常數。除以 $x$ 的餘式是 $-6$。已知 $g(x)\\equiv(px^2+qx+1)(2x^2-x+r)$，$p,q,r$ 為常數。",
      "en": "Let $g(x) = 10x^4 + x^3 + ax^2 + bx + c$, where $a, b$ and $c$ are constants. When $g(x)$ is divided by $x$, the remainder is $-6$. It is given that $g(x) \\equiv (px^2 + qx + 1)(2x^2 - x + r)$, where $p, q$ and $r$ are constants."
     },
     "review": null,
     "marks": 10,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $p,q,r$。",
       "en": "Find $p, q$ and $r$.",
       "text": "Find $p, q$ and $r$.",
       "marks": 5
      },
      {
       "label": "(b)",
       "zh": "方程有多少個實根？解釋答案。",
       "en": "How many real roots does the equation $g(x) = 0$ have? Explain your answer.",
       "text": "How many real roots does the equation $g(x) = 0$ have? Explain your answer.",
       "marks": 5
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先使用已知餘式條件",
         "en": "Use the given remainder condition"
        },
        "math": "g(0)=c=-6",
        "zh": "把一次除式的零點代入。兩個餘式相等，代表兩個函數值相等，可先消去偶次項。",
        "en": "Substitute the zeros of the linear divisors. Equal remainders mean equal function values; even-power terms cancel in their difference.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "比較最高次項",
         "en": "Compare leading coefficients"
        },
        "math": "p=5",
        "zh": "乘積的最高次項必須與原多項式相同，據此求第一個常數。",
        "en": "Match the leading coefficient of the product to find the first constant.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "比較三次項及其餘所需係數",
         "en": "Compare cubic and other needed coefficients"
        },
        "math": "2q-p=1",
        "zh": "先列出各個係數來源，再配合已知的常數項或一次項求其餘值。",
        "en": "List the contributions to each coefficient, then use the known constant or linear coefficient.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "代入求第二個常數",
         "en": "Substitute for the second constant"
        },
        "math": "q=3",
        "zh": "把已知值代入係數關係，逐步求出下一個常數。",
        "en": "Substitute the known value into the coefficient relation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "完成全部所求常數",
         "en": "State every requested constant"
        },
        "math": "p=5,\\quad q=3,\\quad r=-6",
        "zh": "最後用剩餘的係數條件求最後一值，並把整組代回恆等式驗算。",
        "en": "Use the remaining coefficient condition and verify the complete identity.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "g(x)=(x-2)(2x+3)(5x^{2}+3x+1)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant."
       },
       {
        "title": {
         "zh": "分別求兩個二次因式的判別式",
         "en": "Find each quadratic discriminant"
        },
        "math": "5x^{2}+3x+1=0\n\\Delta=(3)^2-4(5)(1)=-11",
        "zh": "對原來兩個二次因式分別計算，不能只看其中一個便決定整條方程的實根數目。",
        "en": "Calculate both original quadratic discriminants before counting the real roots of their product.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "分別求兩個二次因式的判別式",
         "en": "Find each quadratic discriminant"
        },
        "math": "2x^{2}-x-6=0\n\\Delta=(-1)^2-4(2)(-6)=49",
        "zh": "對原來兩個二次因式分別計算，不能只看其中一個便決定整條方程的實根數目。",
        "en": "Calculate both original quadratic discriminants before counting the real roots of their product.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x-2=0\\quad\\Rightarrow\\quad x=2",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "2x+3=0\\quad\\Rightarrow\\quad x=-\\frac{3}{2}",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "5x^{2}+3x+1=0\n\\Delta=(3)^2-4(5)(1)=-11",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots."
       },
       {
        "title": {
         "zh": "合計兩個二次因式提供的實根",
         "en": "Combine the real roots from both quadratic factors"
        },
        "math": "0+2=2",
        "zh": "一個二次因式的判別式為負，沒有實根；另一個為正，有兩個相異實根。乘積為零時把兩者的實根集合合併。",
        "en": "One quadratic has negative discriminant and no real roots; the other has positive discriminant and two distinct real roots. Combine their real-root sets.",
        "marking": "(1M + 1A)"
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "2",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "p=7,\\quad q=3,\\quad r=-6",
        "p=5,\\quad q=3,\\quad r=-6",
        "p=6,\\quad q=3,\\quad r=-6",
        "p=4,\\quad q=3,\\quad r=-6"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "4",
        "2",
        "3",
        "1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b15",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 3,
     "code": "LV3-E02",
     "source": "卷一練習 [HKDSE 2016 Paper 1 Q14]",
     "stem": {
      "zh": "設 $h(x)=6x^4-11x^3+ax^2+bx+c$，$a,b,c$ 為常數。除以 $x+1$ 及 $x-1$ 的兩個餘式相等。已知 $h(x)\\equiv(kx^2-x-4)(3x^2+mx+n)$，$k,m,n$ 為常數。",
      "en": "Let $h(x) = 6x^4 - 11x^3 + ax^2 + bx + c$, where $a, b$ and $c$ are constants. When $h(x)$ is divided by $x + 1$ and when $h(x)$ is divided by $x - 1$, the two remainders are equal. It is given that $h(x) \\equiv (kx^2 - x - 4)(3x^2 + mx + n)$, where $k, m$ and $n$ are constants."
     },
     "review": null,
     "marks": 10,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $k,m,n$。",
       "en": "Find $k, m$ and $n$.",
       "text": "Find $k, m$ and $n$.",
       "marks": 5
      },
      {
       "label": "(b)",
       "zh": "方程有多少個實根？解釋答案。",
       "en": "How many real roots does the equation $h(x) = 0$ have? Explain your answer.",
       "text": "How many real roots does the equation $h(x) = 0$ have? Explain your answer.",
       "marks": 5
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先使用已知餘式條件",
         "en": "Use the given remainder condition"
        },
        "math": "h(-1)=h(1)\\quad\\Rightarrow\\quad b=11",
        "zh": "把一次除式的零點代入。兩個餘式相等，代表兩個函數值相等，可先消去偶次項。",
        "en": "Substitute the zeros of the linear divisors. Equal remainders mean equal function values; even-power terms cancel in their difference.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "比較最高次項",
         "en": "Compare leading coefficients"
        },
        "math": "k=2",
        "zh": "乘積的最高次項必須與原多項式相同，據此求第一個常數。",
        "en": "Match the leading coefficient of the product to find the first constant.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "比較三次項及其餘所需係數",
         "en": "Compare cubic and other needed coefficients"
        },
        "math": "km-3=-11",
        "zh": "先列出各個係數來源，再配合已知的常數項或一次項求其餘值。",
        "en": "List the contributions to each coefficient, then use the known constant or linear coefficient.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "代入求第二個常數",
         "en": "Substitute for the second constant"
        },
        "math": "m=-4",
        "zh": "把已知值代入係數關係，逐步求出下一個常數。",
        "en": "Substitute the known value into the coefficient relation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "完成全部所求常數",
         "en": "State every requested constant"
        },
        "math": "k=2,\\quad m=-4,\\quad n=5",
        "zh": "最後用剩餘的係數條件求最後一值，並把整組代回恆等式驗算。",
        "en": "Use the remaining coefficient condition and verify the complete identity.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "h(x)=(2x^{2}-x-4)(3x^{2}-4x+5)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant."
       },
       {
        "title": {
         "zh": "分別求兩個二次因式的判別式",
         "en": "Find each quadratic discriminant"
        },
        "math": "2x^{2}-x-4=0\n\\Delta=(-1)^2-4(2)(-4)=33",
        "zh": "對原來兩個二次因式分別計算，不能只看其中一個便決定整條方程的實根數目。",
        "en": "Calculate both original quadratic discriminants before counting the real roots of their product.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "分別求兩個二次因式的判別式",
         "en": "Find each quadratic discriminant"
        },
        "math": "3x^{2}-4x+5=0\n\\Delta=(-4)^2-4(3)(5)=-44",
        "zh": "對原來兩個二次因式分別計算，不能只看其中一個便決定整條方程的實根數目。",
        "en": "Calculate both original quadratic discriminants before counting the real roots of their product.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "2x^{2}-x-4=0\n\\Delta=(-1)^2-4(2)(-4)=33",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots."
       },
       {
        "title": {
         "zh": "列出二次因式的根",
         "en": "State the quadratic roots"
        },
        "math": "x=\\frac{1}{4}+\\frac{\\sqrt{33}}{4}\\ \\text{or}\\ x=\\frac{1}{4}-\\frac{\\sqrt{33}}{4}",
        "zh": "分別保留求根公式的兩支，再按是否有理或整數分類；不要因為用了根號便直接當作無理數。",
        "en": "Keep both branches, then classify them as rational or integer where applicable. A radical symbol alone does not imply irrationality."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "3x^{2}-4x+5=0\n\\Delta=(-4)^2-4(3)(5)=-44",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots."
       },
       {
        "title": {
         "zh": "合計兩個二次因式提供的實根",
         "en": "Combine the real roots from both quadratic factors"
        },
        "math": "2+0=2",
        "zh": "一個二次因式的判別式為負，沒有實根；另一個為正，有兩個相異實根。乘積為零時把兩者的實根集合合併。",
        "en": "One quadratic has negative discriminant and no real roots; the other has positive discriminant and two distinct real roots. Combine their real-root sets.",
        "marking": "(1M + 1A)"
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "2",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "k=4,\\quad m=-4,\\quad n=5",
        "k=2,\\quad m=-4,\\quad n=5",
        "k=3,\\quad m=-4,\\quad n=5",
        "k=1,\\quad m=-4,\\quad n=5"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "4",
        "2",
        "3",
        "1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b16",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 3,
     "code": "LV3-E03",
     "source": "卷一練習 [HKDSE Practice Paper 1 Q10]",
     "stem": {
      "zh": "多項式 $f(x)$ 除以 $x+1$ 的商為 $4x^2-20x+29$，且 $f(-1)=-20$。",
      "en": "Let $f(x)$ be a polynomial. When $f(x)$ is divided by $x + 1$, the quotient is $4x^2 - 20x + 29$. It is given that $f(-1) = -20$."
     },
     "review": null,
     "marks": 6,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $f(3)$。",
       "en": "Find $f(3)$.",
       "text": "Find $f(3)$.",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "完全分解 $f(x)$。",
       "en": "Factorize $f(x)$.",
       "text": "Factorize $f(x)$.",
       "marks": 3
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先從函數值讀出餘式",
         "en": "Read the remainder from the given function value"
        },
        "math": "R=f(-1)=-20",
        "zh": "除式是一次式，所以餘式是常數。題目給出的函數值正是在除式零點的值。",
        "en": "A linear divisor has a constant remainder. The given function value is evaluated at its zero.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "用除法恆等式還原被除式",
         "en": "Reconstruct the dividend using the division identity"
        },
        "math": "f(x)=(x+1)(4x^{2}-20x+29)+(-20)",
        "zh": "被除式等於除式乘商再加餘式；不要把餘式也乘進除式，並先確認餘式次數較低。",
        "en": "Dividend equals divisor times quotient plus remainder. Do not multiply the remainder by the divisor, and check the degree restriction.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "展開並整理",
         "en": "Expand and collect"
        },
        "math": "f(x)=4x^{3}-16x^{2}+9x+9",
        "zh": "分配每個乘積後再合併同類項；可用求值法或重新相除，核對是否得到原來的商與餘式。",
        "en": "Distribute products, then combine like terms. Check by evaluation or division to recover the given quotient and remainder."
       },
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "x-3=0\\quad\\Rightarrow\\quad x=3",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(3)=0",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "用上一部分的零值抽出因式",
         "en": "Use the zero value from part (a)"
        },
        "math": "f(x)=(x-3)(4x^{2}-4x-3)",
        "zh": "函數值為零表示對應一次式是因式，再相除求剩餘二次部分。",
        "en": "A zero function value gives a linear factor; divide to obtain the remaining quadratic.",
        "marking": "(1M + 1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "f(x)=(x-3)(2x-3)(2x+1)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
        "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
       "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "2",
        "0",
        "1",
        "-1"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "f(x)=4 x^{3} - 16 x^{2} + 9 x + 11",
        "f(x)=(x - 3) (2 x - 3) (2 x + 1)",
        "f(x)=4 x^{3} - 16 x^{2} + 9 x + 10",
        "f(x)=4 x^{3} - 16 x^{2} + 9 x + 8"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b17",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 3,
     "code": "LV3-E04",
     "source": "卷一練習 [HKDSE Practice Paper 1 Q10]",
     "stem": {
      "zh": "多項式 $f(x)$ 除以 $2x-1$ 的商為 $x^2+5x-9$，且 $f(1/2)=-39$。",
      "en": "Let $f(x)$ be a polynomial. When $f(x)$ is divided by $2x - 1$, the quotient is $x^2 + 5x - 9$. It is given that $f\\left(\\frac{1}{2}\\right)$ $= -39$."
     },
     "review": null,
     "marks": 6,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $f(-1)$。",
       "en": "Find $f(-1)$.",
       "text": "Find $f(-1)$.",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "完全分解 $f(x)$。",
       "en": "Factorize $f(x)$.",
       "text": "Factorize $f(x)$.",
       "marks": 3
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先從函數值讀出餘式",
         "en": "Read the remainder from the given function value"
        },
        "math": "R=f(\\frac{1}{2})=-39",
        "zh": "除式是一次式，所以餘式是常數。題目給出的函數值正是在除式零點的值。",
        "en": "A linear divisor has a constant remainder. The given function value is evaluated at its zero.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "用除法恆等式還原被除式",
         "en": "Reconstruct the dividend using the division identity"
        },
        "math": "f(x)=(2x-1)(x^{2}+5x-9)+(-39)",
        "zh": "被除式等於除式乘商再加餘式；不要把餘式也乘進除式，並先確認餘式次數較低。",
        "en": "Dividend equals divisor times quotient plus remainder. Do not multiply the remainder by the divisor, and check the degree restriction.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "展開並整理",
         "en": "Expand and collect"
        },
        "math": "f(x)=2x^{3}+9x^{2}-23x-30",
        "zh": "分配每個乘積後再合併同類項；可用求值法或重新相除，核對是否得到原來的商與餘式。",
        "en": "Distribute products, then combine like terms. Check by evaluation or division to recover the given quotient and remainder."
       },
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "x+1=0\\quad\\Rightarrow\\quad x=-1",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(-1)=0",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "用上一部分的零值抽出因式",
         "en": "Use the zero value from part (a)"
        },
        "math": "f(x)=(x+1)(2x^{2}+7x-30)",
        "zh": "函數值為零表示對應一次式是因式，再相除求剩餘二次部分。",
        "en": "A zero function value gives a linear factor; divide to obtain the remaining quadratic.",
        "marking": "(1M + 1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "f(x)=(x+1)(x+6)(2x-5)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
        "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
       "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "2",
        "0",
        "1",
        "-1"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "f(x)=2 x^{3} + 9 x^{2} - 23 x - 28",
        "f(x)=(x + 1) (x + 6) (2 x - 5)",
        "f(x)=2 x^{3} + 9 x^{2} - 23 x - 29",
        "f(x)=2 x^{3} + 9 x^{2} - 23 x - 31"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b18",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 3,
     "code": "LV3-E05",
     "source": "卷一練習 [Modified from HKDSE 2021 Paper 1 Q12]",
     "stem": {
      "zh": "多項式 $p(x)$ 可被 $x-4$ 整除。除以 $x^2+x+1$ 時，商為 $4x-13$、餘式為 $5kx+k$，$k$ 為常數。",
      "en": "The polynomial $p(x)$ is divisible by $x - 4$. When $p(x)$ is divided by $x^2 + x + 1$, the quotient and the remainder are $4x - 13$ and $5kx + k$ respectively, where $k$ is a constant."
     },
     "review": null,
     "marks": 6,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $k$。",
       "en": "Find $k$.",
       "text": "Find $k$.",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "有人聲稱該多項式等於零的方程只有一個實根。你是否同意？解釋答案。",
       "en": "Someone claims that the equation $p(x) = 0$ has only $1$ real root. Do you agree? Explain your answer.",
       "text": "Someone claims that the equation $p(x) = 0$ has only $1$ real root. Do you agree? Explain your answer.",
       "marks": 3
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先用商及餘式重建多項式",
         "en": "Reconstruct from quotient and remainder"
        },
        "math": "p(x)=(x^{2}+x+1)(4x-13)+(5k x+k)",
        "zh": "先寫出被除式等於除式乘商加餘式，這一步不能省去含參數的餘式。",
        "en": "Write dividend equals divisor times quotient plus remainder, retaining the parameter-dependent remainder.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "21k+63=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "k=-3",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "p(x)=(x-4)(4x^{2}+7x+4)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x-4=0\\quad\\Rightarrow\\quad x=4",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "4x^{2}+7x+4=0\n\\Delta=(7)^2-4(4)(4)=-15",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "\\text{Agree}",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "k=-1",
        "k=-3",
        "k=-2",
        "k=-4"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{Disagree},\\quad N_{\\rm real}=3",
        "\\text{Agree},\\quad N_{\\rm real}=1",
        "\\text{Disagree},\\quad N_{\\rm real}=1",
        "\\text{Agree},\\quad N_{\\rm real}=2"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b19",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 3,
     "code": "LV3-E06",
     "source": "卷一練習 [HKDSE 2021 Paper 1 Q12]",
     "stem": {
      "zh": "多項式 $p(x)$ 可被 $x-3$ 整除。除以 $x^2+x-2$ 時，商為 $4x^2-41$、餘式為 $kx-k+30$，$k$ 為常數。",
      "en": "The polynomial $p(x)$ is divisible by $x - 3$. When $p(x)$ is divided by $x^2 + x - 2$, the quotient and the remainder are $4x^2 - 41$ and $kx - k + 30$ respectively, where $k$ is a constant."
     },
     "review": null,
     "marks": 7,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $k$。",
       "en": "Find $k$.",
       "text": "Find $k$.",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "證明 $x + 2$ 是不是該多項式的因式，並解釋。",
       "en": "Prove that $x + 2$ is a factor of $p(x)$.",
       "text": "Prove that $x + 2$ is a factor of $p(x)$.",
       "marks": 1
      },
      {
       "label": "(c)",
       "zh": "有人聲稱該多項式等於零的方程所有根都是有理數。你是否同意？解釋答案。",
       "en": "Someone claims that all the roots of the equation $p(x) = 0$ are rational numbers. Do you agree? Explain your answer.",
       "text": "Someone claims that all the roots of the equation $p(x) = 0$ are rational numbers. Do you agree? Explain your answer.",
       "marks": 3
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先用商及餘式重建多項式",
         "en": "Reconstruct from quotient and remainder"
        },
        "math": "p(x)=(x^{2}+x-2)(4x^{2}-41)+(k x-k+30)",
        "zh": "先寫出被除式等於除式乘商加餘式，這一步不能省去含參數的餘式。",
        "en": "Write dividend equals divisor times quotient plus remainder, retaining the parameter-dependent remainder.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "2k-20=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "k=10",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "x+2=0\\quad\\Rightarrow\\quad x=-2",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=p(-2)=0",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "用餘式是否為零作結論",
         "en": "Conclude from a zero or nonzero remainder"
        },
        "math": "\\text{Yes},\\quad p(-2)=0",
        "zh": "一次式是因式，當且僅當它的零點令多項式的值為零。算出不等於零的值便可否定，不必再做長除法。",
        "en": "A linear expression is a factor exactly when its zero makes the polynomial zero. A nonzero value disproves divisibility without long division."
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "p(x)=(x-3)(x+2)(4x^{2}+8x-17)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x-3=0\\quad\\Rightarrow\\quad x=3",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x+2=0\\quad\\Rightarrow\\quad x=-2",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "4x^{2}+8x-17=0\n\\Delta=(8)^2-4(4)(-17)=336",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots."
       },
       {
        "title": {
         "zh": "列出二次因式的根",
         "en": "State the quadratic roots"
        },
        "math": "x=-1+\\frac{\\sqrt{21}}{2}\\ \\text{or}\\ x=-\\frac{\\sqrt{21}}{2}-1",
        "zh": "分別保留求根公式的兩支，再按是否有理或整數分類；不要因為用了根號便直接當作無理數。",
        "en": "Keep both branches, then classify them as rational or integer where applicable. A radical symbol alone does not imply irrationality.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "\\text{Disagree}",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "k=12",
        "k=10",
        "k=11",
        "k=9"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{No},\\quad p(-2)=-1",
        "\\text{Yes},\\quad p(-2)=0",
        "\\text{No},\\quad p(-2)=0",
        "\\text{Yes},\\quad p(-2)=1"
       ],
       "answer": "B"
      },
      {
       "part": "(c)",
       "options": [
        "\\text{Agree},\\quad N_{\\rm real}=6",
        "\\text{Disagree},\\quad N_{\\rm real}=4",
        "\\text{Agree},\\quad N_{\\rm real}=4",
        "\\text{Disagree},\\quad N_{\\rm real}=5"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b20",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 3,
     "code": "LV3-E07",
     "source": "卷一練習 [HKDSE 2022 Paper 1 Q14]",
     "stem": {
      "zh": "設 $p(x)=2x^3+3x^2+ax+b$，$a,b$ 為常數。除以 $x^2-2x+2$ 的餘式為 $18-2x$。",
      "en": "Let $p(x) = 2x^3 + 3x^2 + ax + b$, where $a$ and $b$ are constants. When $p(x)$ is divided by $x^2 - 2x + 2$, the remainder is $18 - 2x$."
     },
     "review": null,
     "marks": 8,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $a,b$。",
       "en": "Find $a$ and $b$.",
       "text": "Find $a$ and $b$.",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "判斷 $x + 4$ 是不是該多項式的因式，並解釋。",
       "en": "Is $x + 4 a$ factor of $p(x)$? Explain your answer.",
       "text": "Is $x + 4 a$ factor of $p(x)$? Explain your answer.",
       "marks": 2
      },
      {
       "label": "(c)",
       "zh": "有人聲稱該多項式等於零的方程有兩個無理根。你是否同意？解釋答案。",
       "en": "Someone claims that the equation $p(x) = 0$ has two irrational roots. Do you agree? Explain your answer.",
       "text": "Someone claims that the equation $p(x) = 0$ has two irrational roots. Do you agree? Explain your answer.",
       "marks": 3
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "寫出帶餘式的除法恆等式",
         "en": "Write the division identity with its remainder"
        },
        "math": "a x+b+2x^{3}+3x^{2}=(x^{2}-2x+2)(2x+7)+(18-2x)",
        "zh": "原式等於除式乘商再加指定餘式；把兩邊展開後比較同次項係數。",
        "en": "The original polynomial equals divisor times quotient plus the stated remainder. Expand and compare like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "a+12=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "b-32=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "a=-12,\\quad b=32",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "x+4=0\\quad\\Rightarrow\\quad x=-4",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=p(-4)=0",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "用餘式是否為零作結論",
         "en": "Conclude from a zero or nonzero remainder"
        },
        "math": "\\text{Yes},\\quad p(-4)=0",
        "zh": "一次式是因式，當且僅當它的零點令多項式的值為零。算出不等於零的值便可否定，不必再做長除法。",
        "en": "A linear expression is a factor exactly when its zero makes the polynomial zero. A nonzero value disproves divisibility without long division.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "p(x)=(x+4)(2x^{2}-5x+8)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x+4=0\\quad\\Rightarrow\\quad x=-4",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "2x^{2}-5x+8=0\n\\Delta=(-5)^2-4(2)(8)=-39",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "\\text{Disagree}",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "a=-10,\\quad b=32",
        "a=-12,\\quad b=32",
        "a=-11,\\quad b=32",
        "a=-13,\\quad b=32"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{No},\\quad p(-4)=-1",
        "\\text{Yes},\\quad p(-4)=0",
        "\\text{No},\\quad p(-4)=0",
        "\\text{Yes},\\quad p(-4)=1"
       ],
       "answer": "B"
      },
      {
       "part": "(c)",
       "options": [
        "\\text{Agree},\\quad N_{\\rm real}=3",
        "\\text{Disagree},\\quad N_{\\rm real}=1",
        "\\text{Agree},\\quad N_{\\rm real}=1",
        "\\text{Disagree},\\quad N_{\\rm real}=2"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b21",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 3,
     "code": "LV3-E08",
     "source": "卷一練習 [HKDSE 2022 Paper 1 Q14]",
     "stem": {
      "zh": "設 $f(x)=px^3-17x^2-27x+q$，$p,q$ 為常數。除以 $2x^2+5x-2$ 的餘式為 $x+28$。",
      "en": "Let $f(x) = px^3 - 17x^2 - 27x + q$, where $p$ and $q$ are constants. When $f(x)$ is divided by $2x^2 + 5x - 2$, the remainder is $x + 28$."
     },
     "review": null,
     "marks": 8,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $p,q$。",
       "en": "Find $p$ and $q$.",
       "text": "Find $p$ and $q$.",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "判斷 $x + 5$ 是不是該多項式的因式，並解釋。",
       "en": "Is $x + 5 a$ factor of $f(x)$? Explain your answer.",
       "text": "Is $x + 5 a$ factor of $f(x)$? Explain your answer.",
       "marks": 2
      },
      {
       "label": "(c)",
       "zh": "有人聲稱該多項式等於零的方程有兩個無理根。你是否同意？解釋答案。",
       "en": "Someone claims that the equation $f(x) = 0$ has two irrational roots. Do you agree? Explain your answer.",
       "text": "Someone claims that the equation $f(x) = 0$ has two irrational roots. Do you agree? Explain your answer.",
       "marks": 3
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "寫出帶餘式的除法恆等式",
         "en": "Write the division identity with its remainder"
        },
        "math": "p x^{3}+q-17x^{2}-27x=(2x^{2}+5x-2)(\\frac{p x}{2}-\\frac{5p}{4}\n-\\frac{17}{2})+(x+28)",
        "zh": "原式等於除式乘商再加指定餘式；把兩邊展開後比較同次項係數。",
        "en": "The original polynomial equals divisor times quotient plus the stated remainder. Expand and compare like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "\\frac{29p}{4}+\\frac{29}{2}=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-\\frac{5p}{2}+q-45=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "p=-2,\\quad q=40",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先令除式等於零",
         "en": "Find the zero of the divisor"
        },
        "math": "x+5=0\\quad\\Rightarrow\\quad x=-5",
        "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
        "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
       },
       {
        "title": {
         "zh": "以對應的函數值求餘式",
         "en": "Evaluate the polynomial for the remainder"
        },
        "math": "R=f(-5)=0",
        "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
        "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "用餘式是否為零作結論",
         "en": "Conclude from a zero or nonzero remainder"
        },
        "math": "\\text{Yes},\\quad f(-5)=0",
        "zh": "一次式是因式，當且僅當它的零點令多項式的值為零。算出不等於零的值便可否定，不必再做長除法。",
        "en": "A linear expression is a factor exactly when its zero makes the polynomial zero. A nonzero value disproves divisibility without long division.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "f(x)=-(x+5)(2x^{2}+7x-8)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x+5=0\\quad\\Rightarrow\\quad x=-5",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "2x^{2}+7x-8=0\n\\Delta=(7)^2-4(2)(-8)=113",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots."
       },
       {
        "title": {
         "zh": "列出二次因式的根",
         "en": "State the quadratic roots"
        },
        "math": "x=-\\frac{7}{4}+\\frac{\\sqrt{113}}{4}\\ \\text{or}\\ x=-\\frac{\\sqrt{113}}{4}-\\frac{7}{4}",
        "zh": "分別保留求根公式的兩支，再按是否有理或整數分類；不要因為用了根號便直接當作無理數。",
        "en": "Keep both branches, then classify them as rational or integer where applicable. A radical symbol alone does not imply irrationality.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "\\text{Agree}",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "p=0,\\quad q=40",
        "p=-2,\\quad q=40",
        "p=-1,\\quad q=40",
        "p=-3,\\quad q=40"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{No},\\quad f(-5)=-1",
        "\\text{Yes},\\quad f(-5)=0",
        "\\text{No},\\quad f(-5)=0",
        "\\text{Yes},\\quad f(-5)=1"
       ],
       "answer": "B"
      },
      {
       "part": "(c)",
       "options": [
        "\\text{Disagree},\\quad N_{\\rm real}=5",
        "\\text{Agree},\\quad N_{\\rm real}=3",
        "\\text{Disagree},\\quad N_{\\rm real}=3",
        "\\text{Agree},\\quad N_{\\rm real}=4"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b22",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 3,
     "code": "LV3-E09",
     "source": "卷一練習 [Modified from HKDSE 2023 Paper 1 Q13]",
     "stem": {
      "zh": "定義 $g(x)=4x^3-7x-1$。設 $h(x)=px^4-16x^3-7x^2+qx+r$，$p,q,r$ 為常數。$h(x)$ 除以 $g(x)$ 的商及餘式均為 $ax+b$，$a,b$ 為常數。",
      "en": "Define $g(x) = 4x^3 - 7x - 1$ . Let $h(x) = px^4 - 16x^3 - 7x^2 + qx + r$, where $p, q$ and $r$ are constants. When $h(x)$ is divided by $g(x)$, the quotient and the remainder are both equal to $ax + b$, where $a$ and $b$ are constants."
     },
     "review": null,
     "marks": 7,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求 $a,b$。",
       "en": "Find $a$ and $b$.",
       "text": "Find $a$ and $b$.",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "有人聲稱該多項式等於零的方程所有根都是有理數。你是否同意？解釋答案。",
       "en": "Someone claims that all the roots of the equation $h(x) = 0$ are rational numbers. Do you agree? Explain your answer.",
       "text": "Someone claims that all the roots of the equation $h(x) = 0$ are rational numbers. Do you agree? Explain your answer.",
       "marks": 4
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把相同的商和餘式合併",
         "en": "Combine the equal quotient and remainder"
        },
        "math": "h(x)=g(x)Q(x)+Q(x)=(g(x)+1)Q(x)",
        "zh": "四次式除以三次式的商是一次式；由商與餘式相等，可把兩項抽出共同的商。",
        "en": "A quartic divided by a cubic has a linear quotient. Since the remainder equals the quotient, factor it out.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-4a+p=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-4b-16=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "7a-7=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "7b+q=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "r=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "a=1,\\quad b=-4",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "h(x)=x(x-4)(4x^{2}-7)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x-4=0\\quad\\Rightarrow\\quad x=4",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x=0\\quad\\Rightarrow\\quad x=0",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "4x^{2}-7=0\n\\Delta=(0)^2-4(4)(-7)=112",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots."
       },
       {
        "title": {
         "zh": "列出二次因式的根",
         "en": "State the quadratic roots"
        },
        "math": "x=\\frac{\\sqrt{7}}{2}\\ \\text{or}\\ x=-\\frac{\\sqrt{7}}{2}",
        "zh": "分別保留求根公式的兩支，再按是否有理或整數分類；不要因為用了根號便直接當作無理數。",
        "en": "Keep both branches, then classify them as rational or integer where applicable. A radical symbol alone does not imply irrationality.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "\\text{Disagree}",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
        "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
       "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "a=3,\\quad b=-4",
        "a=1,\\quad b=-4",
        "a=2,\\quad b=-4",
        "a=0,\\quad b=-4"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{Agree},\\quad N_{\\rm real}=6",
        "\\text{Disagree},\\quad N_{\\rm real}=4",
        "\\text{Agree},\\quad N_{\\rm real}=4",
        "\\text{Disagree},\\quad N_{\\rm real}=5"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b23",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 3,
     "code": "LV3-E10",
     "source": "卷一練習 [HKDSE 2023 Paper 1 Q13]",
     "stem": {
      "zh": "定義 $g(x)=x^3-5x^2+3x-1$。設 $h(x)=5x^4-27x^3+ax^2+bx+c$，$a,b,c$ 為常數。$h(x)$ 除以 $g(x)$ 的商與餘式相等。",
      "en": "Define $g(x) = x^3 - 5x^2 + 3x - 1$. Let $h(x) = 5x^4 - 27x^3 + ax^2 + bx + c$, where $a, b$ and $c$ are constants. When $h(x)$ is divided by $g(x)$, the quotient and the remainder are equal."
     },
     "review": null,
     "marks": 7,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求上述除法的商。",
       "en": "Find the quotient when $h(x)$ is divided by $g(x)$.",
       "text": "Find the quotient when $h(x)$ is divided by $g(x)$.",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "方程有多少個有理根？解釋答案。",
       "en": "How many rational roots does the equation $h(x) = 0$ have? Explain your answer.",
       "text": "How many rational roots does the equation $h(x) = 0$ have? Explain your answer.",
       "marks": 4
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把相同的商和餘式合併",
         "en": "Combine the equal quotient and remainder"
        },
        "math": "h(x)=g(x)Q(x)+Q(x)=(g(x)+1)Q(x)",
        "zh": "四次式除以三次式的商是一次式；由商與餘式相等，可把兩項抽出共同的商。",
        "en": "A quartic divided by a cubic has a linear quotient. Since the remainder equals the quotient, factor it out.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "5-u=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "5u-v-27=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "a-3u+5v=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "b-3v=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "c=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "Q(x)=5x-2",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "h(x)=x(5x-2)(x^{2}-5x+3)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x=0\\quad\\Rightarrow\\quad x=0",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "5x-2=0\\quad\\Rightarrow\\quad x=\\frac{2}{5}",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "x^{2}-5x+3=0\n\\Delta=(-5)^2-4(1)(3)=13",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots."
       },
       {
        "title": {
         "zh": "列出二次因式的根",
         "en": "State the quadratic roots"
        },
        "math": "x=\\frac{\\sqrt{13}}{2}+\\frac{5}{2}\\ \\text{or}\\ x=\\frac{5}{2}-\\frac{\\sqrt{13}}{2}",
        "zh": "分別保留求根公式的兩支，再按是否有理或整數分類；不要因為用了根號便直接當作無理數。",
        "en": "Keep both branches, then classify them as rational or integer where applicable. A radical symbol alone does not imply irrationality.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "2",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
        "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先寫被除式等於除式乘商加餘式，再比較同次項係數。",
       "en": "Write dividend equals divisor times quotient plus remainder, then compare coefficients of like powers."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "Q(x)=5 x",
        "Q(x)=5 x - 2",
        "Q(x)=5 x - 1",
        "Q(x)=5 x - 3"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "4",
        "2",
        "3",
        "1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b24",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 3,
     "code": "LV3-E11",
     "source": "卷一練習 [HKDSE 2019 Paper 1 Q11]",
     "stem": {
      "zh": "三次多項式 $p(x)$ 除以 $x-1$ 的餘式為 $-4$，除以 $x+4$ 的餘式為 $-69$，且可被 $2x^2-8x+5$ 整除。",
      "en": "Let $p(x)$ be a cubic polynomial. When $p(x)$ is divided by $x - 1$, the remainder is $-4$. When $p(x)$ is divided by $x + 4$, the remainder is $-69$. It is given that $p(x)$ is divisible by $2x^2 - 8x + 5$."
     },
     "review": null,
     "marks": 6,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求上述除法的商。",
       "en": "Find the quotient when $p(x)$ is divided by $2x^2 - 8x + 5$.",
       "text": "Find the quotient when $p(x)$ is divided by $2x^2 - 8x + 5$.",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "方程有多少個有理根？解釋答案。",
       "en": "How many rational roots does the equation $p(x) = 0$ have? Explain your answer.",
       "text": "How many rational roots does the equation $p(x) = 0$ have? Explain your answer.",
       "marks": 3
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先設所求一次商式",
         "en": "Set up the unknown linear quotient"
        },
        "math": "p(x)=(2x^{2}-8x+5)(ax+b)",
        "zh": "三次式可被二次式整除，所以餘式為零、商是一次式；先設商式，再代入兩個餘式條件。",
        "en": "A divisible cubic has zero remainder and a linear quotient. Set up that quotient, then use the two remainder conditions.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-a-b+4=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-276a+69b+69=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "Q(x)=x+3",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "p(x)=(x+3)(2x^{2}-8x+5)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "x+3=0\\quad\\Rightarrow\\quad x=-3",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "2x^{2}-8x+5=0\n\\Delta=(-8)^2-4(2)(5)=24",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots."
       },
       {
        "title": {
         "zh": "列出二次因式的根",
         "en": "State the quadratic roots"
        },
        "math": "x=\\frac{\\sqrt{6}}{2}+2\\ \\text{or}\\ x=2-\\frac{\\sqrt{6}}{2}",
        "zh": "分別保留求根公式的兩支，再按是否有理或整數分類；不要因為用了根號便直接當作無理數。",
        "en": "Keep both branches, then classify them as rational or integer where applicable. A radical symbol alone does not imply irrationality.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "確認根號項不能化為有理數",
         "en": "Confirm the radical roots are irrational"
        },
        "math": "\\sqrt{6}\\notin\\mathbb{Q}",
        "zh": "判別式為正而不是完全平方數，所以二次因式的兩個根都是無理數，只有一次商式提供有理根。",
        "en": "The positive nonsquare discriminant makes both quadratic roots irrational. Only the linear quotient contributes a rational root.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "1",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "Q(x)=x + 5",
        "Q(x)=x + 3",
        "Q(x)=x + 4",
        "Q(x)=x + 2"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "3",
        "1",
        "2",
        "0"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b25",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 3,
     "code": "LV3-E12",
     "source": "卷一練習 [HKDSE 2019 Paper 1 Q11]",
     "stem": {
      "zh": "三次多項式 $p(x)$ 除以 $x-2$ 的餘式為 $38$，除以 $x+3$ 的餘式為 $-252$，且可被 $3x^2+7x+12$ 整除。",
      "en": "Let $p(x)$ be a cubic polynomial. When $p(x)$ is divided by $x - 2$, the remainder is $38$. When $p(x)$ is divided by $x + 3$, the remainder is $-252$. It is given that $p(x)$ is divisible by $3x^2 + 7x + 12$."
     },
     "review": null,
     "marks": 6,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求上述除法的商。",
       "en": "Find the quotient when $p(x)$ is divided by $3x^2 + 7x + 12$.",
       "text": "Find the quotient when $p(x)$ is divided by $3x^2 + 7x + 12$.",
       "marks": 3
      },
      {
       "label": "(b)",
       "zh": "方程有多少個有理根？解釋答案。",
       "en": "How many rational roots does the equation $p(x) = 0$ have? Explain your answer.",
       "text": "How many rational roots does the equation $p(x) = 0$ have? Explain your answer.",
       "marks": 3
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "先設所求一次商式",
         "en": "Set up the unknown linear quotient"
        },
        "math": "p(x)=(3x^{2}+7x+12)(ax+b)",
        "zh": "三次式可被二次式整除，所以餘式為零、商是一次式；先設商式，再代入兩個餘式條件。",
        "en": "A divisible cubic has zero remainder and a linear quotient. Set up that quotient, then use the two remainder conditions.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "76a+38b-38=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "-54a+18b+252=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "Q(x)=3x-5",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "先把多項式分解成一次及二次因式",
         "en": "Split into linear and quadratic factors"
        },
        "math": "p(x)=(3x-5)(3x^{2}+7x+12)",
        "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
        "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant."
       },
       {
        "title": {
         "zh": "解一次因式",
         "en": "Solve the linear factor"
        },
        "math": "3x-5=0\\quad\\Rightarrow\\quad x=\\frac{5}{3}",
        "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
        "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
       },
       {
        "title": {
         "zh": "以判別式分類二次因式的根",
         "en": "Classify the quadratic roots"
        },
        "math": "3x^{2}+7x+12=0\n\\Delta=(7)^2-4(3)(12)=-95",
        "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
        "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "非實根不屬於無理根",
         "en": "Nonreal roots are not irrational roots"
        },
        "math": "\\Delta<0\\quad\\Rightarrow\\quad\\text{no real roots}",
        "zh": "無理數必須是實數。這個二次因式沒有實根，所以不能把它的兩個根當作無理根。",
        "en": "Irrational numbers must be real. This quadratic has no real roots, so its two roots cannot be called irrational.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "回到題目所問作結論",
         "en": "Answer the stated claim or root count"
        },
        "math": "1",
        "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
        "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "Q(x)=3 x - 3",
        "Q(x)=3 x - 5",
        "Q(x)=3 x - 4",
        "Q(x)=3 x - 6"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "3",
        "1",
        "2",
        "0"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b26",
     "type": "long",
     "topic": "ws06",
     "unit": 2,
     "subtopic": "coordinate-geometry",
     "difficulty": 3,
     "code": "LV3-E13",
     "source": "卷一練習 [HKDSE 2012 Paper 1 Q13]",
     "stem": {
      "zh": "完成因式定理及坐標面積的兩部分。",
      "en": "Complete the factor-theorem and coordinate-area parts below."
     },
     "review": null,
     "marks": 7,
     "kind": "long",
     "parts": [
      {
       "label": "(a)",
       "zh": "求常數 $k$，使 $x-2$ 是 $kx^3-7x^2+7x-2$ 的因式。",
       "en": "Find the value of $k$ such that $x - 2$ is a factor of $kx^3 - 7x^2 + 7x - 2$.",
       "text": "Find the value of $k$ such that $x - 2$ is a factor of $kx^3 - 7x^2 + 7x - 2$.",
       "marks": 2
      },
      {
       "label": "(b)(i)",
       "zh": "圖中 $Q$ 是曲線 $y=6x^2-21x+21$ 上的第一象限動點，$P,R$ 是它在兩坐標軸的垂足。設 $P=(m,0)$，以 $m$ 表示矩形 $OPQR$ 的面積。",
       "en": "The figure shows $y=6x^2-21x+21$ . $Q$ is a variable point on the graph in the first quadrant; $P$ and $R$ are its perpendicular feet on the $x$ - and $y$ -axes. Let $P=(m,0)$ . Express the area of rectangle $OPQR$ in terms of $m$ .",
       "text": "The figure shows $y=6x^2-21x+21$ . $Q$ is a variable point on the graph in the first quadrant; $P$ and $R$ are its perpendicular feet on the $x$ - and $y$ -axes. Let $P=(m,0)$ . Express the area of rectangle $OPQR$ in terms of $m$ .",
       "marks": 1
      },
      {
       "label": "(b)(ii)",
       "zh": "是否有三個不同的 $Q$ 位置，使矩形面積為 $6$？解釋答案。",
       "en": "Are there three different positions of $Q$ such that the rectangle area is $6$ ? Explain your answer.",
       "text": "Are there three different positions of $Q$ such that the rectangle area is $6$ ? Explain your answer.",
       "marks": 4
      }
     ],
     "solution": {
      "concepts": [
       "ws06-c4",
       "ws06-c5",
       "ws06-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "把條件化成係數或求值等式",
         "en": "Convert a condition into a coefficient or evaluation equation"
        },
        "math": "8k-16=0",
        "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
        "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "解聯立條件並代回核對",
         "en": "Solve the conditions and substitute back"
        },
        "math": "k=2",
        "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
        "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "以長乘闊求矩形面積",
         "en": "Multiply the rectangle dimensions"
        },
        "math": "A=m(6m^2-21m+21)=6m^{3}-21m^{2}+21m",
        "zh": "橫邊是橫坐標，直邊是把該橫坐標代入拋物線得到的縱坐標。第一象限使兩者都是正數。",
        "en": "The horizontal side is the abscissa; the vertical side is the ordinate on the curve. Both are positive in the first quadrant.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "令面積等於指定值",
         "en": "Set the area equal to the given value"
        },
        "math": "6m^{3}-21m^{2}+21m=6",
        "zh": "先令面積式等於六，再移項至右邊為零，才可以使用零因式法。",
        "en": "Set the area to six and move every term to one side before using the zero-product rule.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "用前一部分的因式結果分解",
         "en": "Factor using the result from part (a)"
        },
        "math": "3(m-2)(m-1)(2m-1)=0",
        "zh": "抽出共同常數後，利用第一部分求得的因式，再把餘下二次式完全分解。",
        "en": "Remove the common constant, use the factor found in part (a), and factor the remaining quadratic.",
        "marking": "(1M + 1A)"
       },
       {
        "title": {
         "zh": "檢查三個第一象限位置",
         "en": "Check all three first-quadrant positions"
        },
        "math": "m=\\frac12,1,2\nQ=(\\frac12,12),(1,6),(2,3)",
        "zh": "三個橫坐標都為正，相應縱坐標也為正且乘積都是六，所以確有三個不同的位置。",
        "en": "All three abscissae and ordinates are positive, and each coordinate product is six. There are three distinct valid positions.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
       "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "k=4",
        "k=2",
        "k=3",
        "k=1"
       ],
       "answer": "B"
      },
      {
       "part": "(b)(i)",
       "options": [
        "6 m^{3} - 21 m^{2} + 21 m + 2",
        "6 m^{3} - 21 m^{2} + 21 m",
        "6 m^{3} - 21 m^{2} + 21 m + 1",
        "6 m^{3} - 21 m^{2} + 21 m - 1"
       ],
       "answer": "B"
      },
      {
       "part": "(b)(ii)",
       "options": [
        "\\text{Yes},\\quad 1\\ \\text{position}",
        "\\text{Yes},\\quad 3\\ \\text{positions}",
        "\\text{No},\\quad 3\\ \\text{positions}",
        "\\text{Yes},\\quad 2\\ \\text{positions}"
       ],
       "answer": "B"
      }
     ],
     "figures": [
      {
       "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 260\" role=\"img\" aria-label=\"Given parabola with variable first-quadrant point Q and perpendicular feet P and R; schematic, not to scale\" font-family=\"Georgia, serif\"><title>Given parabola with variable first-quadrant point Q and perpendicular feet P and R; schematic, not to scale</title><g fill=\"none\" stroke=\"#221f1c\" stroke-width=\"1.7\" stroke-linejoin=\"round\"><path d=\"M24 223 H244 M38 239 V24\"/><path d=\"M239 220 L244 223 L239 226 M35 29 L38 24 L41 29\"/><polyline points=\"38.00,76.00 38.61,77.47 39.22,78.92 39.83,80.37 40.44,81.81 41.05,83.25 41.66,84.67 42.27,86.08 42.88,87.49 43.49,88.89 44.10,90.28 44.71,91.66 45.32,93.04 45.93,94.40 46.54,95.76 47.15,97.11 47.76,98.44 48.37,99.78 48.98,101.10 49.59,102.41 50.20,103.72 50.81,105.02 51.42,106.31 52.03,107.59 52.64,108.86 53.25,110.12 53.86,111.38 54.47,112.63 55.08,113.87 55.69,115.10 56.30,116.32 56.91,117.53 57.52,118.74 58.13,119.94 58.74,121.12 59.35,122.31 59.96,123.48 60.57,124.64 61.18,125.80 61.79,126.94 62.40,128.08 63.01,129.21 63.62,130.33 64.23,131.44 64.84,132.55 65.45,133.65 66.06,134.73 66.67,135.81 67.28,136.88 67.89,137.95 68.50,139.00 69.11,140.05 69.72,141.08 70.33,142.11 70.94,143.13 71.55,144.14 72.16,145.15 72.77,146.14 73.38,147.13 73.99,148.11 74.60,149.08 75.21,150.04 75.82,151.00 76.43,151.94 77.04,152.88 77.65,153.81 78.26,154.72 78.87,155.64 79.48,156.54 80.09,157.43 80.70,158.32 81.31,159.20 81.92,160.07 82.53,160.93 83.14,161.78 83.75,162.62 84.36,163.46 84.97,164.29 85.58,165.11 86.19,165.92 86.80,166.72 87.41,167.51 88.02,168.30 88.63,169.08 89.24,169.84 89.85,170.60 90.46,171.36 91.07,172.10 91.68,172.84 92.29,173.56 92.90,174.28 93.51,174.99 94.12,175.69 94.73,176.38 95.34,177.07 95.95,177.75 96.56,178.41 97.17,179.07 97.78,179.72 98.39,180.37 99.00,181.00 99.61,181.63 100.22,182.24 100.83,182.85 101.44,183.45 102.05,184.04 102.66,184.63 103.27,185.20 103.88,185.77 104.49,186.33 105.10,186.88 105.71,187.42 106.32,187.96 106.93,188.48 107.54,189.00 108.15,189.50 108.76,190.00 109.37,190.50 109.98,190.98 110.59,191.45 111.20,191.92 111.81,192.38 112.42,192.83 113.03,193.27 113.64,193.70 114.25,194.12 114.86,194.54 115.47,194.95 116.08,195.35 116.69,195.74 117.30,196.12 117.91,196.49 118.52,196.86 119.13,197.22 119.74,197.56 120.35,197.91 120.96,198.24 121.57,198.56 122.18,198.88 122.79,199.18 123.40,199.48 124.01,199.77 124.62,200.05 125.23,200.32 125.84,200.59 126.45,200.84 127.06,201.09 127.67,201.33 128.28,201.56 128.89,201.79 129.50,202.00 130.11,202.21 130.72,202.40 131.33,202.59 131.94,202.77 132.55,202.95 133.16,203.11 133.77,203.26 134.38,203.41 134.99,203.55 135.60,203.68 136.21,203.80 136.82,203.92 137.43,204.02 138.04,204.12 138.65,204.21 139.26,204.28 139.87,204.36 140.48,204.42 141.09,204.47 141.70,204.52 142.31,204.56 142.92,204.59 143.53,204.61 144.14,204.62 144.75,204.62 145.36,204.62 145.97,204.61 146.58,204.59 147.19,204.56 147.80,204.52 148.41,204.47 149.02,204.42 149.63,204.36 150.24,204.28 150.85,204.20 151.46,204.12 152.07,204.02 152.68,203.92 153.29,203.80 153.90,203.68 154.51,203.55 155.12,203.41 155.73,203.26 156.34,203.11 156.95,202.94 157.56,202.77 158.17,202.59 158.78,202.40 159.39,202.21 160.00,202.00 160.61,201.79 161.22,201.56 161.83,201.33 162.44,201.09 163.05,200.84 163.66,200.59 164.27,200.32 164.88,200.05 165.49,199.77 166.10,199.48 166.71,199.18 167.32,198.88 167.93,198.56 168.54,198.24 169.15,197.91 169.76,197.56 170.37,197.22 170.98,196.86 171.59,196.49 172.20,196.12 172.81,195.74 173.42,195.35 174.03,194.95 174.64,194.54 175.25,194.12 175.86,193.70 176.47,193.27 177.08,192.83 177.69,192.38 178.30,191.92 178.91,191.45 179.52,190.98 180.13,190.50 180.74,190.00 181.35,189.50 181.96,189.00 182.57,188.48 183.18,187.96 183.79,187.42 184.40,186.88 185.01,186.33 185.62,185.77 186.23,185.20 186.84,184.63 187.45,184.04 188.06,183.45 188.67,182.85 189.28,182.24 189.89,181.63 190.50,181.00 191.11,180.37 191.72,179.72 192.33,179.07 192.94,178.41 193.55,177.75 194.16,177.07 194.77,176.38 195.38,175.69 195.99,174.99 196.60,174.28 197.21,173.56 197.82,172.84 198.43,172.10 199.04,171.36 199.65,170.61 200.26,169.84 200.87,169.08 201.48,168.30 202.09,167.51 202.70,166.72 203.31,165.92 203.92,165.11 204.53,164.29 205.14,163.46 205.75,162.62 206.36,161.78 206.97,160.93 207.58,160.07 208.19,159.20 208.80,158.32 209.41,157.43 210.02,156.54 210.63,155.64 211.24,154.72 211.85,153.80 212.46,152.88 213.07,151.94 213.68,151.00 214.29,150.04 214.90,149.08 215.51,148.11 216.12,147.13 216.73,146.14 217.34,145.15 217.95,144.14 218.56,143.13 219.17,142.11 219.78,141.08 220.39,140.05 221.00,139.00 221.61,137.95 222.22,136.88 222.83,135.81 223.44,134.73 224.05,133.65 224.66,132.55 225.27,131.44 225.88,130.33 226.49,129.21 227.10,128.08 227.71,126.94 228.32,125.80 228.93,124.64 229.54,123.48 230.15,122.30 230.76,121.12 231.37,119.94 231.98,118.74 232.59,117.53 233.20,116.32 233.81,115.10 234.42,113.87 235.03,112.63 235.64,111.38 236.25,110.12\" stroke=\"#226d66\"/><path d=\"M38 170.61 H199.65 V223\" stroke-dasharray=\"4 3\"/><circle cx=\"199.65\" cy=\"170.61\" r=\"3\" fill=\"#221f1c\"/><text x=\"25\" y=\"240\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">O</text><text x=\"244\" y=\"242\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">x</text><text x=\"22\" y=\"24\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">y</text><text x=\"199.65\" y=\"242\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">P (m, 0)</text><text x=\"213.65\" y=\"165.60500000000002\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">Q</text><text x=\"25\" y=\"174.60500000000002\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">R</text><text x=\"158\" y=\"42\" font-size=\"13\" text-anchor=\"middle\" fill=\"#221f1c\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">y = 6x² − 21x + 21</text></g></svg>",
       "caption": {
        "zh": "原題示意圖，不按比例繪製。$Q$ 是第一象限動點，$P,R$ 為垂足；以曲線方程求實際邊長。",
        "en": "Source schematic, not to scale. Q varies in the first quadrant; P and R are perpendicular feet. Use the curve equation for actual side lengths."
       },
       "before": true,
       "step": 1
      }
     ]
    }
   ],
   "pages": [
    [
     {
      "id": "eph-ws06-cex02",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-49",
      "source": "卷二例題 · HKDSE 2019 Paper 2 Q9",
      "stem": {
       "zh": "設 $k$ 為常數。若 $2x^4-k*x^3-8x+24$ 可被 $2x-k$ 整除，求 $k$。",
       "en": "Let $k$ be a constant such that $2x^4 - kx^3 - 8x + 24$ is divisible by $2x - k$. Find $k$."
      },
      "review": null,
      "options": {
       "A": "-3",
       "B": "3",
       "C": "6",
       "D": "12"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "由除式的零點列餘式條件",
          "en": "Use the divisor zero in the remainder condition"
         },
         "math": "-k+2x=0\\Rightarrow x=\\frac{k}{2}",
         "zh": "先解一次除式等於零，再把這個數代入原多項式。若題目給了非零限制，須一直保留。",
         "en": "Solve the linear divisor equal to zero and substitute into the original polynomial. Retain a nonzero-parameter restriction when stated."
        },
        {
         "title": {
          "zh": "整理參數方程",
          "en": "Simplify the parameter equation"
         },
         "math": "24-4k=0",
         "zh": "次方及負號要連同括號處理；首兩項可能抵消，但低次項仍要保留。",
         "en": "Preserve brackets, signs and powers. Leading terms may cancel, but keep all lower-degree terms."
        },
        {
         "title": {
          "zh": "解出符合限制的常數",
          "en": "Solve subject to the stated restrictions"
         },
         "math": "k=6",
         "zh": "求出常數後代回原條件，並排除題目明言不允許的值。",
         "en": "Check the constant in the original condition and exclude any explicitly forbidden value."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $k=6$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $k=6$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $k=6$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $k=6$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $k=6$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $k=6$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-cex03",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-51",
      "source": "卷二例題 · HKDSE 2022 Paper 2 Q9",
      "stem": {
       "zh": "設 $f(x)=x^2+ax+b$，$a,b$ 為常數。已知 $f(2a)=0$，求 $f(-2a)$。",
       "en": "Let $f(x) = x^2 + ax + b$, where $a$ and $b$ are constants. If $f(x)$ is divisible by $x - 2a$, find the remainder when $f(x)$ is divided by $x + 2a$."
      },
      "review": null,
      "options": {
       "A": "-4a^2",
       "B": "-2a^2",
       "C": "0",
       "D": "4a^2"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "6a^{2}+b=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "b=-6a^{2}",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "求另一除式的餘式",
          "en": "Evaluate for the other divisor"
         },
         "math": "R=f(-2a)=-4a^{2}",
         "zh": "先以已知因式消去常數，再代入另一除式的零點，不能把兩個零點的正負號混淆。",
         "en": "Eliminate the constant using the known factor, then evaluate at the other divisor zero, keeping its sign."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $- 4 a^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $- 4 a^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $- 4 a^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $- 4 a^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $- 4 a^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $- 4 a^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-cpr02",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-50",
      "source": "卷二配對練習",
      "stem": {
       "zh": "設 $k$ 為常數。若 $3x^4+k*x^3+6x+16$ 可被 $3x+k$ 整除，求 $k$。",
       "en": "Let $k$ be a constant such that $3x^4 + kx^3 + 6x + 16$ is divisible by $3x + k$. Find $k$."
      },
      "review": null,
      "options": {
       "A": "-8",
       "B": "-3",
       "C": "3",
       "D": "8"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "由除式的零點列餘式條件",
          "en": "Use the divisor zero in the remainder condition"
         },
         "math": "k+3x=0\\Rightarrow x=-\\frac{k}{3}",
         "zh": "先解一次除式等於零，再把這個數代入原多項式。若題目給了非零限制，須一直保留。",
         "en": "Solve the linear divisor equal to zero and substitute into the original polynomial. Retain a nonzero-parameter restriction when stated."
        },
        {
         "title": {
          "zh": "整理參數方程",
          "en": "Simplify the parameter equation"
         },
         "math": "16-2k=0",
         "zh": "次方及負號要連同括號處理；首兩項可能抵消，但低次項仍要保留。",
         "en": "Preserve brackets, signs and powers. Leading terms may cancel, but keep all lower-degree terms."
        },
        {
         "title": {
          "zh": "解出符合限制的常數",
          "en": "Solve subject to the stated restrictions"
         },
         "math": "k=8",
         "zh": "求出常數後代回原條件，並排除題目明言不允許的值。",
         "en": "Check the constant in the original condition and exclude any explicitly forbidden value."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $k=8$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $k=8$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $k=8$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $k=8$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $k=8$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $k=8$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "D",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-cpr03",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-52",
      "source": "卷二配對練習",
      "stem": {
       "zh": "設 $f(x)=4x^2+ax+b$，$a,b$ 為常數。已知 $f(-a/2)=0$，求 $f(a/2)$。",
       "en": "Let $g(x) = 4x^2 + ax + b$, where $a$ and $b$ are constants. If $g(x)$ is divisible by $2x + a$, find the remainder when $g(x)$ is divided by $2x - a$."
      },
      "review": null,
      "options": {
       "A": "-2a^2",
       "B": "-a^2",
       "C": "0",
       "D": "a^2"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "\\frac{a^{2}}{2}+b=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "b=-\\frac{a^{2}}{2}",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "求另一除式的餘式",
          "en": "Evaluate for the other divisor"
         },
         "math": "R=f(\\frac{a}{2})=a^{2}",
         "zh": "先以已知因式消去常數，再代入另一除式的零點，不能把兩個零點的正負號混淆。",
         "en": "Eliminate the constant using the known factor, then evaluate at the other divisor zero, keeping its sign."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $a^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $a^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $a^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $a^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $a^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $a^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m12",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 1,
      "code": "LV1-03",
      "source": "卷二練習 [HKDSE Practice Paper 2 Q5, Sample Paper 2 Q5]",
      "stem": {
       "zh": "設 $f(x)=x^3+2x^2-x+5$。求它除以 $x+3$ 的餘式。",
       "en": "Let $f(x) = x^3 + 2x^2 - x + 5$. When $f(x)$ is divided by $x + 3$, the remainder is"
      },
      "review": null,
      "options": {
       "A": "-7",
       "B": "-1",
       "C": "11",
       "D": "47"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "先令除式等於零",
          "en": "Find the zero of the divisor"
         },
         "math": "x+3=0\\quad\\Rightarrow\\quad x=-3",
         "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
         "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
        },
        {
         "title": {
          "zh": "以對應的函數值求餘式",
          "en": "Evaluate the polynomial for the remainder"
         },
         "math": "R=f(-3)=-1",
         "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
         "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $-1$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $-1$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $-1$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $-1$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $-1$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $-1$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m13",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 1,
      "code": "LV1-04",
      "source": "卷二練習 [HKDSE Practice Paper 2 Q5, Sample Paper 2 Q5]",
      "stem": {
       "zh": "設 $f(x)=x^4-2x^3+3x^2-2x+1$。求它除以 $x-2$ 的餘式。",
       "en": "Let $f(x) = x^4 - 2x^3 + 3x^2 - 2x + 1$. When $f(x)$ is divided by $x - 2$, the remainder is"
      },
      "review": null,
      "options": {
       "A": "9",
       "B": "17",
       "C": "41",
       "D": "49"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "先令除式等於零",
          "en": "Find the zero of the divisor"
         },
         "math": "x-2=0\\quad\\Rightarrow\\quad x=2",
         "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
         "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
        },
        {
         "title": {
          "zh": "以對應的函數值求餘式",
          "en": "Evaluate the polynomial for the remainder"
         },
         "math": "R=f(2)=9",
         "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
         "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $9$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $9$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $9$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $9$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $9$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $9$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-m14",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-10",
      "source": "卷二練習 [HKDSE 2019 Paper 2 Q9, 2012 Paper 2 Q4]",
      "stem": {
       "zh": "設 $k$ 為常數。$x^3+5x^2+k*x-24$ 除以 $x-2$ 的餘式為 $0$，求 $k$。",
       "en": "If $k$ is a constant such that $x^3 + 5x^2 + kx - 24$ is divisible by $x - 2$, then $k =$"
      },
      "review": null,
      "options": {
       "A": "-6",
       "B": "-2",
       "C": "18",
       "D": "26"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "由除式的零點列餘式條件",
          "en": "Use the divisor zero in the remainder condition"
         },
         "math": "x-2=0\\Rightarrow x=2",
         "zh": "先解一次除式等於零，再把這個數代入原多項式。若題目給了非零限制，須一直保留。",
         "en": "Solve the linear divisor equal to zero and substitute into the original polynomial. Retain a nonzero-parameter restriction when stated."
        },
        {
         "title": {
          "zh": "整理參數方程",
          "en": "Simplify the parameter equation"
         },
         "math": "2k+4=0",
         "zh": "次方及負號要連同括號處理；首兩項可能抵消，但低次項仍要保留。",
         "en": "Preserve brackets, signs and powers. Leading terms may cancel, but keep all lower-degree terms."
        },
        {
         "title": {
          "zh": "解出符合限制的常數",
          "en": "Solve subject to the stated restrictions"
         },
         "math": "k=-2",
         "zh": "求出常數後代回原條件，並排除題目明言不允許的值。",
         "en": "Check the constant in the original condition and exclude any explicitly forbidden value."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $k=-2$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $k=-2$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $k=-2$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $k=-2$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $k=-2$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $k=-2$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m15",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-11",
      "source": "卷二練習 [HKDSE 2019 Paper 2 Q9, 2012 Paper 2 Q4]",
      "stem": {
       "zh": "設 $k$ 為常數。$x^4+k*x^3+2x-16$ 除以 $x+k$ 的餘式為 $0$，求 $k$。",
       "en": "Let $k$ be a constant such that $x^4 + kx^3 + 2x - 16$ is divisible by $x + k$. Find $k$."
      },
      "review": null,
      "options": {
       "A": "-8",
       "B": "2",
       "C": "4",
       "D": "8"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "由除式的零點列餘式條件",
          "en": "Use the divisor zero in the remainder condition"
         },
         "math": "k+x=0\\Rightarrow x=-k",
         "zh": "先解一次除式等於零，再把這個數代入原多項式。若題目給了非零限制，須一直保留。",
         "en": "Solve the linear divisor equal to zero and substitute into the original polynomial. Retain a nonzero-parameter restriction when stated."
        },
        {
         "title": {
          "zh": "整理參數方程",
          "en": "Simplify the parameter equation"
         },
         "math": "-2k-16=0",
         "zh": "次方及負號要連同括號處理；首兩項可能抵消，但低次項仍要保留。",
         "en": "Preserve brackets, signs and powers. Leading terms may cancel, but keep all lower-degree terms."
        },
        {
         "title": {
          "zh": "解出符合限制的常數",
          "en": "Solve subject to the stated restrictions"
         },
         "math": "k=-8",
         "zh": "求出常數後代回原條件，並排除題目明言不允許的值。",
         "en": "Check the constant in the original condition and exclude any explicitly forbidden value."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $k=-8$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $k=-8$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $k=-8$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $k=-8$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $k=-8$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $k=-8$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m16",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-12",
      "source": "卷二練習 [HKCEE 2006 Paper 2 Q40]",
      "stem": {
       "zh": "設 $k$ 是非零常數。$x^3-k*x^2-4k*x+3k$ 除以 $x-k$ 的餘式為 $k$，求 $k$。",
       "en": "Let $k$ be a non-zero constant. When $x^3 - kx^2 - 4kx + 3k$ is divided MCQ ANSWER SHEET MCQ ANSWER SHEET by $x - k$, the remainder is $k$. Find $k$."
      },
      "review": null,
      "options": {
       "A": "-2",
       "B": "-\\frac{1}{2}",
       "C": "\\frac{1}{2}",
       "D": "2"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "由除式的零點列餘式條件",
          "en": "Use the divisor zero in the remainder condition"
         },
         "math": "-k+x=0\\Rightarrow x=k",
         "zh": "先解一次除式等於零，再把這個數代入原多項式。若題目給了非零限制，須一直保留。",
         "en": "Solve the linear divisor equal to zero and substitute into the original polynomial. Retain a nonzero-parameter restriction when stated."
        },
        {
         "title": {
          "zh": "整理參數方程",
          "en": "Simplify the parameter equation"
         },
         "math": "-4k^{2}+2k=0",
         "zh": "次方及負號要連同括號處理；首兩項可能抵消，但低次項仍要保留。",
         "en": "Preserve brackets, signs and powers. Leading terms may cancel, but keep all lower-degree terms."
        },
        {
         "title": {
          "zh": "解出符合限制的常數",
          "en": "Solve subject to the stated restrictions"
         },
         "math": "k=\\frac{1}{2}",
         "zh": "求出常數後代回原條件，並排除題目明言不允許的值。",
         "en": "Check the constant in the original condition and exclude any explicitly forbidden value."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $k=\\frac{1}{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $k=\\frac{1}{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $k=\\frac{1}{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $k=\\frac{1}{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $k=\\frac{1}{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $k=\\frac{1}{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-m17",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-13",
      "source": "卷二練習 [HKCEE 2006 Paper 2 Q40]",
      "stem": {
       "zh": "設 $k$ 是非零常數。$2x^4+k*x^3+2k*x-3k$ 除以 $2x+k$ 的餘式為 $2k$，求 $k$。",
       "en": "Let $k$ be a non-zero constant. When $2x^4 + kx^3 + 2kx - 3k$ is divided by $2x + k$, the remainder is $2k$. Find $k$."
      },
      "review": null,
      "options": {
       "A": "-5",
       "B": "-1",
       "C": "1",
       "D": "5"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "由除式的零點列餘式條件",
          "en": "Use the divisor zero in the remainder condition"
         },
         "math": "k+2x=0\\Rightarrow x=-\\frac{k}{2}",
         "zh": "先解一次除式等於零，再把這個數代入原多項式。若題目給了非零限制，須一直保留。",
         "en": "Solve the linear divisor equal to zero and substitute into the original polynomial. Retain a nonzero-parameter restriction when stated."
        },
        {
         "title": {
          "zh": "整理參數方程",
          "en": "Simplify the parameter equation"
         },
         "math": "-k^{2}-5k=0",
         "zh": "次方及負號要連同括號處理；首兩項可能抵消，但低次項仍要保留。",
         "en": "Preserve brackets, signs and powers. Leading terms may cancel, but keep all lower-degree terms."
        },
        {
         "title": {
          "zh": "解出符合限制的常數",
          "en": "Solve subject to the stated restrictions"
         },
         "math": "k=-5",
         "zh": "求出常數後代回原條件，並排除題目明言不允許的值。",
         "en": "Check the constant in the original condition and exclude any explicitly forbidden value."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $k=-5$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $k=-5$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $k=-5$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $k=-5$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $k=-5$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $k=-5$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m18",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-14",
      "source": "卷二練習 [HKCEE 2003 Paper 2 Q2]",
      "stem": {
       "zh": "設 $f(x)=x^3-3x^2+k$，其中參數為常數。已知 $f(-2)=0$，求 $f(2)$（即題述目標餘式或函數值）。",
       "en": "Let $f(x) = x^3 - 3x^2 + k$, where $k$ is a constant. If $f(-2) = 0$, find the remainder when $f(x)$ is divided by $x - 2$."
      },
      "review": null,
      "options": {
       "A": "-24",
       "B": "0",
       "C": "16",
       "D": "20"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "k-20=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "k=20",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "代入目標零點或所求自變量",
          "en": "Evaluate at the target point"
         },
         "math": "R=f(2)=16",
         "zh": "先用已知因式條件消去常數，再代入目標除式的零點；若剩餘參數會抵消，保留符號算到最後即可。",
         "en": "Eliminate the constant with the known factor condition, then evaluate at the target divisor zero. Keep any remaining symbols until cancellation is complete."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $16$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $16$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $16$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $16$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $16$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $16$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m19",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-15",
      "source": "卷二練習 [HKCEE 2003 Paper 2 Q2]",
      "stem": {
       "zh": "設 $g(x)=2x^4+kx^3-1$，其中參數為常數。已知 $g(1)=0$，求 $g(-1)$（即題述目標餘式或函數值）。",
       "en": "Let $g(x) = 2x^4 + kx^3 - 1$, where $k$ is a constant. If $g(1) = 0$, find the remainder when $g(x)$ is divided by $x + 1$."
      },
      "review": null,
      "options": {
       "A": "-2",
       "B": "-1",
       "C": "0",
       "D": "2"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "k+1=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "k=-1",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "代入目標零點或所求自變量",
          "en": "Evaluate at the target point"
         },
         "math": "R=g(-1)=2",
         "zh": "先用已知因式條件消去常數，再代入目標除式的零點；若剩餘參數會抵消，保留符號算到最後即可。",
         "en": "Eliminate the constant with the known factor condition, then evaluate at the target divisor zero. Keep any remaining symbols until cancellation is complete."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $2$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $2$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $2$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $2$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $2$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $2$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "D",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-m20",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-16",
      "source": "卷二練習 [HKDSE 2020 Paper 2 Q6]",
      "stem": {
       "zh": "設 $h(x)=ax^3+3ax^2-8$，其中參數為常數。已知 $h(-1)=0$，求 $h(1)$（即題述目標餘式或函數值）。",
       "en": "Let $h(x) = ax^3 + 3ax^2 - 8$, where $a$ is a constant. If $x + 1$ is a factor of $h(x)$, then $h(1) =$"
      },
      "review": null,
      "options": {
       "A": "-24",
       "B": "0",
       "C": "4",
       "D": "8"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "2a-8=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "a=4",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "代入目標零點或所求自變量",
          "en": "Evaluate at the target point"
         },
         "math": "R=h(1)=8",
         "zh": "先用已知因式條件消去常數，再代入目標除式的零點；若剩餘參數會抵消，保留符號算到最後即可。",
         "en": "Eliminate the constant with the known factor condition, then evaluate at the target divisor zero. Keep any remaining symbols until cancellation is complete."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $8$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $8$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $8$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $8$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $8$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $8$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m21",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-17",
      "source": "卷二練習 [HKDSE 2020 Paper 2 Q6]",
      "stem": {
       "zh": "設 $g(x)=cx^4+15x^2-4c$，其中參數為常數。已知 $g(2)=0$，求 $g(-2)$（即題述目標餘式或函數值）。",
       "en": "Let $g(x) = cx^4 + 15x^2 - 4c$, where $c$ is a constant. If $x - 2$ is a factor MCQ ANSWER SHEET MCQ ANSWER SHEET of $g(x)$, then $g(-2) =$"
      },
      "review": null,
      "options": {
       "A": "-5",
       "B": "0",
       "C": "96",
       "D": "120"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "12c+60=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "c=-5",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "代入目標零點或所求自變量",
          "en": "Evaluate at the target point"
         },
         "math": "R=g(-2)=0",
         "zh": "先用已知因式條件消去常數，再代入目標除式的零點；若剩餘參數會抵消，保留符號算到最後即可。",
         "en": "Eliminate the constant with the known factor condition, then evaluate at the target divisor zero. Keep any remaining symbols until cancellation is complete."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $0$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $0$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $0$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $0$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $0$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $0$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m22",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-18",
      "source": "卷二練習 [HKDSE 2017 Paper 2 Q7, 2016 Paper 2 Q6]",
      "stem": {
       "zh": "設 $f(x)=-2x^2+9x+k$，其中參數為常數。已知 $f(6)=0$，求 $f(-1/2)$（即題述目標餘式或函數值）。",
       "en": "Let $f(x) = -2x^2 + 9x + k$, where $k$ is a constant. If $f(x)$ is divisible by $x - 6$, find the remainder when $f(x)$ is divided by $2x + 1$."
      },
      "review": null,
      "options": {
       "A": "-22",
       "B": "-13",
       "C": "13",
       "D": "22"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "k-18=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "k=18",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "代入目標零點或所求自變量",
          "en": "Evaluate at the target point"
         },
         "math": "R=f(-\\frac{1}{2})=13",
         "zh": "先用已知因式條件消去常數，再代入目標除式的零點；若剩餘參數會抵消，保留符號算到最後即可。",
         "en": "Eliminate the constant with the known factor condition, then evaluate at the target divisor zero. Keep any remaining symbols until cancellation is complete."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $13$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $13$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $13$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $13$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $13$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $13$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-m23",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-19",
      "source": "卷二練習 [HKDSE 2017 Paper 2 Q7, 2016 Paper 2 Q6]",
      "stem": {
       "zh": "設 $g(x)=2x^3-ax^2-3$，其中參數為常數。已知 $g(-1/2)=0$，求 $g(1)$（即題述目標餘式或函數值）。",
       "en": "Let $g(x) = 2x^3 - ax^2 - 3$, where $a$ is a constant. If $g(x)$ is divisible by $2x + 1$, find the remainder when $g(x)$ is divided by $x - 1$."
      },
      "review": null,
      "options": {
       "A": "-13",
       "B": "6",
       "C": "8",
       "D": "12"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "-\\frac{a}{4}-\\frac{13}{4}=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "a=-13",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "代入目標零點或所求自變量",
          "en": "Evaluate at the target point"
         },
         "math": "R=g(1)=12",
         "zh": "先用已知因式條件消去常數，再代入目標除式的零點；若剩餘參數會抵消，保留符號算到最後即可。",
         "en": "Eliminate the constant with the known factor condition, then evaluate at the target divisor zero. Keep any remaining symbols until cancellation is complete."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $12$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $12$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $12$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $12$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $12$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $12$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m24",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-20",
      "source": "卷二練習 [HKDSE 2017 Paper 2 Q7, 2016 Paper 2 Q6, 2013 Paper 2 Q9]",
      "stem": {
       "zh": "設 $p(x)=x^23-4x+k$，其中參數為常數。已知 $p(1)=0$，求 $p(-1)$（即題述目標餘式或函數值）。",
       "en": "Let $p(x) = x^23 - 4x + k$, where $k$ is a constant. If $p(x)$ is divisible by $x - 1$, find the remainder when $p(x)$ is divided by $x + 1$."
      },
      "review": null,
      "options": {
       "A": "-6",
       "B": "3",
       "C": "6",
       "D": "8"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "k-3=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "k=3",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "代入目標零點或所求自變量",
          "en": "Evaluate at the target point"
         },
         "math": "R=p(-1)=6",
         "zh": "先用已知因式條件消去常數，再代入目標除式的零點；若剩餘參數會抵消，保留符號算到最後即可。",
         "en": "Eliminate the constant with the known factor condition, then evaluate at the target divisor zero. Keep any remaining symbols until cancellation is complete."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $6$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $6$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $6$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $6$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $6$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $6$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m25",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-21",
      "source": "卷二練習 [HKDSE 2013 Paper 2 Q9]",
      "stem": {
       "zh": "設 $g(x)=x^32-5x^21+k$，其中參數為常數。已知 $g(-1)=0$，求 $g(1)$（即題述目標餘式或函數值）。",
       "en": "Let $g(x) = x^32 - 5x^21 + k$, where $k$ is a constant. If $g(x)$ is divisible by $x + 1$, find the remainder when $g(x)$ is divided by $x - 1$."
      },
      "review": null,
      "options": {
       "A": "-10",
       "B": "-6",
       "C": "-3",
       "D": "2"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "k+6=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "k=-6",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "代入目標零點或所求自變量",
          "en": "Evaluate at the target point"
         },
         "math": "R=g(1)=-10",
         "zh": "先用已知因式條件消去常數，再代入目標除式的零點；若剩餘參數會抵消，保留符號算到最後即可。",
         "en": "Eliminate the constant with the known factor condition, then evaluate at the target divisor zero. Keep any remaining symbols until cancellation is complete."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $-10$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $-10$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $-10$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $-10$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $-10$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $-10$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-m26",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-22",
      "source": "卷二練習 [HKCEE 2011 Paper 2 Q40]",
      "stem": {
       "zh": "設 $h(x)=kx^2+3x-2$，其中參數為常數。已知 $h(2)=0$，求 $h(-k)$（即題述目標餘式或函數值）。",
       "en": "Let $h(x) = kx^2 + 3x - 2$, where $k$ is a constant. If $x - 2$ is a factor MCQ ANSWER SHEET MCQ ANSWER SHEET of $h(x)$, find the remainder when $h(x)$ is divided by $x + k$."
      },
      "review": null,
      "options": {
       "A": "-6",
       "B": "-3",
       "C": "0",
       "D": "3"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "4k+4=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "k=-1",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "代入目標零點或所求自變量",
          "en": "Evaluate at the target point"
         },
         "math": "R=h(1)=0",
         "zh": "先用已知因式條件消去常數，再代入目標除式的零點；若剩餘參數會抵消，保留符號算到最後即可。",
         "en": "Eliminate the constant with the known factor condition, then evaluate at the target divisor zero. Keep any remaining symbols until cancellation is complete."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $0$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $0$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $0$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $0$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $0$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $0$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m27",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-23",
      "source": "卷二練習 [HKCEE 2011 Paper 2 Q40]",
      "stem": {
       "zh": "設 $f(x)=3x^2+ax-1$，其中參數為常數。已知 $f(1/3)=0$，求 $f(a)$（即題述目標餘式或函數值）。",
       "en": "Let $f(x) = 3x^2 + ax - 1$, where $a$ is a constant. If $f(x)$ is divisible by $3x - 1$, find the remainder when $f(x)$ is divided by $x - a$."
      },
      "review": null,
      "options": {
       "A": "-9",
       "B": "7",
       "C": "15",
       "D": "63"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "\\frac{a}{3}-\\frac{2}{3}=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "a=2",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "代入目標零點或所求自變量",
          "en": "Evaluate at the target point"
         },
         "math": "R=f(2)=15",
         "zh": "先用已知因式條件消去常數，再代入目標除式的零點；若剩餘參數會抵消，保留符號算到最後即可。",
         "en": "Eliminate the constant with the known factor condition, then evaluate at the target divisor zero. Keep any remaining symbols until cancellation is complete."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $15$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $15$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $15$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $15$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $15$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $15$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m28",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-24",
      "source": "卷二練習 [HKDSE 2018 Paper 2 Q8]",
      "stem": {
       "zh": "設 $h(x)=mx^5+x^4+n$，其中參數為常數。已知 $h(-1)=0$，求 $h(1)$（即題述目標餘式或函數值）。",
       "en": "Let $h(x) = mx^5 + x^4 + n$, where $m$ and $n$ are constants. If $h(x)$ is divisible by $x + 1$, find the remainder when $h(x)$ is divided by $x - 1$."
      },
      "review": null,
      "options": {
       "A": "0",
       "B": "2",
       "C": "2m",
       "D": "-2m"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "-m+n+1=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "n=m-1",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "代入目標零點或所求自變量",
          "en": "Evaluate at the target point"
         },
         "math": "R=h(1)=2m",
         "zh": "先用已知因式條件消去常數，再代入目標除式的零點；若剩餘參數會抵消，保留符號算到最後即可。",
         "en": "Eliminate the constant with the known factor condition, then evaluate at the target divisor zero. Keep any remaining symbols until cancellation is complete."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $2 m$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $2 m$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $2 m$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $2 m$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $2 m$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $2 m$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-m29",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-25",
      "source": "卷二練習 [HKDSE 2018 Paper 2 Q8]",
      "stem": {
       "zh": "設 $f(x)=x^10+ax^5+b$，其中參數為常數。已知 $f(1)=0$，求 $f(-1)$（即題述目標餘式或函數值）。",
       "en": "Let $f(x) = x^10 + ax^5 + b$, where $a$ and $b$ are constants. If $f(x)$ is divisible by $x - 1$, find the remainder when $f(x)$ is divided by $x + 1$."
      },
      "review": null,
      "options": {
       "A": "0",
       "B": "2b",
       "C": "2b + 2",
       "D": "-2b - 2"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "a+b+1=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "a=-b-1",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "代入目標零點或所求自變量",
          "en": "Evaluate at the target point"
         },
         "math": "R=f(-1)=2b+2",
         "zh": "先用已知因式條件消去常數，再代入目標除式的零點；若剩餘參數會抵消，保留符號算到最後即可。",
         "en": "Eliminate the constant with the known factor condition, then evaluate at the target divisor zero. Keep any remaining symbols until cancellation is complete."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $2 b + 2$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $2 b + 2$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $2 b + 2$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $2 b + 2$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $2 b + 2$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $2 b + 2$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m30",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-26",
      "source": "卷二練習 [HKDSE 2023 Paper 2 Q9]",
      "stem": {
       "zh": "設 $f(x)=ax^3+bx-2$，其中參數為常數。已知 $f(3)=0$，求 $f(-3)$（即題述目標餘式或函數值）。",
       "en": "Let $f(x) = ax^3 + bx - 2$, where $a$ and $b$ are constants. If $x - 3$ is a factor of $f(x)$, find the remainder when $f(x)$ is divided by $x + 3$."
      },
      "review": null,
      "options": {
       "A": "-4",
       "B": "0",
       "C": "2",
       "D": "4"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "27a+3b-2=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "b=\\frac{2}{3}-9a",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "代入目標零點或所求自變量",
          "en": "Evaluate at the target point"
         },
         "math": "R=f(-3)=-4",
         "zh": "先用已知因式條件消去常數，再代入目標除式的零點；若剩餘參數會抵消，保留符號算到最後即可。",
         "en": "Eliminate the constant with the known factor condition, then evaluate at the target divisor zero. Keep any remaining symbols until cancellation is complete."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $-4$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $-4$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $-4$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $-4$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $-4$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $-4$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m31",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-27",
      "source": "卷二練習 [HKDSE 2023 Paper 2 Q9]",
      "stem": {
       "zh": "設 $g(x)=ax^6+8x^3+b$，其中參數為常數。已知 $g(-1/2)=0$，求 $g(1/2)$（即題述目標餘式或函數值）。",
       "en": "Let $g(x) = ax^6 + 8x^3 + b$, where $a$ and $b$ are constants. If $g(x)$ is divisible MCQ ANSWER SHEET MCQ ANSWER SHEET by $2x + 1$, find the remainder when $g(x)$ is divided by $2x - 1$."
      },
      "review": null,
      "options": {
       "A": "-2",
       "B": "-1",
       "C": "1",
       "D": "2"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "\\frac{a}{64}+b-1=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "b=1-\\frac{a}{64}",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "代入目標零點或所求自變量",
          "en": "Evaluate at the target point"
         },
         "math": "R=g(\\frac{1}{2})=2",
         "zh": "先用已知因式條件消去常數，再代入目標除式的零點；若剩餘參數會抵消，保留符號算到最後即可。",
         "en": "Eliminate the constant with the known factor condition, then evaluate at the target divisor zero. Keep any remaining symbols until cancellation is complete."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $2$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $2$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $2$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $2$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $2$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $2$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "D",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-m32",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-28",
      "source": "卷二練習 [HKDSE 2022 Paper 2 Q9]",
      "stem": {
       "zh": "設 $g(x)=x^2-px-q$，其中參數為常數。已知 $g(-p)=0$，求 $g(p)$（即題述目標餘式或函數值）。",
       "en": "Let $g(x) = x^2 - px - q$, where $p$ and $q$ are constants. If $g(x)$ is divisible by $x + p$, find the remainder when $g(x)$ is divided by $x - p$."
      },
      "review": null,
      "options": {
       "A": "-2p^2",
       "B": "0",
       "C": "p^2",
       "D": "2p^2"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "2p^{2}-q=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "q=2p^{2}",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "代入目標零點或所求自變量",
          "en": "Evaluate at the target point"
         },
         "math": "R=g(p)=-2p^{2}",
         "zh": "先用已知因式條件消去常數，再代入目標除式的零點；若剩餘參數會抵消，保留符號算到最後即可。",
         "en": "Eliminate the constant with the known factor condition, then evaluate at the target divisor zero. Keep any remaining symbols until cancellation is complete."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $- 2 p^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $- 2 p^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $- 2 p^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $- 2 p^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $- 2 p^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $- 2 p^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m33",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-29",
      "source": "卷二練習 [HKDSE 2022 Paper 2 Q9]",
      "stem": {
       "zh": "設 $p(x)=x^2+3ax+b$，其中參數為常數。已知 $p(-2a)=0$，求 $p(2a)$（即題述目標餘式或函數值）。",
       "en": "Let $p(x) = x^2 + 3ax + b$, where $a$ and $b$ are constants. If $p(x)$ is divisible by $x + 2a$, find the remainder when $p(x)$ is divided by $x - 2a$."
      },
      "review": null,
      "options": {
       "A": "-2a^2",
       "B": "2a^2",
       "C": "8a^2",
       "D": "12a^2"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "-2a^{2}+b=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "b=2a^{2}",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "代入目標零點或所求自變量",
          "en": "Evaluate at the target point"
         },
         "math": "R=p(2a)=12a^{2}",
         "zh": "先用已知因式條件消去常數，再代入目標除式的零點；若剩餘參數會抵消，保留符號算到最後即可。",
         "en": "Eliminate the constant with the known factor condition, then evaluate at the target divisor zero. Keep any remaining symbols until cancellation is complete."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $12 a^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $12 a^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $12 a^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $12 a^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $12 a^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $12 a^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m34",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-30",
      "source": "卷二練習 [HKCEE 2004 Paper 2 Q40]",
      "stem": {
       "zh": "若 $x^3-5x-12$ 可被 $x^2+3x+k$ 整除，求常數 $k$。",
       "en": "Let $k$ be a constant. If $f(x) = x^3 - 5x - 12$ is divisible by $x^2 + 3x + k$, then $k =$"
      },
      "review": null,
      "options": {
       "A": "-4",
       "B": "-3",
       "C": "3",
       "D": "4"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "用長除法整理餘式",
          "en": "Find the polynomial remainder"
         },
         "math": "R(x)=3k+x(4-k)-12",
         "zh": "除式是二次式，餘式至多是一次式；整除要求餘式每個係數同時為零。",
         "en": "A quadratic divisor leaves at most a linear remainder. Divisibility requires every remainder coefficient to vanish."
        },
        {
         "title": {
          "zh": "令餘式所有係數為零",
          "en": "Set every remainder coefficient to zero"
         },
         "math": "k=4",
         "zh": "解係數條件後，再代入原除式驗算整除；不能只令餘式在某一點為零。",
         "en": "Solve all coefficient conditions and verify exact division, rather than making the remainder zero at a single point."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。 本題逐步運算後應得到 $k=4$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers. The calculation gives $k=4$; check every sign and required factor.",
         "nudge": {
          "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
          "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。 本題逐步運算後應得到 $k=4$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers. The calculation gives $k=4$; check every sign and required factor.",
         "nudge": {
          "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
          "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。 本題逐步運算後應得到 $k=4$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers. The calculation gives $k=4$; check every sign and required factor.",
         "nudge": {
          "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
          "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
         }
        }
       ],
       "tip": {
        "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
        "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "D",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-m35",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-31",
      "source": "卷二練習 [HKCEE 2004 Paper 2 Q40]",
      "stem": {
       "zh": "若 $2x^3-11x^2+3$ 可被 $x^2+m*x+3$ 整除，求常數 $m$。",
       "en": "Let $m$ be a constant. If $g(x) = 2x^3 - 11x^2 + 3$ is divisible by $x^2 + mx + 3$, then $m =$"
      },
      "review": null,
      "options": {
       "A": "-6",
       "B": "-2",
       "C": "2",
       "D": "6"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "用長除法整理餘式",
          "en": "Find the polynomial remainder"
         },
         "math": "R(x)=6m+x(2m^{2}+11m-6)+36",
         "zh": "除式是二次式，餘式至多是一次式；整除要求餘式每個係數同時為零。",
         "en": "A quadratic divisor leaves at most a linear remainder. Divisibility requires every remainder coefficient to vanish."
        },
        {
         "title": {
          "zh": "令餘式所有係數為零",
          "en": "Set every remainder coefficient to zero"
         },
         "math": "m=-6",
         "zh": "解係數條件後，再代入原除式驗算整除；不能只令餘式在某一點為零。",
         "en": "Solve all coefficient conditions and verify exact division, rather than making the remainder zero at a single point."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。 本題逐步運算後應得到 $m=-6$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers. The calculation gives $m=-6$; check every sign and required factor.",
         "nudge": {
          "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
          "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。 本題逐步運算後應得到 $m=-6$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers. The calculation gives $m=-6$; check every sign and required factor.",
         "nudge": {
          "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
          "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。 本題逐步運算後應得到 $m=-6$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers. The calculation gives $m=-6$; check every sign and required factor.",
         "nudge": {
          "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
          "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
         }
        }
       ],
       "tip": {
        "zh": "每次先用最高次項相除，乘回整個除式，再整組相減；缺少的次方要補零。",
        "en": "Divide the leading terms, multiply the entire divisor, then subtract the whole product. Insert zero coefficients for missing powers."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m36",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-32",
      "source": "卷二練習 [HKCEE 2001 Paper 2 Q48]",
      "stem": {
       "zh": "設 $f(x)=x^3-3x^2+ax+b$，且 $x-(1)$, $x-(-2)$ 均是因式。完全分解 $f(x)$。",
       "en": "Let $f(x) = x^3 - 3x^2 + ax + b$, where $a$ and $b$ are constants. If $f(x)$ is MCQ ANSWER SHEET MCQ ANSWER SHEET divisible by $x - 1$ and $x + 2, f(x)$ can be factorized as"
      },
      "review": null,
      "options": {
       "A": "(x - 1)(x + 2)(x + 4)",
       "B": "(x - 1)(x + 2)(x - 4)",
       "C": "(x - 1)(x - 2)(x + 2)",
       "D": "(x - 1)(x + 2)^2"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "a+b-2=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "-2a+b-20=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "a=-6,\\quad b=8",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "完全分解並重新展開驗算",
          "en": "Factor completely and expand to check"
         },
         "math": "f(x)=(x-4)(x-1)(x+2)",
         "zh": "已知兩個一次因式後，可求剩餘一次因式；展開所得乘積核對全部係數。",
         "en": "Use the two known linear factors to obtain the remaining factor, then expand to verify every coefficient."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先分解，再用二次因式的判別式分類；非實根不是無理根。 本題逐步運算後應得到 $(x - 4) (x - 1) (x + 2)$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots. The calculation gives $(x - 4) (x - 1) (x + 2)$; check every sign and required factor.",
         "nudge": {
          "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
          "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先分解，再用二次因式的判別式分類；非實根不是無理根。 本題逐步運算後應得到 $(x - 4) (x - 1) (x + 2)$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots. The calculation gives $(x - 4) (x - 1) (x + 2)$; check every sign and required factor.",
         "nudge": {
          "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
          "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先分解，再用二次因式的判別式分類；非實根不是無理根。 本題逐步運算後應得到 $(x - 4) (x - 1) (x + 2)$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots. The calculation gives $(x - 4) (x - 1) (x + 2)$; check every sign and required factor.",
         "nudge": {
          "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
          "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
         }
        }
       ],
       "tip": {
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m37",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-33",
      "source": "卷二練習 [HKCEE 2001 Paper 2 Q48]",
      "stem": {
       "zh": "設 $f(x)=x^3+ax^2-24x+b$，且 $x-(-3)$, $x-(6)$ 均是因式。完全分解 $f(x)$。",
       "en": "Let $g(x) = x^3 + ax^2 - 24x + b$, where $a$ and $b$ are constants. If $g(x)$ is divisible by $x + 3$ and $x - 6, g(x)$ can be factorized as"
      },
      "review": null,
      "options": {
       "A": "(x - 2)(x + 3)(x - 6)",
       "B": "(x + 2)(x + 3)(x - 6)",
       "C": "(x + 3)(x - 6)(x - 14)",
       "D": "(x + 3)(x - 6)(x + 14)"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "9a+b+45=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "把條件化成係數或求值等式",
          "en": "Convert a condition into a coefficient or evaluation equation"
         },
         "math": "36a+b+72=0",
         "zh": "若是整除條件，用因式定理令對應函數值等於零；若已知餘式，就令函數值等於該餘式。恆等式則比較同次項係數。",
         "en": "For divisibility, set the corresponding function value to zero. For a known remainder, equate the function value to it. For an identity, compare coefficients of like powers."
        },
        {
         "title": {
          "zh": "解聯立條件並代回核對",
          "en": "Solve the conditions and substitute back"
         },
         "math": "a=-1,\\quad b=-36",
         "zh": "聯立所得到的條件，逐個求常數；完成後把這一組值代回每條原條件，不能只檢查其中一條。",
         "en": "Solve the conditions together. Substitute the resulting constants into every original condition, not just one equation."
        },
        {
         "title": {
          "zh": "完全分解並重新展開驗算",
          "en": "Factor completely and expand to check"
         },
         "math": "f(x)=(x-6)(x+2)(x+3)",
         "zh": "已知兩個一次因式後，可求剩餘一次因式；展開所得乘積核對全部係數。",
         "en": "Use the two known linear factors to obtain the remaining factor, then expand to verify every coefficient."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先分解，再用二次因式的判別式分類；非實根不是無理根。 本題逐步運算後應得到 $(x - 6) (x + 2) (x + 3)$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots. The calculation gives $(x - 6) (x + 2) (x + 3)$; check every sign and required factor.",
         "nudge": {
          "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
          "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先分解，再用二次因式的判別式分類；非實根不是無理根。 本題逐步運算後應得到 $(x - 6) (x + 2) (x + 3)$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots. The calculation gives $(x - 6) (x + 2) (x + 3)$; check every sign and required factor.",
         "nudge": {
          "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
          "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先分解，再用二次因式的判別式分類；非實根不是無理根。 本題逐步運算後應得到 $(x - 6) (x + 2) (x + 3)$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots. The calculation gives $(x - 6) (x + 2) (x + 3)$; check every sign and required factor.",
         "nudge": {
          "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
          "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
         }
        }
       ],
       "tip": {
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "B",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-w04",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 1,
      "code": "LV1-08",
      "source": "課前練習",
      "stem": {
       "zh": "求 $x^2+2x+3$ 除以 $x+1$ 的餘式。",
       "en": "Find the remainder when $x^2+2x+3$ is divided by $x+1$ ."
      },
      "review": null,
      "options": {
       "A": "2",
       "B": "3",
       "C": "1",
       "D": "4"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "先令除式等於零",
          "en": "Find the zero of the divisor"
         },
         "math": "x+1=0\\quad\\Rightarrow\\quad x=-1",
         "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
         "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
        },
        {
         "title": {
          "zh": "以對應的函數值求餘式",
          "en": "Evaluate the polynomial for the remainder"
         },
         "math": "R=f(-1)=2",
         "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
         "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $2$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $2$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $2$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $2$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $2$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $2$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-w05",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 1,
      "code": "LV1-09",
      "source": "課前練習",
      "stem": {
       "zh": "求 $2x^2-3x+1$ 除以 $2x-1$ 的餘式。",
       "en": "Find the remainder when $2x^2-3x+1$ is divided by $2x-1$ ."
      },
      "review": null,
      "options": {
       "A": "0",
       "B": "1",
       "C": "-1",
       "D": "2"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "先令除式等於零",
          "en": "Find the zero of the divisor"
         },
         "math": "2x-1=0\\quad\\Rightarrow\\quad x=\\frac{1}{2}",
         "zh": "餘式定理要代入令除式為零的數；除以某個一次式時，不是直接抄它的常數項。",
         "en": "Substitute the number making the linear divisor zero. It is not simply the constant term printed in that divisor."
        },
        {
         "title": {
          "zh": "以對應的函數值求餘式",
          "en": "Evaluate the polynomial for the remainder"
         },
         "math": "R=f(\\frac{1}{2})=0",
         "zh": "把這個數代入多項式的每一項，保留負數括號及次方；所得常數就是一次除式的餘式。",
         "en": "Substitute into every term, preserving signs and powers. This constant is the remainder for division by the linear expression."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $0$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $0$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $0$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $0$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。 本題逐步運算後應得到 $0$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder. The calculation gives $0$; check every sign and required factor.",
         "nudge": {
          "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
          "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
         }
        }
       ],
       "tip": {
        "zh": "先令除式等於零，再代入；整除用餘式為零，已知餘式則用指定的值。",
        "en": "Find the zero of the divisor, then substitute. Divisibility means zero remainder; otherwise use the stated remainder."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-w06",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 1,
      "code": "LV1-10",
      "source": "課前練習",
      "stem": {
       "zh": "方程 $(x-2)(x^2+1)=0$ 有多少個實根？",
       "en": "How many real roots does $(x-2)(x^2+1)=0$ have?"
      },
      "review": null,
      "options": {
       "A": "0",
       "B": "1",
       "C": "2",
       "D": "3"
      },
      "solution": {
       "concepts": [
        "ws06-c4",
        "ws06-c5",
        "ws06-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把多項式分解成一次及二次因式",
          "en": "Split into linear and quadratic factors"
         },
         "math": "f(x)=(x-2)(x^{2}+1)",
         "zh": "先保留每個因式，包括可能給出零根的因式；每個一次因式給出一個根，二次因式則再看判別式。",
         "en": "Keep every factor, including any factor giving zero. Each linear factor gives a root; classify each quadratic factor by its discriminant."
        },
        {
         "title": {
          "zh": "解一次因式",
          "en": "Solve the linear factor"
         },
         "math": "x-2=0\\quad\\Rightarrow\\quad x=2",
         "zh": "把一次因式等於零，解出這個根；整數及兩個整數之比都屬有理數。",
         "en": "Set the linear factor to zero. Integers and ratios of integers are rational numbers."
        },
        {
         "title": {
          "zh": "以判別式分類二次因式的根",
          "en": "Classify the quadratic roots"
         },
         "math": "x^{2}+1=0\n\\Delta=(0)^2-4(1)(1)=-4",
         "zh": "先看判別式的正負。負數代表非實根，不可把非實根叫作無理根；正數而不是有理數的平方才給出兩個無理實根。",
         "en": "Check the discriminant sign. Negative means nonreal roots, not irrational roots. A positive nonsquare rational discriminant gives two irrational real roots."
        },
        {
         "title": {
          "zh": "回到題目所問作結論",
          "en": "Answer the stated claim or root count"
         },
         "math": "1",
         "zh": "按題目要求數有理根、實根或判斷全部根的性質；無理根一定是實數，非實根要分開處理。",
         "en": "Count the requested rational or real roots, or assess the claim about every root. Irrational numbers are real; nonreal roots form a different category."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先分解，再用二次因式的判別式分類；非實根不是無理根。 本題逐步運算後應得到 $1$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots. The calculation gives $1$; check every sign and required factor.",
         "nudge": {
          "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
          "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先分解，再用二次因式的判別式分類；非實根不是無理根。 本題逐步運算後應得到 $1$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots. The calculation gives $1$; check every sign and required factor.",
         "nudge": {
          "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
          "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先分解，再用二次因式的判別式分類；非實根不是無理根。 本題逐步運算後應得到 $1$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots. The calculation gives $1$; check every sign and required factor.",
         "nudge": {
          "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
          "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
         }
        }
       ],
       "tip": {
        "zh": "先分解，再用二次因式的判別式分類；非實根不是無理根。",
        "en": "Factor first, then classify quadratic roots by the discriminant. Nonreal roots are not irrational roots."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "B",
      "verify": "checked"
     }
    ]
   ]
  },
  {
   "id": "ws06-3",
   "title": {
    "zh": "公因式、公倍式與分式",
    "en": "HCF, LCM and rational operations"
   },
   "cards": [
    {
     "id": "ws06-c7",
     "topic": "ws06",
     "title": {
      "zh": "最高公因式與最低公倍式",
      "en": "Highest common factor and lowest common multiple"
     },
     "goal": {
      "zh": "先完全分解每式。最高公因式取各因式共同的最低次方，最低公倍式取所有因式的最高次方；數字係數也要計算。",
      "en": "Factor every expression completely. The HCF uses minimum common powers; the LCM uses maximum powers of every factor. Include numerical coefficients."
     },
     "body": {
      "zh": "先完全分解每式。最高公因式取各因式共同的最低次方，最低公倍式取所有因式的最高次方；數字係數也要計算。{{math:0}}",
      "en": "Factor every expression completely. The HCF uses minimum common powers; the LCM uses maximum powers of every factor. Include numerical coefficients.{{math:0}}"
     },
     "math": [
      "6x^2y=2\\cdot3\\cdot x^2y\n9xy^3=3^2xy^3\nH=3xy,\\quad L=18x^2y^3"
     ],
     "warn": {
      "zh": "沒有出現的因式視為零次方；第三式必須同時符合公因式及公倍式的限制。",
      "en": "An absent factor has exponent zero. A missing third expression must satisfy both HCF and LCM constraints."
     },
     "vocab": [
      {
       "zh": "最低公倍式",
       "en": "lowest common multiple"
      }
     ],
     "recall": {
      "prompt": {
       "zh": "求 $x^2y$ 與 $xy^3$ 的最低公倍式。",
       "en": "Find the LCM of $x^2y$ and $xy^3$."
      },
      "options": [
       {
        "math": "xy"
       },
       {
        "math": "x^3y^4"
       },
       {
        "math": "x^2y^3"
       }
      ],
      "answer": 2,
      "explanation": {
       "zh": "按本卡的規則逐步計算，正確結果是 $x^2y^3$。沒有出現的因式視為零次方；第三式必須同時符合公因式及公倍式的限制。",
       "en": "Apply the rule in this card to obtain $x^2y^3$. An absent factor has exponent zero. A missing third expression must satisfy both HCF and LCM constraints."
      }
     }
    },
    {
     "id": "ws06-c8",
     "topic": "ws06",
     "title": {
      "zh": "分式運算與原來的定義域",
      "en": "Rational operations and original domains"
     },
     "goal": {
      "zh": "加減先通分，乘法先分解，除法改成乘倒數。只能約去整個因式，並保留原分母及除式分子不為零的限制。",
      "en": "Use a common denominator for sums, factor before products, and invert for division. Cancel only whole factors. Retain exclusions from original denominators and the divisor numerator."
     },
     "body": {
      "zh": "加減先通分，乘法先分解，除法改成乘倒數。只能約去整個因式，並保留原分母及除式分子不為零的限制。{{math:0}}",
      "en": "Use a common denominator for sums, factor before products, and invert for division. Cancel only whole factors. Retain exclusions from original denominators and the divisor numerator.{{math:0}}"
     },
     "math": [
      "\\frac{x^2-1}{x-1}=x+1,\\quad x\\ne1\n\\frac AB\\div\\frac CD=\\frac{AD}{BC},\\quad B,C,D\\ne0"
     ],
     "warn": {
      "zh": "約簡後分母消失，不會令原本排除的值重新有效；減法的負號作用於整個分子。",
      "en": "Cancellation does not restore an excluded input. A subtraction sign applies to the entire second numerator."
     },
     "vocab": [
      {
       "zh": "定義限制",
       "en": "domain restrictions"
      }
     ],
     "recall": {
      "prompt": {
       "zh": "化簡 $\\frac{x^2-4}{x-2}$，原有甚麼限制？",
       "en": "After simplifying $\\frac{x^2-4}{x-2}$, what restriction remains?"
      },
      "options": [
       {
        "math": "x\\ne-2"
       },
       {
        "math": "x\\ne2"
       },
       {
        "math": "x\\ne0"
       }
      ],
      "answer": 1,
      "explanation": {
       "zh": "按本卡的規則逐步計算，正確結果是 $x\\ne2$。約簡後分母消失，不會令原本排除的值重新有效；減法的負號作用於整個分子。",
       "en": "Apply the rule in this card to obtain $x\\ne2$. Cancellation does not restore an excluded input. A subtraction sign applies to the entire second numerator."
      }
     }
    }
   ],
   "long": [
    {
     "id": "eph-ws06-key16",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E35",
     "source": "重點例題",
     "stem": {
      "zh": "求 $a^{2} b^{3}$, $a^{4} b c^{2}$ 的最高公因式及最低公倍式。",
      "en": "Find the HCF and LCM of $a^{2} b^{3}$ , $a^{4} b c^{2}$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先把每式分解成不可再分的因式",
         "en": "Factor each expression completely"
        },
        "math": "a^{2}b^{3}=a^{2}b^{3}\na^{4}b c^{2}=a^{4}b c^{2}",
        "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
        "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
       },
       {
        "title": {
         "zh": "公因式取最低次，公倍式取最高次",
         "en": "Use minimum exponents for HCF and maximum for LCM"
        },
        "math": "H=a^{2}b\nL=a^{4}b^{3}c^{2}",
        "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
        "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
       "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "H=a^{2} b,\\quad L=a^{4} b^{3} c^{2} + 2",
        "H=a^{2} b,\\quad L=a^{4} b^{3} c^{2}",
        "H=a^{2} b,\\quad L=a^{4} b^{3} c^{2} + 1",
        "H=a^{2} b,\\quad L=a^{4} b^{3} c^{2} - 1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key17",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E36",
     "source": "重點例題",
     "stem": {
      "zh": "求 $2 x^{2} y z^{5}$, $8 x^{3} y^{4} z^{2}$, $6 x^{4} y^{2}$ 的最高公因式及最低公倍式。",
      "en": "Find the HCF and LCM of $2 x^{2} y z^{5}$ , $8 x^{3} y^{4} z^{2}$ , $6 x^{4} y^{2}$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先把每式分解成不可再分的因式",
         "en": "Factor each expression completely"
        },
        "math": "2x^{2}y z^{5}=2x^{2}y z^{5}\n8x^{3}y^{4}z^{2}=8x^{3}y^{4}z^{2}\n6x^{4}y^{2}=6x^{4}y^{2}",
        "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
        "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
       },
       {
        "title": {
         "zh": "公因式取最低次，公倍式取最高次",
         "en": "Use minimum exponents for HCF and maximum for LCM"
        },
        "math": "H=2x^{2}y\nL=24x^{4}y^{4}z^{5}",
        "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
        "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
       "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "H=2 x^{2} y,\\quad L=24 x^{4} y^{4} z^{5} + 2",
        "H=2 x^{2} y,\\quad L=24 x^{4} y^{4} z^{5}",
        "H=2 x^{2} y,\\quad L=24 x^{4} y^{4} z^{5} + 1",
        "H=2 x^{2} y,\\quad L=24 x^{4} y^{4} z^{5} - 1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key18",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E38",
     "source": "重點例題",
     "stem": {
      "zh": "化簡 $\\frac{3x+6}{x^2-2x-3}\\div\\frac{2x^2+3x-2}{x-3}$。",
      "en": "Simplify $\\frac{3x+6}{x^2-2x-3}\\div\\frac{2x^2+3x-2}{x-3}$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先分解原式的分子與分母",
         "en": "Factor the original numerators and denominators"
        },
        "math": "\\frac{3(x+2)}{(x-3)(x+1)}\\div\\frac{(x+2)(2x-1)}{x-3}",
        "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
        "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
       },
       {
        "title": {
         "zh": "通分，或把除法改成乘倒數",
         "en": "Use a common denominator, or invert the divisor"
        },
        "math": "\\frac{3x+6}{x^{2}-2x-3}\\times\\frac{x-3}{2x^{2}+3x-2}",
        "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
        "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
       },
       {
        "title": {
         "zh": "合併分子並約去整個共同因式",
         "en": "Combine numerators and cancel whole common factors"
        },
        "math": "\\frac{3(x-3)(x+2)}{(x-3)(x+1)(x+2)(2x-1)}=\\frac{3}{2x^{2}+x-1}",
        "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
        "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
       },
       {
        "title": {
         "zh": "保留原式的定義限制",
         "en": "Keep the original domain restrictions"
        },
        "math": "x\\notin\\{-2,-1,\\frac{1}{2},3\\}",
        "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
        "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
       "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "2 + \\frac{3}{2 x^{2} + x - 1}",
        "\\frac{3}{2 x^{2} + x - 1}",
        "1 + \\frac{3}{2 x^{2} + x - 1}",
        "-1 + \\frac{3}{2 x^{2} + x - 1}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key19",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E39",
     "source": "重點例題",
     "stem": {
      "zh": "化簡 $\\frac{2}{x+2}-\\frac{6}{x^2+7x+10}$。",
      "en": "Simplify $\\frac{2}{x+2}-\\frac{6}{x^2+7x+10}$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先分解原式的分子與分母",
         "en": "Factor the original numerators and denominators"
        },
        "math": "\\frac{2}{x+2}-\\frac{6}{(x+2)(x+5)}",
        "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
        "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
       },
       {
        "title": {
         "zh": "通分，或把除法改成乘倒數",
         "en": "Use a common denominator, or invert the divisor"
        },
        "math": "\\frac{(2)(x+5)-(6)(1)}{(x+2)(x+5)}",
        "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
        "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
       },
       {
        "title": {
         "zh": "合併分子並約去整個共同因式",
         "en": "Combine numerators and cancel whole common factors"
        },
        "math": "\\frac{2(x+2)}{(x+2)(x+5)}=\\frac{2}{x+5}",
        "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
        "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
       },
       {
        "title": {
         "zh": "保留原式的定義限制",
         "en": "Keep the original domain restrictions"
        },
        "math": "x\\notin\\{-5,-2\\}",
        "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
        "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
       "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "2 + \\frac{2}{x + 5}",
        "\\frac{2}{x + 5}",
        "1 + \\frac{2}{x + 5}",
        "-1 + \\frac{2}{x + 5}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key20",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E40",
     "source": "重點例題",
     "stem": {
      "zh": "化簡 $\\frac{2x-1}{-3x^2+x+2}\\times\\frac{3x^2-10x-8}{x-4}$。",
      "en": "Simplify $\\frac{2x-1}{-3x^2+x+2}\\times\\frac{3x^2-10x-8}{x-4}$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先分解原式的分子與分母",
         "en": "Factor the original numerators and denominators"
        },
        "math": "\\frac{2x-1}{-(x-1)(3x+2)}\\times\\frac{(x-4)(3x+2)}{x-4}",
        "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
        "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
       },
       {
        "title": {
         "zh": "通分，或把除法改成乘倒數",
         "en": "Use a common denominator, or invert the divisor"
        },
        "math": "\\frac{(2x-1)(3x^{2}-10x-8)}{(-3x^{2}+x+2)(x-4)}",
        "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
        "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
       },
       {
        "title": {
         "zh": "合併分子並約去整個共同因式",
         "en": "Combine numerators and cancel whole common factors"
        },
        "math": "\\frac{(x-4)(2x-1)(3x+2)}{-(x-4)(x-1)(3x+2)}=\\frac{1-2x}{x-1}",
        "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
        "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
       },
       {
        "title": {
         "zh": "保留原式的定義限制",
         "en": "Keep the original domain restrictions"
        },
        "math": "x\\notin\\{-\\frac{2}{3},1,4\\}",
        "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
        "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
       "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "\\frac{1 - 2 x}{x - 1} + 2",
        "\\frac{1 - 2 x}{x - 1}",
        "\\frac{1 - 2 x}{x - 1} + 1",
        "\\frac{1 - 2 x}{x - 1} - 1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key21",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E41",
     "source": "重點例題",
     "stem": {
      "zh": "化簡 $\\frac{1}{2x^2-x-3}+\\frac{1}{x^2+2x+1}$。",
      "en": "Simplify $\\frac{1}{2x^2-x-3}+\\frac{1}{x^2+2x+1}$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先分解原式的分子與分母",
         "en": "Factor the original numerators and denominators"
        },
        "math": "\\frac{1}{(x+1)(2x-3)}+\\frac{1}{(x+1)^{2}}",
        "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
        "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
       },
       {
        "title": {
         "zh": "通分，或把除法改成乘倒數",
         "en": "Use a common denominator, or invert the divisor"
        },
        "math": "\\frac{(1)(x+1)+(1)(2x-3)}{(x+1)^{2}(2x-3)}",
        "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
        "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
       },
       {
        "title": {
         "zh": "合併分子並約去整個共同因式",
         "en": "Combine numerators and cancel whole common factors"
        },
        "math": "\\frac{3x-2}{(x+1)^{2}(2x-3)}=\\frac{3x-2}{2x^{3}+x^{2}-4x-3}",
        "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
        "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
       },
       {
        "title": {
         "zh": "保留原式的定義限制",
         "en": "Keep the original domain restrictions"
        },
        "math": "x\\notin\\{-1,\\frac{3}{2}\\}",
        "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
        "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
       "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "\\frac{3 x - 2}{2 x^{3} + x^{2} - 4 x - 3} + 2",
        "\\frac{3 x - 2}{2 x^{3} + x^{2} - 4 x - 3}",
        "\\frac{3 x - 2}{2 x^{3} + x^{2} - 4 x - 3} + 1",
        "\\frac{3 x - 2}{2 x^{3} + x^{2} - 4 x - 3} - 1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-key25",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E37",
     "source": "重點例題",
     "stem": {
      "zh": "求 $a^{4} b^{3} c^{2}$, $a c^{5}$ 的最高公因式及最低公倍式。",
      "en": "Find the HCF and LCM of $a^{4} b^{3} c^{2}$ , $a c^{5}$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先把每式分解成不可再分的因式",
         "en": "Factor each expression completely"
        },
        "math": "a^{4}b^{3}c^{2}=a^{4}b^{3}c^{2}\na c^{5}=a c^{5}",
        "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
        "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
       },
       {
        "title": {
         "zh": "公因式取最低次，公倍式取最高次",
         "en": "Use minimum exponents for HCF and maximum for LCM"
        },
        "math": "H=a c^{2}\nL=a^{4}b^{3}c^{5}",
        "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
        "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
       "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "H=a c^{2},\\quad L=a^{4} b^{3} c^{5} + 2",
        "H=a c^{2},\\quad L=a^{4} b^{3} c^{5}",
        "H=a c^{2},\\quad L=a^{4} b^{3} c^{5} + 1",
        "H=a c^{2},\\quad L=a^{4} b^{3} c^{5} - 1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a30",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E12",
     "source": "基礎練習",
     "stem": {
      "zh": "求下列各式的最高公因式與最低公倍式：$a b^{3}$、$a^{2} b^{2}$。",
      "en": "Find the H.C.F. and L.C.M. of $a b^{3}$ , $a^{2} b^{2}$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先把每式分解成不可再分的因式",
         "en": "Factor each expression completely"
        },
        "math": "a b^{3}=a b^{3}\na^{2}b^{2}=a^{2}b^{2}",
        "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
        "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
       },
       {
        "title": {
         "zh": "公因式取最低次，公倍式取最高次",
         "en": "Use minimum exponents for HCF and maximum for LCM"
        },
        "math": "H=a b^{2}\nL=a^{2}b^{3}",
        "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
        "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
       "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "H=a b^{2},\\quad L=a^{2} b^{3} + 2",
        "H=a b^{2},\\quad L=a^{2} b^{3}",
        "H=a b^{2},\\quad L=a^{2} b^{3} + 1",
        "H=a b^{2},\\quad L=a^{2} b^{3} - 1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a31",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E13",
     "source": "基礎練習",
     "stem": {
      "zh": "求下列各式的最高公因式與最低公倍式：$4 p^{5} q^{3}$、$6 p^{2} q^{4} r^{6}$。",
      "en": "Find the H.C.F. and L.C.M. of $4 p^{5} q^{3}$ , $6 p^{2} q^{4} r^{6}$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先把每式分解成不可再分的因式",
         "en": "Factor each expression completely"
        },
        "math": "4p^{5}q^{3}=4p^{5}q^{3}\n6p^{2}q^{4}r^{6}=6p^{2}q^{4}r^{6}",
        "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
        "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
       },
       {
        "title": {
         "zh": "公因式取最低次，公倍式取最高次",
         "en": "Use minimum exponents for HCF and maximum for LCM"
        },
        "math": "H=2p^{2}q^{3}\nL=12p^{5}q^{4}r^{6}",
        "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
        "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
       "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "H=2 p^{2} q^{3},\\quad L=12 p^{5} q^{4} r^{6} + 2",
        "H=2 p^{2} q^{3},\\quad L=12 p^{5} q^{4} r^{6}",
        "H=2 p^{2} q^{3},\\quad L=12 p^{5} q^{4} r^{6} + 1",
        "H=2 p^{2} q^{3},\\quad L=12 p^{5} q^{4} r^{6} - 1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a32",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E14",
     "source": "基礎練習",
     "stem": {
      "zh": "求下列各式的最高公因式與最低公倍式：$p^{2} q^{5} r$、$p^{2} q r^{3}$、$p^{4} q^{2} r^{2}$。",
      "en": "Find the H.C.F. and L.C.M. of $p^{2} q^{5} r$ , $p^{2} q r^{3}$ , $p^{4} q^{2} r^{2}$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先把每式分解成不可再分的因式",
         "en": "Factor each expression completely"
        },
        "math": "p^{2}q^{5}r=p^{2}q^{5}r\np^{2}q r^{3}=p^{2}q r^{3}\np^{4}q^{2}r^{2}=p^{4}q^{2}r^{2}",
        "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
        "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
       },
       {
        "title": {
         "zh": "公因式取最低次，公倍式取最高次",
         "en": "Use minimum exponents for HCF and maximum for LCM"
        },
        "math": "H=p^{2}q r\nL=p^{4}q^{5}r^{3}",
        "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
        "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
       "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "H=p^{2} q r,\\quad L=p^{4} q^{5} r^{3} + 2",
        "H=p^{2} q r,\\quad L=p^{4} q^{5} r^{3}",
        "H=p^{2} q r,\\quad L=p^{4} q^{5} r^{3} + 1",
        "H=p^{2} q r,\\quad L=p^{4} q^{5} r^{3} - 1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a33",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E15",
     "source": "基礎練習",
     "stem": {
      "zh": "求下列各式的最高公因式與最低公倍式：$9 a^{3} b^{4}$、$6 a b^{2}$、$15 b^{6}$。",
      "en": "Find the H.C.F. and L.C.M. of $9 a^{3} b^{4}$ , $6 a b^{2}$ , $15 b^{6}$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先把每式分解成不可再分的因式",
         "en": "Factor each expression completely"
        },
        "math": "9a^{3}b^{4}=9a^{3}b^{4}\n6a b^{2}=6a b^{2}\n15b^{6}=15b^{6}",
        "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
        "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
       },
       {
        "title": {
         "zh": "公因式取最低次，公倍式取最高次",
         "en": "Use minimum exponents for HCF and maximum for LCM"
        },
        "math": "H=3b^{2}\nL=90a^{3}b^{6}",
        "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
        "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
       "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "H=3 b^{2},\\quad L=90 a^{3} b^{6} + 2",
        "H=3 b^{2},\\quad L=90 a^{3} b^{6}",
        "H=3 b^{2},\\quad L=90 a^{3} b^{6} + 1",
        "H=3 b^{2},\\quad L=90 a^{3} b^{6} - 1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a34",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 1,
     "code": "LV1-E16",
     "source": "基礎練習",
     "stem": {
      "zh": "求下列各式的最高公因式與最低公倍式：$4 x^{2} y z^{4}$、$12 x^{3} z^{4}$、$8 x y^{5} z$。",
      "en": "Find the H.C.F. and L.C.M. of $4 x^{2} y z^{4}$ , $12 x^{3} z^{4}$ , $8 x y^{5} z$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先把每式分解成不可再分的因式",
         "en": "Factor each expression completely"
        },
        "math": "4x^{2}y z^{4}=4x^{2}y z^{4}\n12x^{3}z^{4}=12x^{3}z^{4}\n8x y^{5}z=8x y^{5}z",
        "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
        "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
       },
       {
        "title": {
         "zh": "公因式取最低次，公倍式取最高次",
         "en": "Use minimum exponents for HCF and maximum for LCM"
        },
        "math": "H=4x z\nL=24x^{3}y^{5}z^{4}",
        "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
        "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
       "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "H=4 x z,\\quad L=24 x^{3} y^{5} z^{4} + 2",
        "H=4 x z,\\quad L=24 x^{3} y^{5} z^{4}",
        "H=4 x z,\\quad L=24 x^{3} y^{5} z^{4} + 1",
        "H=4 x z,\\quad L=24 x^{3} y^{5} z^{4} - 1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a35",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E19",
     "source": "基礎練習",
     "stem": {
      "zh": "化簡 $\\frac{4}{3a-8}+\\frac{3}{a+6}$。",
      "en": "Simplify $\\frac{4}{3a-8}+\\frac{3}{a+6}$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先分解原式的分子與分母",
         "en": "Factor the original numerators and denominators"
        },
        "math": "\\frac{4}{3a-8}+\\frac{3}{a+6}",
        "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
        "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
       },
       {
        "title": {
         "zh": "通分，或把除法改成乘倒數",
         "en": "Use a common denominator, or invert the divisor"
        },
        "math": "\\frac{(4)(a+6)+(3)(3a-8)}{(a+6)(3a-8)}",
        "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
        "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
       },
       {
        "title": {
         "zh": "合併分子並約去整個共同因式",
         "en": "Combine numerators and cancel whole common factors"
        },
        "math": "\\frac{13a}{(a+6)(3a-8)}=\\frac{13a}{3a^{2}+10a-48}",
        "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
        "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
       },
       {
        "title": {
         "zh": "保留原式的定義限制",
         "en": "Keep the original domain restrictions"
        },
        "math": "a\\notin\\{-6,\\frac{8}{3}\\}",
        "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
        "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
       "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "\\frac{13 a}{3 a^{2} + 10 a - 48} + 2",
        "\\frac{13 a}{3 a^{2} + 10 a - 48}",
        "\\frac{13 a}{3 a^{2} + 10 a - 48} + 1",
        "\\frac{13 a}{3 a^{2} + 10 a - 48} - 1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a36",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E20",
     "source": "基礎練習",
     "stem": {
      "zh": "化簡 $\\frac{3}{9n+4}-\\frac{2}{6n-5}$。",
      "en": "Simplify $\\frac{3}{9n+4}-\\frac{2}{6n-5}$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先分解原式的分子與分母",
         "en": "Factor the original numerators and denominators"
        },
        "math": "\\frac{3}{9n+4}-\\frac{2}{6n-5}",
        "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
        "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
       },
       {
        "title": {
         "zh": "通分，或把除法改成乘倒數",
         "en": "Use a common denominator, or invert the divisor"
        },
        "math": "\\frac{(3)(6n-5)-(2)(9n+4)}{(6n-5)(9n+4)}",
        "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
        "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
       },
       {
        "title": {
         "zh": "合併分子並約去整個共同因式",
         "en": "Combine numerators and cancel whole common factors"
        },
        "math": "\\frac{-23}{(6n-5)(9n+4)}=-\\frac{23}{54n^{2}-21n-20}",
        "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
        "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
       },
       {
        "title": {
         "zh": "保留原式的定義限制",
         "en": "Keep the original domain restrictions"
        },
        "math": "n\\notin\\{-\\frac{4}{9},\\frac{5}{6}\\}",
        "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
        "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
       "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "2 - \\frac{23}{54 n^{2} - 21 n - 20}",
        "- \\frac{23}{54 n^{2} - 21 n - 20}",
        "1 - \\frac{23}{54 n^{2} - 21 n - 20}",
        "-1 - \\frac{23}{54 n^{2} - 21 n - 20}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a37",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E21",
     "source": "基礎練習",
     "stem": {
      "zh": "化簡 $\\frac{2x-5}{(x-3)^2}+\\frac{2}{3-x}$。",
      "en": "Simplify $\\frac{2x-5}{(x-3)^2}+\\frac{2}{3-x}$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先分解原式的分子與分母",
         "en": "Factor the original numerators and denominators"
        },
        "math": "\\frac{2x-5}{(x-3)^{2}}+\\frac{2}{3-x}",
        "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
        "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
       },
       {
        "title": {
         "zh": "通分，或把除法改成乘倒數",
         "en": "Use a common denominator, or invert the divisor"
        },
        "math": "\\frac{(2x-5)(1)+(2)(3-x)}{(x-3)^{2}}",
        "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
        "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
       },
       {
        "title": {
         "zh": "合併分子並約去整個共同因式",
         "en": "Combine numerators and cancel whole common factors"
        },
        "math": "\\frac{1}{(x-3)^{2}}=\\frac{1}{x^{2}-6x+9}",
        "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
        "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
       },
       {
        "title": {
         "zh": "保留原式的定義限制",
         "en": "Keep the original domain restrictions"
        },
        "math": "x\\notin\\{3\\}",
        "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
        "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
       "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "2 + \\frac{1}{x^{2} - 6 x + 9}",
        "\\frac{1}{x^{2} - 6 x + 9}",
        "1 + \\frac{1}{x^{2} - 6 x + 9}",
        "-1 + \\frac{1}{x^{2} - 6 x + 9}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a38",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E22",
     "source": "基礎練習",
     "stem": {
      "zh": "化簡 $\\frac{2}{(p-1)(p+7)}-\\frac{1}{(p-1)(p+3)}$。",
      "en": "Simplify $\\frac{2}{(p-1)(p+7)}-\\frac{1}{(p-1)(p+3)}$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先分解原式的分子與分母",
         "en": "Factor the original numerators and denominators"
        },
        "math": "\\frac{2}{(p-1)(p+7)}-\\frac{1}{(p-1)(p+3)}",
        "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
        "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
       },
       {
        "title": {
         "zh": "通分，或把除法改成乘倒數",
         "en": "Use a common denominator, or invert the divisor"
        },
        "math": "\\frac{(2)(p+3)-(1)(p+7)}{(p-1)(p+3)(p+7)}",
        "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
        "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
       },
       {
        "title": {
         "zh": "合併分子並約去整個共同因式",
         "en": "Combine numerators and cancel whole common factors"
        },
        "math": "\\frac{p-1}{(p-1)(p+3)(p+7)}=\\frac{1}{p^{2}+10p+21}",
        "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
        "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
       },
       {
        "title": {
         "zh": "保留原式的定義限制",
         "en": "Keep the original domain restrictions"
        },
        "math": "p\\notin\\{-7,-3,1\\}",
        "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
        "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
       "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "2 + \\frac{1}{p^{2} + 10 p + 21}",
        "\\frac{1}{p^{2} + 10 p + 21}",
        "1 + \\frac{1}{p^{2} + 10 p + 21}",
        "-1 + \\frac{1}{p^{2} + 10 p + 21}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a39",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E23",
     "source": "基礎練習",
     "stem": {
      "zh": "化簡 $\\frac{4x^2-x-14}{x-2}\\times\\frac{5x-1}{4x+7}$。",
      "en": "Simplify $\\frac{4x^2-x-14}{x-2}\\times\\frac{5x-1}{4x+7}$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先分解原式的分子與分母",
         "en": "Factor the original numerators and denominators"
        },
        "math": "\\frac{(x-2)(4x+7)}{x-2}\\times\\frac{5x-1}{4x+7}",
        "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
        "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
       },
       {
        "title": {
         "zh": "通分，或把除法改成乘倒數",
         "en": "Use a common denominator, or invert the divisor"
        },
        "math": "\\frac{(4x^{2}-x-14)(5x-1)}{(x-2)(4x+7)}",
        "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
        "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
       },
       {
        "title": {
         "zh": "合併分子並約去整個共同因式",
         "en": "Combine numerators and cancel whole common factors"
        },
        "math": "\\frac{(x-2)(4x+7)(5x-1)}{(x-2)(4x+7)}=5x-1",
        "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
        "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
       },
       {
        "title": {
         "zh": "保留原式的定義限制",
         "en": "Keep the original domain restrictions"
        },
        "math": "x\\notin\\{-\\frac{7}{4},2\\}",
        "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
        "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
       "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "5 x + 1",
        "5 x - 1",
        "5 x",
        "5 x - 2"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a40",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E24",
     "source": "基礎練習",
     "stem": {
      "zh": "化簡 $\\frac{6x^2+12x-18}{x+3}\\div\\frac{12x^2-9x-3}{2x-5}$。",
      "en": "Simplify $\\frac{6x^2+12x-18}{x+3}\\div\\frac{12x^2-9x-3}{2x-5}$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先分解原式的分子與分母",
         "en": "Factor the original numerators and denominators"
        },
        "math": "\\frac{6(x-1)(x+3)}{x+3}\\div\\frac{3(x-1)(4x+1)}{2x-5}",
        "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
        "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
       },
       {
        "title": {
         "zh": "通分，或把除法改成乘倒數",
         "en": "Use a common denominator, or invert the divisor"
        },
        "math": "\\frac{6x^{2}+12x-18}{x+3}\\times\\frac{2x-5}{12x^{2}-9x-3}",
        "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
        "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
       },
       {
        "title": {
         "zh": "合併分子並約去整個共同因式",
         "en": "Combine numerators and cancel whole common factors"
        },
        "math": "\\frac{6(x-1)(x+3)(2x-5)}{3(x-1)(x+3)(4x+1)}\n=\\frac{4x-10}{4x+1}",
        "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
        "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
       },
       {
        "title": {
         "zh": "保留原式的定義限制",
         "en": "Keep the original domain restrictions"
        },
        "math": "x\\notin\\{-3,-\\frac{1}{4},1,\\frac{5}{2}\\}",
        "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
        "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
       "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "\\frac{4 x - 10}{4 x + 1} + 2",
        "\\frac{4 x - 10}{4 x + 1}",
        "\\frac{4 x - 10}{4 x + 1} + 1",
        "\\frac{4 x - 10}{4 x + 1} - 1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a41",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E25",
     "source": "基礎練習",
     "stem": {
      "zh": "化簡 $\\frac{5}{m^2-m-6}+\\frac{1}{m+2}$。",
      "en": "Simplify $\\frac{5}{m^2-m-6}+\\frac{1}{m+2}$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先分解原式的分子與分母",
         "en": "Factor the original numerators and denominators"
        },
        "math": "\\frac{5}{(m-3)(m+2)}+\\frac{1}{m+2}",
        "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
        "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
       },
       {
        "title": {
         "zh": "通分，或把除法改成乘倒數",
         "en": "Use a common denominator, or invert the divisor"
        },
        "math": "\\frac{(5)(1)+(1)(m-3)}{(m-3)(m+2)}",
        "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
        "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
       },
       {
        "title": {
         "zh": "合併分子並約去整個共同因式",
         "en": "Combine numerators and cancel whole common factors"
        },
        "math": "\\frac{m+2}{(m-3)(m+2)}=\\frac{1}{m-3}",
        "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
        "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
       },
       {
        "title": {
         "zh": "保留原式的定義限制",
         "en": "Keep the original domain restrictions"
        },
        "math": "m\\notin\\{-2,3\\}",
        "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
        "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
       "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "2 + \\frac{1}{m - 3}",
        "\\frac{1}{m - 3}",
        "1 + \\frac{1}{m - 3}",
        "-1 + \\frac{1}{m - 3}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-a42",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E26",
     "source": "基礎練習",
     "stem": {
      "zh": "化簡 $\\frac{1}{r^2-2r-3}-\\frac{1}{r^2-6r+9}$。",
      "en": "Simplify $\\frac{1}{r^2-2r-3}-\\frac{1}{r^2-6r+9}$ ."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先分解原式的分子與分母",
         "en": "Factor the original numerators and denominators"
        },
        "math": "\\frac{1}{(r-3)(r+1)}-\\frac{1}{(r-3)^{2}}",
        "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
        "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
       },
       {
        "title": {
         "zh": "通分，或把除法改成乘倒數",
         "en": "Use a common denominator, or invert the divisor"
        },
        "math": "\\frac{(1)(r-3)-(1)(r+1)}{(r-3)^{2}(r+1)}",
        "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
        "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
       },
       {
        "title": {
         "zh": "合併分子並約去整個共同因式",
         "en": "Combine numerators and cancel whole common factors"
        },
        "math": "\\frac{-4}{(r-3)^{2}(r+1)}=-\\frac{4}{r^{3}-5r^{2}+3r+9}",
        "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
        "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
       },
       {
        "title": {
         "zh": "保留原式的定義限制",
         "en": "Keep the original domain restrictions"
        },
        "math": "r\\notin\\{-1,3\\}",
        "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
        "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
       "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "2 - \\frac{4}{r^{3} - 5 r^{2} + 3 r + 9}",
        "- \\frac{4}{r^{3} - 5 r^{2} + 3 r + 9}",
        "1 - \\frac{4}{r^{3} - 5 r^{2} + 3 r + 9}",
        "-1 - \\frac{4}{r^{3} - 5 r^{2} + 3 r + 9}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b01",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E27",
     "source": "卷一練習 [HKDSE 2022 Paper 1 Q3, HKDSE 2019 Paper 1 Q2, HKDSE 2016 Paper 1 Q3]",
     "stem": {
      "zh": "化簡 $\\frac{4}{a+6}+\\frac{6}{4a-9}$。",
      "en": "Simplify $\\frac{4}{a+6}+\\frac{6}{4a-9}$ ."
     },
     "review": null,
     "marks": 3,
     "kind": "long",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先分解原式的分子與分母",
         "en": "Factor the original numerators and denominators"
        },
        "math": "\\frac{4}{a+6}+\\frac{6}{4a-9}",
        "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
        "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
       },
       {
        "title": {
         "zh": "通分，或把除法改成乘倒數",
         "en": "Use a common denominator, or invert the divisor"
        },
        "math": "\\frac{(4)(4a-9)+(6)(a+6)}{(a+6)(4a-9)}",
        "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
        "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "合併分子並約去整個共同因式",
         "en": "Combine numerators and cancel whole common factors"
        },
        "math": "\\frac{22a}{(a+6)(4a-9)}=\\frac{22a}{4a^{2}+15a-54}",
        "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
        "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well.",
        "marking": "(1M + 1A)"
       },
       {
        "title": {
         "zh": "保留原式的定義限制",
         "en": "Keep the original domain restrictions"
        },
        "math": "a\\notin\\{-6,\\frac{9}{4}\\}",
        "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
        "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
       "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "\\frac{22 a}{4 a^{2} + 15 a - 54} + 2",
        "\\frac{22 a}{4 a^{2} + 15 a - 54}",
        "\\frac{22 a}{4 a^{2} + 15 a - 54} + 1",
        "\\frac{22 a}{4 a^{2} + 15 a - 54} - 1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b02",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E28",
     "source": "卷一練習 [HKDSE 2022 Paper 1 Q3, HKDSE 2019 Paper 1 Q2, HKDSE 2016 Paper 1 Q3]",
     "stem": {
      "zh": "化簡 $\\frac{2}{5x-4}-\\frac{3}{7x-6}$。",
      "en": "Simplify $\\frac{2}{5x-4}-\\frac{3}{7x-6}$ ."
     },
     "review": null,
     "marks": 3,
     "kind": "long",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先分解原式的分子與分母",
         "en": "Factor the original numerators and denominators"
        },
        "math": "\\frac{2}{5x-4}-\\frac{3}{7x-6}",
        "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
        "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
       },
       {
        "title": {
         "zh": "通分，或把除法改成乘倒數",
         "en": "Use a common denominator, or invert the divisor"
        },
        "math": "\\frac{(2)(7x-6)-(3)(5x-4)}{(5x-4)(7x-6)}",
        "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
        "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "合併分子並約去整個共同因式",
         "en": "Combine numerators and cancel whole common factors"
        },
        "math": "\\frac{-x}{(5x-4)(7x-6)}=-\\frac{x}{35x^{2}-58x+24}",
        "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
        "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well.",
        "marking": "(1M + 1A)"
       },
       {
        "title": {
         "zh": "保留原式的定義限制",
         "en": "Keep the original domain restrictions"
        },
        "math": "x\\notin\\{\\frac{4}{5},\\frac{6}{7}\\}",
        "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
        "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
       "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "- \\frac{x}{35 x^{2} - 58 x + 24} + 2",
        "- \\frac{x}{35 x^{2} - 58 x + 24}",
        "- \\frac{x}{35 x^{2} - 58 x + 24} + 1",
        "- \\frac{x}{35 x^{2} - 58 x + 24} - 1"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws06-b03",
     "type": "long",
     "topic": "ws06",
     "unit": 3,
     "subtopic": "polynomials",
     "difficulty": 2,
     "code": "LV2-E29",
     "source": "卷一練習 [HKDSE 2022 Paper 1 Q3, HKDSE 2019 Paper 1 Q2, HKDSE 2016 Paper 1 Q3]",
     "stem": {
      "zh": "化簡 $\\frac{3}{1-6k}+\\frac{2}{4k-5}$。",
      "en": "Simplify $\\frac{3}{1-6k}+\\frac{2}{4k-5}$ ."
     },
     "review": null,
     "marks": 3,
     "kind": "long",
     "solution": {
      "concepts": [
       "ws06-c7",
       "ws06-c8"
      ],
      "steps": [
       {
        "title": {
         "zh": "先分解原式的分子與分母",
         "en": "Factor the original numerators and denominators"
        },
        "math": "\\frac{3}{1-6k}+\\frac{2}{4k-5}",
        "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
        "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
       },
       {
        "title": {
         "zh": "通分，或把除法改成乘倒數",
         "en": "Use a common denominator, or invert the divisor"
        },
        "math": "\\frac{(3)(5-4k)+(2)(6k-1)}{(4k-5)(6k-1)}",
        "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
        "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "合併分子並約去整個共同因式",
         "en": "Combine numerators and cancel whole common factors"
        },
        "math": "\\frac{13}{(4k-5)(6k-1)}=\\frac{13}{24k^{2}-34k+5}",
        "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
        "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well.",
        "marking": "(1M + 1A)"
       },
       {
        "title": {
         "zh": "保留原式的定義限制",
         "en": "Keep the original domain restrictions"
        },
        "math": "k\\notin\\{\\frac{1}{6},\\frac{5}{4}\\}",
        "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
        "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
       }
      ],
      "traps": [
       {
        "label": "關鍵檢查",
        "labelEn": "Key check",
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       {
        "label": "驗算原條件",
        "labelEn": "Verify the original conditions",
        "zh": "驗算要回到原式，而不是只驗證最後一行；多條條件時，每一條都必須同時成立。",
        "en": "Check the original expression rather than only the final line. When there are several conditions, all must hold simultaneously."
       }
      ],
      "tip": {
       "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
       "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
      },
      "alt": [
       {
        "name": {
         "zh": "代回原條件驗算",
         "en": "Substitute into the original conditions"
        },
        "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
        "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
       }
      ],
      "reflect": {
       "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
       "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "2 + \\frac{13}{24 k^{2} - 34 k + 5}",
        "\\frac{13}{24 k^{2} - 34 k + 5}",
        "1 + \\frac{13}{24 k^{2} - 34 k + 5}",
        "-1 + \\frac{13}{24 k^{2} - 34 k + 5}"
       ],
       "answer": "B"
      }
     ]
    }
   ],
   "pages": [
    [
     {
      "id": "eph-ws06-cex01",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-47",
      "source": "卷二例題 · HKDSE 2023 Paper 2 Q2",
      "stem": {
       "zh": "化簡 $\\frac{2}{4+3x}-\\frac{1}{4-3x}$。",
       "en": "$\\frac{2}{4+3x}-\\frac{1}{4-3x}$ ="
      },
      "review": null,
      "options": {
       "A": "\\frac{4+3x}{16-9x^2}",
       "B": "\\frac{4-3x}{16-9x^2}",
       "C": "\\frac{4+9x}{16-9x^2}",
       "D": "\\frac{4-9x}{16-9x^2}"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先分解原式的分子與分母",
          "en": "Factor the original numerators and denominators"
         },
         "math": "\\frac{2}{3x+4}-\\frac{1}{4-3x}",
         "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
         "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
        },
        {
         "title": {
          "zh": "通分，或把除法改成乘倒數",
          "en": "Use a common denominator, or invert the divisor"
         },
         "math": "\\frac{(2)(3x-4)-(1)(-3x-4)}{(3x-4)(3x+4)}",
         "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
         "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
        },
        {
         "title": {
          "zh": "合併分子並約去整個共同因式",
          "en": "Combine numerators and cancel whole common factors"
         },
         "math": "\\frac{9x-4}{(3x-4)(3x+4)}=\\frac{9x-4}{9x^{2}-16}",
         "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
         "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
        },
        {
         "title": {
          "zh": "保留原式的定義限制",
          "en": "Keep the original domain restrictions"
         },
         "math": "x\\notin\\{-\\frac{4}{3},\\frac{4}{3}\\}",
         "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
         "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{9 x - 4}{9 x^{2} - 16}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{9 x - 4}{9 x^{2} - 16}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{9 x - 4}{9 x^{2} - 16}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{9 x - 4}{9 x^{2} - 16}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{9 x - 4}{9 x^{2} - 16}$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{9 x - 4}{9 x^{2} - 16}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        }
       ],
       "tip": {
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-cex04",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-53",
      "source": "卷二例題 · HKDSE 2021 Paper 2 Q31",
      "stem": {
       "zh": "三式的最高公因式及最低公倍式分別為 $x y$ 及 $x^{4} y^{4} z^{5}$；前兩式為 $x^{3} y^{4} z$ 及 $x y^{2} z^{5}$。求第三式。",
       "en": "The H.C.F. and the L.C.M. of three expressions are $xy$ and $x^4y^4z^5$ respectively. If the first expression and the second expression are $x^3y^4z$ and $xy^2z^5$ respectively, then the third expression is"
      },
      "review": null,
      "options": {
       "A": "x^{4} y",
       "B": "x^{4} y z",
       "C": "x^{3} y^{4}",
       "D": "x^{3} y^{4} z"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "用最低及最高次方限制未知式",
          "en": "Constrain the missing expression by minimum and maximum powers"
         },
         "math": "H=x y,\\quad L=x^{4}y^{4}z^{5}",
         "zh": "把沒有的字母看成零次方；比較每個字母在三式的最低次方與最高次方，並同時比較數字係數。",
         "en": "Treat an absent variable as exponent zero. Match minimum and maximum powers across all three expressions and check the numeric coefficients."
        },
        {
         "title": {
          "zh": "把每個候選式放回共同因式與倍式檢查",
          "en": "Check each candidate against both HCF and LCM"
         },
         "math": "x^{4}y",
         "zh": "候選式必須同時重現指定最高公因式和最低公倍式；只符合其中一個不夠。",
         "en": "A candidate must reproduce both the required HCF and LCM. Satisfying just one condition is insufficient."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $x^{4} y$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $x^{4} y$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $x^{4} y$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $x^{4} y$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $x^{4} y$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $x^{4} y$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        }
       ],
       "tip": {
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-cpr01",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-48",
      "source": "卷二配對練習",
      "stem": {
       "zh": "化簡 $\\frac{5}{4x-7}-\\frac{2}{4x+7}$。",
       "en": "$\\frac{5}{4x-7}-\\frac{2}{4x+7}$ ="
      },
      "review": null,
      "options": {
       "A": "\\frac{12x+21}{16x^2-49}",
       "B": "\\frac{12x-21}{16x^2-49}",
       "C": "\\frac{12x+49}{16x^2-49}",
       "D": "\\frac{12x-49}{16x^2-49}"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先分解原式的分子與分母",
          "en": "Factor the original numerators and denominators"
         },
         "math": "\\frac{5}{4x-7}-\\frac{2}{4x+7}",
         "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
         "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
        },
        {
         "title": {
          "zh": "通分，或把除法改成乘倒數",
          "en": "Use a common denominator, or invert the divisor"
         },
         "math": "\\frac{(5)(4x+7)-(2)(4x-7)}{(4x-7)(4x+7)}",
         "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
         "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
        },
        {
         "title": {
          "zh": "合併分子並約去整個共同因式",
          "en": "Combine numerators and cancel whole common factors"
         },
         "math": "\\frac{12x+49}{(4x-7)(4x+7)}=\\frac{12x+49}{16x^{2}-49}",
         "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
         "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
        },
        {
         "title": {
          "zh": "保留原式的定義限制",
          "en": "Keep the original domain restrictions"
         },
         "math": "x\\notin\\{-\\frac{7}{4},\\frac{7}{4}\\}",
         "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
         "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{12 x + 49}{16 x^{2} - 49}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{12 x + 49}{16 x^{2} - 49}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{12 x + 49}{16 x^{2} - 49}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{12 x + 49}{16 x^{2} - 49}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{12 x + 49}{16 x^{2} - 49}$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{12 x + 49}{16 x^{2} - 49}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        }
       ],
       "tip": {
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-cpr04",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-54",
      "source": "卷二配對練習",
      "stem": {
       "zh": "三式的最高公因式及最低公倍式分別為 $a b c^{2}$ 及 $a^{4} b^{3} c^{3}$；前兩式為 $a^{4} b c^{3}$ 及 $a^{2} b^{2} c^{3}$。求第三式。",
       "en": "The H.C.F. and the L.C.M. of three expressions are $abc^2$ and $a^4b^3c^3$ respectively. If the first expression and the second expression are $a^4bc^3$ and $a^2b^2c^3$ respectively, then the third expression is"
      },
      "review": null,
      "options": {
       "A": "a b^{2} c^{3}",
       "B": "a b^{3} c^{2}",
       "C": "a^{2} b^{2} c^{3}",
       "D": "a^{2} b^{3} c^{2}"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "用最低及最高次方限制未知式",
          "en": "Constrain the missing expression by minimum and maximum powers"
         },
         "math": "H=a b c^{2},\\quad L=a^{4}b^{3}c^{3}",
         "zh": "把沒有的字母看成零次方；比較每個字母在三式的最低次方與最高次方，並同時比較數字係數。",
         "en": "Treat an absent variable as exponent zero. Match minimum and maximum powers across all three expressions and check the numeric coefficients."
        },
        {
         "title": {
          "zh": "把每個候選式放回共同因式與倍式檢查",
          "en": "Check each candidate against both HCF and LCM"
         },
         "math": "a b^{3}c^{2}",
         "zh": "候選式必須同時重現指定最高公因式和最低公倍式；只符合其中一個不夠。",
         "en": "A candidate must reproduce both the required HCF and LCM. Satisfying just one condition is insufficient."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $a b^{3} c^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $a b^{3} c^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $a b^{3} c^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $a b^{3} c^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $a b^{3} c^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $a b^{3} c^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        }
       ],
       "tip": {
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m03",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-01",
      "source": "卷二練習 [HKDSE 2023 Paper 2 Q2, 2021 Paper 2 Q4, 2020 Paper 2 Q3, 2018 Paper 2 Q4]",
      "stem": {
       "zh": "化簡 $\\frac{4}{x+4}-\\frac{5}{x-5}$。",
       "en": "$\\frac{4}{x+4}-\\frac{5}{x-5}$ ="
      },
      "review": null,
      "options": {
       "A": "\\frac{x}{(x+4)(x-5)}",
       "B": "\\frac{x}{(x+4)(5-x)}",
       "C": "\\frac{x+40}{(x+4)(x-5)}",
       "D": "\\frac{x+40}{(x+4)(5-x)}"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先分解原式的分子與分母",
          "en": "Factor the original numerators and denominators"
         },
         "math": "\\frac{4}{x+4}-\\frac{5}{x-5}",
         "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
         "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
        },
        {
         "title": {
          "zh": "通分，或把除法改成乘倒數",
          "en": "Use a common denominator, or invert the divisor"
         },
         "math": "\\frac{(4)(x-5)-(5)(x+4)}{(x-5)(x+4)}",
         "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
         "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
        },
        {
         "title": {
          "zh": "合併分子並約去整個共同因式",
          "en": "Combine numerators and cancel whole common factors"
         },
         "math": "\\frac{-x-40}{(x-5)(x+4)}=\\frac{-x-40}{x^{2}-x-20}",
         "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
         "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
        },
        {
         "title": {
          "zh": "保留原式的定義限制",
          "en": "Keep the original domain restrictions"
         },
         "math": "x\\notin\\{-4,5\\}",
         "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
         "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{- x - 40}{x^{2} - x - 20}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{- x - 40}{x^{2} - x - 20}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{- x - 40}{x^{2} - x - 20}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{- x - 40}{x^{2} - x - 20}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{- x - 40}{x^{2} - x - 20}$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{- x - 40}{x^{2} - x - 20}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        }
       ],
       "tip": {
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m04",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-02",
      "source": "卷二練習 [HKDSE 2023 Paper 2 Q2, 2021 Paper 2 Q4, 2020 Paper 2 Q3, 2018 Paper 2 Q4]",
      "stem": {
       "zh": "化簡 $\\frac{3}{2-5x}-\\frac{1}{2+5x}$。",
       "en": "$\\frac{3}{2-5x}-\\frac{1}{2+5x}$ ="
      },
      "review": null,
      "options": {
       "A": "\\frac{4-10x}{4-25x^2}",
       "B": "\\frac{4+10x}{4-25x^2}",
       "C": "\\frac{4-20x}{4-25x^2}",
       "D": "\\frac{4+20x}{4-25x^2}"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先分解原式的分子與分母",
          "en": "Factor the original numerators and denominators"
         },
         "math": "\\frac{3}{2-5x}-\\frac{1}{5x+2}",
         "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
         "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
        },
        {
         "title": {
          "zh": "通分，或把除法改成乘倒數",
          "en": "Use a common denominator, or invert the divisor"
         },
         "math": "\\frac{(3)(-5x-2)-(1)(5x-2)}{(5x-2)(5x+2)}",
         "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
         "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
        },
        {
         "title": {
          "zh": "合併分子並約去整個共同因式",
          "en": "Combine numerators and cancel whole common factors"
         },
         "math": "\\frac{-4(5x+1)}{(5x-2)(5x+2)}=\\frac{-20x-4}{25x^{2}-4}",
         "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
         "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
        },
        {
         "title": {
          "zh": "保留原式的定義限制",
          "en": "Keep the original domain restrictions"
         },
         "math": "x\\notin\\{-\\frac{2}{5},\\frac{2}{5}\\}",
         "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
         "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{- 20 x - 4}{25 x^{2} - 4}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{- 20 x - 4}{25 x^{2} - 4}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{- 20 x - 4}{25 x^{2} - 4}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{- 20 x - 4}{25 x^{2} - 4}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{- 20 x - 4}{25 x^{2} - 4}$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{- 20 x - 4}{25 x^{2} - 4}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        }
       ],
       "tip": {
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "D",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-m05",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-03",
      "source": "卷二練習 [HKDSE 2023 Paper 2 Q2, 2021 Paper 2 Q4, 2020 Paper 2 Q3, 2018 Paper 2 Q4]",
      "stem": {
       "zh": "化簡 $\\frac{4}{7k+3}-\\frac{3}{7k-3}$。",
       "en": "$\\frac{4}{7k+3}-\\frac{3}{7k-3}$ = MCQ ANSWER SHEET MCQ ANSWER SHEET"
      },
      "review": null,
      "options": {
       "A": "\\frac{49k-3}{49k^2-9}",
       "B": "\\frac{7k-21}{49k^2-9}",
       "C": "\\frac{7k-9}{49k^2-9}",
       "D": "\\frac{1}{7k+3}"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先分解原式的分子與分母",
          "en": "Factor the original numerators and denominators"
         },
         "math": "\\frac{4}{7k+3}-\\frac{3}{7k-3}",
         "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
         "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
        },
        {
         "title": {
          "zh": "通分，或把除法改成乘倒數",
          "en": "Use a common denominator, or invert the divisor"
         },
         "math": "\\frac{(4)(7k-3)-(3)(7k+3)}{(7k-3)(7k+3)}",
         "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
         "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
        },
        {
         "title": {
          "zh": "合併分子並約去整個共同因式",
          "en": "Combine numerators and cancel whole common factors"
         },
         "math": "\\frac{7(k-3)}{(7k-3)(7k+3)}=\\frac{7k-21}{49k^{2}-9}",
         "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
         "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
        },
        {
         "title": {
          "zh": "保留原式的定義限制",
          "en": "Keep the original domain restrictions"
         },
         "math": "k\\notin\\{-\\frac{3}{7},\\frac{3}{7}\\}",
         "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
         "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{7 k - 21}{49 k^{2} - 9}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{7 k - 21}{49 k^{2} - 9}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{7 k - 21}{49 k^{2} - 9}$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{7 k - 21}{49 k^{2} - 9}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{7 k - 21}{49 k^{2} - 9}$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{7 k - 21}{49 k^{2} - 9}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        }
       ],
       "tip": {
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m06",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-04",
      "source": "卷二練習 [HKDSE Sample Paper 2 Q31]",
      "stem": {
       "zh": "化簡 $\\frac{2}{1-x}+\\frac{x-2}{(x-1)^2}$。",
       "en": "$\\frac{2}{1-x}+\\frac{x-2}{(x-1)^2}$ ="
      },
      "review": null,
      "options": {
       "A": "\\frac{-x}{(1-x)^2}",
       "B": "\\frac{x}{(1-x)^2}",
       "C": "\\frac{-x-4}{(1-x)^2}",
       "D": "\\frac{-3x+4}{(1-x)^2}"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先分解原式的分子與分母",
          "en": "Factor the original numerators and denominators"
         },
         "math": "\\frac{2}{1-x}+\\frac{x-2}{(x-1)^{2}}",
         "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
         "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
        },
        {
         "title": {
          "zh": "通分，或把除法改成乘倒數",
          "en": "Use a common denominator, or invert the divisor"
         },
         "math": "\\frac{(2)(1-x)+(x-2)(1)}{(x-1)^{2}}",
         "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
         "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
        },
        {
         "title": {
          "zh": "合併分子並約去整個共同因式",
          "en": "Combine numerators and cancel whole common factors"
         },
         "math": "\\frac{-x}{(x-1)^{2}}=-\\frac{x}{x^{2}-2x+1}",
         "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
         "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
        },
        {
         "title": {
          "zh": "保留原式的定義限制",
          "en": "Keep the original domain restrictions"
         },
         "math": "x\\notin\\{1\\}",
         "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
         "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $- \\frac{x}{x^{2} - 2 x + 1}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $- \\frac{x}{x^{2} - 2 x + 1}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $- \\frac{x}{x^{2} - 2 x + 1}$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $- \\frac{x}{x^{2} - 2 x + 1}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $- \\frac{x}{x^{2} - 2 x + 1}$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $- \\frac{x}{x^{2} - 2 x + 1}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        }
       ],
       "tip": {
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m07",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-05",
      "source": "卷二練習 [HKDSE Sample Paper 2 Q31]",
      "stem": {
       "zh": "化簡 $\\frac{1-x}{(2x-3)^2}-\\frac{1}{3-2x}$。",
       "en": "$\\frac{1-x}{(2x-3)^2}-\\frac{1}{3-2x}$ ="
      },
      "review": null,
      "options": {
       "A": "\\frac{-3x-2}{(3-2x)^2}",
       "B": "\\frac{-x+2}{(3-2x)^2}",
       "C": "\\frac{x-2}{(3-2x)^2}",
       "D": "\\frac{x+4}{(3-2x)^2}"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先分解原式的分子與分母",
          "en": "Factor the original numerators and denominators"
         },
         "math": "\\frac{1-x}{(2x-3)^{2}}-\\frac{1}{3-2x}",
         "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
         "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
        },
        {
         "title": {
          "zh": "通分，或把除法改成乘倒數",
          "en": "Use a common denominator, or invert the divisor"
         },
         "math": "\\frac{(1-x)(1)-(1)(3-2x)}{(2x-3)^{2}}",
         "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
         "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
        },
        {
         "title": {
          "zh": "合併分子並約去整個共同因式",
          "en": "Combine numerators and cancel whole common factors"
         },
         "math": "\\frac{x-2}{(2x-3)^{2}}=\\frac{x-2}{4x^{2}-12x+9}",
         "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
         "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
        },
        {
         "title": {
          "zh": "保留原式的定義限制",
          "en": "Keep the original domain restrictions"
         },
         "math": "x\\notin\\{\\frac{3}{2}\\}",
         "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
         "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{x - 2}{4 x^{2} - 12 x + 9}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{x - 2}{4 x^{2} - 12 x + 9}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{x - 2}{4 x^{2} - 12 x + 9}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{x - 2}{4 x^{2} - 12 x + 9}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{x - 2}{4 x^{2} - 12 x + 9}$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{x - 2}{4 x^{2} - 12 x + 9}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        }
       ],
       "tip": {
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-m08",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-06",
      "source": "卷二練習 [Modified from HKDSE 2015 Paper 2 Q31]",
      "stem": {
       "zh": "化簡 $\\frac{9}{x^2-x-20}-\\frac{1}{x-5}$。",
       "en": "$\\frac{9}{x^2-x-20}-\\frac{1}{x-5}$ = MCQ ANSWER SHEET MCQ ANSWER SHEET"
      },
      "review": null,
      "options": {
       "A": "\\frac{-1}{x+4}",
       "B": "\\frac{1}{x+4}",
       "C": "\\frac{14-x}{(x-5)(x+4)}",
       "D": "\\frac{14+x}{(x-5)(x+4)}"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先分解原式的分子與分母",
          "en": "Factor the original numerators and denominators"
         },
         "math": "\\frac{9}{(x-5)(x+4)}-\\frac{1}{x-5}",
         "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
         "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
        },
        {
         "title": {
          "zh": "通分，或把除法改成乘倒數",
          "en": "Use a common denominator, or invert the divisor"
         },
         "math": "\\frac{(9)(1)-(1)(x+4)}{(x-5)(x+4)}",
         "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
         "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
        },
        {
         "title": {
          "zh": "合併分子並約去整個共同因式",
          "en": "Combine numerators and cancel whole common factors"
         },
         "math": "\\frac{5-x}{(x-5)(x+4)}=-\\frac{1}{x+4}",
         "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
         "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
        },
        {
         "title": {
          "zh": "保留原式的定義限制",
          "en": "Keep the original domain restrictions"
         },
         "math": "x\\notin\\{-4,5\\}",
         "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
         "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $- \\frac{1}{x + 4}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $- \\frac{1}{x + 4}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $- \\frac{1}{x + 4}$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $- \\frac{1}{x + 4}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $- \\frac{1}{x + 4}$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $- \\frac{1}{x + 4}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        }
       ],
       "tip": {
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m09",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-07",
      "source": "卷二練習 [HKDSE 2015 Paper 2 Q31]",
      "stem": {
       "zh": "化簡 $\\frac{1}{x^2-x-2}-\\frac{1}{x^2+2x+1}$。",
       "en": "$\\frac{1}{x^2-x-2}-\\frac{1}{x^2+2x+1}$ ="
      },
      "review": null,
      "options": {
       "A": "\\frac{1}{(x+1)(x-2)}",
       "B": "\\frac{-3}{(x+1)^2(x-2)}",
       "C": "\\frac{3}{(x+1)^2(x-2)}",
       "D": "\\frac{2x-1}{(x+1)^2(x-2)}"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先分解原式的分子與分母",
          "en": "Factor the original numerators and denominators"
         },
         "math": "\\frac{1}{(x-2)(x+1)}-\\frac{1}{(x+1)^{2}}",
         "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
         "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
        },
        {
         "title": {
          "zh": "通分，或把除法改成乘倒數",
          "en": "Use a common denominator, or invert the divisor"
         },
         "math": "\\frac{(1)(x+1)-(1)(x-2)}{(x-2)(x+1)^{2}}",
         "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
         "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
        },
        {
         "title": {
          "zh": "合併分子並約去整個共同因式",
          "en": "Combine numerators and cancel whole common factors"
         },
         "math": "\\frac{3}{(x-2)(x+1)^{2}}=\\frac{3}{x^{3}-3x-2}",
         "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
         "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
        },
        {
         "title": {
          "zh": "保留原式的定義限制",
          "en": "Keep the original domain restrictions"
         },
         "math": "x\\notin\\{-1,2\\}",
         "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
         "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{3}{x^{3} - 3 x - 2}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{3}{x^{3} - 3 x - 2}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{3}{x^{3} - 3 x - 2}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{3}{x^{3} - 3 x - 2}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{3}{x^{3} - 3 x - 2}$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{3}{x^{3} - 3 x - 2}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        }
       ],
       "tip": {
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m10",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-08",
      "source": "卷二練習 [Modified from HKCEE 2001 Paper 2 Q47]",
      "stem": {
       "zh": "化簡 $\\frac{2-x}{(x-2)(x-1)}+\\frac{x-2}{x+1}$。",
       "en": "$\\frac{2-x}{(x-2)(x-1)}+\\frac{x-2}{x+1}$ ="
      },
      "review": null,
      "options": {
       "A": "\\frac{x-3}{x-1}",
       "B": "\\frac{x-1}{x+1}",
       "C": "\\frac{x^2-2x+3}{x^2-1}",
       "D": "\\frac{x^2-4x+1}{x^2-1}"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先分解原式的分子與分母",
          "en": "Factor the original numerators and denominators"
         },
         "math": "\\frac{2-x}{(x-2)(x-1)}+\\frac{x-2}{x+1}",
         "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
         "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
        },
        {
         "title": {
          "zh": "通分，或把除法改成乘倒數",
          "en": "Use a common denominator, or invert the divisor"
         },
         "math": "\\frac{(2-x)(x+1)+(x-2)(x^{2}-3x+2)}{(x-2)(x-1)(x+1)}",
         "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
         "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
        },
        {
         "title": {
          "zh": "合併分子並約去整個共同因式",
          "en": "Combine numerators and cancel whole common factors"
         },
         "math": "\\frac{(x-2)(x^{2}-4x+1)}{(x-2)(x-1)(x+1)}\n=\\frac{x^{2}-4x+1}{x^{2}-1}",
         "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
         "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
        },
        {
         "title": {
          "zh": "保留原式的定義限制",
          "en": "Keep the original domain restrictions"
         },
         "math": "x\\notin\\{-1,1,2\\}",
         "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
         "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{x^{2} - 4 x + 1}{x^{2} - 1}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{x^{2} - 4 x + 1}{x^{2} - 1}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{x^{2} - 4 x + 1}{x^{2} - 1}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{x^{2} - 4 x + 1}{x^{2} - 1}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{x^{2} - 4 x + 1}{x^{2} - 1}$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{x^{2} - 4 x + 1}{x^{2} - 1}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        }
       ],
       "tip": {
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "D",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-m11",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-09",
      "source": "卷二練習 [HKCEE 2001 Paper 2 Q47]",
      "stem": {
       "zh": "化簡 $\\frac{x-3}{-x^2+x+6}-\\frac{3-x}{x+3}$。",
       "en": "$\\frac{x-3}{-x^2+x+6}-\\frac{3-x}{x+3}$ = MCQ ANSWER SHEET MCQ ANSWER SHEET"
      },
      "review": null,
      "options": {
       "A": "\\frac{x^2-3}{(x+2)(x+3)}",
       "B": "\\frac{x^2-2x-9}{(x+2)(x+3)}",
       "C": "\\frac{(x-3)^2}{(x-2)(x+3)}",
       "D": "\\frac{(x-1)(x-3)}{(x+2)(x+3)}"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先分解原式的分子與分母",
          "en": "Factor the original numerators and denominators"
         },
         "math": "\\frac{x-3}{-(x-3)(x+2)}-\\frac{3-x}{x+3}",
         "zh": "把二次或更高次多項式先分解；檢查整個因式是否相同，不能只約去某一項內相同的字母。",
         "en": "Factor the polynomial numerators and denominators. Cancel whole common factors, not matching letters inside individual terms."
        },
        {
         "title": {
          "zh": "通分，或把除法改成乘倒數",
          "en": "Use a common denominator, or invert the divisor"
         },
         "math": "\\frac{(x-3)(-x-3)-(3-x)(x^{2}-x-6)}{(x-3)(x+2)(x+3)}",
         "zh": "加減要先通分，負號須作用於第二個分子的整體；乘除則先乘或倒轉第二個分式，並保留它不為零的限制。",
         "en": "For addition or subtraction, use a common denominator and apply a minus to the whole second numerator. For division invert the second fraction and retain its nonzero restriction."
        },
        {
         "title": {
          "zh": "合併分子並約去整個共同因式",
          "en": "Combine numerators and cancel whole common factors"
         },
         "math": "\\frac{(x-3)(x^{2}-2x-9)}{(x-3)(x+2)(x+3)}\n=\\frac{x^{2}-2x-9}{x^{2}+5x+6}",
         "zh": "先完成分子內的加減，再分解並約去分子分母的整個共同因式。若共同因式為常數，也要把數字係數約簡。",
         "en": "Complete numerator operations before factoring and cancelling whole common factors. Simplify numerical coefficients as well."
        },
        {
         "title": {
          "zh": "保留原式的定義限制",
          "en": "Keep the original domain restrictions"
         },
         "math": "x\\notin\\{-3,-2,3\\}",
         "zh": "分母本來不能等於零；若原式含除以分式，除式的分子也不能為零。這些排除值在約簡後仍然保留。",
         "en": "Original denominators cannot be zero. In division by a fraction, its numerator must also be nonzero. Retain these exclusions after simplification."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{x^{2} - 2 x - 9}{x^{2} + 5 x + 6}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{x^{2} - 2 x - 9}{x^{2} + 5 x + 6}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{x^{2} - 2 x - 9}{x^{2} + 5 x + 6}$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{x^{2} - 2 x - 9}{x^{2} + 5 x + 6}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $\\frac{x^{2} - 2 x - 9}{x^{2} + 5 x + 6}$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $\\frac{x^{2} - 2 x - 9}{x^{2} + 5 x + 6}$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        }
       ],
       "tip": {
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m38",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-34",
      "source": "卷二練習 [Modified from HKCEE 2003 Paper 2 Q38]",
      "stem": {
       "zh": "求 $a b^{3} c^{2}$, $b c^{3}$ 的最低公倍式。",
       "en": "The L.C.M. of $ab^3c^2$ and $bc^3$ is"
      },
      "review": null,
      "options": {
       "A": "abc",
       "B": "bc^2",
       "C": "ab^4c^5",
       "D": "ab^3c^3"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把每式分解成不可再分的因式",
          "en": "Factor each expression completely"
         },
         "math": "a b^{3}c^{2}=a b^{3}c^{2}\nb c^{3}=b c^{3}",
         "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
         "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
        },
        {
         "title": {
          "zh": "公因式取最低次，公倍式取最高次",
          "en": "Use minimum exponents for HCF and maximum for LCM"
         },
         "math": "H=b c^{2}\nL=a b^{3}c^{3}",
         "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
         "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $a b^{3} c^{3}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $a b^{3} c^{3}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $a b^{3} c^{3}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $a b^{3} c^{3}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $a b^{3} c^{3}$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $a b^{3} c^{3}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        }
       ],
       "tip": {
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m39",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-35",
      "source": "卷二練習 [HKCEE 2003 Paper 2 Q38]",
      "stem": {
       "zh": "求 $12 x^{3} y^{2} z$, $8 x y^{3} z^{2}$ 的最低公倍式。",
       "en": "The L.C.M. of $12x^3y^2z$ and $8xy^3z^2$ is"
      },
      "review": null,
      "options": {
       "A": "4xyz",
       "B": "4xy^2z",
       "C": "24x^3y^3z^2",
       "D": "48x^4y^5z^3"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把每式分解成不可再分的因式",
          "en": "Factor each expression completely"
         },
         "math": "12x^{3}y^{2}z=12x^{3}y^{2}z\n8x y^{3}z^{2}=8x y^{3}z^{2}",
         "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
         "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
        },
        {
         "title": {
          "zh": "公因式取最低次，公倍式取最高次",
          "en": "Use minimum exponents for HCF and maximum for LCM"
         },
         "math": "H=4x y^{2}z\nL=24x^{3}y^{3}z^{2}",
         "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
         "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $24 x^{3} y^{3} z^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $24 x^{3} y^{3} z^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $24 x^{3} y^{3} z^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $24 x^{3} y^{3} z^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $24 x^{3} y^{3} z^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $24 x^{3} y^{3} z^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        }
       ],
       "tip": {
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-m40",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-36",
      "source": "卷二練習 [HKCEE 2005 Paper 2 Q38]",
      "stem": {
       "zh": "求 $a (a + 1)^{3} (a + 2)$, $(a + 1) (a + 2)^{2}$ 的最高公因式。",
       "en": "The H.C.F. of $a(a + 1)^3(a + 2)$ and $(a + 1)(a + 2)^2$ is"
      },
      "review": null,
      "options": {
       "A": "(a + 1)(a + 2)",
       "B": "a(a + 1)(a + 2)",
       "C": "(a + 1)^3(a + 2)^2",
       "D": "a(a + 1)^3(a + 2)^2"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把每式分解成不可再分的因式",
          "en": "Factor each expression completely"
         },
         "math": "a(a+1)^{3}(a+2)=a(a+1)^{3}(a+2)(a+1)(a+2)^{2}\n=(a+1)(a+2)^{2}",
         "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
         "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
        },
        {
         "title": {
          "zh": "公因式取最低次，公倍式取最高次",
          "en": "Use minimum exponents for HCF and maximum for LCM"
         },
         "math": "H=a^{2}+3a+2\nL=a(a+1)^{3}(a+2)^{2}",
         "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
         "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $(a + 1) (a + 2)$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $(a + 1) (a + 2)$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $(a + 1) (a + 2)$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $(a + 1) (a + 2)$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $(a + 1) (a + 2)$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $(a + 1) (a + 2)$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        }
       ],
       "tip": {
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m41",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-37",
      "source": "卷二練習 [Modified from HKCEE 2005 Paper 2 Q38]",
      "stem": {
       "zh": "求 $18 x^{2} y z$, $90 x z^{2}$ 的最高公因式。",
       "en": "The H.C.F. of $18x^2yz$ and $90xz^2$ is"
      },
      "review": null,
      "options": {
       "A": "9xyz",
       "B": "18xz",
       "C": "90x^2yz^2",
       "D": "180x^3yz^3"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把每式分解成不可再分的因式",
          "en": "Factor each expression completely"
         },
         "math": "18x^{2}y z=18x^{2}y z\n90x z^{2}=90x z^{2}",
         "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
         "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
        },
        {
         "title": {
          "zh": "公因式取最低次，公倍式取最高次",
          "en": "Use minimum exponents for HCF and maximum for LCM"
         },
         "math": "H=18x z\nL=90x^{2}y z^{2}",
         "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
         "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $18 x z$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $18 x z$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $18 x z$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $18 x z$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $18 x z$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $18 x z$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        }
       ],
       "tip": {
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m42",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-38",
      "source": "卷二練習 [HKDSE 2014 Paper 2 Q31]",
      "stem": {
       "zh": "求 $2 a b^{3}$, $9 b$, $6 a b^{4}$ 的最高公因式。",
       "en": "The H.C.F. of $2ab^3, 9b$ and $6ab^4$ is MCQ ANSWER SHEET MCQ ANSWER SHEET"
      },
      "review": null,
      "options": {
       "A": "b",
       "B": "ab",
       "C": "18ab^4",
       "D": "18a^2b^8"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把每式分解成不可再分的因式",
          "en": "Factor each expression completely"
         },
         "math": "2a b^{3}=2a b^{3}\n9b=9b\n6a b^{4}=6a b^{4}",
         "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
         "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
        },
        {
         "title": {
          "zh": "公因式取最低次，公倍式取最高次",
          "en": "Use minimum exponents for HCF and maximum for LCM"
         },
         "math": "H=b\nL=18a b^{4}",
         "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
         "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $b$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $b$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $b$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $b$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $b$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $b$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        }
       ],
       "tip": {
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-m43",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-39",
      "source": "卷二練習 [HKDSE 2014 Paper 2 Q31]",
      "stem": {
       "zh": "求 $4 p r^{3}$, $10 p^{4} q^{2} r$, $6 p^{3} r^{3}$ 的最高公因式。",
       "en": "The H.C.F. of $4pr^3, 10p^4q^2r$ and $6p^3r^3$ is"
      },
      "review": null,
      "options": {
       "A": "2pr",
       "B": "2pr^3",
       "C": "60p^4q^2r^3",
       "D": "60p^8q^2r^7"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把每式分解成不可再分的因式",
          "en": "Factor each expression completely"
         },
         "math": "4p r^{3}=4p r^{3}\n10p^{4}q^{2}r=10p^{4}q^{2}r\n6p^{3}r^{3}=6p^{3}r^{3}",
         "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
         "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
        },
        {
         "title": {
          "zh": "公因式取最低次，公倍式取最高次",
          "en": "Use minimum exponents for HCF and maximum for LCM"
         },
         "math": "H=2p r\nL=60p^{4}q^{2}r^{3}",
         "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
         "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $2 p r$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $2 p r$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $2 p r$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $2 p r$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $2 p r$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $2 p r$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        }
       ],
       "tip": {
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m44",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-40",
      "source": "卷二練習 [HKDSE 2023 Paper 2 Q32, 2016 Paper 2 Q31]",
      "stem": {
       "zh": "求 $a b^{3} c^{3}$, $a^{2} b^{4} c$, $a b^{5} c^{2}$ 的最低公倍式。",
       "en": "The L.C.M. of $ab^3c^3, a^2b^4c$ and $ab^5c^2$ is"
      },
      "review": null,
      "options": {
       "A": "ab^3c",
       "B": "a^2b^3c",
       "C": "ab^5c^3",
       "D": "a^2b^5c^3"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把每式分解成不可再分的因式",
          "en": "Factor each expression completely"
         },
         "math": "a b^{3}c^{3}=a b^{3}c^{3}\na^{2}b^{4}c=a^{2}b^{4}c\na b^{5}c^{2}=a b^{5}c^{2}",
         "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
         "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
        },
        {
         "title": {
          "zh": "公因式取最低次，公倍式取最高次",
          "en": "Use minimum exponents for HCF and maximum for LCM"
         },
         "math": "H=a b^{3}c\nL=a^{2}b^{5}c^{3}",
         "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
         "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $a^{2} b^{5} c^{3}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $a^{2} b^{5} c^{3}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $a^{2} b^{5} c^{3}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $a^{2} b^{5} c^{3}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $a^{2} b^{5} c^{3}$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $a^{2} b^{5} c^{3}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        }
       ],
       "tip": {
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m45",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-41",
      "source": "卷二練習 [HKDSE 2023 Paper 2 Q32, 2016 Paper 2 Q31]",
      "stem": {
       "zh": "求 $10 y^{3}$, $8 x y$, $6 x^{5} y$ 的最低公倍式。",
       "en": "The L.C.M. of $10y^3, 8xy$ and $6x^5y$ is"
      },
      "review": null,
      "options": {
       "A": "2y",
       "B": "2xy",
       "C": "120x^5y^3",
       "D": "120x^6y^5"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把每式分解成不可再分的因式",
          "en": "Factor each expression completely"
         },
         "math": "10y^{3}=10y^{3}\n8x y=8x y\n6x^{5}y=6x^{5}y",
         "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
         "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
        },
        {
         "title": {
          "zh": "公因式取最低次，公倍式取最高次",
          "en": "Use minimum exponents for HCF and maximum for LCM"
         },
         "math": "H=2y\nL=120x^{5}y^{3}",
         "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
         "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $120 x^{5} y^{3}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $120 x^{5} y^{3}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $120 x^{5} y^{3}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $120 x^{5} y^{3}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $120 x^{5} y^{3}$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $120 x^{5} y^{3}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        }
       ],
       "tip": {
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-m46",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-42",
      "source": "卷二練習 [HKDSE 2023 Paper 2 Q32, 2016 Paper 2 Q31]",
      "stem": {
       "zh": "求 $6 a^{3} b^{2}$, $4 a^{4} b^{3} c$, $3 a b^{4} c$ 的最低公倍式。",
       "en": "The L.C.M. of $6a^3b^2, 4a^4b^3c$ and $3ab^4c$ is"
      },
      "review": null,
      "options": {
       "A": "ab^2",
       "B": "ab^2c^2",
       "C": "12a^4b^4",
       "D": "12a^4b^4c"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把每式分解成不可再分的因式",
          "en": "Factor each expression completely"
         },
         "math": "6a^{3}b^{2}=6a^{3}b^{2}\n4a^{4}b^{3}c=4a^{4}b^{3}c\n3a b^{4}c=3a b^{4}c",
         "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
         "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
        },
        {
         "title": {
          "zh": "公因式取最低次，公倍式取最高次",
          "en": "Use minimum exponents for HCF and maximum for LCM"
         },
         "math": "H=a b^{2}\nL=12a^{4}b^{4}c",
         "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
         "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $12 a^{4} b^{4} c$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $12 a^{4} b^{4} c$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $12 a^{4} b^{4} c$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $12 a^{4} b^{4} c$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $12 a^{4} b^{4} c$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $12 a^{4} b^{4} c$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        }
       ],
       "tip": {
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m47",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-43",
      "source": "卷二練習 [Modified from HKDSE 2013 Paper 2 Q31]",
      "stem": {
       "zh": "求 $x^{2} - x - 2$, $x^{2} - 4$, $x^{2} - 4 x + 4$ 的最高公因式。",
       "en": "The H.C.F. of $x^2 - x - 2, x^2 - 4$ and $x^2 - 4x + 4$ is"
      },
      "review": null,
      "options": {
       "A": "x + 2",
       "B": "x - 2",
       "C": "(x + 1)(x + 2)(x - 2)",
       "D": "(x + 1)(x + 2)(x - 2)^2"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把每式分解成不可再分的因式",
          "en": "Factor each expression completely"
         },
         "math": "x^{2}-x-2=(x-2)(x+1)x^{2}-4=(x-2)(x+2)x^{2}-4x\n+4=(x-2)^{2}",
         "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
         "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
        },
        {
         "title": {
          "zh": "公因式取最低次，公倍式取最高次",
          "en": "Use minimum exponents for HCF and maximum for LCM"
         },
         "math": "H=x-2\nL=(x-2)^{2}(x+1)(x+2)",
         "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
         "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $x - 2$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $x - 2$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $x - 2$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $x - 2$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $x - 2$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $x - 2$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        }
       ],
       "tip": {
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m48",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-44",
      "source": "卷二練習 [Modified from HKDSE 2013 Paper 2 Q31]",
      "stem": {
       "zh": "求 $a^{2} - 9$, $a^{2} + 6 a + 9$, $a^{3} + 3 a^{2}$ 的最低公倍式。",
       "en": "The L.C.M. of $a^2 - 9, a^2 + 6a + 9$ and $a^3 + 3a^2$ is MCQ ANSWER SHEET MCQ ANSWER SHEET"
      },
      "review": null,
      "options": {
       "A": "a + 3",
       "B": "a(a + 3)^2(a - 3)",
       "C": "a^2(a + 3)^2(a - 3)",
       "D": "a^2(a + 3)(a - 3)^2"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把每式分解成不可再分的因式",
          "en": "Factor each expression completely"
         },
         "math": "a^{2}-9=(a-3)(a+3)a^{2}+6a+9=(a+3)^{2}\na^{3}+3a^{2}=a^{2}(a+3)",
         "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
         "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
        },
        {
         "title": {
          "zh": "公因式取最低次，公倍式取最高次",
          "en": "Use minimum exponents for HCF and maximum for LCM"
         },
         "math": "H=a+3\nL=a^{2}(a-3)(a+3)^{2}",
         "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
         "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $a^{2} (a - 3) (a + 3)^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $a^{2} (a - 3) (a + 3)^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $a^{2} (a - 3) (a + 3)^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $a^{2} (a - 3) (a + 3)^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $a^{2} (a - 3) (a + 3)^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $a^{2} (a - 3) (a + 3)^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        }
       ],
       "tip": {
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-m49",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-45",
      "source": "卷二練習 [HKDSE 2021 Paper 2 Q31, 2012 Paper 2 Q31]",
      "stem": {
       "zh": "三式的最高公因式為 $a^{2} c^{3}$，最低公倍式為 $a^{5} b^{3} c^{4}$。前兩式是 $a^{4} b c^{4}$ 及 $a^{2} b^{3} c^{4}$，求第三式。",
       "en": "The H.C.F. and the L.C.M. of three expressions are $a^2c^3$ and $a^5b^3c^4$ respectively. If the first expression and the second expression are $a^4bc^4$ and $a^2b^3c^4$ respectively, then the third expression is"
      },
      "review": null,
      "options": {
       "A": "a^2c^4",
       "B": "a^2bc^4",
       "C": "a^5c^3",
       "D": "a^5bc^3"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "用最低及最高次方限制未知式",
          "en": "Constrain the missing expression by minimum and maximum powers"
         },
         "math": "H=a^{2}c^{3},\\quad L=a^{5}b^{3}c^{4}",
         "zh": "把沒有的字母看成零次方；比較每個字母在三式的最低次方與最高次方，並同時比較數字係數。",
         "en": "Treat an absent variable as exponent zero. Match minimum and maximum powers across all three expressions and check the numeric coefficients."
        },
        {
         "title": {
          "zh": "把每個候選式放回共同因式與倍式檢查",
          "en": "Check each candidate against both HCF and LCM"
         },
         "math": "a^{5}c^{3}",
         "zh": "候選式必須同時重現指定最高公因式和最低公倍式；只符合其中一個不夠。",
         "en": "A candidate must reproduce both the required HCF and LCM. Satisfying just one condition is insufficient."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $a^{5} c^{3}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $a^{5} c^{3}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "B",
         "zh": "選項 B：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $a^{5} c^{3}$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $a^{5} c^{3}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $a^{5} c^{3}$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $a^{5} c^{3}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        }
       ],
       "tip": {
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-m50",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 2,
      "code": "LV2-46",
      "source": "卷二練習 [HKDSE 2021 Paper 2 Q31, 2012 Paper 2 Q31]",
      "stem": {
       "zh": "三式的最高公因式為 $2 x y^{2}$，最低公倍式為 $6 x^{3} y^{4} z^{4}$。前兩式是 $2 x^{2} y^{3} z^{4}$ 及 $2 x y^{4} z^{2}$，求第三式。",
       "en": "The H.C.F. and the L.C.M. of three expressions are $2xy^2$ and $6x^3y^4z^4$ respectively. If the first expression and the second expression are $2x^2y^3z^4$ and $2xy^4z^2$ respectively, then the third expression is"
      },
      "review": null,
      "options": {
       "A": "3x^3y^2",
       "B": "6x^3y^2",
       "C": "6x^3y^2z",
       "D": "6x^3y^4z"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "用最低及最高次方限制未知式",
          "en": "Constrain the missing expression by minimum and maximum powers"
         },
         "math": "H=2x y^{2},\\quad L=6x^{3}y^{4}z^{4}",
         "zh": "把沒有的字母看成零次方；比較每個字母在三式的最低次方與最高次方，並同時比較數字係數。",
         "en": "Treat an absent variable as exponent zero. Match minimum and maximum powers across all three expressions and check the numeric coefficients."
        },
        {
         "title": {
          "zh": "把每個候選式放回共同因式與倍式檢查",
          "en": "Check each candidate against both HCF and LCM"
         },
         "math": "6x^{3}y^{2}",
         "zh": "候選式必須同時重現指定最高公因式和最低公倍式；只符合其中一個不夠。",
         "en": "A candidate must reproduce both the required HCF and LCM. Satisfying just one condition is insufficient."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "選項 A：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $6 x^{3} y^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option A: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $6 x^{3} y^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $6 x^{3} y^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $6 x^{3} y^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $6 x^{3} y^{2}$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $6 x^{3} y^{2}$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        }
       ],
       "tip": {
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "B",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws06-w07",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 1,
      "code": "LV1-11",
      "source": "課前練習",
      "stem": {
       "zh": "求 $6x^2y$ 與 $9xy^3$ 的最高公因式。",
       "en": "Find the HCF of $6x^2y$ and $9xy^3$ ."
      },
      "review": null,
      "options": {
       "A": "3 x y",
       "B": "18 x^{2} y^{3}",
       "C": "3 x^{2} y",
       "D": "x y"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "先把每式分解成不可再分的因式",
          "en": "Factor each expression completely"
         },
         "math": "6x^{2}y=6x^{2}y\n9x y^{3}=9x y^{3}",
         "zh": "先分解係數及多項式；把沒有出現的因式視為次方零，才不會在最高公因式中保留不共同的因式。",
         "en": "Factor coefficients and polynomials first. A missing factor has exponent zero and cannot occur in the highest common factor."
        },
        {
         "title": {
          "zh": "公因式取最低次，公倍式取最高次",
          "en": "Use minimum exponents for HCF and maximum for LCM"
         },
         "math": "H=3x y\nL=18x^{2}y^{3}",
         "zh": "最高公因式只含每式都有的因式，次方取最低；最低公倍式包括全部因式，次方取最高，數字係數亦要處理。",
         "en": "The HCF uses factors common to all expressions with minimum powers. The LCM includes every factor at its maximum power; handle numerical coefficients too."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $3 x y$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $3 x y$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $3 x y$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $3 x y$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。 本題逐步運算後應得到 $3 x y$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM. The calculation gives $3 x y$; check every sign and required factor.",
         "nudge": {
          "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
          "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
         }
        }
       ],
       "tip": {
        "zh": "先完全分解；最高公因式取共同因式的最低次方，最低公倍式取所有因式的最高次方。",
        "en": "Factor completely. Use minimum common powers for HCF and maximum powers of every factor for LCM."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
       }
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws06-w08",
      "type": "mc",
      "topic": "ws06",
      "unit": 3,
      "subtopic": "polynomials",
      "difficulty": 1,
      "code": "LV1-12",
      "source": "課前練習",
      "stem": {
       "zh": "化簡 $\\frac{x^2-1}{x-1}$，其中 $x\\ne1$。",
       "en": "Simplify $\\frac{x^2-1}{x-1}$ , where $x\\ne1$ ."
      },
      "review": null,
      "options": {
       "A": "x + 1",
       "B": "x - 1",
       "C": "1",
       "D": "x"
      },
      "solution": {
       "concepts": [
        "ws06-c7",
        "ws06-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "只約整個共同因式",
          "en": "Cancel a whole common factor"
         },
         "math": "\\frac{x^2-1}{x-1}=\\frac{(x-1)(x+1)}{x-1}=x+1",
         "zh": "分子是平方差；先分解，約去整個共同因式，原分母不為零的限制仍然保留。",
         "en": "Factor the difference of squares, cancel the whole common factor, and retain the original denominator restriction."
        },
        {
         "title": {
          "zh": "保留排除值",
          "en": "Retain the excluded value"
         },
         "math": "x\\ne1",
         "zh": "約簡後即使不再有分母，也不能把原式沒有定義的值加回定義域。",
         "en": "Simplification does not add back a value excluded by the original denominator."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "選項 B：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $x+1$，須連符號及所有必要因式一起核對。",
         "en": "Option B: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $x+1$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "C",
         "zh": "選項 C：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $x+1$，須連符號及所有必要因式一起核對。",
         "en": "Option C: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $x+1$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        },
        {
         "opt": "D",
         "zh": "選項 D：加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。 本題逐步運算後應得到 $x+1$，須連符號及所有必要因式一起核對。",
         "en": "Option D: Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions. The calculation gives $x+1$; check every sign and required factor.",
         "nudge": {
          "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
          "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
         }
        }
       ],
       "tip": {
        "zh": "加減先通分，除法先乘倒數；只約整個因式，並保留原分母及除式不為零的限制。",
        "en": "Use a common denominator for addition, invert for division, cancel only whole factors, and keep original nonzero restrictions."
       },
       "alt": [
        {
         "name": {
          "zh": "代回原條件驗算",
          "en": "Substitute into the original conditions"
         },
         "zh": "把所得值代回每個原條件；多項式可重新展開，除法可用除式乘商再加餘式重建被除式，分式則另核對原來的排除值。",
         "en": "Substitute into every original condition. Expand polynomial products, reconstruct a dividend as divisor times quotient plus remainder, and separately retain original rational-expression exclusions."
        }
       ],
       "reflect": {
        "zh": "遮住解法，先說出本題要用的定理或運算規則，再自行重做及核對原條件。",
        "en": "Hide the solution, name the theorem or operation rule needed, then redo the question and check the original conditions."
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
  "mc": 66,
  "long": 97,
  "cards": 8,
  "pages": 23
 }
};
