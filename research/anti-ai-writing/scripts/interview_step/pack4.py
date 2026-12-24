import json,random,csv,re,glob,os,sys
csv.field_size_limit(10**8)
os.chdir('r4'); IDS=[f's{i}' for i in range(11,25)]
GEN={'s11': '30-second TikTok script for a study channel about how the creator stopped cramming', 's12': 'Instagram caption for a dog walking business looking for clients nearby', 's13': 'blog post promoting a student-run secondhand bookshop website', 's14': 'LinkedIn post about a hackathon last weekend', 's15': '"about us" text for a candle shop on Etsy', 's16': '200-word university application answer: why do you want to study economics?', 's17': '500-word personal statement for nursing', 's18': '300-word essay for a summer program: a time you led a group', 's19': 'letter to the editor against a parking lot on the football field', 's20': "1 to 2 minute toast for a brother's 18th birthday", 's21': '200-word cover letter for a part-time job at a bakery', 's22': 'review of a burger place for a school food blog', 's23': 'school paper article about repeating a year', 's24': '1-minute YouTube video intro for a cheap headphones reviewer'}
def norm(t):
    t=t.replace('\u2019',"'").replace('\u2018',"'").replace('\u201c','"').replace('\u201d','"').replace('\u2014',' - ').replace('\u2013','-').replace('\r','')
    t=re.sub(r'\[(your name|name|principal\'s name)[^\]]*\]','',t,flags=re.I); t=re.sub(r'\[([^\]]*)\]',r'\1',t)
    return re.sub(r'\n{3,}','\n\n',t).strip()
T={v:{i:norm(open(f'out/{v}/{i}.txt').read()) for i in IDS if os.path.exists(f'out/{v}/{i}.txt')} for v in 'AN'}
R=random.Random(6143); K={'pairs':{},'pile':{}}
first={i:R.random()<.5 for i in IDS}
for j in (1,2,3,4):
    o=[]
    for i in R.sample(IDS,len(IDS)):
        x='A' if first[i]^(j%2==0) else 'N'; y='N' if x=='A' else 'A'; K['pairs'][f'{j}:{i}']={'X':x,'Y':y}
        o.append(f"######## TASK {i}: {GEN[i]}\n\n=== X ===\n{T[x][i]}\n\n=== Y ===\n{T[y][i]}\n")
    os.makedirs(f'judge/pair{j}',exist_ok=True); open(f'judge/pair{j}/pairs.md','w').write('\n'.join(o))
# pile: 10 real texts from before ChatGPT + A + N + P
hum=[(os.path.basename(f)[:-4],open(f).read()) for f in sorted(glob.glob('../human/*.txt'))]
al=[('H',i,t) for i,t in hum]+[(v,i,t) for v in 'AN' for i,t in T[v].items()]
for j in (1,2):
    R.shuffle(al); os.makedirs(f'judge/pile{j}',exist_ok=True); h=(len(al)+1)//2
    for p in (0,1):
        o=[]
        for n,(v,i,t) in enumerate(al[p*h:(p+1)*h],1+p*h): K['pile'][f'{j}:{n}']=[v,i]; o.append(f'=== TEXT {n} ===\n{t}\n')
        open(f'judge/pile{j}/pile{p+1}.md','w').write('\n'.join(o))
json.dump(K,open('KEY.json','w'),indent=1); print({v:len(T[v]) for v in T},len(al))
for v in 'AN': print(v,[len(T[v][i].split()) for i in IDS if i in T[v]])
