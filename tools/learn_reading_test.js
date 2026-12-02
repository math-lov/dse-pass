const assert = require("node:assert/strict");
const { test } = require("node:test");
const { create } = require("../assets/learn-reading.js");

function topic(id) {
  return { id, cmdHints: [{ en: id, zh: id }], lessons: [
    { id: id + "-1", title: { zh: "第一節", en: "Lesson 1" },
      cards: [{ id: id + "-c1", title: { zh: "概念一" } }, { id: id + "-c2", title: { zh: "概念二" } }],
      long: [{ id: id + "-q1", code: "EX1" }, { id: id + "-q2", code: "S1" }],
      pages: [[{ id: id + "-m1", code: "M1" }]] },
    { id: id + "-2", title: { zh: "第二節", en: "Lesson 2" }, cards: [{ id: id + "-c3" }],
      long: [{ id: id + "-q3", code: "Q3" }], pages: [[{ id: id + "-m2", code: "M2" }]] },
  ] };
}
const index = { topics: [{ id: "a" }, { id: "b" }], navigation: {
  courses: [{ id: "guided", topicIds: ["a", "b"], learningMode: "guided" },
    { id: "plain", topicIds: ["a", "b"] }, { id: "empty", topicIds: ["held"] }],
  packs: [{ id: "exam", topicIds: ["a", "b"] }, { id: "empty", topicIds: ["held"] }],
} };

test("ordinary topics keep lesson order, one card page per lesson and one question per long page", () => {
  const position = create(index, "?t=a").position(topic("a"));
  assert.deepEqual(position.pages.map(p => p.kind), ["cards", "long", "long", "mc", "cards", "long", "mc"]);
  assert.equal(position.pages[1].q.id, "a-q1");
  assert.equal(position.pages[2].q.id, "a-q2");
  assert.equal(position.first("mc"), 3);
  assert.equal(position.previous("long", 5), 2);
  assert.equal(position.previous("long", 0), -1);
});

test("combined course loading keeps declared source order despite reversed callbacks", () => {
  const route = create(index, "?course=guided");
  const calls = {}, results = [];
  route.load(route.id, (id, callback) => { calls[id] = callback; }, data => results.push(data));
  const a = topic("a"), b = topic("b");
  calls.b(b);
  assert.deepEqual(results, []);
  calls.a(a);
  assert.equal(results.length, 1);
  assert.deepEqual(results[0].sourceTopics, [a, b]);
  assert.equal(results[0].lessons[0], a.lessons[0]);
  const p = route.position(results[0]);
  assert.deepEqual(p.pages.map(page => page.kind), ["cards", "cards", "cards", "cards",
    "long", "long", "long", "long", "long", "long", "mc", "mc", "mc", "mc"]);
  assert.deepEqual(p.entries("mc").map(e => e.label.zh), ["M1", "M2", "M1", "M2"]);
});

test("any selected source load failure fails the whole course", () => {
  const route = create(index, "?course=guided");
  let result = "pending";
  const callbacks = {};
  route.load(route.id, (id, callback) => { callbacks[id] = callback; }, value => { result = value; });
  callbacks.a(topic("a")); callbacks.b(null);
  assert.equal(result, null);
});

test("unknown topic, course or empty course does not invoke the loader", () => {
  for (const query of ["?t=unknown", "?course=unknown", "?course=empty"]) {
    const route = create(index, query);
    let result = "pending";
    route.load(route.id, () => assert.fail("loader must not run"), value => { result = value; });
    assert.equal(result, null);
  }
});

test("question focus overrides page; invalid focus leaves the clamped page", () => {
  const cases = [["?t=a&p=999&q=a-q2", 2, "a-q2"], ["?t=a&p=-10&q=a-m2", 6, "a-m2"],
    ["?t=a&p=999&q=missing", 6, null], ["?t=a&p=word", 0, null], ["?t=a&p=-4", 0, null],
    ["?t=a&p=3tail", 3, null], ["?t=a&q=__proto__", 0, null]];
  for (const [query, page, qid] of cases) {
    const p = create(index, query).position(topic("a"));
    assert.equal(p.current, page, query); assert.equal(p.focusQid, qid, query);
  }
});

test("explicit card overrides saved card only inside the current lesson", () => {
  const p = create(index, "?course=guided&card=a-c2").position(topic("a"));
  assert.equal(p.cardIndex(p.pages[0], 0), 1);
  const outside = create(index, "?course=guided&card=a-c3").position(topic("a"));
  assert.equal(outside.current, 0);
  assert.equal(outside.cardIndex(outside.pages[0], 1), 1);
  assert.equal(outside.cardIndex(outside.pages[0], 99), 1);
  assert.equal(outside.cardIndex(outside.pages[0], -9), 0);
  assert.equal(outside.concept("a-c3").page, 4);
  assert.equal(outside.concept("__proto__"), null);
});

test("destinations retain valid pack context and drop stale question/card focus", () => {
  const course = create(index, "?course=guided&from=exam&q=old&card=old");
  assert.equal(course.url("guided", 2), "topic.html?course=guided&p=2&from=exam");
  assert.equal(course.url("guided", 0, "a-c2"), "topic.html?course=guided&p=0&from=exam&card=a-c2");
  assert.equal(create(index, "?t=a&pack=exam").url("a", 3), "topic.html?t=a&p=3&pack=exam");
  assert.equal(create(index, "?t=a&pack=unknown").url("a", 3), "topic.html?t=a&p=3");
});

test("route retains case normalization, empty-course precedence and navigation area", () => {
  assert.equal(create(index, "?t=A").id, "a");
  assert.equal(create(index, "?course=&t=b").courseRequested, true);
  assert.equal(create(index, "?course=&t=b").id, "b");
  assert.equal(create(index, "").id, "a");
  assert.equal(create({}, "").id, "");
  assert.equal(create(index, "?t=a&pack=exam").context("a").area, "revision");
  assert.equal(create(index, "?course=guided&from=exam").context("guided").area, "foundations");
});

test("guided source hints follow the lesson without mutating course metadata", () => {
  const a = topic("a"), b = topic("b");
  const combined = { id: "guided", lessons: a.lessons.concat(b.lessons), sourceTopics: [a, b], cmdHints: a.cmdHints };
  const original = JSON.stringify(combined);
  const p = create(index, "?course=guided").position(combined);
  assert.deepEqual(p.hints(2), b.cmdHints);
  assert.equal(JSON.stringify(combined), original);
  const plain = create(index, "?course=plain").position(combined);
  assert.deepEqual(plain.hints(2), a.cmdHints);
});

test("activity navigation includes all cards and supplies selected neighbours", () => {
  const p = create(index, "?course=guided").position(topic("a"));
  const activity = p.activity("cards", 0, 1);
  assert.equal(activity.selected, 1);
  assert.equal(activity.previous.card.id, "a-c1");
  assert.equal(activity.next.card.id, "a-c3");
  assert.equal(p.concept("a-c3").entryIndex, 2);
});

test("long labels resolve duplicate suffixes and MC labels retain their prefix", () => {
  const p = create(index, "?t=a&p=1").position(topic("a"));
  const nav = p.navItems();
  assert.deepEqual(nav.filter(i => i.kind === "long").map(i => i.label), ["1", "2"]);
  assert.deepEqual(nav.filter(i => i.kind === "mc").map(i => i.label), ["P1", "P2"]);
  assert.deepEqual(nav.filter(i => i.kind === "separator").map(i => i.lessonIndex), [0, 1]);
});

test("collapse uses logical indices, including one hidden group per lesson", () => {
  const t = topic("a");
  t.lessons = [t.lessons[0]];
  t.lessons[0].long = Array.from({ length: 7 }, (_, i) => ({ id: "q" + i, code: "Q" + (i + 1) }));
  const p = create(index, "?t=a&p=4").position(t);
  const nav = p.navItems();
  assert.deepEqual(nav.filter(i => i.kind === "more"), [{ kind: "more", page: 1, count: 2, codes: ["Q1", "Q7"] }]);
  assert.deepEqual(nav.filter(i => i.kind === "long").map(i => i.page), [2, 3, 4, 5, 6]);
  const course = create(index, "?course=guided").position(t);
  assert.ok(course.navItems().every(i => i.kind === "cards"));
});
