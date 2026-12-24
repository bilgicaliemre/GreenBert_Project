import json,os,statistics as st
K=json.load(open('KEY_do_not_give_to_judges.json')); tot={'A':0,'C':0}; m={'A':0,'C':0}; uns={'A':[],'C':[]}; stg={'A':[],'C':[]}
for j in (1,2):
    p=f'test/judge{j}/result.json'
    if not os.path.exists(p): print('no',p); continue
    for r in json.load(open(p)):
        k=K['pairs'][f"{j}:{r['task']}"]; w=k[r['prefer']]; tot[w]+=1; m[w]+=r['margin']
        for s in 'XY': uns[k[s]]+= [(j,r['task'],q) for q in r[f'unsupported_{s}']]; stg[k[s]]+= [(j,r['task'],q) for q in r[f'staged_{s}']]
        print(j,r['task'],'prefers',w,'margin',r['margin'],'|',r['why'].replace('X',f"[{k['X']}]").replace('Y',f"[{k['Y']}]")[:330])
print('\nWINS',tot,'margin sum',m); 
for a in 'AC': print(f'\n{a} unsupported {len(uns[a])}:',*uns[a],sep='\n  '); print(f'{a} staged {len(stg[a])}:',*stg[a],sep='\n  ')
p='test/judge3/result.json'
if os.path.exists(p):
    g={}
    for r in json.load(open(p)): a,i=K['pile'][str(r['id'])]; g.setdefault(a,[]).append((r['p_human'],r['quality'],i,r['evidence']))
    print('\nPILE'); h=[x[0] for x in g['H']]
    for a in 'HPAC':
        v=g[a]; auc=st.mean([(x>y[0])+.5*(x==y[0]) for x in h for y in v]) if a!='H' else None
        print(a,'n',len(v),'mean p_human',round(st.mean(x[0] for x in v),1),'quality',round(st.mean(x[1] for x in v),2),'judged human',sum(x[0]>=50 for x in v),'AUC vs human',auc and round(auc,2)); 
        for x in v: print('    ',x[2],x[0],x[1],x[3][:170])
