#!/usr/bin/env python3
"""Regression tests for the source ambiguities encountered while migrating WS05."""
import contextlib
import io
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from xml.etree import ElementTree as ET
import extract_eph as extractor


class SourceSelection(unittest.TestCase):
    def test_greek_roots_stay_distinct_from_latin_coefficients(self):
        run = ET.fromstring('<w:r xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
                            '<w:t>b</w:t><w:sym w:font="Symbol" w:char="F062"/></w:r>')
        self.assertEqual(extractor._run_text(run, {}, []), "bβ")
        self.assertEqual(extractor._sym_char(0xF061, "Symbol"), "α")
        self.assertEqual(extractor._sym_char(0xF044, "Symbol"), "Δ")

    def test_same_font_code_has_different_meanings(self):
        self.assertEqual(extractor._sym_char(0xF074, "Wingdings"), "→")
        self.assertEqual(extractor._sym_char(0xF074, "Symbol"), "τ")

    def test_ambiguous_editions_fail_before_writing(self):
        entries = [("WS05", "EPH_DSEPass_WS05_e.docx", False),
                   ("WS05", "EPH_DSEL5_WS05_e.docx", False)]
        with tempfile.TemporaryDirectory() as tmp:
            with patch.object(extractor, "discover", return_value=entries):
                with contextlib.redirect_stderr(io.StringIO()):
                    with self.assertRaises(SystemExit) as error:
                        extractor.main(["--files", "WS05", "--out", tmp])
            self.assertEqual(error.exception.code, 2)
            self.assertEqual(list(Path(tmp).iterdir()), [])

    def test_explicit_edition_reads_only_that_source(self):
        entries = [("WS05", "EPH_DSEPass_WS05_e.docx", False),
                   ("WS05", "EPH_DSEL5_WS05_e.docx", False)]
        stats = dict(blocks=0, dups=0, images=0, embedFig=0, sup=0, examples=0,
                     practices=0, solutions=0, marks=0)
        doc = dict(sourceFile=entries[0][1], variant="question", stats=stats, blocks=[])
        with tempfile.TemporaryDirectory() as tmp:
            with patch.object(extractor, "discover", return_value=entries):
                with patch.object(extractor, "extract_file", return_value=doc) as read:
                    with contextlib.redirect_stdout(io.StringIO()):
                        self.assertEqual(extractor.main(["--files","WS05","--series","DSEPass",
                                                        "--no-media","--out",tmp]), 0)
                    read.assert_called_once_with(entries[0][1], None)
            self.assertEqual(json.loads((Path(tmp)/"WS05.json").read_text())["sourceFile"], entries[0][1])


if __name__ == "__main__":
    unittest.main()
