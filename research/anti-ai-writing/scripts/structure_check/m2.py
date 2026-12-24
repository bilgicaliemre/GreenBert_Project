import glob,csv,re,html,random
csv.field_size_limit(10**8); S='/tmp/claude-0/s/015098466076/scratchpad/corp/'
r=list(csv.DictReader(open(S+'persuade_val.csv',encoding='utf8')))
ind=[x for x in r if x['task']=='Independent']
hi=[x for x in ind if x['holistic_essay_score'] in '56']; mid=[x for x in ind if x['holistic_essay_score']=='4']
G={'adm':[open(p).read() for p in sorted(glob.glob(S+'adm/*.txt'))],'stud5-6':[x['full_text'] for x in hi],'stud4':[x['full_text'] for x in mid]}
