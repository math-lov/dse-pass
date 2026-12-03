#!/usr/bin/env python3
"""Independent exact audit of DSEPass WS05: roots, domains, Vieta and geometry.
Uses only the standard library, with exact square-root arithmetic and a restricted
expression parser. It compares every printed option and every answer check.
Local source documents, when available, are checked by hash and wording.
"""
from __future__ import annotations
import ast
import hashlib
import json
import math
import re
from fractions import Fraction as F
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "learn"
SAMPLES = (-7, -2, 0, 1, 3, 11)
MC_KEYS = "BDBADCCDCDDCDCBADCBCBCABBACBBACDB"
CSTART = [345,352,379,391,405,412,444,450,456,462,469,501,507,513,519,526,558,
          564,570,576,583,615,621,628,635,641,669,675,681,688,716,722,728,734]
IMAGE_TEX = {
    "image39.wmf": r"2(x^{2}+(x+1)^{2})",
    "image40.wmf": r"9\alpha=\alpha^2-7,\quad9\beta=\beta^2-7",
    "image41.wmf": r"6\alpha=5-2\alpha^2,\quad6\beta=5-2\beta^2",
    "image42.wmf": r"\frac{5}{2}", "image43.wmf": r"-\frac{5}{2}",
    "image44.wmf": r"a^2=12-3a,\quad b^2=12-3b",
    "image45.wmf": r"a^2+2a-9=0,\quad b^2+2b-9=0",
}


def square_factor(n):
    if n == 0:
        return (1, 0)
    for k in range(math.isqrt(n), 0, -1):
        if n % (k*k) == 0:
            return k, n//(k*k)
    raise ValueError(n)


class Exact:
    """A rational linear combination of square roots of square-free integers."""
    def __init__(self, value=0, terms=None):
        self.terms = {k: F(v) for k, v in (terms if terms is not None else {1: F(value)}).items() if v and k}

    @staticmethod
    def root(value):
        value = F(value)
        if value < 0:
            raise ValueError("No real square root")
        if not value:
            return Exact()
        factor, radicand = square_factor(value.numerator * value.denominator)
        return Exact(terms={radicand: F(factor, value.denominator)})

    @property
    def q(self):
        if any(k != 1 for k in self.terms):
            raise ValueError("Expected rational value")
        return self.terms.get(1, F(0))

    @property
    def key(self):
        return tuple(sorted(self.terms.items()))

    def __add__(self, other):
        other = exact(other)
        d = dict(self.terms)
        for k, v in other.terms.items():
            d[k] = d.get(k, F(0)) + v
        return Exact(terms=d)
    __radd__ = __add__

    def __neg__(self):
        return Exact(terms={k: -v for k, v in self.terms.items()})

    def __sub__(self, other):
        return self + -exact(other)

    def __rsub__(self, other):
        return exact(other) - self

    def __mul__(self, other):
        other = exact(other); result = {}
        for a, b in self.terms.items():
            for c, d in other.terms.items():
                factor, radicand = square_factor(a*c)
                result[radicand] = result.get(radicand, F(0)) + b*d*factor
        return Exact(terms=result)
    __rmul__ = __mul__

    def __truediv__(self, other):
        q = exact(other).q
        if not q:raise ZeroDivisionError()
        return Exact(terms={k: v/q for k, v in self.terms.items()})

    def __pow__(self, other):
        n = int(exact(other).q)
        if n < 0 or n > 6:raise ValueError("Unsupported exponent")
        result = Exact(1)
        for _ in range(n):result = result*self
        return result


def exact(value):
    return value if isinstance(value, Exact) else Exact(value)


def group(text, start):
    if start >= len(text) or text[start] != "{":raise ValueError("Expected TeX group: "+text)
    depth=1;end=start+1
    while depth:
        if text[end]=="{":depth+=1
        elif text[end]=="}":depth-=1
        end+=1
    return text[start+1:end-1],end


def code(text):
    text=str(text).replace("$","").replace("−","-").replace("–","-")
    for command in (r"\left",r"\right",r"\quad",r"\,",r"\;",r"\ "):text=text.replace(command,"")
    for greek,name in ((r"\alpha","A"),(r"\beta","B"),("α","A"),("β","B")):text=text.replace(greek,name)
    while r"\frac" in text:
        i=text.index(r"\frac");a,end=group(text,i+5);b,end=group(text,end)
        text=text[:i]+"(("+a+")/("+b+"))"+text[end:]
    while r"\sqrt" in text:
        i=text.index(r"\sqrt");a,end=group(text,i+5)
        text=text[:i]+"R("+a+")"+text[end:]
    text=text.replace("^","**").replace("{","(").replace("}",")")
    text=re.sub(r"\s+","",text)
    text=re.sub(r"(?<=[0-9)])(?=[A-Za-z(])","*",text)
    text=re.sub(r"([a-zA-QS-Z])(?=[a-zA-QS-Z])",r"\1*",text)
    text=re.sub(r"([a-zA-QS-Z])\(",r"\1*(",text)
    return text


def evaluate(text, env=None):
    env=env or {}
    def visit(node):
        if isinstance(node,ast.Expression):return visit(node.body)
        if isinstance(node,ast.Constant) and type(node.value) is int:return Exact(node.value)
        if isinstance(node,ast.Name):return exact(env[node.id])
        if isinstance(node,ast.UnaryOp):
            return -visit(node.operand) if isinstance(node.op,ast.USub) else visit(node.operand)
        if isinstance(node,ast.BinOp):
            a,b=visit(node.left),visit(node.right)
            if isinstance(node.op,ast.Add):return a+b
            if isinstance(node.op,ast.Sub):return a-b
            if isinstance(node.op,ast.Mult):return a*b
            if isinstance(node.op,ast.Div):return a/b
            if isinstance(node.op,ast.Pow):return a**b
        if isinstance(node,ast.Call) and isinstance(node.func,ast.Name) and node.func.id=="R":
            return Exact.root(visit(node.args[0]).q)
        raise ValueError("Unsupported expression")
    return visit(ast.parse(code(text),mode="eval"))


def environments():
    return [{letter:F(n) for letter in "abchkmnpqrst"} for n in SAMPLES]


def quadratic_roots(coefficients,env):
    a,b,c=[evaluate(v,env).q for v in coefficients]
    if not a:raise ValueError("Not a quadratic")
    root=Exact.root(b*b-4*a*c)/(2*a);mid=Exact(-b/(2*a))
    return {x.key for x in (mid+root,mid-root)}


def roots_in(text,env):
    text=text.replace("$","")
    text=text.replace(r"\ \text{or}\ ","|").replace(r"\text{or}","|")
    text=re.sub(r"\bor\b","|",text);values=[]
    for chunk in text.split("|"):
        lhs,rhs=chunk.split("=",1)
        variants=(rhs.replace(r"\pm","+").replace(r"\mp","-"),rhs.replace(r"\pm","-").replace(r"\mp","+"))
        if not re.fullmatch(r"\s*[xrk]\s*",lhs):raise ValueError("Expected isolated root")
        values.extend(evaluate(v,env).key for v in variants)
    return set(values)


def proportional(actual,expected):
    ratios=[a/b for a,b in zip(actual,expected) if b]
    return (all(not a for a,b in zip(actual,expected) if not b) and
            (all(not a for a in actual) if not ratios else ratios[0]!=0 and all(x==ratios[0] for x in ratios)))


def residual(equation,env):
    left,right=equation.split("=",1)
    return (evaluate(left,env)-evaluate(right,env)).q


def discriminant_polynomial(model):
    var=model["variable"]
    def value(n):
        a,b,c=[evaluate(v,{var:F(n)}).q for v in model["coefficients"]]
        return b*b-4*a*c
    z,p,n=value(0),value(1),value(-1);coeff=(z,(p-n)/2,(p+n-2*z)/2)
    for x in SAMPLES:
        if value(x)!=sum(c*F(x)**i for i,c in enumerate(coeff)):raise ValueError("Discriminant degree exceeds two")
    return coeff


def condition_domain(model):
    c,b,a=discriminant_polynomial(model);op=model["op"]
    if op=="eq":
        if a:
            root=Exact.root(b*b-4*a*c).q;values={(-b-root)/(2*a),(-b+root)/(2*a)}
        else:values={-c/b}
        return ("set",tuple(sorted(x for x in values if evaluate(model["coefficients"][0],{model["variable"]:x}).q!=0)))
    if a or not b:raise ValueError("Expected a linear discriminant inequality")
    side=("gt" if b>0 else "lt") if op in ("gt","ge") else ("lt" if b>0 else "gt")
    if op=="ge":side="ge" if side=="gt" else "le"
    return (side,-c/b)


def read_domain(text):
    text=text.replace("$","").replace(r"\le","<=").replace(r"\ge",">=")
    text=text.replace(r"\ \text{or}\ ","|").replace(r"\text{or}","|")
    text=re.sub(r"\bor\b","|",text).replace(r"\ ","").strip()
    found=re.match(r"\s*[a-z]\s*(<=|>=|<|>)\s*(.*)",text)
    if found:return ({"<":"lt",">":"gt","<=":"le",">=":"ge"}[found[1]],evaluate(found[2]).q)
    return ("set",tuple(sorted({evaluate(c.split("=")[-1]).q for c in text.split("|")})))


def normalized(text):
    text=str(text).replace("−","-").replace("–","-")
    text=re.sub(r"\[IMG:([^\]]+)\]",lambda m:IMAGE_TEX[m[1]],text)
    text=re.sub(r"\\text\{([^{}]*)\}",r"\1",text)
    for a,b in [(r"\alpha","α"),(r"\beta","β"),(r"\ne","≠"),(r"\ge","≥"),(r"\le","≤"),(r"\quad",""),(r"\ ","")]:text=text.replace(a,b)
    return re.sub(r"[\s{}$]","",text)

def source_audit(bank,require):
    path=DATA/"raw/WS05.json"
    if not path.exists():return
    source=json.loads(path.read_text());require(source["sourceFile"]=="EPH_DSEPass_WS05_e.docx","DSEPass source selected");blocks=source["blocks"]
    for i,index in enumerate([116,127,136,145,159,159,160,160,161,161,162,162],1):
        text=blocks[index]["text"]
        match=re.search(r"\b"+str(i)+r"\.\s*(.*?)(?=\s+\d+\.\s|$)",text,re.S)
        require(match is not None and normalized(match[1]) in normalized(bank[f"eph-ws05-a{i:02}"]["stem"]["en"]),
                f"a{i:02}: original basic equation")
    for i,index in ((15,188),(16,188),(17,201),(18,201)):
        match=re.search(r"\b"+str(i)+r"\.\s*(.*?)(?=\s+\d+\.\s|$)",blocks[index]["text"],re.S)
        require(match is not None and normalized(match[1]) in normalized(bank[f"eph-ws05-a{i:02}"]["stem"]["en"]),
                f"a{i:02}: original discriminant equation")
    for suffix,index in (("a13",183),("a14",186),("a19",203),("a20",205),("a21",207)):
        for label,text in re.findall(r"\(([ab])\)(.*?)(?=\([ab]\)|$)",blocks[index]["text"],re.S):
            displayed=next(p["en"] for p in bank["eph-ws05-"+suffix]["parts"] if p["label"]=="("+label+")")
            require(normalized(text.strip().rstrip("., ")) in normalized(displayed),suffix+": original part "+label)
    for suffix,index in (("cex01",290),("cex02",314),("cpr01",308),("cpr02",330)):
        if blocks[index]["type"]=="table":
            lines=blocks[index]["rows"][-1][0].split("Solution")[0].splitlines()
        else:
            lines=[b.get("text","") for b in blocks[index:index+5]]
        boundary=next(i for i,line in enumerate(lines) if line.strip().startswith("A."))
        require(normalized(" ".join(lines[:boundary]))==normalized(bank["eph-ws05-"+suffix]["stem"]["en"]),
                suffix+": original example/practice stem")
        for line in lines[boundary:]:
            option=re.match(r"([A-D])\.\s*(.*)",line.strip())
            if option:
                require(normalized(option[2].rstrip(". "))==normalized(bank["eph-ws05-"+suffix]["options"][option[1]]),
                        suffix+": original option "+option[1])
    for i,(start,end) in enumerate(zip(CSTART,CSTART[1:]),1):
        qid=f"eph-ws05-m{i:02}";paras=[b.get("text","").strip() for b in blocks[start:end] if b["type"]=="para"]
        stem=re.sub(r"^\d+\.\s*","",paras[0])
        if i in (23,24):stem+=" "+paras[1]
        require(normalized(stem)==normalized(bank[qid]["stem"]["en"]),qid+": original English stem")
        for para in paras:
            opt=re.match(r"([A-D])\.\s*(.*)",para,re.S)
            if opt:
                original=re.sub(r"\s*\[(?:HK|Modified).*","",opt[2]).rstrip(". ")
                require(normalized(original)==normalized(bank[qid]["options"][opt[1]]),qid+": original option "+opt[1])
    for suffix,idx in {"bex01":219,"bpr01":229,"bex02":231,"bpr02":237,
                       **{f"b{i:02}":x for i,x in enumerate([239,242,245,248,251,254,257,260],1)},
                       "challenge01":266}.items():
        block=blocks[idx];stem=block["rows"][-1][0].split("Solution")[0] if block["type"]=="table" else block["text"]
        stem=re.sub(r"^\d+\.\s*","",stem.strip());stem=re.sub(r"\s*\(\d+ marks?\)\s*$","",stem)
        require(normalized(stem)==normalized(bank["eph-ws05-"+suffix]["stem"]["en"]),suffix+": original Paper 1 stem")
    solpath=DATA/"raw/WS05-sol.json"
    if solpath.exists():
        blocks=json.loads(solpath.read_text())["blocks"];keys={};current=None
        for b in blocks[749:1204]:
            text=b.get("text","").strip();number=re.match(r"(\d+)\.\s",text)
            if number:current=int(number[1])
            if current and text in ("A","B","C","D"):keys[current]=text
        require("".join(keys[i] for i in range(1,34))==MC_KEYS,"Original answer sheet unchanged")


def correct(model,displayed):
    kind=model["kind"]
    if kind=="solve":
        return all(roots_in(displayed,env)==quadratic_roots(model["coefficients"],env) for env in environments())
    if kind=="condition":return read_domain(displayed)==condition_domain(model)
    if kind=="nature":
        a,b,c=map(F,model["coefficients"]);delta=b*b-4*a*c
        description="two distinct real roots" if delta>0 else "two equal real roots" if delta==0 else "no real roots"
        return normalized(displayed)==normalized(r"\Delta="+str(delta)+r",\ \text{"+description+"}")
    if kind in ("discriminant","rootValue"):
        a,b,c=map(F,model["coefficients"])
        if kind=="discriminant":value=b*b-4*a*c
        else:
            A,B,C=map(F,model["target"])
            if B!=A*b/a:return False
            value=C-A*c/a
        return evaluate(displayed).q==value
    if kind=="vieta":
        for env in environments():
            a,b,c=[evaluate(v,env).q for v in model["coefficients"]]
            expected=evaluate(model["target"],{"S":-b/a,"P":c/a}).q
            if evaluate(displayed,env).q!=expected:return False
        return True
    if kind=="geometry":
        valid=[]
        for value in model["roots"]:
            t=F(value);dims=[F(c)+F(a)*t for c,a in model["dimensions"]]
            if all(x>0 for x in dims) and dims[0]**2+dims[1]**2==dims[2]**2:valid.append(Exact(t).key)
        return roots_in(displayed,{})==set(valid)
    if kind=="ratio":
        for p in map(F,SAMPLES):
            a,b=model["rootMultiples"]
            if residual(displayed,{"r":-(a+b)*p,"s":a*b*p*p})!=0:return False
        return True
    if kind in ("word","area"):
        actual=[];expected=[]
        for x in map(F,SAMPLES):
            actual.append(residual(displayed,{"x":x}))
            if kind=="word":
                other=x+model["gap"]*model["direction"]
                expected.append(x*x+other*other-model["multiplier"]*x*other-model["offset"])
            elif model["shape"]=="trapezium":expected.append((x+6)*x/2-80)
            else:expected.append(4*x*2*x-(4*x-8)*x/2-900)
        return proportional(actual,expected)
    raise ValueError("Unknown model kind "+kind)


def check_worked_algebra(model,steps,require,qid):
    """Check factored quadratics, Vieta chains and root-substitution equalities."""
    kind=model["kind"]
    if kind=="solve":
        for step in steps:
            for equation in re.split(r"\\Rightarrow",step["math"]):
                equation=equation.replace(r"\quad","").strip()
                if equation.count("=")!=1:continue
                lhs,rhs=equation.split("=")
                if lhs.strip()=="x":
                    require(correct(model,equation),qid+": displayed complete roots")
                elif "x" in lhs and not any(t in equation for t in (r"\pm",r"\text",r"\sqrt")):
                    for env in environments():
                        a,b,c=[evaluate(v,env).q for v in model["coefficients"]]
                        actual=[residual(equation,dict(env,x=F(t))) for t in (-2,0,3)]
                        expected=[a*t*t+b*t+c for t in map(F,(-2,0,3))]
                        require(proportional(actual,expected),qid+": displayed factor/standard form")
    if kind=="vieta":
        suffix=model["source"] if "source" in model else ""
        names={"cex02":("m","n"),"cpr02":("a","b"),"m29":("a","b"),
               "m30":("m","n"),"m31":("a","b"),"m32":("m","n")}.get(suffix,(r"\alpha",r"\beta"))
        for step in steps:
            for equation in step["math"].split(","):
                chain=equation.replace(r"\quad","").strip().split("=")
                if chain[0] not in (names[0]+"+"+names[1],names[0]+names[1]):continue
                for env in environments():
                    a,b,c=[evaluate(v,env).q for v in model["coefficients"]]
                    expected=-b/a if "+" in chain[0] else c/a
                    require(all(evaluate(x,env).q==expected for x in chain[1:]),qid+": displayed Vieta sum/product")
    if kind=="rootValue":
        root_name="A" if model["root"]=="α" else "B"
        for step in steps:
            if model["root"] not in step["math"] and ("\\"+("alpha" if root_name=="A" else "beta")) not in step["math"]:continue
            for equation in re.split(r"\\Rightarrow",step["math"]):
                chain=equation.replace(r"\quad","").strip().split("=")
                if len(chain)<2:continue
                for root in quadratic_roots(model["coefficients"],{}):
                    values=[evaluate(x,{root_name:Exact(terms=dict(root))}).key for x in chain]
                    require(all(v==values[0] for v in values),qid+": displayed root-substitution equality")


def audit(directory=DATA):
    def read(name):return json.loads((directory/name).read_text())
    errors=[]
    def require(condition,message):
        if not condition:errors.append(message)
    bank={q["id"]:q for q in read("bank.json")["questions"] if q["topic"]=="ws05"}
    solutions=read("solutions.json")["solutions"];checks=read("checks.json")["checks"]
    manifest=read("source-manifests/ws05.json");models=manifest["models"]
    require(manifest.get("series")=="DSEPass","Manifest explicitly selects DSEPass")
    inventory=({f"key{i:02}" for i in range(1,9)}|{f"a{i:02}" for i in range(1,22)}|
               {f"b{i:02}" for i in range(1,9)}|{f"m{i:02}" for i in range(1,34)}|
               {f"w{i:02}" for i in range(1,9)}|
               {"bex01","bex02","bpr01","bpr02","cex01","cex02","cpr01","cpr02","challenge01"})
    require(set(bank)=={"eph-ws05-"+s for s in inventory},"79 original questions and 8 warm-ups")
    require(set(models)==set(bank),"One model per question")
    require(sum(q["type"]=="long" for q in bank.values())==42,"42 worked questions")
    require(sum(q["type"]=="mc" for q in bank.values())==45,"45 MC questions")
    require(len([c for c in read("concepts.json")["cards"] if c["topic"]=="ws05"])==8,"8 concept cards")
    topic=next(t for t in read("lessons.json")["topics"] if t["id"]=="ws05");require(len(topic["lessons"])==2,"Two lessons")
    assigned=[]
    for lesson in topic["lessons"]:
        assigned+=lesson["longQuestionIds"]+sum(lesson["mcPages"],[])
        require(all(2<=len(p)<=3 for p in lesson["mcPages"]),"MC pages of 2 or 3")
    require(set(assigned)==set(bank) and len(assigned)==len(set(assigned)),"Each question assigned once")
    for qid,q in bank.items():
        model=models[qid];sol=solutions[qid]["solution"];kind=model["kind"]
        parts=model.get("parts") if kind=="multi" else [model]
        try:
            for md in parts:
                require(correct(md,md["result"]),qid+": independently computed result")
                check_worked_algebra(md,sol["steps"],require,qid)
                if md["kind"]=="solve":
                    for env in environments():
                        if "roots" in md:authored={(Exact(F(a))+Exact.root(F(d))*F(b)).key for a,b,d in md["roots"]}
                        else:authored={evaluate(x,env).key for x in md["rootExpressions"]}
                        require(authored==quadratic_roots(md["coefficients"],env),qid+": complete root model")
                        if md.get("originalEquation"):
                            actual=[residual(md["originalEquation"],dict(env,x=F(t))) for t in (-2,0,3)]
                            a,b,c=[evaluate(v,env).q for v in md["coefficients"]]
                            expected=[a*t*t+b*t+c for t in map(F,(-2,0,3))]
                            require(proportional(actual,expected),qid+": original equation matches coefficients")
                if md["kind"]=="condition":
                    domain=condition_domain(md);stored=md["domain"]
                    given=("set",tuple(sorted(map(F,stored["set"])))) if "set" in stored else (stored["side"],F(stored["bound"]))
                    require(domain==given,qid+": complete parameter range/set")
                if md["kind"]=="geometry":
                    actual={Exact(F(x)).key for x in md["roots"]}
                    require(actual==quadratic_roots(md["coefficients"],{}),qid+": complete geometry candidates")
                    values=[];expected=[]
                    for t in map(F,(-2,0,3)):
                        dimensions=[F(c)+F(a)*t for c,a in md["dimensions"]]
                        values.append(dimensions[2]**2-dimensions[0]**2-dimensions[1]**2)
                        a,b,c=map(F,md["coefficients"])
                        expected.append(a*t*t+b*t+c)
                    require(proportional(values,expected),qid+": geometry equation coefficients")
            if q["type"]=="mc":
                answer=solutions[qid]["answer"];matching=[]
                for letter,option in q["options"].items():
                    if correct(model,option):matching.append(letter)
                require(matching==[answer],qid+": exactly one correct printed option")
                suffix=model["source"]
                if re.fullmatch(r"m\d+",suffix):require(answer==MC_KEYS[int(suffix[1:])-1],qid+": source answer key")
                elif suffix in ("cex01","cpr01","cex02","cpr02"):
                    require(answer=={"cex01":"D","cpr01":"C","cex02":"A","cpr02":"C"}[suffix],qid+": source example/practice key")
            else:
                cs=checks[qid];require(len(cs)==len(parts),qid+": one check per part")
                for md,check in zip(parts,cs):
                    matching=[]
                    for i,option in enumerate(check["options"]):
                        if correct(md,option):matching.append("ABCD"[i])
                    require(matching==[check["answer"]],qid+": exactly one correct check option")
                score=sum(int(n) for step in sol["steps"] for n in re.findall(r"(\d+)\s*[MA]",step.get("marking","")))
                require(score==q["marks"],qid+": marking total")
                if model["source"].startswith(("key","a")):require(q["marks"]==0,qid+": original unmarked example")
            for md in parts:
                if md["kind"]=="nature":
                    require(any(normalized(md["result"]).split(",")[0] in normalized(s["math"]) for s in sol["steps"]),qid+": displayed discriminant")
                elif md["kind"]=="ratio":
                    require(any(s["math"].startswith("6r^2=") and s["math"].endswith("=25s") for s in sol["steps"]),qid+": displayed proof conclusion")
                else:
                    require(any(normalized(md["result"]) in normalized(s["math"]) for s in sol["steps"]),qid+": result appears in displayed steps")
        except (ValueError,KeyError,SyntaxError,ZeroDivisionError,RecursionError) as exc:
            errors.append(qid+": audit could not evaluate "+str(exc))
    for f in manifest["sourceFiles"]:
        path=ROOT/"inbox/Exercise"/f["name"]
        if path.exists():require(hashlib.sha256(path.read_bytes()).hexdigest()==f["sha256"],"Source hash "+f["name"])
    source_audit(bank,require)
    return errors


if __name__=="__main__":
    failures=audit()
    for error in failures:print("FAIL",error)
    print(f"WS05: {len(failures)} error(s); 87 questions, 8 cards, exact roots, ranges, Vieta and positive-length checks.")
    raise SystemExit(bool(failures))
