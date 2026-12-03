#!/usr/bin/env python3
"""Fault injection for errors that would change what a WS05 student learns."""
import json
import shutil
import tempfile
import unittest
from pathlib import Path
from ws05_check import DATA, audit, evaluate, quadratic_roots, Exact, F


class MathematicalAudit(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.data = Path(self.temp.name)
        for name in ("bank.json", "solutions.json", "checks.json", "concepts.json",
                     "lessons.json", "source-manifests/ws05.json"):
            dest = self.data/name
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(DATA/name, dest)

    def change(self, file, edit):
        path = self.data/file
        data = json.loads(path.read_text())
        edit(data)
        path.write_text(json.dumps(data, ensure_ascii=False))
        return audit(self.data)

    def test_rejects_lost_zero_root(self):
        errors = self.change("solutions.json",
            lambda d: d["solutions"]["eph-ws05-m07"].update(answer="A"))
        self.assertTrue(any("m07: exactly one correct printed option" in e for e in errors))

    def test_rejects_open_endpoint_for_real_roots(self):
        def edit(d):
            check = d["checks"]["eph-ws05-a21"][0]
            check["options"]["ABCD".index(check["answer"])] = "k>-16"
        errors = self.change("checks.json", edit)
        self.assertTrue(any("a21: exactly one correct check option" in e for e in errors))

    def test_rejects_negative_length_candidate(self):
        def edit(d):
            check = d["checks"]["eph-ws05-bpr01"][0]
            check["options"]["ABCD".index(check["answer"])] = "r=10"
        errors = self.change("checks.json", edit)
        self.assertTrue(any("bpr01: exactly one correct check option" in e for e in errors))

    def test_rejects_two_correct_printed_options(self):
        def edit(d):
            q = next(q for q in d["questions"] if q["id"] == "eph-ws05-m05")
            q["options"]["A"] = q["options"]["D"]
        errors = self.change("bank.json", edit)
        self.assertTrue(any("m05: exactly one correct printed option" in e for e in errors))

    def test_rejects_wrong_worked_factor_despite_correct_final_roots(self):
        def edit(d):
            step = d["solutions"]["eph-ws05-a04"]["solution"]["steps"][1]
            step["math"] = "x(x+9)=0"
        errors = self.change("solutions.json", edit)
        self.assertTrue(any("a04: displayed factor/standard form" in e for e in errors))

    def test_exact_irrational_and_repeated_roots(self):
        root = evaluate(r"\frac{1+\sqrt{65}}{4}")
        self.assertEqual((2*root*root-root-8).q, 0)
        self.assertEqual(quadratic_roots([9,-6,1], {}), {Exact(F(1,3)).key})


if __name__ == "__main__":
    unittest.main()
