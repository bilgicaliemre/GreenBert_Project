import json,random,csv,re,glob,os,sys
csv.field_size_limit(10**8)
IDS=[f's{i}' for i in range(1,11)]
GEN={'s1':'letter to a principal about phones','s2':'opinion piece for the school paper on later start times','s3':'400-word statement for a local scholarship on a challenge','s4':'blog post for a school garden club about its first year','s5':'2 to 3 minute speech for a retiring coach, by the team captain','s6':'article for a school science magazine on why ice is slippery','s7':'review of the school play for the student newsletter','s8':'statement to a town council about Sunday library hours','s9':'30 to 40 second TikTok script for a small business selling handmade crochet bucket hats','s10':'blog post promoting a study planner app made by three friends'}
def norm(t):
    t=t.replace('\u2019',"'").replace('\u2018',"'").replace('\u201c','"').replace('\u201d','"').replace('\u2014',' - ').replace('\u2013','-').replace('\r','')
    t=re.sub(r'\[(your name|name|principal\'s name)[^\]]*\]','',t,flags=re.I); t=re.sub(r'\[([^\]]*)\]',r'\1',t)
    return re.sub(r'\n{3,}','\n\n',t).strip()
T={v:{i:norm(open(f'out/{v}/{i}.txt').read()) for i in IDS if os.path.exists(f'out/{v}/{i}.txt')} for v in 'ANP'}
R=random.Random(4711); K={'pairs':{},'pile':{}}
first={i:R.random()<.5 for i in IDS}
for j in (1,2):
    o=[]
    for i in R.sample(IDS,len(IDS)):
        x='A' if first[i]^(j==2) else 'N'; y='N' if x=='A' else 'A'; K['pairs'][f'{j}:{i}']={'X':x,'Y':y}
        o.append(f"######## TASK {i}: {GEN[i]}\n\n=== X ===\n{T[x][i]}\n\n=== Y ===\n{T[y][i]}\n")
    os.makedirs(f'judge/pair{j}',exist_ok=True); open(f'judge/pair{j}/pairs.md','w').write('\n'.join(o))
# pile: 10 real texts from before ChatGPT + A + N + P
hum=[(os.path.basename(f)[:-4],open(f).read()) for f in sorted(glob.glob('human/*.txt'))]
al=[('H',i,t) for i,t in hum]+[(v,i,t) for v in 'ANP' for i,t in T[v].items()]
for j in (1,2):
    R.shuffle(al); os.makedirs(f'judge/pile{j}',exist_ok=True); h=(len(al)+1)//2
    for p in (0,1):
        o=[]
        for n,(v,i,t) in enumerate(al[p*h:(p+1)*h],1+p*h): K['pile'][f'{j}:{n}']=[v,i]; o.append(f'=== TEXT {n} ===\n{t}\n')
        open(f'judge/pile{j}/pile{p+1}.md','w').write('\n'.join(o))
json.dump(K,open('KEY.json','w'),indent=1); print({v:len(T[v]) for v in T},len(al))
for v in 'PAN': print(v,[len(T[v][i].split()) for i in IDS if i in T[v]])
