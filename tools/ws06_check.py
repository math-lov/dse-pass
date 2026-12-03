#!/usr/bin/env python3
"""Independent WS06 audit using exact sparse polynomials and standard-library fractions.

No authoring CAS is imported. Identities are checked as polynomials, not by sampling.
The source manifest records inputs; this checker recomputes division, domains,
factor products, root classes, numerical HCF/LCM and every choice's correctness.
"""
from __future__ import annotations
import ast
import hashlib
import json
import math
import re
from fractions import Fraction as F
from functools import reduce
from pathlib import Path
from ws05_check import Exact, code, roots_in

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'data/learn'
LETTERS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
ZERO = (0,)*len(LETTERS)
MC_KEY = 'CDDDBACACDBBABACACDDBCDCACCCCADADDABBDCABAADCDBCCB'
CSTART = [604,632,638,645,652,677,682,688,712,717,724,755,761,767,773,779,811,817,823,829,836,868,875,882,889,897,929,935,941,947,954,986,992,998,1004,1011,1047,1053,1058,1063,1068,1074,1109,1114,1119,1124,1129,1136,1160,1167,1174]


class Poly:
    def __init__(self, terms=0):
        self.t = {k:F(v) for k,v in terms.items() if v} if isinstance(terms,dict) else ({ZERO:F(terms)} if terms else {})
    @staticmethod
    def variable(name):
        p=list(ZERO);p[LETTERS.index(name)]=1;return Poly({tuple(p):1})
    def __add__(self, other):
        other=poly(other);t=self.t.copy()
        for k,v in other.t.items():t[k]=t.get(k,F(0))+v
        return Poly(t)
    __radd__=__add__
    def __neg__(self):return Poly({k:-v for k,v in self.t.items()})
    def __sub__(self, other):return self+-poly(other)
    def __mul__(self, other):
        other=poly(other);t={}
        for a,v in self.t.items():
            for b,w in other.t.items():
                k=tuple(i+j for i,j in zip(a,b));t[k]=t.get(k,F(0))+v*w
        return Poly(t)
    __rmul__=__mul__
    def __pow__(self, n):
        if not isinstance(n,int) or n<0:raise ValueError('Polynomial exponent')
        result=Poly(1)
        for _ in range(n):result=result*self
        return result
    def __eq__(self, other):return self.t==poly(other).t
    def __bool__(self):return bool(self.t)
    @property
    def constant(self):
        if set(self.t)-{ZERO}:raise ValueError('Expected a constant')
        return self.t.get(ZERO,F(0))
    def degree(self, name='x'):
        i=LETTERS.index(name);return max((k[i] for k in self.t),default=-1)
    def coeff(self, n, name='x'):
        i=LETTERS.index(name);t={}
        for k,v in self.t.items():
            if k[i]==n:
                kk=list(k);kk[i]=0;t[tuple(kk)]=v
        return Poly(t)
    def substitute(self, values):
        result=Rat(0)
        for powers,c in self.t.items():
            term=Rat(c)
            for i,n in enumerate(powers):
                if n:term=term*rat(values.get(LETTERS[i],Poly.variable(LETTERS[i])))**n
            result=result+term
        return result


def poly(v):return v if isinstance(v,Poly) else Poly(v)


class Rat:
    def __init__(self, numerator=0, denominator=1):
        self.n,self.d=poly(numerator),poly(denominator)
        if not self.d:raise ZeroDivisionError()
    def __add__(self, other):
        o=rat(other);return Rat(self.n*o.d+o.n*self.d,self.d*o.d)
    __radd__=__add__
    def __neg__(self):return Rat(-self.n,self.d)
    def __sub__(self, other):return self+-rat(other)
    def __mul__(self, other):
        o=rat(other);return Rat(self.n*o.n,self.d*o.d)
    __rmul__=__mul__
    def __truediv__(self, other):
        o=rat(other);return Rat(self.n*o.d,self.d*o.n)
    def __pow__(self,n):
        if n<0:return Rat(self.d**(-n),self.n**(-n))
        return Rat(self.n**n,self.d**n)
    def __eq__(self, other):
        o=rat(other);return self.n*o.d==o.n*self.d
    @property
    def polynomial(self):
        return self.n*Poly(1/self.d.constant)
    @property
    def constant(self):return self.n.constant/self.d.constant
    def substitute(self, values):return self.n.substitute(values)/self.d.substitute(values)


def rat(v):return v if isinstance(v,Rat) else Rat(v)


def parse(text, env=None, tex=False):
    env=env or {};text=code(text) if tex else str(text)
    def visit(n):
        if isinstance(n,ast.Expression):return visit(n.body)
        if isinstance(n,ast.Constant) and type(n.value) is int:return Rat(n.value)
        if isinstance(n,ast.Name):return rat(env.get(n.id,Poly.variable(n.id)))
        if isinstance(n,ast.UnaryOp):
            if isinstance(n.op,ast.USub):return -visit(n.operand)
            if isinstance(n.op,ast.UAdd):return visit(n.operand)
        if isinstance(n,ast.BinOp):
            a,b=visit(n.left),visit(n.right)
            if isinstance(n.op,ast.Add):return a+b
            if isinstance(n.op,ast.Sub):return a-b
            if isinstance(n.op,ast.Mult):return a*b
            if isinstance(n.op,ast.Div):return a/b
            if isinstance(n.op,ast.Pow):
                exponent=b.constant
                if exponent.denominator!=1:raise ValueError('Noninteger exponent')
                return a**int(exponent)
        raise ValueError('Unsupported algebra: '+text)
    return visit(ast.parse(text,mode='eval'))


def pol(text):return parse(text).polynomial


def divmod_poly(f,g,name='x'):
    f,g=poly(f),poly(g);degree=g.degree(name);lead=g.coeff(degree,name).constant;q=Poly();r=f
    if degree<0:raise ZeroDivisionError()
    while r and r.degree(name)>=degree:
        n=r.degree(name);term=r.coeff(n,name)*Poly(1/lead)*Poly.variable(name)**(n-degree)
        q=q+term;r=r-term*g
    return q,r


def product(factorization):
    p=pol(factorization['coefficient'])
    for f,power in factorization['factors']:p=p*pol(f)**power
    return p


def canonical(p):
    # Normalize by a leading coefficient for an associate-independent factor key.
    lead=p.t[max(p.t)];return tuple(sorted((k,v/lead) for k,v in p.t.items()))


def factor_map(factorization):
    coefficient=F(factorization['coefficient']);factors={}
    for f,n in factorization['factors']:
        p=pol(f);lead=p.t[max(p.t)];coefficient*=lead**n;key=canonical(p);factors[key]=factors.get(key,0)+n
    return abs(coefficient),factors


def hcf_lcm(factorizations):
    parsed=[factor_map(f) for f in factorizations];coeffs=[p[0] for p in parsed]
    if any(c.denominator!=1 for c in coeffs):raise ValueError('Expected integer primitive factors')
    H=Poly(reduce(math.gcd,(c.numerator for c in coeffs)));L=Poly(reduce(math.lcm,(c.numerator for c in coeffs)))
    for k in set().union(*(set(fs) for _,fs in parsed)):
        exponents=[fs.get(k,0) for _,fs in parsed];p=Poly(dict(k));H=H*p**min(exponents);L=L*p**max(exponents)
    return H,L


def rational_roots(p,name='x'):
    """Find every rational zero by the rational root theorem and exact deflation."""
    found=set();p=poly(p)
    if not p:raise ValueError('Zero restriction polynomial')
    def divisors(n):
        n=abs(n);return {d for i in range(1,math.isqrt(n)+1) if n%i==0 for d in (i,n//i)}
    while p.degree(name)>0:
        coefficients=[p.coeff(i,name).constant for i in range(p.degree(name)+1)]
        common=reduce(math.lcm,(c.denominator for c in coefficients));nums=[int(c*common) for c in coefficients]
        if nums[0]==0:candidates={F(0)}
        else:candidates={F(sign*a,b) for a in divisors(nums[0]) for b in divisors(nums[-1]) for sign in [-1,1]}
        root=next((r for r in candidates if p.substitute({name:r})==0),None)
        if root is None:break
        found.add(root);p,remainder=divmod_poly(p,Poly.variable(name)-Poly(root),name);assert not remainder
    return found,p


def root_classes(model):
    f=model['factorization'];assert product(f)==pol(model['polynomial'])
    rational=set();integer=set();real_irrational=set();nonreal=set()
    for text,_ in f['factors']:
        p=pol(text);degree=p.degree();assert degree in [1,2]
        if degree==1:
            r=-p.coeff(0).constant/p.coeff(1).constant;rational.add(r)
            if r.denominator==1:integer.add(r)
        else:
            a,b,c=[p.coeff(i).constant for i in [2,1,0]];delta=b*b-4*a*c
            if delta<0:nonreal.add(canonical(p));continue
            sqrt=Exact.root(delta)
            if all(k==1 for k in sqrt.terms):
                for r in [(-b+sqrt.q)/(2*a),(-b-sqrt.q)/(2*a)]:
                    rational.add(r)
                    if r.denominator==1:integer.add(r)
            else:real_irrational.add(canonical(p))
    counts={'rational':len(rational),'real':len(rational)+2*len(real_irrational),'irrational':2*len(real_irrational),'integer':len(integer)}
    total=counts['real']+2*len(nonreal);claim=model.get('claim')
    verdict=counts[claim[6:]] if claim and claim.startswith('count_') else {'all_rational':counts['rational']==total,'all_real':counts['real']==total,'all_integer':counts['integer']==total,'two_irrational':counts['irrational']==2,'atleast_irrational':counts['irrational']>=1,'only_one_real':counts['real']==1}.get(claim)
    return counts,verdict


def validate_model(t):
    k=t['kind']
    if k=='expression':assert parse(t['expression'])==parse(t['resultExpression'])
    elif k in ['division','quotient']:
        q,r=divmod_poly(pol(t['dividend']),pol(t['divisor']));assert q==pol(t['quotient']) and r==pol(t['remainder']);assert r.degree()<pol(t['divisor']).degree()
    elif k=='reconstruct':assert pol(t['divisor'])*pol(t['quotient'])+pol(t['remainder'])==pol(t['resultExpression'])
    elif k=='system':
        values={n:parse(v) for n,v in t['values'].items()};assert set(t['unknowns'])==set(values)
        assert all(parse(eq,values)==0 for eq in t['equations'])
        if 'identity'in t:assert parse(t['identity']['left'],values)==parse(t['identity']['right'],values)
        if 'originalPolynomial'in t:assert parse(t['originalPolynomial'],values)==parse(t['polynomial'])
    elif k in ['evaluation','factor_check']:
        v=pol(t['polynomial']).substitute({'x':parse(t['point'])});assert v==parse(t['resultExpression'])
        if k=='factor_check':
            assert pol(t['divisor']).substitute({'x':parse(t['point'])})==0;assert (v==0)==t['answer']
            if 'precedingSystem'in t:validate_model(t['precedingSystem'])
    elif k in ['roots','factorization','solve_polynomial']:
        assert product(t['factorization'])==pol(t['polynomial'])
        if k=='roots':
            counts,answer=root_classes(t);assert counts==t['counts'] and answer==t['answer']
        if k=='solve_polynomial':
            roots,remaining=rational_roots(pol(t['polynomial']));assert remaining.degree()==0;assert roots=={F(v) for v in t['roots']}
    elif k=='hcf_lcm':
        for e,f in zip(t['expressions'],t['factorizations']):assert pol(e)==product(f)
        H,L=hcf_lcm(t['factorizations']);assert H==pol(t['hcf']) and L==pol(t['lcm'])
    elif k in ['rational','rational_single']:
        if k=='rational':
            (n,d),(a,b)=[[pol(v) for v in pair] for pair in t['operands']];A,B=Rat(n,d),Rat(a,b);operator=t['operator'];expected={'+':lambda:A+B,'-':lambda:A-B,'*':lambda:A*B,'/':lambda:A/B}[operator]()
            restrictions=[d,b]+([a] if operator=='/' else []);assert restrictions==[pol(v) for v in t['restrictionPolynomials']]
        else:
            n,d=pol(t['numerator']),pol(t['denominator']);expected=Rat(n,d);restrictions=[d]
        assert expected==parse(t['resultExpression']);excluded=set()
        for p in restrictions:
            roots,remaining=rational_roots(p,t['variable']);assert remaining.degree(t['variable'])==0;excluded.update(roots)
        assert excluded=={F(v) for v in t['excluded']}
    elif k=='conditional_evaluation':
        subs={n:parse(v) for n,v in t['substitutions'].items()};p=parse(t['polynomial'],subs)
        assert p.substitute({'x':parse(t['knownPoint'],subs)})==parse(t['knownValue'],subs)
        assert p.substitute({'x':parse(t['point'],subs)})==parse(t['resultExpression'])
    elif k=='parameter':
        env={t['parameter']:parse(t['value'])};assert parse(t['divisor'],env).substitute({'x':parse(t['point'],env)})==0
        assert parse(t['polynomial'],env).substitute({'x':parse(t['point'],env)})==parse(t['remainder'],env)
        if t['nonzero']:assert parse(t['value'])!=0
    elif k=='parameter_division':
        env={t['parameter']:parse(t['value'])};_,r=divmod_poly(pol(t['polynomial']),parse(t['divisor'],env).polynomial);assert not r
    elif k=='missing_factor':
        # The numeric content and monomial exponents are independently derived below.
        assert missing_correct(t,parse(t['resultExpression']).polynomial)
    elif k=='area_positions':
        p=pol(t['polynomial']);assert product(t['factorization'])==p.substitute({'m':Poly.variable('x')}).polynomial
        roots,remaining=rational_roots(p,'m');assert remaining.degree('m')==0
        positions={(F(a),F(b)) for a,b in t['positions']};assert {a for a,b in positions}==roots
        for a,b in positions:assert a>0 and b>0 and a*b==6 and b==6*a*a-21*a+21
    else:raise ValueError('Unknown task kind: '+k)


def monomial_hcf_lcm(polys):
    assert all(len(p.t)==1 for p in polys)
    terms=[next(iter(p.t.items())) for p in polys];powers=[t[0] for t in terms];coeff=[abs(t[1].numerator) for t in terms];assert all(t[1].denominator==1 for t in terms)
    return (Poly({tuple(min(e) for e in zip(*powers)):reduce(math.gcd,coeff)}),Poly({tuple(max(e) for e in zip(*powers)):reduce(math.lcm,coeff)}))


def missing_correct(t,p):
    H,L=monomial_hcf_lcm([pol(t['first']),pol(t['second']),p]);return H==pol(t['hcf']) and L==pol(t['lcm'])


def tex_value(text):return parse(text,tex=True)


def choices_correct(t,displayed):
    k=t['kind'];text=displayed.replace('\n','').strip()
    if k in ['expression','evaluation','rational','rational_single','conditional_evaluation']:
        return tex_value(text)==parse(t['resultExpression'])
    if k in ['reconstruct','factorization']:return tex_value(text.split('=',1)[-1])==parse(t.get('resultExpression',t.get('polynomial')))
    if k in ['division','quotient']:
        pieces=re.split(r',\s*\\quad\s*',text);q=tex_value(pieces[0].split('=',1)[1]);ok=q==parse(t['quotient'])
        return ok and (k=='quotient' or (len(pieces)==2 and tex_value(pieces[1].split('=',1)[1])==parse(t['remainder'])))
    if k=='system':
        if 'quotient'in t and text.startswith('Q(x)='):return tex_value(text.split('=',1)[1])==parse(t['quotient'])
        pieces=re.split(r',\s*\\quad\s*',text);values={}
        for p in pieces:
            a,b=p.split('=',1);values[a.strip()]=tex_value(b)
        names=t.get('answerNames',t['unknowns']);return set(names)==set(values) and all(values[n]==parse(t['values'][n]) for n in names)
    if k=='factor_check':
        verdict=re.search(r'\\text\{(Yes|No)\}',text)[1]=='Yes';return verdict==t['answer'] and tex_value(text.split('=',1)[1])==parse(t['resultExpression'])
    if k=='hcf_lcm':
        if 'target'in t:return tex_value(text)==parse(t[t['target']])
        a,b=re.split(r',\s*\\quad\s*',text);return tex_value(a.split('=',1)[1])==parse(t['hcf']) and tex_value(b.split('=',1)[1])==parse(t['lcm'])
    if k=='roots':
        counts,answer=root_classes(t)
        if t['claim'].startswith('count_'):return tex_value(text)==answer
        verdict=re.search(r'\\text\{(Agree|Disagree)\}',text)[1]=='Agree'
        return verdict==answer and tex_value(text.rsplit('=',1)[1])==counts['real']
    if k=='solve_polynomial':return roots_in(text,{})=={Exact(F(v)).key for v in t['roots']}
    if k=='area_positions':return bool(re.search(r'\\text\{Yes\}',text)) and re.search(r'\\quad\s*3\s*',text) is not None
    if k=='parameter':
        value=tex_value(text.split('=',1)[-1]);env={t['parameter']:value}
        return (not t['nonzero'] or value!=0) and parse(t['condition'],env)==0
    if k=='parameter_division':
        value=tex_value(text.split('=',1)[-1]);_,r=divmod_poly(pol(t['polynomial']),parse(t['divisor'],{t['parameter']:value}).polynomial);return not r
    if k=='missing_factor':return missing_correct(t,tex_value(text).polynomial)
    raise ValueError(k)



def check_division_tableau(division, dividend, divisor, require, label):
    powers=division['powers']
    require(powers==list(range(dividend.degree(),-1,-1)),label+': long-division power columns')
    def columns(cells, quotient_offset=0):
        require(len(cells)==len(powers),label+': long-division column count')
        result=Poly()
        for column_power,value in zip(powers,cells):
            term=tex_value(value).polynomial if value else Poly()
            power=column_power-quotient_offset
            if power<0:
                require(not value,label+': no quotient term beyond the last division column')
            else:
                message=': quotient aligned with leading dividend terms' if quotient_offset else ': displayed term in its power column'
                require(term==Poly(term.coeff(power).constant)*Poly.variable('x')**power,label+message)
            result=result+term
        return result
    require(tex_value(division['divisor'])==divisor,label+': displayed long-division divisor')
    current=columns(division['dividend']);require(current==dividend,label+': displayed long-division dividend');quotient=Poly()
    for row in division['rounds']:
        degree=current.degree()-divisor.degree()
        term=current.coeff(current.degree())*Poly(1/divisor.coeff(divisor.degree()).constant)*Poly.variable('x')**degree
        product=columns(row['product']);result=columns(row['remainder'])
        require(tex_value(row['term'])==term and product==term*divisor and result==current-product,label+': displayed long-division subtraction')
        quotient=quotient+term;current=result
    require(columns(division['quotient'],divisor.degree())==quotient,label+': quotient above the division bracket')
    return quotient,current


def check_worked(model,steps,require,qid):
    for task in model['tasks']:
        if task['kind'] not in ['division','quotient']:continue
        f,g=pol(task['dividend']),pol(task['divisor']);count=0
        for st in steps:
            if st['title']['en']!='Divide leading terms and subtract the whole product':continue
            count+=1;division=st['division']
            require(len(division['rounds'])==count,qid+': cumulative long-division rounds')
            qsum,current=check_division_tableau(division,f,g,require,qid)
        require(count>0 and current==pol(task['remainder']) and qsum==pol(task['quotient']),qid+': complete displayed long division')

    for task in model['tasks']:
        if task['kind']=='rational':
            domain_steps=[s for s in steps if s['title']['en']=='Keep the original domain restrictions']
            actual=domain_steps[-1]['math'];values=actual.split(r'\notin\{',1)[1].rsplit(r'\}',1)[0]
            require({tex_value(v).constant for v in values.split(',')}=={F(v) for v in task['excluded']},qid+': displayed original domain')
            final=next(s for s in steps if s['title']['en']=='Combine numerators and cancel whole common factors')['math'].replace('\n','').rsplit('=',1)[-1]
            require(tex_value(final)==parse(task['resultExpression']),qid+': displayed rational result')
        if task['kind']=='hcf_lcm':
            display=next(s for s in steps if s['title']['en']=='Use minimum exponents for HCF and maximum for LCM')['math'];H,L=display.split('\n')
            require(tex_value(H.split('=',1)[1])==parse(task['hcf']) and tex_value(L.split('=',1)[1])==parse(task['lcm']),qid+': displayed HCF and LCM')

    root_tasks=[t for t in model['tasks'] if t['kind'] in ['roots','factorization','solve_polynomial']]
    for st in steps:
        title=st['title']['en'];tex=st['math'].replace('\n','')
        if title=='Split into linear and quadratic factors':
            # A worked polynomial must match its mathematical input, not only its final answer.
            right=tex.split('=',1)[1];actual=tex_value(right).polynomial
            require(any(actual==pol(t['polynomial']) for t in root_tasks),qid+': displayed factorization identity')
        if title in ['Classify the quadratic roots','Find each quadratic discriminant']:
            expression=tex.split('=0',1)[0];p=tex_value(expression).polynomial
            aa,bb,cc=[p.coeff(i).constant for i in [2,1,0]];delta=bb*bb-4*aa*cc
            chain=tex.split(r'\Delta=',1)[1].split('=');values=[tex_value(t).constant for t in chain]
            require(all(v==delta for v in values),qid+': displayed discriminant calculation')
            require(any(not divmod_poly(pol(t['polynomial']),p)[1] for t in root_tasks),qid+': classified quadratic is an actual factor')
        if title=='Solve the linear factor':
            expression,root=tex.split(r'\Rightarrow');factor=tex_value(expression.split('=')[0]).polynomial;value=tex_value(root.split('=')[1])
            require(factor.substitute({'x':value})==0,qid+': displayed linear root')

def normalized(t):
    t=str(t).translate(str.maketrans({'−':'-','–':'-','‒':'-','≡':'='}))
    t=t.replace(r'\equiv','=').replace(r'\left','').replace(r'\right','').replace('$','')
    return re.sub(r'[\s{}\\]','',t).replace('^{','^')


def source_audit(bank,manifest,require):
    for source in manifest['sourceFiles']:
        path=ROOT/'inbox/Exercise'/source['name']
        if path.exists():require(hashlib.sha256(path.read_bytes()).hexdigest()==source['sha256'],'Source document hash: '+path.name)
    raw=DATA/'raw/WS06.json'
    if not raw.exists():return
    blocks=json.loads(raw.read_text())['blocks'];trans=manifest['imageTranscriptions']
    def text(t):
        t=re.sub(r'\[IMG:(image\d+\.wmf)\]',lambda m:trans[m[1]],t)
        t=re.sub(r'\[\s*(?:Modified from )?(?:HKDSE|HKCEE)[^\]]*\]','',t)
        return normalized(t.strip().rstrip('.').strip())
    for i,(start,end) in enumerate(zip(CSTART,CSTART[1:]),1):
        lines=[b.get('text','').strip() for b in blocks[start:end] if b['type']=='para'];lines=[v for v in lines if v and not re.fullmatch(r'[\d\s]+|A B C D',v) and 'YOU ARE ADVISED' not in v and 'USE H.B.' not in v]
        source=re.sub(r'^\d+\.\s*','',' '.join(lines));parts=re.split(r'(?<![\w.])([ABCD])\.\s*',source);q=bank[f'eph-ws06-m{i:02}']
        require(text(parts[0])==text(q['stem']['en']),q['id']+': original English stem')
        for n in range(1,9,2):require(text(parts[n+1].strip().rstrip('.'))==text(q['options'][parts[n]]),q['id']+': original option '+parts[n])

    a_indices={1:[125],2:[136],3:[149],4:[150],5:[151],6:[152],7:[153],8:[162],9:[167],10:[168],11:[169],12:[170,171],13:[190,191],14:[192,193,194],15:[196],16:[212],17:[213],18:[214],19:[229],20:[230],21:[231],22:[256,257],23:[259,284],24:[285],25:[286],26:[288,289],27:[290,291],28:[292,293],29:[295,296]}
    for n,indices in a_indices.items():
        q=bank[f'eph-ws06-a{n:02}'];original=' '.join(blocks[i]['text'] for i in indices);original=re.sub(r'^\d+\.\s*','',original)
        if n<=4:original='Simplify '+original+'.'
        if 8<=n<=11:original='Find the quotient and remainder when '+original
        if 16<=n<=18:original='Use the remainder theorem to find the remainder when '+original
        if n in [22,23]:
            stem,parts=original.split('(a)');original=stem+' Use the factor theorem to determine whether each expression below is a factor of f(x).'
            factors=re.split(r'\(b\)',parts)
            for p,factor in zip(q['parts'],factors):require(text(factor) in text(p['en']),q['id']+': original factor in '+p['label'])
        require(text(original)==text(q['stem']['en']),q['id']+': complete original Section A wording')
    for n,source_index,fragment in [(30,310,0),(31,311,0),(32,311,1),(33,312,0),(34,312,1)]:
        original=blocks[source_index]['text'];parts=re.split(r'\d+\.\s*',original)[1:];expr=parts[fragment]
        require(text(expr) in text(bank[f'eph-ws06-a{n:02}']['stem']['en']),f'a{n}: original HCF/LCM operands')
    for n,image in enumerate([49,50,51,52,53,55,57,58],35):
        require(text(trans[f'image{image}.wmf']) in text(bank[f'eph-ws06-a{n:02}']['stem']['en']),f'a{n}: original rational formula')
    b_starts=[390,392,394,397,405,412,418,424,430,437,444,449,454,460,465,471,476,480,485,491,497,505,510,515,520,525,552]
    for n,(start,end) in enumerate(zip(b_starts,b_starts[1:]),1):
        if n==26:continue # Word drawing labels are replaced by the reviewed SVG and bilingual description.
        q=bank[f'eph-ws06-b{n:02}'];paras=[b.get('text','').strip() for b in blocks[start:end] if b['type']=='para'];original=' '.join(v for v in paras if v and not v.startswith('['))
        original=re.sub(r'^\d+\.\s*','',original);original=re.sub(r'\(\d+ marks?\)','',original);original=re.sub(r'\([abc]\)|\(ii?\)','',original)
        actual=q['stem']['en']+' '+' '.join(p['en'] for p in q.get('parts',[]));actual=re.sub(r'Complete the following\.','',actual);actual=re.sub(r'\(ii?\)','',actual)
        require(text(original)==text(actual),q['id']+': every original Paper 1 clause')

    sol=DATA/'raw/WS06-sol.json'
    if sol.exists():
        blocks=json.loads(sol.read_text())['blocks'];answers=''.join(re.search(r'The answer is ([ABCD])',b.get('text',''))[1] for b in blocks if re.search(r'The answer is [ABCD]',b.get('text','')))[-50:]
        require(answers==MC_KEY,'Original answer key')


def audit(directory=DATA):
    directory=Path(directory);manifest=json.loads((directory/'source-manifests/ws06.json').read_text());bank={q['id']:q for q in json.loads((directory/'bank.json').read_text())['questions'] if q['topic']=='ws06'};solutions=json.loads((directory/'solutions.json').read_text())['solutions'];checks=json.loads((directory/'checks.json').read_text())['checks'];errors=[];total=0
    def require(ok,message):
        nonlocal total
        total+=1
        if not ok:errors.append(message)
    require(len(bank)==163,'163 questions');require(sum(q['type']=='long' for q in bank.values())==97,'97 long questions');require(sum(q['type']=='mc' for q in bank.values())==66,'66 MC questions');require(set(bank)==set(manifest['models']),'Complete model inventory')
    require(''.join(solutions[f'eph-ws06-m{i:02}']['answer'] for i in range(1,51))==MC_KEY,'50 original MC answers')
    for qid,model in manifest['models'].items():
        q=bank[qid];sol=solutions[qid]['solution']
        blob=json.dumps({'question':q,'solution':sol},ensure_ascii=False)
        require(not re.search(r'(?<!\\)(?:\\f|\\u000[0-8bce-f])',blob),qid+': no control-character escapes')
        for i,t in enumerate(model['tasks']):
            try:validate_model(t);require(True,qid+': task model')
            except Exception as e:require(False,qid+f': task {i} model: {type(e).__name__}: {e}')
            try:
                if q['type']=='mc':options=q['options'];answer=solutions[qid]['answer']
                else:check=checks[qid][i];options=dict(zip('ABCD',check['options']));answer=check['answer']
                flags={L:choices_correct(t,v) for L,v in options.items()};require(sum(flags.values())==1 and flags.get(answer),qid+f': exactly one mathematically correct choice for task {i}: {flags}')
            except Exception as e:require(False,qid+f': task {i} choices: {type(e).__name__}: {e}')
        try:check_worked(model,sol['steps'],require,qid)
        except Exception as e:require(False,qid+': worked algebra: '+str(e))
        if q['type']=='long':
            marked=sum(int(n) for st in sol['steps'] for n in re.findall(r'(\d+)[MA]',st.get('marking','')))
            require(marked==q['marks'],qid+': marking total')
            if q.get('parts'):require(sum(p['marks'] for p in q['parts'])==q['marks'],qid+': part marks')
    cards=json.loads((directory/'concepts.json').read_text())['cards']
    concept=next(c for c in cards if c['id']=='ws06-c2')
    try:
        q,r=check_division_tableau(concept['division'],pol('x**3-1'),pol('x-1'),require,'ws06-c2')
        require(q==pol('x**2+x+1') and not r,'ws06-c2: complete concept long division')
    except Exception as e:require(False,'ws06-c2: long-division concept: '+str(e))
    source_audit(bank,manifest,require)
    return errors,total


if __name__=='__main__':
    errors,total=audit()
    for error in errors:print('FAIL '+error)
    print(f'WS06: {total} exact/source checks, {len(errors)} errors')
    raise SystemExit(bool(errors))
