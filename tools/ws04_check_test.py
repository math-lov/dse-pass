#!/usr/bin/env python3
"""Fault injection proves the independent WS04 audit rejects plausible regressions."""
import json
import shutil
import tempfile
import unittest
from pathlib import Path
from ws04_check import DATA, audit


class AuditFailures(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.data = Path(self.temp.name)
        for name in ("bank.json", "solutions.json", "checks.json", "concepts.json",
                     "lessons.json", "figures.json", "source-manifests/ws04.json"):
            dest = self.data / name
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(DATA / name, dest)

    def change(self, name, edit):
        p = self.data / name
        value = json.loads(p.read_text())
        edit(value)
        p.write_text(json.dumps(value, ensure_ascii=False))
        return audit(self.data)

    def test_wrong_mc_key(self):
        errors = self.change("solutions.json", lambda d: d["solutions"]["eph-ws04-m19"].update(answer="A"))
        self.assertTrue(any("eph-ws04-m19: MC key/result" in e for e in errors))

    def test_wrong_clockwise_image(self):
        def edit(d):
            step = d["solutions"]["eph-ws04-key23"]["solution"]["steps"][0]
            step["math"] = step["math"].replace("(-5,3)", "(5,-3)")
        errors = self.change("solutions.json", edit)
        self.assertTrue(any("eph-ws04-key23: derived image" in e for e in errors))

    def test_wrong_midpoint_check(self):
        def edit(d):
            check = d["checks"]["eph-ws04-b23"][0]
            check["answer"] = "ABCD"[("ABCD".index(check["answer"]) + 1) % 4]
        errors = self.change("checks.json", edit)
        self.assertTrue(any("eph-ws04-b23: transformation/midpoint" in e for e in errors))

    @unittest.skipUnless((DATA / "raw/WS04.json").exists(), "Local source extraction unavailable")
    def test_dropped_original_condition(self):
        def edit(d):
            q = next(q for q in d["questions"] if q["id"] == "eph-ws04-m16")
            q["stem"]["en"] = q["stem"]["en"].replace("3 units", "2 units")
        errors = self.change("bank.json", edit)
        self.assertTrue(any("eph-ws04-m16: original English stem" in e for e in errors))


if __name__ == "__main__":
    unittest.main()
