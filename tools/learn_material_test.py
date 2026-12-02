#!/usr/bin/env python3
"""教材投影與 CLI 契約測試；所有寫入都在 TemporaryDirectory。"""
from __future__ import annotations

from contextlib import redirect_stderr, redirect_stdout
from copy import deepcopy
import io
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import learn_check
import learn_panel
import make_learn_data
from learn_material import LearnMaterial, MaterialError


def fixture():
    return {
        "bank": {"questions": [
            {"id": "eph-ws01-q01", "type": "long", "topic": "ws01", "code": "Q1",
             "stem": {"text": "Find x."}, "notes": "teacher note", "review": None},
            {"id": "eph-ws01-m01", "type": "mc", "topic": "ws01", "code": "M1",
             "stem": {"text": "Choose x."}, "options": {"A": "1"}, "review": None},
            {"id": "eph-ws01-m02", "type": "mc", "topic": "ws01", "code": "M2",
             "review": "check source"},
        ]},
        "lessons": {"version": 1, "topics": [
            {"id": "ws01", "stage": 1, "name": {"zh": "課題", "en": "Topic"},
             "lessons": [{"id": "ws01-1", "title": {"zh": "第一節", "en": "Lesson 1"},
                          "conceptCards": ["ws01-c1"], "longQuestionIds": ["eph-ws01-q01"],
                          "mcPages": [["eph-ws01-m01", "eph-ws01-m02"], ["eph-ws01-m02"]]}]},
        ]},
        "concepts": {"cards": [{"id": "ws01-c1", "body": {"zh": "概念"}}]},
        "solutions": {"solutions": {
            "eph-ws01-q01": {"answer": None, "verify": "checked", "reviewNote": "private",
                             "solution": {"steps": [{"math": "x=1"}]}},
            "eph-ws01-m01": {"answer": "A", "verify": "checked", "solution": {"steps": []}},
        }},
        "checks": {"checks": {"eph-ws01-q01": [{"part": "(a)", "answer": "A"}]}},
        "figures": {"figures": {"eph-ws01-q01": [{"svg": "<svg></svg>", "step": 1}]}},
        "navigation": {"courses": [{"id": "course", "topicIds": ["ws01"]}]},
        "prompt-templates": {"zh": {"role": "中文"}, "en": {"role": "English"}},
        "publish": {"holdTopics": []},
    }


class MaterialViewTests(unittest.TestCase):
    def test_public_projection_has_independent_expected_payload(self):
        docs = fixture()
        original = deepcopy(docs)
        view = LearnMaterial(docs).public_view()
        topic = view["topics"][0]
        lesson = topic["lessons"][0]
        self.assertEqual(lesson["long"], [{
            "id": "eph-ws01-q01", "type": "long", "topic": "ws01", "code": "Q1",
            "stem": {"text": "Find x."}, "review": None,
            "solution": {"steps": [{"math": "x=1"}]}, "answer": None, "verify": "checked",
            "checks": [{"part": "(a)", "answer": "A"}],
            "figures": [{"svg": "<svg></svg>", "step": 1}],
        }])
        self.assertEqual([[q["id"] for q in page] for page in lesson["pages"]], [["eph-ws01-m01"]])
        self.assertEqual(topic["stats"], {"mc": 1, "long": 1, "cards": 1, "pages": 1})
        self.assertEqual(view["index"]["counts"], {"topics": 1, "held": 0, "mc": 1,
                                                  "long": 1, "cards": 1, "blocked": 1})
        self.assertEqual(view["index"]["topics"][0]["lessonIds"], ["ws01-1"])
        self.assertEqual(view["teacherFieldsRemoved"], 2)
        self.assertEqual(view["mergedSolutions"], 2)
        self.assertEqual(view["index"]["navigation"], docs["navigation"])
        self.assertEqual(docs, original)
        # Mutating a returned view must not affect another call or the source.
        lesson["long"][0]["solution"]["steps"][0]["math"] = "changed"
        view["index"]["navigation"]["courses"].clear()
        self.assertEqual(docs, original)
        self.assertEqual(LearnMaterial(docs).public_view()["topics"][0]["lessons"][0]["long"][0]
                         ["solution"]["steps"][0]["math"], "x=1")

    def test_editor_view_includes_review_and_held_content(self):
        docs = fixture()
        docs["publish"]["holdTopics"] = ["ws01"]
        material = LearnMaterial(docs)
        self.assertEqual(material.public_view(include_review=True)["topics"], [])
        bundle = material.editor_topic("ws01")
        self.assertEqual([q["id"] for q in bundle["mc"]], ["eph-ws01-m01", "eph-ws01-m02", "eph-ws01-m02"])
        self.assertEqual(bundle["mc"][1]["review"], "check source")
        self.assertEqual(bundle["long"][0]["steps"], [{"math": "x=1"}])
        summary = material.editor_summary()
        self.assertTrue(summary["topics"][0]["held"])
        self.assertEqual(summary["topics"][0]["mc"], 3)
        self.assertEqual(summary["counts"]["mc"], 2)
        self.assertEqual(summary["needsReview"][0]["id"], "eph-ws01-m02")
        self.assertTrue(any(i.rule == "S5" for i in material.source_issues()))
        bundle["long"][0]["steps"][0]["math"] = "changed"
        self.assertEqual(docs["solutions"]["solutions"]["eph-ws01-q01"]["solution"]["steps"][0]["math"], "x=1")
        self.assertFalse(material.editor_topic("unknown")["ok"])

    def test_review_filter_keeps_existing_truthiness_and_preview_behavior(self):
        for review, blocked in ((None, False), ("", False), (False, False), ("needs review", True)):
            with self.subTest(review=review):
                docs = fixture()
                docs["bank"]["questions"][1]["review"] = review
                material = LearnMaterial(docs)
                self.assertEqual("eph-ws01-m01" in material.public_view()["blocked"], blocked)
                view = material.public_view(include_review=True)
                self.assertEqual(view["blocked"], [])
                self.assertEqual(view["topics"][0]["stats"]["mc"], 3)

    def test_source_diagnostics_survive_public_filtering(self):
        docs = fixture()
        topic = docs["lessons"]["topics"][0]
        topic["lessons"][0]["conceptCards"].append("missing-card")
        topic["lessons"][0]["mcPages"].append(["missing-question"])
        docs["bank"]["questions"].append({"id": "orphan", "type": "mc"})
        docs["publish"]["holdTopics"] = ["ws01"]
        material = LearnMaterial(docs)
        issues = material.source_issues()
        self.assertTrue(any("missing-card" in i.message for i in issues))
        self.assertTrue(any("missing-question" in i.message for i in issues))
        self.assertTrue(any(i.rule == "S5" for i in issues))
        self.assertTrue(any(i.warning and "orphan" in i.message for i in issues))
        with self.assertRaises(MaterialError):
            material.public_view()
        self.assertEqual(material.public_view(strict=False)["topics"], [])

    def test_preview_can_inspect_review_question_with_missing_id(self):
        docs = fixture()
        docs["bank"]["questions"].append({"type": "mc", "review": "unfinished"})
        view = LearnMaterial(docs).public_view(strict=False)
        self.assertTrue(any(i.rule == "S2" and not i.warning for i in view["issues"]))
        self.assertEqual(view["blocked"], ["eph-ws01-m02"])

    def test_duplicate_id_preview_preserves_review_filter_before_deduplication(self):
        docs = fixture()
        duplicate = deepcopy(docs["bank"]["questions"][2])
        duplicate["review"] = None
        docs["bank"]["questions"].append(duplicate)
        material = LearnMaterial(docs)
        view = material.public_view(strict=False)
        self.assertEqual(view["blocked"], ["eph-ws01-m02"])
        self.assertEqual(view["topics"][0]["stats"]["mc"], 1)
        self.assertEqual(material.public_view(strict=False, include_review=True)["topics"][0]["stats"]["mc"], 3)

    def test_duplicate_id_missing_id_and_wrong_placement_are_fatal(self):
        for change in ("question", "card", "topic", "lesson", "missing-id", "wrong-kind", "invalid-type"):
            with self.subTest(change=change):
                docs = fixture()
                if change == "question":
                    docs["bank"]["questions"].append(deepcopy(docs["bank"]["questions"][0]))
                elif change == "card":
                    docs["concepts"]["cards"] *= 2
                elif change == "topic":
                    docs["lessons"]["topics"] *= 2
                elif change == "lesson":
                    docs["lessons"]["topics"][0]["lessons"] *= 2
                elif change == "missing-id":
                    docs["bank"]["questions"][0].pop("id")
                elif change == "wrong-kind":
                    docs["lessons"]["topics"][0]["lessons"][0]["mcPages"].append(["eph-ws01-q01"])
                else:
                    docs["bank"]["questions"][0]["type"] = "unknown"
                with self.assertRaises(MaterialError):
                    LearnMaterial(docs).public_view()


class MaterialCliTests(unittest.TestCase):
    def generate(self, docs, root, args):
        with patch.object(make_learn_data, "BASE", str(root)), \
             patch.object(make_learn_data, "DATA", str(root / "data/learn")), \
             patch.object(make_learn_data, "OUT_ROOT", str(root)), \
             patch.object(make_learn_data, "_load", side_effect=lambda name, default=None: deepcopy(docs.get(name.removesuffix('.json'), default))), \
             redirect_stdout(io.StringIO()), redirect_stderr(io.StringIO()) as stderr:
            code = make_learn_data.main(args)
        return code, stderr.getvalue()

    def test_public_error_preserves_all_existing_outputs_and_html(self):
        for change in ("missing-ref", "duplicate-id", "wrong-kind"):
            with self.subTest(change=change), tempfile.TemporaryDirectory() as directory:
                root = Path(directory)
                (root / "data").mkdir()
                (root / "data/topic-old.js").write_text("old topic")
                (root / "data/index.js").write_text("old index")
                (root / "index.html").write_text('window.__V = "previous";')
                before = {p.relative_to(root): p.read_bytes() for p in root.rglob("*") if p.is_file()}
                docs = fixture()
                if change == "missing-ref":
                    docs["lessons"]["topics"][0]["lessons"][0]["longQuestionIds"].append("missing")
                elif change == "duplicate-id":
                    docs["bank"]["questions"] *= 2
                else:
                    docs["lessons"]["topics"][0]["lessons"][0]["mcPages"].append(["eph-ws01-q01"])
                code, stderr = self.generate(docs, root, [])
                self.assertEqual(code, 1)
                self.assertIn("保留原有生成檔", stderr)
                after = {p.relative_to(root): p.read_bytes() for p in root.rglob("*") if p.is_file()}
                self.assertEqual(before, after)

    def test_preview_reports_missing_refs_without_changing_public_output(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "index.html").write_text('window.__V = "previous";')
            docs = fixture()
            docs["lessons"]["topics"][0]["lessons"][0]["mcPages"].append(["missing"])
            code, stderr = self.generate(docs, root, ["--out", "preview", "--include-review"])
            self.assertEqual(code, 0)
            self.assertIn("missing", stderr)
            self.assertTrue((root / "preview/data/topic-ws01.js").exists())
            self.assertFalse((root / "data").exists())
            self.assertEqual((root / "index.html").read_text(), 'window.__V = "previous";')

    def test_valid_public_build_cleans_stale_topics_and_stamp_is_stable(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "data").mkdir()
            (root / "data/topic-old.js").write_text("old")
            (root / "index.html").write_text('window.__V = "previous";\n<link href="assets/style.css">')
            self.assertEqual(self.generate(fixture(), root, [])[0], 0)
            self.assertFalse((root / "data/topic-old.js").exists())
            first = (root / "index.html").read_bytes()
            self.assertNotIn(b'"previous"', first)
            self.assertEqual(self.generate(fixture(), root, [])[0], 0)
            self.assertEqual((root / "index.html").read_bytes(), first)

    def test_quiet_does_not_change_s5_decision(self):
        # Real content keeps unrelated checker rules valid; only an in-memory review flag changes.
        original_load = learn_check._load
        bank = deepcopy(original_load("bank.json"))
        bank["questions"][0]["review"] = "test-only-review"
        outcomes = []
        for args in ([], ["--quiet"]):
            output = io.StringIO()
            with patch.object(learn_check, "_load", side_effect=lambda name, default=None: bank if name == "bank.json" else original_load(name, default)), \
                 redirect_stdout(output):
                code = learn_check.main(args)
            outcomes.append((code, [line for line in output.getvalue().splitlines() if "[S5]" in line]))
        self.assertEqual(outcomes[0], outcomes[1])
        self.assertEqual(outcomes[0][0], 1)
        self.assertEqual(len(outcomes[0][1]), 1)

    def test_cache_stamp_includes_the_progress_module(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "assets").mkdir()
            asset = root / "assets/learn-progress.js"
            asset.write_text("first version")
            with patch.object(make_learn_data, "BASE", str(root)):
                first = make_learn_data.content_stamp(str(root))
                asset.write_text("second version")
                self.assertNotEqual(make_learn_data.content_stamp(str(root)), first)

    def test_cache_stamp_includes_reading_and_math_modules(self):
        for name in ("learn-reading.js", "learn-math.js"):
            with self.subTest(name=name), tempfile.TemporaryDirectory() as directory:
                root = Path(directory)
                (root / "assets").mkdir()
                asset = root / "assets" / name
                asset.write_text("first version")
                with patch.object(make_learn_data, "BASE", str(root)):
                    first = make_learn_data.content_stamp(str(root))
                    asset.write_text("second version")
                    self.assertNotEqual(make_learn_data.content_stamp(str(root)), first)

    def test_panel_reads_shared_editor_view_and_adds_adapter_metadata(self):
        docs = fixture()
        with patch.object(learn_panel, "load", side_effect=lambda name, default=None: deepcopy(docs.get(name.removesuffix('.json'), default or {}))), \
             patch.object(learn_panel, "load_meta", return_value={"generatedAt": "known"}):
            status = learn_panel.status()
            bundle = learn_panel._topic_bundle("ws01")
        self.assertEqual(status["generated"], {"generatedAt": "known"})
        self.assertEqual(status["counts"]["questions"], 3)
        self.assertEqual(bundle["long"][0]["steps"], [{"math": "x=1"}])
        self.assertEqual(bundle["files"]["bank"], str(Path("data/learn/bank.json")))


if __name__ == "__main__":
    unittest.main()
