"""教材的引用、診斷與編輯／公開投影；不讀寫檔案或修改來源資料。"""
from __future__ import annotations

from copy import deepcopy
from dataclasses import dataclass


TEACHER_ONLY_Q = ("notes", "transcribedBy", "editedBy", "reviewNote")
TEACHER_ONLY_SOL = ("reviewNote", "answerRaw")


@dataclass(frozen=True)
class MaterialIssue:
    rule: str
    message: str
    warning: bool = False

    def __str__(self) -> str:
        return "[%s] %s" % (self.rule, self.message)


class MaterialError(ValueError):
    def __init__(self, issues: list[MaterialIssue]):
        self.issues = issues
        super().__init__("\n".join(map(str, issues)))


class LearnMaterial:
    """同一份來源教材的兩種視角；檢查器始終能檢視未過濾的來源。"""

    def __init__(self, documents: dict):
        self.documents = documents
        self.questions = documents.get("bank", {}).get("questions", [])
        self.topics = documents.get("lessons", {}).get("topics", [])
        self.cards = documents.get("concepts", {}).get("cards", [])
        self.solutions = documents.get("solutions", {}).get("solutions") or {}
        self.checks = documents.get("checks", {}).get("checks") or {}
        self.figures = documents.get("figures", {}).get("figures") or {}
        self.held = {str(x) for x in (documents.get("publish", {}).get("holdTopics") or [])}
        self._identity_issues: list[MaterialIssue] = []
        self.questions_by_id = self._index(self.questions, "題目", "S2")
        self.cards_by_id = self._index(self.cards, "概念卡", "S1")
        self.topics_by_id = self._index(self.topics, "課題", "S1")
        self._index([les for t in self.topics for les in t.get("lessons", [])], "節", "S1")
        self._references = [
            (t, les, kind, ident)
            for t in self.topics
            for les in t.get("lessons", [])
            for kind, ids in (("cards", les.get("conceptCards", [])),
                              ("long", les.get("longQuestionIds", [])),
                              ("mc", [q for page in les.get("mcPages", []) for q in page]))
            for ident in ids
        ]

    def _index(self, rows: list[dict], label: str, rule: str) -> dict:
        result = {}
        for row in rows:
            ident = row.get("id")
            if not isinstance(ident, str) or not ident:
                self._identity_issues.append(MaterialIssue(rule, "有%s缺少有效 id" % label))
                continue
            if ident in result:
                self._identity_issues.append(MaterialIssue(rule, "%s %s：id 重複" % (label, ident)))
            result[ident] = row
        return result

    def source_issues(self) -> list[MaterialIssue]:
        """診斷全部來源，包括 held／review；顯示模式不參與判定。"""
        issues = list(self._identity_issues)
        referenced = set()
        for q in self.questions:
            if q.get("type") not in ("mc", "long"):
                issues.append(MaterialIssue("S2", "%s：type 必須是 mc 或 long（現為 %r）"
                                            % (q.get("id", "?"), q.get("type"))))
        for topic, lesson, kind, ident in self._references:
            tid = topic.get("id", "?")
            if kind == "cards":
                if ident not in self.cards_by_id:
                    issues.append(MaterialIssue("S1", "%s/%s：概念卡 %s 不存在"
                                                % (tid, lesson.get("id"), ident)))
                continue
            referenced.add(ident)
            q = self.questions_by_id.get(ident)
            if not q:
                issues.append(MaterialIssue("S1", "%s/%s：題目 %s 不在 bank.json"
                                            % (tid, lesson.get("id"), ident)))
                continue
            if q.get("type") in ("mc", "long") and q["type"] != kind:
                message = "%s：mc 題 %s 被放在長題示範" if kind == "long" else "%s：long 題 %s 被放在 MC 頁"
                issues.append(MaterialIssue("S1", message % (tid, ident)))
            if q.get("topic") and q["topic"] != tid:
                issues.append(MaterialIssue("S1", "%s：題目 %s 的 topic 是 %s"
                                            % (tid, ident, q["topic"]), warning=True))
            if q.get("review"):
                issues.append(MaterialIssue("S5", "%s：題目 %s 的 review 未清（%s）——不得出站"
                                            % (tid, ident, q["review"])))
        for ident in self.questions_by_id:
            if ident not in referenced:
                issues.append(MaterialIssue("S1", "%s：題目未編入任何課（孤兒題）" % ident, warning=True))
        return issues

    def public_view(self, *, include_review: bool = False, strict: bool = True) -> dict:
        """先完成結構診斷再投影；preview 可容錯，review／hold 沿用過濾政策。"""
        issues = self.source_issues()
        fatal = [i for i in issues if not i.warning and i.rule != "S5"]
        if strict and fatal:
            raise MaterialError(fatal)
        blocked = set()
        if not include_review:
            blocked = {q["id"] for q in self.questions
                       if isinstance(q.get("id"), str) and q["id"] and q.get("review")}
        questions = deepcopy(self.questions_by_id)
        removed = sum(k in q for q in self.questions for k in TEACHER_ONLY_Q)
        removed += sum(k in s for s in self.solutions.values() for k in TEACHER_ONLY_SOL)
        merged = 0
        for ident, q in questions.items():
            s = self.solutions.get(ident)
            if s:
                q["solution"] = deepcopy(s.get("solution", {}))
                q["answer"] = s.get("answer")
                q["verify"] = s.get("verify")
                merged += 1
            if ident in self.checks:
                q["checks"] = deepcopy(self.checks[ident])
            for key in TEACHER_ONLY_Q:
                q.pop(key, None)

        def with_figures(obj, ident):
            result = deepcopy(obj)
            if self.figures.get(ident):
                result["figures"] = deepcopy(self.figures[ident])
            return result

        topics, index = [], []
        for topic in self.topics:
            tid = topic.get("id")
            if tid in self.held:
                continue
            lessons = []
            for les in topic.get("lessons", []):
                def public_question(ident):
                    return ident in questions and ident not in blocked

                pages = [[with_figures(questions[i], i) for i in page if public_question(i)]
                         for page in les.get("mcPages", [])]
                lessons.append({
                    "id": les.get("id"), "title": deepcopy(les.get("title", {})),
                    "cards": [with_figures(self.cards_by_id[i], i) for i in les.get("conceptCards", [])
                              if i in self.cards_by_id],
                    "long": [with_figures(questions[i], i) for i in les.get("longQuestionIds", [])
                             if public_question(i)],
                    "pages": [page for page in pages if page],
                })
            payload = {key: deepcopy(topic.get(key)) for key in ("id", "stage", "unit", "subtopic", "source")}
            payload.update({key: deepcopy(topic.get(key, {})) for key in ("name", "intro")})
            if topic.get("pdf"):
                payload["pdf"] = deepcopy(topic["pdf"])
            payload.update({"cmdHints": deepcopy(topic.get("cmdHints", [])), "lessons": lessons,
                            "stats": {"mc": sum(len(p) for les in lessons for p in les["pages"]),
                                      "long": sum(len(les["long"]) for les in lessons),
                                      "cards": sum(len(les["cards"]) for les in lessons),
                                      "pages": sum(len(les["pages"]) for les in lessons)}})
            topics.append(payload)
            entry = {key: deepcopy(payload[key]) for key in ("id", "stage", "unit", "name", "intro", "source", "stats")}
            if payload.get("pdf"):
                entry["pdf"] = deepcopy(payload["pdf"])
            entry["lessonIds"] = [les.get("id") for les in topic.get("lessons", [])]
            index.append(entry)

        lessons_doc = self.documents.get("lessons", {})
        return {
            "topics": topics,
            "index": {"version": lessons_doc.get("version", 1),
                      "stages": deepcopy(lessons_doc.get("stages", [])), "topics": index,
                      "assessments": deepcopy(lessons_doc.get("assessments", [])),
                      "navigation": deepcopy(self.documents.get("navigation", {})),
                      "promptTemplates": deepcopy(self.documents.get("prompt-templates", {})),
                      "counts": {"topics": len(index), "held": len(self.held),
                                 "mc": sum(t["stats"]["mc"] for t in topics),
                                 "long": sum(t["stats"]["long"] for t in topics),
                                 "cards": sum(t["stats"]["cards"] for t in topics), "blocked": len(blocked)}},
            "blocked": sorted(blocked), "teacherFieldsRemoved": removed,
            "mergedSolutions": merged, "issues": issues,
        }

    def editor_summary(self) -> dict:
        """教師所見的原始數量與問題清單，包含暫緩及未覆核內容。"""
        topics = []
        for topic in self.topics:
            refs = [(kind, ident) for t, _, kind, ident in self._references if t is topic]
            qids = [ident for kind, ident in refs if kind != "cards"]
            topics.append({
                "id": topic.get("id"), "stage": topic.get("stage"),
                "name": deepcopy(topic.get("name", {})), "source": topic.get("source"),
                "cards": sum(kind == "cards" for kind, _ in refs),
                "mc": sum(self.questions_by_id.get(i, {}).get("type") == "mc" for i in qids),
                "long": sum(self.questions_by_id.get(i, {}).get("type") == "long" for i in qids),
                "missingSolutions": [i for i in qids if i not in self.solutions],
                "held": topic.get("id") in self.held,
            })
        referenced = {i for _, _, kind, i in self._references if kind != "cards"}
        needs_review = []
        for q in self.questions:
            if q.get("review"):
                row = {k: deepcopy(q.get(k)) for k in ("id", "code", "topic", "type", "source")}
                row.update({"reason": deepcopy(q["review"]),
                            "stem": ((q.get("stem") or {}).get("text") or "")[:140],
                            "hasSolution": q.get("id") in self.solutions})
                needs_review.append(row)
        return {"topics": topics, "stages": deepcopy(self.documents.get("lessons", {}).get("stages", [])),
                "needsReview": needs_review, "orphans": [q.get("id") for q in self.questions if q.get("id") not in referenced],
                "holdTopics": deepcopy(self.documents.get("publish", {}).get("holdTopics") or []),
                "counts": {"questions": len(self.questions),
                           "mc": sum(q.get("type") == "mc" for q in self.questions),
                           "long": sum(q.get("type") == "long" for q in self.questions),
                           "solutions": len(self.solutions), "cards": len(self.cards),
                           "missingSolutions": sum(q.get("id") not in self.solutions for q in self.questions)}}

    def editor_topic(self, topic_id: str) -> dict:
        topic = self.topics_by_id.get(topic_id)
        if not topic:
            return {"ok": False, "error": "找不到課題 " + topic_id}
        refs = [(kind, ident) for t, _, kind, ident in self._references if t is topic]

        def question(ident, kind):
            q = self.questions_by_id[ident]
            s = self.solutions.get(ident) or {}
            sol = s.get("solution") or {}
            return {"kind": kind, "id": ident, "code": q.get("code"), "type": q.get("type"),
                    "source": q.get("source"), "difficulty": q.get("difficulty"),
                    "stem": (q.get("stem") or {}).get("text", ""),
                    "parts": q.get("parts") or [], "options": q.get("options") or {},
                    "answer": s.get("answer"), "steps": sol.get("steps") or [],
                    "traps": sol.get("traps") or [], "tip": sol.get("tip") or {}, "review": q.get("review")}

        result = {"ok": True, "topic": {k: topic.get(k, {}) for k in ("name", "intro")}}
        result["topic"].update({k: topic.get(k) for k in ("id", "source", "stage")})
        result["topic"]["cmdHints"] = topic.get("cmdHints") or []
        result["cards"] = [self.cards_by_id[i] for kind, i in refs if kind == "cards" and i in self.cards_by_id]
        for kind in ("long", "mc"):
            result[kind] = [question(i, kind) for k, i in refs if k == kind and i in self.questions_by_id]
        result["topics"] = [{"id": t.get("id"), "name": t.get("name", {})} for t in self.topics]
        return deepcopy(result)
