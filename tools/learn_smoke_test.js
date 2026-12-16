/* DSE Pass 站冒煙測試（jsdom）：模擬學生的完整流程
 * 用法： node tools/learn_smoke_test.js
 *
 * 設計：斷言盡量由 data/learn/lessons.json 驅動（課題數量、頁數、題號），
 *       日後由 WS01 加到 WS19 時，測試不用改動。
 *
 * 覆蓋：
 *   1. 首頁分流、課題整合、年級／溫習包、跨區返回與舊進度相容
 *   2. 開始之前（前言頁）
 *   3. 課題頁：分頁列、概念卡、MC 頁數與選項數
 *   4. MC：答錯（陷阱解說 + 進弱點升級庫）／答對（綠色 + 答案行 + 提示逐步）
 *   5. 長題示範：逐步揭示 → 完成橫幅 → 步驟分 → (a)→(b) 連結塊
 *   6. 弱點升級庫：列出答錯的題目、再練一次會清除
 *   7. 資料層：答案鍵、干擾項、tip、步驟分加總
 *   8. 二次不等式探索器（獨立頁）
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { JSDOM, VirtualConsole } = require("jsdom");

const root = path.join(__dirname, "..");
const learn = root;                     // 網站就在 repo 根目錄（Pages 由 root 提供）
const LS_KEY = "dse-learn:v1";

const katexJs = fs.readFileSync(path.join(learn, "vendor", "katex", "katex.min.js"), "utf8");
const autoRenderJs = fs.readFileSync(path.join(learn, "vendor", "katex", "auto-render.min.js"), "utf8");
const readingJs = fs.readFileSync(path.join(learn, "assets", "learn-reading.js"), "utf8");
const mathJs = fs.readFileSync(path.join(learn, "assets", "learn-math.js"), "utf8");
const progressJs = fs.readFileSync(path.join(learn, "assets", "learn-progress.js"), "utf8");
const circleJs = fs.readFileSync(path.join(learn, "assets", "circle.js"), "utf8");
const appJs = fs.readFileSync(path.join(learn, "assets", "app.js"), "utf8");
const i18nJs = fs.readFileSync(path.join(learn, "assets", "i18n.js"), "utf8");
const indexJs = fs.readFileSync(path.join(learn, "data", "index.js"), "utf8");

const LESSONS = JSON.parse(fs.readFileSync(path.join(root, "data", "learn", "lessons.json"), "utf8"));
const BANK = JSON.parse(fs.readFileSync(path.join(root, "data", "learn", "bank.json"), "utf8")).questions;
const SOLS = JSON.parse(fs.readFileSync(path.join(root, "data", "learn", "solutions.json"), "utf8")).solutions;
const CARDS = JSON.parse(fs.readFileSync(path.join(root, "data", "learn", "concepts.json"), "utf8")).cards;
const CHECKS = JSON.parse(fs.readFileSync(path.join(root, "data", "learn", "checks.json"), "utf8")).checks;

let fails = 0;
const ok = (cond, label) => { console.log((cond ? "  PASS  " : "  FAIL  ") + label); if (!cond) fails++; };

function testConsole(getWindow) {
  // jsdom cannot leave the document. Check go() destinations via the
  // recorded URL, and treat every other jsdom error as a test failure.
  const virtualConsole = new VirtualConsole().forwardTo(console, { jsdomErrors: "none" });
  virtualConsole.on("jsdomError", error => {
    if (error.type === "not-implemented" && error.message === "Not implemented: navigation to another Document"
        && getWindow().__LEARN_LAST_NAV) return;
    console.error(error);
    fails++;
  });
  return virtualConsole;
}

function boot(page, search, storage) {
  const html = fs.readFileSync(path.join(learn, page), "utf8");
  const dom = new JSDOM(html, {
    virtualConsole: testConsole(() => dom.window),
    url: "https://example.test/" + (search || ""),
    pretendToBeVisual: true, runScripts: "outside-only",
  });
  const ctx = dom.getInternalVMContext();
  const version = /window\.__V\s*=\s*"([^"]+)"/.exec(html);
  if (version) ctx.window.__V = version[1];
  ctx.window.confirm = () => true;
  const scrolls = [];
  ctx.window.scrollTo = (x, y) => { scrolls.push(y); };
  if (storage) ctx.window.localStorage.setItem(LS_KEY, storage);
  vm.runInContext(katexJs, ctx, { filename: "katex.min.js" });
  vm.runInContext(autoRenderJs, ctx, { filename: "auto-render.min.js" });
  vm.runInContext(indexJs, ctx, { filename: "index.js" });
  const topicFiles = fs.readdirSync(path.join(learn, "data")).filter((f) => /^topic-.*\.js$/.test(f));
  topicFiles.forEach((f) => vm.runInContext(fs.readFileSync(path.join(learn, "data", f), "utf8"), ctx, { filename: f }));
  vm.runInContext(i18nJs, ctx, { filename: "i18n.js" });   // 語言層（頁面用 <script defer>）
  vm.runInContext(readingJs, ctx, { filename: "learn-reading.js" });
  vm.runInContext(mathJs, ctx, { filename: "learn-math.js" });
  vm.runInContext(progressJs, ctx, { filename: "learn-progress.js" });
  vm.runInContext(circleJs, ctx, { filename: "circle.js" });
  vm.runInContext(appJs, ctx, { filename: "app.js" });
  if (typeof ctx.window.__LEARN_START === "function") ctx.window.__LEARN_START();
  const doc = dom.window.document;
  return {
    dom, ctx, doc, scrolls,
    $: (s) => doc.querySelector(s),
    $$: (s) => Array.prototype.slice.call(doc.querySelectorAll(s)),
    store: () => JSON.parse(ctx.window.localStorage.getItem(LS_KEY) || "{}"),
  };
}

/* 作答小工具（2026-10-30 起 MC 要先提交；第一次錯只會叫再試）：
   answerCard＝揀一個選項再提交；settleWrong＝同一個錯選項提交兩次（第二次才揭曉）。 */
function answerCard(card, letter) {
  const btn = Array.prototype.slice.call(card.querySelectorAll(".opt"))
    .filter((o) => o.dataset.opt === letter)[0];
  btn.click();
  card.querySelector("[data-check]").click();
}
function settleWrong(card, letter) {
  answerCard(card, letter);
  answerCard(card, letter);
}

// Use the real concept menu so a lesson split cannot silently send the test to card 1.
function bootConcept(course, cardId) {
  const page = boot("topic.html", "?course=" + course);
  const title = CARDS.find(c => c.id === cardId).title.zh;
  const select = page.$("#factor-jump");
  const option = Array.from(select.options).find(o => o.textContent.includes(title));
  if (!option) throw new Error("Concept missing from navigation: " + cardId);
  select.value = option.value;
  select.dispatchEvent(new page.dom.window.Event("change"));
  return boot("topic.html", "?" + page.ctx.window.__LEARN_LAST_NAV.split("?")[1]);
}

/* ── 1. 首頁分流、兩區導覽與跨區返回 ─────────────────────────────────── */
console.log("\n— 首頁分流與課程導覽 —");
const home = boot("index.html", "");
const navData = JSON.parse(fs.readFileSync(path.join(root, "data", "learn", "navigation.json"), "utf8"));
ok(home.$$(".portal-choice").length === 2, "homepage has exactly two primary area cards");
ok(!!home.$('.portal-choice[href="foundations.html"]') && !!home.$('.portal-choice[href="revision.html"]'), "both area cards are real navigable links");
ok(!home.$("#topics") && !home.$("#continue"), "homepage does not mix in a topic list or send newcomers straight to a worksheet");
ok(!!home.$(".safety-note") && /進度只儲存/.test(home.$(".safety-note").textContent), "home explains browser-local progress");
ok(!!home.$('.safety-note a[href="start.html"]'), "home links to the guide");
ok(!!home.$('.site-links [aria-current="page"]'), "other-site navigation identifies this site");
ok(home.$('.site-nav [aria-current="page"]').getAttribute("href") === "index.html", "home is selected in main navigation");
ok(!!home.$("#build-info") && /版本|Build/.test(home.$("#build-info").textContent), "footer displays build info");

const foundations = boot("foundations.html", "");
ok(foundations.$$(".course-link").length === navData.courses.length, "one course entry per named topic");
ok(foundations.$$(".course-link").filter(a => /因式分解/.test(a.textContent)).length === 1, "factorisation appears once despite three source worksheets");
ok(!/二次方程與複數|直線方程|不等式|排列與組合/.test(foundations.$("#topics").textContent), "revision-only topics do not appear under Maths Unpacked");
ok(!/第一階段|第二階段/.test(foundations.$("#topics").textContent), "students choose concrete topic names without stage categories");
const factorLink = foundations.$('.course-link[href*="factorization"]');
const factor = boot("topic.html", "?" + factorLink.getAttribute("href").split("?")[1]);
ok(/因式分解/.test(factor.$("#topic-name").textContent), "course opens directly with the plain topic name");
ok(factor.$$("#course-sections a").length === 3, "factorisation has concepts, worked examples and practice navigation");
ok(factor.$(".ccard-head") && factor.$(".concept-body"), "course opens directly to concept cards");
ok(factor.$$("#factor-jump option").length === 10, "all ten concepts can be selected freely");
ok(factor.$$(".factor-formula").length === CARDS.find(c => c.id === "ws01-c1").math.length,
   "bilingual concepts share one copy of each display equation");
const recallSubmit = factor.$(".recall-actions button");
ok(recallSubmit.disabled, "recall requires a deliberate selection before checking");
factor.$$(".recall-option")[1].click(); recallSubmit.click();
ok(/未符合/.test(factor.$(".recall-feedback").textContent), "incorrect recall receives an actionable retry");
ok(!factor.store().study.factorization.recall["ws01-c1"], "incorrect recall does not claim success");
factor.$$(".recall-option")[0].click(); recallSubmit.click();
ok(factor.store().study.factorization.recall["ws01-c1"], "successful recall saves a separate optional check record");
ok(recallSubmit.classList.contains("recall-correct") && /✓ Correct/.test(recallSubmit.textContent), "correct recall gives the check button a green success state and explicit label");
ok(factor.$(".recall-option").getAttribute("aria-pressed") === "true", "selected recall is accessible without relying on colour");
factor.$$(".recall-option")[1].click();
ok(!recallSubmit.classList.contains("recall-correct") && /Check my thinking/.test(recallSubmit.textContent) && !factor.$(".recall-feedback").textContent,
   "changing an answer resets success styling, label and stale feedback before checking again");
const chosenConcept = boot("topic.html", "?course=factorization&p=0&card=ws01-c4");
ok(!!chosenConcept.$(".cross-example") && chosenConcept.$("#factor-jump").selectedIndex === 3, "direct concept links select and label the cross-method diagram");
const factorDemo = boot("topic.html", "?course=factorization&p=6");
const startFactorDemo = factorDemo.$$("button").find(b => /開始看題解/.test(b.textContent));
ok(startFactorDemo && !startFactorDemo.disabled, "worked examples are available without answer gates");
ok(!factorDemo.$(".factor-answer-check").open, "independent answer checks are optional and initially collapsed");
startFactorDemo.click();
const showAllFactor = factorDemo.$$("button").find(b => /全部顯示/.test(b.textContent));
showAllFactor.click();
ok(factorDemo.$$(".factor-reflection").length === 1, "a completed worked example prompts independent recall");
factorDemo.$(".factor-reflection button").click();
ok(factorDemo.$$(".steps .step").length === 0 && !startFactorDemo.closest(".hidden"), "students can hide the example and try again");
const practiceLink = factor.$('#course-sections a[data-section="mc"]').getAttribute("href");
const linearSeed = JSON.stringify({ mc: {}, long: {}, cards: {}, study: { factorization: { cards: {}, recall: { "ws01-c1": true } } } });
const linearCourse = boot("topic.html", "?course=simultaneous-equations", linearSeed);
ok(linearCourse.$("body").dataset.learning === "guided" && linearCourse.$$("#factor-jump option").length === 8,
   "WS02 reuses the accessible guided course with eight concepts");
linearCourse.$$(".recall-option")[1].click(); linearCourse.$(".recall-actions button").click();
ok(linearCourse.store().study["simultaneous-equations"].recall["ws02-c1"] && linearCourse.store().study.factorization.recall["ws01-c1"],
   "new-course recall progress is saved separately and preserves factorisation progress");
linearCourse.$$(".factor-card-actions button")[1].click();
ok(/course=simultaneous-equations/.test(linearCourse.ctx.window.__LEARN_LAST_NAV) && /card=ws02-c2/.test(linearCourse.ctx.window.__LEARN_LAST_NAV),
   "concept navigation stays in the new course");
const linearQuestions = BANK.filter(q => q.topic === "ws02");
ok(linearQuestions.length === 76 && linearQuestions.filter(q => q.type === "mc").length === 30,
   "WS02 contains 70 original questions and six integrated warm-ups, including 30 MC questions");
const linearC4 = bootConcept("simultaneous-equations", "ws02-c4");
ok(!!linearC4.$(".align-box") && !!linearC4.$(".xc") && !!linearC4.$(".replay"),
   "WS02 concept card c4 renders column-aligned elimination, cancellation mark and replay button");
const linearC5 = bootConcept("simultaneous-equations", "ws02-c5");
ok(!!linearC5.$(".translate-box"), "WS02 concept card c5 renders English-to-algebra translation map");
const linearA01 = boot("topic.html", "?course=simultaneous-equations&q=eph-ws02-a01");
linearA01.$$("button").find(b => /開始看題解/.test(b.textContent)).click();
ok(linearA01.$$(".steps .step").length === 1, "WS02 A01 reveals Step 1 immediately");
linearA01.$$("button").find(b => /下一步/.test(b.textContent)).click();
ok(!!linearA01.$(".step-think.pending"), "WS02 A01 Step 2 shows low-stakes 'Think first' micro-decision");
linearA01.$$(".think-opt")[1].click();
ok(!!linearA01.$(".think-hint") && linearA01.$$(".steps .step").length === 1, "wrong micro-think pick gives gentle hint without blocking");
linearA01.$$(".think-opt")[0].click();
ok(!!linearA01.$(".think-ok") && linearA01.$$(".steps .step").length === 2, "correct micro-think pick immediately reveals Step 2");
linearA01.$$("button").find(b => /全部顯示/.test(b.textContent)).click();
ok(!!linearA01.$(".related-concepts .rc-pill"), "completed WS02 worked example links back to related concept cards");
const linearA07 = boot("topic.html", "?course=simultaneous-equations&q=eph-ws02-a07");
linearA07.$$("button").find(b => /開始看題解/.test(b.textContent)).click();
linearA07.$$("button").find(b => /全部顯示/.test(b.textContent)).click();
ok(!!linearA07.$(".align-box") && !!linearA07.$(".xc"), "WS02 elimination solution renders aligned subtraction and cancellation");
const linearB15 = boot("topic.html", "?course=simultaneous-equations&q=eph-ws02-b15");
linearB15.$$("button").find(b => /開始看題解/.test(b.textContent)).click();
ok(!!linearB15.$(".step-think .think-skip"), "word problem Step 1 micro-think offers a one-click skip");
linearB15.$(".step-think .think-skip").click();
ok(!!linearB15.$(".translate-box"), "skipping micro-think reveals the English-to-algebra translation card");
const linearM16 = boot("topic.html", "?course=simultaneous-equations&q=eph-ws02-m16");
const m16Card = linearM16.$('.card[data-qid="eph-ws02-m16"]');
answerCard(m16Card, "A");
ok(!/因式|恆等式|展開你選/.test(m16Card.querySelector('[role="status"]').textContent) && /最後一句/.test(m16Card.querySelector('[role="status"]').textContent),
   "WS02 MC first miss gives linear-equations diagnostic nudge instead of factorisation copy");
const formulaSeed = JSON.stringify({ mc: {}, long: {}, cards: {}, study: { "simultaneous-equations": { cards: {}, recall: { "ws02-c1": true } } } });
const formulaCourse = boot("topic.html", "?course=formulas-and-identities", formulaSeed);
ok(formulaCourse.$("body").dataset.learning === "guided" && formulaCourse.$$("#factor-jump option").length === 8,
   "WS03 reuses the accessible guided course with eight concepts");
ok(!!formulaCourse.$(".translate-box"), "WS03 concept card c1 renders subject/coefficient translation map");
formulaCourse.$$(".recall-option")[CARDS.find(c => c.id === "ws03-c1").recall.answer].click(); formulaCourse.$(".recall-actions button").click();
ok(formulaCourse.store().study["formulas-and-identities"].recall["ws03-c1"] && formulaCourse.store().study["simultaneous-equations"].recall["ws02-c1"],
   "WS03 recall progress is saved separately and preserves earlier courses");
const formulaQuestions = BANK.filter(q => q.topic === "ws03");
ok(formulaQuestions.length === 128 && formulaQuestions.filter(q => q.type === "mc").length === 69 && formulaQuestions.filter(q => q.type === "long").length === 59,
   "WS03 contains 59 worked demos and 69 MC questions (8 warm-ups + 61 Section 3C)");
ok(formulaQuestions.every(q => (q.type === "long" ? /^LV[123]-E\d{2}$/ : /^LV[123]-\d{2}$/).test(q.code || "") && !/WS03|WS3-/.test(q.source || "")),
   "WS03 uses meaningful level-based question codes without internal worksheet tags");
const formulaC5 = bootConcept("formulas-and-identities", "ws03-c5");
ok(!!formulaC5.$(".align-box"), "WS03 concept card c5 renders aligned coefficient comparison");
const formulaM01 = boot("topic.html", "?course=formulas-and-identities&q=eph-ws03-m01");
const formulaM01Card = formulaM01.$('.card[data-qid="eph-ws03-m01"]');
answerCard(formulaM01Card, "A");
ok(!/因式分解|最後一句/.test(formulaM01Card.querySelector('[role="status"]').textContent) && /正號與負號/.test(formulaM01Card.querySelector('[role="status"]').textContent),
   "WS03 MC first miss gives formulas-and-identities diagnostic nudge");
answerCard(formulaM01Card, "C");
ok(/隨便代一組簡單數字/.test(formulaM01Card.querySelector('[role="status"]').textContent),
   "WS03 MC correct feedback uses formulas-and-identities numerical-check encouragement");
const formulaC4 = bootConcept("formulas-and-identities", "ws03-c4");
ok(!!formulaC4.$(".translate-box"), "WS03 concept card c4 renders English-to-algebra translation map");
const formulaC7 = bootConcept("formulas-and-identities", "ws03-c7");
ok(!!formulaC7.$(".xc"), "WS03 concept card c7 renders cancellation mark for smart substitution");
const formulaBex02 = boot("topic.html", "?course=formulas-and-identities&q=eph-ws03-bex02");
formulaBex02.$$("button").find(b => /開始看題解/.test(b.textContent)).click();
formulaBex02.$$("button").find(b => /下一步/.test(b.textContent)).click();
formulaBex02.$$("button").find(b => /下一步/.test(b.textContent)).click();
ok(!!formulaBex02.$(".step-think .think-skip"), "WS03 value-change Example 2 Step 3 micro-think offers a one-click skip");
formulaBex02.$(".step-think .think-skip").click();
ok(!!formulaBex02.$(".translate-box"), "skipping WS03 micro-think reveals the wording-to-algebra translation card");
const formulaCex03 = boot("topic.html", "?course=formulas-and-identities&q=eph-ws03-cex03");
const cex03Card = formulaCex03.$('.card[data-qid="eph-ws03-cex03"]');
answerCard(cex03Card, "D");
ok(!/展開你選/.test(cex03Card.querySelector('[role="status"]').textContent) && /最後四個字/.test(cex03Card.querySelector('[role="status"]').textContent),
   "WS03 MC first miss gives formulas-and-identities diagnostic nudge instead of factorisation copy");
const practice = boot("topic.html", "?" + practiceLink.split("?")[1]);
const coordinateCourse = boot("topic.html", "?course=coordinate-transformations", formulaSeed);
ok(coordinateCourse.$("body").dataset.learning === "guided" && coordinateCourse.$$("#factor-jump option").length === 8,
   "WS04 opens as a guided course with all eight concepts");
ok(coordinateCourse.$$(".factor-concept-body .factor-formula").length > 0 && coordinateCourse.$$(".fig svg").length > 0,
   "coordinate concepts render both the rule and its diagram");
coordinateCourse.$$(".recall-option")[CARDS.find(c => c.id === "ws04-c1").recall.answer].click();
coordinateCourse.$(".recall-actions button").click();
ok(coordinateCourse.store().study["coordinate-transformations"].recall["ws04-c1"] &&
   coordinateCourse.store().study["simultaneous-equations"].recall["ws02-c1"],
   "coordinate recall preserves earlier course progress");
const coordinateDemo = boot("topic.html", "?course=coordinate-transformations&q=eph-ws04-b01");
const givenSvg = coordinateDemo.$(".fig svg");
ok(coordinateDemo.$$(".fig svg").length === 1 && !coordinateDemo.$(".steps .step") &&
   givenSvg.querySelectorAll('circle[fill="#fff"]').length === 0,
   "source figure shows given points before attempting, with no derived images");
coordinateDemo.$$(".demo-try button").find(b => /開始看題解/.test(b.textContent)).click();
ok(coordinateDemo.$$(".steps .step").length === 1 && coordinateDemo.$$(".steps .fig svg").length === 1,
   "first transformation diagram appears only with its worked step");
coordinateDemo.$$("button").find(b => /全部顯示/.test(b.textContent)).click();
ok(coordinateDemo.$$(".fig svg").length === 4 && coordinateDemo.$(".fig svg") === givenSvg,
   "complete example reveals two image diagrams and the comparison without duplicating the given figure");
ok(coordinateDemo.$(".steps").textContent.includes("original length") &&
   coordinateDemo.$(".steps").textContent.includes("image length"),
   "length comparison works through both actual segments");
coordinateDemo.$(".factor-reflection button").click();
ok(coordinateDemo.$$(".fig svg").length === 1 && !coordinateDemo.$(".steps .step"),
   "hiding the solution retains only the given figure");
const coordinateMirror = boot("topic.html", "?course=coordinate-transformations&q=eph-ws04-key13");
ok(coordinateMirror.$$(".fig svg").length === 1 && /y=7/.test(coordinateMirror.$(".fig-cap").textContent) &&
   !coordinateMirror.$('.fig circle[fill="#fff"]'),
   "mirror example supplies the mirror location without giving away the image");
const coordinateMc = boot("topic.html", "?course=coordinate-transformations&q=eph-ws04-m19");
const coordinateMcCard = coordinateMc.$('.card[data-qid="eph-ws04-m19"]');
ok(!coordinateMcCard.querySelector(".fig"), "MC image diagrams stay hidden before answering");
answerCard(coordinateMcCard, "A");
ok(/撤銷最後一步/.test(coordinateMcCard.querySelector('[role="status"]').textContent),
   "inverse MC gives an actionable reverse-order hint after the first miss");
answerCard(coordinateMcCard, "D");
ok(coordinateMc.store().mc["eph-ws04-m19"].correct && coordinateMcCard.querySelectorAll(".fig svg").length === 2,
   "correcting an inverse MC saves success and reveals its two diagrams");
const coordinateChecks = boot("topic.html", "?course=coordinate-transformations&q=eph-ws04-b23");
coordinateChecks.$$(".lcheck").forEach((box, i) => pickLc(box, CHECKS["eph-ws04-b23"][i].answer));
ok(coordinateChecks.store().lc["eph-ws04-b23|(a)"].correct &&
   coordinateChecks.store().lc["eph-ws04-b23|(b)"].correct,
   "both midpoint and perpendicularity checks save independently");
const quadraticSeed = JSON.stringify({ mc: {}, long: {}, cards: {}, study: {
  "coordinate-transformations": { cards: {}, recall: { "ws04-c1": true } }
} });
const quadraticCourse = boot("topic.html", "?course=quadratic-equations", quadraticSeed);
ok(quadraticCourse.$$("#factor-jump option").length === 8 && /一元二次方程/.test(quadraticCourse.$("#topic-name").textContent),
   "WS05 opens as a guided course with eight quadratic concepts");
quadraticCourse.$$(".recall-option")[1].click(); quadraticCourse.$(".recall-actions button").click();
ok(quadraticCourse.store().study["quadratic-equations"].recall["ws05-c1"] &&
   quadraticCourse.store().study["coordinate-transformations"].recall["ws04-c1"],
   "quadratic recall is separate from coordinate progress");
const quadraticNature = bootConcept("quadratic-equations", "ws05-c5");
ok(quadraticNature.$$(".fig svg").length === 3 && !quadraticNature.$(".katex-error"),
   "discriminant concept shows three root configurations with clean maths");
const quadraticFormula = boot("topic.html", "?course=quadratic-equations&q=eph-ws05-a07");
quadraticFormula.$(".demo-try button").click();
quadraticFormula.$$("button").find(b => /全部顯示/.test(b.textContent)).click();
ok(/65/.test(quadraticFormula.$(".steps").textContent) && !quadraticFormula.$(".katex-error"),
   "formula example retains both exact radical branches");
ok(!/0 marks|0 分/.test(quadraticFormula.$(".q-head").textContent),
   "unmarked source examples stay unscored");
const quadraticCancel = boot("topic.html", "?course=quadratic-equations&q=eph-ws05-a04");
quadraticCancel.$(".demo-try button").click();
quadraticCancel.$$("button").find(b => /下一步/.test(b.textContent)).click();
ok(!!quadraticCancel.$(".step-think.pending"), "cancellation example pauses for an optional lost-root decision");
quadraticCancel.$$(".think-opt")[1].click();
ok(!!quadraticCancel.$(".think-hint"), "incorrect cancellation decision explains the omitted zero case");
quadraticCancel.$(".think-skip").click();
ok(quadraticCancel.$$(".steps .step").length === 2, "the optional decision can be skipped without blocking the worked example");
const quadraticRectangle = boot("topic.html", "?course=quadratic-equations&q=eph-ws05-bpr01");
ok(quadraticRectangle.$$(".fig svg").length === 1 && !/r=-3/.test(quadraticRectangle.$(".fig svg").outerHTML),
   "rectangle diagram supplies original lengths without revealing the feasible root");
const rectangleCheck = CHECKS["eph-ws05-bpr01"][0];
const invalidLengthLetter = "ABCD"[rectangleCheck.options.indexOf("r=10")];
pickLc(quadraticRectangle.$(".lcheck"), invalidLengthLetter);
ok(!!quadraticRectangle.$(".lcheck .feedback.bad"), "negative-length candidate receives a retry");
pickLc(quadraticRectangle.$(".lcheck"), rectangleCheck.answer);
ok(quadraticRectangle.store().lc["eph-ws05-bpr01|"].correct, "correct feasible root saves after the retry");
const quadraticLostRoot = boot("topic.html", "?course=quadratic-equations&q=eph-ws05-m07");
const lostRootCard = quadraticLostRoot.$('.card[data-qid="eph-ws05-m07"]');
answerCard(lostRootCard, "A");
ok(/約去/.test(lostRootCard.querySelector('[role="status"]').textContent), "partial solution gets a lost-root hint");
answerCard(lostRootCard, "C");
ok(quadraticLostRoot.store().mc["eph-ws05-m07"].correct, "complete two-root MC answer is accepted");
const quadraticArea = boot("topic.html", "?course=quadratic-equations&q=eph-ws05-m04");
const areaCard = quadraticArea.$('.card[data-qid="eph-ws05-m04"]');
ok(areaCard.querySelectorAll(".fig svg").length === 1 && !areaCard.querySelector(".fig-cap"),
   "source polygon is visible before answering while its explanation stays hidden");
answerCard(areaCard, "A");
ok(areaCard.querySelectorAll(".fig svg").length === 1 && !!areaCard.querySelector(".fig-cap"),
   "area answer reveals the decomposition caption without duplicating the diagram");
const quadraticGreek = bootLang("topic.html", "?course=quadratic-equations&q=eph-ws05-m28", null, "both");
["zh", "en", "both"].forEach(lang => quadraticGreek.ctx.window.LEARN_I18N.set(lang));
const greekCard = quadraticGreek.$('.card[data-qid="eph-ws05-m28"]');
ok(quadraticGreek.doc.body.dataset.lang === "both" && greekCard.querySelectorAll(".opt .katex").length === 4 &&
   !greekCard.querySelector(".katex-error"), "language switching retains all four transcribed fraction options");
greekCard.querySelector(".btn-ai").click();
ok(/\\alpha/.test(quadraticGreek.$(".pm-preview").value) && /\\beta/.test(quadraticGreek.$(".pm-preview").value),
   "WS05 AI prompt retains both Greek root conditions");
ok(practice.$$("#topic-body .card[data-qid]").length === 3, "practice is freely accessible without completing concepts");
const firstCourseMc = practice.$("#topic-body .card[data-qid]");
const firstCourseQid = firstCourseMc.getAttribute("data-qid");
answerCard(firstCourseMc, SOLS[firstCourseQid].answer);
ok(practice.store().mc[firstCourseQid].correct, "course answers use the original question progress key");
const partialCard = practice.$$("#topic-body .card[data-qid]")[1];
partialCard.querySelector('.opt[data-opt="D"]').click();
partialCard.querySelector('[data-check]').click();
ok(/分解到底/.test(partialCard.querySelector('[role="status"]').textContent), "equivalent partial factors get completeness feedback rather than a false coefficient mismatch");
ok(/1 \/ 3/.test(practice.$("#page-done").textContent), "an unfinished first retry is not counted as checked");
ok(!!partialCard.querySelector('.factor-practice-goal'), "partial-factor distractors have an explicit instruction");
const legacyStorage = JSON.stringify({ mc: { [firstCourseQid]: { correct: true, picked: SOLS[firstCourseQid].answer, final: true } }, long: {}, cards: {} });
const returning = boot("foundations.html", "", legacyStorage);
ok(/已完成/.test(returning.$('.course-link[href*="factorization"]').textContent), "existing worksheet progress is visible in the combined course");
const idx = practice.$$("#pagenav .pg").filter(b => b.dataset.page !== practice.$("#pagenav .current").dataset.page)[0];
idx.click();
ok(/course=factorization/.test(practice.ctx.window.__LEARN_LAST_NAV), "turning a course page retains the combined course route");

const years = boot("revision.html", "");
ok(years.$$(".grade-link").length === 1 && /中五/.test(years.$(".grade-link").textContent), "only years with existing revision packs are offered");
const year = boot("revision.html", "?grade=s5");
ok(year.$$(".pack-link").length === 2, "year page shows its revision packs");
ok(!!year.$('.pack-link[href="revision.html?pack=uniform-test"]') && !!year.$('.pack-link[href="revision.html?pack=term1-exam"]'), "year page lists both Uniform Test and 1st Term Exam packs");
const pack = boot("revision.html", "?pack=uniform-test");
ok(pack.$$(".pack-topic").length === 4, "pack contains the four existing warm-up sets");
ok(!pack.$(".related-courses"), "pack without linked Maths Unpacked courses does not render an empty related section");
ok(!pack.$(".pack-pdfs"), "uniform-test pack without PDFs does not render an empty PDF section");
const examPack = boot("revision.html", "?pack=term1-exam");
ok(examPack.$$(".pack-topic").length === 6, "1st term exam pack contains all six Paper 1 & Paper 2 practice sets");
ok(examPack.$$(".related-courses a").length === 2, "1st term exam pack links to its two related foundation courses");
const examPdfLinks = examPack.$$(".pack-pdfs .pack-pdf-link");
const expectedPdfHrefs = [
  "papers/s5-t1-p1-set1.pdf", "papers/s5-t1-p1-set2.pdf", "papers/s5-t1-p1-set3.pdf",
  "papers/s5-t1-p2-set1.pdf", "papers/s5-t1-p2-set2.pdf", "papers/s5-t1-p2-set3.pdf",
];
ok(examPdfLinks.length === 6 &&
   examPdfLinks.every((a, i) => a.getAttribute("href") === expectedPdfHrefs[i] &&
     a.target === "_blank" && /noopener/.test(a.rel) &&
     fs.existsSync(path.join(root, expectedPdfHrefs[i]))),
   "1st term exam pack lists all 6 Student PDF downloads (Paper 1 & Paper 2) cleanly");
const examTopic = boot("topic.html", "?t=ex01&pack=term1-exam");
ok(examTopic.$('.site-nav [aria-current="page"]').getAttribute("href") === "revision.html", "exam practice topic keeps the revision area selected");
ok(!!examTopic.$('#topic-context a[href="revision.html?pack=term1-exam"]'), "exam practice topic links back to the 1st term exam pack");
const topicPdfBtn = examTopic.$('#topic-context .topic-pdf-btn');
ok(!!topicPdfBtn && topicPdfBtn.getAttribute("href") === "papers/s5-t1-p2-set1.pdf" &&
   topicPdfBtn.target === "_blank" && /noopener/.test(topicPdfBtn.rel),
   "exam practice topic header offers a direct printable PDF download button");
ok(examTopic.$$("#pagenav .pg").length === 12 && !examTopic.$('#pagenav button[data-kind="cards"]') &&
   examTopic.$('#topic-body .card[data-qid]').getAttribute("data-qid") === "ex1-m01",
   "exam practice opens directly on MC Page 1 with no Learn card section");
const revealedExam = new Set();
let completedAnimations = 0;
function checkExamSolution(card) {
  const id = card.dataset.qid;
  const solution = SOLS[id].solution;
  const toggle = card.querySelector(".alt-toggle");
  if (!toggle || card.querySelectorAll(".step").length !== solution.steps.length) {
    throw new Error(id + " did not reveal all steps and the quick check");
  }
  solution.steps.forEach(({ title }, i) => {
    const n = i + 1;
    if (!title.zh.startsWith("第 " + n + " 步 · ") || !title.en.startsWith("Step " + n + " · ")) {
      throw new Error(id + " inconsistent bilingual step numbering");
    }
  });
  toggle.click();
  if (solution.anim) {
    const frames = solution.anim.steps;
    if (frames.length !== solution.steps.length) throw new Error(id + " missing animation steps");
    for (const [i, step] of frames.entries()) {
      if (step.mathLines.join("\n") !== solution.steps[i].math) {
        throw new Error(id + " animation and solution disagree at step " + (i + 1));
      }
      if (card.querySelector(".cg-answer")) throw new Error(id + " revealed the answer early");
      const next = card.querySelector(".cg-next");
      if (!next || next.disabled) throw new Error(id + " stopped early");
      next.click();
      for (const lang of ["zh", "en"]) {
        const equations = card.querySelectorAll(".cg-say .cg-" + lang + " .cg-equation");
        if (equations.length !== step.mathLines.length) throw new Error(id + " repeated or missing equations");
      }
      if (card.querySelector(".katex-error")) throw new Error(id + " invalid animation math");
    }
    if (!card.querySelector(".cg-answer") || card.querySelector(".cg-goal-val")) {
      throw new Error(id + " unfinished animation");
    }
    card.querySelector(".cg-back").click();
    if (card.querySelector(".cg-answer") || card.querySelector(".cg-next").disabled) {
      throw new Error(id + " Back did not restore the previous step");
    }
    card.querySelector(".cg-restart").click();
    if (!card.querySelector(".cg-back").disabled || card.querySelector(".cg-answer, .cg-say .cg-equation")) {
      throw new Error(id + " Restart did not restore the introduction");
    }
    completedAnimations++;
  }
  if (card.querySelector(".katex-error")) throw new Error(id + " invalid solution math");
  revealedExam.add(id);
}
let examAllPagesOk = true;
for (const tid of ["ex01", "ex02", "ex03"]) {
  for (let p = 0; p < 12; p++) {
    const pg = boot("topic.html", `?t=${tid}&p=${p}&pack=term1-exam`);
    if (pg.$$("#topic-body .card[data-qid]").length !== 3 || pg.$(".katex-error")) examAllPagesOk = false;
    pg.ctx.window.matchMedia = () => ({ matches: true });
    for (const card of pg.$$("#topic-body .card[data-qid]")) {
      const record = SOLS[card.dataset.qid];
      const wrong = record.solution.traps.map(t => t.opt);
      if (new Set(wrong).size !== 3 || wrong.includes(record.answer)) throw new Error(card.dataset.qid + " trap coverage");
      settleWrong(card, wrong[0]);
      checkExamSolution(card);
    }
    pg.dom.window.close();
  }
}
ok(examAllPagesOk, "all 36 pages across ex01/ex02/ex03 render 3 MC cards cleanly with zero KaTeX errors");
const circlePage = boot("topic.html", "?t=ex01&p=3&pack=term1-exam");
circlePage.ctx.window.matchMedia = () => ({ matches: true });
const circleCard = circlePage.$('.card[data-qid="ex1-m12"]');
answerCard(circleCard, SOLS["ex1-m12"].answer);
const animSvg = circleCard.querySelector(".cg-anim-box .cg-svg");
ok(!!animSvg, "answering a circle question mounts the animated circle player");
const nextAnimBtn = circleCard.querySelector(".cg-anim-box .cg-next");
while (nextAnimBtn && !nextAnimBtn.disabled) nextAnimBtn.click();
ok(!!animSvg && !!animSvg.querySelector(".cg-answer") && !circleCard.querySelector(".katex-error"),
   "stepping through the circle animation renders the final answer badge cleanly");
const exProgPack = boot("revision.html", "?pack=term1-exam", JSON.stringify({
  mc: { "ex1-m01": { correct: true, picked: SOLS["ex1-m01"].answer, final: true } }, long: {}, cards: {}, weak: {}
}));
const ex01Card = exProgPack.$('.pack-topic[href*="t=ex01"]');
ok(!!ex01Card && /已完成\s*[1-9]\d*%/.test(ex01Card.textContent), "ex01 answers count toward revision pack completion percentage");
const wrongEx = boot("wrong.html", "", JSON.stringify({
  mc: { "ex1-m12": { correct: false, picked: "B", tries: 2, final: true } }, long: {}, cards: {}, weak: {}
}));
ok(!!wrongEx.$(".section-title") && /卷二模擬練習 1/.test(wrongEx.$(".section-title").textContent) &&
   !/undefined/.test(wrongEx.$("#wrong-body").textContent),
   "wrong.html groups missed ex01 items under Paper 2 Practice 1 without undefined labels");
wrongEx.$(".wrong-item button").click();
ok(/t=ex01&q=ex1-m12/.test(wrongEx.ctx.window.__LEARN_LAST_NAV),
   "practise again from wrong.html navigates directly to t=ex01&q=ex1-m12");
const hintAnimPage = boot("topic.html", "?t=ex01&p=3&pack=term1-exam");
const hintCard = hintAnimPage.$('.card[data-qid="ex1-m12"]');
let guard = 0;
while (guard++ < 10) {
  const hintBtn = Array.from(hintCard.querySelectorAll(".hint-row button")).find(b => /提示 \d+/.test(b.textContent));
  if (!hintBtn) break;
  hintBtn.click();
}
ok(!!hintCard.querySelector(".cg-anim-box .cg-svg"),
   "revealing all step-by-step hints mounts the animated circle player");

// Paper 1 sets: PDF links in header, long-question circle animations, and KaTeX cleanliness across all 45 Qs
[
  ["p1s1", "papers/s5-t1-p1-set1.pdf"],
  ["p1s2", "papers/s5-t1-p1-set2.pdf"],
  ["p1s3", "papers/s5-t1-p1-set3.pdf"],
].forEach(([tid, pdfHref]) => {
  const p1Topic = boot("topic.html", `?t=${tid}&pack=term1-exam`);
  const btn = p1Topic.$("#topic-context .topic-pdf-btn");
  ok(!!btn && btn.getAttribute("href") === pdfHref && btn.target === "_blank" && /noopener/.test(btn.rel),
     `${tid} header shows direct printable PDF link (${pdfHref})`);
});
[
  ["p1s1", 2, "p1s1-q03"],
  ["p1s2", 7, "p1s2-q08"],
  ["p1s3", 10, "p1s3-q11"],
].forEach(([tid, pageIdx, qid]) => {
  const p1Anim = boot("topic.html", `?t=${tid}&p=${pageIdx}&pack=term1-exam`);
  p1Anim.ctx.window.matchMedia = () => ({ matches: true });
  const card = p1Anim.$(`.card[data-qid="${qid}"]`);
  const skipBtn = card.querySelector(".lcheck-skip");
  if (skipBtn) skipBtn.click();
  const startBtn = card.querySelector(".demo-try .btn-primary");
  if (startBtn) startBtn.click();
  const svg = card.querySelector(".cg-anim-box .cg-svg");
  ok(!!svg, `${qid} long question mounts the interactive circle animation`);
  const nextAnim = card.querySelector(".cg-anim-box .cg-next");
  while (nextAnim && !nextAnim.disabled) nextAnim.click();
  ok(!!svg && !!svg.querySelector(".cg-answer") && !card.querySelector(".katex-error"),
     `${qid} circle animation steps to final answer badge with zero KaTeX errors`);
});
let p1KatexErrs = 0;
let p1Checked = 0;
["p1s1", "p1s2", "p1s3"].forEach((tid) => {
  for (let p = 0; p < 15; p++) {
    const pg = boot("topic.html", `?t=${tid}&p=${p}&pack=term1-exam`);
    pg.ctx.window.matchMedia = () => ({ matches: true });
    const skip = pg.$(".lcheck-skip");
    if (skip) skip.click();
    const start = pg.$(".demo-try .btn-primary");
    if (start) start.click();
    const showAll = pg.$$(".row .btn").find(b => /全部顯示/.test(b.textContent));
    if (showAll) showAll.click();
    checkExamSolution(pg.$("#topic-body .card[data-qid]"));
    p1KatexErrs += pg.$$(".katex-error").length;
    pg.dom.window.close();
    p1Checked += 1;
  }
});
ok(revealedExam.size === 153 && completedAnimations === 42, "all 153 worked solutions, quick checks and 42 animations rendered");
ok(p1Checked === 45 && p1KatexErrs === 0,
   `all 45 Paper 1 long questions render with zero KaTeX errors (errs=${p1KatexErrs})`);
const p1s3Q5 = boot("topic.html", "?t=p1s3&p=4&pack=term1-exam");
const q5EnText = Array.from(p1s3Q5.$$(".stem .en")).map(el => el.textContent).join(" ");
ok(!/table below/i.test(q5EnText) && !/[\u4e00-\u9fff]/.test(q5EnText),
   "p1s3-q05 web stem has no phantom table reference and no Chinese characters in English");
const fromPack = boot("topic.html", "?course=factorization&from=uniform-test");
ok(fromPack.$('#topic-context a[href="revision.html?pack=uniform-test"]'), "foundation course retains a return link to the originating pack");
const nextFromPack = fromPack.$$('#pagenav .pg').filter(b => !b.classList.contains("current"))[0];
nextFromPack.click();
ok(/course=factorization/.test(fromPack.ctx.window.__LEARN_LAST_NAV) && /from=uniform-test/.test(fromPack.ctx.window.__LEARN_LAST_NAV), "page changes retain both course and revision return context");
const revisionTopic = boot("topic.html", "?t=as01&pack=uniform-test");
ok(revisionTopic.$('.site-nav [aria-current="page"]').getAttribute("href") === "revision.html", "revision exercises keep the revision area selected");
ok(revisionTopic.$('#topic-context a[href="revision.html?pack=uniform-test"]'), "revision exercise links back to its revision pack");
const invalidPack = boot("revision.html", "?pack=unknown");
ok(invalidPack.$('.empty a[href="revision.html"]'), "unknown pack offers a recovery link");
const invalidCourse = boot("topic.html", "?course=unknown");
ok(invalidCourse.$('#topic-body a[href="foundations.html"]'), "unknown course offers a recovery link");

const stage2 = (LESSONS.stages || []).filter(s => s.id === 2)[0] || {};
const slA = pack.$(".stage-link a");
ok(slA && slA.getAttribute("href") === stage2.link.href, "existing official marking link remains inside the revision pack");
ok(slA && slA.target === "_blank" && /noopener/.test(slA.rel), "official marking link retains safe new-tab behaviour");

/* ── 2. 開始之前（前言）───────────────────────────────────────────────── */
console.log("\n— 開始之前（前言）—");
const pre = boot("start.html", "");
ok(!!pre.$(".pre-hero h1"), "the preface has a hero heading");
ok(pre.$$(".pre-block").length >= 4, "the preface is split into blocks (got " + pre.$$(".pre-block").length + ")");
ok(pre.$$(".pre-go .pre-step").length === 3, "the three study habits are numbered steps");
ok(/繁體中文/.test(pre.$("#prompt-text").textContent), "the AI prompt template is ready to copy");
ok(/問 AI/.test(pre.$(".pre-help").textContent) && /Ask AI/.test(pre.$(".pre-help").textContent),
   "前言第二步已改成「用網站內置問 AI 按鈕」的說明（中英齊）");
const aiStep = pre.$$(".pre-help .pre-step").filter((s) => /問 AI/.test(s.textContent))[0];
ok(!!aiStep && aiStep.querySelectorAll("ul li").length === 3,
   "前言第二步列出三個「問 AI」按鈕位置（"
   + (aiStep ? aiStep.querySelectorAll("ul li").length : 0) + "）");

/* ── 3. 課題頁：分頁列與概念卡 ────────────────────────────────────────── */
console.log("\n— 課題頁：分頁列 —");
// 每課的頁數：1 張概念卡頁 ＋ 每條長題各一頁 ＋ 每頁 MC（長題不再合併成「示範集」）
const expectedPages = (t) => t.lessons.reduce(
  (n, l) => n + ((l.conceptCards || []).length ? 1 : 0) + l.longQuestionIds.length + l.mcPages.length, 0);
const firstMcIndex = (t) => ((t.lessons[0].conceptCards || []).length ? 1 : 0) + t.lessons[0].longQuestionIds.length;

for (const t of LESSONS.topics) {
  const hasCards = (t.lessons[0].conceptCards || []).length > 0;
  const p0 = boot("topic.html", "?t=" + t.id + "&p=0");
  ok((p0.$("#topic-name").textContent || "").trim().length > 0,
     t.id + " renders its topic name (" + p0.$("#topic-name").textContent + ")");
  const navCells = p0.$$("#pagenav .pg").length;
  ok(navCells >= 1 && navCells <= expectedPages(t),
     t.id + " 分頁列只渲染需要顯示的格（" + navCells + " / 邏輯上最多 " + expectedPages(t) + "）");
  ok(!!p0.$("#pagenav .pg.current"), t.id + " 分頁列標出「現時頁」");
  if (hasCards) {
    ok(p0.$$(".ccard-head h3").length === 1, t.id + " shows one concept card at a time");
    ok(p0.$$(".concept-body").length === 1, t.id + " renders the card body");
  } else {
    ok(p0.$$(".ccard-head h3").length === 0 && p0.$$("#topic-body .card[data-qid]").length > 0,
       t.id + " goes directly to practice questions with no Learn card section");
  }
  ok(p0.$$(".cmd-hints .ch-chip").length >= 4 && p0.$$(".cmd-hints .ch-chip").length <= 6,
     t.id + " keeps 4–6 command-word chips (got " + p0.$$(".cmd-hints .ch-chip").length + ")");

  const hasMc = t.lessons.some((l) => (l.mcPages || []).length > 0);
  if (hasMc) {
    const mcIdx = firstMcIndex(t);
    const pmc = boot("topic.html", "?t=" + t.id + "&p=" + mcIdx);
    const cards = pmc.$$("#topic-body .card[data-qid]");
    ok(cards.length === 3, t.id + " first MC page holds 3 questions (got " + cards.length + ")");
    ok(pmc.$$("#topic-body .opt").length === 12, t.id + " MC page has 3 × 4 options (got " + pmc.$$("#topic-body .opt").length + ")");
    ok(pmc.$$("#topic-body .hint-row").length === 3, t.id + " every question offers hints before answering");
    /* 同一課題同時有長題與練習頁時，練習頁標籤要加 P，避免與題號（1、2、3）撞 */
    if (t.lessons.some((l) => l.longQuestionIds.length > 0)) {
      ok(pmc.$$("#pagenav .pg").some((x) => /^P1$/.test((x.textContent || "").trim())),
         t.id + " 同時有長題與練習頁 → 練習頁標籤加 P（P1）");
    }
  } else {
    /* 純長題課題（例如 ws01c、p1s1–p1s3）：若有概念卡在第 0 格，第 1 格為首條長題；若無概念卡，第 0 格已直接進入首條長題 */
    const firstQ = (t.lessons[0].longQuestionIds || [])[0];
    const qPageIdx = hasCards ? 1 : 0;
    const pdemo = boot("topic.html", "?t=" + t.id + "&p=" + qPageIdx);
    ok(!!pdemo.$("#topic-body .card[data-qid]") &&
       pdemo.$("#topic-body .card[data-qid]").getAttribute("data-qid") === firstQ,
       t.id + "（純長題課題）首條長題頁＝" + firstQ + "，單獨一頁");
    ok(!!pdemo.$("#topic-body .card[data-qid] [data-weak]"),
       t.id + " 長題可以逐題加入弱點升級庫");
    const firstQCell = pdemo.$$("#pagenav .pg")[qPageIdx];
    ok(/^1$/.test(((firstQCell || {}).textContent || "").trim()),
       t.id + " 導覽列用淨數字做標籤（" + ((firstQCell || {}).textContent || "") + "）");
    ok(!!pdemo.$("#pagenav .pg-more"),
       t.id + " 同一節其餘題目收成「…」（只顯示現時題 ±2）");
    /* 「…」按一下要跳到第一條收起的題目（第 1 節 = Q1…Q8，收起 Q4 起） */
    const dots = pdemo.$("#pagenav .pg-more");
    const expDotsPage = String(qPageIdx + 3);
    ok(!!dots && dots.dataset.page === expDotsPage && /收起/.test(dots.title || ""),
       "「…」指向第一條收起的題目（第 " + (Number(expDotsPage) + 1) + " 格＝Q4），並說明收起了幾題");
    /* 摺疊後「現時頁」與「✓ 完成」都要認 dataset.page（不再靠 .pg 清單位置） */
    const lastSecQids = t.lessons[t.lessons.length - 1].longQuestionIds || [];
    const targetQid = lastSecQids[1] || lastSecQids[0];
    const targetPage = String(expectedPages(t) - lastSecQids.length + (lastSecQids[1] ? 1 : 0));
    const dNav = boot("topic.html", "?t=" + t.id + "&p=" + targetPage,
      JSON.stringify({ mc: {}, long: { [targetQid]: true }, cards: {}, weak: {} }), "zh");
    const curCell = dNav.$("#pagenav .pg.current");
    ok(!!curCell && curCell.dataset.page === targetPage,
       "摺疊後「現時頁」仍指對格（dataset.page=" + (curCell && curCell.dataset.page) + "）");
    const doneCells = dNav.$$("#pagenav .pg.done");
    ok(doneCells.length === 1 && doneCells[0].dataset.page === targetPage,
       "摺疊後「✓ 完成」標在正確的格（" +
       doneCells.map((x) => x.dataset.page).join(",") + "）");
    /* 頁底要有「← 上一題」（按「全部顯示」看完示範後才會出現；跳頁本身是 go()，jsdom 不模擬） */
    const pPrev = boot("topic.html", "?t=" + t.id + "&p=" + (qPageIdx + 4));
    const allB = pPrev.$$(".card .btn").filter((b) => /全部顯示/.test(b.textContent || ""))[0];
    if (allB) allB.click();
    const pvBtn = pPrev.$$(".card .btn").filter((b) => /上一題/.test(b.textContent || ""))[0];
    const nxBtn = pPrev.$$(".card .btn").filter((b) => /下一頁/.test(b.textContent || ""))[0];
    ok(!!pvBtn && !!nxBtn, t.id + " 長題頁底同時有「← 上一題」與「下一頁 →」");
  }
}

/* ── 3d. 統測前哨戰（第二階段）：4 個新課題、題目字眼、讀圖題 ─────────── */
console.log("\n— 統測前哨戰（第二階段）—");
const warmup = LESSONS.topics.filter((t) => /^as\d+$/.test(t.id));
ok(warmup.length === 4,
   "第二階段有 4 個課題（as01–as04）：" + warmup.map((t) => t.id).join("、"));
ok(warmup.every((t) => t.stage === 2), "4 個新課題都歸入階段 2");
ok(LESSONS.stages.some((s) => s.id === 2 && s.name && s.name.zh && s.name.en),
   "階段 2 有名稱（中英齊）");
/* 每個新課題至少 3 組「只有它有」的題目字眼（不可照抄別課） */
const hintKey = (x) => (x.en || "") + "|" + (x.zh || "");
const ownHints = warmup.map((t) => {
  const others = new Set();
  LESSONS.topics.filter((x) => x.id !== t.id).forEach((x) =>
    (x.cmdHints || []).forEach((h) => others.add(hintKey(h))));
  return (t.cmdHints || []).map(hintKey).filter((k) => !others.has(k)).length;
});
ok(ownHints.every((n) => n >= 3),
   "每個新課題至少 3 組獨有題目字眼（" + ownHints.join(",") + "）");
/* 學生看到的說法：只講「幫你備戰統測」，不講分數目標。
   註：這裡刻意寫成正向斷言（要有「統測」字眼），而不是把禁止的字眼列出 ——
   測試檔本身也在網站目錄內，寫出那些字眼等於自己洩漏。禁止字眼由本機的
   洩漏掃描（發佈前跑，不入庫）把關。 */
ok(warmup.every((t) => /統測|Uniform Test/.test(JSON.stringify(t))),
   "新課題的名稱／導言都提到「統測」，學生知道這一區的用途");
/* as02 讀圖題（資料層 figBefore: true）：圖是題目的一部分 ——
   題幹寫「The figure shows…」，所以作答前就要看到圖；
   但讀圖解說（caption，會講出斜率正負）要作答後才出，否則等於給答案。 */
const gMc = boot("topic.html", "?t=as02&p=2");
const gCards = gMc.$$("#topic-body .card[data-qid]");
ok(gCards.length === 3, "as02 第二個練習頁有 3 題（讀圖題）");
ok(gCards.every((c) => c.querySelectorAll(".fig svg").length === 1),
   "讀圖題：作答之前就看到圖（沒有圖就答不到）");
ok(gCards.every((c) => c.querySelectorAll(".fig-cap").length === 0),
   "讀圖題：作答之前未出讀圖解說（caption 會洩漏答案）");
answerCard(gCards[0], SOLS[gCards[0].getAttribute("data-qid")].answer);
ok(!!gCards[0].querySelector(".fig-cap"), "作答之後補上讀圖解說（caption）");
ok(gCards[0].querySelectorAll(".fig svg").length === 1, "作答之後圖仍然只有一幅（不會重複出圖）");
ok(gCards[1].querySelectorAll(".fig-cap").length === 0, "未作答的下一題仍未出讀圖解說");
/* MC 的「進階解法／驗算」（solution.alt）：作答後會出現收合按鈕，展開後用真 KaTeX 渲染。
   as01：m01（特值代入 k=2）、m04（計算機 FMLA 01）、m07（選項回代）
   as02：m01／m02／m03（坐標代入排除法，全部在第一個練習頁）
   as03：m02（邊界值與特值驗算法）
   as04：m01（計算機按鍵提示）、m04（先組隊後委任，互相印證答案） */
[["as01", "eph-as01-m01", 3], ["as01", "eph-as01-m04", 4], ["as01", "eph-as01-m07", 5],
 ["as02", "eph-as02-m01", 1], ["as02", "eph-as02-m02", 1], ["as02", "eph-as02-m03", 1],
 ["as03", "eph-as03-m02", 3],
 ["as04", "eph-as04-m01", 3], ["as04", "eph-as04-m04", 4]]
  .forEach(([t, qid, p]) => {
  const pg = boot("topic.html", "?t=" + t + "&p=" + p);
  const card = pg.$$("#topic-body .card[data-qid=" + qid + "]")[0];
  ok(!!card, qid + " 在第 " + p + " 頁");
  if (!card) return;
  answerCard(card, SOLS[qid].answer);               // 提交正確答案後才會出現（在答案區）
  const tgl = card.querySelector(".alt-toggle");
  ok(!!tgl, qid + "：作答後出現「進階解法／驗算」按鈕");
  if (!tgl) return;
  tgl.click();
  const body = card.querySelector(".alt-body");
  ok(body && !body.classList.contains("hidden"), qid + "：展開後內容可見");
  ok(body.querySelectorAll(".katex").length >= 2, qid + "：進階解法的數式用真 KaTeX 渲染");
});
/* 陷阱說明必須對應它指著的那個選項
   （2026-10-07 老師發現：as01-m15 的選項 A 是 $3+i$，說明卻寫成 $1+6i$ —— 已改） */
const trapPage = boot("topic.html", "?t=as01&p=10");
const trapCard = trapPage.$$("#topic-body .card[data-qid=eph-as01-m15]")[0];
if (trapCard) {
  settleWrong(trapCard, "A");                       // 點 A（3+i）兩次，第二次才揭曉陷阱
  const tA = (trapCard.querySelector(".trap") || {}).textContent || "";
  ok(tA.indexOf("3+i") >= 0, "m15 選 A 的陷阱說明提到 $3+i$");
  ok(tA.indexOf("1+6i") < 0, "m15 選 A 的陷阱說明不再誤寫 $1+6i$");
}

/* 概念卡「重點框」（box 欄位，由姊妹站 Endeavour 移植）：
   標籤、標題、正文與公式都要出現，而且公式要用真 KaTeX 渲染（不是露出原字元）。 */
const bxPage = boot("topic.html", "?t=as01&p=7");      // as01 第 2 節＝複數概念卡
const kb = bxPage.$$("#topic-body .key-box")[0];
ok(!!kb, "概念卡重點框有渲染出來");
ok(!!kb.querySelector(".tag") && !!kb.querySelector(".key-head"),
   "重點框有標籤（餘數法）與標題");
ok(kb.querySelectorAll(".katex").length >= 1, "重點框的公式用真 KaTeX 渲染");

/* ── 3c. 分頁列要顯示橫向滾動條（老師要求；否則學生不知道右邊還有頁）── */
const cssNav = fs.readFileSync(path.join(root, "assets", "style.css"), "utf8");
ok(/\.pagenav \{[\s\S]{0,220}?scrollbar-width: thin/.test(cssNav),
   "分頁列顯示橫向滾動條（scrollbar-width: thin）");
ok(!/\.pagenav::-webkit-scrollbar \{ display: none/.test(cssNav),
   "分頁列不再隱藏滾動條");
/* 5A 視覺層：米白橫幅、選項「已選」狀態、提交回饋橫幅 */
ok(/\.ka-band \{/.test(cssNav), "style.css 有 5A 的米白橫幅 .ka-band");
ok(/\.opt\.picked \{/.test(cssNav), "選項有「已選、未提交」狀態 .picked");
ok(/\.feedback\.ok/.test(cssNav) && /\.feedback\.bad/.test(cssNav),
   "回饋橫幅有正確／再試兩種狀態");

/* ── 3b. 長公式要分幾行顯示（不是橫向滾動）──────────────────────────── */
console.log("\n— 長公式斷行 —");
const mlMath = (c) => (c.math || []).filter((m) => m.indexOf("\n") >= 0)[0];
const mlCard = CARDS.filter(mlMath)[0];
ok(!!mlCard, "at least one concept card carries a multi-line formula (" +
   CARDS.filter(mlMath).length + " cards)");
if (mlCard) {
  const tc = boot("topic.html", "?t=" + mlCard.topic + "&p=0");
  let g = 0;
  while (g < 12 && ((tc.$(".ccard-head h3") || {}).textContent || "").indexOf(mlCard.title.zh) < 0) {
    const b = tc.$$(".card .row .btn").filter((x) => /下一張/.test(x.textContent))[0];
    if (!b) break;
    b.click(); g++;
  }
  /* 一張卡可能有多過一條公式：把所有「有斷行」的 math 行數加起來（不再假設只有一條） */
  const want = (mlCard.math || []).filter((m) => m.indexOf("\n") >= 0)
    .reduce((n, m) => n + m.split("\n").filter((s) => s.trim()).length, 0);
  /* 中英各渲染一份 → 計數要指定語言那一份（否則會被當成雙倍）*/
  const zhLines = tc.$$(".ccard-body > .l-zh .formula-multi .formula-line");
  const enLines = tc.$$(".ccard-body > .l-en .formula-multi .formula-line");
  ok(zhLines.length === want,
     "the long formula renders on " + want + " lines (got " + zhLines.length + ")");
  ok(enLines.length === want,
     "the English copy of the concept card renders the same " + want + " lines (got " + enLines.length + ")");
  ok(tc.$$(".ccard-body > .l-zh .formula-multi .katex").length === want,
     "every line is typeset by KaTeX (got " + tc.$$(".ccard-body > .l-zh .formula-multi .katex").length + ")");
  ok(tc.$$(".ccard-body > .l-zh .formula-line[data-tex]").length === want,
     "each line keeps data-tex so a late KaTeX load can still re-render it");
}

/* ── 4. MC 作答流程（用第一個課題）────────────────────────────────────── */
console.log("\n— MC 練習 —");
const t0 = LESSONS.topics[0];
const t0mc = boot("topic.html", "?t=" + t0.id + "&p=" + firstMcIndex(t0));
const qCards = t0mc.$$("#topic-body .card[data-qid]");
const firstQ = qCards[0];
const qid = firstQ.getAttribute("data-qid");
const sol = SOLS[qid];
ok(!!sol && ["A", "B", "C", "D"].includes(sol.answer), "the question carries a real answer key (" + (sol || {}).answer + ")");
const submit1 = firstQ.querySelector("[data-check]");
ok(!!submit1, "MC carries a submit button (5A flow)");
ok(submit1.disabled, "submit stays disabled until an option is picked");
const wrongLetter = ["A", "B", "C", "D"].filter((L) => L !== sol.answer)[0];
const wrongBtn = Array.prototype.slice.call(firstQ.querySelectorAll(".opt"))
  .filter((o) => o.dataset.opt === wrongLetter)[0];
wrongBtn.click();
ok(!!firstQ.querySelector(".opt.picked"), "picking marks the option as selected");
ok(!submit1.disabled, "picking an option enables submit");
submit1.click();
ok(!!firstQ.querySelector(".feedback.bad"), "first wrong submit shows the retry banner");
ok(!firstQ.querySelector(".answer-line") && !firstQ.querySelector(".trap-head"),
   "first wrong submit does not reveal the answer or the trap analysis");
ok(firstQ.querySelectorAll(".opt[disabled]").length === 0,
   "options stay open for a second try");
ok(!!firstQ.querySelector(".opt.wrong"), "the wrong pick stays marked red");
const wEarly = boot("wrong.html", "", JSON.stringify(t0mc.store()));
ok(wEarly.$$(".wrong-item").length === 0,
   "a first miss does not enter the weak-spot list yet");
/* 第二次提交同一個錯選項 → 才揭曉答案、鎖定、進升級庫 */
answerCard(firstQ, wrongLetter);
ok(!!firstQ.querySelector(".answer-line.miss"), "second wrong submit reveals the correct answer");
ok(!!firstQ.querySelector(".trap-head") && /陷阱/.test(firstQ.querySelector(".trap-head").textContent),
   "final wrong submit shows the trap framing, not blame");
ok(firstQ.querySelectorAll(".opt[disabled]").length === 4,
   "all four options lock after the second miss");
ok(!!firstQ.querySelector(".opt.correct"), "the correct option is green after settling");
ok(qCards[2].querySelectorAll(".opt.wrong, .opt.correct, .opt.reveal").length === 0,
   "answering question 1 leaves question 3 untouched");
// 答對第二題（揀好 → 提交）
const second = qCards[1];
const qid2 = second.getAttribute("data-qid");
const ans2 = SOLS[qid2].answer;
second.querySelector('.opt[data-opt="' + ans2 + '"]').click();
const submit2 = second.querySelector("[data-check]");
ok(!submit2.disabled, "submit enables after picking the correct option");
submit2.click();
ok(!!second.querySelector(".opt.correct"), "answering correctly marks the option green");
ok(!!second.querySelector(".feedback.ok"), "correct submit shows the green banner");
ok(Object.keys(t0mc.store().mc || {}).length >= 2, "answers are persisted to localStorage");
const rec1 = t0mc.store().mc[qid];
ok(rec1 && rec1.final === true && rec1.tries === 2,
   "the settled attempt is stored with tries=2");
/* 重開：已定局的錯題要鎖定並顯示答案；第一次錯（final:false）要可以再試 */
const relock = boot("topic.html", "?t=" + t0.id + "&p=" + firstMcIndex(t0), JSON.stringify(t0mc.store()));
const relockCard = relock.$('.card[data-qid="' + qid + '"]');
ok(!!relockCard && !!relockCard.querySelector(".answer-line.miss"),
   "a settled wrong question reopens with the answer shown");
ok(relockCard.querySelectorAll(".opt[disabled]").length === 4,
   "and its options stay locked");
const half = JSON.parse(JSON.stringify(t0mc.store()));
half.mc[qid] = { picked: wrongLetter, correct: false, tries: 1, final: false, ts: 1 };
const retry = boot("topic.html", "?t=" + t0.id + "&p=" + firstMcIndex(t0), JSON.stringify(half));
const retryCard = retry.$('.card[data-qid="' + qid + '"]');
ok(!!retryCard && !retryCard.querySelector(".answer-line"),
   "a first miss reopens with the answer still hidden");
ok(retryCard.querySelectorAll(".opt[disabled]").length === 0,
   "and the options remain open for the second try");
ok(!!retryCard.querySelector(".opt.wrong"), "the earlier wrong pick stays marked");
ok(retryCard.querySelector("[data-check]").disabled,
   "submit is disabled again until they pick");
// 提示逐步揭示
const preHint = qCards[2].querySelector(".hint-row .btn");
preHint.click();
ok(qCards[2].querySelectorAll(".steps .step").length === 1, "hint reveals one step at a time before answering");

/* ── 5. 長題示範 ─────────────────────────────────────────────────────── */
console.log("\n— 長題示範 —");
const d = boot("topic.html", "?t=" + t0.id + "&p=1");
ok(!!d.$(".demo-try"), "demo page invites the student to try first");
const longQid = t0.lessons[0].longQuestionIds[0];
const exChecks = CHECKS[longQid] || [];
ok(d.$$(".lcheck").length === exChecks.length,
   longQid + "：每一部都有答案核對（" + d.$$(".lcheck").length + " / " + exChecks.length + "）");
const startBtn = d.$(".demo-try .btn");
ok(!!startBtn && startBtn.disabled, "未核對答案之前，題解步驟是鎖住的");
const lc0 = d.$$(".lcheck")[0];
ok(lc0.querySelectorAll(".opt").length === 4, "答案核對是四選一");
function pickLc(box, L) {
  box.querySelector('.opt[data-opt="' + L + '"]').click();
  box.querySelector("[data-lc-submit]").click();
}
const wrong0 = ["A", "B", "C", "D"].filter((L) => L !== exChecks[0].answer)[0];
pickLc(lc0, wrong0);
ok(!!lc0.querySelector(".feedback.bad"), "第一次核對錯 → 叫再試");
ok(!lc0.querySelector(".opt.correct"), "第一次核對錯 → 不揭答案");
ok(startBtn.disabled, "未全部核對完 → 題解仍然鎖住");
pickLc(lc0, wrong0);
ok(!!lc0.querySelector(".opt.correct"), "第二次核對錯 → 正確選項變綠");
const dStore = d.store();
ok(!!(dStore.weak && dStore.weak[longQid] && dStore.weak[longQid].auto),
   "第二次核對錯 → 自動加入弱點升級庫");
const wAuto = boot("wrong.html", "", JSON.stringify(dStore));
ok(/長題答案核對兩次都錯/.test(wAuto.$("#wrong-body").textContent),
   "弱點升級庫標示長題是自動加入");
const againAuto = wAuto.$$(".wrong-item .btn").filter((b) => /再練一次/.test(b.textContent))[0];
if (againAuto) againAuto.click();
const lcLeft = Object.keys(wAuto.store().lc || {}).filter((k) => k.indexOf(longQid + "|") === 0);
ok(lcLeft.length === 0, "「再練一次」會清空該題的長題核對記錄");
ok(startBtn.disabled, "還有一部未核對 → 題解仍然鎖住");
pickLc(d.$$(".lcheck")[1], exChecks[1].answer);
ok(!startBtn.disabled, "全部核對完 → 解鎖題解");
d.$(".demo-try .btn").click();
ok(d.$$(".steps .step").length === 1, "steps are revealed one at a time");
/* 跳過：不應把題目塞進弱點升級庫 */
const dSkip = boot("topic.html", "?t=" + t0.id + "&p=1");
ok(!!dSkip.$(".lcheck-skip"), "有「跳過核對」按鈕");
dSkip.$(".lcheck-skip").click();
ok(!dSkip.$(".demo-try .btn").disabled, "跳過之後可以直接看題解");
ok(!dSkip.store().weak || !dSkip.store().weak[longQid],
   "跳過不會加入弱點升級庫");
/* 重開：已核對的部要保持鎖定，題解保持解鎖 */
const dReload = boot("topic.html", "?t=" + t0.id + "&p=1", JSON.stringify(d.store()));
ok(dReload.$$(".lcheck .opt.correct").length >= 1, "重開時已核對的部仍然顯示正確答案");
ok(!dReload.$(".demo-try .btn").disabled, "重開時題解仍然解鎖");
d.$$(".card .row .btn").filter((b) => /全部顯示/.test(b.textContent))[0].click();
ok(d.$$(".steps .step").length >= 3, "all steps revealed (got " + d.$$(".steps .step").length + ")");
ok(!!d.$(".done-banner"), "finishing the demo shows the completion banner");
ok(d.$$(".step .marking").length >= 1, "DSE marking codes (1A/1M) are shown");
ok(d.$$(".step .why").length >= 1, "each step carries the long Chinese explanation");
ok(!!d.$(".step-link"), "the (b) step carries a 'take it from (a)' highlight block");
ok(/\(a\)/.test(d.$(".step-link").textContent), "the block names part (a)");

/* ── 6. 弱點升級庫 ───────────────────────────────────────────────────── */
console.log("\n— 弱點升級庫 —");
const wrongStore = JSON.stringify(t0mc.store());
const w = boot("wrong.html", "", wrongStore);
ok(w.$$(".wrong-item").length >= 1, "wrong book lists the answered-wrong questions (got " + w.$$(".wrong-item").length + ")");
const again = w.$$(".wrong-item .btn").filter((b) => /再練一次/.test(b.textContent))[0];
ok(!!again, "'practise again' button present");
const wrongBefore = Object.keys(w.store().mc || {}).filter((k) => w.store().mc[k].correct === false).sort();
again.click();
ok(!w.store().mc[wrongBefore[0]], "retrying clears that question's record (" + wrongBefore[0] + ")");
const w2 = boot("wrong.html", "", JSON.stringify({ mc: {}, long: {}, cards: {} }));
ok(/空的/.test(w2.$("#wrong-body").textContent), "empty state explains there is nothing to review");

/* ── 7. 資料層契約 ───────────────────────────────────────────────────── */
console.log("\n— 資料層契約 —");
const mcQs = BANK.filter((q) => q.type === "mc");
const longQs = BANK.filter((q) => q.type === "long");
ok(mcQs.every((q) => ["A", "B", "C", "D"].includes((SOLS[q.id] || {}).answer)),
   "every MC has a real answer key (" + mcQs.length + " questions)");
ok(mcQs.every((q) => ((SOLS[q.id] || {}).solution.traps || []).length >= 2),
   "every MC explains at least two real distractors");
ok(mcQs.every((q) => (((SOLS[q.id] || {}).solution.tip || {}).zh || "").length > 0),
   "every MC carries a takeaway tip");
const markSum = (q) => ((SOLS[q.id] || {}).solution.steps || []).reduce((n, st) =>
  n + ((st.marking || "").match(/\d+\s*[MA]/g) || []).reduce((m, s) => m + parseInt(s, 10), 0), 0);
const badMarks = longQs.filter((q) => markSum(q) !== q.marks);
ok(badMarks.length === 0,
   "every demo's step marks add up to its marks" +
   (badMarks.length ? " (" + badMarks.map((q) => q.code + ":" + markSum(q) + "/" + q.marks).join(", ") + ")" : ""));
ok(CARDS.every((c) => (c.vocab || []).every((v) => v.en && v.zh)), "every card's vocab has en and zh");
ok(LESSONS.topics.every((t) => (t.cmdHints || []).length >= 4 && (t.cmdHints || []).length <= 6),
   "every topic keeps 4–6 command words");

/* ── 8. 二次不等式探索器（獨立頁）────────────────────────────────────── */
console.log("\n— 二次不等式探索器（獨立頁）—");
function bootQuiz() {
  const file = "quadratic-inequalities.html";
  const html = fs.readFileSync(path.join(learn, file), "utf8");
  const dom = new JSDOM(html, {
    virtualConsole: testConsole(() => dom.window),
    url: "https://example.test/" + file,
    pretendToBeVisual: true, runScripts: "outside-only",
  });
  const ctx = dom.getInternalVMContext();
  const fake2d = new Proxy({}, {
    get: (t, k) => (k === "canvas" ? null : () => fake2d),
    set: () => true,
  });
  ctx.window.HTMLCanvasElement.prototype.getContext = () => fake2d;
  vm.runInContext(katexJs, ctx, { filename: "katex.min.js" });
  vm.runInContext(autoRenderJs, ctx, { filename: "auto-render.min.js" });
  const doc = dom.window.document;
  Array.prototype.slice.call(doc.querySelectorAll("script:not([src])"))
    .forEach((s, i) => vm.runInContext(s.textContent, ctx, { filename: file + "#inline" + i }));
  dom.window.dispatchEvent(new dom.window.Event("load"));
  return {
    dom, ctx, doc,
    $: (s) => doc.querySelector(s),
    $$: (s) => Array.prototype.slice.call(doc.querySelectorAll(s)),
    run: (code) => vm.runInContext(code, ctx),
  };
}

const tQuiz = bootQuiz();
ok(!!tQuiz.$("#quizQuestionMath") && !!tQuiz.$("#quizValX1") && !!tQuiz.$("#quizValX2"),
   "the explorer page boots with a question and two answer boxes");
ok(/3 sig\. figs\./.test(tQuiz.$("#quizRootsInputContainer").textContent),
   "the answer boxes spell out the 3 sig. figs. allowance for irrational roots");
// 回歸：a < 0（開口向下）時「> 0」的解是單一有界區間 —— 舊寫法只認運算子，這題永遠判錯
tQuiz.run("quizState.correctSolution = solveQuadraticInequality(-1, -3, -2, 'gt');");
ok(tQuiz.run("intervalPatternOf(quizState.correctSolution)") === "single_open",
   "a downward parabola with > gives the single-bounded-interval structure");
ok(tQuiz.run("quizState.correctSolution.inequalityStr") === "-2 < x < -1",
   "its solution reads -2 < x < -1 (" + tQuiz.run("quizState.correctSolution.inequalityStr") + ")");
tQuiz.$('input[name="quizPattern"][value="single_open"]').click();
tQuiz.$("#quizValX1").value = "-2";
tQuiz.$("#quizValX2").value = "-1";
tQuiz.run("checkQuizAnswer()");
ok(/Excellent/.test(tQuiz.$("#feedbackTitle").textContent),
   "answering -2 < x < -1 is accepted (" + tQuiz.$("#feedbackTitle").textContent + ")");
tQuiz.$('input[name="quizPattern"][value="union_open"]').click();
tQuiz.run("checkQuizAnswer()");
ok(/Not quite right/.test(tQuiz.$("#feedbackTitle").textContent),
   "the opposite structure (two outer rays) is still rejected");
// 退化題（Δ=0 重根）：> 的解是 x ≠ r、≤ 的解是 x = r，六個選項都表達不到
const randOrig = tQuiz.ctx.window.Math.random;
const poor = [];
let delta0 = 0;
["easy", "medium", "hard"].forEach((lv) => {
  for (let i = 0; i < 10; i++) {
    const v = i / 10;
    tQuiz.ctx.window.Math.random = () => v;
    tQuiz.run("generateQuiz('" + lv + "')");
    if (Math.abs(tQuiz.run("quizState.correctSolution.delta")) < 1e-7) delta0++;
    if (!tQuiz.run("intervalPatternOf(quizState.correctSolution)")) poor.push(lv + "@" + v);
  }
});
tQuiz.ctx.window.Math.random = randOrig;
ok(delta0 >= 1, "the sweep really produces repeated-root questions, so the guard is exercised (" + delta0 + ")");
ok(poor.length === 0,
   "every generated question has a structure the six answer options can express" +
   (poor.length ? " (" + poor.join(", ") + ")" : ""));

/* ── 9. 基調驗證：中英雙語（中文／英文／中英）────────────────────────── */
console.log("\n— 基調：中英雙語 —");
const LANG_KEY = "dse-learn:lang";

function bootLang(page, search, storage, lang) {
  const d = boot(page, search, storage);
  let clip = "";
  try {
    Object.defineProperty(d.ctx.window.navigator, "clipboard", {
      configurable: true,
      value: { writeText: (t) => { clip = t; return Promise.resolve(); } },
    });
  } catch (e) { /* ignore */ }
  d.clip = () => clip;
  if (lang) d.ctx.window.LEARN_I18N.set(lang);
  return d;
}

const lHome = bootLang("index.html", "", null, null);
const langOf = (d) => d.doc.body.getAttribute("data-lang");
ok(lHome.$$(".langbar button").length === 3, "語言切換器有 3 個選項（中文／EN／中英）");
ok(langOf(lHome) === "both", "預設語言是「中英」（" + langOf(lHome) + "）");
lHome.$$(".langbar button")[1].click();
ok(langOf(lHome) === "en", "按 EN → body[data-lang]=en");
ok(lHome.ctx.window.localStorage.getItem(LANG_KEY) === "en", "語言選擇寫入 localStorage");
ok(lHome.$('.portal-choice h2 .l-en') && /Maths Unpacked/.test(lHome.$('.portal-choice h2 .l-en').textContent), "area names have English text");
ok(!!lHome.$(".brand .l-en") && /Catch-up Maths/.test(lHome.$(".brand .l-en").textContent),
   "品牌名有英文版");

const siteCss = fs.readFileSync(path.join(learn, "assets", "style.css"), "utf8");
ok(/body\[data-lang="en"\] \.l-zh \{ display: none; \}/.test(siteCss),
   "style.css：英文模式隱藏 .l-zh");
ok(/body\[data-lang="zh"\] \.l-en \{ display: none; \}/.test(siteCss),
   "style.css：中文模式隱藏 .l-en");

const t0id = LESSONS.topics[0].id;
const tI18n = bootLang("topic.html", "?t=" + t0id + "&p=" + firstMcIndex(LESSONS.topics[0]), null, "both");
const cI18n = tI18n.$$("#topic-body .card[data-qid]")[0];
ok(!!cI18n.querySelector(".q-stem .l-zh") && !!cI18n.querySelector(".q-stem .l-en"),
   "MC 題幹有中英兩份");
cI18n.querySelector(".hint-row button").click();            // 顯示第一步
const stI18n = cI18n.querySelector(".step");
ok(!!stI18n.querySelector("h4 .l-zh") && !!stI18n.querySelector("h4 .l-en"),
   "題解步驟標題有中英兩份");
ok(!!stI18n.querySelector(".why .l-zh") && !!stI18n.querySelector(".why .l-en"),
   "題解步驟解說有中英兩份");
answerCard(cI18n, SOLS[cI18n.getAttribute("data-qid")].answer);   // 提交 → 出答案行／陷阱／技巧
ok(!!tI18n.$(".answer-line .l-zh") && !!tI18n.$(".answer-line .l-en"), "答案行有中英兩份");
ok(tI18n.$$(".trap .l-zh").length >= 1 && tI18n.$$(".trap .l-en").length >= 1,
   "陷阱解說有中英兩份");
ok(!!tI18n.$(".tip .l-zh") && !!tI18n.$(".tip .l-en"), "「帶得走的技巧」有中英兩份");

const tCards = bootLang("topic.html", "?t=" + t0id + "&p=0", null, "both");
ok(!!tCards.$(".ccard-body > .l-zh") && !!tCards.$(".ccard-body > .l-en"),
   "概念卡正文有中英兩份");
ok(tCards.$$(".ccard-body > .l-en .katex").length >= 1, "英文正文的公式一樣經 KaTeX 渲染");

/* 切語言要重繪：單語文字（T() 出來那些）也要跟著轉 */
const tSwitch = bootLang("topic.html", "?t=" + t0id + "&p=" + firstMcIndex(LESSONS.topics[0]), null, "zh");
const chipZh = tSwitch.$(".cmd-hints .ch-title").textContent;
tSwitch.ctx.window.LEARN_I18N.set("en");
const chipEn = tSwitch.$(".cmd-hints .ch-title").textContent;
ok(chipZh !== chipEn && /Command/.test(chipEn),
   "切到英文後，題目字眼標題變成英文（" + chipZh + " → " + chipEn + "）");

/* 重繪必須 idempotent：切幾次語言都不可以疊出多份內容
   （曾經的 bug：renderIndex/renderWrong 只 appendChild 沒有清空容器）*/
const lDup = bootLang("foundations.html", "", null, "both");
const cardsBefore = lDup.$$(".course-link").length;
[0, 1, 2].forEach(i => lDup.$$(".langbar button")[i].click());
ok(lDup.$$(".course-link").length === cardsBefore && cardsBefore === navData.courses.length, "switching language does not duplicate course entries");
const packDup = bootLang("revision.html", "?pack=uniform-test", null, "both");
[0, 1, 2].forEach(i => packDup.$$(".langbar button")[i].click());
ok(packDup.$$(".pack-topic").length === 4 && packDup.$$(".stage-link").length === 1, "switching language does not duplicate pack sets or announcements");

const wDup = bootLang("wrong.html", "", JSON.stringify({
  mc: { "eph-ws01-q1": { picked: "A", correct: false, tries: 1, ts: 1 } }, long: {}, cards: {} }), "both");
const wBefore = wDup.$$(".wrong-item").length;
wDup.ctx.window.LEARN_I18N.set("en");
wDup.ctx.window.LEARN_I18N.set("zh");
ok(wBefore >= 1 && wDup.$$(".wrong-item").length === wBefore,
   "弱點升級庫切語言後項目數目不變（" + wBefore + " → " + wDup.$$(".wrong-item").length + "）");

/* ── 9c. 表達規範：不可用 Markdown 粗體（前端不 render，會原樣顯示）────── */
console.log("\n— 表達規範 —");
function allStrings(o, out) {
  if (typeof o === "string") out.push(o);
  else if (Array.isArray(o)) o.forEach((v) => allStrings(v, out));
  else if (o && typeof o === "object") Object.keys(o).forEach((k) => allStrings(o[k], out));
  return out;
}
const starHits = [];
[BANK, LESSONS, CARDS, SOLS].forEach((blob) => {
  allStrings(blob, []).forEach((t) => { if (t.indexOf("**") >= 0) starHits.push(t.slice(0, 30)); });
});
ok(starHits.length === 0,
   "課題資料不含 Markdown 粗體 **…**（前端不會 render，會原樣顯示）—— 找到 " +
   starHits.length + " 處" + (starHits.length ? "：" + starHits.slice(0, 3).join(" / ") : ""));

/* 數式一律英文（老師 2026-09-28）：中文只可出現在解說文字，math／highlight 一個漢字都不可有 */
const cjkRe = /[\u4e00-\u9fff]/;
const cjkHits2 = [];
function scanMath(o, inMath) {
  if (typeof o === "string") {
    if (inMath && cjkRe.test(o)) cjkHits2.push(o.slice(0, 28));
    return;
  }
  if (Array.isArray(o)) { o.forEach((v) => scanMath(v, inMath)); return; }
  if (o && typeof o === "object") {
    Object.keys(o).forEach((k) => scanMath(o[k], inMath || k === "math" || k === "highlight"));
  }
}
[BANK, LESSONS, CARDS, SOLS].forEach((b) => scanMath(b, false));
ok(cjkHits2.length === 0,
   "數式（math／highlight）不含中文（中文只出現在解說）—— 找到 " + cjkHits2.length + " 處" +
   (cjkHits2.length ? "：" + cjkHits2.slice(0, 3).join(" / ") : ""));

/* ── 9b. 長／短答（紙上作答）：加入弱點升級庫 + 英文題幹在中文模式要見到 ── */
console.log("\n— 長／短答：加入弱點升級庫 —");
const tDemo = LESSONS.topics[0];
const dSet = boot("topic.html", "?t=" + tDemo.id + "&p=1", null, "zh");
ok(!!dSet.$(".card[data-qid]") &&
   dSet.$(".card[data-qid]").getAttribute("data-qid") === tDemo.lessons[0].longQuestionIds[0],
   "長題不再合併成示範集：第 2 格就是第一條長題（單獨一頁）");
ok(/^1$/.test((((dSet.$$("#pagenav .pg")[1] || {}).textContent) || "").trim()),
   "導覽列用淨數字做標籤（" + ((dSet.$$("#pagenav .pg")[1] || {}).textContent || "") + "）");
ok(!!dSet.$(".card[data-qid] [data-weak]"), "長／短答有「加入弱點升級庫」按鈕");
dSet.$("[data-weak]").click();
ok(/已在弱點升級庫/.test(dSet.$("[data-weak]").textContent), "按一下 → 變成「已在弱點升級庫」");
ok(/（1）/.test((dSet.$("#wrong-count") || {}).textContent || ""), "弱點升級庫徽章變為 1");
dSet.$("[data-weak]").click();
ok(/加入弱點升級庫/.test(dSet.$("[data-weak]").textContent) &&
   !/已在/.test(dSet.$("[data-weak]").textContent), "再按一下 → 取消加入");

const wWeak = bootLang("wrong.html", "", JSON.stringify({
  mc: {}, long: {}, cards: {}, weak: { "eph-ws01-s01": { ts: 1 } } }), "zh");
ok(!!wWeak.$(".wrong-item"), "弱點升級庫列出自己加入的長／短答");
ok(/自己加入/.test((wWeak.$(".wrong-item") || {}).textContent || ""), "標示為「你自己加入的」");
ok(!!wWeak.$(".wrong-item .btn"), "有「再練一次」按鈕");

/* 題目現已中英齊全（老師審查要求）：短答題幹要有中英兩份 */
const scZh = bootLang("topic.html", "?t=" + tDemo.id + "&p=3", null, "zh");  // 第 3 格＝第一條短答
const stemZh = scZh.$(".card[data-qid] .q-stem");
ok(!!stemZh.querySelector(".l-zh") && !!stemZh.querySelector(".l-en"),
   "短答題幹中英齊全（.l-zh ＋ .l-en，biNode 契約）");
ok(/因式分解/.test(stemZh.querySelector(".l-zh").textContent || "") &&
   /Factorize/.test(stemZh.querySelector(".l-en").textContent || ""),
   "短答題幹：中文「因式分解」／英文「Factorize …」");
ok(!!scZh.$(".card[data-qid] .q-kind"), "短答題有「短答 / Short answer」標記");
ok(!!scZh.$(".card[data-qid] [data-weak]"), "短答題一樣可以加入弱點升級庫");

/* 弱點升級庫「再練一次」的基礎：?q=<qid> 要直接跳到那一題（長題也要跳得中） */
const jumpQ = boot("topic.html", "?t=ws01c&q=eph-ws01c-q05", null, "zh");
ok(!!jumpQ.$(".card[data-qid]") &&
   jumpQ.$(".card[data-qid]").getAttribute("data-qid") === "eph-ws01c-q05",
   "?q=<qid> 直接跳到那一條長題（弱點升級庫「再練一次」用）");

/* ── 10. 基調驗證：問 AI 提問生成 ────────────────────────────────────── */
console.log("\n— 基調：問 AI 提問生成 —");
const MC0 = BANK.filter((q) => q.type === "mc")[0];
const pQ = bootLang("topic.html", "?t=" + MC0.topic + "&p=" + firstMcIndex(LESSONS.topics[0]), null, "zh");
const aiBtn = pQ.$("#topic-body .card[data-qid] .hint-row .btn-ai");
ok(!!aiBtn, "練習題有「問 AI」按鈕");
pQ.$("#topic-body .card[data-qid] .hint-row button").click();     // 先顯示第一步 → 應該出「問 AI」小按鈕
ok(pQ.$$("#topic-body .card[data-qid] .ai-step").length === 1, "每個題解步驟旁有「問 AI」小按鈕");

pQ.$$("#topic-body .card[data-qid] .ai-step")[0].click();         // 聚焦第 1 步的提問
const modal = pQ.$(".prompt-modal");
ok(!!modal, "按「問 AI」會開提問視窗");
const prev = pQ.$(".pm-preview");
const statusEl = pQ.$(".pm-status");        // 關窗後節點仍在，Promise 完成後才驗
const txt = prev ? prev.value : "";
ok(txt.length > 150, "視窗即時生成 prompt（" + txt.length + " 字）");
ok(txt.indexOf(MC0.code) >= 0, "prompt 帶入題號 " + MC0.code);
ok(txt.indexOf("第 1 步") >= 0, "prompt 指明聚焦第 1 步");
ok(/DSE/.test(txt) && /數學導師|導師|考生/.test(txt), "prompt 帶入角色與學生情境");
ok(txt.indexOf("請你這樣做") >= 0, "prompt 有列明要求");

const cb = pQ.$('.pm-opt input[data-opt="simpler"]');
cb.checked = true;
cb.onchange();
ok(pQ.$(".pm-preview").value.indexOf("更淺白") >= 0, "勾選「用更淺白的方式解釋」會加入相應要求");

pQ.$("[data-pm-copy]").click();
ok(pQ.clip() === pQ.$(".pm-preview").value, "按「複製」會把整份 prompt 寫入剪貼簿");
pQ.$(".pm-x").click();
ok(!pQ.$(".prompt-modal"), "按 ✕ 會關閉視窗");

/* 英文模式：同一題要生成英文 prompt */
const pEN = bootLang("topic.html", "?t=" + MC0.topic + "&p=" + firstMcIndex(LESSONS.topics[0]), null, "en");
pEN.$("#topic-body .card[data-qid] .hint-row .btn-ai").click();
const txtEn = pEN.$(".pm-preview").value;
ok(/tutor|HKDSE/.test(txtEn) && /DSE Mathematics candidate/.test(txtEn), "英文模式生成英文 prompt");
ok(!/請你這樣做/.test(txtEn), "英文 prompt 內不含中文字眼");

/* 提示模板本身：中英對稱（新增課題不用改，但改模板要齊）*/
const TPL = JSON.parse(indexJs.slice(indexJs.indexOf("{"), indexJs.lastIndexOf("}") + 1)).promptTemplates;
ok(!!TPL && !!TPL.zh && !!TPL.en, "index.js 已內嵌中英各一份提問模板");
ok(TPL.zh.requirements.length === TPL.en.requirements.length, "中英模板的要求數目一致");
ok(["simpler", "examples", "examTips", "visual", "practice"].every(
   (k) => TPL.zh.options[k] && TPL.en.options[k] && TPL.zh.optionLabels[k] && TPL.en.optionLabels[k]),
   "五個可選項中英齊全（含標籤）");

/* ── 10b. 進階解法／驗算（solution.alt）：MC 與長題共用 ─────────────── */
console.log("\n— 進階解法／驗算（alt）—");
const mcAlt = BANK.filter((q) => q.type === "mc" && q.topic === "ws01b");
ok(mcAlt.length === 27, "ws01b 有 27 題 MC（" + mcAlt.length + "）");
ok(mcAlt.every((q) => (((SOLS[q.id] || {}).solution || {}).alt || []).length >= 1),
   "ws01b 每題 MC 都有至少一條另解／驗算（代入法或展開法）");
ok(/does not prove an identity/.test(SOLS["eph-ws01b-m12"].solution.alt[0].en),
   "numerical checking explains that one match does not prove an identity");
ok(/Expand/.test(SOLS["eph-ws01-ex01"].solution.alt[0].en),
   "ex01 offers a reproducible expansion check without model-specific calculator menus");

/* WS06: polynomial course, exact long division, domains and source diagram. */
const polynomialSeed = JSON.stringify({ mc: {}, long: {}, cards: {}, study: {
  "quadratic-equations": { cards: {}, recall: { "ws05-c1": true } }
} });
const polynomialCourse = boot("topic.html", "?course=polynomials", polynomialSeed);
ok(polynomialCourse.$$("#factor-jump option").length === 8 && /多項式/.test(polynomialCourse.$("#topic-name").textContent),
   "WS06 opens as a guided course with eight polynomial concepts");
polynomialCourse.$$(".recall-option")[0].click(); polynomialCourse.$(".recall-actions button").click();
ok(polynomialCourse.store().study.polynomials.recall["ws06-c1"] &&
   polynomialCourse.store().study["quadratic-equations"].recall["ws05-c1"],
   "polynomial recall is isolated from quadratic progress");
const divisionConcept = bootConcept("polynomials", "ws06-c2");
const conceptDivision = divisionConcept.$(".polynomial-division");
ok(!!conceptDivision && !!conceptDivision.querySelector(".division-divisor .katex") &&
   !!conceptDivision.querySelector(".division-quotient .katex"),
   "long-division concept shows the actual bracket, divisor and quotient");
const quotientPositions = conceptDivision ? Array.from(conceptDivision.querySelectorAll(".division-quotient .division-cell")) : [];
ok(quotientPositions.length === 4 && quotientPositions.slice(0,3).every(cell => cell.querySelector(".katex")) &&
   !quotientPositions[3].querySelector(".katex"),
   "quotient x squared, plus x and plus one sit above x cubed, zero x squared and zero x");
ok(!!conceptDivision && conceptDivision.querySelectorAll(".division-product").length === 3 &&
   conceptDivision.querySelectorAll(".division-remainder").length === 3,
   "long-division concept shows every multiply-back and subtraction round");
ok(!!conceptDivision && conceptDivision.querySelector(".division-scroll[tabindex='0']") &&
   !conceptDivision.querySelector(".katex-error"),
   "long-division working supports keyboard scrolling and clean typesetting");
const polynomialDivision = boot("topic.html", "?course=polynomials&q=eph-ws06-a08");
polynomialDivision.$(".demo-try button").click();
ok(!!polynomialDivision.$(".step-think.pending"), "long division offers a leading-term decision before revealing work");
polynomialDivision.$$(".think-opt")[1].click();
ok(!!polynomialDivision.$(".think-hint"), "wrong leading-term decision receives a concrete hint");
polynomialDivision.$(".think-skip").click();
ok(polynomialDivision.$$(".division-table").length === 1, "skipping the decision reveals the first long-division round");
polynomialDivision.$$("button").find(b => /全部顯示/.test(b.textContent)).click();
ok(polynomialDivision.$$(".division-table").length === 3 && polynomialDivision.$$(".division-table").slice(-1)[0].querySelectorAll(".division-product").length === 3 && !polynomialDivision.$(".katex-error"),
   "all three cumulative long-division rounds retain the bracket, quotient and clean maths");
["a09", "a10", "a11"].forEach(suffix => {
  const demo = boot("topic.html", "?course=polynomials&q=eph-ws06-" + suffix);
  demo.$(".demo-try button").click();
  demo.$$("button").find(b => /全部顯示/.test(b.textContent)).click();
  const table = demo.$(".division-table");
  ok(!!table && !!table.querySelector(".division-bracket") && !demo.$(".katex-error"),
     "actual long-division layout handles the non-monic or quadratic divisor in " + suffix);
  const lastTable = demo.$$(".division-table").slice(-1)[0];
  const occupied = Array.from(lastTable.querySelectorAll(".division-quotient .division-cell")).map(cell => !!cell.querySelector(".katex"));
  const expected = {a09:[true,false,true,false],a10:[true,true,false,false],a11:[true,true,true,false,false]}[suffix];
  ok(JSON.stringify(occupied) === JSON.stringify(expected), "quotient positions retain the divisor-degree shift and any missing term in " + suffix);
});
const polynomialDomain = boot("topic.html", "?course=polynomials&q=eph-ws06-key20");
polynomialDomain.$(".demo-try button").click();
polynomialDomain.$$("button").find(b => /全部顯示/.test(b.textContent)).click();
const domainSource = SOLS["eph-ws06-key20"].solution.steps.slice(-1)[0].math;
ok(/notin/.test(domainSource) && /4/.test(domainSource) && /原式/.test(polynomialDomain.$(".steps").textContent),
   "cancelled factors retain every original excluded input");
const polynomialCurve = boot("topic.html", "?course=polynomials&q=eph-ws06-b26");
const curveGiven = polynomialCurve.$(".fig svg");
ok(!!curveGiven && !/12|\(1,6\)|\(2,3\)/.test(curveGiven.textContent),
   "area problem supplies its given variable-point diagram without answer positions");
polynomialCurve.$(".demo-try button").click();
polynomialCurve.$$("button").find(b => /全部顯示/.test(b.textContent)).click();
ok(polynomialCurve.$$(".fig svg").length === 1 && polynomialCurve.$(".fig svg") === curveGiven &&
   /三個不同/.test(polynomialCurve.$(".steps").textContent),
   "worked area solution retains one given diagram and checks all three valid positions");
polynomialCurve.$$(".lcheck").forEach((box,i) => pickLc(box,CHECKS["eph-ws06-b26"][i].answer));
ok(["(a)","(b)(i)","(b)(ii)"].every(part => polynomialCurve.store().lc["eph-ws06-b26|"+part].correct),
   "nested source-part checks save independently");
const polynomialMc = boot("topic.html", "?course=polynomials&q=eph-ws06-m16");
const polynomialMcCard = polynomialMc.$('.card[data-qid="eph-ws06-m16"]');
answerCard(polynomialMcCard,"A");
ok(!polynomialMc.store().mc["eph-ws06-m16"].correct && !!polynomialMcCard.querySelector('[role="status"]'),
   "nonzero-parameter MC supports a wrong-answer retry");
answerCard(polynomialMcCard,"C");
ok(polynomialMc.store().mc["eph-ws06-m16"].correct, "correct one-half parameter is saved after retry");
const polynomialEnglish = bootLang("topic.html", "?course=polynomials&q=eph-ws06-b13", null, "en");
ok(/irrational/.test(polynomialEnglish.$(".card").textContent) && !polynomialEnglish.$(".katex-error"),
   "English root-classification source and maths render cleanly");
const polynomialBoth = bootLang("topic.html", "?course=polynomials&q=eph-ws06-m03", null, "both");
const polynomialBothCard = polynomialBoth.$('.card[data-qid="eph-ws06-m03"]');
polynomialBothCard.querySelector('.btn-ai').click();
ok(/frac/.test(polynomialBoth.$('.pm-preview').value),
   "polynomial AI prompt includes the original transcribed fraction");

/* 卷一長題也要有另解／驗算（老師第二輪審查） */
const longAlt = BANK.filter((q) => q.type === "long" && q.topic === "ws01c");
ok(longAlt.length === 32 && longAlt.every((q) => (((SOLS[q.id] || {}).solution || {}).alt || []).length >= 1),
   "ws01c 全部 32 題都有驗算法（alt）");
ok(/every coefficient/.test(SOLS["eph-ws01c-q30"].solution.alt[0].en),
   "q30 checks every coefficient rather than treating constants as proof");
ok(!!(((BANK.filter((q) => q.id === "eph-ws01c-q01")[0] || {}).stem || {}).zh),
   "ws01c 題幹有中文（q01 已補回）");
const altQ = boot("topic.html", "?t=ws01&p=1", null, "zh");
const allBtnA = altQ.$$(".card .btn").filter((b) => /全部顯示/.test(b.textContent))[0];
ok(!!allBtnA, "示範頁有「全部顯示」按鈕");
if (allBtnA) allBtnA.click();
ok(!!altQ.$(".alt-toggle"), "看完示範後出現「進階解法／驗算」按鈕（長題也支援 alt）");
ok(!!altQ.$(".alt-body.hidden"), "另解預設收起");
if (altQ.$(".alt-toggle")) {
  altQ.$(".alt-toggle").click();
  ok(!altQ.$(".alt-body").classList.contains("hidden"), "按一下 → 另解展開");
}

/* ── 11. 版本戳：一定要是「內容 hash」，不可退回小時制 ─────────────────── */
console.log("\n— 版本戳（cache stamp）—");
["index.html", "foundations.html", "revision.html", "topic.html", "wrong.html"].forEach((p) => {
  const txt = fs.readFileSync(path.join(root, p), "utf8");
  ok(/window\.__V = "[0-9a-f]{8}"/.test(txt),
     p + " 的 ?v= 由 make_learn_data.py 依內容 hash 寫入");
  ok(!/new Date\(\)\.toISOString\(\)\.slice\(0, 13\)/.test(txt),
     p + " 不再用小時制快取戳（同一小時內再部署會取到舊檔）");
  const stamp = (txt.match(/window\.__V = "([0-9a-f]{8})"/) || [])[1];
  ok(!!stamp && txt.indexOf('assets/style.css?v=' + stamp) >= 0,
     p + " 的 style.css 帶同一個內容版本戳（?v=）");
  const progressScript = txt.indexOf('assets/learn-progress.js?v=');
  ok(progressScript >= 0 && progressScript < txt.indexOf('assets/app.js?v='),
     p + " loads the versioned progress module before the app");
  ["learn-reading.js", "learn-math.js"].forEach(name => {
    const script = txt.indexOf('assets/' + name + '?v=');
    ok(script >= 0 && script < txt.indexOf('assets/app.js?v='),
       p + " loads the versioned " + name + " before the app");
  });
});
/* start.html 不載入 app.js（沒有 window.__V），但樣式表一樣要帶 ?v= */
const startTxt = fs.readFileSync(path.join(root, "start.html"), "utf8");
ok(/assets\/style\.css\?v=[0-9a-f]{8}/.test(startTxt),
   "start.html 的 style.css 同樣帶內容版本戳");

/* 剪貼簿是 Promise，最後等一個 microtask 才驗狀態提示，然後才總結 */
setTimeout(() => {
  ok(!!statusEl && /已複製/.test(statusEl.textContent), "複製後顯示狀態提示（剪貼簿完成後）");
  console.log("\n" + (fails ? fails + " test(s) FAILED" : "all DSE Pass smoke tests passed"));
  process.exit(fails ? 1 : 0);
}, 0);
