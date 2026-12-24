import json,sys,statistics as st,re
o=json.load(open(sys.argv[1])); r=o.get('result',o); r=json.loads(r) if isinstance(r,str) else r
K=json.load(open(sys.argv[2] if len(sys.argv)>2 else 'KEY.json')); KF=json.load(open(sys.argv[3] if len(sys.argv)>3 else 'KEY_facts.json'))
W={'A':0,'N':0};H={'A':0,'N':0};S={'A':[],'N':[]};by={}
for j,p in enumerate(r['pairs'],1):
    for x in p['tasks']:
        i=re.search(r's\d+',x['task']).group(); k=K['pairs'][f'{j}:{i}']; a,b=k[x['prefer']],k[x['human']]; W[a]+=1;H[b]+=1; by.setdefault(i,[]).append((a+str(x['margin']),b+str(x['human_margin'])))
        for s in 'XY': S[k[s]]+=[(j,i,q) for q in x[f'staged_{s}']]
        print(j,i,'better',a,x['margin'],'human',b,x['human_margin'],'|',x['why'].replace('X',f"[{k['X']}]").replace('Y',f"[{k['Y']}]")[:300])
print('\nBETTER',W,'HUMAN',H); [print(i,by[i]) for i in sorted(by,key=lambda s:int(s[1:]))]
for v in 'AN': print(f'\nSTAGED {v} {len(S[v])}',*S[v],sep='\n  ')
g={}
for j,p in enumerate(r['pile'],1):
    for x in p['texts']: v,i=K['pile'][f"{j}:{x['id']}"]; g.setdefault(v,{}).setdefault(i,[]).append((x['p_human'],x['quality'],x['evidence']))
print('\nPILE (two judges)')
for v in [q for q in 'HPAN' if q in g]:
    a=[y for z in g[v].values() for y in z]; m=[st.mean(y[0] for y in z) for z in g[v].values()]
    print(v,'n',len(m),'p_human',round(st.mean(m),1),'quality',round(st.mean(y[1] for y in a),2),'judged human',sum(y[0]>=50 for y in a),'of',len(a), 'per judge',[round(st.mean(z[q][0] for z in g[v].values()),1) for q in (0,1)])
for v in 'HAN':
    for i,z in sorted(g[v].items()): print('  ',v,i,[(y[0],y[1]) for y in z],'' if v=='H' else z[0][2][:150])
F={'A':[],'N':[]};E={'A':[],'N':[]}
for f in r['facts']:
    for x in f['texts']:
        v=KF[re.search(r's\d+',x['task']).group()+':text'+re.search(r'\d+$',x['label']).group()]; F[v]+=[(x['task'],q) for q in x['unsupported']]; E[v]+=[(x['task'],q) for q in x['errors']]
for v in 'AN': print(f'\nUNSUPPORTED {v} {len(F[v])}',*F[v],sep='\n  '); print('ERRORS',v,E[v])
