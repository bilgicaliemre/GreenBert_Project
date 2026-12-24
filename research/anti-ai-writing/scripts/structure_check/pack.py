import sys,glob,random,json,os,re
sys.path.insert(0,'.'); exec(open('m2.py').read())
T='test/'; ids=['t1_ps','t2_ps','t3_ps','t4_letter','t5_argue','t6_explain','t7_explain']
norm=lambda t:re.sub(r'\n{3,}','\n\n',re.sub(r'[ \t]+',' ',t.replace('’',"'").replace('‘',"'").replace('“','"').replace('”','"').replace('—',' - ').replace('–','-'))).strip()
rd=lambda a,i:norm(open(f'{T}out/{a}/{i}.txt').read())
brief={'t1_ps':'personal statement from notes_1','t2_ps':'personal statement from notes_2','t3_ps':'personal statement from notes_3','t4_letter':'letter to the principal: should community service be required?','t5_argue':'should schools offer classes from home?','t6_explain':'science club blog: how does GPS know where you are?','t7_explain':'science club blog: why does bread rise?'}
random.seed(20261224); key={'pairs':{},'pile':{}}
o={i:random.random()<.5 for i in ids}
for j in (1,2):
    out=[]
    for i in ids:
        first='A' if (o[i]^(j==2)) else 'C'; second='C' if first=='A' else 'A'
        key['pairs'][f'{j}:{i}']={'X':first,'Y':second}
        out.append(f"######## {i} ({brief[i]})\n\n=== TEXT X ===\n\n{rd(first,i)}\n\n=== TEXT Y ===\n\n{rd(second,i)}\n")
    d=f'{T}judge{j}'; os.makedirs(d,exist_ok=True); open(f'{d}/pairs.md','w').write('\n\n'.join(out))
    for n in (1,2,3): open(f'{d}/notes_{n}.md','w').write(open(f'{T}briefs/notes_{n}.md').read())
pile=[(a,i,rd(a,i)) for a in 'PAC' for i in ids]
hs=[t for t in G['adm'] if 480<len(t.split())<680]; pile+=[('H',f'adm{k}',norm(t)) for k,t in enumerate(random.sample(hs,4))]
st6=[x['full_text'] for x in hi if x['holistic_essay_score']=='6' and 380<len(x['full_text'].split())<620 and 'Generic_' not in x['full_text']]
pile+=[('H',f'stud{k}',norm(t)) for k,t in enumerate(random.sample(st6,3))]
random.shuffle(pile); d=f'{T}judge3'; os.makedirs(d,exist_ok=True)
half=[pile[:14],pile[14:]]
for h,p in enumerate(half,1):
    s=[]
    for k,(a,i,t) in enumerate(p): n=f'{h}{k+1:02d}'; key['pile'][n]=[a,i]; s.append(f'=== TEXT {n} ===\n\n{t}\n')
    open(f'{d}/pile{h}.md','w').write('\n\n'.join(s))
json.dump(key,open('KEY_do_not_give_to_judges.json','w'),indent=1); print('packed',len(pile),'human',sum(a=='H' for a,_,_ in pile))
