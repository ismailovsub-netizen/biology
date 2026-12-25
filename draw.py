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
# molecular techniques
def strand(x,y,w,c,d=1):   # one DNA strand with its 3' end marked by an arrow
    return A(x if d>0 else x+w,y,x+w if d>0 else x,y,c,6)
@fig('d-pcr',560,'One PCR cycle: at 95 degrees the strands separate, at 55 degrees primers bind at the 3 prime ends, at 72 degrees Taq polymerase extends the primers, giving two copies')
def _():
    head=lambda y,n,s: T(6,y,n,18,'start','p',800)+T(354,y,s,17,'end')
    pair=lambda y,a='v',b='t': P(f'M40 {y}H320',a,7)+''.join(P(f'M{x} {y+4}V{y+20}','line',3) for x in range(52,320,18))+P(f'M40 {y+24}H320',b,7)
    ends=lambda y,l,r: T(24,y+6,l,16,w=800)+T(338,y+6,r,16,w=800)
    o=T(6,20,'Target DNA',18,'start',w=800)+pair(42)+ends(42,"5'","3'")+ends(66,"3'","5'")
    o+=head(112,'1. 95 °C','strands separate')+P('M40 134H320','v',7)+ends(134,"5'","3'")+P('M40 176H320','t',7)+ends(176,"3'","5'")
    o+=head(224,'2. 55 °C','primers bind')+P('M40 246H320','v',7)+ends(246,"5'","3'")+P('M250 264H320','y',9)+T(238,271,'primer',16,'end','y',800)
    o+=P('M40 326H320','t',7)+ends(326,"3'","5'")+P('M40 308H110','y',9)+T(122,313,'primer',16,'start','y',800)
    o+=head(374,'3. 72 °C','Taq builds new strands')
    o+=P('M40 398H320','v',7)+P('M250 418H320','y',9)+A(248,418,50,418,'t',7)+P('M40 470H110','y',9)+A(112,470,310,470,'v',7)+P('M40 490H320','t',7)+ends(398,"5'","3'")+ends(490,"3'","5'")
    return o+T(180,530,'2 molecules, each with one old',17,w=800)+T(180,551,'and one new strand',17,w=800)
@fig('d-rt',250,'Viral RNA is copied into cDNA by reverse transcriptase, then PCR makes many copies')
def _():
    o=T(6,24,'Viral RNA',18,'start','p',800)+P('M130 18q12 -12 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0','p',6)
    o+=A(160,38,160,78)+T(176,64,'reverse transcriptase',17,'start',w=800)
    o+=T(6,106,'cDNA',18,'start','t',800)+P('M130 94H322M130 108H322','t',6)
    o+=A(160,124,160,164)+T(176,150,'PCR',17,'start',w=800)+T(6,210,'Many copies',18,'start','t',800)
    for i in range(3): o+=P(f'M130 {180+i*24}H322M130 {190+i*24}H322','t',5)
    return o
def gel(name,label,lanes,ladder=(),top=1200,bot=80,h=330,w=None):
    """lanes: (name, sizes in bp); the band position follows the log of the size"""
    Y=lambda b: round(66+(math.log(top)-math.log(b))/(math.log(top)-math.log(bot))*(h-90),1)
    x0=56; step=(360-x0-4)/(len(lanes)); bw=min(step-14,58)
    @fig(name,h,label)
    def _():
        o=R(x0-4,28,360-x0+2,h-34,'fill',10)+T(6,46,'−',22,'start',w=800)+T(6,h-8,'+',22,'start',w=800)
        for i,(n,bs) in enumerate(lanes):
            cx=x0+step*(i+.5); o+=T(round(cx,1),20,n,16,w=800)+R(round(cx-bw/2,1),36,round(bw,1),9,None,2,'ink',1.5)
            o+=''.join(R(round(cx-bw/2,1),Y(b)-4,round(bw,1),8,'ink' if n=='L' else 'p',3) for b in bs)
        return o+''.join(T(48,Y(b)+5,str(b),15,'end') for b in ladder)
gel('gel','Gel with a ladder and three samples. Lane 1: 750 bp. Lane 2: 500 and 250 bp. Lane 3: 300 and 100 bp',[('L',(1000,750,500,250,100)),('1',(750,)),('2',(500,250)),('3',(300,100))],(1000,750,500,250,100))
gel('sickle','Gel of the sickle cell test. Two normal alleles: 300 and 200 bp. Heterozygous: 500, 300 and 200 bp. Two sickle alleles: 500 bp',[('L',(1000,750,500,250,100)),('HᴬHᴬ',(300,200)),('HᴬHˢ',(500,300,200)),('HˢHˢ',(500,))],(1000,750,500,250,100))
gel('paternity','DNA profiles of a mother, a child and two men',[('M',(820,560,410,230,150)),('Child',(820,640,410,330,150,120)),('Man 1',(700,640,300,180,120)),('Man 2',(900,640,480,330,200,120))],(900,640,330,120),1000,100,380)
@fig('hbgel',230,'Haemoglobin gel: HbA moves further than HbS. AA has HbA only, SS has HbS only, a carrier AS has both')
def _():
    o=R(40,28,250,186,'fill',10)+T(8,46,'−',22,'start',w=800)+T(8,210,'+',22,'start',w=800)
    for x,n,b in[(82,'HbAA',(170,)),(165,'HbAS',(120,170)),(248,'HbSS',(120,))]:
        o+=T(x,20,n,16,w=800)+R(x-30,38,60,9,None,2,'ink',1.5)+''.join(R(x-30,y-4,60,9,'p',3) for y in b)
    return o+T(300,126,'HbS',17,'start',w=800)+T(300,176,'HbA',17,'start',w=800)
@fig('ouch',270,'Double diffusion: serum in the centre, antigens A, B and C around it. White lines form towards A and C, not B')
def _():
    o=C(180,135,130,'fill','ink',2)+C(180,135,34,'bg','ink',2)+T(180,141,'serum',16,w=700)
    for x,y,n in[(180,34,'A'),(88,190,'B'),(272,190,'C')]: o+=C(x,y,22,'bg','ink',2)+T(x,y+7,n,19,w=800)
    return o+P('M150 78H210','p',6)+P('M212 184L240 138','p',6)+T(222,84,'line',16,'start','p',800)
# immune system
def germ(x,y,r=15): return ''.join(P(f'M{x+r*.8*math.cos(a):.1f} {y+r*.8*math.sin(a):.1f}L{x+(r+7)*math.cos(a):.1f} {y+(r+7)*math.sin(a):.1f}','p',3) for a in [k*math.pi/4 for k in range(8)])+C(x,y,r,'ps','p',3)
def ab(x,y,ang=0,c='b',s=1): return f'<g transform="translate({x} {y}) rotate({ang}) scale({s})">'+P('M0 24V0L-14 -16M0 0L14 -16',c,5)+'</g>'   # binding tips point up
@fig('d-phago',400,'Phagocytosis in four steps: receptors bind the pathogen, a vacuole forms, lysosomes fuse and digest, antigen is presented on the surface')
def _():
    o=''
    for i,(a,b) in enumerate([('1. Binding','receptors bind'),('2. Vacuole','pathogen enclosed'),('3. Digestion','lysosomes fuse'),('4. Presentation','antigen on surface')]):
        x,y=(i%2)*182,(i//2)*200; o+=E(x+88,y+84,66,60,'vs','v',3)+C(x+56,y+92,17,'v')
        if i==0: o+=germ(x+150,y+30,13)+P(f'M{x+128} {y+48}l8 -8','v',5)
        if i==1: o+=C(x+106,y+76,30,'bg','v',2.5)+germ(x+106,y+76,13)
        if i==2: o+=C(x+106,y+76,30,'ts','t',2.5)+''.join(C(x+a_,y+b_,6,'p') for a_,b_ in[(94,66),(116,70),(104,88)])+C(x+76,y+44,10,'t')+C(x+132,y+110,10,'t')
        if i==3: o+=''.join(P(f'M{x+a_} {y+b_}L{x+a_+c_} {y+b_+d_}','v',5)+C(x+a_+c_*1.5,y+b_+d_*1.5,6,'p') for a_,b_,c_,d_ in[(88,24,0,-7),(140,52,8,-6),(150,100,9,3)])
        o+=T(x+88,y+166,a,17,w=800)+T(x+88,y+186,b,16)
    return o
@fig('d-mhc',330,'Left: an infected body cell presents viral antigen on MHC I to a cytotoxic T-cell. Right: an antigen-presenting cell presents antigen on MHC II to a helper T-cell')
def _():
    o=''
    for x,c,a,b,m,t in[(90,'t','Any cell','with a nucleus','MHC I','Cytotoxic'),(270,'v','Antigen-','presenting cell','MHC II','Helper')]:
        o+=C(x,62,46,'bs','b',3)+T(x,58,t,17,c='b',w=800)+T(x,78,'T-cell',17,c='b',w=800)+P(f'M{x-12} 108v16h24v-16','b',5)
        o+=C(x,138,9,'p')+P(f'M{x-14} 142v14h28v-14M{x} 156v22',c,6)+T(x+22,172,m,17,'start',c,800)
        o+=E(x,236,80,58,c+'s',c,3)+ML(x,232,[a,b],17,c=c,w=800)
    return o+T(180,142,'antigen',16,c='p',w=800)+T(180,318,'The T-cell binds to MHC and antigen',17,w=700)
@fig('d-humoral',560,'Humoral response: a macrophage presents antigen, a helper T-cell releases interleukins, the selected B-cell divides, plasma cells secrete antibodies and memory cells remain')
def _():
    def cell(x,y,c,a,b='',r=40): return C(x,y,r,c+'s',c,3)+(ML(x,y-3,[a,b],16,c=c,w=800) if b else T(x,y+6,a,16,c=c,w=800))
    o=cell(84,60,'v','Macro-','phage',46)+cell(276,60,'b','Helper','T-cell',46)+A(136,60,224,60)+T(180,48,'antigen',16,c='p',w=800)
    o+=A(270,110,214,162)+T(256,150,'interleukins',16,'start','b',800)
    o+=cell(180,200,'t','B-cell','selected',46)+T(6,190,'antigen',16,'start','p',800)+T(6,220,'binds',16,'start','p',800)+A(6,200,128,200,'p')
    o+=A(180,250,180,290)+T(194,277,'mitosis',17,'start',w=800)
    for i in range(5): o+=C(76+i*52,316,20,'ts','t',3)
    o+=T(180,358,'clone of identical B-cells',16)
    o+=A(130,368,96,398)+A(230,368,264,398)+cell(90,442,'t','Plasma','cells',42)+cell(270,442,'y','Memory','cells',42)
    for x,g in[(40,-20),(90,0),(140,20)]: o+=ab(x,510,g)
    return o+T(90,552,'antibodies',17,c='b',w=800)+T(270,512,'stay for years',17,c='y',w=800)
@fig('antibody',340,'Antibody: two heavy chains and two light chains in a Y shape, joined by disulphide bridges. The variable regions at the tips bind antigen, the stem is the constant region')
def _():
    o=''
    for s in(-1,1):
        X=lambda v: 180+s*v
        o+=P(f'M{X(11)} 290V170L{X(66)} 108','b',17)+P(f'M{X(66)} 108L{X(98)} 72','p',17)
        o+=P(f'M{X(46)} 172L{X(88)} 125','t',13)+P(f'M{X(88)} 125L{X(120)} 89','p',13)
        o+=f'<polygon points="{X(108)},66 {X(126)},48 {X(140)},62 {X(122)},80" fill="var(--y)"/>'+P(f'M{X(48)} 128L{X(60)} 156','ink',3)
    o+=P('M169 196H191M169 214H191','ink',4)
    o+=T(6,34,'antigen',17,'start','y',800)+T(354,34,'antigen',17,'end','y',800)+ML(180,30,['variable region','(binding site)'],16,c='p',w=800)+P('M150 54L96 78M210 54L264 78','p',1.5)
    o+=T(258,170,'light chain',17,'start','t',800)+T(212,212,'disulphide bridges',16,'start')+T(212,256,'heavy chain',17,'start','b',800)
    return o+T(148,256,'constant region',16,'end')+T(180,326,'2 heavy chains, 2 light chains',17,w=700)
@fig('d-effects',440,'Neutralisation: antibodies cover a virus so it cannot bind the cell. Agglutination: antibodies join bacteria together. Opsonisation: a phagocyte binds to antibodies on a bacterium')
def _():
    o=germ(66,64,18)+''.join(ab(66+36*math.sin(a),64-36*math.cos(a),math.degrees(a)+180,'b',.62) for a in[k*math.pi/3 for k in range(6)])
    o+=T(140,44,'Neutralisation',18,'start',w=800)+ML(140,68,['covered, so it cannot','bind to a body cell'],16,'start',w=500)
    for x,y in[(36,190),(96,180),(66,240)]: o+=germ(x,y,14)
    o+=ab(67,196,185,'b',.8)+ab(42,222,-75,'b',.7)+ab(92,216,75,'b',.7)
    o+=T(140,192,'Agglutination',18,'start',w=800)+ML(140,216,['joined into groups, so','taken in more easily'],16,'start',w=500)
    o+=E(38,362,34,46,'vs','v',3)+T(48,430,'phagocyte',16,c='v',w=800)+germ(112,350,15)+ab(84,360,68,'b',.55)
    return o+T(140,344,'Opsonisation',18,'start',w=800)+ML(140,368,['phagocytes bind to the','constant regions'],16,'start',w=500)
@fig('d-killer',300,'A cytotoxic T-cell binds to antigen on MHC I of an infected cell and releases perforin, which makes holes in the membrane')
def _():
    o=C(82,130,72,'bs','b',3)+ML(74,126,['Cytotoxic','T-cell'],17,c='b',w=800)+C(276,130,78,'ps','p',3)+ML(290,100,['Infected','cell'],17,c='p',w=800)
    o+=P('M154 104h14v16h-14','b',5)+C(178,112,7,'y')+P('M200 100h-14v24h14','t',5)+T(178,40,'antigen on MHC I',16,c='t',w=800)+P('M178 48V98','t',1.5)
    for x,y in[(128,158),(134,176),(168,150),(178,160),(168,172)]: o+=C(x,y,5,'v')
    o+=P('M196 152l12 -4M202 172l12 -6','bg',7)+germ(268,164,11)+germ(308,160,11)
    return o+T(150,230,'perforin',17,c='v',w=800)+A(156,214,170,184,'v')+T(180,264,'Perforin makes holes in the membrane.',16)+T(180,286,'The infected cell dies.',16)
pr=lambda d: 0 if d<7 else 9*math.exp(-((d-16)/5)**2)
sec=lambda d: pr(d) if d<41 else 100*(1-math.exp(-((d-41)/5)**2))*math.exp(-max(0,d-52)/90)
@fig('memory',310,'Antibody level over 80 days: a small peak about 16 days after the first contact, a much higher and faster peak after the second contact on day 40')
def _(): return chart(310,(0,80),(0,100),[([(d,sec(d)) for d in range(0,41)],'v',0,'primary',17,14,'middle'),([(d/2,sec(d/2)) for d in range(80,161)],'p',0,'secondary',46,78,'end')],[0,20,40,60,80],[0,25,50,75,100],'Days','Antibodies (% of the highest value)',
    lambda X,Y: A(X(1),Y(34),X(1),Y(3))+T(X(3),Y(32),'1st contact',15,'start')+A(X(40),Y(48),X(40),Y(3))+T(X(39),Y(48),'2nd contact',15,'end'))
@fig('d-hiv',310,'After infection with HIV the helper T-cells fall, recover partly and then decline over years, while the virus peaks early, falls and rises again at the end')
def _():
    tc=[(0,1000),(.15,900),(.35,550),(.7,620),(1.2,680),(2,650),(4,520),(6,390),(8,250),(9,170),(10,60),(11,20)]
    vi=[(0,0),(.15,300),(.35,900),(.7,500),(1.2,150),(2,90),(4,120),(6,180),(8,330),(9,520),(10,800),(11,980)]
    return chart(310,(0,11),(0,1000),[(tc,'b',0,'helper T-cells',2.2,700,'start'),(vi,'p',1,'virus',9.4,800,'end')],[0,2,4,6,8,10],[0,200,400,600,800,1000],'Years after infection','Helper T-cells per mm³',lambda X,Y: P(f'M{X(0)} {Y(200)}H{X(11)}','y',2,x=DASH)+T(X(3.9),Y(225),'AIDS below 200',15,c='y',w=800))
# epidemiology
def man(x,y,c='line',s=1): return C(x,y,round(9*s,1),c)+P(f'M{x-13*s:.1f} {y+32*s:.1f}V{y+24*s:.1f}Q{x-13*s:.1f} {y+13*s:.1f} {x} {y+13*s:.1f}T{x+13*s:.1f} {y+24*s:.1f}V{y+32*s:.1f}Z',c,1,c)
@fig('d-count',250,'Three people become ill during the year. Two of them recover, one is still ill at the end. One person who was ill before is also still ill at the end')
def _():
    o=P('M70 14V196M330 14V196','ink',2)+T(70,218,'1 January',15)+T(326,218,'31 December',15,'end')
    for i,(a,b,c) in enumerate([(40,346,'v'),(100,180,'p'),(170,270,'p'),(250,346,'p')]): o+=R(a,24+i*42,b-a,26,c,6)
    return o+T(200,43,'ill before the year',16,c='on',w=700)+T(186,85,'new case',16,'start','p',800)+T(162,127,'new case',16,'end','p',800)+T(242,169,'new case',16,'end','p',800)+T(180,242,'3 new cases, 2 people ill at the end',16,w=700)
@fig('d-r0',290,'Spread with R0 of 2: one case infects two, these infect four, these infect eight')
def _():
    o='';ys=[24,92,160,228]
    for g in range(4):
        n=2**g
        for i in range(n):
            x=round((i+.5)*258/n+4,1)
            if g<3: o+=''.join(P(f'M{x} {ys[g]}L{round((2*i+k+.5)*258/(2*n)+4,1)} {ys[g+1]}','ink',2) for k in(0,1))
    for g in range(4):
        n=2**g
        o+=''.join(C(round((i+.5)*258/n+4,1),ys[g],13,'p') for i in range(n))+T(356,ys[g]+6,f'{n} case{"s" if n>1 else ""}',17,'end',w=800)
    return o+T(180,274,'2 × 2 × 2 = 8 in the third generation',17,w=700)
@fig('d-herd',330,'Left: few people are immune, one case infects almost everyone. Right: most people are immune, the disease reaches few people and most of the non-immune stay healthy')
def _():
    o=''
    for x0,t,g in[(0,'Few immune',['cppp','pppt','ptpp','pppp']),(188,'Most immune',['cttt','ptyt','tttt','ytty'])]:
        o+=T(x0+86,20,t,18,w=800)+R(x0+2,32,168,214,'fill',12)
        for i,r_ in enumerate(g):
            for j,k in enumerate(r_): o+=man(x0+24+j*41,52+i*51,{'c':'ink','p':'p','t':'t','y':'y'}[k])
    for i,(c,l) in enumerate([('ink','first case'),('p','infected'),('t','immune'),('y','not immune, protected')]): o+=C(14+(i%2)*140,272+(i//2)*30,8,c)+T(28+(i%2)*140,278+(i//2)*30,l,16,'start')
    return o
@fig('hit',320,'Herd immunity threshold against R0: 33 percent at 1.5, 60 percent at 2.5, 80 percent at 5, 87.5 percent at 8 and 93 percent at 15')
def _():
    f=lambda r:100-100/r
    ext=lambda X,Y: ''.join(C(X(r),Y(f(r)),6,'p')+T(X(r)+dx,Y(f(r))+24,n,16,'start') for r,n,dx in[(1.5,'Seasonal flu, 1.5',9),(2.5,'Early COVID-19, 2.5',9),(8,'Omicron, 8',-10),(15,'Measles, 15',-24)])
    return chart(320,(0,20),(0,100),[([(1+i*.1,f(1+i*.1)) for i in range(191)],'v',0,'',0,0,'')],[0,5,10,15,20],[0,25,50,75,100],'R₀','Herd immunity threshold (%)',ext)
@fig('d-shift',330,'Drift: one strain changes slightly by mutation. Shift: a bird strain and a human strain infect one cell and exchange RNA segments, giving a new strain')
def _():
    def vir(x,y,cols): return germ(x,y,26)+C(x,y,26,'bg','ink',2)+''.join(P(f'M{x-14} {y-12+i*8}h28',c,5) for i,c in enumerate(cols))
    o=T(4,20,'Antigenic drift',18,'start',w=800)+vir(60,74,'vvvv')+A(110,74,220,74)+T(165,62,'mutations',16)+vir(272,74,'vvyv')+T(180,128,'one base changed: slightly different antigens',15)
    o+=T(4,172,'Antigenic shift',18,'start',w=800)+vir(46,222,'vvvv')+vir(46,292,'tttt')+T(84,228,'human',16,'start')+T(84,298,'bird',16,'start')
    return o+A(142,226,196,246)+A(142,290,196,270)+T(200,310,'exchange',16)+vir(252,258,'tvtv')+ML(290,254,['new','strain'],16,'start',w=800)
@fig('d-sir',310,'SIR model with R0 of 3: the susceptible fall, the infected rise to a peak and fall, the recovered rise')
def _():
    s,i,r=.999,.001,0;S=[];I=[];R_=[];g=.1
    for d in range(0,1001):
        if d%10==0: S.append((d/10,100*s));I.append((d/10,100*i));R_.append((d/10,100*r))
        n=.3*s*i*.1; m=g*i*.1; s-=n;i+=n-m;r+=m
    return chart(310,(0,100),(0,100),[(S,'v',0,'S susceptible',.8,37,'start'),(I,'p',0,'I infected',54,33,'start'),(R_,'t',0,'R recovered',99,78,'end')],[0,20,40,60,80,100],[0,25,50,75,100],'Days','% of the population')
# population genetics
@fig('d-pool',250,'Ten individuals with twenty alleles: twelve A and eight a')
def _():
    o=''
    for k,(a,b) in enumerate(['AA','Aa','AA','aa','Aa','AA','Aa','Aa','aa','AA']):
        x,y=38+(k%5)*71,56+(k//5)*92; o+=C(x,y,33,'fill','ink',2)
        for d,l in((-14,a),(14,b)): o+=C(x+d,y,13,'v' if l=='A' else 'y')+T(x+d,y+6,l,17,c='on' if l=='A' else 'on',w=800)
    return o+T(180,216,'10 individuals, 20 alleles',17,w=800)+T(180,240,'12 are A, 8 are a',17)
@fig('d-square',330,'Square with sides p and q: the areas are p squared for AA, twice pq for Aa and q squared for aa')
def _():
    o=T(200,20,'Allele from the father',16,w=700)
    for x,w,c,l in[(80,168,'v','A: p'),(248,104,'y','a: q')]: o+=T(x+w/2,48,l,18,c=c,w=800)
    for y,h,c,l in[(58,164,'v',('A','p')),(222,100,'y',('a','q'))]: o+=T(58,y+h/2-4,l[0]+':',18,c=c,w=800)+T(58,y+h/2+18,l[1],18,c=c,w=800)
    for x,y,w,h,f,s,a,b in[(80,58,168,164,'vs','v','AA','p²'),(248,58,104,164,'ts','t','Aa','pq'),(80,222,168,100,'ts','t','Aa','pq'),(248,222,104,100,'ys','y','aa','q²')]:
        o+=R(x,y,w,h,f,0,s,2.5)+T(x+w/2,y+h/2-6,a,19,c=s,w=800)+T(x+w/2,y+h/2+20,b,22,c=s,w=800)
    return o+f'<g transform="translate(18 190) rotate(-90)">{T(0,0,"Allele from the mother",16,w=700)}</g>'
@fig('hw',320,'Genotype frequencies against the frequency p of allele A')
def _():
    X=[i/50 for i in range(51)]
    return chart(320,(0,1),(0,1),[([(p,(1-p)**2) for p in X],'y',0,'aa: q²',.12,.9,'start'),([(p,2*p*(1-p)) for p in X],'t',0,'Aa: 2pq',.5,.55,'middle'),([(p,p*p) for p in X],'v',0,'AA: p²',.88,.9,'end')],[0,.2,.4,.6,.8,1],[0,.25,.5,.75,1],'Frequency p of allele A','Genotype frequency')
import random as _r
def _walk(n,seed):
    g=_r.Random(seed);p=.5;o=[(0,.5)]
    for t in range(1,41): p=sum(g.random()<p for _ in range(2*n))/(2*n);o.append((t,p))
    return o
@fig('drift',320,'Allele frequency over 40 generations: small populations change a lot, some lose or fix the allele; the large population stays near 0.5')
def _():
    return chart(320,(0,40),(0,1),[(_walk(10,s),'p',0,'',0,0,'') for s in(4,5,8,11)]+[(_walk(2000,1),'v',0,'',0,0,'')],[0,10,20,30,40],[0,.25,.5,.75,1],'Generations','Allele frequency',
        lambda X,Y: P('M136 14H156','p',5)+T(162,19,'10',16,'start',w=800)+P('M194 14H214','v',5)+T(220,19,'2000 animals',16,'start',w=800))
@fig('d-bottle',300,'Bottleneck: many alleles of three kinds, an event kills most at random, the recovered population has mainly two kinds')
def _():
    g=_r.Random(3);o='';cols=['v','p','y']
    def group(x0,w,y0,n,pool):
        q='';k=0
        for i in range(n): q+=C(x0+13+(i%6)*18,y0+(i//6)*20,7.5,pool[i%len(pool)])
        return q
    o+=group(0,100,60,36,['v','p','y','v','p'])+group(122,100,118,5,['v','v','p','v','p'])+group(240,100,60,36,['v','v','p','v','v','p','v'])
    o+=T(58,22,'Before',17,w=800)+T(180,22,'Event',17,w=800)+T(298,22,'Later',17,w=800)+A(118,92,142,104)+A(218,104,240,92)
    return o+T(180,210,'Before: 3 alleles. Survivors: 2 alleles.',17,w=700)+T(180,236,'Later: many individuals again,',16)+T(180,257,'but one allele is lost.',16)
@fig('d-vortex',360,'Extinction vortex: small population, drift and inbreeding, more harmful homozygotes, fewer offspring survive, smaller population')
def _():
    b=[(180,40,'Small','population','v'),(278,140,'Drift and','inbreeding','b'),(240,270,'More harmful','homozygotes','p'),(110,270,'Fewer offspring','survive','y'),(76,140,'Population','even smaller','t')]
    o=''.join(R(x-74,y-30,148,60,c+'s',12,c,3)+ML(x,y-4,[p,q],17,c=c,w=800) for x,y,p,q,c in b[:2])+''
    o=''
    P_=[(180,40),(276,132),(272,250),(88,250),(84,132)]
    for (x,y),(_,_,p,q,c) in zip(P_,b): o+=R(x-76,y-30,152,60,c+'s',12,c,3)+ML(x,y-4,[p,q],17,c=c,w=800)
    return o+A(258,56,284,98)+A(276,164,276,216)+A(194,250,168,250)+A(86,218,86,166)+A(92,100,104,60)+T(180,318,'Each turn makes the',17,w=700)+T(180,340,'population smaller.',17,w=700)
# evolution
@fig('d-meiosis',250,'Crossing over: two chromosomes of a pair exchange segments. Independent assortment: two chromosome pairs can separate in different combinations')
def _():
    o=T(4,20,'Crossing over',18,'start',w=800)
    def ch(x,y,parts,h=20,w=150):
        q='';k=0
        for n,c in parts: q+=R(x+k,y,round(w*n),h,c,4);k+=round(w*n)
        return q
    o+=ch(4,34,[(1,'v')])+ch(4,62,[(1,'t')])+A(162,58,196,58)+ch(204,34,[(.65,'v'),(.35,'t')])+ch(204,62,[(.65,'t'),(.35,'v')])
    o+=T(4,126,'Independent assortment',18,'start',w=800)
    for x,a,b in[(4,'v','p'),(94,'t','y'),(192,'v','y'),(282,'t','p')]: o+=R(x,140,74,58,'fill',10)+ch(x+10,150,[(1,a)],14,54)+ch(x+10,174,[(1,b)],14,34)
    return o+T(180,176,'or',17,w=700)+T(180,226,'2 pairs: 2 × 2 = 4 kinds of gametes',17,w=700)
def bug(x,y,c): return ''.join(P(f'M{x-14} {y+d}h28','ink',2) for d in(-8,0,8))+E(x,y,9,14,c)+C(x,y-15,5,c)
@fig('d-select',420,'Natural selection: a population of brown and green beetles, birds eat more brown ones on green leaves, the green ones reproduce, after many generations most are green')
def _():
    o='';rows=[('1. Variation','yytyyty',None),('2. Birds eat more brown beetles','yytyyty',(0,1,3,5)),('3. Survivors reproduce','ty ttt y',None),('4. Many generations later','ttttytt',None)]
    for i,(n,g,x_) in enumerate(rows):
        y=i*104; o+=T(6,y+20,n,17,'start',w=800)+R(4,y+30,352,56,'ts',10)
        for k,c in enumerate(g):
            if c==' ': continue
            X=32+k*(49 if len(g)==7 else 42); o+=bug(X,y+60,c)
            if x_ and k in x_: o+=P(f'M{X-16} {y+44}l32 32M{X+16} {y+44}l-32 32','p',5)
    return o
def bell(name,after,arrows,label):
    @fig(name,250,label)
    def _():
        g=lambda x,m,s:math.exp(-(x-m)**2/(2*s*s)); X=range(10,351,4)
        o=P('M'+'L'.join(f'{x} {200-130*g(x,180,52):.1f}' for x in X),'ink',3,x=DASH)+P('M'+'L'.join(f'{x} {200-after(x,g):.1f}' for x in X),'v',5)+P('M10 200H350','ink',2)
        o+=''.join(A(x,y,x,y+44,'p',5) for x,y in arrows)
        return o+T(180,232,'Trait, for example size',17)+T(6,18,'Number of individuals',16,'start')
bell('stabilising',lambda x,g:165*g(x,180,28),[(80,110),(280,110)],'Stabilising selection: the curve becomes narrower and higher around the same mean')
bell('directional',lambda x,g:130*g(x,240,48),[(110,64)],'Directional selection: the whole curve moves to one side')
bell('disruptive',lambda x,g:135*(g(x,100,28)+g(x,260,28)),[(180,120)],'Disruptive selection: two peaks at the extremes, few in the middle')
@fig('d-resist',290,'Antibiotic resistance: one resistant bacterium among many, the antibiotic kills the others, the resistant one multiplies')
def _():
    o='';b=lambda x,y,c: R(x-13,y-6,26,13,c,6.5)
    pos=[(28+i%3*33,62+i//3*30) for i in range(15)]
    for k,x0 in enumerate((0,124,248)):
        o+=R(x0+2,36,108,166,'fill',12)
        for i,(x,y) in enumerate(pos):
            r_=i==7
            o+=b(x0+x-4,y,'p' if (r_ or (k==2 and i not in(2,12))) else 'b')
            if k==1 and not r_: o+=P(f'M{x0+x-15} {y-9}l22 18M{x0+x+7} {y-9}l-22 18','ink',3)
    for x,t in[(56,'Before'),(180,'Antibiotic'),(304,'Later')]: o+=T(x,24,t,18,w=800)
    return o+b(20,230,'b')+T(40,236,'non-resistant',16,'start')+b(196,230,'p')+T(216,236,'resistant',16,'start')+T(180,272,'The mutation was there before.',17,w=700)
@fig('d-dose',310,'Growth against antibiotic dose. Non-resistant bacteria start at 100 percent and stop at 5 units; partly resistant start at 80 percent and stop at 9 units; the lines cross at 3 units')
def _():
    # non-resistant: 100 until 1, then to 0 at 5 (50 at 3). partly resistant: 80 until 1, 50 at 3, 0 at 9
    return chart(310,(0,10),(0,100),[([(0,100),(1,100),(3,50),(5,0),(10,0)],'b',0,'non-resistant',1.7,94,'start'),([(0,80),(1,80),(3,50),(9,0),(10,0)],'p',0,'partly resistant',4.6,48,'start')],[0,2,4,6,8,10],[0,25,50,75,100],'Dose of antibiotic (units)','Growth rate (% of maximum)',lambda X,Y:C(X(3),Y(50),7,'ink'))
@fig('d-allo',430,'Allopatric speciation in four stages: one population, a barrier divides it, the two groups change, they are two species even when the barrier is gone')
def _():
    o=''
    for i,(n,l,r_,bar) in enumerate([('1. One population','v','v',0),('2. A barrier: no gene flow','v','v',1),('3. Different mutations and selection','b','p',1),('4. No fertile offspring: two species','b','p',0)]):
        y=i*106; o+=T(6,y+20,n,17,'start',w=800)+R(4,y+30,352,60,'ts',12)
        for k in range(4): o+=C(32+k*36,y+50+(k%2)*20,10,l)+(R(210+k*36,y+40+(k%2)*20,20,20,r_,4) if r_=='p' else C(220+k*36,y+50+(k%2)*20,10,r_))
        if bar: o+=R(166,y+30,28,60,'y',0)
    return o
@fig('d-limbs',346,'Bones of a human arm, a bat wing and a whale flipper: the same upper arm bone, two forearm bones, wrist bones and finger bones in different sizes')
def _():
    o=''
    for cx,n,up,fo,fi,w in[(58,'Human arm',74,66,46,12),(180,'Bat wing',56,70,104,7),(302,'Whale flipper',38,34,96,20)]:
        y=40; o+=T(cx,20,n,16,w=800)+R(cx-w/2,y,w,up,'v',6); y+=up+5
        o+=R(cx-w-3,y,w,fo,'t',5)+R(cx+3,y,w,fo,'t',5); y+=fo+5
        o+=''.join(C(cx-15+k*10,y+5,5,'y') for k in range(4)); y+=13
        sp={74:9,56:17,38:9}[up]
        for k in range(5): o+=P(f'M{cx-16+k*8} {y+4}L{cx+(k-2)*sp:.0f} {y+fi-abs(k-2)*8}','p',5)
    for i,(c,t) in enumerate([('v','upper arm'),('t','forearm'),('y','wrist'),('p','fingers')]): o+=C(18+(i%2)*180,308+(i//2)*26,8,c)+T(34+(i%2)*180,314+(i//2)*26,t,16,'start')
    return o
@fig('cladogram',330,'Tree of lamprey, shark, frog, lizard and mouse. Jaws appear before the shark branch, four limbs before the frog, amniotic egg before the lizard, hair on the mouse branch')
def _():
    # root line runs from bottom left to the mouse at top right
    X=lambda y: 40+(300-y)*1.1; o=P(f'M{X(300)} 300L{X(40)} 40','v',5)
    for x,n,y in[(40,'Lamprey',268),(110,'Shark',210),(180,'Frog',152),(250,'Lizard',94)]: o+=P(f'M{X(y):.0f} {y}L{x} 40','v',5)+C(round(X(y)),y,7,'ink')+T(x+(-2 if x>40 else -2),26,n,16,w=800)
    o+=T(326,26,'Mouse',16,w=800)
    for y,n in[(239,'jaws'),(181,'four limbs'),(123,'egg with amnion'),(67,'hair')]:
        x=X(y); o+=P(f'M{x-8:.0f} {y-8}l16 16','p',6)+(T(round(x)+16,y+14,n,16,'start','p',800) if y>130 else T(356,y+28,n,16,'end','p',800))
    return o+T(60,316,'common ancestor',16,'start')
@fig('d-tree',190,'Tree: A and B share the most recent node, C joins at an older node')
def _():
    o=P('M60 100H130V50H300M130 100V150H300','v',5)
    o=P('M20 110H90V62H190M90 110V156H300M190 62V34H300M190 62V90H300','v',5)+C(90,110,8,'ink')+C(190,62,8,'ink')
    return o+''.join(T(316,y+7,n,20,'start',w=800) for y,n in[(34,'A'),(90,'B'),(156,'C')])+T(90,186,'older node',15)+T(150,28,'recent node',15)
# ATP
@fig('d-atp',190,'ATP: adenine joined to ribose joined to three phosphate groups; adenine and ribose together are adenosine')
def _():
    o=R(4,40,96,52,'ts',8,'t',3)+T(52,72,'Adenine',17,c='t',w=800)+P('M100 66H116M188 66H200M238 66H256M294 66H312','ink',4)
    o+='<polygon points="152,30 190,62 176,102 128,102 114,62" fill="var(--vs)" stroke="var(--v)" stroke-width="3"/>'+T(152,76,'Ribose',16,c='v',w=800)
    o+=''.join(C(x,66,20,'ys','y',3)+T(x,73,'P',19,c='y',w=800) for x in(219,275,331))
    return o+P('M8 122v10h178v-10M200 122v10h150v-10','ink',2.5)+T(97,154,'adenosine',17,w=700)+T(275,154,'3 phosphates',17,w=700)+T(275,20,'ADP has only 2',16)
@fig('d-atpcycle',250,'ATP is hydrolysed to ADP and phosphate, which releases energy for the cell. Energy from respiration or light joins them again to ATP')
def _():
    o=R(120,8,120,52,'vs',12,'v',3)+T(180,42,'ATP',22,c='v',w=800)+R(110,190,140,52,'ts',12,'t',3)+T(180,224,'ADP + Pᵢ',21,c='t',w=800)
    o+=P('M250 40Q300 124 262 192','p',5)+f'<polygon points="256,202 258,186 272,192" fill="var(--p)"/>'+P('M110 210Q60 124 98 58','b',5)+'<polygon points="104,48 88,58 102,66" fill="var(--b)"/>'
    return o+ML(222,112,['energy','released'],16,'middle','p',800)+ML(140,112,['energy','needed'],16,'middle','b',800)+ML(290,112,['for the','cell'],16,'start')+ML(74,106,['food or','light'],16,'end')
@fig('d-leaf',330,'Section of a leaf: upper epidermis, palisade cells with many chloroplasts, spongy layer with air spaces, lower epidermis with a stoma')
def _():
    o=''
    for x in range(4,204,50): o+=R(x,20,48,26,'bs',4,'b',2)+R(x,256,48,26,'bs',4,'b',2)
    for x in range(4,200,33):
        o+=R(x,50,30,90,'ts',10,'t',2.5)+''.join(C(x+9+(k%2)*12,64+k*15,4.5,'t') for k in range(5))
    for x,y,r_ in[(26,170,20),(74,180,24),(130,168,20),(178,178,22),(40,222,22),(158,226,20)]: o+=C(x,y,r_,'ts','t',2.5)+C(x-6,y,4,'t')+C(x+7,y+5,4,'t')
    o+=C(100,224,20,'ps','p',3)+T(100,230,'V',17,c='p',w=800)+R(88,252,32,34,'cell',0)+E(90,269,7,14,'ts','t',2.5)+E(118,269,7,14,'ts','t',2.5)
    for y,a,b in[(36,'upper epidermis',''),(92,'palisade cells',''),(178,'spongy layer',''),(200,'with air spaces',''),(232,'V: xylem, phloem',''),(272,'lower epidermis','')]: o+=T(214,y,a,16,'start',w=700 if 'with' not in a else 500)
    return o+A(104,322,104,290,'ink')+T(116,318,'stoma: CO₂ enters, O₂ leaves',16,'start')
@fig('leafspec',330,'Absorption of chlorophyll a, chlorophyll b and carotenoids and the action spectrum against wavelength: high in blue and red, low in green')
def _():
    G=lambda w,m,s:math.exp(-(w-m)**2/(2*s*s)); W=range(400,701,4)
    a=lambda w:98*(G(w,430,14)+.78*G(w,662,11)); b=lambda w:98*(G(w,453,13)+.6*G(w,642,11)); c=lambda w:100*(.5*G(w,425,13)+.8*G(w,450,13)+.8*G(w,480,13))
    ac=lambda w:.3*(1 if w<680 else G(w,680,15))+.7*G(w,440,30)+.25*G(w,480,15)+.62*G(w,670,20); mx=max(map(ac,W))
    return chart(330,(400,700),(0,100),[([(w,min(100,f(w))) for w in W],k,d,'',0,0,'') for f,k,d in[(a,'t',0),(b,'b',0),(c,'y',0),(lambda w:100*ac(w)/mx,'ink',1)]],[400,450,500,550,600,650],[0,25,50,75,100],'Wavelength (nm)','% of maximum',
        lambda X,Y:T(X(632),Y(86),'chlorophyll a',16,'end','t',800)+T(X(626),Y(62),'chlorophyll b',16,'end','b',800)+T(X(504),Y(74),'carotenoids',16,'start','y',800)+ML(X(568),Y(18),['action','spectrum'],16,w=800)+T(X(450),Y(-19)-0,'',1))
@fig('d-chloro',250,'Chloroplast with a double membrane, stacks of thylakoids called grana, and stroma around them')
def _():
    o=E(180,100,172,92,'ts','t',4)+E(180,100,160,80,None,'t',2)
    for x,n in[(80,4),(180,6),(280,4)]:
        for k in range(n): o+=R(x-32,100-n*9+k*18,64,14,'t',7)
    o+=P('M112 100H148M212 100H248','t',4)
    return o+T(108,46,'stroma',17,c='ink',w=800)+A(180,214,180,160)+T(180,232,'granum: a stack of thylakoids',16,w=700)
@fig('d-thyl',400,'Thylakoid membrane: light excites electrons in photosystem II, water is split, electrons move along the chain to photosystem I and to NADP, H+ is pumped into the lumen and flows back through ATP synthase')
def _():
    o=R(0,0,360,150,'fill',10)+R(0,210,360,190,'ys',10)+R(0,150,360,60,'line',0)+T(8,24,'Stroma (few H⁺)',17,'start',w=800)+T(8,388,'Lumen (many H⁺)',17,'start',w=800)
    for x,w,a,b,c in[(6,64,'PS II','','t'),(96,70,'chain','','p'),(192,60,'PS I','','t'),(282,72,'ATP','synthase','v')]:
        o+=R(x,136,w,88,c+'s',12,c,3)+(ML(x+w/2,176,[a,b],15,c=c,w=800) if b else T(x+w/2,186,a,18,c=c,w=800))
    o+=A(70,180,95,180,'b',4)+A(166,180,191,180,'b',4)+T(82,166,'e⁻',17,c='b',w=800)+T(179,166,'e⁻',17,c='b',w=800)
    for x in(38,222): o+=T(x,72,'light',17,c='y',w=800)+A(x,80,x,132,'y',5)
    o+=P('M244 136Q250 110 262 98','b',4)+A(256,104,268,88,'b',4)+ML(290,56,['NADP⁺','to NADPH'],16,c='b',w=800)
    o+=A(131,226,131,274,'p',5)+T(131,296,'H⁺ in',18,c='p',w=800)+A(318,276,318,228,'p',5)+T(318,296,'H⁺ out',18,c='p',w=800)
    o+=A(38,262,38,228,'b',4)+T(8,282,'H₂O',17,'start','b',800)+ML(8,318,['photolysis:','O₂ is released'],16,'start')
    return o+T(318,126,'ATP',18,c='v',w=800)+A(318,134,318,130,'v',2)
@fig('chemi',530,'Chemiosmosis in a chloroplast and a mitochondrion: the electron transport chain pumps H+ across the membrane and H+ flows back through ATP synthase, which makes ATP')
def _():
    def half(y,name,hi,lo,src):   # the side with many H+ is drawn on top
        o=T(4,y+20,name,19,'start',w=800)+R(0,y+30,360,76,'ys',10)+R(0,y+136,360,76,'fill',10)+R(0,y+104,360,34,'line',0)
        o+=T(8,y+52,hi,16,'start',w=800)+T(8,y+202,lo,16,'start',w=800)+''.join(T(x,y+82,'H⁺',18,c='p',w=800) for x in(28,64,168,204,324))
        o+=R(74,y+96,92,50,'ps',12,'p',3)+ML(120,y+118,['transport','chain'],15,c='p',w=800)+R(222,y+96,92,50,'vs',12,'v',3)+ML(268,y+118,['ATP','synthase'],15,c='v',w=800)
        o+=A(120,y+94,120,y+62,'p',5)+A(268,y+148,268,y+178,'p',5)+T(180,y+178,'ADP + Pᵢ',16,w=700)+T(330,y+178,'ATP',19,c='v',w=800)+A(284,y+172,306,y+172,'v')
        return o+T(4,y+234,src,16,'start')
    return half(0,'Chloroplast','Lumen: many H⁺, pH 5','Stroma, pH 8','Electrons: from water, then to NADP⁺')+half(270,'Mitochondrion','Intermembrane space: many H⁺','Matrix, pH 8','Electrons: from NADH and FADH₂, then to O₂')
@fig('calvin',420,'Calvin cycle for one glucose: 6 CO2 join 6 RuBP to give 12 GP, these are reduced to 12 TP with 12 ATP and 12 NADPH, 2 TP leave, 10 TP rebuild 6 RuBP with 6 ATP')
def _():
    def bx(x,y,a,b,c): return R(x-62,y-30,124,60,c+'s',12,c,3)+T(x,y-2,a,20,c=c,w=800)+T(x,y+20,b,16,c=c)
    o=bx(180,38,'6 RuBP','5 carbons','v')+bx(290,230,'12 GP','3 carbons','t')+bx(70,230,'12 TP','3 carbons','p')
    o+=A(214,72,280,194,'ink',5)+A(226,230,138,230,'ink',5)+A(82,196,146,74,'ink',5)
    o+=T(266,96,'+ 6 CO₂',18,'start','b',800)+T(276,120,'rubisco',16,'start')+T(300,170,'',1)
    o+=ML(180,176,['12 ATP','12 NADPH'],17,c='y',w=800)
    o+=T(92,96,'6 ATP',18,'end','y',800)+T(84,120,'10 TP',16,'end')
    o+=T(180,120,'',1)+A(70,264,70,316,'p',5)+ML(8,344,['2 TP leave the cycle','and form 1 glucose'],17,'start','p',800)
    return o+''.join(T(200,y,s,16,'start') for y,s in[(300,'1. Fixation: right'),(0,'')] if s and 0)+T(6,400,'1 Fixation   2 Reduction   3 Regeneration',16,'start')+''.join(C(x,y,13,'ink')+T(x,y+6,n,16,c='bg',w=800) for x,y,n in[(232,132,'1'),(180,258,'2'),(128,134,'3')])
@fig('d-limit',310,'Rate of photosynthesis against light: both curves rise together, the curve with more CO2 reaches a higher plateau')
def _():
    f=lambda m:[(x,m*(1-math.exp(-(x/m)*1.1*1.6))) for x in range(0,101,2)]
    return chart(310,(0,100),(0,100),[(f(80),'t',0,'more CO₂',98,84,'end'),(f(42),'v',0,'little CO₂',98,30,'end')],[],[],'Light intensity','Rate of photosynthesis',
        lambda X,Y:ML(X(1.5),Y(94),['light','limits'],16,'start',w=800)+T(X(98),Y(48),'CO₂ limits here',16,'end',w=800))
@fig('sunshade',330,'Net carbon dioxide uptake against light intensity for a sun and a shade plant; the shade plant has the lower compensation point and the lower maximum')
def _():
    s=[(i,25*(1-math.exp(-i/60))-7) for i in range(0,301,5)]; h=[(i,12*(1-math.exp(-i/40))-3) for i in range(0,301,5)]
    return chart(330,(0,300),(-10,20),[(s,'y',0,'sun plant',295,13.6,'end'),(h,'t',0,'shade plant',295,5.4,'end')],[0,50,100,150,200,250],[-10,-5,0,5,10,15,20],'Light intensity (units)','Net CO₂ uptake (units)',
        lambda X,Y:P(f'M{X(0)} {Y(0)}H{X(300)}','ink',2)+C(X(-60*math.log(18/25)),Y(0),7,'y')+C(X(-40*math.log(9/12)),Y(0),7,'t')+A(X(60),Y(-4.6),X(26),Y(-1.2))+T(X(64),Y(-5),'compensation points',16,'start'))
@fig('d-mito',440,'Glycolysis in the cytoplasm turns glucose into pyruvate; in the matrix the link reaction and Krebs cycle release CO2; NADH and FADH2 carry electrons to the inner membrane where O2 is used and most ATP is made')
def _():
    o=T(8,22,'Cytoplasm',17,'start',w=800)+R(110,34,140,38,'ys',8,'y',2.5)+T(180,59,'Glucose',18,c='y',w=800)+A(180,74,180,112)+T(194,99,'1 Glycolysis',17,'start',w=800)+T(166,99,'2 ATP',17,'end','v',800)
    o+=R(110,114,140,38,'ys',8,'y',2.5)+T(180,139,'2 Pyruvate',18,c='y',w=800)
    o+=R(4,176,352,258,'ps',60,'p',4)+R(16,188,328,234,'cell',50,'p',4)+A(180,154,180,216)
    o+=T(290,212,'matrix',16,w=700)+R(74,218,212,42,'ts',10,'t',2.5)+T(180,245,'2 Link reaction',18,c='t',w=800)+A(180,262,180,284)
    o+=R(74,286,212,42,'ts',10,'t',2.5)+T(180,313,'3 Krebs cycle',18,c='t',w=800)+T(32,245,'CO₂',17,'start',w=800)+T(32,313,'CO₂',17,'start',w=800)+T(338,313,'2 ATP',15,'end','v',800)
    o+=A(180,330,180,360,'b')+T(194,352,'NADH, FADH₂',16,'start','b',800)
    return o+R(54,362,252,54,'vs',10,'v',2.5)+T(180,384,'4 Inner membrane',17,c='v',w=800)+T(180,406,'about 28 ATP, uses O₂',16,c='v',w=700)
@fig('d-vent',250,'Sulphur bacterium: H2S gives electrons to a chain in the cell membrane, which pumps H+ out; H+ returns through ATP synthase; O2 takes the electrons')
def _():
    o=R(0,10,360,82,'ys',10)+R(0,120,360,90,'fill',10)+R(0,90,360,32,'line',0)+T(8,32,'Outside: many H⁺',17,'start',w=800)+T(8,200,'Inside the bacterium',17,'start',w=800)
    o+=R(70,80,110,52,'ps',12,'p',3)+ML(125,102,['transport','chain'],16,c='p',w=800)+R(246,80,92,52,'vs',12,'v',3)+ML(292,102,['ATP','synthase'],16,c='v',w=800)
    o+=A(125,78,125,46,'p',5)+T(142,62,'H⁺',18,'start','p',800)+A(292,48,292,76,'p',5)+T(276,64,'H⁺',18,'end','p',800)+A(30,160,72,134,'b',4)+T(6,178,'H₂S: e⁻',17,'start','b',800)
    return o+A(178,134,202,158,'b',4)+T(150,178,'O₂ to H₂O',17,'start','b',800)+A(292,134,292,156,'v',4)+T(292,178,'ATP',19,c='v',w=800)+T(180,238,'The electrons come from H₂S, not water.',16,w=700)
