import os,random,json
R=random.Random(80); os.chdir('r4'); IDS=[f's{i}' for i in range(11,25)]; os.makedirs('judge/facts',exist_ok=True); K={}
for g,(a,b) in enumerate([(0,5),(5,10),(10,14)],1):
    o=[]
    for i in IDS[a:b]:
        o.append(f"######## TASK {i}\n--- FACT SHEET (includes the request)\n{open(f'sheets/{i}.txt').read()}\n")
        L=['A','N']; R.shuffle(L)
        for n,v in enumerate(L,1):
            K[f'{i}:text{n}']=v; o.append(f"--- CHAT BEFORE text{n}\n{open(f'ans/{v}/{i}.md').read().rsplit('[assistant]',1)[0]}\n--- text{n}\n{open(f'out/{v}/{i}.txt').read()}\n")
    open(f'judge/facts/f{g}.md','w').write('\n'.join(o))
json.dump(K,open('KEY_facts.json','w'))
