/* 自學追上站 LaTeX 體檢：用真正的 KaTeX 逐條解析所有數學式
 * 用法： node tools/learn_katex_check.js
 * 覆蓋：data/learn/bank.json、concepts.json、solutions.json
 *       （題幹、選項、parts、概念卡 math 與內文 $...$、每步 math／why、traps、tip）
 * 任何一條解析失敗 → 非 0 退出（發佈閘門會擋住）
 *
 * 這支是 tools/katex_check.js 的 learn 版（每日站的檢查器不動）。
 */
const fs = require("fs");
const path = require("path");
const katex = require("katex");
const math = require("../assets/learn-math.js");

const root = path.join(__dirname, "..");
const dataDir = path.join(root, "data", "learn");
const bank = JSON.parse(fs.readFileSync(path.join(dataDir, "bank.json"), "utf8"));
const concepts = JSON.parse(fs.readFileSync(path.join(dataDir, "concepts.json"), "utf8"));
const solutions = JSON.parse(fs.readFileSync(path.join(dataDir, "solutions.json"), "utf8")).solutions || {};
const checks = (JSON.parse(fs.readFileSync(path.join(dataDir, "checks.json"), "utf8")).checks) || {};

let errors = 0;
let checked = 0;

function check(tex, where, inlineSource = false) {
  if (!tex) return;
  checked++;
  try {
    katex.renderToString(math.math(tex), {
      throwOnError: true, strict: false, displayMode: false,
      trust: inlineSource ? math.inlineTrust : true
    });
  } catch (e) {
    console.log("[ERROR] " + where);
    console.log("        source: " + tex);
    console.log("        reason: " + String(e.message).split("\n")[0]);
    errors++;
  }
}

/* 與畫面使用同一組行內數式／貨幣片段，保留原始欄位及字元位置。 */
function inlineTex(s, where) {
  const parsed = math.inline(s);
  parsed.errors.forEach(error => {
    console.log("[ERROR] " + where + " @" + error.offset + ": " + error.message);
    errors++;
  });
  return parsed.tokens.filter(token => token.kind === "math");
}

/* 純文字欄位（無 $ 又無任何 LaTeX 特徵）不要當成數學渲染 ——
   否則中文解說／①② 之類會被丟進 KaTeX，產生一堆無意義的
   「No character metrics for '①'」警告。真正的數學欄位（math、highlight）
   仍然一定會被檢查，所以不會漏。 */
const TEX_HINT = /[\\^_{}]/;
/* 一個欄位：含 $ 只驗 $...$ 片段；否則有 LaTeX 特徵才整串當 LaTeX */
function checkField(v, where) {
  if (!v) return;
  const s = String(v);
  if (s.indexOf("$") >= 0) { inlineTex(s, where).forEach(token => check(token.value, `${where} @${token.start}`, true)); return; }
  if (!TEX_HINT.test(s)) return;          // 純文字（中文解說、標題）→ 不是數學
  check(s, where);
}

function checkText(value, where) {
  if (typeof value === "string") { checkField(value, where); return; }
  if (value) ["text", "zh", "en"].forEach(key => checkField(value[key], `${where}.${key}`));
}

function checkDivision(division, where) {
  if (!division) return;
  check(division.divisor, where + " divisor");
  ["zh", "en"].forEach(lang => checkField((division.caption || {})[lang], where + " caption " + lang));
  ["dividend", "quotient"].forEach(key => division[key].forEach((cell, i) => check(cell, where + " " + key + i)));
  division.rounds.forEach((round, i) => {
    check(round.term, where + " term " + i);
    ["product", "remainder"].forEach(key => round[key].forEach((cell, j) => check(cell, where + " round " + i + " " + key + j)));
  });
}

// ── 題庫 ──
bank.questions.forEach((q) => {
  checkText(q.stem, `${q.id} · stem`);
  ["A", "B", "C", "D"].forEach((L) => {
    if (q.options && q.options[L]) checkField(q.options[L], `${q.id} · option ${L}`);
  });
  (q.parts || []).forEach((p, i) => checkText(p, `${q.id} · part ${i + 1}`));
});

// ── 概念卡 ──
(concepts.cards || []).forEach((c) => {
  ["zh", "en"].forEach((lang) => {
    ["body", "warn", "goal"].forEach((key) => checkField(c[key] && c[key][lang], `${c.id} · ${key}.${lang}`));
    if (c.recall) {
      ["prompt", "explanation"].forEach((key) => checkField(c.recall[key][lang], `${c.id} · recall.${key}.${lang}`));
      c.recall.options.forEach((o, i) => checkField(o[lang], `${c.id} · recall option ${i}.${lang}`));
    }
  });
  if (c.recall) c.recall.options.forEach((o, i) => { if (o.math) check(o.math, `${c.id} · recall math ${i}`); });
  if (c.crossExample) {
    [...c.crossExample.factors, ...c.crossExample.products, c.crossExample.sum].forEach((m, i) => check(m, `${c.id} · cross example ${i}`));
  }
  checkDivision(c.division, c.id + " division");
  if (c.align) {
    ["zh", "en"].forEach((lang) => checkField(c.align.caption && c.align.caption[lang], `${c.id} · align.caption.${lang}`));
    [...(c.align.rows || []), ...(c.align.result ? [c.align.result] : [])].forEach((r, ri) => {
      if (r.tag) check(r.tag, `${c.id} · align.row[${ri}].tag`);
      (r.cols || []).forEach((col, ci) => { if (col) check(col, `${c.id} · align.row[${ri}].col[${ci}]`); });
    });
  }
  if (c.translate) {
    ["zh", "en"].forEach((lang) => checkField(c.translate.caption && c.translate.caption[lang], `${c.id} · translate.caption.${lang}`));
    (c.translate.rows || []).forEach((r, ri) => {
      ["zh", "en"].forEach((lang) => checkField(r.clue && r.clue[lang], `${c.id} · translate.row[${ri}].${lang}`));
      if (r.math) check(r.math, `${c.id} · translate.row[${ri}].math`);
    });
  }
  (c.math || []).forEach((t, i) => check(t, `${c.id} · math[${i + 1}]`));
  checkText(c.title, `${c.id} · title`);
  /* 重點框（選填 box 欄位）：有自己的 math 陣列，一樣要逐條解析 */
  if (c.box) {
    (c.box.math || []).forEach((t, i) => check(t, `${c.id} · box.math[${i + 1}]`));
    checkText(c.box, `${c.id} · box`);
    checkText(c.box.title, `${c.id} · box.title`);
  }
});

// ── 題解 ──
Object.keys(solutions).forEach((qid) => {
  const s = solutions[qid];
  const sol = s.solution || {};
  ["zh", "en"].forEach((lang) => {
    (sol.steps || []).forEach((st, i) => checkField(st[lang], `${qid} · step ${i + 1}.${lang}`));
    (sol.traps || []).forEach((t, i) => checkField(t[lang], `${qid} · trap ${i}.${lang}`));
    (sol.alt || []).forEach((a, i) => checkField(a[lang], `${qid} · alternative ${i}.${lang}`));
    ["tip", "reflect"].forEach((key) => checkField(sol[key] && sol[key][lang], `${qid} · ${key}.${lang}`));
  });
  (sol.steps || []).forEach((st, i) => {
    const tag = `${qid} · step ${i + 1}`;
    // formulaBlock renders each explicit line independently.
    String(st.math || "").split(/\r?\n/).forEach((line, i) => {
      if (line.trim()) check(line.trim(), tag + " math line " + (i + 1));
    });
    (st.highlight || []).forEach((h, j) => check(h, `${tag} highlight[${j + 1}]`));
    checkText(st.title, tag + " title");
    checkDivision(st.division, tag + " division");
    if (st.align) {
      ["zh", "en"].forEach((lang) => checkField(st.align.caption && st.align.caption[lang], `${tag} align.caption.${lang}`));
      [...(st.align.rows || []), ...(st.align.result ? [st.align.result] : [])].forEach((r, ri) => {
        if (r.tag) check(r.tag, `${tag} align.row[${ri}].tag`);
        (r.cols || []).forEach((col, ci) => { if (col) check(col, `${tag} align.row[${ri}].col[${ci}]`); });
      });
    }
    if (st.translate) {
      ["zh", "en"].forEach((lang) => checkField(st.translate.caption && st.translate.caption[lang], `${tag} translate.caption.${lang}`));
      (st.translate.rows || []).forEach((r, ri) => {
        ["zh", "en"].forEach((lang) => checkField(r.clue && r.clue[lang], `${tag} translate.row[${ri}].${lang}`));
        if (r.math) check(r.math, `${tag} translate.row[${ri}].math`);
      });
    }
    if (st.think) {
      ["zh", "en"].forEach((lang) => {
        checkField(st.think.prompt && st.think.prompt[lang], `${tag} think.prompt.${lang}`);
        if (st.think.confirm) checkField(st.think.confirm[lang], `${tag} think.confirm.${lang}`);
      });
      (st.think.options || []).forEach((o, oi) => {
        if (o.math) check(o.math, `${tag} think.opt[${oi}].math`);
        ["zh", "en"].forEach((lang) => {
          checkField(o[lang], `${tag} think.opt[${oi}].${lang}`);
          if (o.hint) checkField(o.hint[lang], `${tag} think.opt[${oi}].hint.${lang}`);
        });
      });
    }
  });
  (sol.traps || []).forEach((t) => {
    if (t.nudge) ["zh", "en"].forEach((lang) => checkField(t.nudge[lang], `${qid} · trap ${t.opt} nudge.${lang}`));
  });
  (sol.alt || []).forEach((alternative, i) => checkText(alternative.name, `${qid} · alternative ${i}.name`));
  if (sol.anim) {
    checkText(sol.anim.intro, `${qid} · anim.intro`);
    (sol.anim.steps || []).forEach((ast, ai) => {
      ["zh", "en"].forEach((lang) => checkField(ast[lang], `${qid} · anim.step[${ai}].${lang}`));
      (ast.mathLines || []).forEach((ml, mi) => check(ml, `${qid} · anim.step[${ai}].mathLines[${mi}]`));
    });
  }
  const q = bank.questions.find((x) => x.id === qid);
  const isMc = q && q.type === "mc";
  if (isMc && !["A", "B", "C", "D"].includes(s.answer)) {
    console.log(`[ERROR] ${qid} · invalid answer ${s.answer}`);
    errors++;
  }
});

// ── 長題答案核對的選項（純數式）──
Object.keys(checks).forEach((qid) => {
  (checks[qid] || []).forEach((it, i) => {
    (it.options || []).forEach((o, j) => {
      checkField(o, `${qid} · check[${i + 1}] option ${"ABCD"[j] || j + 1}`);
    });
  });
});

console.log(`checked ${checked} LaTeX fragment(s) across ${bank.questions.length} questions, ` +
            `${(concepts.cards || []).length} concept cards, ${Object.keys(solutions).length} solutions ` +
            `and ${Object.keys(checks).length} long-question checks`);
console.log(errors ? `${errors} LaTeX problem(s)` : "all LaTeX renders cleanly");
process.exit(errors ? 1 : 0);
