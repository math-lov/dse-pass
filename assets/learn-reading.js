/* 閱讀位置：網址、載入、邏輯頁序、概念定位與導覽資料；不依賴 DOM。 */
(function (root, factory) {
  "use strict";
  var reading = factory();
  if (typeof module === "object" && module.exports) module.exports = reading;
  else root.LEARN_READING = reading;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function find(items, id) { return (items || []).find(function (item) { return item.id === id; }) || null; }

  function create(index, search) {
    var params = new URLSearchParams(search);
    var navigation = index.navigation || {};
    var courseRequested = params.has("course");
    var courseId = params.get("course");
    var id = (courseId || params.get("t") || ((index.topics || [])[0] || {}).id || "").toLowerCase();
    var selectedPack = find(navigation.packs, params.get("pack") || params.get("from"));
    var guided = (navigation.courses || []).some(function (course) {
      return course.id === courseId && course.learningMode === "guided";
    });

    function availableTopics(ids) {
      return (ids || []).map(function (tid) { return find(index.topics, tid); }).filter(Boolean);
    }

    function context(tid) {
      var course = courseRequested ? find(navigation.courses, tid) :
        (navigation.courses || []).find(function (c) { return availableTopics(c.topicIds).length && c.topicIds.indexOf(tid) >= 0; });
      var pack = selectedPack || (!courseRequested && !course ?
        (navigation.packs || []).find(function (p) { return availableTopics(p.topicIds).length && p.topicIds.indexOf(tid) >= 0; }) : null);
      return { course: course || null, pack: pack || null,
        area: (params.has("pack") || (!courseRequested && !course)) && pack ? "revision" : "foundations",
        showFoundation: params.has("pack") && !!course };
    }

    function url(tid, page, card) {
      var query = new URLSearchParams();
      query.set(courseRequested ? "course" : "t", tid);
      query.set("p", String(page));
      if (selectedPack) query.set(courseRequested ? "from" : "pack", selectedPack.id);
      return "topic.html?" + query.toString() + (card ? "&card=" + encodeURIComponent(card) : "");
    }

    function load(tid, loadTopic, callback) {
      if (!courseRequested) {
        if (!find(index.topics, tid)) { callback(null); return; }
        loadTopic(tid, callback); return;
      }
      var course = find(navigation.courses, tid);
      var topics = course ? availableTopics(course.topicIds) : [];
      if (!topics.length) { callback(null); return; }
      var loaded = new Array(topics.length), left = topics.length;
      topics.forEach(function (meta, i) {
        loadTopic(meta.id, function (topic) {
          loaded[i] = topic;
          if (--left) return;
          if (loaded.some(function (t) { return !t; })) { callback(null); return; }
          callback({ id: course.id, name: course.name, intro: course.description,
            lessons: loaded.reduce(function (all, t) { return all.concat(t.lessons || []); }, []),
            cmdHints: loaded[0].cmdHints || [], sourceTopics: loaded });
        });
      });
    }

    function position(topic) {
      var lessons = topic.lessons || [], pages = [];
      lessons.forEach(function (lesson) {
        if (lesson.cards && lesson.cards.length) pages.push({ kind: "cards", lesson: lesson });
        (lesson.long || []).forEach(function (q) { pages.push({ kind: "long", q: q, lesson: lesson }); });
        (lesson.pages || []).forEach(function (row) { pages.push({ kind: "mc", row: row, lesson: lesson }); });
      });
      if (topic.sourceTopics) {
        pages = ["cards", "long", "mc"].reduce(function (all, kind) {
          return all.concat(pages.filter(function (p) { return p.kind === kind; }));
        }, []);
      }
      var questionPages = Object.create(null), conceptEntries = Object.create(null);
      var byKind = { cards: [], long: [], mc: [] };
      pages.forEach(function (p, page) {
        if (p.kind === "cards") {
          (p.lesson.cards || []).forEach(function (card, cardIndex) {
            var entry = { page: page, card: card, cardIndex: cardIndex, label: card.title,
                          entryIndex: byKind.cards.length };
            if (!conceptEntries[card.id]) conceptEntries[card.id] = entry;
            byKind.cards.push(entry);
          });
        } else if (p.kind === "long") {
          if (questionPages[p.q.id] === undefined) questionPages[p.q.id] = page;
          byKind.long.push({ page: page, label: {
            zh: (p.q.code || "") + " · " + (p.lesson.title || {}).zh,
            en: (p.q.code || "") + " · " + (p.lesson.title || {}).en } });
        } else {
          p.row.forEach(function (q) { if (questionPages[q.id] === undefined) questionPages[q.id] = page; });
          var codes = p.row.map(function (q) { return q.code; }).join(", ");
          byKind.mc.push({ page: page, label: { zh: codes, en: codes } });
        }
      });
      var requestedPage = parseInt(params.get("p") || "0", 10);
      var current = Math.min(isNaN(requestedPage) || requestedPage < 0 ? 0 : requestedPage, Math.max(0, pages.length - 1));
      var qid = params.get("q"), focusQid = null;
      if (qid && questionPages[qid] !== undefined) { current = questionPages[qid]; focusQid = qid; }

      function cardIndex(page, saved) {
        var cards = page.lesson.cards || [];
        var found = cards.findIndex(function (c) { return c.id === params.get("card"); });
        return found >= 0 ? found : Math.max(0, Math.min(saved || 0, cards.length - 1));
      }

      function entries(kind) { return Object.prototype.hasOwnProperty.call(byKind, kind) ? byKind[kind] : []; }

      function activity(kind, page, card) {
        var list = entries(kind);
        var selected = list.findIndex(function (e) { return e.page === page && (kind !== "cards" || e.cardIndex === card); });
        return { entries: list, selected: selected, previous: list[selected - 1], next: list[selected + 1] };
      }

      function hints(page) {
        var selected = typeof page === "number" ? pages[page] : page;
        var source = guided && selected && (topic.sourceTopics || []).find(function (t) {
          return t.lessons.some(function (l) { return l.id === selected.lesson.id; });
        });
        return source ? source.cmdHints : topic.cmdHints;
      }

      function navItems() {
        var labels = {}, seen = {}, counts = {}, duplicate = {}, hasLong = byKind.long.length > 0;
        pages.forEach(function (p, i) {
          if (p.kind !== "long") return;
          var key = lessons.indexOf(p.lesson);
          counts[key] = (counts[key] || 0) + 1;
          var number = /(\d+)\s*$/.exec(p.q.code || "");
          labels[i] = { num: number ? String(parseInt(number[1], 10)) : String(counts[key]), seq: String(counts[key]) };
          seen[key] = seen[key] || {};
          if (seen[key][labels[i].num]) duplicate[key] = true;
          seen[key][labels[i].num] = true;
        });
        var items = [], groups = {}, previousLesson = null, mcIndex = 0;
        pages.forEach(function (p, i) {
          if (p.kind === "mc") mcIndex++;
          if (courseRequested && pages[current] && p.kind !== pages[current].kind) return;
          var lessonIndex = lessons.indexOf(p.lesson);
          if (lessons.length > 1 && p.lesson && p.lesson !== previousLesson) {
            items.push({ kind: "separator", lessonIndex: lessonIndex, lesson: p.lesson });
          }
          previousLesson = p.lesson;
          if (p.kind === "long" && (p.lesson !== (pages[current] || {}).lesson || Math.abs(i - current) > 2)) {
            var group = groups[lessonIndex];
            if (!group) {
              group = groups[lessonIndex] = { kind: "more", page: i, count: 0, codes: [] };
              items.push(group);
            }
            group.count++;
            if (p.q.code) group.codes.push(p.q.code);
            return;
          }
          items.push({ kind: p.kind, page: i, lesson: p.lesson,
            label: p.kind === "long" ? (duplicate[lessonIndex] ? labels[i].seq : labels[i].num) :
              p.kind === "mc" ? (hasLong ? "P" : "") + mcIndex : null,
            mcIndex: mcIndex, code: p.q && p.q.code || "" });
        });
        return items;
      }

      return { pages: pages, current: current, focusQid: focusQid, cardIndex: cardIndex,
        entries: entries, activity: activity, hints: hints, navItems: navItems,
        concept: function (cid) { return conceptEntries[cid] || null; },
        first: function (kind) { return pages.findIndex(function (p) { return p.kind === kind; }); },
        previous: function (kind, before) {
          var found = -1;
          pages.forEach(function (p, i) { if (i < before && p.kind === kind) found = i; });
          return found;
        }
      };
    }

    return { id: id, courseId: courseId, courseRequested: courseRequested, guided: guided,
      selectedPack: selectedPack, context: context, url: url, load: load, position: position };
  }

  return { create: create };
});
