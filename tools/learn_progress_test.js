/* 作答生命週期契約：真實 interface，記憶體 storage adapter，無 DOM 相依。 */
const assert = require("node:assert/strict");
const { test } = require("node:test");
const progress = require("../assets/learn-progress.js");

function memory(seed) {
  let value = typeof seed === "string" ? seed : seed ? JSON.stringify(seed) : null;
  const writes = [];
  return {
    writes,
    getItem(key) { assert.equal(key, "dse-learn:v1"); return value; },
    setItem(key, next) { assert.equal(key, "dse-learn:v1"); value = next; writes.push(JSON.parse(next)); },
    saved() { return JSON.parse(value); },
  };
}
const question = { id: "eph-ws01-m01", answer: "C" };
const qid = "eph-ws01-q01";
const partA = { part: "(a)", answer: "B" };
const partB = { part: "(b)", answer: "C" };

test("load supplies defaults, retains other progress and does not rewrite storage", () => {
  const storage = memory({ study: { factorization: { recall: { c1: true } } }, future: { version: 2 } });
  const book = progress.create(storage);
  assert.equal(storage.writes.length, 0);
  assert.equal(book.mc(question.id), null);
  assert.equal(book.check(qid, "(a)"), null);
  assert.deepEqual(book.wrongList(), []);
  book.progress.long[qid] = true;
  book.save();
  assert.deepEqual(storage.saved().future, { version: 2 });
  assert.deepEqual(storage.saved().study, { factorization: { recall: { c1: true } } });
  assert.equal(storage.saved().long[qid], true);
});

test("renamed parcel part preserves earlier progress and prefers the current record", () => {
  const id = "p1s3-q14";
  const item = { part: "(b)(i)", answer: "B" };
  const legacy = id + "|(b)";
  const storage = memory({ lc: { [legacy]: { picked: "C", final: false, tries: 1 } } });
  const book = progress.create(storage);
  assert.equal(book.check(id, item.part).status, "retry");
  assert.equal(book.check(id, "(b)(ii)"), null);
  assert.equal(book.check("p1s2-q14", item.part), null);
  assert.equal(storage.writes.length, 0);
  assert.equal(book.submitCheck(id, item, "B").tries, 2);
  const reopened = progress.create(storage);
  assert.equal(reopened.check(id, item.part).status, "correct");
  assert.equal(reopened.checksDone(id, [item]), true);
  for (const prior of [{ skipped: true }, { final: true, correct: true }]) {
    assert.equal(progress.create(memory({ lc: { [legacy]: prior } })).checksDone(id, [item]), true);
  }
});

test("broken or blocked storage permits in-memory study", () => {
  for (const seed of ["invalid json", "null", "true", "[]"]) {
    const book = progress.create(memory(seed));
    assert.deepEqual(book.wrongList(), []);
    assert.equal(book.submitMc(question, "C").correct, true);
  }
  const blocked = progress.create({ getItem() { throw Error("blocked"); }, setItem() { throw Error("blocked"); } });
  assert.equal(blocked.submitMc(question, "C").correct, true);
  assert.equal(blocked.mc(question.id).locked, true);
});

test("MC persists only submissions; first miss survives reload without settling", () => {
  const storage = memory();
  const book = progress.create(storage, () => 100);
  assert.equal(book.submitMc(question, null), null);
  assert.equal(storage.writes.length, 0);
  const first = book.submitMc(question, "A");
  assert.equal(first.status, "retry");
  assert.equal(first.locked, false);
  assert.deepEqual(storage.saved().mc[question.id], {
    picked: "A", correct: false, tries: 1, hinted: false, final: false, ts: 100,
  });
  assert.deepEqual(book.wrongList(), []);
  const reopened = progress.create(storage, () => 200);
  assert.equal(reopened.mc(question.id).status, "retry");
  const last = reopened.submitMc(question, "B");
  assert.equal(last.status, "wrong");
  assert.equal(last.tries, 2);
  assert.equal(last.locked, true);
  assert.deepEqual(reopened.wrongList(), [question.id]);
  assert.deepEqual(storage.saved().weak, {}); // MC 錯題由記錄推導，不另寫 weak。
  assert.equal(progress.create(storage).submitMc(question, "C"), null);
  assert.equal(storage.writes.length, 2);
});

test("MC can recover on second try, keeping hinted and unknown record fields", () => {
  const storage = memory({ mc: { [question.id]: { picked: "A", correct: false, tries: 1,
    final: false, hinted: true, future: "retained" } } });
  const book = progress.create(storage, () => 40);
  const result = book.submitMc(question, "C", false);
  assert.equal(result.status, "correct");
  assert.equal(result.tries, 2);
  assert.equal(result.locked, true);
  assert.equal(storage.saved().mc[question.id].hinted, true);
  assert.equal(storage.saved().mc[question.id].future, "retained");
  assert.deepEqual(book.wrongList(), []);
});

test("legacy MC is settled without rewriting it; explicit final:false remains retryable", () => {
  const storage = memory({ mc: {
    legacy: { picked: "A", correct: false, tries: 1 },
    correct: { picked: "C", correct: true },
    retry: { picked: "B", correct: false, final: false },
  } });
  const book = progress.create(storage);
  assert.equal(book.mc("legacy").locked, true);
  assert.equal(book.mc("correct").locked, true);
  assert.equal(book.mc("retry").locked, false);
  assert.deepEqual(book.wrongList(), ["legacy"]);
  assert.equal(storage.writes.length, 0);
  assert.equal(book.submitMc({ id: "legacy", answer: "C" }, "C"), null);
  assert.equal(book.submitMc({ id: "retry", answer: "C" }, "C").tries, 2);
});

test("long checks retry independently and commit final miss with auto weak atomically", () => {
  const storage = memory();
  const book = progress.create(storage, () => 10);
  assert.equal(book.submitCheck(qid, partA, null), null);
  assert.equal(book.submitCheck(qid, partA, "A").status, "retry");
  assert.equal(book.checksDone(qid, [partA, partB]), false);
  assert.equal(book.weak(qid), null);
  const reopened = progress.create(storage, () => 20);
  assert.equal(reopened.submitCheck(qid, partA, "D").status, "wrong");
  assert.deepEqual(storage.saved().lc[qid + "|(a)"], { picked: "D", correct: false,
    tries: 2, final: true, ts: 20 });
  assert.deepEqual(storage.writes[1].weak[qid], { ts: 20, auto: true });
  assert.equal(storage.writes.length, 2);
  assert.equal(reopened.check(qid, "(b)"), null);
  assert.equal(reopened.submitCheck(qid, partB, "C").status, "correct");
  assert.equal(reopened.checksDone(qid, [partA, partB]), true);
  assert.deepEqual(reopened.weak(qid), { ts: 20, auto: true }); // 其他部份答對不清弱點。
});

test("legacy long checks without final do not unlock steps", () => {
  const storage = memory({ lc: { [qid + "|(a)"]: { picked: "B", correct: true, tries: 1 } } });
  const book = progress.create(storage, () => 1);
  assert.equal(book.check(qid, "(a)").locked, false);
  assert.equal(book.checksDone(qid, [partA]), false);
  assert.equal(storage.writes.length, 0);
  assert.equal(book.submitCheck(qid, partA, "B").tries, 2);
  assert.equal(book.checksDone(qid, [partA]), true);
});

test("long-check completion still requires a boolean flag in legacy data", () => {
  const book = progress.create(memory({ lc: { [qid + "|(a)"]: { skipped: "yes" } } }));
  assert.equal(book.checksDone(qid, [partA]), false);
});

test("skip preserves completed checks, writes only skipped state and never adds weak", () => {
  const storage = memory();
  const book = progress.create(storage, () => 10);
  book.submitCheck(qid, partA, "B");
  const completed = storage.saved().lc[qid + "|(a)"];
  assert.equal(book.skipCheck(qid, "(a)"), false);
  assert.equal(storage.writes.length, 1);
  assert.equal(book.skipCheck(qid, "(b)"), true);
  assert.deepEqual(storage.saved().lc[qid + "|(a)"], completed);
  assert.deepEqual(storage.saved().lc[qid + "|(b)"], { skipped: true, ts: 10 });
  assert.equal(book.checksDone(qid, [partA, partB]), true);
  assert.deepEqual(book.wrongList(), []);
  const reopened = progress.create(storage);
  assert.equal(reopened.submitCheck(qid, partB, "C"), null);
  assert.equal(reopened.skipCheck(qid, "(b)"), false);
});

test("manual weak timestamp survives auto classification; removing weak leaves checks", () => {
  let time = 1;
  const storage = memory();
  const book = progress.create(storage, () => time++);
  assert.equal(book.toggleWeak(qid), true);
  assert.deepEqual(book.weak(qid), { ts: 1 });
  book.submitCheck(qid, partA, "A");
  book.submitCheck(qid, partA, "A");
  assert.deepEqual(book.weak(qid), { ts: 1, auto: true });
  assert.equal(book.toggleWeak(qid), false);
  assert.equal(book.check(qid, "(a)").status, "wrong");
  assert.deepEqual(book.wrongList(), []);
});

test("long resubmission replaces old fields; MC attempts preserve them", () => {
  const storage = memory({ lc: { [qid + "|"]: { final: false, tries: 1, future: "old" } } });
  const book = progress.create(storage, () => 3);
  book.submitCheck(qid, { answer: "A" }, "A");
  assert.deepEqual(storage.saved().lc[qid + "|"], { picked: "A", correct: true, tries: 2, final: true, ts: 3 });
});

test("weak list is a sorted union of settled MC misses and manual/auto entries", () => {
  const book = progress.create(memory({ mc: {
    z: { correct: false, final: true }, y: { correct: false }, x: { correct: false, final: false },
    correct: { correct: true },
  }, weak: { a: { ts: 1 }, z: { auto: true } } }));
  assert.deepEqual(book.wrongList(), ["a", "y", "z"]);
});

test("retry clears one question and all its parts while retaining all other progress", () => {
  const seed = { mc: { [qid]: { correct: false }, [qid + "0"]: { correct: true } },
    weak: { [qid]: { auto: true }, other: { ts: 1 } },
    lc: { [qid + "|(a)"]: { final: true }, [qid + "|(b)"]: { skipped: true },
      [qid + "0|(a)"]: { final: false } },
    long: { [qid]: true }, cards: { l1: true }, mastered: { course: { ts: 1 } },
    cardOk: { c1: true }, study: { factorization: { recall: { c1: true } } }, future: 4 };
  const storage = memory(seed);
  const book = progress.create(storage);
  book.retry(qid);
  const expected = structuredClone(seed);
  delete expected.mc[qid]; delete expected.weak[qid];
  delete expected.lc[qid + "|(a)"]; delete expected.lc[qid + "|(b)"];
  assert.deepEqual(storage.saved(), expected);
});

test("clearing weak spots includes first MC misses and all checks, keeping correct MC and viewed progress", () => {
  const storage = memory({ mc: { correct: { correct: true }, first: { correct: false, final: false },
    wrong: { correct: false, final: true } },
    lc: { correct: { final: true, correct: true }, skipped: { skipped: true } }, weak: { manual: { ts: 1 } },
    long: { viewed: true }, study: { course: { recall: { c1: true } } } });
  const book = progress.create(storage);
  book.clearWrong();
  assert.deepEqual(storage.saved().mc, { correct: { correct: true } });
  assert.deepEqual(storage.saved().lc, {});
  assert.deepEqual(storage.saved().weak, {});
  assert.deepEqual(storage.saved().long, { viewed: true });
  assert.deepEqual(storage.saved().study, { course: { recall: { c1: true } } });
});

test("full reset clears study and future fields as before and saves the new progress object", () => {
  const storage = memory({ study: { course: {} }, future: true });
  const book = progress.create(storage);
  book.reset();
  assert.deepEqual(storage.saved(), { mc: {}, long: {}, cards: {}, weak: {}, lc: {}, mastered: {}, cardOk: {} });
  book.progress.cards.lesson = true;
  book.save();
  assert.equal(storage.saved().cards.lesson, true);
});
