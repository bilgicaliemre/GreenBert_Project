import sys,glob,random; sys.path.insert(0,'.'); exec(open('m2.py').read()); import feats
rd=lambda *p:[open(f).read() for q in p for f in sorted(glob.glob(q))]
def pre(ts): return [(len(feats.W.findall(t)),{k:len(v.findall(t)) for k,v in feats.R.items()},'?' in t) for t in ts]
def rate(c,k): return sum(x[2] for x in c)/len(c) if k=='asks' else 1000*sum(x[1][k] for x in c)/sum(x[0] for x in c)
random.seed(3)
for nm,A,H in [('ESSAYS',rd('out/A/ps_*','test/out/A/t[123]*'),G['adm']),('ARGUMENTS',rd('out/A/argue*','out/A/opin*','test/out/A/t[45]*'),G['stud5-6'])]:
    a,h=pre(A),pre(H); S=[[random.choice(h) for _ in a] for _ in range(3000)]
    for k in ['asks','question','ing_tail','pairs_and','qualifiers']:
        x=rate(a,k); print(nm,k,f"skill {x:.2f} human {rate(h,k):.2f} low {sum(rate(z,k)<=x+1e-9 for z in S)/3000:.3f}")
