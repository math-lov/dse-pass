const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { spawnSync } = require("node:child_process");
const { JSDOM } = require("jsdom");
const katex = require("katex");
const math = require("../assets/learn-math.js");
const root = path.join(__dirname, "..");
const solutions = JSON.parse(fs.readFileSync(path.join(root, "data/learn/solutions.json"))).solutions;

test("mixed prose currency and inline maths retain separate meanings and source offsets", () => {
  const source = String.raw`Cost \$53 plus \$34; let $x=2$ and $y=3$.`;
  const result = math.inline(source);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.tokens.filter(t => t.kind === "currency").map(t => t.value), ["$", "$"]);
  assert.deepEqual(result.tokens.filter(t => t.kind === "math").map(t => t.value), ["x=2", "y=3"]);
  for (const token of result.tokens) {
    const raw = source.slice(token.start, token.end);
    assert.equal(raw, token.kind === "math" ? "$" + token.value + "$" : token.kind === "currency" ? "\\$" : token.value);
  }
});

test("both real currency regressions yield exactly four maths fragments and valid KaTeX", () => {
  for (const [qid, amount] of [["eph-ws02-m19", "27"], ["eph-ws02-m20", "75"]]) {
    const result = math.inline(solutions[qid].solution.steps[4].zh);
    assert.deepEqual(result.errors, []);
    const formulas = result.tokens.filter(t => t.kind === "math");
    assert.equal(formulas.length, 4);
    assert.equal(formulas[3].value, "\\$" + amount);
    assert.ok(formulas.every(t => !t.value.includes("\u0001")));
    formulas.forEach(t => assert.doesNotThrow(() => katex.renderToString(math.math(t.value), {
      throwOnError: true, strict: false, trust: math.inlineTrust,
    })));
  }
});

test("unmatched dollar is diagnosed at its source position and preserved for display", () => {
  const source = "Text $x+1";
  const result = math.inline(source);
  assert.deepEqual(result.errors, [{ offset: 5, message: "unbalanced $ delimiters" }]);
  assert.deepEqual(result.tokens, [{ kind: "text", value: source, start: 0, end: source.length }]);
});

test("escaped dollar inside maths never closes a formula", () => {
  const result = math.inline(String.raw`Total $\$27+\$3$; remaining \$5.`);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.tokens.filter(t => t.kind === "math").map(t => t.value), [String.raw`\$27+\$3`]);
  assert.equal(result.tokens.filter(t => t.kind === "currency").length, 1);
});

test("dollars inside a braced text command do not close the surrounding formula", () => {
  const result = math.inline(String.raw`Example $\text{a $x$ b}$ ends.`);
  assert.deepEqual(result.errors, []);
  const formulas = result.tokens.filter(t => t.kind === "math");
  assert.deepEqual(formulas.map(t => t.value), [String.raw`\text{a $x$ b}`]);
  assert.doesNotThrow(() => katex.renderToString(formulas[0].value, { throwOnError: true }));
});

test("all five highlights transform consistently, including nested fractions", () => {
  const classes = { hl: "hlk", hlw: "hlw", hlg: "hlg", xf: "xf", xc: "xc" };
  for (const [marker, cls] of Object.entries(classes)) {
    assert.equal(math.math("\\" + marker + "{x}"), "\\htmlClass{" + cls + "}{x}");
  }
  const source = String.raw`\hlg{\frac{1}{2}+\xf{x}}`;
  assert.equal(math.math(source), String.raw`\htmlClass{hlg}{\frac{1}{2}+\htmlClass{xf}{x}}`);
  assert.doesNotThrow(() => katex.renderToString(math.math(source), { throwOnError: true, strict: false, trust: true }));
});

test("escaped braces and backslash commands do not corrupt highlight pairing", () => {
  assert.equal(math.math(String.raw`\hl{\{x}+\hlg{y}`), String.raw`\htmlClass{hlk}{\{x}+\htmlClass{hlg}{y}`);
  assert.equal(math.math(String.raw`\\hl{x}`), String.raw`\\hl{x}`);
  assert.equal(math.math(String.raw`\hl{unclosed`), String.raw`\hl{unclosed`);
  assert.throws(() => katex.renderToString(math.math(String.raw`\hl{unclosed`), { throwOnError: true }));
});

test("outer delimiters are stripped once for the shared maths preparation", () => {
  for (const source of [" $x+1$ ", String.raw`\(x+1\)`, String.raw`\[x+1\]`]) {
    assert.equal(math.math(source), "x+1");
  }
});

test("inline trust permits only the known highlight classes", () => {
  assert.equal(math.inlineTrust({ command: "\\htmlClass", class: "hlg" }), true);
  assert.equal(math.inlineTrust({ command: "\\htmlClass", class: "other" }), false);
  assert.equal(math.inlineTrust({ command: "\\href", url: "https://example.com" }), false);
  assert.equal(math.inlineTrust({ command: "\\htmlStyle", style: "color:red" }), false);
});

test("the checker reports an invalid bilingual-step field once with a source offset", () => {
  // Child-process fixture: override one read in memory without writing a source file.
  const script = String.raw`
    const fs = require('fs'), path = require('path');
    const original = fs.readFileSync;
    const target = path.resolve('data/learn/solutions.json');
    fs.readFileSync = function(file, ...args) {
      const value = original.call(this, file, ...args);
      if (typeof file !== 'string' || path.resolve(file) !== target) return value;
      const data = JSON.parse(value);
      const first = Object.values(data.solutions)[0];
      first.solution.steps[0].zh = 'Probe $\\invalidArchitectureProbe$';
      return JSON.stringify(data);
    };
    require('./tools/learn_katex_check.js');
  `;
  const result = spawnSync(process.execPath, ["-e", script], { cwd: root, encoding: "utf8" });
  assert.equal(result.status, 1);
  assert.equal((result.stdout.match(/\[ERROR\]/g) || []).length, 1, result.stdout);
  assert.match(result.stdout, /step 1\.zh @6/);
  assert.match(result.stdout, /1 LaTeX problem\(s\)/);
});

test("the checker covers bilingual stems, parts, alternative names and box titles", () => {
  const script = String.raw`
    const fs = require('fs'), path = require('path');
    const kind = process.argv[1];
    const filename = kind === 'stem' || kind === 'part' ? 'bank' : kind === 'alternative' ? 'solutions' : 'concepts';
    const target = path.resolve('data/learn/' + filename + '.json');
    const original = fs.readFileSync;
    fs.readFileSync = function(file, ...args) {
      const value = original.call(this, file, ...args);
      if (typeof file !== 'string' || path.resolve(file) !== target) return value;
      const data = JSON.parse(value), invalid = 'Probe $\\invalidArchitectureProbe$';
      if (kind === 'stem') data.questions[0].stem.en = invalid;
      if (kind === 'part') data.questions[0].parts = [{ en: invalid, text: 'plain' }];
      if (kind === 'alternative') {
        Object.values(data.solutions)[0].solution.alt = [{ name: { en: invalid }, zh: 'plain', en: 'plain' }];
      }
      if (kind === 'box') data.cards[0].box = { title: { en: invalid } };
      return JSON.stringify(data);
    };
    require('./tools/learn_katex_check.js');
  `;
  for (const kind of ["stem", "part", "alternative", "box"]) {
    const result = spawnSync(process.execPath, ["-e", script, kind], { cwd: root, encoding: "utf8" });
    assert.equal(result.status, 1, kind + ": " + result.stdout + result.stderr);
    assert.equal((result.stdout.match(/\[ERROR\]/g) || []).length, 1, result.stdout);
    assert.match(result.stdout, /\.en @6/);
  }
});

function render(qid, options = {}) {
  const dom = new JSDOM(fs.readFileSync(path.join(root, "topic.html"), "utf8"), {
    url: "https://example.test/topic.html?t=ws02&q=" + qid, runScripts: "outside-only", pretendToBeVisual: true,
  });
  const ctx = dom.getInternalVMContext();
  ctx.window.scrollTo = () => {};
  ctx.window.localStorage.setItem("dse-learn:v1", JSON.stringify({ mc: {
    [qid]: { picked: "B", correct: false, tries: 2, final: true },
  } }));
  function run(name) { vm.runInContext(fs.readFileSync(path.join(root, name), "utf8"), ctx, { filename: name }); }
  function katexReady() { run("vendor/katex/katex.min.js"); run("vendor/katex/auto-render.min.js"); }
  if (!options.late) katexReady();
  run("data/index.js"); run("data/topic-ws02.js");
  if (options.text) {
    const topic = ctx.window.LEARN_TOPIC_WS02;
    const q = topic.lessons.flatMap(l => l.pages.flat()).find(q => q.id === qid);
    q.solution.steps[4].zh = options.text;
  }
  ["assets/i18n.js", "assets/learn-progress.js", "assets/learn-reading.js", "assets/learn-math.js", "assets/app.js"].forEach(run);
  ctx.window.__LEARN_START();
  return { dom, ctx, katexReady, doc: dom.window.document };
}

test("both amounts render in the real page without stray dollar delimiters", () => {
  for (const [qid, amount] of [["eph-ws02-m19", "27"], ["eph-ws02-m20", "75"]]) {
    const page = render(qid);
    try {
      const step = page.doc.querySelector('[data-qid="' + qid + '"] .steps .step:last-child .why .l-zh');
      assert.ok(step);
      assert.equal(step.querySelectorAll("[data-tex]").length, 4);
      assert.equal(step.querySelectorAll("annotation")[3].textContent, "\\$" + amount);
      const plain = Array.from(step.childNodes).filter(n => n.nodeType === 3).map(n => n.textContent).join("");
      assert.ok(!plain.includes("$"));
      assert.equal(step.querySelectorAll(".cur, .katex-error").length, 0);
    } finally { page.dom.window.close(); }
  }
});

test("inline highlights, prose currency and literal HTML use the same token interpretation", () => {
  const page = render("eph-ws02-m19", { text: String.raw`Total $\hlg{\$27}$ plus \$10; <img src=x onerror=fail()>` });
  try {
    const step = page.doc.querySelector('[data-qid="eph-ws02-m19"] .steps .step:last-child .why .l-zh');
    assert.ok(step.querySelector(".hlg"));
    assert.equal(step.querySelectorAll(".cur").length, 1);
    assert.equal(step.querySelectorAll("img").length, 0);
    assert.ok(step.textContent.includes("<img src=x onerror=fail()>"));
  } finally { page.dom.window.close(); }
});

test("existing adjacent empty formulae in the three warm-up stems render without dashes", () => {
  for (const qid of ["eph-ws02-m01", "eph-ws02-m02", "eph-ws02-m03"]) {
    const page = render(qid);
    try {
      const stem = page.doc.querySelector('[data-qid="' + qid + '"] .q-stem .l-en');
      assert.ok(stem);
      assert.ok(!stem.textContent.includes("—"), stem.textContent);
      assert.equal(stem.querySelectorAll(".katex-error").length, 0);
    } finally { page.dom.window.close(); }
  }
});

test("late KaTeX renders stored inline formulae, including currency, after loading", async () => {
  const page = render("eph-ws02-m19", { late: true });
  try {
    const step = page.doc.querySelector('[data-qid="eph-ws02-m19"] .steps .step:last-child .why .l-zh');
    assert.equal(step.querySelectorAll(".katex").length, 0);
    assert.equal(step.querySelectorAll("[data-tex]").length, 4);
    page.katexReady();
    await new Promise(resolve => setTimeout(resolve, 180));
    assert.equal(step.querySelectorAll(".katex").length, 4);
    assert.equal(step.querySelectorAll("annotation")[3].textContent, String.raw`\$27`);
    assert.equal(step.querySelectorAll(".katex-error").length, 0);
  } finally { page.dom.window.close(); }
});
