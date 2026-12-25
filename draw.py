"""Large phone diagrams. Each is 360 units wide, about one unit per phone pixel, so text is 15 or more."""
import html, math
BIG = {}
def fig(name, h, label):
    def d(f): BIG[name] = f'<svg viewBox="0 0 360 {h}" role="img" aria-label="{html.escape(label)}">{f()}</svg>'; return f
    return d
# drawing helpers; every drawing is 360 units wide, about one unit per phone pixel
def T(x,y,s,z=16,a='middle',c='ink',w=600): return f'<text x="{x}" y="{y}" font-size="{z}" text-anchor="{a}" font-weight="{w}" style="fill:var(--{c})">{s}</text>'
def R(x,y,w,h,c='vs',r=8,s=None,sw=2,x2=''): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{"none" if c is None else f"var(--{c})"}"'+(f' stroke="var(--{s})" stroke-width="{sw}"' if s else '')+f' {x2}/>'
def C(x,y,r,c='v',s=None,sw=2): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{"none" if c is None else f"var(--{c})"}"'+(f' stroke="var(--{s})" stroke-width="{sw}"' if s else '')+'/>'
def E(x,y,rx,ry,c='v',s=None,sw=2): return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{"none" if c is None else f"var(--{c})"}"'+(f' stroke="var(--{s})" stroke-width="{sw}"' if s else '')+'/>'
def P(d,s='ink',sw=3,f=None,x=''): return f'<path d="{d}" fill="{"none" if f is None else f"var(--{f})"}" stroke="{"none" if s is None else f"var(--{s})"}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" {x}/>'
DASH='stroke-dasharray="6 6"'
def A(x1,y1,x2,y2,c='ink',sw=3,x=''):
    a=math.atan2(y2-y1,x2-x1); L=11
    p=' '.join(f'{x2-L*math.cos(a+k):.1f},{y2-L*math.sin(a+k):.1f}' for k in(-.5,.5))
    ex,ey=x2-8*math.cos(a),y2-8*math.sin(a)
    return P(f'M{x1} {y1}L{ex:.1f} {ey:.1f}',c,sw,x=x)+f'<polygon points="{x2},{y2} {p}" fill="var(--{c})"/>'
def ML(x,y,lines,z=16,a='middle',c='ink',w=600,lh=1.2): return ''.join(T(x,round(y+i*z*lh,1),s,z,a,c,w) for i,s in enumerate(lines))
def chart(h,xr,yr,series,xt,yt,xl,yl,extra=''):
    """series: (points, colour, dash, label, label x, label y, anchor)"""
    L,Rr,Tp,B=46,350,34,h-52
    X=lambda v:round(L+(v-xr[0])/(xr[1]-xr[0])*(Rr-L),1); Y=lambda v:round(B-(v-yr[0])/(yr[1]-yr[0])*(B-Tp),1)
    o=''.join(P(f'M{L} {Y(v)}H{Rr}','line',1)+T(L-6,Y(v)+5,f'{v:g}'.replace('-','−'),14,'end','ink',500) for v in yt)
    o+=''.join(T(X(v),B+20,f'{v:g}',14,'middle','ink',500) for v in xt)
    o+=P(f'M{L} {Tp}V{B}H{Rr}','ink',2)+T((L+Rr)/2,h-8,xl,15)+T(4,18,yl,15,'start')
    for pts,c,dash,lab,lx,ly,an in series:
        o+=P('M'+'L'.join(f'{X(a)} {Y(b)}' for a,b in pts),c,4,x=DASH if dash else '')
        if lab: o+=T(X(lx),Y(ly),lab,16,an,c,700)
    return o+(extra(X,Y) if extra else '')
BC={'A':('ts','t'),'T':('ps','p'),'U':('ps','p'),'C':('bs','b'),'G':('ys','y')}
def base(x,y,b,w=22,h=28): f,s=BC[b]; return R(x,y,w,h,f,4,s,1.5)+T(x+w/2,y+h/2+6,b,17,c=s,w=800)
def seq(x,y,s,w=22,gap=8,h=28):
    o='';k=0
    for g in s.split():
        for b in g: o+=base(x+k,y,b,w-2,h);k+=w
        k+=gap
    return o
def helix(x0,x1,y,amp,per,c1='v',c2='p',sw=5):
    pts=lambda ph:'M'+'L'.join(f'{x:.1f} {y+amp*math.sin((x-x0)/per*2*math.pi+ph):.1f}' for x in range(int(x0),int(x1)+1,3))
    r=''.join(P(f'M{x} {y+amp*math.sin((x-x0)/per*2*math.pi):.1f}V{y-amp*math.sin((x-x0)/per*2*math.pi):.1f}','line',2) for x in range(int(x0)+6,int(x1),9))
    return r+P(pts(0),c1,sw)+P(pts(math.pi),c2,sw)
@fig('d-over',430,'DNA in the nucleus is copied into mRNA, which leaves through a nuclear pore and is read by a ribosome in the cytoplasm to make a protein')
def _():
    o=R(4,4,352,422,'ps',26,'p',3)+R(24,40,312,190,'vs',22,'v',4)+T(40,64,'Nucleus',17,'start','v',800)+T(24,30,'Cell',17,'start','p',800)
    o+=helix(60,300,96,16,60)+T(180,134,'DNA (stays in the nucleus)',16)
    o+=A(180,142,180,176,'ink')+T(192,165,'Transcription',17,'start',w=800)
    o+=P('M90 194q15 -14 30 0t30 0t30 0t30 0t30 0t30 0','t',6)+T(180,220,'mRNA',17,c='t',w=800)
    o+=R(166,224,28,14,'ps',0)+A(180,226,180,268,'t',4)+T(196,262,'by a nuclear pore',16,'start')
    o+=E(180,312,46,24,'ys','y',3)+E(180,334,38,15,'ys','y',3)+P('M60 326H300','t',6)+T(180,312,'Ribosome',16,c='y',w=800)
    o+=A(180,352,180,382)+T(192,373,'Translation',17,'start',w=800)
    for i in range(7): o+=C(96+i*28,402,12,'p')
    return o+T(290,408,'Protein',17,'start',w=800)
@fig('d-dna',400,'Two DNA strands running in opposite directions, joined by base pairs: A with T by two hydrogen bonds, C with G by three')
def _():
    o=T(80,20,"5' end",16,w=800)+T(280,20,"3' end",16,w=800)+R(66,30,14,330,'v',4)+R(280,30,14,330,'v',4)
    for i,(a,b) in enumerate(['AT','CG','GC','TA','CG']):
        y=52+i*62
        o+=C(73,y+2,10,'v')+C(287,y+2,10,'v')+R(88,y,62,34,BC[a][0],6,BC[a][1])+T(119,y+24,a,20,c=BC[a][1],w=800)+R(210,y,62,34,BC[b][0],6,BC[b][1])+T(241,y+24,b,20,c=BC[b][1],w=800)
        n=2 if a in'AT' else 3
        for j in range(n): o+=P(f'M154 {y+17+(j-(n-1)/2)*9}H206','ink',2.5,x='stroke-dasharray="4 7"')
    o+=T(80,384,"3' end",16,w=800)+T(280,384,"5' end",16,w=800)+A(34,60,34,330,'v')+A(326,330,326,60,'v')
    return o
@fig('d-nuc',170,'A nucleotide: a phosphate group joined to a sugar joined to a base')
def _():
    return P('M91 80H150M214 84H262','ink',4)+C(48,80,43,'ys','y',3)+T(48,86,'Phosphate',15,w=700)+'<polygon points="182,40 224,72 208,120 156,120 140,72" fill="var(--vs)" stroke="var(--v)" stroke-width="3"/>'+T(182,90,'Sugar',17,w=800)+R(258,56,96,52,'ts',8,'t',3)+T(306,88,'Base',18,w=800)+T(182,154,'One nucleotide',17,w=800)
@fig('d-locus',300,'Two chromosomes of a pair, with the same gene at the same place but two different alleles')
def _():
    o=''
    for x,c,n in[(90,'v','from the mother'),(230,'t','from the father')]:
        o+=R(x,30,34,220,c+'s',17,c,3)+R(x-3,112,40,8,c,4)+T(x+17,276,n,15)
    o+=R(90,160,34,30,'v',2)+R(230,160,34,30,'t',2)+T(107,182,'A',20,c='on',w=800)+T(247,182,'a',20,c='on',w=800)
    o+=P('M132 175H222','ink',2,x=DASH)+T(177,162,'same locus',16,w=800)+T(56,182,'allele',16)+T(300,182,'allele',16)+T(177,18,'A pair of chromosomes',17,w=800)
    return o
@fig('d-codon',220,'mRNA read three bases at a time: AUG gives Met, GCC gives Ala, UUA gives Leu, UAA is stop')
def _():
    o=T(6,26,"mRNA 5'",16,'start',w=800)+T(354,26,"3'",16,'end',w=800)+seq(6,40,'AUG GCC UUA UAA',27,8,42)
    for i,(a,c) in enumerate([('Met','v'),('Ala','v'),('Leu','v'),('Stop','p')]):
        x=46+i*89; o+=P(f'M{x-38} 90v8h76v-8','ink',2)+A(x,100,x,132)
        o+=(C(x,162,28,'vs','v',3) if c=='v' else R(x-32,142,64,40,'ps',8,'p',3))+T(x,168,a,18,c=c,w=800)
    return o+P('M75 162H107M164 162H196','v',4)+T(180,212,'One codon, one amino acid',17)
@fig('d-tx',330,'RNA polymerase opens the DNA and builds pre-mRNA 5 prime to 3 prime against the transcribed strand')
def _():
    o=E(185,140,112,86,'vs','v',2)+T(185,84,'RNA polymerase',16,c='v',w=800)
    o+=P('M8 124H64Q90 124 104 100H262Q276 124 302 124H352','t',7)+P('M8 146H64Q90 146 104 172H262Q276 146 302 146H352','p',7)
    for i in range(6): o+=P(f'M{124+i*24} 178v18','line',4)
    o+=P('M30 262Q90 240 112 202H250','y',7)
    o+=T(6,108,"5'",16,'start',w=800)+T(354,108,"3'",16,'end',w=800)+T(6,174,"3'",16,'start',w=800)+T(354,174,"5'",16,'end',w=800)
    o+=T(22,290,"pre-mRNA 5' end",16,'start','y',800)+T(256,208,"3'",16,'start','y',800)
    o+=A(214,240,330,240)+T(206,264,'enzyme moves',15,'start')+T(8,22,'Non-transcribed (coding) strand',16,'start','t',800)+A(60,30,40,116,'t',2)+T(354,318,'Transcribed (template) strand',16,'end','p',800)+A(338,300,322,154,'p',2)
    return o
@fig('d-strands',220,'Non-transcribed DNA ATG GCC TTA, transcribed DNA TAC CGG AAT, mRNA AUG GCC UUA')
def _():
    o=''
    for i,(n,a,s,b,c) in enumerate([('Non-transcribed strand (DNA)',"5'",'ATG GCC TTA',"3'",'t'),('Transcribed strand (DNA)',"3'",'TAC CGG AAT',"5'",'p'),('mRNA',"5'",'AUG GCC UUA',"3'",'y')]):
        y=20+i*72; o+=T(36,y,n,16,'start',c,800)+T(6,y+32,a,17,'start',w=800)+seq(36,y+9,s,30,8,34)+T(334,y+32,b,17,'start',w=800)
    return o
@fig('d-splice',330,'Pre-mRNA with four exons and three introns; all four exons joined gives protein 1; exons 1, 2 and 4 joined gives protein 2')
def _():
    def ex(x,y,n,w=50): return R(x,y,w,38,'v',4)+T(x+w/2,y+26,n,18,c='on',w=800)
    o=T(4,20,'Pre-mRNA',17,'start',w=800); x=4
    for i in range(4):
        o+=ex(x,32,f'E{i+1}'); x+=50
        if i<3: o+=R(x,44,50,14,'line',0); x+=50
    o+=T(79,92,'intron',15)+T(179,92,'intron',15)+T(279,92,'intron',15)
    o+=A(110,104,90,144)+A(250,104,270,144)+T(180,130,'splicing',17,w=800)
    o+=ML(90,166,['mRNA 1','all exons'],16)+ML(270,166,['mRNA 2','E3 left out'],16)
    for i in range(4): o+=ex(6+i*42,196,f'E{i+1}',40)
    for i,n in enumerate(['E1','E2','E4']): o+=ex(208+i*42,196,n,40)
    o+=A(90,240,90,274)+A(270,240,270,274)+R(30,280,120,42,'ts',10,'t',3)+T(90,307,'Protein 1',18,c='t',w=800)+R(210,280,120,42,'ps',10,'p',3)+T(270,307,'Protein 2',18,c='p',w=800)
    return o
@fig('d-tl',400,'A ribosome on mRNA. One tRNA in the P site holds the growing chain, a second tRNA brings the next amino acid into the A site')
def _():
    o=E(190,172,150,122,'ys','y',3)+E(190,322,130,34,'ys','y',3)
    def trna(x,ac,cd,c='t'):
        return P(f'M{x} 168V214','t',12)+R(x-36,212,72,36,'ts',6,'t',2.5)+T(x,237,ac,18,c='t',w=800)
    o+=trna(146,'CGG','')+trna(234,'AAU','')
    o+=P('M58 66L102 96L146 150','v',4)+C(58,66,24,'v')+T(58,72,'Met',15,c='on',w=800)+C(104,104,24,'v')+T(104,110,'Ala',15,c='on',w=800)
    o+=C(234,150,24,'p')+T(234,156,'Leu',15,c='on',w=800)+P('M132 104Q190 92 214 134','p',3,x=DASH)+ML(196,76,['peptide bond','forms here'],15,'middle','p')
    o+=P('M6 292H354','ink',3)
    for i,cd in enumerate(['AUG','GCC','UUA','GGC']):
        for j,b in enumerate(cd): o+=base(18+i*88+j*26,254,b,25,32)
    o+=T(4,250,"5'",15,'start',w=800)+T(356,250,"3'",15,'end',w=800)
    o+=T(162,190,'P site',15,'start')+T(250,190,'A site',15,'start')
    o+=T(190,328,'Ribosome',17,c='y',w=800)+A(110,390,250,390)+T(180,376,'The ribosome moves one codon at a time',16,w=700)
    return o
@fig('d-export',470,'Path of an exported protein: ribosomes on the RER, transport vesicle, Golgi, secretory vesicle, exocytosis at the cell membrane')
def _():
    o=''
    for i in range(3):
        o+=P(f'M20 {36+i*26}H150a10 10 0 0 1 0 14H20','v',4,'vs')
        for x in range(30,150,20): o+=C(x,33+i*26,4,'p')
    o+=T(174,46,'1  RER',18,'start',w=800)+ML(174,68,['Ribosomes make the','protein. It folds inside.'],16,'start',w=500)
    o+=A(84,118,84,136)+C(84,156,17,'vs','v',4)+C(80,154,4,'p')+C(90,160,4,'p')+T(174,152,'2  Transport vesicle',18,'start',w=800)+T(174,174,'moves to the Golgi',16,'start',w=500)
    o+=A(84,178,84,198)
    for i in range(4): o+=P(f'M{30+i*4} {212+i*17}Q84 {230+i*17} {140-i*4} {212+i*17}','t',9)
    o+=T(174,230,'3  Golgi apparatus',18,'start',w=800)+ML(174,252,['Changes the protein,','sorts it and packs it.'],16,'start',w=500)
    o+=A(84,284,84,302)+C(84,324,18,'ts','t',4)+C(79,322,4,'p')+C(89,328,4,'p')+T(174,318,'4  Secretory vesicle',18,'start',w=800)+T(174,340,'moves to the membrane',16,'start',w=500)
    o+=A(84,346,84,366)+P('M6 392H58Q62 366 84 372Q106 366 110 392H162','ink',6)
    for x,y in[(74,408),(92,414),(84,430),(70,434)]: o+=C(x,y,5,'p')
    return o+T(174,390,'5  Exocytosis',18,'start',w=800)+ML(174,412,['The vesicle fuses with','the cell membrane and','releases the protein.'],16,'start',w=500)
@fig('d-pulse',320,'Percent of radioactivity against time: highest in the RER at 0 min, in the Golgi at 10 to 20 min, in secretory vesicles after 40 min')
def _():
    t=[0,5,10,20,40,60,90]
    return chart(320,(0,90),(0,100),[(list(zip(t,[85,60,35,15,8,5,4])),'v',0,'RER',4,86,'start'),(list(zip(t,[10,30,45,45,25,12,8])),'p',0,'Golgi',22,18,'start'),(list(zip(t,[5,10,20,40,67,83,88])),'t',0,'Secretory vesicles',88,93,'end')],[0,20,40,60,80],[0,25,50,75,100],'Time after the pulse (min)','% of radioactivity')
def mut(rows):
    o='';y=0
    for n,s,am,hl in rows:
        o+=T(4,y+20,n,17,'start',w=800); x=4
        for i,g in enumerate(s.split()):
            for j,b in enumerate(g):
                o+=base(x,y+30,b,21,30)
                if (i,j) in hl: o+=R(x-1,y+28,23,34,None,5,'ink',3.5)
                x+=22
            x+=5
        x=4
        for i,a in enumerate(am.split()):
            stop=a=='Stop'; o+=T(x+33,y+82,a,17,c='p' if stop or a[0]=='*' else 'ink',w=800); x+=71
        y+=104
    return o
@fig('d-sub',412,'Original mRNA AUG GCC UUA GGC UAA compared with silent, missense and nonsense substitutions')
def _(): return mut([('Original','AUG GCC UUA GGC UAA','Met Ala Leu Gly Stop',()),('Silent','AUG GCU UUA GGC UAA','Met Ala Leu Gly Stop',{(1,2)}),('Missense','AUG GCC UUA GAC UAA','Met Ala Leu Asp Stop',{(3,1)}),('Nonsense','AUG GCC UGA GGC UAA','Met Ala Stop',{(2,1)})])
@fig('d-frame',204,'Inserting one U shifts every codon after it')
def _(): return mut([('Original','AUG GCC UUA GGC AAA','Met Ala Leu Gly Lys',()),('One U inserted','AUG GCC UUU AGG CAA','Met Ala Phe Arg Gln',{(2,2)})])
@fig('d-sickle',210,'A normal round red blood cell and a sickle-shaped red blood cell')
def _():
    return C(90,80,56,'ps','p',4)+C(90,80,26,'bg','p',1)+ML(90,164,['Normal haemoglobin','Glu at position 6'],16)+P('M214 122Q208 30 318 26Q262 62 262 88Q262 118 214 122Z','p',4,'ps')+ML(270,164,['Haemoglobin S','Val at position 6'],16)
@fig('d-tf',300,'With the transcription factor bound to the promoter, RNA polymerase binds and mRNA is made. With methyl groups on the promoter, nothing binds and no mRNA is made')
def _():
    def dna(y): return P(f'M4 {y}H356','v',7)+R(40,y-12,92,24,'ys',4,'y',2.5)+T(86,y+6,'promoter',15,c='y',w=800)+R(170,y-12,170,24,'vs',4,'v',2.5)+T(255,y+6,'gene',16,c='v',w=800)
    o=T(4,20,'Gene on',18,'start','t',800)+dna(98)+E(62,64,30,19,'t')+T(62,70,'TF',16,c='on',w=800)+E(136,56,50,28,'p')+ML(136,53,['RNA','polymerase'],14,c='on',w=700)
    o+=A(192,56,240,56)+P('M250 56q12 -12 24 0t24 0t24 0t24 0','t',5)+T(298,38,'mRNA',16,c='t',w=800)
    o+=T(4,170,'Gene off',18,'start','p',800)+dna(248)
    for x in(52,74,96,118): o+=P(f'M{x} 236V214','ink',3)+C(x,208,11,'ink')+T(x,213,'M',14,c='bg',w=800)
    return o+T(150,200,'methyl groups:',16,'start')+T(150,220,'no binding',16,'start')+T(4,290,'No transcription, so no mRNA and no protein',16,'start',w=700)
@fig('d-lac',330,'lac operon. Without lactose the repressor sits on the operator and blocks RNA polymerase. With lactose the repressor leaves and the genes are transcribed')
def _():
    def dna(y): return P(f'M4 {y}H356','v',6)+R(10,y-13,84,26,'ys',3,'y',2)+T(52,y+6,'promoter',15,c='y',w=800)+R(98,y-13,80,26,'ps',3,'p',2)+T(138,y+6,'operator',15,c='p',w=800)+R(184,y-13,170,26,'vs',3,'v',2)+T(269,y+6,'lactose genes',16,c='v',w=800)
    o=T(4,20,'No lactose: off',18,'start','p',800)+dna(110)+R(100,54,76,42,'p',8)+T(138,81,'repressor',15,c='on',w=800)+E(50,70,49,27,'t')+ML(50,67,['RNA','polymerase'],14,c='on',w=700)+T(190,80,'blocked',17,'start',w=800)
    o+=T(4,180,'Lactose present: on',18,'start','t',800)+dna(290)
    o+=R(222,196,80,42,'p',8)+T(262,223,'repressor',15,c='on',w=800)+C(312,212,13,'y')+T(312,190,'lactose',15,c='y',w=800)+E(66,248,50,28,'t')+ML(66,245,['RNA','polymerase'],14,c='on',w=700)+A(118,250,196,250)+T(202,260,'transcription',17,'start',w=800)
    return o
