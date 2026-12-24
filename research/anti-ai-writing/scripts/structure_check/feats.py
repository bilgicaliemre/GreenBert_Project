import re,statistics as st
W=re.compile(r"[A-Za-z0-9'’-]+")
def sents(t):
    t=re.sub(r'\s+',' ',t); return [s for s in re.split(r'(?<=[.!?])["”’)]?\s+(?=[A-Z"“‘(])',t) if s.strip()]
R={
'qualifiers':r"\b(very|perhaps|maybe|probably|quite|rather(?! than)|fairly|pretty|usually|often|sometimes|mostly|almost|tends? to|seems? to|generally|somewhat)\b",
'very':r"\bvery\b",
'there_is':r"\b[Tt]here (?:is|are|was|were)\b",
'be_verbs':r"\b(?:is|are|was|were)\b",
'have_verbs':r"\b(?:has|have|had) (?:a|an|the|no|many|some|to)\b",
'wordy':r"\b(in order to|as a result of|all of the|part of|the fact that|due to the|a lot of|because of|in terms of|as well as)\b",
'definite':r"\b(the (?:first|only|best|worst|most|biggest|largest|main)|one of the)\b",
'because_so':r"\b(because|so that|since)\b",
'ing_tail':r",\s+(?:\w+ly\s+)?(?!during|including|according|regarding|following|depending)\w+ing\b",
'pairs_and':r"\b(\w{4,}) and (\w{4,})\b",
'nominal':r"\b\w{3,}(?:tion|ment|ness|ity|ance|ence)s?\b",
'passive':r"\b(?:is|are|was|were|be|been|being) (?:\w+ly )?\w+(?:ed|en)\b",
'contrast':r"\b(?:not (?:just|only|merely|simply)|rather than|instead of|(?:is|are|was|were)n['’]t \w+[^.]{0,40}, (?:it|they)['’ ])",
'colon_semi':r"[;:]",
'question':r"\?",
'you':r"\b(?:you|your)\b",
}
R={k:re.compile(v,re.I if k not in('there_is',) else 0) for k,v in R.items()}
def feats(t):
    n=max(1,len(W.findall(t))); s=[len(W.findall(x)) for x in sents(t)] or [0]
    d={k:1000*len(v.findall(t))/n for k,v in R.items()}
    d.update(words=n,sent_mean=st.mean(s),sent_sd=st.pstdev(s),sent_cv=st.pstdev(s)/max(1,st.mean(s)),sent_max=max(s),long35=100*sum(x>=35 for x in s)/len(s),short8=100*sum(x<=8 for x in s)/len(s))
    ps=[p for p in re.split(r'\n\s*\n',t) if p.strip()]
    d['paras']=len(ps); d['para_cv']=(st.pstdev([len(W.findall(p)) for p in ps])/max(1,st.mean([len(W.findall(p)) for p in ps]))) if len(ps)>1 else 0
    return d
def table(groups,keys=None):
    F={g:[feats(t) for t in ts] for g,ts in groups.items()}
    keys=keys or list(next(iter(F.values()))[0])
    print(f"{'':12}"+''.join(f"{g[:13]:>14}" for g in F)); print(f"{'n':12}"+''.join(f"{len(v):>14}" for v in F.values()))
    for k in keys: print(f"{k:12}"+''.join(f"{st.mean([x[k] for x in v]):>14.2f}" for v in F.values()))
    return F
