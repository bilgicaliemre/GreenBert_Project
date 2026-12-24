import json,random,csv,re,glob,os,sys
csv.field_size_limit(10**8)
os.chdir('r3'); IDS=[f's{i}' for i in range(31,45)]
GEN={'s31': '45-second TikTok script for a thrift page: finding and fixing old jeans to resell', 's32': '120-word Facebook post to sell tickets for a youth theatre show', 's33': '400-word blog post announcing a budgeting spreadsheet for students', 's34': '450-word personal statement for computer science', 's35': '350-word college essay: a belief you changed your mind about', 's36': '400-word opinion piece on bringing back the printed school newspaper', 's37': '2-minute speech by a candidate for student council president', 's38': '250-word letter to a bus company that is cutting a route', 's39': '350-word town newsletter article about a running group, by its founder', 's40': '90-second YouTube script on growing chillies on a balcony', 's41': '250-word cover letter for a summer job at an animal shelter', 's42': '300-word review of the novel Holes for a class blog', 's43': '150-word LinkedIn post about finishing a first internship', 's44': '400-word motivation letter for an exchange year in Japan'}
def norm(t):
    t=t.replace('\u2019',"'").replace('\u2018',"'").replace('\u201c','"').replace('\u201d','"').replace('\u2014',' - ').replace('\u2013','-').replace('\r','')
    t=re.sub(r'\[(your name|name|principal\'s name)[^\]]*\]','',t,flags=re.I); t=re.sub(r'\[([^\]]*)\]',r'\1',t)
    return re.sub(r'\n{3,}','\n\n',t).strip()
T={v:{i:norm(open(f'out/{v}/{i}.txt').read()) for i in IDS if os.path.exists(f'out/{v}/{i}.txt')} for v in 'AN'}
R=random.Random(5507); K={'pairs':{},'pile':{}}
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
