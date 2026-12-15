/* 學習進度：作答、長題核對與弱點記錄共用的生命週期；不依賴 DOM。 */
(function (root, factory) {
  "use strict";
  var progress = factory();
  if (typeof module === "object" && module.exports) module.exports = progress;
  else root.LEARN_PROGRESS = progress;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var KEY = "dse-learn:v1";

  function empty() {
    return { mc: {}, long: {}, cards: {}, weak: {}, lc: {}, mastered: {}, cardOk: {} };
  }

  function create(storage, now) {
    now = now || Date.now;
    var data;
    try {
      data = JSON.parse(storage.getItem(KEY)) || {};
      if (typeof data !== "object" || Array.isArray(data)) data = {};
      Object.keys(empty()).forEach(function (key) { data[key] = data[key] || {}; });
    } catch (e) { data = empty(); }

    function save() {
      try { storage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
    }
    function checkKey(qid, part) { return qid + "|" + (part || ""); }

    function mc(qid) {
      var record = data.mc[qid];
      if (!record) return null;
      var result = Object.assign({}, record);
      // 舊 MC 沒有 final：視為已定局；讀取本身不改寫舊資料。
      result.locked = !!record.correct || record.final !== false;
      result.tries = record.tries || 1;
      result.status = record.correct ? "correct" : record.final === false ? "retry" : "wrong";
      return result;
    }

    function check(qid, part) {
      var record = data.lc[checkKey(qid, part)];
      // The parcel check used to be labelled (b). Keep its earlier attempts
      // readable until the student submits or skips under the new label.
      if (!record && qid === "p1s3-q14" && part === "(b)(i)") {
        record = data.lc[checkKey(qid, "(b)")];
      }
      if (!record) return null;
      var result = Object.assign({}, record);
      // 長題核對只承認明確完成／跳過，與舊 MC 的規則不同。
      result.locked = !!record.skipped || record.final === true;
      result.tries = record.tries || 0;
      result.status = record.skipped ? "skipped" : record.final === true
        ? (record.correct ? "correct" : "wrong") : record.final === false ? "retry" : "new";
      return result;
    }

    function submitMc(question, picked, hinted) {
      var previous = mc(question.id);
      if (!picked || (previous && previous.locked)) return null;
      var record = data.mc[question.id] || {};
      var tries = previous ? previous.tries + 1 : 1;
      record.picked = picked;
      record.correct = picked === question.answer;
      record.tries = tries;
      record.hinted = !!(hinted || record.hinted);
      record.final = record.correct || tries >= 2;
      record.ts = now();
      data.mc[question.id] = record;
      save();
      return mc(question.id);
    }

    function submitCheck(qid, item, picked) {
      var previous = check(qid, item.part);
      if (!picked || (previous && previous.locked)) return null;
      var correct = picked === item.answer;
      var tries = previous ? previous.tries + 1 : 1;
      var final = correct || tries >= 2;
      data.lc[checkKey(qid, item.part)] = {
        picked: picked, correct: correct, tries: tries, final: final, ts: now()
      };
      if (final && !correct) {
        var weak = data.weak[qid];
        data.weak[qid] = { ts: now(), auto: true };
        if (weak && !weak.auto) data.weak[qid].ts = weak.ts;
      }
      // 核對結果及自動弱點在同一次儲存內完成。
      save();
      return check(qid, item.part);
    }

    function skipCheck(qid, part) {
      var previous = check(qid, part);
      if (previous && previous.locked) return false;
      data.lc[checkKey(qid, part)] = { skipped: true, ts: now() };
      save();
      return true;
    }

    function checksDone(qid, checks) {
      return checks.every(function (item) {
        var record = check(qid, item.part);
        return !!record && (record.final === true || record.skipped === true);
      });
    }

    function weak(qid) {
      return data.weak[qid] ? Object.assign({}, data.weak[qid]) : null;
    }

    function toggleWeak(qid) {
      if (data.weak[qid]) delete data.weak[qid];
      else data.weak[qid] = { ts: now() };
      save();
      return !!data.weak[qid];
    }

    function wrongList() {
      var ids = Object.keys(data.mc).filter(function (qid) {
        var record = data.mc[qid];
        return record && record.correct === false && record.final !== false;
      });
      Object.keys(data.weak).forEach(function (qid) { if (ids.indexOf(qid) < 0) ids.push(qid); });
      return ids.sort();
    }

    function retry(qid) {
      delete data.mc[qid];
      delete data.weak[qid];
      Object.keys(data.lc).forEach(function (key) {
        if (key.indexOf(qid + "|") === 0) delete data.lc[key];
      });
      save();
    }

    function clearWrong() {
      Object.keys(data.mc).forEach(function (qid) {
        if (data.mc[qid] && data.mc[qid].correct === false) delete data.mc[qid];
      });
      data.weak = {};
      data.lc = {};
      save();
    }

    function reset() { data = empty(); save(); }

    return {
      // 其他學習進度目前仍由畫面維護；mc／lc／weak 只透過以上操作寫入。
      get progress() { return data; },
      save: save, reset: reset, mc: mc, check: check,
      submitMc: submitMc, submitCheck: submitCheck, skipCheck: skipCheck,
      checksDone: checksDone, weak: weak, toggleWeak: toggleWeak,
      wrongList: wrongList, retry: retry, clearWrong: clearWrong
    };
  }

  return { KEY: KEY, create: create };
});
