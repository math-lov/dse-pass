// 自動生成，請勿手改（來源：data/learn/；重新生成：python tools/make_learn_data.py）
window.LEARN_TOPIC_WS03 = {
 "id": "ws03",
 "stage": 1,
 "unit": 3,
 "subtopic": "formulas-and-identities",
 "source": "EPH DSE Pass · Worksheet 3",
 "name": {
  "zh": "公式與恆等式",
  "en": "Formulas and identities"
 },
 "intro": {
  "zh": "先學會搬項、去分母與抽公因式來轉換公式主項，再掌握展開比較係數與聰明代值法解出恆等式中的未知常數與比例。",
  "en": "Learn to change the subject of a formula by clearing fractions and factorising, then find unknown constants and ratios in identities by comparing like terms or smart substitution."
 },
 "cmdHints": [
  {
   "en": "Make $x$ the subject",
   "zh": "把 $x$ 轉為公式主項：等號左邊只留 $x$（係數為 $1$），其餘全移右邊"
  },
  {
   "en": "write down the change in the value of",
   "zh": "寫出數值的變化：看主項式中自變數的係數，再乘以增減幅度"
  },
  {
   "en": "$\\equiv$",
   "zh": "恆等號：不論 $x$ 取任何數值，左右兩邊的多項式完全相等"
  },
  {
   "en": "where $a$ and $b$ are constants",
   "zh": "其中 $a$ 及 $b$ 為常數：對齊兩邊同類項，或代入方便計算的 $x$ 值"
  },
  {
   "en": "By comparing the like terms",
   "zh": "比較同類項：展開兩邊後，令 $x^{2}$ 項、$x$ 項與常數項各自相等"
  },
  {
   "en": "find $a : b : c$",
   "zh": "求連比 $a:b:c$：先把各數寫成同一字母，再同乘最小公倍數消去分母"
  }
 ],
 "lessons": [
  {
   "id": "ws03-1",
   "title": {
    "zh": "轉主項與數值變化",
    "en": "Change of subject & value changes"
   },
   "cards": [
    {
     "id": "ws03-c1",
     "topic": "ws03",
     "title": {
      "zh": "轉主項：由外到內做逆運算",
      "en": "Change of subject: peel off operations from the outside in"
     },
     "goal": {
      "zh": "看清目標字母最外層包了哪個運算，用逆運算逐步搬走其他項。",
      "en": "Spot the outermost operation around the target letter and undo each layer step by step."
     },
     "body": {
      "zh": "把某個字母轉為「主項」，就是令它單獨留在等號左邊、係數變成 $1$，而且等號右邊不能再出現這個字母。\n搬項時像剝洋蔥一樣「由外到內」做逆運算：先移走最外層的加減，再乘走分母或除走係數：{{math:0}}\n當目標在分數裡面、整舊有括號時，先把外面乘以的係數移走（或去分母），最後才拆開裡面的加減：{{math:1}}",
      "en": "Making a letter the subject means isolating it alone on one side with coefficient $1$, and not leaving that letter on the other side.\nUndo operations from the outside in—clear outer addition or subtraction before multiplying out denominators or dividing by coefficients:{{math:0}}\nWhen a fraction or bracket wraps the target letter, peel off the outer constant factor first before unpacking the inner terms:{{math:1}}"
     },
     "math": [
      "y=\\frac{x}{2}\\hlw{-3}\n\\Rightarrow y\\hlw{+3}=\\frac{x}{\\hl{2}}\n\\Rightarrow \\hlg{x=2(y+3)}",
      "y=\\hlw{4}(x+5)\n\\Rightarrow \\frac{y}{\\hlw{4}}=x+5\n\\Rightarrow \\hlg{x=\\frac{y}{4}-5}"
     ],
     "translate": {
      "caption": {
       "zh": "搬過等號時的逆運算對照表",
       "en": "Inverse operations across the equals sign"
      },
      "rows": [
       {
        "clue": {
         "en": "Undo $-3$ by adding $3$ to both sides",
         "zh": "原本減 $3$ → 兩邊加 $3$"
        },
        "math": "\\frac{x}{2}-3\\hlw{+3}=y\\hlw{+3}"
       },
       {
        "clue": {
         "en": "Undo $\\div 2$ by multiplying both sides by $2$",
         "zh": "原本除以 $2$ → 整邊乘 $2$"
        },
        "math": "x=\\hl{2}(y+3)"
       },
       {
        "clue": {
         "en": "Undo $\\times 4$ by dividing the other side by $4$",
         "zh": "原本乘 $4$ → 整邊除以 $4$"
        },
        "math": "x+5=\\frac{y}{\\hl{4}}"
       }
      ]
     },
     "warn": {
      "zh": "若寫成 $y=3x+1$ 時先除以 $3$，連右邊的 $+1$ 都要除以 $3$；先減 $1$ 再除以 $3$ 就不易計錯分數。",
      "en": "In $y=3x+1$, dividing by $3$ first forces you to divide $+1$ by $3$ as well. Subtracting $1$ before dividing by $3$ avoids awkward fractions."
     },
     "recall": {
      "prompt": {
       "zh": "將公式 $y=3x+1$ 中的 $x$ 轉為主項，結果是甚麼？",
       "en": "Make $x$ the subject of $y=3x+1$. What do you get?"
      },
      "options": [
       {
        "math": "x=\\frac{y+1}{3}"
       },
       {
        "math": "x=\\frac{y-1}{3}"
       },
       {
        "math": "x=3(y-1)"
       }
      ],
      "answer": 1,
      "explanation": {
       "zh": "先兩邊減 $1$ 得 $y-1=3x$，再同除以 $3$ 得 $x=\\frac{y-1}{3}$。",
       "en": "Subtract $1$ to get $y-1=3x$, then divide by $3$ to get $x=\\frac{y-1}{3}$."
      }
     },
     "vocab": [
      {
       "en": "subject of a formula",
       "zh": "公式的主項"
      },
      {
       "en": "transpose",
       "zh": "移項"
      }
     ]
    },
    {
     "id": "ws03-c2",
     "topic": "ws03",
     "title": {
      "zh": "去分母：整邊同乘或交叉相乘",
      "en": "Clearing fractions: multiply out or cross-multiply"
     },
     "goal": {
      "zh": "見到分數線或目標在分母時，先消去分母變成整式，再展開整理。",
      "en": "Eliminate denominators first by multiplying both sides or cross-multiplying, with brackets."
     },
     "body": {
      "zh": "目標字母在分母裡（例如 $\\frac{3+b}{5-a}=b$），最安全的第一步是「兩邊同乘分母」或「交叉相乘」，把分數變成平排整式：{{math:0}}\n當式子有超過一個分數（例如 $\\frac{7}{p}-\\frac{1}{q}=3$），可先抽一個分數獨立到一邊再做倒數／交叉相乘，或整條同乘各分母的積 $pq$：{{math:1}}",
      "en": "When the target sits in a denominator (such as $\\frac{3+b}{5-a}=b$), multiply both sides by the denominator—or cross-multiply—to turn fractions into flat lines:{{math:0}}\nIf there are two separate fractions (like $\\frac{7}{p}-\\frac{1}{q}=3$), isolate one fraction first or multiply every term by $pq$:{{math:1}}"
     },
     "math": [
      "\\frac{7}{\\hlw{h+k}}=\\frac{k}{\\hl{h-2}}\n\\Rightarrow 7(\\hl{h-2})=k(\\hlw{h+k})",
      "\\frac{7}{p}-\\frac{1}{q}=3\n\\Rightarrow \\frac{7}{p}-3=\\frac{1}{q}\n\\Rightarrow \\frac{7-3p}{p}=\\frac{1}{q}\n\\Rightarrow \\hlg{q=\\frac{p}{7-3p}}"
     ],
     "warn": {
      "zh": "兩邊同乘時最常忘記加括號！例如 $\\frac{7}{h+k}=\\frac{k}{h-2}$ 交叉相乘後必須寫 $7(h-2)=k(h+k)$，不是 $7h-2=kh+k$。",
      "en": "Always wrap multi-term denominators in brackets when multiplying out! $\\frac{7}{h+k}=\\frac{k}{h-2}$ gives $7(h-2)=k(h+k)$, never $7h-2=kh+k$."
     },
     "recall": {
      "prompt": {
       "zh": "將 $\\frac{a+5}{4}=\\frac{b+2}{3}$ 交叉相乘，第一步應寫成甚麼？",
       "en": "Cross-multiplying $\\frac{a+5}{4}=\\frac{b+2}{3}$ gives which first step?"
      },
      "options": [
       {
        "math": "3(a+5)=4(b+2)"
       },
       {
        "math": "3a+5=4b+2"
       },
       {
        "math": "4(a+5)=3(b+2)"
       }
      ],
      "answer": 0,
      "explanation": {
       "zh": "左分子乘右分母 $=3(a+5)$，右分子乘左分母 $=4(b+2)$，緊記加上括號。",
       "en": "Left numerator times right denominator gives $3(a+5)=4(b+2)$; keep the brackets."
      }
     },
     "vocab": [
      {
       "en": "cross-multiplication",
       "zh": "交叉相乘"
      },
      {
       "en": "denominator",
       "zh": "分母"
      }
     ]
    },
    {
     "id": "ws03-c3",
     "topic": "ws03",
     "title": {
      "zh": "目標出現兩次：聚在一邊再抽公因式",
      "en": "Target appears twice: group together and factorise"
     },
     "goal": {
      "zh": "當方程兩邊都有目標字母，懂得展開括號、移到同一邊並抽出公因式。",
      "en": "Expand brackets, collect all target terms on one side, and factor out the target."
     },
     "body": {
      "zh": "DSE 卷一第 1/2 題幾乎必考「目標出現兩次」（例如 $\\hl{h}$ 同時出現在左邊與右邊）。千萬不可以用 $kx=2(x+1)\\Rightarrow x=\\frac{2(x+1)}{k}$ 就停手，因為右邊仍有 $x$！\n正確四步口訣：「① 展開括號 → ② 有目標全部搬去同一邊、無目標搬另一邊 → ③ 抽公因式 → ④ 除走整個括號」：{{math:0}}\n有時候移項前兩邊剛好有相同項（例如 $m^2-am=2a-am$），先抵消反而更快捷：{{math:1}}",
      "en": "HKDSE Paper 1 Q1/Q2 almost always puts the target letter in two places. Stopping at $x=\\frac{2(x+1)}{k}$ is wrong because $x$ still remains on the right!\nFollow four steps: (1) expand; (2) group target terms on one side and non-target terms on the other; (3) take out the common factor; (4) divide by the bracket:{{math:0}}\nWait for lucky cancellations too: identical terms on opposite sides cancel straight away:{{math:1}}"
     },
     "math": [
      "k\\hl{x}=2(\\hl{x}+1)\n\\Rightarrow kx=2x+2\n\\Rightarrow kx-2x=2\n\\Rightarrow (\\hlw{k-2})\\hl{x}=2\n\\Rightarrow \\hlg{x=\\frac{2}{k-2}}",
      "m^2\\xc{-am}=2a\\xc{-am}\n\\Rightarrow m^2=2a\n\\Rightarrow \\hlg{a=\\frac{m^2}{2}}"
     ],
     "warn": {
      "zh": "絕對不可以在主項右邊留下「目標字母本身」！若最後答案寫成 $h=\\frac{hk+k^2+14}{7}$，這個 $h$ 並未獨立成為主項。",
      "en": "Never leave the subject letter on the right-hand side. Writing $h=\\frac{hk+k^2+14}{7}$ is incomplete because $h$ still appears on the right."
     },
     "recall": {
      "prompt": {
       "zh": "要把 $7h-14=hk+k^2$ 中的 $h$ 抽出來，下一步應該怎樣移項並抽公因式？",
       "en": "To isolate $h$ from $7h-14=hk+k^2$, what is the correct grouped form?"
      },
      "options": [
       {
        "math": "h(7+k)=14+k^2"
       },
       {
        "math": "h(7-k)=14+k^2"
       },
       {
        "math": "h(7-k)=k^2-14"
       }
      ],
      "answer": 1,
      "explanation": {
       "zh": "$hk$ 搬過左邊變 $-hk$，$-14$ 搬過右邊變 $+14$，所以得 $7h-hk=14+k^2 \\Rightarrow h(7-k)=14+k^2$。",
       "en": "Move $hk$ left as $-hk$ and $-14$ right as $+14$ to get $h(7-k)=14+k^2$."
      }
     },
     "vocab": [
      {
       "en": "common factor",
       "zh": "公因式"
      },
      {
       "en": "like terms",
       "zh": "同類項"
      }
     ]
    },
    {
     "id": "ws03-c4",
     "topic": "ws03",
     "title": {
      "zh": "數值變化與負號上下同時變號",
      "en": "Value changes and flipping signs in fractions"
     },
     "goal": {
      "zh": "會從主項式直接讀出數值增減，並懂把分數分子分母同乘 $-1$ 配對 MC 選項。",
      "en": "Find the exact change when one variable changes, and multiply top and bottom by $-1$ to match MC options."
     },
     "body": {
      "zh": "DSE 卷一第 5 題常在 (b) 部問：「若 $m$ 增加 $3$，寫出 $n$ 的數值變化。」\n先把 (a) 部的主項式拆成線性項：{{math:0}}\n當 $m$ 增加 $\\Delta m=+3$，$n$ 的變化就是係數 $-\\frac{5}{3}$ 乘以 $+3$，等於 $-5$——即「$n$ 減少 $5$」（不要只寫一個負號，答明增加或減少最穩陣）！\n做卷二 MC 時，若自己算出的分數是 $\\frac{4-x}{-3}$ 但選項全部正分母，記得分子分母同乘 $-1$：{{math:1}}",
      "en": "Paper 1 Q5(b) often asks: “If $m$ is increased by $3$, write down the change in $n$.”\nSplit the formula from (a) into its constant and linear rate term:{{math:0}}\nWhen $m$ increases by $+3$, the change in $n$ is $\\left(-\\frac{5}{3}\\right)(+3)=-5$, meaning $n$ decreases by $5$ (always state increase or decrease clearly!).\nIn Paper 2 MC, if your fraction has opposite signs from the options, multiply both numerator and denominator by $-1$:{{math:1}}"
     },
     "math": [
      "n=\\frac{9-5m}{3}=3\\hlw{-\\frac{5}{3}}m\n\\Delta n=\\left(-\\frac{5}{3}\\right)(\\hl{+3})=\\hlg{-5}",
      "\\frac{7-3n}{4}=\\frac{-3n+7}{4}\n\\frac{2-m}{m-3}=\\frac{\\hlw{m-2}}{\\hlw{3-m}}"
     ],
     "translate": {
      "caption": {
       "zh": "由主項係數讀出變化量（正＝增加、負＝減少）",
       "en": "Reading change directly from the coefficient"
      },
      "rows": [
       {
        "clue": {
         "en": "$n=3-\\frac{5}{3}m$, $m$ increased by $3$",
         "zh": "$m$ 增加 $3$（$\\Delta m=+3$）"
        },
        "math": "\\left(-\\frac{5}{3}\\right)(+3)=-5 \\text{ (dec. }5\\text{)}"
       },
       {
        "clue": {
         "en": "$y=\\frac{7-4x}{12}$, $x$ decreased by $12$",
         "zh": "$x$ 減少 $12$（$\\Delta x=-12$）"
        },
        "math": "\\left(-\\frac{1}{3}\\right)(-12)=+4 \\text{ (inc. }4\\text{)}"
       }
      ]
     },
     "warn": {
      "zh": "題目問「數值的變化 (change)」，如果計出 $\\Delta y=+4$ 要答「增加 $4$」(increase of $4$)，計出 $-5$ 要答「減少 $5$」(decrease of $5$)，以免漏掉方向。",
      "en": "Always state the direction of change—either “increases by $4$” or “decreases by $5$”—rather than leaving a bare negative sign."
     },
     "recall": {
      "prompt": {
       "zh": "已知 $a=4-2b$。若 $b$ 增加 $3$，$a$ 的數值變化是多少？",
       "en": "Given $a=4-2b$, if $b$ increases by $3$, what is the change in $a$?"
      },
      "options": [
       {
        "zh": "增加 $6$",
        "en": "Increases by $6$"
       },
       {
        "zh": "減少 $6$",
        "en": "Decreases by $6$"
       },
       {
        "zh": "減少 $2$",
        "en": "Decreases by $2$"
       }
      ],
      "answer": 1,
      "explanation": {
       "zh": "$b$ 的係數是 $-2$。當 $b$ 增加 $3$，變化 $= (-2)(+3) = -6$，即減少 $6$。",
       "en": "The coefficient of $b$ is $-2$. Increasing $b$ by $3$ changes $a$ by $(-2)(+3)=-6$, a decrease of $6$."
      }
     },
     "vocab": [
      {
       "en": "increase / decrease",
       "zh": "增加／減少"
      },
      {
       "en": "equivalent fraction",
       "zh": "等值分式"
      }
     ]
    }
   ],
   "long": [
    {
     "id": "eph-ws03-key1a",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E01",
     "source": "概念重點 · 基礎示範",
     "stem": {
      "zh": "把 $x$ 轉為公式 $y=\\frac{x}{2}-3$ 的主項。",
      "en": "Make $x$ the subject of the formula $y=\\frac{x}{2}-3$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws03-c1"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 先移走最外層的減 3",
         "en": "Step 1 · Move the outer -3 first"
        },
        "math": "y=\\frac{x}{2}\\hlw{-3}\n\\Rightarrow y\\hlw{+3}=\\frac{x}{2}",
        "zh": "目標 $x$ 先除以 $2$ 再減 $3$，由外到內拆走運算：先把 $-3$ 搬去左邊變成 $+3$。",
        "en": "Undo operations from the outside in: move $-3$ to the left as $+3$ first.",
        "think": {
         "prompt": {
          "zh": "要把 $y=\\frac{x}{2}-3$ 中的 $x$ 轉為主項，第一步先做哪一個最不易出錯？",
          "en": "To make $x$ the subject of $y=\\frac{x}{2}-3$, which first step is cleanest?"
         },
         "options": [
          {
           "zh": "兩邊加 $3$，令右邊只剩 $\\frac{x}{2}$",
           "en": "Add $3$ to both sides so $\\frac{x}{2}$ stands alone"
          },
          {
           "zh": "只把 $y$ 乘以 $2$，忘記乘 $-3$",
           "en": "Multiply only $y$ by $2$, leaving $-3$ unchanged",
           "hint": {
            "zh": "兩邊同乘 $2$ 時，右邊的 $-3$ 也必須一起乘 $2$；先搬走 $-3$ 更簡單。",
            "en": "Multiplying by $2$ must hit $-3$ too; moving $-3$ first is much safer."
           }
          }
         ],
         "answer": 0
        }
       },
       {
        "title": {
         "zh": "第 2 步 · 兩邊同乘 2 消去分母",
         "en": "Step 2 · Multiply both sides by 2"
        },
        "math": "\\hl{2}(y+3)=x\n\\Rightarrow \\hlg{x=2(y+3)}",
        "zh": "兩邊同乘 $2$ 消去分母，記得把整組 $(y+3)$ 加上括號，再把 $x$ 寫在左邊即可。",
        "en": "Multiply both sides by $2$, wrapping $(y+3)$ in brackets, then write $x$ on the left."
       }
      ],
      "traps": [
       {
        "label": "漏寫括號",
        "labelEn": "Missing brackets",
        "zh": "把 $y+3$ 乘以 $2$ 時寫成 $2y+3$，忘了把 $+3$ 也乘 $2$。",
        "en": "Writing $2y+3$ instead of $2(y+3)$ forgets to multiply $+3$ by $2$."
       }
      ],
      "tip": {
       "zh": "轉主項就像剝洋蔥：先搬走最外層的加減，再乘走分母或除走係數。",
       "en": "Change the subject from the outside in: undo outer addition/subtraction before clearing fractions."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $y=5$ 得 $x=2(5+3)=16$；代回原式 $\\frac{16}{2}-3=8-3=5=y$，完全吻合。",
        "en": "Test $y=5$: $x=2(5+3)=16$, and $\\frac{16}{2}-3=5=y$. Verified."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $x$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $x$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=2y+3",
        "x=2(y+3)",
        "x=2(y-3)",
        "x=\\frac{y+3}{2}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-key1b",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E02",
     "source": "概念重點 · 基礎示範",
     "stem": {
      "zh": "把 $x$ 轉為公式 $kx=2(x+1)$ 的主項。",
      "en": "Make $x$ the subject of the formula $kx=2(x+1)$."
     },
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 先展開括號",
         "en": "Step 1 · Expand the bracket"
        },
        "math": "kx=2(x+1)\n\\Rightarrow kx=\\hl{2x+2}",
        "zh": "目標 $x$ 同時出現在左右兩邊且藏在括號裡，第一步先把 $2(x+1)$ 展開。",
        "en": "Since $x$ appears on both sides and inside a bracket, expand $2(x+1)$ first."
       },
       {
        "title": {
         "zh": "第 2 步 · 把含 $x$ 的項聚在同一邊並抽公因式",
         "en": "Step 2 · Group $x$-terms and factorise"
        },
        "math": "kx\\hlw{-2x}=2\n\\Rightarrow (\\hl{k-2})x=2",
        "zh": "把右邊的 $+2x$ 移去左邊變 $-2x$，然後抽出公因式 $x$。",
        "en": "Transpose $2x$ to the left as $-2x$, then take out the common factor $x$.",
        "think": {
         "prompt": {
          "zh": "來到 $kx-2x=2$，接下來怎樣只留下一個 $x$？",
          "en": "From $kx-2x=2$, how do we combine the two $x$-terms into one?"
         },
         "options": [
          {
           "zh": "抽出公因式 $x$，寫成 $(k-2)x=2$",
           "en": "Factor out $x$ to get $(k-2)x=2$"
          },
          {
           "zh": "直接把 $k$ 除過去寫成 $x=\\frac{2+2x}{k}$",
           "en": "Divide by $k$ to get $x=\\frac{2+2x}{k}$",
           "hint": {
            "zh": "右邊不可以再出現目標字母 $x$！必須把所有 $x$ 聚在一起抽公因式。",
            "en": "The target $x$ cannot stay on the right—group all $x$-terms and factor out $x$."
           }
          }
         ],
         "answer": 0
        }
       },
       {
        "title": {
         "zh": "第 3 步 · 兩邊同除以括號 $(k-2)$",
         "en": "Step 3 · Divide both sides by $(k-2)$"
        },
        "math": "\\hlg{x=\\frac{2}{k-2}}",
        "zh": "兩邊同除以 $(k-2)$，使 $x$ 單獨留在左邊且係數為 $1$。",
        "en": "Divide both sides by $(k-2)$ so $x$ stands alone with coefficient $1$."
       }
      ],
      "traps": [
       {
        "label": "右邊仍留目標字母",
        "labelEn": "Subject left on RHS",
        "zh": "未把所有 $x$ 移到同一邊就除以 $k$，導致右邊仍然含有 $x$。",
        "en": "Dividing by $k$ before grouping leaves $x$ on the right-hand side."
       }
      ],
      "tip": {
       "zh": "只要目標出現超過一次，固定四步：展開 → 聚一邊 → 抽公因式 → 除走括號。",
       "en": "Whenever the target appears twice: expand, group on one side, factorise, then divide."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "取 $k=5$ 得 $x=\\frac{2}{3}$；原式左邊 $5(\\frac{2}{3})=\\frac{10}{3}$，右邊 $2(\\frac{2}{3}+1)=\\frac{10}{3}$，吻合。",
        "en": "Test $k=5$: $x=\\frac{2}{3}$; L.H.S. $=\\frac{10}{3}$ and R.H.S. $=2(\\frac{5}{3})=\\frac{10}{3}$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $x$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $x$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=\\frac{2}{k-2}",
        "x=\\frac{2}{k+2}",
        "x=\\frac{2}{2-k}",
        "x=\\frac{1}{k-2}"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-a01",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E03",
     "source": "基礎重溫",
     "stem": {
      "zh": "把 $x$ 轉為以下各公式的主項。",
      "en": "Make $x$ the subject of the following formulas."
     },
     "parts": [
      {
       "label": "(a)",
       "text": "$y=3x+1$",
       "marks": 0
      },
      {
       "label": "(b)",
       "text": "$y=4(x+5)$",
       "marks": 0
      }
     ],
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws03-c1"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 先減 1 再除以 3",
         "en": "Step 1 · (a) Subtract 1 then divide by 3"
        },
        "math": "y=3x+1 \\Rightarrow y-1=3x\n\\Rightarrow \\hlg{x=\\frac{y-1}{3}}",
        "zh": "先把 $+1$ 移到左邊成 $y-1=3x$，再兩邊同除以 $3$ 得 $x=\\frac{y-1}{3}$。",
        "en": "Subtract $1$ to get $y-1=3x$, then divide both sides by $3$."
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 先除以 4 再減 5",
         "en": "Step 2 · (b) Divide by 4 then subtract 5"
        },
        "math": "y=4(x+5) \\Rightarrow \\frac{y}{4}=x+5\n\\Rightarrow \\hlg{x=\\frac{y}{4}-5}",
        "zh": "先把括號外的 $4$ 除到左邊成 $\\frac{y}{4}=x+5$，再減 $5$ 得 $x=\\frac{y}{4}-5$（寫成 $\\frac{y-20}{4}$ 亦等值）。",
        "en": "Divide by the outer $4$ to get $\\frac{y}{4}=x+5$, then subtract $5$ (equivalent to $\\frac{y-20}{4}$)."
       }
      ],
      "traps": [
       {
        "label": "次序顛倒",
        "labelEn": "Wrong operation order",
        "zh": "在 (b) 中若未除 $4$ 就先減 $5$，會錯得 $x=\\frac{y-5}{4}$；記緊括號外的乘數要連同 $+5$ 一起處理。",
        "en": "Subtracting $5$ before dividing by $4$ wrongly gives $\\frac{y-5}{4}$."
       }
      ],
      "tip": {
       "zh": "分清「先乘後加」與「先加後乘」：最外層的運算一定要最先搬走。",
       "en": "Check which operation is outermost—undo that layer first."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "(a) 代 $y=7$ 得 $x=2$，原式 $3(2)+1=7$；(b) 代 $y=28$ 得 $x=2$，原式 $4(2+5)=28$。",
        "en": "(a) $y=7\\Rightarrow x=2$, $3(2)+1=7$; (b) $y=28\\Rightarrow x=2$, $4(2+5)=28$."
       }
      ],
      "reflect": {
       "zh": "比較 (a) 與 (b) 的結構，合上步驟自己重做一次，確保等號右邊沒有留下 $x$。",
       "en": "Compare the structures of (a) and (b), then redo both on paper ensuring $x$ does not appear on the right."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "x=\\frac{y-1}{3}",
        "x=\\frac{y+1}{3}",
        "x=\\frac{y}{3}-1",
        "x=3(y-1)"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "x=\\frac{y-5}{4}",
        "x=\\frac{y}{4}-5",
        "x=\\frac{y}{4}+5",
        "x=4y-5"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-a02",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E04",
     "source": "基礎重溫",
     "stem": {
      "zh": "把 $k$ 轉為以下各公式的主項。",
      "en": "Make $k$ the subject of the following formulas."
     },
     "parts": [
      {
       "label": "(a)",
       "text": "$h=\\frac{1-7k}{2}$",
       "marks": 0
      },
      {
       "label": "(b)",
       "text": "$\\frac{k+h}{9}=h-1$",
       "marks": 0
      }
     ],
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws03-c1",
       "ws03-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 乘 2 去分母再把 $-7k$ 搬正",
         "en": "Step 1 · (a) Multiply by 2 and make $7k$ positive"
        },
        "math": "2h=1-7k \\Rightarrow 7k=1-2h\n\\Rightarrow \\hlg{k=\\frac{1-2h}{7}}",
        "zh": "兩邊乘 $2$ 得 $2h=1-7k$。把 $-7k$ 移左邊變 $+7k$、$2h$ 移右邊變 $-2h$，最後除以 $7$。",
        "en": "Multiply by $2$ to get $2h=1-7k$. Move $-7k$ left and $2h$ right, then divide by $7$."
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 整邊乘 9 並加括號展開",
         "en": "Step 2 · (b) Multiply the entire right side by 9"
        },
        "math": "k+h=\\hlw{9}(h-1)=9h-9\n\\Rightarrow \\hlg{k=8h-9}",
        "zh": "兩邊同乘 $9$，右邊是 $9(h-1)=9h-9$；再把 $+h$ 移右邊減去得 $k=8h-9$。",
        "en": "Multiply both sides by $9$ to get $k+h=9(h-1)=9h-9$, then subtract $h$."
       }
      ],
      "traps": [
       {
        "label": "漏乘常數 -1",
        "labelEn": "Forgetting to multiply -1",
        "zh": "在 (b) 中把 $h-1$ 乘以 $9$ 時常漏乘 $-1$ 而錯寫成 $9h-1$。",
        "en": "In (b), multiplying $h-1$ by $9$ must give $9h-9$, not $9h-1$."
       }
      ],
      "tip": {
       "zh": "去分母乘過等號對面時，對面有多過一項就必定加括號！",
       "en": "Always bracket multi-term sides when multiplying out a denominator."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "(a) 代 $h=4\\Rightarrow k=-1$，原式 $\\frac{1-7(-1)}{2}=4$；(b) 代 $h=2\\Rightarrow k=7$，原式 $\\frac{7+2}{9}=1=2-1$。",
        "en": "(a) $h=4\\Rightarrow k=-1$, $\\frac{1+7}{2}=4$; (b) $h=2\\Rightarrow k=7$, $\\frac{9}{9}=1$."
       }
      ],
      "reflect": {
       "zh": "比較 (a) 與 (b) 的結構，合上步驟自己重做一次，確保等號右邊沒有留下 $k$。",
       "en": "Compare the structures of (a) and (b), then redo both on paper ensuring $k$ does not appear on the right."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "k=\\frac{2h-1}{7}",
        "k=\\frac{1-2h}{7}",
        "k=\\frac{1+2h}{7}",
        "k=\\frac{2h+1}{7}"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "k=8h-1",
        "k=10h-9",
        "k=8h-9",
        "k=9h-9"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws03-a03",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E05",
     "source": "基礎重溫",
     "stem": {
      "zh": "把 $a$ 轉為以下各公式的主項。",
      "en": "Make $a$ the subject of the following formulas."
     },
     "parts": [
      {
       "label": "(a)",
       "text": "$\\frac{1}{a}-3=2b$",
       "marks": 0
      },
      {
       "label": "(b)",
       "text": "$\\frac{3+b}{5-a}=b$",
       "marks": 0
      }
     ],
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws03-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 先孤立 $\\frac{1}{a}$ 再兩邊取倒數",
         "en": "Step 1 · (a) Isolate $\\frac{1}{a}$ then take reciprocals"
        },
        "math": "\\frac{1}{a}=2b+3\n\\Rightarrow \\hlg{a=\\frac{1}{2b+3}}",
        "zh": "先把 $-3$ 移右邊得 $\\frac{1}{a}=2b+3$，再將整組 $(2b+3)$ 與 $a$ 對調位置得 $a=\\frac{1}{2b+3}$。",
        "en": "Move $-3$ right to get $\\frac{1}{a}=2b+3$, then invert both sides to get $a=\\frac{1}{2b+3}$."
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 乘走分母 $(5-a)$ 再整理 $ab$",
         "en": "Step 2 · (b) Multiply by $(5-a)$ and isolate $ab$"
        },
        "math": "3+b=b(5-a)=5b-ab\n\\Rightarrow ab=4b-3 \\Rightarrow \\hlg{a=\\frac{4b-3}{b}}",
        "zh": "兩邊同乘 $(5-a)$ 並展開得 $3+b=5b-ab$；把 $-ab$ 移左邊、$3+b$ 移右邊得 $ab=4b-3$，最後除以 $b$。",
        "en": "Multiply by $(5-a)$ to get $3+b=5b-ab$, rearrange to $ab=4b-3$, and divide by $b$."
       }
      ],
      "traps": [
       {
        "label": "錯誤逐項取倒數",
        "labelEn": "Inverting term by term",
        "zh": "在 (a) 不可把 $\\frac{1}{a}-3=2b$ 逐項倒數成 $a-\\frac{1}{3}=\\frac{1}{2b}$！必須先合併成單一分數才取倒數。",
        "en": "Never invert $\\frac{1}{a}-3=2b$ term by term; isolate $\\frac{1}{a}$ first."
       }
      ],
      "tip": {
       "zh": "目標在分母時，先令分數單獨站一邊，再取倒數或乘走整個分母。",
       "en": "When the subject sits in a denominator, isolate the fraction before inverting or multiplying out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "(a) $b=1\\Rightarrow a=\\frac{1}{5}$，原式 $5-3=2$；(b) $b=3\\Rightarrow a=3$，原式 $\\frac{6}{2}=3$。",
        "en": "(a) $b=1\\Rightarrow a=\\frac{1}{5}$, $5-3=2$; (b) $b=3\\Rightarrow a=3$, $\\frac{6}{2}=3$."
       }
      ],
      "reflect": {
       "zh": "比較 (a) 與 (b) 的結構，合上步驟自己重做一次，確保等號右邊沒有留下 $a$。",
       "en": "Compare the structures of (a) and (b), then redo both on paper ensuring $a$ does not appear on the right."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "a=\\frac{1}{2b+3}",
        "a=\\frac{1}{2b-3}",
        "a=\\frac{1}{2b}+3",
        "a=2b+3"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "a=\\frac{6b-3}{b}",
        "a=\\frac{4b+3}{b}",
        "a=\\frac{4b-3}{b}",
        "a=\\frac{3-4b}{b}"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws03-a04",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E06",
     "source": "基礎重溫",
     "stem": {
      "zh": "把 $m$ 轉為以下各公式的主項。",
      "en": "Make $m$ the subject of the following formulas."
     },
     "parts": [
      {
       "label": "(a)",
       "text": "$9(m-3)=n+m$",
       "marks": 0
      },
      {
       "label": "(b)",
       "text": "$8(m+7n)=m+6$",
       "marks": 0
      }
     ],
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 展開括號、合併 $m$ 項再除以 8",
         "en": "Step 1 · (a) Expand, collect $m$, and divide by 8"
        },
        "math": "9m-27=n+m \\Rightarrow 8m=n+27\n\\Rightarrow \\hlg{m=\\frac{n+27}{8}}",
        "zh": "展開左邊得 $9m-27=n+m$，把 $m$ 移左邊減去、$-27$ 移右邊加上得 $8m=n+27$，再除以 $8$。",
        "en": "Expand to $9m-27=n+m$, collect $8m=n+27$, and divide by $8$."
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 展開括號、合併 $m$ 項再除以 7",
         "en": "Step 2 · (b) Expand, collect $m$, and divide by 7"
        },
        "math": "8m+56n=m+6 \\Rightarrow 7m=6-56n\n\\Rightarrow \\hlg{m=\\frac{6-56n}{7}}",
        "zh": "展開左邊得 $8m+56n=m+6$，把 $m$ 移左邊、$56n$ 移右邊得 $7m=6-56n$，再除以 $7$。",
        "en": "Expand to $8m+56n=m+6$, collect $7m=6-56n$, and divide by $7$."
       }
      ],
      "traps": [
       {
        "label": "漏乘括號內第二項",
        "labelEn": "Forgetting second bracket term",
        "zh": "展開 $8(m+7n)$ 時容易錯寫成 $8m+7n$，緊記 $8\\times 7n=56n$。",
        "en": "Remember $8(m+7n)=8m+56n$, not $8m+7n$."
       }
      ],
      "tip": {
       "zh": "兩邊都有目標 $m$ 時，先拆括號再把 $m$ 全移到同一邊合併。",
       "en": "When $m$ appears on both sides, expand first and collect all $m$-terms together."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "(a) $n=5\\Rightarrow m=4$，左式 $9(1)=9$、右式 $5+4=9$；(b) $n=0\\Rightarrow m=\\frac{6}{7}$，兩邊皆為 $\\frac{48}{7}$。",
        "en": "(a) $n=5\\Rightarrow m=4$, $9(1)=5+4$; (b) $n=0\\Rightarrow m=\\frac{6}{7}$, both sides equal $\\frac{48}{7}$."
       }
      ],
      "reflect": {
       "zh": "比較 (a) 與 (b) 的結構，合上步驟自己重做一次，確保等號右邊沒有留下 $m$。",
       "en": "Compare the structures of (a) and (b), then redo both on paper ensuring $m$ does not appear on the right."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "m=\\frac{n+27}{8}",
        "m=\\frac{n-27}{8}",
        "m=\\frac{n+3}{8}",
        "m=\\frac{n+27}{10}"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "m=\\frac{6+56n}{7}",
        "m=\\frac{6-7n}{7}",
        "m=\\frac{56n-6}{7}",
        "m=\\frac{6-56n}{7}"
       ],
       "answer": "D"
      }
     ]
    },
    {
     "id": "eph-ws03-a05",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E07",
     "source": "基礎重溫",
     "stem": {
      "zh": "把 $y$ 轉為以下各公式的主項。",
      "en": "Make $y$ the subject of the following formulas."
     },
     "parts": [
      {
       "label": "(a)",
       "text": "$\\frac{x+5y}{y}=4$",
       "marks": 0
      },
      {
       "label": "(b)",
       "text": "$k=\\frac{2-y}{y}$",
       "marks": 0
      }
     ],
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws03-c2",
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 兩邊同乘 $y$ 再把 $y$ 聚在一邊",
         "en": "Step 1 · (a) Multiply by $y$ and collect $y$"
        },
        "math": "x+5y=4y \\Rightarrow 5y-4y=-x\n\\Rightarrow \\hlg{y=-x}",
        "zh": "兩邊同乘 $y$ 得 $x+5y=4y$，把 $4y$ 移左邊、$x$ 移右邊直接化簡成 $y=-x$。",
        "en": "Multiply by $y$ to get $x+5y=4y$, move $4y$ left and $x$ right to get $y=-x$."
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 兩邊同乘 $y$、聚項再抽公因式 $y$",
         "en": "Step 2 · (b) Multiply by $y$, group and factorise $y$"
        },
        "math": "ky=2-y \\Rightarrow ky+y=2\n\\Rightarrow (k+1)y=2 \\Rightarrow \\hlg{y=\\frac{2}{k+1}}",
        "zh": "兩邊同乘 $y$ 得 $ky=2-y$，移項得 $ky+y=2$，抽出 $y$ 記得留下 $+1$，最後除以 $(k+1)$。",
        "en": "Multiply by $y$ to get $ky=2-y$, group as $(k+1)y=2$, and divide by $(k+1)$."
       }
      ],
      "traps": [
       {
        "label": "抽公因式漏寫 +1",
        "labelEn": "Dropping +1 when factorising",
        "zh": "把 $ky+y$ 抽 $y$ 時容易錯寫成 $ky$，記得單獨一個 $+y$ 抽走 $y$ 後留下 $+1$。",
        "en": "Factoring $y$ out of $ky+y$ leaves $(k+1)y$, never $ky$."
       }
      ],
      "tip": {
       "zh": "抽公因式時數一數原本有幾項，括號裡就應該有幾項！",
       "en": "Count the terms before factorising: $ky+y$ has two terms, so the bracket $(k+1)$ must have two terms."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "(a) 代 $x=3\\Rightarrow y=-3$，原式 $\\frac{3-15}{-3}=4$；(b) 代 $k=1\\Rightarrow y=1$，原式 $\\frac{2-1}{1}=1$。",
        "en": "(a) $x=3\\Rightarrow y=-3$, $\\frac{-12}{-3}=4$; (b) $k=1\\Rightarrow y=1$, $\\frac{1}{1}=1$."
       }
      ],
      "reflect": {
       "zh": "比較 (a) 與 (b) 的結構，合上步驟自己重做一次，確保等號右邊沒有留下 $y$。",
       "en": "Compare the structures of (a) and (b), then redo both on paper ensuring $y$ does not appear on the right."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "y=x",
        "y=-x",
        "y=-\\frac{x}{9}",
        "y=\\frac{x}{9}"
       ],
       "answer": "B"
      },
      {
       "part": "(b)",
       "options": [
        "y=\\frac{2}{k-1}",
        "y=\\frac{2}{k}",
        "y=\\frac{2}{k+1}",
        "y=\\frac{k+1}{2}"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws03-a06",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E01",
     "source": "基礎重溫",
     "stem": {
      "zh": "把 $h$ 轉為以下各公式的主項。",
      "en": "Make $h$ the subject of the following formulas."
     },
     "parts": [
      {
       "label": "(a)",
       "text": "$\\frac{3}{h+2}=\\frac{k}{h}$",
       "marks": 0
      },
      {
       "label": "(b)",
       "text": "$\\frac{k}{h-7}=\\frac{4}{h+9}$",
       "marks": 0
      }
     ],
     "review": null,
     "marks": 0,
     "kind": "short",
     "solution": {
      "concepts": [
       "ws03-c2",
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 交叉相乘、聚 $h$ 並抽公因式",
         "en": "Step 1 · (a) Cross-multiply, group $h$, and factorise"
        },
        "math": "3h=k(h+2)=kh+2k\n\\Rightarrow (3-k)h=2k \\Rightarrow \\hlg{h=\\frac{2k}{3-k}}",
        "zh": "交叉相乘得 $3h=k(h+2)=kh+2k$，將 $kh$ 移左邊抽公因式 $(3-k)h=2k$，除以 $(3-k)$。",
        "en": "Cross-multiply to $3h=kh+2k$, collect $(3-k)h=2k$, and divide by $(3-k)$."
       },
       {
        "title": {
         "zh": "第 2 步 · (b) 交叉相乘、展開並把 $h$ 聚在同一邊",
         "en": "Step 2 · (b) Cross-multiply, expand, and collect $h$"
        },
        "math": "k(h+9)=4(h-7)\n\\Rightarrow kh+9k=4h-28\n\\Rightarrow 9k+28=(4-k)h \\Rightarrow \\hlg{h=\\frac{9k+28}{4-k}}",
        "zh": "交叉相乘得 $kh+9k=4h-28$；把 $kh$ 移右邊、$-28$ 移左邊得 $(4-k)h=9k+28$，除以 $(4-k)$。",
        "en": "Cross-multiply to $kh+9k=4h-28$, group $(4-k)h=9k+28$, and divide by $(4-k)$."
       }
      ],
      "traps": [
       {
        "label": "移項忘記變號",
        "labelEn": "Forgetting sign flip on transpose",
        "zh": "把 $-28$ 搬過等號時必須變成 $+28$，把 $+kh$ 搬過對面變成 $-kh$。",
        "en": "Moving $-28$ across gives $+28$, and moving $+kh$ gives $-kh$."
       }
      ],
      "tip": {
       "zh": "兩邊各一個分式時，先交叉相乘變成整式，再跟隨「展開 → 聚項 → 抽因式 → 除括號」。",
       "en": "For one fraction on each side: cross-multiply, expand, group, factorise, and divide."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "(a) $k=1\\Rightarrow h=1$，兩邊為 $1$；(b) $k=2\\Rightarrow h=23$，左式 $\\frac{2}{16}=\\frac{1}{8}$、右式 $\\frac{4}{32}=\\frac{1}{8}$。",
        "en": "(a) $k=1\\Rightarrow h=1$, both sides $1$; (b) $k=2\\Rightarrow h=23$, both sides $\\frac{1}{8}$."
       }
      ],
      "reflect": {
       "zh": "比較 (a) 與 (b) 的結構，合上步驟自己重做一次，確保等號右邊沒有留下 $h$。",
       "en": "Compare the structures of (a) and (b), then redo both on paper ensuring $h$ does not appear on the right."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "h=\\frac{2k}{3-k}",
        "h=\\frac{2k}{3+k}",
        "h=\\frac{2k}{k-3}",
        "h=\\frac{3-k}{2k}"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "h=\\frac{9k-28}{4-k}",
        "h=\\frac{9k+28}{4+k}",
        "h=\\frac{9k+28}{4-k}",
        "h=\\frac{28-9k}{4-k}"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws03-bex01",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E02",
     "source": "典型例題 [HKDSE 2023 Paper 1 Q1]",
     "stem": {
      "zh": "把 $h$ 轉為公式 $\\frac{7}{h+k}=\\frac{k}{h-2}$ 的主項。",
      "en": "Make $h$ the subject of the formula $\\frac{7}{h+k}=\\frac{k}{h-2}$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c2",
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 交叉相乘清分母並展開",
         "en": "Step 1 · Cross-multiply and expand"
        },
        "math": "7(h-2)=k(h+k)\n\\Rightarrow 7h-14=hk+k^{2}",
        "zh": "兩邊各一個分式，先交叉相乘（記得加括號！）拿第一分方法分，再逐項展開得 $7h-14=hk+k^{2}$。",
        "en": "Cross-multiply with brackets for the first method mark, then expand to $7h-14=hk+k^{2}$.",
        "marking": "(1M)",
        "think": {
         "prompt": {
          "zh": "交叉相乘 $\\frac{7}{h+k}=\\frac{k}{h-2}$ 後，右邊展開應是哪一項？",
          "en": "After cross-multiplying $\\frac{7}{h+k}=\\frac{k}{h-2}$, what does $k(h+k)$ expand to?"
         },
         "options": [
          {
           "zh": "$hk+k^{2}$",
           "en": "$hk+k^{2}$"
          },
          {
           "zh": "$hk+k$",
           "en": "$hk+k$",
           "hint": {
            "zh": "括號內第二項是 $k$，$k\\times k=k^{2}$，不是 $k$。",
            "en": "$k\\times k=k^{2}$, not $k$."
           }
          }
         ],
         "answer": 0
        }
       },
       {
        "title": {
         "zh": "第 2 步 · 把含 $h$ 的項全部移去左邊",
         "en": "Step 2 · Collect all $h$-terms on one side"
        },
        "math": "7\\hl{h}-\\hl{h}k=14+k^{2}\n\\Rightarrow \\hl{h}(7-k)=14+k^{2}",
        "zh": "把 $hk$ 搬去左邊變 $-hk$、$-14$ 搬去右邊變 $+14$，抽出公因式 $h$ 得 $h(7-k)=14+k^{2}$。",
        "en": "Move $hk$ left and $-14$ right, then factor out $h$ to get $h(7-k)=14+k^{2}$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 兩邊同除以 $(7-k)$ 寫出答案",
         "en": "Step 3 · Divide by $(7-k)$ for the final answer"
        },
        "math": "\\hlg{h=\\frac{14+k^{2}}{7-k}}",
        "zh": "最後除以 $(7-k)$ 得 $h=\\frac{14+k^{2}}{7-k}$（或等值形式 $\\frac{-14-k^{2}}{k-7}$）。",
        "en": "Divide by $(7-k)$ to obtain $h=\\frac{14+k^{2}}{7-k}$ (or equivalent).",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "漏乘 $k\\cdot k=k^{2}$",
        "labelEn": "Writing $k$ instead of $k^2$",
        "zh": "展開 $k(h+k)$ 時易漏了平方寫成 $hk+k$。",
        "en": "Expanding $k(h+k)$ gives $hk+k^{2}$, not $hk+k$."
       }
      ],
      "tip": {
       "zh": "這條是標準 3 分卷一第 1 題：1M 交叉相乘、1M 把目標聚一邊、1A 抽因式除括號。",
       "en": "Classic 3-mark Paper 1 Q1 structure: 1M cross-multiply, 1M group subject terms, 1A factorise & divide."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $k=3$ 得 $h=\\frac{14+9}{4}=\\frac{23}{4}$；左式 $\\frac{7}{35/4}=\\frac{4}{5}$，右式 $\\frac{3}{15/4}=\\frac{4}{5}$，正確。",
        "en": "Check $k=3$: $h=\\frac{23}{4}$; both sides evaluate to $\\frac{4}{5}$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $h$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $h$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "h=\\frac{14+k^{2}}{7-k}",
        "h=\\frac{14-k^{2}}{7-k}",
        "h=\\frac{14+k^{2}}{7+k}",
        "h=\\frac{14+k}{7-k}"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-bpr01",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E03",
     "source": "跟進練習",
     "stem": {
      "zh": "把 $a$ 轉為公式 $\\frac{b}{a+4}=\\frac{3}{a-b}$ 的主項。",
      "en": "Make $a$ the subject of the formula $\\frac{b}{a+4}=\\frac{3}{a-b}$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c2",
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 交叉相乘並展開括號",
         "en": "Step 1 · Cross-multiply and expand"
        },
        "math": "b(a-b)=3(a+4)\n\\Rightarrow ab-b^{2}=3a+12",
        "zh": "先交叉相乘得 $b(a-b)=3(a+4)$，再逐項展開為 $ab-b^{2}=3a+12$。",
        "en": "Cross-multiply to $b(a-b)=3(a+4)$, then expand to $ab-b^{2}=3a+12$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 把含 $a$ 的項聚到左邊並抽公因式",
         "en": "Step 2 · Group $a$-terms and factor out $a$"
        },
        "math": "ab-3a=12+b^{2}\n\\Rightarrow \\hl{a}(b-3)=12+b^{2}",
        "zh": "把 $3a$ 移去左邊、$-b^{2}$ 移去右邊得 $ab-3a=12+b^{2}$，抽出公因式 $a$。",
        "en": "Transpose $3a$ left and $-b^{2}$ right to get $a(b-3)=12+b^{2}$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 兩邊除以 $(b-3)$",
         "en": "Step 3 · Divide by $(b-3)$"
        },
        "math": "\\hlg{a=\\frac{12+b^{2}}{b-3}}",
        "zh": "兩邊同除以 $(b-3)$，得出 $a=\\frac{12+b^{2}}{b-3}$。",
        "en": "Divide both sides by $(b-3)$ to get $a=\\frac{12+b^{2}}{b-3}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "漏改 $-b^{2}$ 符號",
        "labelEn": "Forgetting to flip $-b^2$",
        "zh": "把左邊的 $-b^{2}$ 移去右邊時必須變為 $+b^{2}$。",
        "en": "Transposing $-b^{2}$ to the right changes it to $+b^{2}$."
       }
      ],
      "tip": {
       "zh": "做完立即檢查兩件事：① 右邊還有沒有 $a$？② 展開括號時 $b\\times(-b)$ 有沒有寫成 $-b^{2}$？",
       "en": "Double-check two things: no $a$ left on the right, and $b(-b)=-b^{2}$."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $b=5$ 得 $a=\\frac{37}{2}$；左式 $\\frac{5}{45/2}=\\frac{2}{9}$，右式 $\\frac{3}{27/2}=\\frac{2}{9}$，正確。",
        "en": "Test $b=5$: $a=\\frac{37}{2}$; both sides equal $\\frac{2}{9}$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $a$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $a$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "a=\\frac{12-b^{2}}{b-3}",
        "a=\\frac{12+b^{2}}{b-3}",
        "a=\\frac{12+b^{2}}{b+3}",
        "a=\\frac{12+b^{2}}{3-b}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-bex02",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E04",
     "source": "典型例題 [HKDSE 2014 Paper 1 Q5]",
     "stem": {
      "zh": "考慮公式 $3(2m+n)=m+9$。",
      "en": "Consider the formula $3(2m+n)=m+9$."
     },
     "parts": [
      {
       "label": "(a)",
       "text": "Make $n$ the subject of the above formula.",
       "zh": "把 $n$ 轉為上述公式的主項。",
       "en": "Make $n$ the subject of the above formula.",
       "marks": 2
      },
      {
       "label": "(b)",
       "text": "If the value of $m$ is increased by $3$, write down the change in the value of $n$.",
       "zh": "若 $m$ 的值增加 $3$，寫出 $n$ 的數值變化。",
       "en": "If the value of $m$ is increased by $3$, write down the change in the value of $n$.",
       "marks": 2
      }
     ],
     "review": null,
     "marks": 4,
     "solution": {
      "concepts": [
       "ws03-c1",
       "ws03-c3",
       "ws03-c4"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 展開括號並移項整理",
         "en": "Step 1 · (a) Expand and isolate $3n$"
        },
        "math": "3(2m+n)=m+9\n\\Rightarrow 6m+3n=m+9\n\\Rightarrow 3n=9-5m",
        "zh": "先展開左邊得 $6m+3n=m+9$，把 $6m$ 移去右邊減去得 $3n=9-5m$。",
        "en": "Expand the left side to $6m+3n=m+9$, then subtract $6m$ to get $3n=9-5m$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 除以 3 得出 $n$ 為主題公式",
         "en": "Step 2 · (a) Divide by 3 to make $n$ the subject"
        },
        "math": "\\hlg{n=\\frac{9-5m}{3}}=3-\\frac{5}{3}m",
        "zh": "兩邊同除以 $3$ 得 $n=\\frac{9-5m}{3}$（拆開就是 $3-\\frac{5}{3}m$，方便下一步直接看變化）。",
        "en": "Divide by $3$ to get $n=\\frac{9-5m}{3}=3-\\frac{5}{3}m$, ready for part (b).",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 讀取係數計算 $n$ 的增減變化",
         "en": "Step 3 · (b) Compute the change in $n$ from the coefficient"
        },
        "math": "\\Delta n=\\left(\\hlw{-\\frac{5}{3}}\\right)(\\hl{+3})=-5\n\\Rightarrow \\text{decreases by }\\hlg{5}",
        "zh": "$m$ 的係數是 $-\\frac{5}{3}$。當 $m$ 增加 $3$，$n$ 的變化 $=\\left(-\\frac{5}{3}\\right)(+3)=-5$，即 $n$ 減少 $5$。",
        "en": "The coefficient of $m$ is $-\\frac{5}{3}$. When $m$ increases by $3$, $n$ changes by $\\left(-\\frac{5}{3}\\right)(3)=-5$, so $n$ decreases by $5$.",
        "marking": "(1M + 1M)",
        "think": {
         "prompt": {
          "zh": "$n=3-\\frac{5}{3}m$，當 $m$ 增加 $3$ 時，$n$ 會增加還是減少？",
          "en": "In $n=3-\\frac{5}{3}m$, when $m$ increases by $3$, does $n$ increase or decrease?"
         },
         "options": [
          {
           "zh": "減少 $5$（因為 $m$ 的係數是負數）",
           "en": "Decreases by $5$ (negative coefficient of $m$)"
          },
          {
           "zh": "增加 $5$",
           "en": "Increases by $5$",
           "hint": {
            "zh": "留意 $m$ 前面是負號 $-\\frac{5}{3}$：$m$ 變大時，$n$ 會變小！",
            "en": "Notice the minus sign in $-\\frac{5}{3}m$: as $m$ rises, $n$ falls!"
           }
          }
         ],
         "answer": 0
        },
        "translate": {
         "caption": {
          "zh": "從主項式直接讀出變化量",
          "en": "Read change straight from the subject formula"
         },
         "rows": [
          {
           "clue": {
            "en": "Formula from (a)",
            "zh": "把 (a) 拆開看係數"
           },
           "math": "n=3\\hlw{-\\frac{5}{3}}m"
          },
          {
           "clue": {
            "en": "$m$ is increased by $3$",
            "zh": "$m$ 增加 $3$（正號）"
           },
           "math": "\\Delta m=\\hl{+3}"
          },
          {
           "clue": {
            "en": "Change in $n$",
            "zh": "相乘得負數 → 減少 $5$"
           },
           "math": "\\Delta n=\\left(-\\frac{5}{3}\\right)(+3)=\\hlg{-5}"
          }
         ]
        }
       }
      ],
      "traps": [
       {
        "label": "答錯方向或漏寫增減",
        "labelEn": "Missing direction of change",
        "zh": "只寫 $5$ 而沒寫明「減少 (decreases by 5)」，在 DSE 評分準則會失掉方向分。",
        "en": "Writing just $5$ without stating “decreases by $5$” loses the direction mark."
       }
      ],
      "tip": {
       "zh": "求數值變化永遠用兩步：① 看係數正負定方向；② 係數 × 變化量算大小。",
       "en": "For change in value: use the coefficient's sign for direction and multiply by the change."
      },
      "alt": [
       {
        "name": {
         "zh": "代入前後兩個數值對比",
         "en": "Compare two concrete values"
        },
        "zh": "代 $m=0\\Rightarrow n=3$；再代 $m=3\\Rightarrow n=\\frac{9-15}{3}=-2$。由 $3$ 變成 $-2$，明顯減少了 $5$！",
        "en": "Compare $m=0\\Rightarrow n=3$ with $m=3\\Rightarrow n=-2$: from $3$ to $-2$ is a decrease of $5$."
       }
      ],
      "reflect": {
       "zh": "留意 (b) 部直接讀取 (a) 部中 $m$ 的係數：乘上正負變化量就能同時看出方向與大小。",
       "en": "In part (b), read the coefficient of $m$ straight from (a) and multiply by the signed change."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "n=\\frac{9-5m}{3}",
        "n=\\frac{9-7m}{3}",
        "n=\\frac{9+5m}{3}",
        "n=\\frac{5m-9}{3}"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{decreases by }5",
        "\\text{increases by }5",
        "\\text{decreases by }3",
        "\\text{increases by }3"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-bpr02",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E05",
     "source": "跟進練習",
     "stem": {
      "zh": "考慮公式 $4(x-3y)=8x-7$。",
      "en": "Consider the formula $4(x-3y)=8x-7$."
     },
     "parts": [
      {
       "label": "(a)",
       "text": "Make $y$ the subject of the above formula.",
       "zh": "把 $y$ 轉為上述公式的主項。",
       "en": "Make $y$ the subject of the above formula.",
       "marks": 2
      },
      {
       "label": "(b)",
       "text": "If the value of $x$ is decreased by $12$, write down the change in the value of $y$.",
       "zh": "若 $x$ 的值減少 $12$，寫出 $y$ 的數值變化。",
       "en": "If the value of $x$ is decreased by $12$, write down the change in the value of $y$.",
       "marks": 2
      }
     ],
     "review": null,
     "marks": 4,
     "solution": {
      "concepts": [
       "ws03-c1",
       "ws03-c3",
       "ws03-c4"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 展開括號並移項",
         "en": "Step 1 · (a) Expand and isolate $12y$"
        },
        "math": "4x-12y=8x-7\n\\Rightarrow 12y=7-4x",
        "zh": "先展開左邊得 $4x-12y=8x-7$，把 $-12y$ 移右邊變 $+12y$、$8x-7$ 移左邊得 $12y=7-4x$。",
        "en": "Expand to $4x-12y=8x-7$, then rearrange to $12y=7-4x$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 除以 12 寫出主項式",
         "en": "Step 2 · (a) Divide by 12 to isolate $y$"
        },
        "math": "\\hlg{y=\\frac{7-4x}{12}}=\\frac{7}{12}-\\frac{1}{3}x",
        "zh": "兩邊除以 $12$ 得 $y=\\frac{7-4x}{12}$，拆開可見 $x$ 的係數是 $-\\frac{4}{12}=-\\frac{1}{3}$。",
        "en": "Divide by $12$ to get $y=\\frac{7-4x}{12}=\\frac{7}{12}-\\frac{1}{3}x$.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 負負得正：求出 $y$ 增加的幅度",
         "en": "Step 3 · (b) Negative times negative gives an increase"
        },
        "math": "\\Delta y=\\left(\\hlw{-\\frac{1}{3}}\\right)(\\hl{-12})=+4\n\\Rightarrow \\text{increases by }\\hlg{4}",
        "zh": "$x$ 減少 $12$ 即 $\\Delta x=-12$；乘上係數 $-\\frac{1}{3}$ 得 $\\left(-\\frac{1}{3}\\right)(-12)=+4$，即 $y$ 增加 $4$。",
        "en": "Since $x$ decreases by $12$ ($\\Delta x=-12$), $\\Delta y=\\left(-\\frac{1}{3}\\right)(-12)=+4$, so $y$ increases by $4$.",
        "marking": "(1M + 1M)",
        "translate": {
         "caption": {
          "zh": "負係數 × 負變化 ＝ 增加！",
          "en": "Negative coefficient × decrease = increase!"
         },
         "rows": [
          {
           "clue": {
            "en": "Coefficient of $x$ in $y$",
            "zh": "$x$ 的係數是負數"
           },
           "math": "-\\frac{4}{12}=\\hlw{-\\frac{1}{3}}"
          },
          {
           "clue": {
            "en": "$x$ is decreased by $12$",
            "zh": "$x$ 減少 $12$（負號）"
           },
           "math": "\\Delta x=\\hl{-12}"
          },
          {
           "clue": {
            "en": "Change in $y$",
            "zh": "負負得正 → 增加 $4$"
           },
           "math": "\\Delta y=\\left(-\\frac{1}{3}\\right)(-12)=\\hlg{+4}"
          }
         ]
        }
       }
      ],
      "traps": [
       {
        "label": "忽略「減少」的負號",
        "labelEn": "Missing the minus sign of 'decreased'",
        "zh": "$x$ 的係數是負，$x$ 本身又減少，負負得正所以 $y$ 是「增加」而不是減少。",
        "en": "A negative slope times a decrease gives a positive change (an increase)."
       }
      ],
      "tip": {
       "zh": "「減少 $12$」要代入 $-12$，與負係數相乘變正，即「增加」。",
       "en": "Represent “decreased by $12$” as $-12$; multiplying by a negative slope yields an increase."
      },
      "alt": [
       {
        "name": {
         "zh": "代入前後兩個數值對比",
         "en": "Compare two concrete values"
        },
        "zh": "比較 $x=12\\Rightarrow y=\\frac{7-48}{12}=-\\frac{41}{12}$ 與 $x=0\\Rightarrow y=\\frac{7}{12}$，差額為 $+\\frac{48}{12}=+4$。",
        "en": "Compare $x=12\\Rightarrow y=-\\frac{41}{12}$ with $x=0\\Rightarrow y=\\frac{7}{12}$: an increase of $\\frac{48}{12}=4$."
       }
      ],
      "reflect": {
       "zh": "留意 (b) 部直接讀取 (a) 部中 $x$ 的係數：乘上正負變化量就能同時看出方向與大小。",
       "en": "In part (b), read the coefficient of $x$ straight from (a) and multiply by the signed change."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "y=\\frac{7-4x}{12}",
        "y=\\frac{4x-7}{12}",
        "y=\\frac{7+4x}{12}",
        "y=\\frac{7-12x}{12}"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{decreases by }4",
        "\\text{increases by }4",
        "\\text{decreases by }3",
        "\\text{increases by }3"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-b01",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E08",
     "source": "卷一練習 [HKCEE 2009 P1 Q1]",
     "stem": {
      "zh": "把 $m$ 轉為以下各公式的主項。",
      "en": "Make $m$ the subject of the following formulas."
     },
     "parts": [
      {
       "label": "(a)",
       "text": "$\\frac{2m-3n}{4}=5$",
       "marks": 3
      },
      {
       "label": "(b)",
       "text": "$\\frac{5n-4m}{3}=2$",
       "marks": 3
      }
     ],
     "review": null,
     "marks": 6,
     "solution": {
      "concepts": [
       "ws03-c1",
       "ws03-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 乘 4 去分母並移項求 $m$",
         "en": "Step 1 · (a) Multiply by 4 and isolate $m$"
        },
        "math": "2m-3n=20 \\Rightarrow 2m=20+3n",
        "zh": "兩邊同乘 $4$ 得 $2m-3n=20$，再把 $-3n$ 移右邊得 $2m=20+3n$。",
        "en": "Multiply both sides by $4$ to get $2m-3n=20$, then add $3n$ to get $2m=20+3n$.",
        "marking": "(1M + 1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 除以 2 得出答案",
         "en": "Step 2 · (a) Divide by 2"
        },
        "math": "\\hlg{m=\\frac{20+3n}{2}}",
        "zh": "兩邊除以 $2$，得 $m=\\frac{20+3n}{2}$（或 $10+\\frac{3n}{2}$）。",
        "en": "Divide by $2$ to get $m=\\frac{20+3n}{2}$.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 乘 3 去分母並把 $-4m$ 搬正",
         "en": "Step 3 · (b) Multiply by 3 and make $4m$ positive"
        },
        "math": "5n-4m=6 \\Rightarrow 4m=5n-6",
        "zh": "兩邊同乘 $3$ 得 $5n-4m=6$，把 $-4m$ 移去右邊、$6$ 移去左邊得 $4m=5n-6$。",
        "en": "Multiply by $3$ to get $5n-4m=6$, then rearrange to $4m=5n-6$.",
        "marking": "(1M + 1M)"
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 除以 4 得出答案",
         "en": "Step 4 · (b) Divide by 4"
        },
        "math": "\\hlg{m=\\frac{5n-6}{4}}",
        "zh": "兩邊除以 $4$，得 $m=\\frac{5n-6}{4}$。",
        "en": "Divide by $4$ to get $m=\\frac{5n-6}{4}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "負係數變號出錯",
        "labelEn": "Sign flip with negative coefficient",
        "zh": "在 (b) 中把 $-4m$ 留左邊時若忘了把 $6$ 變 $-6$，容易錯成 $\\frac{5n+6}{4}$。",
        "en": "Rearranging $5n-4m=6$ gives $4m=5n-6$, not $5n+6$."
       }
      ],
      "tip": {
       "zh": "目標前面是負號（如 $-4m$）時，把目標移去對面變成正數，最不易出錯。",
       "en": "When the target has a minus sign (like $-4m$), move it to the other side to make it positive."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "(a) $n=2\\Rightarrow m=13$，原式 $\\frac{26-6}{4}=5$；(b) $n=2\\Rightarrow m=1$，原式 $\\frac{10-4}{3}=2$。",
        "en": "(a) $n=2\\Rightarrow m=13$, $\\frac{20}{4}=5$; (b) $n=2\\Rightarrow m=1$, $\\frac{6}{3}=2$."
       }
      ],
      "reflect": {
       "zh": "比較 (a) 與 (b) 的結構，合上步驟自己重做一次，確保等號右邊沒有留下 $m$。",
       "en": "Compare the structures of (a) and (b), then redo both on paper ensuring $m$ does not appear on the right."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "m=\\frac{20+3n}{2}",
        "m=\\frac{20-3n}{2}",
        "m=\\frac{5+3n}{2}",
        "m=\\frac{20+3n}{4}"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "m=\\frac{5n+6}{4}",
        "m=\\frac{6-5n}{4}",
        "m=\\frac{5n-6}{4}",
        "m=\\frac{5n-2}{4}"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws03-b02",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E09",
     "source": "卷一練習 [HKCEE 2004 P1 Q2]",
     "stem": {
      "zh": "把 $x$ 轉為以下各公式的主項。",
      "en": "Make $x$ the subject of the following formulas."
     },
     "parts": [
      {
       "label": "(a)",
       "text": "$y=\\frac{4}{x+3}$",
       "marks": 3
      },
      {
       "label": "(b)",
       "text": "$y=\\frac{6}{k-x}$",
       "marks": 3
      }
     ],
     "review": null,
     "marks": 6,
     "solution": {
      "concepts": [
       "ws03-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 把分母 $(x+3)$ 與 $y$ 對調",
         "en": "Step 1 · (a) Swap $(x+3)$ and $y$"
        },
        "math": "x+3=\\frac{4}{y}",
        "zh": "兩邊同乘 $(x+3)$ 再除以 $y$（即 $y$ 與分母對調），得 $x+3=\\frac{4}{y}$。",
        "en": "Multiply by $(x+3)$ and divide by $y$ to get $x+3=\\frac{4}{y}$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 移走 $+3$ 得出答案",
         "en": "Step 2 · (a) Subtract 3 to isolate $x$"
        },
        "math": "\\hlg{x=\\frac{4}{y}-3}",
        "zh": "把 $+3$ 移去右邊變 $-3$，得 $x=\\frac{4}{y}-3$（寫成 $\\frac{4-3y}{y}$ 亦完全等值）。",
        "en": "Subtract $3$ to get $x=\\frac{4}{y}-3$ (equivalent to $\\frac{4-3y}{y}$).",
        "marking": "(1M + 1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 把分母 $(k-x)$ 與 $y$ 對調",
         "en": "Step 3 · (b) Swap $(k-x)$ and $y$"
        },
        "math": "k-x=\\frac{6}{y}",
        "zh": "同理，先把 $y$ 與分母 $(k-x)$ 對調位置，得 $k-x=\\frac{6}{y}$。",
        "en": "Swap $y$ with $(k-x)$ to obtain $k-x=\\frac{6}{y}$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 把 $-x$ 移右邊變正",
         "en": "Step 4 · (b) Move $-x$ right to make it positive"
        },
        "math": "-x=\\frac{6}{y}-k \\Rightarrow \\hlg{x=k-\\frac{6}{y}}",
        "zh": "把 $-x$ 移右邊、$\\frac{6}{y}$ 移左邊，得 $x=k-\\frac{6}{y}$（或 $\\frac{ky-6}{y}$）。",
        "en": "Rearrange to get $x=k-\\frac{6}{y}$ (equivalent to $\\frac{ky-6}{y}$).",
        "marking": "(1M + 1A)"
       }
      ],
      "traps": [
       {
        "label": "把減號寫反",
        "labelEn": "Reversing subtraction order",
        "zh": "在 (b) 中 $k-x=\\frac{6}{y}$ 容易錯寫成 $x=\\frac{6}{y}-k$，其實剛好差一個負號。",
        "en": "From $k-x=\\frac{6}{y}$, $x=k-\\frac{6}{y}$, not $\\frac{6}{y}-k$."
       }
      ],
      "tip": {
       "zh": "形如 $y=\\frac{A}{B}$ 的公式，直接把 $y$ 與分母整塊 $B$ 對調位置最快！",
       "en": "For $y=\\frac{A}{\\text{block}}$, swapping $y$ and the denominator block in one step is super clean."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "(a) $y=1\\Rightarrow x=1$，原式 $\\frac{4}{4}=1$；(b) $y=2,k=7\\Rightarrow x=4$，原式 $\\frac{6}{3}=2$。",
        "en": "(a) $y=1\\Rightarrow x=1$, $\\frac{4}{4}=1$; (b) $y=2,k=7\\Rightarrow x=4$, $\\frac{6}{3}=2$."
       }
      ],
      "reflect": {
       "zh": "比較 (a) 與 (b) 的結構，合上步驟自己重做一次，確保等號右邊沒有留下 $x$。",
       "en": "Compare the structures of (a) and (b), then redo both on paper ensuring $x$ does not appear on the right."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "x=\\frac{4}{y}-3",
        "x=\\frac{4}{y}+3",
        "x=\\frac{4-3}{y}",
        "x=4y-3"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "x=\\frac{6}{y}-k",
        "x=k+\\frac{6}{y}",
        "x=k-\\frac{6}{y}",
        "x=k-6y"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws03-b03",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E10",
     "source": "卷一練習 [HKCEE 2005 P1 Q1]",
     "stem": {
      "zh": "把 $a$ 轉為以下各公式的主項。",
      "en": "Make $a$ the subject of the following formulas."
     },
     "parts": [
      {
       "label": "(a)",
       "text": "$P=ab+3bc+4ac$",
       "marks": 3
      },
      {
       "label": "(b)",
       "text": "$Q=ab-2bc-3ac$",
       "marks": 3
      }
     ],
     "review": null,
     "marks": 6,
     "solution": {
      "concepts": [
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 把含 $a$ 的兩項留同一邊並抽公因式",
         "en": "Step 1 · (a) Group $a$-terms and factorise"
        },
        "math": "ab+4ac=P-3bc\n\\Rightarrow \\hl{a}(b+4c)=P-3bc",
        "zh": "把不含 $a$ 的 $+3bc$ 搬走，留下 $ab+4ac$ 並抽出公因式 $a$ 得 $a(b+4c)=P-3bc$。",
        "en": "Move $3bc$ across and factor out $a$ from $ab+4ac$ to get $a(b+4c)=P-3bc$.",
        "marking": "(1M + 1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 除以 $(b+4c)$",
         "en": "Step 2 · (a) Divide by $(b+4c)$"
        },
        "math": "\\hlg{a=\\frac{P-3bc}{b+4c}}",
        "zh": "兩邊除以 $(b+4c)$ 得出 $a=\\frac{P-3bc}{b+4c}$。",
        "en": "Divide by $(b+4c)$ to get $a=\\frac{P-3bc}{b+4c}$.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 留含 $a$ 項並抽公因式",
         "en": "Step 3 · (b) Group $a$-terms and factorise"
        },
        "math": "ab-3ac=Q+2bc\n\\Rightarrow \\hl{a}(b-3c)=Q+2bc",
        "zh": "把不含 $a$ 的 $-2bc$ 搬走變 $+2bc$，對 $ab-3ac$ 抽出公因式 $a$ 得 $a(b-3c)=Q+2bc$。",
        "en": "Move $-2bc$ across as $+2bc$ and factor out $a$ to get $a(b-3c)=Q+2bc$.",
        "marking": "(1M + 1M)"
       },
       {
        "title": {
         "zh": "第 4 步 · (b) 除以 $(b-3c)$",
         "en": "Step 4 · (b) Divide by $(b-3c)$"
        },
        "math": "\\hlg{a=\\frac{Q+2bc}{b-3c}}",
        "zh": "兩邊除以 $(b-3c)$ 得出 $a=\\frac{Q+2bc}{b-3c}$。",
        "en": "Divide by $(b-3c)$ to get $a=\\frac{Q+2bc}{b-3c}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "把不含 $a$ 的項誤留括號內",
        "labelEn": "Keeping non-$a$ terms with $a$",
        "zh": "$3bc$ 與 $-2bc$ 都不含 $a$，必須先移去另一邊才抽 $a$。",
        "en": "$3bc$ and $-2bc$ contain no $a$—move them away before factorising $a$."
       }
      ],
      "tip": {
       "zh": "分兩堆最清楚：有目標字母的歸左邊、沒目標字母的歸右邊。",
       "en": "Sort into two piles: terms with $a$ on one side, terms without $a$ on the other."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "(a) $b=1,c=1,P=13\\Rightarrow a=2$，$2+3+8=13$；(b) $b=4,c=1,Q=-1\\Rightarrow a=7$，$28-8-21=-1$。",
        "en": "(a) $b=1,c=1,P=13\\Rightarrow a=2$; (b) $b=4,c=1,Q=-1\\Rightarrow a=7$."
       }
      ],
      "reflect": {
       "zh": "比較 (a) 與 (b) 的結構，合上步驟自己重做一次，確保等號右邊沒有留下 $a$。",
       "en": "Compare the structures of (a) and (b), then redo both on paper ensuring $a$ does not appear on the right."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "a=\\frac{P-3bc}{b+4c}",
        "a=\\frac{P+3bc}{b+4c}",
        "a=\\frac{P-3bc}{b-4c}",
        "a=\\frac{P-3bc}{4bc}"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "a=\\frac{Q-2bc}{b-3c}",
        "a=\\frac{Q+2bc}{b-3c}",
        "a=\\frac{Q+2bc}{b+3c}",
        "a=\\frac{Q-2bc}{b+3c}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-b04",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E11",
     "source": "卷一練習 [HKDSE 2021 P1 Q2]",
     "stem": {
      "zh": "把 $h$ 轉為公式 $\\frac{2h-4}{k}=3$ 的主項。",
      "en": "Make $h$ the subject of the formula $\\frac{2h-4}{k}=3$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c1",
       "ws03-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 乘 $k$ 去分母",
         "en": "Step 1 · Multiply by $k$"
        },
        "math": "2h-4=3k",
        "zh": "兩邊同乘 $k$ 去分母得 $2h-4=3k$。",
        "en": "Multiply both sides by $k$ to get $2h-4=3k$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 把 $-4$ 移去右邊",
         "en": "Step 2 · Transpose $-4$"
        },
        "math": "2h=3k+4",
        "zh": "把 $-4$ 移右邊變成 $+4$，得 $2h=3k+4$。",
        "en": "Add $4$ to both sides to get $2h=3k+4$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 2 得出答案",
         "en": "Step 3 · Divide by 2"
        },
        "math": "\\hlg{h=\\frac{3k+4}{2}}",
        "zh": "兩邊除以 $2$，得出 $h=\\frac{3k+4}{2}$。",
        "en": "Divide by $2$ to get $h=\\frac{3k+4}{2}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $h$ 單獨留在等號一邊；若 $h$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $h$ on one side; if $h$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $k=2\\Rightarrow h=5$，原式 $\\frac{10-4}{2}=3$。",
        "en": "Check $k=2\\Rightarrow h=5$: $\\frac{10-4}{2}=3$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $h$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $h$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "h=\\frac{3k+4}{2}",
        "h=\\frac{3k-4}{2}",
        "h=\\frac{3k+2}{2}",
        "h=\\frac{3+4k}{2}"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-b05",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E12",
     "source": "卷一練習 [HKDSE 2021 P1 Q2]",
     "stem": {
      "zh": "把 $a$ 轉為公式 $\\frac{5-3a}{b}=7$ 的主項。",
      "en": "Make $a$ the subject of the formula $\\frac{5-3a}{b}=7$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c1",
       "ws03-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 乘 $b$ 去分母",
         "en": "Step 1 · Multiply by $b$"
        },
        "math": "5-3a=7b",
        "zh": "兩邊同乘 $b$ 得 $5-3a=7b$。",
        "en": "Multiply both sides by $b$ to get $5-3a=7b$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 移項令 $3a$ 獨立",
         "en": "Step 2 · Isolate $3a$"
        },
        "math": "3a=5-7b",
        "zh": "把 $-3a$ 移去右邊、$7b$ 移去左邊得 $3a=5-7b$。",
        "en": "Move $-3a$ right and $7b$ left to get $3a=5-7b$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 3 得出答案",
         "en": "Step 3 · Divide by 3"
        },
        "math": "\\hlg{a=\\frac{5-7b}{3}}",
        "zh": "兩邊同除以 $3$，得 $a=\\frac{5-7b}{3}$。",
        "en": "Divide by $3$ to obtain $a=\\frac{5-7b}{3}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $a$ 單獨留在等號一邊；若 $a$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $a$ on one side; if $a$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $b=-1\\Rightarrow a=4$，原式 $\\frac{5-12}{-1}=7$。",
        "en": "Check $b=-1\\Rightarrow a=4$: $\\frac{-7}{-1}=7$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $a$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $a$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "a=\\frac{7b-5}{3}",
        "a=\\frac{5-7b}{3}",
        "a=\\frac{5+7b}{3}",
        "a=\\frac{7b+5}{3}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-b06",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E13",
     "source": "卷一練習 [HKDSE 2018 P1 Q1]",
     "stem": {
      "zh": "把 $b$ 轉為公式 $\\frac{a+5}{4}=\\frac{b+2}{3}$ 的主項。",
      "en": "Make $b$ the subject of the formula $\\frac{a+5}{4}=\\frac{b+2}{3}$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 交叉相乘並展開",
         "en": "Step 1 · Cross-multiply and expand"
        },
        "math": "3(a+5)=4(b+2)\n\\Rightarrow 3a+15=4b+8",
        "zh": "交叉相乘記得加括號，展開得 $3a+15=4b+8$。",
        "en": "Cross-multiply with brackets and expand to $3a+15=4b+8$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 移走常數 $+8$",
         "en": "Step 2 · Subtract $8$"
        },
        "math": "4b=3a+7",
        "zh": "把 $+8$ 移去左邊減去得 $4b=3a+7$。",
        "en": "Subtract $8$ from both sides to get $4b=3a+7$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 4 得出答案",
         "en": "Step 3 · Divide by 4"
        },
        "math": "\\hlg{b=\\frac{3a+7}{4}}",
        "zh": "兩邊同除以 $4$，得 $b=\\frac{3a+7}{4}$。",
        "en": "Divide by $4$ to obtain $b=\\frac{3a+7}{4}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $b$ 單獨留在等號一邊；若 $b$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $b$ on one side; if $b$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $a=3\\Rightarrow b=4$，兩邊皆為 $2$。",
        "en": "Check $a=3\\Rightarrow b=4$: both sides equal $2$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $b$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $b$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "b=\\frac{3a+7}{4}",
        "b=\\frac{3a+23}{4}",
        "b=\\frac{3a-7}{4}",
        "b=\\frac{4a+7}{3}"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-b07",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E14",
     "source": "卷一練習 [HKDSE 2018 P1 Q1]",
     "stem": {
      "zh": "把 $y$ 轉為公式 $\\frac{x-8}{5}=\\frac{1-y}{2}$ 的主項。",
      "en": "Make $y$ the subject of the formula $\\frac{x-8}{5}=\\frac{1-y}{2}$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 交叉相乘並展開",
         "en": "Step 1 · Cross-multiply and expand"
        },
        "math": "2(x-8)=5(1-y)\n\\Rightarrow 2x-16=5-5y",
        "zh": "交叉相乘並展開兩邊括號得 $2x-16=5-5y$。",
        "en": "Cross-multiply and expand both brackets to $2x-16=5-5y$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 把 $-5y$ 搬正並整理常數",
         "en": "Step 2 · Make $5y$ positive"
        },
        "math": "5y=21-2x",
        "zh": "把 $-5y$ 移左邊、$2x-16$ 移右邊得 $5y=5+16-2x=21-2x$。",
        "en": "Move $-5y$ left and $2x-16$ right to get $5y=21-2x$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 5 得出答案",
         "en": "Step 3 · Divide by 5"
        },
        "math": "\\hlg{y=\\frac{21-2x}{5}}",
        "zh": "兩邊除以 $5$，得 $y=\\frac{21-2x}{5}$。",
        "en": "Divide by $5$ to get $y=\\frac{21-2x}{5}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $y$ 單獨留在等號一邊；若 $y$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $y$ on one side; if $y$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $x=3\\Rightarrow y=3$，兩邊皆為 $-1$。",
        "en": "Check $x=3\\Rightarrow y=3$: both sides equal $-1$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $y$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $y$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "y=\\frac{2x-21}{5}",
        "y=\\frac{21+2x}{5}",
        "y=\\frac{21-2x}{5}",
        "y=\\frac{11-2x}{5}"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws03-b08",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E06",
     "source": "卷一練習 [HKDSE 2013 P1 Q2]",
     "stem": {
      "zh": "把 $q$ 轉為公式 $\\frac{7}{p}-\\frac{1}{q}=3$ 的主項。",
      "en": "Make $q$ the subject of the formula $\\frac{7}{p}-\\frac{1}{q}=3$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 把含 $q$ 的分數孤立到一邊",
         "en": "Step 1 · Isolate the fraction with $q$"
        },
        "math": "\\frac{1}{q}=\\frac{7}{p}-3",
        "zh": "先把 $-\\frac{1}{q}$ 移去右邊變正、$3$ 移去左邊變 $-3$。",
        "en": "Move $-\\frac{1}{q}$ right and $3$ left to isolate $\\frac{1}{q}$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 右邊通分合併成單一分數",
         "en": "Step 2 · Combine into one fraction"
        },
        "math": "\\frac{1}{q}=\\frac{7-3p}{p}",
        "zh": "把 $3$ 寫成 $\\frac{3p}{p}$ 再相減，合成一個分數 $\\frac{7-3p}{p}$。",
        "en": "Put over common denominator $p$ to get $\\frac{7-3p}{p}$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 兩邊同時取倒數",
         "en": "Step 3 · Take reciprocals of both sides"
        },
        "math": "\\hlg{q=\\frac{p}{7-3p}}",
        "zh": "兩邊各得單一分數後一起上下倒轉，得 $q=\\frac{p}{7-3p}$。",
        "en": "Invert both single fractions to get $q=\\frac{p}{7-3p}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $q$ 單獨留在等號一邊；若 $q$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $q$ on one side; if $q$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $p=2\\Rightarrow q=2$，原式 $\\frac{7}{2}-\\frac{1}{2}=3$。",
        "en": "Check $p=2\\Rightarrow q=2$: $\\frac{7}{2}-\\frac{1}{2}=3$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $q$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $q$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "q=\\frac{p}{7-3p}",
        "q=\\frac{p}{3p-7}",
        "q=\\frac{7-3p}{p}",
        "q=\\frac{p}{7+3p}"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-b09",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E07",
     "source": "卷一練習 [HKDSE 2013 P1 Q2]",
     "stem": {
      "zh": "把 $k$ 轉為公式 $\\frac{1}{2h}+\\frac{2}{k}=1$ 的主項。",
      "en": "Make $k$ the subject of the formula $\\frac{1}{2h}+\\frac{2}{k}=1$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 孤立含 $k$ 的分數",
         "en": "Step 1 · Isolate the fraction with $k$"
        },
        "math": "\\frac{2}{k}=1-\\frac{1}{2h}",
        "zh": "先把 $\\frac{1}{2h}$ 移去右邊相減。",
        "en": "Move $\\frac{1}{2h}$ to the right side.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 右邊通分合併",
         "en": "Step 2 · Combine over $2h$"
        },
        "math": "\\frac{2}{k}=\\frac{2h-1}{2h}",
        "zh": "把 $1$ 寫成 $\\frac{2h}{2h}$，合併成 $\\frac{2h-1}{2h}$。",
        "en": "Write $1$ as $\\frac{2h}{2h}$ and combine to $\\frac{2h-1}{2h}$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 交叉相乘求 $k$",
         "en": "Step 3 · Solve for $k$"
        },
        "math": "\\hlg{k=\\frac{4h}{2h-1}}",
        "zh": "交叉相乘得 $k(2h-1)=4h$，所以 $k=\\frac{4h}{2h-1}$。",
        "en": "Cross-multiply to get $k=\\frac{4h}{2h-1}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $k$ 單獨留在等號一邊；若 $k$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $k$ on one side; if $k$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $h=1\\Rightarrow k=4$，原式 $\\frac{1}{2}+\\frac{2}{4}=1$。",
        "en": "Check $h=1\\Rightarrow k=4$: $\\frac{1}{2}+\\frac{1}{2}=1$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $k$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $k$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "k=\\frac{2h}{2h-1}",
        "k=\\frac{4h}{2h-1}",
        "k=\\frac{4h}{1-2h}",
        "k=\\frac{4h}{2h+1}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-b10",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E08",
     "source": "卷一練習 [HKDSE 2013 P1 Q2]",
     "stem": {
      "zh": "把 $k$ 轉為公式 $\\frac{1}{8h}-\\frac{1}{4k}=\\frac{1}{2}$ 的主項。",
      "en": "Make $k$ the subject of the formula $\\frac{1}{8h}-\\frac{1}{4k}=\\frac{1}{2}$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 孤立 $\\frac{1}{4k}$ 到一邊",
         "en": "Step 1 · Isolate $\\frac{1}{4k}$"
        },
        "math": "\\frac{1}{4k}=\\frac{1}{8h}-\\frac{1}{2}",
        "zh": "把 $-\\frac{1}{4k}$ 移去右邊、$\\frac{1}{2}$ 移去左邊。",
        "en": "Move $-\\frac{1}{4k}$ right and $\\frac{1}{2}$ left.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 右邊通分成同分母 $8h$",
         "en": "Step 2 · Combine over denominator $8h$"
        },
        "math": "\\frac{1}{4k}=\\frac{1-4h}{8h}",
        "zh": "將 $\\frac{1}{2}$ 寫成 $\\frac{4h}{8h}$，合併得 $\\frac{1-4h}{8h}$。",
        "en": "Rewrite $\\frac{1}{2}=\\frac{4h}{8h}$ to get $\\frac{1-4h}{8h}$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 取倒數並約簡 $4$ 與 $8$",
         "en": "Step 3 · Invert and simplify"
        },
        "math": "4k=\\frac{8h}{1-4h}\n\\Rightarrow \\hlg{k=\\frac{2h}{1-4h}}",
        "zh": "兩邊取倒數得 $4k=\\frac{8h}{1-4h}$，再同除以 $4$ 約簡得 $k=\\frac{2h}{1-4h}$。",
        "en": "Invert to get $4k=\\frac{8h}{1-4h}$, then divide by $4$ to get $k=\\frac{2h}{1-4h}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $k$ 單獨留在等號一邊；若 $k$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $k$ on one side; if $k$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $h=\\frac{1}{2}\\Rightarrow k=-1$，原式 $\\frac{1}{4}-\\frac{1}{-4}=\\frac{1}{2}$。",
        "en": "Check $h=\\frac{1}{2}\\Rightarrow k=-1$: $\\frac{1}{4}+\\frac{1}{4}=\\frac{1}{2}$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $k$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $k$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "k=\\frac{2h}{1-4h}",
        "k=\\frac{2h}{4h-1}",
        "k=\\frac{8h}{1-4h}",
        "k=\\frac{2h}{1+4h}"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-b11",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E09",
     "source": "卷一練習 [HKDSE 2012 P1 Q2]",
     "stem": {
      "zh": "把 $a$ 轉為公式 $\\frac{4a+b}{2}=b-3$ 的主項。",
      "en": "Make $a$ the subject of the formula $\\frac{4a+b}{2}=b-3$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c1",
       "ws03-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 兩邊同乘 2 並展開右邊",
         "en": "Step 1 · Multiply by 2 and expand"
        },
        "math": "4a+b=2(b-3)=2b-6",
        "zh": "乘 $2$ 去分母，記得把右邊 $(b-3)$ 加括號展開成 $2b-6$。",
        "en": "Multiply by $2$ with brackets to get $4a+b=2b-6$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 移走 $+b$ 合併同類項",
         "en": "Step 2 · Subtract $b$ from both sides"
        },
        "math": "4a=b-6",
        "zh": "兩邊減 $b$ 得 $4a=2b-b-6=b-6$。",
        "en": "Subtract $b$ to get $4a=b-6$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 4 得出答案",
         "en": "Step 3 · Divide by 4"
        },
        "math": "\\hlg{a=\\frac{b-6}{4}}",
        "zh": "兩邊同除以 $4$，得 $a=\\frac{b-6}{4}$。",
        "en": "Divide by $4$ to obtain $a=\\frac{b-6}{4}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $a$ 單獨留在等號一邊；若 $a$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $a$ on one side; if $a$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $b=10\\Rightarrow a=1$，原式 $\\frac{14}{2}=7=10-3$。",
        "en": "Check $b=10\\Rightarrow a=1$: $\\frac{14}{2}=7$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $a$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $a$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "a=\\frac{b-3}{4}",
        "a=\\frac{b-6}{4}",
        "a=\\frac{b+6}{4}",
        "a=\\frac{3b-6}{4}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-b12",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E10",
     "source": "卷一練習 [HKDSE 2012 P1 Q2]",
     "stem": {
      "zh": "把 $x$ 轉為公式 $y-2=\\frac{6y-x}{4}$ 的主項。",
      "en": "Make $x$ the subject of the formula $y-2=\\frac{6y-x}{4}$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c1",
       "ws03-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 兩邊同乘 4 並展開左邊",
         "en": "Step 1 · Multiply by 4 and expand"
        },
        "math": "4(y-2)=6y-x\n\\Rightarrow 4y-8=6y-x",
        "zh": "兩邊乘 $4$ 去分母並展開得 $4y-8=6y-x$。",
        "en": "Multiply by $4$ and expand to $4y-8=6y-x$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 把 $-x$ 移左邊變正並合併 $y$",
         "en": "Step 2 · Move $-x$ left and collect terms"
        },
        "math": "x=6y-4y+8\n\\Rightarrow \\hlg{x=2y+8}",
        "zh": "把 $-x$ 移左邊變 $+x$、$4y-8$ 移右邊變 $-4y+8$，化簡得 $x=2y+8$。",
        "en": "Move $-x$ left and $4y-8$ right to obtain $x=2y+8$.",
        "marking": "(1M + 1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $x$ 單獨留在等號一邊；若 $x$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $x$ on one side; if $x$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $y=3\\Rightarrow x=14$，右式 $\\frac{18-14}{4}=1=3-2$。",
        "en": "Check $y=3\\Rightarrow x=14$: $\\frac{18-14}{4}=1$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $x$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $x$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=2y-8",
        "x=2y+8",
        "x=10y-8",
        "x=2y+2"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-b13",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E11",
     "source": "卷一練習 [HKDSE Practice P1 Q2]",
     "stem": {
      "zh": "把 $a$ 轉為公式 $\\frac{b+1}{a+4}=2b$ 的主項。",
      "en": "Make $a$ the subject of the formula $\\frac{b+1}{a+4}=2b$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 乘 $(a+4)$ 去分母並展開",
         "en": "Step 1 · Multiply by $(a+4)$ and expand"
        },
        "math": "b+1=2b(a+4)\n\\Rightarrow b+1=2ab+8b",
        "zh": "兩邊乘 $(a+4)$ 並展開得 $b+1=2ab+8b$。",
        "en": "Multiply by $(a+4)$ and expand to $b+1=2ab+8b$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 把含 $a$ 項獨立到一邊",
         "en": "Step 2 · Isolate $2ab$"
        },
        "math": "2ab=1-7b",
        "zh": "把 $8b$ 移去左邊相減得 $b-8b+1=1-7b=2ab$。",
        "en": "Subtract $8b$ from both sides to get $2ab=1-7b$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 $2b$ 得出答案",
         "en": "Step 3 · Divide by $2b$"
        },
        "math": "\\hlg{a=\\frac{1-7b}{2b}}",
        "zh": "兩邊除以 $2b$，得 $a=\\frac{1-7b}{2b}$。",
        "en": "Divide by $2b$ to get $a=\\frac{1-7b}{2b}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $a$ 單獨留在等號一邊；若 $a$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $a$ on one side; if $a$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $b=1\\Rightarrow a=-3$，原式 $\\frac{2}{1}=2$。",
        "en": "Check $b=1\\Rightarrow a=-3$: $\\frac{2}{1}=2$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $a$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $a$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "a=\\frac{1-7b}{2b}",
        "a=\\frac{1+7b}{2b}",
        "a=\\frac{7b-1}{2b}",
        "a=\\frac{1-9b}{2b}"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-b14",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E12",
     "source": "卷一練習 [HKDSE Practice P1 Q2]",
     "stem": {
      "zh": "把 $t$ 轉為公式 $\\frac{1+2s}{2-t}=5s$ 的主項。",
      "en": "Make $t$ the subject of the formula $\\frac{1+2s}{2-t}=5s$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 乘 $(2-t)$ 去分母並展開",
         "en": "Step 1 · Multiply by $(2-t)$ and expand"
        },
        "math": "1+2s=5s(2-t)\n\\Rightarrow 1+2s=10s-5st",
        "zh": "兩邊同乘 $(2-t)$ 並展開得 $1+2s=10s-5st$。",
        "en": "Multiply by $(2-t)$ and expand to $1+2s=10s-5st$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 把 $-5st$ 移左邊變正",
         "en": "Step 2 · Move $-5st$ left"
        },
        "math": "5st=8s-1",
        "zh": "把 $-5st$ 移左邊、$1+2s$ 移右邊得 $5st=10s-2s-1=8s-1$。",
        "en": "Rearrange to $5st=8s-1$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 $5s$ 得出答案",
         "en": "Step 3 · Divide by $5s$"
        },
        "math": "\\hlg{t=\\frac{8s-1}{5s}}",
        "zh": "兩邊除以 $5s$，得 $t=\\frac{8s-1}{5s}$。",
        "en": "Divide by $5s$ to obtain $t=\\frac{8s-1}{5s}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $t$ 單獨留在等號一邊；若 $t$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $t$ on one side; if $t$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $s=1\\Rightarrow t=\\frac{7}{5}$，原式 $\\frac{3}{3/5}=5$。",
        "en": "Check $s=1\\Rightarrow t=\\frac{7}{5}$: $\\frac{3}{3/5}=5$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $t$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $t$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "t=\\frac{8s+1}{5s}",
        "t=\\frac{1-8s}{5s}",
        "t=\\frac{8s-1}{5s}",
        "t=\\frac{12s-1}{5s}"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws03-b15",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E13",
     "source": "卷一練習 [HKDSE Practice P1 Q2]",
     "stem": {
      "zh": "把 $a$ 轉為公式 $\\frac{3+b}{1-3a}=9b$ 的主項。",
      "en": "Make $a$ the subject of the formula $\\frac{3+b}{1-3a}=9b$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c2"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 乘 $(1-3a)$ 並展開",
         "en": "Step 1 · Multiply by $(1-3a)$ and expand"
        },
        "math": "3+b=9b(1-3a)\n\\Rightarrow 3+b=9b-27ab",
        "zh": "兩邊乘 $(1-3a)$ 展開得 $3+b=9b-27ab$。",
        "en": "Multiply by $(1-3a)$ and expand to $3+b=9b-27ab$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 把 $-27ab$ 移左邊變正",
         "en": "Step 2 · Isolate $27ab$"
        },
        "math": "27ab=8b-3",
        "zh": "把 $-27ab$ 移左邊、$3+b$ 移右邊得 $27ab=8b-3$。",
        "en": "Rearrange to $27ab=8b-3$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 $27b$ 得出答案",
         "en": "Step 3 · Divide by $27b$"
        },
        "math": "\\hlg{a=\\frac{8b-3}{27b}}",
        "zh": "兩邊同除以 $27b$，得 $a=\\frac{8b-3}{27b}$。",
        "en": "Divide by $27b$ to get $a=\\frac{8b-3}{27b}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $a$ 單獨留在等號一邊；若 $a$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $a$ on one side; if $a$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $b=3\\Rightarrow a=\\frac{21}{81}=\\frac{7}{27}$，原式 $\\frac{6}{2/9}=27=9(3)$。",
        "en": "Check $b=3\\Rightarrow a=\\frac{7}{27}$: $\\frac{6}{2/9}=27$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $a$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $a$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "a=\\frac{8b-3}{27b}",
        "a=\\frac{3-8b}{27b}",
        "a=\\frac{8b+3}{27b}",
        "a=\\frac{10b-3}{27b}"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-b16",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E14",
     "source": "卷一練習 [HKDSE 2019 P1 Q1]",
     "stem": {
      "zh": "把 $h$ 轉為公式 $5(h+4k)=3h+6$ 的主項。",
      "en": "Make $h$ the subject of the formula $5(h+4k)=3h+6$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 先展開括號",
         "en": "Step 1 · Expand the bracket"
        },
        "math": "5h+20k=3h+6",
        "zh": "把左邊 $5(h+4k)$ 展開得 $5h+20k=3h+6$。",
        "en": "Expand the left side to $5h+20k=3h+6$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 將含 $h$ 項聚在左邊",
         "en": "Step 2 · Collect $h$-terms on the left"
        },
        "math": "5h-3h=6-20k\n\\Rightarrow 2h=6-20k",
        "zh": "把 $3h$ 移左邊、$20k$ 移右邊得 $2h=6-20k$。",
        "en": "Group $h$-terms on the left to get $2h=6-20k$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 2 並約簡",
         "en": "Step 3 · Divide by 2 and simplify"
        },
        "math": "\\hlg{h=3-10k}",
        "zh": "兩邊每一項除以 $2$，化簡得 $h=3-10k$。",
        "en": "Divide every term by $2$ to get $h=3-10k$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $h$ 單獨留在等號一邊；若 $h$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $h$ on one side; if $h$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $k=0\\Rightarrow h=3$，左式 $15$、右式 $15$。",
        "en": "Check $k=0\\Rightarrow h=3$: both sides equal $15$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $h$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $h$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "h=3-10k",
        "h=3+10k",
        "h=3-20k",
        "h=6-10k"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-b17",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E15",
     "source": "卷一練習 [HKDSE 2019 P1 Q1]",
     "stem": {
      "zh": "把 $n$ 轉為公式 $7(6m-n)=9-4n$ 的主項。",
      "en": "Make $n$ the subject of the formula $7(6m-n)=9-4n$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 先展開括號",
         "en": "Step 1 · Expand the bracket"
        },
        "math": "42m-7n=9-4n",
        "zh": "把左邊展開得 $42m-7n=9-4n$。",
        "en": "Expand the left side to $42m-7n=9-4n$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 把 $n$ 移去右邊保持正係數",
         "en": "Step 2 · Collect $n$ on the right"
        },
        "math": "42m-9=7n-4n\n\\Rightarrow 3n=42m-9",
        "zh": "把 $-7n$ 移右邊、$9$ 移左邊得 $3n=42m-9$。",
        "en": "Move $-7n$ right and $9$ left to get $3n=42m-9$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 3 並約簡",
         "en": "Step 3 · Divide by 3 and simplify"
        },
        "math": "\\hlg{n=14m-3}",
        "zh": "兩邊每項除以 $3$，得 $n=14m-3$。",
        "en": "Divide every term by $3$ to get $n=14m-3$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $n$ 單獨留在等號一邊；若 $n$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $n$ on one side; if $n$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $m=1\\Rightarrow n=11$，左式 $7(-5)=-35$、右式 $9-44=-35$。",
        "en": "Check $m=1\\Rightarrow n=11$: both sides equal $-35$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $n$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $n$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "n=14m+3",
        "n=14m-3",
        "n=3-14m",
        "n=14m-9"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-b18",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E16",
     "source": "卷一練習 [HKDSE Sample P1 Q2]",
     "stem": {
      "zh": "把 $b$ 轉為公式 $a+b=a(b+5)$ 的主項。",
      "en": "Make $b$ the subject of the formula $a+b=a(b+5)$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 展開括號並把含 $b$ 項移同一邊",
         "en": "Step 1 · Expand and collect $b$-terms"
        },
        "math": "a+b=ab+5a\n\\Rightarrow b-ab=4a",
        "zh": "先展開 $a(b+5)=ab+5a$，再把 $ab$ 移左邊、$a$ 移右邊得 $b-ab=4a$。",
        "en": "Expand to $ab+5a$, then group $b$-terms to get $b-ab=4a$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 抽出公因式 $b$",
         "en": "Step 2 · Factor out $b$"
        },
        "math": "(\\hl{1}-a)b=4a",
        "zh": "把 $b-ab$ 抽出 $b$（緊記第一項留下 $1$），得 $(1-a)b=4a$。",
        "en": "Factor out $b$ (keeping $1$ from the first term) to get $(1-a)b=4a$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 $(1-a)$ 得出答案",
         "en": "Step 3 · Divide by $(1-a)$"
        },
        "math": "\\hlg{b=\\frac{4a}{1-a}}",
        "zh": "兩邊除以 $(1-a)$，得 $b=\\frac{4a}{1-a}$。",
        "en": "Divide by $(1-a)$ to obtain $b=\\frac{4a}{1-a}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $b$ 單獨留在等號一邊；若 $b$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $b$ on one side; if $b$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $a=3\\Rightarrow b=-6$，左式 $-3$、右式 $3(-1)=-3$。",
        "en": "Check $a=3\\Rightarrow b=-6$: both sides equal $-3$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $b$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $b$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "b=\\frac{4a}{1-a}",
        "b=\\frac{6a}{1-a}",
        "b=\\frac{4a}{a-1}",
        "b=\\frac{5a}{1-a}"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-b19",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E17",
     "source": "卷一練習 [HKDSE Sample P1 Q2]",
     "stem": {
      "zh": "把 $k$ 轉為公式 $h(k+6)=3h-k$ 的主項。",
      "en": "Make $k$ the subject of the formula $h(k+6)=3h-k$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 展開括號並把含 $k$ 項聚到左邊",
         "en": "Step 1 · Expand and group $k$-terms"
        },
        "math": "hk+6h=3h-k\n\\Rightarrow hk+k=-3h",
        "zh": "展開得 $hk+6h=3h-k$，將 $-k$ 移左邊變 $+k$、$6h$ 移右邊減去得 $hk+k=-3h$。",
        "en": "Expand and collect $k$-terms on the left to get $hk+k=-3h$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 抽出公因式 $k$",
         "en": "Step 2 · Factor out $k$"
        },
        "math": "(h+\\hl{1})k=-3h",
        "zh": "抽出公因式 $k$，寫成 $(h+1)k=-3h$。",
        "en": "Factor out $k$ to get $(h+1)k=-3h$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 $(h+1)$ 得出答案",
         "en": "Step 3 · Divide by $(h+1)$"
        },
        "math": "\\hlg{k=\\frac{-3h}{h+1}}",
        "zh": "兩邊除以 $(h+1)$，得 $k=-\\frac{3h}{h+1}$。",
        "en": "Divide by $(h+1)$ to get $k=-\\frac{3h}{h+1}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $k$ 單獨留在等號一邊；若 $k$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $k$ on one side; if $k$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $h=2\\Rightarrow k=-2$，左式 $2(4)=8$、右式 $6-(-2)=8$。",
        "en": "Check $h=2\\Rightarrow k=-2$: both sides equal $8$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $k$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $k$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "k=\\frac{3h}{h+1}",
        "k=\\frac{-3h}{h+1}",
        "k=\\frac{-3h}{h-1}",
        "k=\\frac{-9h}{h+1}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-b20",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E18",
     "source": "卷一練習 [HKDSE 2016 P1 Q2]",
     "stem": {
      "zh": "把 $x$ 轉為公式 $Ax=(B-5x)C$ 的主項。",
      "en": "Make $x$ the subject of the formula $Ax=(B-5x)C$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 展開右邊括號",
         "en": "Step 1 · Expand the right bracket"
        },
        "math": "Ax=BC-5Cx",
        "zh": "把 $C$ 乘入括號內每項，得 $Ax=BC-5Cx$。",
        "en": "Multiply $C$ into each term to get $Ax=BC-5Cx$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 移項聚 $x$ 並抽公因式",
         "en": "Step 2 · Collect $x$-terms and factorise"
        },
        "math": "Ax+5Cx=BC\n\\Rightarrow x(A+5C)=BC",
        "zh": "把 $-5Cx$ 移左邊變 $+5Cx$，再抽出 $x$ 得 $x(A+5C)=BC$。",
        "en": "Move $-5Cx$ left and factor out $x$ to get $x(A+5C)=BC$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 $(A+5C)$",
         "en": "Step 3 · Divide by $(A+5C)$"
        },
        "math": "\\hlg{x=\\frac{BC}{A+5C}}",
        "zh": "兩邊同除以 $(A+5C)$，得 $x=\\frac{BC}{A+5C}$。",
        "en": "Divide by $(A+5C)$ to obtain $x=\\frac{BC}{A+5C}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $x$ 單獨留在等號一邊；若 $x$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $x$ on one side; if $x$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $A=1,B=7,C=1\\Rightarrow x=\\frac{7}{6}$，兩邊皆為 $\\frac{7}{6}$。",
        "en": "Check $A=1,B=7,C=1\\Rightarrow x=\\frac{7}{6}$: both sides match."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $x$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $x$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=\\frac{BC}{A-5C}",
        "x=\\frac{BC}{A+5C}",
        "x=\\frac{BC}{A+5}",
        "x=\\frac{B}{A+5C}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-b21",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E19",
     "source": "卷一練習 [HKDSE 2016 P1 Q2]",
     "stem": {
      "zh": "把 $x$ 轉為公式 $2Px=(3Qx-1)R$ 的主項。",
      "en": "Make $x$ the subject of the formula $2Px=(3Qx-1)R$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c3",
       "ws03-c4"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 展開右邊括號",
         "en": "Step 1 · Expand the right bracket"
        },
        "math": "2Px=3QRx-R",
        "zh": "把 $R$ 乘入括號內每項得 $2Px=3QRx-R$。",
        "en": "Multiply $R$ into the bracket to get $2Px=3QRx-R$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 移項聚 $x$ 並抽公因式",
         "en": "Step 2 · Collect $x$-terms and factorise"
        },
        "math": "3QRx-2Px=R\n\\Rightarrow x(3QR-2P)=R",
        "zh": "把 $2Px$ 移右邊、$-R$ 移左邊保持分子為正，抽出 $x$ 得 $x(3QR-2P)=R$。",
        "en": "Group $x$-terms as $x(3QR-2P)=R$ (or $x(2P-3QR)=-R$).",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以括號得出答案",
         "en": "Step 3 · Divide by the bracket"
        },
        "math": "\\hlg{x=\\frac{R}{3QR-2P}}",
        "zh": "兩邊除以 $(3QR-2P)$ 得 $x=\\frac{R}{3QR-2P}$（寫作 $\\frac{-R}{2P-3QR}$ 亦等值）。",
        "en": "Divide to get $x=\\frac{R}{3QR-2P}$ (equivalent to $\\frac{-R}{2P-3QR}$).",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $x$ 單獨留在等號一邊；若 $x$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $x$ on one side; if $x$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $P=1,Q=1,R=1\\Rightarrow x=1$，左式 $2$、右式 $(3-1)(1)=2$。",
        "en": "Check $P=Q=R=1\\Rightarrow x=1$: both sides equal $2$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $x$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $x$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=\\frac{R}{3QR-2P}",
        "x=\\frac{R}{2P-3QR}",
        "x=\\frac{R}{3QR+2P}",
        "x=\\frac{1}{3QR-2P}"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-b22",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E20",
     "source": "卷一練習 [HKDSE 2015 P1 Q2]",
     "stem": {
      "zh": "把 $b$ 轉為公式 $\\frac{3a+2b-8}{b}=7$ 的主項。",
      "en": "Make $b$ the subject of the formula $\\frac{3a+2b-8}{b}=7$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c2",
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 乘 $b$ 去分母",
         "en": "Step 1 · Multiply by $b$"
        },
        "math": "3a+2b-8=7b",
        "zh": "兩邊同乘 $b$ 消去分母得 $3a+2b-8=7b$。",
        "en": "Multiply both sides by $b$ to get $3a+2b-8=7b$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 把 $2b$ 移去右邊合併",
         "en": "Step 2 · Collect $b$-terms"
        },
        "math": "3a-8=7b-2b=5b",
        "zh": "把 $+2b$ 移右邊減去，得 $5b=3a-8$。",
        "en": "Subtract $2b$ from both sides to get $5b=3a-8$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 5 得出答案",
         "en": "Step 3 · Divide by 5"
        },
        "math": "\\hlg{b=\\frac{3a-8}{5}}",
        "zh": "兩邊除以 $5$，得 $b=\\frac{3a-8}{5}$。",
        "en": "Divide by $5$ to get $b=\\frac{3a-8}{5}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $b$ 單獨留在等號一邊；若 $b$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $b$ on one side; if $b$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $a=6\\Rightarrow b=2$，原式 $\\frac{18+4-8}{2}=7$。",
        "en": "Check $a=6\\Rightarrow b=2$: $\\frac{14}{2}=7$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $b$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $b$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "b=\\frac{3a-8}{5}",
        "b=\\frac{3a+8}{5}",
        "b=\\frac{3a-8}{9}",
        "b=\\frac{8-3a}{5}"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-b23",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E21",
     "source": "卷一練習 [HKDSE 2015 P1 Q2]",
     "stem": {
      "zh": "把 $h$ 轉為公式 $\\frac{9-5h-4k}{h}=2$ 的主項。",
      "en": "Make $h$ the subject of the formula $\\frac{9-5h-4k}{h}=2$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c2",
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 乘 $h$ 去分母",
         "en": "Step 1 · Multiply by $h$"
        },
        "math": "9-5h-4k=2h",
        "zh": "兩邊同乘 $h$ 得 $9-5h-4k=2h$。",
        "en": "Multiply both sides by $h$ to get $9-5h-4k=2h$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 把 $-5h$ 移去右邊合併",
         "en": "Step 2 · Move $-5h$ right and combine"
        },
        "math": "9-4k=2h+5h=7h",
        "zh": "把 $-5h$ 移右邊變 $+5h$，合併得 $7h=9-4k$。",
        "en": "Add $5h$ to both sides to get $7h=9-4k$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 7 得出答案",
         "en": "Step 3 · Divide by 7"
        },
        "math": "\\hlg{h=\\frac{9-4k}{7}}",
        "zh": "兩邊除以 $7$，得 $h=\\frac{9-4k}{7}$。",
        "en": "Divide by $7$ to get $h=\\frac{9-4k}{7}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $h$ 單獨留在等號一邊；若 $h$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $h$ on one side; if $h$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $k=\\frac{1}{2}\\Rightarrow h=1$，原式 $\\frac{9-5-2}{1}=2$。",
        "en": "Check $k=\\frac{1}{2}\\Rightarrow h=1$: $\\frac{2}{1}=2$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $h$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $h$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "h=\\frac{9-4k}{3}",
        "h=\\frac{9+4k}{7}",
        "h=\\frac{9-4k}{7}",
        "h=\\frac{4k-9}{7}"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws03-b24",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E22",
     "source": "卷一練習 [HKDSE 2015 P1 Q2]",
     "stem": {
      "zh": "把 $y$ 轉為公式 $\\frac{7-6x-5y}{4y}=3$ 的主項。",
      "en": "Make $y$ the subject of the formula $\\frac{7-6x-5y}{4y}=3$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c2",
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 乘 $4y$ 去分母",
         "en": "Step 1 · Multiply by $4y$"
        },
        "math": "7-6x-5y=12y",
        "zh": "兩邊同乘 $4y$（$3\\times 4y=12y$），得 $7-6x-5y=12y$。",
        "en": "Multiply both sides by $4y$ to get $7-6x-5y=12y$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 把 $-5y$ 移去右邊合併",
         "en": "Step 2 · Collect $y$-terms"
        },
        "math": "7-6x=12y+5y=17y",
        "zh": "把 $-5y$ 移右邊加上得 $17y=7-6x$。",
        "en": "Add $5y$ to both sides to get $17y=7-6x$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 17 得出答案",
         "en": "Step 3 · Divide by 17"
        },
        "math": "\\hlg{y=\\frac{7-6x}{17}}",
        "zh": "兩邊除以 $17$，得 $y=\\frac{7-6x}{17}$。",
        "en": "Divide by $17$ to get $y=\\frac{7-6x}{17}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $y$ 單獨留在等號一邊；若 $y$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $y$ on one side; if $y$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $x=-\\frac{5}{3}\\Rightarrow y=1$，原式 $\\frac{7+10-5}{4}=3$。",
        "en": "Check $x=-\\frac{5}{3}\\Rightarrow y=1$: $\\frac{12}{4}=3$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $y$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $y$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "y=\\frac{7-6x}{7}",
        "y=\\frac{7-6x}{17}",
        "y=\\frac{7+6x}{17}",
        "y=\\frac{6x-7}{17}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-b25",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 3,
     "code": "LV3-E01",
     "source": "卷一練習 [HKDSE 2017 P1 Q1]",
     "stem": {
      "zh": "把 $b$ 轉為公式 $y=\\frac{2a-b}{b}$ 的主項。",
      "en": "Make $b$ the subject of the formula $y=\\frac{2a-b}{b}$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c2",
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 乘 $b$ 去分母",
         "en": "Step 1 · Multiply by $b$"
        },
        "math": "by=2a-b",
        "zh": "兩邊同乘 $b$ 消去分母得 $by=2a-b$。",
        "en": "Multiply both sides by $b$ to get $by=2a-b$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 移項聚 $b$ 並抽公因式",
         "en": "Step 2 · Group $b$ and factorise"
        },
        "math": "by+b=2a \\Rightarrow b(y+1)=2a",
        "zh": "把 $-b$ 移左邊變 $+b$，抽出公因式 $b$ 得 $b(y+1)=2a$。",
        "en": "Add $b$ and factor out $b$ to get $b(y+1)=2a$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 $(y+1)$",
         "en": "Step 3 · Divide by $(y+1)$"
        },
        "math": "\\hlg{b=\\frac{2a}{y+1}}",
        "zh": "兩邊除以 $(y+1)$，得 $b=\\frac{2a}{y+1}$。",
        "en": "Divide by $(y+1)$ to get $b=\\frac{2a}{y+1}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $b$ 單獨留在等號一邊；若 $b$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $b$ on one side; if $b$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $a=4,y=3\\Rightarrow b=2$，原式 $\\frac{8-2}{2}=3=y$。",
        "en": "Check $a=4,y=3\\Rightarrow b=2$: $\\frac{6}{2}=3$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $b$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $b$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "b=\\frac{2a}{y+1}",
        "b=\\frac{2a}{y-1}",
        "b=\\frac{2a}{y}",
        "b=\\frac{y+1}{2a}"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-b26",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 3,
     "code": "LV3-E02",
     "source": "卷一練習 [HKDSE 2017 P1 Q1]",
     "stem": {
      "zh": "把 $x$ 轉為公式 $k=\\frac{5y-6x}{3x}$ 的主項。",
      "en": "Make $x$ the subject of the formula $k=\\frac{5y-6x}{3x}$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c2",
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 乘 $3x$ 去分母",
         "en": "Step 1 · Multiply by $3x$"
        },
        "math": "3kx=5y-6x",
        "zh": "兩邊同乘 $3x$ 得 $3kx=5y-6x$。",
        "en": "Multiply both sides by $3x$ to get $3kx=5y-6x$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 移項聚 $x$ 並抽公因式",
         "en": "Step 2 · Group $x$ and factorise"
        },
        "math": "3kx+6x=5y \\Rightarrow x(3k+6)=5y",
        "zh": "把 $-6x$ 移左邊變 $+6x$，抽出 $x$ 得 $x(3k+6)=5y$。",
        "en": "Add $6x$ and factor out $x$ to get $x(3k+6)=5y$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 $(3k+6)$",
         "en": "Step 3 · Divide by $(3k+6)$"
        },
        "math": "\\hlg{x=\\frac{5y}{3k+6}}",
        "zh": "兩邊除以 $(3k+6)$，得 $x=\\frac{5y}{3k+6}$（寫作 $\\frac{5y}{3(k+2)}$ 亦可）。",
        "en": "Divide by $(3k+6)$ to obtain $x=\\frac{5y}{3k+6}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $x$ 單獨留在等號一邊；若 $x$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $x$ on one side; if $x$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $k=2,y=6\\Rightarrow x=\\frac{5}{2}$，原式 $\\frac{30-15}{15/2}=2=k$。",
        "en": "Check $k=2,y=6\\Rightarrow x=\\frac{5}{2}$: $\\frac{15}{7.5}=2$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $x$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $x$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "x=\\frac{5y}{3k-6}",
        "x=\\frac{5y}{3k+6}",
        "x=\\frac{5y}{k+6}",
        "x=\\frac{3k+6}{5y}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-b27",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 3,
     "code": "LV3-E03",
     "source": "卷一練習 [HKDSE 2017 P1 Q1]",
     "stem": {
      "zh": "把 $m$ 轉為公式 $x=\\frac{m}{3m+2n}$ 的主項。",
      "en": "Make $m$ the subject of the formula $x=\\frac{m}{3m+2n}$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c2",
       "ws03-c3",
       "ws03-c4"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 乘 $(3m+2n)$ 去分母並展開",
         "en": "Step 1 · Multiply by $(3m+2n)$ and expand"
        },
        "math": "x(3m+2n)=m\n\\Rightarrow 3mx+2nx=m",
        "zh": "兩邊同乘 $(3m+2n)$ 並展開得 $3mx+2nx=m$。",
        "en": "Multiply by $(3m+2n)$ and expand to $3mx+2nx=m$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 移項聚 $m$ 並抽公因式",
         "en": "Step 2 · Group $m$ and factorise"
        },
        "math": "3mx-m=-2nx\n\\Rightarrow m(3x-1)=-2nx",
        "zh": "把 $m$ 移左邊、$2nx$ 移右邊並抽出 $m$ 得 $m(3x-1)=-2nx$。",
        "en": "Group $m$-terms to get $m(3x-1)=-2nx$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 $(3x-1)$",
         "en": "Step 3 · Divide by $(3x-1)$"
        },
        "math": "\\hlg{m=\\frac{-2nx}{3x-1}}",
        "zh": "兩邊除以 $(3x-1)$ 得 $m=\\frac{-2nx}{3x-1}$（亦可上下同乘 $-1$ 寫成 $\\frac{2nx}{1-3x}$）。",
        "en": "Divide to get $m=\\frac{-2nx}{3x-1}$ (or $\\frac{2nx}{1-3x}$).",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $m$ 單獨留在等號一邊；若 $m$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $m$ on one side; if $m$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $n=5,x=1\\Rightarrow m=-5$，原式 $\\frac{-5}{-15+10}=1=x$。",
        "en": "Check $n=5,x=1\\Rightarrow m=-5$: $\\frac{-5}{-5}=1$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $m$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $m$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "m=\\frac{2nx}{3x-1}",
        "m=\\frac{-2nx}{3x+1}",
        "m=\\frac{-2nx}{3x-1}",
        "m=\\frac{-2n}{3x-1}"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws03-b28",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 3,
     "code": "LV3-E04",
     "source": "卷一練習 [HKDSE 2023 P1 Q1]",
     "stem": {
      "zh": "把 $h$ 轉為公式 $\\frac{6}{h+k}=\\frac{k}{h-4}$ 的主項。",
      "en": "Make $h$ the subject of the formula $\\frac{6}{h+k}=\\frac{k}{h-4}$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c2",
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 交叉相乘並展開",
         "en": "Step 1 · Cross-multiply and expand"
        },
        "math": "6(h-4)=k(h+k)\n\\Rightarrow 6h-24=kh+k^{2}",
        "zh": "交叉相乘記得加括號，展開得 $6h-24=kh+k^{2}$。",
        "en": "Cross-multiply and expand to $6h-24=kh+k^{2}$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 把含 $h$ 項移去左邊並抽公因式",
         "en": "Step 2 · Group $h$ and factorise"
        },
        "math": "6h-kh=24+k^{2}\n\\Rightarrow h(6-k)=24+k^{2}",
        "zh": "將 $kh$ 移左邊、$-24$ 移右邊並抽 $h$ 得 $h(6-k)=24+k^{2}$。",
        "en": "Group $h$-terms to get $h(6-k)=24+k^{2}$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 $(6-k)$",
         "en": "Step 3 · Divide by $(6-k)$"
        },
        "math": "\\hlg{h=\\frac{24+k^{2}}{6-k}}",
        "zh": "兩邊除以 $(6-k)$，得 $h=\\frac{24+k^{2}}{6-k}$。",
        "en": "Divide by $(6-k)$ to obtain $h=\\frac{24+k^{2}}{6-k}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $h$ 單獨留在等號一邊；若 $h$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $h$ on one side; if $h$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $k=2\\Rightarrow h=7$，左式 $\\frac{6}{9}=\\frac{2}{3}$、右式 $\\frac{2}{3}$。",
        "en": "Check $k=2\\Rightarrow h=7$: both sides equal $\\frac{2}{3}$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $h$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $h$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "h=\\frac{24+k^{2}}{6-k}",
        "h=\\frac{24-k^{2}}{6-k}",
        "h=\\frac{24+k^{2}}{6+k}",
        "h=\\frac{24+k^{2}}{k-6}"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-b29",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 3,
     "code": "LV3-E05",
     "source": "卷一練習 [HKDSE 2023 P1 Q1]",
     "stem": {
      "zh": "把 $m$ 轉為公式 $\\frac{5}{m-n}=\\frac{n}{m+2}$ 的主項。",
      "en": "Make $m$ the subject of the formula $\\frac{5}{m-n}=\\frac{n}{m+2}$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c2",
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 交叉相乘並展開",
         "en": "Step 1 · Cross-multiply and expand"
        },
        "math": "5(m+2)=n(m-n)\n\\Rightarrow 5m+10=nm-n^{2}",
        "zh": "交叉相乘並展開得 $5m+10=nm-n^{2}$。",
        "en": "Cross-multiply and expand to $5m+10=nm-n^{2}$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 把含 $m$ 項移去右邊並抽公因式",
         "en": "Step 2 · Group $m$ and factorise"
        },
        "math": "nm-5m=10+n^{2}\n\\Rightarrow m(n-5)=10+n^{2}",
        "zh": "把 $5m$ 移右邊、$-n^{2}$ 移左邊並抽 $m$ 得 $m(n-5)=10+n^{2}$。",
        "en": "Group $m$-terms to get $m(n-5)=10+n^{2}$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 $(n-5)$",
         "en": "Step 3 · Divide by $(n-5)$"
        },
        "math": "\\hlg{m=\\frac{10+n^{2}}{n-5}}",
        "zh": "兩邊除以 $(n-5)$，得 $m=\\frac{10+n^{2}}{n-5}$。",
        "en": "Divide by $(n-5)$ to obtain $m=\\frac{10+n^{2}}{n-5}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $m$ 單獨留在等號一邊；若 $m$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $m$ on one side; if $m$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $n=10\\Rightarrow m=22$，左式 $\\frac{5}{12}$、右式 $\\frac{10}{24}=\\frac{5}{12}$。",
        "en": "Check $n=10\\Rightarrow m=22$: both sides equal $\\frac{5}{12}$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $m$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $m$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "m=\\frac{10-n^{2}}{n-5}",
        "m=\\frac{10+n^{2}}{n-5}",
        "m=\\frac{10+n^{2}}{5-n}",
        "m=\\frac{10+n^{2}}{n+5}"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-b30",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 3,
     "code": "LV3-E06",
     "source": "卷一練習 [HKDSE 2023 P1 Q1]",
     "stem": {
      "zh": "把 $h$ 轉為公式 $\\frac{4k}{h-2}=\\frac{7}{h-3k}$ 的主項。",
      "en": "Make $h$ the subject of the formula $\\frac{4k}{h-2}=\\frac{7}{h-3k}$."
     },
     "review": null,
     "marks": 3,
     "solution": {
      "concepts": [
       "ws03-c2",
       "ws03-c3"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 交叉相乘並展開",
         "en": "Step 1 · Cross-multiply and expand"
        },
        "math": "4k(h-3k)=7(h-2)\n\\Rightarrow 4kh-12k^{2}=7h-14",
        "zh": "交叉相乘並展開，注意 $4k(-3k)=-12k^{2}$。",
        "en": "Cross-multiply and expand, watching $4k(-3k)=-12k^{2}$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · 把含 $h$ 項聚在左邊並抽公因式",
         "en": "Step 2 · Group $h$ and factorise"
        },
        "math": "4kh-7h=12k^{2}-14\n\\Rightarrow h(4k-7)=12k^{2}-14",
        "zh": "把 $7h$ 移左邊、$-12k^{2}$ 移右邊並抽 $h$ 得 $h(4k-7)=12k^{2}-14$。",
        "en": "Group $h$-terms to get $h(4k-7)=12k^{2}-14$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 3 步 · 除以 $(4k-7)$",
         "en": "Step 3 · Divide by $(4k-7)$"
        },
        "math": "\\hlg{h=\\frac{12k^{2}-14}{4k-7}}",
        "zh": "兩邊除以 $(4k-7)$，得 $h=\\frac{12k^{2}-14}{4k-7}$。",
        "en": "Divide by $(4k-7)$ to obtain $h=\\frac{12k^{2}-14}{4k-7}$.",
        "marking": "(1A)"
       }
      ],
      "traps": [
       {
        "label": "正負號或括號遺漏",
        "labelEn": "Sign or bracket slip",
        "zh": "去分母及移項跨過等號時，緊記括號內每項都要乘齊，搬項必須變號。",
        "en": "Multiply every term inside brackets when clearing fractions and flip signs when transposing."
       }
      ],
      "tip": {
       "zh": "目標是把 $h$ 單獨留在等號一邊；若 $h$ 出現兩次，先聚在一起再抽公因式。",
       "en": "Isolate $h$ on one side; if $h$ appears twice, group its terms and factor it out."
      },
      "alt": [
       {
        "name": {
         "zh": "代數驗算",
         "en": "Numerical check"
        },
        "zh": "代 $k=2\\Rightarrow h=34$，左式 $\\frac{8}{32}=\\frac{1}{4}$、右式 $\\frac{7}{28}=\\frac{1}{4}$。",
        "en": "Check $k=2\\Rightarrow h=34$: both sides equal $\\frac{1}{4}$."
       }
      ],
      "reflect": {
       "zh": "合上步驟，試在草稿紙重新把 $h$ 孤立到等號左邊，留意每一步的正負號。",
       "en": "Close the steps and isolate $h$ again on paper, checking every sign after transposing."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "h=\\frac{12k^{2}+14}{4k-7}",
        "h=\\frac{12k^{2}-14}{4k+7}",
        "h=\\frac{12k^{2}-14}{4k-7}",
        "h=\\frac{14-12k^{2}}{4k-7}"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws03-b31",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 3,
     "code": "LV3-E07",
     "source": "卷一練習 [HKDSE 2014 P1 Q5]",
     "stem": {
      "zh": "考慮公式 $3a-2=2(a+2b)$。",
      "en": "Consider the formula $3a-2=2(a+2b)$."
     },
     "parts": [
      {
       "label": "(a)",
       "text": "Make $b$ the subject of the above formula.",
       "zh": "把 $b$ 轉為上述公式的主項。",
       "en": "Make $b$ the subject of the above formula.",
       "marks": 2
      },
      {
       "label": "(b)",
       "text": "If the value of $a$ is decreased by $8$, write down the change in the value of $b$.",
       "zh": "若 $a$ 的值減少 $8$，寫出 $b$ 的數值變化。",
       "en": "If the value of $a$ is decreased by $8$, write down the change in the value of $b$.",
       "marks": 2
      }
     ],
     "review": null,
     "marks": 4,
     "solution": {
      "concepts": [
       "ws03-c1",
       "ws03-c3",
       "ws03-c4"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 展開括號並整理 $4b$",
         "en": "Step 1 · (a) Expand and isolate $4b$"
        },
        "math": "3a-2=2a+4b \\Rightarrow 4b=a-2",
        "zh": "展開右邊得 $3a-2=2a+4b$，兩邊減 $2a$ 得 $4b=a-2$。",
        "en": "Expand to $3a-2=2a+4b$, then subtract $2a$ to get $4b=a-2$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 除以 4 得出主項式",
         "en": "Step 2 · (a) Divide by 4"
        },
        "math": "\\hlg{b=\\frac{a-2}{4}}=\\frac{1}{4}a-\\frac{1}{2}",
        "zh": "兩邊除以 $4$ 得 $b=\\frac{a-2}{4}$，可見 $a$ 的係數是 $+\\frac{1}{4}$。",
        "en": "Divide by $4$ to get $b=\\frac{a-2}{4}=\\frac{1}{4}a-\\frac{1}{2}$.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 計算 $b$ 的變化",
         "en": "Step 3 · (b) Compute the change in $b$"
        },
        "math": "\\Delta b=\\left(\\hl{+\\frac{1}{4}}\\right)(\\hlw{-8})=-2\n\\Rightarrow \\text{decreases by }\\hlg{2}",
        "zh": "$a$ 減少 $8$（$\\Delta a=-8$），乘以正係數 $\\frac{1}{4}$ 得 $-2$，所以 $b$ 減少 $2$。",
        "en": "Since $\\Delta a=-8$, $\\Delta b=\\frac{1}{4}(-8)=-2$, so $b$ decreases by $2$.",
        "marking": "(1M + 1M)"
       }
      ],
      "traps": [
       {
        "label": "漏寫減少方向",
        "labelEn": "Missing decrease direction",
        "zh": "$a$ 的係數為正，$a$ 減少所以 $b$ 也跟著減少，要清楚寫出「減少 2」。",
        "en": "With a positive coefficient, decreasing $a$ makes $b$ decrease by $2$."
       }
      ],
      "tip": {
       "zh": "正係數＝同向變化（$a$ 減則 $b$ 減）；負係數＝反向變化。",
       "en": "Positive coefficient means same direction; negative coefficient means opposite direction."
      },
      "alt": [
       {
        "name": {
         "zh": "代入前後兩個數值對比",
         "en": "Compare two concrete values"
        },
        "zh": "代 $a=10\\Rightarrow b=2$；代 $a=2\\Rightarrow b=0$，由 $2$ 變 $0$ 減少了 $2$。",
        "en": "Compare $a=10\\Rightarrow b=2$ with $a=2\\Rightarrow b=0$: a decrease of $2$."
       }
      ],
      "reflect": {
       "zh": "留意 (b) 部直接讀取 (a) 部中 $a$ 的係數：乘上正負變化量就能同時看出方向與大小。",
       "en": "In part (b), read the coefficient of $a$ straight from (a) and multiply by the signed change."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "b=\\frac{a-2}{4}",
        "b=\\frac{a+2}{4}",
        "b=\\frac{5a-2}{4}",
        "b=\\frac{2-a}{4}"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{decreases by }2",
        "\\text{increases by }2",
        "\\text{decreases by }4",
        "\\text{increases by }4"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-b32",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 3,
     "code": "LV3-E08",
     "source": "卷一練習 [HKDSE 2014 P1 Q5]",
     "stem": {
      "zh": "考慮公式 $a+6b=2(6-a)$。",
      "en": "Consider the formula $a+6b=2(6-a)$."
     },
     "parts": [
      {
       "label": "(a)",
       "text": "Make $a$ the subject of the above formula.",
       "zh": "把 $a$ 轉為上述公式的主項。",
       "en": "Make $a$ the subject of the above formula.",
       "marks": 2
      },
      {
       "label": "(b)",
       "text": "If the value of $b$ is increased by $3$, write down the change in the value of $a$.",
       "zh": "若 $b$ 的值增加 $3$，寫出 $a$ 的數值變化。",
       "en": "If the value of $b$ is increased by $3$, write down the change in the value of $a$.",
       "marks": 2
      }
     ],
     "review": null,
     "marks": 4,
     "solution": {
      "concepts": [
       "ws03-c1",
       "ws03-c3",
       "ws03-c4"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 展開括號並聚 $a$",
         "en": "Step 1 · (a) Expand and collect $a$"
        },
        "math": "a+6b=12-2a \\Rightarrow 3a=12-6b",
        "zh": "展開右邊得 $a+6b=12-2a$，把 $-2a$ 移左邊、$6b$ 移右邊得 $3a=12-6b$。",
        "en": "Expand to $a+6b=12-2a$ and collect $3a=12-6b$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 除以 3 並約簡",
         "en": "Step 2 · (a) Divide by 3 and simplify"
        },
        "math": "\\hlg{a=4-2b}",
        "zh": "每項同除以 $3$ 得 $a=4-2b$，直接看出 $b$ 的係數是 $-2$。",
        "en": "Divide every term by $3$ to get $a=4-2b$.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 計算 $a$ 的變化",
         "en": "Step 3 · (b) Compute the change in $a$"
        },
        "math": "\\Delta a=(\\hlw{-2})(\\hl{+3})=-6\n\\Rightarrow \\text{decreases by }\\hlg{6}",
        "zh": "$b$ 增加 $3$，變化 $= (-2)(+3) = -6$，因此 $a$ 減少 $6$。",
        "en": "When $b$ increases by $3$, $\\Delta a=(-2)(+3)=-6$, so $a$ decreases by $6$.",
        "marking": "(1M + 1M)"
       }
      ],
      "traps": [
       {
        "label": "把常數 4 誤算進變化量",
        "labelEn": "Adding the constant 4 into change",
        "zh": "常數 $4$ 不隨 $b$ 改變，計算變化量時只看 $-2b$ 的係數 $-2$。",
        "en": "The constant $4$ does not change with $b$; only multiply the coefficient $-2$ by $+3$."
       }
      ],
      "tip": {
       "zh": "常數項在計算「變化量」時會互相抵消，只需用係數乘以增減幅度。",
       "en": "Constant terms cancel out when taking a change—only the linear coefficient matters."
      },
      "alt": [
       {
        "name": {
         "zh": "代入前後兩個數值對比",
         "en": "Compare two concrete values"
        },
        "zh": "代 $b=0\\Rightarrow a=4$；代 $b=3\\Rightarrow a=-2$，由 $4$ 變 $-2$ 減少了 $6$。",
        "en": "Compare $b=0\\Rightarrow a=4$ with $b=3\\Rightarrow a=-2$: a decrease of $6$."
       }
      ],
      "reflect": {
       "zh": "留意 (b) 部直接讀取 (a) 部中 $b$ 的係數：乘上正負變化量就能同時看出方向與大小。",
       "en": "In part (b), read the coefficient of $b$ straight from (a) and multiply by the signed change."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "a=4-2b",
        "a=4+2b",
        "a=2b-4",
        "a=12-6b"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{increases by }6",
        "\\text{decreases by }6",
        "\\text{decreases by }2",
        "\\text{increases by }2"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-b33",
     "type": "long",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 3,
     "code": "LV3-E09",
     "source": "卷一練習 [HKDSE 2014 P1 Q5]",
     "stem": {
      "zh": "考慮公式 $\\frac{c+2d+3}{3c+4d}=2$。",
      "en": "Consider the formula $\\frac{c+2d+3}{3c+4d}=2$."
     },
     "parts": [
      {
       "label": "(a)",
       "text": "Make $d$ the subject of the above formula.",
       "zh": "把 $d$ 轉為上述公式的主項。",
       "en": "Make $d$ the subject of the above formula.",
       "marks": 2
      },
      {
       "label": "(b)",
       "text": "If the value of $c$ is decreased by $18$, write down the change in the value of $d$.",
       "zh": "若 $c$ 的值減少 $18$，寫出 $d$ 的數值變化。",
       "en": "If the value of $c$ is decreased by $18$, write down the change in the value of $d$.",
       "marks": 2
      }
     ],
     "review": null,
     "marks": 4,
     "solution": {
      "concepts": [
       "ws03-c1",
       "ws03-c3",
       "ws03-c4"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · (a) 乘分母 $(3c+4d)$ 並展開",
         "en": "Step 1 · (a) Multiply by $(3c+4d)$ and expand"
        },
        "math": "c+2d+3=2(3c+4d)\n\\Rightarrow c+2d+3=6c+8d",
        "zh": "兩邊同乘 $(3c+4d)$ 並展開得 $c+2d+3=6c+8d$。",
        "en": "Multiply by $(3c+4d)$ and expand to $c+2d+3=6c+8d$.",
        "marking": "(1M)"
       },
       {
        "title": {
         "zh": "第 2 步 · (a) 把 $d$ 聚一邊再除以 6",
         "en": "Step 2 · (a) Collect $d$ and divide by 6"
        },
        "math": "3-5c=6d \\Rightarrow \\hlg{d=\\frac{3-5c}{6}}",
        "zh": "將 $2d$ 移右邊、$6c$ 移左邊得 $6d=3-5c$，除以 $6$ 得 $d=\\frac{3-5c}{6}=\\frac{1}{2}-\\frac{5}{6}c$。",
        "en": "Collect $6d=3-5c$ and divide by $6$ to get $d=\\frac{3-5c}{6}=\\frac{1}{2}-\\frac{5}{6}c$.",
        "marking": "(1A)"
       },
       {
        "title": {
         "zh": "第 3 步 · (b) 負負得正求出 $d$ 的變化",
         "en": "Step 3 · (b) Compute the change in $d$"
        },
        "math": "\\Delta d=\\left(\\hlw{-\\frac{5}{6}}\\right)(\\hl{-18})=+15\n\\Rightarrow \\text{increases by }\\hlg{15}",
        "zh": "$c$ 減少 $18$ 即 $\\Delta c=-18$，乘上係數 $-\\frac{5}{6}$ 得 $+15$，即 $d$ 增加 $15$。",
        "en": "Since $\\Delta c=-18$, $\\Delta d=\\left(-\\frac{5}{6}\\right)(-18)=+15$, so $d$ increases by $15$.",
        "marking": "(1M + 1M)"
       }
      ],
      "traps": [
       {
        "label": "把 6 錯當成變化的倍數",
        "labelEn": "Forgetting to divide by 6",
        "zh": "$c$ 的係數是 $-\\frac{5}{6}$ 而不是 $-5$，一定要先除以 $6$ 再乘 $-18$。",
        "en": "The coefficient of $c$ is $-\\frac{5}{6}$, not $-5$—divide by $6$ before multiplying by $-18$."
       }
      ],
      "tip": {
       "zh": "先化成 $d=\\frac{1}{2}-\\frac{5}{6}c$ 再看係數，分數約分 $(-18)\\div 6=-3$ 非常爽快。",
       "en": "Split into $\\frac{1}{2}-\\frac{5}{6}c$ so cancelling $18/6=3$ is immediate."
      },
      "alt": [
       {
        "name": {
         "zh": "代入前後兩個數值對比",
         "en": "Compare two concrete values"
        },
        "zh": "代 $c=18\\Rightarrow d=\\frac{-87}{6}=-14.5$；代 $c=0\\Rightarrow d=0.5$，增加了 $15$。",
        "en": "Compare $c=18\\Rightarrow d=-14.5$ with $c=0\\Rightarrow d=0.5$: an increase of $15$."
       }
      ],
      "reflect": {
       "zh": "留意 (b) 部直接讀取 (a) 部中 $c$ 的係數：乘上正負變化量就能同時看出方向與大小。",
       "en": "In part (b), read the coefficient of $c$ straight from (a) and multiply by the signed change."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "(a)",
       "options": [
        "d=\\frac{3-5c}{6}",
        "d=\\frac{5c-3}{6}",
        "d=\\frac{3+5c}{6}",
        "d=\\frac{3-5c}{10}"
       ],
       "answer": "A"
      },
      {
       "part": "(b)",
       "options": [
        "\\text{decreases by }15",
        "\\text{increases by }15",
        "\\text{decreases by }18",
        "\\text{increases by }18"
       ],
       "answer": "B"
      }
     ]
    }
   ],
   "pages": [
    [
     {
      "id": "eph-ws03-w01",
      "type": "mc",
      "topic": "ws03",
      "unit": 4,
      "subtopic": "formulas-and-identities",
      "difficulty": 1,
      "code": "LV1-01",
      "source": "熱身練習（自編）· 兩步轉主項",
      "stem": {
       "zh": "把公式 $y = 2x + 5$ 中的 $x$ 轉為主項。",
       "en": "Make $x$ the subject of the formula $y = 2x + 5$."
      },
      "review": null,
      "options": {
       "A": "$\\frac{y-5}{2}$",
       "B": "$\\frac{y+5}{2}$",
       "C": "$2(y-5)$",
       "D": "$\\frac{y}{2}-5$"
      },
      "solution": {
       "concepts": [
        "ws03-c1"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先搬走常數 $+5$",
          "en": "Step 1 · Move $+5$ to the other side"
         },
         "math": "y=2x\\hlw{+5}\n\\Rightarrow y\\hlw{-5}=2x",
         "zh": "最外層是 $+5$，兩邊同減 $5$，把常數先移去左邊。",
         "en": "Subtract $5$ from both sides first to isolate the $2x$ term.",
         "think": {
          "prompt": {
           "zh": "想把 $x$ 單獨留在右邊，第一步應先搬走哪個數？",
           "en": "To isolate $x$ from $y=2x+5$, what should you undo first?"
          },
          "options": [
           {
            "zh": "先兩邊減 $5$，移走 $+5$",
            "en": "Subtract $5$ from both sides",
            "hint": null
           },
           {
            "zh": "先兩邊乘 $2$",
            "en": "Multiply both sides by $2$",
            "hint": {
             "zh": "原本是 $2$ 乘以 $x$，不是除以 $2$。",
             "en": "$x$ is multiplied by $2$, not divided by $2$."
            }
           }
          ],
          "answer": 0
         }
        },
        {
         "title": {
          "zh": "第 2 步 · 兩邊同除以 $2$",
          "en": "Step 2 · Divide both sides by $2$"
         },
         "math": "\\hlg{x=\\frac{y-5}{2}}",
         "zh": "把整個 $y-5$ 一起除以 $2$，得出 $x=\\frac{y-5}{2}$，對應選項 A。",
         "en": "Divide the entire $(y-5)$ by $2$ to get $x=\\frac{y-5}{2}$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "把 $+5$ 搬過等號時忘記變號成 $-5$。",
         "en": "Forgot to change $+5$ to $-5$ when transposing.",
         "nudge": {
          "zh": "檢查正負號：$+5$ 移去另一邊要變成甚麼？",
          "en": "Check the sign when $+5$ crosses the equals sign."
         }
        },
        {
         "opt": "C",
         "zh": "原本是 $2x$（乘以 $2$），逆運算應是除以 $2$，不是乘 $2$。",
         "en": "Multiplied by $2$ instead of dividing by $2$.",
         "nudge": {
          "zh": "這裏是 $2\\times x$，逆運算應該是乘還是除？",
          "en": "Since $x$ is multiplied by $2$, should you multiply or divide?"
         }
        },
        {
         "opt": "D",
         "zh": "先除以 $2$ 時忘了 $+5$ 也要一起除以 $2$。",
         "en": "Divided by $2$ without dividing $+5$ by $2$.",
         "nudge": {
          "zh": "先減 $5$ 再全體除以 $2$，分數線會包住 $y-5$。",
          "en": "Subtract $5$ first, then divide all of $y-5$ by $2$."
         }
        }
       ],
       "tip": {
        "zh": "由外到內拆運算：先搬加減，最後才除走 $x$ 前面的係數。",
        "en": "Undo from outside in: clear addition/subtraction before dividing by $x$'s coefficient."
       },
       "alt": [
        {
         "name": {
          "zh": "代數值驗算",
          "en": "Check by substitution"
         },
         "zh": "試取 $x=1$，原式得 $y=7$；代入 A 得 $\\frac{7-5}{2}=1$，與 $x$ 吻合。",
         "en": "Try $x=1$, giving $y=7$. Option A gives $\\frac{7-5}{2}=1$, matching $x$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-w02",
      "type": "mc",
      "topic": "ws03",
      "unit": 4,
      "subtopic": "formulas-and-identities",
      "difficulty": 1,
      "code": "LV1-02",
      "source": "熱身練習（自編）· 去分母",
      "stem": {
       "zh": "把公式 $y = \\frac{x - 3}{4}$ 中的 $x$ 轉為主項。",
       "en": "Make $x$ the subject of the formula $y = \\frac{x - 3}{4}$."
      },
      "review": null,
      "options": {
       "A": "$4y + 3$",
       "B": "$4y - 3$",
       "C": "$\\frac{y+3}{4}$",
       "D": "$4(y + 3)$"
      },
      "solution": {
       "concepts": [
        "ws03-c1",
        "ws03-c2"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 兩邊同乘 $4$ 去分母",
          "en": "Step 1 · Multiply both sides by $4$"
         },
         "math": "y=\\frac{x-3}{\\hlw{4}}\n\\Rightarrow \\hlw{4}y=x-3",
         "zh": "整條分母 $4$ 包住 $x-3$，所以先兩邊同乘 $4$ 清走分數線。",
         "en": "Since $4$ divides the whole $x-3$, multiply both sides by $4$ first."
        },
        {
         "title": {
          "zh": "第 2 步 · 搬走 $-3$",
          "en": "Step 2 · Move $-3$ across"
         },
         "math": "4y+3=x\n\\Rightarrow \\hlg{x=4y+3}",
         "zh": "兩邊加 $3$，得出 $x=4y+3$，對應選項 A。",
         "en": "Add $3$ to both sides to get $x=4y+3$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "$-3$ 移過左邊時沒有改寫成 $+3$。",
         "en": "Kept $-3$ instead of flipping it to $+3$.",
         "nudge": {
          "zh": "把 $-3$ 搬過等號時記得變號。",
          "en": "Flip the sign of $-3$ when moving it across."
         }
        },
        {
         "opt": "C",
         "zh": "把「除以 $4$」誤用成再除以 $4$，沒有乘走分母。",
         "en": "Divided by $4$ again instead of multiplying by $4$.",
         "nudge": {
          "zh": "分母是除以 $4$，消去它要用乘法還是除法？",
          "en": "How do you undo dividing by $4$?"
         }
        },
        {
         "opt": "D",
         "zh": "誤把 $+3$ 也塞進 $4(\\dots)$ 括號裡面。",
         "en": "Mistakenly put $+3$ inside $4(y+3)$.",
         "nudge": {
          "zh": "只有 $y$ 在乘 $4$ 時就已經獨立出來，$-3$ 是乘完 $4$ 之後才搬走的。",
          "en": "Multiply $y$ by $4$ first, then add $3$ outside."
         }
        }
       ],
       "tip": {
        "zh": "一條大分數線包住分子時，第一步先乘走分母最安全。",
        "en": "When a fraction bar covers the whole numerator, clear the denominator first."
       },
       "alt": [
        {
         "name": {
          "zh": "代數值驗算",
          "en": "Check by substitution"
         },
         "zh": "取 $x=7$ 得 $y=1$，代入 A 得 $4(1)+3=7$，正確。",
         "en": "Set $x=7$ so $y=1$. Option A gives $4(1)+3=7$, matching $x$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-w03",
      "type": "mc",
      "topic": "ws03",
      "unit": 4,
      "subtopic": "formulas-and-identities",
      "difficulty": 1,
      "code": "LV1-03",
      "source": "熱身練習（自編）· 抽公因式",
      "stem": {
       "zh": "把公式 $kx = 3(x + 2)$ 中的 $x$ 轉為主項。",
       "en": "Make $x$ the subject of the formula $kx = 3(x + 2)$."
      },
      "review": null,
      "options": {
       "A": "$\\frac{6}{k+3}$",
       "B": "$\\frac{6}{k-3}$",
       "C": "$\\frac{2}{k-3}$",
       "D": "$\\frac{3(x+2)}{k}$"
      },
      "solution": {
       "concepts": [
        "ws03-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先展開右邊括號",
          "en": "Step 1 · Expand the bracket"
         },
         "math": "kx=3x+\\hlw{6}",
         "zh": "把 $3$ 乘入括號內每項：$3(x+2)=3x+6$。",
         "en": "Multiply $3$ into every term inside $(x+2)$ to get $3x+6$."
        },
        {
         "title": {
          "zh": "第 2 步 · 含 $x$ 聚埋一邊並抽公因式",
          "en": "Step 2 · Group $x$-terms and factorise"
         },
         "math": "kx-3x=6\n\\Rightarrow (\\hl{k-3})x=6\n\\Rightarrow \\hlg{x=\\frac{6}{k-3}}",
         "zh": "把 $3x$ 移左邊變 $-3x$，抽出公因式 $x$ 得 $(k-3)x=6$，再除走括號得 B。",
         "en": "Move $3x$ left as $-3x$, factor out $x$ to get $(k-3)x=6$, and divide by $(k-3)$ (option B).",
         "think": {
          "prompt": {
           "zh": "為甚麼不能直接由 $kx=3(x+2)$ 寫成 $x=\\frac{3(x+2)}{k}$？",
           "en": "Why can we not stop at $x=\\frac{3(x+2)}{k}$?"
          },
          "options": [
           {
            "zh": "因為右邊仍然有目標字母 $x$",
            "en": "Because $x$ still appears on the right side",
            "hint": null
           },
           {
            "zh": "因為沒有約簡 $k$",
            "en": "Because $k$ cannot be divided",
            "hint": {
             "zh": "除法沒錯，問題在於主項定義要求右邊不含目標字母。",
             "en": "Dividing by $k$ is legal, but the subject cannot remain on the right."
            }
           }
          ],
          "answer": 0
         }
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$3x$ 搬過左邊時忘了變成 $-3x$。",
         "en": "Forgot to change $+3x$ to $-3x$ when moving left.",
         "nudge": {
          "zh": "$3x$ 由右邊移到左邊，符號應該變成正還是負？",
          "en": "Check the sign of $3x$ after moving it to the left."
         }
        },
        {
         "opt": "C",
         "zh": "展開 $3(x+2)$ 時忘了把 $3$ 乘以常數 $2$。",
         "en": "Forgot to multiply $2$ by $3$ when expanding $3(x+2)$.",
         "nudge": {
          "zh": "展開括號：$3\\times 2$ 等於幾？",
          "en": "Check $3\\times 2$ when opening $3(x+2)$."
         }
        },
        {
         "opt": "D",
         "zh": "右邊還留有目標字母 $x$，未算真正轉成主項。",
         "en": "Left $x$ on the right-hand side, which is not allowed.",
         "nudge": {
          "zh": "主項的右邊絕不可以再見到 $x$！試先把括號展開再把含 $x$ 的項放埋一邊。",
          "en": "The subject $x$ cannot appear on the right! Expand and collect $x$-terms first."
         }
        }
       ],
       "tip": {
        "zh": "目標字母出現兩次：展開 → 聚埋 → 抽公因式 → 除走括號。",
        "en": "Target appears twice: expand, group, factor out, then divide by the bracket."
       },
       "alt": [
        {
         "name": {
          "zh": "代數值驗算",
          "en": "Check by substitution"
         },
         "zh": "取 $x=1$ 得 $k=9$；代入 B 得 $\\frac{6}{9-3}=1$，完全吻合。",
         "en": "Set $x=1$, giving $k=9$. Option B gives $\\frac{6}{9-3}=1$, matching $x$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-w04",
      "type": "mc",
      "topic": "ws03",
      "unit": 4,
      "subtopic": "formulas-and-identities",
      "difficulty": 1,
      "code": "LV1-04",
      "source": "熱身練習（自編）· 分數整理",
      "stem": {
       "zh": "已知 $n = 2 - \\frac{3}{m}$。將 $m$ 轉為主項。",
       "en": "If $n = 2 - \\frac{3}{m}$, make $m$ the subject."
      },
      "review": null,
      "options": {
       "A": "$\\frac{3}{n-2}$",
       "B": "$\\frac{3}{2-n}$",
       "C": "$\\frac{2-n}{3}$",
       "D": "$3(2-n)$"
      },
      "solution": {
       "concepts": [
        "ws03-c2",
        "ws03-c4"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先獨立負分數到正數一邊",
          "en": "Step 1 · Isolate the fraction on one side"
         },
         "math": "\\frac{3}{m}=\\hlw{2-n}",
         "zh": "把 $-\\frac{3}{m}$ 搬去左邊變正、$n$ 搬去右邊變 $-n$，令分數前面無負號。",
         "en": "Move $-\\frac{3}{m}$ left and $n$ right so the fraction is positive."
        },
        {
         "title": {
          "zh": "第 2 步 · 兩邊同時取倒數或交叉相乘",
          "en": "Step 2 · Cross-multiply to isolate $m$"
         },
         "math": "3=m(2-n)\n\\Rightarrow \\hlg{m=\\frac{3}{2-n}}",
         "zh": "乘上 $m$ 再除以 $(2-n)$，得出 $m=\\frac{3}{2-n}$，對應選項 B。",
         "en": "Multiply by $m$ and divide by $(2-n)$ to get $m=\\frac{3}{2-n}$ (option B)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "搬項時寫錯次序，把 $2-n$ 反轉成 $n-2$。",
         "en": "Reversed $2-n$ into $n-2$ during transposition.",
         "nudge": {
          "zh": "把 $n$ 移去原本是 $2$ 的那一邊時，應是 $2-n$ 還是 $n-2$？",
          "en": "Keep $2$ positive and subtract $n$—check whether it is $2-n$ or $n-2$."
         }
        },
        {
         "opt": "C",
         "zh": "誤把 $\\frac{3}{m}=2-n$ 的分子分母倒轉錯位。",
         "en": "Inverted one side without inverting the other.",
         "nudge": {
          "zh": "試交叉相乘：$m(2-n)=3$，所以誰做分母？",
          "en": "Cross-multiply to get $m(2-n)=3$; which expression goes into the denominator?"
         }
        },
        {
         "opt": "D",
         "zh": "忘了分數是除以 $m$，錯用乘法計算。",
         "en": "Multiplied $3$ by $(2-n)$ instead of dividing.",
         "nudge": {
          "zh": "$3=m(2-n)$ 時，要把 $(2-n)$ 搬過去做乘法定除法？",
          "en": "From $3=m(2-n)$, divide by $(2-n)$ rather than multiplying."
         }
        }
       ],
       "tip": {
        "zh": "先把含目標的負分數移成正數，再用 $a=mb \\Rightarrow m=\\frac{a}{b}$ 就不會亂。",
        "en": "Make the target fraction positive first, then use $a=mb \\Rightarrow m=\\frac{a}{b}$."
       },
       "alt": [
        {
         "name": {
          "zh": "代數值驗算",
          "en": "Check by substitution"
         },
         "zh": "取 $m=1$ 得 $n=-1$；代入 B 得 $\\frac{3}{2-(-1)}=1$，完全正確。",
         "en": "Set $m=1$ so $n=-1$. Option B gives $\\frac{3}{3}=1$, matching $m$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-cex01",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-01",
      "source": "選擇題例題 [HKDSE 2019 P2 Q5]",
      "stem": {
       "zh": "若 $h = 2 - \\frac{4}{k + 3}$，則 $k =$",
       "en": "If $h = 2 - \\frac{4}{k + 3}$, then $k =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{3h-2}{2-h}$",
       "B": "$\\frac{3h-10}{2-h}$",
       "C": "$\\frac{3h-2}{2+h}$",
       "D": "$\\frac{3h-10}{2+h}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2",
        "ws03-c4"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先將負分數移左邊變正數",
          "en": "Step 1 · Isolate the fraction on one side"
         },
         "math": "\\frac{4}{k+3}=2-h",
         "zh": "把 $-\\frac{4}{k+3}$ 移左邊、$h$ 移右邊得 $\\frac{4}{k+3}=2-h$。",
         "en": "Move $-\\frac{4}{k+3}$ left and $h$ right to get $\\frac{4}{k+3}=2-h$."
        },
        {
         "title": {
          "zh": "第 2 步 · 對調 $(k+3)$ 與 $(2-h)$ 並通分",
          "en": "Step 2 · Swap $(k+3)$ with $(2-h)$ and combine"
         },
         "math": "k+3=\\frac{4}{2-h}\nk=\\frac{4}{2-h}-3=\\frac{4-6+3h}{2-h}=\\hlg{\\frac{3h-2}{2-h}}",
         "zh": "兩邊乘 $(k+3)$ 並除以 $(2-h)$，再把 $-3$ 通分成同分母 $-\\frac{3(2-h)}{2-h}$，分子得 $4-6+3h=3h-2$（選項 A）。",
         "en": "Isolate $k+3=\\frac{4}{2-h}$, then subtract $3$ over the common denominator $2-h$ to get $\\frac{3h-2}{2-h}$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "通分減 $3$ 時寫成 $-3(2+h)$ 或加錯常數得出 $4-6=-10$。",
         "en": "Sign slip when expanding $4-3(2-h)$.",
         "nudge": {
          "zh": "展開 $4-3(2-h)$ 時留意 $-3(-h)=+3h$ 且 $4-6=-2$！",
          "en": "Watch $4-3(2-h)=4-6+3h=3h-2$."
         }
        },
        {
         "opt": "C",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        }
       ],
       "tip": {
        "zh": "遇到 $-\\frac{4}{k+3}$ 先移到正數一邊，通分時特別留意 $-3(2-h)=-6+3h$。",
        "en": "Move negative fractions positive first, and expand $-3(2-h)=-6+3h$ carefully."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代數值法：取 $k=1\\Rightarrow h=1$；代入選項 A 得 $\\frac{3-2}{2-1}=1$，唯有 A 與 $k=1$ 相符。",
         "en": "Test $k=1\\Rightarrow h=1$: option A gives $\\frac{3(1)-2}{2-1}=1=k$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-cpr01",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-02",
      "source": "選擇題跟進練習",
      "stem": {
       "zh": "若 $h = 4 - \\frac{6}{k + 5}$，則 $k =$",
       "en": "If $h = 4 - \\frac{6}{k + 5}$, then $k =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{5h-26}{4-h}$",
       "B": "$\\frac{5h-14}{4-h}$",
       "C": "$\\frac{5h-26}{4+h}$",
       "D": "$\\frac{5h-14}{4+h}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2",
        "ws03-c4"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先獨立含 $k$ 的分數",
          "en": "Step 1 · Isolate the fraction"
         },
         "math": "\\frac{6}{k+5}=4-h\n\\Rightarrow k+5=\\frac{6}{4-h}",
         "zh": "把 $-\\frac{6}{k+5}$ 移左邊、$h$ 移右邊，再對調 $(k+5)$ 與 $(4-h)$。",
         "en": "Isolate the fraction as $4-h$ and swap $(k+5)$ with $(4-h)$."
        },
        {
         "title": {
          "zh": "第 2 步 · 移走 $+5$ 並通分減去",
          "en": "Step 2 · Subtract 5 over common denominator"
         },
         "math": "k=\\frac{6-5(4-h)}{4-h}=\\hlg{\\frac{5h-14}{4-h}}",
         "zh": "把 $5$ 通分成 $\\frac{5(4-h)}{4-h}$ 相減，分子 $=6-20+5h=5h-14$（選項 B）。",
         "en": "Subtract $5=\\frac{5(4-h)}{4-h}$: numerator $6-20+5h=5h-14$ (option B)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開 $-5(4-h)$ 時把 $6-20$ 誤算成 $-26$。",
         "en": "Added $6$ and $20$ in the wrong direction.",
         "nudge": {
          "zh": "計算 $6-5\\times 4 = 6-20$，正減負得 $-14$ 而不是 $-26$！",
          "en": "Check $6-5(4)=6-20=-14$."
         }
        },
        {
         "opt": "C",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        }
       ],
       "tip": {
        "zh": "先將分數單獨放一邊，再把常數通分進去一次過加減分子。",
        "en": "Isolate the fraction first, then fold the integer constant into the numerator."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代數值法：取 $k=-3\\Rightarrow h=1$；代入選項 B 得 $\\frac{5-14}{4-1}=-3$，完全相符。",
         "en": "Test $k=-3\\Rightarrow h=1$: option B gives $\\frac{5-14}{4-1}=-3=k$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-cex02",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-03",
      "source": "選擇題例題 [HKDSE 2017 P2 Q3]",
      "stem": {
       "zh": "若 $\\frac{a + 6b}{3a} = 3 + \\frac{b}{a}$，則 $a =$",
       "en": "If $\\frac{a + 6b}{3a} = 3 + \\frac{b}{a}$, then $a =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{3b}{8}$",
       "B": "$\\frac{8b}{3}$",
       "C": "$\\frac{9b}{10}$",
       "D": "$\\frac{10b}{9}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 整條方程同乘 $3a$ 清走所有分母",
          "en": "Step 1 · Multiply every term by $3a$"
         },
         "math": "a+6b=9a+3b",
         "zh": "左邊乘 $3a$ 剩 $a+6b$；右邊兩項都要乘 $3a$，變成 $3(3a)+3b=9a+3b$。",
         "en": "Multiply every term by $3a$ to clear both denominators: $a+6b=9a+3b$."
        },
        {
         "title": {
          "zh": "第 2 步 · 把 $a$ 聚去右邊、$b$ 聚去左邊",
          "en": "Step 2 · Group $a$ and $b$ on opposite sides"
         },
         "math": "6b-3b=9a-a \\Rightarrow 3b=8a\n\\Rightarrow \\hlg{a=\\frac{3b}{8}}",
         "zh": "合併同類項得 $3b=8a$，兩邊除以 $8$ 得 $a=\\frac{3b}{8}$（選項 A）。",
         "en": "Simplify to $3b=8a$, then divide by $8$ to get $a=\\frac{3b}{8}$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "把分子與分母倒轉了！由 $8a=3b$ 算出 $a$ 要除以 $8$，不是除以 $3$。",
         "en": "Divided by $3$ instead of $8$ in $8a=3b$.",
         "nudge": {
          "zh": "檢查最後一步 $8a=3b$：要把 $a$ 孤立，應該除以 $8$ 定 $3$？",
          "en": "From $8a=3b$, which coefficient divides both sides?"
         }
        },
        {
         "opt": "C",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        }
       ],
       "tip": {
        "zh": "同一式有兩個不同分母 $3a$ 與 $a$，全式同乘最小公倍式 $3a$ 一步變平排整式。",
        "en": "Multiply every term by the LCM $3a$ to flatten multiple fractions at once."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "亦可分拆左邊 $\\frac{1}{3}+\\frac{2b}{a}=3+\\frac{b}{a}\\Rightarrow \\frac{b}{a}=\\frac{8}{3}\\Rightarrow a=\\frac{3b}{8}$；或代 $a=3\\Rightarrow b=8$ 驗算。",
         "en": "Or split the left fraction: $\\frac{1}{3}+\\frac{2b}{a}=3+\\frac{b}{a}\\Rightarrow \\frac{b}{a}=\\frac{8}{3}$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-cpr02",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-04",
      "source": "選擇題跟進練習",
      "stem": {
       "zh": "若 $\\frac{a + 8b}{4a} = 4 + \\frac{b}{a}$，則 $a =$",
       "en": "If $\\frac{a + 8b}{4a} = 4 + \\frac{b}{a}$, then $a =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{12b}{17}$",
       "B": "$\\frac{17b}{12}$",
       "C": "$\\frac{4b}{15}$",
       "D": "$\\frac{15b}{4}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 全式同乘 $4a$ 去分母",
          "en": "Step 1 · Multiply every term by $4a$"
         },
         "math": "a+8b=16a+4b",
         "zh": "右邊 $4$ 和 $\\frac{b}{a}$ 兩項都要乘 $4a$，分別得 $16a$ 和 $4b$。",
         "en": "Multiply all terms by $4a$ to get $a+8b=16a+4b$."
        },
        {
         "title": {
          "zh": "第 2 步 · 合併同類項再除以 $15$",
          "en": "Step 2 · Collect like terms and divide by 15"
         },
         "math": "8b-4b=16a-a \\Rightarrow 4b=15a\n\\Rightarrow \\hlg{a=\\frac{4b}{15}}",
         "zh": "整理得 $4b=15a$，除以 $15$ 得 $a=\\frac{4b}{15}$（選項 C）。",
         "en": "Collect $4b=15a$, then divide by $15$ to get $a=\\frac{4b}{15}$ (option C)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "B",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "由 $4b=15a$ 求 $a$ 時把分子分母倒反了。",
         "en": "Inverted the fraction from $4b=15a$.",
         "nudge": {
          "zh": "要令左邊只剩 $a$，應將哪一個係數除過去做分母？",
          "en": "To leave $a$ alone from $4b=15a$, divide by $15$."
         }
        }
       ],
       "tip": {
        "zh": "常數 $4$ 最常被忘記乘上 $4a$，同乘時逐項點算一下更穩陣。",
        "en": "Make sure the constant term $4$ is also multiplied by $4a$ to become $16a$."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $a=4, b=15$ 進原式：左邊 $\\frac{4+120}{16}=\\frac{124}{16}=\\frac{31}{4}$，右邊 $4+\\frac{15}{4}=\\frac{31}{4}$，吻合。",
         "en": "Plug $a=4, b=15$: both sides equal $\\frac{31}{4}$."
        }
       ]
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m01",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 1,
      "code": "LV1-09",
      "source": "卷二選擇題 [HKDSE Sample P2 Q2]",
      "stem": {
       "zh": "若 $7 - 4m = 3n$，則 $m =$",
       "en": "If $7 - 4m = 3n$, then $m =$"
      },
      "review": null,
      "options": {
       "A": "$n$",
       "B": "$\\frac{3n-7}{4}$",
       "C": "$\\frac{-3n+7}{4}$",
       "D": "$\\frac{-3n+28}{4}$"
      },
      "solution": {
       "concepts": [
        "ws03-c1",
        "ws03-c4"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 把 $-4m$ 搬正並除以 4",
          "en": "Step 1 · Make $4m$ positive and divide by 4"
         },
         "math": "7-3n=4m \\Rightarrow m=\\frac{7-3n}{4}=\\hlg{\\frac{-3n+7}{4}}",
         "zh": "把 $-4m$ 移右、$3n$ 移左得 $4m=7-3n$，除以 $4$ 後把分子按字母寫成 $-3n+7$（選項 C）。",
         "en": "Rearrange to $4m=7-3n$, divide by $4$, and write the numerator as $-3n+7$ (option C)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "移項時漏了變號，令某項的正負號與原式相反。",
         "en": "Forgot to flip the sign when transposing across equals.",
         "nudge": {
          "zh": "檢查移項過等號後，正號與負號有沒有改變方向。",
          "en": "Check the signs of transposed terms carefully."
         }
        },
        {
         "opt": "B",
         "zh": "負號反了：$7-3n$ 不等於 $3n-7$。",
         "en": "Reversed the numerator subtraction: $7-3n \\neq 3n-7$.",
         "nudge": {
          "zh": "對比分子的符號：是 $+7-3n$ 還是 $-7+3n$？",
          "en": "Check whether $7$ stays positive and $3n$ stays negative."
         }
        },
        {
         "opt": "D",
         "zh": "移項時漏了變號，令某項的正負號與原式相反。",
         "en": "Forgot to flip the sign when transposing across equals.",
         "nudge": {
          "zh": "檢查移項過等號後，正號與負號有沒有改變方向。",
          "en": "Check the signs of transposed terms carefully."
         }
        }
       ],
       "tip": {
        "zh": "算到 $\\frac{7-3n}{4}$ 發現選項先寫 $n$，只要重新排序寫成 $\\frac{-3n+7}{4}$ 就看得出是 C。",
        "en": "Reorder the numerator terms cleanly: $7-3n = -3n+7$."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代入 $n=1\\Rightarrow m=1$；只有 C 得 $\\frac{-3+7}{4}=1$。",
         "en": "Test $n=1\\Rightarrow m=1$: only C gives $1$."
        }
       ]
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-m02",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 1,
      "code": "LV1-10",
      "source": "卷二選擇題 [HKDSE Sample P2 Q2]",
      "stem": {
       "zh": "若 $2n - 3m = 1$，則 $m =$",
       "en": "If $2n - 3m = 1$, then $m =$"
      },
      "review": null,
      "options": {
       "A": "$-n$",
       "B": "$\\frac{2n-1}{3}$",
       "C": "$\\frac{-2n-1}{3}$",
       "D": "$\\frac{-2n-3}{3}$"
      },
      "solution": {
       "concepts": [
        "ws03-c1"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 把 $-3m$ 移去正數一邊並除以 3",
          "en": "Step 1 · Move $-3m$ right and divide by 3"
         },
         "math": "2n-1=3m \\Rightarrow \\hlg{m=\\frac{2n-1}{3}}",
         "zh": "把 $-3m$ 移右邊、$1$ 移左邊得 $3m=2n-1$，兩邊除以 $3$ 得選項 B。",
         "en": "Rearrange to $3m=2n-1$ and divide by $3$ (option B)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "移項時漏了變號，令某項的正負號與原式相反。",
         "en": "Forgot to flip the sign when transposing across equals.",
         "nudge": {
          "zh": "檢查移項過等號後，正號與負號有沒有改變方向。",
          "en": "Check the signs of transposed terms carefully."
         }
        },
        {
         "opt": "C",
         "zh": "移項時漏了變號，令某項的正負號與原式相反。",
         "en": "Forgot to flip the sign when transposing across equals.",
         "nudge": {
          "zh": "檢查移項過等號後，正號與負號有沒有改變方向。",
          "en": "Check the signs of transposed terms carefully."
         }
        },
        {
         "opt": "D",
         "zh": "移項時漏了變號，令某項的正負號與原式相反。",
         "en": "Forgot to flip the sign when transposing across equals.",
         "nudge": {
          "zh": "檢查移項過等號後，正號與負號有沒有改變方向。",
          "en": "Check the signs of transposed terms carefully."
         }
        }
       ],
       "tip": {
        "zh": "把負係數項 $-3m$ 搬正最能避免分子出現雙負號混亂。",
        "en": "Moving $-3m$ to the right keeps the denominator positive directly."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $n=2\\Rightarrow m=1$；代入 B 得 $\\frac{4-1}{3}=1$。",
         "en": "Test $n=2\\Rightarrow m=1$: B gives $\\frac{4-1}{3}=1$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m03",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 1,
      "code": "LV1-11",
      "source": "卷二選擇題 [HKDSE Practice P2 Q2]",
      "stem": {
       "zh": "若 $2a + 3 = 2(b - 1)$，則 $b =$",
       "en": "If $2a + 3 = 2(b - 1)$, then $b =$"
      },
      "review": null,
      "options": {
       "A": "$a+\\frac{1}{2}$",
       "B": "$a+\\frac{5}{2}$",
       "C": "$a+2$",
       "D": "$a+4$"
      },
      "solution": {
       "concepts": [
        "ws03-c1"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先除以 2 再把 $-1$ 移左邊",
          "en": "Step 1 · Divide by 2 then add 1"
         },
         "math": "\\frac{2a+3}{2}=b-1\n\\Rightarrow b=a+\\frac{3}{2}+1=\\hlg{a+\\frac{5}{2}}",
         "zh": "兩邊先除以 $2$ 得 $a+\\frac{3}{2}=b-1$，再加 $1$（即 $+\\frac{2}{2}$）得 $b=a+\\frac{5}{2}$（選項 B）。",
         "en": "Divide by $2$ to get $a+\\frac{3}{2}=b-1$, then add $1$ to get $a+\\frac{5}{2}$ (option B)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "把 $-1$ 移過去變成減 $1$ 而非加 $1$，得 $\\frac{3}{2}-1=\\frac{1}{2}$。",
         "en": "Subtracted $1$ instead of adding $1$ to $\\frac{3}{2}$.",
         "nudge": {
          "zh": "由 $a+\\frac{3}{2}=b-1$ 搬走 $-1$，應該是 $+1$ 還是 $-1$？",
          "en": "When moving $-1$ across, add $1$ rather than subtracting $1$."
         }
        },
        {
         "opt": "C",
         "zh": "移項時漏了變號，令某項的正負號與原式相反。",
         "en": "Forgot to flip the sign when transposing across equals.",
         "nudge": {
          "zh": "檢查移項過等號後，正號與負號有沒有改變方向。",
          "en": "Check the signs of transposed terms carefully."
         }
        },
        {
         "opt": "D",
         "zh": "移項時漏了變號，令某項的正負號與原式相反。",
         "en": "Forgot to flip the sign when transposing across equals.",
         "nudge": {
          "zh": "檢查移項過等號後，正號與負號有沒有改變方向。",
          "en": "Check the signs of transposed terms carefully."
         }
        }
       ],
       "tip": {
        "zh": "注意選項都是拆開的「$a +$ 分數」形式，記得把每一項都除以 $2$。",
        "en": "Notice options split the fraction: divide both $2a$ and $+3$ by $2$, then add $1$."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $b=2\\Rightarrow 2a+3=2\\Rightarrow a=-\\frac{1}{2}$；B 得 $-\\frac{1}{2}+\\frac{5}{2}=2$。",
         "en": "Check $a=-\\frac{1}{2}$: B gives $2$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m04",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 1,
      "code": "LV1-12",
      "source": "卷二選擇題 [HKDSE Practice P2 Q2]",
      "stem": {
       "zh": "若 $5(p + 2) = 5q - 2$，則 $p =$",
       "en": "If $5(p + 2) = 5q - 2$, then $p =$"
      },
      "review": null,
      "options": {
       "A": "$q-\\frac{12}{5}$",
       "B": "$q-\\frac{4}{5}$",
       "C": "$q+\\frac{8}{5}$",
       "D": "$q+4$"
      },
      "solution": {
       "concepts": [
        "ws03-c1"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 兩邊先除以 5 再減 2",
          "en": "Step 1 · Divide by 5 then subtract 2"
         },
         "math": "p+2=q-\\frac{2}{5}\n\\Rightarrow p=q-\\frac{2}{5}-2=\\hlg{q-\\frac{12}{5}}",
         "zh": "兩邊同除以 $5$ 得 $p+2=q-\\frac{2}{5}$，再把 $+2$ 減去（$2=\\frac{10}{5}$）得 $q-\\frac{12}{5}$（選項 A）。",
         "en": "Divide by $5$ to get $p+2=q-\\frac{2}{5}$, then subtract $2=\\frac{10}{5}$ to get $q-\\frac{12}{5}$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "移項時漏了變號，令某項的正負號與原式相反。",
         "en": "Forgot to flip the sign when transposing across equals.",
         "nudge": {
          "zh": "檢查移項過等號後，正號與負號有沒有改變方向。",
          "en": "Check the signs of transposed terms carefully."
         }
        },
        {
         "opt": "C",
         "zh": "把 $+2$ 移右邊時忘記變減，算成 $-\\frac{2}{5}+2=\\frac{8}{5}$。",
         "en": "Added $2$ instead of subtracting $2$ from $-\\frac{2}{5}$.",
         "nudge": {
          "zh": "$p+2$ 的 $+2$ 移到右邊要變減 $2$：$-\\frac{2}{5}-\\frac{10}{5}$ 是多少？",
          "en": "Remember $+2$ becomes $-2$ on the right: $-\\frac{2}{5}-2=-\\frac{12}{5}$."
         }
        },
        {
         "opt": "D",
         "zh": "移項時漏了變號，令某項的正負號與原式相反。",
         "en": "Forgot to flip the sign when transposing across equals.",
         "nudge": {
          "zh": "檢查移項過等號後，正號與負號有沒有改變方向。",
          "en": "Check the signs of transposed terms carefully."
         }
        }
       ],
       "tip": {
        "zh": "計算 $-\\frac{2}{5}-2$ 時先通分 $-\\frac{2}{5}-\\frac{10}{5}=-\\frac{12}{5}$。",
        "en": "Convert $2$ to $\\frac{10}{5}$ before combining $-\\frac{2}{5}-2$."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $q=2\\Rightarrow 5(p+2)=8\\Rightarrow p=-\\frac{2}{5}$；A 得 $2-\\frac{12}{5}=-\\frac{2}{5}$。",
         "en": "Check $q=2$: $p=-\\frac{2}{5}$, matching A."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-m05",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 1,
      "code": "LV1-13",
      "source": "卷二選擇題 [HKDSE Practice P2 Q2]",
      "stem": {
       "zh": "若 $4x - 3 = 4(9 - y)$，則 $y =$",
       "en": "If $4x - 3 = 4(9 - y)$, then $y =$"
      },
      "review": null,
      "options": {
       "A": "$x-\\frac{39}{4}$",
       "B": "$-4x+39$",
       "C": "$-x+\\frac{33}{4}$",
       "D": "$-x+\\frac{39}{4}$"
      },
      "solution": {
       "concepts": [
        "ws03-c1"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先除以 4 再把 $-y$ 搬正",
          "en": "Step 1 · Divide by 4 and isolate $y$"
         },
         "math": "x-\\frac{3}{4}=9-y\n\\Rightarrow y=9-x+\\frac{3}{4}=\\hlg{-x+\\frac{39}{4}}",
         "zh": "兩邊同除以 $4$ 得 $x-\\frac{3}{4}=9-y$，把 $-y$ 移左變正得 $y=9+\\frac{3}{4}-x=-x+\\frac{39}{4}$（選項 D）。",
         "en": "Divide by $4$ to get $x-\\frac{3}{4}=9-y$, then isolate $y=-x+9+\\frac{3}{4}=-x+\\frac{39}{4}$ (option D)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "移項時漏了變號，令某項的正負號與原式相反。",
         "en": "Forgot to flip the sign when transposing across equals.",
         "nudge": {
          "zh": "檢查移項過等號後，正號與負號有沒有改變方向。",
          "en": "Check the signs of transposed terms carefully."
         }
        },
        {
         "opt": "B",
         "zh": "移項時漏了變號，令某項的正負號與原式相反。",
         "en": "Forgot to flip the sign when transposing across equals.",
         "nudge": {
          "zh": "檢查移項過等號後，正號與負號有沒有改變方向。",
          "en": "Check the signs of transposed terms carefully."
         }
        },
        {
         "opt": "C",
         "zh": "算成 $9-\\frac{3}{4}=\\frac{33}{4}$，把 $-\\frac{3}{4}$ 移過等號時沒有變加號！",
         "en": "Kept $-\\frac{3}{4}$ instead of flipping it to $+\\frac{3}{4}$.",
         "nudge": {
          "zh": "將 $-\\frac{3}{4}$ 搬去右邊與 $9$ 合併時，正負號應變作 $+\\frac{3}{4}$！",
          "en": "Moving $-\\frac{3}{4}$ across makes it $+\\frac{3}{4}$, so $9+\\frac{3}{4}=\\frac{39}{4}$."
         }
        }
       ],
       "tip": {
        "zh": "展開做法 $4x-3=36-4y\\Rightarrow 4y=-4x+39\\Rightarrow y=-x+\\frac{39}{4}$ 同樣迅速！",
        "en": "Expanding $4x-3=36-4y\\Rightarrow 4y=-4x+39$ also avoids fraction arithmetic until the last step."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $x=0\\Rightarrow -3=36-4y\\Rightarrow y=\\frac{39}{4}$，吻合 D。",
         "en": "Put $x=0$: $-3=36-4y\\Rightarrow y=\\frac{39}{4}$ (option D)."
        }
       ]
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m06",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-05",
      "source": "卷二選擇題 [HKDSE 2022 P2 Q5]",
      "stem": {
       "zh": "若 $\\frac{5}{x} + \\frac{3}{y} = 1$，則 $x =$",
       "en": "If $\\frac{5}{x} + \\frac{3}{y} = 1$, then $x =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{5y}{y-3}$",
       "B": "$\\frac{5y}{3-y}$",
       "C": "$\\frac{3y}{y-5}$",
       "D": "$\\frac{3y}{5-y}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先將 $\\frac{3}{y}$ 移右邊並通分",
          "en": "Step 1 · Isolate $\\frac{5}{x}$ and combine fractions"
         },
         "math": "\\frac{5}{x}=1-\\frac{3}{y}=\\frac{y-3}{y}",
         "zh": "把 $\\frac{3}{y}$ 移去右邊得 $1-\\frac{3}{y}$，通分成單一分數 $\\frac{y-3}{y}$。",
         "en": "Subtract $\\frac{3}{y}$ and combine over denominator $y$: $\\frac{5}{x}=\\frac{y-3}{y}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 交叉相乘得出 $x$",
          "en": "Step 2 · Cross-multiply to solve for $x$"
         },
         "math": "\\hlg{x=\\frac{5y}{y-3}}",
         "zh": "交叉相乘得 $x(y-3)=5y$，因此 $x=\\frac{5y}{y-3}$（選項 A）。",
         "en": "Cross-multiply to get $x(y-3)=5y$, so $x=\\frac{5y}{y-3}$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "分母 $y-3$ 寫反成 $3-y$，符號剛好倒反。",
         "en": "Reversed $y-3$ to $3-y$.",
         "nudge": {
          "zh": "$1-\\frac{3}{y}=\\frac{y-3}{y}$，分子分母倒轉時分母維持 $y-3$！",
          "en": "$1-\\frac{3}{y}=\\frac{y-3}{y}$, so the denominator of $x$ stays $y-3$."
         }
        },
        {
         "opt": "C",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        }
       ],
       "tip": {
        "zh": "兩步絕招：先通分變單一分式，再直接兩邊倒數或交叉相乘。",
        "en": "Combine the right side into a single fraction before taking reciprocals."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $y=6\\Rightarrow \\frac{5}{x}+\\frac{1}{2}=1\\Rightarrow x=10$；A 得 $\\frac{30}{3}=10$。",
         "en": "Test $y=6\\Rightarrow x=10$: option A gives $\\frac{30}{3}=10$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m07",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-06",
      "source": "卷二選擇題 [HKDSE 2022 P2 Q5]",
      "stem": {
       "zh": "若 $\\frac{5}{b} = 7 - \\frac{4}{a}$，則 $a =$",
       "en": "If $\\frac{5}{b} = 7 - \\frac{4}{a}$, then $a =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{5b}{7b-4}$",
       "B": "$\\frac{5b}{4-7b}$",
       "C": "$\\frac{4b}{7b-5}$",
       "D": "$\\frac{4b}{5-7b}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先將 $-\\frac{4}{a}$ 移左邊變正並通分",
          "en": "Step 1 · Isolate $\\frac{4}{a}$ and combine over $b$"
         },
         "math": "\\frac{4}{a}=7-\\frac{5}{b}=\\frac{7b-5}{b}",
         "zh": "把 $-\\frac{4}{a}$ 移左、$\\frac{5}{b}$ 移右，再把 $7-\\frac{5}{b}$ 通分成 $\\frac{7b-5}{b}$。",
         "en": "Move $-\\frac{4}{a}$ left and $\\frac{5}{b}$ right, then combine into $\\frac{7b-5}{b}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 交叉相乘求出 $a$",
          "en": "Step 2 · Cross-multiply to find $a$"
         },
         "math": "\\hlg{a=\\frac{4b}{7b-5}}",
         "zh": "交叉相乘得 $a(7b-5)=4b$，所以 $a=\\frac{4b}{7b-5}$（選項 C）。",
         "en": "Cross-multiply to get $a=\\frac{4b}{7b-5}$ (option C)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "B",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "分母 $7b-5$ 的正負號寫反成 $5-7b$。",
         "en": "Reversed $7b-5$ into $5-7b$.",
         "nudge": {
          "zh": "記住原本是 $7-\\frac{5}{b}=\\frac{7b-5}{b}$，$7b$ 是正數、$5$ 是負數。",
          "en": "Check $7-\\frac{5}{b}=\\frac{7b-5}{b}$: $7b$ is positive."
         }
        }
       ],
       "tip": {
        "zh": "亦可以直接全式同乘 $ab$ 得 $5a=7ab-4b\\Rightarrow a(7b-5)=4b$。",
        "en": "Multiplying all terms by $ab$ gives $5a=7ab-4b\\Rightarrow a(7b-5)=4b$."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $b=1\\Rightarrow 5=7-\\frac{4}{a}\\Rightarrow a=2$；C 得 $\\frac{4}{7-5}=2$。",
         "en": "Test $b=1\\Rightarrow a=2$: option C gives $\\frac{4}{2}=2$."
        }
       ]
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-m08",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-07",
      "source": "卷二選擇題 [HKDSE 2016 P2 Q2]",
      "stem": {
       "zh": "若 $\\frac{a}{x} + \\frac{b}{y} = 5$，則 $x =$",
       "en": "If $\\frac{a}{x} + \\frac{b}{y} = 5$, then $x =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{ay}{b-5y}$",
       "B": "$\\frac{ay}{5y-b}$",
       "C": "$\\frac{by}{a-5y}$",
       "D": "$\\frac{by}{5y-a}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先移走 $\\frac{b}{y}$ 並通分",
          "en": "Step 1 · Move $\\frac{b}{y}$ right and combine"
         },
         "math": "\\frac{a}{x}=5-\\frac{b}{y}=\\frac{5y-b}{y}",
         "zh": "把 $\\frac{b}{y}$ 移去右邊得 $5-\\frac{b}{y}$，通分成單一分式 $\\frac{5y-b}{y}$。",
         "en": "Subtract $\\frac{b}{y}$ and combine into $\\frac{5y-b}{y}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 交叉相乘求出 $x$",
          "en": "Step 2 · Solve for $x$"
         },
         "math": "\\hlg{x=\\frac{ay}{5y-b}}",
         "zh": "交叉相乘得 $x(5y-b)=ay$，即 $x=\\frac{ay}{5y-b}$（選項 B）。",
         "en": "Cross-multiply to get $x=\\frac{ay}{5y-b}$ (option B)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "把 $5y-b$ 寫反成 $b-5y$。",
         "en": "Reversed $5y-b$ into $b-5y$.",
         "nudge": {
          "zh": "本來是 $5$ 減去 $\\frac{b}{y}$，所以是 $5y$ 減 $b$！",
          "en": "It is $5-\\frac{b}{y}=\\frac{5y-b}{y}$, not $b-5y$."
         }
        },
        {
         "opt": "C",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        }
       ],
       "tip": {
        "zh": "看到這類三四個字母的式子，先對齊分子分母位置（原本 $\\frac{a}{x}$，結果分子必含 $ay$）。",
        "en": "Since $a$ was on top of $x$, the numerator of $x$ must be $ay$."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $a=1,b=2,y=1\\Rightarrow x=\\frac{1}{3}$；只有 B 得 $\\frac{1}{5-2}=\\frac{1}{3}$。",
         "en": "Test $a=1,b=2,y=1\\Rightarrow x=\\frac{1}{3}$ (option B)."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m09",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-08",
      "source": "卷二選擇題 [HKDSE 2016 P2 Q2]",
      "stem": {
       "zh": "若 $\\frac{2a}{x} - \\frac{b}{y} = 7$，則 $x =$",
       "en": "If $\\frac{2a}{x} - \\frac{b}{y} = 7$, then $x =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{by}{7y-a}$",
       "B": "$\\frac{by}{7y+a}$",
       "C": "$\\frac{2ay}{7y-b}$",
       "D": "$\\frac{2ay}{7y+b}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先移走 $-\\frac{b}{y}$ 變加並通分",
          "en": "Step 1 · Move $-\\frac{b}{y}$ across as plus and combine"
         },
         "math": "\\frac{2a}{x}=7+\\frac{b}{y}=\\frac{7y+b}{y}",
         "zh": "將 $-\\frac{b}{y}$ 移右邊變成 $+\\frac{b}{y}$，通分成 $\\frac{7y+b}{y}$。",
         "en": "Add $\\frac{b}{y}$ to the right side and combine into $\\frac{7y+b}{y}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 交叉相乘求出 $x$",
          "en": "Step 2 · Solve for $x$"
         },
         "math": "\\hlg{x=\\frac{2ay}{7y+b}}",
         "zh": "交叉相乘得 $x=\\frac{2ay}{7y+b}$（選項 D）。",
         "en": "Cross-multiply to get $x=\\frac{2ay}{7y+b}$ (option D)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "B",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "C",
         "zh": "移項 $-\\frac{b}{y}$ 時忘了變加號，寫成了 $7y-b$。",
         "en": "Kept $-b$ instead of changing $-\\frac{b}{y}$ to $+\\frac{b}{y}$.",
         "nudge": {
          "zh": "原本是減 $\\frac{b}{y}$，搬過去等號對面要變成加還是減？",
          "en": "Check the sign of $\\frac{b}{y}$ after moving across the equals sign."
         }
        }
       ],
       "tip": {
        "zh": "原本 $\\frac{2a}{x}$ 分子有係數 $2$，答案分子一定保留 $2ay$，直接排除 A 與 B！",
        "en": "Since $\\frac{2a}{x}$ has $2a$ on top, the answer's numerator must keep $2ay$, ruling out A and B."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $a=1,b=1,y=1\\Rightarrow \\frac{2}{x}-1=7\\Rightarrow x=\\frac{1}{4}$；D 得 $\\frac{2}{8}=\\frac{1}{4}$。",
         "en": "Test $a=b=y=1\\Rightarrow x=\\frac{1}{4}$ (option D)."
        }
       ]
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m10",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-09",
      "source": "卷二選擇題 [HKDSE 2019 P2 Q5]",
      "stem": {
       "zh": "若 $m = 3 - \\frac{1}{1 + n}$，則 $n =$",
       "en": "If $m = 3 - \\frac{1}{1 + n}$, then $n =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{2-m}{m-3}$",
       "B": "$\\frac{m-2}{m-3}$",
       "C": "$\\frac{m+2}{m-3}$",
       "D": "$\\frac{-m-4}{m-3}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2",
        "ws03-c4"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先獨立分數並對調 $(1+n)$",
          "en": "Step 1 · Isolate the fraction and invert"
         },
         "math": "\\frac{1}{1+n}=3-m \\Rightarrow 1+n=\\frac{1}{3-m}",
         "zh": "將負分數移左邊、$m$ 移右邊得 $\\frac{1}{1+n}=3-m$，取倒數得 $1+n=\\frac{1}{3-m}$。",
         "en": "Isolate $\\frac{1}{1+n}=3-m$, then take reciprocals to get $1+n=\\frac{1}{3-m}$."
        },
        {
         "title": {
          "zh": "第 2 步 · 減 1 並上下同乘 $-1$ 配對選項",
          "en": "Step 2 · Subtract 1 and match the denominator $m-3$"
         },
         "math": "n=\\frac{1}{3-m}-1=\\frac{1-(3-m)}{3-m}=\\frac{m-2}{3-m}=\\hlg{\\frac{2-m}{m-3}}",
         "zh": "通分減 $1$ 得 $\\frac{m-2}{3-m}$；留意全部選項分母都是 $m-3$，把分子分母同乘 $-1$ 得 $\\frac{2-m}{m-3}$（選項 A）！",
         "en": "Subtracting $1$ gives $\\frac{m-2}{3-m}$; multiply top and bottom by $-1$ to match denominator $m-3$: $\\frac{2-m}{m-3}$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "最後將分母 $3-m$ 改成 $m-3$ 時，忘了把分子 $m-2$ 也同時乘以 $-1$！",
         "en": "Changed denominator $3-m$ to $m-3$ without flipping the numerator's sign.",
         "nudge": {
          "zh": "分母 $3-m$ 變成 $m-3$（乘了 $-1$），分子 $m-2$ 也要一起乘 $-1$ 才等值！",
          "en": "Multiplying top and bottom by $-1$ flips $\\frac{m-2}{3-m}$ into $\\frac{2-m}{m-3}$!"
         }
        },
        {
         "opt": "C",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        }
       ],
       "tip": {
        "zh": "配對 MC 分母小絕招：如果分母把 $3-m$ 寫成 $m-3$，分子所有正負號一定要全部反轉！",
        "en": "When flipping a denominator from $3-m$ to $m-3$, flip every sign in the numerator as well."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $n=1\\Rightarrow m=\\frac{5}{2}$；代入 A 得 $\\frac{2-2.5}{2.5-3}=\\frac{-0.5}{-0.5}=1$。",
         "en": "Test $n=1\\Rightarrow m=\\frac{5}{2}$: option A gives $1=n$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-m11",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-10",
      "source": "卷二選擇題 [HKDSE 2019 P2 Q5]",
      "stem": {
       "zh": "若 $x = 7 + \\frac{4}{y - 3}$，則 $y =$",
       "en": "If $x = 7 + \\frac{4}{y - 3}$, then $y =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{3x-17}{x-7}$",
       "B": "$\\frac{3x-25}{x-7}$",
       "C": "$\\frac{3x-17}{x+7}$",
       "D": "$\\frac{3x-25}{x+7}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先減 7 並把 $(y-3)$ 移到左邊",
          "en": "Step 1 · Subtract 7 and swap $(y-3)$"
         },
         "math": "x-7=\\frac{4}{y-3} \\Rightarrow y-3=\\frac{4}{x-7}",
         "zh": "把 $7$ 移左邊得 $x-7=\\frac{4}{y-3}$，再對調 $(x-7)$ 與 $(y-3)$。",
         "en": "Move $7$ left, then swap $(x-7)$ and $(y-3)$."
        },
        {
         "title": {
          "zh": "第 2 步 · 加上 3 並通分合併",
          "en": "Step 2 · Add 3 over common denominator $x-7$"
         },
         "math": "y=\\frac{4+3(x-7)}{x-7}=\\hlg{\\frac{3x-17}{x-7}}",
         "zh": "把 $+3$ 通分成 $\\frac{3(x-7)}{x-7}$ 相加，分子 $=4+3x-21=3x-17$（選項 A）。",
         "en": "Add $3=\\frac{3(x-7)}{x-7}$: numerator $4+3x-21=3x-17$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "展開 $4+3(x-7)$ 時把 $+4$ 與 $-21$ 算成了 $-25$。",
         "en": "Computed $4-21$ as $-25$ instead of $-17$.",
         "nudge": {
          "zh": "小心加減號：$4-21$ 等於多少？",
          "en": "Check $4+3(-7)=4-21=-17$."
         }
        },
        {
         "opt": "C",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        }
       ],
       "tip": {
        "zh": "分數旁是正號（$7+\\dots$）不用搬去左邊變號，直接減 $7$ 再對調即可。",
        "en": "Subtract $7$ directly to isolate the fraction, then swap and add $3$."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $y=5\\Rightarrow x=9$；代入 A 得 $\\frac{27-17}{9-7}=5$。",
         "en": "Test $y=5\\Rightarrow x=9$: option A gives $5=y$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m12",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-11",
      "source": "卷二選擇題 [HKDSE 2019 P2 Q5]",
      "stem": {
       "zh": "若 $p = \\frac{5}{q + 2} - 1$，則 $q =$",
       "en": "If $p = \\frac{5}{q + 2} - 1$, then $q =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{7-2p}{p-1}$",
       "B": "$\\frac{3-2p}{p-1}$",
       "C": "$\\frac{7-2p}{p+1}$",
       "D": "$\\frac{3-2p}{p+1}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先加 1 並對調 $(q+2)$ 與 $(p+1)$",
          "en": "Step 1 · Add 1 and swap $(q+2)$ with $(p+1)$"
         },
         "math": "p+1=\\frac{5}{q+2} \\Rightarrow q+2=\\frac{5}{p+1}",
         "zh": "把 $-1$ 移左邊變 $+1$ 得 $p+1=\\frac{5}{q+2}$，再對調位置得 $q+2=\\frac{5}{p+1}$。",
         "en": "Add $1$ to get $p+1=\\frac{5}{q+2}$, then swap $(p+1)$ and $(q+2)$."
        },
        {
         "title": {
          "zh": "第 2 步 · 減 2 並通分合併",
          "en": "Step 2 · Subtract 2 over $p+1$"
         },
         "math": "q=\\frac{5-2(p+1)}{p+1}=\\hlg{\\frac{3-2p}{p+1}}",
         "zh": "把 $2$ 通分成 $\\frac{2(p+1)}{p+1}$ 相減，分子 $=5-2p-2=3-2p$（選項 D）。",
         "en": "Subtract $2=\\frac{2(p+1)}{p+1}$: numerator $5-2p-2=3-2p$ (option D)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "B",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "C",
         "zh": "展開 $5-2(p+1)$ 時忘了把 $-2$ 乘以 $+1$，變成 $5+2=7$。",
         "en": "Wrote $5+2=7$ instead of $5-2=3$ in $5-2(p+1)$.",
         "nudge": {
          "zh": "展開 $-2(p+1)$ 是 $-2p-2$，所以 $5-2=3$！",
          "en": "Expand $-2(p+1)=-2p-2$, giving $5-2=3$."
         }
        }
       ],
       "tip": {
        "zh": "遇到 $-2(p+1)$ 先寫成 $5-2p-2$ 再計算常數，就不易錯成加 $2$。",
        "en": "Write out $5-2p-2$ explicitly so you do not accidentally add $2$."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $q=3\\Rightarrow p=0$；代入 D 得 $\\frac{3}{1}=3$。",
         "en": "Test $q=3\\Rightarrow p=0$: option D gives $3=q$."
        }
       ]
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m13",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-12",
      "source": "卷二選擇題 [HKDSE 2020 P2 Q2]",
      "stem": {
       "zh": "若 $x(x + y) = 3(y - x)$，則 $y =$",
       "en": "If $x(x + y) = 3(y - x)$, then $y =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{x^{2}+x}{3+x}$",
       "B": "$\\frac{x^{2}-3x}{3+x}$",
       "C": "$\\frac{x^{2}+3x}{3-x}$",
       "D": "$\\frac{x^{2}-x}{3-x}$"
      },
      "solution": {
       "concepts": [
        "ws03-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 展開兩邊括號並把含 $y$ 項聚在同一邊",
          "en": "Step 1 · Expand both sides and collect $y$-terms"
         },
         "math": "x^{2}+xy=3y-3x\n\\Rightarrow x^{2}+3x=3y-xy",
         "zh": "兩邊展開得 $x^{2}+xy=3y-3x$；把 $xy$ 移右邊、$-3x$ 移左邊得 $x^{2}+3x=3y-xy$。",
         "en": "Expand to $x^{2}+xy=3y-3x$ and group $y$-terms on the right."
        },
        {
         "title": {
          "zh": "第 2 步 · 抽出 $y$ 並除以 $(3-x)$",
          "en": "Step 2 · Factor out $y$ and divide by $(3-x)$"
         },
         "math": "x^{2}+3x=y(3-x) \\Rightarrow \\hlg{y=\\frac{x^{2}+3x}{3-x}}",
         "zh": "抽出公因式 $y$ 再除以 $(3-x)$，得選項 C。",
         "en": "Factor out $y$ and divide by $(3-x)$ (option C)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "B",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        }
       ],
       "tip": {
        "zh": "先展開兩邊括號，再把含目標 $y$ 的項移到係數為正的那一邊。",
        "en": "Expand both sides first, then collect $y$-terms."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $x=1\\Rightarrow 1+y=3y-3\\Rightarrow y=2$；選項 C 得 $\\frac{1+3}{3-1}=2$。",
         "en": "Test $x=1\\Rightarrow y=2$: option C gives $2$."
        }
       ]
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-m14",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-13",
      "source": "卷二選擇題 [HKDSE 2020 P2 Q2]",
      "stem": {
       "zh": "若 $a(b - a) = -2(a + b)$，則 $b =$",
       "en": "If $a(b - a) = -2(a + b)$, then $b =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{a^{2}+2a}{a-1}$",
       "B": "$\\frac{a^{2}-2a}{a+1}$",
       "C": "$\\frac{a^{2}+2a}{a-2}$",
       "D": "$\\frac{a^{2}-2a}{a+2}$"
      },
      "solution": {
       "concepts": [
        "ws03-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 展開兩邊括號（小心 $-2(a+b)$）",
          "en": "Step 1 · Expand both sides carefully"
         },
         "math": "ab-a^{2}=-2a-2b\n\\Rightarrow ab+2b=a^{2}-2a",
         "zh": "展開得 $ab-a^{2}=-2a-2b$；把 $-2b$ 移左邊變 $+2b$、$-a^{2}$ 移右邊變 $+a^{2}$。",
         "en": "Expand to $ab-a^{2}=-2a-2b$, then group $b$-terms on the left."
        },
        {
         "title": {
          "zh": "第 2 步 · 抽出 $b$ 並除以 $(a+2)$",
          "en": "Step 2 · Factor out $b$ and divide by $(a+2)$"
         },
         "math": "b(a+2)=a^{2}-2a \\Rightarrow \\hlg{b=\\frac{a^{2}-2a}{a+2}}",
         "zh": "抽出公因式 $b$ 再除以 $(a+2)$，得選項 D。",
         "en": "Factor out $b$ and divide by $(a+2)$ (option D)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "B",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "C",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        }
       ],
       "tip": {
        "zh": "展開 $-2(a+b)=-2a-2b$ 兩項都要帶負號。",
        "en": "Distribute $-2$ across both $a$ and $b$: $-2a-2b$."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $a=2\\Rightarrow 2(b-2)=-2(2+b)\\Rightarrow 4b=0\\Rightarrow b=0$；選項 D 得 $0$。",
         "en": "Test $a=2\\Rightarrow b=0$: option D gives $0$."
        }
       ]
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m15",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-14",
      "source": "卷二選擇題 [HKDSE 2021 P2 Q2]",
      "stem": {
       "zh": "若 $m(m - a) = a(2 - m)$，則 $a =$",
       "en": "If $m(m - a) = a(2 - m)$, then $a =$"
      },
      "review": null,
      "options": {
       "A": "$m$",
       "B": "$\\frac{m^{2}}{2}$",
       "C": "$\\frac{m^{2}+m}{3}$",
       "D": "$\\frac{m^{2}+m}{m+2}$"
      },
      "solution": {
       "concepts": [
        "ws03-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 展開兩邊並留意兩側的 $-am$ 抵消！",
          "en": "Step 1 · Expand both sides and cancel $-am$"
         },
         "math": "m^{2}\\xc{-am}=2a\\xc{-am}\n\\Rightarrow m^{2}=2a",
         "zh": "展開後左右兩邊居然一模一樣有個 $-am$！移過去一正一負剛好完全抵消，只剩 $m^{2}=2a$。",
         "en": "After expanding, $-am$ appears on both sides and cancels cleanly, leaving $m^{2}=2a$!"
        },
        {
         "title": {
          "zh": "第 2 步 · 兩邊除以 2",
          "en": "Step 2 · Divide by 2"
         },
         "math": "\\hlg{a=\\frac{m^{2}}{2}}",
         "zh": "直接除以 $2$ 得 $a=\\frac{m^{2}}{2}$（選項 B）。",
         "en": "Divide by $2$ to get $a=\\frac{m^{2}}{2}$ (option B)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "C",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        }
       ],
       "tip": {
        "zh": "移項時先看清左右兩邊是不是剛好有完全相同的項，有就可以直接抵消。",
        "en": "Spot identical $-am$ terms on opposite sides to cancel them immediately."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $m=2\\Rightarrow 2(2-a)=0\\Rightarrow a=2$；若選了 A ($a=m$) 試代 $m=3$ 會錯，唯有 B 得 $\\frac{9}{2}$。",
         "en": "Test $m=3$: $3(3-a)=a(-1)\\Rightarrow 9=2a\\Rightarrow a=\\frac{9}{2}$ (option B)."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m16",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-15",
      "source": "卷二選擇題 [HKDSE 2021 P2 Q2]",
      "stem": {
       "zh": "若 $x(y + 1) = y(y - x)$，則 $x =$",
       "en": "If $x(y + 1) = y(y - x)$, then $x =$"
      },
      "review": null,
      "options": {
       "A": "$y-1$",
       "B": "$\\frac{2y}{2y+1}$",
       "C": "$\\frac{y^{2}}{2y+1}$",
       "D": "$\\frac{y^{2}-1}{2y}$"
      },
      "solution": {
       "concepts": [
        "ws03-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 展開括號並把 $-xy$ 移到左邊",
          "en": "Step 1 · Expand and move $-xy$ left"
         },
         "math": "xy+x=y^{2}-xy\n\\Rightarrow 2xy+x=y^{2}",
         "zh": "兩邊分別有 $+xy$ 與 $-xy$（異號不會抵消！），移左邊相加變成 $2xy+x=y^{2}$。",
         "en": "Opposite signs $+xy$ and $-xy$ add up to $2xy$ when moved to the left."
        },
        {
         "title": {
          "zh": "第 2 步 · 抽出 $x$ 並除以 $(2y+1)$",
          "en": "Step 2 · Factor out $x$ and divide"
         },
         "math": "x(2y+1)=y^{2} \\Rightarrow \\hlg{x=\\frac{y^{2}}{2y+1}}",
         "zh": "抽出公因式 $x$ 得 $x(2y+1)=y^{2}$，再除以 $(2y+1)$（選項 C）。",
         "en": "Factor out $x$ to get $x(2y+1)=y^{2}$, so $x=\\frac{y^{2}}{2y+1}$ (option C)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "B",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        }
       ],
       "tip": {
        "zh": "兩邊「$+xy$ 與 $-xy$」異號會疊加變成 $2xy$，千萬不要以為會抵消！",
        "en": "Watch opposite signs: $+xy$ on the left and $-xy$ on the right combine to $2xy$, not $0$."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $y=1\\Rightarrow 2x=1-x\\Rightarrow x=\\frac{1}{3}$；C 得 $\\frac{1}{3}$。",
         "en": "Test $y=1\\Rightarrow x=\\frac{1}{3}$ (option C)."
        }
       ]
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-m17",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-16",
      "source": "卷二選擇題 [HKDSE 2013 P2 Q2]",
      "stem": {
       "zh": "若 $\\frac{x + 1}{a} = \\frac{x - 1}{b}$，則 $x =$",
       "en": "If $\\frac{x + 1}{a} = \\frac{x - 1}{b}$, then $x =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{a+b}{a-b}$",
       "B": "$\\frac{a+b}{b-a}$",
       "C": "$\\frac{a-b}{a+b}$",
       "D": "$\\frac{b-a}{a+b}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2",
        "ws03-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 交叉相乘並展開",
          "en": "Step 1 · Cross-multiply and expand"
         },
         "math": "b(x+1)=a(x-1)\n\\Rightarrow bx+b=ax-a",
         "zh": "交叉相乘得 $bx+b=ax-a$。",
         "en": "Cross-multiply and expand to $bx+b=ax-a$."
        },
        {
         "title": {
          "zh": "第 2 步 · 把 $x$ 聚去右邊、常數聚左邊並抽公因式",
          "en": "Step 2 · Collect $x$ and factorise"
         },
         "math": "a+b=ax-bx=x(a-b)\n\\Rightarrow \\hlg{x=\\frac{a+b}{a-b}}",
         "zh": "移項得 $a+b=x(a-b)$，除以 $(a-b)$ 得選項 A。",
         "en": "Group to get $a+b=x(a-b)$, then divide by $(a-b)$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "分母 $a-b$ 寫反成 $b-a$。",
         "en": "Swapped $a-b$ into $b-a$.",
         "nudge": {
          "zh": "檢查是 $ax-bx$ 還是 $bx-ax$ 才會配對分子 $+a+b$。",
          "en": "Match $a+b=x(a-b)$ so denominator is $a-b$."
         }
        },
        {
         "opt": "C",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        }
       ],
       "tip": {
        "zh": "兩邊各有一個整分式，立刻交叉相乘拆括號。",
        "en": "Cross-multiply immediately when one fraction equals another."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $a=2,b=1\\Rightarrow x+1=2(x-1)\\Rightarrow x=3$；A 得 $\\frac{3}{1}=3$。",
         "en": "Test $a=2,b=1\\Rightarrow x=3$: A gives $3$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m18",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-17",
      "source": "卷二選擇題 [HKDSE 2013 P2 Q2]",
      "stem": {
       "zh": "若 $\\frac{1 + s}{p} = \\frac{1 - s}{q}$，則 $s =$",
       "en": "If $\\frac{1 + s}{p} = \\frac{1 - s}{q}$, then $s =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{p+q}{p-q}$",
       "B": "$\\frac{p+q}{q-p}$",
       "C": "$\\frac{p-q}{p+q}$",
       "D": "$\\frac{q-p}{p+q}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2",
        "ws03-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 交叉相乘並展開",
          "en": "Step 1 · Cross-multiply and expand"
         },
         "math": "q(1+s)=p(1-s)\n\\Rightarrow q+qs=p-ps",
         "zh": "交叉相乘展開得 $q+qs=p-ps$。",
         "en": "Cross-multiply and expand to $q+qs=p-ps$."
        },
        {
         "title": {
          "zh": "第 2 步 · 將含 $s$ 項聚左邊並抽公因式",
          "en": "Step 2 · Collect $s$-terms and factorise"
         },
         "math": "ps+qs=p-q \\Rightarrow s(p+q)=p-q\n\\Rightarrow \\hlg{s=\\frac{p-q}{p+q}}",
         "zh": "移項得 $s(p+q)=p-q$，除以 $(p+q)$ 得選項 C。",
         "en": "Group to get $s(p+q)=p-q$, so $s=\\frac{p-q}{p+q}$ (option C)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "B",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "分子的減法次序寫反成 $q-p$。",
         "en": "Reversed $p-q$ into $q-p$.",
         "nudge": {
          "zh": "把 $q$ 移去右邊是 $p-q$ 還是 $q-p$？",
          "en": "Moving $+q$ to the right with $+p$ gives $p-q$."
         }
        }
       ],
       "tip": {
        "zh": "注意題目跟上一題很像，但 $+s$ 與 $-s$ 在兩邊分子上，所以展開後係數相加得 $p+q$。",
        "en": "Because $+s$ and $-s$ appear on opposite sides, moving them together adds to $(p+q)s$."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $p=3,q=1\\Rightarrow 1+s=3(1-s)\\Rightarrow s=\\frac{1}{2}$；C 得 $\\frac{2}{4}=\\frac{1}{2}$。",
         "en": "Test $p=3,q=1\\Rightarrow s=\\frac{1}{2}$: C gives $\\frac{1}{2}$."
        }
       ]
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m19",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-18",
      "source": "卷二選擇題 [HKDSE 2018 P2 Q2]",
      "stem": {
       "zh": "若 $\\frac{\\alpha}{1 + x} = \\frac{\\beta}{x}$，則 $x =$",
       "en": "If $\\frac{\\alpha}{1 + x} = \\frac{\\beta}{x}$, then $x =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{\\alpha}{\\alpha+\\beta}$",
       "B": "$\\frac{\\alpha}{\\alpha-\\beta}$",
       "C": "$\\frac{\\beta}{\\alpha+\\beta}$",
       "D": "$\\frac{\\beta}{\\alpha-\\beta}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2",
        "ws03-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 交叉相乘並展開",
          "en": "Step 1 · Cross-multiply and expand"
         },
         "math": "\\alpha x=\\beta(1+x)=\\beta+\\beta x",
         "zh": "交叉相乘得 $\\alpha x=\\beta+\\beta x$。",
         "en": "Cross-multiply to $\\alpha x=\\beta+\\beta x$."
        },
        {
         "title": {
          "zh": "第 2 步 · 聚 $x$ 抽公因式",
          "en": "Step 2 · Collect $x$ and factorise"
         },
         "math": "x(\\alpha-\\beta)=\\beta \\Rightarrow \\hlg{x=\\frac{\\beta}{\\alpha-\\beta}}",
         "zh": "把 $\\beta x$ 移左邊抽出 $x$ 得 $x(\\alpha-\\beta)=\\beta$，除以 $(\\alpha-\\beta)$ 得選項 D。",
         "en": "Group to get $x(\\alpha-\\beta)=\\beta$, so $x=\\frac{\\beta}{\\alpha-\\beta}$ (option D)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "B",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "C",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        }
       ],
       "tip": {
        "zh": "希臘字母 $\\alpha, \\beta$ 一樣照普通常數般搬項即可，不用害怕！",
        "en": "Treat Greek letters $\\alpha, \\beta$ just like ordinary letters $a, b$."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $\\alpha=2,\\beta=1\\Rightarrow \\frac{2}{1+x}=\\frac{1}{x}\\Rightarrow x=1$；D 得 $\\frac{1}{2-1}=1$。",
         "en": "Test $\\alpha=2,\\beta=1\\Rightarrow x=1$: option D gives $1$."
        }
       ]
      },
      "answer": "D",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-m20",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-19",
      "source": "卷二選擇題 [HKDSE 2018 P2 Q2]",
      "stem": {
       "zh": "若 $\\frac{\\alpha}{x} = \\frac{\\beta}{x - 1}$，則 $x =$",
       "en": "If $\\frac{\\alpha}{x} = \\frac{\\beta}{x - 1}$, then $x =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{\\alpha}{\\alpha+\\beta}$",
       "B": "$\\frac{\\alpha}{\\alpha-\\beta}$",
       "C": "$\\frac{\\beta}{\\alpha+\\beta}$",
       "D": "$\\frac{\\beta}{\\alpha-\\beta}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2",
        "ws03-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 交叉相乘並展開",
          "en": "Step 1 · Cross-multiply and expand"
         },
         "math": "\\alpha(x-1)=\\beta x \\Rightarrow \\alpha x-\\alpha=\\beta x",
         "zh": "交叉相乘得 $\\alpha x-\\alpha=\\beta x$。",
         "en": "Cross-multiply to $\\alpha x-\\alpha=\\beta x$."
        },
        {
         "title": {
          "zh": "第 2 步 · 聚 $x$ 抽公因式",
          "en": "Step 2 · Collect $x$ and factorise"
         },
         "math": "x(\\alpha-\\beta)=\\alpha \\Rightarrow \\hlg{x=\\frac{\\alpha}{\\alpha-\\beta}}",
         "zh": "移項得 $x(\\alpha-\\beta)=\\alpha$，除以 $(\\alpha-\\beta)$ 得選項 B。",
         "en": "Group to get $x(\\alpha-\\beta)=\\alpha$, so $x=\\frac{\\alpha}{\\alpha-\\beta}$ (option B)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "C",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        }
       ],
       "tip": {
        "zh": "跟 Q19 比較，這題的 $-1$ 跟隨著 $\\alpha$ 相乘，所以分子留下 $\\alpha$！",
        "en": "Compare with Q19: here $-1$ sits with $\\alpha$, leaving $\\alpha$ in the numerator."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $\\alpha=2,\\beta=1\\Rightarrow \\frac{2}{x}=\\frac{1}{x-1}\\Rightarrow x=2$；B 得 $\\frac{2}{2-1}=2$。",
         "en": "Test $\\alpha=2,\\beta=1\\Rightarrow x=2$: option B gives $2$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m21",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 3,
      "code": "LV3-01",
      "source": "卷二選擇題 [HKDSE 2023 P2 Q1]",
      "stem": {
       "zh": "若 $\\frac{x + 5y}{9x + 4y} = \\frac{1}{y + 4}$，則 $x =$",
       "en": "If $\\frac{x + 5y}{9x + 4y} = \\frac{1}{y + 4}$, then $x =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{5y^{2}+16y}{5-y}$",
       "B": "$\\frac{5y^{2}+16y}{5+y}$",
       "C": "$\\frac{5-y}{5y^{2}+16y}$",
       "D": "$\\frac{5+y}{5y^{2}+16y}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2",
        "ws03-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 交叉相乘並逐項展開",
          "en": "Step 1 · Cross-multiply and expand"
         },
         "math": "(x+5y)(y+4)=9x+4y\n\\Rightarrow xy+5y^{2}+4x+20y=9x+4y",
         "zh": "兩邊交叉相乘並小心展開四項：$xy+5y^{2}+4x+20y=9x+4y$。",
         "en": "Cross-multiply and expand all four terms on the left."
        },
        {
         "title": {
          "zh": "第 2 步 · 將含 $x$ 項聚去右邊並抽 $x$",
          "en": "Step 2 · Group $x$-terms on the right and factorise"
         },
         "math": "5y^{2}+16y=5x-xy=x(5-y)\n\\Rightarrow \\hlg{x=\\frac{5y^{2}+16y}{5-y}}",
         "zh": "化簡得 $5y^{2}+16y=5x-xy=x(5-y)$，除以 $(5-y)$ 得選項 A。",
         "en": "Simplify to $5y^{2}+16y=x(5-y)$, then divide by $(5-y)$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "C",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        }
       ],
       "tip": {
        "zh": "展開兩括號相乘最安全的方法是逐項連線相乘，確定有 $4$ 項才合併。",
        "en": "Double-check all 4 terms when expanding $(x+5y)(y+4)$ before grouping $x$."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $y=1\\Rightarrow \\frac{x+5}{9x+4}=\\frac{1}{5}\\Rightarrow 5x+25=9x+4\\Rightarrow x=\\frac{21}{4}$；A 得 $\\frac{21}{4}$。",
         "en": "Test $y=1\\Rightarrow x=\\frac{21}{4}$: option A matches."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m22",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 3,
      "code": "LV3-02",
      "source": "卷二選擇題 [HKDSE 2023 P2 Q1]",
      "stem": {
       "zh": "若 $\\frac{c - 7d}{2c + 3d} = \\frac{3}{d - 5}$，則 $c =$",
       "en": "If $\\frac{c - 7d}{2c + 3d} = \\frac{3}{d - 5}$, then $c =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{7d^{2}-26d}{d+11}$",
       "B": "$\\frac{7d^{2}-26d}{d-11}$",
       "C": "$\\frac{d+11}{7d^{2}-26d}$",
       "D": "$\\frac{d-11}{7d^{2}-26d}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2",
        "ws03-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 交叉相乘並展開",
          "en": "Step 1 · Cross-multiply and expand"
         },
         "math": "(c-7d)(d-5)=3(2c+3d)\n\\Rightarrow cd-7d^{2}-5c+35d=6c+9d",
         "zh": "交叉相乘並展開得 $cd-7d^{2}-5c+35d=6c+9d$。",
         "en": "Cross-multiply and expand both sides."
        },
        {
         "title": {
          "zh": "第 2 步 · 將含 $c$ 項聚左邊並抽 $c$",
          "en": "Step 2 · Collect $c$-terms and factorise"
         },
         "math": "cd-11c=7d^{2}-26d \\Rightarrow c(d-11)=7d^{2}-26d\n\\Rightarrow \\hlg{c=\\frac{7d^{2}-26d}{d-11}}",
         "zh": "合併 $-5c-6c=-11c$ 並抽 $c$ 得 $c(d-11)=7d^{2}-26d$，除以 $(d-11)$ 得選項 B。",
         "en": "Combine $c$-terms to $c(d-11)=7d^{2}-26d$, so $c=\\frac{7d^{2}-26d}{d-11}$ (option B)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "C",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        }
       ],
       "tip": {
        "zh": "小心負負得正：$(-7d)(-5)=+35d$。",
        "en": "Watch $(-7d)(-5)=+35d$ during expansion."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $d=1\\Rightarrow \\frac{c-7}{2c+3}=-\\frac{3}{4}\\Rightarrow c=\\frac{19}{10}$；B 得 $\\frac{-19}{-10}=\\frac{19}{10}$。",
         "en": "Test $d=1\\Rightarrow c=\\frac{19}{10}$: option B matches."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-m23",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 3,
      "code": "LV3-03",
      "source": "卷二選擇題 [HKDSE 2023 P2 Q1]",
      "stem": {
       "zh": "若 $\\frac{7p - 4q}{3p - 5q} = \\frac{2}{q - 4}$，則 $p =$",
       "en": "If $\\frac{7p - 4q}{3p - 5q} = \\frac{2}{q - 4}$, then $p =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{7q-34}{4q^{2}-26q}$",
       "B": "$\\frac{7q+34}{4q^{2}-26q}$",
       "C": "$\\frac{4q^{2}-26q}{7q-34}$",
       "D": "$\\frac{4q^{2}-26q}{7q+34}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2",
        "ws03-c3"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 交叉相乘並展開",
          "en": "Step 1 · Cross-multiply and expand"
         },
         "math": "(7p-4q)(q-4)=2(3p-5q)\n\\Rightarrow 7pq-4q^{2}-28p+16q=6p-10q",
         "zh": "展開兩邊括號得 $7pq-4q^{2}-28p+16q=6p-10q$。",
         "en": "Cross-multiply and expand both sides."
        },
        {
         "title": {
          "zh": "第 2 步 · 聚 $p$ 抽公因式並除以 $(7q-34)$",
          "en": "Step 2 · Collect $p$-terms and divide"
         },
         "math": "7pq-34p=4q^{2}-26q \\Rightarrow p(7q-34)=4q^{2}-26q\n\\Rightarrow \\hlg{p=\\frac{4q^{2}-26q}{7q-34}}",
         "zh": "合併 $-28p-6p=-34p$ 並移走無 $p$ 項，除括號得選項 C。",
         "en": "Group to get $p(7q-34)=4q^{2}-26q$, so $p=\\frac{4q^{2}-26q}{7q-34}$ (option C)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "把分子與分母倒轉了。",
         "en": "Inverted the numerator and denominator.",
         "nudge": {
          "zh": "記得 $p(7q-34)$ 裡的括號要除過去做分母！",
          "en": "Divide by $(7q-34)$, putting it in the denominator."
         }
        },
        {
         "opt": "B",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        }
       ],
       "tip": {
        "zh": "這題含 $pq$ 與 $q^{2}$，一定把無 $p$ 的 $4q^{2}-26q$ 留作分子、$(7q-34)$ 作分母。",
        "en": "Identify the $p$-free expression $4q^{2}-26q$ as numerator and $(7q-34)$ as denominator."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $q=2\\Rightarrow \\frac{7p-8}{3p-10}=-1\\Rightarrow p=\\frac{9}{5}$；C 得 $\\frac{16-52}{14-34}=\\frac{-36}{-20}=\\frac{9}{5}$。",
         "en": "Test $q=2\\Rightarrow p=\\frac{9}{5}$: option C matches."
        }
       ]
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m24",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-20",
      "source": "卷二選擇題 [HKDSE 2017 P2 Q3]",
      "stem": {
       "zh": "若 $\\frac{p + 7q}{4p} = 3 + \\frac{q}{p}$，則 $p =$",
       "en": "If $\\frac{p + 7q}{4p} = 3 + \\frac{q}{p}$, then $p =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{3q}{11}$",
       "B": "$\\frac{11q}{3}$",
       "C": "$\\frac{13q}{11}$",
       "D": "$\\frac{11q}{13}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 全式同乘 $4p$ 清去分母",
          "en": "Step 1 · Multiply every term by $4p$"
         },
         "math": "p+7q=12p+4q",
         "zh": "整條方程每一項都乘 $4p$，右邊得 $12p+4q$。",
         "en": "Multiply every term by $4p$ to get $p+7q=12p+4q$."
        },
        {
         "title": {
          "zh": "第 2 步 · 移項合併再除以 11",
          "en": "Step 2 · Collect like terms and divide by 11"
         },
         "math": "3q=11p \\Rightarrow \\hlg{p=\\frac{3q}{11}}",
         "zh": "整理得 $3q=11p$，除以 $11$ 得選項 A。",
         "en": "Simplify to $3q=11p$, then divide by $11$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "把分子與分母寫反了。",
         "en": "Inverted $\\frac{3q}{11}$ into $\\frac{11q}{3}$.",
         "nudge": {
          "zh": "$11p=3q$ 要除以 $11$ 才會剩下單獨一個 $p$。",
          "en": "Divide $11p=3q$ by $11$ to isolate $p$."
         }
        },
        {
         "opt": "C",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        }
       ],
       "tip": {
        "zh": "記得常數 $3$ 也要乘上 $4p$ 變成 $12p$！",
        "en": "Remember to multiply $3$ by $4p$ to get $12p$."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $q=11\\Rightarrow p=3$，左式 $\\frac{80}{12}=\\frac{20}{3}$、右式 $3+\\frac{11}{3}=\\frac{20}{3}$。",
         "en": "Test $q=11\\Rightarrow p=3$: both sides equal $\\frac{20}{3}$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m25",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-21",
      "source": "卷二選擇題 [HKDSE 2017 P2 Q3]",
      "stem": {
       "zh": "若 $\\frac{x - 2y}{5x} = 3 - \\frac{y}{x}$，則 $x =$",
       "en": "If $\\frac{x - 2y}{5x} = 3 - \\frac{y}{x}$, then $x =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{3y}{14}$",
       "B": "$\\frac{14y}{3}$",
       "C": "$\\frac{7y}{16}$",
       "D": "$\\frac{16y}{7}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 全式同乘 $5x$ 去分母",
          "en": "Step 1 · Multiply every term by $5x$"
         },
         "math": "x-2y=15x-5y",
         "zh": "整條方程同乘 $5x$，右邊得 $15x-5y$。",
         "en": "Multiply every term by $5x$ to get $x-2y=15x-5y$."
        },
        {
         "title": {
          "zh": "第 2 步 · 移項合併再除以 14",
          "en": "Step 2 · Collect like terms and divide by 14"
         },
         "math": "3y=14x \\Rightarrow \\hlg{x=\\frac{3y}{14}}",
         "zh": "整理得 $3y=14x$，除以 $14$ 得選項 A。",
         "en": "Collect $3y=14x$, so $x=\\frac{3y}{14}$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "由 $3y=14x$ 解 $x$ 時把分子分母倒轉了。",
         "en": "Inverted the fraction when dividing $3y=14x$.",
         "nudge": {
          "zh": "檢查最後一步 $14x=3y$：是 $3\\div 14$ 還是 $14\\div 3$？",
          "en": "Divide $3y$ by $14$ to isolate $x$."
         }
        },
        {
         "opt": "C",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        }
       ],
       "tip": {
        "zh": "看到這題先同乘最小公倍式 $5x$ 就整條扁平無分數。",
        "en": "Multiply by the common denominator $5x$ first."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $y=14\\Rightarrow x=3$，左式 $\\frac{-25}{15}=-\\frac{5}{3}$、右式 $3-\\frac{14}{3}=-\\frac{5}{3}$。",
         "en": "Test $y=14\\Rightarrow x=3$: both sides equal $-\\frac{5}{3}$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-m26",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-22",
      "source": "卷二選擇題 [HKDSE 2017 P2 Q3]",
      "stem": {
       "zh": "若 $\\frac{3a - 5b}{2a} = \\frac{b}{a} - 5$，則 $a =$",
       "en": "If $\\frac{3a - 5b}{2a} = \\frac{b}{a} - 5$, then $a =$"
      },
      "review": null,
      "options": {
       "A": "$\\frac{3b}{7}$",
       "B": "$\\frac{7b}{3}$",
       "C": "$\\frac{7b}{13}$",
       "D": "$\\frac{13b}{7}$"
      },
      "solution": {
       "concepts": [
        "ws03-c2"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 全式同乘 $2a$ 去分母",
          "en": "Step 1 · Multiply every term by $2a$"
         },
         "math": "3a-5b=2b-10a",
         "zh": "整條方程同乘 $2a$，右邊得 $2b-10a$。",
         "en": "Multiply every term by $2a$ to get $3a-5b=2b-10a$."
        },
        {
         "title": {
          "zh": "第 2 步 · 合併同類項再除以 13",
          "en": "Step 2 · Collect like terms and divide by 13"
         },
         "math": "13a=7b \\Rightarrow \\hlg{a=\\frac{7b}{13}}",
         "zh": "把 $-10a$ 移左邊變 $+10a$ 得 $13a=7b$，除以 $13$ 得選項 C。",
         "en": "Rearrange to $13a=7b$ and divide by $13$ (option C)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "B",
         "zh": "清分母或合併分子時符號處理有誤，或忘記給整組括號乘上係數。",
         "en": "Denominator or sign error when combining fractions.",
         "nudge": {
          "zh": "把通分或交叉相乘那一步的括號與正負號重新檢查一次。",
          "en": "Re-check brackets and signs when clearing denominators."
         }
        },
        {
         "opt": "D",
         "zh": "由 $13a=7b$ 求 $a$ 時把分子分母倒反了。",
         "en": "Inverted $\\frac{7b}{13}$ into $\\frac{13b}{7}$.",
         "nudge": {
          "zh": "看清楚是 $13a=7b$，把 $13$ 除過去做分母！",
          "en": "Divide $7b$ by $13$ to get $a$."
         }
        }
       ],
       "tip": {
        "zh": "移項時 $-10a$ 移去左邊變成 $+10a$，所以 $3a+10a=13a$。",
        "en": "Check $3a-(-10a)=13a$ after transposing $-10a$."
       },
       "alt": [
        {
         "name": {
          "zh": "數值代入驗算（MCQ 絕招）",
          "en": "Substitution check"
         },
         "zh": "代 $b=13\\Rightarrow a=7$，左式 $\\frac{21-65}{14}=-\\frac{22}{7}$、右式 $\\frac{13}{7}-5=-\\frac{22}{7}$。",
         "en": "Test $b=13\\Rightarrow a=7$: both sides equal $-\\frac{22}{7}$."
        }
       ]
      },
      "answer": "C",
      "verify": "checked"
     }
    ]
   ]
  },
  {
   "id": "ws03-2",
   "title": {
    "zh": "恆等式、待定係數與連比",
    "en": "Identities, constants & ratios"
   },
   "cards": [
    {
     "id": "ws03-c5",
     "topic": "ws03",
     "title": {
      "zh": "恆等號 ≡：左右兩式完全相同",
      "en": "The identity sign ≡: identical expressions for all x"
     },
     "goal": {
      "zh": "分清普通方程（=）與恆等式（≡），知道兩邊化簡後每一項係數都要完全相同。",
      "en": "Distinguish an equation (=) from an identity (≡): both sides match term by term after expanding."
     },
     "body": {
      "zh": "普通方程如 $2x+1=5$ 只有某個 $x$（$x=2$）才成立；但恆等式寫上三橫 $\\equiv$，代表不論 $x$ 代入甚麼數值，左式與右式永遠相等！\n把左式與右式徹底展開並合併同類項後，兩邊的 $x^2$ 項、$x$ 項和常數項會一格對一格完全相等：{{math:0}}",
      "en": "An equation ($=$) only holds for specific values of $x$, whereas an identity ($\\equiv$) is true for every value of $x$.\nAfter expanding both sides and collecting like terms, the $x^2$-term, $x$-term and constant term on the left match those on the right one for one:{{math:0}}"
     },
     "math": [
      "3x+2(x-4)\\equiv Ax+B\n\\Rightarrow \\hl{5}x\\hlw{-8}\\equiv \\hl{A}x+\\hlw{B}\n\\Rightarrow \\hlg{A=5,\\quad B=-8}"
     ],
     "align": {
      "caption": {
       "zh": "同類項對齊：左式展開後逐欄對應右式",
       "en": "Column alignment: match each power of $x$ on both sides"
      },
      "rows": [
       {
        "tag": "L.H.S.",
        "cols": [
         "0x^2",
         "+5x",
         "-8",
         "\\equiv"
        ]
       },
       {
        "op": "≡",
        "tag": "R.H.S.",
        "cols": [
         "0x^2",
         "+Ax",
         "+B",
         ""
        ]
       }
      ],
      "result": {
       "tag": "",
       "cols": [
        "",
        "\\hlg{A=5}",
        "\\hlg{B=-8}",
        ""
       ]
      }
     },
     "warn": {
      "zh": "恆等式題目裡「where $A$ and $B$ are constants」表示 $A,B$ 是要求解的常數，$x$ 才是對所有數值都成立的變數。",
      "en": "In “where $A$ and $B$ are constants”, $A$ and $B$ are fixed unknowns to find, while the identity must hold for all values of $x$."
     },
     "recall": {
      "prompt": {
       "zh": "若 $5x-8 \\equiv Ax+B$，則 $(A, B)$ 是多少？",
       "en": "If $5x-8 \\equiv Ax+B$, what are $(A, B)$?"
      },
      "options": [
       {
        "math": "A=5,\\ B=8"
       },
       {
        "math": "A=5,\\ B=-8"
       },
       {
        "math": "A=-8,\\ B=5"
       }
      ],
      "answer": 1,
      "explanation": {
       "zh": "$x$ 的係數相等得 $A=5$；常數項要連負號一起看，得 $B=-8$。",
       "en": "Match the $x$-coefficient $A=5$ and keep the minus sign for the constant term $B=-8$."
      }
     },
     "vocab": [
      {
       "en": "identity",
       "zh": "恆等式"
      },
      {
       "en": "constant term",
       "zh": "常數項"
      }
     ]
    },
    {
     "id": "ws03-c6",
     "topic": "ws03",
     "title": {
      "zh": "求常數方法一：展開後比較係數",
      "en": "Method 1: Expand and compare coefficients"
     },
     "goal": {
      "zh": "用「只乘對應項」加快展開速度，並連同正負號準確配對 $x^2$、$x$ 與常數項。",
      "en": "Spot the needed terms quickly—especially the $x^2$-term and constant—without losing minus signs."
     },
     "body": {
      "zh": "要找 $a$ 與 $b$ 時，有時不用整條慢慢乘開：觀察「哪兩項相乘才會出現 $x^2$」、「哪兩項相乘才是常數項」，兩眼就看出答案：{{math:0}}\n遇上 $(x+p)(x-8)+16$ 或 $-(x+4)^2$ 等較長式子，先小心寫齊括號展開再合併同類項，就絕不會漏乘或寫錯符號：{{math:1}}",
      "en": "When finding two constants, you often do not need every term—spot which products form the $x^2$-term and the constant term directly:{{math:0}}\nFor longer expressions like $(x+p)(x-8)+16$ or $-(x+4)^2$, expand carefully inside brackets first before matching each coefficient:{{math:1}}"
     },
     "math": [
      "(\\hl{a}x\\hlw{-2})(\\hl{3}x+\\hlw{b})\\equiv \\hl{9}x^2+6x\\hlw{-8}\n\\Rightarrow \\hl{3a=9},\\quad \\hlw{-2b=-8}\n\\Rightarrow \\hlg{a=3,\\ b=4}",
      "-(x+4)^2=-(x^2+8x+16)\n=\\hlw{-}x^2\\hlw{-}8x\\hlw{-}16"
     ],
     "translate": {
      "caption": {
       "zh": "三類必對的係數位置（記得帶正負號）",
       "en": "Three slots to equate (keep every minus sign)"
      },
      "rows": [
       {
        "clue": {
         "en": "Coefficient of $x^2$",
         "zh": "$x^2$ 項係數（頭 × 頭）"
        },
        "math": "\\text{L.H.S. } x^2\\text{-coeff.} = \\text{R.H.S. } x^2\\text{-coeff.}"
       },
       {
        "clue": {
         "en": "Coefficient of $x$",
         "zh": "$x$ 項係數（外＋內兩對積）"
        },
        "math": "\\text{L.H.S. } x\\text{-coeff.} = \\text{R.H.S. } x\\text{-coeff.}"
       },
       {
        "clue": {
         "en": "Constant term (no $x$)",
         "zh": "常數項（尾 × 尾 + 常數）"
        },
        "math": "\\text{L.H.S. const.} = \\text{R.H.S. const.}"
       }
      ]
     },
     "warn": {
      "zh": "千萬別忘記 $(x+3)^2=x^2+6x+9$ 有中間項 $6x$！常有同學錯寫成 $x^2+9$。",
      "en": "Never drop the middle term of $(x+3)^2=x^2+6x+9$; it is NOT $x^2+9$."
     },
     "recall": {
      "prompt": {
       "zh": "已知 $x^2+px+q \\equiv (x+3)(x-9)$，不全部展開，常數項 $q$ 應等於多少？",
       "en": "In $x^2+px+q \\equiv (x+3)(x-9)$, what is the constant term $q$?"
      },
      "options": [
       {
        "math": "-6"
       },
       {
        "math": "27"
       },
       {
        "math": "-27"
       }
      ],
      "answer": 2,
      "explanation": {
       "zh": "右式常數項由 $(+3)\\times(-9)=-27$ 得來，所以 $q=-27$。",
       "en": "The constant term on the right is $(+3)\\times(-9)=-27$, so $q=-27$."
      }
     },
     "vocab": [
      {
       "en": "coefficient",
       "zh": "係數"
      },
      {
       "en": "like terms",
       "zh": "同類項"
      }
     ]
    },
    {
     "id": "ws03-c7",
     "topic": "ws03",
     "title": {
      "zh": "求常數方法二：聰明代值法（零化括號）",
      "en": "Method 2: Smart substitution (make a bracket zero)"
     },
     "goal": {
      "zh": "故意挑選令某個含未知數括號變成 $0$ 的 $x$ 值，一秒消走不需要的常數！",
      "en": "Pick an $x$-value that turns an unwanted bracket to $0$, eliminating the other unknown in one line."
     },
     "body": {
      "zh": "如果條式裡面有像 $(x+h)(x+7)$ 這種「一個未知數 $h$ 配一個已知括號 $(x+7)$」的積，不用展開！直接代入令 $(x+7)=0$ 的數值 $x=-7$，整塊 $(x+h)$ 都會被 $0$ 乘走：{{math:0}}\n若有兩個未知數都要求，通常「先代 $x=0$」令所有 $x(\\dots)$ 歸零求出第一個，再代入另一個令括號歸零的值求出第二個：{{math:1}}",
      "en": "When an unwanted unknown sits inside a factor multiplied by a known bracket like $(x+7)$, skip expanding! Substitute $x=-7$ to turn $(x+7)$ to $0$ and wipe out that whole term:{{math:0}}\nWhen two unknowns appear, plugging in $x=0$ first often kills terms with $x$, then a second zero-bracket value finishes the job:{{math:1}}"
     },
     "math": [
      "(x+h)(x+7)\\equiv (x+5)^2+k\n\\text{Put }x=\\hlw{-7}:\n(-7+h)\\xc{(-7+7)}=(-7+5)^2+k\n0=4+k \\Rightarrow \\hlg{k=-4}",
      "(x+3)(x+c)+5\\equiv x(x+d)+4c(x+1)\n\\text{Put }x=\\hlw{0}:\\ 3c+5=4c \\Rightarrow c=5\n\\text{Put }x=\\hl{-3}:\\ 5=9-3d-40 \\Rightarrow \\hlg{d=-12}"
     ],
     "warn": {
      "zh": "想求 $k$ 時一定要消去含有另一個字母 $h$ 的括號；如果錯代入 $x=-h$（自己本身都是未知數），還是多了一個變數不能直接得出數字。",
      "en": "Pick a known number that zeroes out the factor carrying the unwanted constant—substituting $x=-5$ here would keep $(x+h)$ alive with $h$ still unknown."
     },
     "recall": {
      "prompt": {
       "zh": "在 $(x+h)(x+9)\\equiv (x+6)^2+k$ 中，想直接一秒求出 $k$，應代入哪個 $x$ 值？",
       "en": "In $(x+h)(x+9)\\equiv (x+6)^2+k$, which $x$-value immediately isolates $k$?"
      },
      "options": [
       {
        "math": "x=-6"
       },
       {
        "math": "x=-9"
       },
       {
        "math": "x=0"
       }
      ],
      "answer": 1,
      "explanation": {
       "zh": "代入 $x=-9$ 會令 $(x+9)=0$，把未知的 $h$ 整塊乘走：$0=(-9+6)^2+k \\Rightarrow k=-9$。",
       "en": "Putting $x=-9$ makes $(x+9)=0$, wiping out $(x+h)$ so $0=9+k \\Rightarrow k=-9$."
      }
     },
     "vocab": [
      {
       "en": "substitution",
       "zh": "代入法"
      },
      {
       "en": "vanish",
       "zh": "化為零（消失）"
      }
     ]
    },
    {
     "id": "ws03-c8",
     "topic": "ws03",
     "title": {
      "zh": "由恆等式求比例 a : b 與 a : b : c",
      "en": "Finding ratios a : b and a : b : c from identities"
     },
     "goal": {
      "zh": "利用代值消去第三常數 $c$，或用同一個字母表達各常數再化成整數比。",
      "en": "Kill the third constant $c$ or express $b, c$ in terms of $a$, then clear fractions to get integer ratios."
     },
     "body": {
      "zh": "見到三個常數 $a,b,c$ 的恆等式（DSE 卷二常考），如果只要 $a:b$，最快捷是代入令 $c$ 旁邊的括號變 $0$ 的 $x$ 值：{{math:0}}\n如果要連比 $a:b:c$，把所有 $b,c$ 都用同一個字母（例如 $a$）表示出來，再約去公因式 $a$ 並乘以最小公倍數去分母：{{math:1}}",
      "en": "For identities with three constants $a,b,c$: if you only need $a:b$, substitute the $x$-value that zeroes out $c$'s bracket:{{math:0}}\nIf you need $a:b:c$, express $b$ and $c$ in terms of the same letter (say $a$), cancel $a$, and multiply by the common denominator:{{math:1}}"
     },
     "math": [
      "a(x+9)+b(2x+9)\\equiv c(x+8)\n\\text{Put }x=\\hlw{-8}:\\ a-7b=\\xc{0}\n\\Rightarrow \\frac{a}{b}=\\frac{7}{1} \\Rightarrow \\hlg{a:b=7:1}",
      "4a=3b,\\ a=3c\n\\Rightarrow b=\\frac{4}{3}a,\\ c=\\frac{1}{3}a\n\\Rightarrow a:b:c=1:\\frac{4}{3}:\\frac{1}{3}=\\hlg{3:4:1}"
     ],
     "warn": {
      "zh": "由 $2a=3b$ 轉成比例時切記不能直接抄作 $2:3$！先寫成分數 $\\frac{a}{b}=\\frac{3}{2}$，才會一眼看對是 $a:b=3:2$（可以用 $a=3, b=2$ 代回 $2(3)=3(2)$ 驗算）。",
      "en": "Never read $2a=3b$ as $a:b=2:3$! Rearrange to $\\frac{a}{b}=\\frac{3}{2}$, so $a:b=3:2$ (quick check: $2(3)=3(2)$)."
     },
     "recall": {
      "prompt": {
       "zh": "已知 $a, b$ 非零且 $4a=3b$，那麼 $a:b$ 是多少？",
       "en": "If $a, b$ are non-zero and $4a=3b$, what is $a:b$?"
      },
      "options": [
       {
        "math": "4:3"
       },
       {
        "math": "3:4"
       },
       {
        "math": "1:12"
       }
      ],
      "answer": 1,
      "explanation": {
       "zh": "兩邊同除以 $4b$ 得 $\\frac{a}{b}=\\frac{3}{4}$，因此 $a:b=3:4$。",
       "en": "Divide both sides by $4b$ to get $\\frac{a}{b}=\\frac{3}{4}$, so $a:b=3:4$."
      }
     },
     "vocab": [
      {
       "en": "ratio",
       "zh": "比／比例"
      },
      {
       "en": "non-zero constant",
       "zh": "非零常數"
      }
     ]
    }
   ],
   "long": [
    {
     "id": "eph-ws03-key2a",
     "type": "long",
     "kind": "short",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E15",
     "source": "概念重點 · 基礎示範",
     "stem": {
      "zh": "求恆等式 $3x+2(x-4)\\equiv Ax+B$ 中的常數 $A$ 及 $B$。",
      "en": "Find the constants $A$ and $B$ in the identity $3x+2(x-4)\\equiv Ax+B$."
     },
     "review": null,
     "marks": 0,
     "solution": {
      "concepts": [
       "ws03-c5",
       "ws03-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 展開左邊並合併同類項",
         "en": "Step 1 · Expand L.H.S. and collect like terms"
        },
        "math": "\\text{L.H.S.}=3x+2x-8=\\hl{5}x\\hlw{-8}",
        "zh": "先把左邊括號展開得 $3x+2x-8$，合併同類項變成 $5x-8$。",
        "en": "Expand the left side to $3x+2x-8$ and simplify to $5x-8$."
       },
       {
        "title": {
         "zh": "第 2 步 · 逐欄比較 $x$ 項係數與常數項",
         "en": "Step 2 · Compare $x$-coefficients and constants"
        },
        "math": "\\hl{5}x\\hlw{-8}\\equiv \\hl{A}x+\\hlw{B}\n\\Rightarrow \\hlg{A=5,\\quad B=-8}",
        "zh": "對齊左右兩邊的 $x$ 項與常數項：立刻得 $A=5$、$B=-8$（緊記連同負號！）。",
        "en": "Match the $x$-term and constant term on both sides: $A=5$ and $B=-8$.",
        "align": {
         "caption": {
          "zh": "恆等式同類項直式對齊",
          "en": "Vertical like-term alignment"
         },
         "rows": [
          {
           "tag": "L.H.S.",
           "cols": [
            "5x",
            "-8",
            "\\equiv"
           ]
          },
          {
           "op": "≡",
           "tag": "R.H.S.",
           "cols": [
            "Ax",
            "+B",
            ""
           ]
          }
         ],
         "result": {
          "tag": "",
          "cols": [
           "\\hlg{A=5}",
           "\\hlg{B=-8}",
           ""
          ]
         }
        }
       }
      ],
      "traps": [
       {
        "label": "遺漏常數項負號",
        "labelEn": "Dropping the minus sign on B",
        "zh": "常數項是 $-8$ 而不是 $8$，因為右式寫的是 $+B$。",
        "en": "Since the right side has $+B$, matching $-8$ gives $B=-8$, not $8$."
       }
      ],
      "tip": {
       "zh": "比較係數前先將兩邊化簡成「$\\square x^2 + \\square x + \\square$」，符號就不會看錯。",
       "en": "Always simplify both sides into standard polynomial order before matching coefficients."
      },
      "alt": [
       {
        "name": {
         "zh": "代入特殊值驗算",
         "en": "Check by substitution"
        },
        "zh": "也可代值：代 $x=0$ 得 $B=-8$；再代 $x=1$ 得 $3(1)+2(-3)=A-8\\Rightarrow A=5$。",
        "en": "Alternatively substitute $x=0\\Rightarrow B=-8$, then $x=1\\Rightarrow -3=A-8\\Rightarrow A=5$."
       }
      ],
      "reflect": {
       "zh": "把求出的常數代回原恆等式，隨便取 $x=1$ 檢查左式是否等於右式。",
       "en": "Plug your constants back into the identity and test $x=1$ to verify L.H.S. equals R.H.S."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "A=5,\\quad B=8",
        "A=5,\\quad B=-8",
        "A=3,\\quad B=-8",
        "A=5,\\quad B=-4"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-key2b",
     "type": "long",
     "kind": "short",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E16",
     "source": "概念重點 · 基礎示範",
     "stem": {
      "zh": "求恆等式 $(ax-2)(3x+b)\\equiv 9x^{2}+6x-8$ 中的常數 $a$ 及 $b$。",
      "en": "Find the constants $a$ and $b$ in the identity $(ax-2)(3x+b)\\equiv 9x^{2}+6x-8$."
     },
     "review": null,
     "marks": 0,
     "solution": {
      "concepts": [
       "ws03-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 比較 $x^{2}$ 項係數（頭 × 頭）求 $a$",
         "en": "Step 1 · Compare $x^2$-coefficients to find $a$"
        },
        "math": "(\\hl{a})(\\hl{3})=9 \\Rightarrow \\hlg{a=3}",
        "zh": "左式只有 $(ax)(3x)=3ax^{2}$ 會產生 $x^{2}$ 項，對比右邊的 $9x^{2}$ 得 $3a=9\\Rightarrow a=3$。",
        "en": "Only $(ax)(3x)=3ax^{2}$ gives $x^{2}$; matching $9x^{2}$ gives $3a=9\\Rightarrow a=3$."
       },
       {
        "title": {
         "zh": "第 2 步 · 比較常數項（尾 × 尾）求 $b$",
         "en": "Step 2 · Compare constant terms to find $b$"
        },
        "math": "(\\hlw{-2})(\\hlw{b})=-8 \\Rightarrow \\hlg{b=4}",
        "zh": "左式只有 $(-2)(b)=-2b$ 是常數項，對比右邊的 $-8$ 得 $-2b=-8\\Rightarrow b=4$。",
        "en": "Only $(-2)(b)=-2b$ is constant; matching $-8$ gives $-2b=-8\\Rightarrow b=4$."
       }
      ],
      "traps": [
       {
        "label": "把 $-2$ 看成 $+2$",
        "labelEn": "Ignoring the minus sign in -2",
        "zh": "常數項相乘要連負號算：$(-2)(b)=-8\\Rightarrow b=4$，不是 $-4$。",
        "en": "Include the minus sign: $(-2)(b)=-8$ gives $b=4$, not $-4$."
       }
      ],
      "tip": {
       "zh": "括號乘括號求頭尾常數，直接看「頭 × 頭」和「尾 × 尾」，根本不用展開中間項！",
       "en": "Match head×head for $x^2$ and tail×tail for the constant—no need to expand the middle term."
      },
      "alt": [
       {
        "name": {
         "zh": "代入特殊值驗算",
         "en": "Check by substitution"
        },
        "zh": "驗算中間項 $x$ 的係數：$(3)(4)+(-2)(3)=12-6=6$，與右邊 $+6x$ 完全一致！",
        "en": "Check the $x$-coefficient: $3(4)+(-2)(3)=6$, matching $+6x$ on the right."
       }
      ],
      "reflect": {
       "zh": "把求出的常數代回原恆等式，隨便取 $x=1$ 檢查左式是否等於右式。",
       "en": "Plug your constants back into the identity and test $x=1$ to verify L.H.S. equals R.H.S."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "a=3,\\quad b=4",
        "a=3,\\quad b=-4",
        "a=6,\\quad b=4",
        "a=3,\\quad b=6"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-a07",
     "type": "long",
     "kind": "short",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E17",
     "source": "基礎重溫",
     "stem": {
      "zh": "求恆等式 $8(x+a)-2x\\equiv 3(bx+16)$ 中的常數 $a$ 及 $b$。",
      "en": "Find the constants $a$ and $b$ in the identity $8(x+a)-2x\\equiv 3(bx+16)$."
     },
     "review": null,
     "marks": 0,
     "solution": {
      "concepts": [
       "ws03-c5",
       "ws03-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 化簡左式與右式",
         "en": "Step 1 · Expand both sides"
        },
        "math": "\\text{L.H.S.}=6x+8a\n\\text{R.H.S.}=3bx+48",
        "zh": "先各自展開：左邊 $8x+8a-2x=6x+8a$，右邊 $3bx+48$。",
        "en": "Expand both sides: L.H.S. $=6x+8a$, R.H.S. $=3bx+48$."
       },
       {
        "title": {
         "zh": "第 2 步 · 比較 $x$ 項與常數項",
         "en": "Step 2 · Compare $x$-term and constant"
        },
        "math": "6=3b \\Rightarrow \\hlg{b=2}\n8a=48 \\Rightarrow \\hlg{a=6}",
        "zh": "比較 $x$ 係數得 $3b=6\\Rightarrow b=2$；比較常數項得 $8a=48\\Rightarrow a=6$。",
        "en": "Match $x$-coefficients ($3b=6\\Rightarrow b=2$) and constants ($8a=48\\Rightarrow a=6$)."
       }
      ],
      "traps": [
       {
        "label": "展開漏改負號",
        "labelEn": "Sign slip during expansion",
        "zh": "括號前有負號或相減時，展開後括號內每一項都要變號。",
        "en": "Apply any leading minus sign to every term inside the bracket."
       }
      ],
      "tip": {
       "zh": "恆等式求兩個常數：先找只含一個未知數的欄位（$x^{2}$、$x$ 或常數項），解出第一個再代入求第二個。",
       "en": "Start with the term ($x^2$, $x$, or constant) containing only one unknown, then substitute to find the second."
      },
      "alt": [
       {
        "name": {
         "zh": "代入特殊值驗算",
         "en": "Check by substitution"
        },
        "zh": "代 $x=0$ 得 $8a=48\\Rightarrow a=6$；代 $x=1$ 得 $6+48=3b+48\\Rightarrow b=2$。",
        "en": "Test $x=0\\Rightarrow a=6$; $x=1\\Rightarrow b=2$."
       }
      ],
      "reflect": {
       "zh": "把求出的常數代回原恆等式，隨便取 $x=1$ 檢查左式是否等於右式。",
       "en": "Plug your constants back into the identity and test $x=1$ to verify L.H.S. equals R.H.S."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "a=6,\\quad b=2",
        "a=2,\\quad b=6",
        "a=16,\\quad b=2",
        "a=6,\\quad b=3"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-a08",
     "type": "long",
     "kind": "short",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E18",
     "source": "基礎重溫",
     "stem": {
      "zh": "求恆等式 $a(x-6)+b\\equiv -3(x-9)$ 中的常數 $a$ 及 $b$。",
      "en": "Find the constants $a$ and $b$ in the identity $a(x-6)+b\\equiv -3(x-9)$."
     },
     "review": null,
     "marks": 0,
     "solution": {
      "concepts": [
       "ws03-c5",
       "ws03-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 展開左右兩邊",
         "en": "Step 1 · Expand both sides"
        },
        "math": "\\text{L.H.S.}=ax+(-6a+b)\n\\text{R.H.S.}=-3x+27",
        "zh": "展開左邊為 $ax-6a+b$，展開右邊 $-3(x-9)=-3x+27$（注意負負得正）。",
        "en": "Expand L.H.S. $=ax-6a+b$ and R.H.S. $=-3x+27$."
       },
       {
        "title": {
         "zh": "第 2 步 · 先比 $x$ 項求 $a$，再比常數項求 $b$",
         "en": "Step 2 · Find $a$ then $b$"
        },
        "math": "\\hlg{a=-3}\n-6(-3)+b=27 \\Rightarrow \\hlg{b=9}",
        "zh": "比較 $x$ 係數直接得 $a=-3$；代入常數項 $-6(-3)+b=27\\Rightarrow 18+b=27\\Rightarrow b=9$。",
        "en": "Match $x$-term: $a=-3$. Match constant: $-6(-3)+b=27\\Rightarrow b=9$."
       }
      ],
      "traps": [
       {
        "label": "展開漏改負號",
        "labelEn": "Sign slip during expansion",
        "zh": "括號前有負號或相減時，展開後括號內每一項都要變號。",
        "en": "Apply any leading minus sign to every term inside the bracket."
       }
      ],
      "tip": {
       "zh": "恆等式求兩個常數：先找只含一個未知數的欄位（$x^{2}$、$x$ 或常數項），解出第一個再代入求第二個。",
       "en": "Start with the term ($x^2$, $x$, or constant) containing only one unknown, then substitute to find the second."
      },
      "alt": [
       {
        "name": {
         "zh": "代入特殊值驗算",
         "en": "Check by substitution"
        },
        "zh": "代 $x=6$ 直接消去 $a$：$b=-3(6-9)=9$；再代 $x=0$ 得 $-6a+9=27\\Rightarrow a=-3$。",
        "en": "Put $x=6$ to cancel $a$: $b=-3(-3)=9$; then $x=0\\Rightarrow a=-3$."
       }
      ],
      "reflect": {
       "zh": "把求出的常數代回原恆等式，隨便取 $x=1$ 檢查左式是否等於右式。",
       "en": "Plug your constants back into the identity and test $x=1$ to verify L.H.S. equals R.H.S."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "a=-3,\\quad b=9",
        "a=-3,\\quad b=-9",
        "a=3,\\quad b=9",
        "a=-3,\\quad b=45"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-a09",
     "type": "long",
     "kind": "short",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E19",
     "source": "基礎重溫",
     "stem": {
      "zh": "求恆等式 $(ax-2)(3x+4)\\equiv 15x^{2}+14x+b$ 中的常數 $a$ 及 $b$。",
      "en": "Find the constants $a$ and $b$ in the identity $(ax-2)(3x+4)\\equiv 15x^{2}+14x+b$."
     },
     "review": null,
     "marks": 0,
     "solution": {
      "concepts": [
       "ws03-c5",
       "ws03-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 比較 $x^{2}$ 項係數求 $a$",
         "en": "Step 1 · Compare $x^2$-coefficients"
        },
        "math": "3a=15 \\Rightarrow \\hlg{a=5}",
        "zh": "左邊 $x^{2}$ 項是 $(ax)(3x)=3ax^{2}$，對齊右邊 $15x^{2}$ 得 $a=5$。",
        "en": "Match $x^2$-terms: $3a=15\\Rightarrow a=5$."
       },
       {
        "title": {
         "zh": "第 2 步 · 比較常數項求 $b$",
         "en": "Step 2 · Compare constant terms"
        },
        "math": "(-2)(4)=b \\Rightarrow \\hlg{b=-8}",
        "zh": "左邊常數項是 $(-2)(4)=-8$，直接得 $b=-8$。",
        "en": "Match constant terms: $(-2)(4)=b\\Rightarrow b=-8$."
       }
      ],
      "traps": [
       {
        "label": "展開漏改負號",
        "labelEn": "Sign slip during expansion",
        "zh": "括號前有負號或相減時，展開後括號內每一項都要變號。",
        "en": "Apply any leading minus sign to every term inside the bracket."
       }
      ],
      "tip": {
       "zh": "恆等式求兩個常數：先找只含一個未知數的欄位（$x^{2}$、$x$ 或常數項），解出第一個再代入求第二個。",
       "en": "Start with the term ($x^2$, $x$, or constant) containing only one unknown, then substitute to find the second."
      },
      "alt": [
       {
        "name": {
         "zh": "代入特殊值驗算",
         "en": "Check by substitution"
        },
        "zh": "驗算 $x$ 項：$(5)(4)+(-2)(3)=20-6=14$，與右式 $+14x$ 吻合。",
        "en": "Check $x$-term: $5(4)+(-2)(3)=14$, matching $+14x$."
       }
      ],
      "reflect": {
       "zh": "把求出的常數代回原恆等式，隨便取 $x=1$ 檢查左式是否等於右式。",
       "en": "Plug your constants back into the identity and test $x=1$ to verify L.H.S. equals R.H.S."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "a=5,\\quad b=8",
        "a=5,\\quad b=-8",
        "a=3,\\quad b=-8",
        "a=5,\\quad b=-6"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-a10",
     "type": "long",
     "kind": "short",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E20",
     "source": "基礎重溫",
     "stem": {
      "zh": "求恆等式 $(2x+7)(4x-a)\\equiv bx^{2}+18x-35$ 中的常數 $a$ 及 $b$。",
      "en": "Find the constants $a$ and $b$ in the identity $(2x+7)(4x-a)\\equiv bx^{2}+18x-35$."
     },
     "review": null,
     "marks": 0,
     "solution": {
      "concepts": [
       "ws03-c5",
       "ws03-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 比較 $x^{2}$ 項求 $b$",
         "en": "Step 1 · Compare $x^2$-coefficients"
        },
        "math": "(2)(4)=b \\Rightarrow \\hlg{b=8}",
        "zh": "左邊頭 × 頭是 $(2x)(4x)=8x^{2}$，直接得 $b=8$。",
        "en": "Head×head gives $8x^2$, so $b=8$."
       },
       {
        "title": {
         "zh": "第 2 步 · 比較常數項求 $a$",
         "en": "Step 2 · Compare constant terms"
        },
        "math": "7(-a)=-35 \\Rightarrow \\hlg{a=5}",
        "zh": "左邊尾 × 尾是 $7(-a)=-7a$，對齊 $-35$ 得 $a=5$。",
        "en": "Tail×tail gives $-7a=-35$, so $a=5$."
       }
      ],
      "traps": [
       {
        "label": "展開漏改負號",
        "labelEn": "Sign slip during expansion",
        "zh": "括號前有負號或相減時，展開後括號內每一項都要變號。",
        "en": "Apply any leading minus sign to every term inside the bracket."
       }
      ],
      "tip": {
       "zh": "恆等式求兩個常數：先找只含一個未知數的欄位（$x^{2}$、$x$ 或常數項），解出第一個再代入求第二個。",
       "en": "Start with the term ($x^2$, $x$, or constant) containing only one unknown, then substitute to find the second."
      },
      "alt": [
       {
        "name": {
         "zh": "代入特殊值驗算",
         "en": "Check by substitution"
        },
        "zh": "驗算 $x$ 項：$(2)(-5)+(7)(4)=-10+28=18$，與右式 $+18x$ 一致。",
        "en": "Check $x$-term: $2(-5)+7(4)=18$, matching $+18x$."
       }
      ],
      "reflect": {
       "zh": "把求出的常數代回原恆等式，隨便取 $x=1$ 檢查左式是否等於右式。",
       "en": "Plug your constants back into the identity and test $x=1$ to verify L.H.S. equals R.H.S."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "a=-5,\\quad b=8",
        "a=5,\\quad b=8",
        "a=5,\\quad b=6",
        "a=7,\\quad b=8"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-a11",
     "type": "long",
     "kind": "short",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E21",
     "source": "基礎重溫",
     "stem": {
      "zh": "求恆等式 $mx^{2}-9\\equiv (3x+2)(3x-2)+n$ 中的常數 $m$ 及 $n$。",
      "en": "Find the constants $m$ and $n$ in the identity $mx^{2}-9\\equiv (3x+2)(3x-2)+n$."
     },
     "review": null,
     "marks": 0,
     "solution": {
      "concepts": [
       "ws03-c5",
       "ws03-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 用平方差展開右邊",
         "en": "Step 1 · Expand R.H.S. by difference of squares"
        },
        "math": "\\text{R.H.S.}=9x^{2}-4+n",
        "zh": "認出 $(3x+2)(3x-2)=(3x)^{2}-2^{2}=9x^{2}-4$，所以右式 $=9x^{2}+(-4+n)$。",
        "en": "Use difference of squares: $(3x+2)(3x-2)+n=9x^{2}-4+n$."
       },
       {
        "title": {
         "zh": "第 2 步 · 比較 $x^{2}$ 項與常數項",
         "en": "Step 2 · Compare $x^2$-term and constant"
        },
        "math": "\\hlg{m=9}\n-9=-4+n \\Rightarrow \\hlg{n=-5}",
        "zh": "比較 $x^{2}$ 項得 $m=9$；比較常數項得 $-9=-4+n\\Rightarrow n=-5$。",
        "en": "Match $x^2$: $m=9$. Match constant: $-9=-4+n\\Rightarrow n=-5$."
       }
      ],
      "traps": [
       {
        "label": "展開漏改負號",
        "labelEn": "Sign slip during expansion",
        "zh": "括號前有負號或相減時，展開後括號內每一項都要變號。",
        "en": "Apply any leading minus sign to every term inside the bracket."
       }
      ],
      "tip": {
       "zh": "恆等式求兩個常數：先找只含一個未知數的欄位（$x^{2}$、$x$ 或常數項），解出第一個再代入求第二個。",
       "en": "Start with the term ($x^2$, $x$, or constant) containing only one unknown, then substitute to find the second."
      },
      "alt": [
       {
        "name": {
         "zh": "代入特殊值驗算",
         "en": "Check by substitution"
        },
        "zh": "代 $x=0$ 得 $-9=-4+n\\Rightarrow n=-5$；代 $x=1$ 得 $m-9=5-5\\Rightarrow m=9$。",
        "en": "Put $x=0\\Rightarrow n=-5$; put $x=1\\Rightarrow m=9$."
       }
      ],
      "reflect": {
       "zh": "把求出的常數代回原恆等式，隨便取 $x=1$ 檢查左式是否等於右式。",
       "en": "Plug your constants back into the identity and test $x=1$ to verify L.H.S. equals R.H.S."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "m=9,\\quad n=-5",
        "m=9,\\quad n=5",
        "m=3,\\quad n=-5",
        "m=9,\\quad n=-13"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-a12",
     "type": "long",
     "kind": "short",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 1,
     "code": "LV1-E22",
     "source": "基礎重溫",
     "stem": {
      "zh": "求恆等式 $x^{2}+mx-14\\equiv (x+4)(x-5)+n$ 中的常數 $m$ 及 $n$。",
      "en": "Find the constants $m$ and $n$ in the identity $x^{2}+mx-14\\equiv (x+4)(x-5)+n$."
     },
     "review": null,
     "marks": 0,
     "solution": {
      "concepts": [
       "ws03-c5",
       "ws03-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 展開右邊括號",
         "en": "Step 1 · Expand the right side"
        },
        "math": "\\text{R.H.S.}=x^{2}-x-20+n",
        "zh": "展開 $(x+4)(x-5)=x^{2}+4x-5x-20=x^{2}-x-20$，再加上 $n$。",
        "en": "Expand $(x+4)(x-5)+n=x^{2}-x+(-20+n)$."
       },
       {
        "title": {
         "zh": "第 2 步 · 比較 $x$ 項與常數項",
         "en": "Step 2 · Compare $x$-term and constant"
        },
        "math": "\\hlg{m=-1}\n-14=-20+n \\Rightarrow \\hlg{n=6}",
        "zh": "比較 $x$ 項得 $m=-1$；比較常數項得 $-14=-20+n\\Rightarrow n=6$。",
        "en": "Match $x$-term: $m=-1$. Match constant: $-14=-20+n\\Rightarrow n=6$."
       }
      ],
      "traps": [
       {
        "label": "展開漏改負號",
        "labelEn": "Sign slip during expansion",
        "zh": "括號前有負號或相減時，展開後括號內每一項都要變號。",
        "en": "Apply any leading minus sign to every term inside the bracket."
       }
      ],
      "tip": {
       "zh": "恆等式求兩個常數：先找只含一個未知數的欄位（$x^{2}$、$x$ 或常數項），解出第一個再代入求第二個。",
       "en": "Start with the term ($x^2$, $x$, or constant) containing only one unknown, then substitute to find the second."
      },
      "alt": [
       {
        "name": {
         "zh": "代入特殊值驗算",
         "en": "Check by substitution"
        },
        "zh": "代 $x=0$ 得 $-14=-20+n\\Rightarrow n=6$；代 $x=5$ 得 $25+5m-14=6\\Rightarrow m=-1$。",
        "en": "Put $x=0\\Rightarrow n=6$; put $x=5\\Rightarrow 11+5m=6\\Rightarrow m=-1$."
       }
      ],
      "reflect": {
       "zh": "把求出的常數代回原恆等式，隨便取 $x=1$ 檢查左式是否等於右式。",
       "en": "Plug your constants back into the identity and test $x=1$ to verify L.H.S. equals R.H.S."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "m=1,\\quad n=6",
        "m=-1,\\quad n=6",
        "m=-1,\\quad n=-6",
        "m=-9,\\quad n=6"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-a13",
     "type": "long",
     "kind": "short",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E23",
     "source": "基礎重溫",
     "stem": {
      "zh": "求恆等式 $x(x+m)\\equiv (x+3)^{2}+n$ 中的常數 $m$ 及 $n$。",
      "en": "Find the constants $m$ and $n$ in the identity $x(x+m)\\equiv (x+3)^{2}+n$."
     },
     "review": null,
     "marks": 0,
     "solution": {
      "concepts": [
       "ws03-c5",
       "ws03-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 展開左右兩邊（注意完全平方）",
         "en": "Step 1 · Expand both sides"
        },
        "math": "\\text{L.H.S.}=x^{2}+mx\n\\text{R.H.S.}=x^{2}+6x+(9+n)",
        "zh": "左式 $=x^{2}+mx$（常數項為 $0$）；右式 $(x+3)^{2}+n=x^{2}+6x+9+n$。",
        "en": "L.H.S. $=x^{2}+mx+0$; R.H.S. $=x^{2}+6x+(9+n)$."
       },
       {
        "title": {
         "zh": "第 2 步 · 比較 $x$ 項與常數項",
         "en": "Step 2 · Compare $x$-term and constant"
        },
        "math": "\\hlg{m=6}\n0=9+n \\Rightarrow \\hlg{n=-9}",
        "zh": "比較 $x$ 項得 $m=6$；比較常數項得 $0=9+n\\Rightarrow n=-9$。",
        "en": "Match $x$: $m=6$. Match constant: $0=9+n\\Rightarrow n=-9$."
       }
      ],
      "traps": [
       {
        "label": "展開漏改負號",
        "labelEn": "Sign slip during expansion",
        "zh": "括號前有負號或相減時，展開後括號內每一項都要變號。",
        "en": "Apply any leading minus sign to every term inside the bracket."
       }
      ],
      "tip": {
       "zh": "恆等式求兩個常數：先找只含一個未知數的欄位（$x^{2}$、$x$ 或常數項），解出第一個再代入求第二個。",
       "en": "Start with the term ($x^2$, $x$, or constant) containing only one unknown, then substitute to find the second."
      },
      "alt": [
       {
        "name": {
         "zh": "代入特殊值驗算",
         "en": "Check by substitution"
        },
        "zh": "代 $x=0$ 得 $0=9+n\\Rightarrow n=-9$；代 $x=-3$ 得 $9-3m=-9\\Rightarrow m=6$。",
        "en": "Put $x=0\\Rightarrow n=-9$; put $x=-3\\Rightarrow m=6$."
       }
      ],
      "reflect": {
       "zh": "把求出的常數代回原恆等式，隨便取 $x=1$ 檢查左式是否等於右式。",
       "en": "Plug your constants back into the identity and test $x=1$ to verify L.H.S. equals R.H.S."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "m=6,\\quad n=9",
        "m=3,\\quad n=-9",
        "m=6,\\quad n=-9",
        "m=6,\\quad n=-3"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws03-a14",
     "type": "long",
     "kind": "short",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E24",
     "source": "基礎重溫",
     "stem": {
      "zh": "求恆等式 $x(x+3)+m(x-6)\\equiv x^{2}+n$ 中的常數 $m$ 及 $n$。",
      "en": "Find the constants $m$ and $n$ in the identity $x(x+3)+m(x-6)\\equiv x^{2}+n$."
     },
     "review": null,
     "marks": 0,
     "solution": {
      "concepts": [
       "ws03-c5",
       "ws03-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 展開左邊並合併 $x$ 項",
         "en": "Step 1 · Expand L.H.S. and collect $x$"
        },
        "math": "\\text{L.H.S.}=x^{2}+(3+m)x-6m",
        "zh": "展開左邊得 $x^{2}+3x+mx-6m=x^{2}+(3+m)x-6m$，而右邊沒有 $x$ 項（係數為 $0$）。",
        "en": "Expand L.H.S. to $x^{2}+(3+m)x-6m$; note the $x$-coefficient on R.H.S. is $0$."
       },
       {
        "title": {
         "zh": "第 2 步 · 比較 $x$ 項求 $m$，再比常數項求 $n$",
         "en": "Step 2 · Compare $x$-term then constant"
        },
        "math": "3+m=0 \\Rightarrow \\hlg{m=-3}\nn=-6(-3) \\Rightarrow \\hlg{n=18}",
        "zh": "令 $3+m=0$ 得 $m=-3$；再比較常數項得 $n=-6m=-6(-3)=18$。",
        "en": "Set $3+m=0\\Rightarrow m=-3$, then $n=-6(-3)=18$."
       }
      ],
      "traps": [
       {
        "label": "展開漏改負號",
        "labelEn": "Sign slip during expansion",
        "zh": "括號前有負號或相減時，展開後括號內每一項都要變號。",
        "en": "Apply any leading minus sign to every term inside the bracket."
       }
      ],
      "tip": {
       "zh": "恆等式求兩個常數：先找只含一個未知數的欄位（$x^{2}$、$x$ 或常數項），解出第一個再代入求第二個。",
       "en": "Start with the term ($x^2$, $x$, or constant) containing only one unknown, then substitute to find the second."
      },
      "alt": [
       {
        "name": {
         "zh": "代入特殊值驗算",
         "en": "Check by substitution"
        },
        "zh": "代 $x=0$ 得 $-6m=n$；代 $x=6$ 消去 $m$ 得 $54=36+n\\Rightarrow n=18, m=-3$。",
        "en": "Put $x=6$ to cancel $m$: $54=36+n\\Rightarrow n=18$, then $m=-3$."
       }
      ],
      "reflect": {
       "zh": "把求出的常數代回原恆等式，隨便取 $x=1$ 檢查左式是否等於右式。",
       "en": "Plug your constants back into the identity and test $x=1$ to verify L.H.S. equals R.H.S."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "m=-3,\\quad n=18",
        "m=-3,\\quad n=-18",
        "m=3,\\quad n=-18",
        "m=3,\\quad n=18"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-a15",
     "type": "long",
     "kind": "short",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E25",
     "source": "基礎重溫",
     "stem": {
      "zh": "求恆等式 $x^{2}+p(x-5)+q\\equiv (x+2)^{2}$ 中的常數 $p$ 及 $q$。",
      "en": "Find the constants $p$ and $q$ in the identity $x^{2}+p(x-5)+q\\equiv (x+2)^{2}$."
     },
     "review": null,
     "marks": 0,
     "solution": {
      "concepts": [
       "ws03-c5",
       "ws03-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 展開左右兩邊",
         "en": "Step 1 · Expand both sides"
        },
        "math": "\\text{L.H.S.}=x^{2}+px+(-5p+q)\n\\text{R.H.S.}=x^{2}+4x+4",
        "zh": "左式 $=x^{2}+px-5p+q$；右式 $(x+2)^{2}=x^{2}+4x+4$。",
        "en": "L.H.S. $=x^{2}+px+(-5p+q)$; R.H.S. $=x^{2}+4x+4$."
       },
       {
        "title": {
         "zh": "第 2 步 · 先比 $x$ 項求 $p$，再比常數項求 $q$",
         "en": "Step 2 · Find $p$ then $q$"
        },
        "math": "\\hlg{p=4}\n-5(4)+q=4 \\Rightarrow \\hlg{q=24}",
        "zh": "比較 $x$ 係數得 $p=4$；代入常數項 $-5(4)+q=4\\Rightarrow q=24$。",
        "en": "Match $x$: $p=4$. Match constant: $-20+q=4\\Rightarrow q=24$."
       }
      ],
      "traps": [
       {
        "label": "展開漏改負號",
        "labelEn": "Sign slip during expansion",
        "zh": "括號前有負號或相減時，展開後括號內每一項都要變號。",
        "en": "Apply any leading minus sign to every term inside the bracket."
       }
      ],
      "tip": {
       "zh": "恆等式求兩個常數：先找只含一個未知數的欄位（$x^{2}$、$x$ 或常數項），解出第一個再代入求第二個。",
       "en": "Start with the term ($x^2$, $x$, or constant) containing only one unknown, then substitute to find the second."
      },
      "alt": [
       {
        "name": {
         "zh": "代入特殊值驗算",
         "en": "Check by substitution"
        },
        "zh": "代 $x=5$ 消去 $p$：$25+q=49\\Rightarrow q=24$；再代 $x=0$ 得 $-5p+24=4\\Rightarrow p=4$。",
        "en": "Put $x=5$ to kill $p$: $25+q=49\\Rightarrow q=24$; then $x=0\\Rightarrow p=4$."
       }
      ],
      "reflect": {
       "zh": "把求出的常數代回原恆等式，隨便取 $x=1$ 檢查左式是否等於右式。",
       "en": "Plug your constants back into the identity and test $x=1$ to verify L.H.S. equals R.H.S."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "p=4,\\quad q=24",
        "p=4,\\quad q=-16",
        "p=2,\\quad q=14",
        "p=4,\\quad q=16"
       ],
       "answer": "A"
      }
     ]
    },
    {
     "id": "eph-ws03-a16",
     "type": "long",
     "kind": "short",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E26",
     "source": "基礎重溫",
     "stem": {
      "zh": "求恆等式 $x(x-8)+p\\equiv x^{2}-q(2x-3)$ 中的常數 $p$ 及 $q$。",
      "en": "Find the constants $p$ and $q$ in the identity $x(x-8)+p\\equiv x^{2}-q(2x-3)$."
     },
     "review": null,
     "marks": 0,
     "solution": {
      "concepts": [
       "ws03-c5",
       "ws03-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 展開左右兩邊（小心負號）",
         "en": "Step 1 · Expand both sides carefully"
        },
        "math": "\\text{L.H.S.}=x^{2}-8x+p\n\\text{R.H.S.}=x^{2}-2qx+3q",
        "zh": "左式 $=x^{2}-8x+p$；右式 $-q(2x-3)=-2qx+3q$（負負得正！）。",
        "en": "L.H.S. $=x^{2}-8x+p$; R.H.S. $=x^{2}-2qx+3q$."
       },
       {
        "title": {
         "zh": "第 2 步 · 先比 $x$ 項求 $q$，再比常數項求 $p$",
         "en": "Step 2 · Find $q$ then $p$"
        },
        "math": "-8=-2q \\Rightarrow \\hlg{q=4}\np=3(4) \\Rightarrow \\hlg{p=12}",
        "zh": "比較 $x$ 項得 $-2q=-8\\Rightarrow q=4$；比較常數項得 $p=3q=12$。",
        "en": "Match $x$: $-2q=-8\\Rightarrow q=4$. Match constant: $p=3q=12$."
       }
      ],
      "traps": [
       {
        "label": "展開漏改負號",
        "labelEn": "Sign slip during expansion",
        "zh": "括號前有負號或相減時，展開後括號內每一項都要變號。",
        "en": "Apply any leading minus sign to every term inside the bracket."
       }
      ],
      "tip": {
       "zh": "恆等式求兩個常數：先找只含一個未知數的欄位（$x^{2}$、$x$ 或常數項），解出第一個再代入求第二個。",
       "en": "Start with the term ($x^2$, $x$, or constant) containing only one unknown, then substitute to find the second."
      },
      "alt": [
       {
        "name": {
         "zh": "代入特殊值驗算",
         "en": "Check by substitution"
        },
        "zh": "代 $x=0$ 得 $p=3q$；代 $x=1$ 得 $-7+p=1+q\\Rightarrow 2q=8\\Rightarrow q=4, p=12$。",
        "en": "Put $x=0\\Rightarrow p=3q$; put $x=1\\Rightarrow q=4, p=12$."
       }
      ],
      "reflect": {
       "zh": "把求出的常數代回原恆等式，隨便取 $x=1$ 檢查左式是否等於右式。",
       "en": "Plug your constants back into the identity and test $x=1$ to verify L.H.S. equals R.H.S."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "p=-12,\\quad q=4",
        "p=12,\\quad q=4",
        "p=12,\\quad q=-4",
        "p=-12,\\quad q=-4"
       ],
       "answer": "B"
      }
     ]
    },
    {
     "id": "eph-ws03-a17",
     "type": "long",
     "kind": "short",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E27",
     "source": "基礎重溫",
     "stem": {
      "zh": "求恆等式 $px(x+1)+x^{2}\\equiv 5x(x+2)+qx$ 中的常數 $p$ 及 $q$。",
      "en": "Find the constants $p$ and $q$ in the identity $px(x+1)+x^{2}\\equiv 5x(x+2)+qx$."
     },
     "review": null,
     "marks": 0,
     "solution": {
      "concepts": [
       "ws03-c5",
       "ws03-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 展開並合併左右兩邊同類項",
         "en": "Step 1 · Expand and collect like terms"
        },
        "math": "\\text{L.H.S.}=(p+1)x^{2}+px\n\\text{R.H.S.}=5x^{2}+(10+q)x",
        "zh": "左式 $=px^{2}+px+x^{2}=(p+1)x^{2}+px$；右式 $=5x^{2}+10x+qx=5x^{2}+(10+q)x$。",
        "en": "L.H.S. $=(p+1)x^{2}+px$; R.H.S. $=5x^{2}+(10+q)x$."
       },
       {
        "title": {
         "zh": "第 2 步 · 先比 $x^{2}$ 項求 $p$，再比 $x$ 項求 $q$",
         "en": "Step 2 · Find $p$ then $q$"
        },
        "math": "p+1=5 \\Rightarrow \\hlg{p=4}\n4=10+q \\Rightarrow \\hlg{q=-6}",
        "zh": "比較 $x^{2}$ 項得 $p+1=5\\Rightarrow p=4$；比較 $x$ 項得 $p=10+q\\Rightarrow q=-6$。",
        "en": "Match $x^2$: $p+1=5\\Rightarrow p=4$. Match $x$: $4=10+q\\Rightarrow q=-6$."
       }
      ],
      "traps": [
       {
        "label": "展開漏改負號",
        "labelEn": "Sign slip during expansion",
        "zh": "括號前有負號或相減時，展開後括號內每一項都要變號。",
        "en": "Apply any leading minus sign to every term inside the bracket."
       }
      ],
      "tip": {
       "zh": "恆等式求兩個常數：先找只含一個未知數的欄位（$x^{2}$、$x$ 或常數項），解出第一個再代入求第二個。",
       "en": "Start with the term ($x^2$, $x$, or constant) containing only one unknown, then substitute to find the second."
      },
      "alt": [
       {
        "name": {
         "zh": "代入特殊值驗算",
         "en": "Check by substitution"
        },
        "zh": "代 $x=1$ 得 $2p+1=15+q$，把 $p=4,q=-6$ 代入得 $9=9$，吻合。",
        "en": "Check $x=1$ with $p=4,q=-6$: $9=9$."
       }
      ],
      "reflect": {
       "zh": "把求出的常數代回原恆等式，隨便取 $x=1$ 檢查左式是否等於右式。",
       "en": "Plug your constants back into the identity and test $x=1$ to verify L.H.S. equals R.H.S."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "p=4,\\quad q=6",
        "p=5,\\quad q=-5",
        "p=4,\\quad q=-6",
        "p=4,\\quad q=-14"
       ],
       "answer": "C"
      }
     ]
    },
    {
     "id": "eph-ws03-a18",
     "type": "long",
     "kind": "short",
     "topic": "ws03",
     "unit": 3,
     "subtopic": "formulas-and-identities",
     "difficulty": 2,
     "code": "LV2-E28",
     "source": "基礎重溫",
     "stem": {
      "zh": "求恆等式 $4x^{2}-p(x+1)+25\\equiv 4x(x-1)-3(x-q)$ 中的常數 $p$ 及 $q$。",
      "en": "Find the constants $p$ and $q$ in the identity $4x^{2}-p(x+1)+25\\equiv 4x(x-1)-3(x-q)$."
     },
     "review": null,
     "marks": 0,
     "solution": {
      "concepts": [
       "ws03-c5",
       "ws03-c6"
      ],
      "steps": [
       {
        "title": {
         "zh": "第 1 步 · 展開左右兩邊並合併同類項",
         "en": "Step 1 · Expand and simplify both sides"
        },
        "math": "\\text{L.H.S.}=4x^{2}-px+(25-p)\n\\text{R.H.S.}=4x^{2}-7x+3q",
        "zh": "左式 $=4x^{2}-px-p+25$；右式 $=4x^{2}-4x-3x+3q=4x^{2}-7x+3q$。",
        "en": "L.H.S. $=4x^{2}-px+(25-p)$; R.H.S. $=4x^{2}-7x+3q$."
       },
       {
        "title": {
         "zh": "第 2 步 · 先比 $x$ 項求 $p$，再比常數項求 $q$",
         "en": "Step 2 · Find $p$ then $q$"
        },
        "math": "-p=-7 \\Rightarrow \\hlg{p=7}\n25-7=3q \\Rightarrow \\hlg{q=6}",
        "zh": "比較 $x$ 係數得 $-p=-7\\Rightarrow p=7$；比較常數項得 $25-7=3q\\Rightarrow 18=3q\\Rightarrow q=6$。",
        "en": "Match $x$: $p=7$. Match constant: $18=3q\\Rightarrow q=6$."
       }
      ],
      "traps": [
       {
        "label": "展開漏改負號",
        "labelEn": "Sign slip during expansion",
        "zh": "括號前有負號或相減時，展開後括號內每一項都要變號。",
        "en": "Apply any leading minus sign to every term inside the bracket."
       }
      ],
      "tip": {
       "zh": "恆等式求兩個常數：先找只含一個未知數的欄位（$x^{2}$、$x$ 或常數項），解出第一個再代入求第二個。",
       "en": "Start with the term ($x^2$, $x$, or constant) containing only one unknown, then substitute to find the second."
      },
      "alt": [
       {
        "name": {
         "zh": "代入特殊值驗算",
         "en": "Check by substitution"
        },
        "zh": "代 $x=-1$ 消去 $p$：$4+25=8+3+3q\\Rightarrow 18=3q\\Rightarrow q=6$，再比 $x$ 項得 $p=7$。",
        "en": "Put $x=-1$ to kill $p$: $29=11+3q\\Rightarrow q=6$, then $p=7$."
       }
      ],
      "reflect": {
       "zh": "把求出的常數代回原恆等式，隨便取 $x=1$ 檢查左式是否等於右式。",
       "en": "Plug your constants back into the identity and test $x=1$ to verify L.H.S. equals R.H.S."
      }
     },
     "answer": null,
     "verify": "checked",
     "checks": [
      {
       "part": "",
       "options": [
        "p=7,\\quad q=6",
        "p=-7,\\quad q=6",
        "p=7,\\quad q=-6",
        "p=7,\\quad q=10"
       ],
       "answer": "A"
      }
     ]
    }
   ],
   "pages": [
    [
     {
      "id": "eph-ws03-w05",
      "type": "mc",
      "topic": "ws03",
      "unit": 4,
      "subtopic": "formulas-and-identities",
      "difficulty": 1,
      "code": "LV1-05",
      "source": "熱身練習（自編）· 展開比較係數",
      "stem": {
       "zh": "設 $A$ 及 $B$ 為常數。若 $4x + 3(x - 2) \\equiv Ax + B$，求 $B$。",
       "en": "Let $A$ and $B$ be constants. If $4x + 3(x - 2) \\equiv Ax + B$, find $B$."
      },
      "review": null,
      "options": {
       "A": "$-6$",
       "B": "$-2$",
       "C": "$6$",
       "D": "$7$"
      },
      "solution": {
       "concepts": [
        "ws03-c5",
        "ws03-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 展開左式並合併同類項",
          "en": "Step 1 · Expand and simplify L.H.S."
         },
         "math": "\\text{L.H.S.}=4x+3x-6\n=7x\\hlw{-6}",
         "zh": "展開 $3(x-2)=3x-6$，與 $4x$ 合併後得 $7x-6$。",
         "en": "Expand $3(x-2)=3x-6$ and combine with $4x$ to get $7x-6$."
        },
        {
         "title": {
          "zh": "第 2 步 · 比較常數項（連同正負號）",
          "en": "Step 2 · Compare constant terms with signs"
         },
         "math": "7x\\hlw{-6}\\equiv Ax+\\hlw{B}\n\\Rightarrow \\hlg{B=-6}",
         "zh": "比較沒有 $x$ 的常數項，緊記帶住前面的減號，得 $B=-6$（選項 A）。",
         "en": "Match the constant terms including the minus sign: $B=-6$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "展開 $3(x-2)$ 時忘了把常數 $-2$ 乘以 $3$。",
         "en": "Forgot to multiply $-2$ by $3$ when expanding $3(x-2)$.",
         "nudge": {
          "zh": "括號前面有個 $3$ 倍，$-2$ 也要乘以 $3$ 呀！",
          "en": "Remember to multiply the $-2$ inside the bracket by $3$."
         }
        },
        {
         "opt": "C",
         "zh": "漏了 $-6$ 前面的負號，錯讀作 $+6$。",
         "en": "Dropped the minus sign in front of $-6$.",
         "nudge": {
          "zh": "常數項要連同符號一起讀：是 $+6$ 定 $-6$？",
          "en": "Include the sign when reading the constant term."
         }
        },
        {
         "opt": "D",
         "zh": "$7$ 是 $x$ 項的係數 $A$，不是常數項 $B$。",
         "en": "$7$ is the coefficient of $x$ ($A$), not the constant term $B$.",
         "nudge": {
          "zh": "題目問的是常數項 $B$（沒有乘 $x$ 的那一項）。",
          "en": "The question asks for $B$, the constant term without $x$."
         }
        }
       ],
       "tip": {
        "zh": "常數項一定要連同前面的正負號一起配對；代入 $x=0$ 亦可秒得左式 $=-6=B$。",
        "en": "Always keep the sign with the constant term; substituting $x=0$ also gives $B=-6$ immediately."
       },
       "alt": [
        {
         "name": {
          "zh": "代入 x = 0",
          "en": "Put x = 0"
         },
         "zh": "代 $x=0$ 入恆等式：$0+3(0-2)=A(0)+B\\Rightarrow B=-6$。",
         "en": "Put $x=0$: $0+3(-2)=B$, so $B=-6$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-w06",
      "type": "mc",
      "topic": "ws03",
      "unit": 4,
      "subtopic": "formulas-and-identities",
      "difficulty": 1,
      "code": "LV1-06",
      "source": "熱身練習（自編）· 二次展開比較係數",
      "stem": {
       "zh": "設 $a$ 及 $b$ 為常數。若 $(ax - 3)(2x + b) \\equiv 8x^{2} + 14x - 15$，求 $b$。",
       "en": "Let $a$ and $b$ be constants. If $(ax - 3)(2x + b) \\equiv 8x^{2} + 14x - 15$, then $b =$"
      },
      "review": null,
      "options": {
       "A": "$-5$",
       "B": "$4$",
       "C": "$5$",
       "D": "$12$"
      },
      "solution": {
       "concepts": [
        "ws03-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 只看哪兩項相乘得出常數項",
          "en": "Step 1 · Match the constant term directly"
         },
         "math": "(\\hlw{-3})(\\hlw{b})=\\hlw{-15}",
         "zh": "只有兩個不含 $x$ 的常數 $-3$ 與 $+b$ 相乘才會產生常數項。",
         "en": "Only the constant parts $(-3)$ and $b$ multiply to give the constant term $-15$."
        },
        {
         "title": {
          "zh": "第 2 步 · 求解 $b$（留意負負得正）",
          "en": "Step 2 · Solve for $b$"
         },
         "math": "\\hlg{b=5}",
         "zh": "$-3b=-15\\Rightarrow b=5$，對應選項 C（亦順手看出 $2a=8\\Rightarrow a=4$）。",
         "en": "Solving $-3b=-15$ gives $b=5$ (option C)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "忘了負數除以負數等於正數（$-15\\div(-3)=+5$）。",
         "en": "Missed that negative divided by negative is positive.",
         "nudge": {
          "zh": "$(-3)\\times b = -15$，負數乘正數才得負，所以 $b$ 應該是正定負？",
          "en": "Since $(-3)\\times b=-15$, check the sign of $b$."
         }
        },
        {
         "opt": "B",
         "zh": "$4$ 是 $a$ 的值（來自 $2a=8$），不是題目所求的 $b$。",
         "en": "$4$ is the value of $a$ (from $2a=8$), not $b$.",
         "nudge": {
          "zh": "這是由 $x^{2}$ 係數算出的 $a$，重讀題目看問 $a$ 還是 $b$。",
          "en": "$4$ is $a$; check which constant the question asks for."
         }
        },
        {
         "opt": "D",
         "zh": "誤把 $-15$ 與 $-3$ 相加而非相除。",
         "en": "Added $+3$ to $-15$ instead of dividing by $-3$.",
         "nudge": {
          "zh": "$-3$ 與 $b$ 是相乘關係，移項要相除，不是相加減。",
          "en": "$-3$ multiplies $b$, so divide $-15$ by $-3$."
         }
        }
       ],
       "tip": {
        "zh": "兩個一次括號相乘：「頭乘頭 $=$ $x^2$ 項」、「尾乘尾 $=$ 常數項」，往往兩秒直接得出答案。",
        "en": "For two linear brackets: first×first gives the $x^2$-term and last×last gives the constant."
       },
       "alt": [
        {
         "name": {
          "zh": "展開驗算",
          "en": "Full expansion check"
         },
         "zh": "代 $a=4, b=5$ 展開：$(4x-3)(2x+5)=8x^2+20x-6x-15=8x^2+14x-15$，完全吻合。",
         "en": "With $a=4, b=5$: $(4x-3)(2x+5)=8x^2+14x-15$, which matches both sides."
        }
       ]
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-w07",
      "type": "mc",
      "topic": "ws03",
      "unit": 4,
      "subtopic": "formulas-and-identities",
      "difficulty": 1,
      "code": "LV1-07",
      "source": "熱身練習（自編）· 聰明代值法",
      "stem": {
       "zh": "設 $h$ 及 $k$ 為常數。若 $(x + h)(x + 4) \\equiv (x + 2)^{2} + k$，則 $k =$",
       "en": "If $h$ and $k$ are constants such that $(x + h)(x + 4) \\equiv (x + 2)^{2} + k$, then $k =$"
      },
      "review": null,
      "options": {
       "A": "$-4$",
       "B": "$-2$",
       "C": "$0$",
       "D": "$4$"
      },
      "solution": {
       "concepts": [
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入令 $(x+4)=0$ 的數值",
          "en": "Step 1 · Substitute $x=-4$ to vanish $(x+4)$"
         },
         "math": "(-4+h)\\xc{(-4+4)}=(-4+2)^2+k",
         "zh": "想消走含有未知 $h$ 的左邊括號，聰明代入 $x=-4$ 令 $(x+4)$ 歸零！",
         "en": "To kill the bracket containing $h$, put $x=-4$ so $(x+4)$ becomes $0$.",
         "think": {
          "prompt": {
           "zh": "代入哪個 $x$ 值能不需展開、一秒把不知的 $h$ 消去？",
           "en": "Which $x$-value wipes out $h$ without expanding?"
          },
          "options": [
           {
            "zh": "$x=-4$（令 $x+4=0$）",
            "en": "$x=-4$ (makes $x+4=0$)",
            "hint": null
           },
           {
            "zh": "$x=-2$（令 $x+2=0$）",
            "en": "$x=-2$ (makes $x+2=0$)",
            "hint": {
             "zh": "代 $x=-2$ 只會消去 $(x+2)^2$，$h$ 還留著，算不到 $k$。",
             "en": "Putting $x=-2$ leaves $(-2+h)(2)$ alive, so $h$ is still unknown."
            }
           }
          ],
          "answer": 0
         }
        },
        {
         "title": {
          "zh": "第 2 步 · 計算左邊歸零後的餘式",
          "en": "Step 2 · Solve the remaining arithmetic"
         },
         "math": "0=(-2)^2+k\n\\Rightarrow 0=4+k\n\\Rightarrow \\hlg{k=-4}",
         "zh": "$(-2)^2=4$，移項得 $k=-4$，對應選項 A。",
         "en": "$(-2)^2=4$, so $k=-4$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "誤把 $(-4+2)$ 算成 $-2$ 卻忘了平方，或算錯 $(-2)^2$。",
         "en": "Forgot to square $(-4+2)=-2$.",
         "nudge": {
          "zh": "留意右邊括號上面有個平方 $^2$：$(-2)^2$ 是正數幾？",
          "en": "Remember the square on $(x+2)^2$: what is $(-2)^2$?"
         }
        },
        {
         "opt": "C",
         "zh": "代入 $x=0$ 後同時有未知 $h$，誤當成 $k=0$。",
         "en": "Confused $h=0$ with $k=0$.",
         "nudge": {
          "zh": "展開後 $x+4$ 與 $h$ 相加要等於 $4$，即 $h=0$；再看常數項 $4h=4+k$。",
          "en": "From $x$-coeff, $h=0$; then from constants, $4h=4+k$."
         }
        },
        {
         "opt": "D",
         "zh": "解 $0=4+k$ 時忘記搬過等號要變號，錯選 $+4$。",
         "en": "Forgot to flip the sign when moving $4$ from $0=4+k$.",
         "nudge": {
          "zh": "$4+k=0$ 時，$k$ 是 $+4$ 還是 $-4$？",
          "en": "If $4+k=0$, is $k$ positive or negative?"
         }
        }
       ],
       "tip": {
        "zh": "想消哪個字母，就代入令它「已知拍檔括號」變 $0$ 的 $x$ 值，兩步收工！",
        "en": "Kill an unwanted unknown by making its known factor zero!"
       },
       "alt": [
        {
         "name": {
          "zh": "方法二 · 比較係數",
          "en": "Method 2 · Compare like terms"
         },
         "zh": "比較 $x$ 係數：$h+4=4\\Rightarrow h=0$；比較常數：$4h=4+k\\Rightarrow 0=4+k\\Rightarrow k=-4$。",
         "en": "Comparing $x$-coeff: $h+4=4\\Rightarrow h=0$. Constants: $4h=4+k\\Rightarrow k=-4$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-w08",
      "type": "mc",
      "topic": "ws03",
      "unit": 4,
      "subtopic": "formulas-and-identities",
      "difficulty": 1,
      "code": "LV1-08",
      "source": "熱身練習（自編）· 恆等式求比例",
      "stem": {
       "zh": "設 $a$、$b$ 及 $c$ 為非零常數。若 $a(x + 4) + b(2x + 4) \\equiv c(x + 3)$，則 $a : b =$",
       "en": "Let $a, b$ and $c$ be non-zero constants. If $a(x + 4) + b(2x + 4) \\equiv c(x + 3)$, then $a : b =$"
      },
      "review": null,
      "options": {
       "A": "$1 : 2$",
       "B": "$2 : 1$",
       "C": "$1 : 4$",
       "D": "$4 : 1$"
      },
      "solution": {
       "concepts": [
        "ws03-c7",
        "ws03-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入 $x=-3$ 消走第三個常數 $c$",
          "en": "Step 1 · Put $x=-3$ to eliminate $c$"
         },
         "math": "a(-3+4)+b(2(-3)+4)=c\\xc{(-3+3)}\n\\Rightarrow a-2b=0",
         "zh": "代 $x=-3$ 令右邊 $(x+3)=0$，整項 $c(x+3)$ 直接歸零，剩下 $a-2b=0$。",
         "en": "Substitute $x=-3$ so $(x+3)=0$ eliminates $c$, leaving $a-2b=0$."
        },
        {
         "title": {
          "zh": "第 2 步 · 化成分數讀出 $a : b$",
          "en": "Step 2 · Convert to fraction form for $a : b$"
         },
         "math": "a=2b\n\\Rightarrow \\frac{a}{b}=\\frac{2}{1}\n\\Rightarrow \\hlg{a:b=2:1}",
         "zh": "由 $a=2b$ 改寫成 $\\frac{a}{b}=\\frac{2}{1}$，得出 $a:b=2:1$（選項 B）。",
         "en": "Rewrite $a=2b$ as $\\frac{a}{b}=\\frac{2}{1}$, so $a:b=2:1$ (option B)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "誤把 $a=2b$ 直接抄成 $1:2$。可以先代入 $b=1$ 得 $a=2$，立即看出是 $2:1$！",
         "en": "Reversed $a=2b$ into $1:2$. Check with $b=1 \\Rightarrow a=2$!",
         "nudge": {
          "zh": "試代一個數驗算：若 $a=1, b=2$，左邊 $1=2(2)$ 成立嗎？",
          "en": "Test $a=1, b=2$ in $a=2b$: does $1=4$ hold?"
         }
        },
        {
         "opt": "C",
         "zh": "誤只拿括號內的常數 $4$ 當比例，沒有先消去 $c$。",
         "en": "Read constants from the brackets instead of eliminating $c$ first.",
         "nudge": {
          "zh": "先代入 $x=-3$ 令右邊整條變成 $0$，先算出 $a$ 與 $b$ 的關係。",
          "en": "Substitute $x=-3$ first to make the right side zero."
         }
        },
        {
         "opt": "D",
         "zh": "代入 $x=-3$ 後計算 $2(-3)+4$ 時出錯。",
         "en": "Miscalculated $2(-3)+4$ after putting $x=-3$.",
         "nudge": {
          "zh": "小心算 $2(-3)+4 = -6+4 = -2$。",
          "en": "Check carefully: $2(-3)+4 = -6+4 = -2$."
         }
        }
       ],
       "tip": {
        "zh": "三常數只需比 $a:b$ 時，直接用「$x$ 令 $c$ 括號歸零」比比較係數快一倍！",
        "en": "With three constants, vanishing $c$'s bracket gives $a:b$ in one substitution."
       },
       "alt": [
        {
         "name": {
          "zh": "方法二 · 比較係數",
          "en": "Method 2 · Compare coefficients"
         },
         "zh": "$a+2b=c$ 且 $4a+4b=3c$，代入消去 $c$ 得 $4a+4b=3a+6b \\Rightarrow a=2b \\Rightarrow a:b=2:1$。",
         "en": "$a+2b=c$ and $4a+4b=3c$ give $4a+4b=3(a+2b) \\Rightarrow a=2b$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-cex03",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-23",
      "source": "選擇題例題 [HKDSE 2020 P2 Q7]",
      "stem": {
       "zh": "設 $h$ 及 $k$ 為常數。若 $(x + h)(x + 7) \\equiv (x + 5)^{2} + k$，則 $k =$",
       "en": "If $h$ and $k$ are constants such that $(x + h)(x + 7) \\equiv (x + 5)^{2} + k$, then $k =$"
      },
      "review": null,
      "options": {
       "A": "$-46$",
       "B": "$-25$",
       "C": "$-4$",
       "D": "$3$"
      },
      "solution": {
       "concepts": [
        "ws03-c6",
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 聰明代值：代入 $x=-7$ 消去 $h$",
          "en": "Step 1 · Smart substitution: put $x=-7$ to kill $h$"
         },
         "math": "(-7+h)\\xc{(-7+7)}=(-7+5)^{2}+k\n0=(-2)^{2}+k=4+k",
         "zh": "左式有一個已知括號 $(x+7)$ 與含 $h$ 的括號相乘；直接代入 $x=-7$ 令左式歸零，不需計算 $h$！",
         "en": "Put $x=-7$ so $(x+7)$ vanishes, wiping out the unknown $h$ in one line!",
         "think": {
          "prompt": {
           "zh": "只想要求 $k$、不想浪費時間算 $h$，應該代入哪個 $x$ 值？",
           "en": "To find $k$ directly without finding $h$, which value of $x$ should we substitute?"
          },
          "options": [
           {
            "zh": "$x=-7$（令左邊 $(x+7)=0$）",
            "en": "$x=-7$ (zeroes $(x+7)$)"
           },
           {
            "zh": "$x=-5$（令右邊 $(x+5)^2=0$）",
            "en": "$x=-5$ (zeroes $(x+5)^2$)",
            "hint": {
             "zh": "代 $x=-5$ 只會消去 $(x+5)^2$，左式仍有未知的 $h$。",
             "en": "Putting $x=-5$ still leaves $h$ on the left."
            }
           }
          ],
          "answer": 0
         }
        },
        {
         "title": {
          "zh": "第 2 步 · 移項求出 $k$",
          "en": "Step 2 · Solve for $k$"
         },
         "math": "\\hlg{k=-4}",
         "zh": "由 $0=4+k$ 解得 $k=-4$，對應選項 C。",
         "en": "From $0=4+k$, we get $k=-4$ (option C)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "B",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "D",
         "zh": "$3$ 是另一個常數 $h$ 的值（來自 $h+7=10$），不是題目所求的 $k$。",
         "en": "$3$ is the value of $h$, not $k$.",
         "nudge": {
          "zh": "小心讀題最後四個字：這題要求的是 $k$ 定 $h$？",
          "en": "Check whether the question asks for $k$ or $h$."
         }
        }
       ],
       "tip": {
        "zh": "兩數相乘若想消走其中一個常數，永遠代令它「已知括號變 0」的 $x$ 值！",
        "en": "Eliminate an unwanted constant by picking the $x$-value that makes its partner bracket zero."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "展開比較係數：$x^{2}+(h+7)x+7h \\equiv x^{2}+10x+(25+k)$。對 $x$ 係數得 $h=3$，對常數項得 $21=25+k\\Rightarrow k=-4$。",
         "en": "Compare coefficients: $h+7=10\\Rightarrow h=3$, then $7(3)=25+k\\Rightarrow k=-4$."
        }
       ]
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-cpr03",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-24",
      "source": "選擇題跟進練習",
      "stem": {
       "zh": "設 $h$ 及 $k$ 為常數。若 $(x + h)(x + 9) \\equiv (x + 6)^{2} + k$，則 $k =$",
       "en": "If $h$ and $k$ are constants such that $(x + h)(x + 9) \\equiv (x + 6)^{2} + k$, then $k =$"
      },
      "review": null,
      "options": {
       "A": "$-63$",
       "B": "$-36$",
       "C": "$-9$",
       "D": "$3$"
      },
      "solution": {
       "concepts": [
        "ws03-c6",
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入 $x=-9$ 消去 $(x+9)$",
          "en": "Step 1 · Put $x=-9$ to vanish $(x+9)$"
         },
         "math": "(-9+h)\\xc{(-9+9)}=(-9+6)^{2}+k\n0=(-3)^{2}+k=9+k",
         "zh": "代入令 $(x+9)=0$ 的 $x=-9$，左邊整條變 $0$，右邊 $(-3)^{2}=9$。",
         "en": "Substitute $x=-9$ so $(x+9)=0$ kills the left side, leaving $0=(-3)^{2}+k$."
        },
        {
         "title": {
          "zh": "第 2 步 · 移項得出 $k$",
          "en": "Step 2 · Solve for $k$"
         },
         "math": "\\hlg{k=-9}",
         "zh": "移項得 $k=-9$，對應選項 C。",
         "en": "Rearrange to get $k=-9$ (option C)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "B",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "D",
         "zh": "$3$ 是常數 $h$ 的值（$h+9=12$），不是 $k$。",
         "en": "$3$ is the value of $h$, not $k$.",
         "nudge": {
          "zh": "這是 $h$ 而不是 $k$！代 $x=-9$ 直接得 $k$。",
          "en": "Notice $3$ is $h$; putting $x=-9$ finds $k$ directly."
         }
        }
       ],
       "tip": {
        "zh": "用聰明代值法一步省去所有展開。",
        "en": "Smart substitution skips expansion completely."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "比較係數：$h+9=12\\Rightarrow h=3$；常數項 $9h=36+k\\Rightarrow 27=36+k\\Rightarrow k=-9$。",
         "en": "Compare coefficients: $h+9=12\\Rightarrow h=3$; $9(3)=36+k\\Rightarrow k=-9$."
        }
       ]
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-cex04",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-25",
      "source": "選擇題例題 [HKDSE 2023 P2 Q5]",
      "stem": {
       "zh": "設 $c$ 及 $d$ 為常數。若 $(x + 3)(x + c) + 5 \\equiv x(x + d) + 4c(x + 1)$，則 $d =$",
       "en": "If $c$ and $d$ are constants such that $(x + 3)(x + c) + 5 \\equiv x(x + d) + 4c(x + 1)$, then $d =$"
      },
      "review": null,
      "options": {
       "A": "$-12$",
       "B": "$-5$",
       "C": "$5$",
       "D": "$18$"
      },
      "solution": {
       "concepts": [
        "ws03-c6",
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先代 $x=0$ 消去 $d$ 並求出 $c$",
          "en": "Step 1 · Put $x=0$ to kill $d$ and find $c$"
         },
         "math": "(3)(c)+5=\\xc{0}+4c(1)\n\\Rightarrow 3c+5=4c \\Rightarrow \\hl{c=5}",
         "zh": "右式只有 $x(x+d)$ 含有 $d$！代入 $x=0$ 令 $x(x+d)$ 變 $0$，立刻算出 $3c+5=4c\\Rightarrow c=5$。",
         "en": "Only $x(x+d)$ contains $d$! Put $x=0$ to vanish it, giving $3c+5=4c\\Rightarrow c=5$."
        },
        {
         "title": {
          "zh": "第 2 步 · 再代 $x=-3$ 與 $c=5$ 求出 $d$",
          "en": "Step 2 · Put $x=-3$ and $c=5$ to find $d$"
         },
         "math": "\\xc{0}+5=-3(-3+d)+4(5)(-3+1)\n5=9-3d-40 \\Rightarrow 3d=-36 \\Rightarrow \\hlg{d=-12}",
         "zh": "代入 $x=-3$（令左邊積歸零）及 $c=5$，得 $5=-31-3d\\Rightarrow d=-12$（選項 A）。",
         "en": "Substitute $x=-3$ and $c=5$: $5=-3(-3+d)-40\\Rightarrow 3d=-36\\Rightarrow d=-12$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "C",
         "zh": "$5$ 是第一步算出的常數 $c$，題目問的是 $d$！",
         "en": "$5$ is the value of $c$, not $d$.",
         "nudge": {
          "zh": "$c=5$ 只是中途結果，記得繼續求題目要求的 $d$！",
          "en": "$c=5$ is only half-way—finish solving for $d$."
         }
        },
        {
         "opt": "D",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "兩步聰明代值法：$x=0$ 先清 $x(x+d)$ 得 $c$，再用 $x=-3$（或 $x=-1$）求 $d$。",
        "en": "Two quick substitutions: $x=0$ kills $x(x+d)$ to give $c$, then $x=-3$ finds $d$."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "比較係數：常數項 $3c+5=4c\\Rightarrow c=5$；$x$ 係數 $3+c=d+4c\\Rightarrow 8=d+20\\Rightarrow d=-12$。",
         "en": "Compare coefficients: constant $3c+5=4c\\Rightarrow c=5$; $x$-coeff $3+c=d+4c\\Rightarrow d=-12$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-cpr04",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-26",
      "source": "選擇題跟進練習",
      "stem": {
       "zh": "設 $c$ 及 $d$ 為常數。若 $(x + 4)(x + c) + 10 \\equiv x(x + d) + 6c(x + 1)$，則 $d =$",
       "en": "If $c$ and $d$ are constants such that $(x + 4)(x + c) + 10 \\equiv x(x + d) + 6c(x + 1)$, then $d =$"
      },
      "review": null,
      "options": {
       "A": "$29$",
       "B": "$5$",
       "C": "$-5$",
       "D": "$-21$"
      },
      "solution": {
       "concepts": [
        "ws03-c6",
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 比較常數項（或代 $x=0$）先求 $c$",
          "en": "Step 1 · Match constants (or put $x=0$) to find $c$"
         },
         "math": "4c+10=6c \\Rightarrow 2c=10\n\\Rightarrow \\hl{c=5}",
         "zh": "常數項（或代 $x=0$）得 $4c+10=6c$，即 $c=5$。",
         "en": "Comparing constants (or putting $x=0$) gives $4c+10=6c\\Rightarrow c=5$."
        },
        {
         "title": {
          "zh": "第 2 步 · 比較 $x$ 係數求出 $d$",
          "en": "Step 2 · Compare $x$-coefficients to find $d$"
         },
         "math": "4+c=d+6c \\Rightarrow 4+5=d+30\n\\Rightarrow \\hlg{d=-21}",
         "zh": "左式 $x$ 項係數為 $4+c$，右式為 $d+6c$，代入 $c=5$ 得 $9=d+30\\Rightarrow d=-21$（選項 D）。",
         "en": "Match $x$-coefficients: $4+c=d+6c$. With $c=5$, $9=d+30\\Rightarrow d=-21$ (option D)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "B",
         "zh": "$5$ 是常數 $c$，不是題目要求的 $d$。",
         "en": "$5$ is $c$, not $d$.",
         "nudge": {
          "zh": "這題要求的是 $d$，不是剛算出的 $c$！",
          "en": "The question asks for $d$, not $c$."
         }
        },
        {
         "opt": "C",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "先比常數項求 $c$、再比 $x$ 係數求 $d$，這題比代值法更快！",
        "en": "Comparing constants then $x$-coefficients is even faster than substituting here."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "亦可用聰明代值：先 $x=0\\Rightarrow c=5$，再 $x=-4\\Rightarrow 10=16-4d-90\\Rightarrow d=-21$。",
         "en": "Check by substitution: $x=0\\Rightarrow c=5$; $x=-4\\Rightarrow 10=-4(-4+d)+30(-3)\\Rightarrow d=-21$."
        }
       ]
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m27",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-27",
      "source": "卷二選擇題 [HKDSE Sample P2 Q4]",
      "stem": {
       "zh": "設 $p$ 及 $q$ 為常數。若 $x^{2} + p(x + 5) - q \\equiv (x + 3)(x - 9)$，則 $q =$",
       "en": "Let $p$ and $q$ be constants. If $x^{2} + p(x + 5) - q \\equiv (x + 3)(x - 9)$, then $q =$"
      },
      "review": null,
      "options": {
       "A": "$-6$",
       "B": "$-5$",
       "C": "$-3$",
       "D": "$27$"
      },
      "solution": {
       "concepts": [
        "ws03-c6",
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入 $x=-5$ 消去 $p$",
          "en": "Step 1 · Put $x=-5$ to eliminate $p$"
         },
         "math": "(-5)^{2}+p\\xc{(-5+5)}-q=(-5+3)(-5-9)\n25-q=(-2)(-14)=28 \\Rightarrow \\hlg{q=-3}",
         "zh": "代入令 $(x+5)=0$ 的 $x=-5$ 直接消去 $p$，得 $25-q=28\\Rightarrow q=-3$（選項 C）。",
         "en": "Put $x=-5$ to kill $p$: $25-q=(-2)(-14)=28\\Rightarrow q=-3$ (option C)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$-6$ 是常數 $p$ 的值，不是題目要求的 $q$。",
         "en": "$-6$ is the value of $p$, not $q$.",
         "nudge": {
          "zh": "重讀最後一句：題目要求的是 $q$！",
          "en": "The question asks for $q$, not $p$."
         }
        },
        {
         "opt": "B",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "D",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "想求 $q$ 就代令 $p$ 的括號 $(x+5)$ 變 $0$ 的 $x=-5$。",
        "en": "Substitute $x=-5$ to zero out $p(x+5)$ directly."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "比較係數：$p=3-9=-6$；常數項 $5p-q=-27\\Rightarrow -30-q=-27\\Rightarrow q=-3$。",
         "en": "Compare coefficients: $p=-6$; $5(-6)-q=-27\\Rightarrow q=-3$."
        }
       ]
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-m28",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-28",
      "source": "卷二選擇題 [HKDSE Sample P2 Q4]",
      "stem": {
       "zh": "設 $a$ 及 $b$ 為常數。若 $2x^{2} + a(x + 2) + b \\equiv (2x - 1)(x - 1)$，則 $b =$",
       "en": "Let $a$ and $b$ be constants. If $2x^{2} + a(x + 2) + b \\equiv (2x - 1)(x - 1)$, then $b =$"
      },
      "review": null,
      "options": {
       "A": "$-3$",
       "B": "$-2$",
       "C": "$1$",
       "D": "$7$"
      },
      "solution": {
       "concepts": [
        "ws03-c6",
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入 $x=-2$ 消去 $a$",
          "en": "Step 1 · Put $x=-2$ to eliminate $a$"
         },
         "math": "2(-2)^{2}+\\xc{0}+b=(2(-2)-1)(-2-1)\n8+b=(-5)(-3)=15 \\Rightarrow \\hlg{b=7}",
         "zh": "代入 $x=-2$ 消去 $a(x+2)$，得 $8+b=15\\Rightarrow b=7$（選項 D）。",
         "en": "Put $x=-2$ to kill $a(x+2)$: $8+b=(-5)(-3)=15\\Rightarrow b=7$ (option D)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$-3$ 是常數 $a$ 的值，不是 $b$。",
         "en": "$-3$ is $a$, not $b$.",
         "nudge": {
          "zh": "題目要求的是 $b$，不是 $a$！",
          "en": "Solve for $b$, not $a$."
         }
        },
        {
         "opt": "B",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "C",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "代 $x=-2$ 消走 $(x+2)$，小心右邊是 $(-5)(-3)=+15$。",
        "en": "Watch the double minus on $(-5)(-3)=+15$."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "比較係數：$a=-2-1=-3$；常數項 $2a+b=1\\Rightarrow -6+b=1\\Rightarrow b=7$。",
         "en": "Compare coefficients: $a=-3$; $2(-3)+b=1\\Rightarrow b=7$."
        }
       ]
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m29",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 3,
      "code": "LV3-04",
      "source": "卷二選擇題 [HKDSE Practice P2 Q4]",
      "stem": {
       "zh": "設 $m$ 及 $n$ 為常數。若 $m(x + 4)^{2} + n(x - 1)^{2} \\equiv x^{2} + 28x + 46$，則 $m =$",
       "en": "Let $m$ and $n$ be constants. If $m(x + 4)^{2} + n(x - 1)^{2} \\equiv x^{2} + 28x + 46$, then $m =$"
      },
      "review": null,
      "options": {
       "A": "$-4$",
       "B": "$-2$",
       "C": "$1$",
       "D": "$3$"
      },
      "solution": {
       "concepts": [
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入 $x=1$ 消去 $n(x-1)^{2}$",
          "en": "Step 1 · Put $x=1$ to eliminate $n$"
         },
         "math": "m(1+4)^{2}+n\\xc{(1-1)^{2}}=1^{2}+28(1)+46\n25m=75 \\Rightarrow \\hlg{m=3}",
         "zh": "代入 $x=1$ 令右邊括號 $(x-1)^{2}=0$ 直接消去 $n$，得 $25m=75\\Rightarrow m=3$（選項 D）。",
         "en": "Put $x=1$ so $(x-1)^{2}=0$ cancels $n$, leaving $25m=75\\Rightarrow m=3$ (option D)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "B",
         "zh": "$-2$ 是另一個常數 $n$ 的值（來自 $m+n=1$），不是 $m$。",
         "en": "$-2$ is the value of $n$, not $m$.",
         "nudge": {
          "zh": "這題要求的是 $m$，代入 $x=1$ 可以一步算出 $m$。",
          "en": "Put $x=1$ to isolate $m$ directly."
         }
        },
        {
         "opt": "C",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "這類兩組完全平方之和的題型，代入令不要的括號為 $0$ 比展開快十倍！",
        "en": "Substituting $x=1$ beats expanding two quadratics and solving simultaneous equations."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "比較係數：$m+n=1$ 且 $16m+n=46$，兩式相減得 $15m=45\\Rightarrow m=3$。",
         "en": "Compare coefficients: $m+n=1$ and $16m+n=46\\Rightarrow 15m=45\\Rightarrow m=3$."
        }
       ]
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m30",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 3,
      "code": "LV3-05",
      "source": "卷二選擇題 [HKDSE Practice P2 Q4]",
      "stem": {
       "zh": "設 $a$ 及 $b$ 為常數。若 $a(x + 3)^{2} + b(x - 4)^{2} \\equiv x^{2} - 78x + 51$，則 $a =$",
       "en": "Let $a$ and $b$ be constants. If $a(x + 3)^{2} + b(x - 4)^{2} \\equiv x^{2} - 78x + 51$, then $a =$"
      },
      "review": null,
      "options": {
       "A": "$-5$",
       "B": "$-3$",
       "C": "$4$",
       "D": "$6$"
      },
      "solution": {
       "concepts": [
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入 $x=4$ 消去 $b(x-4)^{2}$",
          "en": "Step 1 · Put $x=4$ to eliminate $b$"
         },
         "math": "a(4+3)^{2}+\\xc{0}=4^{2}-78(4)+51\n49a=16-312+51=-245 \\Rightarrow \\hlg{a=-5}",
         "zh": "代入 $x=4$ 直接消去 $b$，算得 $49a=-245\\Rightarrow a=-5$（選項 A）。",
         "en": "Put $x=4$ to kill $b$: $49a=-245\\Rightarrow a=-5$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "C",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "D",
         "zh": "$6$ 是另一個常數 $b$ 的值，不是 $a$。",
         "en": "$6$ is the value of $b$, not $a$.",
         "nudge": {
          "zh": "檢查最後一字：題目要求的是 $a$！",
          "en": "The question asks for $a$, not $b$."
         }
        }
       ],
       "tip": {
        "zh": "代入 $x=4$ 時仔細算 $16-312+51=-245$，再除以 $49$ 得 $-5$。",
        "en": "Check $16-312+51=-245$ carefully before dividing by $49$."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "比較係數：$a+b=1$ 且 $9a+16b=51$，解聯立得 $-7a=35\\Rightarrow a=-5$。",
         "en": "Compare coefficients: $a+b=1$ and $9a+16b=51\\Rightarrow -7a=35\\Rightarrow a=-5$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-m31",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 1,
      "code": "LV1-14",
      "source": "卷二選擇題 [HKDSE 2020 P2 Q7]",
      "stem": {
       "zh": "設 $h$ 及 $k$ 為常數。若 $(x + h)(x + 8) \\equiv (x + 7)^{2} + k$，則 $k =$",
       "en": "If $h$ and $k$ are constants such that $(x + h)(x + 8) \\equiv (x + 7)^{2} + k$, then $k =$"
      },
      "review": null,
      "options": {
       "A": "$-18$",
       "B": "$-8$",
       "C": "$-1$",
       "D": "$6$"
      },
      "solution": {
       "concepts": [
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入 $x=-8$ 消去 $(x+8)$",
          "en": "Step 1 · Put $x=-8$ to vanish $(x+8)$"
         },
         "math": "(-8+h)\\xc{(-8+8)}=(-8+7)^{2}+k\n0=1+k \\Rightarrow \\hlg{k=-1}",
         "zh": "代入 $x=-8$ 令左式歸零，得 $0=(-1)^{2}+k=1+k\\Rightarrow k=-1$（選項 C）。",
         "en": "Put $x=-8$ so L.H.S. $=0$, giving $0=1+k\\Rightarrow k=-1$ (option C)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "B",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "D",
         "zh": "$6$ 是常數 $h$（$h+8=14$），不是 $k$。",
         "en": "$6$ is $h$, not $k$.",
         "nudge": {
          "zh": "留意題目求的是 $k$ 還是 $h$！",
          "en": "Solve for $k$, not $h$."
         }
        }
       ],
       "tip": {
        "zh": "代入 $x=-8$ 只需兩秒即出 $k=-1$。",
        "en": "Substituting $x=-8$ gives $k=-1$ in two seconds."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "比較係數：$h+8=14\\Rightarrow h=6$；$8(6)=49+k\\Rightarrow k=-1$。",
         "en": "Compare coefficients: $h=6$, $48=49+k\\Rightarrow k=-1$."
        }
       ]
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m32",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 1,
      "code": "LV1-15",
      "source": "卷二選擇題 [HKDSE 2020 P2 Q7]",
      "stem": {
       "zh": "設 $p$ 及 $q$ 為常數。若 $(x + p)(x - 12) \\equiv (x - 8)^{2} + q$，則 $q =$",
       "en": "If $p$ and $q$ are constants such that $(x + p)(x - 12) \\equiv (x - 8)^{2} + q$, then $q =$"
      },
      "review": null,
      "options": {
       "A": "$-16$",
       "B": "$-4$",
       "C": "$8$",
       "D": "$12$"
      },
      "solution": {
       "concepts": [
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入 $x=12$ 消去 $(x-12)$",
          "en": "Step 1 · Put $x=12$ to vanish $(x-12)$"
         },
         "math": "(12+p)\\xc{(12-12)}=(12-8)^{2}+q\n0=16+q \\Rightarrow \\hlg{q=-16}",
         "zh": "代入 $x=12$ 令左式變 $0$，得 $0=4^{2}+q\\Rightarrow q=-16$（選項 A）。",
         "en": "Put $x=12$ so L.H.S. $=0$, giving $0=16+q\\Rightarrow q=-16$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "$-4$ 是常數 $p$ 的值（$p-12=-16$），不是 $q$。",
         "en": "$-4$ is $p$, not $q$.",
         "nudge": {
          "zh": "重讀最後一字：$q$ 的值需要代入 $x=12$ 求得。",
          "en": "Put $x=12$ to isolate $q$ directly."
         }
        },
        {
         "opt": "C",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "D",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "右邊 $(12-8)^{2}=16$，移去左邊變成 $-16$。",
        "en": "Watch the sign when moving $4^2=16$ across: $q=-16$."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "比較係數：$p-12=-16\\Rightarrow p=-4$；$-12(-4)=64+q\\Rightarrow q=-16$。",
         "en": "Compare coefficients: $p=-4$; $48=64+q\\Rightarrow q=-16$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m33",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 1,
      "code": "LV1-16",
      "source": "卷二選擇題 [HKDSE 2012 P2 Q3]",
      "stem": {
       "zh": "設 $a$ 及 $b$ 為常數。若 $x^{2} + a \\equiv (x + b)(x - 3) + 5$，則 $a =$",
       "en": "If $a$ and $b$ are constants such that $x^{2} + a \\equiv (x + b)(x - 3) + 5$, then $a =$"
      },
      "review": null,
      "options": {
       "A": "$5$",
       "B": "$3$",
       "C": "$-4$",
       "D": "$-9$"
      },
      "solution": {
       "concepts": [
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入 $x=3$ 消去 $b$",
          "en": "Step 1 · Put $x=3$ to eliminate $b$"
         },
         "math": "3^{2}+a=(3+b)\\xc{(3-3)}+5\n9+a=5 \\Rightarrow \\hlg{a=-4}",
         "zh": "代入 $x=3$ 令 $(x-3)=0$，直接消走 $b$，得 $9+a=5\\Rightarrow a=-4$（選項 C）。",
         "en": "Put $x=3$ to make $(x-3)=0$ and kill $b$: $9+a=5\\Rightarrow a=-4$ (option C)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "B",
         "zh": "$3$ 是常數 $b$ 的值（使 $x$ 項係數為 $0$），不是 $a$。",
         "en": "$3$ is $b$, not $a$.",
         "nudge": {
          "zh": "題目要求的是 $a$，不是 $b$！",
          "en": "Solve for $a$, not $b$."
         }
        },
        {
         "opt": "D",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "代入 $x=3$ 一行秒殺 $a$。",
        "en": "Put $x=3$ to find $a$ in a single line."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "比較係數：$0=b-3\\Rightarrow b=3$；常數項 $a=-3b+5=-9+5=-4$。",
         "en": "Compare coefficients: $b=3$; $a=-3(3)+5=-4$."
        }
       ]
      },
      "answer": "C",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-m34",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 1,
      "code": "LV1-17",
      "source": "卷二選擇題 [HKDSE 2012 P2 Q3]",
      "stem": {
       "zh": "設 $m$ 及 $n$ 為常數。若 $x^{2} + m \\equiv (x - 4)(x + n) + 8$，則 $m =$",
       "en": "If $m$ and $n$ are constants such that $x^{2} + m \\equiv (x - 4)(x + n) + 8$, then $m =$"
      },
      "review": null,
      "options": {
       "A": "$-16$",
       "B": "$-8$",
       "C": "$4$",
       "D": "$8$"
      },
      "solution": {
       "concepts": [
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入 $x=4$ 消去 $n$",
          "en": "Step 1 · Put $x=4$ to eliminate $n$"
         },
         "math": "4^{2}+m=\\xc{(4-4)}(4+n)+8\n16+m=8 \\Rightarrow \\hlg{m=-8}",
         "zh": "代入 $x=4$ 消走 $(x-4)(x+n)$，得 $16+m=8\\Rightarrow m=-8$（選項 B）。",
         "en": "Put $x=4$ to vanish $(x-4)(x+n)$: $16+m=8\\Rightarrow m=-8$ (option B)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "C",
         "zh": "$4$ 是 $n$ 的值，不是 $m$。",
         "en": "$4$ is $n$, not $m$.",
         "nudge": {
          "zh": "題目問 $m$，代 $x=4$ 就出 $16+m=8$。",
          "en": "Put $x=4$ to find $m$ directly."
         }
        },
        {
         "opt": "D",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "注意 $4^{2}=16$，移去右邊得 $8-16=-8$。",
        "en": "Watch $4^{2}=16$ moving right: $8-16=-8$."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "比較係數：$n-4=0\\Rightarrow n=4$；$m=-4(4)+8=-8$。",
         "en": "Compare coefficients: $n=4$; $m=-4(4)+8=-8$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m35",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-29",
      "source": "卷二選擇題 [HKDSE 2019 P2 Q4]",
      "stem": {
       "zh": "設 $a$ 及 $\\beta$ 為常數。若 $(x - 5)(x + a) - 9 \\equiv (x - 8)^{2} + \\beta$，則 $\\beta =$",
       "en": "If $a$ and $\\beta$ are constants such that $(x - 5)(x + a) - 9 \\equiv (x - 8)^{2} + \\beta$, then $\\beta =$"
      },
      "review": null,
      "options": {
       "A": "$-34$",
       "B": "$-18$",
       "C": "$-11$",
       "D": "$-9$"
      },
      "solution": {
       "concepts": [
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入 $x=5$ 消去 $a$",
          "en": "Step 1 · Put $x=5$ to eliminate $a$"
         },
         "math": "\\xc{(5-5)}(5+a)-9=(5-8)^{2}+\\beta\n-9=9+\\beta \\Rightarrow \\hlg{\\beta=-18}",
         "zh": "代入 $x=5$ 令左邊第一項歸零（注意左邊外面還有一個 $-9$！），得 $-9=9+\\beta\\Rightarrow \\beta=-18$（選項 B）。",
         "en": "Put $x=5$ so $(x-5)$ vanishes, keeping the outer $-9$: $-9=(-3)^{2}+\\beta\\Rightarrow \\beta=-18$ (option B)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "C",
         "zh": "$-11$ 是常數 $a$ 的值，不是 $\\beta$。",
         "en": "$-11$ is $a$, not $\\beta$.",
         "nudge": {
          "zh": "題目求的是 $\\beta$，不是 $a$。",
          "en": "The question asks for $\\beta$, not $a$."
         }
        },
        {
         "opt": "D",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "代入 $x=5$ 後不要漏看括號外面那個 $-9$！",
        "en": "Remember to keep the $-9$ outside $(x-5)(x+a)$ on the left."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "比較係數：$a-5=-16\\Rightarrow a=-11$；$-5(-11)-9=64+\\beta\\Rightarrow \\beta=-18$。",
         "en": "Compare coefficients: $a=-11$; $46=64+\\beta\\Rightarrow \\beta=-18$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m36",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-30",
      "source": "卷二選擇題 [HKDSE 2019 P2 Q4]",
      "stem": {
       "zh": "設 $a$ 及 $\\beta$ 為常數。若 $(x + a)(x - 8) - 13 \\equiv (x - 11)^{2} + \\beta$，則 $\\beta =$",
       "en": "If $a$ and $\\beta$ are constants such that $(x + a)(x - 8) - 13 \\equiv (x - 11)^{2} + \\beta$, then $\\beta =$"
      },
      "review": null,
      "options": {
       "A": "$-22$",
       "B": "$-14$",
       "C": "$-13$",
       "D": "$-11$"
      },
      "solution": {
       "concepts": [
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入 $x=8$ 消去 $a$",
          "en": "Step 1 · Put $x=8$ to eliminate $a$"
         },
         "math": "(8+a)\\xc{(8-8)}-13=(8-11)^{2}+\\beta\n-13=9+\\beta \\Rightarrow \\hlg{\\beta=-22}",
         "zh": "代入 $x=8$ 消去 $(x-8)$，左邊剩 $-13$、右邊得 $(-3)^{2}+\\beta=9+\\beta$，所以 $\\beta=-22$（選項 A）。",
         "en": "Put $x=8$ to kill $(x-8)$, leaving $-13=9+\\beta\\Rightarrow \\beta=-22$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "$-14$ 是常數 $a$，不是 $\\beta$。",
         "en": "$-14$ is $a$, not $\\beta$.",
         "nudge": {
          "zh": "題目要求的是 $\\beta$！",
          "en": "Solve for $\\beta$, not $a$."
         }
        },
        {
         "opt": "C",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "D",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "$(8-11)^{2}=9$ 移左邊變 $-9$，所以 $-13-9=-22$。",
        "en": "Check $-13-9=-22$."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "比較係數：$a-8=-22\\Rightarrow a=-14$；$-8(-14)-13=121+\\beta\\Rightarrow 99=121+\\beta\\Rightarrow \\beta=-22$。",
         "en": "Compare coefficients: $a=-14$; $99=121+\\beta\\Rightarrow \\beta=-22$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-m37",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-31",
      "source": "卷二選擇題 [HKDSE 2014 P2 Q3]",
      "stem": {
       "zh": "設 $p$ 及 $q$ 為常數。若 $px(x + 3) + 2x^{2} \\equiv qx(x + 2) - x$，則 $p =$",
       "en": "If $p$ and $q$ are constants such that $px(x + 3) + 2x^{2} \\equiv qx(x + 2) - x$, then $p =$"
      },
      "review": null,
      "options": {
       "A": "$-3$",
       "B": "$-2$",
       "C": "$3$",
       "D": "$5$"
      },
      "solution": {
       "concepts": [
        "ws03-c6",
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 聰明代值：代入 $x=-2$ 消去 $q$",
          "en": "Step 1 · Smart substitution: put $x=-2$ to kill $q$"
         },
         "math": "p(-2)(-2+3)+2(-2)^{2}=q(-2)\\xc{(-2+2)}-(-2)\n-2p+8=2 \\Rightarrow -2p=-6 \\Rightarrow \\hlg{p=3}",
         "zh": "代入令 $(x+2)=0$ 的 $x=-2$ 消去 $q$（注意代入 $x=0$ 會兩邊都是 $0$ 沒用），並留意右邊 $-(-2)=+2$，解得 $p=3$（選項 C）。",
         "en": "Put $x=-2$ to kill $q$ (note $x=0$ makes both sides zero). Watching $-(-2)=+2$ gives $-2p+8=2\\Rightarrow p=3$ (option C)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "B",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "D",
         "zh": "$5$ 是常數 $q$（來自 $p+2=q$），不是 $p$。",
         "en": "$5$ is $q$, not $p$.",
         "nudge": {
          "zh": "這題要求 $p$，不是 $q$！",
          "en": "The question asks for $p$, not $q$."
         }
        }
       ],
       "tip": {
        "zh": "當每項都乘著 $x$ 時，代 $x=0$ 會變 $0=0$ 沒幫助，要選括號內的根（這裏 $x=-2$）或比較 $x^{2}$ 與 $x$ 係數。",
        "en": "When every term has an $x$ factor, $x=0$ gives $0=0$—instead pick the bracket root $x=-2$ or compare coefficients."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "比較係數：$p+2=q$（$x^2$ 項）及 $3p=2q-1$（$x$ 項），代入得 $3p=2(p+2)-1\\Rightarrow p=3$。",
         "en": "Compare coefficients: $q=p+2$ and $3p=2q-1\\Rightarrow 3p=2p+3\\Rightarrow p=3$."
        }
       ]
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m38",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-32",
      "source": "卷二選擇題 [HKDSE 2014 P2 Q3]",
      "stem": {
       "zh": "設 $a$ 及 $b$ 為常數。若 $ax(x + 9) + 8x^{2} \\equiv bx(x - 7) + 8x$，則 $a =$",
       "en": "If $a$ and $b$ are constants such that $ax(x + 9) + 8x^{2} \\equiv bx(x - 7) + 8x$, then $a =$"
      },
      "review": null,
      "options": {
       "A": "$-9$",
       "B": "$-3$",
       "C": "$5$",
       "D": "$7$"
      },
      "solution": {
       "concepts": [
        "ws03-c6",
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 比較 $x^{2}$ 與 $x$ 係數（或代 $x=7$）",
          "en": "Step 1 · Compare coefficients (or put $x=7$)"
         },
         "math": "a+8=b,\\quad 9a=-7b+8\n\\Rightarrow 9a=-7(a+8)+8 \\Rightarrow 16a=-48 \\Rightarrow \\hlg{a=-3}",
         "zh": "比較 $x^{2}$ 項得 $b=a+8$，比較 $x$ 項得 $9a=-7b+8$；消去 $b$ 得 $16a=-48\\Rightarrow a=-3$（選項 B）。",
         "en": "Match $x^{2}$ ($b=a+8$) and $x$ ($9a=-7b+8$). Eliminating $b$ gives $16a=-48\\Rightarrow a=-3$ (option B)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "C",
         "zh": "$5$ 是常數 $b$（來自 $-3+8$），不是 $a$。",
         "en": "$5$ is $b$, not $a$.",
         "nudge": {
          "zh": "這題要求 $a$，不是 $b$！",
          "en": "Solve for $a$, not $b$."
         }
        },
        {
         "opt": "D",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "這題亦可把兩邊先同除以 $x$ 簡化為 $a(x+9)+8x\\equiv b(x-7)+8$，再代 $x=7$ 得 $16a+56=8\\Rightarrow a=-3$！",
        "en": "Dividing out the common $x$ factor gives $a(x+9)+8x\\equiv b(x-7)+8$; putting $x=7$ gives $16a+56=8\\Rightarrow a=-3$."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "代入 $x=7$：$7a(16)+8(49)=0+56\\Rightarrow 16a+56=8\\Rightarrow a=-3$。",
         "en": "Substitute $x=7$: $112a+392=56\\Rightarrow 16a=-48\\Rightarrow a=-3$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m39",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-33",
      "source": "卷二選擇題 [HKDSE 2014 P2 Q3]",
      "stem": {
       "zh": "設 $m$ 及 $n$ 為常數。若 $3x^{2} - mx(x + 4) \\equiv nx(x - 1) + 8x$，則 $n =$",
       "en": "If $m$ and $n$ are constants such that $3x^{2} - mx(x + 4) \\equiv nx(x - 1) + 8x$, then $n =$"
      },
      "review": null,
      "options": {
       "A": "$4$",
       "B": "$1$",
       "C": "$-1$",
       "D": "$-4$"
      },
      "solution": {
       "concepts": [
        "ws03-c6",
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 比較 $x^{2}$ 與 $x$ 係數（或代 $x=-4$）",
          "en": "Step 1 · Compare coefficients (or put $x=-4$)"
         },
         "math": "3-m=n,\\quad -4m=-n+8\n\\Rightarrow -4(3-n)=-n+8 \\Rightarrow 5n=20 \\Rightarrow \\hlg{n=4}",
         "zh": "比較 $x^{2}$ 係數得 $m=3-n$，比較 $x$ 係數得 $-4m=-n+8$；代入消去 $m$ 得 $5n=20\\Rightarrow n=4$（選項 A）。",
         "en": "Match $x^{2}$ ($m=3-n$) and $x$ ($-4m=-n+8$), giving $-4(3-n)=-n+8\\Rightarrow 5n=20\\Rightarrow n=4$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "C",
         "zh": "$-1$ 是 $m$ 的值（來自 $3-4=-1$），不是 $n$。",
         "en": "$-1$ is $m$, not $n$.",
         "nudge": {
          "zh": "這題要求的是 $n$，不是 $m$！",
          "en": "The question asks for $n$, not $m$."
         }
        },
        {
         "opt": "D",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "代入 $x=-4$ 可以一秒消走左邊的 $m$：$3(16)=n(-4)(-5)+8(-4)\\Rightarrow 48=20n-32\\Rightarrow n=4$。",
        "en": "Putting $x=-4$ kills $m$ immediately: $48=20n-32\\Rightarrow n=4$."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "代入 $x=-4$：$48=20n-32\\Rightarrow 20n=80\\Rightarrow n=4$。",
         "en": "Put $x=-4$: $48=20n-32\\Rightarrow n=4$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-m40",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-34",
      "source": "卷二選擇題 [HKDSE 2015 P2 Q5]",
      "stem": {
       "zh": "設 $p$ 及 $q$ 為常數。若 $x^{2} - px + q \\equiv (x + p)(x - 8) + 16$，則 $q =$",
       "en": "If $p$ and $q$ are constants such that $x^{2} - px + q \\equiv (x + p)(x - 8) + 16$, then $q =$"
      },
      "review": null,
      "options": {
       "A": "$-32$",
       "B": "$-16$",
       "C": "$4$",
       "D": "$16$"
      },
      "solution": {
       "concepts": [
        "ws03-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 比較 $x$ 係數求 $p$",
          "en": "Step 1 · Compare $x$-coefficients to find $p$"
         },
         "math": "\\text{R.H.S.}=x^{2}+(p-8)x+(-8p+16)\n-p=p-8 \\Rightarrow 2p=8 \\Rightarrow \\hl{p=4}",
         "zh": "展開右式得 $x^{2}+(p-8)x-8p+16$；比較兩邊 $x$ 項得 $-p=p-8\\Rightarrow p=4$。",
         "en": "Expand R.H.S. to $x^{2}+(p-8)x-8p+16$. Match $x$-coefficients: $-p=p-8\\Rightarrow p=4$."
        },
        {
         "title": {
          "zh": "第 2 步 · 比較常數項求 $q$",
          "en": "Step 2 · Compare constant terms to find $q$"
         },
         "math": "q=-8(4)+16 \\Rightarrow \\hlg{q=-16}",
         "zh": "代入 $p=4$ 比較常數項，得 $q=-32+16=-16$（選項 B）。",
         "en": "Match constant terms with $p=4$: $q=-8(4)+16=-16$ (option B)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "C",
         "zh": "$4$ 是 $p$ 的值，還差一步才算到 $q$。",
         "en": "$4$ is $p$, not $q$.",
         "nudge": {
          "zh": "記住用常數項 $q=-8p+16$ 算出 $q$。",
          "en": "Use $p=4$ to compute $q=-8p+16$."
         }
        },
        {
         "opt": "D",
         "zh": "只記得 $+16$，漏算了 $-8p$那一項。",
         "en": "Forgot the $-8p$ term in the constant $-8p+16$.",
         "nudge": {
          "zh": "展開 $(x+p)(x-8)$ 時常數項有 $-8p$ 呀！",
          "en": "Do not drop $-8p$ from $(x+p)(x-8)$."
         }
        }
       ],
       "tip": {
        "zh": "同一字母 $p$ 出現在左右兩邊時，比較 $x$ 係數比代值更好算！",
        "en": "When $p$ appears on both sides, equating $x$-coefficients is very clean."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "代值法：代 $x=8\\Rightarrow 64-8p+q=16$，代 $x=0\\Rightarrow q=-8p+16$，兩式聯立亦得 $q=-16$。",
         "en": "Put $x=8\\Rightarrow 64-8p+q=16$ and $x=0\\Rightarrow q=-8p+16$; subtracting eliminates $p$ to give $2q=-32\\Rightarrow q=-16$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m41",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-35",
      "source": "卷二選擇題 [HKDSE 2015 P2 Q5]",
      "stem": {
       "zh": "設 $h$ 及 $k$ 為常數。若 $x^{2} + 2hx + k \\equiv (x - 6)(x + 3h) + 48$，則 $k =$",
       "en": "If $h$ and $k$ are constants such that $x^{2} + 2hx + k \\equiv (x - 6)(x + 3h) + 48$, then $k =$"
      },
      "review": null,
      "options": {
       "A": "$-108$",
       "B": "$-60$",
       "C": "$6$",
       "D": "$48$"
      },
      "solution": {
       "concepts": [
        "ws03-c6"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 比較 $x$ 係數求 $h$",
          "en": "Step 1 · Compare $x$-coefficients to find $h$"
         },
         "math": "2h=3h-6 \\Rightarrow \\hl{h=6}",
         "zh": "右式 $x$ 項來自 $-6x+3hx=(3h-6)x$，比較左式 $2h$ 得 $2h=3h-6\\Rightarrow h=6$。",
         "en": "R.H.S. $x$-coeff is $3h-6$. Equating to $2h$ gives $h=6$."
        },
        {
         "title": {
          "zh": "第 2 步 · 比較常數項求 $k$",
          "en": "Step 2 · Compare constant terms to find $k$"
         },
         "math": "k=(-6)(3h)+48=-18(6)+48=\\hlg{-60}",
         "zh": "常數項為 $(-6)(3h)+48=-18(6)+48=-108+48=-60$（選項 B）。",
         "en": "Match constants: $k=-18h+48=-108+48=-60$ (option B)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "算成 $-18(6)=-108$ 後忘了加上旁邊的 $+48$！",
         "en": "Forgot to add $+48$ to $-108$.",
         "nudge": {
          "zh": "記得加上最後面的 $+48$：$-108+48=-60$。",
          "en": "Remember to add $+48$: $-108+48=-60$."
         }
        },
        {
         "opt": "C",
         "zh": "$6$ 是 $h$ 的值，不是 $k$。",
         "en": "$6$ is $h$, not $k$.",
         "nudge": {
          "zh": "還要再代進常數項算出 $k=-18h+48$。",
          "en": "Now plug $h=6$ into $k=-18h+48$."
         }
        },
        {
         "opt": "D",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "比較係數通常只要「讀係數」即可，連 $x^2$ 都不用寫出來。",
        "en": "Just match the coefficients of $x$ first, then the constants."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "代值法：$x=6\\Rightarrow 36+12h+k=48$，$x=0\\Rightarrow k=-18h+48$，消去 $h$ 得 $k=-60$。",
         "en": "Put $x=6$ and $x=0$ to form two linear equations in $h,k$, giving $k=-60$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m42",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-36",
      "source": "卷二選擇題 [HKDSE 2022 P2 Q3]",
      "stem": {
       "zh": "設 $m$ 及 $n$ 為常數。若 $(x + 2)^{2} + mx \\equiv (x - 8)(x + n) + 7n$，則 $m =$",
       "en": "If $m$ and $n$ are constants such that $(x + 2)^{2} + mx \\equiv (x - 8)(x + n) + 7n$, then $m =$"
      },
      "review": null,
      "options": {
       "A": "$-16$",
       "B": "$-12$",
       "C": "$-4$",
       "D": "$8$"
      },
      "solution": {
       "concepts": [
        "ws03-c6",
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先代 $x=0$（或比較常數項）求 $n$",
          "en": "Step 1 · Find $n$ from constant terms"
         },
         "math": "4=-8n+7n=-n \\Rightarrow \\hl{n=-4}",
         "zh": "比較常數項：$2^{2}=-8n+7n=-n$，直接得 $n=-4$。",
         "en": "Compare constant terms: $2^{2}=-8n+7n=-n$, so $n=-4$."
        },
        {
         "title": {
          "zh": "第 2 步 · 比較 $x$ 係數求 $m$",
          "en": "Step 2 · Compare $x$-coefficients to find $m$"
         },
         "math": "4+m=n-8=-4-8 \\Rightarrow \\hlg{m=-16}",
         "zh": "左式 $x$ 係數為 $4+m$（別漏 $(x+2)^2$ 的 $+4x$！），右式為 $n-8$，得 $m=-12-4=-16$（選項 A）。",
         "en": "Match $x$-coefficients: $4+m=n-8=-12$, so $m=-16$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "C",
         "zh": "$-4$ 是常數 $n$ 的值，不是題目要求的 $m$。",
         "en": "$-4$ is $n$, not $m$.",
         "nudge": {
          "zh": "用 $n=-4$ 繼續求出 $m$ 呀！",
          "en": "Use $n=-4$ to find $m$ next."
         }
        },
        {
         "opt": "D",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "常數項只有一個未知數 $n$，先看常數項就能開路；小心 $(x+2)^{2}$ 展開有 $+4x$。",
        "en": "Constants involve only $n$, so solve for $n$ first; remember $(x+2)^2$ has $+4x$."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "聰明代值：先 $x=0\\Rightarrow n=-4$，再 $x=8\\Rightarrow 10^{2}+8m=0+7(-4)\\Rightarrow 8m=-128\\Rightarrow m=-16$。",
         "en": "Put $x=0\\Rightarrow n=-4$, then $x=8\\Rightarrow 100+8m=-28\\Rightarrow m=-16$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-m43",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 3,
      "code": "LV3-06",
      "source": "卷二選擇題 [HKDSE 2022 P2 Q3]",
      "stem": {
       "zh": "設 $u$ 及 $v$ 為常數。若 $ux - (x + 4)^{2} \\equiv 3v - (x - v)(x + 1)$，則 $u =$",
       "en": "If $u$ and $v$ are constants such that $ux - (x + 4)^{2} \\equiv 3v - (x - v)(x + 1)$, then $u =$"
      },
      "review": null,
      "options": {
       "A": "$-5$",
       "B": "$-4$",
       "C": "$3$",
       "D": "$11$"
      },
      "solution": {
       "concepts": [
        "ws03-c6",
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先代 $x=0$（或比較常數項）求 $v$",
          "en": "Step 1 · Find $v$ from constant terms"
         },
         "math": "-16=3v-(-v)=4v \\Rightarrow \\hl{v=-4}",
         "zh": "左式常數項為 $-(4)^{2}=-16$，右式常數項為 $3v-(-v)(1)=4v$，得 $v=-4$。",
         "en": "Compare constants: $-16=3v-(-v)=4v\\Rightarrow v=-4$."
        },
        {
         "title": {
          "zh": "第 2 步 · 展開並比較 $x$ 係數求 $u$",
          "en": "Step 2 · Match $x$-coefficients to find $u$"
         },
         "math": "u-8=-(1-v)=v-1=-5\n\\Rightarrow \\hlg{u=3}",
         "zh": "左式 $x$ 係數為 $u-8$（記得負號入 $-(x^2+8x+16)$！），右式為 $-(1-v)=v-1=-5$，故 $u=3$（選項 C）。",
         "en": "Match $x$-coeffs: $u-8=-(1-v)=v-1=-5\\Rightarrow u=3$ (option C)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "B",
         "zh": "$-4$ 是常數 $v$ 的值，不是 $u$。",
         "en": "$-4$ is $v$, not $u$.",
         "nudge": {
          "zh": "題目要求的是 $u$！繼續用 $v=-4$ 比較 $x$ 係數。",
          "en": "Use $v=-4$ to find $u$."
         }
        },
        {
         "opt": "D",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "括號前是減號時（如 $-(x+4)^{2}$ 與 $-(x-v)(x+1)$），先在草稿紙寫出正括號再整齊變號最不易錯。",
        "en": "Expand inside brackets first before applying leading minus signs."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "代值法：$x=0\\Rightarrow v=-4$；再代 $x=-1$ 消去右邊積：$-u-9=-12\\Rightarrow u=3$。",
         "en": "Put $x=0\\Rightarrow v=-4$, then $x=-1\\Rightarrow -u-9=3(-4)\\Rightarrow u=3$."
        }
       ]
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m44",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-37",
      "source": "卷二選擇題 [HKDSE 2023 P2 Q5]",
      "stem": {
       "zh": "設 $a$ 及 $b$ 為常數。若 $(x + 4)(x + a) + 20 \\equiv x(x + b) + 2a(x + 4)$，則 $b =$",
       "en": "If $a$ and $b$ are constants such that $(x + 4)(x + a) + 20 \\equiv x(x + b) + 2a(x + 4)$, then $b =$"
      },
      "review": null,
      "options": {
       "A": "$-5$",
       "B": "$-1$",
       "C": "$5$",
       "D": "$9$"
      },
      "solution": {
       "concepts": [
        "ws03-c6",
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 一擊秒殺！代入 $x=-4$ 同時消去兩邊 $(x+4)$",
          "en": "Step 1 · Put $x=-4$ to wipe out BOTH $a$ brackets!"
         },
         "math": "\\xc{(0)}(-4+a)+20=-4(-4+b)+2a\\xc{(0)}\n20=16-4b \\Rightarrow 4b=-4 \\Rightarrow \\hlg{b=-1}",
         "zh": "左右兩邊都有 $(x+4)$ 乘著 $a$！只要代入 $x=-4$，$a$ 兩邊一起歸零，一步直取 $b=-1$（選項 B）！",
         "en": "Notice $(x+4)$ multiplies $a$ on BOTH sides! Putting $x=-4$ kills $a$ everywhere at once: $20=16-4b\\Rightarrow b=-1$ (option B)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "C",
         "zh": "$5$ 是常數 $a$，不是題目所求的 $b$。",
         "en": "$5$ is $a$, not $b$.",
         "nudge": {
          "zh": "題目要求的是 $b$，不是 $a$。",
          "en": "Solve for $b$, not $a$."
         }
        },
        {
         "opt": "D",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "看到左右兩邊出現同一個括號 $(x+4)$，立刻代 $x=-4$，一石二鳥！",
        "en": "When the exact same factor $(x+4)$ appears on both sides, put $x=-4$ to knock out both at once."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "比較係數：$4a+20=8a\\Rightarrow a=5$；$x$ 項 $4+a=b+2a\\Rightarrow 9=b+10\\Rightarrow b=-1$。",
         "en": "Compare coefficients: $4a+20=8a\\Rightarrow a=5$; $4+5=b+10\\Rightarrow b=-1$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m45",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-38",
      "source": "卷二選擇題 [HKDSE 2023 P2 Q5]",
      "stem": {
       "zh": "設 $c$ 及 $d$ 為常數。若 $(x + c)(x + 5) - 14 \\equiv x(x + d) - 2c(x + 1)$，則 $d =$",
       "en": "If $c$ and $d$ are constants such that $(x + c)(x + 5) - 14 \\equiv x(x + d) - 2c(x + 1)$, then $d =$"
      },
      "review": null,
      "options": {
       "A": "$-1$",
       "B": "$-2$",
       "C": "$2$",
       "D": "$11$"
      },
      "solution": {
       "concepts": [
        "ws03-c6",
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入 $x=0$ 消去 $d$ 並求 $c$",
          "en": "Step 1 · Put $x=0$ to find $c$"
         },
         "math": "5c-14=-2c \\Rightarrow 7c=14\n\\Rightarrow \\hl{c=2}",
         "zh": "代 $x=0$ 令 $x(x+d)$ 歸零，得 $5c-14=-2c\\Rightarrow c=2$。",
         "en": "Put $x=0$ to kill $x(x+d)$, giving $5c-14=-2c\\Rightarrow c=2$."
        },
        {
         "title": {
          "zh": "第 2 步 · 代入 $x=-1$ 及 $c=2$（或比 $x$ 係數）求 $d$",
          "en": "Step 2 · Find $d$ with $c=2$"
         },
         "math": "(1)(4)-14=(-1)(-1+d)-\\xc{0}\n-10=1-d \\Rightarrow \\hlg{d=11}",
         "zh": "再代 $x=-1$ 與 $c=2$，得 $-10=1-d\\Rightarrow d=11$（選項 D）。",
         "en": "Put $x=-1$ and $c=2$: $-10=1-d\\Rightarrow d=11$ (option D)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "B",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "C",
         "zh": "$2$ 是第一步算出的常數 $c$，不是 $d$。",
         "en": "$2$ is $c$, not $d$.",
         "nudge": {
          "zh": "記得再用 $c=2$ 算出 $d$！",
          "en": "Use $c=2$ to finish solving for $d$."
         }
        }
       ],
       "tip": {
        "zh": "比較係數一樣快：常數 $5c-14=-2c\\Rightarrow c=2$；$x$ 係數 $c+5=d-2c\\Rightarrow 7=d-4\\Rightarrow d=11$。",
        "en": "Compare coefficients: $5c-14=-2c\\Rightarrow c=2$; $c+5=d-2c\\Rightarrow d=11$."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "比較係數：$7=d-2(2)\\Rightarrow d=11$，兩法互證。",
         "en": "Comparing $x$-coefficients gives $2+5=d-4\\Rightarrow d=11$."
        }
       ]
      },
      "answer": "D",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-m46",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 3,
      "code": "LV3-07",
      "source": "卷二選擇題 [HKDSE 2023 P2 Q5]",
      "stem": {
       "zh": "設 $h$ 及 $k$ 為常數。若 $6 - (x + h)(x + 3) \\equiv 5h(x - 1) - x(x + k)$，則 $k =$",
       "en": "If $h$ and $k$ are constants such that $6 - (x + h)(x + 3) \\equiv 5h(x - 1) - x(x + k)$, then $k =$"
      },
      "review": null,
      "options": {
       "A": "$21$",
       "B": "$3$",
       "C": "$-3$",
       "D": "$-15$"
      },
      "solution": {
       "concepts": [
        "ws03-c6",
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入 $x=0$ 消去 $k$ 並求 $h$",
          "en": "Step 1 · Put $x=0$ to find $h$"
         },
         "math": "6-3h=-5h \\Rightarrow 2h=-6\n\\Rightarrow \\hl{h=-3}",
         "zh": "代 $x=0$ 令 $-x(x+k)$ 歸零，得 $6-3h=-5h\\Rightarrow h=-3$。",
         "en": "Put $x=0$ to kill $-x(x+k)$: $6-3h=-5h\\Rightarrow h=-3$."
        },
        {
         "title": {
          "zh": "第 2 步 · 代入 $x=1$ 及 $h=-3$ 求 $k$",
          "en": "Step 2 · Put $x=1$ and $h=-3$ to find $k$"
         },
         "math": "6-(1-3)(4)=5(-3)\\xc{(0)}-(1)(1+k)\n6+8=-1-k \\Rightarrow \\hlg{k=-15}",
         "zh": "代 $x=1$ 消去 $5h(x-1)$ 且代入 $h=-3$，得 $14=-1-k\\Rightarrow k=-15$（選項 D）。",
         "en": "Put $x=1$ and $h=-3$: $6-(-2)(4)=-1-k\\Rightarrow 14=-1-k\\Rightarrow k=-15$ (option D)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "B",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "C",
         "zh": "$-3$ 是常數 $h$ 的值，不是 $k$。",
         "en": "$-3$ is $h$, not $k$.",
         "nudge": {
          "zh": "這題要求的是 $k$，不是剛求出的 $h=-3$。",
          "en": "Finish solving for $k$ using $h=-3$."
         }
        }
       ],
       "tip": {
        "zh": "特別小心前面的負號：$-(1-3)(4)=-(-2)(4)=+8$！",
        "en": "Watch the double minus sign: $-(1-3)(4)=+8$."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "比較係數：$-(h+3)=5h-k\\Rightarrow 0=-15-k\\Rightarrow k=-15$。",
         "en": "Compare $x$-coefficients: $-(h+3)=5h-k\\Rightarrow k=-15$."
        }
       ]
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m47",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-39",
      "source": "卷二選擇題 [HKDSE 2017 P2 Q8]",
      "stem": {
       "zh": "設 $m$ 及 $n$ 為常數。若 $2x^{2} + m(x - 1) + 6 \\equiv mx(x + 2) + n(x - 2)$，則 $n =$",
       "en": "If $m$ and $n$ are constants such that $2x^{2} + m(x - 1) + 6 \\equiv mx(x + 2) + n(x - 2)$, then $n =$"
      },
      "review": null,
      "options": {
       "A": "$-3$",
       "B": "$-2$",
       "C": "$2$",
       "D": "$4$"
      },
      "solution": {
       "concepts": [
        "ws03-c6",
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先比 $x^{2}$ 係數求 $m$，再比常數項求 $n$",
          "en": "Step 1 · Compare $x^2$-term then constant"
         },
         "math": "\\hl{m=2}\n-m+6=-2n \\Rightarrow 4=-2n \\Rightarrow \\hlg{n=-2}",
         "zh": "兩邊 $x^{2}$ 係數立刻得 $m=2$；再對常數項 $-m+6=-2n$ 得 $4=-2n\\Rightarrow n=-2$（選項 B）。",
         "en": "Compare $x^2$-terms: $m=2$. Compare constants: $-2+6=-2n\\Rightarrow n=-2$ (option B)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "C",
         "zh": "$2$ 是常數 $m$ 的值，或者忘了 $-2n$ 前的負號。",
         "en": "$2$ is $m$ (or dropped minus sign in $-2n=4$).",
         "nudge": {
          "zh": "解 $4=-2n$ 時記得除以 $-2$ 得負數！",
          "en": "Solve $4=-2n$: dividing by $-2$ gives $-2$."
         }
        },
        {
         "opt": "D",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "遇到兩邊有 $x^{2}$ 項，$x^{2}$ 係數往往直接送出第一個常數！",
        "en": "Checking $x^2$-coefficients first often hands you the first constant immediately."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "代值法：代 $x=2$ 消去 $n$ 得 $8+m+6=8m\\Rightarrow m=2$；再代 $x=1$ 得 $n=-2$。",
         "en": "Put $x=2\\Rightarrow m=2$, then $x=1\\Rightarrow 8=6-n\\Rightarrow n=-2$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m48",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-40",
      "source": "卷二選擇題 [HKDSE 2017 P2 Q8]",
      "stem": {
       "zh": "設 $a$ 及 $b$ 為常數。若 $6x^{2} + a(x + 2) - 9 \\equiv 2ax(x + 2) + b(3x + 1)$，則 $b =$",
       "en": "If $a$ and $b$ are constants such that $6x^{2} + a(x + 2) - 9 \\equiv 2ax(x + 2) + b(3x + 1)$, then $b =$"
      },
      "review": null,
      "options": {
       "A": "$-9$",
       "B": "$-3$",
       "C": "$3$",
       "D": "$6$"
      },
      "solution": {
       "concepts": [
        "ws03-c6",
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入 $x=-2$ 同時消去兩邊含 $a$ 的括號",
          "en": "Step 1 · Put $x=-2$ to kill $a$ on both sides"
         },
         "math": "6(-2)^{2}+\\xc{0}-9=\\xc{0}+b(3(-2)+1)\n24-9=-5b \\Rightarrow 15=-5b \\Rightarrow \\hlg{b=-3}",
         "zh": "左右兩邊都有 $(x+2)$ 乘以 $a$！代 $x=-2$ 兩邊一起消去 $a$，直接得 $15=-5b\\Rightarrow b=-3$（選項 B）。",
         "en": "Since $(x+2)$ multiplies $a$ on BOTH sides, putting $x=-2$ kills $a$ everywhere: $15=-5b\\Rightarrow b=-3$ (option B)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "C",
         "zh": "$3$ 是常數 $a$（來自 $2a=6$），不是 $b$。",
         "en": "$3$ is $a$, not $b$.",
         "nudge": {
          "zh": "這題要求的是 $b$，不是 $a$。",
          "en": "Solve for $b$, not $a$."
         }
        },
        {
         "opt": "D",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "兩邊同見 $(x+2)$ 乘著不需要的 $a$，代 $x=-2$ 一秒秒殺！",
        "en": "Whenever $(x+2)$ guards $a$ on both sides, $x=-2$ solves the other unknown instantly."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "比較係數：$6=2a\\Rightarrow a=3$；常數項 $2a-9=b\\Rightarrow 6-9=-3$。",
         "en": "Compare coefficients: $2a=6\\Rightarrow a=3$; $2(3)-9=b\\Rightarrow b=-3$."
        }
       ]
      },
      "answer": "B",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-m49",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 3,
      "code": "LV3-08",
      "source": "卷二選擇題 [HKDSE 2017 P2 Q8]",
      "stem": {
       "zh": "設 $u$ 及 $v$ 為常數。若 $3x^{2} - u(x - 3) - 18 \\equiv v(x + 3) - ux(x + 4)$，則 $v =$",
       "en": "If $u$ and $v$ are constants such that $3x^{2} - u(x - 3) - 18 \\equiv v(x + 3) - ux(x + 4)$, then $v =$"
      },
      "review": null,
      "options": {
       "A": "$-3$",
       "B": "$-6$",
       "C": "$-9$",
       "D": "$-15$"
      },
      "solution": {
       "concepts": [
        "ws03-c6",
        "ws03-c7"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 先比 $x^{2}$ 項求 $u$，再比常數項求 $v$",
          "en": "Step 1 · Compare $x^2$-term then constant"
         },
         "math": "3=-u \\Rightarrow \\hl{u=-3}\n3u-18=3v \\Rightarrow 3(-3)-18=3v \\Rightarrow \\hlg{v=-9}",
         "zh": "比較 $x^{2}$ 係數得 $3=-u\\Rightarrow u=-3$；比較常數項 $-u(-3)-18=3v$，代入 $u=-3$ 得 $-27=3v\\Rightarrow v=-9$（選項 C）。",
         "en": "Match $x^{2}$ ($u=-3$) and constants ($3u-18=3v$), giving $-27=3v\\Rightarrow v=-9$ (option C)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "$-3$ 是常數 $u$ 的值，不是 $v$。",
         "en": "$-3$ is $u$, not $v$.",
         "nudge": {
          "zh": "這題要求的是 $v$，再用 $u=-3$ 比較常數項。",
          "en": "Use $u=-3$ in $3u-18=3v$ to get $v$."
         }
        },
        {
         "opt": "B",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "D",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "特別留意 $-u(x-3)$ 的常數項是 $(-u)(-3)=+3u$（負負得正）！",
        "en": "Watch the double minus sign in $-u(-3)=+3u$."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "代值法：代 $x=-3$ 消去 $v$ 得 $u=-3$；代 $x=3$ 消去左邊 $(x-3)$ 得 $9=6v+63\\Rightarrow v=-9$。",
         "en": "Put $x=-3\\Rightarrow u=-3$, then $x=3\\Rightarrow 9=6v+63\\Rightarrow v=-9$."
        }
       ]
      },
      "answer": "C",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m50",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-41",
      "source": "卷二選擇題 [HKDSE 2021 P2 Q6]",
      "stem": {
       "zh": "設 $a$、$b$ 及 $c$ 為非零常數。若 $a(x + 9) + b(2x + 9) \\equiv c(x + 8)$，則 $a : b =$",
       "en": "If $a, b$ and $c$ are non-zero constants such that $a(x + 9) + b(2x + 9) \\equiv c(x + 8)$, then $a : b =$"
      },
      "review": null,
      "options": {
       "A": "$1 : 2$",
       "B": "$1 : 7$",
       "C": "$2 : 1$",
       "D": "$7 : 1$"
      },
      "solution": {
       "concepts": [
        "ws03-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入 $x=-8$ 消去右邊的 $c$",
          "en": "Step 1 · Put $x=-8$ to kill $c$"
         },
         "math": "a(-8+9)+b(2(-8)+9)=c\\xc{(-8+8)}\n\\Rightarrow a-7b=0",
         "zh": "只要代 $x=-8$ 令 $(x+8)=0$，第三個常數 $c$ 就整塊消失，直接得 $a-7b=0$。",
         "en": "Put $x=-8$ so $(x+8)=0$ eliminates $c$, leaving $a-7b=0$."
        },
        {
         "title": {
          "zh": "第 2 步 · 寫成分數形式讀出 $a : b$",
          "en": "Step 2 · Rewrite as a fraction to read $a : b$"
         },
         "math": "a=7b \\Rightarrow \\frac{a}{b}=\\frac{7}{1}\n\\Rightarrow \\hlg{a:b=7:1}",
         "zh": "寫成 $\\frac{a}{b}=\\frac{7}{1}$，所以 $a:b=7:1$（選項 D）。",
         "en": "Rewrite as $\\frac{a}{b}=\\frac{7}{1}$, giving $a:b=7:1$ (option D)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "B",
         "zh": "把 $a=7b$ 倒轉讀成了 $1:7$！",
         "en": "Reversed $a=7b$ into $1:7$.",
         "nudge": {
          "zh": "若 $a=7b$，取 $b=1$ 得 $a=7$，那麼 $a:b$ 是 $7:1$ 定 $1:7$？",
          "en": "Test $b=1 \\Rightarrow a=7$ in $a=7b$: so $a:b=7:1$."
         }
        },
        {
         "opt": "C",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "三常數只需比兩者時，直接代值消去多餘那一個（$c$）！",
        "en": "Eliminate the unwanted constant $c$ with one substitution ($x=-8$)."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "比較係數：$c=a+2b$ 且 $9a+9b=8c=8(a+2b)\\Rightarrow a=7b\\Rightarrow a:b=7:1$。",
         "en": "Compare coefficients: $c=a+2b$ and $9a+9b=8(a+2b)\\Rightarrow a=7b$."
        }
       ]
      },
      "answer": "D",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m51",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-42",
      "source": "卷二選擇題 [HKDSE 2021 P2 Q6]",
      "stem": {
       "zh": "設 $a$、$b$ 及 $c$ 為非零常數。若 $2a(x - 2) + b(x + 2) \\equiv c(x - 1)$，則 $a : b =$",
       "en": "If $a, b$ and $c$ are non-zero constants such that $2a(x - 2) + b(x + 2) \\equiv c(x - 1)$, then $a : b =$"
      },
      "review": null,
      "options": {
       "A": "$1 : 2$",
       "B": "$2 : 3$",
       "C": "$2 : 1$",
       "D": "$3 : 2$"
      },
      "solution": {
       "concepts": [
        "ws03-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 代入 $x=1$ 消去 $c$",
          "en": "Step 1 · Put $x=1$ to kill $c$"
         },
         "math": "2a(1-2)+b(1+2)=c\\xc{(1-1)}\n\\Rightarrow -2a+3b=0",
         "zh": "代入 $x=1$ 令右邊 $(x-1)=0$，剩 $-2a+3b=0$，即 $2a=3b$。",
         "en": "Put $x=1$ to zero out $c(x-1)$, leaving $-2a+3b=0$, so $2a=3b$."
        },
        {
         "title": {
          "zh": "第 2 步 · 寫成 $\\frac{a}{b}$ 讀出 $a : b$",
          "en": "Step 2 · Rewrite as $\\frac{a}{b}$ for $a : b$"
         },
         "math": "\\frac{a}{b}=\\frac{3}{2} \\Rightarrow \\hlg{a:b=3:2}",
         "zh": "把 $2a=3b$ 轉成 $\\frac{a}{b}=\\frac{3}{2}$，得 $a:b=3:2$（選項 D）。",
         "en": "Convert $2a=3b$ into $\\frac{a}{b}=\\frac{3}{2}$, so $a:b=3:2$ (option D)."
        }
       ],
       "traps": [
        {
         "opt": "A",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "B",
         "zh": "看到 $2a=3b$ 時直接抄錯成 $2:3$。",
         "en": "Misread $2a=3b$ as $2:3$.",
         "nudge": {
          "zh": "不要直接抄係數！試寫成分數 $\\frac{a}{b}=\\frac{?}{?}$，或代入 $a=3,b=2$ 檢查。",
          "en": "Write as $\\frac{a}{b}=\\frac{3}{2}$ or check $2(3)=3(2)$."
         }
        },
        {
         "opt": "C",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "避免「2:3 vs 3:2」錯覺的唯一法則：永遠先寫成分數 $\\frac{a}{b}$！",
        "en": "Always rearrange to a fraction $\\frac{a}{b}$ to avoid reversing ratios."
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "比較係數：$c=2a+b$ 且 $-4a+2b=-c\\Rightarrow -4a+2b=-2a-b\\Rightarrow 3b=2a\\Rightarrow a:b=3:2$。",
         "en": "Compare coefficients: $c=2a+b$ and $-4a+2b=-(2a+b)\\Rightarrow 2a=3b$."
        }
       ]
      },
      "answer": "D",
      "verify": "checked"
     }
    ],
    [
     {
      "id": "eph-ws03-m52",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 2,
      "code": "LV2-43",
      "source": "卷二選擇題 [HKDSE 2013 P2 Q8]",
      "stem": {
       "zh": "設 $a$、$b$ 及 $c$ 為非零常數。若 $x(x + 4a) + a \\equiv x^{2} + 3(bx + c)$，則 $a : b : c =$",
       "en": "If $a, b$ and $c$ are non-zero constants such that $x(x + 4a) + a \\equiv x^{2} + 3(bx + c)$, then $a : b : c =$"
      },
      "review": null,
      "options": {
       "A": "$3 : 4 : 1$",
       "B": "$3 : 4 : 9$",
       "C": "$4 : 3 : 12$",
       "D": "$12 : 9 : 4$"
      },
      "solution": {
       "concepts": [
        "ws03-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 展開並比較係數，寫出各字母的比例",
          "en": "Step 1 · Compare coefficients for $a:b$ and $a:c$"
         },
         "math": "4a=3b \\Rightarrow \\frac{a}{b}=\\frac{3}{4}\na=3c \\Rightarrow \\frac{a}{c}=\\frac{3}{1}",
         "zh": "兩邊展開分別得 $4a=3b$ 及 $a=3c$，因此 $a:b=3:4$ 且 $a:c=3:1$。",
         "en": "Comparing $x$-terms and constants gives $4a=3b$ ($a:b=3:4$) and $a=3c$ ($a:c=3:1$)."
        },
        {
         "title": {
          "zh": "第 2 步 · 連比 $a$ 的份數相同，直接合寫",
          "en": "Step 2 · Combine into $a : b : c$"
         },
         "math": "a:b:c=\\hlg{3:4:1}",
         "zh": "兩組比例中 $a$ 都是 $3$ 份，直接合併成 $a:b:c=3:4:1$（選項 A）！",
         "en": "Since $a$ is $3$ parts in both ratios, combine directly into $a:b:c=3:4:1$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "C",
         "zh": "把 $4a=3b$ 錯讀成 $4:3$，把兩個比都倒反了。",
         "en": "Reversed $4a=3b$ as $a:b=4:3$.",
         "nudge": {
          "zh": "若 $a=4, b=3$ 代入 $4a=3b$ 會得 $16=9$ 不成立！先寫 $\\frac{a}{b}=\\frac{3}{4}$。",
          "en": "Test $a=4,b=3$ in $4a=3b$: $16\\neq 9$. Rearrange to $\\frac{a}{b}=\\frac{3}{4}$."
         }
        },
        {
         "opt": "D",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "求連比最快方法：亦可直接設 $c=1\\Rightarrow a=3\\Rightarrow b=4$，一眼即出 $3:4:1$！",
        "en": "Shortcut: set $c=1$, giving $a=3$ and $b=4$, so $3:4:1$ immediately!"
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "設 $c=1$ 驗算：由 $a=3c$ 得 $a=3$，由 $4a=3b$ 得 $b=4$，故 $a:b:c=3:4:1$。",
         "en": "Set $c=1 \\Rightarrow a=3 \\Rightarrow 3b=12 \\Rightarrow b=4$, so $a:b:c=3:4:1$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     },
     {
      "id": "eph-ws03-m53",
      "type": "mc",
      "topic": "ws03",
      "unit": 3,
      "subtopic": "formulas-and-identities",
      "difficulty": 3,
      "code": "LV3-09",
      "source": "卷二選擇題 [HKDSE 2013 P2 Q8]",
      "stem": {
       "zh": "設 $a$、$b$ 及 $c$ 為非零常數。若 $4a - x(x - 2a) \\equiv 3(bx + c) - x^{2}$，則 $a : b : c =$",
       "en": "If $a, b$ and $c$ are non-zero constants such that $4a - x(x - 2a) \\equiv 3(bx + c) - x^{2}$, then $a : b : c =$"
      },
      "review": null,
      "options": {
       "A": "$3 : 2 : 4$",
       "B": "$4 : 6 : 3$",
       "C": "$6 : 9 : 8$",
       "D": "$12 : 8 : 9$"
      },
      "solution": {
       "concepts": [
        "ws03-c8"
       ],
       "steps": [
        {
         "title": {
          "zh": "第 1 步 · 展開並比較 $x$ 係數與常數項",
          "en": "Step 1 · Compare $x$-term and constant term"
         },
         "math": "2a=3b \\Rightarrow \\frac{a}{b}=\\frac{3}{2}\n4a=3c \\Rightarrow \\frac{a}{c}=\\frac{3}{4}",
         "zh": "小心左邊 $-x(-2a)=+2ax$！比較得 $2a=3b$（即 $a:b=3:2$）及 $4a=3c$（即 $a:c=3:4$）。",
         "en": "Watch $-x(-2a)=+2ax$! Comparing gives $2a=3b$ ($a:b=3:2$) and $4a=3c$ ($a:c=3:4$)."
        },
        {
         "title": {
          "zh": "第 2 步 · 合併連比 $a : b : c$",
          "en": "Step 2 · Combine into $a : b : c$"
         },
         "math": "a:b:c=\\hlg{3:2:4}",
         "zh": "兩組比例中 $a$ 都是 $3$ 份，直接合併成 $a:b:c=3:2:4$（選項 A）。",
         "en": "Since $a$ is $3$ parts in both, combine into $a:b:c=3:2:4$ (option A)."
        }
       ],
       "traps": [
        {
         "opt": "B",
         "zh": "把 $2a=3b$ 錯讀成 $2:3$ 且倒反了 $a:c$。",
         "en": "Reversed both ratios from $2a=3b$ and $4a=3c$.",
         "nudge": {
          "zh": "若直接試選項 A：代 $a=3,b=2,c=4$ 進 $2a=3b$ 和 $4a=3c$ 看是否成立！",
          "en": "Plug $a=3,b=2,c=4$ into $2a=3b$ and $4a=3c$ to verify."
         }
        },
        {
         "opt": "C",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        },
        {
         "opt": "D",
         "zh": "展開或代值計算時出錯（係數或正負號對錯位置或漏了負號）。",
         "en": "Arithmetic or sign error while expanding or substituting.",
         "nudge": {
          "zh": "試重算一遍代值時的平方與負負得正，或換另一個 $x$ 值再試一次。",
          "en": "Recheck squares and minus signs carefully, or test another value of $x$."
         }
        }
       ],
       "tip": {
        "zh": "亦可用 MC 偷步：直接設 $a=3$，算出 $b=2, c=4$，三秒鎖定答案 A！",
        "en": "MC shortcut: set $a=3$ to get $b=2$ and $c=4$, so $3:2:4$ in three seconds!"
       },
       "alt": [
        {
         "name": {
          "zh": "另一種做法（互驗）",
          "en": "Alternative method"
         },
         "zh": "設 $a=3$：$3b=6\\Rightarrow b=2$ 且 $3c=12\\Rightarrow c=4$，即 $a:b:c=3:2:4$。",
         "en": "Set $a=3$: $3b=6\\Rightarrow b=2$ and $3c=12\\Rightarrow c=4$."
        }
       ]
      },
      "answer": "A",
      "verify": "checked"
     }
    ]
   ]
  }
 ],
 "stats": {
  "mc": 69,
  "long": 59,
  "cards": 8,
  "pages": 24
 }
};
