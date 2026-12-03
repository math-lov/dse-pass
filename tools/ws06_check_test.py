#!/usr/bin/env python3
"""Fault injection for WS06 mathematical and source regressions."""
import json
import shutil
import tempfile
import unittest
from pathlib import Path
from ws06_check import DATA, audit, divmod_poly, parse, pol, rational_roots, F


class PolynomialAudit(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory();self.addCleanup(self.temp.cleanup);self.data=Path(self.temp.name)
        for name in ['bank.json','solutions.json','checks.json','concepts.json','source-manifests/ws06.json']:
            target=self.data/name;target.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(DATA/name,target)

    def change(self,name,edit):
        path=self.data/name;d=json.loads(path.read_text());edit(d);path.write_text(json.dumps(d,ensure_ascii=False));return audit(self.data)[0]

    def test_baseline(self):self.assertEqual(audit(self.data)[0],[])

    def test_rejects_incorrect_subtraction_despite_correct_final_quotient(self):
        def edit(d):d['solutions']['eph-ws06-a08']['solution']['steps'][0]['division']['rounds'][0]['remainder'][-1]='99'
        self.assertTrue(any('a08: displayed long-division subtraction' in e for e in self.change('solutions.json',edit)))

    def test_rejects_omitted_long_division_concept(self):
        def edit(d):next(c for c in d['cards'] if c['id']=='ws06-c2').pop('division')
        self.assertTrue(any('ws06-c2: long-division concept' in e for e in self.change('concepts.json',edit)))

    def test_rejects_quotient_aligned_by_its_own_power(self):
        def edit(d):
            c=next(c for c in d['cards'] if c['id']=='ws06-c2');c['division']['quotient']=['','x^2','+x','+1']
        self.assertTrue(any('ws06-c2: quotient aligned with leading dividend terms' in e for e in self.change('concepts.json',edit)))

    def test_rejects_lost_original_domain_after_cancellation(self):
        def edit(d):d['models']['eph-ws06-key20']['tasks'][0]['excluded'].remove('4')
        self.assertTrue(any('key20: task 0 model' in e for e in self.change('source-manifests/ws06.json',edit)))


    def test_rejects_displayed_domain_losing_cancelled_value(self):
        def edit(d):d['solutions']['eph-ws06-key20']['solution']['steps'][-1]['math']=r'x\notin\{-\frac{2}{3},1\}'
        self.assertTrue(any('key20: displayed original domain' in e for e in self.change('solutions.json',edit)))

    def test_rejects_division_by_zero_fraction(self):
        def edit(d):d['models']['eph-ws06-key21']['tasks'][0]['restrictionPolynomials'].pop()
        self.assertTrue(any('key21: task 0 model' in e for e in self.change('source-manifests/ws06.json',edit)))

    def test_rejects_nonreal_roots_counted_as_irrational(self):
        def edit(d):d['models']['eph-ws06-b13']['tasks'][1]['counts']['irrational']=2
        self.assertTrue(any('b13: task 1 model' in e for e in self.change('source-manifests/ws06.json',edit)))

    def test_rejects_wrong_factorization_with_unchanged_correct_verdict(self):
        def edit(d):d['solutions']['eph-ws06-b13']['solution']['steps'][3]['math']='f(x)=(x+2)(2x^2+8x+9)'
        self.assertTrue(any('b13: displayed factorization identity' in e for e in self.change('solutions.json',edit)))

    def test_rejects_wrong_discriminant_with_correct_final_count(self):
        def edit(d):d['solutions']['eph-ws06-b13']['solution']['steps'][5]['math']='2x^2+8x+9=0\n\\Delta=8^2-4(2)(9)=8'
        self.assertTrue(any('b13: displayed discriminant calculation' in e for e in self.change('solutions.json',edit)))

    def test_rejects_two_equivalent_correct_options(self):
        def edit(d):
            q=next(q for q in d['questions'] if q['id']=='eph-ws06-m01');q['options']['A']=q['options']['C']
        self.assertTrue(any('m01: exactly one mathematically correct choice' in e for e in self.change('bank.json',edit)))

    def test_rejects_omitted_zero_root(self):
        def edit(d):d['models']['eph-ws06-b23']['tasks'][1]['counts']['rational']=1
        self.assertTrue(any('b23: task 1 model' in e for e in self.change('source-manifests/ws06.json',edit)))

    def test_rejects_missing_positive_area_position(self):
        def edit(d):d['models']['eph-ws06-b26']['tasks'][2]['positions'].pop()
        self.assertTrue(any('b26: task 2 model' in e for e in self.change('source-manifests/ws06.json',edit)))

    def test_rejects_source_clause_removed(self):
        def edit(d):next(q for q in d['questions'] if q['id']=='eph-ws06-b14')['stem']['en']='Let g(x) be a polynomial.'
        self.assertTrue(any('b14: every original Paper 1 clause' in e for e in self.change('bank.json',edit)))

    def test_exact_ring_and_division(self):
        self.assertEqual(parse('(x+1)**3'),parse('x**3+3*x*x+3*x+1'))
        q,r=divmod_poly(pol('2*x**3-7*x**2+5*x-2'),pol('x-2'))
        self.assertEqual(q,pol('2*x*x-3*x-1'));self.assertEqual(r,pol('-4'))
        roots,remaining=rational_roots(pol('3*(x-2)*(x-1)*(2*x-1)'))
        self.assertEqual(roots,{F(1,2),F(1),F(2)});self.assertEqual(remaining.degree(),0)


if __name__=='__main__':unittest.main()
