import sys,re,glob,os,difflib; sys.path.insert(0,'.'); import feats
small=re.compile(r"\b(there (?:is|are|was|were)|very|in order to|the fact that|because of|a lot of|as well as|due to|really|just|all of the)\b",re.I)
tok=lambda t:re.findall(r"[a-z0-9']+",t.lower().replace('’',"'"))
def kept(a,b):
    A,B=tok(a),tok(b); m=sum(x.size for x in difflib.SequenceMatcher(None,A,B,autojunk=False).get_matching_blocks()); return m/len(A), (len(B)-m)/len(A)
print('text ver  words  kept%  added%  questions  small  -ing  pairs  semicolon/colon  paragraphs')
T={}
for f in sorted(glob.glob('edit/in/*.txt')):
    n=os.path.basename(f); s=open(f).read()
    for v in ('in','A','D'):
        p=f'edit/{v}/{n}'
        if not os.path.exists(p): continue
        t=open(p).read(); k,a=kept(s,t); c=[t.count('?'),len(small.findall(t)),len(feats.R['ing_tail'].findall(t)),len(feats.R['pairs_and'].findall(t)),len(feats.R['colon_semi'].findall(t)),len([x for x in re.split(r'\n\s*\n',t.strip()) if x.strip()])]
        print(n[:2],v,len(tok(t)),f"{100*k:.0f}",f"{100*a:.0f}",*c,sep='\t'); z=T.setdefault(v,[0]*9); 
        for i,x in enumerate([len(tok(t)),k,a]+c): z[i]+=x
for v,z in T.items(): print('SUM',v,z[0],f"kept {100*z[1]/6:.1f}%",f"added {100*z[2]/6:.1f}%",*z[3:],sep='\t')
