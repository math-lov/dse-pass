/* 教材數學標記：瀏覽器與檢查器共用；輸出文字／數式片段，不依賴 DOM 或 KaTeX。 */
(function (root, factory) {
  "use strict";
  var math = factory();
  if (typeof module === "object" && module.exports) module.exports = math;
  else root.LEARN_MATH = math;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var CLASSES = { hl: "hlk", hlw: "hlw", hlg: "hlg", xf: "xf", xc: "xc" };

  function highlights(value) {
    var s = String(value == null ? "" : value), out = "", i = 0;
    while (i < s.length) {
      if (s[i] === "\\" && s[i + 1] === "\\") { out += "\\\\"; i += 2; continue; }
      var match = /^\\(hlw|hlg|hl|xf|xc)\{/.exec(s.slice(i));
      if (!match) { out += s[i++]; continue; }
      var start = i + match[0].length, j = start, depth = 1;
      while (j < s.length) {
        if (s[j] === "\\") { j += 2; continue; }
        if (s[j] === "{") depth++;
        else if (s[j] === "}" && --depth === 0) break;
        j++;
      }
      if (depth) { out += s.slice(i); break; }
      out += "\\htmlClass{" + CLASSES[match[1]] + "}{" + highlights(s.slice(start, j)) + "}";
      i = j + 1;
    }
    return out;
  }

  function math(value) {
    var s = String(value == null ? "" : value).trim();
    var pairs = [["$", "$"], ["\\(", "\\)"], ["\\[", "\\]"]];
    for (var i = 0; i < pairs.length; i++) {
      var left = pairs[i][0], right = pairs[i][1];
      if (s.length >= left.length + right.length && s.startsWith(left) && s.endsWith(right)) {
        s = s.slice(left.length, s.length - right.length).trim();
        break;
      }
    }
    return highlights(s);
  }

  function inline(value) {
    var s = String(value == null ? "" : value), tokens = [], errors = [];
    var text = "", start = 0, i = 0;
    function flush(end) {
      if (text) tokens.push({ kind: "text", value: text, start: start, end: end });
      text = "";
    }
    while (i < s.length) {
      if (s[i] === "\\" && s[i + 1] === "$") {
        flush(i);
        tokens.push({ kind: "currency", value: "$", start: i, end: i + 2 });
        i += 2; start = i;
      } else if (s[i] === "$") {
        var j = i + 1, depth = 0;
        while (j < s.length) {
          if (s[j] === "\\") { j += 2; continue; }
          if (s[j] === "{") depth++;
          else if (s[j] === "}") depth--;
          if (s[j] === "$" && depth <= 0) break;
          j++;
        }
        if (j >= s.length) {
          errors.push({ offset: i, message: "unbalanced $ delimiters" });
          text += s.slice(i); i = s.length;
        } else {
          flush(i);
          tokens.push({ kind: "math", value: s.slice(i + 1, j), start: i, end: j + 1 });
          i = j + 1; start = i;
        }
      } else {
        if (s[i] === "\\" && s[i + 1] === "\\") { text += "\\\\"; i += 2; }
        else text += s[i++];
      }
    }
    flush(s.length);
    return { tokens: tokens, errors: errors };
  }

  // 行內數式只開放教材重點標記，不擴張原有連結／HTML 指令的權限。
  function inlineTrust(context) {
    return context.command === "\\htmlClass" && Object.keys(CLASSES).some(function (name) {
      return CLASSES[name] === context.class;
    });
  }

  return { math: math, inline: inline, inlineTrust: inlineTrust };
});
