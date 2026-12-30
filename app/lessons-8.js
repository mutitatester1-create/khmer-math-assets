/* ---------- Grade 12, chapter 4 lesson 1, book 12a pages 64-75 ---------- */
{
// integrals, sums and limits in full size
const M=s=>MD({raw:[s.raw[0].replace(/\\(int|sum|lim)(?![a-z])/g,'\\displaystyle\\$1')]});
// graph: gr(description, w, h, [x from, x to, y from, y to], (g, q)=>…): q.X q.Y places, q.cv curve, q.ar shaded part between two curves, q.ax axes, q.tx q.ty numbers, q.t words with a halo, q.sg line in graph units, q.in integral sign with limits
const gr=(en,w,h,[x0,x1,y0,y1],f)=>DW(en,w,h,g=>{const X=x=>(x-x0)/(x1-x0)*w,Y=y=>h-(y-y0)/(y1-y0)*h,C=(F,a,b,n=70)=>Array.from({length:n+1},(_,i)=>{const x=a+(b-a)*i/n;return rd(X(x))+' '+rd(Y(F(x)))}).join('L'),H='paint-order="stroke" stroke="var(--bg)" stroke-width="4" stroke-linejoin="round"',
q={X,Y,cv(F,a,b,W=2.2,e){g.p('M'+C(F,a,b),W,0,e);return q},ar(F,K,a,b,v=.2){g.p('M'+C(F,a,b)+'L'+C(K,b,a)+'Z',0,v);return q},sg(a,b,c,d,W=1.6,e){g.l(X(a),Y(b),X(c),Y(d),W,e);return q},dt(x,y){g.dot(X(x),Y(y));return q},t(x,y,t,z=14,a='middle'){g.t(x,y,t,z,a,H);return q},
sb(x,y,t,s,z=14){g.t(x,y,t,z,'middle',H).t(x+z*.5,y+4,s,z*.72,'start',H);return q},
ax(o='O',l){g.a(0,Y(0),w-2,Y(0),1.6).a(X(0),h,X(0),2,1.6);q.t(w-6,Y(0)+17,'x').t(X(0)+12,13,'y');if(o)q.t(X(0)-9,Y(0)+16,o,13);if(l)q.t(8,Y(0)+17,'x′').t(X(0)-12,h-3,'y′');return q},
tx(v,t=String(v).replace('-','−'),d=0){g.l(X(v),Y(0)-3,X(v),Y(0)+3,1.4);return q.t(X(v)+d,Y(0)+17,t,13)},ty(v,t=String(v).replace('-','−'),d=0){g.l(X(0)-3,Y(v),X(0)+3,Y(v),1.4);return q.t(X(0)-7,Y(v)+5+d,t,13,'end')},
in(x,y,p,a,b,r){q.t(x,y,p,14,'start');const u=x+p.length*7.2+2;g.p(`M${rd(u+11)} ${rd(y-15)}c-4 -3 -6 1 -6.5 5l-2 13c-.6 4 -2.5 7 -6 4`,1.5).t(u+12,y-9,b,11,'start',H).t(u+7,y+13,a,11,'start',H).t(u+21,y,r,14,'start',H);return q}};f(g,q)}),
P=x=>x*x+1,Z=()=>0,R=[-.62,2,-.55,2.75],
// rectangles on [0, 1] in four equal parts, the height at the place c(k)
rc=(g,q,c)=>{for(let k=0;k<4;k++){const a=k/4,y=P(c(k));q.sg(a,0,a,y,1.5).sg(a,y,a+.25,y,1.8).sg(a+.25,0,a+.25,y,1.5).dt(c(k),y)}},
f1=gr('The curve y = x² + 1 and four rectangles below it on [0, 1]',280,290,R,(g,q)=>{q.ax('0').cv(P,-.62,1.28);rc(g,q,k=>k/4);q.sg(0,2,1,2,1.4,1).dt(1,2).tx(1).ty(.5).ty(1,'1',9).ty(1.5).ty(2).t(q.X(1)+8,q.Y(2)+8,'f(x) = x²+1',13,'start').t(q.X(.5),q.Y(0)+38,['រូបទី 1','Figure 1'],14)}),
f2=gr('The curve y = x² + 1 and four rectangles above it on [0, 1]',280,290,R,(g,q)=>{q.ax('0').cv(P,-.62,1.28);rc(g,q,k=>(k+1)/4);q.tx(1);for(const v of[.25,.5,.75,1.25,1.5,1.75,2,2.5])q.ty(v);q.ty(1,'1',4).t(q.X(1)+8,q.Y(2)+8,'f(x) = x²+1',13,'start').t(q.X(.5),q.Y(0)+38,['រូបទី 2','Figure 2'],14)}),
// book: five rectangles C1 … C5 in the picture; the text divides [0, 1] into n = 4 parts
f3=gr('The curve y = x² + 1 and four rectangles whose heights are the values in the middle of each part',280,290,R,(g,q)=>{q.ax('0').cv(P,-.62,1.28);rc(g,q,k=>(k+.5)/4);for(let k=0;k<4;k++){const c=(k+.5)/4;q.sg(c,0,c,P(c),1.3,1).sb(q.X(c)-3,q.Y(0)+15,'c',k+1,13)}q.ty(1,'1',9).ty(1.5).ty(2).t(q.X(1)+8,q.Y(2)+8,'f(x) = x²+1',13,'start').t(q.X(.5),q.Y(0)+38,['រូបទី 3','Figure 3'],14)}),
W=x=>2.1+Math.sin(1.3*(x-.6)),
f4=gr('The area under y = f(x) from a to b, filled with rectangles',290,215,[-1,6.6,-1,3.9],(g,q)=>{const a=.8,d=.7;for(let k=0;k<6;k++){const x=a+k*d,y=W(x+d);g.r(q.X(x),q.Y(y),q.X(x+d)-q.X(x),q.Y(0)-q.Y(y),.15,1.4)}q.ax('O',1).cv(W,.1,5.9).t(q.X(.8)-3,q.Y(0)+17,'a').sb(q.X(1.5)-1,q.Y(0)+17,'x','1').sb(q.X(2.9)-9,q.Y(0)+17,'x','i−1').sb(q.X(3.6)+1,q.Y(0)+17,'x','i').t(q.X(5),q.Y(0)+17,'b').t(q.X(4.1),q.Y(3.4),'y = f(x)')}),
f5=gr('The area under y = f(x) from a to b is the integral of f(x) from a to b',290,215,[-1,6.6,-1,3.9],(g,q)=>{q.ar(W,Z,.8,5).ax('O',1).cv(W,.1,5.9).sg(.8,0,.8,W(.8)).sg(5,0,5,W(5)).t(q.X(.8),q.Y(0)+17,'a').t(q.X(5),q.Y(0)+17,'b').t(q.X(4.1),q.Y(3.4),'y = f(x)').in(q.X(1.5),q.Y(1),'','a','b','f(x)dx')}),
// book: f(x) and f(x + Δx) are written at the wrong heights; the strip stands where the curve goes down, but the text needs f(x) < f(x + Δx)
f6=gr('A strip of width Δx under the curve C: its area ΔS is between those of the two rectangles f(x)Δx and f(x + Δx)Δx',320,235,[-1.9,6.6,-1,4],(g,q)=>{const a=.75,b=1.45;q.ar(W,Z,a,b,.35).ax('O',1).cv(W,-.45,6).sg(a,0,a,W(b)).sg(b,0,b,W(b)).sg(a,W(b),b,W(b)).sg(a,W(a),b,W(a),1.3).sg(0,W(a),a,W(a),1.3,1).sg(0,W(b),a,W(b),1.3,1).t(q.X(0)-6,q.Y(W(a))+9,'f(x)',13,'end').t(q.X(0)-6,q.Y(W(b))+2,'f(x+Δx)',13,'end').t(q.X(a)-3,q.Y(0)+17,'x').t(q.X(b)+12,q.Y(0)+17,'x+Δx',13).t(q.X(1.1),q.Y(1.2),'ΔS',13).t(q.X(1.1),q.Y(.25),'Δx',13).t(q.X(4.4),q.Y(3.5),'C : y = f(x)')}),
f7=gr('The area under y = 4 − x² from −2 to 2',250,210,[-2.8,3.2,-.9,4.9],(g,q)=>{const F=x=>4-x*x;q.ar(F,Z,-2,2).ax('0').cv(F,-2.15,2.15).tx(-2,'−2',-14).tx(2,'2',12).ty(4,'4',-9).t(q.X(.75),q.Y(4)+2,'f(x) = 4 − x²',14,'start')}),
// book: the curve is labelled y = √(x − 2), without the minus sign
f8=gr('The area between y = −√(x − 2) and the axis from 2 to 6',300,170,[-1,7.2,-2.9,1.1],(g,q)=>{const F=x=>-Math.sqrt(Math.max(0,x-2));q.ar(F,Z,2,6).ax('').cv(F,2,6).sg(6,0,6,-2).sg(3,0,3,-1,1.3,1).sg(0,-1,3,-1,1.3,1).sg(0,-2,6,-2,1.3,1).t(q.X(0)-9,q.Y(0)-6,'0',13);for(const v of[2,3,6])q.t(q.X(v),q.Y(0)-7,v,13);q.ty(-1).ty(-2).t(q.X(5),q.Y(-2)+21,'y = −√(x − 2)')}),
V=x=>2*Math.cos(Math.PI/6.4*(x+2.4)),
f9=gr('The curve is above the axis from a to c and below it from c to b',340,230,[-4,8.6,-2.9,3.1],(g,q)=>{q.ar(V,Z,-2.4,.8).ar(V,Z,.8,5.6).ax('0').cv(V,-3.7,7.8).sg(-2.4,0,-2.4,2).sg(5.6,0,5.6,V(5.6)).t(q.X(-2.4),q.Y(0)+17,'a').t(q.X(.8)+5,q.Y(0)-6,'c').t(q.X(5.6),q.Y(0)-6,'b').sg(-1,1,1.4,2.35,1.2).in(q.X(1.5),q.Y(2.35)+4,'S =','a','c','f(x)dx').sg(3.4,-1,4.1,.95,1.2).in(q.X(4),q.Y(1.35)+4,'S = −','c','b','f(x)dx').t(q.X(7.2),q.Y(-1.3),'y = f(x)')}),
// book: −6 on the axis for f(3) = −5
fa=gr('The curve y = 4 − x² from −2 to 3: above the axis until 2, then below it',250,300,[-2.8,3.9,-5.6,4.9],(g,q)=>{const F=x=>4-x*x;q.ar(F,Z,-2,3).ax('0').cv(F,-2.15,3).sg(3,0,3,-5).sg(0,-5,3,-5,1.3,1).tx(-2,'−2',-14).tx(2,'2',-7).tx(3,'3',9).ty(4,'4',-9).ty(-5).t(q.X(.8),q.Y(4)+2,'y = 4 − x²',14,'start')}),
Fn=x=>4-x*x/2,Id=x=>x,
tri=(en,F,K)=>gr(en,190,200,[-1.1,5.1,-1.1,5.5],(g,q)=>{for(let i=-1;i<6;i++){if(i)q.sg(i,-1,i,5,.5);if(i)q.sg(-1,i,5,i,.5)}q.ar(F,K,0,2,.28).ax('').cv(Fn,0,3.15).cv(Id,-1,5,2).sg(2,0,2,2,1.4,1).t(q.X(0)+7,q.Y(0)+16,'0',13).tx(2).tx(3,'3',5);for(const v of[1,2,3,4])q.ty(v);q.t(q.X(1.25),q.Y(4.35),'y = 4 − x²/2',13,'start').t(q.X(3.1),q.Y(2.55),'y = x',13,'start')}),
b1=tri('The part between y = 4 − x²/2 and y = x from 0 to 2',Fn,Id),b2=tri('The part between y = 4 − x²/2 and the axis from 0 to 2',Fn,Z),b3=tri('The part between y = x and the axis from 0 to 2',Id,Z),
b4=gr('The area between two curves from a to b, f above g',310,230,[-2.6,5,-.9,5],(g,q)=>{const F=x=>3.5+.6*Math.cos(1.15*(x+1)),K=x=>1.35-.6*Math.cos(1.15*(x+.3));q.ar(F,K,-1.6,2.4).ax('').cv(F,-2.5,3).cv(K,-2.2,3.6).sg(-1.6,0,-1.6,F(-1.6)).sg(2.4,0,2.4,F(2.4)).t(q.X(-1.6),q.Y(0)+17,'a').t(q.X(2.4),q.Y(0)+17,'b').t(q.X(2.55),q.Y(4.5),'y = f(x)',14,'start').t(q.X(3.2),q.Y(2.25),'y = g(x)',14,'start').in(q.X(-1.5),q.Y(2.3),'S =','a','b','[f(x) − g(x)]dx')}),
b5=gr('Two curves that meet at a and at b, g above f between them',320,240,[-3.8,5.6,-2.6,4.2],(g,q)=>{const K=x=>1.9-.05*(x+.5)**2,F=x=>K(x)+.2*(x+2.5)*(x-1)*(3.5-x);q.ar(K,F,-2.5,1).ax('').cv(F,-2.95,3.93).cv(K,-2.5,4.6).sg(-2.5,0,-2.5,K(-2.5)).sg(1,0,1,K(1),1.4,1).t(q.X(-2.5)-9,q.Y(0)+17,'a').t(q.X(1),q.Y(0)+17,'b').t(q.X(4.6),q.Y(1.3),'y = g(x)').t(q.X(3.95),q.Y(-1.35),'y = f(x)').in(q.X(-2.75),q.Y(.85),'S =','a','b','[g(x) − f(x)]dx')}),
c1=gr('The parabola P and the line d meet at −2 and at 1',270,270,[-3,2.2,-1.55,3.8],(g,q)=>{const F=x=>x*x+2*x,K=x=>x+2;q.ar(K,F,-2,1).ax('O').cv(F,-2,1.12).cv(K,-2.6,1.55).sg(1,0,1,3,1.3,1).sg(-1,0,-1,-1,1.4).sg(-1,-1,0,-1,1.4).t(q.X(-2)-9,q.Y(0)-7,'−2',13).t(q.X(-1),q.Y(0)-7,'−1',13).tx(1).ty(2,'2',-3).t(q.X(0)+6,q.Y(-1)+5,'−1',13,'start').t(q.X(1.55)-10,q.Y(3.55)-2,'d').t(q.X(1)+12,q.Y(1.5),'P')}),
c2=gr('The parabola y = x² − 3x + 2 and the line y = x − 1 from 0 to 2',290,270,[-.6,4,-1.5,2.8],(g,q)=>{const F=x=>x*x-3*x+2,K=x=>x-1;q.ar(F,K,0,1).ar(K,F,1,2).ax('0').cv(F,0,3.2).cv(K,-.35,3.4).sg(2,0,2,1,1.6).tx(1,'1',3).tx(2,'2',7).t(q.X(1.5),q.Y(1.35),'y = x − 1').t(q.X(1.95),q.Y(2.35),'y = x² − 3x + 2')});
chapter('g12-integral','4.1',_`អាំងតេក្រាលកំណត់ ¦ Definite integrals`,['g12-area-between','g12-riemann-rules'],M`
goal កំណត់និយមន័យអាំងតេក្រាលតាមលីមីតនៃផលបូកផ្ទៃក្រឡាចតុកោណកែង ¦ Define the integral as the limit of a sum of areas of rectangles || បកស្រាយផ្ទៃក្រឡាតាមអាំងតេក្រាលកំណត់ ¦ Explain area with the definite integral || គណនាផ្ទៃក្រឡានៃផ្នែកប្លង់ដែលខណ្ឌដោយខ្សែកោង អ័ក្សអាប់ស៊ីស បន្ទាត់ឈរ $x=a$ និង $x=b$ ¦ Calculate the area of the part of the plane bounded by a curve, the x-axis and the vertical lines $x=a$ and $x=b$ || គណនាផ្ទៃក្រឡានៃផ្នែកប្លង់ដែលខណ្ឌដោយខ្សែកោងពីរ បន្ទាត់ឈរ $x=a$ និង $x=b$។ ¦ Calculate the area of the part of the plane bounded by two curves and the vertical lines $x=a$ and $x=b$.
h2 1. អាំងតេក្រាលកំណត់ ¦ Definite integrals
h1 1.1 គណនាផ្ទៃក្រឡាតាមវិធីបំបែកជាចតុកោណកែង ¦ Calculating an area by cutting it into rectangles
ex 1 $f$ ជាអនុគមន៍ជាប់ និងមិនអវិជ្ជមានលើចន្លោះ $[0,\ 1]$ ហើយកំណត់ដោយ $y=f(x)=x^2+1$ និងមានក្រាប $C$។ គណនាតម្លៃប្រហែលនៃផ្ទៃក្រឡាផ្នែកប្លង់ដែលខណ្ឌដោយក្រាប $C$ និងអ័ក្សអាប់ស៊ីសត្រូវនឹងចន្លោះ $[0,\ 1]$ ដោយចែកចន្លោះនេះជា $n=4$ ចន្លោះស្មើៗគ្នា និងគណនាតាមផលបូកផ្ទៃក្រឡាចតុកោណកែងដែលឋិតនៅខាងក្រោមក្រាប $C$ (រូបទី $1$)។ ¦ $f$ is continuous and not negative on the interval $[0,\ 1]$. It is defined by $y=f(x)=x^2+1$ and its graph is $C$. Calculate an approximate value of the area bounded by the graph $C$ and the x-axis on $[0,\ 1]$: divide the interval into $n=4$ equal intervals and use the sum of the areas of the rectangles below the graph $C$ (figure $1$).
p គេចែកចន្លោះ $[0,\ 1]$ ជាបួនចន្លោះស្មើគ្នាដោយប្រើចំណុច $x_0=0$ , $x_1=\frac{1}{4}$ , $x_2=\frac{1}{2}$ , $x_3=\frac{3}{4}$ , $x_4=1$។ ¦ Divide the interval $[0,\ 1]$ into four equal intervals with the points $x_0=0$ , $x_1=\frac{1}{4}$ , $x_2=\frac{1}{2}$ , $x_3=\frac{3}{4}$ , $x_4=1$.
p ប្រវែងនៃចន្លោះតូចនីមួយៗគឺ $\Delta x=\frac{1-0}{4}=\frac{1}{4}$។ គេសង់ចតុកោណកែងបួនដែលមានទទឹង $\Delta x=\frac{1-0}{4}=\frac{1}{4}$ និងបណ្តោយរៀងគ្នា $f(x_0)$ , $f(x_1)$ , $f(x_2)$ និង $f(x_3)$។ ផលបូកនៃផ្ទៃក្រឡាចតុកោណកែងទាំងបួន៖ ¦ The length of each small interval is $\Delta x=\frac{1-0}{4}=\frac{1}{4}$. Draw four rectangles with the width $\Delta x=\frac{1-0}{4}=\frac{1}{4}$ and the lengths $f(x_0)$ , $f(x_1)$ , $f(x_2)$ and $f(x_3)$. The sum of the areas of the four rectangles is:
L S_4=f(x_0)\Delta x+f(x_1)\Delta x ; \quad+f(x_2)\Delta x+f(x_3)\Delta x ; \footnotesize=f(0)\Delta x+f\left(\frac{1}{4}\right)\Delta x+f\left(\frac{1}{2}\right)\Delta x+f\left(\frac{3}{4}\right)\Delta x ; \footnotesize=[0^2+1]\left(\frac{1}{4}\right)+\left[\left(\frac{1}{4}\right)^2+1\right]\left(\frac{1}{4}\right) ; \footnotesize\quad+\left[\left(\frac{1}{2}\right)^2+1\right]\left(\frac{1}{4}\right)+\left[\left(\frac{3}{4}\right)^2+1\right]\left(\frac{1}{4}\right) ; =\frac{1}{4}+\frac{17}{64}+\frac{20}{64}+\frac{25}{64} ; =\frac{16+17+20+25}{64}=\frac{78}{64}=1.21875
p ដូចនេះ $S_4=1.21875$ ជាតម្លៃប្រហែលខ្វះបន្តិចនៃផ្ទៃក្រឡាផ្នែកប្លង់ដែលខណ្ឌដោយក្រាប $C$ តាង $y=f(x)=x^2+1$ និងអ័ក្សអាប់ស៊ីសត្រូវនឹងចន្លោះ $[0,\ 1]$។ ¦ So $S_4=1.21875$ is an approximate value, a little too small, of the area bounded by the graph $C$ of $y=f(x)=x^2+1$ and the x-axis on the interval $[0,\ 1]$.
row @f1 @f2
ex 2 $f$ ជាអនុគមន៍ជាប់ និងមិនអវិជ្ជមានលើចន្លោះ $[0,\ 1]$ ហើយកំណត់ដោយ $y=f(x)=x^2+1$ និងមានក្រាប $C$។ គណនាតម្លៃប្រហែលនៃផ្ទៃក្រឡាផ្នែកប្លង់ដែលខណ្ឌដោយក្រាប $C$ និងអ័ក្សអាប់ស៊ីសត្រូវនឹងចន្លោះ $[0,\ 1]$ ដោយចែកចន្លោះនេះជា $n=4$ ចន្លោះស្មើៗគ្នា និងគណនាតាមផលបូកផ្ទៃក្រឡាចតុកោណកែងដែលឋិតនៅខាងលើក្រាប $C$ (រូបទី $2$)។ ¦ $f$ is continuous and not negative on the interval $[0,\ 1]$. It is defined by $y=f(x)=x^2+1$ and its graph is $C$. Calculate an approximate value of the area bounded by the graph $C$ and the x-axis on $[0,\ 1]$: divide the interval into $n=4$ equal intervals and use the sum of the areas of the rectangles above the graph $C$ (figure $2$).
p គេចែកចន្លោះ $[0,\ 1]$ ជាបួនចន្លោះស្មើគ្នាដោយប្រើចំណុច $x_0=0$ , $x_1=\frac{1}{4}$ , $x_2=\frac{1}{2}$ , $x_3=\frac{3}{4}$ , $x_4=1$។ ប្រវែងនៃចន្លោះតូចនីមួយៗគឺ $\Delta x=\frac{1-0}{4}=\frac{1}{4}$។ ¦ Divide the interval $[0,\ 1]$ into four equal intervals with the points $x_0=0$ , $x_1=\frac{1}{4}$ , $x_2=\frac{1}{2}$ , $x_3=\frac{3}{4}$ , $x_4=1$. The length of each small interval is $\Delta x=\frac{1-0}{4}=\frac{1}{4}$.
p គេសង់ចតុកោណកែងបួនដែលមានទទឹង $\Delta x=\frac{1-0}{4}=\frac{1}{4}$ និងបណ្តោយរៀងគ្នា $f(x_1)$ , $f(x_2)$ , $f(x_3)$ និង $f(x_4)$។ ផលបូកនៃផ្ទៃក្រឡាចតុកោណកែងទាំងបួន៖ ¦ Draw four rectangles with the width $\Delta x=\frac{1-0}{4}=\frac{1}{4}$ and the lengths $f(x_1)$ , $f(x_2)$ , $f(x_3)$ and $f(x_4)$. The sum of the areas of the four rectangles is:
L S_4=f(x_1)\Delta x+f(x_2)\Delta x ; \quad+f(x_3)\Delta x+f(x_4)\Delta x ; \footnotesize=f\left(\frac{1}{4}\right)\Delta x+f\left(\frac{1}{2}\right)\Delta x+f\left(\frac{3}{4}\right)\Delta x+f(1)\Delta x ; \footnotesize=\left[\left(\frac{1}{4}\right)^2+1\right]\left(\frac{1}{4}\right)+\left[\left(\frac{1}{2}\right)^2+1\right]\left(\frac{1}{4}\right) ; \footnotesize\quad+\left[\left(\frac{3}{4}\right)^2+1\right]\left(\frac{1}{4}\right)+[(1)^2+1]\left(\frac{1}{4}\right) ; =\frac{17}{64}+\frac{20}{64}+\frac{25}{64}+\frac{1}{2} ; =\frac{17+20+25+32}{64}=\frac{94}{64}=1.46875
p ដូចនេះ $S_4=1.46875$ ជាតម្លៃប្រហែលលើសបន្តិចនៃផ្ទៃក្រឡាផ្នែកប្លង់ដែលខណ្ឌដោយក្រាប $C$ តាង $y=f(x)=x^2+1$ និងអ័ក្សអាប់ស៊ីសត្រូវនឹងចន្លោះ $[0,\ 1]$។ ¦ So $S_4=1.46875$ is an approximate value, a little too large, of the area bounded by the graph $C$ of $y=f(x)=x^2+1$ and the x-axis on the interval $[0,\ 1]$.
ex 3 $f$ ជាអនុគមន៍ជាប់ និងមិនអវិជ្ជមានលើចន្លោះ $[0,\ 1]$ ហើយកំណត់ដោយ $y=f(x)=x^2+1$ និងមានក្រាប $(C)$។ គណនាតម្លៃប្រហែលនៃផ្ទៃក្រឡាផ្នែកប្លង់ដែលខណ្ឌដោយក្រាប $(C)$ និងអ័ក្សអាប់ស៊ីសត្រូវនឹងចន្លោះ $[0,\ 1]$ ដោយចែកចន្លោះនេះជា $n=4$ ចន្លោះស្មើៗគ្នា និងគណនាតាមផលបូកផ្ទៃក្រឡាចតុកោណកែង (ដូចរូបទី $3$)។ ¦ $f$ is continuous and not negative on the interval $[0,\ 1]$. It is defined by $y=f(x)=x^2+1$ and its graph is $(C)$. Calculate an approximate value of the area bounded by the graph $(C)$ and the x-axis on $[0,\ 1]$: divide the interval into $n=4$ equal intervals and use the sum of the areas of the rectangles (as in figure $3$).
@f3
p គេចែកចន្លោះ $[0,\ 1]$ ជាបួនចន្លោះស្មើគ្នាដោយចំណុច $x_0=0$ , $x_1=\frac{1}{4}$ , $x_2=\frac{1}{2}$ , $x_3=\frac{3}{4}$ , $x_4=1$។ ប្រវែងនៃចន្លោះតូចនីមួយៗគឺ $\Delta x=\frac{1-0}{4}=\frac{1}{4}$។ ¦ Divide the interval $[0,\ 1]$ into four equal intervals with the points $x_0=0$ , $x_1=\frac{1}{4}$ , $x_2=\frac{1}{2}$ , $x_3=\frac{3}{4}$ , $x_4=1$. The length of each small interval is $\Delta x=\frac{1-0}{4}=\frac{1}{4}$.
p គេជ្រើសរើសតម្លៃ $c_1$ , $c_2$ , $c_3$ , $c_4$ ដែលជាតម្លៃកណ្តាលនៃចន្លោះនីមួយៗ៖ ¦ Choose the values $c_1$ , $c_2$ , $c_3$ , $c_4$ in the middle of each interval:
L c_1=\frac{0+\frac{1}{4}}{2}=\frac{1}{8} ; c_2=\frac{\frac{1}{4}+\frac{2}{4}}{2}=\frac{3}{8} ; c_3=\frac{\frac{2}{4}+\frac{3}{4}}{2}=\frac{5}{8} ; c_4=\frac{\frac{3}{4}+1}{2}=\frac{7}{8}
p គេសង់ចតុកោណកែងបួនដែលមានទទឹង $\Delta x=\frac{1-0}{4}=\frac{1}{4}$ និងបណ្តោយរៀងគ្នា $f(c_1)$ , $f(c_2)$ , $f(c_3)$ និង $f(c_4)$ ផលបូកនៃផ្ទៃក្រឡាចតុកោណកែងទាំងនោះគឺ ¦ Draw four rectangles with the width $\Delta x=\frac{1-0}{4}=\frac{1}{4}$ and the lengths $f(c_1)$ , $f(c_2)$ , $f(c_3)$ and $f(c_4)$. The sum of the areas of these rectangles is
L S_4=f(c_1)\Delta x+f(c_2)\Delta x ; \quad+f(c_3)\Delta x+f(c_4)\Delta x ; \footnotesize=f\left(\frac{1}{8}\right)\Delta x+f\left(\frac{3}{8}\right)\Delta x+f\left(\frac{5}{8}\right)\Delta x+f\left(\frac{7}{8}\right)\Delta x ; \footnotesize=\left[\left(\frac{1}{8}\right)^2+1\right]\left(\frac{1}{4}\right)+\left[\left(\frac{3}{8}\right)^2+1\right]\left(\frac{1}{4}\right) ; \footnotesize\quad+\left[\left(\frac{5}{8}\right)^2+1\right]\left(\frac{1}{4}\right)+\left[\left(\frac{7}{8}\right)^2+1\right]\left(\frac{1}{4}\right) ; =\frac{65}{256}+\frac{73}{256}+\frac{89}{256}+\frac{113}{256} ; =\frac{65+73+89+113}{256}=\frac{340}{256}=1.328125
p ដូចនេះ $S_4=1.328125$ ជាតម្លៃប្រហែលនៃផ្ទៃក្រឡានៃប្លង់ដែលខណ្ឌដោយក្រាបតាង $y=f(x)=x^2+1$ និងអ័ក្សអាប់ស៊ីសត្រូវនឹងចន្លោះ $[0,\ 1]$។ ¦ So $S_4=1.328125$ is an approximate value of the area bounded by the graph of $y=f(x)=x^2+1$ and the x-axis on the interval $[0,\ 1]$.
// book: F(1) − F(0) = 4/3 = 1.3333
note ព្រីមីទីវនៃ $y=x^2+1$ គឺ $F(x)=\frac{x^3}{3}+x+C$ ដែល $C\in\mathbb{R}$ ¦ The antiderivatives of $y=x^2+1$ are $F(x)=\frac{x^3}{3}+x+C$ where $C\in\mathbb{R}$
l គេបាន $F(1)-F(0)=\frac{4}{3}\approx1.3333$ ¦ We get $F(1)-F(0)=\frac{4}{3}\approx1.3333$
l គេសង្កេតឃើញថា $S_4\approx F(1)-F(0)$។ ¦ We see that $S_4\approx F(1)-F(0)$.
h1 1.2 ផ្ទៃក្រឡាតាមអាំងតេក្រាលកំណត់ ¦ Area with the definite integral
row @f4 @f5
p អនុគមន៍ $y=f(x)$ ជាអនុគមន៍ជាប់ និងមានតម្លៃវិជ្ជមានលើចន្លោះ $[a,\ b]$។ គណនាផ្ទៃក្រឡាផ្នែកប្លង់ដែលខណ្ឌដោយក្រាបតាង $y=f(x)$ អ័ក្សអាប់ស៊ីស បន្ទាត់ឈរ $x=a$ និង $x=b$។ ¦ The function $y=f(x)$ is continuous and has positive values on the interval $[a,\ b]$. Calculate the area bounded by the graph of $y=f(x)$, the x-axis and the vertical lines $x=a$ and $x=b$.
p – គេចែកអង្កត់ $[a,\ b]$ ជា $n$ ចំណែកស្មើគ្នាដោយស្វ៊ីតចំណុច ¦ – Divide the segment $[a,\ b]$ into $n$ equal parts with a sequence of points
// book: (i = 0, 1, 2, 3, …, n); x with the number −1 does not exist
L \small a=x_0\lt x_1\lt x_2\lt\dots\lt x_{n-1}\lt x_n=b
l ដែល $\Delta x=x_i-x_{i-1}=\frac{b-a}{n}$ ¦ where $\Delta x=x_i-x_{i-1}=\frac{b-a}{n}$
l $(i=1,\ 2,\ 3,\ \dots,\ n)$
p គេបានផលបូកនៃផ្ទៃក្រឡាចតុកោណកែងទាំងអស់គឺ ¦ The sum of the areas of all the rectangles is
L S_n=\Delta x\cdot f(x_1)+\Delta x\cdot f(x_2) ; \quad+\dots+\Delta x\cdot f(x_n) ; =[f(x_1)+f(x_2)+f(x_3) ; \quad+\dots+f(x_n)]\Delta x ; =\sum_{k=1}^nf(x_k)\cdot\Delta x
p $S_n$ ជាផលបូកផ្ទៃក្រឡានៃចតុកោណកែងដែលមានទទឹង $\Delta x$ និងបណ្តោយ $f(x_k)$ នៅលើ $[a,\ b]$។ ¦ $S_n$ is the sum of the areas of the rectangles with the width $\Delta x$ and the length $f(x_k)$ on $[a,\ b]$.
p បើ $n\to+\infty$ នោះផលបូក $\sum_{k=1}^nf(x_k)\cdot\Delta x$ ខិតទៅរកចំនួនកំណត់ $S$ មួយ ដែលជាផ្ទៃក្រឡាផ្នែកប្លង់ខណ្ឌដោយក្រាបតាង $f$ អ័ក្សអាប់ស៊ីស បន្ទាត់ឈរ $x=a$ និង $x=b$ ¦ If $n\to+\infty$, the sum $\sum_{k=1}^nf(x_k)\cdot\Delta x$ approaches a fixed number $S$, which is the area bounded by the graph of $f$, the x-axis and the vertical lines $x=a$ and $x=b$
l ដូចនេះ $\lim_{n\to+\infty}S_n=S$។ ¦ So $\lim_{n\to+\infty}S_n=S$.
p តាង $\Delta S$ ជាផ្ទៃក្រឡានៅចន្លោះខ្សែកោង $C:\ y=f(x)$ និងអ័ក្សអាប់ស៊ីសដែលត្រូវនឹងកំណើន $\Delta x$ នៃអាប់ស៊ីស ¦ Let $\Delta S$ be the area between the curve $C:\ y=f(x)$ and the x-axis for an increase $\Delta x$ of $x$
p $\Delta S$ មានតម្លៃនៅចន្លោះផ្ទៃក្រឡាចតុកោណកែងក្នុង និងចតុកោណកែងក្រៅ ¦ $\Delta S$ lies between the area of the inner rectangle and that of the outer rectangle
l គេបាន $\Delta x\cdot f(x)\lt\Delta S\lt\Delta x\cdot f(x+\Delta x)$ ¦ We get $\Delta x\cdot f(x)\lt\Delta S\lt\Delta x\cdot f(x+\Delta x)$
@f6
l ឬ $f(x)\lt\frac{\Delta S}{\Delta x}\lt f(x+\Delta x)$ ¦ or $f(x)\lt\frac{\Delta S}{\Delta x}\lt f(x+\Delta x)$
p កាលណា $\Delta x$ ខិតទៅជិត $0$ គេបាន $\lim_{\Delta x\to0}f(x+\Delta x)=f(x)$ ¦ When $\Delta x$ approaches $0$ we get $\lim_{\Delta x\to0}f(x+\Delta x)=f(x)$
l ដូចនេះ $\lim_{\Delta x\to0}\frac{\Delta S}{\Delta x}=f(x)$ ឬ $S'(x)=f(x)$ ¦ So $\lim_{\Delta x\to0}\frac{\Delta S}{\Delta x}=f(x)$ or $S'(x)=f(x)$
p $S'(x)=f(x)$ មានន័យថា $S(x)$ ជាព្រីមីទីវមួយនៃ $f(x)$ ¦ $S'(x)=f(x)$ means that $S(x)$ is an antiderivative of $f(x)$
p បើ $F(x)$ ជាព្រីមីទីវមួយនៃ $f(x)$ នោះ $S(x)=F(x)+c$ , $c\in\mathbb{R}$ ¦ If $F(x)$ is an antiderivative of $f(x)$, then $S(x)=F(x)+c$ , $c\in\mathbb{R}$
p ចំពោះ $x=a$ , $S(a)=0$ ហើយ $0=F(a)+c$ ឬ $c=-F(a)$ ¦ For $x=a$ , $S(a)=0$, so $0=F(a)+c$ or $c=-F(a)$
l គេបាន $S(x)=F(x)-F(a)$ ¦ We get $S(x)=F(x)-F(a)$
p បើ $x$ ប្រែប្រួលពី $a$ ទៅ $b$ នោះ $S=F(b)-F(a)$ ជាផ្ទៃក្រឡានៅចន្លោះខ្សែកោង $C:\ y=f(x)$ និងអ័ក្សអាប់ស៊ីសត្រូវនឹង $x\in[a,\ b]$។ ¦ If $x$ goes from $a$ to $b$, then $S=F(b)-F(a)$ is the area between the curve $C:\ y=f(x)$ and the x-axis for $x\in[a,\ b]$.
p ដូចនេះ $\lim_{n\to+\infty}S_n=S=F(b)-F(a)$ គេកំណត់តាងផលដក $F(b)-F(a)=\int_a^bf(x)\,dx$ ហៅថា អាំងតេក្រាលកំណត់ពី $a$ ទៅ $b$ នៃ $y=f(x)$។ ¦ So $\lim_{n\to+\infty}S_n=S=F(b)-F(a)$. The difference is written $F(b)-F(a)=\int_a^bf(x)\,dx$ and is called the definite integral of $y=f(x)$ from $a$ to $b$.
boxt និយមន័យ ¦ Definition || $f$ ជាអនុគមន៍ជាប់លើចន្លោះ $[a,\ b]$។ ¦ $f$ is a continuous function on the interval $[a,\ b]$. || $\int_a^bf(x)\,dx=F(b)-F(a)$ ហៅថា អាំងតេក្រាលកំណត់ពី $a$ ទៅ $b$ នៃ $y=f(x)$។ ¦ $\int_a^bf(x)\,dx=F(b)-F(a)$ is called the definite integral of $y=f(x)$ from $a$ to $b$.
boxt ផ្ទៃក្រឡា ¦ Area || $f$ ជាអនុគមន៍ជាប់ និងវិជ្ជមាន ឬ $0$ លើចន្លោះ $[a,\ b]$។ ផ្ទៃក្រឡាខណ្ឌដោយខ្សែកោង $C$ តាង $f$ អ័ក្សអាប់ស៊ីស បន្ទាត់ឈរ $x=a$ និង $x=b$ កំណត់ដោយ ¦ $f$ is continuous and positive or $0$ on the interval $[a,\ b]$. The area bounded by the curve $C$ of $f$, the x-axis and the vertical lines $x=a$ and $x=b$ is || $S=\int_a^bf(x)\,dx=[F(x)]_a^b=F(b)-F(a)$
model 1 ដោយប្រើនិយមន័យខាងលើ គណនា $I=\int_0^1x^2\,dx$។ ¦ Use the definition above to calculate $I=\int_0^1x^2\,dx$.
// book: [x²/3] in place of [x³/3]
ans $\int_0^1x^2\,dx=\left[\frac{x^3}{3}\right]_0^1=\frac{1}{3}$
model 2 រកផ្ទៃក្រឡានៃផ្នែកប្លង់ខណ្ឌដោយខ្សែកោង $C:\ y=\frac{1}{x}$ អ័ក្សអាប់ស៊ីស បន្ទាត់ឈរ $x=1$ និង $x=e$។ ¦ Find the area bounded by the curve $C:\ y=\frac{1}{x}$, the x-axis and the vertical lines $x=1$ and $x=e$.
ans
L S=\int_1^e\frac{1}{x}\,dx=\Big[\ln|x|\Big]_1^e ; =\ln e-\ln1=1
l $S=1$ ឯកតាផ្ទៃក្រឡា។ ¦ $S=1$ unit of area.
h2 2. ផ្ទៃក្រឡានៃផ្នែកប្លង់ ¦ Area of a part of the plane
h1 2.1 ផ្ទៃក្រឡាខណ្ឌដោយក្រាបតាងអនុគមន៍ អ័ក្សអាប់ស៊ីស និងបន្ទាត់ឈរ ¦ Area bounded by the graph of a function, the x-axis and vertical lines
ex 1 គណនាផ្ទៃក្រឡាផ្នែកប្លង់ខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=f(x)=4-x^2$ និងអ័ក្សអាប់ស៊ីសត្រូវនឹងចន្លោះ $[-2,\ 2]$។ ¦ Calculate the area bounded by the graph of the function $y=f(x)=4-x^2$ and the x-axis on the interval $[-2,\ 2]$.
@f7
p ចំពោះគ្រប់ $x\in[-2,\ 2]$ , $f(x)=4-x^2\ge0$ នោះផ្ទៃក្រឡា ¦ For every $x\in[-2,\ 2]$ , $f(x)=4-x^2\ge0$, so the area is
L A=\int_{-2}^2f(x)\,dx=\int_{-2}^2(4-x^2)\,dx ; =\left[4x-\frac{x^3}{3}\right]_{-2}^2 ; =4\times2-\frac{8}{3}+8-\frac{8}{3}=\frac{32}{3}
l ដូចនេះ ផ្ទៃក្រឡា $S=\frac{32}{3}$ ឯកតាផ្ទៃក្រឡា។ ¦ So the area is $S=\frac{32}{3}$ units of area.
note បើគេមានអនុគមន៍ $y=f(x)\le0$ និងជាប់លើចន្លោះ $[a,\ b]$ នោះគ្រប់ $x\in[a,\ b]$ , $-f(x)\ge0$។ គេបានផ្ទៃក្រឡាខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=f(x)$ និងអ័ក្សអាប់ស៊ីសត្រូវនឹងចន្លោះ $[a,\ b]$ គឺ $S=-\int_a^bf(x)\,dx$។ ¦ If a function $y=f(x)\le0$ is continuous on the interval $[a,\ b]$, then $-f(x)\ge0$ for every $x\in[a,\ b]$. The area bounded by the graph of $y=f(x)$ and the x-axis on the interval $[a,\ b]$ is $S=-\int_a^bf(x)\,dx$.
ex 2 គណនាផ្ទៃក្រឡាផ្នែកប្លង់ខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=-\sqrt{x-2}$ និងអ័ក្សអាប់ស៊ីសលើចន្លោះ $[2,\ 6]$។ ផ្ទៃក្រឡា $S$ ដែលត្រូវគណនានោះគឺ ¦ Calculate the area bounded by the graph of the function $y=-\sqrt{x-2}$ and the x-axis on the interval $[2,\ 6]$. The area $S$ is
@f8
L S=-\int_2^6(-\sqrt{x-2})\,dx ; =\int_2^6\sqrt{x-2}\,dx ; =\int_2^6(x-2)^{\frac{1}{2}}(x-2)'\,dx ; =\left[\frac{(x-2)^{\frac{1}{2}+1}}{\frac{1}{2}+1}\right]_2^6=\left[\frac{2(x-2)^{\frac{3}{2}}}{3}\right]_2^6 ; =\frac{2}{3}\left(4^{\frac{3}{2}}-0\right)=\frac{16}{3}
l ដូចនេះ ផ្ទៃក្រឡា $S=\frac{16}{3}$ ឯកតាផ្ទៃក្រឡា។ ¦ So the area is $S=\frac{16}{3}$ units of area.
box បើអនុគមន៍ $y=f(x)$ ជាប់លើចន្លោះ $[a,\ b]$ នោះផ្ទៃក្រឡានៃផ្នែកប្លង់ដែលខណ្ឌដោយខ្សែកោង អ័ក្សអាប់ស៊ីស បន្ទាត់ឈរ $x=a$ និង $x=b$ កំណត់ដោយ ¦ If the function $y=f(x)$ is continuous on the interval $[a,\ b]$, the area bounded by the curve, the x-axis and the vertical lines $x=a$ and $x=b$ is || $S=\int_a^bf(x)\,dx$ បើ $f(x)\ge0$ ¦ $S=\int_a^bf(x)\,dx$ if $f(x)\ge0$ || ឬ $S=-\int_a^bf(x)\,dx$ បើ $f(x)\le0$។ ¦ or $S=-\int_a^bf(x)\,dx$ if $f(x)\le0$.
@f9
model - គណនាផ្ទៃក្រឡាខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=4-x^2$ និងអ័ក្សអាប់ស៊ីសត្រូវនឹងចន្លោះ $[-2,\ 3]$។ ¦ Calculate the area bounded by the graph of the function $y=4-x^2$ and the x-axis on the interval $[-2,\ 3]$.
@fa
ans ក្រាប $C$ តាង $y=4-x^2$ កាត់អ័ក្សអាប់ស៊ីសត្រង់ $x=-2$ និង $x=2$។ គេបាន ¦ The graph $C$ of $y=4-x^2$ cuts the x-axis at $x=-2$ and $x=2$. We get
L S=\int_{-2}^2(4-x^2)\,dx-\int_2^3(4-x^2)\,dx ; =\left[4x-\frac{x^3}{3}\right]_{-2}^2-\left[4x-\frac{x^3}{3}\right]_2^3 ; =8-\frac{8}{3}+8-\frac{8}{3}-12+\frac{27}{3}+8-\frac{8}{3} ; =13
l ដូចនេះ ផ្ទៃក្រឡា $S=13$ ឯកតាផ្ទៃក្រឡា។ ¦ So the area is $S=13$ units of area.
do -
- គណនាផ្ទៃក្រឡានៃផ្នែកប្លង់ដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=x^2+3x+2$ និងអ័ក្សអាប់ស៊ីសត្រូវនឹងចន្លោះ $[-3,\ 0]$។ ¦ Calculate the area bounded by the graph of the function $y=x^2+3x+2$ and the x-axis on the interval $[-3,\ 0]$.
- គណនាផ្ទៃក្រឡានៃផ្នែកប្លង់ដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=\frac{3}{x+2}$ និងអ័ក្សអាប់ស៊ីសត្រូវនឹងចន្លោះ $[-1,\ 3]$។ ¦ Calculate the area bounded by the graph of the function $y=\frac{3}{x+2}$ and the x-axis on the interval $[-1,\ 3]$.
h1 2.2 ផ្ទៃក្រឡាខណ្ឌដោយក្រាបពីរ ¦ Area bounded by two graphs
ex - គណនាផ្ទៃក្រឡានៃផ្នែកប្លង់ដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=f(x)=4-\frac{x^2}{2}$ និង $y=g(x)=x$ , $0\le x\le2$។ ¦ Calculate the area bounded by the graphs of the functions $y=f(x)=4-\frac{x^2}{2}$ and $y=g(x)=x$ , $0\le x\le2$.
row @b1 @b2 @b3
p តាមក្រាប គេបានផ្ទៃក្រឡាខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=f(x)=4-\frac{x^2}{2}$ និង $y=g(x)=x$ , $0\le x\le2$ ស្មើនឹងផ្ទៃក្រឡាខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=f(x)=4-\frac{x^2}{2}$ និងអ័ក្ស $x'ox$ ដកនឹងផ្ទៃក្រឡាខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=g(x)=x$ និងអ័ក្ស $x'ox$។ ¦ The graphs show that the area bounded by the graphs of $y=f(x)=4-\frac{x^2}{2}$ and $y=g(x)=x$ , $0\le x\le2$ equals the area bounded by the graph of $y=f(x)=4-\frac{x^2}{2}$ and the axis $x'ox$ minus the area bounded by the graph of $y=g(x)=x$ and the axis $x'ox$.
L A=\int_0^2[f(x)-g(x)]\,dx ; =\int_0^2\left[\left(4-\frac{x^2}{2}\right)-x\right]\,dx ; =\left[4x-\frac{x^3}{6}-\frac{x^2}{2}\right]_0^2 ; =8-\frac{8}{6}-2=\frac{14}{3}
l $A=\frac{14}{3}$ ឯកតាផ្ទៃក្រឡា។ ¦ $A=\frac{14}{3}$ units of area.
L A_1=\int_0^2f(x)\,dx=\int_0^2\left(4-\frac{x^2}{2}\right)\,dx ; =\left[4x-\frac{x^3}{6}\right]_0^2=8-\frac{8}{6}=\frac{20}{3}
l $A_1=\frac{20}{3}$ ឯកតាផ្ទៃក្រឡា។ ¦ $A_1=\frac{20}{3}$ units of area.
L A_2=\int_0^2g(x)\,dx=\int_0^2x\,dx ; =\left[\frac{x^2}{2}\right]_0^2=2
l $A_2=2$ ឯកតាផ្ទៃក្រឡា។ ¦ $A_2=2$ units of area.
p នោះ ¦ Then
L A_1-A_2=\int_0^2f(x)\,dx-\int_0^2g(x)\,dx ; =\frac{20}{3}-2=\frac{14}{3}=A
p ដូចនេះ ¦ So
L A=\int_0^2[f(x)-g(x)]\,dx ; =\int_0^2f(x)\,dx-\int_0^2g(x)\,dx=\frac{14}{3}
l $\frac{14}{3}$ ឯកតាផ្ទៃក្រឡា។ ¦ $\frac{14}{3}$ units of area.
box បើ $f$ និង $g$ ជាអនុគមន៍ជាប់លើចន្លោះ $[a,\ b]$ នោះគេបានផ្ទៃក្រឡានៅចន្លោះខ្សែកោង តាងអនុគមន៍ទាំងពីរ កំណត់ដោយ $S=\int_a^b[f(x)-g(x)]\,dx$ ដែល $f(x)\ge g(x)$។ ¦ If $f$ and $g$ are continuous functions on the interval $[a,\ b]$, the area between the curves of the two functions is $S=\int_a^b[f(x)-g(x)]\,dx$ where $f(x)\ge g(x)$. || បើក្រាបតាង $f$ និង $g$ ប្រសព្វគ្នាត្រង់ $x=a$ និង $x=b$ នោះ គេបានផ្ទៃក្រឡានៃផ្នែកប្លង់ដែលនៅចន្លោះខ្សែកោងទាំងពីរគឺ $S=\int_a^b[g(x)-f(x)]\,dx$ , ដែល $f(x)\le g(x)$។ ¦ If the graphs of $f$ and $g$ meet at $x=a$ and $x=b$, the area between the two curves is $S=\int_a^b[g(x)-f(x)]\,dx$ , where $f(x)\le g(x)$.
row @b4 @b5
model 1 គណនាផ្ទៃក្រឡានៃផ្នែកប្លង់ដែលខណ្ឌដោយប៉ារ៉ាបូល $P:\ y=x^2+2x$ និងបន្ទាត់ $d:\ y=x+2$។ ¦ Calculate the area bounded by the parabola $P:\ y=x^2+2x$ and the line $d:\ y=x+2$.
@c1
ans សមីការអាប់ស៊ីសរវាង $P$ និង $d$ គឺ ¦ The equation for the abscissas of the common points of $P$ and $d$ is
L x^2+2x=x+2 ; x^2+x-2=0 ; x=1\ ,\ x=-2
p $P$ និង $d$ ប្រសព្វគ្នាត្រង់ $x=-2$ និង $x=1$ ហើយបន្ទាត់ $d$ ស្ថិតនៅពីខាងលើប៉ារ៉ាបូល $P$ ចំពោះគ្រប់ $x\in[-2,\ 1]$ គេបានផ្ទៃក្រឡាដែលកំណត់ដោយ $P$ និង $d$។ ¦ $P$ and $d$ meet at $x=-2$ and $x=1$, and the line $d$ is above the parabola $P$ for every $x\in[-2,\ 1]$. The area bounded by $P$ and $d$ is
L S=\int_{-2}^1[(x+2)-(x^2+2x)]\,dx ; =\int_{-2}^1(2-x-x^2)\,dx ; =\left[2x-\frac{x^2}{2}-\frac{x^3}{3}\right]_{-2}^1=\frac{9}{2}
l ដូចនេះ $S=\frac{9}{2}$ ឯកតាផ្ទៃក្រឡា។ ¦ So $S=\frac{9}{2}$ units of area.
model 2 គណនាផ្ទៃក្រឡាផ្នែកនៃប្លង់ដែលខណ្ឌដោយ $P:\ y=x^2-3x+2$ , $d:\ y=x-1$ បន្ទាត់ឈរ $x=0$ និង $x=2$។ ¦ Calculate the area bounded by $P:\ y=x^2-3x+2$ , $d:\ y=x-1$ and the vertical lines $x=0$ and $x=2$.
@c2
ans សមីការអាប់ស៊ីសនៃចំណុចប្រសព្វរវាង $P$ និង $d$ គឺ ¦ The equation for the abscissas of the common points of $P$ and $d$ is
L x^2-3x+2=x-1 ; x^2-4x+3=0 ; (x-1)(x-3)=0 ; x=1\ ,\ x=3
p ដូចនេះ ផ្ទៃក្រឡា $A$ គឺ ¦ So the area $A$ is
L A=\int_0^1(x^2-4x+3)\,dx ; \quad+\int_1^2(-x^2+4x-3)\,dx ; =\left[\frac{x^3}{3}-2x^2+3x\right]_0^1 ; \quad+\left[-\frac{x^3}{3}+2x^2-3x\right]_1^2 ; =\left(\frac{1}{3}-2+3\right) ; \small\quad+\left[\left(-\frac{8}{3}+8-6\right)-\left(-\frac{1}{3}+2-3\right)\right] ; =2
l ដូចនេះ ផ្ទៃក្រឡា $A=2$ ឯកតាផ្ទៃក្រឡា។ ¦ So the area is $A=2$ units of area.
do -
- គណនាផ្ទៃក្រឡានៃផ្នែកប្លង់ដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=x^3$ និង $y=x^2+1$ លើចន្លោះ $[-1,\ 1]$។ ¦ Calculate the area bounded by the graphs of the functions $y=x^3$ and $y=x^2+1$ on the interval $[-1,\ 1]$.
- គណនាផ្ទៃក្រឡានៃផ្នែកប្លង់ដែលខណ្ឌដោយក្រាបតាង $y=x^3$ និងបន្ទាត់ $y=4x$។ ¦ Calculate the area bounded by the graph of $y=x^3$ and the line $y=4x$.
sum • ផ្ទៃក្រឡា៖ $f$ ជាអនុគមន៍ជាប់ និងវិជ្ជមានឬ $0$ លើចន្លោះ $[a,\ b]$។ ផ្ទៃក្រឡាខណ្ឌដោយខ្សែកោង $C$ តាង $f$ អ័ក្សអាប់ស៊ីស បន្ទាត់ឈរ $x=a$ និង $x=b$ កំណត់ដោយ $S=\int_a^bf(x)\,dx=\Big[F(x)\Big]_a^b=F(b)-F(a)$។ ¦ • Area: $f$ is continuous and positive or $0$ on the interval $[a,\ b]$. The area bounded by the curve $C$ of $f$, the x-axis and the vertical lines $x=a$ and $x=b$ is $S=\int_a^bf(x)\,dx=\Big[F(x)\Big]_a^b=F(b)-F(a)$. || • បើអនុគមន៍ $y=f(x)$ ជាប់លើចន្លោះ $[a,\ b]$ នោះផ្ទៃក្រឡានៃផ្នែកប្លង់ដែលខណ្ឌដោយខ្សែកោង អ័ក្សអាប់ស៊ីស បន្ទាត់ឈរ $x=a$ និង $x=b$ កំណត់ដោយ $S=\int_a^bf(x)\,dx$ បើ $f(x)\ge0$ ឬ $S=-\int_a^bf(x)\,dx$ បើ $f(x)\le0$។ ¦ • If the function $y=f(x)$ is continuous on the interval $[a,\ b]$, the area bounded by the curve, the x-axis and the vertical lines $x=a$ and $x=b$ is $S=\int_a^bf(x)\,dx$ if $f(x)\ge0$ or $S=-\int_a^bf(x)\,dx$ if $f(x)\le0$. || • បើ $f$ និង $g$ ជាអនុគមន៍ជាប់លើចន្លោះ $[a,\ b]$ ដែល $f(x)\ge g(x)$ នោះគេបានផ្ទៃក្រឡានៅចន្លោះក្រាប តាងអនុគមន៍ទាំងពីរ បន្ទាត់ឈរ $x=a$ និង $x=b$ កំណត់ដោយ $S=\int_a^b[f(x)-g(x)]\,dx$។ ¦ • If $f$ and $g$ are continuous functions on the interval $[a,\ b]$ with $f(x)\ge g(x)$, the area between the graphs of the two functions and the vertical lines $x=a$ and $x=b$ is $S=\int_a^b[f(x)-g(x)]\,dx$. || • បើក្រាបតាងអនុគមន៍ $f$ និង $g$ ប្រសព្វគ្នាត្រង់ $x=a$ និង $x=b$ នោះគេបានផ្ទៃក្រឡានៅចន្លោះក្រាបទាំងពីរគឺ $S=\int_a^b[g(x)-f(x)]\,dx$ ដែល $g(x)\ge f(x)$។ ¦ • If the graphs of the functions $f$ and $g$ meet at $x=a$ and $x=b$, the area between the two graphs is $S=\int_a^b[g(x)-f(x)]\,dx$ where $g(x)\ge f(x)$.
q
* ដោយប្រើនិយមន័យគណនាអាំងតេក្រាលខាងក្រោម៖ ¦ Use the definition to calculate the integrals below:
- $\int_0^23x\,dx$
- $\int_2^44x\,dx$
- $\int_0^2x^2\,dx$
- $\int_0^2(x^2-5x)\,dx$
- $\int_1^2x^2\,dx$
* គណនាតម្លៃប្រហែលនៃផ្ទៃក្រឡាដែលខណ្ឌដោយក្រាបតាង $y=f(x)$ និងអ័ក្ស $x'ox$ លើចន្លោះ $[a,\ b]$ ដែល៖ ¦ Calculate an approximate value of the area bounded by the graph of $y=f(x)$ and the axis $x'ox$ on the interval $[a,\ b]$, where:
- $f(x)=9-x^2$ ដែល $[a,\ b]=[-3,\ 2]$ , $n=5$ ¦ $f(x)=9-x^2$ where $[a,\ b]=[-3,\ 2]$ , $n=5$
- $f(x)=\frac{1}{x+2}$ ដែល $[a,\ b]=[-1,\ 3]$ , $n=4$។ ¦ $f(x)=\frac{1}{x+2}$ where $[a,\ b]=[-1,\ 3]$ , $n=4$.
* គណនាផ្ទៃក្រឡាខណ្ឌដោយក្រាបតាងអនុគមន៍ និងអ័ក្សអាប់ស៊ីសលើចន្លោះដែលឱ្យ៖ ¦ Calculate the area bounded by the graph of the function and the x-axis on the given interval:
- $f(x)=x^2$ ដែល $x\in[1,\ 3]$ ¦ $f(x)=x^2$ where $x\in[1,\ 3]$
- $f(x)=x^2+2x-3$ ដែល $x\in[1,\ 3]$ ¦ $f(x)=x^2+2x-3$ where $x\in[1,\ 3]$
- $f(x)=2-x^3$ ដែល $x\in[-3,\ -2]$ ¦ $f(x)=2-x^3$ where $x\in[-3,\ -2]$
- $f(x)=\frac{3}{2x+1}$ ដែល $x\in[0,\ 2]$។ ¦ $f(x)=\frac{3}{2x+1}$ where $x\in[0,\ 2]$.
* គណនាផ្ទៃក្រឡាដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ទាំងពីរ៖ ¦ Calculate the area bounded by the graphs of the two functions:
- $f(x)=x^2+2$ និង $g(x)=x$ , $x\in[2,\ 5]$ ¦ $f(x)=x^2+2$ and $g(x)=x$ , $x\in[2,\ 5]$
- $f(x)=x^2$ និង $g(x)=x^3$ , $x\in[0,\ 1]$ ¦ $f(x)=x^2$ and $g(x)=x^3$ , $x\in[0,\ 1]$
- $f(x)=\sqrt{2x+1}$ និង $g(x)=3x+2$ , $x\in[0,\ 2]$ ¦ $f(x)=\sqrt{2x+1}$ and $g(x)=3x+2$ , $x\in[0,\ 2]$
- $f(x)=e^{x-1}$ និង $g(x)=x$ , $x\in[1,\ 4]$។ ¦ $f(x)=e^{x-1}$ and $g(x)=x$ , $x\in[1,\ 4]$.
* គណនាផ្ទៃក្រឡាខណ្ឌដោយខ្សែកោងតាងអនុគមន៍ $x=y^2$ និង $y=x-2$។ ¦ Calculate the area bounded by the curves $x=y^2$ and $y=x-2$.
* គណនាផ្ទៃក្រឡាខណ្ឌដោយខ្សែកោងតាងអនុគមន៍ $y=f(x)$ និង $y=g(x)=\sqrt{2-x}$ និង $x'ox$។ ¦ Calculate the area bounded by the curves of the functions $y=f(x)$ and $y=g(x)=\sqrt{2-x}$ and the axis $x'ox$.
* គណនាផ្ទៃក្រឡាខណ្ឌដោយខ្សែកោងតាងអនុគមន៍ $y=f(x)=\frac{1}{x+1}$ និង $y=g(x)=e^{0.7x}$ និង $x\in[0,\ 4]$។ ¦ Calculate the area bounded by the curves of the functions $y=f(x)=\frac{1}{x+1}$ and $y=g(x)=e^{0.7x}$ with $x\in[0,\ 4]$.
`({f1,f2,f3,f4,f5,f6,f7,f8,f9,fa,b1,b2,b3,b4,b5,c1,c2}));
}

;
/* ---------- Answers to grade 12, chapter 4 lesson 1, book 12a pages 64-75 ---------- */
{
const M=s=>MA({raw:[s.raw[0].replace(/\\(int|sum|lim)(?![a-z])/g,'\\displaystyle\\$1')]});
answers('g12-integral',M`
do
*
k1 $x^2+3x+2=(x+1)(x+2)$ ស្មើ $0$ ត្រង់ $x=-2$ និង $x=-1$ ¦ $x^2+3x+2=(x+1)(x+2)$ is $0$ at $x=-2$ and $x=-1$
l $y\ge0$ លើ $[-3,\ -2]$ និង $[-1,\ 0]$ ហើយ $y\le0$ លើ $[-2,\ -1]$ ¦ $y\ge0$ on $[-3,\ -2]$ and $[-1,\ 0]$, and $y\le0$ on $[-2,\ -1]$
l ព្រីមីទីវ៖ $F(x)=\frac{x^3}{3}+\frac{3x^2}{2}+2x$ ¦ Antiderivative: $F(x)=\frac{x^3}{3}+\frac{3x^2}{2}+2x$
L F(-3)=-\frac{3}{2} ; F(-2)=-\frac{2}{3} ; F(-1)=-\frac{5}{6} ; F(0)=0
L S=[F(-2)-F(-3)] ; \quad-[F(-1)-F(-2)] ; \quad+[F(0)-F(-1)] ; =\frac{5}{6}+\frac{1}{6}+\frac{5}{6}=\frac{11}{6}
l ដូចនេះ $S=\frac{11}{6}$ ឯកតាផ្ទៃក្រឡា។ ¦ So $S=\frac{11}{6}$ units of area.
k2 $\frac{3}{x+2}\gt0$ លើ $[-1,\ 3]$ ¦ $\frac{3}{x+2}\gt0$ on $[-1,\ 3]$
L S=\int_{-1}^3\frac{3}{x+2}\,dx=\Big[3\ln|x+2|\Big]_{-1}^3 ; =3\ln5-3\ln1=3\ln5
l ដូចនេះ $S=3\ln5\approx4.83$ ឯកតាផ្ទៃក្រឡា។ ¦ So $S=3\ln5\approx4.83$ units of area.
*
k1 លើ $[-1,\ 1]$៖ $x^3\le1\le x^2+1$ ¦ On $[-1,\ 1]$: $x^3\le1\le x^2+1$
L S=\int_{-1}^1(x^2+1-x^3)\,dx ; =\left[\frac{x^3}{3}+x-\frac{x^4}{4}\right]_{-1}^1 ; =\left(\frac{1}{3}+1-\frac{1}{4}\right)-\left(-\frac{1}{3}-1-\frac{1}{4}\right) ; =\frac{8}{3}
l ដូចនេះ $S=\frac{8}{3}$ ឯកតាផ្ទៃក្រឡា។ ¦ So $S=\frac{8}{3}$ units of area.
k2 $x^3=4x$ គឺ $x(x-2)(x+2)=0$ នោះ $x=-2$ , $x=0$ , $x=2$ ¦ $x^3=4x$ is $x(x-2)(x+2)=0$, so $x=-2$ , $x=0$ , $x=2$
l $x^3\ge4x$ លើ $[-2,\ 0]$ និង $x^3\le4x$ លើ $[0,\ 2]$ ¦ $x^3\ge4x$ on $[-2,\ 0]$ and $x^3\le4x$ on $[0,\ 2]$
L S=\int_{-2}^0(x^3-4x)\,dx+\int_0^2(4x-x^3)\,dx ; =\left[\frac{x^4}{4}-2x^2\right]_{-2}^0+\left[2x^2-\frac{x^4}{4}\right]_0^2 ; =-(4-8)+(8-4)=8
l ដូចនេះ $S=8$ ឯកតាផ្ទៃក្រឡា។ ¦ So $S=8$ units of area.
q
*
k1 $\int_0^23x\,dx=\left[\frac{3x^2}{2}\right]_0^2=6-0=6$
k2 $\int_2^44x\,dx=\Big[2x^2\Big]_2^4=24$
k3 $\int_0^2x^2\,dx=\left[\frac{x^3}{3}\right]_0^2=\frac{8}{3}$
k4 
L \int_0^2(x^2-5x)\,dx=\left[\frac{x^3}{3}-\frac{5x^2}{2}\right]_0^2 ; =\frac{8}{3}-10=-\frac{22}{3}
k5 $\int_1^2x^2\,dx=\left[\frac{x^3}{3}\right]_1^2=\frac{8}{3}-\frac{1}{3}=\frac{7}{3}$
*
p ប្រើផលបូក $S_n=\sum_{k=1}^nf(x_k)\cdot\Delta x$ ¦ Use the sum $S_n=\sum_{k=1}^nf(x_k)\cdot\Delta x$
k1 $\Delta x=\frac{2-(-3)}{5}=1$ ¦ $\Delta x=\frac{2-(-3)}{5}=1$
l $x_k=-2,\ -1,\ 0,\ 1,\ 2$
L S_5=(5+8+9+8+5)\times1=35
l ដូចនេះ ផ្ទៃក្រឡាប្រហែល $35$ ឯកតាផ្ទៃក្រឡា។ ¦ So the area is about $35$ units of area.
l បើយកតម្លៃ $x$ កណ្តាលចន្លោះនីមួយៗ គេបាន $33.75$។ តម្លៃពិតគឺ $\frac{100}{3}\approx33.33$។ ¦ With the value of $x$ in the middle of each interval we get $33.75$. The exact value is $\frac{100}{3}\approx33.33$.
k2 $\Delta x=\frac{3-(-1)}{4}=1$ ¦ $\Delta x=\frac{3-(-1)}{4}=1$
l $x_k=0,\ 1,\ 2,\ 3$
L S_4=\left(\frac{1}{2}+\frac{1}{3}+\frac{1}{4}+\frac{1}{5}\right)\times1 ; =\frac{77}{60}\approx1.28
l ដូចនេះ ផ្ទៃក្រឡាប្រហែល $1.28$ ឯកតាផ្ទៃក្រឡា (តម្លៃខ្វះ)។ ¦ So the area is about $1.28$ units of area (too small).
l បើយកតម្លៃ $x$ កណ្តាលចន្លោះនីមួយៗ គេបាន $\frac{496}{315}\approx1.57$។ តម្លៃពិតគឺ $\ln5\approx1.61$។ ¦ With the value of $x$ in the middle of each interval we get $\frac{496}{315}\approx1.57$. The exact value is $\ln5\approx1.61$.
*
k1 
L S=\int_1^3x^2\,dx=\left[\frac{x^3}{3}\right]_1^3 ; =9-\frac{1}{3}=\frac{26}{3}
k2 $x^2+2x-3=(x-1)(x+3)\ge0$ លើ $[1,\ 3]$ ¦ $x^2+2x-3=(x-1)(x+3)\ge0$ on $[1,\ 3]$
L S=\left[\frac{x^3}{3}+x^2-3x\right]_1^3 ; =9-\left(-\frac{5}{3}\right)=\frac{32}{3}
k3 $2-x^3\gt0$ លើ $[-3,\ -2]$ ¦ $2-x^3\gt0$ on $[-3,\ -2]$
L S=\left[2x-\frac{x^4}{4}\right]_{-3}^{-2} ; =(-4-4)-\left(-6-\frac{81}{4}\right)=\frac{73}{4}
k4 $\frac{3}{2x+1}\gt0$ លើ $[0,\ 2]$ ¦ $\frac{3}{2x+1}\gt0$ on $[0,\ 2]$
L S=\left[\frac{3}{2}\ln|2x+1|\right]_0^2 ; =\frac{3}{2}\ln5\approx2.41
p (ឯកតាផ្ទៃក្រឡា) ¦ (units of area)
*
k1 $x^2+2\gt x$ លើ $[2,\ 5]$ ¦ $x^2+2\gt x$ on $[2,\ 5]$
L S=\int_2^5(x^2+2-x)\,dx ; =\left[\frac{x^3}{3}+2x-\frac{x^2}{2}\right]_2^5 ; =\frac{235}{6}-\frac{14}{3}=\frac{69}{2}
k2 $x^2\ge x^3$ លើ $[0,\ 1]$ ¦ $x^2\ge x^3$ on $[0,\ 1]$
L S=\int_0^1(x^2-x^3)\,dx=\left[\frac{x^3}{3}-\frac{x^4}{4}\right]_0^1 ; =\frac{1}{3}-\frac{1}{4}=\frac{1}{12}
k3 $\sqrt{2x+1}\le2x+1\lt3x+2$ លើ $[0,\ 2]$ ¦ $\sqrt{2x+1}\le2x+1\lt3x+2$ on $[0,\ 2]$
L S=\int_0^2(3x+2-\sqrt{2x+1})\,dx ; =\left[\frac{3x^2}{2}+2x-\frac{1}{3}(2x+1)^{\frac{3}{2}}\right]_0^2 ; =10-\frac{5\sqrt5}{3}+\frac{1}{3} ; =\frac{31-5\sqrt5}{3}\approx6.61
k4 តាង $h(x)=e^{x-1}-x$៖ $h(1)=0$ និង $h'(x)=e^{x-1}-1\ge0$ លើ $[1,\ 4]$ នោះ $e^{x-1}\ge x$ ¦ Let $h(x)=e^{x-1}-x$: $h(1)=0$ and $h'(x)=e^{x-1}-1\ge0$ on $[1,\ 4]$, so $e^{x-1}\ge x$
L S=\int_1^4(e^{x-1}-x)\,dx ; =\left[e^{x-1}-\frac{x^2}{2}\right]_1^4 ; =(e^3-8)-\left(1-\frac{1}{2}\right) ; =e^3-\frac{17}{2}\approx11.59
p (ឯកតាផ្ទៃក្រឡា) ¦ (units of area)
*
p ចំណុចប្រសព្វ៖ $y^2=y+2$ គឺ $(y+1)(y-2)=0$ នោះចំណុច $(1,\ -1)$ និង $(4,\ 2)$ ¦ Common points: $y^2=y+2$ is $(y+1)(y-2)=0$, so the points are $(1,\ -1)$ and $(4,\ 2)$
p $x=y^2$ គឺ $y=\sqrt x$ ឬ $y=-\sqrt x$ ¦ $x=y^2$ is $y=\sqrt x$ or $y=-\sqrt x$
l លើ $[0,\ 1]$៖ នៅចន្លោះ $-\sqrt x$ និង $\sqrt x$ ¦ On $[0,\ 1]$: between $-\sqrt x$ and $\sqrt x$
l លើ $[1,\ 4]$៖ នៅចន្លោះ $x-2$ និង $\sqrt x$ ¦ On $[1,\ 4]$: between $x-2$ and $\sqrt x$
L S=\int_0^12\sqrt x\,dx ; \quad+\int_1^4(\sqrt x-x+2)\,dx ; =\left[\frac{4}{3}x^{\frac{3}{2}}\right]_0^1+\left[\frac{2}{3}x^{\frac{3}{2}}-\frac{x^2}{2}+2x\right]_1^4 ; =\frac{4}{3}+\frac{16}{3}-\frac{13}{6}=\frac{9}{2}
l ដូចនេះ $S=\frac{9}{2}$ ឯកតាផ្ទៃក្រឡា។ ¦ So $S=\frac{9}{2}$ units of area.
*
p ក្នុងសៀវភៅ រូបមន្តនៃ $f(x)$ បាត់។ ការបោះពុម្ពថ្មីមាន «$=-x$» លើសនៅលំហាត់បន្ទាប់ ដូច្នេះយើងយក $f(x)=-x$។ ¦ In the book the formula of $f(x)$ is missing. The newest printing has an extra “$=-x$” in the next exercise, so we take $f(x)=-x$.
p ចំណុចប្រសព្វ៖ $-x=\sqrt{2-x}$ ដែល $x\le0$ ¦ Common point: $-x=\sqrt{2-x}$ with $x\le0$
L x^2=2-x ; (x+2)(x-1)=0 ; x=-2
p ក្រាបតាង $f$ ជួបអ័ក្ស $x'ox$ ត្រង់ $x=0$ ហើយក្រាបតាង $g$ ជួប $x'ox$ ត្រង់ $x=2$។ លើ $[-2,\ 0]$ គេមាន $\sqrt{2-x}\ge-x$។ ¦ The graph of $f$ meets the axis $x'ox$ at $x=0$ and the graph of $g$ meets $x'ox$ at $x=2$. On $[-2,\ 0]$ we have $\sqrt{2-x}\ge-x$.
L S=\int_{-2}^0(\sqrt{2-x}+x)\,dx ; \quad+\int_0^2\sqrt{2-x}\,dx ; =\int_{-2}^2\sqrt{2-x}\,dx+\int_{-2}^0x\,dx ; =\left[-\frac{2}{3}(2-x)^{\frac{3}{2}}\right]_{-2}^2+\left[\frac{x^2}{2}\right]_{-2}^0 ; =\frac{16}{3}-2=\frac{10}{3}
l ដូចនេះ $S=\frac{10}{3}$ ឯកតាផ្ទៃក្រឡា។ ¦ So $S=\frac{10}{3}$ units of area.
*
p លើ $[0,\ 4]$៖ $\frac{1}{x+1}\le1\le e^{0.7x}$ ¦ On $[0,\ 4]$: $\frac{1}{x+1}\le1\le e^{0.7x}$
L S=\int_0^4\left(e^{0.7x}-\frac{1}{x+1}\right)\,dx ; =\left[\frac{e^{0.7x}}{0.7}-\ln|x+1|\right]_0^4 ; =\frac{e^{2.8}-1}{0.7}-\ln5\approx20.45
l ដូចនេះ $S\approx20.45$ ឯកតាផ្ទៃក្រឡា។ ¦ So $S\approx20.45$ units of area.
`());
}

;
/* ---------- Grade 12, chapter 4 lesson 2 and the exercises of chapter 4, book 12a pages 76-90 ---------- */
{
// integrals, sums and limits in full size
const M=s=>MD({raw:[s.raw[0].replace(/\\(int|sum|lim)(?![a-z])/g,'\\displaystyle\\$1')]});
// graph: gr(description, w, h, [x from, x to, y from, y to], (g, q)=>…): q.X q.Y places, q.cv curve, q.ar shaded part between two curves, q.ax axes, q.tx q.ty numbers, q.t words with a halo, q.sg line in graph units, q.in integral sign with limits, q.el circle seen from the side (1 right half, 2 left half), q.so solid of revolution about the axis
const gr=(en,w,h,[x0,x1,y0,y1],f)=>DW(en,w,h,g=>{const X=x=>(x-x0)/(x1-x0)*w,Y=y=>h-(y-y0)/(y1-y0)*h,C=(F,a,b,n=70)=>Array.from({length:n+1},(_,i)=>{const x=a+(b-a)*i/n;return rd(X(x))+' '+rd(Y(F(x)))}).join('L'),H='paint-order="stroke" stroke="var(--bg)" stroke-width="4" stroke-linejoin="round"',
q={X,Y,cv(F,a,b,W=2.2,e){g.p('M'+C(F,a,b),W,0,e);return q},ar(F,K,a,b,v=.2){g.p('M'+C(F,a,b)+'L'+C(K,b,a)+'Z',0,v);return q},sg(a,b,c,d,W=1.6,e){g.l(X(a),Y(b),X(c),Y(d),W,e);return q},dt(x,y){g.dot(X(x),Y(y));return q},t(x,y,t,z=14,a='middle'){g.t(x,y,t,z,a,H);return q},
sb(x,y,t,s,z=14){g.t(x,y,t,z,'middle',H).t(x+z*.5,y+4,s,z*.72,'start',H);return q},
ax(o='O',l){g.a(0,Y(0),w-2,Y(0),1.6).a(X(0),h,X(0),2,1.6);q.t(w-6,Y(0)+17,'x').t(X(0)+12,13,'y');if(o)q.t(X(0)-9,Y(0)+16,o,13);if(l)q.t(8,Y(0)+17,'x′').t(X(0)-12,h-3,'y′');return q},
tx(v,t=String(v).replace('-','−'),d=0){g.l(X(v),Y(0)-3,X(v),Y(0)+3,1.4);return q.t(X(v)+d,Y(0)+17,t,13)},ty(v,t=String(v).replace('-','−'),d=0){g.l(X(0)-3,Y(v),X(0)+3,Y(v),1.4);return q.t(X(0)-7,Y(v)+5+d,t,13,'end')},
in(x,y,p,a,b,r){q.t(x,y,p,14,'start');const u=x+p.length*7.2+2;g.p(`M${rd(u+11)} ${rd(y-15)}c-4 -3 -6 1 -6.5 5l-2 13c-.6 4 -2.5 7 -6 4`,1.5).t(u+12,y-9,b,11,'start',H).t(u+7,y+13,a,11,'start',H).t(u+21,y,r,14,'start',H);return q},
el(x,r,k,v=0,W=1.6,e,p=3){const a=X(x),t=Y(r),b=2*Y(0)-t,R=(b-t)/2;if(p==3)g.p(`M${rd(a)} ${rd(t)}A${rd(R*k)} ${rd(R)} 0 1 1 ${rd(a)} ${rd(b)}A${rd(R*k)} ${rd(R)} 0 1 1 ${rd(a)} ${rd(t)}`,W,v,e);else g.p(`M${rd(a)} ${rd(p==1?t:b)}A${rd(R*k)} ${rd(R)} 0 0 1 ${rd(a)} ${rd(p==1?b:t)}`,W,v,e);return q},
so(F,a,b,k=.3,v=.12,w=.35){const m=x=>-F(x),H=(x,r)=>{const R=Y(0)-Y(r);return rd(R*k)+' '+rd(R)};g.p('M'+C(F,a,b)+`A${H(b,F(b))} 0 0 1 ${rd(X(b))} ${rd(Y(-F(b)))}L`+C(m,b,a)+(F(a)>.02?`A${H(a,F(a))} 0 0 1 ${rd(X(a))} ${rd(Y(F(a)))}`:'')+'Z',0,v);q.cv(F,a,b,2).cv(m,a,b,2);if(F(a)>.02)q.el(a,F(a),k,0,2,0,2);return q.el(b,F(b),k,w,1.8)}};f(g,q)}),
Z=()=>0,ne=F=>x=>-F(x),
// smooth line through points [x, y] with level tangents
kn=K=>x=>{let i=0;while(i<K.length-2&&x>K[i+1][0])i++;const[a,p]=K[i],[b,r]=K[i+1],t=Math.min(1,Math.max(0,(x-a)/(b-a)));return p+(r-p)*(1-Math.cos(Math.PI*t))/2},
U=kn([[.7,.95],[1.5,.55],[4.2,1.7],[5,1.45]]),
// arrow that shows the turning
ro=(g,x,y)=>g.p(`M${x-9} ${y+3}A11 6 0 1 1 ${x+7} ${y+5}`,1.8).l(x+7,y+5,x+14,y,1.8).l(x+7,y+5,x+6,y-3,1.8),
s1=gr('The area under y = f(x) from a to b',270,170,[-1.1,7,-2.2,2.7],(g,q)=>{q.ar(U,Z,.7,5).ax('O',1).cv(U,.7,5).sg(.7,0,.7,U(.7)).sg(5,0,5,U(5)).t(q.X(.7),q.Y(0)+17,'a').t(q.X(5),q.Y(0)+17,'b').t(q.X(1.9),q.Y(1.7),'y = f(x)').t(q.X(2.9),q.Y(-1.6),['ផ្ទៃក្រឡា','Area'],14)}),
vase=(en,cap,frm,mid)=>gr(en,270,215,[-1.1,7,-3.9,2.7],(g,q)=>{q.so(U,.7,5);if(mid)mid(g,q);q.ax('',1);q.sg(5,0,5,U(5),1.4).t(q.X(0)-10,q.Y(0)-6,'O',13).t(q.X(.7)+3,q.Y(0)+17,'a').t(q.X(5),q.Y(0)+17,'b').t(q.X(3.4),q.Y(-2.75),cap,14);if(frm)q.t(q.X(3.4),q.Y(-3.45),frm,14)}),
s2=vase('The solid made by turning the area about the x-axis',['សូលីតបរិវត្ត','Solid of revolution']),
s3=vase('The solid and its cross-section at x, a disc with the radius f(x)',['ផ្ទៃក្រឡាថាសមុខកាត់','Area of the disc'],'A = π[f(x)]²',(g,q)=>q.el(2.7,U(2.7),.3,.3).sg(2.7,0,2.7,U(2.7),1.4).t(q.X(2.7),q.Y(0)+17,'x')),
s4=vase('The solid and a thin cylinder at x with the height Δx',['មាឌស៊ីឡាំងមុខកាត់','Volume of the cylinder'],'V = π[f(x)]²Δx',(g,q)=>{const r=U(2.75);q.el(2.45,r,.3,.3).el(2.8,r,.3,.3).sg(2.45,r,2.8,r).sg(2.45,-r,2.8,-r).sg(2.8,0,2.8,r,1.4).t(q.X(2.8),q.Y(0)+17,'x')}),
Q=x=>1.95-.075*(5.3-x)**2,
s5=gr('The solid with the disc at x with the number j',290,225,[-1.2,7,-3.6,2.9],(g,q)=>{q.so(Q,1,5,.22).el(1,Q(1),.22,.15,1.6).el(3,Q(3),.22,.12,1.5,1).ax('O').sg(3,0,3,Q(3),1.3,1).sg(0,Q(3),3,Q(3),1.3).t(q.X(0)-6,q.Y(Q(3))+5,'f(x)',13,'end').t(q.X(1),q.Y(0)+17,'a').sb(q.X(3)-3,q.Y(0)+17,'x','j').t(q.X(5),q.Y(0)+17,'b').t(q.X(3.4),q.Y(2.4),'y = f(x)').t(q.X(3),q.Y(-2.6),['ក្រឡាផ្ទៃមុខកាត់','Area of the cross-section'],14).t(q.X(3),q.Y(-3.3),'S = π[f(xⱼ)]²',14)}),
s6=gr('The solid with thin cylinders with the height Δx',290,225,[-1.2,7,-3.6,2.9],(g,q)=>{q.so(Q,1,5,.22);for(const x of[1.15,1.75,2.35]){const r=Q(x+.3);q.ar(()=>r,()=>-r,x,x+.42,.3).el(x,r,.22,.25,1.4).sg(x,r,x+.42,r,1.4).sg(x,-r,x+.42,-r,1.4).el(x+.42,r,.22,.3,1.4)}q.ax('O').t(q.X(1)-6,q.Y(0)+17,'a').t(q.X(2.8)+3,q.Y(0)+17,'x').t(q.X(5),q.Y(0)+17,'b').t(q.X(2.56),q.Y(-1.95),'Δx',13).t(q.X(3),q.Y(-2.6),['មាឌស៊ីឡាំងមុខកាត់','Volume of the cylinder'],14).t(q.X(3),q.Y(-3.3),'V = π[f(xⱼ)]²Δx',14)}),
sq=x=>x*x,rt=x=>Math.sqrt(Math.max(0,x)),
tr=(en,F,l,lx,ly,cap)=>gr(en,215,210,[-.3,1.75,-1.45,1.35],(g,q)=>{q.so(F,0,1,.22,.15,.12).ax('O').sg(1,1,1,-1,1.3,1).dt(1,0).ty(1).t(q.X(1)+9,q.Y(0)+17,'1',13).t(q.X(lx),q.Y(ly),l);if(cap)q.sb(q.X(1),q.Y(-1.35),'V',cap)}),
m1=tr('The solid made by turning the area under y = x² from 0 to 1 about the x-axis',sq,'y = x²',.45,.75),
m2=DW('A sphere with the centre O and the radius r',240,215,g=>{const x=100,y=110,r=72;g.c(x,y,r,.1,2);for(const[d,R]of[[0,r],[45,Math.sqrt(r*r-45*45)]]){g.p(`M${x+d} ${rd(y+R)}A${rd(R*.2)} ${rd(R)} 0 0 1 ${x+d} ${rd(y-R)}`,1.8).p(`M${x+d} ${rd(y-R)}A${rd(R*.2)} ${rd(R)} 0 0 1 ${x+d} ${rd(y+R)}`,1.5,0,1)}g.l(x-r,y,x+r,y,1.3,1).l(x,y-r,x,y+r,1.3,1).l(4,y,x-r,y,1.6).a(x+r,y,232,y,1.6).l(x,212,x,y+r,1.6).a(x,y-r,x,8,1.6).t(226,y+17,'x',14).t(x+12,16,'y',14).t(x-8,y+15,'O',13).t(x+9,y-r-5,'r',14).t(x+13,y+r+14,'−r',14).t(x-r-12,y+16,'−r',14).t(x+r+8,y+16,'r',14);ro(g,207,84)}),
v1=gr('The part between y = √x and y = x² from 0 to 1 and its mirror image below the axis',215,210,[-.3,1.75,-1.45,1.35],(g,q)=>{q.ar(rt,sq,0,1).ar(ne(rt),ne(sq),0,1).ax('O').cv(rt,0,1).cv(sq,0,1).cv(ne(rt),0,1).cv(ne(sq),0,1).tx(1).ty(1).t(q.X(.42),q.Y(1),'y = √x').t(q.X(1.32),q.Y(.62),'y = x²').t(q.X(1),q.Y(-1.35),'V')}),
v2=tr('The solid made by turning the area under y = √x from 0 to 1',rt,'y = √x',.42,1.05,'1'),
v3=tr('The solid made by turning the area under y = x² from 0 to 1',sq,'y = x²',.45,.75,'2'),
m3=gr('The parabola y = x² + 1, the line y = −x + 3 and their mirror images; they meet at x = −2 and x = 1',320,320,[-6,7,-6.6,6.4],(g,q)=>{for(let i=-6;i<7;i++){q.sg(i,-6,i,6,.5);if(i)q.sg(-6,i,6,i,.5)}const F=x=>x*x+1,K=x=>3-x;q.ar(K,F,-2,1).ar(ne(K),ne(F),-2,1);for(const s of[1,-1])q.cv(x=>s*F(x),-2.236,2.236).cv(x=>s*K(x),-3,6,2);q.el(-2,5,.16,0,1.6).el(1,2,.16,0,1.6).ax('O').tx(-2,'−2',-9).tx(1,'1',9).tx(3).ty(1,'1',-7).ty(3).t(q.X(2.4),q.Y(5.4),'f(x) = x²+1',14,'start').t(q.X(3.4),q.Y(1.1),'g(x) = −x+3',14,'start')}),
h1=DW('The solid made by turning the area between x = g(y) and the y-axis from c to d about the y-axis',270,235,g=>{const c=112,e=(y,r,s,v,d)=>g.p(`M${c-r} ${y}A${r} ${s} 0 1 1 ${c+r} ${y}A${r} ${s} 0 1 1 ${c-r} ${y}`,1.6,v,d);g.p(`M${c+56} 50C${c+66} 75 ${c+76} 95 ${c+76} 125C${c+76} 150 ${c+50} 170 ${c+34} 182A34 8 0 0 1 ${c-34} 182C${c-50} 170 ${c-76} 150 ${c-76} 125C${c-76} 95 ${c-66} 75 ${c-56} 50Z`,2,.12);e(50,56,9,.35);e(102,73,10,0,1);e(125,76,10,.12,1);e(182,34,8,.35,1);g.l(4,125,c-76,125,1.6).a(c+76,125,262,125,1.6).l(c,230,c,190,1.6).l(c,190,c,59,1.3,1).a(c,50,c,8,1.6).t(256,142,'x',14).t(12,142,'x′',14).t(c-12,14,'y',14).t(c-13,230,'y′',14).t(c-9,55,'d',14).t(c-9,187,'c',14).t(c-40,119,'dy',14).a(c-24,113,c-24,103,1.3,0,5).a(c-24,113,c-24,124,1.3,0,5).l(c+75,104,c+88,84,1.3).t(c+110,78,'x = g(y)',14);ro(g,c+24,24)}),
h2=DW('The solid made by turning the area between x = 3 − y² and the y-axis about the y-axis',270,190,g=>{const c=122,y0=120,X=x=>c+x*30,Y=y=>y0-y*44,p=s=>Array.from({length:31},(_,i)=>{const y=i/30*Math.sqrt(3);return rd(X(s*(3-y*y)))+' '+rd(Y(y))});g.p('M'+p(1).join('L')+'L'+p(-1).reverse().join('L')+`A90 13 0 0 0 ${X(3)} ${y0}Z`,2,.13).p(`M${X(-3)} ${y0}A90 13 0 1 1 ${X(3)} ${y0}A90 13 0 1 1 ${X(-3)} ${y0}`,1.6,.25).l(4,y0,X(-3),y0,1.6).a(X(3),y0,264,y0,1.6).l(X(-3),y0,X(3),y0,1.3,1).l(c,Y(1.732),c,y0,1.3,1).a(c,Y(1.732),c,8,1.6).l(c,y0+13,c,186,1.6).t(258,y0+17,'x',14).t(12,y0+17,'x′',14).t(c-12,14,'y',14).t(c-13,184,'y′',14).t(c-9,y0-5,'O',13).t(X(3)+8,y0+17,'3',14).t(c+18,Y(1.732)-3,'√3',14);ro(g,c+24,160)}),
// book: the height is called y_av in the pictures, y_m in the text
a1=gr('The rectangle on [a, b] with the height y_m has the same area as the part under the curve',280,185,[-.6,6,-.75,3.7],(g,q)=>{const F=x=>3-.35*(x-2.3)**2,m=2.7235;q.ax('O').cv(F,.5,4.4).sg(1,0,1,m,2).sg(4,0,4,m,2).sg(1,m,4.95,m,2).t(q.X(1),q.Y(0)+17,'a').t(q.X(4),q.Y(0)+17,'b').t(q.X(2.3),q.Y(3.2),'y = f(x)').sb(q.X(4.7)+15,q.Y(1.35)+5,'y','m');g.a(q.X(4.7),q.Y(1.35),q.X(4.7),q.Y(m)+2,1.4).a(q.X(4.7),q.Y(1.35),q.X(4.7),q.Y(0)-2,1.4)}),
a2=gr('The curve y = sin x and the rectangle on [0, π/2] with the height 2/π',320,210,[-1.15,3.45,-1.5,1.5],(g,q)=>{for(let i=-2;i<7;i++)if(i)q.sg(i/2,-1.3,i/2,1.3,.5);for(const y of[-1,-.5,.5,1])q.sg(-1,y,3.2,y,.5);const h=Math.PI/2,m=2/Math.PI;q.ar(()=>m,Z,0,h,.25).ax('O',1).cv(Math.sin,-1,3).sg(0,m,h,m,2).sg(h,0,h,m,2).ty(m,'2/π',-3).ty(1,'1',-2).tx(h,'π/2').sb(q.X(h)+12,q.Y(m/2)+5,'y','m').t(q.X(2.5),q.Y(1.12),'y = sin x')}),
A=x=>.9+.2*(x-.7)**2,
l1=gr('An arc AB of the curve y = f(x) and the chord ΔL from P0 to P1',330,245,[-1.55,6.2,-.65,5.1],(g,q)=>{const a=.5,x=1.7,u=3.4,b=4.9;q.ax('O').cv(A,a,b).sg(a,0,a,A(a),1.3).sg(b,0,b,A(b),1.3,1).sg(x,0,x,A(x),1.4).sg(u,0,u,A(u),1.3,1).sg(0,A(x),x,A(x),1.3,1).sg(x,A(x),u,A(x),1.4).sg(0,A(u),u,A(u),1.3,1).sg(x,A(x),u,A(u),2).dt(x,A(x)).dt(u,A(u)).t(q.X(a),q.Y(0)+17,'a').t(q.X(x),q.Y(0)+17,'x').t(q.X(u)-2,q.Y(0)+17,'x+Δx').t(q.X(b),q.Y(0)+17,'b').t(q.X(0)-6,q.Y(A(x))+5,'f(x)',13,'end').t(q.X(0)-6,q.Y(A(u))+5,'f(x+Δx)',13,'end').t(q.X(2.6),q.Y(A(x))+15,'Δx',13).t(q.X(u)+13,q.Y(1.7),'Δy',13).t(q.X(2.4)-6,q.Y(1.72)-7,'ΔL',13).sb(q.X(.9)-14,q.Y(1.4),'P','0',13).t(q.X(.9)+1,q.Y(1.4),'(x, f(x))',13,'start').sb(q.X(1.35)-14,q.Y(2.75),'P','1',13).t(q.X(1.35)+1,q.Y(2.75),'(x+Δx, f(x+Δx))',13,'start').t(q.X(3.1),q.Y(4.4),'y = f(x)');g.a(q.X(3.7),q.Y(4.4)-5,q.X(4.85),q.Y(4.4)-5,1.3)}),
l2=gr('The curve y = (4√2/3)x^(3/2) − 1',300,290,[-3.3,4.4,-3.4,5.4],(g,q)=>{for(let i=-3;i<4;i++)if(i)q.sg(i,-3,i,5,.5);for(let i=-3;i<6;i++)if(i)q.sg(-3,i,3.2,i,.5);q.ax('O',1).cv(x=>4*Math.SQRT2/3*x**1.5-1,0,2.15).tx(1).ty(1).ty(-1).t(q.X(2.3),q.Y(2.6),'y = f(x)',14,'start')});
chapter('g12-volume','4.2',_`មាឌសូលីត និងប្រវែងធ្នូ ¦ Volumes of solids and arc length`,['g12-average-value','g12-arc-length','g12-volume-y'],M`
goal គណនាមាឌនៃសូលីតបរិវត្តដែលបានពីរង្វិលជុំវិញអ័ក្សអាប់ស៊ីសនៃផ្ទៃខណ្ឌដោយខ្សែកោង និងអ័ក្សអាប់ស៊ីស ¦ Calculate the volume of the solid made by turning the area bounded by a curve and the x-axis about the x-axis || គណនាមាឌនៃសូលីតបរិវត្តដែលករដោយរង្វិលជុំវិញអ័ក្សអាប់ស៊ីសនៃផ្ទៃខណ្ឌដោយខ្សែកោងពីរ បន្ទាត់ $x=a$ និង $x=b$ ¦ Calculate the volume of the solid made by turning the area bounded by two curves and the lines $x=a$ and $x=b$ about the x-axis || គណនាតម្លៃមធ្យមនៃអនុគមន៍ជាប់មួយលើចន្លោះបិទមួយ ¦ Calculate the average value of a continuous function on a closed interval || គណនាប្រវែងធ្នូនៃខ្សែកោង។ ¦ Calculate the length of an arc of a curve.
h2 1. មាឌនៃសូលីត ¦ Volume of a solid
h1 1.1 មាឌនៃសូលីតបរិវត្តដែលបានពីរង្វិលជុំវិញអ័ក្សអាប់ស៊ីសនៃផ្ទៃខណ្ឌដោយខ្សែកោង និងអ័ក្សអាប់ស៊ីស ¦ Volume of the solid made by turning the area bounded by a curve and the x-axis about the x-axis
p គេឱ្យអនុគមន៍ $y=f(x)$ ជាប់លើចន្លោះ $[a,\ b]$។ $\Gamma$ ជាផ្ទៃដែលកំណត់ដោយក្រាបតាង $f$ និងអ័ក្សអាប់ស៊ីសព្រមទាំងបន្ទាត់ឈរ $x=a$ និង $x=b$។ រង្វិលនៃផ្ទៃ $\Gamma$ ជុំវិញអ័ក្ស $x'ox$ ករបានជាសូលីតបរិវត្ត $\Psi$ មួយដូចរូបខាងក្រោម៖ ¦ The function $y=f(x)$ is continuous on the interval $[a,\ b]$. $\Gamma$ is the area bounded by the graph of $f$, the x-axis and the vertical lines $x=a$ and $x=b$. Turning the area $\Gamma$ about the axis $x'ox$ makes a solid of revolution $\Psi$, as in the figure below:
row @s1 @s2
p គេដឹងថាមុខកាត់នៃសូលីតបរិវត្តមានរាងជាថាស ហើយថាសនីមួយៗមានកាំស្មើនឹង $f(x)$។ ¦ We know that the cross-section of a solid of revolution is a disc, and the radius of each disc is $f(x)$.
l ដូចនេះ ផ្ទៃក្រឡាមុខកាត់ $A=\pi[f(x)]^2$។ ¦ So the area of the cross-section is $A=\pi[f(x)]^2$.
row @s3 @s4
p គេចែកចន្លោះ $[a,\ b]$ ជា $n$ ចំណែកស្មើៗគ្នា ដែលចំណែកនីមួយៗមានទទឹងស្មើនឹង $\Delta x$ ហើយយក $x_1,\ x_2,\ x_3,\ \dots,\ x_n$ ជាតម្លៃនៅក្នុងចំណែកនីមួយៗរៀងគ្នា។ ¦ Divide the interval $[a,\ b]$ into $n$ equal parts, each with the width $\Delta x$, and take a value $x_1,\ x_2,\ x_3,\ \dots,\ x_n$ in each part.
p ក្នុងករណីនេះ គេអាចចាត់ទុកថាសូលីតបរិវត្តជាផលបូកនៃសូលីតតូចៗចំនួន $n$ ដែលមានបាតជាថាសកាំរៀងគ្នា $f(x_1)$ , $f(x_2)$ , $f(x_3)$ , …, $f(x_n)$ និងកម្ពស់ $\Delta x$ ដូចគ្នា។ ¦ Then the solid of revolution can be seen as the sum of $n$ small solids whose bases are discs with the radii $f(x_1)$ , $f(x_2)$ , $f(x_3)$ , …, $f(x_n)$ and which have the same height $\Delta x$.
p ប៉ុន្តែសូលីតតូចនីមួយៗមានមាឌប្រហែលនឹងមាឌនៃស៊ីឡាំងបរិវត្តដែលមានបាតជាថាសកាំរៀងគ្នា $f(x_1)$ , $f(x_2)$ , $f(x_3)$ , …, $f(x_n)$ និងកម្ពស់ $\Delta x$ ដូចគ្នា។ ¦ And the volume of each small solid is about that of a cylinder whose base is a disc with the radius $f(x_1)$ , $f(x_2)$ , $f(x_3)$ , …, $f(x_n)$ and which has the same height $\Delta x$.
row @s5 @s6
p គេបានមាឌនៃសូលីត $\Psi$ មានតម្លៃប្រហែលនឹងផលបូកមាឌនៃសូលីតតូចៗទាំងអស់៖ ¦ The volume of the solid $\Psi$ is about the sum of the volumes of all the small solids:
L V\approx\pi[f(x_1)]^2\cdot\Delta x+\pi[f(x_2)]^2\cdot\Delta x ; \quad+\dots+\pi[f(x_n)]^2\cdot\Delta x
p បើ $n\to+\infty$ នោះសូលីតតូចៗទាំងអស់មានរាងជាស៊ីឡាំងបរិវត្ត ហើយផលបូក $\sum_{k=1}^n\pi[f(x_k)]^2\cdot\Delta x$ ខិតទៅរកចំនួនកំណត់ $V$ មួយដែលជាមាឌនៃសូលីត $\Psi$៖ ¦ If $n\to+\infty$, all the small solids become cylinders and the sum $\sum_{k=1}^n\pi[f(x_k)]^2\cdot\Delta x$ approaches a fixed number $V$, the volume of the solid $\Psi$:
L V=\lim_{n\to+\infty}\sum_{k=1}^n\pi[f(x_k)]^2\cdot\Delta x
p ដូចនេះ ¦ So
L V=\lim_{n\to+\infty}\sum_{k=1}^n\pi[f(x_k)]^2\cdot\Delta x ; =\pi\int_a^b[f(x)]^2\,dx
p ម្យ៉ាងទៀតបើតាង $\Delta V$ ជាមាឌសូលីតត្រូវនឹង $\Delta x$ នោះ $\Delta V$ មានតម្លៃនៅចន្លោះស៊ីឡាំងក្រៅ និងស៊ីឡាំងក្នុង ¦ In another way: let $\Delta V$ be the volume of the solid for $\Delta x$. Then $\Delta V$ lies between the outer cylinder and the inner cylinder
// book: Δv with a small v in these two lines
L \Delta x\,\pi[f(x)]^2\le\Delta V\le\Delta x\,\pi[f(x+\Delta x)]^2 ; \pi[f(x)]^2\le\frac{\Delta V}{\Delta x}\le\pi[f(x+\Delta x)]^2
p កាលណា $\Delta x\to0$ នោះ $\lim_{\Delta x\to0}\pi[f(x+\Delta x)]^2=\pi[f(x)]^2$ ¦ When $\Delta x\to0$, $\lim_{\Delta x\to0}\pi[f(x+\Delta x)]^2=\pi[f(x)]^2$
l ដូចនេះ $\lim_{\Delta x\to0}\frac{\Delta V}{\Delta x}=\pi[f(x)]^2$ ឬ $V'=\pi[f(x)]^2$ ¦ So $\lim_{\Delta x\to0}\frac{\Delta V}{\Delta x}=\pi[f(x)]^2$ or $V'=\pi[f(x)]^2$
p $V'=\pi[f(x)]^2$ មានន័យថា $V$ ជាព្រីមីទីវនៃ $\pi[f(x)]^2$ ¦ $V'=\pi[f(x)]^2$ means that $V$ is an antiderivative of $\pi[f(x)]^2$
p បើ $F(x)$ ជាព្រីមីទីវមួយនៃ $\pi[f(x)]^2$ នោះ $V=F(x)+c$ , $c\in\mathbb{R}$ ចំពោះ $x=a$ , $V=0$ ហើយ $0=F(a)+c$ , $c=-F(a)$ ¦ If $F(x)$ is an antiderivative of $\pi[f(x)]^2$, then $V=F(x)+c$ , $c\in\mathbb{R}$. For $x=a$ , $V=0$, so $0=F(a)+c$ , $c=-F(a)$
l ដូចនេះ $V=F(x)-F(a)$ ¦ So $V=F(x)-F(a)$
p បើ $x$ ប្រែប្រួលពី $a$ ទៅ $b$ គេបាន ¦ If $x$ goes from $a$ to $b$ we get
L V=F(b)-F(a)=\pi\int_a^b[f(x)]^2\,dx
box អនុគមន៍ $y=f(x)$ ជាអនុគមន៍ជាប់ មិនអវិជ្ជមានលើចន្លោះ $[a,\ b]$។ មាឌនៃសូលីតបរិវត្តដែលកកើតឡើងដោយរង្វិលជុំវិញអ័ក្សអាប់ស៊ីសនៃផ្ទៃដែលខណ្ឌដោយខ្សែកោងតាងអនុគមន៍ $y=f(x)$ និងអ័ក្សអាប់ស៊ីស បន្ទាត់ឈរ $x=a$ និង $x=b$ កំណត់ដោយ ¦ The function $y=f(x)$ is continuous and not negative on the interval $[a,\ b]$. The volume of the solid made by turning about the x-axis the area bounded by the curve $y=f(x)$, the x-axis and the vertical lines $x=a$ and $x=b$ is || $V=\lim_{n\to+\infty}\sum_{k=1}^n\pi[f(x_k)]^2\Delta x$ || $=\pi\int_a^b[f(x)]^2\,dx$
model 1 គណនាមាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្ស $x'ox$ នៃផ្ទៃដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=x^2$ និងអ័ក្សអាប់ស៊ីស ហើយត្រូវនឹងចន្លោះ $[0,\ 1]$។ ¦ Calculate the volume of the solid made by turning about the axis $x'ox$ the area bounded by the graph of the function $y=x^2$ and the x-axis on the interval $[0,\ 1]$.
@m1
ans មាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលផ្ទៃដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=x^2$ និងអ័ក្ស $x'ox$ ត្រូវនឹងចន្លោះ $[0,\ 1]$ កំណត់ដោយ ¦ The volume of the solid made by turning the area bounded by the graph of $y=x^2$ and the axis $x'ox$ on the interval $[0,\ 1]$ is
L V=\pi\int_0^1[f(x)]^2\,dx=\pi\int_0^1(x^2)^2\,dx ; =\pi\int_0^1x^4\,dx=\pi\left[\frac{1}{5}x^5\right]_0^1=\frac{\pi}{5}
l $V=\frac{\pi}{5}$ ឯកតាមាឌ។ ¦ $V=\frac{\pi}{5}$ units of volume.
model 2 បង្ហាញថាមាឌរបស់ស្វ៊ែដែលមានកាំ $r$ គឺ $V=\frac{4}{3}\pi r^3$។ ¦ Show that the volume of a sphere with the radius $r$ is $V=\frac{4}{3}\pi r^3$.
@m2
ans ស្វ៊ែជាសូលីតបរិវត្តដែលកកើតឡើងដោយរង្វង់ផ្ចិត $O$ កាំ $r$ វិលជុំវិញអ័ក្សអាប់ស៊ីស។ យកផ្ចិតស្វ៊ែជាគល់តម្រុយ។ ¦ A sphere is the solid made by a circle with the centre $O$ and the radius $r$ turning about the x-axis. Take the centre of the sphere as the origin.
p តាមសមីការរង្វង់ $x^2+y^2=r^2$ គេទាញបាន $y^2=r^2-x^2$។ ¦ The equation of the circle $x^2+y^2=r^2$ gives $y^2=r^2-x^2$.
p ដូចនេះ មាឌស្វ៊ែគឺ ¦ So the volume of the sphere is
L V=\pi\int_{-r}^ry^2\,dx ; =\pi\int_{-r}^r(r^2-x^2)\,dx=\pi\left[r^2x-\frac{1}{3}x^3\right]_{-r}^r ; =\pi\left(r^2\cdot r-\frac{1}{3}r^3+r^2\cdot r-\frac{1}{3}r^3\right) ; =\frac{4}{3}\pi r^3
l ដូចនេះ មាឌស្វ៊ែដែលមានកាំ $r$ គឺ $V=\frac{4}{3}\pi r^3$។ ¦ So the volume of a sphere with the radius $r$ is $V=\frac{4}{3}\pi r^3$.
do -
- គណនាមាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្សអាប់ស៊ីសនៃផ្ទៃដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=2-x$ អ័ក្ស $x'ox$ ហើយត្រូវនឹងចន្លោះ $[-2,\ 1]$។ ¦ Calculate the volume of the solid made by turning about the x-axis the area bounded by the graph of the function $y=2-x$ and the axis $x'ox$ on the interval $[-2,\ 1]$.
- គណនាមាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្សអាប់ស៊ីសនៃផ្ទៃដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=4-x^2$ អ័ក្ស $x'ox$ ហើយត្រូវនឹងចន្លោះ $[-2,\ 2]$។ ¦ Calculate the volume of the solid made by turning about the x-axis the area bounded by the graph of the function $y=4-x^2$ and the axis $x'ox$ on the interval $[-2,\ 2]$.
ex - គណនាមាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្សអាប់ស៊ីសនៃផ្ទៃដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $f(x)=\sqrt x$ និង $g(x)=x^2$ ត្រូវនឹង $0\le x\le1$។ ¦ Calculate the volume of the solid made by turning about the x-axis the area bounded by the graphs of the functions $f(x)=\sqrt x$ and $g(x)=x^2$ for $0\le x\le1$.
p **បកស្រាយជាក្រាប** ¦ **Explanation with graphs**
row @v1 @v2 @v3
p មាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្សអាប់ស៊ីសនៃផ្ទៃដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $f(x)=\sqrt x$ និងអ័ក្ស $x'ox$ ពី $x=0$ ទៅ $x=1$ ជុំវិញអ័ក្ស $x'ox$ គឺ ¦ The volume of the solid made by turning about the axis $x'ox$ the area bounded by the graph of $f(x)=\sqrt x$ and the axis $x'ox$ from $x=0$ to $x=1$ is
L V_1=\int_0^1\pi[f(x)]^2\,dx=\int_0^1\pi(\sqrt x)^2\,dx ; =\pi\int_0^1x\,dx=\pi\left[\frac{x^2}{2}\right]_0^1=\frac{1}{2}\pi
l $V_1=\frac{1}{2}\pi$ ឯកតាមាឌ ¦ $V_1=\frac{1}{2}\pi$ units of volume
p មាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលនៃផ្ទៃដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $g(x)=x^2$ និងអ័ក្ស $x'ox$ ពី $x=0$ ទៅ $x=1$ ជុំវិញអ័ក្ស $x'ox$ គឺ ¦ The volume of the solid made by turning about the axis $x'ox$ the area bounded by the graph of $g(x)=x^2$ and the axis $x'ox$ from $x=0$ to $x=1$ is
// book: ∫(x²)²dx without π in the second step
L V_2=\int_0^1\pi[g(x)]^2\,dx=\int_0^1\pi(x^2)^2\,dx ; =\int_0^1\pi x^4\,dx=\pi\left[\frac{x^5}{5}\right]_0^1=\frac{\pi}{5}
p មាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលនៃផ្ទៃនៅចន្លោះខ្សែកោង $y=f(x)$ និង $y=g(x)$ គឺ ¦ The volume of the solid made by turning the area between the curves $y=f(x)$ and $y=g(x)$ is
L V=V_1-V_2 ; =\int_0^1\pi[f(x)]^2\,dx-\int_0^1\pi[g(x)]^2\,dx ; =\frac{\pi}{2}-\frac{\pi}{5}=\frac{3\pi}{10}
l $V=\frac{3\pi}{10}$ ឯកតាមាឌ។ ¦ $V=\frac{3\pi}{10}$ units of volume.
box មាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្សអាប់ស៊ីសនៃផ្ទៃដែលខណ្ឌដោយខ្សែកោងតាងអនុគមន៍ $y=f(x)$ និង $y=g(x)$ លើចន្លោះ $[a,\ b]$ ដែល $f(x)\ge g(x)$ កំណត់ដោយ ¦ The volume of the solid made by turning about the x-axis the area bounded by the curves of the functions $y=f(x)$ and $y=g(x)$ on the interval $[a,\ b]$, where $f(x)\ge g(x)$, is || $V=\pi\int_a^b[f(x)]^2\,dx-\pi\int_a^b[g(x)]^2\,dx$
// book: 0 ≤ x ≤ 1 here and below, but the integrals and the table go from −2 to 1
model - គណនាមាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្ស $x'ox$ នៃផ្ទៃដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $f(x)=x^2+1$ និង $g(x)=-x+3$ ត្រូវនឹង $-2\le x\le1$។ ¦ Calculate the volume of the solid made by turning about the axis $x'ox$ the area bounded by the graphs of the functions $f(x)=x^2+1$ and $g(x)=-x+3$ for $-2\le x\le1$.
@m3
ans ក្រាបតាងអនុគមន៍ $f(x)=x^2+1$ ជាប៉ារ៉ាបូលដែលមានកំពូល $(0,\ 1)$ និងកាត់តាមចំណុច ¦ The graph of the function $f(x)=x^2+1$ is a parabola with the vertex $(0,\ 1)$. It passes through the points
tab $x$ | $-2$ | $1$ ;; $y$ | $5$ | $2$
p ក្រាបតាងអនុគមន៍ $g(x)=-x+3$ ជាបន្ទាត់កាត់តាមចំណុច ¦ The graph of the function $g(x)=-x+3$ is a line through the points
tab $x$ | $0$ | $3$ ;; $y$ | $3$ | $0$
p គេបានមាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្ស $x'ox$ នៃផ្ទៃក្រឡាដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $f(x)=x^2+1$ និង $g(x)=-x+3$ , $(-2\le x\le1)$ កំណត់ដោយ ¦ The volume of the solid made by turning about the axis $x'ox$ the area bounded by the graphs of $f(x)=x^2+1$ and $g(x)=-x+3$ , $(-2\le x\le1)$ is
// book: f and g change places in this line; here g(x) ≥ f(x)
L V=\pi\int_a^b[g(x)]^2\,dx-\pi\int_a^b[f(x)]^2\,dx ; \small=\pi\int_{-2}^1(-x+3)^2\,dx-\pi\int_{-2}^1(x^2+1)^2\,dx ; =\pi\left[\frac{x^3}{3}-3x^2+9x\right]_{-2}^1 ; \quad-\pi\left[\frac{x^5}{5}+\frac{2}{3}x^3+x\right]_{-2}^1 ; =\frac{351\pi}{15}
l ដូចនេះ $V=\frac{351\pi}{15}$ ឯកតាមាឌ។ ¦ So $V=\frac{351\pi}{15}$ units of volume.
do -
- គណនាមាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្សអាប់ស៊ីសនៃផ្ទៃដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $f(x)=4-x^2$ និង $g(x)=2-x$ ត្រូវនឹង $-1\le x\le2$។ ¦ Calculate the volume of the solid made by turning about the x-axis the area bounded by the graphs of the functions $f(x)=4-x^2$ and $g(x)=2-x$ for $-1\le x\le2$.
- $C$ ជាក្រាបតាង $f(x)=e^x$ និង $l$ ជាបន្ទាត់ប៉ះនឹង $C$ ត្រង់ចំណុច $(1,\ e)$។ ¦ $C$ is the graph of $f(x)=e^x$ and $l$ is the tangent to $C$ at the point $(1,\ e)$.
l $1.$ រកសមីការបន្ទាត់ប៉ះ $l$។ ¦ $1.$ Find the equation of the tangent $l$.
l $2.$ គណនាមាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្ស $x'ox$ នៃផ្ទៃដែលខណ្ឌដោយក្រាប $C$ និង $l$ $(0\le x\le1)$។ ¦ $2.$ Calculate the volume of the solid made by turning about the axis $x'ox$ the area bounded by the graph $C$ and $l$ $(0\le x\le1)$.
h1 1.2 មាឌនៃសូលីតបរិវត្តដែលបានពីរង្វិលជុំវិញអ័ក្សអរដោនេ ¦ Volume of the solid made by turning about the y-axis
p រង្វិលជុំវិញអ័ក្ស $y'oy$ នៃផ្ទៃដែលកំណត់ ដោយក្រាបតាង $x=g(y)$ អ័ក្ស $y'oy$ បន្ទាត់ដេក $y=c$ និង $y=d$ បង្កើតបានជាសូលីតបរិវត្តដែលមានមាឌកំណត់ដោយ៖ ¦ Turning about the axis $y'oy$ the area bounded by the graph of $x=g(y)$, the axis $y'oy$ and the horizontal lines $y=c$ and $y=d$ makes a solid of revolution with the volume:
L V=\int_c^d\pi[g(y)]^2\,dy
@h1
ex - គណនាមាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិល តាងអនុគមន៍ $y=\sqrt{3-x}$ ត្រូវនឹង $0\le y\le\sqrt3$។ ¦ Calculate the volume of the solid made by turning the graph of the function $y=\sqrt{3-x}$ for $0\le y\le\sqrt3$.
@h2
p គេមាន ¦ We have
L y=\sqrt{3-x} ; y^2=3-x ; x=3-y^2
p មាឌដែលត្រូវរកនោះ ¦ The volume to find is
L V=\pi\int_0^{\sqrt3}(3-y^2)^2\,dy ; =\pi\int_0^{\sqrt3}(9-6y^2+y^4)\,dy ; =\pi\left[9y-2y^3+\frac{y^5}{5}\right]_0^{\sqrt3} ; =\pi\left[9\sqrt3-2\cdot3\sqrt3+\frac{9\sqrt3}{5}\right] ; =\pi\left[3\sqrt3+\frac{9\sqrt3}{5}\right]=\frac{24\pi\sqrt3}{5}
l ដូចនេះ $V=\frac{24\pi\sqrt3}{5}$ ឯកតាមាឌ។ ¦ So $V=\frac{24\pi\sqrt3}{5}$ units of volume.
h2 2. អនុគមន៍កំណត់តាមអាំងតេក្រាលកំណត់ ¦ Functions defined by a definite integral
ex - គេមាន $\int_1^x\frac{1}{t}\,dt=[\ln t]_1^x=\ln x-\ln1=\ln x$ ¦ We have $\int_1^x\frac{1}{t}\,dt=[\ln t]_1^x=\ln x-\ln1=\ln x$
p តាមលទ្ធផលខាងលើនេះ គេបានអនុគមន៍ $y=\ln x=\int_1^x\frac{1}{t}\,dt$ ¦ This result gives the function $y=\ln x=\int_1^x\frac{1}{t}\,dt$
p នេះបញ្ជាក់ថា គេអាចកំណត់អនុគមន៍លោការីតនេពែតាមអាំងតេក្រាលកំណត់។ ¦ This shows that the natural logarithm function can be defined by a definite integral.
box $f$ ជាអនុគមន៍កំណត់ និងជាប់លើចន្លោះ $[a,\ b]$។ អនុគមន៍ $F$ ដែលកំណត់ និងជាប់លើចន្លោះ $[a,\ b]$ ដោយ $F(x)=\int_a^xf(t)\,dt$ ហៅថាអនុគមន៍កំណត់តាមអាំងតេក្រាលកំណត់។ ¦ $f$ is a function defined and continuous on the interval $[a,\ b]$. The function $F$, defined and continuous on $[a,\ b]$ by $F(x)=\int_a^xf(t)\,dt$, is called a function defined by a definite integral.
boxt ទ្រឹស្តីបទ ¦ Theorem || បើ $f$ ជាអនុគមន៍ជាប់នៅលើចន្លោះ $[a,\ b]$ នោះអនុគមន៍ $F$ កំណត់លើចន្លោះ $[a,\ b]$ ដោយ $F(x)=\int_a^xf(t)\,dt$ ជាប់នៅលើចន្លោះ $[a,\ b]$ និងមានដេរីវេត្រង់គ្រប់ចំណុចនៃចន្លោះ $[a,\ b]$ ហើយ ¦ If $f$ is continuous on the interval $[a,\ b]$, then the function $F$ defined on $[a,\ b]$ by $F(x)=\int_a^xf(t)\,dt$ is continuous on $[a,\ b]$ and has a derivative at every point of $[a,\ b]$, and || $\frac{d}{dx}[F(x)]=\frac{d}{dx}\left[\int_a^xf(t)\,dt\right]=f(x)$
lab ans សម្រាយបញ្ជាក់ ¦ Proof || $F(t)$ ជាព្រីមីទីវនៃ $f(t)$ ¦ $F(t)$ is an antiderivative of $f(t)$
L \int_a^xf(t)\,dt=F(x)-F(a) ; \frac{d}{dx}\left(\int_a^xf(t)\,dt\right)=\frac{d}{dx}[F(x)-F(a)] ; =f(x)
model - គណនា ¦ Calculate
- $\frac{d}{dx}\left[\int_0^x\cos t\,dt\right]$
- $\frac{d}{dx}\left[\int_0^x\frac{\sin t}{t^2+1}\,dt\right]$
- $\frac{d}{dx}\left[\int_0^x\sqrt{t^2+1}\,dt\right]$
ans
- $\frac{d}{dx}\left[\int_0^x\cos t\,dt\right]=\cos x$
- $\frac{d}{dx}\left[\int_0^x\frac{\sin t}{t^2+1}\,dt\right]=\frac{\sin x}{x^2+1}$
- $\frac{d}{dx}\left[\int_0^x\sqrt{t^2+1}\,dt\right]=\sqrt{x^2+1}$
do -
- គេឱ្យ $F(x)=\int_0^xt(t^2+1)\,dt$។ គណនា $\frac{d}{dx}F(x)$។ ¦ Given $F(x)=\int_0^xt(t^2+1)\,dt$. Calculate $\frac{d}{dx}F(x)$.
- គេឱ្យ $F(x)=\int_0^xt\cos t\,dt$។ គណនា $\frac{d}{dx}F\left(\frac{\pi}{3}\right)$។ ¦ Given $F(x)=\int_0^xt\cos t\,dt$. Calculate $\frac{d}{dx}F\left(\frac{\pi}{3}\right)$.
h2 3. តម្លៃមធ្យមនៃអនុគមន៍ ¦ Average value of a function
ex - ដើម្បីបានតម្លៃប្រហែលនៃសីតុណ្ហភាពប្រចាំថ្ងៃ គេអាចកម្រិតសីតុណ្ហភាពនៅលើសីតុណ្ហមាត្រមួយនៅរៀងរាល់ម៉ោង ដោយចាប់ពីម៉ោងសូន្យទៅ ហើយទទួលបានលទ្ធផលដូចតទៅ៖ $f(0)$ , $f(1)$ , $f(2)$ , …, $f(22)$ , $f(23)$។ ¦ To get an approximate value of the temperature of a day, read the temperature on a thermometer every hour, starting at hour zero. The results are: $f(0)$ , $f(1)$ , $f(2)$ , …, $f(22)$ , $f(23)$.
p តម្លៃប្រហែលនៃសីតុណ្ហភាពមធ្យមប្រចាំថ្ងៃ ¦ The approximate average temperature of the day is
L \footnotesize\frac{f(0)+f(1)+f(2)+\dots+f(22)+f(23)}{24}
p គេនឹងបានតម្លៃប្រហែលនៃសីតុណ្ហភាពមធ្យមកាន់តែជាក់លាក់ បើគេអានកម្រិតសីតុណ្ហភាពនៅរៀងរាល់នាទី។ ¦ The approximate average temperature is more exact if the temperature is read every minute.
p ជាទូទៅ $y=f(x)$ ជាអនុគមន៍កំណត់ និងជាប់លើចន្លោះ $[a,\ b]$ នោះគេបានតម្លៃមធ្យមនៃអនុគមន៍ $f$ លើចន្លោះ $[a,\ b]$ តាមរបៀបដូចខាងក្រោម៖ ¦ In general, if $y=f(x)$ is defined and continuous on the interval $[a,\ b]$, the average value of $f$ on $[a,\ b]$ is found as follows:
p – ចែកចន្លោះ $[a,\ b]$ ជា $n$ ចន្លោះស្មើគ្នា ហើយចន្លោះនីមួយៗមានប្រវែង $\Delta x=\frac{b-a}{n}$។ យក $x_1,\ x_2,\ \dots,\ x_n$ ជាតម្លៃនៅក្នុងចន្លោះតូចៗនីមួយៗរៀងគ្នា។ ¦ – Divide the interval $[a,\ b]$ into $n$ equal intervals, each with the length $\Delta x=\frac{b-a}{n}$. Take a value $x_1,\ x_2,\ \dots,\ x_n$ in each small interval.
p – រកតម្លៃប្រហែលនៃតម្លៃមធ្យមរបស់ $f$ នៅលើ $[a,\ b]$ ¦ – Find an approximate value of the average value of $f$ on $[a,\ b]$
L \small\frac{f(x_1)+f(x_2)+f(x_3)+\dots+f(x_n)}{n} ; \small=\frac{1}{b-a}\left[f(x_1)\frac{b-a}{n}+f(x_2)\frac{b-a}{n}\right. ; \small\quad\left.+\dots+f(x_n)\frac{b-a}{n}\right] ; =\frac{1}{b-a}[f(x_1)\Delta x+f(x_2)\Delta x ; \quad+\dots+f(x_n)\Delta x] ; =\frac{1}{b-a}\sum_{k=1}^nf(x_k)\Delta x
p បើ $n\to+\infty$ នោះ $\frac{1}{b-a}\sum_{k=1}^nf(x_k)\Delta x$ មានតម្លៃកាន់តែជាក់លាក់ ហើយខិតទៅជិតតម្លៃមធ្យម $y_m$ នៃ $f$ លើ $[a,\ b]$៖ ¦ If $n\to+\infty$, the value of $\frac{1}{b-a}\sum_{k=1}^nf(x_k)\Delta x$ is more and more exact and approaches the average value $y_m$ of $f$ on $[a,\ b]$:
// book: the last limit has no sum sign
L y_m=\lim_{n\to+\infty}\left[\frac{1}{b-a}\sum_{k=1}^nf(x_k)\Delta x\right] ; =\frac{1}{b-a}\lim_{n\to+\infty}\sum_{k=1}^nf(x_k)\Delta x
l ឬ $y_m=\frac{1}{b-a}\int_a^bf(x)\,dx$ ¦ or $y_m=\frac{1}{b-a}\int_a^bf(x)\,dx$
boxt និយមន័យ ¦ Definition || បើ $f$ ជាប់លើចន្លោះបិទ $[a,\ b]$ នោះតម្លៃមធ្យមនៃអនុគមន៍ធៀបនឹង $x$ កំណត់ដោយ $y_m=\frac{1}{b-a}\int_a^bf(x)\,dx$។ ¦ If $f$ is continuous on the closed interval $[a,\ b]$, the average value of the function with respect to $x$ is $y_m=\frac{1}{b-a}\int_a^bf(x)\,dx$.
h3 • បំណកស្រាយតាមបែបធរណីមាត្រ ¦ Geometric meaning
@a1
p គេមាន $y_m=\frac{1}{b-a}\int_a^bf(x)\,dx$ $(2)$ ¦ We have $y_m=\frac{1}{b-a}\int_a^bf(x)\,dx$ $(2)$
p គុណអង្គទាំងពីរនៃសមីការ $(2)$ នឹង $b-a$ ¦ Multiply both sides of the equation $(2)$ by $b-a$
p គេបាន $y_m\times(b-a)=\int_a^bf(x)\,dx$ $(3)$ ¦ We get $y_m\times(b-a)=\int_a^bf(x)\,dx$ $(3)$
p បើ $f(x)\ge0$ នៅលើ $[a,\ b]$ នោះសមភាពអង្គខាងស្តាំនៃ $(3)$ គឺជាផ្ទៃក្រឡានៃផ្នែកប្លង់ដែលខណ្ឌដោយក្រាបតាង $y=f(x)$ អ័ក្សអាប់ស៊ីស បន្ទាត់ឈរ $x=a$ និង $x=b$។ ¦ If $f(x)\ge0$ on $[a,\ b]$, the right side of the equality $(3)$ is the area bounded by the graph of $y=f(x)$, the x-axis and the vertical lines $x=a$ and $x=b$.
p ចំណែកអង្គខាងឆ្វេងនៃ $(3)$ គឺជាផ្ទៃក្រឡានៃចតុកោណកែងដែលមានទទឹង $y_m$ និងបណ្តោយ $b-a$។ ¦ The left side of $(3)$ is the area of the rectangle with the width $y_m$ and the length $b-a$.
p ដូចនេះ តាមសមភាព $(3)$ គេអាចអះអាងថាតម្លៃមធ្យមនៃអនុគមន៍ $f$ លើចន្លោះ $[a,\ b]$ គឺជាទទឹងចតុកោណកែងដែលមានបណ្តោយ $b-a$ និងផ្ទៃក្រឡាស្មើផ្ទៃក្រឡាផ្នែកប្លង់ ដែលកំណត់ដោយក្រាបតាង $f$ អ័ក្សអាប់ស៊ីស បន្ទាត់ឈរ $x=a$ និង $x=b$។ ¦ So the equality $(3)$ shows that the average value of the function $f$ on the interval $[a,\ b]$ is the width of the rectangle whose length is $b-a$ and whose area equals the area bounded by the graph of $f$, the x-axis and the vertical lines $x=a$ and $x=b$.
model - គណនាតម្លៃមធ្យមនៃអនុគមន៍ $y=\sqrt x$ នៅលើចន្លោះ $[0,\ 4]$។ ¦ Calculate the average value of the function $y=\sqrt x$ on the interval $[0,\ 4]$.
ans តម្លៃមធ្យមនៃអនុគមន៍ $y=\sqrt x$ ពី $x=0$ ទៅ $x=4$ កំណត់ដោយ ¦ The average value of the function $y=\sqrt x$ from $x=0$ to $x=4$ is
L y_m=\frac{1}{b-a}\int_a^bf(x)\,dx=\frac{1}{4-0}\int_0^4\sqrt x\,dx ; =\frac{1}{4}\int_0^4x^{\frac{1}{2}}\,dx=\frac{1}{4}\cdot\frac{2}{3}\left[x^{\frac{3}{2}}\right]_0^4 ; =\frac{1}{6}\cdot8=\frac{4}{3}
model -
- គណនាតម្លៃមធ្យមនៃអនុគមន៍ $y=\sin x$ នៅលើចន្លោះ $\left[0,\ \frac{\pi}{2}\right]$។ ¦ Calculate the average value of the function $y=\sin x$ on the interval $\left[0,\ \frac{\pi}{2}\right]$.
- សង់ក្រាបតាងអនុគមន៍ $y=\sin x$ និងចតុកោណកែងដែលមានទទឹងជាតម្លៃមធ្យមនៃ $y$។ ¦ Draw the graph of the function $y=\sin x$ and the rectangle whose width is the average value of $y$.
ans
// book: on [a, b]
k1 តម្លៃមធ្យមនៃអនុគមន៍ $y=\sin x$ នៅលើ $\left[0,\ \frac{\pi}{2}\right]$ ¦ The average value of the function $y=\sin x$ on $\left[0,\ \frac{\pi}{2}\right]$
L y_m=\frac{1}{b-a}\int_a^bf(x)\,dx ; =\frac{1}{\frac{\pi}{2}-0}\int_0^{\frac{\pi}{2}}\sin x\,dx ; =-\frac{2}{\pi}\Big[\cos x\Big]_0^{\frac{\pi}{2}}=\frac{2}{\pi}
k2 សង់ក្រាបតាងអនុគមន៍ $y=\sin x$ និងសង់ចតុកោណកែងដែលមានទទឹងជាតម្លៃមធ្យមនៃ $y$ ¦ Draw the graph of the function $y=\sin x$ and the rectangle whose width is the average value of $y$
@a2
do -
- គណនាតម្លៃមធ្យមនៃអនុគមន៍ $y=\sqrt{2x+1}$ នៅលើចន្លោះ $[4,\ 12]$។ ¦ Calculate the average value of the function $y=\sqrt{2x+1}$ on the interval $[4,\ 12]$.
- សង់ក្រាបតាងអនុគមន៍ $y=\sqrt{2x+1}$ និងចតុកោណកែងដែលមានទទឹងជាតម្លៃមធ្យមនៃ $y$។ ¦ Draw the graph of the function $y=\sqrt{2x+1}$ and the rectangle whose width is the average value of $y$.
h2 4. ប្រវែងធ្នូនៃក្រាប ¦ Length of an arc of a graph
p $f$ ជាអនុគមន៍ជាប់ និងកំណត់ដោយ $y=f(x)$ និងមានក្រាប $C$។ ¦ $f$ is a continuous function defined by $y=f(x)$ and its graph is $C$.
p គេអាចរកប្រវែងធ្នូ $AB$ នៃក្រាប $C$ ដែលនៅចន្លោះបន្ទាត់ឈរ $x=a$ និង $x=b$ តាមរបៀបដូចខាងក្រោម៖ ¦ The length of the arc $AB$ of the graph $C$ between the vertical lines $x=a$ and $x=b$ can be found as follows:
p គេចែកចន្លោះ $[a,\ b]$ ជា $n$ ចំណែករួចយកចំណុច $P_0(x,\ f(x))$ និង $P_1(x+\Delta x,\ f(x+\Delta x))$ ដោយ $a\le x\lt x+\Delta x\le b$។ ¦ Divide the interval $[a,\ b]$ into $n$ parts, then take the points $P_0(x,\ f(x))$ and $P_1(x+\Delta x,\ f(x+\Delta x))$ with $a\le x\lt x+\Delta x\le b$.
@l1
p តាង $\Delta y=f(x+\Delta x)-f(x)$ និង $\Delta L=P_0P_1$ ¦ Let $\Delta y=f(x+\Delta x)-f(x)$ and $\Delta L=P_0P_1$
p គេបាន ¦ We get
L \Delta L=\sqrt{(\Delta x)^2+(\Delta y)^2} ; \Delta L=\sqrt{\left(1+\left(\frac{\Delta y}{\Delta x}\right)^2\right)\cdot(\Delta x)^2} ; =\sqrt{\left(1+\left(\frac{\Delta y}{\Delta x}\right)^2\right)}\cdot\Delta x ; dL=\sqrt{1+\left(\frac{dy}{dx}\right)^2}\cdot dx
p គេបានប្រវែងធ្នូ $AB$ នៃក្រាបតាង $y=f(x)$ ដែលនៅចន្លោះ បន្ទាត់ឈរ $x=a$ និង $x=b$ ដែលកំណត់ដោយ ¦ The length of the arc $AB$ of the graph of $y=f(x)$ between the vertical lines $x=a$ and $x=b$ is
L L=\int_a^b\sqrt{1+\left(\frac{dy}{dx}\right)^2}\,(dx) ; =\int_a^b\sqrt{1+[f'(x)]^2}\,dx
box ប្រវែងធ្នូនៃក្រាបតាងអនុគមន៍ $f$ ដែលនៅចន្លោះ បន្ទាត់ឈរ $x=a$ និង $x=b$ កំណត់ដោយ ¦ The length of the arc of the graph of the function $f$ between the vertical lines $x=a$ and $x=b$ is || $L=\int_a^b\sqrt{1+[f'(x)]^2}\,dx$
model - គណនាប្រវែងធ្នូនៃក្រាបតាងអនុគមន៍ $y=f(x)=\frac{4\sqrt2}{3}x^{\frac{3}{2}}-1$ នៅចន្លោះបន្ទាត់ឈរ $x=0$ និង $x=1$។ ¦ Calculate the length of the arc of the graph of the function $y=f(x)=\frac{4\sqrt2}{3}x^{\frac{3}{2}}-1$ between the vertical lines $x=0$ and $x=1$.
ans
@l2
p គេមាន $y=f(x)=\frac{4\sqrt2}{3}x^{\frac{3}{2}}-1$ ¦ We have $y=f(x)=\frac{4\sqrt2}{3}x^{\frac{3}{2}}-1$
L y'=f'(x)=\frac{4\sqrt2}{3}\cdot\frac{3}{2}x^{\frac{3}{2}-1}=2\sqrt2x^{\frac{1}{2}} ; 1+(y')^2=1+\left(2\sqrt2x^{\frac{1}{2}}\right)^2=1+8x
p ប្រវែងធ្នូនៃក្រាបតាងអនុគមន៍ $y=f(x)=\frac{4\sqrt2}{3}x^{\frac{3}{2}}-1$ នៅចន្លោះបន្ទាត់ឈរ $x=0$ និង $x=1$ កំណត់ដោយ ¦ The length of the arc of the graph of $y=f(x)=\frac{4\sqrt2}{3}x^{\frac{3}{2}}-1$ between the vertical lines $x=0$ and $x=1$ is
L L=\int_a^b\sqrt{1+(f'(x))^2}\,dx ; =\int_0^1\sqrt{1+8x}\,dx ; =\int_0^1\frac{(1+8x)^{\frac{1}{2}}(1+8x)'}{8}\,dx ; =\frac{2}{3}\cdot\frac{1}{8}\left[(1+8x)^{\frac{3}{2}}\right]_0^1 ; =\frac{1}{12}(9)^{\frac{3}{2}}-\frac{1}{12}=\frac{27-1}{12} ; =\frac{26}{12}=\frac{13}{6}
l $L=\frac{13}{6}$ ឯកតាប្រវែង។ ¦ $L=\frac{13}{6}$ units of length.
do -
- គណនាប្រវែងធ្នូនៃក្រាបតាងអនុគមន៍ $y=f(x)=\frac{1}{3}(x^2+2)^{\frac{3}{2}}$ នៅចន្លោះបន្ទាត់ឈរ $x=0$ និង $x=3$។ ¦ Calculate the length of the arc of the graph of the function $y=f(x)=\frac{1}{3}(x^2+2)^{\frac{3}{2}}$ between the vertical lines $x=0$ and $x=3$.
- ឧបមាថា $a\ge\frac{5}{9}$។ តាង $L(a)$ ជាប្រវែងនៃក្រាប $y=x^{\frac{3}{2}}$ នៅចន្លោះបន្ទាត់ឈរ $x=\frac{5}{9}$ និង $x=a$។ រកអនុគមន៍ $L(a)$ និងតម្លៃនៃ $a$ បើ $L(a)=7$។ ¦ Suppose $a\ge\frac{5}{9}$. Let $L(a)$ be the length of the graph of $y=x^{\frac{3}{2}}$ between the vertical lines $x=\frac{5}{9}$ and $x=a$. Find the function $L(a)$ and the value of $a$ if $L(a)=7$.
sum • បើអនុគមន៍ $f$ វិជ្ជមាន ហើយជាប់លើចន្លោះ $[a,\ b]$ នោះមាឌនៃសូលីតបរិវត្តបានពីរង្វិលជុំវិញអ័ក្សអាប់ស៊ីសនៃផ្ទៃដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=f(x)$ អ័ក្សអាប់ស៊ីស បន្ទាត់ឈរ $x=a$ និង $x=b$ កំណត់ដោយ $V=\lim_{n\to+\infty}\sum_{k=1}^n\pi[f(x_k)]^2\Delta x$ $=\pi\int_a^b[f(x)]^2\,dx$។ ¦ • If the function $f$ is positive and continuous on the interval $[a,\ b]$, the volume of the solid made by turning about the x-axis the area bounded by the graph of $y=f(x)$, the x-axis and the vertical lines $x=a$ and $x=b$ is $V=\lim_{n\to+\infty}\sum_{k=1}^n\pi[f(x_k)]^2\Delta x$ $=\pi\int_a^b[f(x)]^2\,dx$. || • មាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្សអាប់ស៊ីសនៃផ្ទៃដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=f(x)$ និង $y=g(x)$ លើចន្លោះ $[a,\ b]$ ដែល $f(x)\ge g(x)$ កំណត់ដោយ $V=\pi\int_a^b[f(x)]^2\,dx-\pi\int_a^b[g(x)]^2\,dx$។ ¦ • The volume of the solid made by turning about the x-axis the area bounded by the graphs of the functions $y=f(x)$ and $y=g(x)$ on the interval $[a,\ b]$, where $f(x)\ge g(x)$, is $V=\pi\int_a^b[f(x)]^2\,dx-\pi\int_a^b[g(x)]^2\,dx$. || • អនុគមន៍ $F$ ដែលកំណត់លើចន្លោះ $[a,\ b]$ ដោយ $F(x)=\int_a^xf(t)\,dt$ ហៅថាអនុគមន៍កំណត់តាមអាំងតេក្រាលកំណត់ $\frac{d}{dx}[F(x)]=\frac{d}{dx}\left[\int_a^xf(t)\,dt\right]=f(x)$។ ¦ • The function $F$ defined on the interval $[a,\ b]$ by $F(x)=\int_a^xf(t)\,dt$ is called a function defined by a definite integral: $\frac{d}{dx}[F(x)]=\frac{d}{dx}\left[\int_a^xf(t)\,dt\right]=f(x)$. || • តម្លៃមធ្យមនៃអនុគមន៍ $f$ កំណត់ និងជាប់លើ $[a,\ b]$ កំណត់ដោយ $y_m=\frac{1}{b-a}\int_a^bf(x)\,dx$។ ¦ • The average value of a function $f$ defined and continuous on $[a,\ b]$ is $y_m=\frac{1}{b-a}\int_a^bf(x)\,dx$. || • ប្រវែងធ្នូនៃក្រាបអនុគមន៍ $f$ ចំពោះ $a\le x\le b$ កំណត់ដោយ $L=\int_a^b\sqrt{1+[f'(x)]^2}\,dx$។ ¦ • The length of the arc of the graph of the function $f$ for $a\le x\le b$ is $L=\int_a^b\sqrt{1+[f'(x)]^2}\,dx$.
q
*
- គណនាមាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្ស $x'ox$ នៃផ្ទៃក្រឡាដែលខណ្ឌដោយក្រាប តាងអនុគមន៍ $y=2x+1$ អ័ក្ស $x'ox$ បន្ទាត់ឈរ $x=1$ និង $x=3$។ ¦ Calculate the volume of the solid made by turning about the axis $x'ox$ the area bounded by the graph of the function $y=2x+1$, the axis $x'ox$ and the vertical lines $x=1$ and $x=3$.
- គណនាមាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្ស $x'ox$ នៃផ្ទៃក្រឡាដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=x^2+1$ អ័ក្ស $x'ox$ បន្ទាត់ឈរ $x=0$ និង $x=3$។ ¦ Calculate the volume of the solid made by turning about the axis $x'ox$ the area bounded by the graph of the function $y=x^2+1$, the axis $x'ox$ and the vertical lines $x=0$ and $x=3$.
- គណនាមាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្ស $x'ox$ នៃផ្ទៃក្រឡាដែលខណ្ឌដោយក្រាប តាងអនុគមន៍ $y=\sqrt x-3$ អ័ក្ស $x'ox$ បន្ទាត់ឈរ $x=4$ ទៅ $x=9$។ ¦ Calculate the volume of the solid made by turning about the axis $x'ox$ the area bounded by the graph of the function $y=\sqrt x-3$, the axis $x'ox$ and the vertical lines from $x=4$ to $x=9$.
*
- គណនាមាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្ស $x'ox$ នៃផ្ទៃក្រឡាដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $f(x)=x^2$ និង $g(x)=4x-x^2$។ ¦ Calculate the volume of the solid made by turning about the axis $x'ox$ the area bounded by the graphs of the functions $f(x)=x^2$ and $g(x)=4x-x^2$.
- គណនាមាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្ស $x'ox$ នៃផ្ទៃក្រឡាដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $f(x)=x^2-2x+3$ និង $g(x)=9-x$។ ¦ Calculate the volume of the solid made by turning about the axis $x'ox$ the area bounded by the graphs of the functions $f(x)=x^2-2x+3$ and $g(x)=9-x$.
* ចំពោះអនុគមន៍ $F(x)=\int_1^x\sin\pi t\,dt$។ គណនា ¦ For the function $F(x)=\int_1^x\sin\pi t\,dt$, calculate
- $F(-1)$
- $F'(0)$
- $F'\left(\frac{1}{2}\right)$
- $F''(x)$
* ផ្ទៃក្រឡា $A$ ខណ្ឌដោយក្រាបតាងអនុគមន៍ $g(t)=4-\frac{4}{t^2}$ និងអ័ក្សអាប់ស៊ីសលើចន្លោះ $[1,\ x]$ កំណត់ដោយ $A(x)=\int_1^x\left(4-\frac{4}{t^2}\right)\,dt$។ ¦ The area $A$ bounded by the graph of the function $g(t)=4-\frac{4}{t^2}$ and the axis of abscissas on the interval $[1,\ x]$ is $A(x)=\int_1^x\left(4-\frac{4}{t^2}\right)\,dt$.
- គណនា $A$ ជាអនុគមន៍នៃ $x$។ តើក្រាបតាងអនុគមន៍ $A$ មានសមីការអាស៊ីមតូតដេកឬទេ? ¦ Calculate $A$ as a function of $x$. Does the graph of the function $A$ have a horizontal asymptote?
// book: of the graph of g, but g has only the horizontal asymptote y = 4
- រកសមីការអាស៊ីមតូតទ្រេតនៃក្រាបតាងអនុគមន៍ $A$។ ¦ Find the equation of the oblique asymptote of the graph of the function $A$.
* គណនា $F'(x)$ បើ ¦ Calculate $F'(x)$ if
- $F(x)=\int_x^{x+2}(4t+1)\,dt$
- $F(x)=\int_{-x}^xt^3\,dt$
- $F(x)=\int_0^{\sin x}\sqrt t\,dt$
// book: dx in place of dt
- $F(x)=\int_2^{x^2}\frac{1}{t^2}\,dt$
- $F(x)=\int_0^{x^3}\sin t\,dt$
- $F(x)=\int_{\sin x}^0\frac{1}{2+t}\,dt$
*
- បង្ហាញថាបើ $f(t)$ ជាអនុគមន៍សេស នោះ $F(x)=\int_a^xf(t)\,dt$ គ្រប់ $x\in\mathbb{R}$ ជាអនុគមន៍សេសដែរឬទេ? ¦ If $f(t)$ is an odd function, is $F(x)=\int_a^xf(t)\,dt$ for every $x\in\mathbb{R}$ also an odd function? Show it.
* អ្នកបោះដុំស្ករសូកូឡាបានទទួលវិក័យប័ត្រទូទាត់ចំនួន $1200$ រៀងរាល់ $30$ ថ្ងៃម្តង។ ស្ករសូកូឡាត្រូវបានលក់បន្តឱ្យអ្នកលក់រាយដោយអត្រាថេរ និង $x$ ជាថ្ងៃបន្ទាប់ពីវិក័យប័ត្រមកដល់ ហើយបញ្ជីទូទាត់កំណត់ដោយ $I(x)=1200-40x$។ គណនាមធ្យមប្រចាំថ្ងៃនៃការទូទាត់។ គណនាមធ្យមប្រចាំថ្ងៃនៃថ្លៃលក់ស្ករសូកូឡា បើស្ករសូកូឡាមួយគ្រាប់ថ្លៃ $300$ រៀល។ ¦ A chocolate wholesaler receives an invoice for $1200$ pieces every $30$ days. The chocolate is sold on to retailers at a constant rate, $x$ is the number of days after the invoice arrives, and the account is given by $I(x)=1200-40x$. Calculate the daily average of the account. Calculate the daily average of the selling price of the chocolate if one piece costs $300$ riels.
*
- គណនាប្រវែងធ្នូនៃក្រាបតាងអនុគមន៍ $y=\frac{x^3}{3}+\frac{1}{4x}$ ពី $x=1$ ទៅ $x=3$ ¦ Calculate the length of the arc of the graph of the function $y=\frac{x^3}{3}+\frac{1}{4x}$ from $x=1$ to $x=3$
- ឧបមាថា $f(x)=\frac{1}{2}(e^x+e^{-x})$។ បន្ទាត់ជួបអ័ក្សអរដោនេត្រង់ចំណុច $B$ ហើយប៉ះនឹងក្រាបតាង $f$ ត្រង់ចំណុច $A(a,\ f(a))$ ដែល $a\gt0$។ ប្រៀបធៀបប្រវែងនៃអង្កត់ $AB$ និងប្រវែងធ្នូនៃក្រាបតាង $f$ នៅចន្លោះបន្ទាត់ឈរ $x=0$ និង $x=a$។ ¦ Suppose $f(x)=\frac{1}{2}(e^x+e^{-x})$. A line meets the y-axis at the point $B$ and touches the graph of $f$ at the point $A(a,\ f(a))$, where $a\gt0$. Compare the length of the segment $AB$ with the length of the arc of the graph of $f$ between the vertical lines $x=0$ and $x=a$.
* រកផ្ទៃក្រឡា $S$ នៃស្វ៊ែដែលមានកាំ $r$។ ¦ Find the area $S$ of a sphere with the radius $r$.
qc
* គណនាអាំងតេក្រាលខាងក្រោមនេះ៖ ¦ Calculate the integrals below:
// book: from 2 to 2
- $\int_{-2}^2(4-x^2)(2+x)^n\,dx$
- $\int_6^8\frac{x}{x^2-6x+8}\,dx$
- $\int_0^1\frac{x^2}{x^2-x-2}\,dx$
- $\int_1^3\frac{x-1}{\sqrt x}\,dx$
- $\int_0^\pi\cos mx\cos nx\,dx$ $(m,\ n\in\mathbb{N})$
- $\int_0^1\frac{x}{1+3x^2}\,dx$
- $\int_0^{\frac{\pi}{2}}\frac{\sin2x}{3+\cos^2x}\,dx$
- $\int_0^{\frac{\pi}{2}}x^2\cos^2x\,dx$
* គណនា ¦ Calculate
- $\int_0^\pi e^{-at}\cos^2\frac{t}{2}\,dt$ $(a\ne0)$
- $\int_1^e\frac{\sin(\pi\ln x)}{x}\,dx$
- $\int_0^{\sqrt{\ln6}}\frac{x}{e^{-x^2}+e^{x^2}+2}\,dx$
- $\int_0^1(4-x^2-\sqrt{1-x^2})\,dx$
- $\int_0^1\frac{dx}{\sqrt{4-x^2}}$
- $\int_0^a\sqrt{2ax-x^2}\,dx$
- $\int_0^a(x^2+a^2)^{\frac{3}{2}}\,dx$ $(a\gt0)$
- $\int_0^1\frac{2x}{x^2-x+1}\,dx$
* គណនាមាឌសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្ស $x'ox$ នៃផ្ទៃដែលខណ្ឌដោយក្រាភិចតាងអនុគមន៍ $f(x)=x+6$ និង $g(x)=x^2$ លើចន្លោះ $x\in[-2,\ 3]$។ ¦ Calculate the volume of the solid made by turning about the axis $x'ox$ the area bounded by the graphs of the functions $f(x)=x+6$ and $g(x)=x^2$ on the interval $x\in[-2,\ 3]$.
* គណនាមាឌសូលីតបរិវត្តកំណត់បានពីរង្វិលនៃផ្ទៃខណ្ឌដោយក្រាភិចតាងអនុគមន៍ $y=\sqrt{3-x}$ និងអ័ក្ស $x'ox$ , $(-1\le x\le2)$ ជុំវិញអ័ក្ស $x'ox$។ ¦ Calculate the volume of the solid made by turning the area bounded by the graph of the function $y=\sqrt{3-x}$ and the axis $x'ox$ , $(-1\le x\le2)$ about the axis $x'ox$.
* គណនាមាឌសូលីតបរិវត្តកំណត់បានពីរង្វិលចំនួន $360^\circ$ ជុំវិញអ័ក្សអាប់ស៊ីសនៃផ្ទៃខណ្ឌដោយក្រាភិចតាងអនុគមន៍ $y=1-x^2$ និងអ័ក្ស $x'ox$ , $x\in[-1,\ 1]$ ¦ Calculate the volume of the solid made by turning through $360^\circ$ about the x-axis the area bounded by the graph of the function $y=1-x^2$ and the axis $x'ox$ , $x\in[-1,\ 1]$
* គណនាមាឌសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្ស $x'ox$ នៃផ្ទៃដែលខណ្ឌដោយក្រាភិចតាងអនុគមន៍ $f(x)=2x^2$ និង $g(x)=4x-x^2$។ ¦ Calculate the volume of the solid made by turning about the axis $x'ox$ the area bounded by the graphs of the functions $f(x)=2x^2$ and $g(x)=4x-x^2$.
* គណនាមាឌសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្ស $x'ox$ នៃផ្ទៃដែលខណ្ឌដោយក្រាភិចតាងអនុគមន៍ $f(x)=2-x^2$ និង $g(x)=x$ លើចន្លោះ $x\in[0,\ 1]$។ ¦ Calculate the volume of the solid made by turning about the axis $x'ox$ the area bounded by the graphs of the functions $f(x)=2-x^2$ and $g(x)=x$ on the interval $x\in[0,\ 1]$.
* គណនាមាឌសូលីតបរិវត្តកំណត់បានពីរង្វិលចំនួន $180^\circ$ ជុំវិញអ័ក្ស $x'ox$ នៃផ្ទៃដែលខណ្ឌដោយក្រាភិចតាងអនុគមន៍ $f(x)=8-x^2$ និង $g(x)=x^2$។ ¦ Calculate the volume of the solid made by turning through $180^\circ$ about the axis $x'ox$ the area bounded by the graphs of the functions $f(x)=8-x^2$ and $g(x)=x^2$.
* គណនាផ្ទៃក្រឡាដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=\sin\frac{\pi}{2}x$ និង $y=x^4$។ ¦ Calculate the area bounded by the graphs of the functions $y=\sin\frac{\pi}{2}x$ and $y=x^4$.
* គណនាផ្ទៃក្រឡាដែលខណ្ឌដោយក្រាបតាងអនុគមន៍ $y=\sin^3x$ និង $y=\cos^3x$ នៅចន្លោះ $x=\frac{\pi}{4}$ និង $x=\frac{5\pi}{4}$។ ¦ Calculate the area bounded by the graphs of the functions $y=\sin^3x$ and $y=\cos^3x$ between $x=\frac{\pi}{4}$ and $x=\frac{5\pi}{4}$.
* គណនាផ្ទៃក្រឡាដែលខណ្ឌដោយក្រាប $C_1$ និង $C_2$ អនុគមន៍ $y=\sin x$ $(0\le x\le\pi)$ និង $y=\sin3x$ , $(0\le x\le\pi)$។ ¦ Calculate the area bounded by the graphs $C_1$ and $C_2$ of the functions $y=\sin x$ $(0\le x\le\pi)$ and $y=\sin3x$ , $(0\le x\le\pi)$.
* ពិនិត្យក្រាប $y=\sin2x$ និង $y=\cos x$ ដែល $0\le x\le\pi$។ ¦ Look at the graphs of $y=\sin2x$ and $y=\cos x$ where $0\le x\le\pi$.
- រកកូអរដោនេចំណុចប្រសព្វនៃក្រាបទាំងនេះ។ ¦ Find the coordinates of the common points of these graphs.
- រកផ្ទៃក្រឡា $S$ ដែលខណ្ឌដោយក្រាបទាំងពីរ។ ¦ Find the area $S$ bounded by the two graphs.
* $C$ ជាក្រាបតាង $f(x)=\ln(x+1)$ និង $l$ ជាបន្ទាត់ប៉ះនឹង $C$ ដែលមានមេគុណប្រាប់ទិសស្មើនឹង $\frac{1}{2}$។ ¦ $C$ is the graph of $f(x)=\ln(x+1)$ and $l$ is the tangent to $C$ with the slope $\frac{1}{2}$.
- រកសមីការបន្ទាត់ប៉ះ $l$។ ¦ Find the equation of the tangent $l$.
- គណនាមាឌនៃសូលីតបរិវត្តកំណត់បានពីរង្វិលជុំវិញអ័ក្ស $x'ox$ នៃផ្ទៃក្រឡាដែលខណ្ឌដោយក្រាប $C$ , $l$ និងអ័ក្សអរដោនេ។ ¦ Calculate the volume of the solid made by turning about the axis $x'ox$ the area bounded by the graph $C$ , $l$ and the y-axis.
* តាង $C$ ជាក្រាប $y=e^{2x-1}$ និង $l$ ជាបន្ទាត់ប៉ះក្រាប $C$ ត្រង់ចំណុច $P(1,\ e)$។ ¦ Let $C$ be the graph of $y=e^{2x-1}$ and $l$ the tangent to the graph $C$ at the point $P(1,\ e)$.
- រកសមីការបន្ទាត់ $l$។ ¦ Find the equation of the line $l$.
- រកផ្ទៃក្រឡា $S$ ដែលខណ្ឌដោយក្រាប $C$ បន្ទាត់ $l$ និងអ័ក្សអរដោនេ។ ¦ Find the area $S$ bounded by the graph $C$, the line $l$ and the y-axis.
* តាង $C$ ជាក្រាប $y=xe^x$ , $l_1$ និង $l_2$ ជាបន្ទាត់ប៉ះ $C$ ដែលគូសចេញពីចំណុច $\left(\frac{1}{2},\ 0\right)$។ ¦ Let $C$ be the graph of $y=xe^x$ , and $l_1$ and $l_2$ the tangents to $C$ drawn from the point $\left(\frac{1}{2},\ 0\right)$.
- រកសមីការបន្ទាត់ប៉ះ $l_1$ , $l_2$។ ¦ Find the equations of the tangents $l_1$ , $l_2$.
- រកផ្ទៃក្រឡា $S$ ដែលខណ្ឌដោយក្រាប $C$ និងបន្ទាត់ប៉ះដែលមាននៅក្នុងសំណួរទី $1$។ ¦ Find the area $S$ bounded by the graph $C$ and the tangents of question $1$.
`({s1,s2,s3,s4,s5,s6,m1,m2,v1,v2,v3,m3,h1,h2,a1,a2,l1,l2}));
}

;
/* ---------- Answers to grade 12, chapter 4 lesson 2 and the exercises of chapter 4, book 12a pages 76-90 ---------- */
{
// integrals, sums and limits in full size
const M=s=>MA({raw:[s.raw[0].replace(/\\(int|sum|lim)(?![a-z])/g,'\\displaystyle\\$1')]});
// graph: gr(description, w, h, [x from, x to, y from, y to], (g, q)=>…): q.X q.Y places, q.cv curve, q.ar shaded part between two curves, q.ax axes, q.tx q.ty numbers, q.t words with a halo, q.sg line in graph units, q.in integral sign with limits, q.el circle seen from the side (1 right half, 2 left half), q.so solid of revolution about the axis
const gr=(en,w,h,[x0,x1,y0,y1],f)=>DW(en,w,h,g=>{const X=x=>(x-x0)/(x1-x0)*w,Y=y=>h-(y-y0)/(y1-y0)*h,C=(F,a,b,n=70)=>Array.from({length:n+1},(_,i)=>{const x=a+(b-a)*i/n;return rd(X(x))+' '+rd(Y(F(x)))}).join('L'),H='paint-order="stroke" stroke="var(--bg)" stroke-width="4" stroke-linejoin="round"',
q={X,Y,cv(F,a,b,W=2.2,e){g.p('M'+C(F,a,b),W,0,e);return q},ar(F,K,a,b,v=.2){g.p('M'+C(F,a,b)+'L'+C(K,b,a)+'Z',0,v);return q},sg(a,b,c,d,W=1.6,e){g.l(X(a),Y(b),X(c),Y(d),W,e);return q},dt(x,y){g.dot(X(x),Y(y));return q},t(x,y,t,z=14,a='middle'){g.t(x,y,t,z,a,H);return q},
sb(x,y,t,s,z=14){g.t(x,y,t,z,'middle',H).t(x+z*.5,y+4,s,z*.72,'start',H);return q},
ax(o='O',l){g.a(0,Y(0),w-2,Y(0),1.6).a(X(0),h,X(0),2,1.6);q.t(w-6,Y(0)+17,'x').t(X(0)+12,13,'y');if(o)q.t(X(0)-9,Y(0)+16,o,13);if(l)q.t(8,Y(0)+17,'x′').t(X(0)-12,h-3,'y′');return q},
tx(v,t=String(v).replace('-','−'),d=0){g.l(X(v),Y(0)-3,X(v),Y(0)+3,1.4);return q.t(X(v)+d,Y(0)+17,t,13)},ty(v,t=String(v).replace('-','−'),d=0){g.l(X(0)-3,Y(v),X(0)+3,Y(v),1.4);return q.t(X(0)-7,Y(v)+5+d,t,13,'end')},
in(x,y,p,a,b,r){q.t(x,y,p,14,'start');const u=x+p.length*7.2+2;g.p(`M${rd(u+11)} ${rd(y-15)}c-4 -3 -6 1 -6.5 5l-2 13c-.6 4 -2.5 7 -6 4`,1.5).t(u+12,y-9,b,11,'start',H).t(u+7,y+13,a,11,'start',H).t(u+21,y,r,14,'start',H);return q},
el(x,r,k,v=0,W=1.6,e,p=3){const a=X(x),t=Y(r),b=2*Y(0)-t,R=(b-t)/2;if(p==3)g.p(`M${rd(a)} ${rd(t)}A${rd(R*k)} ${rd(R)} 0 1 1 ${rd(a)} ${rd(b)}A${rd(R*k)} ${rd(R)} 0 1 1 ${rd(a)} ${rd(t)}`,W,v,e);else g.p(`M${rd(a)} ${rd(p==1?t:b)}A${rd(R*k)} ${rd(R)} 0 0 1 ${rd(a)} ${rd(p==1?b:t)}`,W,v,e);return q},
so(F,a,b,k=.3,v=.12,w=.35){const m=x=>-F(x),H=(x,r)=>{const R=Y(0)-Y(r);return rd(R*k)+' '+rd(R)};g.p('M'+C(F,a,b)+`A${H(b,F(b))} 0 0 1 ${rd(X(b))} ${rd(Y(-F(b)))}L`+C(m,b,a)+(F(a)>.02?`A${H(a,F(a))} 0 0 1 ${rd(X(a))} ${rd(Y(F(a)))}`:'')+'Z',0,v);q.cv(F,a,b,2).cv(m,a,b,2);if(F(a)>.02)q.el(a,F(a),k,0,2,0,2);return q.el(b,F(b),k,w,1.8)}};f(g,q)}),
Z=()=>0,
r1=gr('The curve y = √(2x + 1) and the rectangle on [4, 12] with the height 49/12',320,190,[-2.8,14,-1.1,6],(g,q)=>{const F=x=>Math.sqrt(Math.max(0,2*x+1)),m=49/12;q.ar(()=>m,Z,4,12,.22).ax('O').cv(F,-.5,13.2,2.2).sg(4,0,4,m,2).sg(12,0,12,m,2).sg(4,m,12,m,2).sg(4,0,4,3,1.3).sg(12,m,12,5,1.3,1).sg(0,m,4,m,1.3,1).tx(4).tx(12).ty(m,'49/12').t(q.X(8.2),q.Y(5.3),'y = √(2x+1)').sb(q.X(12)+12,q.Y(2)+5,'y','m')});
answers('g12-volume',M`
do
*
k1 $V=\pi\int_{-2}^1(2-x)^2\,dx$
L =\pi\left[-\frac{(2-x)^3}{3}\right]_{-2}^1 ; =\pi\left(-\frac{1}{3}+\frac{64}{3}\right)=21\pi
l ដូចនេះ $V=21\pi$ ឯកតាមាឌ។ ¦ So $V=21\pi$ units of volume.
k2 $V=\pi\int_{-2}^2(4-x^2)^2\,dx$
L =\pi\int_{-2}^2(16-8x^2+x^4)\,dx ; =\pi\left[16x-\frac{8x^3}{3}+\frac{x^5}{5}\right]_{-2}^2 ; =2\pi\left(32-\frac{64}{3}+\frac{32}{5}\right)=\frac{512\pi}{15}
l ដូចនេះ $V=\frac{512\pi}{15}$ ឯកតាមាឌ។ ¦ So $V=\frac{512\pi}{15}$ units of volume.
*
k1 លើ $[-1,\ 2]$៖ $f(x)-g(x)=2+x-x^2$ ¦ On $[-1,\ 2]$: $f(x)-g(x)=2+x-x^2$
l $=(2-x)(1+x)\ge0$ នោះ $f(x)\ge g(x)\ge0$ ¦ $=(2-x)(1+x)\ge0$, so $f(x)\ge g(x)\ge0$
L V=\pi\int_{-1}^2[(4-x^2)^2-(2-x)^2]\,dx ; =\pi\int_{-1}^2(12+4x-9x^2+x^4)\,dx ; =\pi\left[12x+2x^2-3x^3+\frac{x^5}{5}\right]_{-1}^2 ; =\pi\left[\frac{72}{5}-\left(-\frac{36}{5}\right)\right]=\frac{108\pi}{5}
l ដូចនេះ $V=\frac{108\pi}{5}$ ឯកតាមាឌ។ ¦ So $V=\frac{108\pi}{5}$ units of volume.
k2 $1.$ $f'(x)=e^x$ នោះមេគុណប្រាប់ទិស $f'(1)=e$ ¦ $1.$ $f'(x)=e^x$, so the slope is $f'(1)=e$
L y-e=e(x-1) ; l:\ y=ex
p $2.$ តាង $h(x)=e^x-ex$៖ $h'(x)=e^x-e\le0$ លើ $[0,\ 1]$ និង $h(1)=0$ នោះ $e^x\ge ex\ge0$ ¦ $2.$ Let $h(x)=e^x-ex$: $h'(x)=e^x-e\le0$ on $[0,\ 1]$ and $h(1)=0$, so $e^x\ge ex\ge0$
L V=\pi\int_0^1(e^{2x}-e^2x^2)\,dx ; =\pi\left[\frac{e^{2x}}{2}-\frac{e^2x^3}{3}\right]_0^1 ; =\pi\left(\frac{e^2}{2}-\frac{e^2}{3}-\frac{1}{2}\right)=\frac{\pi(e^2-3)}{6}
l ដូចនេះ $V=\frac{\pi(e^2-3)}{6}$ ឯកតាមាឌ។ ¦ So $V=\frac{\pi(e^2-3)}{6}$ units of volume.
*
k1 $\frac{d}{dx}F(x)=x(x^2+1)=x^3+x$
k2 $\frac{d}{dx}F(x)=x\cos x$ នោះត្រង់ $x=\frac{\pi}{3}$៖ ¦ $\frac{d}{dx}F(x)=x\cos x$, so at $x=\frac{\pi}{3}$:
L \frac{d}{dx}F\left(\frac{\pi}{3}\right)=\frac{\pi}{3}\cos\frac{\pi}{3}=\frac{\pi}{6}
*
k1 $y_m=\frac{1}{12-4}\int_4^{12}\sqrt{2x+1}\,dx$
L =\frac{1}{8}\left[\frac{1}{3}(2x+1)^{\frac{3}{2}}\right]_4^{12} ; =\frac{1}{24}(125-27)=\frac{49}{12}\approx4.08
k2 ចតុកោណកែងមានបណ្តោយ $12-4=8$ និងទទឹង $y_m=\frac{49}{12}$ ¦ The rectangle has the length $12-4=8$ and the width $y_m=\frac{49}{12}$
@r1
*
k1 $f'(x)=\frac{1}{3}\cdot\frac{3}{2}(x^2+2)^{\frac{1}{2}}\cdot2x=x\sqrt{x^2+2}$
L 1+[f'(x)]^2=1+x^2(x^2+2)=(x^2+1)^2 ; L=\int_0^3\sqrt{(x^2+1)^2}\,dx=\int_0^3(x^2+1)\,dx ; =\left[\frac{x^3}{3}+x\right]_0^3=12
l ដូចនេះ $L=12$ ឯកតាប្រវែង។ ¦ So $L=12$ units of length.
k2 $y'=\frac{3}{2}x^{\frac{1}{2}}$ នោះ $1+(y')^2=1+\frac{9x}{4}$ ¦ $y'=\frac{3}{2}x^{\frac{1}{2}}$, so $1+(y')^2=1+\frac{9x}{4}$
L L(a)=\int_{\frac{5}{9}}^a\sqrt{1+\frac{9x}{4}}\,dx ; =\frac{8}{27}\left[\left(1+\frac{9x}{4}\right)^{\frac{3}{2}}\right]_{\frac{5}{9}}^a ; =\frac{8}{27}\left(1+\frac{9a}{4}\right)^{\frac{3}{2}}-1
p បើ $L(a)=7$៖ ¦ If $L(a)=7$:
L \left(1+\frac{9a}{4}\right)^{\frac{3}{2}}=8\times\frac{27}{8}=27 ; 1+\frac{9a}{4}=9 ; a=\frac{32}{9}
q
*
k1 $V=\pi\int_1^3(2x+1)^2\,dx$
L =\pi\left[\frac{(2x+1)^3}{6}\right]_1^3=\frac{\pi(343-27)}{6}=\frac{158\pi}{3}
k2 $V=\pi\int_0^3(x^2+1)^2\,dx$
L =\pi\int_0^3(x^4+2x^2+1)\,dx ; =\pi\left[\frac{x^5}{5}+\frac{2x^3}{3}+x\right]_0^3 ; =\pi\left(\frac{243}{5}+18+3\right)=\frac{348\pi}{5}
k3 $V=\pi\int_4^9(\sqrt x-3)^2\,dx$
L =\pi\int_4^9(x-6\sqrt x+9)\,dx ; =\pi\left[\frac{x^2}{2}-4x^{\frac{3}{2}}+9x\right]_4^9 ; =\pi\left(\frac{27}{2}-12\right)=\frac{3\pi}{2}
p (ឯកតាមាឌ) ¦ (units of volume)
*
k1 $x^2=4x-x^2$ គឺ $2x(x-2)=0$ នោះ $x=0$ , $x=2$ ¦ $x^2=4x-x^2$ is $2x(x-2)=0$, so $x=0$ , $x=2$
l លើ $[0,\ 2]$៖ $4x-x^2\ge x^2\ge0$ ¦ On $[0,\ 2]$: $4x-x^2\ge x^2\ge0$
L V=\pi\int_0^2[(4x-x^2)^2-(x^2)^2]\,dx ; =\pi\int_0^2(16x^2-8x^3)\,dx ; =\pi\left[\frac{16x^3}{3}-2x^4\right]_0^2=\frac{32\pi}{3}
k2 $x^2-2x+3=9-x$ គឺ $(x+2)(x-3)=0$ នោះ $x=-2$ , $x=3$ ¦ $x^2-2x+3=9-x$ is $(x+2)(x-3)=0$, so $x=-2$ , $x=3$
l លើ $[-2,\ 3]$៖ $9-x\ge x^2-2x+3\gt0$ ¦ On $[-2,\ 3]$: $9-x\ge x^2-2x+3\gt0$
L V=\pi\int_{-2}^3[(9-x)^2-(x^2-2x+3)^2]\,dx ; =\pi\int_{-2}^3(-x^4+4x^3-9x^2-6x+72)\,dx ; \small=\pi\left[-\frac{x^5}{5}+x^4-3x^3-3x^2+72x\right]_{-2}^3 ; =\pi\left[\frac{702}{5}-\left(-\frac{548}{5}\right)\right]=250\pi
p (ឯកតាមាឌ) ¦ (units of volume)
*
L F(x)=\left[-\frac{\cos\pi t}{\pi}\right]_1^x=-\frac{1+\cos\pi x}{\pi} ; F'(x)=\sin\pi x
- $F(-1)=-\frac{1+\cos(-\pi)}{\pi}=0$
- $F'(0)=\sin0=0$
- $F'\left(\frac{1}{2}\right)=\sin\frac{\pi}{2}=1$
- $F''(x)=\pi\cos\pi x$
*
k1 $A(x)=\left[4t+\frac{4}{t}\right]_1^x=4x+\frac{4}{x}-8$
l $\lim_{x\to+\infty}A(x)=+\infty$ ដូចនេះ ក្រាបតាង $A$ គ្មានអាស៊ីមតូតដេកទេ។ ¦ $\lim_{x\to+\infty}A(x)=+\infty$, so the graph of $A$ has no horizontal asymptote.
k2 $\lim_{x\to+\infty}[A(x)-(4x-8)]=\lim_{x\to+\infty}\frac{4}{x}=0$
l ដូចនេះ អាស៊ីមតូតទ្រេតគឺ $y=4x-8$។ ¦ So the oblique asymptote is $y=4x-8$.
p ក្នុងសៀវភៅ សំណួរនេះសរសេរថា ក្រាបតាង $g$ ប៉ុន្តែក្រាបតាង $g$ មានតែអាស៊ីមតូតដេក $y=4$ និងអាស៊ីមតូតឈរ $t=0$។ ¦ The book asks this for the graph of $g$, but the graph of $g$ has only the horizontal asymptote $y=4$ and the vertical asymptote $t=0$.
*
p បើ $G$ ជាព្រីមីទីវនៃ $f$ នោះ $F(x)=G(v(x))-G(u(x))$ និង $F'(x)=f(v(x))v'(x)-f(u(x))u'(x)$ ¦ If $G$ is an antiderivative of $f$, then $F(x)=G(v(x))-G(u(x))$ and $F'(x)=f(v(x))v'(x)-f(u(x))u'(x)$
- $F'(x)=4(x+2)+1-(4x+1)=8$
- $F'(x)=x^3-(-x)^3\cdot(-1)=0$
- $F'(x)=\sqrt{\sin x}\cdot\cos x$
- $F'(x)=\frac{1}{(x^2)^2}\cdot2x=\frac{2}{x^3}$
- $F'(x)=\sin(x^3)\cdot3x^2=3x^2\sin x^3$
- $F'(x)=-\frac{1}{2+\sin x}\cdot\cos x=-\frac{\cos x}{2+\sin x}$
*
p ទេ។ $F$ ជាអនុគមន៍គូ។ តាង $H(x)=F(-x)-F(x)$ ហើយ $f(-x)=-f(x)$៖ ¦ No. $F$ is an even function. Let $H(x)=F(-x)-F(x)$, and $f(-x)=-f(x)$:
L H'(x)=-F'(-x)-F'(x) ; =-f(-x)-f(x)=f(x)-f(x)=0
l នោះ $H$ ជាចំនួនថេរ ហើយ $H(0)=F(0)-F(0)=0$ នាំឱ្យ $H(x)=0$ ¦ So $H$ is constant, and $H(0)=F(0)-F(0)=0$ gives $H(x)=0$
l ដូចនេះ $F(-x)=F(x)$ គ្រប់ $x\in\mathbb{R}$ គឺ $F$ ជាអនុគមន៍គូ មិនមែនសេសទេ (លើកលែងតែ $f$ ជាអនុគមន៍សូន្យ)។ ¦ So $F(-x)=F(x)$ for every $x\in\mathbb{R}$: $F$ is even, not odd (except when $f$ is the zero function).
l ឧទាហរណ៍ $f(t)=t$៖ $F(x)=\frac{x^2-a^2}{2}$ ជាអនុគមន៍គូ។ ¦ For example $f(t)=t$: $F(x)=\frac{x^2-a^2}{2}$ is even.
*
p មធ្យមប្រចាំថ្ងៃនៃការទូទាត់៖ ¦ Daily average of the account:
L y_m=\frac{1}{30-0}\int_0^{30}(1200-40x)\,dx ; =\frac{1}{30}\Big[1200x-20x^2\Big]_0^{30} ; =\frac{1}{30}(36000-18000)=600
l ដូចនេះ មធ្យមគឺ $600$ គ្រាប់ក្នុងមួយថ្ងៃ។ ¦ So the daily average of the account is $600$ pieces.
p មធ្យមប្រចាំថ្ងៃនៃថ្លៃស្ករសូកូឡាទាំងនេះ៖ ¦ Daily average of the price of this chocolate:
l $600\times300=180000$ រៀល ¦ $600\times300=180000$ riels
*
k1 $y'=x^2-\frac{1}{4x^2}$
L 1+(y')^2=1+x^4-\frac{1}{2}+\frac{1}{16x^4} ; =x^4+\frac{1}{2}+\frac{1}{16x^4}=\left(x^2+\frac{1}{4x^2}\right)^2 ; L=\int_1^3\left(x^2+\frac{1}{4x^2}\right)\,dx ; =\left[\frac{x^3}{3}-\frac{1}{4x}\right]_1^3 ; =\frac{107}{12}-\frac{1}{12}=\frac{53}{6}
l ដូចនេះ $L=\frac{53}{6}$ ឯកតាប្រវែង។ ¦ So $L=\frac{53}{6}$ units of length.
k2 $f'(x)=\frac{1}{2}(e^x-e^{-x})$ ¦ $f'(x)=\frac{1}{2}(e^x-e^{-x})$
L 1+[f'(x)]^2=\frac{1}{4}(e^x+e^{-x})^2=[f(x)]^2
p ប្រវែងធ្នូពី $x=0$ ទៅ $x=a$៖ ¦ Length of the arc from $x=0$ to $x=a$:
L L=\int_0^af(x)\,dx=\frac{1}{2}(e^a-e^{-a})=f'(a)
p បន្ទាត់ប៉ះត្រង់ $A$ មានមេគុណប្រាប់ទិស $f'(a)$ និង $B$ មានអាប់ស៊ីស $0$ នោះ ¦ The tangent at $A$ has the slope $f'(a)$ and the abscissa of $B$ is $0$, so
L AB=\sqrt{a^2+[af'(a)]^2} ; =a\sqrt{1+[f'(a)]^2}=af(a)
p តាង $h(a)=AB-L=af(a)-f'(a)$។ ដោយ $f''(a)=f(a)$៖ ¦ Let $h(a)=AB-L=af(a)-f'(a)$. Because $f''(a)=f(a)$:
L h'(a)=f(a)+af'(a)-f(a)=af'(a)\gt0
l $h(0)=0$ និង $h$ កើន នោះ $h(a)\gt0$ ចំពោះ $a\gt0$ ¦ $h(0)=0$ and $h$ is increasing, so $h(a)\gt0$ for $a\gt0$
l ដូចនេះ អង្កត់ $AB$ វែងជាងធ្នូនៃក្រាប។ ¦ So the segment $AB$ is longer than the arc of the graph.
*
p មាឌស្វ៊ែកាំ $r$ គឺ $V(r)=\frac{4}{3}\pi r^3$។ បើកាំកើន $\Delta r$ មាឌកើន $\Delta V$ ជាស្រទាប់ស្តើងមួយ ដែលមានកម្រាស់ $\Delta r$៖ ¦ The volume of a sphere with the radius $r$ is $V(r)=\frac{4}{3}\pi r^3$. If the radius grows by $\Delta r$, the volume grows by $\Delta V$, a thin layer with the thickness $\Delta r$:
L S(r)\cdot\Delta r\le\Delta V\le S(r+\Delta r)\cdot\Delta r ; S(r)\le\frac{\Delta V}{\Delta r}\le S(r+\Delta r)
p កាលណា $\Delta r\to0$ គេបាន ¦ When $\Delta r\to0$ we get
L S(r)=V'(r)=\frac{4}{3}\pi\cdot3r^2=4\pi r^2
l ដូចនេះ $S=4\pi r^2$។ ¦ So $S=4\pi r^2$.
qc
*
k1 ក្នុងសៀវភៅ គោលទាំងពីរគឺ $2$ (អាំងតេក្រាលស្មើ $0$)។ គេគណនាពី $-2$ ទៅ $2$ ដោយតាង $u=2+x$ , $n\in\mathbb{N}$៖ ¦ In the book both limits are $2$ (the integral is then $0$). Here it goes from $-2$ to $2$, with $u=2+x$ , $n\in\mathbb{N}$:
L (4-x^2)(2+x)^n=(2-x)(2+x)^{n+1} ; I=\int_0^4(4-u)u^{n+1}\,du ; =\left[\frac{4u^{n+2}}{n+2}-\frac{u^{n+3}}{n+3}\right]_0^4 ; =4^{n+3}\left(\frac{1}{n+2}-\frac{1}{n+3}\right) ; =\frac{4^{n+3}}{(n+2)(n+3)}
k2 $\frac{x}{x^2-6x+8}=\frac{2}{x-4}-\frac{1}{x-2}$
L I=\Big[2\ln|x-4|-\ln|x-2|\Big]_6^8 ; =(2\ln4-\ln6)-(2\ln2-\ln4) ; =\ln16-\ln6=\ln\frac{8}{3}
k3 $\frac{x^2}{x^2-x-2}=1+\frac{4}{3(x-2)}-\frac{1}{3(x+1)}$
L \small I=\left[x+\frac{4}{3}\ln|x-2|-\frac{1}{3}\ln|x+1|\right]_0^1 ; =1-\frac{1}{3}\ln2-\frac{4}{3}\ln2=1-\frac{5}{3}\ln2
k4 $\frac{x-1}{\sqrt x}=x^{\frac{1}{2}}-x^{-\tfrac{1}{2}}$
L I=\left[\frac{2}{3}x^{\frac{3}{2}}-2x^{\frac{1}{2}}\right]_1^3 ; =(2\sqrt3-2\sqrt3)-\left(\frac{2}{3}-2\right)=\frac{4}{3}
k5 $\cos mx\cos nx$ ¦ $\cos mx\cos nx$
L =\frac{1}{2}[\cos(m+n)x+\cos(m-n)x]
l បើ $m\ne n$៖ $\footnotesize I=\frac{1}{2}\left[\frac{\sin(m+n)x}{m+n}+\frac{\sin(m-n)x}{m-n}\right]_0^\pi=0$ ¦ If $m\ne n$: $\footnotesize I=\frac{1}{2}\left[\frac{\sin(m+n)x}{m+n}+\frac{\sin(m-n)x}{m-n}\right]_0^\pi=0$
l បើ $m=n\ne0$៖ $I=\int_0^\pi\frac{1+\cos2nx}{2}\,dx=\frac{\pi}{2}$ ¦ If $m=n\ne0$: $I=\int_0^\pi\frac{1+\cos2nx}{2}\,dx=\frac{\pi}{2}$
l បើ $m=n=0$៖ $I=\int_0^\pi1\,dx=\pi$ ¦ If $m=n=0$: $I=\int_0^\pi1\,dx=\pi$
k6 $I=\left[\frac{1}{6}\ln(1+3x^2)\right]_0^1=\frac{1}{6}\ln4=\frac{1}{3}\ln2$
k7 $(3+\cos^2x)'=-2\sin x\cos x=-\sin2x$
L I=\Big[-\ln(3+\cos^2x)\Big]_0^{\frac{\pi}{2}} ; =-\ln3+\ln4=\ln\frac{4}{3}
k8 $x^2\cos^2x=\frac{x^2}{2}+\frac{x^2\cos2x}{2}$
l អាំងតេក្រាលដោយផ្នែក៖ ¦ Integrating by parts:
L \int_0^{\frac{\pi}{2}}x^2\cos2x\,dx ; \small=\left[\frac{x^2\sin2x}{2}+\frac{x\cos2x}{2}-\frac{\sin2x}{4}\right]_0^{\frac{\pi}{2}} ; =-\frac{\pi}{4} ; I=\left[\frac{x^3}{6}\right]_0^{\frac{\pi}{2}}-\frac{\pi}{8}=\frac{\pi^3}{48}-\frac{\pi}{8}
*
k1 $\cos^2\frac{t}{2}=\frac{1+\cos t}{2}$
L \int_0^\pi e^{-at}\,dt=\frac{1-e^{-a\pi}}{a} ; \int_0^\pi e^{-at}\cos t\,dt ; =\left[\frac{e^{-at}(\sin t-a\cos t)}{a^2+1}\right]_0^\pi ; =\frac{a(1+e^{-a\pi})}{a^2+1} ; I=\frac{1-e^{-a\pi}}{2a}+\frac{a(1+e^{-a\pi})}{2(a^2+1)}
k2 $(\pi\ln x)'=\frac{\pi}{x}$
L I=\left[-\frac{\cos(\pi\ln x)}{\pi}\right]_1^e=\frac{1}{\pi}+\frac{1}{\pi}=\frac{2}{\pi}
k3 តាង $u=x^2$ , $du=2x\,dx$៖ $u$ ពី $0$ ទៅ $\ln6$ ¦ Let $u=x^2$ , $du=2x\,dx$: $u$ goes from $0$ to $\ln6$
L I=\frac{1}{2}\int_0^{\ln6}\frac{du}{e^{-u}+e^u+2} ; =\frac{1}{2}\int_0^{\ln6}\frac{e^u}{(e^u+1)^2}\,du ; =\frac{1}{2}\left[-\frac{1}{e^u+1}\right]_0^{\ln6} ; =\frac{1}{2}\left(\frac{1}{2}-\frac{1}{7}\right)=\frac{5}{28}
k4 $\int_0^1\sqrt{1-x^2}\,dx=\frac{\pi}{4}$ (មួយភាគបួននៃថាសកាំ $1$) ¦ $\int_0^1\sqrt{1-x^2}\,dx=\frac{\pi}{4}$ (a quarter of a disc with the radius $1$)
L I=\left[4x-\frac{x^3}{3}\right]_0^1-\frac{\pi}{4}=\frac{11}{3}-\frac{\pi}{4}
k5 តាង $x=2\sin t$ , $dx=2\cos t\,dt$៖ $t$ ពី $0$ ទៅ $\frac{\pi}{6}$ ¦ Let $x=2\sin t$ , $dx=2\cos t\,dt$: $t$ goes from $0$ to $\frac{\pi}{6}$
L I=\int_0^{\frac{\pi}{6}}\frac{2\cos t}{2\cos t}\,dt=\frac{\pi}{6}
k6 $2ax-x^2=a^2-(x-a)^2$ ($a\gt0$) ¦ $2ax-x^2=a^2-(x-a)^2$ ($a\gt0$)
l $y=\sqrt{a^2-(x-a)^2}$ ជាកន្លះរង្វង់ផ្ចិត $(a,\ 0)$ កាំ $a$។ ពី $0$ ទៅ $a$ គេបានមួយភាគបួននៃថាស។ ¦ $y=\sqrt{a^2-(x-a)^2}$ is a half circle with the centre $(a,\ 0)$ and the radius $a$. From $0$ to $a$ it gives a quarter of the disc.
L I=\frac{\pi a^2}{4}
k7 តាង $K=\int_0^a\sqrt{x^2+a^2}\,dx$។ អាំងតេក្រាលដោយផ្នែក៖ ¦ Let $K=\int_0^a\sqrt{x^2+a^2}\,dx$. Integrating by parts:
L K=\Big[x\sqrt{x^2+a^2}\Big]_0^a ; \quad-\int_0^a\frac{x^2}{\sqrt{x^2+a^2}}\,dx ; K=a^2\sqrt2-K+a^2\int_0^a\frac{dx}{\sqrt{x^2+a^2}} ; 2K=a^2\sqrt2+a^2\left[\ln\left(x+\sqrt{x^2+a^2}\right)\right]_0^a ; K=\frac{a^2}{2}[\sqrt2+\ln(1+\sqrt2)]
p ដូចគ្នាដែរ ¦ In the same way
L I=\left[x(x^2+a^2)^{\frac{3}{2}}\right]_0^a ; \quad-3\int_0^ax^2\sqrt{x^2+a^2}\,dx ; I=2\sqrt2a^4-3(I-a^2K) ; 4I=2\sqrt2a^4+3a^2K ; I=\frac{a^4}{8}[7\sqrt2+3\ln(1+\sqrt2)]
k8 $\frac{2x}{x^2-x+1}=\frac{2x-1}{x^2-x+1}+\frac{1}{x^2-x+1}$
L \int_0^1\frac{2x-1}{x^2-x+1}\,dx ; =\Big[\ln(x^2-x+1)\Big]_0^1=0
l តាង $x-\frac{1}{2}=\frac{\sqrt3}{2}\tan t$៖ $t$ ពី $-\frac{\pi}{6}$ ទៅ $\frac{\pi}{6}$ ¦ Let $x-\frac{1}{2}=\frac{\sqrt3}{2}\tan t$: $t$ goes from $-\frac{\pi}{6}$ to $\frac{\pi}{6}$
L I=\int_0^1\frac{dx}{\left(x-\frac{1}{2}\right)^2+\frac{3}{4}} ; =\frac{2}{\sqrt3}\int_{-\tfrac{\pi}{6}}^{\frac{\pi}{6}}dt=\frac{2\pi}{3\sqrt3}
*
p លើ $[-2,\ 3]$៖ $x+6-x^2=(3-x)(x+2)\ge0$ នោះ $x+6\ge x^2\ge0$ ¦ On $[-2,\ 3]$: $x+6-x^2=(3-x)(x+2)\ge0$, so $x+6\ge x^2\ge0$
L V=\pi\int_{-2}^3[(x+6)^2-x^4]\,dx ; =\pi\left[\frac{(x+6)^3}{3}-\frac{x^5}{5}\right]_{-2}^3 ; =\pi\left(\frac{665}{3}-55\right)=\frac{500\pi}{3}
l $V=\frac{500\pi}{3}$ ឯកតាមាឌ។ ¦ $V=\frac{500\pi}{3}$ units of volume.
*
L V=\pi\int_{-1}^2(\sqrt{3-x})^2\,dx=\pi\int_{-1}^2(3-x)\,dx ; =\pi\left[3x-\frac{x^2}{2}\right]_{-1}^2 ; =\pi\left(4+\frac{7}{2}\right)=\frac{15\pi}{2}
l $V=\frac{15\pi}{2}$ ឯកតាមាឌ។ ¦ $V=\frac{15\pi}{2}$ units of volume.
*
L V=\pi\int_{-1}^1(1-x^2)^2\,dx ; =\pi\int_{-1}^1(1-2x^2+x^4)\,dx ; =\pi\left[x-\frac{2x^3}{3}+\frac{x^5}{5}\right]_{-1}^1=\frac{16\pi}{15}
l $V=\frac{16\pi}{15}$ ឯកតាមាឌ។ ¦ $V=\frac{16\pi}{15}$ units of volume.
*
p $2x^2=4x-x^2$ គឺ $x(3x-4)=0$ នោះ $x=0$ , $x=\frac{4}{3}$ ¦ $2x^2=4x-x^2$ is $x(3x-4)=0$, so $x=0$ , $x=\frac{4}{3}$
l លើ $\left[0,\ \frac{4}{3}\right]$៖ $4x-x^2\ge2x^2\ge0$ ¦ On $\left[0,\ \frac{4}{3}\right]$: $4x-x^2\ge2x^2\ge0$
L V=\pi\int_0^{\frac{4}{3}}[(4x-x^2)^2-(2x^2)^2]\,dx ; =\pi\int_0^{\frac{4}{3}}(16x^2-8x^3-3x^4)\,dx ; =\pi\left[\frac{16x^3}{3}-2x^4-\frac{3x^5}{5}\right]_0^{\frac{4}{3}} ; =\pi\left(\frac{1024}{81}-\frac{512}{81}-\frac{1024}{405}\right)=\frac{512\pi}{135}
l $V=\frac{512\pi}{135}$ ឯកតាមាឌ។ ¦ $V=\frac{512\pi}{135}$ units of volume.
*
p លើ $[0,\ 1]$៖ $2-x^2\ge1\ge x\ge0$ ¦ On $[0,\ 1]$: $2-x^2\ge1\ge x\ge0$
L V=\pi\int_0^1[(2-x^2)^2-x^2]\,dx ; =\pi\int_0^1(4-5x^2+x^4)\,dx ; =\pi\left[4x-\frac{5x^3}{3}+\frac{x^5}{5}\right]_0^1=\frac{38\pi}{15}
l $V=\frac{38\pi}{15}$ ឯកតាមាឌ។ ¦ $V=\frac{38\pi}{15}$ units of volume.
*
p $8-x^2=x^2$ គឺ $x^2=4$ នោះ $x=-2$ , $x=2$ ហើយ $8-x^2\ge x^2\ge0$ លើ $[-2,\ 2]$ ¦ $8-x^2=x^2$ is $x^2=4$, so $x=-2$ , $x=2$, and $8-x^2\ge x^2\ge0$ on $[-2,\ 2]$
p រង្វិល $360^\circ$៖ ¦ Turning through $360^\circ$:
L V_1=\pi\int_{-2}^2[(8-x^2)^2-(x^2)^2]\,dx ; =\pi\int_{-2}^2(64-16x^2)\,dx ; =\pi\left[64x-\frac{16x^3}{3}\right]_{-2}^2=\frac{512\pi}{3}
p រង្វិល $180^\circ$ ផ្តល់ពាក់កណ្តាល៖ ¦ Turning through $180^\circ$ gives half of it:
L V=\frac{1}{2}V_1=\frac{256\pi}{3}
l $V=\frac{256\pi}{3}$ ឯកតាមាឌ។ ¦ $V=\frac{256\pi}{3}$ units of volume.
*
p ក្រាបទាំងពីរប្រសព្វគ្នាត្រង់ $x=0$ និង $x=1$ ហើយលើ $[0,\ 1]$៖ $\sin\frac{\pi}{2}x\ge x\ge x^4$ ¦ The two graphs meet at $x=0$ and $x=1$, and on $[0,\ 1]$: $\sin\frac{\pi}{2}x\ge x\ge x^4$
L S=\int_0^1\left(\sin\frac{\pi}{2}x-x^4\right)\,dx ; =\left[-\frac{2}{\pi}\cos\frac{\pi}{2}x-\frac{x^5}{5}\right]_0^1 ; =\frac{2}{\pi}-\frac{1}{5}\approx0.44
l $S=\frac{2}{\pi}-\frac{1}{5}$ ឯកតាផ្ទៃក្រឡា។ ¦ $S=\frac{2}{\pi}-\frac{1}{5}$ units of area.
*
p លើ $\left[\frac{\pi}{4},\ \frac{5\pi}{4}\right]$៖ $\sin x\ge\cos x$ នោះ $\sin^3x\ge\cos^3x$ ¦ On $\left[\frac{\pi}{4},\ \frac{5\pi}{4}\right]$: $\sin x\ge\cos x$, so $\sin^3x\ge\cos^3x$
L \sin^3x=\sin x-\cos^2x\sin x ; \cos^3x=\cos x-\sin^2x\cos x
l ព្រីមីទីវនៃ $\sin^3x-\cos^3x$ គឺ ¦ An antiderivative of $\sin^3x-\cos^3x$ is
L G(x)=-\cos x-\sin x+\frac{\cos^3x+\sin^3x}{3} ; G\left(\frac{5\pi}{4}\right)=\sqrt2-\frac{\sqrt2}{6}=\frac{5\sqrt2}{6} ; G\left(\frac{\pi}{4}\right)=-\frac{5\sqrt2}{6} ; S=\frac{5\sqrt2}{6}+\frac{5\sqrt2}{6}=\frac{5\sqrt2}{3}
l $S=\frac{5\sqrt2}{3}$ ឯកតាផ្ទៃក្រឡា។ ¦ $S=\frac{5\sqrt2}{3}$ units of area.
*
p ចំណុចប្រសព្វ៖ $\sin3x=\sin x$ គឺ $2\sin x(1-2\sin^2x)=0$ នោះ $x=0$ , $x=\frac{\pi}{4}$ , $x=\frac{3\pi}{4}$ , $x=\pi$ ¦ Common points: $\sin3x=\sin x$ is $2\sin x(1-2\sin^2x)=0$, so $x=0$ , $x=\frac{\pi}{4}$ , $x=\frac{3\pi}{4}$ , $x=\pi$
l $\sin3x\ge\sin x$ លើ $\left[0,\ \frac{\pi}{4}\right]$ និង $\left[\frac{3\pi}{4},\ \pi\right]$ ហើយ $\sin3x\le\sin x$ លើ $\left[\frac{\pi}{4},\ \frac{3\pi}{4}\right]$ ¦ $\sin3x\ge\sin x$ on $\left[0,\ \frac{\pi}{4}\right]$ and $\left[\frac{3\pi}{4},\ \pi\right]$, and $\sin3x\le\sin x$ on $\left[\frac{\pi}{4},\ \frac{3\pi}{4}\right]$
l ព្រីមីទីវនៃ $\sin3x-\sin x$ គឺ $G(x)=-\frac{\cos3x}{3}+\cos x$ ¦ An antiderivative of $\sin3x-\sin x$ is $G(x)=-\frac{\cos3x}{3}+\cos x$
L G(0)=\frac{2}{3} ; G\left(\frac{\pi}{4}\right)=\frac{2\sqrt2}{3} ; G\left(\frac{3\pi}{4}\right)=-\frac{2\sqrt2}{3} ; G(\pi)=-\frac{2}{3}
L S=\frac{2\sqrt2-2}{3}+\frac{4\sqrt2}{3}+\frac{2\sqrt2-2}{3} ; =\frac{8\sqrt2-4}{3}\approx2.44
l $S=\frac{8\sqrt2-4}{3}$ ឯកតាផ្ទៃក្រឡា។ ¦ $S=\frac{8\sqrt2-4}{3}$ units of area.
*
k1 $\sin2x=\cos x$ គឺ $\cos x(2\sin x-1)=0$ ¦ $\sin2x=\cos x$ is $\cos x(2\sin x-1)=0$
l នោះ $x=\frac{\pi}{2}$ ឬ $\sin x=\frac{1}{2}$ គឺ $x=\frac{\pi}{6}$ , $x=\frac{5\pi}{6}$ ¦ So $x=\frac{\pi}{2}$ or $\sin x=\frac{1}{2}$, that is $x=\frac{\pi}{6}$ , $x=\frac{5\pi}{6}$
l ចំណុចប្រសព្វ៖ $\left(\frac{\pi}{6},\ \frac{\sqrt3}{2}\right)$ , $\left(\frac{\pi}{2},\ 0\right)$ , $\left(\frac{5\pi}{6},\ -\frac{\sqrt3}{2}\right)$ ¦ Common points: $\left(\frac{\pi}{6},\ \frac{\sqrt3}{2}\right)$ , $\left(\frac{\pi}{2},\ 0\right)$ , $\left(\frac{5\pi}{6},\ -\frac{\sqrt3}{2}\right)$
k2 $\sin2x\ge\cos x$ លើ $\left[\frac{\pi}{6},\ \frac{\pi}{2}\right]$ និង $\sin2x\le\cos x$ លើ $\left[\frac{\pi}{2},\ \frac{5\pi}{6}\right]$ ¦ $\sin2x\ge\cos x$ on $\left[\frac{\pi}{6},\ \frac{\pi}{2}\right]$ and $\sin2x\le\cos x$ on $\left[\frac{\pi}{2},\ \frac{5\pi}{6}\right]$
l ព្រីមីទីវនៃ $\sin2x-\cos x$ គឺ $G(x)=-\frac{\cos2x}{2}-\sin x$ ¦ An antiderivative of $\sin2x-\cos x$ is $G(x)=-\frac{\cos2x}{2}-\sin x$
L G\left(\frac{\pi}{6}\right)=-\frac{3}{4} ; G\left(\frac{\pi}{2}\right)=-\frac{1}{2} ; G\left(\frac{5\pi}{6}\right)=-\frac{3}{4} ; S=\frac{1}{4}+\frac{1}{4}=\frac{1}{2}
l $S=\frac{1}{2}$ ឯកតាផ្ទៃក្រឡា។ ¦ $S=\frac{1}{2}$ unit of area.
*
k1 $f'(x)=\frac{1}{x+1}=\frac{1}{2}$ នោះ $x=1$ , $f(1)=\ln2$ ¦ $f'(x)=\frac{1}{x+1}=\frac{1}{2}$, so $x=1$ , $f(1)=\ln2$
L y-\ln2=\frac{1}{2}(x-1) ; l:\ y=\frac{1}{2}x-\frac{1}{2}+\ln2
k2 លើ $[0,\ 1]$ បន្ទាត់ $l$ នៅខាងលើ $C$ ហើយ $C$ នៅខាងលើអ័ក្ស $x'ox$ ¦ On $[0,\ 1]$ the line $l$ is above $C$, and $C$ is above the axis $x'ox$
L V=\pi\int_0^1\left(\frac{x-1}{2}+\ln2\right)^2\,dx ; \quad-\pi\int_0^1[\ln(x+1)]^2\,dx
L \int_0^1\left(\frac{x-1}{2}+\ln2\right)^2\,dx ; =\left[\frac{2}{3}\left(\frac{x-1}{2}+\ln2\right)^3\right]_0^1 ; =(\ln2)^2-\frac{1}{2}\ln2+\frac{1}{12}
p តាង $u=x+1$ និងអាំងតេក្រាលដោយផ្នែក៖ ¦ With $u=x+1$ and integrating by parts:
L \int_1^2(\ln u)^2\,du ; =\Big[u(\ln u)^2-2u\ln u+2u\Big]_1^2 ; =2(\ln2)^2-4\ln2+2
l ដូចនេះ ¦ So
L V=\pi\left[\frac{7}{2}\ln2-(\ln2)^2-\frac{23}{12}\right]\approx0.09
l (ឯកតាមាឌ) ¦ (units of volume)
*
k1 $y'=2e^{2x-1}$ នោះមេគុណប្រាប់ទិសត្រង់ $x=1$ គឺ $2e$ ¦ $y'=2e^{2x-1}$, so the slope at $x=1$ is $2e$
L y-e=2e(x-1) ; l:\ y=2ex-e
k2 $y''=4e^{2x-1}\gt0$ នោះ $C$ នៅខាងលើបន្ទាត់ប៉ះ $l$ ¦ $y''=4e^{2x-1}\gt0$, so $C$ is above the tangent $l$
L S=\int_0^1(e^{2x-1}-2ex+e)\,dx ; =\left[\frac{1}{2}e^{2x-1}-ex^2+ex\right]_0^1 ; =\frac{1}{2}\left(e-\frac{1}{e}\right)\approx1.18
l $S=\frac{1}{2}\left(e-\frac{1}{e}\right)$ ឯកតាផ្ទៃក្រឡា។ ¦ $S=\frac{1}{2}\left(e-\frac{1}{e}\right)$ units of area.
*
k1 $y'=(x+1)e^x$។ បន្ទាត់ប៉ះត្រង់ $x=t$៖ ¦ $y'=(x+1)e^x$. The tangent at $x=t$:
L y-te^t=(t+1)e^t(x-t)
p កាត់តាម $\left(\frac{1}{2},\ 0\right)$៖ ¦ It passes through $\left(\frac{1}{2},\ 0\right)$:
L -t=(t+1)\left(\frac{1}{2}-t\right) ; 2t^2-t-1=0 ; t=1\ ,\ t=-\frac{1}{2}
l $t=1$៖ $l_1:\ y=2ex-e$ ¦ $t=1$: $l_1:\ y=2ex-e$
l $t=-\frac{1}{2}$៖ $l_2:\ y=\frac{2x-1}{4\sqrt e}$ ¦ $t=-\frac{1}{2}$: $l_2:\ y=\frac{2x-1}{4\sqrt e}$
k2 $y''=(x+2)e^x\gt0$ លើ $\left[-\frac{1}{2},\ 1\right]$ នោះ $C$ នៅខាងលើបន្ទាត់ប៉ះ ¦ $y''=(x+2)e^x\gt0$ on $\left[-\frac{1}{2},\ 1\right]$, so $C$ is above the tangents
l បន្ទាត់ទាំងពីរប្រសព្វគ្នាត្រង់ $x=\frac{1}{2}$ ¦ The two lines meet at $x=\frac{1}{2}$
L S=\int_{-\tfrac{1}{2}}^1xe^x\,dx-\int_{-\tfrac{1}{2}}^{\frac{1}{2}}\frac{2x-1}{4\sqrt e}\,dx ; \quad-\int_{\frac{1}{2}}^1(2ex-e)\,dx ; =\Big[(x-1)e^x\Big]_{-\tfrac{1}{2}}^1-\left[\frac{x^2-x}{4\sqrt e}\right]_{-\tfrac{1}{2}}^{\frac{1}{2}} ; \quad-\Big[ex^2-ex\Big]_{\frac{1}{2}}^1 ; =\frac{3}{2\sqrt e}+\frac{1}{4\sqrt e}-\frac{e}{4} ; =\frac{7}{4\sqrt e}-\frac{e}{4}\approx0.38
l $S=\frac{7}{4\sqrt e}-\frac{e}{4}$ ឯកតាផ្ទៃក្រឡា។ ¦ $S=\frac{7}{4\sqrt e}-\frac{e}{4}$ units of area.
`({r1}));
}

;
/* ---------- Grade 12, chapter 5 lesson 1, book 12a pages 92-111 ---------- */
{
const f1=DW('Axis from O to x; the object P is at A and moves to the right',320,70,g=>g.a(14,40,296,40,2).l(24,34,24,46,2).l(100,34,100,46,2).t(24,62,'O').t(100,62,'A').t(100,24,'P').a(122,19,186,19,1.8).t(310,45,'x')),
// f(x) = 38 e^(x/70): the distance PH is 70 at every point, as the lesson says
f2=DW('Curve (C), its tangent at M cuts the x-axis at P; H is the foot of the perpendicular from M',270,225,g=>{const X=x=>115+x,Y=y=>140-y,F=x=>38*Math.exp(x/70),m=F(40);g.a(6,140,262,140,1.6).a(115,220,115,6,1.6).t(257,157,'x',14).t(104,14,'y',14).t(105,157,'O',14);let d='';for(let x=-100;x<=88;x+=4)d+=(d?'L':'M')+rd(X(x))+' '+rd(Y(F(x)));g.p(d,2.4).l(X(-98),Y(-68*m/70),X(100),Y(130*m/70),1.8).l(X(40),Y(m),X(40),140,1.5,1).p(`M${X(40)} 132h8v8`,1.3).p('M115 132h8v8',1.3).dot(X(40),Y(m)).t(X(40)-12,Y(m)-8,'M').t(X(40),157,'H').t(X(-30)-6,132,'P').t(X(66),20,'(C)')}),
f3=cart([-4,8],[-7,8],[],[[Math.E,'e']],P=>{const c=(f,a,b)=>{const p=[];for(let i=0;i<=80;i++){const x=a+(b-a)*i/80;p.push([x,f(x)])}P.go(p)};c(x=>Math.exp(-x),-Math.log(8),7.8);c(x=>Math.exp(1-x),1-Math.log(8),7.8);c(x=>-Math.exp(-x),-Math.log(7),7.8);P.nm(-3.6,-.75,'x′').nm(.6,-6.6,'y′')},300,'The curves y = e^(−x), y = e^(−x+1) and y = −e^(−x)');
chapter('g12-diff-eq','5.1',_`សមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី១ ¦ First-order linear differential equations`,['g12-linear-de','g12-separable-de','g12-variation-constant','g12-de-models'],MD`
goal កំណត់សញ្ញាណសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$ ¦ Say what a linear differential equation of order $1$ is || កំណត់ចម្លើយនៃសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$ ¦ Say what a solution of a linear differential equation of order $1$ is || ដោះស្រាយសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$ ¦ Solve linear differential equations of order $1$ || រកចម្លើយនៃសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$ តាមលក្ខខណ្ឌដើម ¦ Find the solution of a linear differential equation of order $1$ from an initial condition || សង់ខ្សែកោងតាងអនុគមន៍ចម្លើយនៃសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$ ¦ Draw the curves of the solutions of a linear differential equation of order $1$ || បកស្រាយបាតុភូតធម្មជាតិជាសមីការឌីផេរ៉ង់ស្យែល។ ¦ Describe natural phenomena with differential equations.
h1 1 សញ្ញាណនៃសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$ ¦ What a linear differential equation of order $1$ is
ex - គេមានអនុគមន៍ $y=cx-3$ កំណត់លើ $\mathbb{R}$ ចំពោះគ្រប់ចំនួនពិត $c$។ គណនាដេរីវេទី $1$ $y'$ រួចសរសេរទំនាក់ទំនងរវាង $y$ និង $y'$។ ¦ The function $y=cx-3$ is defined on $\mathbb{R}$ for every real number $c$. Find the derivative of order $1$, $y'$, then write a relation between $y$ and $y'$.
ans
p • គណនាដេរីវេទី $1$ $y'$ ¦ • Find the derivative of order $1$, $y'$
l $y=cx-3$ នាំឱ្យ $y'=c$ ¦ $y=cx-3$ gives $y'=c$
p • សរសេរទំនាក់ទំនងរវាង $y$ និង $y'$ ¦ • Write a relation between $y$ and $y'$
l គេបាន $y=xy'-3$ ¦ We get $y=xy'-3$
L y+3=xy'
l $y'=\frac{1}{x}y+\frac{3}{x}$ ឬ $y'-\frac{1}{x}y=\frac{3}{x}$។ ¦ $y'=\frac{1}{x}y+\frac{3}{x}$ or $y'-\frac{1}{x}y=\frac{3}{x}$.
p សមីការ $y'-\frac{1}{x}y=\frac{3}{x}$ ហៅថាសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$ ដែលមានអនុគមន៍ $y=cx-3$ ជាចម្លើយទូទៅនៃសមីការឌីផេរ៉ង់ស្យែលនេះ។ ¦ The equation $y'-\frac{1}{x}y=\frac{3}{x}$ is called a linear differential equation of order $1$. The function $y=cx-3$ is the general solution of this differential equation.
boxt និយមន័យ ¦ Definition || សមីការឌីផេរ៉ង់ស្យែលលំដាប់ទី $1$ ជាទំនាក់ទំនងរវាងអនុគមន៍ ដេរីវេទី $1$ របស់អនុគមន៍នេះ អថេរ និងចំនួនថេរ។ ¦ A differential equation of order $1$ is a relation between a function, the derivative of order $1$ of this function, the variable and constants. || ចម្លើយនៃសមីការឌីផេរ៉ង់ស្យែល ជាអនុគមន៍មួយ ដែលអនុគមន៍នេះ និងដេរីវេរបស់វាផ្ទៀងផ្ទាត់សមីការ។ ¦ A solution of a differential equation is a function which, together with its derivative, satisfies the equation. || លំដាប់នៃសមីការឌីផេរ៉ង់ស្យែល គឺជាលំដាប់នៃដេរីវេខ្ពស់ជាងគេក្នុងសមីការ។ ¦ The order of a differential equation is the order of the highest derivative in the equation.
note អនុគមន៍ចម្លើយនៃសមីការឌីផេរ៉ង់ស្យែលមានច្រើនរាប់មិនអស់។ គ្រប់ខ្សែកោងដែលតាងចម្លើយនីមួយៗនៃសមីការ បង្កើតបានជា **គ្រួសារនៃខ្សែកោង**។ ¦ A differential equation has infinitely many solutions. The curves of all these solutions form a **family of curves**.
model - គេមានអនុគមន៍ $y=ke^{-3x}$ កំណត់លើ $\mathbb{R}$ ចំពោះគ្រប់ចំនួនពិត $k$។ សរសេរសមីការឌីផេរ៉ង់ស្យែល ដែលមាន $y=ke^{-3x}$ ជាចម្លើយទូទៅ។ ¦ The function $y=ke^{-3x}$ is defined on $\mathbb{R}$ for every real number $k$. Write the differential equation that has $y=ke^{-3x}$ as its general solution.
ans $y=ke^{-3x}$ នាំឱ្យ $y'=-3ke^{-3x}=-3y$ ¦ $y=ke^{-3x}$ gives $y'=-3ke^{-3x}=-3y$
l គេបាន $y'+3y=0$ ជាសមីការឌីផេរ៉ង់ស្យែល ដែលមានអនុគមន៍ $y=ke^{-3x}$ ជាចម្លើយទូទៅ ¦ So $y'+3y=0$ is the differential equation that has the function $y=ke^{-3x}$ as its general solution
do - បង្ហាញថាអនុគមន៍ខាងក្រោម ជាចម្លើយនៃសមីការឌីផេរ៉ង់ស្យែលត្រូវគ្នារបស់វា៖ ¦ Show that each function below is a solution of the differential equation next to it:
- អនុគមន៍ $y=Ke^{-{\frac{x}{2}}}$ សមីការ $2y'+y=0$ ¦ function $y=Ke^{-{\frac{x}{2}}}$, equation $2y'+y=0$
- អនុគមន៍ $y=5\tan5x$ សមីការ $y'-y^2=25$។ ¦ function $y=5\tan5x$, equation $y'-y^2=25$.
h1 2 ដំណោះស្រាយសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$ ¦ Solving linear differential equations of order $1$
h2 2.1 សមីការមានទម្រង់ $\frac{dy}{dx}=f(x)$ ¦ Equations of the form $\frac{dy}{dx}=f(x)$
ex - វត្ថុ $P$ មួយផ្លាស់ទីតាមអ័ក្ស $\ov{Ox}$ ដែលមានចំណុច $O$ ជាគល់ដោយល្បឿនថេរ $a$ (គិតជា $\text{m}$ ក្នុង $1$ នាទី)។ ¦ An object $P$ moves along the axis $\ov{Ox}$ with origin $O$ at a constant speed $a$ (in $\text{m}$ per $1$ minute).
p តាង $x(t)$ ជាចម្ងាយដែល $P$ ផ្លាស់ទីចេញពីចំណុច $O$ នៅលើអ័ក្សអស់រយៈពេល $t$។ ¦ Let $x(t)$ be the distance of $P$ from the point $O$ on the axis after the time $t$.
- សរសេរសមីការឌីផេរ៉ង់ស្យែល ដើម្បីគណនាចម្ងាយចរក្នុងរយៈពេល $t$។ ¦ Write a differential equation to find the distance after the time $t$.
- គណនាចម្ងាយចរដែល $P$ ផ្លាស់ទីអស់រយៈពេល $t$ បើគេដឹងថានៅខណៈពេល $t=0$ វត្ថុ $P$ នៅត្រង់ចំណុច $A$ ដែលមានចម្ងាយ $2\ \text{m}$ ចេញពីគល់ $O$។ រកចម្លើយនៅខណៈពេល $t=3$ នាទី។ ¦ Find the distance of $P$ after the time $t$ if at the time $t=0$ the object $P$ is at the point $A$, $2\ \text{m}$ from the origin $O$. Find the answer at the time $t=3$ minutes.
ans
@f1
k1 បើ $x(t)$ ជាចម្ងាយចរដែល $P$ ផ្លាស់ទីក្នុងរយៈពេល $t$ នោះល្បឿននៃការផ្លាស់ទីរបស់វត្ថុ $P$ គឺ $x'(t)$។ ¦ If $x(t)$ is the distance of $P$ after the time $t$, then the speed of the object $P$ is $x'(t)$.
p ដោយល្បឿននេះស្មើនឹង $a$ នោះគេបាន $x'(t)=a$ ដែល $x'(t)$ ជាដេរីវេនៃ $x(t)$ ¦ This speed equals $a$, so $x'(t)=a$, where $x'(t)$ is the derivative of $x(t)$
p សមីការ $x'(t)=a$ អាចសរសេរជា $\frac{dx}{dt}=a$ ¦ The equation $x'(t)=a$ can be written $\frac{dx}{dt}=a$
p ដើម្បីគណនាចម្ងាយចរ $x(t)$ ក្នុងរយៈពេល $t$ គេត្រូវដោះស្រាយសមីការ $\frac{dx}{dt}=a$៖ ¦ To find the distance $x(t)$ after the time $t$ we must solve the equation $\frac{dx}{dt}=a$:
p $\frac{dx}{dt}=a$ នាំឱ្យ $dx=a\,dt$ ដោយរកអាំងតេក្រាលលើអង្គទាំង $2$ នៃសមីការ ¦ $\frac{dx}{dt}=a$ gives $dx=a\,dt$; integrate the $2$ sides of the equation
l គេបាន៖ $\int dx=\int a\,dt$ ¦ We get: $\int dx=\int a\,dt$
p $x(t)=at+c$ ($c\in\mathbb{R}$) ជាចម្ងាយចរដែល $P$ ផ្លាស់ទីបានក្នុងរយៈពេល $t$ ¦ $x(t)=at+c$ ($c\in\mathbb{R}$) is the distance of $P$ after the time $t$
p ដូចនេះ $x(t)$ ជាចម្លើយនៃសមីការឌីផេរ៉ង់ស្យែល $\frac{dx}{dt}=a$។ ¦ So $x(t)$ is a solution of the differential equation $\frac{dx}{dt}=a$.
k2 គណនាចម្ងាយចរ ¦ Find the distance
l គេមាន $x(t)=at+c$ ¦ We have $x(t)=at+c$
p បើនៅពេល $t=0$ ហើយ $P$ មានចម្ងាយ $2\ \text{m}$ ចេញពីគល់ $O$ មានន័យថា $t=0,\ x=2$ ¦ If at $t=0$ the object $P$ is $2\ \text{m}$ from the origin $O$, this means $t=0,\ x=2$
l នោះគេបាន $x(0)=a(0)+c$ ដោយ $x(0)=2$ នោះ $c=2$ ¦ so $x(0)=a(0)+c$; since $x(0)=2$, we get $c=2$
p ដូចនេះ $x(t)=at+2$ ជាចម្លើយមួយនៃសមីការឌីផេរ៉ង់ស្យែល $\frac{dx}{dt}=a$ ក្នុងករណី ($t=0,\ x=2$) បើ $t=3$ នោះ $x(3)=3a+2$។ ¦ So $x(t)=at+2$ is one solution of the differential equation $\frac{dx}{dt}=a$, in the case ($t=0,\ x=2$). If $t=3$, then $x(3)=3a+2$.
// book: x(O) = 2 with the letter O
list សមីការ $x'(t)=a$ ហៅថាសមីការឌីផេរ៉ង់ស្យែលលំដាប់ទី $1$ ដែលមានទម្រង់ទូទៅ $\frac{dy}{dx}=f(x)$ ¦ The equation $x'(t)=a$ is called a differential equation of order $1$ with the general form $\frac{dy}{dx}=f(x)$ || អនុគមន៍ $x(t)=at+c$ ហៅថាចម្លើយទូទៅនៃសមីការឌីផេរ៉ង់ស្យែល $x'(t)=a$ ¦ The function $x(t)=at+c$ is called the general solution of the differential equation $x'(t)=a$ || អនុគមន៍ $x(t)=at+2$ ជាចម្លើយមួយនៃសមីការក្នុងករណី ($t=0,\ x=2$) ហៅថាចម្លើយពិសេសនៃសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$ តាមលក្ខខណ្ឌដើម $x(0)=2$ ¦ The function $x(t)=at+2$, one solution of the equation in the case ($t=0,\ x=2$), is called the particular solution of the linear differential equation of order $1$ with the initial condition $x(0)=2$
p **របៀបដោះស្រាយសមីការឌីផេរ៉ង់ស្យែលមានទម្រង់** $\frac{dy}{dx}=f(x)$៖ ¦ **How to solve a differential equation of the form** $\frac{dy}{dx}=f(x)$:
list សរសេរ $\frac{dy}{dx}=f(x)$ ជា $dy=f(x)dx$ ¦ Write $\frac{dy}{dx}=f(x)$ as $dy=f(x)dx$ || រកអាំងតេក្រាលអង្គទាំងពីរ៖ $\int dy=\int f(x)dx$ ឬ $y=\int f(x)dx+c$ , $c$ ជាចំនួនថេរ ¦ Integrate both sides: $\int dy=\int f(x)dx$ or $y=\int f(x)dx+c$ , $c$ is a constant || $y=\int f(x)dx+c$ ជាចម្លើយទូទៅនៃសមីការឌីផេរ៉ង់ស្យែល $\frac{dy}{dx}=f(x)$ ¦ $y=\int f(x)dx+c$ is the general solution of the differential equation $\frac{dy}{dx}=f(x)$ || រកចម្លើយពិសេសតាមលក្ខខណ្ឌដើម $y(x_0)=y_0$ គឺយក $x_0$ និង $y_0$ ទៅជំនួសក្នុងចម្លើយទូទៅ រួចទាញយក $c=y_0-F(x_0)$ ¦ To find the particular solution with the initial condition $y(x_0)=y_0$, put $x_0$ and $y_0$ in the general solution, then get $c=y_0-F(x_0)$
p $y=\int f(x)dx+y_0-F(x_0)$ ជាចម្លើយពិសេសតាមលក្ខខណ្ឌ $y(x_0)=y_0$។ ¦ $y=\int f(x)dx+y_0-F(x_0)$ is the particular solution with the condition $y(x_0)=y_0$.
model - ដោះស្រាយសមីការ $y'=\frac{2x}{x^2+1}$។ ¦ Solve the equation $y'=\frac{2x}{x^2+1}$.
ans
l $y'=\frac{2x}{x^2+1}$ នាំឱ្យ $\frac{dy}{dx}=\frac{2x}{x^2+1}$ ¦ $y'=\frac{2x}{x^2+1}$ gives $\frac{dy}{dx}=\frac{2x}{x^2+1}$
L dy=\frac{2x}{x^2+1}dx ; \int dy=\int\frac{2x}{x^2+1}dx ; =\int\frac{d(x^2+1)}{x^2+1}=\ln(x^2+1)+c
p ដូចនេះ $y=\ln(x^2+1)+c$ ជាចម្លើយទូទៅនៃសមីការដែល $c$ ជាចំនួនថេរណាមួយក៏បាន។ ¦ So $y=\ln(x^2+1)+c$ is the general solution of the equation, where $c$ is any constant.
do - ដោះស្រាយសមីការឌីផេរ៉ង់ស្យែល ¦ Solve the differential equations
- $y'=6x^2+4x+5$
- $y'=xe^{x^2}$
h2 2.2 សមីការឌីផេរ៉ង់ស្យែលលំដាប់ទី $1$ ដែលអាចញែកអថេរបាន (រាង $g(y)\frac{dy}{dx}=f(x)$) ¦ Differential equations of order $1$ with separable variables (form $g(y)\frac{dy}{dx}=f(x)$)
h3 ក និយមន័យ ¦ Definition
ex 1 រកសមីការឌីផេរ៉ង់ស្យែលនៃគ្រួសាររង្វង់ផ្ចិត $O$ ដែល $O$ ជាគល់តម្រុយកូអរដោនេ។ ¦ Find the differential equation of the family of circles with centre $O$, where $O$ is the origin of the coordinate system.
ans រង្វង់ផ្ចិត $O$ មានសមីការទូទៅ $x^2+y^2=c$ ដែល $c$ ជាចំនួនថេរវិជ្ជមាន ¦ A circle with centre $O$ has the general equation $x^2+y^2=c$, where $c$ is a positive constant
l គេបាន $y^2=c-x^2$ ¦ We get $y^2=c-x^2$
l ធ្វើដេរីវេលើអង្គទាំងពីរ គេបាន $2yy'=-2x$ ¦ Differentiate both sides: $2yy'=-2x$
l $y'=-\frac{x}{y}$ ជាសមីការឌីផេរ៉ង់ស្យែលនៃគ្រួសាររង្វង់ផ្ចិត $O$ ¦ $y'=-\frac{x}{y}$ is the differential equation of the family of circles with centre $O$
p • សមីការនេះអាចសរសេរជា $\frac{dy}{dx}=-\frac{x}{y}$ ឬ $y\frac{dy}{dx}=-x$ ¦ • This equation can be written $\frac{dy}{dx}=-\frac{x}{y}$ or $y\frac{dy}{dx}=-x$
p សមីការ $y\frac{dy}{dx}=-x$ ជាសមីការឌីផេរ៉ង់ស្យែលលំដាប់ទី $1$ ដែលអាចញែកអថេរបាន។ ¦ The equation $y\frac{dy}{dx}=-x$ is a differential equation of order $1$ with separable variables.
ex 2 រកសមីការឌីផេរ៉ង់ស្យែលនៃគ្រួសារបន្ទាត់មានសមីការ $y=cx+1$។ ¦ Find the differential equation of the family of lines with the equation $y=cx+1$.
ans $y=cx+1$ នាំឱ្យ $y'=c$ ¦ $y=cx+1$ gives $y'=c$
L y=xy'+1
l $y-1=xy'$ ឬ $xy'-y=-1$ ជាសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែនៃគ្រួសារបន្ទាត់ $y=cx+1$ ¦ $y-1=xy'$ or $xy'-y=-1$ is the linear differential equation of the family of lines $y=cx+1$
p • សមីការ $xy'-y=-1$ អាចសរសេរ៖ $xy'=y-1$ ¦ • The equation $xy'-y=-1$ can be written: $xy'=y-1$
p $\frac{1}{y-1}\cdot\frac{dy}{dx}=\frac{1}{x}$ ជាសមីការឌីផេរ៉ង់ស្យែលលំដាប់ទី $1$ ដែលអាចញែកអថេរបាន។ ¦ $\frac{1}{y-1}\cdot\frac{dy}{dx}=\frac{1}{x}$ is a differential equation of order $1$ with separable variables.
boxt និយមន័យ ¦ Definition || សមីការឌីផេរ៉ង់ស្យែលលំដាប់ទី $1$ ដែលអាចញែកអថេរបាន ជាសមីការដែលក្រោយពីសម្រួលរួចមានទម្រង់ទូទៅ៖ $g(y)\frac{dy}{dx}=f(x)$។ ¦ A differential equation of order $1$ with separable variables is an equation that, once simplified, has the general form: $g(y)\frac{dy}{dx}=f(x)$.
h3 ខ របៀបដោះស្រាយសមីការ $g(y)\frac{dy}{dx}=f(x)$ ¦ How to solve the equation $g(y)\frac{dy}{dx}=f(x)$
ex - ដោះស្រាយសមីការ $y'=x^2y^3$ ¦ Solve the equation $y'=x^2y^3$
ans $y'=x^2y^3$ អាចសរសេរជា $\frac{1}{y^3}\frac{dy}{dx}=x^2$ ជាសមីការដែលអាចញែកអថេរបាន ¦ $y'=x^2y^3$ can be written $\frac{1}{y^3}\frac{dy}{dx}=x^2$, an equation with separable variables
l $\frac{1}{y^3}\frac{dy}{dx}=x^2$ នាំឱ្យ $\frac{dy}{y^3}=x^2dx$ ¦ $\frac{1}{y^3}\frac{dy}{dx}=x^2$ gives $\frac{dy}{y^3}=x^2dx$
p ធ្វើអាំងតេក្រាលលើអង្គទាំងពីរនៃ $\frac{dy}{y^3}=x^2dx$ គេបាន ¦ Integrate both sides of $\frac{dy}{y^3}=x^2dx$:
L \int\frac{dy}{y^3}=\int x^2dx
l $-\frac{1}{2y^2}=\frac{1}{3}x^3+c$ ($c$ ជាចំនួនថេរណាមួយក៏បាន) ¦ $-\frac{1}{2y^2}=\frac{1}{3}x^3+c$ ($c$ is any constant)
L \frac{2}{3}x^3y^2+2cy^2+1=0
p ឬ $2x^3y^2+6cy^2+3=0$ ជាចម្លើយទូទៅនៃសមីការឌីផេរ៉ង់ស្យែល $y'=x^2y^3$។ ¦ or $2x^3y^2+6cy^2+3=0$ is the general solution of the differential equation $y'=x^2y^3$.
lab note ជាទូទៅ ¦ In general || ដើម្បីដោះស្រាយសមីការឌីផេរ៉ង់ស្យែលលំដាប់ទី $1$ ដែលអាចញែកអថេរបានគេត្រូវ៖ ¦ To solve a differential equation of order $1$ with separable variables:
l – សរសេរសមីការឱ្យទៅជារាង $g(y)\frac{dy}{dx}=f(x)$ ¦ – Write the equation in the form $g(y)\frac{dy}{dx}=f(x)$
l – ធ្វើអាំងតេក្រាលលើអង្គទាំង $2$ ធៀបនឹងអថេរ $x$៖ ¦ – Integrate the $2$ sides with respect to the variable $x$:
L \int g(y)dy=\int f(x)dx
l $G(y)=F(x)+c$ ($c$ ជាចំនួនថេរណាមួយក៏បាន) ¦ $G(y)=F(x)+c$ ($c$ is any constant)
p ដែល $G(y)$ ជាព្រីមីទីវនៃអនុគមន៍ $g(y)$ និង $F(x)$ ជាព្រីមីទីវនៃអនុគមន៍ $f(x)$។ ¦ where $G(y)$ is an antiderivative of the function $g(y)$ and $F(x)$ is an antiderivative of the function $f(x)$.
model - ក្នុងចំណោមសមីការខាងក្រោម តើសមីការណាខ្លះដែលអាចញែកអថេរបាន? ¦ Which of the equations below have separable variables?
- $\frac{dy}{dx}=\frac{2x(y+1)}{y}$
- $\frac{dy}{dx}=\frac{y}{x}+\frac{x}{y}$
- $\frac{dy}{dx}=\ln(xy)$
- $\frac{dy}{dx}=e^{x+y}$
p ដោះស្រាយសមីការដែលអាចញែកអថេរបាន តាមលក្ខខណ្ឌដើម $y(2)=0$។ ¦ Solve the equations with separable variables, with the initial condition $y(2)=0$.
ans
k1 $\frac{dy}{dx}=\frac{2x(y+1)}{y}$ សរសេរជា $\frac{y}{y+1}\frac{dy}{dx}=2x$ ជាសមីការដែលអាចញែកអថេរបាន ¦ $\frac{dy}{dx}=\frac{2x(y+1)}{y}$ is written $\frac{y}{y+1}\frac{dy}{dx}=2x$: the variables can be separated
k2 $\frac{dy}{dx}=\frac{y}{x}+\frac{x}{y}$ មិនអាចញែកអថេរបាន ¦ $\frac{dy}{dx}=\frac{y}{x}+\frac{x}{y}$: the variables cannot be separated
k3 $\frac{dy}{dx}=\ln(xy)$ មិនអាចញែកអថេរបាន ¦ $\frac{dy}{dx}=\ln(xy)$: the variables cannot be separated
k4 $\frac{dy}{dx}=e^{x+y}$ អាចសរសេរជា $\frac{dy}{dx}=e^x\cdot e^y$ ¦ $\frac{dy}{dx}=e^{x+y}$ can be written $\frac{dy}{dx}=e^x\cdot e^y$
l $e^{-y}\frac{dy}{dx}=e^x$ ជាសមីការដែលអាចញែកអថេរបាន ¦ $e^{-y}\frac{dy}{dx}=e^x$: the variables can be separated
p • ដោះស្រាយសមីការ $\frac{dy}{dx}=\frac{2x(y+1)}{y}$ ¦ • Solve the equation $\frac{dy}{dx}=\frac{2x(y+1)}{y}$
l គេបាន $\frac{y}{y+1}\frac{dy}{dx}=2x$ ¦ We get $\frac{y}{y+1}\frac{dy}{dx}=2x$
// book: the integral has 1 + 1/(y + 1), and the two solutions y + ln|y + 1|
L \frac{y+1-1}{y+1}dy=2x\,dx ; \left(1-\frac{1}{y+1}\right)dy=2x\,dx ; \int\left(1-\frac{1}{y+1}\right)dy=\int2x\,dx
p ដូចនេះ $y-\ln|y+1|=x^2+c$ ($c$ ជាចំនួនថេរណាមួយក៏បាន) ជាចម្លើយទូទៅនៃសមីការ។ ¦ So $y-\ln|y+1|=x^2+c$ ($c$ is any constant) is the general solution of the equation.
p តាមលក្ខខណ្ឌដើម $y(2)=0$ គេបាន $0-\ln1=2^2+c$ , $c=-4$ ¦ The initial condition $y(2)=0$ gives $0-\ln1=2^2+c$ , $c=-4$
p ដូចនេះ $y-\ln|y+1|-x^2=-4$ ជាចម្លើយពិសេសនៃសមីការតាមលក្ខខណ្ឌ $y(2)=0$។ ¦ So $y-\ln|y+1|-x^2=-4$ is the particular solution of the equation with the condition $y(2)=0$.
p • ដោះស្រាយសមីការ $\frac{dy}{dx}=e^{x+y}$ ¦ • Solve the equation $\frac{dy}{dx}=e^{x+y}$
l គេបាន៖ $e^{-y}dy=e^xdx$ ¦ We get: $e^{-y}dy=e^xdx$
L \int e^{-y}dy=\int e^xdx
l $-e^{-y}=e^x+c$ ($c$ ជាចំនួនថេរណាមួយក៏បាន) ¦ $-e^{-y}=e^x+c$ ($c$ is any constant)
p ដូចនេះ $e^x+e^{-y}=c$ ជាចម្លើយទូទៅនៃសមីការ ¦ So $e^x+e^{-y}=c$ is the general solution of the equation
p តាមលក្ខខណ្ឌដើម $y(2)=0$ គេបាន $e^2+e^0=c$ , $c=e^2+1$ ¦ The initial condition $y(2)=0$ gives $e^2+e^0=c$ , $c=e^2+1$
p ដូចនេះ $e^x+e^{-y}=e^2+1$ ជាចម្លើយពិសេសនៃសមីការតាមលក្ខខណ្ឌ $y(2)=0$ ¦ So $e^x+e^{-y}=e^2+1$ is the particular solution of the equation with the condition $y(2)=0$
do 1 ក្នុងចំណោមសមីការខាងក្រោម តើសមីការណាខ្លះអាចញែកអថេរបាន? ¦ Which of the equations below have separable variables?
- $y'=3+y$
- $\frac{dy}{dx}=\sin(x+y)$
- $y'=y^2-4$
- $\frac{dy}{dx}=\frac{y+1}{xy}+y$
p ដោះស្រាយសមីការដែលអាចញែកអថេរបានតាមលក្ខខណ្ឌដើម $y(0)=-2$ ¦ Solve the equations with separable variables, with the initial condition $y(0)=-2$
do 2 រកអនុគមន៍ចម្លើយមួយនៃសមីការឌីផេរ៉ង់ស្យែល $x\frac{dy}{dx}-y=2x^2y$ ដែលក្រាបនៃអនុគមន៍ចម្លើយនោះកាត់តាមចំណុច ($x=1,\ y=e$)។ ¦ Find the solution of the differential equation $x\frac{dy}{dx}-y=2x^2y$ whose graph passes through the point ($x=1,\ y=e$).
h2 2.3 សមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$ មេគុណថេរអូម៉ូសែន (អង្គទី $2$ ស្មើនឹងសូន្យ) ¦ Homogeneous linear differential equations of order $1$ with constant coefficients (side $2$ equals zero)
h3 ក និយមន័យ ¦ Definition
ex - ក្នុងតម្រុយអរតូនរម៉ាល់គេមានខ្សែកោង $(C)$ តាងអនុគមន៍ $y=f(x)$។ ចំណុច $M$ មួយដែលមានអាប់ស៊ីស $x$ ចល័តលើខ្សែកោង $(C)$។ តាង $H$ ជាចំណោលកែងនៃ $M$ លើអ័ក្សអាប់ស៊ីស និង $P$ ជាចំណុចប្រសព្វរវាងបន្ទាត់ប៉ះនឹង $(C)$ ត្រង់ចំណុច $M$ និងអ័ក្សអាប់ស៊ីស។ ¦ In an orthonormal coordinate system, the curve $(C)$ is the graph of the function $y=f(x)$. A point $M$ with abscissa $x$ moves on the curve $(C)$. Let $H$ be the foot of the perpendicular from $M$ to the $x$-axis, and $P$ the point where the tangent to $(C)$ at $M$ meets the $x$-axis.
- តើក្នុងលក្ខខណ្ឌណាទើបមានចំណុច $P$? គណនាមេគុណប្រាប់ទិសនៃបន្ទាត់ $MP$ ក្នុងករណីដែលមានចំណុច $P$។ ទាញបង្ហាញថា អនុគមន៍ $f$ ជាចម្លើយនៃសមីការឌីផេរ៉ង់ស្យែល $y'+ay=0$។ ¦ On what condition does the point $P$ exist? Find the slope of the line $MP$ when the point $P$ exists. Then show that the function $f$ is a solution of the differential equation $y'+ay=0$.
- តើក្នុងករណីណាដែលគេបាន $\ln|f(x)|=-ax+c$ ¦ In what case do we have $\ln|f(x)|=-ax+c$
- ទាញបង្ហាញថា អនុគមន៍ $f$ កំណត់លើ $\mathbb{R}$ ដោយ $f(x)=Ae^{-ax}$ ជាចម្លើយនៃសមីការឌីផេរ៉ង់ស្យែល $y'+ay=0$។ ¦ Then show that the function $f$ defined on $\mathbb{R}$ by $f(x)=Ae^{-ax}$ is a solution of the differential equation $y'+ay=0$.
ans
k1 ចំណុច $P$ កើតមានកាលណាបន្ទាត់ប៉ះខ្សែកោង $(C)$ មិនស្របនឹងអ័ក្សអាប់ស៊ីស។ ¦ The point $P$ exists when the tangent to the curve $(C)$ is not parallel to the $x$-axis.
p មេគុណប្រាប់ទិសនៃបន្ទាត់ $MP$ គឺ $\frac{y_M-y_P}{x_M-x_P}$ ដោយ $M(x,\ f(x))$ និង $P(x_0,\ 0)$ ¦ The slope of the line $MP$ is $\frac{y_M-y_P}{x_M-x_P}$, with $M(x,\ f(x))$ and $P(x_0,\ 0)$
l នោះ $\frac{y_M-y_P}{x_M-x_P}=\frac{f(x)}{x-x_0}$ ¦ so $\frac{y_M-y_P}{x_M-x_P}=\frac{f(x)}{x-x_0}$
@f2
p ដោយ $MP$ ជាបន្ទាត់ប៉ះខ្សែកោង $(C)$ នោះមេគុណប្រាប់ទិសនៃបន្ទាត់ $MP$ គឺ $f'(x)$ ¦ $MP$ is the tangent to the curve $(C)$, so the slope of the line $MP$ is $f'(x)$
p គេបាន $f'(x)=\frac{f(x)}{x-x_0}=\frac{f(x)}{k}$ ($k$ ជាចំនួនពិត) ¦ We get $f'(x)=\frac{f(x)}{x-x_0}=\frac{f(x)}{k}$ ($k$ is a real number)
l ដូចនេះ $f'(x)=\frac{1}{k}f(x)$។ ¦ So $f'(x)=\frac{1}{k}f(x)$.
p ដោយ $f'(x)=\frac{1}{k}f(x)$ នោះ $f'(x)-\frac{1}{k}f(x)=0$ ជាសមីការឌីផេរ៉ង់ស្យែល ¦ Since $f'(x)=\frac{1}{k}f(x)$, we get $f'(x)-\frac{1}{k}f(x)=0$, a differential equation
p ដូចនេះ $f(x)$ ជាចម្លើយនៃសមីការឌីផេរ៉ង់ស្យែល $y'+ay=0$ ដែល $a=-\frac{1}{k}$។ ¦ So $f(x)$ is a solution of the differential equation $y'+ay=0$ with $a=-\frac{1}{k}$.
k2 ដោយ $f'(x)=\frac{1}{k}f(x)$ នោះ $\frac{f'(x)}{f(x)}=\frac{1}{k}$ ឬ $\frac{f'(x)}{f(x)}=-a$ ¦ Since $f'(x)=\frac{1}{k}f(x)$, we get $\frac{f'(x)}{f(x)}=\frac{1}{k}$ or $\frac{f'(x)}{f(x)}=-a$
p ដោយ $\int\frac{f'(x)}{f(x)}dx=\ln|f(x)|$ និង $\int(-a\,dx)=-ax+c$ ¦ Since $\int\frac{f'(x)}{f(x)}dx=\ln|f(x)|$ and $\int(-a\,dx)=-ax+c$,
p គេបាន $\ln|f(x)|=-ax+c$ ក្នុងករណីដែលប្រវែងអង្កត់ $PH$ ថេរ ¦ we get $\ln|f(x)|=-ax+c$ in the case where the length of the segment $PH$ is constant
k3 ដោយ $f(x)$ ផ្ទៀងផ្ទាត់សមីការ $f'(x)+af(x)=0$ នោះគេបាន ¦ $f(x)$ satisfies the equation $f'(x)+af(x)=0$, so
L \ln|f(x)|=-ax+c ; |f(x)|=e^{-ax+c} ; f(x)=\pm e^c\cdot e^{-ax}
l $f(x)=Ae^{-ax}$ ($A=\pm e^c$)
p ដូចនេះ $f(x)=Ae^{-ax}$ ជាចម្លើយនៃសមីការឌីផេរ៉ង់ស្យែល $y'+ay=0$ ¦ So $f(x)=Ae^{-ax}$ is a solution of the differential equation $y'+ay=0$
p • សមីការ $y'+ay=0$ ដែលបានពីសមីការ $f'(x)=\frac{1}{k}f(x)$ ដែល $a=-\frac{1}{k}$ ហៅថាសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$ មេគុណថេរអូម៉ូសែន (អង្គទី $2$ ស្មើនឹងសូន្យ)។ ចម្លើយទូទៅនៃសមីការជា អនុគមន៍ $y=Ae^{-ax}$។ ¦ • The equation $y'+ay=0$, which comes from the equation $f'(x)=\frac{1}{k}f(x)$ with $a=-\frac{1}{k}$, is called a homogeneous linear differential equation of order $1$ with constant coefficients (side $2$ equals zero). The general solution of the equation is the function $y=Ae^{-ax}$.
boxt និយមន័យ ¦ Definition || សមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$ មេគុណថេរអូម៉ូសែន (អង្គទី $2$ ស្មើនឹងសូន្យ) ជាសមីការដែលមានរាងទូទៅ $y'+ay=0$ ($a$ ជាចំនួនថេរ)។ ¦ A homogeneous linear differential equation of order $1$ with constant coefficients (side $2$ equals zero) is an equation of the general form $y'+ay=0$ ($a$ is a constant). || ចម្លើយទូទៅនៃសមីការគឺ $y=Ae^{-ax}$ ដែល $A$ ជាចំនួនថេរណាមួយក៏បាន។ ¦ The general solution of the equation is $y=Ae^{-ax}$, where $A$ is any constant.
h3 ខ របៀបដោះស្រាយសមីការ $y'+ay=0$ ¦ How to solve the equation $y'+ay=0$
p គេអាចសរសេរ៖ $\frac{dy}{dx}=-ay$ តាមវិធីញែកអថេរគេបាន $\frac{dy}{y}=-a\,dx$ ¦ We can write: $\frac{dy}{dx}=-ay$. Separating the variables gives $\frac{dy}{y}=-a\,dx$
l ធ្វើអាំងតេក្រាលលើអង្គទាំង $2$ $\int\frac{dy}{y}=\int-a\,dx$ ¦ Integrate the $2$ sides: $\int\frac{dy}{y}=\int-a\,dx$
L \ln|y|=-ax+c ; |y|=e^{-ax+c} ; y=\pm e^c\cdot e^{-ax}
l យក $A=\pm e^c$៖ $y=Ae^{-ax}$ ($A$ ជាចំនួនថេរណាមួយក៏បាន) ¦ Let $A=\pm e^c$: $y=Ae^{-ax}$ ($A$ is any constant)
p $y=Ae^{-ax}$ ជាចម្លើយទូទៅនៃសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$ មេគុណថេរអង្គទី $2$ ស្មើនឹងសូន្យ។ ¦ $y=Ae^{-ax}$ is the general solution of the linear differential equation of order $1$ with constant coefficients whose side $2$ equals zero.
model - រកចម្លើយទូទៅនៃសមីការ $y'+y=0$។ រកចម្លើយពិសេសនៃសមីការនេះតាមលក្ខខណ្ឌ $y(0)=-1$ , $y(0)=1$ , $y(1)=1$ រួចសង់ខ្សែកោងតាងអនុគមន៍ចម្លើយនីមួយៗ។ ¦ Find the general solution of the equation $y'+y=0$. Find the particular solutions of this equation with the conditions $y(0)=-1$ , $y(0)=1$ , $y(1)=1$, then draw the curve of each solution.
ans រកចម្លើយទូទៅ៖ ¦ Find the general solution:
L y'+y=0
l $\frac{dy}{dx}=-y$ ឬ $\frac{dy}{y}=-dx$ ¦ $\frac{dy}{dx}=-y$ or $\frac{dy}{y}=-dx$
L \ln|y|=-x+c
p ដូចនេះ $y=Ae^{-x}$ ($A$ ជាចំនួនថេរណាក៏បាន) ជាចម្លើយទូទៅនៃសមីការ $y'+y=0$។ ¦ So $y=Ae^{-x}$ ($A$ is any constant) is the general solution of the equation $y'+y=0$.
p រកចម្លើយពិសេស៖ ¦ Find the particular solutions:
p • តាមលក្ខខណ្ឌ $y(0)=-1$៖ $-1=Ae^0$ នាំឱ្យ $A=-1$ ¦ • With the condition $y(0)=-1$: $-1=Ae^0$ gives $A=-1$
l $y=-e^{-x}$ ជាចម្លើយពិសេសនៃសមីការ $y'+y=0$ តាមលក្ខខណ្ឌ $y(0)=-1$។ ¦ $y=-e^{-x}$ is the particular solution of the equation $y'+y=0$ with the condition $y(0)=-1$.
p • តាមលក្ខខណ្ឌ $y(0)=1$៖ ¦ • With the condition $y(0)=1$:
L 1=Ae^0 ; A=1
l $y=e^{-x}$ ជាចម្លើយពិសេសនៃសមីការតាមលក្ខខណ្ឌ $y(0)=1$។ ¦ $y=e^{-x}$ is the particular solution of the equation with the condition $y(0)=1$.
p • តាមលក្ខខណ្ឌ $y(1)=1$៖ ¦ • With the condition $y(1)=1$:
L 1=Ae^{-1} ; A=e
l $y=e^{-x+1}$ ជាចម្លើយពិសេសនៃសមីការតាមលក្ខខណ្ឌ $y(1)=1$។ ¦ $y=e^{-x+1}$ is the particular solution of the equation with the condition $y(1)=1$.
@f3
do 1 ដោះស្រាយសមីការឌីផេរ៉ង់ស្យែល $-y'+2y=0$ តាមលក្ខខណ្ឌ $y(3)=-2$។ ¦ Solve the differential equation $-y'+2y=0$ with the condition $y(3)=-2$.
do 2 រកអនុគមន៍ចម្លើយនៃសមីការ $3y'+6y=0$ ដែលខ្សែកោងតាងអនុគមន៍ចម្លើយនេះកាត់តាមចំណុច $(-4,\ 2)$។ ¦ Find the solution of the equation $3y'+6y=0$ whose curve passes through the point $(-4,\ 2)$.
h2 2.4 សមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$ មេគុណថេរមិនអូម៉ូសែន (អង្គទី $2$ ខុសពីសូន្យ) ¦ Non-homogeneous linear differential equations of order $1$ with constant coefficients (side $2$ is not zero)
p សមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$ មេគុណថេរ អង្គទី $2$ ខុសពីសូន្យ ជាសមីការដែលមានរាងទូទៅ $y'+ay=p(x)$ , $a$ ជាចំនួនថេរ និង $p(x)$ ជាអនុគមន៍នៃ $x$។ ¦ A linear differential equation of order $1$ with constant coefficients whose side $2$ is not zero is an equation of the general form $y'+ay=p(x)$ , where $a$ is a constant and $p(x)$ is a function of $x$.
h3 ក របៀបដោះស្រាយសមីការ $y'+ay=p(x)$ ¦ How to solve the equation $y'+ay=p(x)$
ex - គេមានសមីការ $y'-3y=3x+2$ $(E)$។ ¦ We have the equation $y'-3y=3x+2$ $(E)$.
l $1.$ កំណត់រកចំនួនពិត $a$ និង $b$ ដើម្បីឱ្យអនុគមន៍ $g$ កំណត់លើ $\mathbb{R}$ ដោយ $g(x)=ax+b$ ជាចម្លើយពិសេសនៃ $(E)$។ ¦ $1.$ Find the real numbers $a$ and $b$ so that the function $g$ defined on $\mathbb{R}$ by $g(x)=ax+b$ is a particular solution of $(E)$.
l $2.$ បើ $h$ ជាចម្លើយទូទៅនៃសមីការ $y'-3y=0$ បង្ហាញថា $f=h+g$ ជាចម្លើយទូទៅនៃសមីការ $(E)$។ ¦ $2.$ If $h$ is the general solution of the equation $y'-3y=0$, show that $f=h+g$ is the general solution of the equation $(E)$.
l $3.$ រកចម្លើយ $h$ នៃសមីការ $y'-3y=0$ រួចទាញរកចម្លើយទូទៅ $f$ នៃសមីការ $(E)$។ ¦ $3.$ Find the solution $h$ of the equation $y'-3y=0$, then the general solution $f$ of the equation $(E)$.
ans
p $1.$ កំណត់រក $a$ និង $b$។ ¦ $1.$ Find $a$ and $b$.
p បើ $g$ ជាចម្លើយនៃ $(E)$ នោះ $g$ និង $g'$ ផ្ទៀងផ្ទាត់សមីការ $(E)$៖ ¦ If $g$ is a solution of $(E)$, then $g$ and $g'$ satisfy the equation $(E)$:
l $g(x)=ax+b$ នាំឱ្យ $g'(x)=a$ ¦ $g(x)=ax+b$ gives $g'(x)=a$
L g'(x)-3g(x)=3x+2 ; a-3(ax+b)=3x+2 ; -3ax+a-3b=3x+2
l គេទាញបាន៖ $\begin{cases}-3a=3\\a-3b=2\end{cases}$ នាំឱ្យ $a=-1$ , $b=-1$ ¦ We get: $\begin{cases}-3a=3\\a-3b=2\end{cases}$ so $a=-1$ , $b=-1$
p ដូចនេះ $g(x)=-x-1$ ជាចម្លើយពិសេសនៃសមីការ $(E)$។ ¦ So $g(x)=-x-1$ is a particular solution of the equation $(E)$.
p $2.$ បង្ហាញថា $f=h+g$ ជាចម្លើយទូទៅនៃ $(E)$ ¦ $2.$ Show that $f=h+g$ is the general solution of $(E)$
l បើ $h$ ជាចម្លើយនៃសមីការ $y'-3y=0$ នោះ $h'-3h=0$ ¦ If $h$ is a solution of the equation $y'-3y=0$, then $h'-3h=0$
l ម្យ៉ាងទៀត $g$ ជាចម្លើយនៃ $(E)$ គេបាន $g'-3g=3x+2$ ¦ Also, $g$ is a solution of $(E)$, so $g'-3g=3x+2$
l បូកសមភាពអង្គនិងអង្គ៖ $h'+g'-3(h+g)=3x+2$ ¦ Add the equalities side by side: $h'+g'-3(h+g)=3x+2$
l ឬ $(h+g)'-3(h+g)=3x+2$ ¦ or $(h+g)'-3(h+g)=3x+2$
l ដោយ $f=h+g$ នោះ $f'-3f=3x+2$ ¦ Since $f=h+g$, we get $f'-3f=3x+2$
p ដូចនេះ $f=h+g$ ជាចម្លើយទូទៅនៃសមីការ $(E)$។ ¦ So $f=h+g$ is the general solution of the equation $(E)$.
p $3.$ ដោះស្រាយសមីការ $y'-3y=0$ ¦ $3.$ Solve the equation $y'-3y=0$
l $\frac{dy}{dx}=3y$ នាំឱ្យ $\frac{dy}{y}=3dx$ ¦ $\frac{dy}{dx}=3y$ gives $\frac{dy}{y}=3dx$
L \ln|y|=3x+c ; y=\pm e^{3x+c}=\pm e^c\cdot e^{3x}
l ដូចនេះ $h(x)=Ae^{3x}$ ¦ So $h(x)=Ae^{3x}$
p ដោយ $f=h+g$ នោះ $f(x)=Ae^{3x}-x-1;\ A\in\mathbb{R}$ ជាចម្លើយទូទៅនៃសមីការ $(E)$។ ¦ Since $f=h+g$, $f(x)=Ae^{3x}-x-1;\ A\in\mathbb{R}$ is the general solution of the equation $(E)$.
note បើ $h$ ជាចម្លើយនៃសមីការ $y'+ay=0$ និង $g$ ជាចម្លើយពិសេសមួយនៃសមីការ $y'+ay=p(x)$ នោះគេបាន៖ $f(x)=h(x)+g(x)$ ជាចម្លើយទូទៅនៃសមីការ $y'+ay=p(x)$។ ¦ If $h$ is the solution of the equation $y'+ay=0$ and $g$ is one particular solution of the equation $y'+ay=p(x)$, then $f(x)=h(x)+g(x)$ is the general solution of the equation $y'+ay=p(x)$.
box ដើម្បីដោះស្រាយសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$ មេគុណថេរមិនអូម៉ូសែន $y'+ay=p(x)$ , $p(x)\ne0$ គេត្រូវ៖ ¦ To solve the non-homogeneous linear differential equation of order $1$ with constant coefficients $y'+ay=p(x)$ , $p(x)\ne0$: || – រកអនុគមន៍ចម្លើយទូទៅនៃសមីការ $y'+ay=0$ តាងដោយ $y_c$ ¦ – Find the general solution of the equation $y'+ay=0$, written $y_c$ || – រកអនុគមន៍ចម្លើយពិសេសនៃសមីការ $y'+ay=p(x)$ តាងដោយ $y_p$ ¦ – Find a particular solution of the equation $y'+ay=p(x)$, written $y_p$ || – ចម្លើយទូទៅនៃសមីការ $y'+ay=p(x)$ គឺអនុគមន៍ $y$ ដែល៖ $y=y_c+y_p$។ ¦ – The general solution of the equation $y'+ay=p(x)$ is the function $y$ with: $y=y_c+y_p$.
h3 ខ ដំណោះស្រាយសមីការ $y'+ay=p(x)$ ¦ Solving the equation $y'+ay=p(x)$
ex - គេមានសមីការឌីផេរ៉ង់ស្យែល $y'+2y=3e^{-3x}$ $(E)$។ ¦ We have the differential equation $y'+2y=3e^{-3x}$ $(E)$.
- រកចម្លើយទូទៅនៃសមីការ $y'+2y=0$ $(E')$។ ¦ Find the general solution of the equation $y'+2y=0$ $(E')$.
- តាងអនុគមន៍ $f$ កំណត់ដោយ $f(x)=e^{-2x}g(x)$។ គណនា $f'(x)$ ជាអនុគមន៍នៃ $g(x)$ និង $g'(x)$។ គណនា $g'(x)$ បើ $f(x)$ ជាចម្លើយនៃ $(E)$។ ¦ Let the function $f$ be defined by $f(x)=e^{-2x}g(x)$. Find $f'(x)$ in terms of $g(x)$ and $g'(x)$. Find $g'(x)$ if $f(x)$ is a solution of $(E)$.
- ទាញរក $g(x)$ រួច $f(x)$ ដើម្បីឱ្យ $f(x)$ ជាចម្លើយនៃសមីការ $(E)$។ ¦ Then find $g(x)$ and $f(x)$ so that $f(x)$ is a solution of the equation $(E)$.
ans
k1 រកចម្លើយនៃសមីការ $y'+2y=0$ $(E')$ ¦ Find the solution of the equation $y'+2y=0$ $(E')$
l $\frac{dy}{dx}=-2y$ នាំឱ្យ $\frac{dy}{y}=-2dx$ ¦ $\frac{dy}{dx}=-2y$ gives $\frac{dy}{y}=-2dx$
L \ln|y|=-2x+c ; y=\pm e^{-2x+c}
p ដូចនេះ $y=Ae^{-2x};\ A\in\mathbb{R}$ ជាចម្លើយទូទៅនៃសមីការ $(E')$។ ¦ So $y=Ae^{-2x};\ A\in\mathbb{R}$ is the general solution of the equation $(E')$.
k2 គណនា $f'(x)$ និង $g'(x)$ ¦ Find $f'(x)$ and $g'(x)$
L f(x)=e^{-2x}g(x) ; f'(x)=-2e^{-2x}g(x)+e^{-2x}g'(x)
p បើ $f(x)$ ជាចម្លើយនៃ $(E)$ នោះគេបាន ¦ If $f(x)$ is a solution of $(E)$, then
L f'(x)+2f(x)=3e^{-3x} ; \small-2e^{-2x}g(x)+e^{-2x}g'(x)+2e^{-2x}g(x)=3e^{-3x} ; e^{-2x}g'(x)=3e^{-3x} ; g'(x)=\frac{3e^{-3x}}{e^{-2x}}=3e^{-x}
k3 ដោយ $g'(x)=3e^{-x}$ នោះ $g(x)=\int3e^{-x}dx=-3e^{-x}+c$ ¦ Since $g'(x)=3e^{-x}$, $g(x)=\int3e^{-x}dx=-3e^{-x}+c$
p ដោយ $f(x)$ ជាចម្លើយនៃ $(E)$ កាលណា $g'(x)=3e^{-x}$ នោះ ¦ $f(x)$ is a solution of $(E)$ when $g'(x)=3e^{-x}$, so
L f(x)=e^{-2x}g(x) ; =e^{-2x}(-3e^{-x}+c)
p ដូចនេះ $f(x)=ce^{-2x}-3e^{-3x}$ ជាចម្លើយទូទៅនៃ $(E)$។ ¦ So $f(x)=ce^{-2x}-3e^{-3x}$ is the general solution of $(E)$.
note ចម្លើយទូទៅនៃសមីការ $y'+2y=3e^{-3x}$ គឺ $f(x)=ce^{-2x}-3e^{-3x}$ ដែលបានពី $f(x)=e^{-2x}g(x)$។ ¦ The general solution of the equation $y'+2y=3e^{-3x}$ is $f(x)=ce^{-2x}-3e^{-3x}$, which comes from $f(x)=e^{-2x}g(x)$.
p ចម្លើយទូទៅនៃសមីការ $y'+2y=0$ គឺ $f(x)=Ae^{-2x}$។ ¦ The general solution of the equation $y'+2y=0$ is $f(x)=Ae^{-2x}$.
p ដូចនេះ បើគេជំនួសចំនួនថេរ $A$ ដោយអនុគមន៍ $g(x)$ នោះតាមចម្លើយទូទៅនៃសមីការ $y'+2y=0$ គេអាចគណនាបានចម្លើយទូទៅនៃសមីការ $y'+2y=3e^{-3x}$។ ¦ So if we replace the constant $A$ by a function $g(x)$, the general solution of the equation $y'+2y=0$ lets us find the general solution of the equation $y'+2y=3e^{-3x}$.
boxt វិធីបម្រែបម្រួលចំនួនថេរ ¦ Variation of the constant || ដើម្បីដោះស្រាយសមីការ $y'+ay=p(x)$ $(E)$ , $p(x)\ne0$ នោះគេត្រូវ៖ ¦ To solve the equation $y'+ay=p(x)$ $(E)$ , $p(x)\ne0$: || – រកចម្លើយទូទៅនៃសមីការ $y'+ay=0$ គឺ $y=Ae^{-ax}$ ($A$ ជាចំនួនថេរណាមួយក៏បាន) ¦ – Find the general solution of the equation $y'+ay=0$, which is $y=Ae^{-ax}$ ($A$ is any constant) || – ក្នុងចម្លើយ $y=Ae^{-ax}$ ជំនួសចំនួនថេរ $A$ ដោយអនុគមន៍ $A(x)$ ¦ – In the solution $y=Ae^{-ax}$ replace the constant $A$ by a function $A(x)$ || – ពី $y=A(x)e^{-ax}$ ទាញរក $y'$ រួចយក $y$ និង $y'$ ជំនួសក្នុងសមីការ $y'+ay=p(x)$ ដើម្បីទាញរក $A(x)$។ ¦ – From $y=A(x)e^{-ax}$ find $y'$, then put $y$ and $y'$ in the equation $y'+ay=p(x)$ to find $A(x)$.
p គេបាន៖ ¦ We get:
// book: y' = A(x)e^(-ax) - aA(x)e^(-ax), the first A without its prime
L y=A(x)e^{-ax} ; y'=A'(x)e^{-ax}-aA(x)e^{-ax}
l $(E)$៖ $\small A'(x)e^{-ax}-aA(x)e^{-ax}+aA(x)e^{-ax}=p(x)$ ¦ $(E)$: $\small A'(x)e^{-ax}-aA(x)e^{-ax}+aA(x)e^{-ax}=p(x)$
L A'(x)e^{-ax}=p(x) ; A'(x)=e^{ax}p(x) ; A(x)=\int e^{ax}p(x)dx+c
l ដូចនេះ $y=e^{-ax}\left[\int e^{ax}p(x)dx+c\right]$ ¦ So $y=e^{-ax}\left[\int e^{ax}p(x)dx+c\right]$
p ចម្លើយទូទៅនៃ $(E)$ គឺ $\boxed{y=ce^{-ax}+e^{-ax}\int e^{ax}p(x)dx}$ ¦ The general solution of $(E)$ is $\boxed{y=ce^{-ax}+e^{-ax}\int e^{ax}p(x)dx}$
p ដែល $y_c=ce^{-ax}$ និង $y_p=e^{-ax}\int e^{ax}p(x)dx$។ ¦ where $y_c=ce^{-ax}$ and $y_p=e^{-ax}\int e^{ax}p(x)dx$.
model - ដោះស្រាយសមីការ $y'-2y=8x^2-8x$ $(E)$ ¦ Solve the equation $y'-2y=8x^2-8x$ $(E)$
ans
p • ដោះស្រាយសមីការ $y'-2y=0$ ¦ • Solve the equation $y'-2y=0$
l $\frac{dy}{dx}=2y$ នាំឱ្យ $\frac{dy}{y}=2dx$ ¦ $\frac{dy}{dx}=2y$ gives $\frac{dy}{y}=2dx$
L \ln|y|=2x+c
l $y_c=Ae^{2x}$ ($A=\pm e^c$)
p • រកចម្លើយពិសេសនៃ $(E)$៖ $y_p=ax^2+bx+c$ ¦ • Find a particular solution of $(E)$: $y_p=ax^2+bx+c$
L y'_p=2ax+b
p $(E)$៖ ¦ $(E)$:
L 2ax+b-2ax^2-2bx-2c=8x^2-8x ; -2ax^2+(2a-2b)x+b-2c=8x^2-8x
l $\begin{cases}-2a=8\\2a-2b=-8\\b-2c=0\end{cases}$ ឬ $\begin{cases}a=-4\\b=0\\c=0\end{cases}$ ¦ $\begin{cases}-2a=8\\2a-2b=-8\\b-2c=0\end{cases}$ or $\begin{cases}a=-4\\b=0\\c=0\end{cases}$
L y_p=-4x^2
p ដូចនេះ ចម្លើយទូទៅនៃសមីការ $(E)$ គឺ $y=y_c+y_p$៖ ¦ So the general solution of the equation $(E)$ is $y=y_c+y_p$:
L \boxed{y=Ae^{2x}-4x^2};\ A\in\mathbb{R}
do - ដោះស្រាយសមីការ ¦ Solve the equations
- $y'+y=2e^x$
- $y'+2y=x^2$ តាមលក្ខខណ្ឌដើម $y(0)=2$ ¦ $y'+2y=x^2$ with the initial condition $y(0)=2$
- $y'+y=\cos x+\sin x$
h1 3 អនុវត្តន៍នៃសមីការឌីផេរ៉ង់ស្យែលក្នុងវិទ្យាសាស្ត្រ ¦ Differential equations in science
h2 3.1 អនុវត្តន៍ក្នុងគីមីវិទ្យា ¦ In chemistry
ex - អ្នកវិទ្យាសាស្ត្របានសង្កេតឃើញថា ចំនួនណ្វៃយ៉ូនៃសារធាតុវិទ្យុសកម្មត្រូវថយចុះទៅតាមរយៈពេលដែលប្រើប្រាស់។ គេដឹងថាល្បឿននៃការបំបែកណ្វៃយ៉ូនេះសមាមាត្រនឹងចំនួនណ្វៃយ៉ូដែលនៅសល់។ តាង $N_0$ ជាចំនួនណ្វៃយ៉ូនៃសារធាតុវិទ្យុសកម្មដែលមាននៅខណៈពេល $t=0$។ រកចំនួនណ្វៃយ៉ូដែលសល់ក្នុងខណៈពេល $t$ ជាអនុគមន៍នៃ $t$។ ¦ Scientists have observed that the number of nuclei of a radioactive substance goes down as time passes. The speed at which the nuclei break up is proportional to the number of nuclei that are left. Let $N_0$ be the number of nuclei of the radioactive substance at the time $t=0$. Find the number of nuclei left at the time $t$ as a function of $t$.
ans តាង $k$ ជាមេគុណសមាមាត្រ ¦ Let $k$ be the constant of proportionality
p $N$ ជាចំនួនណ្វៃយ៉ូនៃសារធាតុវិទ្យុសកម្ម ដែលនៅសល់ក្នុងខណៈពេល $t$ ¦ $N$ is the number of nuclei of the radioactive substance left at the time $t$
p ដោយល្បឿននៃការបំបែកណ្វៃយ៉ូសមាមាត្រនឹងចំនួនណ្វៃយ៉ូដែលនៅសល់នោះគេអាចសរសេរ៖ $\frac{dN}{dt}=-kN$ ដែលជាសមីការឌីផេរ៉ង់ស្យែលលំដាប់ទី $1$។ ¦ The speed at which the nuclei break up is proportional to the number of nuclei left, so we can write: $\frac{dN}{dt}=-kN$, a differential equation of order $1$.
l $\frac{dN}{dt}=-kN$ នាំឱ្យ $\frac{dN}{N}=-k\,dt$ ¦ $\frac{dN}{dt}=-kN$ gives $\frac{dN}{N}=-k\,dt$
L \int\frac{dN}{N}=-k\int dt ; \ln|N|=-kt+c ; |N|=e^{-kt+c}
l $N=Ae^{-kt}$ (យក $A=\pm e^c$) $A$ ជាចំនួនថេរណាមួយក៏បាន ¦ $N=Ae^{-kt}$ (let $A=\pm e^c$), $A$ is any constant
p $N(t)=Ae^{-kt}$ តាមលក្ខខណ្ឌដើម $N(0)=N_0$ គេបាន $N_0=Ae^{-k(0)}$ នាំឱ្យ $A=N_0$ ¦ $N(t)=Ae^{-kt}$; the initial condition $N(0)=N_0$ gives $N_0=Ae^{-k(0)}$, so $A=N_0$
p $N(t)=N_0e^{-kt}$ ដូចនេះ នៅខណៈពេល $t$ សារធាតុនៃវិទ្យុសកម្មនៅសល់ណ្វៃយ៉ូចំនួន $N_0e^{-kt}$។ ¦ $N(t)=N_0e^{-kt}$. So at the time $t$ the radioactive substance has $N_0e^{-kt}$ nuclei left.
do - ការវិភាគតាមគីមីវិទ្យាបានកំណត់ឱ្យឃើញថា បរិមាណកាបូន $\text{C-14}$ នៅសល់ក្នុងធ្យូងកូកពេលយកចេញពីរូងស្មើនឹង $15\%$ នៃបរិមាណកាបូន មានជាដំបូងនៅពេលដើមឈើងាប់។ គេដឹងច្បាស់ថា ពាក់កណ្តាលជីវិតនៃកាបូន $\text{C-14}$ ឬមានន័យថារយៈពេលដែលចំនួនកាបូន $\text{C-14}$ ថយនៅសល់ពាក់កណ្តាល ចំនួនកាបូន $\text{C-14}$ មានកាលពីដំបូងគឺប្រមាណជា $5600$ ឆ្នាំ។ គេដឹងទៀតថា បរិមាណ $Q$ នៃកាបូន $\text{C-14}$ ដែលមាននៅក្នុងធ្យូងកូក ផ្ទៀងផ្ទាត់សមីការ $\frac{dQ}{dt}=-kQ$។ ¦ A chemical analysis shows that the amount of carbon $\text{C-14}$ left in a piece of charcoal taken from a cave is $15\%$ of the amount of carbon it had when the tree died. It is known that the half-life of carbon $\text{C-14}$, that is, the time after which half of the carbon $\text{C-14}$ is left, out of the $\text{C-14}$ there was at the start, is about $5600$ years. The amount $Q$ of carbon $\text{C-14}$ in the charcoal satisfies the equation $\frac{dQ}{dt}=-kQ$.
- គណនាមេគុណថេរ $k$។ ¦ Find the constant $k$.
- បើបរិមាណកាបូន $\text{C-14}$ មានកាលពីដំបូង $Q_0$ ចូរគណនាបរិមាណកាបូន $\text{C-14}$ $Q(t)$ ក្នុងខណៈពេល $t$។ ¦ If the first amount of carbon $\text{C-14}$ is $Q_0$, find the amount of carbon $\text{C-14}$, $Q(t)$, at the time $t$.
- គណនាអាយុនៃធ្យូងកូករកឃើញ។ ¦ Find the age of the charcoal that was found.
h2 3.2 អនុវត្តន៍ក្នុងរូបវិទ្យា ¦ In physics
p តាមធម្មតាទឹកក្តៅដែលទើបដាំពុះ គេមិនអាចហូបបានភ្លាមទេ គឺត្រូវរង់ចាំរហូតទឹកមានសីតុណ្ហភាពមួយដែលអាចហូបបាន ប៉ុន្តែទោះបីយ៉ាងណាក៏ដោយ ក៏សីតុណ្ហភាពទឹកនោះមិនត្រជាក់ជាងសីតុណ្ហភាពរបស់មជ្ឈដ្ឋានជុំវិញទីនោះឡើយ។ ¦ Usually we cannot drink water that has just boiled at once. We must wait until the water has a temperature at which we can drink it. But in any case, the water never gets colder than the temperature of its surroundings.
p លោកញ៉ូតុនបានរកឃើញថា អត្រាថយចុះនៃសីតុណ្ហភាពរបស់វត្ថុមួយសមាមាត្រទៅនឹងផលដករវាងសីតុណ្ហភាពវត្ថុ និងសីតុណ្ហភាពរបស់មជ្ឈដ្ឋានជុំវិញទីនោះ។ ច្បាប់នេះហៅថា ច្បាប់ត្រជាក់របស់ញ៉ូតុន ដែលបានបកស្រាយដោយ៖ $\frac{dT}{dt}=-k(T-M)$ ដែល $T$ ជាសីតុណ្ហភាពវត្ថុ, $M$ ជាសីតុណ្ហភាពមជ្ឈដ្ឋានជុំវិញ, $k$ ជាមេគុណសមាមាត្រ និង $t$ ជារយៈពេល។ ¦ Newton found that the rate at which the temperature of an object goes down is proportional to the difference between the temperature of the object and the temperature of its surroundings. This law is called Newton's law of cooling, written: $\frac{dT}{dt}=-k(T-M)$, where $T$ is the temperature of the object, $M$ is the temperature of the surroundings, $k$ is the constant of proportionality and $t$ is the time.
ex - នំដុតដែលគេទើបនឹងលើកចេញពីចង្ក្រានមានសីតុណ្ហភាព $120^\circ\text{C}$។ គេយកនំនេះមកដាក់ក្នុងបន្ទប់មួយមានសីតុណ្ហភាព $28^\circ\text{C}$។ គេឃើញថា $3$ នាទីក្រោយមកសីតុណ្ហភាពនំធ្លាក់នៅ $80^\circ\text{C}$។ ¦ A cake just taken out of the oven has a temperature of $120^\circ\text{C}$. It is put in a room with a temperature of $28^\circ\text{C}$. After $3$ minutes the temperature of the cake has fallen to $80^\circ\text{C}$.
- សរសេរសមីការឌីផេរ៉ង់ស្យែលដែលទាក់ទងនឹងសីតុណ្ហភាព $T$ របស់នំនៅខណៈពេល $t$ និងលក្ខខណ្ឌដើមនៃចំណោទ។ ¦ Write the differential equation for the temperature $T$ of the cake at the time $t$, and the initial condition of the problem.
- គណនាសីតុណ្ហភាពនំ នៅខណៈពេល $t$។ ¦ Find the temperature of the cake at the time $t$.
- គណនារយៈពេលដែលសីតុណ្ហភាពនំថយចុះដល់ $30^\circ\text{C}$។ ¦ Find the time after which the temperature of the cake has gone down to $30^\circ\text{C}$.
ans
k1 អត្រាថយចុះនៃសីតុណ្ហភាពគឺ $-\frac{dT}{dt}$ ¦ The rate at which the temperature goes down is $-\frac{dT}{dt}$
p ដោយអត្រាថយចុះនេះសមាមាត្រនឹងផលដករវាងសីតុណ្ហភាពនំ និងសីតុណ្ហភាពបរិយាកាសជុំវិញ នោះគេបានសមីការឌីផេរ៉ង់ស្យែល៖ ¦ This rate is proportional to the difference between the temperature of the cake and the temperature of the air around it, so we get the differential equation:
l $-\frac{dT}{dt}=k(T-M)$ តាមលក្ខខណ្ឌដើម $T(0)=T_0=120^\circ\text{C}$ ¦ $-\frac{dT}{dt}=k(T-M)$ with the initial condition $T(0)=T_0=120^\circ\text{C}$
p ដោយសីតុណ្ហភាព $M=28^\circ\text{C}$ នោះ គេបាន៖ ¦ The temperature is $M=28^\circ\text{C}$, so:
L \frac{dT}{dt}=-k(T-28) ; T(0)=120
k2 សីតុណ្ហភាពនំក្នុងខណៈពេល $t$ ¦ The temperature of the cake at the time $t$
l $\frac{dT}{dt}=-k(T-28)$ ឬ $\frac{dT}{T-28}=-k\,dt$ ¦ $\frac{dT}{dt}=-k(T-28)$ or $\frac{dT}{T-28}=-k\,dt$
L \ln|T-28|=-kt+c
l $T-28=\pm e^{-kt+c}=Ae^{-kt}$ ($A=\pm e^c$)
L T(t)=Ae^{-kt}+28
l ដោយ $T(0)=120$ នោះ $120=Ae^{-k(0)}+28$ ¦ Since $T(0)=120$, we get $120=Ae^{-k(0)}+28$
L A=92 ; T(t)=92e^{-kt}+28
p ដោយ $3$ នាទីក្រោយសីតុណ្ហភាពនំថយចុះពី $120^\circ\text{C}$ មក $80^\circ\text{C}$ នោះ គេបាន៖ ¦ After $3$ minutes the temperature of the cake has gone down from $120^\circ\text{C}$ to $80^\circ\text{C}$, so:
L 80=92e^{-k(3)}+28 ; e^{-3k}=\frac{52}{92}=\frac{13}{23}
l $-3k=\ln\frac{13}{23}$ ឬ $k=-\frac{1}{3}\ln\frac{13}{23}=0.19$ ¦ $-3k=\ln\frac{13}{23}$ or $k=-\frac{1}{3}\ln\frac{13}{23}=0.19$
l ដូចនេះ $T(t)=92e^{-0.19t}+28$។ ¦ So $T(t)=92e^{-0.19t}+28$.
k3 រយៈពេលដែលសីតុណ្ហភាពនំថយចុះដល់ $30^\circ\text{C}$ ¦ The time after which the temperature of the cake has gone down to $30^\circ\text{C}$
L 30=92e^{-0.19t}+28 ; e^{-0.19t}=\frac{2}{92}=0.02173 ; -0.19t=\ln(0.02173)=-3.829
l $t=20$ នាទី $9$ វិនាទី។ ¦ $t=20$ minutes $9$ seconds.
do - មុនពេលចេញទៅធ្វើការ លោកគ្រូសាលីត្រូវពិសាកាហ្វេមួយកែវនៅក្នុងបន្ទប់ដែលមានសីតុណ្ហភាព $28^\circ\text{C}$។ កាហ្វេដែលទើបចាក់ដាក់កែវមានសីតុណ្ហភាព $80^\circ\text{C}$។ $15$ នាទីក្រោយមកសីតុណ្ហភាពកាហ្វេចុះនៅ $48^\circ\text{C}$។ កាហ្វេដែលលោកគ្រូអាចហូបបានមិនឱ្យរលាកមាត់គាត់គឺនៅសីតុណ្ហភាព $40^\circ\text{C}$។ តើគាត់ត្រូវរង់ចាំប៉ុន្មាននាទីទៀតទើបគាត់អាចហូបកាហ្វេបាន? ¦ Before going to work, the teacher Saly has a cup of coffee in a room with a temperature of $28^\circ\text{C}$. The coffee just poured in the cup has a temperature of $80^\circ\text{C}$. After $15$ minutes the temperature of the coffee has gone down to $48^\circ\text{C}$. The teacher can drink the coffee without burning the mouth when its temperature is $40^\circ\text{C}$. How many more minutes must the teacher wait before drinking the coffee?
h2 3.3 អនុវត្តន៍ក្នុងជីវវិទ្យា ¦ In biology
ex - គេសិក្សាអំពីកំណើននៃការបណ្តុះបាក់តេរីក្នុងមជ្ឈដ្ឋានមួយ។ តាង $N(t)$ ជាអនុគមន៍នៃ $t$ ជាចំនួនបាក់តេរីដែលមាននៅខណៈពេល $t$ ($t$ គិតជាម៉ោង)។ គេដឹងថាចំនួនបាក់តេរីកើនឡើង $10\%$ ក្នុង $1$ ម៉ោង។ ¦ We study the growth of bacteria kept in a medium. Let $N(t)$, a function of $t$, be the number of bacteria at the time $t$ ($t$ in hours). The number of bacteria goes up by $10\%$ in $1$ hour.
- បង្ហាញថាចំពោះគ្រប់ $t$ ជាចំនួនពិតវិជ្ជមាន $N(t)$ ផ្ទៀងផ្ទាត់៖ $N(t+1)-N(t)=0.1N(t)$ ¦ Show that for every positive real number $t$, $N(t)$ satisfies: $N(t+1)-N(t)=0.1N(t)$
- គេចាត់ទុកថា $N(t+1)-N(t)$ ខិតទៅរក $N'(t)$ ដែលជាដេរីវេនៃ $N$។ គណនាចំនួនបាក់តេរីនៅខណៈពេល $t=3\ \text{h}$ បើគេដឹងថា ចំនួនបាក់តេរីនៅពេលចាប់ផ្តើមបណ្តុះមាន $N_0=10^4$។ ¦ We take it that $N(t+1)-N(t)$ comes close to $N'(t)$, the derivative of $N$. Find the number of bacteria at the time $t=3\ \text{h}$ if the number of bacteria at the start is $N_0=10^4$.
ans
k1 ដោយចំនួនបាក់តេរីមាន $N(t)$ នៅម៉ោង $t$ ហើយកើនបាន $10\%$ ក្នុង $1$ ម៉ោង ¦ The number of bacteria is $N(t)$ at the hour $t$ and it goes up by $10\%$ in $1$ hour
// book: the word for hour is missing (នោះមួយក្រោយមក)
p នោះមួយម៉ោងក្រោយមកចំនួនបាក់តេរីមាន $N(t+1)=N(t)+\frac{10}{100}N(t)$ ¦ so one hour later the number of bacteria is $N(t+1)=N(t)+\frac{10}{100}N(t)$
l ដូចនេះ $N(t+1)-N(t)=0.1N(t)$។ ¦ So $N(t+1)-N(t)=0.1N(t)$.
// book: N'(t) = lim (t→0) of (N(1+1) - N(t))/(t + 1 - t); the exercise only takes the difference as close to N'(t)
k2 ដោយ $N'(t)\approx\frac{N(t+1)-N(t)}{t+1-t}$ ¦ Since $N'(t)\approx\frac{N(t+1)-N(t)}{t+1-t}$
l $N'(t)=0.1N(t)$ ជាសមីការឌីផេរ៉ង់ស្យែល ¦ $N'(t)=0.1N(t)$ is a differential equation
l $\frac{dN}{dt}=0.1N$ នាំឱ្យ $\frac{dN}{N}=0.1dt$ ¦ $\frac{dN}{dt}=0.1N$ gives $\frac{dN}{N}=0.1dt$
L \ln|N|=0.1t+c ; N(t)=Ae^{0.1t}
l ដោយ $N(0)=N_0=10^4$ នោះ ¦ Since $N(0)=N_0=10^4$,
l $10^4=Ae^{0.1(0)}$ នាំឱ្យ $A=10^4$ ¦ $10^4=Ae^{0.1(0)}$ gives $A=10^4$
L N(t)=10^4e^{0.1t}
l $t=3$៖ $N(3)=10^4e^{0.3}=13498$ បាក់តេរី។ ¦ $t=3$: $N(3)=10^4e^{0.3}=13498$ bacteria.
do - គេដឹងថា កំណើននៃចំនួនបាក់តេរីសមាមាត្រនឹងចំនួនបាក់តេរីដែលកំពុងមាន។ ឧបមាថា ចំនួនបាក់តេរីកើនឡើងទ្វេដងរាល់ $12$ ម៉ោង។ គណនារយៈពេលចំនួនបាក់តេរីកើនឡើង $5$ ដងពីចំនួនដែលមានពីដំបូង។ ¦ The growth of the number of bacteria is proportional to the number of bacteria there are. Suppose the number of bacteria doubles every $12$ hours. Find the time after which the number of bacteria is $5$ times the number at the start.
h2 3.4 អនុវត្តន៍ក្នុងសេដ្ឋកិច្ច ¦ In economics
ex - លោកសារីបានសម្រេចចិត្តថានឹងឈប់ជក់បារី ដើម្បីថែរក្សាសុខភាពនិងធ្វើការសន្សំប្រាក់ឡើងវិញ។ គាត់ជក់ក្នុង $1$ ថ្ងៃ $2$ កញ្ចប់ បើគិតជាប្រាក់គាត់ត្រូវចំណាយអស់ $3$ ម៉ឺនរៀលក្នុង $1$ សប្តាហ៍។ ឧបមាថា គាត់បញ្ចូលប្រាក់នេះជារៀងរាល់សប្តាហ៍ក្នុងគណនីសន្សំនៃ ធនាគារ នោះគាត់នឹងទទួលបានអត្រាការប្រាក់សមាស $10\%$ ក្នុង $1$ ឆ្នាំ។ តើគាត់ទទួលបានប្រាក់ទាំងការទាំងដើមប៉ុន្មាន បើគាត់ព្យាយាមផ្ទេរប្រាក់នេះចូលធនាគារក្នុងរយៈពេល $30$ ឆ្នាំ។ ¦ Sary has decided to stop smoking, for health and to save money again. In $1$ day Sary smoked $2$ packs, which cost $3$ ten-thousand riels in $1$ week. Suppose Sary puts this money every week in a savings account at a bank, with compound interest at the rate of $10\%$ in $1$ year. How much money, interest and savings together, will there be if Sary keeps putting this money in the bank for $30$ years?
ans បើ $S$ ជាទឹកប្រាក់ដែលមានក្នុងឆ្នាំ $t$ ហើយអត្រាការប្រាក់ $10\%$ ក្នុង $1$ ឆ្នាំ នោះកំណើនទឹកប្រាក់ក្នុងឆ្នាំនោះគឺ $\frac{dS}{dt}=\frac{10}{100}S$ ¦ If $S$ is the money in the year $t$ and the interest rate is $10\%$ in $1$ year, then the growth of the money in that year is $\frac{dS}{dt}=\frac{10}{100}S$
p បើនៅពេលនោះគេបន្ថែមទឹកប្រាក់ $d$ ទៀត នោះកំណើនប្រាក់នៅពេលនោះគឺ ¦ If at that time the money $d$ is added as well, the growth at that time is
l $\frac{dS}{dt}=0.1S+d$ ឬ $\frac{dS}{dt}-0.1S=d$ ¦ $\frac{dS}{dt}=0.1S+d$ or $\frac{dS}{dt}-0.1S=d$
p ដោយក្នុង $1$ សប្តាហ៍ លោកសារីសន្សំបាន $3$ ម៉ឺនរៀល នោះក្នុង $1$ ឆ្នាំគាត់សន្សំបាន៖ ¦ In $1$ week Sary saves $3$ ten-thousand riels, so in $1$ year Sary saves:
l $3$ ម៉ឺន $\times52=156$ ម៉ឺនរៀល ¦ $3$ ten-thousand $\times52=156$ ten-thousand riels
p គេបាន $\frac{dS}{dt}-0.1S=156$ ម៉ឺនរៀល ជាសមីការឌីផេរ៉ង់ស្យែលដែលមានចម្លើយជាអនុគមន៍ $S(t)$ ជាចំនួនទឹកប្រាក់ដែលមានក្នុងធនាគារ នៅខណៈពេល $t$ ¦ We get $\frac{dS}{dt}-0.1S=156$ (ten-thousand riels), a differential equation whose solution is the function $S(t)$, the money in the bank at the time $t$
l $\frac{dS}{dt}-0.1S=156$ $(1)$
l សមីការ $\frac{dS}{dt}-0.1S=0$ មានចម្លើយ $S(t)=Ae^{0.1t}$ ¦ The equation $\frac{dS}{dt}-0.1S=0$ has the solution $S(t)=Ae^{0.1t}$
p ធ្វើបម្រែបម្រួលចំនួនថេរ $A$ គេបាន៖ ¦ Vary the constant $A$:
// book: A(x) and A'(x) in these four lines, although the variable is t
L S'(t)=A'(t)e^{0.1t}+0.1A(t)e^{0.1t}
p $(1)$៖ ¦ $(1)$:
L \small A'(t)e^{0.1t}+0.1A(t)e^{0.1t}-0.1A(t)e^{0.1t}=156 ; A'(t)=e^{-0.1t}\cdot156 ; A(t)=156\int e^{-0.1t}dt ; =-1560e^{-0.1t}+c
// book: equation (i)
l ចម្លើយទូទៅនៃសមីការ $(1)$ គឺ៖ $S(t)=-1560+ce^{0.1t}$ ¦ The general solution of the equation $(1)$ is: $S(t)=-1560+ce^{0.1t}$
// book: S(O) and O = -1560 + c with the letter O
p ដោយនៅឆ្នាំដំបូងប្រាក់ដើមរបស់លោកសារីគ្មាន នោះ $S(0)=0$ ¦ In the first year Sary has no money saved, so $S(0)=0$
L S(0)=-1560+ce^{0.1(0)}
l $0=-1560+c$ នាំឱ្យ $c=1560$ ¦ $0=-1560+c$ gives $c=1560$
l ដូចនេះ $S(t)=1560e^{0.1t}-1560$។ ¦ So $S(t)=1560e^{0.1t}-1560$.
p $30$ ឆ្នាំក្រោយលោកសារីមានប្រាក់ចំនួន ¦ After $30$ years Sary has
l $S(30)=1560e^{0.1(30)}-1560$ , $=29773.4376$ ម៉ឺនរៀល។ ¦ $S(30)=1560e^{0.1(30)}-1560$ , $=29773.4376$ ten-thousand riels.
do - បើ $y$ ជាអនុគមន៍តម្លៃទំនិញមួយដែលប្រែប្រួលតាមពេលវេលា។ $y'$ ជាអត្រាបម្រែបម្រួលនៃអនុគមន៍ $y$ ក្នុងខណៈពេល $t$។ គេដឹងថាអនុគមន៍តម្រូវការមុខទំនិញនេះគឺ $D=3000-7y-65y'$ និងអនុគមន៍ផ្គត់ផ្គង់មុខទំនិញនេះគឺ $S=1600+3y+60y'$។ ¦ Let $y$ be the price of a product, a function that changes with time, and $y'$ the rate of change of the function $y$ at the time $t$. The demand function for this product is $D=3000-7y-65y'$ and the supply function for this product is $S=1600+3y+60y'$.
- គណនាអនុគមន៍តម្លៃទំនិញ កាលណាអនុគមន៍តម្រូវការស្មើនឹងអនុគមន៍ផ្គត់ផ្គង់។ ¦ Find the price function when the demand function equals the supply function.
- រកអនុគមន៍តម្លៃទំនិញ បើនៅពេល $t=0$ ទំនិញមានតម្លៃ $y=100$។ ¦ Find the price function if at the time $t=0$ the price of the product is $y=100$.
// book: y' + ay = o (letter) in the third line, and y_e instead of y_c in the fourth
sum សមីការឌីផេរ៉ង់ស្យែលលំដាប់ទី $1$ មានរាងទូទៅ៖ ¦ Differential equations of order $1$ have the general forms: || • $\frac{dy}{dx}=f(x)$ មានចម្លើយទូទៅ $y=\int f(x)dx+c$ ¦ • $\frac{dy}{dx}=f(x)$ has the general solution $y=\int f(x)dx+c$ || • $g(y)\frac{dy}{dx}=f(x)$ មានចម្លើយទូទៅ $G(y)=F(x)+c$ ដែល $G(y)=\int g(y)dy$ ¦ • $g(y)\frac{dy}{dx}=f(x)$ has the general solution $G(y)=F(x)+c$, where $G(y)=\int g(y)dy$ || • $y'+ay=0$ ឬ $\frac{dy}{dx}+ay=0$ មានចម្លើយទូទៅ $y=Ae^{-ax}$ ($A$ ជាចំនួនថេរ) ¦ • $y'+ay=0$ or $\frac{dy}{dx}+ay=0$ has the general solution $y=Ae^{-ax}$ ($A$ is a constant) || • $y'+ay=p(x)$ , $p(x)\ne0$ មានចម្លើយទូទៅ $y=y_c+y_p$ ដែល $y_c$ ជាចម្លើយនៃសមីការ $y'+ay=0$ និង $y_p$ ជាចម្លើយពិសេសមួយនៃសមីការ $y'+ay=p(x)$។ ¦ • $y'+ay=p(x)$ , $p(x)\ne0$ has the general solution $y=y_c+y_p$, where $y_c$ is the solution of the equation $y'+ay=0$ and $y_p$ is one particular solution of the equation $y'+ay=p(x)$.
q
* ដោះស្រាយសមីការឌីផេរ៉ង់ស្យែល៖ ¦ Solve the differential equations:
- $y'=2x^2-x+1$
- $y'=e^{-2x}$
- $y'=\frac{2x}{x^2+1}$
- $y'=\frac{x}{x^2-1}$ កំណត់លើ $(-1,\ 1)$ ¦ $y'=\frac{x}{x^2-1}$ defined on $(-1,\ 1)$
- $xy'=1$ កំណត់លើ $(0,\ +\infty)$។ ¦ $xy'=1$ defined on $(0,\ +\infty)$.
* ដោះស្រាយសមីការឌីផេរ៉ង់ស្យែលតាមលក្ខខណ្ឌដែលឱ្យ៖ ¦ Solve the differential equations with the given conditions:
// book (newest printing): y(pi/2) = 0, which is impossible; the older printing has e
- $\frac{y'}{y}=\cos x$ , $y\left(\frac{\pi}{2}\right)=e$
- $y'=e^{2x}$ , $y(0)=5$
- $(3x^2-2)y'=6x$ , $y(1)=4$
- $\frac{y'}{\tan x}=1$ , $y(0)=0$
* ដោះស្រាយសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$៖ ¦ Solve the linear differential equations of order $1$:
- $\frac{dy}{dx}+2y=0$
- $3\frac{dy}{dx}+y=0$
- $2y'-3y=0$
- $y'+y\sqrt{2}=0$
* ដោះស្រាយសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$ តាមលក្ខខណ្ឌដែលឱ្យ៖ ¦ Solve the linear differential equations of order $1$ with the given conditions:
- $-y'+2y=0$ , $y(3)=-2$
- $2y'+y=0$ , $y(\ln4)=\frac{1}{5}$
- $7y'+4y=0$ , $y(7)=e^5$
- $2y'-5y=0$ , $y(1)=-3$
* ចូរបង្ហាញថាអនុគមន៍នីមួយៗខាងក្រោមនេះជាចម្លើយនៃសមីការឌីផេរ៉ង់ស្យែលនៅខាងស្តាំ៖ ¦ Show that each function below is a solution of the differential equation on its right:
- $y=x+e^x$ , $y'-y=1-x$
- $y=e^{3x}-x-1$ , $y'-3y=3x+2$
- $y=\sin x+\cos x$ , $y'+y=2\cos x$
- $y=x+\ln x$ , $xy'-y=1-\ln x$
* គេមានសមីការឌីផេរ៉ង់ស្យែល $(E)$៖ $y'+2y=x^2$។ ¦ We have the differential equation $(E)$: $y'+2y=x^2$.
- កំណត់ពហុធា $g$ មានដឺក្រេទី $2$ ដែលជាចម្លើយពិសេសនៃ $(E)$។ ¦ Find the polynomial $g$ of degree $2$ that is a particular solution of $(E)$.
- តាង $h$ ជាអនុគមន៍ដែល $h(x)=f(x)-g(x)$។ បើ $h$ ជាចម្លើយនៃសមីការឌីផេរ៉ង់ស្យែល $y'+2y=0$ នោះបង្ហាញថា $f$ ជាចម្លើយទូទៅនៃសមីការ $(E)$។ ¦ Let $h$ be the function with $h(x)=f(x)-g(x)$. If $h$ is a solution of the differential equation $y'+2y=0$, show that $f$ is the general solution of the equation $(E)$.
- ដោះស្រាយសមីការ $y'+2y=0$ រួចទាញរកអនុគមន៍ $f$ ដែលជាចម្លើយទូទៅនៃ $(E)$។ ¦ Solve the equation $y'+2y=0$, then find the function $f$ that is the general solution of $(E)$.
// book (newest printing): 1 + e^(2x), against its own part 3; the older printing has e^(-2x)
* គេមានសមីការឌីផេរ៉ង់ស្យែល $(E)$៖ $y'-2y=\frac{-2}{1+e^{-2x}}$ ¦ We have the differential equation $(E)$: $y'-2y=\frac{-2}{1+e^{-2x}}$
- ដោះស្រាយសមីការឌីផេរ៉ង់ស្យែល $y'-2y=0$ ដែលផ្ទៀងផ្ទាត់ $y(0)=1$។ ¦ Solve the differential equation $y'-2y=0$ with $y(0)=1$.
- តាង $f$ ជាអនុគមន៍មានដេរីវេលើ $\mathbb{R}$ ដែល $f(x)=e^{2x}g(x)$។ គណនា $f'(x)$ ជាអនុគមន៍នៃ $g(x)$ និង $g'(x)$។ ¦ Let $f$ be a function with a derivative on $\mathbb{R}$ such that $f(x)=e^{2x}g(x)$. Find $f'(x)$ in terms of $g(x)$ and $g'(x)$.
- បង្ហាញថាបើ $f$ ជាចម្លើយនៃ $(E)$ លុះត្រាតែ $g'(x)=\frac{-2e^{-2x}}{1+e^{-2x}}$។ ¦ Show that $f$ is a solution of $(E)$ if and only if $g'(x)=\frac{-2e^{-2x}}{1+e^{-2x}}$.
- ទាញរកកន្សោម $g(x)$ រួច $f(x)$ ដែល $f$ ជាចម្លើយនៃ $(E)$។ ¦ Then find $g(x)$ and $f(x)$ such that $f$ is a solution of $(E)$.
* ដោះស្រាយសមីការឌីផេរ៉ង់ស្យែល៖ ¦ Solve the differential equations:
- $\frac{dy}{dx}-y=e^{3x}$
- $\frac{dy}{dx}+y=\frac{1}{1+e^{2x}}$
- $y'+y=1$
- $y'+y=\sin x$
* ដោះស្រាយសមីការឌីផេរ៉ង់ស្យែលតាមលក្ខខណ្ឌដើម៖ ¦ Solve the differential equations with the initial conditions:
- $y'-y=1$ , $y(0)=1$
- $y'+2y=1$ , $y(0)=0$
* ដោះស្រាយសមីការឌីផេរ៉ង់ស្យែល៖ ¦ Solve the differential equations:
- $\frac{dy}{dx}=\sin5x$
- $dx+e^{3x}dy=0$
- $e^x\frac{dy}{dx}=2x$
- $(x+1)\frac{dy}{dx}=x+6$
- $\frac{dy}{dx}-y^2=-9$ , $y(0)=3$
// book (newest printing): the solution flows into 'another tank'
* គេដាក់ទឹក $100$ លីត្រក្នុងធុងមួយនិងអំបិល $10\ \text{kg}$ ដែលត្រូវរលាយក្នុងធុងនោះ។ ល្បាយអំបិលគឺ $0.03\ \text{kg}$ នៃអំបិលក្នុងទឹកមួយលីត្រត្រូវបង្ហូរចូលក្នុងធុងនេះដោយអត្រា $4$ លីត្រក្នុងមួយនាទី។ ល្បាយចម្រុះនៅក្នុងធុងត្រូវបង្ហូរចេញដោយអត្រា $8$ លីត្រក្នុងមួយនាទី។ ¦ $100$ litres of water are put in a tank with $10\ \text{kg}$ of salt, which dissolves in the tank. A salt solution with $0.03\ \text{kg}$ of salt in one litre of water flows into this tank at the rate of $4$ litres per minute. The mixture in the tank flows out at the rate of $8$ litres per minute.
- រកលក្ខខណ្ឌដើមនៃចំណោទ ដើម្បីគណនាអំបិល $Q(t)$ នៅក្នុងធុង ¦ Find the initial condition of the problem, to find the amount of salt $Q(t)$ in the tank
- គណនាអំបិល $Q(t)$ ក្នុងធុងរហូតធុងដើមបង្ហូតអស់។ ¦ Find the amount of salt $Q(t)$ in the tank until the first tank is empty.
`({f1,f2,f3}));
}

;
/* ---------- Answers to grade 12, chapter 5 lesson 1, book 12a pages 92-111 ---------- */
answers('g12-diff-eq',MA`
do
*
k1 
l $y=Ke^{-{\frac{x}{2}}}$ នាំឱ្យ $y'=-\frac{1}{2}Ke^{-{\frac{x}{2}}}$ ¦ $y=Ke^{-{\frac{x}{2}}}$ gives $y'=-\frac{1}{2}Ke^{-{\frac{x}{2}}}$
L 2y'+y=-Ke^{-{\frac{x}{2}}}+Ke^{-{\frac{x}{2}}} ; =0
l ដូចនេះ $y=Ke^{-{\frac{x}{2}}}$ ជាចម្លើយនៃ $2y'+y=0$។ ¦ So $y=Ke^{-{\frac{x}{2}}}$ is a solution of $2y'+y=0$.
k2 
l $y=5\tan5x$ នាំឱ្យ $y'=5\times5(1+\tan^25x)$ ¦ $y=5\tan5x$ gives $y'=5\times5(1+\tan^25x)$
L y'-y^2=25+25\tan^25x-25\tan^25x ; =25
l ដូចនេះ $y=5\tan5x$ ជាចម្លើយនៃ $y'-y^2=25$។ ¦ So $y=5\tan5x$ is a solution of $y'-y^2=25$.
*
k1 
L dy=(6x^2+4x+5)dx ; y=\int(6x^2+4x+5)dx ; y=2x^3+2x^2+5x+c
k2 
L dy=xe^{x^2}dx ; y=\int xe^{x^2}dx=\frac{1}{2}\int e^{x^2}d(x^2) ; y=\frac{1}{2}e^{x^2}+c
*
k1 $\frac{1}{3+y}\frac{dy}{dx}=1$៖ អាចញែកអថេរបាន ¦ $\frac{1}{3+y}\frac{dy}{dx}=1$: the variables can be separated
k2 $\frac{dy}{dx}=\sin(x+y)$៖ មិនអាចញែកអថេរបាន ¦ $\frac{dy}{dx}=\sin(x+y)$: the variables cannot be separated
k3 $\frac{1}{y^2-4}\frac{dy}{dx}=1$៖ អាចញែកអថេរបាន ¦ $\frac{1}{y^2-4}\frac{dy}{dx}=1$: the variables can be separated
k4 $\frac{dy}{dx}=\frac{y+1}{xy}+y$៖ មិនអាចញែកអថេរបាន ¦ $\frac{dy}{dx}=\frac{y+1}{xy}+y$: the variables cannot be separated
p • ដោះស្រាយ $y'=3+y$ តាម $y(0)=-2$ ¦ • Solve $y'=3+y$ with $y(0)=-2$
L \int\frac{dy}{y+3}=\int dx ; \ln|y+3|=x+c ; y=Ae^x-3
l $y(0)=-2$៖ $A-3=-2$ នាំឱ្យ $A=1$ ¦ $y(0)=-2$: $A-3=-2$ gives $A=1$
l ដូចនេះ $y=e^x-3$ ¦ So $y=e^x-3$
p • ដោះស្រាយ $y'=y^2-4$ តាម $y(0)=-2$ ¦ • Solve $y'=y^2-4$ with $y(0)=-2$
p បើ $y^2-4\ne0$៖ ¦ If $y^2-4\ne0$:
L \int\frac{dy}{y^2-4}=\int dx ; \frac{1}{4}\int\left(\frac{1}{y-2}-\frac{1}{y+2}\right)dy=\int dx ; \frac{1}{4}\ln\left|\frac{y-2}{y+2}\right|=x+c
p ត្រង់ $y=-2$ គេមាន $y^2-4=0$ ដូច្នេះមិនអាចចែកនឹង $y^2-4$ បានទេ។ តែអនុគមន៍ថេរ $y=-2$ មាន $y'=0$ និង $y^2-4=0$ វាផ្ទៀងផ្ទាត់សមីការ និងលក្ខខណ្ឌ $y(0)=-2$។ ¦ At $y=-2$ we have $y^2-4=0$, so we cannot divide by $y^2-4$. But the constant function $y=-2$ has $y'=0$ and $y^2-4=0$: it satisfies the equation and the condition $y(0)=-2$.
l ដូចនេះ $y=-2$ ¦ So $y=-2$
*
L x\frac{dy}{dx}=y(1+2x^2) ; \frac{dy}{y}=\left(\frac{1}{x}+2x\right)dx ; \ln|y|=\ln|x|+x^2+c ; y=Axe^{x^2}
l $x=1,\ y=e$៖ $e=Ae$ នាំឱ្យ $A=1$ ¦ $x=1,\ y=e$: $e=Ae$ gives $A=1$
l ដូចនេះ $y=xe^{x^2}$ ¦ So $y=xe^{x^2}$
*
L y'=2y ; \frac{dy}{y}=2dx ; y=Ae^{2x}
l $y(3)=-2$៖ $Ae^6=-2$ នាំឱ្យ $A=-2e^{-6}$ ¦ $y(3)=-2$: $Ae^6=-2$ gives $A=-2e^{-6}$
l ដូចនេះ $y=-2e^{2x-6}$ ¦ So $y=-2e^{2x-6}$
*
L y'+2y=0 ; y=Ae^{-2x}
l កាត់តាម $(-4,\ 2)$៖ $2=Ae^8$ នាំឱ្យ $A=2e^{-8}$ ¦ Through $(-4,\ 2)$: $2=Ae^8$ gives $A=2e^{-8}$
l ដូចនេះ $y=2e^{-2x-8}$ ¦ So $y=2e^{-2x-8}$
*
p ប្រើរូបមន្ត $y=ce^{-ax}+e^{-ax}\int e^{ax}p(x)dx$ ¦ Use the formula $y=ce^{-ax}+e^{-ax}\int e^{ax}p(x)dx$
k1 $a=1$ , $p(x)=2e^x$ ¦ $a=1$ , $p(x)=2e^x$
L \int e^x\cdot2e^xdx=\int2e^{2x}dx=e^{2x} ; y=ce^{-x}+e^{-x}\cdot e^{2x} ; y=ce^{-x}+e^x
k2 $y_c=Ae^{-2x}$ រក $y_p=ax^2+bx+c$ ¦ $y_c=Ae^{-2x}$; look for $y_p=ax^2+bx+c$
L y_p'+2y_p=x^2 ; 2ax^2+(2a+2b)x+b+2c=x^2
l $\begin{cases}2a=1\\2a+2b=0\\b+2c=0\end{cases}$ នាំឱ្យ $\begin{cases}a=\frac{1}{2}\\[.6em]b=-\frac{1}{2}\\[.6em]c=\frac{1}{4}\end{cases}$ ¦ $\begin{cases}2a=1\\2a+2b=0\\b+2c=0\end{cases}$ gives $\begin{cases}a=\frac{1}{2}\\[.6em]b=-\frac{1}{2}\\[.6em]c=\frac{1}{4}\end{cases}$
L y=Ae^{-2x}+\frac{x^2}{2}-\frac{x}{2}+\frac{1}{4}
l $y(0)=2$៖ $A+\frac{1}{4}=2$ នាំឱ្យ $A=\frac{7}{4}$ ¦ $y(0)=2$: $A+\frac{1}{4}=2$ gives $A=\frac{7}{4}$
l ដូចនេះ $y=\frac{7}{4}e^{-2x}+\frac{x^2}{2}-\frac{x}{2}+\frac{1}{4}$ ¦ So $y=\frac{7}{4}e^{-2x}+\frac{x^2}{2}-\frac{x}{2}+\frac{1}{4}$
k3 $a=1$ , $p(x)=\cos x+\sin x$ ¦ $a=1$ , $p(x)=\cos x+\sin x$
l ដោយ $(e^x\sin x)'=e^x(\sin x+\cos x)$ ¦ Since $(e^x\sin x)'=e^x(\sin x+\cos x)$,
L \int e^x(\cos x+\sin x)dx=e^x\sin x ; y=ce^{-x}+\sin x
*
k1 $Q(t)=Q_0e^{-kt}$ ហើយនៅ $t=5600$ នៅសល់ពាក់កណ្តាល ¦ $Q(t)=Q_0e^{-kt}$ and at $t=5600$ half is left
L \frac{Q_0}{2}=Q_0e^{-5600k} ; -5600k=\ln\frac{1}{2}=-\ln2 ; k=\frac{\ln2}{5600}\approx0.000124
k2 $\frac{dQ}{Q}=-k\,dt$ នាំឱ្យ $Q=Ae^{-kt}$ ហើយ $Q(0)=Q_0$ នាំឱ្យ $A=Q_0$ ¦ $\frac{dQ}{Q}=-k\,dt$ gives $Q=Ae^{-kt}$, and $Q(0)=Q_0$ gives $A=Q_0$
L Q(t)=Q_0e^{-kt} ; =Q_0e^{-{\frac{\ln2}{5600}}t}\approx Q_0e^{-0.000124t}
k3 នៅសល់ $15\%$៖ ¦ $15\%$ is left:
L 0.15Q_0=Q_0e^{-kt} ; -kt=\ln0.15 ; t=-\frac{5600\ln0.15}{\ln2}\approx15327
l ដូចនេះ ធ្យូងកូកមានអាយុប្រហែល $15327$ ឆ្នាំ។ ¦ So the charcoal is about $15327$ years old.
*
p $\frac{dT}{dt}=-k(T-28)$ នាំឱ្យ $T(t)=Ae^{-kt}+28$ ¦ $\frac{dT}{dt}=-k(T-28)$ gives $T(t)=Ae^{-kt}+28$
l $T(0)=80$៖ $A=52$ នោះ $T(t)=52e^{-kt}+28$ ¦ $T(0)=80$: $A=52$, so $T(t)=52e^{-kt}+28$
p $T(15)=48$៖ ¦ $T(15)=48$:
L 52e^{-15k}=20 ; e^{-15k}=\frac{5}{13} ; k=\frac{1}{15}\ln\frac{13}{5}\approx0.0637
p $T(t)=40$៖ ¦ $T(t)=40$:
L 52e^{-kt}=12 ; e^{-kt}=\frac{3}{13} ; t=\frac{1}{k}\ln\frac{13}{3}=\frac{15\ln\frac{13}{3}}{\ln\frac{13}{5}}\approx23
l $23-15=8$
l ដូចនេះ លោកគ្រូត្រូវរង់ចាំប្រហែល $8$ នាទីទៀត។ ¦ So the teacher must wait about $8$ more minutes.
*
p តាង $N(t)$ ជាចំនួនបាក់តេរីនៅម៉ោង $t$ ¦ Let $N(t)$ be the number of bacteria at the hour $t$
L \frac{dN}{dt}=kN ; N(t)=N_0e^{kt}
p កើនទ្វេដងក្នុង $12$ ម៉ោង៖ ¦ It doubles in $12$ hours:
L 2N_0=N_0e^{12k} ; k=\frac{\ln2}{12}
p កើនឡើង $5$ ដង៖ ¦ It becomes $5$ times as large:
L 5N_0=N_0e^{kt} ; t=\frac{\ln5}{k}=\frac{12\ln5}{\ln2}\approx27.86
l ដូចនេះ រយៈពេលប្រហែល $27.86$ ម៉ោង គឺប្រហែល $27$ ម៉ោង $52$ នាទី។ ¦ So the time is about $27.86$ hours, that is about $27$ hours $52$ minutes.
*
k1 $D=S$៖ ¦ $D=S$:
L 3000-7y-65y'=1600+3y+60y' ; 125y'+10y=1400 ; y'+0.08y=11.2
l $y'+0.08y=0$ មានចម្លើយ $y_c=Ae^{-0.08t}$ ¦ $y'+0.08y=0$ has the solution $y_c=Ae^{-0.08t}$
l ចម្លើយពិសេសថេរ៖ $y_p=\frac{11.2}{0.08}=140$ ¦ A constant particular solution: $y_p=\frac{11.2}{0.08}=140$
l ដូចនេះ $y=Ae^{-0.08t}+140$ ($A$ ជាចំនួនថេរ) ¦ So $y=Ae^{-0.08t}+140$ ($A$ is a constant)
k2 $y(0)=100$៖ $A+140=100$ នាំឱ្យ $A=-40$ ¦ $y(0)=100$: $A+140=100$ gives $A=-40$
l ដូចនេះ $y=140-40e^{-0.08t}$ ¦ So $y=140-40e^{-0.08t}$
q
*
k1 
L y=\int(2x^2-x+1)dx ; y=\frac{2}{3}x^3-\frac{1}{2}x^2+x+c
k2 
L y=\int e^{-2x}dx=-\frac{1}{2}e^{-2x}+c
k3 
L y=\int\frac{d(x^2+1)}{x^2+1}=\ln(x^2+1)+c
k4 
L y=\int\frac{x}{x^2-1}dx=\frac{1}{2}\int\frac{d(x^2-1)}{x^2-1} ; =\frac{1}{2}\ln|x^2-1|+c
l លើ $(-1,\ 1)$ គេមាន $x^2-1\lt0$ ដូចនេះ $y=\frac{1}{2}\ln(1-x^2)+c$ ¦ On $(-1,\ 1)$ we have $x^2-1\lt0$, so $y=\frac{1}{2}\ln(1-x^2)+c$
k5 
l $y'=\frac{1}{x}$ ហើយ $x\gt0$ ដូចនេះ $y=\ln x+c$ ¦ $y'=\frac{1}{x}$ and $x\gt0$, so $y=\ln x+c$
*
k1 
L \int\frac{dy}{y}=\int\cos x\,dx ; \ln|y|=\sin x+c ; y=Ae^{\sin x}
l $y\left(\frac{\pi}{2}\right)=e$៖ $Ae=e$ នាំឱ្យ $A=1$ ¦ $y\left(\frac{\pi}{2}\right)=e$: $Ae=e$ gives $A=1$
l ដូចនេះ $y=e^{\sin x}$ ¦ So $y=e^{\sin x}$
p សៀវភៅបោះពុម្ពថ្មីសរសេរ $y\left(\frac{\pi}{2}\right)=0$ តែ $\frac{y'}{y}$ ត្រូវការ $y\ne0$ ដូច្នេះគេយកលក្ខខណ្ឌ $e$ នៃការបោះពុម្ពមុន។ ¦ The newest printing of the book has $y\left(\frac{\pi}{2}\right)=0$, but $\frac{y'}{y}$ needs $y\ne0$, so we use the condition $e$ of the older printing.
k2 
L y=\int e^{2x}dx=\frac{1}{2}e^{2x}+c
l $y(0)=5$៖ $\frac{1}{2}+c=5$ នាំឱ្យ $c=\frac{9}{2}$ ¦ $y(0)=5$: $\frac{1}{2}+c=5$ gives $c=\frac{9}{2}$
l ដូចនេះ $y=\frac{1}{2}e^{2x}+\frac{9}{2}$ ¦ So $y=\frac{1}{2}e^{2x}+\frac{9}{2}$
k3 
L y'=\frac{6x}{3x^2-2} ; y=\int\frac{d(3x^2-2)}{3x^2-2}=\ln|3x^2-2|+c
l $y(1)=4$៖ $\ln1+c=4$ នាំឱ្យ $c=4$ ¦ $y(1)=4$: $\ln1+c=4$ gives $c=4$
l ដូចនេះ $y=\ln|3x^2-2|+4$ ¦ So $y=\ln|3x^2-2|+4$
k4 
L y'=\tan x=\frac{\sin x}{\cos x} ; y=-\int\frac{d(\cos x)}{\cos x}=-\ln|\cos x|+c
l $y(0)=0$៖ $-\ln1+c=0$ នាំឱ្យ $c=0$ ¦ $y(0)=0$: $-\ln1+c=0$ gives $c=0$
l ដូចនេះ $y=-\ln|\cos x|$ ¦ So $y=-\ln|\cos x|$
*
p សមីការ $y'+ay=0$ មានចម្លើយទូទៅ $y=Ae^{-ax}$ ($A$ ជាចំនួនថេរ) ¦ The equation $y'+ay=0$ has the general solution $y=Ae^{-ax}$ ($A$ is a constant)
k1 $a=2$៖ $y=Ae^{-2x}$ ¦ $a=2$: $y=Ae^{-2x}$
k2 $y'+\frac{1}{3}y=0$ , $a=\frac{1}{3}$៖ $y=Ae^{-{\frac{x}{3}}}$ ¦ $y'+\frac{1}{3}y=0$ , $a=\frac{1}{3}$: $y=Ae^{-{\frac{x}{3}}}$
k3 $y'-\frac{3}{2}y=0$ , $a=-\frac{3}{2}$៖ $y=Ae^{\frac{3x}{2}}$ ¦ $y'-\frac{3}{2}y=0$ , $a=-\frac{3}{2}$: $y=Ae^{\frac{3x}{2}}$
k4 $a=\sqrt{2}$៖ $y=Ae^{-x\sqrt{2}}$ ¦ $a=\sqrt{2}$: $y=Ae^{-x\sqrt{2}}$
*
k1 $y'-2y=0$៖ $y=Ae^{2x}$ ¦ $y'-2y=0$: $y=Ae^{2x}$
l $y(3)=-2$៖ $Ae^6=-2$ នាំឱ្យ $A=-2e^{-6}$ ¦ $y(3)=-2$: $Ae^6=-2$ gives $A=-2e^{-6}$
l ដូចនេះ $y=-2e^{2x-6}$ ¦ So $y=-2e^{2x-6}$
k2 $y'+\frac{1}{2}y=0$៖ $y=Ae^{-{\frac{x}{2}}}$ ¦ $y'+\frac{1}{2}y=0$: $y=Ae^{-{\frac{x}{2}}}$
L y(\ln4)=Ae^{-{\frac{\ln4}{2}}}=Ae^{-\ln2}=\frac{A}{2}
l $\frac{A}{2}=\frac{1}{5}$ នាំឱ្យ $A=\frac{2}{5}$ ¦ $\frac{A}{2}=\frac{1}{5}$ gives $A=\frac{2}{5}$
l ដូចនេះ $y=\frac{2}{5}e^{-{\frac{x}{2}}}$ ¦ So $y=\frac{2}{5}e^{-{\frac{x}{2}}}$
k3 $y'+\frac{4}{7}y=0$៖ $y=Ae^{-{\frac{4x}{7}}}$ ¦ $y'+\frac{4}{7}y=0$: $y=Ae^{-{\frac{4x}{7}}}$
l $y(7)=e^5$៖ $Ae^{-4}=e^5$ នាំឱ្យ $A=e^9$ ¦ $y(7)=e^5$: $Ae^{-4}=e^5$ gives $A=e^9$
l ដូចនេះ $y=e^{9-{\frac{4x}{7}}}$ ¦ So $y=e^{9-{\frac{4x}{7}}}$
k4 $y'-\frac{5}{2}y=0$៖ $y=Ae^{\frac{5x}{2}}$ ¦ $y'-\frac{5}{2}y=0$: $y=Ae^{\frac{5x}{2}}$
l $y(1)=-3$៖ $Ae^{\frac{5}{2}}=-3$ នាំឱ្យ $A=-3e^{-{\frac{5}{2}}}$ ¦ $y(1)=-3$: $Ae^{\frac{5}{2}}=-3$ gives $A=-3e^{-{\frac{5}{2}}}$
l ដូចនេះ $y=-3e^{\frac{5}{2}(x-1)}$ ¦ So $y=-3e^{\frac{5}{2}(x-1)}$
*
k1 
L y'=1+e^x ; y'-y=1+e^x-x-e^x=1-x
k2 
L y'=3e^{3x}-1 ; y'-3y=3e^{3x}-1-3e^{3x}+3x+3 ; =3x+2
k3 
L y'=\cos x-\sin x ; y'+y=\cos x-\sin x+\sin x+\cos x ; =2\cos x
k4 
L y'=1+\frac{1}{x} ; xy'-y=x+1-x-\ln x ; =1-\ln x
p ដូចនេះ អនុគមន៍នីមួយៗជាចម្លើយនៃសមីការនៅខាងស្តាំរបស់វា។ ¦ So each function is a solution of the equation on its right.
*
k1 $g(x)=ax^2+bx+c$ , $g'(x)=2ax+b$ ¦ $g(x)=ax^2+bx+c$ , $g'(x)=2ax+b$
L g'(x)+2g(x)=x^2 ; 2ax^2+(2a+2b)x+b+2c=x^2
l $\begin{cases}2a=1\\2a+2b=0\\b+2c=0\end{cases}$ នាំឱ្យ $\begin{cases}a=\frac{1}{2}\\[.6em]b=-\frac{1}{2}\\[.6em]c=\frac{1}{4}\end{cases}$ ¦ $\begin{cases}2a=1\\2a+2b=0\\b+2c=0\end{cases}$ gives $\begin{cases}a=\frac{1}{2}\\[.6em]b=-\frac{1}{2}\\[.6em]c=\frac{1}{4}\end{cases}$
l ដូចនេះ $g(x)=\frac{1}{2}x^2-\frac{1}{2}x+\frac{1}{4}$ ¦ So $g(x)=\frac{1}{2}x^2-\frac{1}{2}x+\frac{1}{4}$
k2 $h=f-g$ ជាចម្លើយនៃ $y'+2y=0$៖ ¦ $h=f-g$ is a solution of $y'+2y=0$:
L h'+2h=0 ; (f'-g')+2(f-g)=0 ; f'+2f=g'+2g
l ដោយ $g'+2g=x^2$ នោះ $f'+2f=x^2$ ¦ Since $g'+2g=x^2$, we get $f'+2f=x^2$
l ច្រាសមកវិញ បើ $f$ ជាចម្លើយនៃ $(E)$ នោះ $(f-g)'+2(f-g)=0$ គឺ $h=f-g$ ជាចម្លើយនៃ $y'+2y=0$ ¦ The other way round, if $f$ is a solution of $(E)$, then $(f-g)'+2(f-g)=0$, so $h=f-g$ is a solution of $y'+2y=0$
l ដូចនេះ $f=h+g$ ជាចម្លើយទូទៅនៃ $(E)$។ ¦ So $f=h+g$ is the general solution of $(E)$.
k3 $y'+2y=0$ នាំឱ្យ $h(x)=Ae^{-2x}$ ¦ $y'+2y=0$ gives $h(x)=Ae^{-2x}$
l ដូចនេះ $f(x)=Ae^{-2x}+\frac{1}{2}x^2-\frac{1}{2}x+\frac{1}{4}$ ¦ So $f(x)=Ae^{-2x}+\frac{1}{2}x^2-\frac{1}{2}x+\frac{1}{4}$
*
k1 $y=Ae^{2x}$ ហើយ $y(0)=1$ នាំឱ្យ $A=1$ ¦ $y=Ae^{2x}$, and $y(0)=1$ gives $A=1$
l ដូចនេះ $y=e^{2x}$ ¦ So $y=e^{2x}$
k2 
L f'(x)=2e^{2x}g(x)+e^{2x}g'(x)
k3 $f$ ជាចម្លើយនៃ $(E)$ លុះត្រាតែ ¦ $f$ is a solution of $(E)$ if and only if
L f'(x)-2f(x)=\frac{-2}{1+e^{-2x}} ; e^{2x}g'(x)=\frac{-2}{1+e^{-2x}} ; g'(x)=\frac{-2e^{-2x}}{1+e^{-2x}}
l (ព្រោះ $f'(x)-2f(x)=e^{2x}g'(x)$ និង $e^{2x}\ne0$) ¦ (because $f'(x)-2f(x)=e^{2x}g'(x)$ and $e^{2x}\ne0$)
k4 ដោយ $(1+e^{-2x})'=-2e^{-2x}$ ¦ Since $(1+e^{-2x})'=-2e^{-2x}$,
L g(x)=\int\frac{d(1+e^{-2x})}{1+e^{-2x}} ; g(x)=\ln(1+e^{-2x})+c ; f(x)=e^{2x}[\ln(1+e^{-2x})+c]
*
p ប្រើរូបមន្ត $y=ce^{-ax}+e^{-ax}\int e^{ax}p(x)dx$ ¦ Use the formula $y=ce^{-ax}+e^{-ax}\int e^{ax}p(x)dx$
k1 $a=-1$ , $p(x)=e^{3x}$ ¦ $a=-1$ , $p(x)=e^{3x}$
L \int e^{-x}e^{3x}dx=\int e^{2x}dx=\frac{1}{2}e^{2x} ; y=ce^x+\frac{1}{2}e^{3x}
k2 $a=1$ , $p(x)=\frac{1}{1+e^{2x}}$ ¦ $a=1$ , $p(x)=\frac{1}{1+e^{2x}}$
L \int\frac{e^x}{1+e^{2x}}dx=\int\frac{d(e^x)}{1+(e^x)^2} ; =\arctan(e^x) ; y=ce^{-x}+e^{-x}\arctan(e^x)
k3 $a=1$ , $p(x)=1$ ¦ $a=1$ , $p(x)=1$
L \int e^xdx=e^x ; y=ce^{-x}+1
k4 $a=1$ , $p(x)=\sin x$ ¦ $a=1$ , $p(x)=\sin x$
p តាង $I=\int e^x\sin x\,dx$។ អាំងតេក្រាលដោយផ្នែកពីរដង៖ ¦ Let $I=\int e^x\sin x\,dx$. Integrate by parts twice:
L I=e^x\sin x-\int e^x\cos x\,dx ; I=e^x\sin x-e^x\cos x-I ; I=\frac{1}{2}e^x(\sin x-\cos x) ; y=ce^{-x}+\frac{1}{2}(\sin x-\cos x)
*
k1 $y_c=Ae^x$ , $y_p=-1$ នោះ $y=Ae^x-1$ ¦ $y_c=Ae^x$ , $y_p=-1$, so $y=Ae^x-1$
l $y(0)=1$៖ $A-1=1$ នាំឱ្យ $A=2$ ¦ $y(0)=1$: $A-1=1$ gives $A=2$
l ដូចនេះ $y=2e^x-1$ ¦ So $y=2e^x-1$
k2 $y_c=Ae^{-2x}$ , $y_p=\frac{1}{2}$ នោះ $y=Ae^{-2x}+\frac{1}{2}$ ¦ $y_c=Ae^{-2x}$ , $y_p=\frac{1}{2}$, so $y=Ae^{-2x}+\frac{1}{2}$
l $y(0)=0$៖ $A+\frac{1}{2}=0$ នាំឱ្យ $A=-\frac{1}{2}$ ¦ $y(0)=0$: $A+\frac{1}{2}=0$ gives $A=-\frac{1}{2}$
l ដូចនេះ $y=\frac{1}{2}-\frac{1}{2}e^{-2x}$ ¦ So $y=\frac{1}{2}-\frac{1}{2}e^{-2x}$
*
k1 
L y=\int\sin5x\,dx=-\frac{1}{5}\cos5x+c
k2 
L dy=-e^{-3x}dx ; y=-\int e^{-3x}dx=\frac{1}{3}e^{-3x}+c
k3 
L \frac{dy}{dx}=2xe^{-x} ; y=\int2xe^{-x}dx ; =-2xe^{-x}+\int2e^{-x}dx ; y=-2xe^{-x}-2e^{-x}+c
k4 
L \frac{dy}{dx}=\frac{x+6}{x+1}=1+\frac{5}{x+1} ; y=x+5\ln|x+1|+c
k5 $\frac{dy}{dx}=y^2-9$ ¦ $\frac{dy}{dx}=y^2-9$
p បើ $y^2-9\ne0$៖ ¦ If $y^2-9\ne0$:
L \int\frac{dy}{y^2-9}=\int dx ; \frac{1}{6}\ln\left|\frac{y-3}{y+3}\right|=x+c
p តែត្រង់ $y=3$ គេមាន $y^2-9=0$។ អនុគមន៍ថេរ $y=3$ មាន $y'=0$ វាផ្ទៀងផ្ទាត់សមីការ និងលក្ខខណ្ឌ $y(0)=3$។ ¦ But at $y=3$ we have $y^2-9=0$. The constant function $y=3$ has $y'=0$: it satisfies the equation and the condition $y(0)=3$.
l ដូចនេះ $y=3$ ¦ So $y=3$
*
k1 នៅ $t=0$ ក្នុងធុងមានអំបិល $10\ \text{kg}$ ដូចនេះលក្ខខណ្ឌដើមគឺ $Q(0)=10$ ¦ At $t=0$ there are $10\ \text{kg}$ of salt in the tank, so the initial condition is $Q(0)=10$
k2 ក្នុងមួយនាទី ចូល $4$ លីត្រ និងចេញ $8$ លីត្រ នោះមាឌនៅខណៈ $t$ (នាទី) គឺ ¦ In one minute $4$ litres flow in and $8$ litres flow out, so the volume at the time $t$ (minutes) is
L V(t)=100+4t-8t=100-4t
l ធុងអស់ពេល $100-4t=0$ គឺ $t=25$ ¦ The tank is empty when $100-4t=0$, that is $t=25$
l អំបិលចូលក្នុងមួយនាទី៖ $0.03\times4=0.12\ \text{kg}$ ¦ Salt in per minute: $0.03\times4=0.12\ \text{kg}$
l អំបិលចេញក្នុងមួយនាទី៖ $\frac{Q}{100-4t}\times8=\frac{2Q}{25-t}$ ¦ Salt out per minute: $\frac{Q}{100-4t}\times8=\frac{2Q}{25-t}$
L Q'=0.12-\frac{2Q}{25-t} ; Q'+\frac{2}{25-t}Q=0.12
p • ដោះស្រាយ $Q'+\frac{2}{25-t}Q=0$ ($0\le t\lt25$) ¦ • Solve $Q'+\frac{2}{25-t}Q=0$ ($0\le t\lt25$)
L \frac{dQ}{Q}=-\frac{2}{25-t}dt ; \ln|Q|=2\ln(25-t)+c ; Q=A(25-t)^2
p • ធ្វើបម្រែបម្រួលចំនួនថេរ $A$៖ $Q=A(t)(25-t)^2$ ¦ • Vary the constant $A$: $Q=A(t)(25-t)^2$
L Q'=A'(t)(25-t)^2-2A(t)(25-t) ; A'(t)(25-t)^2=0.12 ; A'(t)=\frac{0.12}{(25-t)^2} ; A(t)=\frac{0.12}{25-t}+c
L Q(t)=0.12(25-t)+c(25-t)^2
l $Q(0)=10$៖ $3+625c=10$ នាំឱ្យ $c=0.0112$ ¦ $Q(0)=10$: $3+625c=10$ gives $c=0.0112$
L Q(t)=0.12(25-t)+0.0112(25-t)^2 ; =10-0.68t+0.0112t^2
p ដូចនេះ $Q(t)=10-0.68t+0.0112t^2$ (គិតជា $\text{kg}$) ចំពោះ $0\le t\le25$។ នៅ $t=25$ នាទី ធុងអស់ ហើយ $Q(25)=0$។ ¦ So $Q(t)=10-0.68t+0.0112t^2$ (in $\text{kg}$) for $0\le t\le25$. At $t=25$ minutes the tank is empty and $Q(25)=0$.
`({}));

;
/* ---------- Grade 12, chapter 5 lesson 2 and the exercises of the chapter, book 12a pages 112-132 ---------- */
{
const f1=cart([-4,4],[-6,6],[],[],P=>{const p=[],f=x=>2*Math.exp(x)-Math.exp(-2*x);for(let i=0;i<=80;i++){const x=-.955+2.065*i/80;p.push([x,f(x)])}P.go(p);P.nm(-3.7,-.6,'x′').nm(-.45,-5.7,'y′')},260,'The curve y = −e^(−2x) + 2e^x'),
// spring from the bar at y = 18 down to y = b
coil=(g,x,b,n)=>{const a=32,e=b-8,r=10;let d=`M${x} 18V${a-4}`;for(let i=0;i<=n*16;i++){const t=i/16*2*Math.PI;d+=`L${rd(x+r*Math.sin(t))} ${rd(a+(e-a)*i/(n*16)-3.5*Math.cos(t))}`}g.r(x-22,10,44,8,0,1.6).p(d+`L${x} ${b}`,1.5)},
mass=(g,x,y,n)=>{g.p(`M${x} ${y}v4a4 4 0 1 1 -4 5`,1.5).l(x,y+12,x,y+34,1.5);for(let i=0;i<n;i++)g.r(x-15,y+34+i*20,30,20,.3,1.6)},
gap=(g,x,a,b)=>g.a(x,(a+b)/2,x,a+2,1.3,0,6).a(x,(a+b)/2,x,b-2,1.3,0,6),
f2=DW('Three springs: at rest with length l; stretched by S with a mass, mg − kS = 0; stretched by S + x',345,272,g=>{coil(g,30,90,9);coil(g,135,130,9);coil(g,236,175,9);g.p('M30 90v4a4 4 0 1 1 -4 5',1.5).l(40,90,340,90,1.2,1).l(146,130,340,130,1.2,1).l(247,175,340,175,1.2,1);mass(g,135,130,1);mass(g,236,175,2);gap(g,60,18,90);gap(g,165,18,90);gap(g,165,90,130);gap(g,264,18,130);gap(g,264,130,175);g.t(70,58,'ℓ').t(175,58,'ℓ').t(177,115,'S').t(288,66,'ℓ + S').t(275,157,'x').t(322,84,'x &lt; 0',14).t(322,124,'x = 0',14).t(322,169,'x &gt; 0',14).t(2,120,['ទីតាំងលំនឹង','at rest'],13,'start').t(135,210,'mg − kS = 0',14)}),
f3=DW('Light y0 falls on the water at x0 = 0; at the depth x the light y is left',345,190,g=>{let d='M92 62';for(let i=0;i<10;i++)d+='q8 7 16 0';g.p('M74 44Q90 44 92 62V160Q92 172 104 172H240Q252 172 252 160V62Q254 44 270 44',2.2).p(d,1.6);for(let y=76;y<168;y+=11)if(Math.abs(y-109)>4)g.l(98,y,248,y,1,1);g.l(92,109,252,109,1.8);g.p('M142 66Q147 66 147 72V80L151 86L147 92V100Q147 106 142 106',1.4).p('M202 66Q197 66 197 72V80L193 86L197 92V100Q197 106 202 106',1.4).a(200,16,178,58,2.6).a(184,72,170,102,2.2).v(158,36,'y_0').r(155,84,14,16,-1,0).v(162,97,'y').v(2,92,'y − y_0 = −dy',12,'start').v(262,66,'x_0 = 0',14,'start').v(262,86,'x − x_0 = dx',14,'start').v(260,114,'x',14,'start')}),
f4=DW('Rain drop under a cloud: F = ma down, KV up, mg down',240,175,g=>{g.p('M34 88Q6 88 8 66Q12 46 40 50Q46 22 76 28Q96 4 126 16Q160 4 176 30Q206 24 212 48Q236 54 226 76Q216 94 192 86Q178 104 152 92Q130 110 108 94Q86 108 66 92Q48 100 34 88Z',2).p('M118 58Q120 36 142 38M60 46Q76 44 82 60Q88 50 100 52',1.6).a(118,100,118,126,1.8).p('M118 134Q112 146 118 148Q124 146 118 134Z',1.5).t(56,122,'F = ma').a(56,132,56,158,1.8).a(176,132,176,106,1.8).a(176,140,176,166,1.8).t(202,124,'KV').t(202,158,'mg')});
chapter('g12-second-order','5.2',_`សមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី២ ¦ Second-order linear differential equations`,['g12-nonhomogeneous','g12-spring-motion'],MD`
goal កំណត់សញ្ញាណសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ ¦ Say what a linear differential equation of order $2$ is || កំណត់សមីការសម្គាល់នៃសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ ¦ Find the characteristic equation of a linear differential equation of order $2$ || ដោះស្រាយសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ អូម៉ូសែននិងមានមេគុណថេរ ¦ Solve homogeneous linear differential equations of order $2$ with constant coefficients || ដោះស្រាយសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ មិនអូម៉ូសែននិងមានមេគុណថេរ ¦ Solve non-homogeneous linear differential equations of order $2$ with constant coefficients || បកស្រាយបាតុភូតធម្មជាតិនិងវិទ្យាសាស្ត្រខ្លះជាសមីការ រួចដោះស្រាយ។ ¦ Describe some phenomena of nature and science with equations, then solve them.
h1 1 សមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ ¦ Linear differential equations of order $2$
ex - គេមានអនុគមន៍ $f_1$ និង $f_2$ ដែលកំណត់លើ $\mathbb{R}$ ដោយ $f_1(x)=e^{-x}$ និង $f_2(x)=e^{3x}$។ ¦ The functions $f_1$ and $f_2$ are defined on $\mathbb{R}$ by $f_1(x)=e^{-x}$ and $f_2(x)=e^{3x}$.
- គណនាដេរីវេទី $1$ និងដេរីវេទី $2$ នៃអនុគមន៍ $f_1$ និង $f_2$។ ¦ Find the derivatives of order $1$ and of order $2$ of the functions $f_1$ and $f_2$.
- ផ្ទៀងផ្ទាត់ថាចំពោះគ្រប់ចំនួនពិត $x$៖ $f_1''(x)-2f_1'(x)-3f_1(x)=0$ និង $f_2''(x)-2f_2'(x)-3f_2(x)=0$។ ¦ Check that for every real number $x$: $f_1''(x)-2f_1'(x)-3f_1(x)=0$ and $f_2''(x)-2f_2'(x)-3f_2(x)=0$.
- បង្ហាញថាអនុគមន៍ $y=c_1f_1(x)+c_2f_2(x)$ ផ្ទៀងផ្ទាត់សមីការ $y''-2y'-3y=0$ ចំពោះគ្រប់ចំនួនថេរ $c_1$ និង $c_2$។ ¦ Show that the function $y=c_1f_1(x)+c_2f_2(x)$ satisfies the equation $y''-2y'-3y=0$ for all constants $c_1$ and $c_2$.
ans
k1 បើ $f_1(x)=e^{-x}$ នោះដេរីវេទី $1$ $f_1'(x)=-e^{-x}$ និងដេរីវេទី $2$ $f_1''(x)=e^{-x}$ ¦ If $f_1(x)=e^{-x}$, the derivative of order $1$ is $f_1'(x)=-e^{-x}$ and the derivative of order $2$ is $f_1''(x)=e^{-x}$
p បើ $f_2(x)=e^{3x}$ នោះ $f_2'(x)=3e^{3x}$ និង $f_2''(x)=9e^{3x}$។ ¦ If $f_2(x)=e^{3x}$, then $f_2'(x)=3e^{3x}$ and $f_2''(x)=9e^{3x}$.
k2 
L f_1''(x)-2f_1'(x)-3f_1(x) ; =e^{-x}+2e^{-x}-3e^{-x}=0
l ដូចនេះ $f_1''(x)-2f_1'(x)-3f_1(x)=0$ ¦ So $f_1''(x)-2f_1'(x)-3f_1(x)=0$
// book: f1''(x) - 2f2'(x) - 3f2(x) in both lines
L f_2''(x)-2f_2'(x)-3f_2(x) ; =9e^{3x}-6e^{3x}-3e^{3x}=0
l ដូចនេះ $f_2''(x)-2f_2'(x)-3f_2(x)=0$។ ¦ So $f_2''(x)-2f_2'(x)-3f_2(x)=0$.
k3 
L y=c_1f_1(x)+c_2f_2(x) ; y'=c_1f_1'(x)+c_2f_2'(x) ; y''=c_1f_1''(x)+c_2f_2''(x)
p $y''-2y'-3y$
L \small=c_1f_1''(x)+c_2f_2''(x)-2[c_1f_1'(x)+c_2f_2'(x)] ; \small\quad-3[c_1f_1(x)+c_2f_2(x)] ; \small=c_1f_1''(x)-2c_1f_1'(x)-3c_1f_1(x) ; \small\quad+c_2f_2''(x)-2c_2f_2'(x)-3c_2f_2(x) ; \small=c_1[f_1''(x)-2f_1'(x)-3f_1(x)] ; \small\quad+c_2[f_2''(x)-2f_2'(x)-3f_2(x)] ; =c_1\times0+c_2\times0
L y''-2y'-3y=0
p ដូចនេះ អនុគមន៍ $y=c_1f_1(x)+c_2f_2(x)$ ផ្ទៀងផ្ទាត់សមីការ $y''-2y'-3y=0$។ ¦ So the function $y=c_1f_1(x)+c_2f_2(x)$ satisfies the equation $y''-2y'-3y=0$.
list សមីការ $f_1''(x)-2f_1'(x)-3f_1(x)=0$ និង $f_2''(x)-2f_2'(x)-3f_2(x)=0$ អាចសរសេរជាសមីការ $y''-2y'-3y=0$ ហៅថាសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ អូម៉ូសែន (អង្គទី $2$ ស្មើ $0$) និងមានមេគុណថេរ ($1,\ -2$ និង $-3$ ជាមេគុណរបស់សមីការ)។ ¦ The equations $f_1''(x)-2f_1'(x)-3f_1(x)=0$ and $f_2''(x)-2f_2'(x)-3f_2(x)=0$ can be written as the equation $y''-2y'-3y=0$. It is called a homogeneous linear differential equation of order $2$ (side $2$ equals $0$) with constant coefficients ($1,\ -2$ and $-3$ are the coefficients of the equation). || ដោយអនុគមន៍ $f_1$ , $f_2$ ដែលមានដេរីវេទី $1$ $f_1'$ , $f_2'$ និងដេរីវេទី $2$ $f_1''$ , $f_2''$ ផ្ទៀងផ្ទាត់សមីការ $y''-2y'-3y=0$ នោះគេថាអនុគមន៍ $f_1$ និង $f_2$ ជា **ចម្លើយគោល** នៃសមីការឌីផេរ៉ង់ស្យែលនេះ។ ¦ The functions $f_1$ , $f_2$ with their derivatives of order $1$, $f_1'$ , $f_2'$, and of order $2$, $f_1''$ , $f_2''$, satisfy the equation $y''-2y'-3y=0$. We say that the functions $f_1$ and $f_2$ are **basic solutions** of this differential equation. || ដោយអនុគមន៍ $y=c_1f_1+c_2f_2$ និងដេរីវេទី $1$ ដេរីវេទី $2$ នៃអនុគមន៍នេះផ្ទៀងផ្ទាត់សមីការ $y''-2y'-3y=0$ ចំពោះគ្រប់ចំនួនថេរ $c_1$ និង $c_2$ នោះគេថាអនុគមន៍ $y=c_1f_1+c_2f_2$ ជា **ចម្លើយទូទៅ** នៃសមីការឌីផេរ៉ង់ស្យែលនេះ។ ¦ The function $y=c_1f_1+c_2f_2$ and its derivatives of order $1$ and order $2$ satisfy the equation $y''-2y'-3y=0$ for all constants $c_1$ and $c_2$. We say that the function $y=c_1f_1+c_2f_2$ is the **general solution** of this differential equation.
boxt និយមន័យ ¦ Definition || សមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ អូម៉ូសែន និងមានមេគុណថេរជាសមីការដែលអាចសរសេរជារាងទូទៅ $ay''+by'+cy=0$ ដែល $a,\ b,\ c$ ជាចំនួនពិតនិង $a\ne0$។ ¦ A homogeneous linear differential equation of order $2$ with constant coefficients is an equation that can be written in the general form $ay''+by'+cy=0$, where $a,\ b,\ c$ are real numbers and $a\ne0$.
p ដោះស្រាយសមីការ $ay''+by'+cy=0$ គឺរកគ្រប់អនុគមន៍ ដែលផ្ទៀងផ្ទាត់សមីការនេះ។ ¦ To solve the equation $ay''+by'+cy=0$ is to find all the functions that satisfy this equation.
p ដើម្បីងាយសិក្សា គេបំប្លែងសមីការ $ay''+by'+cy=0$ ឱ្យទៅជារាង $y''+by'+cy=0$ ដែលមេគុណនៃ $y''$ ស្មើនឹង $1$។ ¦ To make the study easier, we change the equation $ay''+by'+cy=0$ to the form $y''+by'+cy=0$, where the coefficient of $y''$ equals $1$.
h1 2 ដំណោះស្រាយសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ អូម៉ូសែន និងមានមេគុណថេរ ¦ Solving homogeneous linear differential equations of order $2$ with constant coefficients
h2 2.1 ការបង្កើតសមីការសម្គាល់ ¦ Making the characteristic equation
p គេយកវិធីដោះស្រាយសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$ មកធ្វើជាលំនាំគំរូដើម្បីដោះស្រាយសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$។ ¦ We take the way of solving linear differential equations of order $1$ as the model for solving linear differential equations of order $2$.
ex - គេមានសមីការឌីផេរ៉ង់ស្យែលលំដាប់ទី $2$ $y''-5y'+6y=0$ និងសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $1$ $y'-\alpha y=0$។ កំណត់រកចំនួនពិត $\alpha$ និង $\beta$ ដើម្បីឱ្យ $(y'-\alpha y)'-\beta(y'-\alpha y)=y''-5y'+6y$។ ¦ We have the differential equation of order $2$, $y''-5y'+6y=0$, and the linear differential equation of order $1$, $y'-\alpha y=0$. Find the real numbers $\alpha$ and $\beta$ so that $(y'-\alpha y)'-\beta(y'-\alpha y)=y''-5y'+6y$.
ans
L (y'-\alpha y)'-\beta(y'-\alpha y) ; =y''-\alpha y'-\beta y'+\alpha\beta y ; =y''-(\alpha+\beta)y'+\alpha\beta y
p ដោយ $(y'-\alpha y)'-\beta(y'-\alpha y)=y''-5y'+6y$ នោះគេទាញបាន៖ ¦ Since $(y'-\alpha y)'-\beta(y'-\alpha y)=y''-5y'+6y$, we get:
l $\alpha+\beta=5$ និង $\alpha\beta=6$ ¦ $\alpha+\beta=5$ and $\alpha\beta=6$
p ដោយស្គាល់ផលបូកនិងផលគុណ នោះ $\alpha$ និង $\beta$ ជាឫសនៃសមីការ $\lambda^2-5\lambda+6=0$ ¦ We know the sum and the product, so $\alpha$ and $\beta$ are the roots of the equation $\lambda^2-5\lambda+6=0$
p សមីការ $\lambda^2-5\lambda+6=0$ មានឫស $2$ ផ្សេងគ្នាគឺ $\lambda_1=2$ និង $\lambda_2=3$ ¦ The equation $\lambda^2-5\lambda+6=0$ has $2$ different roots, $\lambda_1=2$ and $\lambda_2=3$
p ដូចនេះ $\alpha=2$ និង $\beta=3$ ឬ $\alpha=3$ និង $\beta=2$ ¦ So $\alpha=2$ and $\beta=3$, or $\alpha=3$ and $\beta=2$
p គេបាន $y''-5y'+6y=(y'-2y)'-3(y'-2y)$ ឬ $y''-5y'+6y=(y'-3y)'-2(y'-3y)$ ¦ We get $y''-5y'+6y=(y'-2y)'-3(y'-2y)$ or $y''-5y'+6y=(y'-3y)'-2(y'-3y)$
p បើគេតាង $Z=y'-2y$ (ឬ $Z=y'-3y$) នោះសមីការ $y''-5y'+6y=0$ អាចសរសេរជា $Z'-3Z=0$ (ឬ $Z'-2Z=0$)។ ¦ If we let $Z=y'-2y$ (or $Z=y'-3y$), the equation $y''-5y'+6y=0$ can be written $Z'-3Z=0$ (or $Z'-2Z=0$).
p ធ្វើដូចនេះ គឺគេបានបំប្លែងអង្គទី $1$ នៃសមីការលំដាប់ទី $2$ $y''-5y'+6y=0$ ឱ្យទៅជាសមីការលំដាប់ទី $1$ $Z'-3Z=0$ (ឬ $Z'-2Z=0$)។ ¦ In this way we have changed side $1$ of the equation of order $2$, $y''-5y'+6y=0$, to an equation of order $1$, $Z'-3Z=0$ (or $Z'-2Z=0$).
list សមីការ $\lambda^2-5\lambda+6=0$ ហៅថា សមីការសម្គាល់នៃសមីការឌីផេរ៉ង់ស្យែល $y''-5y'+6y=0$ ¦ The equation $\lambda^2-5\lambda+6=0$ is called the characteristic equation of the differential equation $y''-5y'+6y=0$ || ដើម្បីដោះស្រាយសមីការ $y''-5y'+6y=0$ ដំបូងគេដោះស្រាយសមីការ $Z'-3Z=0$ (ឬ $Z'-2Z=0$) រួចបន្តទៅដោះស្រាយសមីការ $y'-2y=Z$ (ឬ $y'-3y=Z$)។ ¦ To solve the equation $y''-5y'+6y=0$, we first solve the equation $Z'-3Z=0$ (or $Z'-2Z=0$), then we solve the equation $y'-2y=Z$ (or $y'-3y=Z$).
box សមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ $y''+by'+cy=0$ អាចសរសេរជាសមីការ $(y'-\alpha y)'-\beta(y'-\alpha y)=0$ ដែល $\alpha$ និង $\beta$ ជាឫសនៃសមីការសម្គាល់ $\lambda^2+b\lambda+c=0$ ($\lambda\in\mathbb{C}$)។ ¦ The linear differential equation of order $2$, $y''+by'+cy=0$, can be written as the equation $(y'-\alpha y)'-\beta(y'-\alpha y)=0$, where $\alpha$ and $\beta$ are the roots of the characteristic equation $\lambda^2+b\lambda+c=0$ ($\lambda\in\mathbb{C}$). || សមីការសម្គាល់ $\lambda^2+b\lambda+c=0$ នៃសមីការឌីផេរ៉ង់ស្យែល $y''+by'+cy=0$ អាចមានឫស $2$ ជាចំនួនពិតផ្សេងគ្នា ឬមានឫសឌុបជាចំនួនពិត ឬមានឫស $2$ ជាចំនួនកុំផ្លិច។ ¦ The characteristic equation $\lambda^2+b\lambda+c=0$ of the differential equation $y''+by'+cy=0$ can have $2$ different real roots, or a real double root, or $2$ complex roots.
h2 2.2 វិធីដោះស្រាយសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ $y''+by'+cy=0$ ¦ How to solve the linear differential equation of order $2$, $y''+by'+cy=0$
h3 ក ករណីដែលសមីការសម្គាល់មានឫសពីរជាចំនួនពិតផ្សេងគ្នា ¦ When the characteristic equation has two different real roots
ex - គេមានសមីការឌីផេរ៉ង់ស្យែល $y''+2y'-8y=0$ $(E)$។ ¦ We have the differential equation $y''+2y'-8y=0$ $(E)$.
p • សមីការ $(E)$ មានសមីការសម្គាល់ $\lambda^2+2\lambda-8=0$ ¦ • The equation $(E)$ has the characteristic equation $\lambda^2+2\lambda-8=0$
p ដោយ $\Delta'=1-(-8)=9$ នោះសមីការសម្គាល់មានឫស $2$ ជាចំនួនពិតផ្សេងគ្នាគឺ $-4$ និង $2$។ សមីការ $(E)$ អាចសរសេរជា៖ $(y'+4y)'-2(y'+4y)=0$ ¦ $\Delta'=1-(-8)=9$, so the characteristic equation has $2$ different real roots, $-4$ and $2$. The equation $(E)$ can be written: $(y'+4y)'-2(y'+4y)=0$
l តាង $Z=y'+4y$ គេបាន៖ $Z'-2Z=0$ ¦ Let $Z=y'+4y$: $Z'-2Z=0$
l $Z'=2Z$ ឬ $\frac{dZ}{dx}=2Z$ ¦ $Z'=2Z$ or $\frac{dZ}{dx}=2Z$
l តាមវិធីញែកអថេរ គេបាន៖ $\frac{dZ}{Z}=2dx$ ¦ Separate the variables: $\frac{dZ}{Z}=2dx$
L \ln|Z|=2x+c
l $|Z|=e^{2x+c}$ នាំឱ្យ $Z=c_1e^{2x}$ (ដែល $c_1=\pm e^c$) ¦ $|Z|=e^{2x+c}$ gives $Z=c_1e^{2x}$ (where $c_1=\pm e^c$)
l ដោយ $Z=y'+4y$ នោះគេបាន $y'+4y=c_1e^{2x}$ ¦ Since $Z=y'+4y$, we get $y'+4y=c_1e^{2x}$
p • ដោះស្រាយសមីការ $y'+4y=c_1e^{2x}$ ¦ • Solve the equation $y'+4y=c_1e^{2x}$
p គេដោះស្រាយសមីការ $y'+4y=0$ រួចធ្វើបម្រែបម្រួលចំនួនថេរ ¦ We solve the equation $y'+4y=0$, then vary the constant
l $y'+4y=0$ គេបាន $\frac{dy}{dx}=-4y$ ¦ $y'+4y=0$ gives $\frac{dy}{dx}=-4y$
l $\frac{dy}{y}=-4dx$ នាំឱ្យ $\ln|y|=-4x+c$ ¦ $\frac{dy}{y}=-4dx$ gives $\ln|y|=-4x+c$
l $y=c_2e^{-4x}$ (ដែល $c_2=\pm e^c$) ¦ $y=c_2e^{-4x}$ (where $c_2=\pm e^c$)
p ធ្វើបម្រែបម្រួលចំនួនថេរ $c_2$៖ ¦ Vary the constant $c_2$:
p គេមាន $y=c_2(x)e^{-4x}$ នាំឱ្យ $y'=c_2'(x)e^{-4x}-4c_2(x)e^{-4x}$ ¦ We have $y=c_2(x)e^{-4x}$, which gives $y'=c_2'(x)e^{-4x}-4c_2(x)e^{-4x}$
// book: the third term is 4c2 e^(-4x), without (x)
L \small c_2'(x)e^{-4x}-4c_2(x)e^{-4x}+4c_2(x)e^{-4x}=c_1e^{2x} ; c_2'(x)e^{-4x}=c_1e^{2x} ; c_2'(x)=c_1e^{6x} ; c_2(x)=\int c_1e^{6x}dx=\frac{c_1}{6}e^{6x}+A
l $=Be^{6x}+A$ $\left(B=\frac{c_1}{6}\right)$
l ដូចនេះ $y=(Be^{6x}+A)e^{-4x}=Ae^{-4x}+Be^{2x}$ ¦ So $y=(Be^{6x}+A)e^{-4x}=Ae^{-4x}+Be^{2x}$
p គេបានចម្លើយទូទៅនៃសមីការឌីផេរ៉ង់ស្យែល $y''+2y'-8y=0$ គឺ $y=Ae^{-4x}+Be^{2x}$ ដែល $A$ និង $B$ ជាចំនួនថេរណាមួយក៏បាន។ ¦ The general solution of the differential equation $y''+2y'-8y=0$ is $y=Ae^{-4x}+Be^{2x}$, where $A$ and $B$ are any constants.
note
list $y=Ae^{-4x}+Be^{2x}$ ជាចម្លើយទូទៅនៃសមីការ $y''+2y'-8y=0$ $(E)$ ¦ $y=Ae^{-4x}+Be^{2x}$ is the general solution of the equation $y''+2y'-8y=0$ $(E)$ || $y_1=e^{-4x}$ និង $y_2=e^{2x}$ ហៅថាចម្លើយគោលនៃសមីការ $y''+2y'-8y=0$ ព្រោះបើគេជំនួស $y_1$ , $y_1'$ និង $y_1''$ នៅក្នុងសមីការ $(E)$ គេនឹងបានសមភាពពិត ហើយបើគេជំនួស $y_2$ , $y_2'$ និង $y_2''$ ក្នុងសមីការ $(E)$ គេក៏បានសមភាពពិតដែរ។ ¦ $y_1=e^{-4x}$ and $y_2=e^{2x}$ are called basic solutions of the equation $y''+2y'-8y=0$, because if we put $y_1$ , $y_1'$ and $y_1''$ in the equation $(E)$ we get a true equality, and if we put $y_2$ , $y_2'$ and $y_2''$ in the equation $(E)$ we also get a true equality.
box – រកសមីការសម្គាល់ $\lambda^2+b\lambda+c=0$ នៃសមីការឌីផេរ៉ង់ស្យែល $y''+by'+cy=0$ ¦ – Find the characteristic equation $\lambda^2+b\lambda+c=0$ of the differential equation $y''+by'+cy=0$ || – បើសមីការសម្គាល់មានឫស $2$ ជាចំនួនពិតផ្សេងគ្នា $\lambda_1=\alpha$ និង $\lambda_2=\beta$ នោះសមីការ $y''+by'+cy=0$ មានចម្លើយទូទៅ $y=Ae^{\alpha x}+Be^{\beta x}$ ដែល $A$ និង $B$ ជាចំនួនថេរណាមួយក៏បាន ¦ – If the characteristic equation has $2$ different real roots $\lambda_1=\alpha$ and $\lambda_2=\beta$, then the equation $y''+by'+cy=0$ has the general solution $y=Ae^{\alpha x}+Be^{\beta x}$, where $A$ and $B$ are any constants || – $y_1=e^{\alpha x}$ , $y_2=e^{\beta x}$ ជាចម្លើយគោល។ ¦ – $y_1=e^{\alpha x}$ , $y_2=e^{\beta x}$ are basic solutions.
model -
- ដោះស្រាយសមីការឌីផេរ៉ង់ស្យែល $y''+y'-2y=0$ $(E)$។ ¦ Solve the differential equation $y''+y'-2y=0$ $(E)$.
- រកចម្លើយពិសេសមួយនៃសមីការ $(E)$ បើខ្សែកោងតាងអនុគមន៍ចម្លើយកាត់តាមចំណុច ($x=0,\ y=1$) ហើយបន្ទាត់ប៉ះនឹងខ្សែកោងត្រង់ចំណុចនោះមានមេគុណប្រាប់ទិសស្មើនឹង $4$។ សង់ខ្សែកោងនោះ។ ¦ Find a particular solution of the equation $(E)$ if the curve of the solution passes through the point ($x=0,\ y=1$) and the tangent to the curve at that point has the slope $4$. Draw that curve.
ans
k1 សមីការ $(E)$ មានសមីការសម្គាល់ $\lambda^2+\lambda-2=0$ ¦ The equation $(E)$ has the characteristic equation $\lambda^2+\lambda-2=0$
l គេបាន៖ $\lambda_1=-2$ , $\lambda_2=1$ ជាចំនួនពិត $2$ ផ្សេងគ្នា ¦ We get: $\lambda_1=-2$ , $\lambda_2=1$, $2$ different real numbers
p ដូចនេះ ចម្លើយទូទៅនៃសមីការ $(E)$ គឺ $y=Ae^{-2x}+Be^x$ $A$ និង $B$ ជាចំនួនថេរណាមួយក៏បាន។ ¦ So the general solution of the equation $(E)$ is $y=Ae^{-2x}+Be^x$, where $A$ and $B$ are any constants.
k2 រកចម្លើយពិសេស ¦ Find the particular solution
p បើ $C$ ជាខ្សែកោងតាងអនុគមន៍ចម្លើយ $y=Ae^{-2x}+Be^x$ កាត់តាមចំណុច ($x=0,\ y=1$) នោះគេបាន៖ $1=A+B$ ¦ If $C$ is the curve of the solution $y=Ae^{-2x}+Be^x$ and passes through the point ($x=0,\ y=1$), then: $1=A+B$
p មេគុណប្រាប់ទិសនៃបន្ទាត់ប៉ះនឹង $C$ គឺ $y'=-2Ae^{-2x}+Be^x$ ¦ The slope of the tangent to $C$ is $y'=-2Ae^{-2x}+Be^x$
l ដោយ $x=0$ , $y'=4$ នោះ $4=-2A+B$ ¦ With $x=0$ , $y'=4$, we get $4=-2A+B$
l $\begin{cases}A+B=1\\-2A+B=4\end{cases}$ នាំឱ្យ $A=-1$ , $B=2$ ¦ $\begin{cases}A+B=1\\-2A+B=4\end{cases}$ gives $A=-1$ , $B=2$
p ដូចនេះ $y=-e^{-2x}+2e^x$ ជាចម្លើយពិសេសនៃសមីការ $(E)$ តាមលក្ខខណ្ឌដើម $y(0)=1$ និង $y'(0)=4$។ ¦ So $y=-e^{-2x}+2e^x$ is the particular solution of the equation $(E)$ with the initial conditions $y(0)=1$ and $y'(0)=4$.
@f1
do -
- ដោះស្រាយសមីការ $3y''-10y'+3y=0$ និង $y''-2y'=0$។ ¦ Solve the equations $3y''-10y'+3y=0$ and $y''-2y'=0$.
- ដោះស្រាយសមីការតាមលក្ខខណ្ឌដើម៖ $y''-2y'-3y=0$ , $y(0)=-1$ , $y'(1)=\frac{1}{e}$។ ¦ Solve the equation with the initial conditions: $y''-2y'-3y=0$ , $y(0)=-1$ , $y'(1)=\frac{1}{e}$.
h3 ខ ករណីសមីការសម្គាល់មានឫសឌុប ¦ When the characteristic equation has a double root
ex - ដោះស្រាយសមីការឌីផេរ៉ង់ស្យែល $y''+4y'+4y=0$ $(E)$ ¦ Solve the differential equation $y''+4y'+4y=0$ $(E)$
ans សមីការសម្គាល់នៃសមីការ $(E)$ គឺ $\lambda^2+4\lambda+4=0$ ¦ The characteristic equation of the equation $(E)$ is $\lambda^2+4\lambda+4=0$
p សមីការសម្គាល់មានឫស $\lambda_1=\lambda_2=-2$ ¦ The characteristic equation has the root $\lambda_1=\lambda_2=-2$
l $(E)$ អាចសរសេរជា $(y'+2y)'+2(y'+2y)=0$ $(i)$ ¦ $(E)$ can be written $(y'+2y)'+2(y'+2y)=0$ $(i)$
l តាង $Z=y'+2y$ ¦ Let $Z=y'+2y$
l $(i)$៖ $Z'+2Z=0$ ¦ $(i)$: $Z'+2Z=0$
l $\frac{dZ}{dx}=-2Z$ នាំឱ្យ $\frac{dZ}{Z}=-2dx$ ¦ $\frac{dZ}{dx}=-2Z$ gives $\frac{dZ}{Z}=-2dx$
L \ln|Z|=-2x+c
l $Z=Ae^{-2x}$ ($A=\pm e^c$)
l គេបាន៖ $y'+2y=Ae^{-2x}$ $(ii)$ ¦ We get: $y'+2y=Ae^{-2x}$ $(ii)$
p $y'+2y=0$ មានចម្លើយ $y=c_1e^{-2x}$ (តាមទម្រង់ $Z'+2Z=0$) ¦ $y'+2y=0$ has the solution $y=c_1e^{-2x}$ (from the form $Z'+2Z=0$)
p ធ្វើបម្រែបម្រួលចំនួនថេរ $c_1$៖ ¦ Vary the constant $c_1$:
L y=c_1(x)e^{-2x} ; y'=c_1'(x)e^{-2x}-2c_1(x)e^{-2x}
p $(ii)$៖ ¦ $(ii)$:
L \small c_1'(x)e^{-2x}-2c_1(x)e^{-2x}+2c_1(x)e^{-2x}=Ae^{-2x} ; c_1'(x)e^{-2x}=Ae^{-2x}
l $c_1'(x)=A$ នាំឱ្យ $c_1(x)=Ax+B$ ($B$ ជាចំនួនថេរ) ¦ $c_1'(x)=A$ gives $c_1(x)=Ax+B$ ($B$ is a constant)
l ដូចនេះ $y=(Ax+B)e^{-2x}=Axe^{-2x}+Be^{-2x}$។ ¦ So $y=(Ax+B)e^{-2x}=Axe^{-2x}+Be^{-2x}$.
p គេបានចម្លើយទូទៅនៃសមីការឌីផេរ៉ង់ស្យែល $y''+4y'+4y=0$ គឺ $y=Axe^{-2x}+Be^{-2x}$ ដែល $A$ និង $B$ ជាចំនួនថេរណាមួយក៏បាន។ ¦ The general solution of the differential equation $y''+4y'+4y=0$ is $y=Axe^{-2x}+Be^{-2x}$, where $A$ and $B$ are any constants.
box បើសមីការសម្គាល់ $\lambda^2+b\lambda+c=0$ នៃសមីការឌីផេរ៉ង់ស្យែល $y''+by'+cy=0$ មានឫសឌុបជាចំនួនពិត គឺ $\lambda_1=\lambda_2=\alpha$ នោះគេបានចម្លើយទូទៅនៃសមីការឌីផេរ៉ង់ស្យែលនេះគឺ $y=Axe^{\alpha x}+Be^{\alpha x}$ ដែល $A$ និង $B$ ជាចំនួនថេរណាមួយក៏បាន។ $y_1=xe^{\alpha x}$ និង $y_2=e^{\alpha x}$ ជាចម្លើយគោល។ ¦ If the characteristic equation $\lambda^2+b\lambda+c=0$ of the differential equation $y''+by'+cy=0$ has a real double root $\lambda_1=\lambda_2=\alpha$, then the general solution of this differential equation is $y=Axe^{\alpha x}+Be^{\alpha x}$, where $A$ and $B$ are any constants. $y_1=xe^{\alpha x}$ and $y_2=e^{\alpha x}$ are basic solutions.
model - ដោះស្រាយសមីការ $(E)$៖ $y''+2y'+y=0$ តាមលក្ខខណ្ឌដើម $y(\ln2)=\frac{1}{2}$ និង $y'(\ln2)=-\frac{1}{2}$។ ¦ Solve the equation $(E)$: $y''+2y'+y=0$ with the initial conditions $y(\ln2)=\frac{1}{2}$ and $y'(\ln2)=-\frac{1}{2}$.
ans
p • សមីការ $y''+2y'+y=0$ មានសមីការសម្គាល់ $\lambda^2+2\lambda+1=0$ មានឫសឌុបគឺ $\lambda_1=\lambda_2=-1$ ¦ • The equation $y''+2y'+y=0$ has the characteristic equation $\lambda^2+2\lambda+1=0$, with the double root $\lambda_1=\lambda_2=-1$
p ដូចនេះ ចម្លើយទូទៅនៃសមីការ $(E)$ គឺ $y=Axe^{-x}+Be^{-x}$ ដែល $A$ និង $B$ ជាចំនួនថេរណាមួយក៏បាន។ ¦ So the general solution of the equation $(E)$ is $y=Axe^{-x}+Be^{-x}$, where $A$ and $B$ are any constants.
p • តាមលក្ខខណ្ឌដើម ¦ • From the initial conditions
l $y(\ln2)=\frac{1}{2}$៖ $\frac{1}{2}=A\ln2e^{-\ln2}+Be^{-\ln2}$ ¦ $y(\ln2)=\frac{1}{2}$: $\frac{1}{2}=A\ln2e^{-\ln2}+Be^{-\ln2}$
L \frac{1}{2}=\frac{1}{2}A\ln2+\frac{1}{2}B
l $A\ln2+B=1$ $(i)$
p $y=Axe^{-x}+Be^{-x}$ នាំឱ្យ $y'=Ae^{-x}-Axe^{-x}-Be^{-x}$ ¦ $y=Axe^{-x}+Be^{-x}$ gives $y'=Ae^{-x}-Axe^{-x}-Be^{-x}$
p ដោយ $y'(\ln2)=-\frac{1}{2}$៖ ¦ Since $y'(\ln2)=-\frac{1}{2}$:
L \small-\frac{1}{2}=Ae^{-\ln2}-A\ln2e^{-\ln2}-Be^{-\ln2} ; -\frac{1}{2}=\frac{1}{2}A-\frac{1}{2}A\ln2-\frac{1}{2}B
l $-1=A-A\ln2-B$ $(ii)$
p $(i)$ និង $(ii)$៖ $\begin{cases}A\ln2+B=1\\A-A\ln2-B=-1\end{cases}$ នាំឱ្យ $\begin{cases}A=0\\B=1\end{cases}$ ¦ $(i)$ and $(ii)$: $\begin{cases}A\ln2+B=1\\A-A\ln2-B=-1\end{cases}$ gives $\begin{cases}A=0\\B=1\end{cases}$
p ដូចនេះ $y=e^{-x}$ ជាចម្លើយពិសេសនៃសមីការ $(E)$ តាមលក្ខខណ្ឌដើម $y(\ln2)=\frac{1}{2}$ និង $y'(\ln2)=-\frac{1}{2}$។ ¦ So $y=e^{-x}$ is the particular solution of the equation $(E)$ with the initial conditions $y(\ln2)=\frac{1}{2}$ and $y'(\ln2)=-\frac{1}{2}$.
do - ដោះស្រាយសមីការឌីផេរ៉ង់ស្យែល $4y''-4y'+y=0$ តាមលក្ខខណ្ឌដើម $y(0)=-3$ និង $y'(0)=2$។ ¦ Solve the differential equation $4y''-4y'+y=0$ with the initial conditions $y(0)=-3$ and $y'(0)=2$.
h3 គ ករណីសមីការសម្គាល់មានឫសពីរជាចំនួនកុំផ្លិច ¦ When the characteristic equation has two complex roots
ex 1 គេមានសមីការឌីផេរ៉ង់ស្យែល $(E)$៖ $y''+by'+cy=0$។ បង្ហាញថាបើអនុគមន៍ $y=y_1(x)+iy_2(x)$ ជាចម្លើយពិសេសនៃ $(E)$ នោះ $y_1(x)$ និង $y_2(x)$ ជាចម្លើយគោលនៃ $(E)$ រួចទាញរកចម្លើយទូទៅនៃ $(E)$។ ¦ We have the differential equation $(E)$: $y''+by'+cy=0$. Show that if the function $y=y_1(x)+iy_2(x)$ is a particular solution of $(E)$, then $y_1(x)$ and $y_2(x)$ are basic solutions of $(E)$. Then find the general solution of $(E)$.
ans $y=y_1+iy_2$ នាំឱ្យ $y'=y_1'+iy_2'$ , $y''=y_1''+iy_2''$ ¦ $y=y_1+iy_2$ gives $y'=y_1'+iy_2'$ , $y''=y_1''+iy_2''$
p ដោយ $y$ ជាចម្លើយនៃ $(E)$ នោះ៖ ¦ Since $y$ is a solution of $(E)$:
L \small(y_1''+iy_2'')+b(y_1'+iy_2')+c(y_1+iy_2)=0 ; \small(y_1''+by_1'+cy_1)+i(y_2''+by_2'+cy_2)=0
p ចំនួនកុំផ្លិចមួយស្មើនឹងសូន្យ កាលណាផ្នែកពិតស្មើនឹងសូន្យ និងផ្នែកនិមិត្តស្មើនឹងសូន្យព្រមគ្នា ¦ A complex number equals zero when its real part and its imaginary part are both zero
p គេបាន៖ $y_1''+by_1'+cy_1=0$ និង $y_2''+by_2'+cy_2=0$ នោះបញ្ជាក់ថាគេបាន $y_1(x)$ និង $y_2(x)$ ជាចម្លើយគោលនៃ $(E)$។ ដូចនេះ ចម្លើយទូទៅនៃ $(E)$ គឺ $y=k_1y_1(x)+k_2y_2(x)$ ($k_1$ និង $k_2$ ជាចំនួនថេរណាមួយក៏បាន) ¦ We get: $y_1''+by_1'+cy_1=0$ and $y_2''+by_2'+cy_2=0$. This shows that $y_1(x)$ and $y_2(x)$ are basic solutions of $(E)$. So the general solution of $(E)$ is $y=k_1y_1(x)+k_2y_2(x)$ ($k_1$ and $k_2$ are any constants)
ex 2 គេមានសមីការឌីផេរ៉ង់ស្យែល $(E)$៖ $y''+by'+cy=0$ ដែលសមីការសម្គាល់ $\lambda^2+b\lambda+c=0$ មានឫស $2$ ជាចំនួនកុំផ្លិច $\lambda_1=\alpha-i\beta$ និង $\lambda_2=\alpha+i\beta$។ រកចម្លើយទូទៅនៃ $(E)$។ ¦ We have the differential equation $(E)$: $y''+by'+cy=0$, whose characteristic equation $\lambda^2+b\lambda+c=0$ has $2$ complex roots $\lambda_1=\alpha-i\beta$ and $\lambda_2=\alpha+i\beta$. Find the general solution of $(E)$.
ans តាមវិធីដោះស្រាយសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ បើ $\lambda_1$ និង $\lambda_2$ ជាឫស $2$ ផ្សេងគ្នានៃសមីការសម្គាល់នោះ គេបានចម្លើយទូទៅនៃ $(E)$ គឺ៖ $y=Ae^{\lambda_1x}+Be^{\lambda_2x}$ ¦ From the way of solving linear differential equations of order $2$, if $\lambda_1$ and $\lambda_2$ are $2$ different roots of the characteristic equation, the general solution of $(E)$ is: $y=Ae^{\lambda_1x}+Be^{\lambda_2x}$
p ដោយ $\lambda_1=\alpha-i\beta$ និង $\lambda_2=\alpha+i\beta$៖ ¦ With $\lambda_1=\alpha-i\beta$ and $\lambda_2=\alpha+i\beta$:
L y=Ae^{(\alpha-i\beta)x}+Be^{(\alpha+i\beta)x} ; =Ae^{\alpha x}\cdot e^{-i\beta x}+Be^{\alpha x}\cdot e^{i\beta x}
p តាមរូបមន្ត $\text{Euler}$៖ ¦ By the formula of $\text{Euler}$:
L e^{ix}=\cos x+i\sin x ; e^{-ix}=\cos x-i\sin x
p គេបាន ¦ We get
L y=Ae^{\alpha x}(\cos\beta x-i\sin\beta x) ; \quad+Be^{\alpha x}(\cos\beta x+i\sin\beta x)
p $y=(A+B)e^{\alpha x}\cos\beta x+i(B-A)e^{\alpha x}\sin\beta x$ ជាចម្លើយនៃ $(E)$ ¦ $y=(A+B)e^{\alpha x}\cos\beta x+i(B-A)e^{\alpha x}\sin\beta x$ is a solution of $(E)$
p គេអាចបាន៖ $y_1=e^{\alpha x}\cos\beta x$ និង $y_2=e^{\alpha x}\sin\beta x$ ជាចម្លើយគោលនៃ $(E)$ ¦ So we can take: $y_1=e^{\alpha x}\cos\beta x$ and $y_2=e^{\alpha x}\sin\beta x$ as basic solutions of $(E)$
p ដូចនេះ ចម្លើយទូទៅនៃ $(E)$ គឺ៖ ¦ So the general solution of $(E)$ is:
L \small y=k_1(A+B)e^{\alpha x}\cos\beta x+k_2(B-A)e^{\alpha x}\sin\beta x
p ឬ $y=Ce^{\alpha x}\cos\beta x+De^{\alpha x}\sin\beta x$ (ដែល $C=k_1(A+B)$ , $D=k_2(B-A)$) ¦ or $y=Ce^{\alpha x}\cos\beta x+De^{\alpha x}\sin\beta x$ (where $C=k_1(A+B)$ , $D=k_2(B-A)$)
p $y=e^{\alpha x}(C\cos\beta x+D\sin\beta x)$ ដែល $C$ និង $D$ ជាចំនួនថេរណាមួយក៏បាន។ ¦ $y=e^{\alpha x}(C\cos\beta x+D\sin\beta x)$, where $C$ and $D$ are any constants.
box បើសមីការសម្គាល់ $\lambda^2+b\lambda+c=0$ នៃសមីការឌីផេរ៉ង់ស្យែល $y''+by'+cy=0$ មានឫសកុំផ្លិច $\lambda_1=\alpha+i\beta$ និង $\lambda_2=\alpha-i\beta$ នោះគេបានចម្លើយទូទៅនៃសមីការឌីផេរ៉ង់ស្យែលនេះគឺ $y=e^{\alpha x}(C\cos\beta x+D\sin\beta x)$ ដែល $C$ និង $D$ ជាចំនួនថេរណាមួយក៏បាន។ ¦ If the characteristic equation $\lambda^2+b\lambda+c=0$ of the differential equation $y''+by'+cy=0$ has the complex roots $\lambda_1=\alpha+i\beta$ and $\lambda_2=\alpha-i\beta$, then the general solution of this differential equation is $y=e^{\alpha x}(C\cos\beta x+D\sin\beta x)$, where $C$ and $D$ are any constants.
model - ដោះស្រាយសមីការ $(E)$៖ $y''+2y'+2y=0$។ ¦ Solve the equation $(E)$: $y''+2y'+2y=0$.
ans សមីការសម្គាល់នៃ $(E)$ គឺ៖ $\lambda^2+2\lambda+2=0$ ¦ The characteristic equation of $(E)$ is: $\lambda^2+2\lambda+2=0$
p $\Delta'=1-2=-1=i^2$ នាំឱ្យ $\lambda_1=-1-i$ , $\lambda_2=-1+i$ ¦ $\Delta'=1-2=-1=i^2$ gives $\lambda_1=-1-i$ , $\lambda_2=-1+i$
p ចម្លើយទូទៅនៃ $(E)$ គឺ $y=e^{-x}(C\cos x+D\sin x);\ C,\ D\in\mathbb{R}$។ ¦ The general solution of $(E)$ is $y=e^{-x}(C\cos x+D\sin x);\ C,\ D\in\mathbb{R}$.
do - ដោះស្រាយសមីការ $y''+4y'+8y=0$ តាមលក្ខខណ្ឌដើម $y(0)=1$ និង $y'(0)=2$។ ¦ Solve the equation $y''+4y'+8y=0$ with the initial conditions $y(0)=1$ and $y'(0)=2$.
boxt សង្ខេប ¦ Summary || • សមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ អូម៉ូសែន និងមានមេគុណថេរមានរាងទូទៅ៖ $y''+by'+cy=0$ $(E)$ ដែល $b$ និង $c$ ជាចំនួនថេរ។ ¦ • A homogeneous linear differential equation of order $2$ with constant coefficients has the general form: $y''+by'+cy=0$ $(E)$, where $b$ and $c$ are constants. || • សមីការ $(E)$ មានសមីការសម្គាល់ $\lambda^2+b\lambda+c=0$ ដែលមានឫស $\lambda_1$ និង $\lambda_2$៖ ¦ • The equation $(E)$ has the characteristic equation $\lambda^2+b\lambda+c=0$ with the roots $\lambda_1$ and $\lambda_2$: || **ក.** បើសមីការសម្គាល់មានឫសពីរ ជាចំនួនពិតផ្សេងគ្នាគឺ $\lambda_1=\alpha$ និង $\lambda_2=\beta$ នោះចម្លើយទូទៅនៃ $(E)$ គឺ $y=Ae^{\alpha x}+Be^{\beta x}$ , $A$ និង $B$ ជាចំនួនថេរណាមួយក៏បាន ¦ **a.** If the characteristic equation has two different real roots $\lambda_1=\alpha$ and $\lambda_2=\beta$, the general solution of $(E)$ is $y=Ae^{\alpha x}+Be^{\beta x}$ , $A$ and $B$ are any constants || **ខ.** បើសមីការសម្គាល់មានឫសឌុបគឺ $\lambda_1=\lambda_2=\alpha$ នោះចម្លើយទូទៅនៃ $(E)$ គឺ $y=Axe^{\alpha x}+Be^{\alpha x}$ , $A$ និង $B$ ជាចំនួនថេរណាមួយក៏បាន ¦ **b.** If the characteristic equation has a double root $\lambda_1=\lambda_2=\alpha$, the general solution of $(E)$ is $y=Axe^{\alpha x}+Be^{\alpha x}$ , $A$ and $B$ are any constants || **គ.** បើសមីការសម្គាល់មានឫសពីរ ជាចំនួនកុំផ្លិចគឺ $\lambda_1=\alpha+i\beta$ និង $\lambda_2=\alpha-i\beta$ នោះចម្លើយទូទៅនៃ $(E)$ គឺ $y=e^{\alpha x}(C\cos\beta x+D\sin\beta x)$ , $C$ និង $D$ ជាចំនួនថេរណាមួយក៏បាន។ ¦ **c.** If the characteristic equation has two complex roots $\lambda_1=\alpha+i\beta$ and $\lambda_2=\alpha-i\beta$, the general solution of $(E)$ is $y=e^{\alpha x}(C\cos\beta x+D\sin\beta x)$ , $C$ and $D$ are any constants.
h1 3 ដំណោះស្រាយសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ មិនអូម៉ូសែន និងមានមេគុណថេរ ¦ Solving non-homogeneous linear differential equations of order $2$ with constant coefficients
p សមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ មិនអូម៉ូសែន និងមានមេគុណថេរ មានរាងទូទៅ៖ $y''+by'+cy=p(x)$ ដែល $p(x)$ ជាអនុគមន៍មួយខុសពីសូន្យ ហើយ $b$ និង $c$ ជាចំនួនពិតថេរ។ ¦ A non-homogeneous linear differential equation of order $2$ with constant coefficients has the general form: $y''+by'+cy=p(x)$, where $p(x)$ is a function that is not zero, and $b$ and $c$ are real constants.
// book: y'' + by' + c = p(x), without the y
h2 3.1 វិធីដោះស្រាយសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ មិនអូម៉ូសែន $y''+by'+cy=p(x)$ ¦ How to solve the non-homogeneous linear differential equation of order $2$, $y''+by'+cy=p(x)$
ex - ដោះស្រាយសមីការ $y''-y=2x$ $(E)$។ ¦ Solve the equation $y''-y=2x$ $(E)$.
ans សមីការ $y''-y=0$ មានសមីការសម្គាល់ $\lambda^2-1=0$ ដែលមានឫស $\lambda_1=1$ , $\lambda_2=-1$ ¦ The equation $y''-y=0$ has the characteristic equation $\lambda^2-1=0$ with the roots $\lambda_1=1$ , $\lambda_2=-1$
l សមីការ $(E)$ អាចសរសេរជា៖ $(y'-y)'+(y'-y)=2x$ ¦ The equation $(E)$ can be written: $(y'-y)'+(y'-y)=2x$
l តាង $Z=y'-y$៖ $Z'+Z=2x$ $(1)$ ¦ Let $Z=y'-y$: $Z'+Z=2x$ $(1)$
l សមីការ $Z'+Z=0$ មានចម្លើយ $Z=Ae^{-x}$ ¦ The equation $Z'+Z=0$ has the solution $Z=Ae^{-x}$
// book: Z' = A'(x)e^(-x), without the second term
p ធ្វើបម្រែបម្រួលចំនួនថេរ $A$៖ $Z=A(x)e^{-x}$ $\Rightarrow$ $Z'=A'(x)e^{-x}-A(x)e^{-x}$ ¦ Vary the constant $A$: $Z=A(x)e^{-x}$ $\Rightarrow$ $Z'=A'(x)e^{-x}-A(x)e^{-x}$
p $(1)$៖ ¦ $(1)$:
L A'(x)e^{-x}-A(x)e^{-x}+A(x)e^{-x}=2x
l $A'(x)e^{-x}=2x$ ឬ $A'(x)=2xe^x$ ¦ $A'(x)e^{-x}=2x$ or $A'(x)=2xe^x$
// book: the integral of 2xe^(-x)
L A(x)=\int2xe^xdx=2(x-1)e^x+B
p ដូចនេះ ¦ So
L Z=[2(x-1)e^x+B]e^{-x} ; =2(x-1)+Be^{-x}
l ដោយ $Z=y'-y$៖ $y'-y=2(x-1)+Be^{-x}$ $(2)$ ¦ Since $Z=y'-y$: $y'-y=2(x-1)+Be^{-x}$ $(2)$
l សមីការ $y'-y=0$ មានចម្លើយ $y=Ce^x$ ¦ The equation $y'-y=0$ has the solution $y=Ce^x$
p ធ្វើបម្រែបម្រួលចំនួនថេរ $C$៖ $y=C(x)e^x$ , $y'=C'(x)e^x+C(x)e^x$ ¦ Vary the constant $C$: $y=C(x)e^x$ , $y'=C'(x)e^x+C(x)e^x$
p $(2)$៖ ¦ $(2)$:
L \small C'(x)e^x+C(x)e^x-C(x)e^x=2(x-1)+Be^{-x} ; C'(x)e^x=2(x-1)+Be^{-x} ; C'(x)=2(x-1)e^{-x}+Be^{-2x} ; \small C(x)=2\int(x-1)e^{-x}dx+B\int e^{-2x}dx ; =-2xe^{-x}-\frac{B}{2}e^{-2x}+C_1
l $=-2xe^{-x}+C_2e^{-2x}+C_1$ $\left(C_2=-\frac{B}{2}\right)$
l ដូចនេះ $y=(-2xe^{-x}+C_2e^{-2x}+C_1)e^x$ ¦ So $y=(-2xe^{-x}+C_2e^{-2x}+C_1)e^x$
p $y=C_1e^x+C_2e^{-x}-2x$ ជាចម្លើយទូទៅនៃសមីការ $(E)$។ ¦ $y=C_1e^x+C_2e^{-x}-2x$ is the general solution of the equation $(E)$.
h2 3.2 វិធីដោះស្រាយតាមការស្វែងរកចម្លើយពិសេសមិនអូម៉ូសែន ¦ Solving by looking for a non-homogeneous particular solution
ex - គេមានសមីការឌីផេរ៉ង់ស្យែល $y''-y=2x$ $(E)$។ ¦ We have the differential equation $y''-y=2x$ $(E)$.
- តាងអនុគមន៍ $\varphi$ កំណត់ដោយ $\varphi(x)=-2x$។ បង្ហាញថាអនុគមន៍ $\varphi$ ជាចម្លើយនៃ $(E)$ ¦ Let the function $\varphi$ be defined by $\varphi(x)=-2x$. Show that the function $\varphi$ is a solution of $(E)$
- រកអនុគមន៍ $g$ ដែលជាចម្លើយទូទៅនៃសមីការ $y''-y=0$ ¦ Find the function $g$ that is the general solution of the equation $y''-y=0$
- ផ្ទៀងផ្ទាត់ថាអនុគមន៍ $f=g+\varphi$ ជាចម្លើយនៃ $(E)$។ ទាញរកអនុគមន៍ $f$។ ¦ Check that the function $f=g+\varphi$ is a solution of $(E)$. Then find the function $f$.
ans
k1 បើ $\varphi(x)$ ជាចម្លើយនៃ $(E)$ នោះគេបាន $\varphi''(x)-\varphi(x)=2x$ ¦ If $\varphi(x)$ is a solution of $(E)$, then $\varphi''(x)-\varphi(x)=2x$
l ដោយ $\varphi(x)=-2x$ នោះ $\varphi'(x)=-2$ , $\varphi''(x)=0$ ¦ Since $\varphi(x)=-2x$, we get $\varphi'(x)=-2$ , $\varphi''(x)=0$
p $\varphi''(x)-\varphi(x)=0-(-2x)=2x$ $\varphi(x)$ ផ្ទៀងផ្ទាត់សមីការ $(E)$ ¦ $\varphi''(x)-\varphi(x)=0-(-2x)=2x$: $\varphi(x)$ satisfies the equation $(E)$
l ដូចនេះ $\varphi(x)=-2x$ ជាចម្លើយនៃ $(E)$។ ¦ So $\varphi(x)=-2x$ is a solution of $(E)$.
k2 សមីការ $y''-y=0$ មានសមីការសម្គាល់ $\lambda^2-1=0$ , $\lambda_1=-1$ , $\lambda_2=1$ ¦ The equation $y''-y=0$ has the characteristic equation $\lambda^2-1=0$ , $\lambda_1=-1$ , $\lambda_2=1$
p ចម្លើយទូទៅនៃសមីការ $y''-y=0$ គឺ $g(x)=Ae^{-x}+Be^x;\ A,\ B\in\mathbb{R}$។ ¦ The general solution of the equation $y''-y=0$ is $g(x)=Ae^{-x}+Be^x;\ A,\ B\in\mathbb{R}$.
k3 $f=g+\varphi$ នាំឱ្យ $f'=g'+\varphi'$ , $f''=g''+\varphi''$ ¦ $f=g+\varphi$ gives $f'=g'+\varphi'$ , $f''=g''+\varphi''$
L f''(x)-f(x)=(g''+\varphi'')(x)-(g+\varphi)(x) ; =g''(x)-g(x)+\varphi''(x)-\varphi(x)
p ដោយ $g(x)$ ជាចម្លើយនៃ $y''-y=0$ នោះ $g''(x)-g(x)=0$ ¦ $g(x)$ is a solution of $y''-y=0$, so $g''(x)-g(x)=0$
p $\varphi(x)$ ជាចម្លើយនៃ $(E)$ នោះ $\varphi''(x)-\varphi(x)=2x$ ¦ $\varphi(x)$ is a solution of $(E)$, so $\varphi''(x)-\varphi(x)=2x$
p ដូចនេះ $f''(x)-f(x)=2x$ បញ្ជាក់ថា $f(x)$ ជាចម្លើយនៃ $(E)$ ¦ So $f''(x)-f(x)=2x$, which shows that $f(x)$ is a solution of $(E)$
L f(x)=g(x)+\varphi(x)=Ae^{-x}+Be^x-2x
p ដូចនេះ $f(x)=Ae^{-x}+Be^x-2x$ ជាចម្លើយទូទៅនៃ $(E)$។ ¦ So $f(x)=Ae^{-x}+Be^x-2x$ is the general solution of $(E)$.
note
list $\varphi(x)=-2x$ ជាពហុធាមានទម្រង់ដូចអង្គទី $2$ នៃសមីការ $(E)$។ $\varphi(x)$ ហៅថាចម្លើយពិសេសមិនអូម៉ូសែននៃសមីការ $(E)$ ¦ $\varphi(x)=-2x$ is a polynomial of the same form as side $2$ of the equation $(E)$. $\varphi(x)$ is called the non-homogeneous particular solution of the equation $(E)$ || $g(x)$ ជាចម្លើយទូទៅនៃសមីការ $y''-y=0$ ¦ $g(x)$ is the general solution of the equation $y''-y=0$ || ចម្លើយទូទៅនៃសមីការ $(E)$ គឺ $f(x)=g(x)+\varphi(x)$។ ¦ The general solution of the equation $(E)$ is $f(x)=g(x)+\varphi(x)$.
boxt របៀបដោះស្រាយសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ មិនអូម៉ូសែន ¦ How to solve a non-homogeneous linear differential equation of order $2$ || $y''+by'+cy=p(x)$ , $p(x)\ne0$ || – ស្វែងរកចម្លើយពិសេសមិនអូម៉ូសែន តាងដោយ $y_p$ នៃសមីការ $y''+by'+cy=p(x)$ ដែល $y_p$ មានទម្រង់ដូចអង្គទី $2$ $p(x)$ ¦ – Look for a non-homogeneous particular solution, written $y_p$, of the equation $y''+by'+cy=p(x)$, where $y_p$ has the same form as side $2$, $p(x)$ || – រកចម្លើយទូទៅតាងដោយ $y_c$ នៃសមីការលីនេអ៊ែលំដាប់ទី $2$ អូម៉ូសែន $y''+by'+cy=0$ ¦ – Find the general solution, written $y_c$, of the homogeneous linear equation of order $2$, $y''+by'+cy=0$ || – គេបានចម្លើយទូទៅនៃសមីការលីនេអ៊ែលំដាប់ទី $2$ មិនអូម៉ូសែន ជាផលបូកនៃ $y_c$ និង $y_p$ គឺ $y=y_c+y_p$។ ¦ – The general solution of the non-homogeneous linear equation of order $2$ is the sum of $y_c$ and $y_p$: $y=y_c+y_p$.
model - គេមានសមីការឌីផេរ៉ង់ស្យែល $y''-2y'-3y=6x^2-x$ $(E)$។ ¦ We have the differential equation $y''-2y'-3y=6x^2-x$ $(E)$.
- រកចំនួនពិត $a,\ b$ និង $c$ ដើម្បីឱ្យអនុគមន៍ $y_p=ax^2+bx+c$ ជាចម្លើយពិសេសនៃសមីការ $(E)$។ ¦ Find the real numbers $a,\ b$ and $c$ so that the function $y_p=ax^2+bx+c$ is a particular solution of the equation $(E)$.
- រកចម្លើយទូទៅ $y_c$ នៃសមីការ $y''-2y'-3y=0$។ ¦ Find the general solution $y_c$ of the equation $y''-2y'-3y=0$.
- ផ្ទៀងផ្ទាត់ថា $y=y_c+y_p$ ជាចម្លើយទូទៅនៃ $(E)$ រួចទាញរកចម្លើយទូទៅនៃ $(E)$។ ¦ Check that $y=y_c+y_p$ is the general solution of $(E)$, then write the general solution of $(E)$.
ans
k1 រកចំនួនពិត $a,\ b$ និង $c$ ¦ Find the real numbers $a,\ b$ and $c$
p ដោយ $y_p=ax^2+bx+c$ គេបាន៖ $y_p'=2ax+b$ , $y_p''=2a$ ¦ Since $y_p=ax^2+bx+c$, we get: $y_p'=2ax+b$ , $y_p''=2a$
L y_p''-2y_p'-3y_p ; =2a-2(2ax+b)-3(ax^2+bx+c)
p គេបាន៖ ¦ We get:
L \small2a-4ax-2b-3ax^2-3bx-3c=6x^2-x ; \small-3ax^2-(4a+3b)x+2a-2b-3c=6x^2-x
// book: the right side of the third equation (0) is missing
l $\begin{cases}-3a=6\\4a+3b=1\\2a-2b-3c=0\end{cases}$ $\begin{cases}a=-2\\b=3\\c=-\frac{10}{3}\end{cases}$
p ដូចនេះ $y_p=-2x^2+3x-\frac{10}{3}$ ជាចម្លើយពិសេសនៃ $(E)$។ ¦ So $y_p=-2x^2+3x-\frac{10}{3}$ is a particular solution of $(E)$.
k2 រកចម្លើយទូទៅនៃសមីការ $y''-2y'-3y=0$ ¦ Find the general solution of the equation $y''-2y'-3y=0$
p សមីការ $y''-2y'-3y=0$ មានសមីការសម្គាល់ $\lambda^2-2\lambda-3=0$ ដែលមានឫស $2$ ផ្សេងគ្នាគឺ $\lambda_1=-1$ , $\lambda_2=3$ ¦ The equation $y''-2y'-3y=0$ has the characteristic equation $\lambda^2-2\lambda-3=0$ with $2$ different roots $\lambda_1=-1$ , $\lambda_2=3$
// book: the general solution of the equation (E)
p ដូចនេះ ចម្លើយទូទៅនៃសមីការនេះគឺ៖ $y_c=Ae^{-x}+Be^{3x};\ A,\ B\in\mathbb{R}$។ ¦ So the general solution of this equation is: $y_c=Ae^{-x}+Be^{3x};\ A,\ B\in\mathbb{R}$.
k3 ផ្ទៀងផ្ទាត់ថា $y=y_c+y_p$ ជាចម្លើយនៃ $(E)$ ¦ Check that $y=y_c+y_p$ is a solution of $(E)$
p ដោយ $y=Ae^{-x}+Be^{3x}-2x^2+3x-\frac{10}{3}$ នោះគេបាន៖ ¦ Since $y=Ae^{-x}+Be^{3x}-2x^2+3x-\frac{10}{3}$, we get:
L y'=-Ae^{-x}+3Be^{3x}-4x+3 ; y''=Ae^{-x}+9Be^{3x}-4
p $y''-2y'-3y$
L =Ae^{-x}+9Be^{3x}-4 ; \quad+2Ae^{-x}-6Be^{3x}+8x-6 ; \quad-3Ae^{-x}-3Be^{3x}+6x^2-9x+10
l $y''-2y'-3y=6x^2-x$៖ ផ្ទៀងផ្ទាត់ ¦ $y''-2y'-3y=6x^2-x$: satisfied
p ដូចនេះ ចម្លើយទូទៅនៃ $(E)$ គឺ $y=Ae^{-x}+Be^{3x}-2x^2+3x-\frac{10}{3};\ A,\ B\in\mathbb{R}$។ ¦ So the general solution of $(E)$ is $y=Ae^{-x}+Be^{3x}-2x^2+3x-\frac{10}{3};\ A,\ B\in\mathbb{R}$.
do - គេមានសមីការឌីផេរ៉ង់ស្យែល $y''+4y'+4y=-4x$ $(E)$។ ¦ We have the differential equation $y''+4y'+4y=-4x$ $(E)$.
- រកចម្លើយពិសេសនៃ $(E)$។ ¦ Find a particular solution of $(E)$.
- ដោះស្រាយសមីការ $(E)$ តាមលក្ខខណ្ឌដើម $y(0)=2$ , $y'(0)=-2$។ ¦ Solve the equation $(E)$ with the initial conditions $y(0)=2$ , $y'(0)=-2$.
h1 4 អនុវត្តន៍នៃសមីការឌីផេរ៉ង់ស្យែលក្នុងវិទ្យាសាស្ត្រ ¦ Differential equations in science
lab note លំយោលអាម៉ូនិច ¦ Harmonic oscillation || បើគេថ្ពក់វត្ថុមួយដែលមានម៉ាស់ $m$ នៅខាងចុងនៃរ៉ឺសរដែលគេចងភ្ជាប់នឹងរបាមួយ នោះគេឃើញរ៉ឺសរយឺតបានប្រវែង $S$។ ¦ If we hang an object of mass $m$ at the end of a spring that is tied to a bar, we see the spring stretch by the length $S$.
p តាមលក្ខខណ្ឌលំនឹងគេបាន $mg=kS$ ដែល $g$ ជាសំទុះទំនាញផែនដី និង $k$ ជាមេគុណថេរកម្រាញនៃរ៉ឺសរ។ ¦ In equilibrium we have $mg=kS$, where $g$ is the acceleration of gravity and $k$ is the stiffness constant of the spring.
p បើគេប្រើកម្លាំង $F$ ធ្វើឱ្យវត្ថុមានចលនាតាមទិសឈរ នោះតាមច្បាប់ទី $2$ ញូតុន គេបាន $F=ma$ ដែល $a$ ជាសំទុះនៃចលនារបស់វត្ថុនៅពេលវាផ្លាស់ទី។ (រូបក្រោម) ¦ If a force $F$ makes the object move up and down, then by law $2$ of Newton we have $F=ma$, where $a$ is the acceleration of the object when it moves. (Figure below)
@f2
p បើ $x$ ជាបម្លាស់ទីនៃវត្ថុធៀបនឹងទីតាំងលំនឹង នោះតាមច្បាប់ហ៊ុក បង្ហាញថាកម្លាំងនៃភាពយឺតរបស់រ៉ឺសរសមាមាត្រនឹងប្រវែងសាច់លូតរបស់រ៉ឺសរ គឺ $k(S+x)$ ដែល $k$ ជាមេគុណថេរកម្រាញនៃរ៉ឺសរ $k\gt0$។ ¦ If $x$ is the displacement of the object from the equilibrium position, Hooke's law says that the elastic force of the spring is proportional to the length by which the spring is stretched: $k(S+x)$, where $k$ is the stiffness constant of the spring, $k\gt0$.
h3 ក ចលនាគ្មានកម្លាំងកកិត ¦ Motion without friction
p តាមច្បាប់ទី $2$ ញូតុន និងច្បាប់ហ៊ុក គេបានទំនាក់ទំនង៖ ¦ From law $2$ of Newton and Hooke's law we get the relation:
l $ma=-k(S+x)+mg$ $(1)$
p ដោយ $a$ ជាសំទុះនៅពេលដែលវត្ថុផ្លាស់ទី និង $x$ ជាបម្លាស់ទី នោះគេបាន៖ $a=\frac{d^2x}{dt^2}$ ¦ $a$ is the acceleration when the object moves and $x$ is the displacement, so: $a=\frac{d^2x}{dt^2}$
l $(1)$៖ $m\frac{d^2x}{dt^2}=-kS-kx+mg$ ¦ $(1)$: $m\frac{d^2x}{dt^2}=-kS-kx+mg$
p ដោយ $mg=kS$ នោះ $m\frac{d^2x}{dt^2}=-kx$ ឬ $\frac{d^2x}{dt^2}+\frac{k}{m}x=0$ ¦ Since $mg=kS$, we get $m\frac{d^2x}{dt^2}=-kx$ or $\frac{d^2x}{dt^2}+\frac{k}{m}x=0$
// book: d²x²/dt² + c²x = 0
p បើគេតាង $\frac{k}{m}=c^2$ នោះគេបាន $\frac{d^2x}{dt^2}+c^2x=0$ ជាសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ អូម៉ូសែននិងមានមេគុណថេរ។ ¦ If we let $\frac{k}{m}=c^2$, we get $\frac{d^2x}{dt^2}+c^2x=0$, a homogeneous linear differential equation of order $2$ with constant coefficients.
model - បើគេព្យួរវត្ថុមានម៉ាស $m=1\ \text{kg}$ នៅចុងនៃរ៉ឺសរនោះ រ៉ឺសរលូតបានប្រវែង $0.20\ \text{m}$។ ក្នុងខណៈ $t=0$ គេឱ្យវត្ថុឋិតនៅខាងក្រោមទីតាំងលំនឹងចម្ងាយ $0.40\ \text{m}$។ បន្ទាប់មកគេលែងវត្ថុឱ្យរត់ឡើងលើដោយល្បឿន $0.70\ \text{m/s}$។ រកសមីការនៃចលនាសេរីនេះ។ ¦ If we hang an object of mass $m=1\ \text{kg}$ at the end of the spring, the spring stretches by $0.20\ \text{m}$. At the time $t=0$ the object is $0.40\ \text{m}$ below the equilibrium position. Then the object is let go upwards with the speed $0.70\ \text{m/s}$. Find the equation of this free motion.
ans ដោយម៉ាស $1\ \text{kg}$ ធ្វើឱ្យរ៉ឺសរយឺតបាន $0.20\ \text{m}$ នោះតាមច្បាប់ហ៊ុកគេបាន៖ ¦ The mass $1\ \text{kg}$ stretches the spring by $0.20\ \text{m}$, so by Hooke's law:
// book: 49 N.m
l $mg=kS$ នាំឱ្យ $k=\frac{mg}{S}=\frac{1\times9.8}{0.20}=49\ \text{N/m}$ ¦ $mg=kS$ gives $k=\frac{mg}{S}=\frac{1\times9.8}{0.20}=49\ \text{N/m}$
p ដោយចលនានេះគ្មានកម្លាំងកកិត នោះគេបានសមីការ៖ ¦ This motion has no friction, so we get the equation:
L \frac{d^2x}{dt^2}+\frac{k}{m}x=0
l $\frac{d^2x}{dt^2}+\frac{49}{1}x=0$ ឬ $x''+49x=0$ ¦ $\frac{d^2x}{dt^2}+\frac{49}{1}x=0$ or $x''+49x=0$
p គេដឹងថាក្នុងខណៈពេល $t=0$ , $x=0.40\ \text{m}$ នោះគេបាន $x(0)=0.4$ ហើយល្បឿននៅខណៈពេល $t=0$ គឺ $0.70\ \text{m/s}$ នោះគេបាន $x'(0)=-0.70$ ¦ At the time $t=0$ , $x=0.40\ \text{m}$, so $x(0)=0.4$; and the speed at the time $t=0$ is $0.70\ \text{m/s}$, so $x'(0)=-0.70$
p ដោះស្រាយសមីការ $x''+49x=0$ តាមលក្ខខណ្ឌដើម $x(0)=0.4$ និង $x'(0)=-0.70$ ¦ Solve the equation $x''+49x=0$ with the initial conditions $x(0)=0.4$ and $x'(0)=-0.70$
p សមីការសម្គាល់នៃសមីការឌីផេរ៉ង់ស្យែល $x''+49x=0$ គឺ $\lambda^2+49=0$ ¦ The characteristic equation of the differential equation $x''+49x=0$ is $\lambda^2+49=0$
l គេបាន $\lambda=\pm7i$ ¦ We get $\lambda=\pm7i$
p ចម្លើយទូទៅនៃសមីការ $x''+49x=0$ គឺ $x(t)=A\cos7t+B\sin7t;\ A,\ B\in\mathbb{R}$ ¦ The general solution of the equation $x''+49x=0$ is $x(t)=A\cos7t+B\sin7t;\ A,\ B\in\mathbb{R}$
l ដោយ $x(0)=0.4$ នោះ៖ $0.4=A$ ឬ $A=\frac{2}{5}$ ¦ Since $x(0)=0.4$: $0.4=A$ or $A=\frac{2}{5}$
// book: x'(t) = -7A sin7t + 7B sin7t
L x'(t)=-7A\sin7t+7B\cos7t
p ដោយ $x'(0)=-0.70$ នោះ $-0.70=7B$ ឬ $B=-0.10=-\frac{1}{10}$ ¦ Since $x'(0)=-0.70$, we get $-0.70=7B$ or $B=-0.10=-\frac{1}{10}$
p ដូចនេះ សមីការនៃចលនាសេរីនេះ តាមលក្ខខណ្ឌដើមដែលគេឱ្យគឺ ¦ So the equation of this free motion with the given initial conditions is
L x(t)=\frac{2}{5}\cos7t-\frac{1}{10}\sin7t
do - វត្ថុមួយមានម៉ាស $m=0.75\ \text{kg}$ ត្រូវព្យួរនៅចុងរ៉ឺសរក្នុងមជ្ឈដ្ឋានមួយដែលមានសំទុះទំនាញផែនដី $g=9.6\ \text{m/s}^2$ ពេលនោះរ៉ឺសរលូតបានប្រវែង $0.1\ \text{m}$។ រកសមីការនៃចលនារបស់វត្ថុ បើវត្ថុនោះត្រូវគេលែងចេញពីទីតាំងមួយនៅខាងលើទីតាំងលំនឹងចម្ងាយ $0.25\ \text{m}$។ ¦ An object of mass $m=0.75\ \text{kg}$ hangs at the end of a spring in a place where the acceleration of gravity is $g=9.6\ \text{m/s}^2$; the spring then stretches by $0.1\ \text{m}$. Find the equation of the motion of the object if it is let go from a position $0.25\ \text{m}$ above the equilibrium position.
h3 ខ ចលនាមានកម្លាំងកកិត ¦ Motion with friction
p បើប្រព័ន្ធចលនានៃវត្ថុឋិតក្នុងមជ្ឈដ្ឋានដែលមានកម្លាំងកកិត នោះគេដឹងថាកម្លាំងកកិតសមាមាត្រនឹងល្បឿននៃចលនា។ ¦ If the object moves in a medium with friction, we know that the force of friction is proportional to the speed of the motion.
p កម្លាំងកកិតគឺ $\mu v$ ដែល $\mu$ ជាមេគុណសមាមាត្រនិង $v$ ជាល្បឿន $v=\frac{dx}{dt}$ តាមច្បាប់ទី $2$ ញូតុននិងច្បាប់ហ៊ុក គេបាន៖ $m\frac{d^2x}{dt^2}=-kx-\mu v$ ¦ The force of friction is $\mu v$, where $\mu$ is the constant of proportionality and $v$ is the speed $v=\frac{dx}{dt}$. From law $2$ of Newton and Hooke's law we get: $m\frac{d^2x}{dt^2}=-kx-\mu v$
p $\frac{d^2x}{dt^2}=-\frac{k}{m}x-\frac{\mu}{m}\frac{dx}{dt}$ ឬ $\frac{d^2x}{dt^2}+\frac{\mu}{m}\frac{dx}{dt}+\frac{k}{m}x=0$ ¦ $\frac{d^2x}{dt^2}=-\frac{k}{m}x-\frac{\mu}{m}\frac{dx}{dt}$ or $\frac{d^2x}{dt^2}+\frac{\mu}{m}\frac{dx}{dt}+\frac{k}{m}x=0$
p តាង $\frac{\mu}{m}=2\lambda$៖ $\frac{d^2x}{dt^2}+2\lambda\frac{dx}{dt}+c^2x=0$។ ¦ Let $\frac{\mu}{m}=2\lambda$: $\frac{d^2x}{dt^2}+2\lambda\frac{dx}{dt}+c^2x=0$.
model - បើគេព្យួរម៉ាស $0.25\ \text{kg}$ នៅចុងនៃរ៉ឺសរ គេឃើញរ៉ឺសរលូតបានប្រវែង $61\ \text{cm}$។ ក្នុងទីតាំងលំនឹង គេប្រើកម្លាំងឱ្យម៉ាសរត់ទៅលើដោយល្បឿនដើម $0.9\ \text{m/s}$។ គេសន្មតថាក្នុងប្រព័ន្ធចលនានេះមានកម្លាំងកកិត $2$ ដងនៃល្បឿនដែលកំពុងមានក្នុងចលនានិង $g=9.76\ \text{m/s}^2$។ រកសមីការនៃបម្លាស់ទី $x(t)$។ ¦ If we hang a mass of $0.25\ \text{kg}$ at the end of a spring, we see the spring stretch by $61\ \text{cm}$. From the equilibrium position a force sends the mass upwards with the initial speed $0.9\ \text{m/s}$. Suppose that in this motion the force of friction is $2$ times the speed at each moment, and $g=9.76\ \text{m/s}^2$. Find the equation of the displacement $x(t)$.
ans តាមច្បាប់ហ៊ុក៖ $mg=kS$ ¦ By Hooke's law: $mg=kS$
L k=\frac{mg}{S}=\frac{0.25\times9.76}{0.61}=4\ \text{N/m}
p សមីការឌីផេរ៉ង់ស្យែលនៃចលនានេះគឺ ¦ The differential equation of this motion is
p $0.25\frac{d^2x}{dt^2}=-4x-2\frac{dx}{dt}$ ឬ $\frac{d^2x}{dt^2}+8\frac{dx}{dt}+16x=0$ ដែលមានលក្ខខណ្ឌដើម ¦ $0.25\frac{d^2x}{dt^2}=-4x-2\frac{dx}{dt}$ or $\frac{d^2x}{dt^2}+8\frac{dx}{dt}+16x=0$ with the initial conditions
L x(0)=0 ; x'(0)=-0.9
p គេបានសមីការសម្គាល់នៃសមីការ $x''+8x'+16x=0$ គឺ ¦ The characteristic equation of the equation $x''+8x'+16x=0$ is
p $\lambda^2+8\lambda+16=0$ ឬ $(\lambda+4)^2=0$ នាំឱ្យ $\lambda_1=\lambda_2=-4$ ¦ $\lambda^2+8\lambda+16=0$ or $(\lambda+4)^2=0$, which gives $\lambda_1=\lambda_2=-4$
p ចម្លើយទូទៅនៃសមីការឌីផេរ៉ង់ស្យែលគឺ ¦ The general solution of the differential equation is
L x(t)=Ae^{-4t}+Bte^{-4t}
l $x(0)=0$៖ $A=0$ ¦ $x(0)=0$: $A=0$
p $x'(t)=-4Ae^{-4t}+Be^{-4t}-4Bte^{-4t}$ និង $x'(0)=-0.9$៖ ¦ $x'(t)=-4Ae^{-4t}+Be^{-4t}-4Bte^{-4t}$ and $x'(0)=-0.9$:
l $-0.9=-4A+B$ នាំឱ្យ $B=-0.9$ ¦ $-0.9=-4A+B$ gives $B=-0.9$
p ដូចនេះ $x(t)=-0.9te^{-4t}$ ឬ $x(t)=-\frac{9}{10}te^{-4t}$។ ¦ So $x(t)=-0.9te^{-4t}$ or $x(t)=-\frac{9}{10}te^{-4t}$.
// book: the displacement x'(t)
do - គេព្យួរម៉ាស $m=0.5\ \text{kg}$ នៅចុងរ៉ឺសរមួយដែលមានប្រវែង $0.5\ \text{m}$។ ក្នុងទីតាំងលំនឹងរ៉ឺសរមានប្រវែង $0.82\ \text{m}$។ គេរុញម៉ាសទៅលើឃ្លាតពីទីតាំងលំនឹង $0.2\ \text{m}$ រួចគេលែងឱ្យម៉ាសមានចលនា។ ប្រព័ន្ធចលនានេះឋិតក្នុងមជ្ឈដ្ឋានមានកម្លាំងកកិតស្មើនឹងល្បឿនដែលកំពុងចលនា (ក្នុងទឹក)។ រកសមីការបម្លាស់ទី $x(t)$។ ¦ A mass $m=0.5\ \text{kg}$ hangs at the end of a spring that is $0.5\ \text{m}$ long. In the equilibrium position the spring is $0.82\ \text{m}$ long. The mass is pushed up $0.2\ \text{m}$ from the equilibrium position, then let go. The motion is in a medium (water) where the force of friction equals the speed at each moment. Find the equation of the displacement $x(t)$.
sum • សមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ អូម៉ូសែនមានរាងទូទៅ $y''+by'+cy=0$ មានសមីការ $\lambda^2+b\lambda+c=0$ ជាសមីការសម្គាល់។ ¦ • A homogeneous linear differential equation of order $2$ has the general form $y''+by'+cy=0$; the equation $\lambda^2+b\lambda+c=0$ is its characteristic equation. || • សមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ មិនអូម៉ូសែនមានរាងទូទៅ $y''+by'+cy=p(x)$ $(E)$ ដែល $p(x)\ne0$។ ចម្លើយទូទៅនៃសមីការ $(E)$ គឺ $y=y_c+y_p$ ដែល $y_c$ ជាចម្លើយទូទៅនៃសមីការ $y''+by'+cy=0$ និង $y_p$ ជាចម្លើយពិសេសនៃ $(E)$។ ¦ • A non-homogeneous linear differential equation of order $2$ has the general form $y''+by'+cy=p(x)$ $(E)$, where $p(x)\ne0$. The general solution of the equation $(E)$ is $y=y_c+y_p$, where $y_c$ is the general solution of the equation $y''+by'+cy=0$ and $y_p$ is a particular solution of $(E)$.
q
* ផ្ទៀងផ្ទាត់ថាអនុគមន៍ $f$ ជាចម្លើយនៃសមីការឌីផេរ៉ង់ស្យែលដែលគេឱ្យនៅខាងស្តាំ៖ ¦ Check that the function $f$ is a solution of the differential equation given on the right:
- $f(x)=(2x+1)e^{-x}$ , $y''+2y'+y=0$
- $f(x)=e^{-x}\sin x$ , $y''+2y'+2y=0$
- $f(x)=Ae^x+Bxe^x$ , $y''-2y'+y=0$ ដែល $A$ និង $B$ ជាចំនួនថេរណាមួយក៏បាន។ ¦ $f(x)=Ae^x+Bxe^x$ , $y''-2y'+y=0$, where $A$ and $B$ are any constants.
* ដោះស្រាយសមីការ៖ ¦ Solve the equations:
- $2y''-3y'+y=0$
- $-4y''+7y'+2y=0$
- $y''-2y'=0$
- $y''-3y'+3y=0$
- $2y''+3y'-2y=0$
- $y''-3y'+y=0$
* ក្នុងករណីនីមួយៗខាងក្រោម គេឱ្យ $f$ ជាអនុគមន៍កំណត់លើ $\mathbb{R}$។ រកសមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែលំដាប់ទី $2$ អូម៉ូសែនដែលមានអនុគមន៍ $f$ ជាចម្លើយ ¦ In each case below, $f$ is a function defined on $\mathbb{R}$. Find the homogeneous linear differential equation of order $2$ that has the function $f$ as a solution
- $f(x)=(x+1)e^{-2x}$
- $f(x)=2e^{-x}+3e^{3x}$
- $f(x)=(2\cos3x-3\sin3x)e^x$
* ដោះស្រាយសមីការឌីផេរ៉ង់ស្យែលមានលក្ខខណ្ឌដើម ¦ Solve the differential equations with the initial conditions
- $y''-y=0$ , $y(0)=1$ , $y'(0)=-2$
- $y''-2y'+3y=0$ , $y(0)=2$ , $y'(0)=1$
- $y''+y=0$ , $y\left(\frac{\pi}{2}\right)=3$ , $y'\left(\frac{\pi}{2}\right)=2$
- $y''-3y'+2y=0$ , $y(1)=1$ , $y'(1)=3$
* គេមានសមីការឌីផេរ៉ង់ស្យែល $y''-4y'+2y=4$ $(E)$។ ¦ We have the differential equation $y''-4y'+2y=4$ $(E)$.
- រកអនុគមន៍ថេរ $k$ ដែលជាចម្លើយពិសេសនៃ $(E)$ ¦ Find the constant function $k$ that is a particular solution of $(E)$
- ដោះស្រាយសមីការ $y''-4y'+2y=4$ ¦ Solve the equation $y''-4y'+2y=4$
- រកចម្លើយពិសេសនៃ $(E)$ ដែលផ្ទៀងផ្ទាត់លក្ខខណ្ឌដើម $y(0)=2\sqrt{2}$ , $y'(0)=0$។ ¦ Find the particular solution of $(E)$ that satisfies the initial conditions $y(0)=2\sqrt{2}$ , $y'(0)=0$.
* គេមានសមីការឌីផេរ៉ង់ស្យែល $y''+3y'=5$ $(E)$ ¦ We have the differential equation $y''+3y'=5$ $(E)$
- រកឫសនៃសមីការសម្គាល់នៃសមីការ $(E)$ ¦ Find the roots of the characteristic equation of the equation $(E)$
- រកអនុគមន៍ $g$ ដែល $g(x)=Ax$ ជាចម្លើយពិសេសនៃសមីការ $(E)$ ¦ Find the function $g$ such that $g(x)=Ax$ is a particular solution of the equation $(E)$
- ដោះស្រាយសមីការ $y''+3y'=5$ ¦ Solve the equation $y''+3y'=5$
- រកចម្លើយពិសេសនៃសមីការ កាលណា $y(0)=e^3$ , $y'(1)=\frac{2}{3}$។ ¦ Find the particular solution of the equation when $y(0)=e^3$ , $y'(1)=\frac{2}{3}$.
* គេមានសមីការឌីផេរ៉ង់ស្យែល $-y''+2y'+4y=-2\cos2x$ $(E)$ ¦ We have the differential equation $-y''+2y'+4y=-2\cos2x$ $(E)$
- ដោះស្រាយសមីការ $-y''+2y'+4y=0$ $(E')$ ¦ Solve the equation $-y''+2y'+4y=0$ $(E')$
- រកចំនួនពិត $a$ និង $b$ ដែលអនុគមន៍ $g$ កំណត់លើ $\mathbb{R}$ ដោយ $g(x)=a\cos2x+b\sin2x$ ជាចម្លើយពិសេសនៃ $(E)$ ¦ Find the real numbers $a$ and $b$ such that the function $g$ defined on $\mathbb{R}$ by $g(x)=a\cos2x+b\sin2x$ is a particular solution of $(E)$
- បង្ហាញថា $h=f+g$ ជាចម្លើយទូទៅនៃ $(E)$ បើ $f$ ជាចម្លើយនៃ $(E')$ ¦ Show that $h=f+g$ is the general solution of $(E)$ if $f$ is the solution of $(E')$
- រក $h$ ដែល $h(0)=0$ និង $h'(0)=0$។ ¦ Find $h$ such that $h(0)=0$ and $h'(0)=0$.
* ដោះស្រាយសមីការឌីផេរ៉ង់ស្យែល៖ ¦ Solve the differential equations:
- $y''-3y'+5y=4x^3-2x$
- $y''-2y'+4y=e^x$
- $y''+4y=-2$ , $y\left(\frac{\pi}{8}\right)=\frac{1}{2}$ , $y'\left(\frac{\pi}{8}\right)=2$
- $5y''+y'=-6x$ , $y(0)=0$ , $y'(0)=-10$
* ចល័តមួយផ្លាស់ទីជាបន្ទាត់ត្រង់នៅលើអ័ក្ស $(Ox)$។ នៅខណៈពេល $t$ ចល័តមកដល់ចំណុចដែលមានអាប់ស៊ីស $x$ ដោយល្បឿន $x'$ និងសំទុះ $x''$។ គេដឹងថា $x''+x'+x=0$ និងនៅខណៈដើម $t=0$ ចល័តនេះនៅត្រង់គល់ $O$ ដោយមានល្បឿនដើម $2\ \text{m/s}$។ ¦ A moving point travels in a straight line on the axis $(Ox)$. At the time $t$ it reaches the point with abscissa $x$ with the velocity $x'$ and the acceleration $x''$. We know that $x''+x'+x=0$, and at the start $t=0$ the moving point is at the origin $O$ with the initial speed $2\ \text{m/s}$.
- រកសមីការនៃចលនានេះ $x(t)$។ ¦ Find the equation of this motion $x(t)$.
- គណនាល្បឿននិងសំទុះរបស់ចល័ត កាលណាវាឆ្លងកាត់ចំណុច $O$ ម្តងទៀតនៅលើកទី $1$។ ¦ Find the velocity and the acceleration of the moving point when it passes through the point $O$ again for the first time (time number $1$).
* បើគេប្រើកម្លាំង $400\ \text{N}$ ទាញរ៉ឺសរមួយនោះរ៉ឺសរលូតបានប្រវែង $2\ \text{m}$។ គេព្យួរម៉ាស $50\ \text{kg}$ នៅខាងចុងរ៉ឺសរនេះ គេឱ្យម៉ាសមានចលនាចេញពីទីតាំងលំនឹងដោយល្បឿន $10\ \text{m/s}$ រត់ទៅលើ។ រកសមីការនៃចលនានេះ។ ¦ If a spring is pulled with a force of $400\ \text{N}$, it stretches by $2\ \text{m}$. A mass of $50\ \text{kg}$ hangs at the end of this spring. The mass is made to move upwards from the equilibrium position with the speed $10\ \text{m/s}$. Find the equation of this motion.
qc
* ដោះស្រាយសមីការឌីផេរ៉ង់ស្យែល ¦ Solve the differential equations
- $y'-3y=3x+2$
- $xy'-y=1-\ln x$
- $y'+2y=e^{-2x}$
- $y'+y=2e^x$
- $y'+y=\cos x+\sin x$
- $y'+2y=2x^2-3$
- $y'+5y=20$ , $y(0)=2$
- $y'+y=1$ , $y(0)=0$
* គេមានសមីការឌីផេរ៉ង់ស្យែល $y''-3y'+2y=2x^2-5x+3$ $(E)$។ ¦ We have the differential equation $y''-3y'+2y=2x^2-5x+3$ $(E)$.
- រកពហុធាដឺក្រេទី $2$ $P(x)$ ជាចម្លើយពិសេសនៃ $(E)$ ¦ Find the polynomial of degree $2$, $P(x)$, that is a particular solution of $(E)$
- បង្ហាញថា $f$ ជាចម្លើយទូទៅនៃ $(E)$ បើ $h=f-P$ ជាចម្លើយទូទៅនៃសមីការ $y''-3y'+2y=0$ $(E')$។ ¦ Show that $f$ is the general solution of $(E)$ if $h=f-P$ is the general solution of the equation $y''-3y'+2y=0$ $(E')$.
- ដោះស្រាយសមីការ $(E')$ រួចទាញរកអនុគមន៍ $f$ ជាចម្លើយទូទៅនៃ $(E)$។ ¦ Solve the equation $(E')$, then find the function $f$, the general solution of $(E)$.
- រកចម្លើយ $f$ មួយនៃ $(E)$ ដែលខ្សែកោង $(C)$ តាងអនុគមន៍ $f$ កាត់តាមចំណុចគល់កូអរដោនេ ហើយប៉ះនឹងបន្ទាត់ដែលស្របនឹងអ័ក្សអាប់ស៊ីសត្រង់ចំណុចនោះ។ ¦ Find the solution $f$ of $(E)$ whose curve $(C)$ passes through the origin of the coordinates and touches a line parallel to the $x$-axis at that point.
* គេមានសមីការឌីផេរ៉ង់ស្យែល $y''+9y=2\cos x$ $(E)$។ គេតាង $y=Z+k\cos x$ ដែល $Z$ ជាអនុគមន៍នៃ $x$ និង $k$ ជាចំនួនពិតថេរ។ ¦ We have the differential equation $y''+9y=2\cos x$ $(E)$. Let $y=Z+k\cos x$, where $Z$ is a function of $x$ and $k$ is a real constant.
- រក $k$ ដែល $Z$ ជាចម្លើយនៃសមីការ $Z''+9Z=0$ កាលណា $y=Z+k\cos x$ ជាចម្លើយនៃសមីការ $(E)$។ ¦ Find $k$ such that $Z$ is a solution of the equation $Z''+9Z=0$ when $y=Z+k\cos x$ is a solution of the equation $(E)$.
- ដោះស្រាយសមីការ $Z''+9Z=0$ រួចទាញរកចម្លើយទូទៅនៃសមីការ $(E)$។ ¦ Solve the equation $Z''+9Z=0$, then find the general solution of the equation $(E)$.
- រកចម្លើយមួយនៃ $(E)$ ដែលផ្ទៀងផ្ទាត់ $y(0)=0$ , $y'(\pi)=3$។ ¦ Find the solution of $(E)$ that satisfies $y(0)=0$ , $y'(\pi)=3$.
* គេឱ្យសមីការឌីផេរ៉ង់ស្យែល $y''+y=\sin x$ $(E)$ ¦ We have the differential equation $y''+y=\sin x$ $(E)$
- រកចំនួនពិត $\alpha$ ដែលអនុគមន៍ $\varphi$ កំណត់លើ $\mathbb{R}$ ដោយ $\varphi(x)=\alpha x\cos x$ ជាចម្លើយនៃ $(E)$។ ¦ Find the real number $\alpha$ such that the function $\varphi$ defined on $\mathbb{R}$ by $\varphi(x)=\alpha x\cos x$ is a solution of $(E)$.
- បង្ហាញថា $f$ ជាចម្លើយទូទៅនៃ $(E)$ កាលណា $(f-\varphi)''+(f-\varphi)=0$។ ¦ Show that $f$ is the general solution of $(E)$ when $(f-\varphi)''+(f-\varphi)=0$.
- ដោះស្រាយសមីការ៖ $y''+y=0$។ ទាញរកចម្លើយទូទៅ $f$ នៃ $(E)$។ ¦ Solve the equation: $y''+y=0$. Then find the general solution $f$ of $(E)$.
* ដោះស្រាយសមីការ ¦ Solve the equations
- $y''+4y'+5y=35e^{-4x}$ , $y(0)=-3$ , $y'(0)=1$
- $y''-2y'+5y=10\cos x$
- $y''+4y=\sin x$ , $y(0)=1$ , $y'(0)=2$
* គេយកទឹកមួយកំសៀវដែលទើបនឹងដាំពុះមានសីតុណ្ហភាព $100^\circ\text{C}$ មកដាក់ក្នុងបន្ទប់មួយដែលមានសីតុណ្ហភាព $20^\circ\text{C}$។ គេដឹងថា $20$ នាទីក្រោយមក សីតុណ្ហភាពទឹកថយចុះនៅត្រឹម $60^\circ\text{C}$។ តើក្នុងរយៈពេលប៉ុន្មាននាទីដែលសីតុណ្ហភាពទឹកថយចុះពី $60^\circ\text{C}$ មក $30^\circ\text{C}$។ ¦ A kettle of water that has just boiled has a temperature of $100^\circ\text{C}$. It is put in a room with a temperature of $20^\circ\text{C}$. After $20$ minutes the temperature of the water has gone down to $60^\circ\text{C}$. How many minutes does it take for the temperature of the water to go down from $60^\circ\text{C}$ to $30^\circ\text{C}$?
* នៅពេលដែលកាំរស្មីចាំងពន្លឺទៅលើផ្ទៃនៃអង្គធាតុរាវមួយ នោះបរិមាណពន្លឺត្រូវបានអង្គធាតុរាវស្រូបយកអស់មួយចំនួន។ គេដឹងថា បរិមាណពន្លឺ $dy$ ដែលអង្គធាតុរាវស្រូបយកសមាមាត្រទៅនឹងផលគុណនៃប្រវែងជម្រៅ $dx$ ដែលកាំពន្លឺទៅដល់នឹងបរិមាណពន្លឺ $y$ ដែលនៅសល់ត្រង់ផ្ទៃដែលកាំពន្លឺប៉ះ។ រកបរិមាណពន្លឺដែលនៅសល់ត្រង់ជម្រៅ $x$ បើគេដឹងថាបរិមាណពន្លឺដែលមានពីដំបូងគឺ $y_0$។ ¦ When light rays shine on the surface of a liquid, the liquid takes in a part of the light. The amount of light $dy$ that the liquid takes in is proportional to the product of the depth $dx$ that the ray reaches and the amount of light $y$ left at the surface that the ray meets. Find the amount of light left at the depth $x$ if the first amount of light is $y_0$.
@f3
* នៅពេលភ្លៀងធ្លាក់ តំណក់ទឹកភ្លៀងដែលធ្លាក់ចុះមកត្រូវរងនូវកម្លាំងទប់នៃខ្យល់ បើមិនដូចនេះទេ មនុស្សនឹងអាចស្លាប់ដោយសារតំណក់ទឹកភ្លៀងនៅរៀងរាល់រដូវវស្សា។ គេដឹងថាកម្លាំងទល់នៃខ្យល់សមាមាត្រនឹងល្បឿននៃទឹកភ្លៀងដែលកំពុងធ្លាក់ ហើយគ្មានកម្លាំងផ្សេងទៀតមានអំពើលើតំណក់ទឹកភ្លៀង និងទឹកភ្លៀងធ្លាក់ចុះត្រង់ទៅផែនដី។ រកល្បឿនរបស់តំណក់ទឹកភ្លៀងនៅខណៈពេល $t$ បើគេដឹងថា តំណក់ទឹកភ្លៀងមានម៉ាស $m$ និងល្បឿនដើម $v_0=0$។ ¦ When it rains, the falling drops are held back by the force of the air. If not, people could be killed by rain drops every rainy season. The force of the air is proportional to the speed of the falling rain, no other force acts on the rain drop, and the rain falls straight down to the earth. Find the speed of the rain drop at the time $t$ if the rain drop has the mass $m$ and the initial speed $v_0=0$.
@f4
* គេភ្ជាប់ម៉ាស $1\ \text{kg}$ នៅខាងចុងនៃរ៉ឺសរ ដែលមានមេគុណថេរកម្រាញ $16\ \text{N/m}$។ ប្រព័ន្ធនៃចលនារ៉ឺសរធ្វើនៅក្នុងអង្គធាតុរាវដែលមានកម្លាំងកកិតស្មើនឹង $10$ ដងនៃល្បឿនដែលមានក្នុងខណៈនោះ។ រកសមីការនៃចលនា បើ៖ ¦ A mass of $1\ \text{kg}$ is fixed at the end of a spring with the stiffness constant $16\ \text{N/m}$. The spring moves in a liquid where the force of friction equals $10$ times the speed at each moment. Find the equation of the motion if:
- គេលែងម៉ាសឱ្យចេញពីចំណុចនៅខាងក្រោមទីតាំងលំនឹងប្រវែង $1\ \text{m}$។ ¦ The mass is let go from a point $1\ \text{m}$ below the equilibrium position.
- គេលែងម៉ាសឱ្យចេញពីចំណុចនៅខាងក្រោមទីតាំងលំនឹងប្រវែង $1\ \text{m}$ ដោយឱ្យល្បឿនរត់ឡើងលើ $12\ \text{m/s}$។ ¦ The mass is let go from a point $1\ \text{m}$ below the equilibrium position with a speed of $12\ \text{m/s}$ upwards.
`({f1,f2,f3,f4}));
}

;
/* ---------- Answers to grade 12, chapter 5 lesson 2 and the exercises of the chapter, book 12a pages 112-132 ---------- */
answers('g12-second-order',MA`
do
*
k1 $3y''-10y'+3y=0$៖ ¦ $3y''-10y'+3y=0$:
L 3\lambda^2-10\lambda+3=0 ; \Delta'=25-9=16 ; \lambda_1=\frac{5-4}{3}=\frac{1}{3} ; \lambda_2=\frac{5+4}{3}=3
l ដូចនេះ $y=Ae^{\frac{x}{3}}+Be^{3x}$ ¦ So $y=Ae^{\frac{x}{3}}+Be^{3x}$
p $y''-2y'=0$៖ ¦ $y''-2y'=0$:
l $\lambda^2-2\lambda=0$ នាំឱ្យ $\lambda_1=0$ , $\lambda_2=2$ ¦ $\lambda^2-2\lambda=0$ gives $\lambda_1=0$ , $\lambda_2=2$
l ដូចនេះ $y=A+Be^{2x}$ ¦ So $y=A+Be^{2x}$
k2 $\lambda^2-2\lambda-3=0$ នាំឱ្យ $\lambda_1=-1$ , $\lambda_2=3$ ¦ $\lambda^2-2\lambda-3=0$ gives $\lambda_1=-1$ , $\lambda_2=3$
L y=Ae^{-x}+Be^{3x} ; y'=-Ae^{-x}+3Be^{3x}
l $y(0)=-1$៖ $A+B=-1$ ¦ $y(0)=-1$: $A+B=-1$
l $y'(1)=\frac{1}{e}$៖ $-Ae^{-1}+3Be^3=e^{-1}$ ¦ $y'(1)=\frac{1}{e}$: $-Ae^{-1}+3Be^3=e^{-1}$
l គុណនឹង $e$៖ $-A+3Be^4=1$ ¦ Multiply by $e$: $-A+3Be^4=1$
l បូកអង្គនិងអង្គ៖ $B(1+3e^4)=0$ នាំឱ្យ $B=0$ , $A=-1$ ¦ Add side by side: $B(1+3e^4)=0$ gives $B=0$ , $A=-1$
l ដូចនេះ $y=-e^{-x}$ ¦ So $y=-e^{-x}$
*
l $4\lambda^2-4\lambda+1=0$ ឬ $(2\lambda-1)^2=0$ នាំឱ្យ $\lambda_1=\lambda_2=\frac{1}{2}$ ¦ $4\lambda^2-4\lambda+1=0$ or $(2\lambda-1)^2=0$ gives $\lambda_1=\lambda_2=\frac{1}{2}$
L y=Axe^{\frac{x}{2}}+Be^{\frac{x}{2}} ; y'=Ae^{\frac{x}{2}}+\frac{1}{2}Axe^{\frac{x}{2}}+\frac{1}{2}Be^{\frac{x}{2}}
l $y(0)=-3$៖ $B=-3$ ¦ $y(0)=-3$: $B=-3$
l $y'(0)=2$៖ $A+\frac{1}{2}B=2$ នាំឱ្យ $A=\frac{7}{2}$ ¦ $y'(0)=2$: $A+\frac{1}{2}B=2$ gives $A=\frac{7}{2}$
l ដូចនេះ $y=\left(\frac{7}{2}x-3\right)e^{\frac{x}{2}}$ ¦ So $y=\left(\frac{7}{2}x-3\right)e^{\frac{x}{2}}$
*
l $\lambda^2+4\lambda+8=0$ , $\Delta'=4-8=-4=4i^2$ ¦ $\lambda^2+4\lambda+8=0$ , $\Delta'=4-8=-4=4i^2$
l $\lambda_1=-2-2i$ , $\lambda_2=-2+2i$
L y=e^{-2x}(C\cos2x+D\sin2x)
p $y'=-2e^{-2x}(C\cos2x+D\sin2x)$
L \quad+e^{-2x}(-2C\sin2x+2D\cos2x)
l $y(0)=1$៖ $C=1$ ¦ $y(0)=1$: $C=1$
l $y'(0)=2$៖ $-2C+2D=2$ នាំឱ្យ $D=2$ ¦ $y'(0)=2$: $-2C+2D=2$ gives $D=2$
l ដូចនេះ $y=e^{-2x}(\cos2x+2\sin2x)$ ¦ So $y=e^{-2x}(\cos2x+2\sin2x)$
*
k1 រក $y_p=ax+b$ , $y_p'=a$ , $y_p''=0$ ¦ Look for $y_p=ax+b$ , $y_p'=a$ , $y_p''=0$
L 4a+4(ax+b)=-4x ; 4ax+4a+4b=-4x
l $\begin{cases}4a=-4\\4a+4b=0\end{cases}$ នាំឱ្យ $a=-1$ , $b=1$ ¦ $\begin{cases}4a=-4\\4a+4b=0\end{cases}$ gives $a=-1$ , $b=1$
l ដូចនេះ $y_p=-x+1$ ¦ So $y_p=-x+1$
k2 $\lambda^2+4\lambda+4=0$ មានឫសឌុប $\lambda=-2$ ¦ $\lambda^2+4\lambda+4=0$ has the double root $\lambda=-2$
L y=(Ax+B)e^{-2x}-x+1 ; y'=(A-2Ax-2B)e^{-2x}-1
l $y(0)=2$៖ $B+1=2$ នាំឱ្យ $B=1$ ¦ $y(0)=2$: $B+1=2$ gives $B=1$
l $y'(0)=-2$៖ $A-2B-1=-2$ នាំឱ្យ $A=1$ ¦ $y'(0)=-2$: $A-2B-1=-2$ gives $A=1$
l ដូចនេះ $y=(x+1)e^{-2x}-x+1$ ¦ So $y=(x+1)e^{-2x}-x+1$
*
L k=\frac{mg}{S}=\frac{0.75\times9.6}{0.1}=72\ \text{N/m}
p ចលនាគ្មានកម្លាំងកកិត៖ ¦ Motion without friction:
l $x''+\frac{72}{0.75}x=0$ ឬ $x''+96x=0$ ¦ $x''+\frac{72}{0.75}x=0$ or $x''+96x=0$
l $\lambda^2+96=0$ នាំឱ្យ $\lambda=\pm4\sqrt{6}\,i$ ¦ $\lambda^2+96=0$ gives $\lambda=\pm4\sqrt{6}\,i$
L x(t)=A\cos4\sqrt{6}t+B\sin4\sqrt{6}t
p នៅ $t=0$ វត្ថុនៅខាងលើទីតាំងលំនឹង ($x\lt0$) ហើយគេគ្រាន់តែលែងវា៖ $x(0)=-0.25$ , $x'(0)=0$ ¦ At $t=0$ the object is above the equilibrium position ($x\lt0$) and it is only let go: $x(0)=-0.25$ , $x'(0)=0$
l $A=-0.25$ , $4\sqrt{6}B=0$ នាំឱ្យ $B=0$ ¦ $A=-0.25$ , $4\sqrt{6}B=0$ gives $B=0$
l ដូចនេះ $x(t)=-\frac{1}{4}\cos4\sqrt{6}t$ ¦ So $x(t)=-\frac{1}{4}\cos4\sqrt{6}t$
*
p រ៉ឺសរលូតបាន $S=0.82-0.5=0.32\ \text{m}$ ¦ The spring stretches by $S=0.82-0.5=0.32\ \text{m}$
p ក្នុងសៀវភៅមិនបានឱ្យ $g$ ទេ។ យក $g=9.6\ \text{m/s}^2$ ដូចប្រតិបត្តិមុន៖ ¦ The book does not give $g$. Take $g=9.6\ \text{m/s}^2$ as in the practice before:
L k=\frac{mg}{S}=\frac{0.5\times9.6}{0.32}=15\ \text{N/m}
p កម្លាំងកកិតស្មើនឹងល្បឿន ($\mu=1$)៖ ¦ The friction equals the speed ($\mu=1$):
L 0.5x''=-15x-x' ; x''+2x'+30x=0
l $\lambda^2+2\lambda+30=0$ , $\Delta'=1-30=-29$
l $\lambda=-1\pm\sqrt{29}\,i$
L x(t)=e^{-t}(C\cos\sqrt{29}t+D\sin\sqrt{29}t)
l $x(0)=-0.2$៖ $C=-0.2$ ¦ $x(0)=-0.2$: $C=-0.2$
l $x'(0)=0$៖ $-C+\sqrt{29}D=0$ នាំឱ្យ $D=-\frac{0.2}{\sqrt{29}}$ ¦ $x'(0)=0$: $-C+\sqrt{29}D=0$ gives $D=-\frac{0.2}{\sqrt{29}}$
p ដូចនេះ ¦ So
L \small x(t)=-0.2e^{-t}\left(\cos\sqrt{29}t+\frac{1}{\sqrt{29}}\sin\sqrt{29}t\right)
q
*
k1 
L f'(x)=2e^{-x}-(2x+1)e^{-x}=(1-2x)e^{-x} ; f''(x)=-2e^{-x}-(1-2x)e^{-x}=(2x-3)e^{-x}
p $f''+2f'+f$
L =(2x-3+2-4x+2x+1)e^{-x}=0
k2 
L f'(x)=e^{-x}(\cos x-\sin x) ; f''(x)=-2e^{-x}\cos x
p $f''+2f'+2f$
L \small=e^{-x}(-2\cos x+2\cos x-2\sin x+2\sin x) ; =0
k3 
L f'(x)=(A+B+Bx)e^x ; f''(x)=(A+2B+Bx)e^x
p $f''-2f'+f$
L \small=(A+2B+Bx-2A-2B-2Bx+A+Bx)e^x ; =0
p ដូចនេះ $f$ ជាចម្លើយនៃសមីការនៅខាងស្តាំក្នុងករណីនីមួយៗ។ ¦ So in each case $f$ is a solution of the equation on the right.
*
p $A,\ B,\ C,\ D$ ជាចំនួនថេរណាមួយក៏បាន។ ¦ $A,\ B,\ C,\ D$ are any constants.
k1 $2\lambda^2-3\lambda+1=0$ នាំឱ្យ $\lambda_1=1$ , $\lambda_2=\frac{1}{2}$ ¦ $2\lambda^2-3\lambda+1=0$ gives $\lambda_1=1$ , $\lambda_2=\frac{1}{2}$
L y=Ae^x+Be^{\frac{x}{2}}
k2 $-4\lambda^2+7\lambda+2=0$ , $\Delta=49+32=81$ ¦ $-4\lambda^2+7\lambda+2=0$ , $\Delta=49+32=81$
l $\lambda_1=2$ , $\lambda_2=-\frac{1}{4}$
L y=Ae^{2x}+Be^{-{\frac{x}{4}}}
k3 $\lambda^2-2\lambda=0$ នាំឱ្យ $\lambda_1=0$ , $\lambda_2=2$ ¦ $\lambda^2-2\lambda=0$ gives $\lambda_1=0$ , $\lambda_2=2$
L y=A+Be^{2x}
k4 $\lambda^2-3\lambda+3=0$ , $\Delta=9-12=-3=3i^2$ ¦ $\lambda^2-3\lambda+3=0$ , $\Delta=9-12=-3=3i^2$
L \lambda=\frac{3}{2}\pm\frac{\sqrt{3}}{2}i ; \small y=e^{\frac{3x}{2}}\left(C\cos\frac{\sqrt{3}}{2}x+D\sin\frac{\sqrt{3}}{2}x\right)
k5 $2\lambda^2+3\lambda-2=0$ , $\Delta=9+16=25$ ¦ $2\lambda^2+3\lambda-2=0$ , $\Delta=9+16=25$
l $\lambda_1=\frac{1}{2}$ , $\lambda_2=-2$
L y=Ae^{\frac{x}{2}}+Be^{-2x}
k6 $\lambda^2-3\lambda+1=0$ , $\Delta=9-4=5$ ¦ $\lambda^2-3\lambda+1=0$ , $\Delta=9-4=5$
L \lambda=\frac{3\pm\sqrt{5}}{2} ; y=Ae^{\frac{3+\sqrt{5}}{2}x}+Be^{\frac{3-\sqrt{5}}{2}x}
*
k1 $f(x)=xe^{-2x}+e^{-2x}$៖ ឫសឌុប $\lambda=-2$ ¦ $f(x)=xe^{-2x}+e^{-2x}$: double root $\lambda=-2$
l $(\lambda+2)^2=0$ ឬ $\lambda^2+4\lambda+4=0$ ¦ $(\lambda+2)^2=0$ or $\lambda^2+4\lambda+4=0$
l ដូចនេះ $y''+4y'+4y=0$ ¦ So $y''+4y'+4y=0$
k2 ឫស $\lambda_1=-1$ , $\lambda_2=3$ ¦ Roots $\lambda_1=-1$ , $\lambda_2=3$
l $(\lambda+1)(\lambda-3)=0$ ឬ $\lambda^2-2\lambda-3=0$ ¦ $(\lambda+1)(\lambda-3)=0$ or $\lambda^2-2\lambda-3=0$
l ដូចនេះ $y''-2y'-3y=0$ ¦ So $y''-2y'-3y=0$
k3 $\alpha=1$ , $\beta=3$៖ ឫស $\lambda=1\pm3i$ ¦ $\alpha=1$ , $\beta=3$: roots $\lambda=1\pm3i$
l $\lambda_1+\lambda_2=2$ , $\lambda_1\lambda_2=1+9=10$
l ដូចនេះ $y''-2y'+10y=0$ ¦ So $y''-2y'+10y=0$
*
k1 $\lambda^2-1=0$ នាំឱ្យ $\lambda=\pm1$ ¦ $\lambda^2-1=0$ gives $\lambda=\pm1$
L y=Ae^x+Be^{-x} ; y'=Ae^x-Be^{-x}
l $\begin{cases}A+B=1\\A-B=-2\end{cases}$ នាំឱ្យ $A=-\frac{1}{2}$ , $B=\frac{3}{2}$ ¦ $\begin{cases}A+B=1\\A-B=-2\end{cases}$ gives $A=-\frac{1}{2}$ , $B=\frac{3}{2}$
l ដូចនេះ $y=-\frac{1}{2}e^x+\frac{3}{2}e^{-x}$ ¦ So $y=-\frac{1}{2}e^x+\frac{3}{2}e^{-x}$
k2 $\lambda^2-2\lambda+3=0$ , $\Delta'=1-3=-2$ , $\lambda=1\pm\sqrt{2}\,i$ ¦ $\lambda^2-2\lambda+3=0$ , $\Delta'=1-3=-2$ , $\lambda=1\pm\sqrt{2}\,i$
L y=e^x(C\cos\sqrt{2}x+D\sin\sqrt{2}x)
l $y(0)=2$៖ $C=2$ ¦ $y(0)=2$: $C=2$
l $y'(0)=1$៖ $C+\sqrt{2}D=1$ នាំឱ្យ $D=-\frac{\sqrt{2}}{2}$ ¦ $y'(0)=1$: $C+\sqrt{2}D=1$ gives $D=-\frac{\sqrt{2}}{2}$
p ដូចនេះ ¦ So
L \small y=e^x\left(2\cos\sqrt{2}x-\frac{\sqrt{2}}{2}\sin\sqrt{2}x\right)
k3 $\lambda^2+1=0$ នាំឱ្យ $\lambda=\pm i$ ¦ $\lambda^2+1=0$ gives $\lambda=\pm i$
L y=C\cos x+D\sin x ; y'=-C\sin x+D\cos x
l $y\left(\frac{\pi}{2}\right)=D=3$ , $y'\left(\frac{\pi}{2}\right)=-C=2$
l ដូចនេះ $y=-2\cos x+3\sin x$ ¦ So $y=-2\cos x+3\sin x$
k4 $\lambda^2-3\lambda+2=0$ នាំឱ្យ $\lambda_1=1$ , $\lambda_2=2$ ¦ $\lambda^2-3\lambda+2=0$ gives $\lambda_1=1$ , $\lambda_2=2$
L y=Ae^x+Be^{2x} ; y'=Ae^x+2Be^{2x}
l $\begin{cases}Ae+Be^2=1\\Ae+2Be^2=3\end{cases}$ នាំឱ្យ $\begin{cases}Be^2=2\\Ae=-1\end{cases}$ ¦ $\begin{cases}Ae+Be^2=1\\Ae+2Be^2=3\end{cases}$ gives $\begin{cases}Be^2=2\\Ae=-1\end{cases}$
l $A=-e^{-1}$ , $B=2e^{-2}$
l ដូចនេះ $y=-e^{x-1}+2e^{2x-2}$ ¦ So $y=-e^{x-1}+2e^{2x-2}$
*
k1 $y=k$ , $y'=y''=0$៖ $2k=4$ នាំឱ្យ $k=2$ ¦ $y=k$ , $y'=y''=0$: $2k=4$ gives $k=2$
k2 $\lambda^2-4\lambda+2=0$ , $\Delta'=4-2=2$ , $\lambda=2\pm\sqrt{2}$ ¦ $\lambda^2-4\lambda+2=0$ , $\Delta'=4-2=2$ , $\lambda=2\pm\sqrt{2}$
L y=Ae^{(2+\sqrt{2})x}+Be^{(2-\sqrt{2})x}+2
k3 $y(0)=2\sqrt{2}$៖ $A+B=2\sqrt{2}-2$ ¦ $y(0)=2\sqrt{2}$: $A+B=2\sqrt{2}-2$
l $y'(0)=0$៖ $(2+\sqrt{2})A+(2-\sqrt{2})B=0$ ¦ $y'(0)=0$: $(2+\sqrt{2})A+(2-\sqrt{2})B=0$
L 2(A+B)+\sqrt{2}(A-B)=0 ; A-B=-\sqrt{2}(A+B)=2\sqrt{2}-4
l គេទាញបាន $A=2\sqrt{2}-3$ , $B=1$ ¦ We get $A=2\sqrt{2}-3$ , $B=1$
p ដូចនេះ ¦ So
L \small y=(2\sqrt{2}-3)e^{(2+\sqrt{2})x}+e^{(2-\sqrt{2})x}+2
*
k1 $\lambda^2+3\lambda=0$ នាំឱ្យ $\lambda_1=0$ , $\lambda_2=-3$ ¦ $\lambda^2+3\lambda=0$ gives $\lambda_1=0$ , $\lambda_2=-3$
k2 $g'(x)=A$ , $g''(x)=0$៖ $3A=5$ នាំឱ្យ $A=\frac{5}{3}$ ¦ $g'(x)=A$ , $g''(x)=0$: $3A=5$ gives $A=\frac{5}{3}$
l ដូចនេះ $g(x)=\frac{5}{3}x$ ¦ So $g(x)=\frac{5}{3}x$
k3 $y=C_1+C_2e^{-3x}+\frac{5}{3}x$ ($C_1$ , $C_2$ ជាចំនួនថេរ) ¦ $y=C_1+C_2e^{-3x}+\frac{5}{3}x$ ($C_1$ , $C_2$ are constants)
k4 
L y'=-3C_2e^{-3x}+\frac{5}{3}
l $y'(1)=\frac{2}{3}$៖ $-3C_2e^{-3}=-1$ នាំឱ្យ $C_2=\frac{e^3}{3}$ ¦ $y'(1)=\frac{2}{3}$: $-3C_2e^{-3}=-1$ gives $C_2=\frac{e^3}{3}$
l $y(0)=e^3$៖ $C_1+C_2=e^3$ នាំឱ្យ $C_1=\frac{2e^3}{3}$ ¦ $y(0)=e^3$: $C_1+C_2=e^3$ gives $C_1=\frac{2e^3}{3}$
l ដូចនេះ $y=\frac{2e^3}{3}+\frac{1}{3}e^{3-3x}+\frac{5}{3}x$ ¦ So $y=\frac{2e^3}{3}+\frac{1}{3}e^{3-3x}+\frac{5}{3}x$
*
k1 $-\lambda^2+2\lambda+4=0$ , $\Delta'=1+4=5$ , $\lambda=1\pm\sqrt{5}$ ¦ $-\lambda^2+2\lambda+4=0$ , $\Delta'=1+4=5$ , $\lambda=1\pm\sqrt{5}$
L y=Ae^{(1+\sqrt{5})x}+Be^{(1-\sqrt{5})x}
k2 
L g'(x)=-2a\sin2x+2b\cos2x ; g''(x)=-4a\cos2x-4b\sin2x
p $-g''+2g'+4g$
L \small=(8a+4b)\cos2x+(8b-4a)\sin2x ; =-2\cos2x
l $\begin{cases}8a+4b=-2\\8b-4a=0\end{cases}$ នាំឱ្យ $a=-\frac{1}{5}$ , $b=-\frac{1}{10}$ ¦ $\begin{cases}8a+4b=-2\\8b-4a=0\end{cases}$ gives $a=-\frac{1}{5}$ , $b=-\frac{1}{10}$
l $g(x)=-\frac{1}{5}\cos2x-\frac{1}{10}\sin2x$
k3 $h=f+g$ , $h'=f'+g'$ , $h''=f''+g''$ ¦ $h=f+g$ , $h'=f'+g'$ , $h''=f''+g''$
p $-h''+2h'+4h$
L \small=(-f''+2f'+4f)+(-g''+2g'+4g) ; =0-2\cos2x=-2\cos2x
l ដូចនេះ $h=f+g$ ជាចម្លើយទូទៅនៃ $(E)$ ព្រោះបើ $h$ ជាចម្លើយណាមួយនៃ $(E)$ នោះ $h-g$ ជាចម្លើយនៃ $(E')$ គឺ $h-g=f$។ ¦ So $h=f+g$ is the general solution of $(E)$, because if $h$ is any solution of $(E)$, then $h-g$ is a solution of $(E')$, that is $h-g=f$.
k4 $h(0)=0$៖ $A+B=\frac{1}{5}$ ¦ $h(0)=0$: $A+B=\frac{1}{5}$
l $h'(0)=0$៖ $(1+\sqrt{5})A+(1-\sqrt{5})B=\frac{1}{5}$ ¦ $h'(0)=0$: $(1+\sqrt{5})A+(1-\sqrt{5})B=\frac{1}{5}$
l គេទាញបាន $\sqrt{5}(A-B)=0$ នាំឱ្យ $A=B=\frac{1}{10}$ ¦ We get $\sqrt{5}(A-B)=0$, so $A=B=\frac{1}{10}$
p ដូចនេះ ¦ So
L \small h(x)=\frac{1}{10}\left(e^{(1+\sqrt{5})x}+e^{(1-\sqrt{5})x}\right) ; \small\quad-\frac{1}{5}\cos2x-\frac{1}{10}\sin2x
*
k1 $\lambda^2-3\lambda+5=0$ , $\Delta=9-20=-11$ , $\lambda=\frac{3}{2}\pm\frac{\sqrt{11}}{2}i$ ¦ $\lambda^2-3\lambda+5=0$ , $\Delta=9-20=-11$ , $\lambda=\frac{3}{2}\pm\frac{\sqrt{11}}{2}i$
p រក $y_p=ax^3+bx^2+cx+d$៖ ¦ Look for $y_p=ax^3+bx^2+cx+d$:
l $\begin{cases}5a=4\\5b-9a=0\\5c-6b+6a=-2\\5d-3c+2b=0\end{cases}$ $\begin{cases}a=\frac{4}{5}\\[.6em]b=\frac{36}{25}\\[.6em]c=\frac{46}{125}\\[.6em]d=-\frac{222}{625}\end{cases}$
p ដូចនេះ ¦ So
L \small y=e^{\frac{3x}{2}}\left(C\cos\frac{\sqrt{11}}{2}x+D\sin\frac{\sqrt{11}}{2}x\right) ; \small\quad+\frac{4}{5}x^3+\frac{36}{25}x^2+\frac{46}{125}x-\frac{222}{625}
k2 $\lambda^2-2\lambda+4=0$ , $\Delta'=1-4=-3$ , $\lambda=1\pm\sqrt{3}\,i$ ¦ $\lambda^2-2\lambda+4=0$ , $\Delta'=1-4=-3$ , $\lambda=1\pm\sqrt{3}\,i$
l រក $y_p=ae^x$៖ $a-2a+4a=1$ នាំឱ្យ $a=\frac{1}{3}$ ¦ Look for $y_p=ae^x$: $a-2a+4a=1$ gives $a=\frac{1}{3}$
p ដូចនេះ ¦ So
L \small y=e^x(C\cos\sqrt{3}x+D\sin\sqrt{3}x)+\frac{1}{3}e^x
k3 $\lambda^2+4=0$ , $\lambda=\pm2i$ , $y_p=-\frac{1}{2}$ ¦ $\lambda^2+4=0$ , $\lambda=\pm2i$ , $y_p=-\frac{1}{2}$
L y=C\cos2x+D\sin2x-\frac{1}{2} ; y'=-2C\sin2x+2D\cos2x
l ត្រង់ $x=\frac{\pi}{8}$៖ $\cos2x=\sin2x=\frac{\sqrt{2}}{2}$ ¦ At $x=\frac{\pi}{8}$: $\cos2x=\sin2x=\frac{\sqrt{2}}{2}$
l $\begin{cases}\frac{\sqrt{2}}{2}(C+D)=1\\[.6em]\sqrt{2}(D-C)=2\end{cases}$ នាំឱ្យ $C=0$ , $D=\sqrt{2}$ ¦ $\begin{cases}\frac{\sqrt{2}}{2}(C+D)=1\\[.6em]\sqrt{2}(D-C)=2\end{cases}$ gives $C=0$ , $D=\sqrt{2}$
l ដូចនេះ $y=\sqrt{2}\sin2x-\frac{1}{2}$ ¦ So $y=\sqrt{2}\sin2x-\frac{1}{2}$
k4 $5\lambda^2+\lambda=0$ នាំឱ្យ $\lambda_1=0$ , $\lambda_2=-\frac{1}{5}$ ¦ $5\lambda^2+\lambda=0$ gives $\lambda_1=0$ , $\lambda_2=-\frac{1}{5}$
p ដោយ $0$ ជាឫស រក $y_p=ax^2+bx$៖ ¦ Since $0$ is a root, look for $y_p=ax^2+bx$:
L 10a+2ax+b=-6x
l $a=-3$ , $b=30$
L y=A+Be^{-{\frac{x}{5}}}-3x^2+30x ; y'=-\frac{1}{5}Be^{-{\frac{x}{5}}}-6x+30
l $y'(0)=-10$៖ $-\frac{1}{5}B+30=-10$ នាំឱ្យ $B=200$ ¦ $y'(0)=-10$: $-\frac{1}{5}B+30=-10$ gives $B=200$
l $y(0)=0$៖ $A+B=0$ នាំឱ្យ $A=-200$ ¦ $y(0)=0$: $A+B=0$ gives $A=-200$
l ដូចនេះ $y=-200+200e^{-{\frac{x}{5}}}-3x^2+30x$ ¦ So $y=-200+200e^{-{\frac{x}{5}}}-3x^2+30x$
*
k1 $\lambda^2+\lambda+1=0$ , $\Delta=1-4=-3$ , $\lambda=-\frac{1}{2}\pm\frac{\sqrt{3}}{2}i$ ¦ $\lambda^2+\lambda+1=0$ , $\Delta=1-4=-3$ , $\lambda=-\frac{1}{2}\pm\frac{\sqrt{3}}{2}i$
L \small x(t)=e^{-{\frac{t}{2}}}\left(C\cos\frac{\sqrt{3}}{2}t+D\sin\frac{\sqrt{3}}{2}t\right)
l $x(0)=0$៖ $C=0$ ¦ $x(0)=0$: $C=0$
l $x'(0)=2$៖ $\frac{\sqrt{3}}{2}D=2$ នាំឱ្យ $D=\frac{4\sqrt{3}}{3}$ ¦ $x'(0)=2$: $\frac{\sqrt{3}}{2}D=2$ gives $D=\frac{4\sqrt{3}}{3}$
l ដូចនេះ $x(t)=\frac{4\sqrt{3}}{3}e^{-{\frac{t}{2}}}\sin\frac{\sqrt{3}}{2}t$ ¦ So $x(t)=\frac{4\sqrt{3}}{3}e^{-{\frac{t}{2}}}\sin\frac{\sqrt{3}}{2}t$
k2 $x(t)=0$ ជាលើកដំបូងក្រោយ $t=0$៖ ¦ $x(t)=0$ for the first time after $t=0$:
l $\frac{\sqrt{3}}{2}t=\pi$ នាំឱ្យ $t=\frac{2\pi}{\sqrt{3}}\approx3.63\ \text{s}$ ¦ $\frac{\sqrt{3}}{2}t=\pi$ gives $t=\frac{2\pi}{\sqrt{3}}\approx3.63\ \text{s}$
L \small x'(t)=e^{-{\frac{t}{2}}}\left(2\cos\frac{\sqrt{3}}{2}t-\frac{2\sqrt{3}}{3}\sin\frac{\sqrt{3}}{2}t\right)
l ល្បឿន៖ $x'=-2e^{-{\frac{\pi}{\sqrt{3}}}}\approx-0.33\ \text{m/s}$ ¦ Velocity: $x'=-2e^{-{\frac{\pi}{\sqrt{3}}}}\approx-0.33\ \text{m/s}$
p សំទុះ៖ $x''=-x'-x$ ហើយ $x=0$ ¦ Acceleration: $x''=-x'-x$ and $x=0$
L x''=-x'=2e^{-{\frac{\pi}{\sqrt{3}}}}\approx0.33\ \text{m/s}^2
*
L k=\frac{F}{S}=\frac{400}{2}=200\ \text{N/m}
l $x''+\frac{200}{50}x=0$ ឬ $x''+4x=0$ ¦ $x''+\frac{200}{50}x=0$ or $x''+4x=0$
l $\lambda=\pm2i$ នាំឱ្យ $x(t)=A\cos2t+B\sin2t$ ¦ $\lambda=\pm2i$ gives $x(t)=A\cos2t+B\sin2t$
l ចេញពីទីតាំងលំនឹង រត់ទៅលើ៖ $x(0)=0$ , $x'(0)=-10$ ¦ From the equilibrium position, upwards: $x(0)=0$ , $x'(0)=-10$
l $A=0$ , $2B=-10$ នាំឱ្យ $B=-5$ ¦ $A=0$ , $2B=-10$ gives $B=-5$
l ដូចនេះ $x(t)=-5\sin2t$ ($\text{m}$) ¦ So $x(t)=-5\sin2t$ ($\text{m}$)
qc
*
k1 $y_c=Ae^{3x}$ រក $y_p=ax+b$៖ ¦ $y_c=Ae^{3x}$; look for $y_p=ax+b$:
l $a-3ax-3b=3x+2$ នាំឱ្យ $a=-1$ , $b=-1$ ¦ $a-3ax-3b=3x+2$ gives $a=-1$ , $b=-1$
L y=Ae^{3x}-x-1
k2 $xy'-y=0$ មានចម្លើយ $y=Cx$។ ធ្វើបម្រែបម្រួលចំនួនថេរ $y=C(x)x$ ($x\gt0$)៖ ¦ $xy'-y=0$ has the solution $y=Cx$. Vary the constant, $y=C(x)x$ ($x\gt0$):
L x^2C'(x)=1-\ln x ; C'(x)=\frac{1-\ln x}{x^2}=\left(\frac{\ln x}{x}\right)' ; C(x)=\frac{\ln x}{x}+c
l ដូចនេះ $y=cx+\ln x$ ¦ So $y=cx+\ln x$
k3 $y=C(x)e^{-2x}$៖ $C'(x)e^{-2x}=e^{-2x}$ ¦ $y=C(x)e^{-2x}$: $C'(x)e^{-2x}=e^{-2x}$
l $C'(x)=1$ , $C(x)=x+c$
L y=(x+c)e^{-2x}
k4 $y=C(x)e^{-x}$៖ $C'(x)=2e^{2x}$ , $C(x)=e^{2x}+c$ ¦ $y=C(x)e^{-x}$: $C'(x)=2e^{2x}$ , $C(x)=e^{2x}+c$
L y=ce^{-x}+e^x
k5 $y=C(x)e^{-x}$៖ $C'(x)=e^x(\cos x+\sin x)$ ¦ $y=C(x)e^{-x}$: $C'(x)=e^x(\cos x+\sin x)$
L C(x)=e^x\sin x+c ; y=ce^{-x}+\sin x
k6 $y_c=Ae^{-2x}$ រក $y_p=ax^2+bx+c$៖ ¦ $y_c=Ae^{-2x}$; look for $y_p=ax^2+bx+c$:
l $\begin{cases}2a=2\\2a+2b=0\\b+2c=-3\end{cases}$ នាំឱ្យ $\begin{cases}a=1\\b=-1\\c=-1\end{cases}$ ¦ $\begin{cases}2a=2\\2a+2b=0\\b+2c=-3\end{cases}$ gives $\begin{cases}a=1\\b=-1\\c=-1\end{cases}$
L y=Ae^{-2x}+x^2-x-1
k7 $y=Ae^{-5x}+4$ ¦ $y=Ae^{-5x}+4$
l $y(0)=2$៖ $A=-2$ ដូចនេះ $y=4-2e^{-5x}$ ¦ $y(0)=2$: $A=-2$, so $y=4-2e^{-5x}$
k8 $y=Ae^{-x}+1$ ¦ $y=Ae^{-x}+1$
l $y(0)=0$៖ $A=-1$ ដូចនេះ $y=1-e^{-x}$ ¦ $y(0)=0$: $A=-1$, so $y=1-e^{-x}$
*
k1 $P(x)=ax^2+bx+c$៖ ¦ $P(x)=ax^2+bx+c$:
L \small2a-3(2ax+b)+2(ax^2+bx+c)=2x^2-5x+3
l $\begin{cases}2a=2\\2b-6a=-5\\2a-3b+2c=3\end{cases}$ នាំឱ្យ $\begin{cases}a=1\\b=\frac{1}{2}\\[.6em]c=\frac{5}{4}\end{cases}$ ¦ $\begin{cases}2a=2\\2b-6a=-5\\2a-3b+2c=3\end{cases}$ gives $\begin{cases}a=1\\b=\frac{1}{2}\\[.6em]c=\frac{5}{4}\end{cases}$
l ដូចនេះ $P(x)=x^2+\frac{1}{2}x+\frac{5}{4}$ ¦ So $P(x)=x^2+\frac{1}{2}x+\frac{5}{4}$
k2 $h=f-P$ ជាចម្លើយនៃ $(E')$៖ ¦ $h=f-P$ is a solution of $(E')$:
L \small(f-P)''-3(f-P)'+2(f-P)=0 ; f''-3f'+2f=P''-3P'+2P ; =2x^2-5x+3
l ដូចនេះ $f=h+P$ ជាចម្លើយទូទៅនៃ $(E)$។ ¦ So $f=h+P$ is the general solution of $(E)$.
k3 $\lambda^2-3\lambda+2=0$ នាំឱ្យ $\lambda_1=1$ , $\lambda_2=2$ ¦ $\lambda^2-3\lambda+2=0$ gives $\lambda_1=1$ , $\lambda_2=2$
L h(x)=Ae^x+Be^{2x} ; f(x)=Ae^x+Be^{2x}+x^2+\frac{1}{2}x+\frac{5}{4}
k4 $(C)$ កាត់តាមគល់៖ $f(0)=0$ ហើយបន្ទាត់ប៉ះស្របនឹងអ័ក្សអាប់ស៊ីស៖ $f'(0)=0$ ¦ $(C)$ passes through the origin: $f(0)=0$; the tangent is parallel to the $x$-axis: $f'(0)=0$
l $\begin{cases}A+B+\frac{5}{4}=0\\[.6em]A+2B+\frac{1}{2}=0\end{cases}$ នាំឱ្យ $\begin{cases}A=-2\\B=\frac{3}{4}\end{cases}$ ¦ $\begin{cases}A+B+\frac{5}{4}=0\\[.6em]A+2B+\frac{1}{2}=0\end{cases}$ gives $\begin{cases}A=-2\\B=\frac{3}{4}\end{cases}$
p ដូចនេះ ¦ So
L \small f(x)=-2e^x+\frac{3}{4}e^{2x}+x^2+\frac{1}{2}x+\frac{5}{4}
*
k1 $y=Z+k\cos x$ , $y''=Z''-k\cos x$ ¦ $y=Z+k\cos x$ , $y''=Z''-k\cos x$
L Z''-k\cos x+9Z+9k\cos x=2\cos x ; Z''+9Z=(2-8k)\cos x
l $Z''+9Z=0$ កាលណា $2-8k=0$ ដូចនេះ $k=\frac{1}{4}$ ¦ $Z''+9Z=0$ when $2-8k=0$, so $k=\frac{1}{4}$
k2 $\lambda^2+9=0$ , $\lambda=\pm3i$ ¦ $\lambda^2+9=0$ , $\lambda=\pm3i$
L Z=A\cos3x+B\sin3x ; y=A\cos3x+B\sin3x+\frac{1}{4}\cos x
k3 $y(0)=0$៖ $A+\frac{1}{4}=0$ នាំឱ្យ $A=-\frac{1}{4}$ ¦ $y(0)=0$: $A+\frac{1}{4}=0$ gives $A=-\frac{1}{4}$
L \small y'=-3A\sin3x+3B\cos3x-\frac{1}{4}\sin x
l $y'(\pi)=3$៖ $-3B=3$ នាំឱ្យ $B=-1$ ¦ $y'(\pi)=3$: $-3B=3$ gives $B=-1$
l ដូចនេះ $y=-\frac{1}{4}\cos3x-\sin3x+\frac{1}{4}\cos x$ ¦ So $y=-\frac{1}{4}\cos3x-\sin3x+\frac{1}{4}\cos x$
*
k1 
L \varphi'(x)=\alpha\cos x-\alpha x\sin x ; \varphi''(x)=-2\alpha\sin x-\alpha x\cos x ; \varphi''(x)+\varphi(x)=-2\alpha\sin x
l $-2\alpha=1$ នាំឱ្យ $\alpha=-\frac{1}{2}$ ¦ $-2\alpha=1$ gives $\alpha=-\frac{1}{2}$
k2 បើ $(f-\varphi)''+(f-\varphi)=0$ នោះ ¦ If $(f-\varphi)''+(f-\varphi)=0$, then
L f''+f-(\varphi''+\varphi)=0 ; f''+f=\varphi''+\varphi
l ដោយ $\varphi''+\varphi=\sin x$ នោះ $f''+f=\sin x$ ¦ Since $\varphi''+\varphi=\sin x$, we get $f''+f=\sin x$
p ច្រាសមកវិញ បើ $f$ ជាចម្លើយនៃ $(E)$ នោះដកអង្គនិងអង្គ $f''+f=\sin x$ និង $\varphi''+\varphi=\sin x$ គេបាន $(f-\varphi)''+(f-\varphi)=0$។ ¦ The other way round, if $f$ is a solution of $(E)$, subtract $f''+f=\sin x$ and $\varphi''+\varphi=\sin x$ side by side: $(f-\varphi)''+(f-\varphi)=0$.
p ដូចនេះ $f$ ជាចម្លើយទូទៅនៃ $(E)$ កាលណា $f-\varphi$ ជាចម្លើយទូទៅនៃ $y''+y=0$។ ¦ So $f$ is the general solution of $(E)$ when $f-\varphi$ is the general solution of $y''+y=0$.
k3 $\lambda^2+1=0$ , $\lambda=\pm i$ នាំឱ្យ $y=A\cos x+B\sin x$ ¦ $\lambda^2+1=0$ , $\lambda=\pm i$ gives $y=A\cos x+B\sin x$
l $f-\varphi=A\cos x+B\sin x$ ដូចនេះ ¦ $f-\varphi=A\cos x+B\sin x$, so
L f(x)=A\cos x+B\sin x-\frac{1}{2}x\cos x
*
k1 $\lambda^2+4\lambda+5=0$ , $\Delta'=4-5=-1$ , $\lambda=-2\pm i$ ¦ $\lambda^2+4\lambda+5=0$ , $\Delta'=4-5=-1$ , $\lambda=-2\pm i$
l $y_p=ae^{-4x}$៖ $16a-16a+5a=35$ នាំឱ្យ $a=7$ ¦ $y_p=ae^{-4x}$: $16a-16a+5a=35$ gives $a=7$
L y=e^{-2x}(C\cos x+D\sin x)+7e^{-4x}
l $y(0)=-3$៖ $C+7=-3$ នាំឱ្យ $C=-10$ ¦ $y(0)=-3$: $C+7=-3$ gives $C=-10$
l $y'(0)=1$៖ $-2C+D-28=1$ នាំឱ្យ $D=9$ ¦ $y'(0)=1$: $-2C+D-28=1$ gives $D=9$
p ដូចនេះ ¦ So
L y=e^{-2x}(-10\cos x+9\sin x)+7e^{-4x}
k2 $\lambda^2-2\lambda+5=0$ , $\Delta'=1-5=-4$ , $\lambda=1\pm2i$ ¦ $\lambda^2-2\lambda+5=0$ , $\Delta'=1-5=-4$ , $\lambda=1\pm2i$
p $y_p=a\cos x+b\sin x$៖ ¦ $y_p=a\cos x+b\sin x$:
L \small(4a-2b)\cos x+(4b+2a)\sin x=10\cos x
l $\begin{cases}4a-2b=10\\2a+4b=0\end{cases}$ នាំឱ្យ $a=2$ , $b=-1$ ¦ $\begin{cases}4a-2b=10\\2a+4b=0\end{cases}$ gives $a=2$ , $b=-1$
p ដូចនេះ ¦ So
L \small y=e^x(C\cos2x+D\sin2x)+2\cos x-\sin x
k3 $\lambda^2+4=0$ , $\lambda=\pm2i$ ¦ $\lambda^2+4=0$ , $\lambda=\pm2i$
l $y_p=a\sin x$៖ $-a+4a=1$ នាំឱ្យ $a=\frac{1}{3}$ ¦ $y_p=a\sin x$: $-a+4a=1$ gives $a=\frac{1}{3}$
L y=C\cos2x+D\sin2x+\frac{1}{3}\sin x
l $y(0)=1$៖ $C=1$ ¦ $y(0)=1$: $C=1$
l $y'(0)=2$៖ $2D+\frac{1}{3}=2$ នាំឱ្យ $D=\frac{5}{6}$ ¦ $y'(0)=2$: $2D+\frac{1}{3}=2$ gives $D=\frac{5}{6}$
l ដូចនេះ $y=\cos2x+\frac{5}{6}\sin2x+\frac{1}{3}\sin x$ ¦ So $y=\cos2x+\frac{5}{6}\sin2x+\frac{1}{3}\sin x$
*
p តាមច្បាប់ត្រជាក់របស់ញ៉ូតុន $\frac{dT}{dt}=-k(T-20)$ នាំឱ្យ $T(t)=Ae^{-kt}+20$ ¦ By Newton's law of cooling, $\frac{dT}{dt}=-k(T-20)$ gives $T(t)=Ae^{-kt}+20$
l $T(0)=100$៖ $A=80$ ¦ $T(0)=100$: $A=80$
l $T(20)=60$៖ $80e^{-20k}=40$ ¦ $T(20)=60$: $80e^{-20k}=40$
L e^{-20k}=\frac{1}{2} ; k=\frac{\ln2}{20}
p $T(t)=30$៖ ¦ $T(t)=30$:
L 80e^{-kt}=10 ; e^{-kt}=\frac{1}{8} ; t=\frac{\ln8}{k}=\frac{20\times3\ln2}{\ln2}=60
l ពី $60^\circ\text{C}$ មក $30^\circ\text{C}$៖ $60-20=40$ ¦ From $60^\circ\text{C}$ to $30^\circ\text{C}$: $60-20=40$
l ដូចនេះ រយៈពេលគឺ $40$ នាទី។ ¦ So it takes $40$ minutes.
*
p បរិមាណពន្លឺថយចុះ៖ តាង $k\gt0$ ជាមេគុណសមាមាត្រ ¦ The amount of light goes down: let $k\gt0$ be the constant of proportionality
L -dy=ky\,dx ; \frac{dy}{y}=-k\,dx ; \ln|y|=-kx+c ; y=Ae^{-kx}
l ត្រង់ $x=0$ , $y=y_0$ នាំឱ្យ $A=y_0$ ¦ At $x=0$ , $y=y_0$, so $A=y_0$
l ដូចនេះ $y=y_0e^{-kx}$ ¦ So $y=y_0e^{-kx}$
*
p តំណក់ទឹករងទម្ងន់ $mg$ ចុះក្រោម និងកម្លាំងខ្យល់ $Kv$ ឡើងលើ ($K$ ជាមេគុណសមាមាត្រ)។ តាម $F=ma$៖ ¦ The drop has its weight $mg$ downwards and the force of the air $Kv$ upwards ($K$ is the constant of proportionality). From $F=ma$:
L m\frac{dv}{dt}=mg-Kv ; v'+\frac{K}{m}v=g
l $v_c=Ae^{-{\frac{K}{m}}t}$ , $v_p=\frac{mg}{K}$
L v=Ae^{-{\frac{K}{m}}t}+\frac{mg}{K}
l $v(0)=0$ នាំឱ្យ $A=-\frac{mg}{K}$ ¦ $v(0)=0$ gives $A=-\frac{mg}{K}$
l ដូចនេះ $v(t)=\frac{mg}{K}\left(1-e^{-{\frac{K}{m}}t}\right)$ ¦ So $v(t)=\frac{mg}{K}\left(1-e^{-{\frac{K}{m}}t}\right)$
*
p $m=1$ , $k=16$ , $\mu=10$៖ ¦ $m=1$ , $k=16$ , $\mu=10$:
L x''=-16x-10x' ; x''+10x'+16x=0
l $\lambda^2+10\lambda+16=0$ នាំឱ្យ $\lambda_1=-2$ , $\lambda_2=-8$ ¦ $\lambda^2+10\lambda+16=0$ gives $\lambda_1=-2$ , $\lambda_2=-8$
L x(t)=Ae^{-2t}+Be^{-8t} ; x'(t)=-2Ae^{-2t}-8Be^{-8t}
k1 $x(0)=1$ , $x'(0)=0$ ¦ $x(0)=1$ , $x'(0)=0$
l $\begin{cases}A+B=1\\-2A-8B=0\end{cases}$ នាំឱ្យ $A=\frac{4}{3}$ , $B=-\frac{1}{3}$ ¦ $\begin{cases}A+B=1\\-2A-8B=0\end{cases}$ gives $A=\frac{4}{3}$ , $B=-\frac{1}{3}$
l ដូចនេះ $x(t)=\frac{4}{3}e^{-2t}-\frac{1}{3}e^{-8t}$ ¦ So $x(t)=\frac{4}{3}e^{-2t}-\frac{1}{3}e^{-8t}$
k2 $x(0)=1$ , $x'(0)=-12$ (រត់ឡើងលើ) ¦ $x(0)=1$ , $x'(0)=-12$ (upwards)
l $\begin{cases}A+B=1\\-2A-8B=-12\end{cases}$ នាំឱ្យ $A=-\frac{2}{3}$ , $B=\frac{5}{3}$ ¦ $\begin{cases}A+B=1\\-2A-8B=-12\end{cases}$ gives $A=-\frac{2}{3}$ , $B=\frac{5}{3}$
l ដូចនេះ $x(t)=-\frac{2}{3}e^{-2t}+\frac{5}{3}e^{-8t}$ ¦ So $x(t)=-\frac{2}{3}e^{-2t}+\frac{5}{3}e^{-8t}$
`({}));

;
/* ---------- Grade 12, chapter 6 lesson 1, book 12a pages 134-149 ---------- */
{
const X0=70,f1=DW('Graph with vertical lines: P(X=0) = 0.25, P(X=1) = 0.5, P(X=2) = 0.25',270,235,g=>{const y=v=>200-160*v;g.a(X0,200,255,200,1.6).a(X0,200,X0,12,1.6).v(X0+42,20,'P(X = x)',14).t(250,218,'X',14);[[.25,'0.25'],[.5,'0.5'],[1,'1']].forEach(([v,t])=>g.l(X0-4,y(v),X0+4,y(v),1.5).t(X0-9,y(v)+5,t,14,'end'));[.25,.5,.25].forEach((v,i)=>{const x=X0+45+i*48;g.l(x,200,x,y(v),2.4).dot(x,y(v)).t(x,218,i,14)});g.l(X0,y(.5),X0+93,y(.5),1.2,1).l(X0,y(.25),X0+45,y(.25),1.2,1)}),
f2=DW('Table of the sums of two dice: the number of die 1 on the left, the number of die 2 below',340,266,g=>{const c=36,x0=82,y0=6;for(let r=0;r<7;r++)for(let k=0;k<7;k++){if(r==6&&!k)continue;const a=6-r;g.r(x0+k*c,y0+r*32,c,32,r==6||!k?.1:0,1.4).t(x0+k*c+c/2,y0+r*32+21,r==6?k:!k?a:a+k,15)}g.t(40,96,['គ្រាប់','die'],14).t(40,116,['ឡុកឡាក់ទី 1','1'],13).t(x0+4*c,254,['គ្រាប់ឡុកឡាក់ទី 2','die 2'],14)});
chapter('g12-random-variable','6.1',_`បំណែងចែកប្រូបាប ¦ Probability distributions`,['g12-probability-function','g12-expectation-rules'],MD`
goal កំណត់អថេរចៃដន្យ ¦ Identify a random variable || បង្កើតតារាងបំណែងចែកប្រូបាប ¦ Make a table of a probability distribution || គណនាសង្ឃឹមគណិតនិងវ៉ារ្យង់នៃអថេរ $X$។ ¦ Calculate the expected value and the variance of a variable $X$.
h1 1 អថេរចៃដន្យនិងបំណែងចែកប្រូបាប ¦ Random variables and probability distributions
h2 1.1 អថេរចៃដន្យ ¦ Random variable
p កាក់មួយមានមុខពីរ មុខម្ខាងមានរូបក្បាលមនុស្ស តាងដោយមុខ $H$ និងមុខម្ខាងទៀតតាងដោយ $T$។ គេបោះកាក់នោះចំនួន $2$ ដង។ លទ្ធផលដែលអាចកើតមានឡើងគឺ $TT$ , $TH$ , $HT$ និង $HH$។ តាង $X$ ជាចំនួនមុខ $H$ ដែលមាននៅក្នុងលទ្ធផលនីមួយៗ។ $X$ អាចយកតម្លៃ $0$ , $1$ ឬ $2$។ ¦ A coin has two sides. One side has a person's head, called side $H$, and the other side is called $T$. The coin is tossed $2$ times. The possible outcomes are $TT$ , $TH$ , $HT$ and $HH$. Let $X$ be the number of sides $H$ in each outcome. $X$ can take the values $0$ , $1$ or $2$.
p គេបានតារាងតម្លៃ $X$ ដែលត្រូវគ្នានឹងលទ្ធផលនីមួយៗដូចខាងក្រោម។ ¦ We get this table of the values of $X$ that go with each outcome.
tab លទ្ធផលបោះកាក់ $2$ ដង ¦ Outcome of $2$ tosses | $TT$ | $TH$ | $HT$ | $HH$ ;; តម្លៃ $X$ ¦ Value of $X$ | $0$ | $1$ | $1$ | $2$
p ឧបមាថាកាក់ដែលគេបោះជាកាក់ស្មើសាច់ល្អ ដែលក្នុងការបោះមួយលើកៗ គេបានប្រូបាប $P(H)=P(T)=0.5$។ ការបោះកាក់ទាំង $2$ លើកជាព្រឹត្តិការណ៍មិនទាក់ទងគ្នា។ ¦ Suppose that the coin is fair, so that in each toss the probability is $P(H)=P(T)=0.5$. The $2$ tosses are independent events.
p ដូចនេះ គេបានប្រូបាបដូចខាងក្រោម៖ ¦ So we get these probabilities:
p ប្រូបាបនៃព្រឹត្តិការណ៍មិនចេញមុខ $H$ សោះគឺ ¦ The probability of the event that side $H$ never comes up is
L P(TT)=P(T)\times P(T) ; =(0.5)(0.5)=0.25
p ប្រូបាបនៃព្រឹត្តិការណ៍ចេញមុខ $H$ ម្តងគឺ ¦ The probability of the event that side $H$ comes up once is
L P(HT)+P(TH) ; =(0.5)(0.5)+(0.5)(0.5)=0.5
p ប្រូបាបនៃព្រឹត្តិការណ៍ចេញមុខ $H$ ពីរដងគឺ ¦ The probability of the event that side $H$ comes up twice is
L P(HH)=(0.5)(0.5)=0.25
p បើផលបូកប្រូបាបនៃអថេរ $X$ ទាំងអស់ស្មើនឹង $1$ នោះអថេរ $X$ ហៅថា អថេរចៃដន្យ។ ¦ If the sum of all the probabilities of the variable $X$ is $1$, then the variable $X$ is called a random variable.
boxt និយមន័យ ¦ Definition || អថេរចៃដន្យ គឺជាអថេរដែលភ្ជាប់ចំនួនទៅនឹងធាតុនីមួយៗនៃលំហសំណាក ហើយមានផលបូកនៃតម្លៃប្រូបាបស្មើនឹង $1$។ ¦ A random variable is a variable that joins a number to each element of the sample space, and the sum of its probabilities is $1$.
p អថេរចៃដន្យមួយ ជាអថេរចៃដន្យដាច់ បើវាយកតម្លៃដែលជាចំនួនគត់។ ¦ A random variable is a discrete random variable if it takes values that are whole numbers.
h2 1.2 បំណែងចែកប្រូបាប ¦ Probability distribution
p ប្រូបាបដែលបានគណនាក្នុងឧទាហរណ៍ខាងលើ អាចសរសេរជា $P(X=0)=0.25$ , $P(X=1)=0.5$ និង $P(X=2)=0.25$ ឬដោយខ្លី៖ $p_0=0.25$ , $p_1=0.5$ និង $p_2=0.25$។ ¦ The probabilities calculated in the example above can be written $P(X=0)=0.25$ , $P(X=1)=0.5$ and $P(X=2)=0.25$, or in short: $p_0=0.25$ , $p_1=0.5$ and $p_2=0.25$.
p យើងអាចបង្ហាញលទ្ធផលប្រូបាបខាងលើ តាមតារាងដូចខាងក្រោម៖ ¦ We can show these probabilities in a table:
tab $x$ | $0$ | $1$ | $2$ ;; $P(X=x)$ | $0.25$ | $0.5$ | $0.25$
p តារាងនេះហៅថា តារាងបំណែងចែកប្រូបាបនៃអថេរចៃដន្យ $X$។ ¦ This table is called the table of the probability distribution of the random variable $X$.
boxt និយមន័យ ¦ Definition || ប្រូបាប $P(X=x)$ ដែលភ្ជាប់ទៅនឹងតម្លៃនីមួយៗនៃអថេរចៃដន្យ $X$ ហៅថាបំណែងចែកប្រូបាប។ ¦ The probabilities $P(X=x)$ joined to each value of the random variable $X$ are called the probability distribution.
note គេកំណត់សរសេរអថេរដោយអក្សរពុម្ពដូចជា $X,\ Y,\ R,\ldots$ ហើយតម្លៃនៃអថេរដោយ $x,\ y,\ r,\ldots$។ ¦ Variables are written with capital letters such as $X,\ Y,\ R,\ldots$ and the values of the variables with $x,\ y,\ r,\ldots$.
p បំណែងចែកប្រូបាបអាចបកស្រាយដោយក្រាប៖ ¦ A probability distribution can be shown by a graph:
@f1
p បើ $X$ ជាអថេរចៃដន្យ ដែលយកតម្លៃ $x_1,\ x_2,\ x_3,\ldots,x_n$ នៅក្នុងលំហសំណាក ហើយ $P(X=x_1)=p_1$ , $P(X=x_2)=p_2$ , $P(X=x_3)=p_3,\ldots,$ $P(X=x_n)=p_n$ នោះគ្រប់ $x_i$ ក្នុងលំហសំណាក គេបាន $p_1+p_2+p_3+\ldots+p_n=1$ ឬ $\Sigma P(X=x_i)=1$ ឬដោយខ្លី $\Sigma p_i=1$។ ¦ If $X$ is a random variable that takes the values $x_1,\ x_2,\ x_3,\ldots,x_n$ in the sample space, and $P(X=x_1)=p_1$ , $P(X=x_2)=p_2$ , $P(X=x_3)=p_3,\ldots,$ $P(X=x_n)=p_n$, then for all $x_i$ in the sample space we have $p_1+p_2+p_3+\ldots+p_n=1$ or $\Sigma P(X=x_i)=1$, or in short $\Sigma p_i=1$.
model - គេបោះគ្រាប់ឡុកឡាក់បីព្រមគ្នា។ $X$ ជាអថេរចៃដន្យដែល $X$ ជា “ចំនួនលេខ $3$ ដែលមាននៅក្នុងលទ្ធផលនីមួយៗ” ចូរគណនាប្រូបាប $P(X=x)$ រួចធ្វើតារាងបំណែងចែកប្រូបាបនៃ $X$។ ¦ Three dice are thrown at the same time. $X$ is the random variable “how many times the number $3$ is in each outcome”. Calculate the probabilities $P(X=x)$, then make the table of the probability distribution of $X$.
ans តាង $a$ លេខផ្សេងពីលេខ $3$។ លទ្ធផលនៃការបោះគ្រាប់ឡុកឡាក់មាន៖ ¦ Let $a$ be a number other than $3$. The outcomes of the throw are:
l $aaa$, $3aa$, $a3a$, $aa3$, $33a$, $3a3$, $a33$, $333$។ ¦ $aaa$, $3aa$, $a3a$, $aa3$, $33a$, $3a3$, $a33$, $333$.
p ដូចនេះ $X$ អាចយកតម្លៃ $0$ , $1$ , $2$ ឬ $3$។ ¦ So $X$ can take the values $0$ , $1$ , $2$ or $3$.
p ដោយព្រឹត្តិការណ៍មិនទាក់ទងគ្នា គេបាន៖ ¦ The events are independent, so:
L P(X=0)=P(aaa) ; =P(a)\times P(a)\times P(a) ; =\frac{5}{6}\times\frac{5}{6}\times\frac{5}{6}=\frac{125}{216}
L P(X=1) ; =P(3aa)+P(a3a)+P(aa3) ; =3\left(\frac{1}{6}\times\frac{5}{6}\times\frac{5}{6}\right)=\frac{75}{216}
L P(X=2) ; =P(33a)+P(3a3)+P(a33) ; =3\left(\frac{1}{6}\times\frac{1}{6}\times\frac{5}{6}\right)=\frac{15}{216}
L P(X=3)=P(333) ; =\frac{1}{6}\times\frac{1}{6}\times\frac{1}{6}=\frac{1}{216}
p ដូចនេះ តារាងបំណែងចែកប្រូបាបនៃ $X$ គឺ ¦ So the table of the probability distribution of $X$ is
tab $x$ | $0$ | $1$ | $2$ | $3$ ;; $P(X=x)$ | $\frac{125}{216}$ | $\frac{75}{216}$ | $\frac{15}{216}$ | $\frac{1}{216}$
do - គេមានបំណែងចែកប្រូបាបនៃអថេរចៃដន្យ $X$ ដូចបង្ហាញក្នុងតារាងខាងក្រោម។ ¦ The probability distribution of a random variable $X$ is shown in the table below.
tab $\footnotesize x$ | $\footnotesize 1$ | $\footnotesize 2$ | $\footnotesize 3$ | $\footnotesize 4$ | $\footnotesize 5$ ;; $\footnotesize P(X=x)$ | $\footnotesize 0.1$ | $\footnotesize 0.3$ | $\footnotesize c$ | $\footnotesize 0.2$ | $\footnotesize 0.1$
p គណនា ¦ Calculate
- តម្លៃ $c$ ¦ the value of $c$
- $P(2\le X\le 4)$
- $P(X\lt 3)$។ ¦ $P(X\lt 3)$.
h2 1.3 អនុគមន៍ដង់ស៊ីតេប្រូបាប ¦ Probability density function
ex - គេបោះគ្រាប់ឡុកឡាក់ $2$ គ្រាប់។ រួចគេកត់ត្រាផលបូកលេខនៃគ្រាប់ឡុកឡាក់ទាំង $2$ ដែលចេញ។ $X$ ជាអថេរចៃដន្យដែលជា “ផលបូកលេខដែលចេញ”។ ¦ $2$ dice are thrown. Then the sum of the numbers on the $2$ dice is written down. $X$ is the random variable “the sum of the numbers that come up”.
p តារាងខាងក្រោមនេះបង្ហាញពីលទ្ធផលទាំងអស់ដែលអាចមាន៖ ¦ The table below shows all the possible outcomes:
@f2
p តាមតារាងនេះ $X$ អាចយកតម្លៃ $2,\ 3,\ 4,\ 5,\ 6,\ 7,\ 8,\ 9,\ 10,\ 11,\ 12$ គេអាចគណនាប្រូបាប $P(X=x)$ ដោយដឹងថាចំនួនករណីអាចមាន $36$ ករណី ហើយ $n(2)=1$ , $n(3)=2$ , $n(4)=3$ , $n(5)=4$ , $n(6)=5$ , $n(7)=6$ , $n(8)=5$ , $n(9)=4$ , $n(10)=3$ , $n(11)=2$ , $n(12)=1$។ គេបានតារាងបំណែងចែកប្រូបាបនៃអថេរចៃដន្យ $X$ ដូចខាងក្រោម៖ ¦ From this table $X$ can take the values $2,\ 3,\ 4,\ 5,\ 6,\ 7,\ 8,\ 9,\ 10,\ 11,\ 12$. We can calculate the probabilities $P(X=x)$, knowing that there are $36$ possible cases and $n(2)=1$ , $n(3)=2$ , $n(4)=3$ , $n(5)=4$ , $n(6)=5$ , $n(7)=6$ , $n(8)=5$ , $n(9)=4$ , $n(10)=3$ , $n(11)=2$ , $n(12)=1$. The table of the probability distribution of the random variable $X$ is:
tab $x$ | $2$ | $3$ | $4$ | $5$ ;; $P(X=x)$ | $\frac{1}{36}$ | $\frac{2}{36}$ | $\frac{3}{36}$ | $\frac{4}{36}$ ;; $x$ | $6$ | $7$ | $8$ | $9$ ;; $P(X=x)$ | $\frac{5}{36}$ | $\frac{6}{36}$ | $\frac{5}{36}$ | $\frac{4}{36}$ ;; $x$ | $10$ | $11$ | $12$ | ​ ;; $P(X=x)$ | $\frac{3}{36}$ | $\frac{2}{36}$ | $\frac{1}{36}$ | ​
p គេអាចសរសេរប្រូបាបខាងលើជាអនុគមន៍នៃ $x$ ¦ These probabilities can be written as functions of $x$
l $P(X=x)=\frac{x-1}{36}$ ចំពោះ $x=2,\ 3,\ 4,\ 5,\ 6,\ 7$ ¦ $P(X=x)=\frac{x-1}{36}$ for $x=2,\ 3,\ 4,\ 5,\ 6,\ 7$
// book: x = 8, 9, 10, 5, 11, 12
l $P(X=x)=\frac{13-x}{36}$ ចំពោះ $x=8,\ 9,\ 10,\ 11,\ 12$ ¦ $P(X=x)=\frac{13-x}{36}$ for $x=8,\ 9,\ 10,\ 11,\ 12$
p អនុគមន៍ $P(X=x)=\frac{x-1}{36}$ និង $P(X=x)=\frac{13-x}{36}$ ហៅថា**អនុគមន៍ដង់ស៊ីតេប្រូបាប**។ ¦ The functions $P(X=x)=\frac{x-1}{36}$ and $P(X=x)=\frac{13-x}{36}$ are called **probability density functions**.
boxt និយមន័យ ¦ Definition || អនុគមន៍ដែលអាចគណនាតម្លៃប្រូបាប $P(X=x)$ ចំពោះគ្រប់តម្លៃ $x$ ទាំងអស់ហៅថា អនុគមន៍ដង់ស៊ីតេប្រូបាបនៃអថេរចៃដន្យដាច់ $X$។ ¦ A function that gives the probability $P(X=x)$ for every value $x$ is called the probability density function of the discrete random variable $X$.
model - អនុគមន៍ដង់ស៊ីតេប្រូបាបនៃអថេរចៃដន្យដាច់ $Y$ កំណត់ដោយ $P(Y=y)=cy^2$ ចំពោះគ្រប់ $y=0,\ 1,\ 2,\ 3,\ 4$ ហើយ $c$ ជាចំនួនថេរ។ ¦ The probability density function of a discrete random variable $Y$ is $P(Y=y)=cy^2$ for all $y=0,\ 1,\ 2,\ 3,\ 4$, where $c$ is a constant.
- គណនា $P(Y=y)$ ចំពោះតម្លៃនីមួយៗនៃ $y$ រួចធ្វើតារាងបំណែងចែកប្រូបាបនៃ $Y$ ¦ Calculate $P(Y=y)$ for each value of $y$, then make the table of the probability distribution of $Y$
- គណនាតម្លៃ $c$។ ¦ Calculate the value of $c$.
ans
k1 បើ $y=0$ នោះ $P(Y=0)=0$ ¦ If $y=0$ then $P(Y=0)=0$
l បើ $y=1$ នោះ $P(Y=1)=c$ ¦ If $y=1$ then $P(Y=1)=c$
l បើ $y=2$ នោះ $P(Y=2)=4c$ ¦ If $y=2$ then $P(Y=2)=4c$
l បើ $y=3$ នោះ $P(Y=3)=9c$ ¦ If $y=3$ then $P(Y=3)=9c$
l បើ $y=4$ នោះ $P(Y=4)=16c$ ¦ If $y=4$ then $P(Y=4)=16c$
p តារាងបំណែងចែកប្រូបាបនៃ $Y$ ¦ Table of the probability distribution of $Y$
tab $y$ | $0$ | $1$ | $2$ | $3$ | $4$ ;; $P(Y=y)$ | $0$ | $c$ | $4c$ | $9c$ | $16c$
k2 ដោយ $Y$ ជាអថេរចៃដន្យនោះគ្រប់តម្លៃ $y$ គេបាន $\Sigma P(Y=y)=1$ ¦ $Y$ is a random variable, so over all the values $y$ we have $\Sigma P(Y=y)=1$
l គេបាន $c+4c+9c+16c=1$ នាំឱ្យ $c=\frac{1}{30}$។ ¦ So $c+4c+9c+16c=1$, which gives $c=\frac{1}{30}$.
do - អថេរចៃដន្យដាច់ $R$ មានអនុគមន៍ដង់ស៊ីតេប្រូបាប $P(R=r)=c(3-r)$ ចំពោះគ្រប់ $r=0,\ 1,\ 2,\ 3$។ ¦ A discrete random variable $R$ has the probability density function $P(R=r)=c(3-r)$ for all $r=0,\ 1,\ 2,\ 3$.
- គណនា $P(R=r)$ រួចធ្វើតារាងបំណែងចែកប្រូបាប ¦ Calculate $P(R=r)$, then make the table of the probability distribution
- គណនាតម្លៃ $c$ ¦ Calculate the value of $c$
- គូសក្រាបអង្កត់ឈរ តាងបំណែងចែកប្រូបាប។ ¦ Draw the graph with vertical lines that shows the probability distribution.
h1 2 សង្ឃឹមគណិតនៃអថេរ $X$ ¦ Expected value of a variable $X$
h2 2.1 តម្លៃមធ្យមតាមវិធីពិសោធន៍ ¦ Mean value by experiment
p ឧបមាថាគេបោះគ្រាប់ឡុកឡាក់មួយគ្រាប់ចំនួន $120$ ដង ហើយគេកត់ត្រាលទ្ធផលលេខដែលបានដាក់ក្នុងតារាងបំណែងចែកប្រេកង់ខាងក្រោម៖ ¦ Suppose that one die is thrown $120$ times and the numbers that come up are written in this frequency table:
p តាង $x$ ជាលេខដែលចេញ ¦ Let $x$ be the number that comes up
tab $\footnotesize x$ | $\footnotesize 1$ | $\footnotesize 2$ | $\footnotesize 3$ | $\footnotesize 4$ | $\footnotesize 5$ | $\footnotesize 6$ ;; ប្រេកង់ $\footnotesize f$ ¦ Frequency $\footnotesize f$ | $\footnotesize 15$ | $\footnotesize 22$ | $\footnotesize 23$ | $\footnotesize 19$ | $\footnotesize 23$ | $\footnotesize 18$
p សរុប $=120$ ¦ Total $=120$
p គេគណនាតម្លៃ $x$ គិតជាមធ្យម តាមរូបមន្ត ¦ The mean value of $x$ is calculated with the formula
L \overline{X}=\frac{\Sigma fx}{\Sigma f} ; \small=\frac{15+44+69+76+115+108}{120} ; =\frac{427}{120} ; =3.558
h2 2.2 តម្លៃមធ្យមតាមទ្រឹស្តីបទ ¦ Mean value by theory
p បំណែងចែកប្រូបាបចំពោះអថេរចៃដន្យ $X$ ដែល $X$ ជា “លេខដែលចេញ ពេលគេបោះគ្រាប់ឡុកឡាក់មួយគ្រាប់” គេបានបំណែងចែកប្រូបាបដូចខាងក្រោម៖ ¦ For the random variable $X$, where $X$ is “the number that comes up when one die is thrown”, the probability distribution is:
tab $\footnotesize x$ | $\footnotesize 1$ | $\footnotesize 2$ | $\footnotesize 3$ | $\footnotesize 4$ | $\footnotesize 5$ | $\footnotesize 6$ ;; $\footnotesize P(X=x)$ | $\footnotesize \frac{1}{6}$ | $\footnotesize \frac{1}{6}$ | $\footnotesize \frac{1}{6}$ | $\footnotesize \frac{1}{6}$ | $\footnotesize \frac{1}{6}$ | $\footnotesize \frac{1}{6}$
p គេអាចរកតម្លៃមធ្យមតាមទ្រឹស្តី ដោយគុណពិន្ទុនីមួយៗ នឹងតម្លៃប្រូបាបរបស់វា បន្ទាប់មកធ្វើប្រមាណវិធីបូក។ ¦ The mean value can be found by theory: multiply each score by its probability, then add.
p គេបានតម្លៃមធ្យម ¦ The mean value is
L \small=1\times\frac{1}{6}+2\times\frac{1}{6}+3\times\frac{1}{6}+4\times\frac{1}{6}+5\times\frac{1}{6}+6\times\frac{1}{6} ; =\frac{21}{6} ; =3.5
p តម្លៃនេះហៅថា **តម្លៃមធ្យមដែលសង្ឃឹមទុក ឬសង្ឃឹមគណិត**។ ¦ This value is called the **expected mean value, or expected value**.
p យើងសង្កេតឃើញថា តម្លៃដែលសង្ឃឹមទុកនេះ ប្រហាក់ប្រហែលនឹងតម្លៃមធ្យមដែលរកតាមវិធីពិសោធន៍។ ¦ We see that this expected value is close to the mean value found by experiment.
boxt សន្និដ្ឋាន ¦ Conclusion || បើគេមានពិសោធន៍បែបស្ថិតិមួយ ¦ For a statistical experiment || • តាមវិធីពិសោធន៍លទ្ធផលជាបំណែងចែកប្រេកង់ ហើយតម្លៃមធ្យមនៃបំណែងចែកប្រេកង់តាងដោយ $\overline{X}$ ឬ $\mu$។ ¦ • By experiment, the result is a frequency distribution, and the mean value of the frequency distribution is written $\overline{X}$ or $\mu$. || • តាមវិធីទ្រឹស្តីលទ្ធផលជាបំណែងចែកប្រូបាប ហើយតម្លៃមធ្យមគឺជាតម្លៃដែលសង្ឃឹមទុក ឬហៅថាសង្ឃឹមគណិត។ ¦ • By theory, the result is a probability distribution, and the mean value is the value we expect, called the expected value.
boxt និយមន័យ ¦ Definition || សង្ឃឹមគណិតនៃអថេរ $X$ ដែលតាងដោយ $E(X)$ កំណត់ដោយរូបមន្ត $E(X)=\Sigma xP(X=x)$ ឬគេសរសេរ $E(X)=\Sigma x_ip_i$ ដែល $i=1,\ 2,\ 3,\ldots,n$។ ¦ The expected value of a variable $X$, written $E(X)$, is given by the formula $E(X)=\Sigma xP(X=x)$, also written $E(X)=\Sigma x_ip_i$ where $i=1,\ 2,\ 3,\ldots,n$.
note គេតែងប្រើ $\mu$ សម្រាប់តាងសង្ឃឹមគណិតនៃអថេរ $X$ មានន័យថា $\mu=E(X)$។ ¦ We often use $\mu$ for the expected value of a variable $X$, that is $\mu=E(X)$.
ex - លោក សំ ជាអ្នកលក់រថយន្តក្នុង ក្រុមហ៊ុនមួយ។ តាមធម្មតាគាត់អាចលក់រថយន្តបានច្រើនគ្រឿងនៅរៀងរាល់ថ្ងៃសៅរ៍ ហើយខាងក្រោមនេះជាបំណែងចែកប្រូបាបសម្រាប់ចំនួនរថយន្តដែលសង្ឃឹមលក់នៅថ្ងៃសៅរ៍។ ¦ Mr Sam sells cars in a company. He can usually sell several cars every Saturday. Below is the probability distribution of the number of cars he expects to sell on a Saturday.
tab $x$ ចំនួនឡានដែលបានលក់ ¦ $x$ number of cars sold | $P(X=x)$ ;; $0$ | $0.1$ ;; $1$ | $0.2$ ;; $2$ | $0.3$ ;; $3$ | $0.3$ ;; $4$ | $0.1$
- តើបំណែងចែកប្រូបាបខាងលើ ជាបំណែងចែកប្រូបាបនៃអថេរបែបណា? ¦ What kind of variable has the probability distribution above?
- រកចំនួនរថយន្តដែលលោក សំ សង្ឃឹមថានឹងលក់បាននៅថ្ងៃសៅរ៍។ ¦ Find the number of cars that Mr Sam expects to sell on a Saturday.
ans
k1 ដោយអថេរយកតម្លៃគត់ៗបំណែងចែកប្រូបាបខាងលើ ជាបំណែងចែកប្រូបាបនៃអថេរដាច់។ ¦ The variable takes whole values, so the distribution above is the probability distribution of a discrete variable.
k2 ចំនួនរថយន្តដែលលក់បានគិតជាមធ្យម ¦ The mean number of cars sold
L E(X)=\Sigma xP(X=x) ; \small=0(0.1)+1(0.2)+2(0.3)+3(0.3)+4(0.1) ; =2.1
lab note បំណកស្រាយ ¦ Interpretation || មានន័យថានៅថ្ងៃសៅរ៍គាត់សង្ឃឹមថានឹងលក់រថយន្តបានជាមធ្យមចំនួន $2$ គ្រឿង។ ¦ This means that on a Saturday he expects to sell on average $2$ cars.
model - នៅក្នុងឆ្នាំនេះប្រូបាបដែលតម្លៃផ្ទះនឹងឡើងថ្លៃ $20\%$ ស្មើនឹង $0.3$ ប្រូបាបដែលផ្ទះ នឹងឡើងថ្លៃ $10\%$ ស្មើនឹង $0.5$ ហើយប្រូបាបដែលតម្លៃផ្ទះនឹងចុះថ្លៃ $10\%$ ស្មើនឹង $0.1$។ តើអ្នកសង្ឃឹមថាតម្លៃផ្ទះនឹងឡើងថ្លៃប៉ុន្មានភាគរយ? ¦ This year the probability that house prices go up by $20\%$ is $0.3$, the probability that they go up by $10\%$ is $0.5$, and the probability that they go down by $10\%$ is $0.1$. By what percentage do you expect house prices to go up?
ans តាង $X$ ជាអថេរ “តម្លៃផ្ទះនឹងឡើងថ្លៃគិតជាភាគរយ”។ ¦ Let $X$ be the variable “rise of house prices in percent”.
p គេបានតារាងបំណែងចែកប្រូបាបនៃអថេរ $X$ ដូចខាងក្រោម។ ¦ The table of the probability distribution of $X$ is:
tab $x$ | $20\%$ | $10\%$ | $-10\%$ ;; $P(X=x)$ | $0.3$ | $0.5$ | $0.1$
p តាមរូបមន្ត $E(X)=\Sigma xP(X=x)$ ¦ With the formula $E(X)=\Sigma xP(X=x)$
L \small=\frac{20}{100}\times0.3+\frac{10}{100}\times0.5-\frac{10}{100}\times0.1
l $=0.1$ ឬ $10\%$ ¦ $=0.1$ or $10\%$
p ដូចនេះ យើងសង្ឃឹមទុកថា តម្លៃផ្ទះនឹងឡើងថ្លៃ $10\%$។ ¦ So we expect house prices to go up by $10\%$.
do - តារាងបំណែងចែកប្រូបាបខាងក្រោមបង្ហាញពីរង្វាន់ជាទឹកប្រាក់នៃឆ្នោតកោសនៅកន្លែងមួយ។ បើអ្នកទិញឆ្នោតមួយសន្លឹក គណនាប្រូបាបដែលនឹងឈ្នះឆ្នោត ¦ The probability distribution below shows the money prizes of a scratch lottery at one place. If you buy one ticket, calculate the probability of winning
tab រង្វាន់ (ពាន់រៀល) ¦ Prize (thousand riels) | ប្រូបាប ¦ Probability ;; $0$ | $0.45$ ;; $10$ | $0.30$ ;; $100$ | $0.20$ ;; $500$ | $0.05$
- $100$ ពាន់រៀល ¦ $100$ thousand riels
- យ៉ាងតិច $10$ ពាន់រៀល ¦ at least $10$ thousand riels
- មិនលើសពី $100$ ពាន់រៀល ¦ not more than $100$ thousand riels
- តើអ្នកសង្ឃឹមឈ្នះឆ្នោតប៉ុន្មានពាន់រៀល? ¦ How many thousand riels do you expect to win?
h2 2.3 សង្ឃឹមគណិតនៃអនុគមន៍អថេរចៃដន្យ $X$ ¦ Expected value of a function of a random variable $X$
h3 ក និយមន័យ ¦ Definition
p និយមន័យសង្ឃឹមគណិតអាចអនុវត្តន៍ចំពោះអនុគមន៍នៃអថេរចៃដន្យដូចជា $10X$ , $X^2$ , $(X-4),\ \ldots$។ ¦ The definition of the expected value can be used for functions of a random variable such as $10X$ , $X^2$ , $(X-4),\ \ldots$.
boxt និយមន័យ ¦ Definition || បើ $f(x)$ ជាអនុគមន៍នៃអថេរចៃដន្យដាច់ $X$ នោះ $E[f(X)]=\Sigma[f(x)\times P(X=x)]$។ ¦ If $f(x)$ is a function of the discrete random variable $X$, then $E[f(X)]=\Sigma[f(x)\times P(X=x)]$.
ex -
L E(10X)=\Sigma[10x\times P(X=x)] ; E(X^2)=\Sigma[x^2\times P(X=x)] ; E(X-4)=\Sigma[(x-4)\times P(X=x)]
model - $X$ ជាអថេរចៃដន្យ ដែលមានអនុគមន៍ដង់ស៊ីតេប្រូបាប $P(X=x)$ ចំពោះ $x=1,\ 2,\ 3$។ គណនា ¦ $X$ is a random variable with the probability density function $P(X=x)$ for $x=1,\ 2,\ 3$. Calculate
tab $x$ | $1$ | $2$ | $3$ ;; $P(X=x)$ | $0.1$ | $0.6$ | $0.3$
- $E(5X)$
- $E(X^2)$
- $E(5X+3)$។ ¦ $E(5X+3)$.
ans
k1 $E(5X)=\Sigma[5x\times P(X=x)]$
L \small=(5\times1)(0.1)+(5\times2)(0.6)+(5\times3)(0.3) ; =11
l ដូចនេះ $E(5X)=11$។ ¦ So $E(5X)=11$.
k2 $E(X^2)=\Sigma x^2\times P(X=x)$
L =1^2(0.1)+2^2(0.6)+3^2(0.3) ; =5.2
l ដូចនេះ $E(X^2)=5.2$។ ¦ So $E(X^2)=5.2$.
k3 $E(5X+3)=\Sigma[(5x+3)\times P(X=x)]$
L \footnotesize=(5\times1+3)(0.1)+(5\times2+3)(0.6)+(5\times3+3)(0.3) ; =0.8+7.8+5.4=14
l ដូចនេះ $E(5X+3)=14$។ ¦ So $E(5X+3)=14$.
h3 ខ លក្ខណៈ ¦ Properties
p បើ $X$ ជាអថេរចៃដន្យដាច់ នោះគេបាន ¦ If $X$ is a discrete random variable, then
l 1. $E(a)=a$ ដែល $a$ ជាចំនួនថេរ ¦ 1. $E(a)=a$ where $a$ is a constant
l 2. $E(aX)=aE(X)$ ដែល $a$ ជាចំនួនថេរ ¦ 2. $E(aX)=aE(X)$ where $a$ is a constant
l 3. $E(aX+b)=aE(X)+b$ ដែល $a$ និង $b$ ជាចំនួនថេរ ¦ 3. $E(aX+b)=aE(X)+b$ where $a$ and $b$ are constants
l 4. $E[f_1(X)+f_2(X)]$ $=E[f_1(X)]+E[f_2(X)]$ ដែល $f_1$ និង $f_2$ ជាអនុគមន៍នៃ $X$។ ¦ 4. $E[f_1(X)+f_2(X)]$ $=E[f_1(X)]+E[f_2(X)]$ where $f_1$ and $f_2$ are functions of $X$.
lab ans សម្រាយបញ្ជាក់ ¦ Proof
l 1. $E(a)=\Sigma[a\times P(X=x)]$
l $=a\Sigma P(X=x)=a$ ដោយ $\Sigma P(X=x)=1$។ ¦ $=a\Sigma P(X=x)=a$ because $\Sigma P(X=x)=1$.
l 2. $E(aX)=\Sigma ax\times P(X=x)$
l $=a\Sigma x\times P(X=x)=aE(X)$ ដោយ $\Sigma x\times P(X=x)=E(X)$។ ¦ $=a\Sigma x\times P(X=x)=aE(X)$ because $\Sigma x\times P(X=x)=E(X)$.
l 3. $E(aX+b)=\Sigma[(ax+b)\times P(X=x)]$
L =\Sigma ax\times P(X=x)+\Sigma b\times P(X=x) ; =a\Sigma x\times P(X=x)+b\Sigma P(X=x) ; =aE(X)+b
l 4. $E[f_1(X)+f_2(X)]$
// book: [f1(x) + f2x]
L =\Sigma\{[f_1(x)+f_2(x)]\times P(X=x)\} ; \small=\Sigma f_1(x)\times P(X=x)+\Sigma f_2(x)\times P(X=x) ; =E[f_1(X)]+E[f_2(X)]
l ដូចនេះ $E[f_1(X)+f_2(X)]$ $=E[f_1(X)]+E[f_2(X)]$។ ¦ So $E[f_1(X)+f_2(X)]$ $=E[f_1(X)]+E[f_2(X)]$.
model - អថេរចៃដន្យដាច់ $X$ មានអនុគមន៍ដង់ស៊ីតេ $P(X=x)$ ចំពោះ $x=1,\ 2,\ 3$។ ¦ A discrete random variable $X$ has the density function $P(X=x)$ for $x=1,\ 2,\ 3$.
tab $x$ | $1$ | $2$ | $3$ ;; $P(X=x)$ | $0.2$ | $0.3$ | $0.5$
- គណនា $E(3)$ ¦ Calculate $E(3)$
- $5E(X)+2$
- $E(X^2+4)$។ ¦ $E(X^2+4)$.
ans
k1 $E(3)=3$ ព្រោះ $3$ ជាចំនួនថេរ។ ¦ $E(3)=3$ because $3$ is a constant.
k2 ដំបូងត្រូវរក $E(X)$ សិន ¦ First find $E(X)$
L E(X)=\Sigma x\times P(X=x) ; =1(0.2)+2(0.3)+3(0.5)=2.3
L 5E(X)+2=5(2.3)+2=13.5
k3 $E(X^2+4)=E(X^2)+E(4)$
l តែ $E(4)=4$ និង $E(X^2)=\Sigma x^2\times P(X=x)$ ¦ but $E(4)=4$ and $E(X^2)=\Sigma x^2\times P(X=x)$
L =1^2(0.2)+2^2(0.3)+3^2(0.5)=5.9
l ដូចនេះ $E(X^2+4)=5.9+4=9.9$។ ¦ So $E(X^2+4)=5.9+4=9.9$.
do - អថេរចៃដន្យ $X$ មានអនុគមន៍ដង់ស៊ីតេប្រូបាប $P(X=0)=0.05$ , $P(X=1)=0.45$ និង $P(X=2)=0.5$។ គណនា ¦ A random variable $X$ has the probability density function $P(X=0)=0.05$ , $P(X=1)=0.45$ and $P(X=2)=0.5$. Calculate
- $\mu=E(X)$
- $E(X^2)$
- $E(5X^2+2X-3)$។ ¦ $E(5X^2+2X-3)$.
h1 3 វ៉ារ្យង់នៃអថេរ $X$ ¦ Variance of a variable $X$
h2 3.1 និយមន័យ ¦ Definition
h3 ក តាមវិធីពិសោធន៍ ¦ By experiment
p ចំពោះបំណែងចែកប្រេកង់ដែលមានតម្លៃមធ្យមស្មើនឹង $\mu$ និងវ៉ារ្យង់ស្មើនឹង $\sigma^2$ មានរូបមន្ត $\sigma^2=\frac{\Sigma f(X-\mu)^2}{\Sigma f}$ រូបមន្តនេះអាចសរសេរជា $\sigma^2=\frac{\Sigma fX^2}{\Sigma f}-\mu^2$។ ¦ For a frequency distribution with mean value $\mu$ and variance $\sigma^2$ there is the formula $\sigma^2=\frac{\Sigma f(X-\mu)^2}{\Sigma f}$. This formula can be written $\sigma^2=\frac{\Sigma fX^2}{\Sigma f}-\mu^2$.
h3 ខ តាមទ្រឹស្តីបទ ¦ By theory
boxt និយមន័យ ¦ Definition || វ៉ារ្យង់នៃអថេរចៃដន្យដាច់ $X$ តាងដោយ $Var(X)$ កំណត់ដោយ $Var(X)=E(X-\mu)^2$ ដែល $\mu=E(X)$។ $\sigma=\sqrt{Var(X)}$ ហៅថាគម្លាតស្តង់ដា។ ¦ The variance of a discrete random variable $X$, written $Var(X)$, is $Var(X)=E(X-\mu)^2$ where $\mu=E(X)$. $\sigma=\sqrt{Var(X)}$ is called the standard deviation.
L Var(X)=E(X-\mu)^2 ; =E(X^2-2\mu X+\mu^2) ; =E(X^2)-2\mu E(X)+E(\mu^2) ; =E(X^2)-2\mu^2+\mu^2 ; =E(X^2)-\mu^2
p ដូចនេះ $\boxed{Var(X)=E(X^2)-\mu^2}$ ដោយ $\mu=E(X)$ នោះ $\mu^2=E^2(X)$ ¦ So $\boxed{Var(X)=E(X^2)-\mu^2}$. Since $\mu=E(X)$, we have $\mu^2=E^2(X)$
p ដូចនេះ $\boxed{Var(X)=E(X^2)-E^2(X)}$។ ¦ So $\boxed{Var(X)=E(X^2)-E^2(X)}$.
ex - អថេរចៃដន្យដាច់ $X$ មានបំណែងចែកប្រូបាប ដូចក្នុងតារាងខាងក្រោម។ ¦ A discrete random variable $X$ has the probability distribution in the table below.
tab $\footnotesize x$ | $\footnotesize 1$ | $\footnotesize 2$ | $\footnotesize 3$ | $\footnotesize 4$ | $\footnotesize 5$ ;; $\footnotesize P(X=x)$ | $\footnotesize 0.1$ | $\footnotesize 0.3$ | $\footnotesize 0.2$ | $\footnotesize 0.3$ | $\footnotesize 0.1$
p គណនា៖ ¦ Calculate:
- $Var(X)$ ដោយប្រើរូបមន្ត $Var(X)=E(X-\mu)^2$ ¦ $Var(X)$ with the formula $Var(X)=E(X-\mu)^2$
- $Var(X)$ ដោយប្រើរូបមន្ត $Var(X)=E(X^2)-E^2(X)$។ ¦ $Var(X)$ with the formula $Var(X)=E(X^2)-E^2(X)$.
ans
k1 ដំបូងត្រូវរក $\mu$ ¦ First find $\mu$
l គេបាន $\mu=E(X)=\Sigma x\times P(X=x)$ ¦ We get $\mu=E(X)=\Sigma x\times P(X=x)$
L \small=1(0.1)+2(0.3)+3(0.2)+4(0.3)+5(0.1) ; =3
l គេបាន $Var(X)=E(X-3)^2$ ¦ We get $Var(X)=E(X-3)^2$
L =\Sigma(x-3)^2\times P(X=x) ; \small=4(0.1)+1(0.3)+0(0.2)+1(0.3)+4(0.1) ; =1.4
l ដូចនេះ $Var(X)=1.4$។ ¦ So $Var(X)=1.4$.
k2 ដំបូងត្រូវរក $E(X^2)$ ¦ First find $E(X^2)$
L E(X^2)=\Sigma x^2P(X=x) ; \small=1(0.1)+4(0.3)+9(0.2)+16(0.3)+25(0.1) ; =10.4
l គេបាន $Var(X)=E(X^2)-\mu^2$ ¦ We get $Var(X)=E(X^2)-\mu^2$
L =10.4-3^2=1.4
l ដូចនេះ $Var(X)=1.4$។ ¦ So $Var(X)=1.4$.
h2 3.2 លក្ខណៈនៃវ៉ារ្យង់ ¦ Properties of the variance
box 1. $Var(a)=0$ ដែល $a$ ជាចំនួនថេរ ¦ 1. $Var(a)=0$ where $a$ is a constant || 2. $Var(aX)=a^2Var(X)$ || 3. $Var(aX+b)=a^2Var(X)$ ដែល $a$ និង $b$ ជាចំនួនថេរ។ ¦ 3. $Var(aX+b)=a^2Var(X)$ where $a$ and $b$ are constants.
lab ans សម្រាយបញ្ជាក់ ¦ Proof
l 1. $Var(a)=E(a^2)-E^2(a)$
L =a^2-[E(a)]^2
l $=a^2-a^2=0$ ដោយ $E(a)=a$។ ¦ $=a^2-a^2=0$ because $E(a)=a$.
l 2. $Var(aX)=E(a^2X^2)-E^2(aX)$
L =a^2E(X^2)-[E(aX)]^2 ; =a^2E(X^2)-[aE(X)]^2 ; =a^2E(X^2)-a^2E^2(X) ; =a^2[E(X^2)-E^2(X)] ; =a^2Var(X)
l 3. $Var(aX+b)$
L =E(aX+b)^2-E^2(aX+b) ; =E(a^2X^2+2abX+b^2)-[E(aX+b)]^2 ; =a^2E(X^2)+2abE(X)+b^2-[aE(X)+b]^2 ; \small=a^2E(X^2)+2abE(X)+b^2-a^2E^2(X)-2abE(X)-b^2 ; =a^2E(X^2)-a^2E^2(X) ; =a^2[E(X^2)-E^2(X)] ; =a^2Var(X)
model - $X$ ជាអថេរចៃដន្យដែលមានបំណែងចែកប្រូបាប ដូចតារាងខាងក្រោម៖ ¦ $X$ is a random variable with the probability distribution in the table below:
tab $x$ | $10$ | $20$ | $30$ ;; $P(X=x)$ | $0.1$ | $0.6$ | $0.3$
p គណនា $Var(2X+3)$។ ¦ Calculate $Var(2X+3)$.
ans គេបាន $Var(2X+3)=2^2Var(X)=4Var(X)$ $(1)$ ¦ We get $Var(2X+3)=2^2Var(X)=4Var(X)$ $(1)$
L Var(X)=E(X^2)-E^2(X)
L E(X)=\Sigma x\times P(X=x) ; =10(0.1)+20(0.6)+30(0.3)=22
L E(X^2)=\Sigma x^2\times P(X=x) ; =100(0.1)+400(0.6)+900(0.3) ; =520
l គេបាន $Var(X)=520-(22)^2=36$ ¦ We get $Var(X)=520-(22)^2=36$
l តាម $(1)$ គេបាន $Var(2X+3)=4Var(X)$ ¦ From $(1)$ we get $Var(2X+3)=4Var(X)$
L =4\times36=144
l ដូចនេះ $Var(2X+3)=144$។ ¦ So $Var(2X+3)=144$.
do - តារាងបំណែងចែកប្រូបាបខាងក្រោមបង្ហាញពីចំនួនគ្រោះថ្នាក់ចរាចរណ៍ប្រចាំថ្ងៃនៅក្នុងទីក្រុងមួយ។ ¦ The probability distribution below shows the number of traffic accidents per day in a city.
tab ចំនួនគ្រោះថ្នាក់ចរាចរណ៍ $x$ ¦ Number of traffic accidents $x$ | $P(X=x)$ ;; $0$ | $0.10$ ;; $1$ | $0.20$ ;; $2$ | $0.45$ ;; $3$ | $0.15$ ;; $4$ | $0.05$ ;; $5$ | $0.05$
- គណនាមធ្យម ឬចំនួនគ្រោះថ្នាក់ចរាចរណ៍ដែលសង្ឃឹមទុកក្នុងមួយថ្ងៃ។ ¦ Calculate the mean, or the number of traffic accidents expected in one day.
- គណនាគម្លាតស្តង់ដា។ ¦ Calculate the standard deviation.
// book: √Var(x); 2. Var(X) = a²Var(X); 3. a²var(X)
sum បើ $X$ ជាអថេរចៃដន្យដាច់និង $p_1+p_2+p_3+\ldots+p_n=1$ នោះគេអាចសរសេរ $\Sigma p_i=1$ ដែល $i=1,\ 2,\ 3,\ldots,n$ ឬ $\Sigma P(X=x)=1$។ ¦ If $X$ is a discrete random variable and $p_1+p_2+p_3+\ldots+p_n=1$, we can write $\Sigma p_i=1$ where $i=1,\ 2,\ 3,\ldots,n$, or $\Sigma P(X=x)=1$. || អនុគមន៍ដែលអាចគណនាតម្លៃ $P(X=x)$ ចំពោះគ្រប់ $x$ ទាំងអស់ហៅថាអនុគមន៍ដង់ស៊ីតេប្រូបាបនៃអថេរចៃដន្យដាច់ $X$។ ¦ A function that gives the value $P(X=x)$ for every $x$ is called the probability density function of the discrete random variable $X$. || សង្ឃឹមគណិតនៃអថេរ $X$ ដែលតាងដោយ $E(X)$ ឱ្យដោយរូបមន្ត $E(X)=\Sigma xP(X=x)$ ឬសរសេរ $E(X)=\Sigma x_ip_i$ ដែល $i=1,\ 2,\ 3,\ldots,n$។ ¦ The expected value of a variable $X$, written $E(X)$, is given by the formula $E(X)=\Sigma xP(X=x)$, or $E(X)=\Sigma x_ip_i$ where $i=1,\ 2,\ 3,\ldots,n$. || បើ $f(x)$ ជាអនុគមន៍នៃអថេរចៃដន្យដាច់ $X$ នោះ $E[f(X)]=\Sigma[f(x)\times P(X=x)]$។ ¦ If $f(x)$ is a function of the discrete random variable $X$, then $E[f(X)]=\Sigma[f(x)\times P(X=x)]$. || លក្ខណៈនៃសង្ឃឹមគណិត ¦ Properties of the expected value || បើ $X$ ជាអថេរចៃដន្យដាច់ ហើយ $a$ និង $b$ ជាចំនួនថេរ នោះគេបាន៖ ¦ If $X$ is a discrete random variable and $a$ and $b$ are constants, then: || 1. $E(a)=a$ || 2. $E(aX)=aE(X)$ || 3. $E(aX+b)=aE(X)+b$។ ¦ 3. $E(aX+b)=aE(X)+b$. || វ៉ារ្យង់នៃអថេរចៃដន្យដាច់ $X$ តាងដោយ $Var(X)$ កំណត់ដោយ $Var(X)=E(X-\mu)^2$ ដែល $\mu=E(X)$។ $\sigma=\sqrt{Var(X)}$ ហៅថាគម្លាតស្តង់ដា ¦ The variance of a discrete random variable $X$, written $Var(X)$, is $Var(X)=E(X-\mu)^2$ where $\mu=E(X)$. $\sigma=\sqrt{Var(X)}$ is called the standard deviation || លក្ខណៈនៃវ៉ារ្យង់ ¦ Properties of the variance || បើ $X$ ជាអថេរចៃដន្យដាច់ ហើយ $a$ និង $b$ ជាចំនួនថេរ នោះគេបាន៖ ¦ If $X$ is a discrete random variable and $a$ and $b$ are constants, then: || 1. $Var(a)=0$ || 2. $Var(aX)=a^2Var(X)$ || 3. $Var(aX+b)=a^2Var(X)$។ ¦ 3. $Var(aX+b)=a^2Var(X)$.
q
* អថេរចៃដន្យដាច់ $R$ មានអនុគមន៍ដង់ស៊ីតេប្រូបាប $P(R=r)=c(3-r)$ ចំពោះ $r=0,\ 1,\ 2,\ 3$។ គណនាតម្លៃ $c$ រួចគូសក្រាបសសរតាងបំណែងចែកប្រូបាប។ ¦ A discrete random variable $R$ has the probability density function $P(R=r)=c(3-r)$ for $r=0,\ 1,\ 2,\ 3$. Calculate the value of $c$, then draw the column graph of the probability distribution.
* អថេរចៃដន្យដាច់ $X$ មានអនុគមន៍ដង់ស៊ីតេប្រូបាប ដូចបង្ហាញតាមតារាងខាងក្រោម៖ ¦ A discrete random variable $X$ has the probability density function shown in the table below:
tab $x$ | $P(X=x)$ ;; $-3$ | $0.1$ ;; $-2$ | $0.25$ ;; $-1$ | $0.3$ ;; $0$ | $0.15$ ;; $1$ | $d$
p គណនា៖ ¦ Calculate:
- តម្លៃ $d$ ¦ the value of $d$
- $P(-3\le X\lt 0)$
- $P(X\gt -1)$
- $P(-1\lt X\lt 1)$
- ម៉ូត។ ¦ the mode.
* អថេរចៃដន្យដាច់ $X$ មានអនុគមន៍ដង់ស៊ីតេប្រូបាប $P(X=x)$ ចំពោះ $x=5,\ 6,\ 7,\ 8,\ 9$ ដែលកំណត់ដោយតារាងខាងក្រោម៖ ¦ A discrete random variable $X$ has the probability density function $P(X=x)$ for $x=5,\ 6,\ 7,\ 8,\ 9$ given by the table below:
tab $x$ | $P(X=x)$ ;; $5$ | $\frac{3}{11}$ ;; $6$ | $\frac{2}{11}$ ;; $7$ | $\frac{1}{11}$ ;; $8$ | $\frac{2}{11}$ ;; $9$ | $\frac{3}{11}$
p គណនា $\mu$។ ¦ Calculate $\mu$.
* អថេរចៃដន្យ $X$ មានអនុគមន៍ដង់ស៊ីតេប្រូបាប $P(X=x)$ ចំពោះ $x=1,\ 2,\ 3$។ គណនា ¦ A random variable $X$ has the probability density function $P(X=x)$ for $x=1,\ 2,\ 3$. Calculate
tab $x$ | $1$ | $2$ | $3$ ;; $P(X=x)$ | $0.1$ | $0.4$ | $0.5$
- $E(X)$
- $E(X^2)$
- $E(2X^2+3X-5)$
- $Var(X)$។ ¦ $Var(X)$.
* គណនាចំនួនដងដែលសង្ឃឹមទុកថានឹងផ្ងារឡើងបានខាងរូបក្បាល ពេលណាគេបោះកាក់ពីរព្រមគ្នា។ ¦ Calculate how many heads you expect to come up when two coins are tossed at the same time.
* បើ $X$ ជាអថេរចៃដន្យដាច់ “ពិន្ទុដែលចេញពេលគេបោះគ្រាប់ឡុកឡាក់” ហើយអនុគមន៍ដង់ស៊ីតេប្រូបាបឱ្យដោយតារាងខាងក្រោម៖ ¦ $X$ is the discrete random variable “score that comes up when a die is thrown”, and its probability density function is given by the table below:
tab $\footnotesize x$ | $\footnotesize 1$ | $\footnotesize 2$ | $\footnotesize 3$ | $\footnotesize 4$ | $\footnotesize 5$ | $\footnotesize 6$ ;; $\footnotesize P(X=x)$ | $\footnotesize \frac{1}{6}$ | $\footnotesize \frac{1}{6}$ | $\footnotesize \frac{1}{5}$ | $\footnotesize y$ | $\footnotesize \frac{1}{5}$ | $\footnotesize \frac{1}{6}$
p គណនា៖ ¦ Calculate:
- តម្លៃ $y$ ¦ the value of $y$
- $E(X)$
- $E(X^2)$
- $Var(X)$
- $Var(4X)$។ ¦ $Var(4X)$.
* អថេរចៃដន្យដាច់ $X$ មានអនុគមន៍ដង់ស៊ីតេប្រូបាប $P(X=x)=kx$ ចំពោះ $x=1,\ 2,\ 3,\ 4,\ 5$ និង $P(X=x)=k(10-x)$ ចំពោះ $x=6,\ 7,\ 8,\ 9$។ គណនា៖ ¦ A discrete random variable $X$ has the probability density function $P(X=x)=kx$ for $x=1,\ 2,\ 3,\ 4,\ 5$ and $P(X=x)=k(10-x)$ for $x=6,\ 7,\ 8,\ 9$. Calculate:
- ចំនួនថេរ $k$ ¦ the constant $k$
- $E(X)$
- $Var(X)$
- $E(2X-3)$
- $Var(2X-3)$។ ¦ $Var(2X-3)$.
* នៅក្នុងប្រអប់មួយមានឃ្លីពណ៌ក្រហម $3$ និងឃ្លីពណ៌ស $4$។ គេចាប់យកឃ្លី $2$ ដោយចៃដន្យ (ករណីចាប់ហើយមិនដាក់ចូលវិញ)។ បើ $X$ ជាអថេរចៃដន្យ “ចំនួនឃ្លីពណ៌ក្រហមដែលចាប់បាន”។ គណនា៖ ¦ A box holds $3$ red marbles and $4$ white marbles. $2$ marbles are taken at random (they are not put back). Let $X$ be the random variable “number of red marbles taken”. Calculate:
- ចំនួនឃ្លីពណ៌ក្រហមដែលសង្ឃឹមទុក ¦ the expected number of red marbles
- គម្លាតស្តង់ដានៃ $X$។ ¦ the standard deviation of $X$.
* គេជ្រើសរើសបង្កើតជាក្រុមមួយមានគ្នា $3$ នាក់ ចេញពីមនុស្សប្រុស $6$ នាក់និងមនុស្សស្រី $5$ នាក់។ បើ $X$ ជាអថេរចៃដន្យ “ចំនួនមនុស្សស្រីក្នុងក្រុម”។ គណនា ¦ A group of $3$ people is chosen from $6$ men and $5$ women. Let $X$ be the random variable “number of women in the group”. Calculate
- $E(X)$
- $E(X^2)$
- $Var(X)$
- គម្លាតស្តង់ដានៃ $X$។ ¦ the standard deviation of $X$.
* តារាងបំណែងចែកប្រូបាបខាងក្រោម បង្ហាញពីចំនួនគ្រោះថ្នាក់ចរាចរណ៍ប្រចាំថ្ងៃក្នុងទីក្រុងមួយ។ ¦ The probability distribution below shows the number of traffic accidents per day in a city.
tab $x$ | $P(X=x)$ ;; $1$ | $0.20$ ;; $2$ | $0.40$ ;; $3$ | $0.20$ ;; $4$ | $0.15$ ;; $5$ | $0.05$
p គណនា៖ ¦ Calculate:
- ចំនួនគ្រោះថ្នាក់ចរាចរណ៍ ដែលសង្ឃឹមទុកក្នុង $1$ ថ្ងៃ ¦ the number of traffic accidents expected in $1$ day
- វ៉ារ្យង់។ ¦ the variance.
`({f1,f2}));
}

;
/* ---------- Answers to grade 12, chapter 6 lesson 1, book 12a pages 134-149 ---------- */
{
const gr=(col)=>DW((col?'Column graph':'Graph with vertical lines')+': P(R=0) = 1/2, P(R=1) = 1/3, P(R=2) = 1/6, P(R=3) = 0',290,225,g=>{const x0=60,y=v=>190-300*v;g.a(x0,190,278,190,1.6).a(x0,190,x0,12,1.6).v(x0+42,20,'P(R = r)',14).t(272,208,'r',14);[[1/6,'1/6'],[1/3,'1/3'],[1/2,'1/2']].forEach(([v,t],i)=>g.l(x0-4,y(v),x0+4,y(v),1.5).t(x0-9,y(v)+5,t,14,'end').l(x0,y(v),x0+35+(2-i)*48,y(v),1.2,1));[1/2,1/3,1/6,0].forEach((v,i)=>{const x=x0+35+i*48;if(col&&v)g.r(x-24,y(v),48,300*v,.18,1.8);if(!col){if(v)g.l(x,190,x,y(v),2.4);g.dot(x,y(v))}g.t(x,208,i,14)})}),
g1=gr(0),g2=gr(1);
answers('g12-random-variable',MA`
do
*
k1 $\Sigma P(X=x)=1$
L 0.1+0.3+c+0.2+0.1=1 ; 0.7+c=1 ; c=0.3
k2 $P(2\le X\le 4)$
L =P(X=2)+P(X=3)+P(X=4) ; =0.3+0.3+0.2=0.8
k3 $P(X\lt 3)=P(X=1)+P(X=2)$
L =0.1+0.3=0.4
*
k1 
L P(R=0)=c(3-0)=3c ; P(R=1)=c(3-1)=2c ; P(R=2)=c(3-2)=c ; P(R=3)=c(3-3)=0
tab $r$ | $0$ | $1$ | $2$ | $3$ ;; $P(R=r)$ | $3c$ | $2c$ | $c$ | $0$
k2 $\Sigma P(R=r)=1$
L 3c+2c+c+0=1 ; 6c=1 ; c=\frac{1}{6}
k3 គេបាន $P(R=0)=\frac{1}{2}$ , $P(R=1)=\frac{1}{3}$ , $P(R=2)=\frac{1}{6}$ , $P(R=3)=0$ ¦ We get $P(R=0)=\frac{1}{2}$ , $P(R=1)=\frac{1}{3}$ , $P(R=2)=\frac{1}{6}$ , $P(R=3)=0$
@g1
*
p តាង $X$ ជារង្វាន់គិតជាពាន់រៀល ¦ Let $X$ be the prize in thousand riels
k1 $P(X=100)=0.20$
k2 $P(X\ge 10)=0.30+0.20+0.05=0.55$
k3 $P(X\le 100)=0.45+0.30+0.20=0.95$
k4 $E(X)=\Sigma xP(X=x)$
L \small=0(0.45)+10(0.30)+100(0.20)+500(0.05) ; =3+20+25=48
l ដូចនេះ អ្នកសង្ឃឹមឈ្នះ $48$ ពាន់រៀល។ ¦ So you expect to win $48$ thousand riels.
*
k1 $\mu=E(X)=\Sigma x\times P(X=x)$
L =0(0.05)+1(0.45)+2(0.5)=1.45
k2 $E(X^2)=\Sigma x^2\times P(X=x)$
L =0(0.05)+1(0.45)+4(0.5)=2.45
k3 $E(5X^2+2X-3)=5E(X^2)+2E(X)-3$
L =5(2.45)+2(1.45)-3 ; =12.25+2.9-3=12.15
*
k1 $\mu=E(X)=\Sigma x\times P(X=x)$
L \footnotesize=0(0.10)+1(0.20)+2(0.45)+3(0.15)+4(0.05)+5(0.05) ; =0.2+0.9+0.45+0.2+0.25=2
l ដូចនេះ គេសង្ឃឹមទុកថាមានគ្រោះថ្នាក់ $2$ ក្នុងមួយថ្ងៃ។ ¦ So $2$ accidents are expected in one day.
k2 $E(X^2)=\Sigma x^2\times P(X=x)$
L \footnotesize=0(0.10)+1(0.20)+4(0.45)+9(0.15)+16(0.05)+25(0.05) ; =0.2+1.8+1.35+0.8+1.25=5.4
L Var(X)=E(X^2)-\mu^2 ; =5.4-2^2=1.4 ; \sigma=\sqrt{1.4}\approx1.18
q
*
L P(R=0)=3c ; P(R=1)=2c ; P(R=2)=c ; P(R=3)=0
l $\Sigma P(R=r)=1$ នោះ $6c=1$ នាំឱ្យ $c=\frac{1}{6}$ ¦ $\Sigma P(R=r)=1$, so $6c=1$, which gives $c=\frac{1}{6}$
tab $r$ | $0$ | $1$ | $2$ | $3$ ;; $P(R=r)$ | $\frac{1}{2}$ | $\frac{1}{3}$ | $\frac{1}{6}$ | $0$
@g2
*
k1 $0.1+0.25+0.3+0.15+d=1$
L 0.8+d=1 ; d=0.2
k2 $P(-3\le X\lt 0)$
L =P(X=-3)+P(X=-2)+P(X=-1) ; =0.1+0.25+0.3=0.65
k3 $P(X\gt -1)=P(X=0)+P(X=1)$
L =0.15+0.2=0.35
k4 $P(-1\lt X\lt 1)=P(X=0)=0.15$
k5 ប្រូបាបធំជាងគេគឺ $P(X=-1)=0.3$ ដូចនេះ ម៉ូតស្មើនឹង $-1$។ ¦ The greatest probability is $P(X=-1)=0.3$, so the mode is $-1$.
*
L \mu=\Sigma x\times P(X=x) ; \small=5\left(\frac{3}{11}\right)+6\left(\frac{2}{11}\right)+7\left(\frac{1}{11}\right)+8\left(\frac{2}{11}\right)+9\left(\frac{3}{11}\right) ; =\frac{15+12+7+16+27}{11} ; =\frac{77}{11}=7
*
k1 $E(X)=1(0.1)+2(0.4)+3(0.5)=2.4$
k2 $E(X^2)=1(0.1)+4(0.4)+9(0.5)=6.2$
k3 $E(2X^2+3X-5)=2E(X^2)+3E(X)-5$
L =2(6.2)+3(2.4)-5 ; =12.4+7.2-5=14.6
k4 $Var(X)=E(X^2)-E^2(X)$
L =6.2-(2.4)^2 ; =6.2-5.76=0.44
*
p តាង $X$ ជាចំនួនកាក់ដែលផ្ងារឡើងខាងរូបក្បាល។ $X$ យកតម្លៃ $0$ , $1$ ឬ $2$។ ¦ Let $X$ be the number of coins that show heads. $X$ takes the values $0$ , $1$ or $2$.
tab $x$ | $0$ | $1$ | $2$ ;; $P(X=x)$ | $0.25$ | $0.5$ | $0.25$
L E(X)=0(0.25)+1(0.5)+2(0.25)=1
l ដូចនេះ គេសង្ឃឹមទុកថាបានរូបក្បាល $1$ ដង។ ¦ So we expect $1$ head.
*
k1 $\frac{1}{6}+\frac{1}{6}+\frac{1}{5}+y+\frac{1}{5}+\frac{1}{6}=1$
L \frac{9}{10}+y=1 ; y=\frac{1}{10}
k2 $E(X)=\Sigma x\times P(X=x)$
L =\frac{1}{6}+\frac{2}{6}+\frac{3}{5}+\frac{4}{10}+\frac{5}{5}+\frac{6}{6} ; =\frac{5+10+18+12+30+30}{30} ; =\frac{105}{30}=\frac{7}{2}=3.5
k3 $E(X^2)=\Sigma x^2\times P(X=x)$
L =\frac{1}{6}+\frac{4}{6}+\frac{9}{5}+\frac{16}{10}+\frac{25}{5}+\frac{36}{6} ; =\frac{5+20+54+48+150+180}{30} ; =\frac{457}{30}\approx15.23
k4 $Var(X)=E(X^2)-E^2(X)$
L =\frac{457}{30}-\left(\frac{7}{2}\right)^2 ; =\frac{457}{30}-\frac{49}{4} ; =\frac{914-735}{60}=\frac{179}{60}\approx2.98
k5 $Var(4X)=4^2Var(X)$
L =16\times\frac{179}{60}=\frac{716}{15}\approx47.73
*
tab $x$ | $1$ | $2$ | $3$ ;; $P(X=x)$ | $k$ | $2k$ | $3k$ ;; $x$ | $4$ | $5$ | $6$ ;; $P(X=x)$ | $4k$ | $5k$ | $4k$ ;; $x$ | $7$ | $8$ | $9$ ;; $P(X=x)$ | $3k$ | $2k$ | $k$
k1 $\Sigma P(X=x)=1$
L \small k+2k+3k+4k+5k+4k+3k+2k+k=1 ; 25k=1 ; k=\frac{1}{25}
k2 $E(X)=\Sigma x\times P(X=x)$
L =\frac{1+4+9+16+25}{25} ; \quad+\frac{24+21+16+9}{25} ; =\frac{125}{25}=5
k3 $E(X^2)=\Sigma x^2\times P(X=x)$
L =\frac{1+8+27+64+125}{25} ; \quad+\frac{144+147+128+81}{25} ; =\frac{725}{25}=29 ; Var(X)=29-5^2=4
k4 $E(2X-3)=2E(X)-3$
L =2\times5-3=7
k5 $Var(2X-3)=2^2Var(X)$
L =4\times4=16
*
p ចំនួនករណីអាច $C(7,2)=21$ ¦ Number of possible cases $C(7,2)=21$
L P(X=0)=\frac{C(4,2)}{21}=\frac{6}{21} ; P(X=1)=\frac{C(3,1)\times C(4,1)}{21}=\frac{12}{21} ; P(X=2)=\frac{C(3,2)}{21}=\frac{3}{21}
k1 $E(X)=0\left(\frac{6}{21}\right)+1\left(\frac{12}{21}\right)+2\left(\frac{3}{21}\right)$
L =\frac{18}{21}=\frac{6}{7}\approx0.86
k2 $E(X^2)=0\left(\frac{6}{21}\right)+1\left(\frac{12}{21}\right)+4\left(\frac{3}{21}\right)$
L =\frac{24}{21}=\frac{8}{7} ; Var(X)=\frac{8}{7}-\left(\frac{6}{7}\right)^2 ; =\frac{56-36}{49}=\frac{20}{49} ; \sigma=\sqrt{\frac{20}{49}}=\dfrac{2\sqrt{5}}{7}\approx0.64
*
p ចំនួនករណីអាច $C(11,3)=165$ ¦ Number of possible cases $C(11,3)=165$
L P(X=0)=\frac{C(6,3)}{165}=\frac{20}{165} ; P(X=1)=\frac{C(5,1)\times C(6,2)}{165}=\frac{75}{165} ; P(X=2)=\frac{C(5,2)\times C(6,1)}{165}=\frac{60}{165} ; P(X=3)=\frac{C(5,3)}{165}=\frac{10}{165}
k1 $E(X)=\Sigma x\times P(X=x)$
L \small=\frac{0\times20+1\times75+2\times60+3\times10}{165} ; =\frac{225}{165}=\frac{15}{11}\approx1.36
k2 $E(X^2)=\Sigma x^2\times P(X=x)$
L \small=\frac{0\times20+1\times75+4\times60+9\times10}{165} ; =\frac{405}{165}=\frac{27}{11}\approx2.45
k3 $Var(X)=E(X^2)-E^2(X)$
L =\frac{27}{11}-\left(\frac{15}{11}\right)^2 ; =\frac{297-225}{121}=\frac{72}{121}\approx0.60
k4 $\sigma=\sqrt{\frac{72}{121}}=\dfrac{6\sqrt{2}}{11}\approx0.77$
*
k1 $E(X)=\Sigma x\times P(X=x)$
L \small=1(0.20)+2(0.40)+3(0.20)+4(0.15)+5(0.05) ; =0.2+0.8+0.6+0.6+0.25=2.45
l ដូចនេះ គេសង្ឃឹមទុកថាមានគ្រោះថ្នាក់ជាមធ្យម $2.45$ ក្នុង $1$ ថ្ងៃ។ ¦ So on average $2.45$ accidents are expected in $1$ day.
k2 $E(X^2)=\Sigma x^2\times P(X=x)$
L \small=1(0.20)+4(0.40)+9(0.20)+16(0.15)+25(0.05) ; =0.2+1.6+1.8+2.4+1.25=7.25 ; Var(X)=E(X^2)-E^2(X) ; =7.25-(2.45)^2=1.2475
`({g1,g2}));
}

;
/* ---------- Grade 12, chapter 6 lesson 2, book 12a pages 150-159 ---------- */
{
const f1=DW('Graph with vertical lines: P(X=0) = 0.1780, P(X=1) = 0.3560, P(X=2) = 0.2966, P(X=3) = 0.1318',290,270,g=>{const x0=80,y=v=>235-540*v;g.a(x0,235,280,235,1.6).a(x0,235,x0,12,1.6).v(x0+42,20,'P(X = x)',14).t(274,253,'X',14);[.178,.356,.2966,.1318].forEach((v,i)=>{const x=x0+38+i*42;g.l(x,235,x,y(v),2.4).dot(x,y(v)).t(x,253,i,14).l(x0-4,y(v),x0+4,y(v),1.5).t(x0-9,y(v)+5,v.toFixed(4),14,'end')})});
chapter('g12-binomial','6.2',_`បំណែងចែកទ្វេធា ¦ Binomial distribution`,['g12-binomial-mode'],MD`
goal គណនាប្រូបាបនៃអថេរទ្វេធា $X$ នៃបំណែងចែកទ្វេធា ¦ Calculate probabilities of a binomial variable $X$ of a binomial distribution || គណនាសង្ឃឹមគណិតនិងវ៉ារ្យង់នៃអថេរ $X$ ¦ Calculate the expected value and the variance of the variable $X$ || គណនាតម្លៃ $X$ ដែលកើតឡើងញឹកញាប់ជាងគេ។ ¦ Calculate the value of $X$ that happens most often.
h1 1 បំណែងចែកទ្វេធា ¦ Binomial distribution
h2 1.1 ការពិសោធទ្វេធា ¦ Binomial experiment
ex 1 ក្នុងការពិសោធបោះកាក់មួយដែលមានមុខ $H$ និង $T$ លទ្ធផលមានតែ $2$ យ៉ាងគត់គឺ “ចេញមុខ $H$” ឬ “ចេញមុខ $T$”។ ¦ In the experiment of tossing a coin with sides $H$ and $T$ there are only $2$ outcomes: “side $H$ comes up” or “side $T$ comes up”.
p បើគេមានបំណងចង់បោះឱ្យបានមុខ $H$ នោះពេលគេបោះបានមុខ $H$ ដូចបំណង គេថាពិសោធន៍នេះបាន “ជោគជ័យ” ហើយបើបោះបានមុខ $T$ នោះគេថា “បរាជ័យ”។ ¦ If we want side $H$, then when side $H$ comes up as we want we say that the experiment is a “success”, and when side $T$ comes up we say it is a “failure”.
ex 2 ក្នុងការពិសោធបោះគ្រាប់ឡុកឡាក់មួយ គេមានបំណងចង់ឱ្យចេញលេខ $5$។ បើគេបោះបានលេខ $5$ ដូចបំណងនោះគេថា “ជោគជ័យ” ផ្ទុយទៅវិញគេថា “បរាជ័យ”។ ¦ In the experiment of throwing a die, we want the number $5$. If the number $5$ comes up as we want we say “success”, and otherwise we say “failure”.
boxt និយមន័យ ¦ Definition || ការពិសោធទ្វេធា គឺជាពិសោធន៍ដែលមានលក្ខណៈដូចតទៅ៖ ¦ A binomial experiment is an experiment with these properties: || 1. ការពិសោធមាន $n$ វិញ្ញាសាដូចគ្នា ហើយវិញ្ញាសានីមួយៗមិនទាក់ទងគ្នា។ ¦ 1. The experiment has $n$ identical trials, and the trials are independent. || 2. វិញ្ញាសានីមួយៗមានលទ្ធផលមួយក្នុងចំណោម “ជោគជ័យ” ឬ “បរាជ័យ”។ ¦ 2. Each trial has one of the outcomes “success” or “failure”. || 3. ប្រូបាប $p$ នៃ “ជោគជ័យ” រក្សាតម្លៃថេរចំពោះគ្រប់វិញ្ញាសា ហើយប្រូបាបនៃ “បរាជ័យ” គឺ $q=1-p$។ ¦ 3. The probability $p$ of “success” stays the same in all trials, and the probability of “failure” is $q=1-p$. || 4. អថេរចៃដន្យទ្វេធា $X$ គឺជាចំនួនដងនៃ “ជោគជ័យ” ក្នុង $n$ វិញ្ញាសានៃការពិសោធ។ ¦ 4. The binomial random variable $X$ is the number of “successes” in the $n$ trials of the experiment. || 5. បំណែងចែកទ្វេធា គឺជាបំណែងចែកប្រូបាបនៃអថេរចៃដន្យទ្វេធា $X$។ ¦ 5. The binomial distribution is the probability distribution of the binomial random variable $X$.
h2 1.2 ច្បាប់ទ្វេធានៃប្រូបាប ¦ Binomial law of probability
ex 1 គេបោះកាក់មួយដែលមិនស្មើសាច់ល្អ កាក់មានមុខពីរគឺមុខ $H$ និង $T$។ ប្រូបាបដែលនឹងចេញបានខាងក្បាលស្មើនឹង $\frac{2}{3}$ បើគេបោះកាក់នោះ $4$ ដង ចូរគណនាប្រូបាបដែលនឹងចេញមុខ $H$ ចំនួន $2$ ដង។ ¦ An unfair coin with two sides, $H$ and $T$, is tossed. The probability that heads comes up is $\frac{2}{3}$. If the coin is tossed $4$ times, calculate the probability that side $H$ comes up $2$ times.
p គេពិនិត្យមើល “ការចេញមុខ $H$” ជាជោគជ័យ ¦ We take “side $H$ comes up” as the success
p គេបាន $P(H)=\frac{2}{3}$ នាំឱ្យ $P(T)=1-\frac{2}{3}=\frac{1}{3}$។ ¦ We have $P(H)=\frac{2}{3}$, which gives $P(T)=1-\frac{2}{3}=\frac{1}{3}$.
p ប្រូបាបដែលចេញមុខ $H$ ពីរដងនិងមុខ $T$ ពីរដងតាមលំដាប់ស្មើនឹង ¦ The probability that side $H$ comes up twice and then side $T$ twice, in this order, is
l $P(HHTT)=\left(\frac{2}{3}\right)^2\times\left(\frac{1}{3}\right)^2$ (ព្រឹត្តិការណ៍តាមលំដាប់មិនទាក់ទងគ្នា) ¦ $P(HHTT)=\left(\frac{2}{3}\right)^2\times\left(\frac{1}{3}\right)^2$ (the events in order are independent)
p ប៉ុន្តែការចេញបានមុខ $H$ ពីរដងនិងមុខ $T$ ពីរដងអាចមាន $6$ ករណី៖ ¦ But side $H$ twice and side $T$ twice can come up in $6$ cases:
l $(HHTT)$, $(HTTH)$, $(TTHH)$, $(THTH)$, $(HTHT)$ និង $(THHT)$ ¦ $(HHTT)$, $(HTTH)$, $(TTHH)$, $(THTH)$, $(HTHT)$ and $(THHT)$
p ចំនួនករណីនេះគឺជាចំនួនបន្សំ $C(4,\ 2)=\frac{4\times3}{2}=6$ ករណី។ ¦ This number of cases is the number of combinations $C(4,\ 2)=\frac{4\times3}{2}=6$ cases.
p ដោយករណីនីមួយៗមានប្រូបាបស្មើគ្នា ¦ All the cases have the same probability
p គេបាន $P($ចេញបានមុខ $H$ ពីរដង$)$ ¦ We get $P($side $H$ comes up twice$)$
L =C(4,\ 2)\times\left(\frac{2}{3}\right)^2\left(\frac{1}{3}\right)^2 ; =6\times\left(\frac{2}{3}\right)^2\left(\frac{1}{3}\right)^2=\frac{8}{27}
p ដូចនេះ ប្រូបាបដែលនឹងចេញមុខ $H$ ពីរដងពេលគេបោះកាក់មួយចំនួន $4$ ដងស្មើនឹង $\frac{8}{27}$។ ¦ So the probability that side $H$ comes up twice when the coin is tossed $4$ times is $\frac{8}{27}$.
ex 2 គេដឹងថាប្រូបាបដែលសិស្សម្នាក់ប្រឡងជាប់តេស្តគណិតវិទ្យាស្មើនឹង $0.75$។ គណនាប្រូបាបដែលសិស្សមួយក្រុមមានគ្នា $10$ នាក់ប្រឡងជាប់តេស្តគណិតវិទ្យាលើសពី $5$ នាក់។ ¦ The probability that a student passes a maths test is $0.75$. Calculate the probability that in a group of $10$ students more than $5$ pass the maths test.
p គេត្រូវយក “សិស្សប្រឡងជាប់តេស្តគណិតវិទ្យា” ជាជោគជ័យ ¦ We take “a student passes the maths test” as the success
p តាង $S$ ជាព្រឹត្តិការណ៍ដែលសិស្សប្រឡងជាប់តេស្តគណិតវិទ្យា ¦ Let $S$ be the event that a student passes the maths test
p $F$ ព្រឹត្តិការណ៍ដែលសិស្សប្រឡងមិនជាប់តេស្តគណិតវិទ្យា ¦ $F$ the event that a student does not pass the maths test
p គេបាន $P(S)=0.75$ នាំឱ្យ $P(F)=1-0.75=0.25$ ¦ We have $P(S)=0.75$, which gives $P(F)=1-0.75=0.25$
p បើ $X$ ជាអថេរចៃដន្យដែលជា “ចំនួនសិស្សដែលប្រឡងជាប់តេស្តគណិតវិទ្យា” គេបានប្រូបាបដែលសិស្សប្រឡងជាប់តេស្តគណិតវិទ្យាលើសពី $5$ នាក់កំណត់ដោយ $P(X\gt 5)$។ ¦ Let $X$ be the random variable “number of students who pass the maths test”. The probability that more than $5$ students pass the maths test is $P(X\gt 5)$.
L P(X\gt 5)=P(X=6)+P(X=7) ; \quad+P(X=8)+P(X=9)+P(X=10)
p តាមរូបមន្តអនុគមន៍ដង់ស៊ីតេប្រូបាបនៃអថេរ $X$៖ $P(X=x)=C(n,\ x)\times p^xq^{n-x}$ , $x=0,\ 1,\ 2,\ldots,10$ ¦ With the formula of the probability density function of the variable $X$: $P(X=x)=C(n,\ x)\times p^xq^{n-x}$ , $x=0,\ 1,\ 2,\ldots,10$
L P(X=6) ; =C(10,\ 6)\times(0.75)^6(0.25)^4=0.1460
L P(X=7) ; =C(10,\ 7)\times(0.75)^7(0.25)^3=0.2503
// book: (0.25)^3
L P(X=8) ; =C(10,\ 8)\times(0.75)^8(0.25)^2=0.2816
L P(X=9) ; =C(10,\ 9)\times(0.75)^9(0.25)=0.1877
L P(X=10) ; =C(10,\ 10)\times(0.75)^{10}(0.25)^0=0.0563
L P(X\gt 5) ; \small=0.1460+0.2503+0.2816+0.1877+0.0563 ; =0.9219
p ដូចនេះ ប្រូបាបដែលសិស្សមួយក្រុមមានគ្នា $10$ នាក់ប្រឡងជាប់តេស្តគណិតវិទ្យាលើសពី $5$ នាក់ស្មើនឹង $0.9219$។ ¦ So the probability that in a group of $10$ students more than $5$ pass the maths test is $0.9219$.
box ក្នុងការពិសោធទ្វេធាដែលមាន $n$ វិញ្ញាសា បើប្រូបាបដែលបានជោគជ័យស្មើនឹង $p$ ប្រូបាបដែលបរាជ័យស្មើនឹង $q$ $(q=1-p)$ និង $X$ ជាអថេរចៃដន្យទ្វេធា នោះអនុគមន៍ដង់ស៊ីតេប្រូបាបនៃអថេរ $X$ កំណត់ដោយ៖ $P(X=x)=C(n,\ x)p^x(1-p)^{n-x}$ ដែល $x=0,\ 1,\ 2,\ 3,\ldots,n$។ ¦ In a binomial experiment with $n$ trials, if the probability of success is $p$, the probability of failure is $q$ $(q=1-p)$ and $X$ is the binomial random variable, then the probability density function of the variable $X$ is: $P(X=x)=C(n,\ x)p^x(1-p)^{n-x}$ where $x=0,\ 1,\ 2,\ 3,\ldots,n$. || បើ $X$ ជាអថេរចៃដន្យទ្វេធា នោះគេអាចសរសេរ $X\sim Bin(n,\ p)$ ដែល $n,\ p$ ជាប៉ារ៉ាម៉ែត្រនៃបំណែងចែក។ ¦ If $X$ is a binomial random variable, we can write $X\sim Bin(n,\ p)$ where $n,\ p$ are the parameters of the distribution.
model - បើ $X$ ជាអថេរនៃ $Bin(n,\ 0.6)$ ហើយ $P(X\lt 1)=0.0256$។ គណនាតម្លៃ $n$។ ¦ $X$ is a variable of $Bin(n,\ 0.6)$ and $P(X\lt 1)=0.0256$. Calculate the value of $n$.
ans តាមសម្មតិកម្ម $X\sim Bin(n,\ 0.6)$ ហើយ $P(X\lt 1)=P(X=0)=0.0256$ $(1)$ ¦ We are given $X\sim Bin(n,\ 0.6)$ and $P(X\lt 1)=P(X=0)=0.0256$ $(1)$
p ម្យ៉ាងទៀត $P(X=x)=C(n,\ x)p^x(1-p)^{n-x}$ ¦ Also $P(X=x)=C(n,\ x)p^x(1-p)^{n-x}$
L P(X=0)=C(n,\ 0)\times(0.6)^0(0.4)^{n-0} ; =(0.4)^n\quad(2)
p តាមទំនាក់ទំនង $(1)$ និង $(2)$ គេបានសមីការ $0.0256=(0.4)^n$ ¦ From $(1)$ and $(2)$ we get the equation $0.0256=(0.4)^n$
L \log(0.0256)=n\log(0.4)
l $-1.592=n(-0.398)$ ឬ $n=\frac{1.592}{0.398}$ ¦ $-1.592=n(-0.398)$ or $n=\frac{1.592}{0.398}$
p ដូចនេះ $n=4$។ ¦ So $n=4$.
do - ប្រូបាបដែលកីឡាករបាញ់ព្រួញម្នាក់បាញ់ចំគោលដៅស្មើនឹង $p$ ហើយប្រូបាបដែលគាត់បាញ់ខុសគោលដៅស្មើនឹង $q$។ សរសេរប្រូបាបដែលកីឡាករនោះបាញ់ចំនួន $10$ ដងដោយចំគោលដៅចំនួន $6$ ដង។ ¦ The probability that an archer hits the target is $p$, and the probability that the archer misses the target is $q$. Write the probability that the archer shoots $10$ times and hits the target $6$ times.
h1 2 សង្ឃឹមគណិតនិងវ៉ារ្យង់នៃអថេរចៃដន្យ $X$ ¦ Expected value and variance of the random variable $X$
p បើអថេរចៃដន្យទ្វេធានៃបំណែងចែកទ្វេធា នោះគេអាចរកសង្ឃឹមគណិតនិងវ៉ារ្យង់នៃ $X$ តាមច្បាប់ទ្វេធានៃប្រូបាបខាងក្រោម៖ ¦ For a binomial random variable of a binomial distribution, the expected value and the variance of $X$ can be found with this binomial law of probability:
boxt ច្បាប់ទ្វេធានៃប្រូបាប ¦ Binomial law of probability || បើ $X$ ជាអថេរចៃដន្យនៃ $Bin(n,\ p)$ នោះ $E(X)=np$ ហើយវ៉ារ្យង់តាងដោយ $Var(X)=np(1-p)$។ ¦ If $X$ is a random variable of $Bin(n,\ p)$, then $E(X)=np$ and the variance is $Var(X)=np(1-p)$.
ex - ឧបមាថាប្រូបាបដែលជាថ្ងៃមានភ្លៀងស្មើនឹង $0.4$។ គណនាចំនួនថ្ងៃមានភ្លៀងដែលសង្ឃឹមទុកក្នុងមួយសប្តាហ៍និងគម្លាតស្តង់ដា។ ¦ Suppose that the probability of a rainy day is $0.4$. Calculate the expected number of rainy days in one week and the standard deviation.
p គេយក “ថ្ងៃមានភ្លៀង” ជាជោគជ័យ ¦ We take “a rainy day” as the success
p គេបាន $p=0.4$ , $q=1-p=1-0.4=0.6$ ¦ We have $p=0.4$ , $q=1-p=1-0.4=0.6$
p តាង $X$ ជាអថេរចៃដន្យដែលជា “ចំនួនថ្ងៃមានភ្លៀងក្នុងមួយសប្តាហ៍” ¦ Let $X$ be the random variable “number of rainy days in one week”
p នោះ $X$ ជាអថេរនៃ $Bin(n,\ p)$ ដែល $n=7$ ហើយ $p=0.4$ ¦ Then $X$ is a variable of $Bin(n,\ p)$ where $n=7$ and $p=0.4$
p តាមច្បាប់ទ្វេធាខាងលើ ¦ By the binomial law above
L E(X)=np=7\times0.4=2.8 ; Var(X)=np(1-p) ; =7\times0.4(1-0.4)=1.68
// book: √Var(x)
p គម្លាតស្តង់ដា គឺជាឫសការេនៃវ៉ារ្យង់ គេបានគម្លាតស្តង់ដា $\sqrt{Var(X)}=\sqrt{1.68}=1.30$ ថ្ងៃ។ ¦ The standard deviation is the square root of the variance, so the standard deviation is $\sqrt{Var(X)}=\sqrt{1.68}=1.30$ days.
p ដូចនេះ ចំនួនថ្ងៃមានភ្លៀងដែលសង្ឃឹមទុកក្នុងមួយសប្តាហ៍ប្រហែល $3$ ថ្ងៃនិងគម្លាតស្តង់ដាប្រហែល $1$ ថ្ងៃ។ ¦ So the expected number of rainy days in one week is about $3$ days and the standard deviation is about $1$ day.
model - នៅក្នុងថង់មួយមានបាល់ពណ៌ក្រហម $6$ បាល់ពណ៌លឿង $8$ និងបាល់ពណ៌ខៀវ $6$។ គេចាប់យកបាល់មួយដោយចៃដន្យចេញពីថង់នោះ ហើយកត់ទុកពណ៌របស់បាល់ រួចដាក់ចូលក្នុងថង់វិញ។ គេចាប់ហើយដាក់ចូលវិញចំនួន $10$ ដង។ ¦ A bag holds $6$ red balls, $8$ yellow balls and $6$ blue balls. One ball is taken from the bag at random, its colour is written down, and it is put back in the bag. This is done $10$ times.
- រកចំនួនបាល់ពណ៌ក្រហមដែលសង្ឃឹមទុកនឹងចាប់បានទាំងអស់ ¦ Find the total number of red balls we expect to take
- រកប្រូបាបដែលចាប់បានបាល់ពណ៌លឿងទាំងអស់មិនលើសពី $4$។ ¦ Find the probability of taking not more than $4$ yellow balls in all.
ans
k1 តាង $X$ ជាអថេរចៃដន្យ “ចំនួនបាល់ពណ៌ក្រហម” ¦ Let $X$ be the random variable “number of red balls”
l $X\sim Bin(n,\ p)$ ដែល $n=10$ ហើយ $p=\frac{6}{20}=\frac{3}{10}$ ¦ $X\sim Bin(n,\ p)$ where $n=10$ and $p=\frac{6}{20}=\frac{3}{10}$
l គេបាន $E(X)=np=10\times\frac{3}{10}=3$ ¦ We get $E(X)=np=10\times\frac{3}{10}=3$
l ដូចនេះ គេសង្ឃឹមទុកថា គេនឹងចាប់បានពណ៌ក្រហមទាំងអស់ចំនួន $3$ បាល់។ ¦ So we expect to take $3$ red balls in all.
// book: Let Y be the random variable
k2 តាង $X$ ជាអថេរចៃដន្យ “ចំនួនបាល់ពណ៌លឿង” ¦ Let $X$ be the random variable “number of yellow balls”
l $X\sim Bin(10,\ p)$ ដែល $p=\frac{8}{20}=\frac{2}{5}$ និង $q=1-\frac{2}{5}=\frac{3}{5}$ ¦ $X\sim Bin(10,\ p)$ where $p=\frac{8}{20}=\frac{2}{5}$ and $q=1-\frac{2}{5}=\frac{3}{5}$
l ប្រូបាបដែលចាប់បានបាល់ពណ៌លឿងមិនលើសពី $4$ គឺ $P(X\le 4)$ គេបាន ¦ The probability of taking not more than $4$ yellow balls is $P(X\le 4)$, so
L P(X\le 4)=P(X=0)+P(X=1) ; \quad+P(X=2)+P(X=3)+P(X=4)
L P(X=0) ; =C(10,\ 0)\times\left(\frac{2}{5}\right)^0\left(\frac{3}{5}\right)^{10}=0.0060
L P(X=1) ; =C(10,\ 1)\times\left(\frac{2}{5}\right)^1\left(\frac{3}{5}\right)^9=0.0403
L P(X=2) ; =C(10,\ 2)\times\left(\frac{2}{5}\right)^2\left(\frac{3}{5}\right)^8=0.1209
L P(X=3) ; =C(10,\ 3)\times\left(\frac{2}{5}\right)^3\left(\frac{3}{5}\right)^7=0.2150
L P(X=4) ; =C(10,\ 4)\times\left(\frac{2}{5}\right)^4\left(\frac{3}{5}\right)^6=0.2508
// book: 0.0060 + 0.0403 + 0.1209 + 0.2508 = 0.6330 (0.2150 left out)
L P(X\le 4) ; \small=0.0060+0.0403+0.1209+0.2150+0.2508 ; =0.6330
l ដូចនេះ ប្រូបាបដែលចាប់បានបាល់ពណ៌លឿងមិនលើសពី $4$ ស្មើនឹង $0.6330$។ ¦ So the probability of taking not more than $4$ yellow balls is $0.6330$.
do - $X$ ជាអថេរចៃដន្យនៃ $Bin(10,\ p)$ ដែល $p\lt\frac{1}{2}$ , $Var(X)=\frac{15}{8}$។ គណនា៖ ¦ $X$ is a random variable of $Bin(10,\ p)$ where $p\lt\frac{1}{2}$ , $Var(X)=\frac{15}{8}$. Calculate:
- $p$
- $E(X)$
- $P(X=2)$។ ¦ $P(X=2)$.
h1 3 ការគណនាតម្លៃនៃអថេរចៃដន្យដែលកើតឡើងញឹកញាប់ជាងគេ ¦ Calculating the value of the random variable that happens most often
p តម្លៃអថេរចៃដន្យ $X$ ដែលកើតឡើងញឹកញាប់ជាងគេ គឺជាតម្លៃ $X$ ណាដែលត្រូវនឹងតម្លៃប្រូបាបធំជាងគេ តម្លៃនោះជួនកាលគេហៅថា **ម៉ូត**។ ¦ The value of the random variable $X$ that happens most often is the value of $X$ with the greatest probability. This value is sometimes called the **mode**.
ex - បើ $X$ ជាអថេរនៃ $Bin(10,\ 0.45)$ គណនាតម្លៃ $X$ ដែលកើតឡើងញឹកញាប់ជាងគេ។ ¦ $X$ is a variable of $Bin(10,\ 0.45)$. Calculate the value of $X$ that happens most often.
p $X\sim Bin(10,\ 0.45)$ គេបាន $P(X=x)=C(n,\ x)\times p^x(1-p)^{n-x}$ ដែល $x=0,\ 1,\ 2,\ldots,10$។ ¦ $X\sim Bin(10,\ 0.45)$, so $P(X=x)=C(n,\ x)\times p^x(1-p)^{n-x}$ where $x=0,\ 1,\ 2,\ldots,10$.
L P(X=0) ; =C(10,\ 0)\times(0.45)^0(0.55)^{10}=0.0025
L P(X=1) ; =C(10,\ 1)\times(0.45)^1(0.55)^9=0.0207
L P(X=2) ; =C(10,\ 2)\times(0.45)^2(0.55)^8=0.0763
// book: (0.55)^5
L P(X=3) ; =C(10,\ 3)\times(0.45)^3(0.55)^7=0.1665
L P(X=4) ; =C(10,\ 4)\times(0.45)^4(0.55)^6=0.2384
L P(X=5) ; =C(10,\ 5)\times(0.45)^5(0.55)^5=0.2340
// book: 0.1595
L P(X=6) ; =C(10,\ 6)\times(0.45)^6(0.55)^4=0.1596
p គេឃើញថាតម្លៃ $x=4$ នៃ $X$ ត្រូវនឹងប្រូបាបធំជាងគេ ¦ We see that the value $x=4$ of $X$ has the greatest probability
p ដូចនេះតម្លៃនៃ $X$ ដែលកើតឡើងញឹកញាប់ជាងគេ ឬម៉ូតស្មើនឹង $4$។ ¦ So the value of $X$ that happens most often, or the mode, is $4$.
lab note សង្កេត ¦ Observation || $E(X)=np=10\times0.45=4.5$ តម្លៃនេះប្រហាក់ប្រហែលនឹងតម្លៃនៃ $X$ ដែលកើតឡើងញឹកញាប់ជាងគេ។ ¦ $E(X)=np=10\times0.45=4.5$. This value is close to the value of $X$ that happens most often.
box ដើម្បីរកតម្លៃនៃ $X$ ដែលធ្វើឱ្យមានតម្លៃប្រូបាបធំជាងគេ គេត្រូវរកប្រូបាបតម្លៃ $X$ ដែលនៅជិតតម្លៃមធ្យម ឬ $E(X)$។ ¦ To find the value of $X$ that has the greatest probability, find the probabilities of the values of $X$ near the mean value, or $E(X)$.
ex - $X$ ជាអថេរចៃដន្យនៃ $Bin(6,\ 0.25)$។ គណនាតម្លៃនៃ $X$ ដែលកើតឡើងញឹកញាប់ជាងគេ។ ផ្ទៀងផ្ទាត់ចម្លើយដោយគូសក្រាបអង្កត់ឈរ។ ¦ $X$ is a random variable of $Bin(6,\ 0.25)$. Calculate the value of $X$ that happens most often. Check the answer by drawing the graph with vertical lines.
p ដោយ $E(X)=np=6\times0.25=1.5$ នោះគេត្រូវយក $x=0,\ 1,\ 2,\ 3$ ជាតម្លៃនៃ $X$។ ¦ Since $E(X)=np=6\times0.25=1.5$, we take $x=0,\ 1,\ 2,\ 3$ as values of $X$.
p ដោយ $X$ ជាអថេរនៃ $Bin(n,\ p)$ នោះ $P(X=x)=C(n,\ x)\times p^x(1-p)^{n-x}$ ¦ Since $X$ is a variable of $Bin(n,\ p)$, we have $P(X=x)=C(n,\ x)\times p^x(1-p)^{n-x}$
p គេបាន៖ ¦ We get:
L P(X=0) ; =C(6,\ 0)\times(0.25)^0(0.75)^6=0.1780
L P(X=1) ; =C(6,\ 1)\times(0.25)^1(0.75)^5=0.3560
L P(X=2) ; =C(6,\ 2)\times(0.25)^2(0.75)^4=0.2966
L P(X=3) ; =C(6,\ 3)\times(0.25)^3(0.75)^3=0.1318
p ដូចនេះ តម្លៃនៃអថេរ $X$ ដែលកើតឡើងញឹកញាប់ជាងគេគឺ $x=1$។ ¦ So the value of the variable $X$ that happens most often is $x=1$.
p ក្រាបអង្កត់ឈរ ¦ Graph with vertical lines
@f1
model 1 $X$ ជាអថេរចៃដន្យទ្វេធានៃបំណែងចែកទ្វេធាដែលមានមធ្យមស្មើនឹង $2$ និងវ៉ារ្យង់ស្មើនឹង $1.6$។ ¦ $X$ is a binomial random variable of a binomial distribution with mean $2$ and variance $1.6$.
- គណនាតម្លៃ $X$ ដែលកើតឡើងញឹកញាប់ជាងគេ ¦ Calculate the value of $X$ that happens most often
- គណនា $P(X\lt 6)$។ ¦ Calculate $P(X\lt 6)$.
ans
k1 បើ $X$ ជាអថេរនៃ $Bin(n,\ p)$ គេបាន $E(X)=np$ និង $Var(X)=npq$ ¦ If $X$ is a variable of $Bin(n,\ p)$, then $E(X)=np$ and $Var(X)=npq$
l តាង $1-p=q$ ¦ Let $1-p=q$
l តែ $E(X)=2$ និង $Var(X)=1.6$ ដូចនេះ $np=2$ និង $npq=1.6$ ¦ but $E(X)=2$ and $Var(X)=1.6$, so $np=2$ and $npq=1.6$
l ជំនួស $np=2$ ក្នុងសមីការ $npq=1.6$ គេបាន $2q=1.6$ នាំឱ្យ $q=0.8$ ¦ Put $np=2$ in the equation $npq=1.6$: we get $2q=1.6$, which gives $q=0.8$
l ដោយ $p=1-q=1-0.8=0.2$ ហើយ $np=2$ ឬ $n=\frac{2}{p}=\frac{2}{0.2}=10$ ¦ Then $p=1-q=1-0.8=0.2$ and $np=2$, or $n=\frac{2}{p}=\frac{2}{0.2}=10$
l គេត្រូវយកតម្លៃ $x$ នៃ $X$ នៅក្បែរៗតម្លៃមធ្យម ហេតុនេះ $x=1,\ 2,\ 3$។ ¦ We take values $x$ of $X$ near the mean value, so $x=1,\ 2,\ 3$.
l $X$ ជាអថេរទ្វេធានៃបំណែងចែកទ្វេធា គេបានអនុគមន៍ដង់ស៊ីតេប្រូបាប $P(X=x)=C(n,\ x)\times p^xq^{n-x}$ ¦ $X$ is a binomial variable of a binomial distribution, so the probability density function is $P(X=x)=C(n,\ x)\times p^xq^{n-x}$
L P(X=1) ; =C(10,\ 1)\times(0.2)^1(0.8)^9=0.2684
L P(X=2) ; =C(10,\ 2)\times(0.2)^2(0.8)^8=0.3020
L P(X=3) ; =C(10,\ 3)\times(0.2)^3(0.8)^7=0.2013
l ដូចនេះ តម្លៃ $x=2$ នៃ $X$ កើតឡើងញឹកញាប់ជាងគេ។ ¦ So the value $x=2$ of $X$ happens most often.
k2 គណនា $P(X\lt 6)$ ¦ Calculate $P(X\lt 6)$
L P(X\lt 6)=P(X=0)+P(X=1) ; \quad+P(X=2)+P(X=3) ; \quad+P(X=4)+P(X=5)
p តែ ¦ but
L P(X=0) ; =C(10,\ 0)\times(0.2)^0(0.8)^{10}=0.1074
L P(X=4) ; =C(10,\ 4)\times(0.2)^4(0.8)^6=0.0881
L P(X=5) ; =C(10,\ 5)\times(0.2)^5(0.8)^5=0.0264
L P(X\lt 6)=0.1074+0.2684+0.3020 ; \quad+0.2013+0.0881+0.0264 ; =0.9936
l ដូចនេះ $P(X\lt 6)=0.9936$។ ¦ So $P(X\lt 6)=0.9936$.
model 2 នៅក្នុងភូមិមួយ គេដឹងថា $80\%$ នៃប្រជាជនមានជំងឺភ្នែក។ បើគេជ្រើសរើសយកមនុស្ស $12$ នាក់មកពិនិត្យ រកចំនួនអ្នកមានជំងឺភ្នែក។ ¦ In a village, $80\%$ of the people have an eye disease. If $12$ people are chosen for a check, find the number of people with the eye disease.
ans តាង $X$ ជាអថេរចៃដន្យ “ចំនួនមនុស្សដែលមានជំងឺភ្នែក” នោះ $X$ ជាអថេរនៃ $Bin(n,\ p)$ ដែល $n=12$ និង $p=80\%=0.8$ ¦ Let $X$ be the random variable “number of people with the eye disease”. Then $X$ is a variable of $Bin(n,\ p)$ where $n=12$ and $p=80\%=0.8$
p អនុគមន៍ដង់ស៊ីតេប្រូបាប $P(X=x)=C(12,\ x)\times(0.8)^x(0.2)^{12-x}$ , $x=0,\ 1,\ 2,\ldots,12$ ¦ Probability density function $P(X=x)=C(12,\ x)\times(0.8)^x(0.2)^{12-x}$ , $x=0,\ 1,\ 2,\ldots,12$
p ដោយ $E(X)=np=12\times0.8=9.6$ នោះគេត្រូវយកតម្លៃ $x=9,\ 10,\ 11$។ ¦ Since $E(X)=np=12\times0.8=9.6$, we take the values $x=9,\ 10,\ 11$.
L P(X=9) ; =C(12,\ 9)\times(0.8)^9(0.2)^3=0.2362
// book: 0.2834
L P(X=10) ; =C(12,\ 10)\times(0.8)^{10}(0.2)^2=0.2835
l (ធំជាងគេ) ¦ (the greatest)
// book: 0.2061
L P(X=11) ; =C(12,\ 11)\times(0.8)^{11}(0.2)^1=0.2062
p ដូចនេះ ចំនួនអ្នកដែលមានជំងឺភ្នែកស្មើនឹង $10$ នាក់។ ¦ So the number of people with the eye disease is $10$.
do - នៅក្នុងថង់មួយមានឃ្លីពណ៌ស $5$ គ្រាប់ ឃ្លីពណ៌ខ្មៅ $8$ និងឃ្លីពណ៌ក្រហម $7$។ គេចាប់យកឃ្លីមួយដោយចៃដន្យពីថង់នោះ គេកត់ត្រាពណ៌របស់ឃ្លីហើយដាក់ចូលវិញ។ គេចាប់ហើយដាក់វិញចំនួន $8$ ដង។ ¦ A bag holds $5$ white marbles, $8$ black marbles and $7$ red marbles. One marble is taken from the bag at random, its colour is written down and it is put back. This is done $8$ times.
- រកចំនួនឃ្លីពណ៌ក្រហមដែលសង្ឃឹមទុក ¦ Find the expected number of red marbles
- រកចំនួនឃ្លីពណ៌ខ្មៅ ដែលកើតឡើងញឹកញាប់ជាងគេ។ ¦ Find the number of black marbles that happens most often.
sum ក្នុងការពិសោធមួយដែលមាន $n$ វិញ្ញាសា បើប្រូបាបដែលទទួលបានជោគជ័យស្មើនឹង $p$ ប្រូបាបដែលបរាជ័យស្មើនឹង $q=1-p$ និង $X$ ជាអថេរចៃដន្យទ្វេធា នោះអនុគមន៍ដង់ស៊ីតេប្រូបាបនៃអថេរ $X$ កំណត់ដោយ $P(X=x)=C(n,\ x)\times p^x(1-p)^{n-x}$ ដែល $x=0,\ 1,\ 2,\ 3,\ldots,n$។ ¦ In an experiment with $n$ trials, if the probability of success is $p$, the probability of failure is $q=1-p$ and $X$ is the binomial random variable, then the probability density function of the variable $X$ is $P(X=x)=C(n,\ x)\times p^x(1-p)^{n-x}$ where $x=0,\ 1,\ 2,\ 3,\ldots,n$. || បើ $X$ ជាអថេរចៃដន្យទ្វេធានៃបំណែងចែកទ្វេធា គេកំណត់សរសេរ $X\sim Bin(n,\ p)$ ដែល $n$ ជាចំនួនដងការពិសោធមិនទាក់ទងគ្នា ហើយ $p$ ជាប្រូបាបដែលទទួលបានជោគជ័យក្នុងការពិសោធម្តង។ ¦ If $X$ is a binomial random variable of a binomial distribution, we write $X\sim Bin(n,\ p)$ where $n$ is the number of independent experiments and $p$ is the probability of success in one experiment. || បើ $X$ ជាអថេរចៃដន្យនៃ $Bin(n,\ p)$ នោះ $E(X)=np$ ហើយ $Var(X)=np(1-p)$។ ¦ If $X$ is a random variable of $Bin(n,\ p)$, then $E(X)=np$ and $Var(X)=np(1-p)$. || ដើម្បីរកតម្លៃនៃ $X$ ដែលធ្វើឱ្យមានតម្លៃប្រូបាបធំជាងគេ គេត្រូវរកតម្លៃនៃ $X$ ដែលនៅជុំវិញតម្លៃមធ្យម ឬ $E(X)$។ ¦ To find the value of $X$ that has the greatest probability, look for the values of $X$ around the mean value, or $E(X)$.
q
* គេបោះគ្រាប់ឡុកឡាក់មួយចំនួន $7$ ដង។ រកប្រូបាបដែលគ្រាប់ឡុកឡាក់ចេញមុខលេខ $2$ ចំនួន $3$ ដង។ ¦ A die is thrown $7$ times. Find the probability that the number $2$ comes up $3$ times.
* ថង់មួយមានបាល់ពណ៌ក្រហម $3$ និងបាល់ពណ៌ស $2$។ គេចាប់យកបាល់មួយចេញពីថង់ ហើយកត់ត្រាពណ៌នៃបាល់ រួចដាក់ចូលក្នុងថង់វិញ។ បើគេចាប់ហើយដាក់ចូលវិញចំនួន $5$ ដង គណនាប្រូបាបដែលគេចាប់បានបាល់ក្រហមចំនួន $2$ ដង។ ¦ A bag holds $3$ red balls and $2$ white balls. One ball is taken from the bag, its colour is written down, and it is put back in the bag. If this is done $5$ times, calculate the probability of taking a red ball $2$ times.
* បើ $X$ ជាអថេរនៃ $Bin\left(6,\ \frac{1}{3}\right)$។ គណនា ¦ $X$ is a variable of $Bin\left(6,\ \frac{1}{3}\right)$. Calculate
- $P(X=4)$
- $P(X\le 2)$។ ¦ $P(X\le 2)$.
* បើ $X$ ជាអថេរនៃ $Bin(8,\ 0.4)$។ គណនា ¦ $X$ is a variable of $Bin(8,\ 0.4)$. Calculate
- $P(X=2)$
- $P(X=0)$
- $P(X\gt 6)$។ ¦ $P(X\gt 6)$.
* ប្រូបាបដែលមនុស្សម្នាក់គាំទ្រគណៈបក្ស $A$ ស្មើនឹង $0.6$។ គេធ្វើការស្ទង់មតិលើសំណាកមួយដែលមានមនុស្ស $8$ នាក់។ រកប្រូបាបដែល ¦ The probability that a person supports party $A$ is $0.6$. An opinion poll is made on a sample of $8$ people. Find the probability that
- $3$ នាក់គាំទ្រគណៈបក្ស $A$។ ¦ $3$ people support party $A$.
- ច្រើនជាង $5$ នាក់គាំទ្រគណៈបក្ស $A$។ ¦ more than $5$ people support party $A$.
* ក្នុងល្បែងបោះកាក់មួយ គេនឹងទទួលបានប្រាក់ $200$ រៀល បើកាក់ផ្ងារឡើងខាងរូបក្បាល ហើយទទួលបានប្រាក់ $100$ រៀល បើកាក់ផ្ងារឡើងខាងគ្មានរូបក្បាល។ គេបោះកាក់នោះចំនួន $8$ ដង។ គណនាប្រូបាបដែលគេទទួលបានប្រាក់ទាំងអស់ $1500$ រៀល។ ¦ In a coin game, a player gets $200$ riels if the coin shows heads and $100$ riels if it does not show heads. The coin is tossed $8$ times. Calculate the probability of getting $1500$ riels in all.
* នៅលើបន្ទាត់ចំនួន គេចេញដំណើរពីគល់ $0$ ទៅទិសខាងស្តាំមួយប្រឡោះ បើគេបោះគ្រាប់ឡុកឡាក់មួយចេញបានលេខ $1$ ឬលេខ $2$។ គេនឹងទៅទិសខាងឆ្វេងមួយប្រឡោះ បើគេបោះបានលេខផ្សេងទៀត។ គេបោះគ្រាប់ឡុកឡាក់ $6$ ដង។ គណនាប្រូបាបដែលធ្វើឱ្យគេត្រឡប់មកដល់គល់ $0$ វិញនៅពេលគេបោះលើកទី $6$។ ¦ On a number line, a person starts from the origin $0$ and moves one step to the right if a die shows the number $1$ or the number $2$. The person moves one step to the left if another number comes up. The die is thrown $6$ times. Calculate the probability that the person is back at the origin $0$ at throw number $6$.
* $X$ ជាអថេរចៃដន្យនៃ $Bin(10,\ 0.3)$។ គណនា ¦ $X$ is a random variable of $Bin(10,\ 0.3)$. Calculate
- $E(X)$
- គម្លាតស្តង់ដា ¦ the standard deviation
- ម៉ូត។ ¦ the mode.
* $X$ ជាអថេរចៃដន្យនៃ $Bin(8,\ 0.4)$។ គណនា ¦ $X$ is a random variable of $Bin(8,\ 0.4)$. Calculate
- តម្លៃនៃ $X$ ដែលកើតឡើងញឹកញាប់ជាងគេ ¦ the value of $X$ that happens most often
- $P(X\le 4)$
- $P(X\ge 4)$។ ¦ $P(X\ge 4)$.
`({f1}));
}

;
/* ---------- Answers to grade 12, chapter 6 lesson 2, book 12a pages 150-159 ---------- */
answers('g12-binomial',MA`
do
*
p យក “បាញ់ចំគោលដៅ” ជាជោគជ័យ។ $X$ ជាចំនួនដងដែលបាញ់ចំ នោះ $X\sim Bin(10,\ p)$ និង $q=1-p$ ¦ Take “hitting the target” as the success. $X$ is the number of hits, so $X\sim Bin(10,\ p)$ and $q=1-p$
L P(X=6)=C(10,\ 6)\times p^6q^{10-6} ; =210\,p^6q^4
*
k1 $Var(X)=np(1-p)$
L 10p(1-p)=\frac{15}{8} ; p(1-p)=\frac{3}{16} ; 16p^2-16p+3=0 ; (4p-1)(4p-3)=0
l គេបាន $p=\frac{1}{4}$ ឬ $p=\frac{3}{4}$។ ដោយ $p\lt\frac{1}{2}$ ដូចនេះ $p=\frac{1}{4}$។ ¦ We get $p=\frac{1}{4}$ or $p=\frac{3}{4}$. Since $p\lt\frac{1}{2}$, we have $p=\frac{1}{4}$.
k2 $E(X)=np=10\times\frac{1}{4}=2.5$
k3 $P(X=2)$
L =C(10,\ 2)\times\left(\frac{1}{4}\right)^2\left(\frac{3}{4}\right)^8 ; =45\times(0.25)^2(0.75)^8 ; \approx0.2816
*
p ចំនួនឃ្លីទាំងអស់ $5+8+7=20$ គ្រាប់។ ការពិសោធមាន $n=8$ វិញ្ញាសា។ ¦ There are $5+8+7=20$ marbles in all. The experiment has $n=8$ trials.
k1 តាង $X$ ជាចំនួនឃ្លីពណ៌ក្រហម៖ $X\sim Bin(8,\ p)$ ដែល $p=\frac{7}{20}$ ¦ Let $X$ be the number of red marbles: $X\sim Bin(8,\ p)$ where $p=\frac{7}{20}$
L E(X)=np=8\times\frac{7}{20}=2.8
l ដូចនេះ គេសង្ឃឹមទុកថាចាប់បានឃ្លីពណ៌ក្រហមប្រហែល $3$ ដង។ ¦ So we expect to take a red marble about $3$ times.
k2 តាង $X$ ជាចំនួនឃ្លីពណ៌ខ្មៅ៖ $X\sim Bin(8,\ p)$ ដែល $p=\frac{8}{20}=0.4$ ¦ Let $X$ be the number of black marbles: $X\sim Bin(8,\ p)$ where $p=\frac{8}{20}=0.4$
l $E(X)=8\times0.4=3.2$ នោះគេយក $x=2,\ 3,\ 4$ ¦ $E(X)=8\times0.4=3.2$, so we take $x=2,\ 3,\ 4$
L P(X=2) ; =C(8,\ 2)\times(0.4)^2(0.6)^6\approx0.2090
L P(X=3) ; =C(8,\ 3)\times(0.4)^3(0.6)^5\approx0.2787
L P(X=4) ; =C(8,\ 4)\times(0.4)^4(0.6)^4\approx0.2322
l ដូចនេះ ចំនួនឃ្លីពណ៌ខ្មៅដែលកើតឡើងញឹកញាប់ជាងគេគឺ $3$។ ¦ So the number of black marbles that happens most often is $3$.
q
*
p យក “ចេញលេខ $2$” ជាជោគជ័យ៖ $X\sim Bin\left(7,\ \frac{1}{6}\right)$ ¦ Take “the number $2$ comes up” as the success: $X\sim Bin\left(7,\ \frac{1}{6}\right)$
L P(X=3)=C(7,\ 3)\times\left(\frac{1}{6}\right)^3\left(\frac{5}{6}\right)^4 ; =35\times\frac{625}{279936} ; =\frac{21875}{279936}\approx0.0781
*
p យក “ចាប់បានបាល់ក្រហម” ជាជោគជ័យ៖ $p=\frac{3}{5}=0.6$ , $q=0.4$ , $n=5$ ¦ Take “a red ball is taken” as the success: $p=\frac{3}{5}=0.6$ , $q=0.4$ , $n=5$
L P(X=2)=C(5,\ 2)\times(0.6)^2(0.4)^3 ; =10\times0.36\times0.064 ; =0.2304
*
k1 $P(X=4)=C(6,\ 4)\times\left(\frac{1}{3}\right)^4\left(\frac{2}{3}\right)^2$
L =15\times\frac{4}{729}=\frac{60}{729} ; =\frac{20}{243}\approx0.0823
k2 $P(X\le 2)$
L =P(X=0)+P(X=1)+P(X=2)
L P(X=0)=\left(\frac{2}{3}\right)^6=\frac{64}{729} ; P(X=1)=6\times\frac{1}{3}\times\left(\frac{2}{3}\right)^5=\frac{192}{729} ; P(X=2)=15\times\left(\frac{1}{3}\right)^2\left(\frac{2}{3}\right)^4=\frac{240}{729}
L P(X\le 2)=\frac{64+192+240}{729} ; =\frac{496}{729}\approx0.6804
*
k1 $P(X=2)$
L =C(8,\ 2)\times(0.4)^2(0.6)^6\approx0.2090
k2 $P(X=0)$
L =C(8,\ 0)\times(0.4)^0(0.6)^8\approx0.0168
k3 $P(X\gt 6)=P(X=7)+P(X=8)$
L P(X=7)=C(8,\ 7)\times(0.4)^7(0.6)^1 ; \approx0.00786
L P(X=8)=C(8,\ 8)\times(0.4)^8(0.6)^0 ; \approx0.00066
L P(X\gt 6)\approx0.0085
*
p តាង $X$ ជាចំនួនអ្នកគាំទ្រគណៈបក្ស $A$៖ $X\sim Bin(8,\ 0.6)$ ¦ Let $X$ be the number of people who support party $A$: $X\sim Bin(8,\ 0.6)$
k1 $P(X=3)$
L =C(8,\ 3)\times(0.6)^3(0.4)^5\approx0.1239
k2 $P(X\gt 5)$
L =P(X=6)+P(X=7)+P(X=8)
L P(X=6)=C(8,\ 6)\times(0.6)^6(0.4)^2 ; \approx0.2090
L P(X=7)=C(8,\ 7)\times(0.6)^7(0.4)^1 ; \approx0.0896
L P(X=8)=C(8,\ 8)\times(0.6)^8(0.4)^0 ; \approx0.0168
L P(X\gt 5) ; \approx0.2090+0.0896+0.0168 ; =0.3154
*
p តាង $X$ ជាចំនួនដងដែលកាក់ផ្ងារឡើងខាងរូបក្បាល៖ $X\sim Bin\left(8,\ \frac{1}{2}\right)$ ¦ Let $X$ be the number of heads: $X\sim Bin\left(8,\ \frac{1}{2}\right)$
p ប្រាក់ដែលទទួលបានទាំងអស់គឺ $200X+100(8-X)$ ¦ The total money is $200X+100(8-X)$
L 200X+100(8-X)=1500 ; 100X+800=1500 ; X=7
L P(X=7)=C(8,\ 7)\times\left(\frac{1}{2}\right)^7\left(\frac{1}{2}\right)^1 ; =\frac{8}{256}=\frac{1}{32}\approx0.0313
*
p តាង $X$ ជាចំនួនដងដែលទៅខាងស្តាំ (ចេញលេខ $1$ ឬ $2$)៖ $p=\frac{2}{6}=\frac{1}{3}$ , $q=\frac{2}{3}$ , $n=6$ ¦ Let $X$ be the number of steps to the right (number $1$ or $2$): $p=\frac{2}{6}=\frac{1}{3}$ , $q=\frac{2}{3}$ , $n=6$
p ដើម្បីត្រឡប់មកគល់ $0$ វិញ ត្រូវទៅខាងស្តាំ $3$ ដង និងខាងឆ្វេង $3$ ដង គឺ $X=3$ ¦ To be back at the origin $0$ there must be $3$ steps to the right and $3$ steps to the left, that is $X=3$
L P(X=3)=C(6,\ 3)\times\left(\frac{1}{3}\right)^3\left(\frac{2}{3}\right)^3 ; =20\times\frac{8}{729} ; =\frac{160}{729}\approx0.2195
*
k1 $E(X)=np=10\times0.3=3$
k2 $Var(X)=np(1-p)$
L =10\times0.3\times0.7=2.1 ; \sigma=\sqrt{2.1}\approx1.45
k3 $E(X)=3$ នោះគេយក $x=2,\ 3,\ 4$ ¦ $E(X)=3$, so we take $x=2,\ 3,\ 4$
L P(X=2) ; =C(10,\ 2)\times(0.3)^2(0.7)^8\approx0.2335
L P(X=3) ; =C(10,\ 3)\times(0.3)^3(0.7)^7\approx0.2668
L P(X=4) ; =C(10,\ 4)\times(0.3)^4(0.7)^6\approx0.2001
l ដូចនេះ ម៉ូតស្មើនឹង $3$។ ¦ So the mode is $3$.
*
k1 $E(X)=np=8\times0.4=3.2$ នោះគេយក $x=2,\ 3,\ 4$ ¦ $E(X)=np=8\times0.4=3.2$, so we take $x=2,\ 3,\ 4$
L P(X=2) ; =C(8,\ 2)\times(0.4)^2(0.6)^6\approx0.2090
L P(X=3) ; =C(8,\ 3)\times(0.4)^3(0.6)^5\approx0.2787
L P(X=4) ; =C(8,\ 4)\times(0.4)^4(0.6)^4\approx0.2322
l ដូចនេះ តម្លៃនៃ $X$ ដែលកើតឡើងញឹកញាប់ជាងគេគឺ $3$។ ¦ So the value of $X$ that happens most often is $3$.
k2 $P(X=0)\approx0.0168$ , $P(X=1)\approx0.0896$
L P(X\le 4)\approx0.0168+0.0896 ; \quad+0.2090+0.2787+0.2322 ; =0.8263
k3 $P(X\ge 4)=1-P(X\le 3)$
L \approx1-(0.0168+0.0896 ; \quad+0.2090+0.2787) ; =1-0.5941=0.4059
`({}));

;
/* ---------- Grade 12, chapter 6 lesson 3 and the exercises of chapter 6, book 12a pages 160-172; the table of the standard normal distribution is page 252 ---------- */
{
// normal curve: o.sh [from, to] shaded, o.t [[z, words]…] under the axis, o.t2 the same on a second axis Z, o.d dashed heights, o.say [words, x, y, z, height 0…1] pointer, o.v line in the middle, o.ax name of the axis
const nc=(en,o)=>DW(en,310,o.t2?235:190,g=>{const cx=150,s=42,b=160,Y=z=>b-6-130*Math.exp(-z*z/2),X=z=>cx+s*z,R=[];for(let z=-3.3;z<=3.301;z+=.1)R.push(`${rd(X(z))} ${rd(Y(z))}`);
if(o.sh){const[u,v]=o.sh,q=[];for(let i=0;i<=40;i++){const z=u+(v-u)*i/40;q.push(`${rd(X(z))} ${rd(Y(z))}`)}g.p(`M${rd(X(u))} ${b}L${q.join('L')}L${rd(X(v))} ${b}Z`,0,.24)}
g.p('M'+R.join('L'),2.2).l(4,b,292,b,1.8).v(300,b+4,o.ax||'X',14);(o.d||[]).forEach(z=>g.l(X(z),b,X(z),Y(z),1.5,1));if(o.v)g.l(cx,b,cx,Y(0)-10,1.8);
const ti=(t,c,k)=>t.forEach(([z,w,dx])=>g.l(X(z),c-3,X(z),c+3,1.6).v(X(z)+(dx||0),c+19,w,k));ti(o.t,b,o.z||14);if(o.t2){g.l(4,b+44,292,b+44,1.6).v(300,b+48,'Z',14);ti(o.t2,b+44,14)}
if(o.say){const[t,x,y,z,k]=o.say;g.l(x-3,y-4,X(z),b-(b-Y(z))*k,1.4).t(x,y,t,14,'start')}if(o.f)o.f(g,X,Y,b)}),
f1=nc('Normal curve: about 68% of the area is between μ − σ and μ + σ',{sh:[-1,1],d:[-1,0,1],t:[[-1,'μ−σ'],[0,'μ'],[1,'μ+σ']],say:['68%',226,34,.5,.6],f:(g,X,Y)=>g.l(X(1.6),Y(1.6),238,92,1.4).t(242,84,['ខ្សែកោង','normal'],13,'start').t(242,102,['ណរម៉ាល់','curve'],13,'start')}),
f2=nc('Normal curve: about 95% of the area is between μ − 2σ and μ + 2σ',{sh:[-2,2],d:[-2,0,2],t:[[-2,'μ−2σ'],[0,'μ'],[2,'μ+2σ']],say:['95%',240,50,.7,.6]}),
f3=nc('Normal curve: about 99.73% of the area is between μ − 3σ and μ + 3σ',{sh:[-3,3],d:[-3,0,3],t:[[-3,'μ−3σ',6],[0,'μ'],[3,'μ+3σ',-6]],ax:'x',say:['99.73%',236,50,.7,.6]}),
f4=nc('Normal curve: 50% of the area is on each side of μ, the part X > μ is shaded',{sh:[0,3.3],v:1,t:[[0,'μ']],ax:'x',f:(g,X,Y,b)=>g.a(X(-.45),b-60,70,44,1.4).t(62,38,'50%',14).a(X(.45),b-60,228,44,1.4).t(240,38,'50%',14).v(X(-.75),b-14,'X < μ',14)}),
f5=nc('Normal curve on the axis X with μ − 3σ to μ + 3σ',{v:1,z:12,t:[[-3,'μ−3σ'],[-2,'μ−2σ'],[-1,'μ−σ'],[0,'μ'],[1,'μ+σ'],[2,'μ+2σ'],[3,'μ+3σ']]}),
f6=nc('Normal curve on the axis Z with −3 to 3',{v:1,ax:'Z',t:[-3,-2,-1,0,1,2,3].map(z=>[z,String(z).replace('-','−')])}),
f7=nc('Normal curve: the area from 790 to 1000, or from z = −2.10 to 0, is 0.4821',{sh:[-2.1,0],d:[-2.1,0],t:[[-2.1,'790'],[0,'1000']],t2:[[-2.1,'−2.10'],[0,'0']],say:['0.4821',232,40,-.5,.5]}),
f8=nc('Standard normal curve: the area to the left of a = 1.87 is 0.9693',{sh:[-3.3,1.87],d:[0,1.87],ax:'Z',t:[[0,'0'],[1.87,'a = 1.87',4]],say:['0.9693',232,40,.5,.6]}),
f9=nc('Standard normal curve: the area to the right of −0.63 is 0.7357',{sh:[-.63,3.3],d:[-.63,0],ax:'Z',t:[[-.63,'−0.63',-8],[0,'0',3]],say:['0.7357',232,40,.5,.6]}),
f10=nc('Standard normal curve: the area to the right of 2.28 is 0.0113',{sh:[2.28,3.3],d:[0,2.28],ax:'Z',t:[[0,'0'],[2.28,'2.28']],say:['0.0113',258,100,2.6,.4]}),
f11=nc('Standard normal curve: the area to the right of −1.9 is 0.9713',{sh:[-1.9,3.3],d:[-1.9,0],ax:'Z',t:[[-1.9,'−1.9'],[0,'0']],say:['0.9713',232,40,.5,.6]}),
f12=nc('Standard normal curve: the area from 0 to 1.96 is 0.4750',{v:1,ax:'z',t:[[0,'0'],[1.96,'1.96']],f:(g,X,Y,b)=>g.t(X(.12),b-34,'0.4750',14,'start')}),
// area from 0 to z (Simpson), 4 decimals, the same numbers as page 252
ph=z=>{const n=200,h=z/n,f=x=>Math.exp(-x*x/2);let s=f(0)+f(z);for(let i=1;i<n;i++)s+=(i%2?4:2)*f(i*h);return z?s*h/3/Math.sqrt(2*Math.PI):0},
zt=a=>DW(`Table of the areas under the standard normal curve from 0 to z, second decimal ${a} to ${a+4}`,344,688,g=>{const c=k=>k?82+(k-1)*58:26,B='font-weight="700"';g.l(2,3,342,3,1.8).v(c(0),21,'z',15);for(let j=0;j<5;j++)g.t(c(j+1),21,'0.0'+(a+j),14,'middle',B);g.l(2,30,342,30,1.4);let y=48;for(let i=0;i<=30;i++){if(i&&i%5==0)y+=9;g.t(c(0),y,(i/10).toFixed(1),14,'middle',B);for(let j=0;j<5;j++)g.t(c(j+1),y,ph((10*i+a+j)/100).toFixed(4),14);y+=19}g.l(2,y-9,342,y-9,1.8)}),
z1=zt(0),z2=zt(5);
chapter('g12-normal','6.3',_`បំណែងចែកណរម៉ាល់ ¦ Normal distribution`,['g12-normal-inverse'],MD`
goal ស្គាល់អនុគមន៍ដង់ស៊ីតេប្រូបាបនៃអថេរណរម៉ាល់ $X$ ¦ Know the probability density function of a normal variable $X$ || ប្រូបាបដែលស្ថិតនៅក្រោមខ្សែកោងណរម៉ាល់ ¦ Probabilities under the normal curve || ចំណោទដែលទាក់ទងទៅនឹងការគណនា $\mu$ និង $\sigma$។ ¦ Problems about calculating $\mu$ and $\sigma$.
h1 1 អនុគមន៍ដង់ស៊ីតេប្រូបាបនៃអថេរណរម៉ាល់ $X$ ¦ Probability density function of a normal variable $X$
h2 1.1 អថេរចៃដន្យជាប់ ¦ Continuous random variable
ex - បុរសម្នាក់មានម៉ាសនៅចន្លោះ $82.5\text{ kg}$ និង $83.5\text{ kg}$។ បើអថេរ $X$ ជាម៉ាសបុរសនោះ នោះ $X$ អាចយកតម្លៃ $82.6\text{ kg}$ ឬ $82.7\text{ kg}$ ឬ $83\text{ kg}\ \ldots$ មានន័យថា គេមិនអាចស្គាល់តម្លៃពិតប្រាកដរបស់ $X$ បានទេ គ្រាន់តែដឹងថា $X$ អាចយកតម្លៃណាមួយក៏បានឱ្យតែតម្លៃនោះស្ថិតនៅចន្លោះ $82.5\text{ kg}$ និង $83.5\text{ kg}$។ អថេរ $X$ ហៅថា **អថេរចៃដន្យជាប់**។ ¦ A man's mass is between $82.5\text{ kg}$ and $83.5\text{ kg}$. If the variable $X$ is the mass of this man, then $X$ can take the values $82.6\text{ kg}$ or $82.7\text{ kg}$ or $83\text{ kg}\ \ldots$ This means that we cannot know the exact value of $X$. We only know that $X$ can take any value between $82.5\text{ kg}$ and $83.5\text{ kg}$. The variable $X$ is called a **continuous random variable**.
boxt និយមន័យ ¦ Definition || អថេរចៃដន្យជាប់ គឺជាអថេរចៃដន្យដែលយកតម្លៃណាមួយក៏បាននៅក្នុងចន្លោះនៃចំនួនពិតមួយ។ ¦ A continuous random variable is a random variable that can take any value in an interval of real numbers.
h2 1.2 បំណែងចែកណរម៉ាល់ ¦ Normal distribution
p បំណែងចែកណរម៉ាល់ គឺជាបំណែងចែកអថេរជាប់ដែលមានសារៈសំខាន់បំផុតនៅក្នុងស្ថិតិ។ រង្វាស់នៃបរិមាណជាច្រើនមានរាងជាបំណែងចែកណរម៉ាល់ដូចជា កម្ពស់ ម៉ាស អាយុ ...។ លើសពីនេះទៅទៀតគេប្រើបំណែងចែកណរម៉ាល់ដើម្បីធ្វើការប៉ាន់ស្មានទៅនឹងបំណែងចែកទ្វេធា។ ¦ The normal distribution is the most important distribution of a continuous variable in statistics. The measures of many quantities have the shape of a normal distribution, such as height, mass, age, ... Also, the normal distribution is used to approximate the binomial distribution.
p អថេរណរម៉ាល់មានអនុគមន៍ដង់ស៊ីតេប្រូបាបស្មុគស្មាញណាស់។ ចំណែកឯរាងរបស់ខ្សែកោងណរម៉ាល់ទាក់ទងទៅនឹងតម្លៃប៉ារ៉ាម៉ែត្រពីរគឺ $\mu$ និង $\sigma^2$ ដែល $\mu$ ជាមធ្យមនៃបំណែងចែកនិង $\sigma^2$ ជាវ៉ារ្យង់នៃបំណែងចែក។ ¦ The probability density function of a normal variable is very complicated. The shape of the normal curve depends on two parameters, $\mu$ and $\sigma^2$, where $\mu$ is the mean of the distribution and $\sigma^2$ is the variance of the distribution.
boxt និយមន័យ ¦ Definition || បើអថេរចៃដន្យជាប់ $X$ មានអនុគមន៍ដង់ស៊ីតេប្រូបាប $f(x)$ ដែល $f(x)=\dfrac{e^{\frac{-(x-\mu)^2}{2\sigma^2}}}{\sigma\sqrt{2\pi}}$ ហើយ $x\in(-\infty,\ +\infty)$ នោះគេថាអថេរ $X$ ជាអថេរចៃដន្យនៃបំណែងចែកណរម៉ាល់ ដែលមានមធ្យមស្មើនឹង $\mu$ និងវ៉ារ្យង់ស្មើនឹង $\sigma^2$។ ¦ If a continuous random variable $X$ has the probability density function $f(x)$ with $f(x)=\dfrac{e^{\frac{-(x-\mu)^2}{2\sigma^2}}}{\sigma\sqrt{2\pi}}$ and $x\in(-\infty,\ +\infty)$, then $X$ is called a random variable of the normal distribution with mean $\mu$ and variance $\sigma^2$. || បំណែងចែកណរម៉ាល់ដែលមានមធ្យម $\mu$ និងវ៉ារ្យង់ $\sigma^2$ កំណត់ដោយ $N(\mu,\ \sigma^2)$។ ¦ The normal distribution with mean $\mu$ and variance $\sigma^2$ is written $N(\mu,\ \sigma^2)$.
p **លក្ខណៈពិសេសនៃខ្សែកោង** $f(x)$៖ ¦ **Special properties of the curve** $f(x)$:
p 1. មានរាងដូចជួងនិងមានលក្ខណៈឆ្លុះធៀបនឹងម៉ូត ¦ 1. It has the shape of a bell and is symmetric about the mode
p 2. – មានផ្ទៃក្រឡាប្រហែល $68\%$ នៃផ្ទៃក្រឡាទាំងអស់ ស្ថិតនៅក្រោមខ្សែកោងណរម៉ាល់ដែលនៅចន្លោះ $\pm\sigma$ ពីមធ្យម។ ¦ 2. – About $68\%$ of the whole area is under the normal curve within $\pm\sigma$ of the mean.
p ក្នុងន័យនេះគេអាចសរសេរ $\mu\pm\sigma=(\mu-\sigma,\ \mu+\sigma)$។ ¦ In this sense we can write $\mu\pm\sigma=(\mu-\sigma,\ \mu+\sigma)$.
@f1
p – មានផ្ទៃក្រឡាប្រហែល $95\%$ នៃផ្ទៃក្រឡាទាំងអស់ ស្ថិតនៅក្រោមខ្សែកោងណរម៉ាល់ដែលនៅចន្លោះ $\pm2\sigma$ ពីមធ្យម។ ក្នុងន័យនេះគេអាចសរសេរ $\mu\pm2\sigma=(\mu-2\sigma,\ \mu+2\sigma)$។ ¦ – About $95\%$ of the whole area is under the normal curve within $\pm2\sigma$ of the mean. In this sense we can write $\mu\pm2\sigma=(\mu-2\sigma,\ \mu+2\sigma)$.
@f2
p – មានផ្ទៃក្រឡាប្រហែល $99.73\%$ នៃផ្ទៃក្រឡាទាំងអស់ ស្ថិតនៅក្រោមខ្សែកោងណរម៉ាល់ដែលនៅចន្លោះ $\pm3\sigma$ ពីមធ្យម។ ក្នុងន័យនេះគេអាចសរសេរ $\mu\pm3\sigma=(\mu-3\sigma,\ \mu+3\sigma)$។ ¦ – About $99.73\%$ of the whole area is under the normal curve within $\pm3\sigma$ of the mean. In this sense we can write $\mu\pm3\sigma=(\mu-3\sigma,\ \mu+3\sigma)$.
@f3
p 3. តម្លៃអតិបរមានៃ $f(x)$ កើតឡើងនៅពេល $x=\mu$ ហើយតម្លៃអតិបរមានោះគឺ $f(\mu)=\dfrac{1}{\sigma\sqrt{2\pi}}$។ ទំហំនៃខ្សែកោងដែលមានរាងជាជួងនេះទាក់ទងទៅនឹងតម្លៃ $\mu$ និង $\sigma$។ ¦ 3. The greatest value of $f(x)$ is at $x=\mu$, and this greatest value is $f(\mu)=\dfrac{1}{\sigma\sqrt{2\pi}}$. The size of this bell-shaped curve depends on the values of $\mu$ and $\sigma$.
ex - បំណែងចែកប្រាក់ចំណូលប្រចាំឆ្នាំរបស់ក្រុមអ្នកវិនិយោគមួយក្រុម ប្រហាក់ប្រហែលនឹងបំណែងចែកណរម៉ាល់ដែលមានមធ្យមស្មើនឹង $37200$ ដុល្លារនិងមានគម្លាតស្តង់ដាស្មើនឹង $800$ ដុល្លារ។ ¦ The distribution of the yearly incomes of a group of investors is close to a normal distribution with mean $37200$ dollars and standard deviation $800$ dollars.
- តើប្រាក់ចំណូលប្រហែល $68\%$ ស្ថិតនៅចន្លោះចំនួនប៉ុន្មានដុល្លារ? ¦ Between which numbers of dollars are about $68\%$ of the incomes?
- តើប្រាក់ចំណូលប្រហែល $95\%$ ស្ថិតនៅចន្លោះចំនួនប៉ុន្មានដុល្លារ? ¦ Between which numbers of dollars are about $95\%$ of the incomes?
- តើប្រាក់ចំណូលប្រហែល $99.73\%$ ស្ថិតនៅចន្លោះចំនួនប៉ុន្មានដុល្លារ? ¦ Between which numbers of dollars are about $99.73\%$ of the incomes?
- រកមេដ្យាននិងម៉ូតនៃបំណែងចែក។ ¦ Find the median and the mode of the distribution.
ans
k1 គេដឹងថាមានប្រហែល $68\%$ នៃផ្ទៃក្រឡាទាំងអស់ ស្ថិតនៅក្រោមខ្សែកោងណរម៉ាល់ដែលនៅចន្លោះ $\pm\sigma$ ពីមធ្យម។ ¦ We know that about $68\%$ of the whole area is under the normal curve within $\pm\sigma$ of the mean.
l គេអាចសរសេរ $\mu\pm\sigma=(\mu-\sigma,\ \mu+\sigma)$ ដោយ $\mu=37200$ និង $\sigma=800$ ¦ We can write $\mu\pm\sigma=(\mu-\sigma,\ \mu+\sigma)$ with $\mu=37200$ and $\sigma=800$
L =(37200-800,\ 37200+800) ; =(36400,\ 38000)
l ដូចនេះ ប្រហែល $68\%$ នៃប្រាក់ចំណូលប្រចាំឆ្នាំទាំងអស់របស់ក្រុមអ្នកវិនិយោគ ស្ថិតនៅចន្លោះពី $36400$ ដុល្លារនិង $38000$ ដុល្លារ។ ¦ So about $68\%$ of all the yearly incomes of the investors are between $36400$ dollars and $38000$ dollars.
k2 គេដឹងថាមានប្រហែល $95\%$ នៃផ្ទៃក្រឡាទាំងអស់ ស្ថិតនៅក្រោមខ្សែកោងណរម៉ាល់ដែលនៅចន្លោះ $\pm2\sigma$ ពីមធ្យម។ ¦ We know that about $95\%$ of the whole area is under the normal curve within $\pm2\sigma$ of the mean.
l គេអាចសរសេរ ¦ We can write
L \mu\pm2\sigma=(\mu-2\sigma,\ \mu+2\sigma) ; \small=(37200-2\times800,\ 37200+2\times800) ; =(35600,\ 38800)
l ដូចនេះ ប្រហែល $95\%$ នៃប្រាក់ចំណូលប្រចាំឆ្នាំទាំងអស់របស់ក្រុមអ្នកវិនិយោគ ស្ថិតនៅចន្លោះពី $35600$ ដុល្លារនិង $38800$ ដុល្លារ។ ¦ So about $95\%$ of all the yearly incomes of the investors are between $35600$ dollars and $38800$ dollars.
k3 គេដឹងថាមានប្រហែល $99.73\%$ នៃផ្ទៃក្រឡាទាំងអស់ ស្ថិតនៅក្រោមខ្សែកោងណរម៉ាល់ដែលនៅចន្លោះ $\pm3\sigma$ ពីមធ្យម។ ¦ We know that about $99.73\%$ of the whole area is under the normal curve within $\pm3\sigma$ of the mean.
l គេអាចសរសេរ ¦ We can write
L \mu\pm3\sigma=(\mu-3\sigma,\ \mu+3\sigma) ; \small=(37200-3\times800,\ 37200+3\times800) ; =(34800,\ 39600)
l ដូចនេះ ប្រហែល $99.73\%$ នៃប្រាក់ចំណូលប្រចាំឆ្នាំទាំងអស់របស់ក្រុមអ្នកវិនិយោគ ស្ថិតនៅចន្លោះពី $34800$ ដុល្លារនិង $39600$ ដុល្លារ។ ¦ So about $99.73\%$ of all the yearly incomes of the investors are between $34800$ dollars and $39600$ dollars.
k4 ដោយបំណែងចែកប្រាក់ចំណូលប្រចាំឆ្នាំទាំងអស់របស់ក្រុមអ្នកវិនិយោគប្រហាក់ប្រហែលបំណែងចែកណរម៉ាល់ នោះគេបានមធ្យម ម៉ូត និងមេដ្យាននៃបំណែងចែកស្មើគ្នា។ ¦ The distribution of all the yearly incomes of the investors is close to a normal distribution, so the mean, the mode and the median of the distribution are equal.
l ដូចនេះ មេដ្យាននិងម៉ូតស្មើនឹង $37200$ ដុល្លារ។ ¦ So the median and the mode are $37200$ dollars.
model - មធ្យមនៃបំណែងចែកណរម៉ាល់មួយស្មើនឹង $60$ និងមានគម្លាតស្តង់ដាស្មើនឹង $5$។ ¦ A normal distribution has mean $60$ and standard deviation $5$.
- តើមានប៉ុន្មានភាគរយនៃការអង្កេតស្ថិតនៅចន្លោះ $55$ និង $65$? ¦ What percentage of the observations is between $55$ and $65$?
- តើមានប៉ុន្មានភាគរយនៃការអង្កេតស្ថិតនៅចន្លោះ $50$ និង $70$? ¦ What percentage of the observations is between $50$ and $70$?
- តើមានប៉ុន្មានភាគរយនៃការអង្កេតស្ថិតនៅចន្លោះ $45$ និង $75$? ¦ What percentage of the observations is between $45$ and $75$?
ans
k1 គេមាន $\mu=60$ និង $\sigma=5$ នោះគេអាចសរសេរ ¦ We have $\mu=60$ and $\sigma=5$, so we can write
L \mu\pm\sigma=(60-5,\ 60+5) ; =(55,\ 65)
l ដោយ $68\%$ នៃការអង្កេតទាំងអស់ស្ថិតនៅចន្លោះ $\pm\sigma$ ពីមធ្យមគឺ $(\mu-\sigma,\ \mu+\sigma)$ ¦ $68\%$ of all the observations are within $\pm\sigma$ of the mean, that is in $(\mu-\sigma,\ \mu+\sigma)$
l ដូចនេះ $68\%$ នៃការអង្កេតស្ថិតនៅចន្លោះ $55$ និង $65$។ ¦ So $68\%$ of the observations are between $55$ and $65$.
k2 $\mu\pm2\sigma=(\mu-2\sigma,\ \mu+2\sigma)$
L =(60-2\times5,\ 60+2\times5)=(50,\ 70)
l ដោយ $95\%$ នៃការអង្កេតទាំងអស់ស្ថិតនៅចន្លោះ $(\mu-2\sigma,\ \mu+2\sigma)$ ដូចនេះ $95\%$ នៃការអង្កេតស្ថិតនៅចន្លោះ $50$ និង $70$។ ¦ $95\%$ of all the observations are in $(\mu-2\sigma,\ \mu+2\sigma)$, so $95\%$ of the observations are between $50$ and $70$.
k3 $\mu\pm3\sigma=(\mu-3\sigma,\ \mu+3\sigma)$
L =(60-3\times5,\ 60+3\times5)=(45,\ 75)
l ដោយ $99.73\%$ នៃការអង្កេតទាំងអស់ស្ថិតនៅចន្លោះ $(\mu-3\sigma,\ \mu+3\sigma)$ ដូចនេះ $99.73\%$ នៃការអង្កេតស្ថិតនៅចន្លោះ $45$ និង $75$។ ¦ $99.73\%$ of all the observations are in $(\mu-3\sigma,\ \mu+3\sigma)$, so $99.73\%$ of the observations are between $45$ and $75$.
do - ប្រាក់ចំណូលប្រចាំខែរបស់បុគ្គលិកលក់កុំព្យូទ័ររបស់ក្រុមហ៊ុនមួយប្រហាក់ប្រហែលបំណែងចែកណរម៉ាល់ដែលមានមធ្យមស្មើនឹង $75$ ពាន់រៀលនិងមានគម្លាតស្តង់ដាស្មើនឹង $6$ ពាន់រៀល។ ¦ The monthly incomes of the computer sellers of a company are close to a normal distribution with mean $75$ thousand riels and standard deviation $6$ thousand riels.
- តើប្រាក់ចំណូលប្រហែល $68\%$ ស្ថិតនៅចន្លោះចំនួនប៉ុន្មានពាន់រៀល? ¦ Between which numbers of thousand riels are about $68\%$ of the incomes?
- តើប្រាក់ចំណូលប្រហែល $95\%$ ស្ថិតនៅចន្លោះចំនួនប៉ុន្មានពាន់រៀល? ¦ Between which numbers of thousand riels are about $95\%$ of the incomes?
- តើប្រាក់ចំណូលប្រហែល $99.73\%$ ស្ថិតនៅចន្លោះចំនួនប៉ុន្មានពាន់រៀល? ¦ Between which numbers of thousand riels are about $99.73\%$ of the incomes?
- រកមេដ្យាននិងម៉ូតនៃបំណែងចែក។ ¦ Find the median and the mode of the distribution.
h1 2 ប្រូបាបដែលស្ថិតនៅក្រោមខ្សែកោងណរម៉ាល់ ¦ Probabilities under the normal curve
p – ផ្ទៃក្រឡាដែលស្ថិតនៅក្រោមខ្សែកោងណរម៉ាល់ផ្នែកឆូតគឺ $X\gt\mu$ ស្មើនឹង $50\%$ នៃផ្ទៃក្រឡាទាំងអស់ ឬមានប្រូបាបស្មើនឹង $0.5$។ ¦ – The shaded area under the normal curve, $X\gt\mu$, is $50\%$ of the whole area, or has the probability $0.5$.
p – ផ្ទៃក្រឡាដែលស្ថិតនៅក្រោមខ្សែកោងណរម៉ាល់ផ្នែកមិនឆូតគឺ $X\lt\mu$ ស្មើនឹង $50\%$ នៃផ្ទៃក្រឡាទាំងអស់ ឬមានប្រូបាបស្មើនឹង $0.5$។ ¦ – The area under the normal curve that is not shaded, $X\lt\mu$, is $50\%$ of the whole area, or has the probability $0.5$.
@f4
p ដើម្បីងាយស្រួលក្នុងការគណនាប្រូបាបដែលស្ថិតនៅក្រោមខ្សែកោងណរម៉ាល់ គេបង្កើតអ័ក្សថ្មីមួយទៀតដែលមានអថេរហៅថា **អថេរណរម៉ាល់ស្តង់ដា** ដោយកំណត់យក $0$ នៅចំតម្លៃ $\mu$ ហើយមួយឯកតាស្មើនឹងមួយគម្លាតស្តង់ដា $\sigma$។ ¦ To make it easy to calculate probabilities under the normal curve, we use a new axis with a variable called the **standard normal variable**: $0$ is put at the value $\mu$, and one unit is one standard deviation $\sigma$.
p គេបាន $z=0$ , $z=1$ , $z=2$ និង $z=3$ គេសិក្សាតែចន្លោះពី $-3$ ទៅ $3$ ប៉ុណ្ណោះ។ ¦ We get $z=0$ , $z=1$ , $z=2$ and $z=3$. We only study the interval from $-3$ to $3$.
@f5
@f6
box បើគេស្គាល់តម្លៃនៃអថេរ $X$ នោះគេអាចរកតម្លៃនៃអថេរណរម៉ាល់ស្តង់ដា $Z$ បានតាមរូបមន្តបំលែង $Z=\frac{X-\mu}{\sigma}$ ដែល $\mu$ ជាមធ្យមនៃបំណែងចែក ហើយ $\sigma$ ជាគម្លាតស្តង់ដានៃបំណែងចែក។ ¦ If we know the value of the variable $X$, we can find the value of the standard normal variable $Z$ with the formula $Z=\frac{X-\mu}{\sigma}$, where $\mu$ is the mean of the distribution and $\sigma$ is the standard deviation of the distribution.
ex - ប្រាក់ចំណូលប្រចាំឆ្នាំសម្រាប់ប្រធានក្រុមហ៊ុនតាមផ្នែកទាំងអស់របស់ក្រុមហ៊ុនមួយជាបំណែងចែកណរម៉ាល់ ដែលមានមធ្យមស្មើនឹង $1000$ ពាន់រៀលនិងគម្លាតស្តង់ដាស្មើនឹង $100$ ពាន់រៀល។ ¦ The yearly incomes of all the heads of section of a company have a normal distribution with mean $1000$ thousand riels and standard deviation $100$ thousand riels.
- គណនាប្រូបាបដែលគេនឹងជ្រើសរើសបានប្រធានក្រុមតាមផ្នែកដែលមានប្រាក់ចំណូលប្រចាំឆ្នាំនៅចន្លោះ $790$ ពាន់រៀលនិង $1000$ ពាន់រៀល។ ¦ Calculate the probability of choosing a head of section whose yearly income is between $790$ thousand riels and $1000$ thousand riels.
- គណនាប្រូបាបដែលគេជ្រើសរើសបានប្រធានក្រុមតាមផ្នែកមានប្រាក់ចំណូលតិចជាង $790$ ពាន់រៀល។ ¦ Calculate the probability of choosing a head of section whose income is less than $790$ thousand riels.
ans
k1 គណនាតម្លៃ $z$ ចំពោះ $x=790$ ¦ Calculate the value of $z$ for $x=790$
l ដោយ $\mu=1000$ និង $\sigma=100$ ¦ with $\mu=1000$ and $\sigma=100$
l គេបាន $z=\frac{790-1000}{100}=-2.10$ ¦ We get $z=\frac{790-1000}{100}=-2.10$
L P(-2.10\lt Z\lt 0)=0.4821
@f7
l ដូចនេះ ប្រូបាបដែលជ្រើសរើសបានប្រធានក្រុមតាមផ្នែកដែលមានប្រាក់ចំណូលប្រចាំឆ្នាំចន្លោះ $790$ ពាន់រៀលនិង $1000$ ពាន់រៀលស្មើនឹង $0.4821$។ ¦ So the probability of choosing a head of section whose yearly income is between $790$ thousand riels and $1000$ thousand riels is $0.4821$.
k2 ប្រូបាបដែលជ្រើសរើសបានប្រធានក្រុមតាមផ្នែកដែលមានប្រាក់ចំណូលតិចជាង $790$ ពាន់រៀលស្មើនឹង $0.5-0.4821=0.0179$។ ¦ The probability of choosing a head of section whose income is less than $790$ thousand riels is $0.5-0.4821=0.0179$.
note អថេរណរម៉ាល់ស្តង់ដា គឺជាអថេរណរម៉ាល់ដែលមានមធ្យមស្មើនឹង $0$ និងមានគម្លាតស្តង់ដានឹង $1$។ ¦ The standard normal variable is the normal variable with mean $0$ and standard deviation $1$.
p ដូចនេះ បើ $Z$ ជាអថេរណរម៉ាល់ស្តង់ដា នោះគេសរសេរ $Z$ ជាអថេរនៃ $N(0,\ 1)$។ ¦ So if $Z$ is the standard normal variable, we write that $Z$ is a variable of $N(0,\ 1)$.
p មើលតម្លៃ $Z$ នៅក្នុងតារាងខាងចុងជំពូក៖ ជាឧទាហរណ៍ $Z=1.43$ ¦ Read the value of $Z$ in the table at the end of the chapter. For example $Z=1.43$
// book: row 1.43
p គេមើលត្រង់ប្រសព្វរវាងខ្ទង់ដេក $1.4$ និងខ្ទង់ឈរ $0.03$ ឃើញ $0.4236$។ ¦ Look where the row $1.4$ and the column $0.03$ meet: we see $0.4236$.
p លេខនេះមានន័យថា $P(0$ ដល់ $1.43)=0.4236$ ¦ This number means that $P(0$ to $1.43)=0.4236$
ex - បើ $Z$ ជាអថេរនៃ $N(0,\ 1)$។ គណនា ¦ $Z$ is a variable of $N(0,\ 1)$. Calculate
- $P(|Z|\lt 1.43)$
- $P(|Z|\gt 1.43)$។ ¦ $P(|Z|\gt 1.43)$.
ans
k1 $P(|Z|\lt 1.43)=P(-1.43\lt Z\lt 1.43)$
l $=0.4236+0.4236$ (មើលតារាង) ¦ $=0.4236+0.4236$ (see the table)
L =0.8472
l ដូចនេះ $P(|Z|\lt 1.43)=0.8472$។ ¦ So $P(|Z|\lt 1.43)=0.8472$.
k2 $P(|Z|\gt 1.43)$ ដោយ $|Z|\gt 1.43$ នោះ $Z\gt 1.43$ ឬ $Z\lt -1.43$ ¦ $P(|Z|\gt 1.43)$: $|Z|\gt 1.43$ means $Z\gt 1.43$ or $Z\lt -1.43$
// book: P(|Z| < 1.43), here and in the result
l គេបាន $P(|Z|\gt 1.43)$ ¦ We get $P(|Z|\gt 1.43)$
L =P(Z\gt 1.43)+P(Z\lt -1.43) ; =(0.5-0.4236)+(0.5-0.4236) ; =0.1528
l ដូចនេះ $P(|Z|\gt 1.43)=0.1528$។ ¦ So $P(|Z|\gt 1.43)=0.1528$.
model - បើ $X$ ជាអថេរនៃ $N(10,\ 25)$។ គណនាប្រូបាប ¦ $X$ is a variable of $N(10,\ 25)$. Calculate the probabilities
- $P(X\gt 12)$
- $P(X\lt 6)$
- $P(6\lt X\lt 12)$។ ¦ $P(6\lt X\lt 12)$.
ans
k1 គេត្រូវបំប្លែងអថេរណរម៉ាល់ $X$ ឱ្យទៅជាអថេរណរម៉ាល់ស្តង់ដា $Z$។ ¦ We change the normal variable $X$ into the standard normal variable $Z$.
l បើ $X$ ជាអថេរនៃ $N(10,\ 25)$ ដែល $\mu=10$ និង $\sigma^2=25$ ឬ $\sigma=5$ ¦ $X$ is a variable of $N(10,\ 25)$ with $\mu=10$ and $\sigma^2=25$, or $\sigma=5$
l គេបាន $Z=\frac{X-10}{5}$ ¦ We get $Z=\frac{X-10}{5}$
l $P(X\gt 12)=P\left(\frac{X-10}{5}\gt\frac{12-10}{5}\right)$ (លក្ខណៈវិសមភាព) ¦ $P(X\gt 12)=P\left(\frac{X-10}{5}\gt\frac{12-10}{5}\right)$ (property of inequalities)
l $=P(Z\gt 0.4)$ ដោយ $\frac{X-10}{5}=Z$ ¦ $=P(Z\gt 0.4)$ because $\frac{X-10}{5}=Z$
L =0.5-0.1554=0.3446
l ដូចនេះ $P(X\gt 12)=0.3446$។ ¦ So $P(X\gt 12)=0.3446$.
k2 $P(X\lt 6)=P\left(\frac{X-10}{5}\lt\frac{6-10}{5}\right)$
L =P(Z\lt -0.8) ; =0.5-0.2881=0.2119
l ដូចនេះ $P(X\lt 6)=0.2119$។ ¦ So $P(X\lt 6)=0.2119$.
k3 $P(6\lt X\lt 12)$
L =P\left(\frac{6-10}{5}\lt\frac{X-10}{5}\lt\frac{12-10}{5}\right) ; =P(-0.8\lt Z\lt 0.4) ; =0.2881+0.1554=0.4435
l ដូចនេះ $P(6\lt X\lt 12)=0.4435$។ ¦ So $P(6\lt X\lt 12)=0.4435$.
do 1 អថេរចៃដន្យ $X$ ដែល $X\sim N(50,\ 8)$។ គណនា ¦ $X$ is a random variable with $X\sim N(50,\ 8)$. Calculate
- $P(48\lt X\lt 54)$
- $P(52\lt X\lt 55)$
- $P(|X-50|\lt\sqrt{8})$។ ¦ $P(|X-50|\lt\sqrt{8})$.
do 2 បើ $Z\sim N(0,\ 1)$។ គណនា ¦ $Z\sim N(0,\ 1)$. Calculate
- $P(0.25\lt Z\lt 1.75)$
- $P(-0.70\lt Z\lt 1.86)$
- $P(-1.4\lt Z\lt -0.6)$។ ¦ $P(-1.4\lt Z\lt -0.6)$.
h1 3 ចំណោទដែលទាក់ទងទៅនឹងការរកតម្លៃ $\mu$ និង $\sigma$ ¦ Problems about finding the values of $\mu$ and $\sigma$
p នៅពេលខ្លះ គេត្រូវការរកតម្លៃណាមួយដែលស្ថិតនៅលើអ័ក្សណរម៉ាល់ស្តង់ដា $Z$ ដោយស្គាល់តម្លៃប្រូបាប។ ¦ Sometimes we need to find a value on the standard normal axis $Z$ when the probability is known.
// book: X is a variable of N(0, 1)
ex 1 បើ $Z$ ជាអថេរនៃ $N(0,\ 1)$ គណនាតម្លៃ $a$ ដែលធ្វើឱ្យ ¦ $Z$ is a variable of $N(0,\ 1)$. Calculate the value of $a$ such that
- $P(Z\lt a)=0.9693$
- $P(Z\gt a)=0.7357$។ ¦ $P(Z\gt a)=0.7357$.
ans
k1 ដោយ $P(Z\lt 1.87)=0.5+0.4693$ ¦ We have $P(Z\lt 1.87)=0.5+0.4693$
L P(Z\lt 1.87)=0.9693
l ដូចនេះ $a=1.87$ ¦ So $a=1.87$
@f8
k2 $P(Z\gt a)=0.7357$
l ដោយ $P(Z\gt -0.63)=0.5+0.2357$ ¦ We have $P(Z\gt -0.63)=0.5+0.2357$
L =0.7357
l ដូចនេះ $a=-0.63$។ ¦ So $a=-0.63$.
@f9
// book: N(100, σ)
ex 2 បើ $X$ ជាអថេរនៃ $N(100,\ \sigma^2)$ និង $P(X\lt 106)=0.8849$។ គណនាគម្លាតស្តង់ដា $\sigma$។ ¦ $X$ is a variable of $N(100,\ \sigma^2)$ and $P(X\lt 106)=0.8849$. Calculate the standard deviation $\sigma$.
ans
L P(X\lt 106)=0.8849
l គេបាន $P\left(\frac{X-100}{\sigma}\lt\frac{106-100}{\sigma}\right)=0.8849$ ¦ We get $P\left(\frac{X-100}{\sigma}\lt\frac{106-100}{\sigma}\right)=0.8849$
L P\left(Z\lt\frac{6}{\sigma}\right)=0.8849
// book: 0.5 + 0.8849
l ដោយ $P(Z\lt 1.2)=0.5+0.3849$ (តាមតារាង) ¦ We have $P(Z\lt 1.2)=0.5+0.3849$ (from the table)
L =0.8849
l គេបាន $\frac{6}{\sigma}=1.2$ នាំឱ្យ $\sigma=\frac{6}{1.2}=5$ ¦ We get $\frac{6}{\sigma}=1.2$, which gives $\sigma=\frac{6}{1.2}=5$
l ដូចនេះ គម្លាតស្តង់ដានៃបំណែងចែកស្មើនឹង $5$។ ¦ So the standard deviation of the distribution is $5$.
model - បើ $X$ ជាអថេរនៃ $N(\mu,\ \sigma^2)$ និង $P(X\gt 80)=0.0113$ , $P(X\gt 30)=0.9713$។ គណនាតម្លៃ $\mu$ និង $\sigma$។ ¦ $X$ is a variable of $N(\mu,\ \sigma^2)$ and $P(X\gt 80)=0.0113$ , $P(X\gt 30)=0.9713$. Calculate the values of $\mu$ and $\sigma$.
ans $P(X\gt 80)=0.0113$
l $P\left(\frac{X-\mu}{\sigma}\gt\frac{80-\mu}{\sigma}\right)=0.0113$ ដោយ $Z=\frac{X-\mu}{\sigma}$ ¦ $P\left(\frac{X-\mu}{\sigma}\gt\frac{80-\mu}{\sigma}\right)=0.0113$ with $Z=\frac{X-\mu}{\sigma}$
l $P\left(Z\gt\frac{80-\mu}{\sigma}\right)=0.0113$ តាង $\frac{80-\mu}{\sigma}=a$ ¦ $P\left(Z\gt\frac{80-\mu}{\sigma}\right)=0.0113$, let $\frac{80-\mu}{\sigma}=a$
l គេបាន $P(Z\gt a)=0.0113$ ¦ We get $P(Z\gt a)=0.0113$
l ដោយ $P(Z\gt 2.28)=0.5-0.4887$ (រូបខាងក្រោម) ¦ We have $P(Z\gt 2.28)=0.5-0.4887$ (figure below)
L P(Z\gt 2.28)=0.0113
@f10
l $a=2.28$ ឬ $\frac{80-\mu}{\sigma}=2.28$ $(1)$ ¦ $a=2.28$ or $\frac{80-\mu}{\sigma}=2.28$ $(1)$
l ម្យ៉ាងទៀត $P(X\gt 30)=0.9713$ ¦ Also $P(X\gt 30)=0.9713$
L P\left(\frac{X-\mu}{\sigma}\gt\frac{30-\mu}{\sigma}\right)=0.9713
l $P\left(Z\gt\frac{30-\mu}{\sigma}\right)=0.9713$ តាង $\frac{30-\mu}{\sigma}=b$ ¦ $P\left(Z\gt\frac{30-\mu}{\sigma}\right)=0.9713$, let $\frac{30-\mu}{\sigma}=b$
l គេបាន $P(Z\gt b)=0.9713$ ¦ We get $P(Z\gt b)=0.9713$
l ដោយ $P(Z\gt -1.9)=0.5+0.4713$ (រូបខាងក្រោម) ¦ We have $P(Z\gt -1.9)=0.5+0.4713$ (figure below)
L P(Z\gt -1.9)=0.9713
@f11
l គេបាន $b=-1.9$ ឬ $\frac{30-\mu}{\sigma}=-1.9$ $(2)$ ¦ We get $b=-1.9$ or $\frac{30-\mu}{\sigma}=-1.9$ $(2)$
l តាមសមីការ $(1)$ និង $(2)$ គេបានប្រព័ន្ធសមីការ ¦ From the equations $(1)$ and $(2)$ we get the system of equations
// book: 30 − μ = −1.9 (2)
l $\begin{cases}\dfrac{80-\mu}{\sigma}=2.28&(1)\\[6pt]\dfrac{30-\mu}{\sigma}=-1.9&(2)\end{cases}$ ឬ $\begin{cases}80-\mu=2.28\sigma&(1)\\30-\mu=-1.9\sigma&(2)\end{cases}$ ¦ $\begin{cases}\dfrac{80-\mu}{\sigma}=2.28&(1)\\[6pt]\dfrac{30-\mu}{\sigma}=-1.9&(2)\end{cases}$ or $\begin{cases}80-\mu=2.28\sigma&(1)\\30-\mu=-1.9\sigma&(2)\end{cases}$
l $\begin{cases}80-\mu=2.28\sigma&(1)\\-30+\mu=1.9\sigma&(2)\end{cases}$ បូក $(1)$ និង $(2)$ គេបាន ¦ $\begin{cases}80-\mu=2.28\sigma&(1)\\-30+\mu=1.9\sigma&(2)\end{cases}$ adding $(1)$ and $(2)$ we get
l $50=4.18\sigma$ នាំឱ្យ $\sigma=11.96$ ¦ $50=4.18\sigma$, which gives $\sigma=11.96$
l $-30+\mu=1.9\sigma$ នាំឱ្យ $\mu=1.9\sigma+30$ ¦ $-30+\mu=1.9\sigma$, which gives $\mu=1.9\sigma+30$
L =1.9(11.96)+30 ; =52.72
l ដូចនេះ $\mu=52.72$ និង $\sigma=11.96$។ ¦ So $\mu=52.72$ and $\sigma=11.96$.
do - បើ $X$ ជាអថេរនៃ $N(\mu,\ \sigma^2)$ ហើយ $P(X\lt 57.84)=0.9015$ , $P(X\gt 50)=0.4960$។ គណនាតម្លៃមធ្យម $\mu$ និងគម្លាតស្តង់ដា $\sigma$។ ¦ $X$ is a variable of $N(\mu,\ \sigma^2)$ and $P(X\lt 57.84)=0.9015$ , $P(X\gt 50)=0.4960$. Calculate the mean value $\mu$ and the standard deviation $\sigma$.
sum បើអថេរចៃដន្យ $X$ មានអនុគមន៍ដង់ស៊ីតេប្រូបាប $f(x)$ ដែល $f(x)=\dfrac{e^{\frac{-(x-\mu)^2}{2\sigma^2}}}{\sigma\sqrt{2\pi}}$ ហើយ $x\in(-\infty,\ +\infty)$ នោះគេថាអថេរ $X$ ជាអថេរចៃដន្យនៃបំណែងចែកណរម៉ាល់ដែលមានមធ្យម $\mu$ និងមានគម្លាតស្តង់ដា $\sigma$។ ¦ If a random variable $X$ has the probability density function $f(x)$ with $f(x)=\dfrac{e^{\frac{-(x-\mu)^2}{2\sigma^2}}}{\sigma\sqrt{2\pi}}$ and $x\in(-\infty,\ +\infty)$, then $X$ is called a random variable of the normal distribution with mean $\mu$ and standard deviation $\sigma$. || មានផ្ទៃក្រឡាប្រហែល $68\%$ នៃផ្ទៃក្រឡាទាំងអស់ ស្ថិតនៅក្រោមខ្សែកោងណរម៉ាល់ចន្លោះ $\pm\sigma$ ពីមធ្យម គេសរសេរ $\mu\pm\sigma=(\mu-\sigma,\ \mu+\sigma)$។ ¦ About $68\%$ of the whole area is under the normal curve within $\pm\sigma$ of the mean. We write $\mu\pm\sigma=(\mu-\sigma,\ \mu+\sigma)$. || មានផ្ទៃក្រឡាប្រហែល $95\%$ នៃផ្ទៃក្រឡាទាំងអស់ ស្ថិតនៅក្រោមខ្សែកោងណរម៉ាល់ចន្លោះ $\pm2\sigma$ ពីមធ្យម គេសរសេរ $\mu\pm2\sigma=(\mu-2\sigma,\ \mu+2\sigma)$។ ¦ About $95\%$ of the whole area is under the normal curve within $\pm2\sigma$ of the mean. We write $\mu\pm2\sigma=(\mu-2\sigma,\ \mu+2\sigma)$. || មានផ្ទៃក្រឡាប្រហែល $99.73\%$ នៃផ្ទៃក្រឡាទាំងអស់ ស្ថិតនៅក្រោមខ្សែកោងណរម៉ាល់ចន្លោះ $\pm3\sigma$ ពីមធ្យម គេសរសេរ $\mu\pm3\sigma=(\mu-3\sigma,\ \mu+3\sigma)$។ ¦ About $99.73\%$ of the whole area is under the normal curve within $\pm3\sigma$ of the mean. We write $\mu\pm3\sigma=(\mu-3\sigma,\ \mu+3\sigma)$. || រូបមន្ត $Z=\frac{X-\mu}{\sigma}$ ជារូបមន្តសម្រាប់ប្តូរពីអ័ក្សអថេរណរម៉ាល់ $X$ ទៅអ័ក្សអថេរណរម៉ាល់ស្តង់ដា $Z$ ពេលណាគេឱ្យតម្លៃនៃអថេរណរម៉ាល់ $X$។ $Z$ ហៅថាអថេរណរម៉ាល់ស្តង់ដា។ ¦ The formula $Z=\frac{X-\mu}{\sigma}$ changes from the axis of the normal variable $X$ to the axis of the standard normal variable $Z$ when the value of the normal variable $X$ is given. $Z$ is called the standard normal variable.
p **តារាងបំណែងចែកណរម៉ាល់ស្តង់ដា** ¦ **Table of the standard normal distribution**
p ផ្ទៃក្រឡាស្ថិតនៅក្រោមខ្សែកោងណរម៉ាល់ ¦ Area under the normal curve
p ឧទាហរណ៍៖ បើ $z=1.96$ នោះ $P(0$ ដល់ $z)=0.4750$ ¦ Example: if $z=1.96$ then $P(0$ to $z)=0.4750$
@f12
@z1
@z2
q
* ប្រាក់ខែជាមធ្យមរបស់បុគ្គលិកក្រុមហ៊ុនមួយស្មើនឹង $250$ ដុល្លារ និងមានគម្លាតស្តង់ដាស្មើនឹង $10$ ដុល្លារ។ គេដឹងថាបំណែងចែកប្រាក់ខែរបស់បុគ្គលិកទាំងអស់ តាមបំណែងចែកណរម៉ាល់។ តើមានប៉ុន្មានភាគរយនៃប្រាក់ចំណូលរបស់បុគ្គលិក ដែលមានប្រាក់ចំណូលច្រើនជាង $275$ ដុល្លារ? ¦ The mean salary of the staff of a company is $250$ dollars and the standard deviation is $10$ dollars. The salaries of all the staff have a normal distribution. What percentage of the staff have an income of more than $275$ dollars?
* ប្រាក់កម្រៃជើងសារប្រចាំឆ្នាំរបស់អ្នកលក់ម៉ាស៊ីនភ្លើងម្នាក់គិតជាមធ្យមស្មើនឹង $400$ ដុល្លារនិងមានគម្លាតស្តង់ដាស្មើនឹង $50$ ដុល្លារ។ បើប្រាក់កម្រៃជើងសារប្រចាំឆ្នាំតាមបំណែងចែកណរម៉ាល់ តើមានប៉ុន្មានភាគរយដែលអ្នកលក់នោះរកបាននៅចន្លោះ $320$ ដុល្លារនិង $420$ ដុល្លារ។ ¦ The yearly commission of a seller of generators has mean $400$ dollars and standard deviation $50$ dollars. If the yearly commission has a normal distribution, what is the percentage that the seller earns between $320$ dollars and $420$ dollars?
* $X$ អថេរចៃដន្យនៃ $N(300,\ 25)$។ គណនា ¦ $X$ is a random variable of $N(300,\ 25)$. Calculate
- $P(X\gt 305)$
- $P(X\lt 291)$
- $P(X\lt 312)$
- $P(X\gt 286)$។ ¦ $P(X\gt 286)$.
* បើ $X$ ជាអថេរនៃ $N(100,\ 80)$។ គណនា ¦ $X$ is a variable of $N(100,\ 80)$. Calculate
- $P(85\lt X\lt 112)$
- $P(105\lt X\lt 115)$
- $P(85\lt X\lt 92)$
- $P(|X-100|\lt\sqrt{80})$។ ¦ $P(|X-100|\lt\sqrt{80})$.
* បើ $X$ ជាអថេរនៃ $N(100,\ 36)$ និង $P(X\lt a)=0.8907$។ គណនាតម្លៃ $a$។ ¦ $X$ is a variable of $N(100,\ 36)$ and $P(X\lt a)=0.8907$. Calculate the value of $a$.
* បើ $Z$ ជាអថេរនៃ $N(0,\ 1)$ គណនាតម្លៃ $a$ បើ ¦ $Z$ is a variable of $N(0,\ 1)$. Calculate the value of $a$ if
- $P(Z\gt a)=0.3632$
- $P(Z\lt a)=0.0793$។ ¦ $P(Z\lt a)=0.0793$.
* បើ $Z$ ជាអថេរនៃ $N(0,\ 1)$។ គណនា ¦ $Z$ is a variable of $N(0,\ 1)$. Calculate
- $P(0\lt Z\lt 1.73)$
- $P(-2.05\lt Z\lt 0)$
- $P(-0.89\lt Z\lt -0.16)$
- $P(|Z|\lt 1.78)$
- $P(|Z|\gt 0.75)$។ ¦ $P(|Z|\gt 0.75)$.
* បើ $X$ ជាអថេរនៃ $N(\mu,\ 25)$ និង $P(X\lt 27.5)=0.3085$។ គណនាតម្លៃ $\mu$។ ¦ $X$ is a variable of $N(\mu,\ 25)$ and $P(X\lt 27.5)=0.3085$. Calculate the value of $\mu$.
* បើ $X$ ជាអថេរនៃ $N(\mu,\ \sigma^2)$ និង $P(X\gt 102)=0.4168$ , $P(X\lt 97)=0.2517$។ គណនាតម្លៃ $\mu$ និង $\sigma$។ ¦ $X$ is a variable of $N(\mu,\ \sigma^2)$ and $P(X\gt 102)=0.4168$ , $P(X\lt 97)=0.2517$. Calculate the values of $\mu$ and $\sigma$.
qc
* អថេរចៃដន្យដាច់ $X$ មានអនុគមន៍ដង់ស៊ីតេប្រូបាប $P(X=0)=0.05$ , $P(X=1)=0.40$ និង $P(X=2)=0.55$។ គណនា៖ ¦ A discrete random variable $X$ has the probability density function $P(X=0)=0.05$ , $P(X=1)=0.40$ and $P(X=2)=0.55$. Calculate:
- $E(X^2)$
- $Var(X)$
- $E(3X^2-X+4)$។ ¦ $E(3X^2-X+4)$.
* គេបោះគ្រាប់ឡុកឡាក់បីគ្រាប់ព្រមគ្នា។ $X$ ជាអថេរចៃដន្យ “ចំនួនលេខ $5$ ដែលមាននៅក្នុងលទ្ធផលនីមួយៗ” ធ្វើតារាងបំណែងចែកប្រូបាបនៃ $X$ រួចសង់ក្រាបអង្កត់ឈរតាងបំណែងចែកប្រូបាប។ ¦ Three dice are thrown at the same time. $X$ is the random variable “how many times the number $5$ is in each outcome”. Make the table of the probability distribution of $X$, then draw the graph with vertical lines of the probability distribution.
* អថេរចៃដន្យដាច់ $X$ មានអនុគមន៍ដង់ស៊ីតេប្រូបាប $P(X=x)$ ដូចបង្ហាញក្នុងតារាងខាងក្រោម៖ ¦ A discrete random variable $X$ has the probability density function $P(X=x)$ shown in the table below:
tab $x$ | $P(X=x)$ ;; $-2$ | $0.1$ ;; $-1$ | $0.1$ ;; $0$ | $0.3$ ;; $1$ | $0.4$ ;; $c$ | $0.1$
p គណនាតម្លៃនៃ $c$៖ ¦ Calculate the value of $c$:
- បើ $E(X)=0.3$ ¦ if $E(X)=0.3$
- បើ $E(X^2)=1.8$។ ¦ if $E(X^2)=1.8$.
* គេដឹងថាប្រូបាបដែលសិស្សប្រឡងជាប់ តេស្តភាសាអង់គ្លេសស្មើនឹង $0.6$។ គណនាប្រូបាបដែលសិស្សមួយក្រុមមានចំនួន $12$ នាក់ប្រឡងជាប់តេស្តភាសាអង់គ្លេសចំនួន $5$ នាក់។ ¦ The probability that a student passes an English test is $0.6$. Calculate the probability that in a group of $12$ students $5$ pass the English test.
* នៅក្នុងថង់មួយមានឃ្លីពណ៌ស $5$ ឃ្លីពណ៌ខ្មៅ $7$ និងឃ្លីពណ៌ក្រហម $8$។ គេចាប់យកឃ្លីមួយដោយចៃដន្យចេញពីថង់នោះ ហើយកត់ទុកពណ៌របស់ឃ្លី រួចដាក់ចូលក្នុងថង់វិញ។ គេចាប់ហើយដាក់ចូលវិញចំនួន $9$ ដង។ រក ¦ A bag holds $5$ white marbles, $7$ black marbles and $8$ red marbles. One marble is taken from the bag at random, its colour is written down, and it is put back in the bag. This is done $9$ times. Find
- ចំនួនឃ្លីពណ៌ក្រហមដែលសង្ឃឹមទុកថានឹងចាប់បានទាំងអស់។ ¦ the total number of red marbles we expect to take.
- ចំនួនឃ្លីពណ៌សដែលសង្ឃឹមទុកថានឹងចាប់បានទាំងអស់។ ¦ the total number of white marbles we expect to take.
- ប្រូបាបដែលចាប់បានឃ្លីពណ៌ខ្មៅទាំងអស់មិនលើសពី $3$។ ¦ the probability of taking not more than $3$ black marbles in all.
* គេបោះកាក់មួយចំនួន $6$ ដង។ គណនាប្រូបាបដែលគេបោះបានខាងមានរូបក្បាលមិនលើសពី $4$ ដង។ ¦ A coin is tossed $6$ times. Calculate the probability that heads comes up not more than $4$ times.
* បើ $X$ ជាអថេរនៃ $N(50,\ 6.8)$។ គណនាតម្លៃអថេរ $X$ ដែលទាក់ទងទៅនឹងតម្លៃអថេរណរម៉ាល់ស្តង់ដា៖ ¦ $X$ is a variable of $N(50,\ 6.8)$. Calculate the value of the variable $X$ that goes with this value of the standard normal variable:
- $z=-1.2$
- $z=0.6$។ ¦ $z=0.6$.
* បើ $X$ ជាអថេរនៃ $N(70,\ 25)$ គណនាតម្លៃ $a$ ដែល $P(|X-70|\lt a)=0.8$។ ¦ $X$ is a variable of $N(70,\ 25)$. Calculate the value of $a$ such that $P(|X-70|\lt a)=0.8$.
* ពិន្ទុនៃការប្រឡងវិញ្ញាសាគណិតវិទ្យាក្នុងថ្នាក់រៀនមួយ តាមបំណែងចែកណរម៉ាល់ដែលមានមធ្យមស្មើនឹង $\mu$ និងមានគម្លាតស្តង់ដាស្មើនឹង $\sigma$។ គេដឹងថា $10\%$ នៃសិស្សទាំងអស់បានពិន្ទុលើសពី $75$ ពិន្ទុ ហើយ $20\%$ នៃសិស្សទាំងអស់បានពិន្ទុតិចជាង $40$ ពិន្ទុ។ គណនាតម្លៃ $\mu$ និង $\sigma$។ ¦ The scores of a maths exam in a class have a normal distribution with mean $\mu$ and standard deviation $\sigma$. $10\%$ of all the students have more than $75$ points and $20\%$ of all the students have less than $40$ points. Calculate the values of $\mu$ and $\sigma$.
`({f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,z1,z2}));
}

;
/* ---------- Answers to grade 12, chapter 6 lesson 3 and the exercises of chapter 6, book 12a pages 160-172 ---------- */
{
const g1=DW('Graph with vertical lines: P(X=0) = 125/216, P(X=1) = 75/216, P(X=2) = 15/216, P(X=3) = 1/216',290,235,g=>{const x0=70,y=v=>200-1.4*v;g.a(x0,200,280,200,1.6).a(x0,200,x0,8,1.6).v(x0+42,16,'P(X = x)',14).t(272,218,'X',14);[125,75,15,1].forEach((v,i)=>{const x=x0+38+i*45;g.l(x,200,x,y(v),2.4).dot(x,y(v)).t(x,218,i,14);if(v>1)g.l(x0-4,y(v),x0+4,y(v),1.5).t(x0-9,y(v)+5,v+'/216',13,'end').l(x0,y(v),x,y(v),1.2,1);else g.t(x+2,y(v)-10,'1/216',13)})});
answers('g12-normal',MA`
do
*
p $\mu=75$ , $\sigma=6$ (ពាន់រៀល) ¦ $\mu=75$ , $\sigma=6$ (thousand riels)
k1 $\mu\pm\sigma=(75-6,\ 75+6)=(69,\ 81)$
l ដូចនេះ ប្រាក់ចំណូលប្រហែល $68\%$ ស្ថិតនៅចន្លោះ $69$ ពាន់រៀល និង $81$ ពាន់រៀល។ ¦ So about $68\%$ of the incomes are between $69$ thousand riels and $81$ thousand riels.
k2 $\mu\pm2\sigma=(75-12,\ 75+12)=(63,\ 87)$
l ដូចនេះ ប្រាក់ចំណូលប្រហែល $95\%$ ស្ថិតនៅចន្លោះ $63$ ពាន់រៀល និង $87$ ពាន់រៀល។ ¦ So about $95\%$ of the incomes are between $63$ thousand riels and $87$ thousand riels.
k3 $\mu\pm3\sigma=(75-18,\ 75+18)=(57,\ 93)$
l ដូចនេះ ប្រាក់ចំណូលប្រហែល $99.73\%$ ស្ថិតនៅចន្លោះ $57$ ពាន់រៀល និង $93$ ពាន់រៀល។ ¦ So about $99.73\%$ of the incomes are between $57$ thousand riels and $93$ thousand riels.
k4 ក្នុងបំណែងចែកណរម៉ាល់ មធ្យម មេដ្យាន និងម៉ូតស្មើគ្នា។ ដូចនេះ មេដ្យាន និងម៉ូតស្មើនឹង $75$ ពាន់រៀល។ ¦ In a normal distribution the mean, the median and the mode are equal. So the median and the mode are $75$ thousand riels.
*
p $\mu=50$ , $\sigma^2=8$ នោះ $\sigma=\sqrt{8}\approx2.83$ និង $Z=\frac{X-50}{\sqrt{8}}$ ¦ $\mu=50$ , $\sigma^2=8$, so $\sigma=\sqrt{8}\approx2.83$ and $Z=\frac{X-50}{\sqrt{8}}$
k1 $P(48\lt X\lt 54)$
L =P\left(\frac{48-50}{\sqrt{8}}\lt Z\lt\frac{54-50}{\sqrt{8}}\right) ; \approx P(-0.71\lt Z\lt 1.41) ; =0.2611+0.4207=0.6818
k2 $P(52\lt X\lt 55)$
L =P\left(\frac{52-50}{\sqrt{8}}\lt Z\lt\frac{55-50}{\sqrt{8}}\right) ; \approx P(0.71\lt Z\lt 1.77) ; =0.4616-0.2611=0.2005
k3 $P(|X-50|\lt\sqrt{8})$
L =P\left(\left|\frac{X-50}{\sqrt{8}}\right|\lt 1\right) ; =P(-1\lt Z\lt 1) ; =2\times0.3413=0.6826
*
k1 $P(0.25\lt Z\lt 1.75)$
L =0.4599-0.0987=0.3612
k2 $P(-0.70\lt Z\lt 1.86)$
L =0.2580+0.4686=0.7266
k3 $P(-1.4\lt Z\lt -0.6)$
L =P(0.6\lt Z\lt 1.4) ; =0.4192-0.2257=0.1935
*
p $P(X\lt 57.84)=0.9015=0.5+0.4015$ ហើយតាមតារាង $P(0\lt Z\lt 1.29)=0.4015$ ¦ $P(X\lt 57.84)=0.9015=0.5+0.4015$ and from the table $P(0\lt Z\lt 1.29)=0.4015$
l គេបាន $\frac{57.84-\mu}{\sigma}=1.29$ $(1)$ ¦ We get $\frac{57.84-\mu}{\sigma}=1.29$ $(1)$
p $P(X\gt 50)=0.4960=0.5-0.0040$ ហើយតាមតារាង $P(0\lt Z\lt 0.01)=0.0040$ ¦ $P(X\gt 50)=0.4960=0.5-0.0040$ and from the table $P(0\lt Z\lt 0.01)=0.0040$
l គេបាន $\frac{50-\mu}{\sigma}=0.01$ $(2)$ ¦ We get $\frac{50-\mu}{\sigma}=0.01$ $(2)$
L \begin{cases}57.84-\mu=1.29\sigma&(1)\\50-\mu=0.01\sigma&(2)\end{cases}
l យក $(1)$ ដក $(2)$៖ $7.84=1.28\sigma$ ¦ Equation $(1)$ minus $(2)$: $7.84=1.28\sigma$
L \sigma=\frac{7.84}{1.28}=6.125 ; \mu=50-0.01\times6.125\approx49.94
l ដូចនេះ $\mu\approx49.94$ និង $\sigma\approx6.13$។ ¦ So $\mu\approx49.94$ and $\sigma\approx6.13$.
q
*
p $\mu=250$ , $\sigma=10$
L P(X\gt 275)=P\left(Z\gt\frac{275-250}{10}\right) ; =P(Z\gt 2.5) ; =0.5-0.4938=0.0062
l ដូចនេះ មានបុគ្គលិក $0.62\%$ ដែលមានប្រាក់ចំណូលច្រើនជាង $275$ ដុល្លារ។ ¦ So $0.62\%$ of the staff have an income of more than $275$ dollars.
*
p $\mu=400$ , $\sigma=50$
L P(320\lt X\lt 420) ; \small=P\left(\frac{320-400}{50}\lt Z\lt\frac{420-400}{50}\right) ; =P(-1.6\lt Z\lt 0.4) ; =0.4452+0.1554=0.6006
l ដូចនេះ មាន $60.06\%$។ ¦ So it is $60.06\%$.
*
p $\mu=300$ , $\sigma^2=25$ នោះ $\sigma=5$ ¦ $\mu=300$ , $\sigma^2=25$, so $\sigma=5$
k1 $P(X\gt 305)=P\left(Z\gt\frac{305-300}{5}\right)$
L =P(Z\gt 1) ; =0.5-0.3413=0.1587
k2 $P(X\lt 291)=P\left(Z\lt\frac{291-300}{5}\right)$
L =P(Z\lt -1.8) ; =0.5-0.4641=0.0359
k3 $P(X\lt 312)=P\left(Z\lt\frac{312-300}{5}\right)$
L =P(Z\lt 2.4) ; =0.5+0.4918=0.9918
k4 $P(X\gt 286)=P\left(Z\gt\frac{286-300}{5}\right)$
L =P(Z\gt -2.8) ; =0.5+0.4974=0.9974
*
p $\mu=100$ , $\sigma=\sqrt{80}\approx8.94$
k1 $P(85\lt X\lt 112)$
L \small=P\left(\frac{85-100}{\sqrt{80}}\lt Z\lt\frac{112-100}{\sqrt{80}}\right) ; \approx P(-1.68\lt Z\lt 1.34) ; =0.4535+0.4099=0.8634
k2 $P(105\lt X\lt 115)$
L \small=P\left(\frac{105-100}{\sqrt{80}}\lt Z\lt\frac{115-100}{\sqrt{80}}\right) ; \approx P(0.56\lt Z\lt 1.68) ; =0.4535-0.2123=0.2412
k3 $P(85\lt X\lt 92)$
L \small=P\left(\frac{85-100}{\sqrt{80}}\lt Z\lt\frac{92-100}{\sqrt{80}}\right) ; \approx P(-1.68\lt Z\lt -0.89) ; =0.4535-0.3133=0.1402
k4 $P(|X-100|\lt\sqrt{80})$
L =P(-1\lt Z\lt 1) ; =2\times0.3413=0.6826
*
p $\mu=100$ , $\sigma=\sqrt{36}=6$
L P\left(Z\lt\frac{a-100}{6}\right)=0.8907
l $0.8907=0.5+0.3907$ ហើយតាមតារាង $P(0\lt Z\lt 1.23)=0.3907$ ¦ $0.8907=0.5+0.3907$ and from the table $P(0\lt Z\lt 1.23)=0.3907$
L \frac{a-100}{6}=1.23 ; a=100+6\times1.23=107.38
*
k1 $P(Z\gt a)=0.3632=0.5-0.1368$
l តាមតារាង $P(0\lt Z\lt 0.35)=0.1368$ ដូចនេះ $a=0.35$។ ¦ From the table $P(0\lt Z\lt 0.35)=0.1368$, so $a=0.35$.
k2 $P(Z\lt a)=0.0793=0.5-0.4207$
l តាមតារាង $P(0\lt Z\lt 1.41)=0.4207$ ដូចនេះ $a=-1.41$។ ¦ From the table $P(0\lt Z\lt 1.41)=0.4207$, so $a=-1.41$.
*
k1 $P(0\lt Z\lt 1.73)=0.4582$
k2 $P(-2.05\lt Z\lt 0)=0.4798$
k3 $P(-0.89\lt Z\lt -0.16)$
L =0.3133-0.0636=0.2497
k4 $P(|Z|\lt 1.78)=P(-1.78\lt Z\lt 1.78)$
L =2\times0.4625=0.9250
k5 $P(|Z|\gt 0.75)$
L =P(Z\gt 0.75)+P(Z\lt -0.75) ; =2(0.5-0.2734)=0.4532
*
p $\sigma=\sqrt{25}=5$
L P\left(Z\lt\frac{27.5-\mu}{5}\right)=0.3085
l $0.3085=0.5-0.1915$ ហើយតាមតារាង $P(0\lt Z\lt 0.5)=0.1915$ ¦ $0.3085=0.5-0.1915$ and from the table $P(0\lt Z\lt 0.5)=0.1915$
L \frac{27.5-\mu}{5}=-0.5 ; \mu=27.5+0.5\times5=30
*
p $P(X\gt 102)=0.4168=0.5-0.0832$ ហើយតាមតារាង $P(0\lt Z\lt 0.21)=0.0832$ ¦ $P(X\gt 102)=0.4168=0.5-0.0832$ and from the table $P(0\lt Z\lt 0.21)=0.0832$
l គេបាន $\frac{102-\mu}{\sigma}=0.21$ $(1)$ ¦ We get $\frac{102-\mu}{\sigma}=0.21$ $(1)$
p $P(X\lt 97)=0.2517=0.5-0.2483$ ហើយតម្លៃជិតបំផុតក្នុងតារាងគឺ $P(0\lt Z\lt 0.67)=0.2486$ ¦ $P(X\lt 97)=0.2517=0.5-0.2483$ and the nearest value in the table is $P(0\lt Z\lt 0.67)=0.2486$
l គេបាន $\frac{97-\mu}{\sigma}\approx-0.67$ $(2)$ ¦ We get $\frac{97-\mu}{\sigma}\approx-0.67$ $(2)$
L \begin{cases}102-\mu=0.21\sigma&(1)\\97-\mu=-0.67\sigma&(2)\end{cases}
l យក $(1)$ ដក $(2)$៖ $5=0.88\sigma$ ¦ Equation $(1)$ minus $(2)$: $5=0.88\sigma$
L \sigma=\frac{5}{0.88}\approx5.68 ; \mu=102-0.21\times5.68\approx100.81
l ដូចនេះ $\mu\approx100.81$ និង $\sigma\approx5.68$។ ¦ So $\mu\approx100.81$ and $\sigma\approx5.68$.
qc
*
k1 $E(X^2)=0^2(0.05)+1^2(0.40)+2^2(0.55)$
L =0.40+2.20=2.6
k2 $E(X)=0(0.05)+1(0.40)+2(0.55)=1.5$
L Var(X)=E(X^2)-E^2(X) ; =2.6-(1.5)^2=0.35
k3 $E(3X^2-X+4)=3E(X^2)-E(X)+4$
L =3(2.6)-1.5+4=10.3
*
p តាង $a$ លេខផ្សេងពីលេខ $5$។ $X$ អាចយកតម្លៃ $0$ , $1$ , $2$ ឬ $3$។ ¦ Let $a$ be a number other than $5$. $X$ can take the values $0$ , $1$ , $2$ or $3$.
L P(X=0)=P(aaa)=\left(\frac{5}{6}\right)^3=\frac{125}{216} ; P(X=1)=3\times\frac{1}{6}\times\left(\frac{5}{6}\right)^2=\frac{75}{216} ; P(X=2)=3\times\left(\frac{1}{6}\right)^2\times\frac{5}{6}=\frac{15}{216} ; P(X=3)=P(555)=\left(\frac{1}{6}\right)^3=\frac{1}{216}
tab $x$ | $P(X=x)$ ;; $0$ | $\frac{125}{216}$ ;; $1$ | $\frac{75}{216}$ ;; $2$ | $\frac{15}{216}$ ;; $3$ | $\frac{1}{216}$
@g1
*
k1 $E(X)=\Sigma x\times P(X=x)$
L \small-2(0.1)-1(0.1)+0(0.3)+1(0.4)+c(0.1)=0.3 ; 0.1+0.1c=0.3 ; 0.1c=0.2 ; c=2
k2 $E(X^2)=\Sigma x^2\times P(X=x)$
L \small4(0.1)+1(0.1)+0(0.3)+1(0.4)+c^2(0.1)=1.8 ; 0.9+0.1c^2=1.8 ; c^2=9
l ដូចនេះ $c=3$ ឬ $c=-3$។ ¦ So $c=3$ or $c=-3$.
*
p តាង $X$ ជាចំនួនសិស្សប្រឡងជាប់៖ $X\sim Bin(12,\ 0.6)$ ¦ Let $X$ be the number of students who pass: $X\sim Bin(12,\ 0.6)$
L P(X=5)=C(12,\ 5)\times(0.6)^5(0.4)^7 ; =792\times(0.6)^5(0.4)^7 ; \approx0.1009
*
p ចំនួនឃ្លីទាំងអស់ $5+7+8=20$ និង $n=9$ ¦ There are $5+7+8=20$ marbles in all and $n=9$
k1 ឃ្លីពណ៌ក្រហម $p=\frac{8}{20}=0.4$ ¦ Red marbles: $p=\frac{8}{20}=0.4$
L E(X)=np=9\times0.4=3.6
k2 ឃ្លីពណ៌ស $p=\frac{5}{20}=0.25$ ¦ White marbles: $p=\frac{5}{20}=0.25$
L E(X)=np=9\times0.25=2.25
k3 ឃ្លីពណ៌ខ្មៅ $p=\frac{7}{20}=0.35$ , $q=0.65$ ¦ Black marbles: $p=\frac{7}{20}=0.35$ , $q=0.65$
L P(X=0) ; =C(9,\ 0)\times(0.35)^0(0.65)^9 ; \approx0.0207
L P(X=1) ; =C(9,\ 1)\times(0.35)^1(0.65)^8 ; \approx0.1004
L P(X=2) ; =C(9,\ 2)\times(0.35)^2(0.65)^7 ; \approx0.2162
L P(X=3) ; =C(9,\ 3)\times(0.35)^3(0.65)^6 ; \approx0.2716
L P(X\le 3)\approx0.0207+0.1004 ; \quad+0.2162+0.2716 ; =0.6089
*
p តាង $X$ ជាចំនួនដងដែលបានខាងមានរូបក្បាល៖ $X\sim Bin\left(6,\ \frac{1}{2}\right)$ ¦ Let $X$ be the number of heads: $X\sim Bin\left(6,\ \frac{1}{2}\right)$
L P(X=5)=C(6,\ 5)\times\left(\frac{1}{2}\right)^6=\frac{6}{64} ; P(X=6)=C(6,\ 6)\times\left(\frac{1}{2}\right)^6=\frac{1}{64}
L P(X\le 4) ; =1-P(X=5)-P(X=6) ; =1-\frac{7}{64}=\frac{57}{64}\approx0.8906
*
p $\mu=50$ , $\sigma^2=6.8$ នោះ $\sigma=\sqrt{6.8}\approx2.61$ ¦ $\mu=50$ , $\sigma^2=6.8$, so $\sigma=\sqrt{6.8}\approx2.61$
l $z=\frac{x-\mu}{\sigma}$ នោះ $x=\mu+z\sigma$ ¦ $z=\frac{x-\mu}{\sigma}$, so $x=\mu+z\sigma$
k1 $x=50-1.2\times\sqrt{6.8}\approx46.87$
k2 $x=50+0.6\times\sqrt{6.8}\approx51.56$
*
p $\mu=70$ , $\sigma=\sqrt{25}=5$
L P(|X-70|\lt a)=P\left(|Z|\lt\frac{a}{5}\right) ; =2P\left(0\lt Z\lt\frac{a}{5}\right)=0.8
L P\left(0\lt Z\lt\frac{a}{5}\right)=0.4
l តម្លៃជិតបំផុតក្នុងតារាងគឺ $P(0\lt Z\lt 1.28)=0.3997$ ¦ The nearest value in the table is $P(0\lt Z\lt 1.28)=0.3997$
L \frac{a}{5}\approx1.28 ; a\approx6.4
*
p $P(X\gt 75)=0.1=0.5-0.4$ ហើយតម្លៃជិតបំផុតក្នុងតារាងគឺ $P(0\lt Z\lt 1.28)=0.3997$ ¦ $P(X\gt 75)=0.1=0.5-0.4$ and the nearest value in the table is $P(0\lt Z\lt 1.28)=0.3997$
l គេបាន $\frac{75-\mu}{\sigma}\approx1.28$ $(1)$ ¦ We get $\frac{75-\mu}{\sigma}\approx1.28$ $(1)$
p $P(X\lt 40)=0.2=0.5-0.3$ ហើយតម្លៃជិតបំផុតក្នុងតារាងគឺ $P(0\lt Z\lt 0.84)=0.2995$ ¦ $P(X\lt 40)=0.2=0.5-0.3$ and the nearest value in the table is $P(0\lt Z\lt 0.84)=0.2995$
l គេបាន $\frac{40-\mu}{\sigma}\approx-0.84$ $(2)$ ¦ We get $\frac{40-\mu}{\sigma}\approx-0.84$ $(2)$
L \begin{cases}75-\mu=1.28\sigma&(1)\\40-\mu=-0.84\sigma&(2)\end{cases}
l យក $(1)$ ដក $(2)$៖ $35=2.12\sigma$ ¦ Equation $(1)$ minus $(2)$: $35=2.12\sigma$
L \sigma=\frac{35}{2.12}\approx16.51 ; \mu=75-1.28\times16.51\approx53.87
l ដូចនេះ $\mu\approx53.87$ និង $\sigma\approx16.51$។ ¦ So $\mu\approx53.87$ and $\sigma\approx16.51$.
`({g1}));
}

;
/* ---------- Grade 12, chapter 7 lesson 1, book 12a pages 174-185 ---------- */
{
const D=DW,
f1=D('Three determinants: the row and the column of i, then of j, then of k are crossed out',344,112,g=>{const S=['~i−','~j+','~k'];g.v(7,60,'=',16);[0,1,2].forEach(k=>{const x=18+k*110,c=[x+14,x+38,x+62];g.l(x,8,x,104,1.4).l(x+76,8,x+76,104,1.4);['~i','~j','~k'].forEach((t,i)=>g.v(c[i],32,t));for(const[n,y]of[['u',62],['v',92]])for(let i=0;i<3;i++)g.v(c[i],y,n+'_'+(i+1));g.c(c[k],26,12.5,0,1.5).l(x+4,27,x+72,27,1.3).l(c[k],40,c[k],100,1.3);g.v(x+80,60,S[k],15,'start')})}),
f2=D('Parallelogram on the vectors u = OA and v = OB with the height BH, the angle θ and the vector u × v',270,205,g=>g.p('M30 170H200L262 82H92Z',0,.18).a(30,170,30,16,2).a(30,170,200,170,2.2).a(30,170,92,82,2.2).l(92,82,262,82,1.6,1).l(262,82,200,170,1.6,1).l(92,82,92,170,1.5,1).p('M92 156H106V170',1.4).p('M56 170A26 26 0 0 0 45 148.7',1.6).v(38,22,'~u×~v',15,'start').t(94,74,'B').v(74,90,'~v').t(66,158,'θ').t(20,182,'O').t(92,189,'H').v(120,190,'~u').t(200,189,'A')),
f3=D('The vector u × v is perpendicular to the plane of the vectors u and v',230,215,g=>g.p('M80 122L176 109L133 164L40 178Z',0,.2).p('M80 122V104L94 102V120Z',1,.35).p('M80 122V104L68 116V137Z',1,.35).a(80,122,80,14,2.2).a(80,122,206,105,2.2).a(80,122,16,203,2.2).p('M62 144Q92 152 104 121',1.5).l(104,121,97,126,1.5).l(104,121,107,129,1.5).v(88,20,'~u×~v',15,'start').v(202,96,'~v').v(8,196,'~u').t(98,152,'θ')),
f4=D('Moment M of the force F about the point P; Q is the point where F acts',290,225,g=>g.p('M112 128H274L166 212H10Z',2,.18).a(112,128,112,8,2).p('M112 119H121V128',1.2).p('M134 36A34 14 0 1 0 104 63',1.6).p('M126 63A34 14 0 0 0 134 36',1.6).l(104,63,96,57.5,1.6).l(104,63,95.5,65,1.6).a(112,128,154,170,2.2).dot(154,170).a(154,170,232,140,2.2).v(97,86,'~M').t(128,118,'P').v(158,146,'~P~Q').t(166,184,'Q').v(246,142,'~F')),
f5=D('A lever PQ in the plane yz with the angle 60 degrees; the force F points down at Q',300,220,g=>g.p('M76 134H232L194 186H34Z',0,.18).a(76,134,76,14,2).a(76,134,280,134,2).a(76,134,14,214,2).l(76,134,145,14.5,4).a(145,14.5,145,118,2).p('M110 134A34 34 0 0 0 93 104.6',1.6).c(76,134,10,-1,2).dot(76,134).t(66,20,'z').t(280,152,'y').t(10,206,'x').t(58,130,'P').t(160,18,'Q').t(124,112,'60°').v(160,84,'~F')),
f6=D('Parallelepiped on the vectors u, v, w with the vector v × w and the height u′',270,215,g=>g.p('M52 188L98 90H204L158 188Z',2,.18).p('M98 90L156 60H264L204 90',1.8).l(264,60,218,166,1.8).l(158,188,218,166,1.8).l(156,60,112,166,1.6,1).l(112,166,218,166,1.6,1).a(52,188,112,166,2.2).a(52,188,138,188,2.2).a(52,188,98,90,2.2).a(52,188,52,10,1.8).a(52,188,52,92,2.4).l(52,90,98,90,1.4,1).p('M46 91Q40 92 41 100V130Q41 138 35 139Q41 140 41 148V178Q40 186 46 187',1.4).v(60,18,'~v×~w',15,'start').v(18,146,'~u\'').v(66,124,'~u').v(98,162,'~w').v(118,205,'~v'));

chapter('g12-cross-product','7.1',_`ផលគុណនៃពីរវ៉ិចទ័រក្នុងលំហ ¦ Product of two vectors in space`,['g12-triple-product'],MD`
goal កំណត់ផលគុណនៃពីរវ៉ិចទ័រក្នុងលំហ ¦ Find the product of two vectors in space || កំណត់និយមន័យផលគុណវ៉ិចទ័រក្នុងលំហ ¦ Define the product of vectors in space || កំណត់លក្ខណៈនៃផលគុណវ៉ិចទ័រក្នុងលំហ និងផលគុណចម្រុះ ¦ State the properties of the product of vectors in space and of the mixed product || អនុវត្តនៅក្នុងរូបវិទ្យា។ ¦ Use it in physics.
h1 1 និយមន័យផលគុណនៃពីរវ៉ិចទ័រ ¦ Definition of the product of two vectors
h2 1.1. និយមន័យ ¦ Definition
ex - គេឱ្យវ៉ិចទ័រ $\v{u}=2\v{i}+\v{j}-2\v{k}$ និង $\v{v}=\v{i}-3\v{j}+2\v{k}$ ក្នុងតម្រុយអរតូណរម៉ាល់មានទិសដៅវិជ្ជមាន $(O,\ \v{i},\ \v{j},\ \v{k})$។ គេកំណត់វ៉ិចទ័រថ្មីមួយទៀតគឺ ¦ Given the vectors $\v{u}=2\v{i}+\v{j}-2\v{k}$ and $\v{v}=\v{i}-3\v{j}+2\v{k}$ in an orthonormal system with positive orientation $(O,\ \v{i},\ \v{j},\ \v{k})$. We define another new vector:
L \small\v{w}=\begin{vmatrix}1&-2\\-3&2\end{vmatrix}\v{i}-\begin{vmatrix}2&-2\\1&2\end{vmatrix}\v{j}+\begin{vmatrix}2&1\\1&-3\end{vmatrix}\v{k} ; =(1\times2-(-2)(-3))\v{i} ; \quad-(2\times2+(2))\v{j} ; \quad+(2(-3)-1\times1)\v{k} ; =-4\v{i}-6\v{j}-7\v{k}
p គេថា $\v{w}$ ជាផលគុណនៃវ៉ិចទ័រ $\v{u}$ និង $\v{v}$ ហើយកំណត់សរសេរ $\v{w}=\v{u}\times\v{v}$។ ¦ We say that $\v{w}$ is the product of the vectors $\v{u}$ and $\v{v}$, and write $\v{w}=\v{u}\times\v{v}$.
box បើ $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ និង $\v{v}=v_1\v{i}+v_2\v{j}+v_3\v{k}$ ជាវ៉ិចទ័រក្នុងលំហ។ ផលគុណនៃវ៉ិចទ័រ $\v{u}$ និង $\v{v}$ គឺជាវ៉ិចទ័រកំណត់ដោយ៖ $\v{u}\times\v{v}=(u_2v_3-u_3v_2)\v{i}-(u_1v_3-u_3v_1)\v{j}+(u_1v_2-u_2v_1)\v{k}$។ ¦ Let $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ and $\v{v}=v_1\v{i}+v_2\v{j}+v_3\v{k}$ be vectors in space. The product of the vectors $\v{u}$ and $\v{v}$ is the vector given by: $\v{u}\times\v{v}=(u_2v_3-u_3v_2)\v{i}-(u_1v_3-u_3v_1)\v{j}+(u_1v_2-u_2v_1)\v{k}$.
note ដើម្បីងាយស្រួលក្នុងការគណនាផលគុណនៃពីរវ៉ិចទ័រ គេសន្មតប្រើដេទែរមីណង់លំដាប់បីដូចខាងក្រោម៖ ¦ To make the product of two vectors easier to calculate, we agree to use a determinant of order three, as follows:
L \v{u}\times\v{v}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix}
p ដាក់កូអរដោនេវ៉ិចទ័រ $\v{u}$ ក្នុងជួរដេកទី $2$ និងដាក់កូអរដោនេវ៉ិចទ័រ $\v{v}$ ក្នុងជួរដេកទី $3$ នោះ គេបាន ¦ Put the coordinates of the vector $\v{u}$ in row $2$ and the coordinates of the vector $\v{v}$ in row $3$. We get
L \v{u}\times\v{v}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix}
@f1
L \small=\begin{vmatrix}u_2&u_3\\v_2&v_3\end{vmatrix}\v{i}-\begin{vmatrix}u_1&u_3\\v_1&v_3\end{vmatrix}\v{j}+\begin{vmatrix}u_1&u_2\\v_1&v_2\end{vmatrix}\v{k} ; =(u_2v_3-u_3v_2)\v{i}-(u_1v_3-u_3v_1)\v{j} ; \quad+(u_1v_2-u_2v_1)\v{k}
model - គេឱ្យ $\v{u}=\v{i}-2\v{j}+\v{k}$ និង $\v{v}=3\v{i}+\v{j}-2\v{k}$។ រកវ៉ិចទ័រ ¦ Given $\v{u}=\v{i}-2\v{j}+\v{k}$ and $\v{v}=3\v{i}+\v{j}-2\v{k}$. Find the vectors
- $\v{u}\times\v{v}$
- $\v{v}\times\v{u}$
- $\v{v}\times\v{v}$
ans
k1 
L \v{u}\times\v{v}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\1&-2&1\\3&1&-2\end{vmatrix} ; \small=\begin{vmatrix}-2&1\\1&-2\end{vmatrix}\v{i}-\begin{vmatrix}1&1\\3&-2\end{vmatrix}\v{j}+\begin{vmatrix}1&-2\\3&1\end{vmatrix}\v{k} ; =(4-1)\v{i}-(-2-3)\v{j}+(1+6)\v{k} ; =3\v{i}+5\v{j}+7\v{k}
k2 
// book: the last k has no arrow
L \v{v}\times\v{u}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\3&1&-2\\1&-2&1\end{vmatrix} ; \small=\begin{vmatrix}1&-2\\-2&1\end{vmatrix}\v{i}-\begin{vmatrix}3&-2\\1&1\end{vmatrix}\v{j}+\begin{vmatrix}3&1\\1&-2\end{vmatrix}\v{k} ; =(1-4)\v{i}-(3+2)\v{j}+(-6-1)\v{k} ; =-3\v{i}-5\v{j}-7\v{k}
k3 
L \v{v}\times\v{v}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\3&1&-2\\3&1&-2\end{vmatrix} ; \small=\begin{vmatrix}1&-2\\1&-2\end{vmatrix}\v{i}-\begin{vmatrix}3&-2\\3&-2\end{vmatrix}\v{j}+\begin{vmatrix}3&1\\3&1\end{vmatrix}\v{k}=\v{0}
p តាមឧទាហរណ៍ខាងលើ គេសង្កេតឃើញថា $\v{u}\times\v{v}=-(\v{v}\times\v{u})$ និង $\v{v}\times\v{v}=\v{0}$។ ¦ In the example above we see that $\v{u}\times\v{v}=-(\v{v}\times\v{u})$ and $\v{v}\times\v{v}=\v{0}$.
do - គេឱ្យ $\v{u}=\sqrt2\,\v{i}+\sqrt3\,\v{j}+2\v{k}$ និង $\v{v}=-\v{i}+\v{j}$។ ចូរប្រៀបធៀប $|\v{u}\times\v{v}|$ និង $|\v{v}\times\v{u}|$។ ¦ Given $\v{u}=\sqrt2\,\v{i}+\sqrt3\,\v{j}+2\v{k}$ and $\v{v}=-\v{i}+\v{j}$. Compare $|\v{u}\times\v{v}|$ and $|\v{v}\times\v{u}|$.
h1 2 លក្ខណៈផលគុណនៃពីរវ៉ិចទ័រ ¦ Properties of the product of two vectors
box បើ $\v{u}$ , $\v{v}$ និង $\v{w}$ ជាវ៉ិចទ័រនៅក្នុងលំហ និង $c$ ជាចំនួនពិត នោះគេបាន៖ ¦ If $\v{u}$ , $\v{v}$ and $\v{w}$ are vectors in space and $c$ is a real number, then: || **ក.** $\v{u}\times\v{v}=-(\v{v}\times\v{u})$ ¦ **a.** $\v{u}\times\v{v}=-(\v{v}\times\v{u})$ || **ខ.** $\v{u}\times(\v{v}+\v{w})=(\v{u}\times\v{v})+(\v{u}\times\v{w})$ ¦ **b.** $\v{u}\times(\v{v}+\v{w})=(\v{u}\times\v{v})+(\v{u}\times\v{w})$ || **គ.** $c(\v{u}\times\v{v})=(c\v{u})\times\v{v}=\v{u}\times(c\v{v})$ ¦ **c.** $c(\v{u}\times\v{v})=(c\v{u})\times\v{v}=\v{u}\times(c\v{v})$ || **ឃ.** $\v{u}\times\v{0}=\v{0}\times\v{u}=\v{0}$ ¦ **d.** $\v{u}\times\v{0}=\v{0}\times\v{u}=\v{0}$ || **ង.** $\v{u}\times\v{u}=\v{0}$ ¦ **e.** $\v{u}\times\v{u}=\v{0}$ || **ច.** $\v{u}\cdot(\v{v}\times\v{w})=(\v{u}\times\v{v})\cdot\v{w}$។ ¦ **f.** $\v{u}\cdot(\v{v}\times\v{w})=(\v{u}\times\v{v})\cdot\v{w}$.
lab ans សម្រាយបញ្ជាក់ ¦ Proof
k1 តាង $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ និង $\v{v}=v_1\v{i}+v_2\v{j}+v_3\v{k}$ ¦ Let $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ and $\v{v}=v_1\v{i}+v_2\v{j}+v_3\v{k}$
p គេបាន៖ ¦ We get:
L \v{u}\times\v{v}=(u_2v_3-u_3v_2)\v{i} ; \quad-(u_1v_3-u_3v_1)\v{j}+(u_1v_2-u_2v_1)\v{k}
p និង ¦ and
L \v{v}\times\v{u}=(v_2u_3-v_3u_2)\v{i} ; \quad-(v_1u_3-v_3u_1)\v{j}+(v_1u_2-v_2u_1)\v{k}
l នាំឱ្យ $\v{u}\times\v{v}=-(\v{v}\times\v{u})$។ ¦ so $\v{u}\times\v{v}=-(\v{v}\times\v{u})$.
k2 តាង $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ , $\v{v}=v_1\v{i}+v_2\v{j}+v_3\v{k}$ និង $\v{w}=w_1\v{i}+w_2\v{j}+w_3\v{k}$ ¦ Let $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ , $\v{v}=v_1\v{i}+v_2\v{j}+v_3\v{k}$ and $\v{w}=w_1\v{i}+w_2\v{j}+w_3\v{k}$
p នោះគេបាន ¦ Then
L \v{v}+\v{w}=(v_1+w_1)\v{i}+(v_2+w_2)\v{j} ; \quad+(v_3+w_3)\v{k}
p នាំឱ្យ ¦ so
L \v{u}\times(\v{v}+\v{w}) ; =[u_2(v_3+w_3)-u_3(v_2+w_2)]\v{i} ; \quad-[u_1(v_3+w_3)-u_3(v_1+w_1)]\v{j} ; \quad+[u_1(v_2+w_2)-u_2(v_1+w_1)]\v{k} ; =[(u_2v_3-u_3v_2)\v{i}-(u_1v_3-u_3v_1)\v{j} ; \quad+(u_1v_2-u_2v_1)\v{k}] ; \quad+[(u_2w_3-u_3w_2)\v{i}-(u_1w_3-u_3w_1)\v{j} ; \quad+(u_1w_2-u_2w_1)\v{k}] ; =\v{u}\times\v{v}+\v{u}\times\v{w}
k3 តាង $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ , $\v{v}=v_1\v{i}+v_2\v{j}+v_3\v{k}$ និង $c$ ជាចំនួនថេរ ¦ Let $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ , $\v{v}=v_1\v{i}+v_2\v{j}+v_3\v{k}$ and let $c$ be a constant
p គេបាន៖ ¦ We get:
L c(\v{u}\times\v{v}) ; =c(u_2v_3-u_3v_2)\v{i}-c(u_1v_3-u_3v_1)\v{j} ; \quad+c(u_1v_2-u_2v_1)\v{k} ; =(cu_2v_3-cu_3v_2)\v{i}-(cu_1v_3-cu_3v_1)\v{j} ; \quad+(cu_1v_2-cu_2v_1)\v{k} ; =(c\v{u})\times\v{v}
k4 តាង $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ និង $\v{0}=0\v{i}+0\v{j}+0\v{k}$ ¦ Let $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ and $\v{0}=0\v{i}+0\v{j}+0\v{k}$
p គេបាន ¦ We get
L \v{u}\times\v{0}=(u_2\cdot0-u_3\cdot0)\v{i} ; \quad-(u_1\cdot0-u_3\cdot0)\v{j} ; \quad+(u_1\cdot0-u_2\cdot0)\v{k}=\v{0}
p និង ¦ and
// book: (0u2 − 0u3)j − …
L \v{0}\times\v{u}=(0\cdot u_2-0\cdot u_3)\v{i} ; \quad-(0\cdot u_1-0\cdot u_3)\v{j} ; \quad+(0\cdot u_1-0\cdot u_2)\v{k}=\v{0}
l នាំឱ្យ $\v{u}\times\v{0}=\v{0}\times\v{u}=\v{0}$។ ¦ so $\v{u}\times\v{0}=\v{0}\times\v{u}=\v{0}$.
k5 តាង $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ ¦ Let $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$
p គេបាន ¦ We get
L \v{u}\times\v{u}=(u_2u_3-u_3u_2)\v{i} ; \quad-(u_1u_3-u_3u_1)\v{j} ; \quad+(u_1u_2-u_2u_1)\v{k}=\v{0}
l ដូចនេះ $\v{u}\times\v{u}=\v{0}$។ ¦ So $\v{u}\times\v{u}=\v{0}$.
k6 តាង $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ , $\v{v}=v_1\v{i}+v_2\v{j}+v_3\v{k}$ និង $\v{w}=w_1\v{i}+w_2\v{j}+w_3\v{k}$ ¦ Let $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ , $\v{v}=v_1\v{i}+v_2\v{j}+v_3\v{k}$ and $\v{w}=w_1\v{i}+w_2\v{j}+w_3\v{k}$
p គេបាន ¦ We get
L \v{v}\times\v{w}=(v_2w_3-v_3w_2)\v{i} ; \quad-(v_1w_3-v_3w_1)\v{j}+(v_1w_2-v_2w_1)\v{k}
p នាំឱ្យ ¦ so
L \v{u}\cdot(\v{v}\times\v{w})=u_1(v_2w_3-v_3w_2) ; \quad-u_2(v_1w_3-v_3w_1) ; \quad+u_3(v_1w_2-v_2w_1) ; =u_1v_2w_3-u_1v_3w_2-u_2v_1w_3 ; \quad+u_2v_3w_1+u_3v_1w_2-u_3v_2w_1\quad(1)
p ហើយ ¦ and
// book: … + (u1v3 − u3v1)k
L \v{u}\times\v{v}=(u_2v_3-u_3v_2)\v{i} ; \quad-(u_1v_3-u_3v_1)\v{j}+(u_1v_2-u_2v_1)\v{k}
p នាំឱ្យ ¦ so
L (\v{u}\times\v{v})\cdot\v{w}=(u_2v_3-u_3v_2)w_1 ; \quad-(u_1v_3-u_3v_1)w_2+(u_1v_2-u_2v_1)w_3 ; =u_2v_3w_1-u_3v_2w_1-u_1v_3w_2 ; \quad+u_3v_1w_2+u_1v_2w_3-u_2v_1w_3\quad(2)
l តាម $(1)$ និង $(2)$ គេបាន៖ $\v{u}\cdot(\v{v}\times\v{w})=(\v{u}\times\v{v})\cdot\v{w}$។ ¦ From $(1)$ and $(2)$ we get: $\v{u}\cdot(\v{v}\times\v{w})=(\v{u}\times\v{v})\cdot\v{w}$.
h1 3 បំណកស្រាយផលគុណនៃពីរវ៉ិចទ័រតាមបែបធរណីមាត្រ ¦ Geometric meaning of the product of two vectors
box បើ $\v{u}$ និង $\v{v}$ ខុសពីវ៉ិចទ័រសូន្យនៅក្នុងលំហ និង $\theta$ ជាមុំផ្គុំរវាង $\v{u}$ និង $\v{v}$ នោះគេបាន៖ ¦ If $\v{u}$ and $\v{v}$ are different from the zero vector in space and $\theta$ is the angle between $\v{u}$ and $\v{v}$, then: || **ក.** $\v{u}\times\v{v}$ អរតូកូណាល់ទៅនឹង $\v{u}$ ផង និង $\v{v}$ ផង។ ¦ **a.** $\v{u}\times\v{v}$ is orthogonal to $\v{u}$ and also to $\v{v}$. || **ខ.** $|\v{u}\times\v{v}|=|\v{u}|\cdot|\v{v}|\sin\theta$ ¦ **b.** $|\v{u}\times\v{v}|=|\v{u}|\cdot|\v{v}|\sin\theta$ || **គ.** បើ $\v{u}\times\v{v}=\v{0}$ នោះ $\v{u}$ និង $\v{v}$ ជាវ៉ិចទ័រកូលីនេអ៊ែនឹងគ្នា។ ¦ **c.** If $\v{u}\times\v{v}=\v{0}$, then $\v{u}$ and $\v{v}$ are collinear vectors. || **ឃ.** $|\v{u}\times\v{v}|=$ ផ្ទៃក្រឡារបស់ប្រលេឡូក្រាមដែលសង់លើវ៉ិចទ័រ $\v{u}$ និង $\v{v}$។ ¦ **d.** $|\v{u}\times\v{v}|=$ the area of the parallelogram built on the vectors $\v{u}$ and $\v{v}$. || **ង.** $\frac{1}{2}|\v{u}\times\v{v}|=$ ផ្ទៃក្រឡារបស់ត្រីកោណដែលសង់លើវ៉ិចទ័រ $\v{u}$ និង $\v{v}$។ ¦ **e.** $\frac{1}{2}|\v{u}\times\v{v}|=$ the area of the triangle built on the vectors $\v{u}$ and $\v{v}$.
@f2
lab ans សម្រាយបញ្ជាក់ ¦ Proof || ដោយគណនា $(\v{u}\times\v{v})\cdot\v{u}$ និង $(\v{u}\times\v{v})\cdot\v{v}$ ¦ We calculate $(\v{u}\times\v{v})\cdot\v{u}$ and $(\v{u}\times\v{v})\cdot\v{v}$
// book: v = v1 i + v2 j + v2 k
k1 តាង $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ និង $\v{v}=v_1\v{i}+v_2\v{j}+v_3\v{k}$ ¦ Let $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ and $\v{v}=v_1\v{i}+v_2\v{j}+v_3\v{k}$
p នោះគេបាន ¦ Then
L \v{u}\times\v{v}=(u_2v_3-u_3v_2)\v{i} ; \quad-(u_1v_3-u_3v_1)\v{j}+(u_1v_2-u_2v_1)\v{k}
p នាំឱ្យ ¦ so
L (\v{u}\times\v{v})\cdot\v{u}=(u_2v_3-u_3v_2)u_1 ; \quad-(u_1v_3-u_3v_1)u_2+(u_1v_2-u_2v_1)u_3 ; =u_2v_3u_1-u_3v_2u_1-u_1v_3u_2 ; \quad+u_3v_1u_2+u_1v_2u_3-u_2v_1u_3
l ដូចនេះ $(\v{u}\times\v{v})\cdot\v{u}=0$ នាំឱ្យ $\v{u}\times\v{v}$ អរតូកូណាល់ទៅនឹង $\v{u}$។ ¦ So $(\v{u}\times\v{v})\cdot\v{u}=0$, and $\v{u}\times\v{v}$ is orthogonal to $\v{u}$.
L (\v{u}\times\v{v})\cdot\v{v}=(u_2v_3-u_3v_2)v_1 ; \quad-(u_1v_3-u_3v_1)v_2+(u_1v_2-u_2v_1)v_3 ; =u_2v_3v_1-u_3v_2v_1-u_1v_3v_2 ; \quad+u_3v_1v_2+u_1v_2v_3-u_2v_1v_3
// book: (u × v)·u = 0
l $(\v{u}\times\v{v})\cdot\v{v}=0$ នាំឱ្យ $\v{u}\times\v{v}$ អរតូកូណាល់ទៅនឹង $\v{v}$។ ¦ $(\v{u}\times\v{v})\cdot\v{v}=0$, so $\v{u}\times\v{v}$ is orthogonal to $\v{v}$.
l ដូចនេះ $\v{u}\times\v{v}$ អរតូកូណាល់ទៅនឹង $\v{u}$ និង $\v{v}$ ផង។ ¦ So $\v{u}\times\v{v}$ is orthogonal to both $\v{u}$ and $\v{v}$.
k2 
L |\v{u}|\cdot|\v{v}|\sin\theta=|\v{u}||\v{v}|\sqrt{1-\cos^2\theta} ; =|\v{u}|\cdot|\v{v}|\sqrt{1-\frac{(\v{u}\cdot\v{v})^2}{|\v{u}|^2|\v{v}|^2}}
l (ព្រោះ $\cos\theta=\frac{(\v{u}\cdot\v{v})}{(|\v{u}|\cdot|\v{v}|)}$) ¦ (because $\cos\theta=\frac{(\v{u}\cdot\v{v})}{(|\v{u}|\cdot|\v{v}|)}$)
L =\sqrt{|\v{u}|^2|\v{v}|^2-(\v{u}\cdot\v{v})^2} ; \small=\sqrt{\begin{aligned}&(u_1^2+u_2^2+u_3^2)(v_1^2+v_2^2+v_3^2)\\&-(u_1v_1+u_2v_2+u_3v_3)^2\end{aligned}} ; \small=\sqrt{\begin{aligned}&(u_2v_3-u_3v_2)^2+(u_1v_3-u_3v_1)^2\\&+(u_1v_2-u_2v_1)^2\end{aligned}} ; =|\v{u}\times\v{v}|
k3 ដោយប្រលេឡូក្រាមសង់លើវ៉ិចទ័រ $\v{u}$ និង $\v{v}$ ហើយ $\theta$ ជាមុំរវាង $\v{u}$ និង $\v{v}$ នោះគេបាន៖ ¦ The parallelogram is built on the vectors $\v{u}$ and $\v{v}$, and $\theta$ is the angle between $\v{u}$ and $\v{v}$, so:
list កម្ពស់នៃប្រលេឡូក្រាម ស្មើ $|\v{v}|\cdot\sin\theta$ ¦ the height of the parallelogram is $|\v{v}|\cdot\sin\theta$ || ផ្ទៃក្រឡានៃប្រលេឡូក្រាម $S=|\v{u}||\v{v}|\sin\theta=|\v{u}\times\v{v}|$។ ¦ the area of the parallelogram is $S=|\v{u}||\v{v}|\sin\theta=|\v{u}\times\v{v}|$.
boxt វិបាក ¦ Consequences || **ក.** បើ $\v{n}$ ជាវ៉ិចទ័រឯកតា ហើយអរតូកូណាល់ទៅនឹង $\v{u}$ ផង និង $\v{v}$ ផង នោះ $\v{u}\times\v{v}=\pm|\v{u}\times\v{v}|\cdot\v{n}$។ ¦ **a.** If $\v{n}$ is a unit vector orthogonal to both $\v{u}$ and $\v{v}$, then $\v{u}\times\v{v}=\pm|\v{u}\times\v{v}|\cdot\v{n}$. || **ខ.** គេឃើញថា $\v{u}\times\v{v}$ និង $\v{v}\times\v{u}$ ជាវ៉ិចទ័រដែលកែងទៅនឹងប្លង់ដែលកំណត់ដោយ $\v{u}$ និង $\v{v}$។ ¦ **b.** We see that $\v{u}\times\v{v}$ and $\v{v}\times\v{u}$ are vectors perpendicular to the plane defined by $\v{u}$ and $\v{v}$.
@f3
model 1 ចំពោះវ៉ិចទ័រឯកតា $\v{i}$ , $\v{j}$ និង $\v{k}$ គេបាន៖ ¦ For the unit vectors $\v{i}$ , $\v{j}$ and $\v{k}$ we have:
l $\v{k}=\v{i}\times\v{j}$ , $\v{i}=\v{j}\times\v{k}$ និង $\v{j}=\v{k}\times\v{i}$។ ¦ $\v{k}=\v{i}\times\v{j}$ , $\v{i}=\v{j}\times\v{k}$ and $\v{j}=\v{k}\times\v{i}$.
ans ដោយ $\v{i}\times\v{j}=|\v{i}||\v{j}|\sin\theta\,\v{k}$ ($\theta$ ជាមុំផ្គុំឡើងដោយវ៉ិចទ័រ $\v{i}$ និង $\v{j}$) ¦ We have $\v{i}\times\v{j}=|\v{i}||\v{j}|\sin\theta\,\v{k}$ ($\theta$ is the angle formed by the vectors $\v{i}$ and $\v{j}$)
p ដោយ $\v{i}$ អរតូកូណាល់នឹង $\v{j}$ គេបាន $\theta=\frac{\pi}{2}$ ហើយ $\v{i}$ និង $\v{j}$ ជាវ៉ិចទ័រឯកតា នោះគេបាន $|\v{i}|=1$ , $|\v{j}|=1$ និង $\sin\frac{\pi}{2}=1$ នាំឱ្យ ¦ $\v{i}$ is orthogonal to $\v{j}$, so $\theta=\frac{\pi}{2}$; and $\v{i}$ and $\v{j}$ are unit vectors, so $|\v{i}|=1$ , $|\v{j}|=1$ and $\sin\frac{\pi}{2}=1$. Therefore
l $\v{i}\times\v{j}=|\v{i}||\v{j}|\sin\frac{\pi}{2}\v{k}$ នាំឱ្យ $\v{i}\times\v{j}=\v{k}$។ ¦ $\v{i}\times\v{j}=|\v{i}||\v{j}|\sin\frac{\pi}{2}\v{k}$, so $\v{i}\times\v{j}=\v{k}$.
p ស្រាយដូចគ្នាដែរ គេបាន $\v{i}=\v{j}\times\v{k}$ និង $\v{j}=\v{k}\times\v{i}$។ ¦ In the same way we get $\v{i}=\v{j}\times\v{k}$ and $\v{j}=\v{k}\times\v{i}$.
model 2 រកវ៉ិចទ័រឯកតាដែលអរតូកូណាល់ទៅនឹងវ៉ិចទ័រ $\v{u}=\v{i}-4\v{j}+\v{k}$ និង $\v{v}=2\v{i}+3\v{j}$។ ¦ Find a unit vector orthogonal to the vectors $\v{u}=\v{i}-4\v{j}+\v{k}$ and $\v{v}=2\v{i}+3\v{j}$.
ans ផលគុណវ៉ិចទ័រ $\v{u}\times\v{v}$ អរតូកូណាល់ទៅនឹងវ៉ិចទ័រ $\v{u}$ និង $\v{v}$ គឺ ¦ The product $\v{u}\times\v{v}$ is orthogonal to the vectors $\v{u}$ and $\v{v}$:
L \v{u}\times\v{v}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\1&-4&1\\2&3&0\end{vmatrix} ; =-3\v{i}+2\v{j}+11\v{k}
p ដោយ $|\v{u}\times\v{v}|=\sqrt{(-3)^2+2^2+11^2}=\sqrt{134}$ នោះគេបានវ៉ិចទ័រឯកតាដែលអរតូកូណាល់ទៅនឹងវ៉ិចទ័រ $\v{u}$ និង $\v{v}$ គឺ ¦ Since $|\v{u}\times\v{v}|=\sqrt{(-3)^2+2^2+11^2}=\sqrt{134}$, a unit vector orthogonal to the vectors $\v{u}$ and $\v{v}$ is
L \small\frac{\v{u}\times\v{v}}{|\v{u}\times\v{v}|}=-\frac{3}{\sqrt{134}}\v{i}+\frac{2}{\sqrt{134}}\v{j}+\frac{11}{\sqrt{134}}\v{k}
p វ៉ិចទ័រនេះជាវ៉ិចទ័រឯកតា ព្រោះ ¦ This vector is a unit vector, because
L \left|\frac{\v{u}\times\v{v}}{|\v{u}\times\v{v}|}\right|=\sqrt{\frac{9}{134}+\frac{4}{134}+\frac{121}{134}} ; =\sqrt{\frac{134}{134}}=1
model 3 បង្ហាញថាចតុកោណដែលមានកំពូល $A(5,\ 2,\ 0)$ , $B(2,\ 6,\ 1)$ , $C(2,\ 4,\ 7)$ និង $D(5,\ 0,\ 6)$ ជាប្រលេឡូក្រាម រួចរកផ្ទៃក្រឡានៃប្រលេឡូក្រាមនេះ។ ¦ Show that the quadrilateral with the vertices $A(5,\ 2,\ 0)$ , $B(2,\ 6,\ 1)$ , $C(2,\ 4,\ 7)$ and $D(5,\ 0,\ 6)$ is a parallelogram, then find the area of this parallelogram.
ans ដោយជ្រុងឈមគ្នានៃចតុកោណនេះ តាមវ៉ិចទ័រដូចខាងក្រោម៖ ¦ The opposite sides of this quadrilateral are given by the following vectors:
l $\ov{AB}=-3\v{i}+4\v{j}+\v{k}$ និង $\ov{DC}=-3\v{i}+4\v{j}+\v{k}$ នាំឱ្យ $\ov{AB}=\ov{DC}$ ¦ $\ov{AB}=-3\v{i}+4\v{j}+\v{k}$ and $\ov{DC}=-3\v{i}+4\v{j}+\v{k}$, so $\ov{AB}=\ov{DC}$
p ដូចនេះ ចតុកោណនេះជាប្រលេឡូក្រាមដែលមាន $\ov{AB}$ និង $\ov{AD}$ ជាជ្រុងជាប់។ ¦ So this quadrilateral is a parallelogram with $\ov{AB}$ and $\ov{AD}$ as adjacent sides.
p ម្យ៉ាងទៀត $\ov{AD}=-2\v{j}+6\v{k}$ ¦ Also $\ov{AD}=-2\v{j}+6\v{k}$
L \ov{AB}\times\ov{AD}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\-3&4&1\\0&-2&6\end{vmatrix} ; =26\v{i}+18\v{j}+6\v{k}
l យើងបានផ្ទៃក្រឡានៃប្រលេឡូក្រាមគឺ៖ $|\ov{AB}\times\ov{AD}|=\sqrt{1036}\approx32.19$ ឯកតាផ្ទៃក្រឡា។ ¦ The area of the parallelogram is $|\ov{AB}\times\ov{AD}|=\sqrt{1036}\approx32.19$ square units.
do -
- គេឱ្យបីចំណុច $A(1,\ 1,\ 1)$ , $B(2,\ 0,\ 3)$ និង $C(-1,\ 2,\ 0)$ នៅក្នុងលំហ។ រកផ្ទៃក្រឡាត្រីកោណ $ABC$។ ¦ Three points $A(1,\ 1,\ 1)$ , $B(2,\ 0,\ 3)$ and $C(-1,\ 2,\ 0)$ are given in space. Find the area of the triangle $ABC$.
- បង្ហាញថាចតុកោណដែលមានកំពូលត្រង់ចំណុច $A(5,\ 2,\ 0)$ , $B(2,\ 6,\ 1)$ , $C(2,\ 4,\ 7)$ និង $D(5,\ 0,\ 6)$ ជាប្រលេឡូក្រាម រួចរកផ្ទៃក្រឡានៃប្រលេឡូក្រាមនោះ។ ¦ Show that the quadrilateral with vertices at the points $A(5,\ 2,\ 0)$ , $B(2,\ 6,\ 1)$ , $C(2,\ 4,\ 7)$ and $D(5,\ 0,\ 6)$ is a parallelogram, then find the area of that parallelogram.
h1 4 អនុវត្តន៍ផលគុណពីរវ៉ិចទ័រនៅក្នុងរូបវិទ្យា៖ ម៉ូម៉ង់ $\ov{M}$ នៃកម្លាំង $\ov{F}$ ចំពោះចំណុច $P$ ¦ Use of the product of two vectors in physics: moment $\ov{M}$ of a force $\ov{F}$ about the point $P$
p បើ $Q$ ជាចំណុចចាប់នៃកម្លាំង $\ov{F}$ នោះម៉ូម៉ង់នៃកម្លាំង $\ov{F}$ ចំពោះចំណុច $P$ គឺ $|\ov{M}|=|\ov{PQ}\times\ov{F}|$។ ¦ If $Q$ is the point where the force $\ov{F}$ acts, then the moment of the force $\ov{F}$ about the point $P$ is $|\ov{M}|=|\ov{PQ}\times\ov{F}|$.
@f4
model - កម្លាំងបញ្ឈរ $50\ \text{N}$ (ញូតុន) មានអំពើត្រង់ចុងនៃដងថ្លឹងមួយ ដែលជើងនៃដងថ្លឹងនេះភ្ជាប់ត្រង់ចំណុច $P$ ដូចបង្ហាញក្នុងរូប។ រកម៉ូម៉ង់នៃកម្លាំងនេះចំពោះចំណុច $P$ កាលណាមុំ $\theta=60^\circ$។ ¦ A vertical force of $50\ \text{N}$ (newtons) acts at the end of a lever whose foot is fixed at the point $P$, as shown in the figure. Find the moment of this force about the point $P$ when the angle $\theta=60^\circ$.
@f5
ans យើងតាងកម្លាំង $50\ \text{N}$ ដោយ $\ov{F}=-50\v{k}$ និងតាងដងថ្លឹងដោយ ¦ We represent the force of $50\ \text{N}$ by $\ov{F}=-50\v{k}$ and the lever by
L \ov{PQ}=\cos(60^\circ)\v{j}+\sin(60^\circ)\v{k} ; =\frac{1}{2}\v{j}+\frac{\sqrt3}{2}\v{k}
p យើងបាន៖ ¦ We get:
L \ov{M}=\ov{PQ}\times\ov{F}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\0&\frac{1}{2}&\frac{\sqrt3}{2}\\0&0&-50\end{vmatrix}=-25\v{i}
l ម៉ូម៉ង់នៃ $\ov{F}$ ចំពោះ $P$ គឺ $|\ov{M}|=25\ \text{Nm}$ (ញូតុន-ម៉ែត្រ)។ ¦ The moment of $\ov{F}$ about $P$ is $|\ov{M}|=25\ \text{Nm}$ (newton metres).
h1 5 ផលគុណចម្រុះនៃបីវ៉ិចទ័រក្នុងលំហ ¦ Mixed product of three vectors in space
h2 5.1. និយមន័យ ¦ Definition
box គេមានវ៉ិចទ័រ $\v{u}$ , $\v{v}$ និង $\v{w}$ នៅក្នុងលំហ។ ផលគុណចម្រុះនៃ $\v{u}$ , $\v{v}$ និង $\v{w}$ តាមលំដាប់ គឺជាចំនួនពិតដែលកំណត់ដោយ $\v{u}\cdot(\v{v}\times\v{w})$។ ¦ Let $\v{u}$ , $\v{v}$ and $\v{w}$ be vectors in space. The mixed product of $\v{u}$ , $\v{v}$ and $\v{w}$, in this order, is the real number given by $\v{u}\cdot(\v{v}\times\v{w})$.
h2 5.2. ទ្រឹស្តីបទ $1$ ¦ Theorem $1$
box បើគេមានវ៉ិចទ័រ $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ , $\v{v}=v_1\v{i}+v_2\v{j}+v_3\v{k}$ និង $\v{w}=w_1\v{i}+w_2\v{j}+w_3\v{k}$ ¦ If $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ , $\v{v}=v_1\v{i}+v_2\v{j}+v_3\v{k}$ and $\v{w}=w_1\v{i}+w_2\v{j}+w_3\v{k}$ || នោះ $\v{u}\cdot(\v{v}\times\v{w})=\begin{vmatrix}u_1&u_2&u_3\\v_1&v_2&v_3\\w_1&w_2&w_3\end{vmatrix}$។ ¦ then $\v{u}\cdot(\v{v}\times\v{w})=\begin{vmatrix}u_1&u_2&u_3\\v_1&v_2&v_3\\w_1&w_2&w_3\end{vmatrix}$.
p បើវ៉ិចទ័រ $\v{u}$ , $\v{v}$ និង $\v{w}$ មិននៅក្នុងប្លង់តែមួយ នោះផលគុណចម្រុះនៃវ៉ិចទ័រ $\v{u}$ , $\v{v}$ និង $\v{w}$ តាមលំដាប់ គឺជាមាឌរបស់ប្រលេពីប៉ែតដែលសង់លើ $\v{u}$ , $\v{v}$ និង $\v{w}$។ ដូចនេះ យើងបានទ្រឹស្តីបទដូចខាងក្រោម៖ ¦ If the vectors $\v{u}$ , $\v{v}$ and $\v{w}$ are not in one plane, the mixed product of the vectors $\v{u}$ , $\v{v}$ and $\v{w}$, in this order, is the volume of the parallelepiped built on $\v{u}$ , $\v{v}$ and $\v{w}$. So we have the following theorem:
h2 5.3. ទ្រឹស្តីបទ $2$ (បំណកស្រាយផលគុណចម្រុះនៃបីវ៉ិចទ័រ) ¦ Theorem $2$ (meaning of the mixed product of three vectors)
box មាឌ $V$ របស់ប្រលេពីប៉ែតដែលសង់លើវ៉ិចទ័រ $\v{u}$ , $\v{v}$ និង $\v{w}$ គឺ៖ $V=|\v{u}\cdot(\v{v}\times\v{w})|$ និងមាឌ $W$ របស់តេត្រាអែតគឺ៖ $W=\frac{|\v{u}\cdot(\v{v}\times\v{w})|}{6}$ បានន័យថា យកមាឌរបស់ប្រលេពីប៉ែតចែកនឹង $6$។ ¦ The volume $V$ of the parallelepiped built on the vectors $\v{u}$ , $\v{v}$ and $\v{w}$ is $V=|\v{u}\cdot(\v{v}\times\v{w})|$, and the volume $W$ of the tetrahedron is $W=\frac{|\v{u}\cdot(\v{v}\times\v{w})|}{6}$. It means: divide the volume of the parallelepiped by $6$.
// book: the projection of the vector v × w on the vector u
lab ans សម្រាយបញ្ជាក់ ¦ Proof || ដោយផ្ទៃក្រឡាបាត $=|\v{v}\times\v{w}|$ និងកម្ពស់របស់ប្រលេពីប៉ែតដែលបានមកពីចំណោលកែងរបស់វ៉ិចទ័រ $\v{u}$ មកលើវ៉ិចទ័រ $\v{v}\times\v{w}$ ដែលតាងដោយ $\v{u}'$ នោះមាឌរបស់ប្រលេពីប៉ែតគឺ $V=$ (កម្ពស់) $\times$ (ផ្ទៃក្រឡាបាត) ¦ The area of the base is $|\v{v}\times\v{w}|$, and the height of the parallelepiped comes from the orthogonal projection of the vector $\v{u}$ on the vector $\v{v}\times\v{w}$, written $\v{u}'$. So the volume of the parallelepiped is $V=$ (height) $\times$ (area of the base)
@f6
L V=|\v{u}'||\v{v}\times\v{w}| ; V=|\v{u}'\cdot(\v{v}\times\v{w})|
model - រកមាឌរបស់ប្រលេពីប៉ែតដែលមាន $\v{u}=3\v{i}-5\v{j}+\v{k}$ , $\v{v}=2\v{j}-2\v{k}$ និង $\v{w}=3\v{i}+\v{j}+\v{k}$ ជាជ្រុងជាប់។ ¦ Find the volume of the parallelepiped with $\v{u}=3\v{i}-5\v{j}+\v{k}$ , $\v{v}=2\v{j}-2\v{k}$ and $\v{w}=3\v{i}+\v{j}+\v{k}$ as adjacent edges.
ans តាមទ្រឹស្តីបទ យើងបានមាឌរបស់ប្រលេពីប៉ែត $V=|\v{u}\cdot(\v{v}\times\v{w})|$ ¦ By the theorem the volume of the parallelepiped is $V=|\v{u}\cdot(\v{v}\times\v{w})|$
// book: the second small determinant is |0 2; 3 1|
L V=\begin{vmatrix}3&-5&1\\0&2&-2\\3&1&1\end{vmatrix} ; \small=3\begin{vmatrix}2&-2\\1&1\end{vmatrix}-(-5)\begin{vmatrix}0&-2\\3&1\end{vmatrix}+(1)\begin{vmatrix}0&2\\3&1\end{vmatrix} ; =3(4)+5(6)+1(-6)=36
note បើ $\v{u}\cdot(\v{v}\times\v{w})=\begin{vmatrix}u_1&u_2&u_3\\v_1&v_2&v_3\\w_1&w_2&w_3\end{vmatrix}=0$ នោះគេថា $\v{u}$ , $\v{v}$ និង $\v{w}$ ជាវ៉ិចទ័រស្ថិតក្នុងប្លង់តែមួយ។ ¦ If $\v{u}\cdot(\v{v}\times\v{w})=\begin{vmatrix}u_1&u_2&u_3\\v_1&v_2&v_3\\w_1&w_2&w_3\end{vmatrix}=0$, we say that $\v{u}$ , $\v{v}$ and $\v{w}$ are vectors in one plane.
do - រកមាឌប្រលេពីប៉ែតដែលមានជ្រុងជាប់ $\v{u}$ , $\v{v}$ និង $\v{w}$ ដូចខាងក្រោម៖ ¦ Find the volume of the parallelepiped with the following adjacent edges $\v{u}$ , $\v{v}$ and $\v{w}$:
- $\v{u}=\v{i}+\v{j}$ , $\v{v}=\v{j}+\v{k}$ , $\v{w}=\v{i}+\v{k}$
- $\v{u}=(1,\ 3,\ 1)$ , $\v{v}=(0,\ 5,\ 5)$ , $\v{w}=(4,\ 0,\ 4)$
sum បើ $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ និង $\v{v}=v_1\v{i}+v_2\v{j}+v_3\v{k}$ ជាវ៉ិចទ័រក្នុងលំហ។ ផលគុណនៃវ៉ិចទ័រ $\v{u}$ និង $\v{v}$ គឺជាវ៉ិចទ័រកំណត់ដោយ $\v{u}\times\v{v}=(u_2v_3-u_3v_2)\v{i}-(u_1v_3-u_3v_1)\v{j}+(u_1v_2-u_2v_1)\v{k}$។ ¦ Let $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ and $\v{v}=v_1\v{i}+v_2\v{j}+v_3\v{k}$ be vectors in space. The product of the vectors $\v{u}$ and $\v{v}$ is the vector given by $\v{u}\times\v{v}=(u_2v_3-u_3v_2)\v{i}-(u_1v_3-u_3v_1)\v{j}+(u_1v_2-u_2v_1)\v{k}$. || បើ $\v{u}$ , $\v{v}$ និង $\v{w}$ ជាវ៉ិចទ័រនៅក្នុងលំហ និង $c$ ជាចំនួនពិត នោះគេបាន៖ ¦ If $\v{u}$ , $\v{v}$ and $\v{w}$ are vectors in space and $c$ is a real number, then: || **ក.** $\v{u}\times\v{v}=-(\v{v}\times\v{u})$ ¦ **a.** $\v{u}\times\v{v}=-(\v{v}\times\v{u})$ || **ខ.** $\v{u}\times(\v{v}+\v{w})=(\v{u}\times\v{v})+(\v{u}\times\v{w})$ ¦ **b.** $\v{u}\times(\v{v}+\v{w})=(\v{u}\times\v{v})+(\v{u}\times\v{w})$ || **គ.** $c(\v{u}\times\v{v})=(c\v{u})\times\v{v}=\v{u}\times(c\v{v})$ ¦ **c.** $c(\v{u}\times\v{v})=(c\v{u})\times\v{v}=\v{u}\times(c\v{v})$ || **ឃ.** $\v{u}\times\v{0}=\v{0}\times\v{u}=\v{0}$ ¦ **d.** $\v{u}\times\v{0}=\v{0}\times\v{u}=\v{0}$ || **ង.** $\v{u}\times\v{u}=\v{0}$ ¦ **e.** $\v{u}\times\v{u}=\v{0}$ || **ច.** $\v{u}\cdot(\v{v}\times\v{w})=(\v{u}\times\v{v})\cdot\v{w}$។ ¦ **f.** $\v{u}\cdot(\v{v}\times\v{w})=(\v{u}\times\v{v})\cdot\v{w}$. || បើ $\v{u}$ និង $\v{v}$ ខុសពីវ៉ិចទ័រសូន្យនៅក្នុងលំហ និងតាង $\theta$ ជាមុំរវាង $\v{u}$ និង $\v{v}$ នោះគេបាន៖ ¦ If $\v{u}$ and $\v{v}$ are different from the zero vector in space and $\theta$ is the angle between $\v{u}$ and $\v{v}$, then: || **ក.** $\v{u}\times\v{v}$ អរតូកូណាល់ទៅនឹង $\v{u}$ ផង និង $\v{v}$ ផង។ ¦ **a.** $\v{u}\times\v{v}$ is orthogonal to $\v{u}$ and also to $\v{v}$. || **ខ.** $|\v{u}\times\v{v}|=|\v{u}|\cdot|\v{v}|\sin\theta$ ¦ **b.** $|\v{u}\times\v{v}|=|\v{u}|\cdot|\v{v}|\sin\theta$ || **គ.** បើ $\v{u}\times\v{v}=\v{0}$ នោះ $\v{u}$ និង $\v{v}$ ជាវ៉ិចទ័រកូលីនេអ៊ែនឹងគ្នា។ ¦ **c.** If $\v{u}\times\v{v}=\v{0}$, then $\v{u}$ and $\v{v}$ are collinear vectors. || **ឃ.** $|\v{u}\times\v{v}|=$ ផ្ទៃក្រឡារបស់ប្រលេឡូក្រាមដែលសង់លើវ៉ិចទ័រ $\v{u}$ និង $\v{v}$។ ¦ **d.** $|\v{u}\times\v{v}|=$ the area of the parallelogram built on the vectors $\v{u}$ and $\v{v}$. || **ង.** $\frac{1}{2}|\v{u}\times\v{v}|=$ ផ្ទៃក្រឡារបស់ត្រីកោណដែលសង់លើវ៉ិចទ័រ $\v{u}$ និង $\v{v}$។ ¦ **e.** $\frac{1}{2}|\v{u}\times\v{v}|=$ the area of the triangle built on the vectors $\v{u}$ and $\v{v}$. || គេមានវ៉ិចទ័រ $\v{u}$ , $\v{v}$ និង $\v{w}$ នៅក្នុងលំហ។ ផលគុណចម្រុះនៃ $\v{u}$ , $\v{v}$ និង $\v{w}$ តាមលំដាប់គឺជាចំនួនពិតដែលកំណត់ដោយ $\v{u}\cdot(\v{v}\times\v{w})$។ ¦ Let $\v{u}$ , $\v{v}$ and $\v{w}$ be vectors in space. The mixed product of $\v{u}$ , $\v{v}$ and $\v{w}$, in this order, is the real number given by $\v{u}\cdot(\v{v}\times\v{w})$. || បើគេមានវ៉ិចទ័រ $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ , $\v{v}=v_1\v{i}+v_2\v{j}+v_3\v{k}$ និង $\v{w}=w_1\v{i}+w_2\v{j}+w_3\v{k}$ នោះ $\v{u}\cdot(\v{v}\times\v{w})=\begin{vmatrix}u_1&u_2&u_3\\v_1&v_2&v_3\\w_1&w_2&w_3\end{vmatrix}$។ ¦ If $\v{u}=u_1\v{i}+u_2\v{j}+u_3\v{k}$ , $\v{v}=v_1\v{i}+v_2\v{j}+v_3\v{k}$ and $\v{w}=w_1\v{i}+w_2\v{j}+w_3\v{k}$, then $\v{u}\cdot(\v{v}\times\v{w})=\begin{vmatrix}u_1&u_2&u_3\\v_1&v_2&v_3\\w_1&w_2&w_3\end{vmatrix}$. || មាឌ $V$ របស់ប្រលេពីប៉ែតដែលសង់លើវ៉ិចទ័រ $\v{u}$ , $\v{v}$ និង $\v{w}$ គឺ $V=|\v{u}\cdot(\v{v}\times\v{w})|$ និងមាឌ $W$ របស់តេត្រាអែតគឺ៖ $W=\frac{|\v{u}\cdot(\v{v}\times\v{w})|}{6}$ បានន័យថា យកមាឌរបស់ប្រលេពីប៉ែតចែកនឹង $6$។ ¦ The volume $V$ of the parallelepiped built on the vectors $\v{u}$ , $\v{v}$ and $\v{w}$ is $V=|\v{u}\cdot(\v{v}\times\v{w})|$, and the volume $W$ of the tetrahedron is $W=\frac{|\v{u}\cdot(\v{v}\times\v{w})|}{6}$. It means: divide the volume of the parallelepiped by $6$.
q
* រកផលគុណនៃវ៉ិចទ័រឯកតា រួចគូសរូបតាង ¦ Find the products of the unit vectors, then draw a figure for each
- $\v{j}\times\v{i}$
- $\v{i}\times\v{j}$
- $\v{j}\times\v{k}$
- $\v{k}\times\v{j}$
- $\v{i}\times\v{k}$
- $\v{k}\times\v{i}$
* រក $\v{u}\times\v{v}$ ហើយបង្ហាញថា $\v{u}\times\v{v}$ អរតូកូណាល់ទៅនឹង $\v{u}$ ផង និង $\v{v}$ ផង ក្នុងករណីនីមួយៗខាងក្រោមនេះ៖ ¦ Find $\v{u}\times\v{v}$ and show that $\v{u}\times\v{v}$ is orthogonal to both $\v{u}$ and $\v{v}$ in each of the following cases:
- $\v{u}=(2,\ -3,\ 1)$ , $\v{v}=(1,\ -2,\ 1)$
- $\v{u}=(-1,\ 1,\ 2)$ , $\v{v}=(0,\ 1,\ 0)$
- $\v{u}=(12,\ -3,\ 0)$ , $\v{v}=(-2,\ 5,\ 0)$
- $\v{u}=(-10,\ 0,\ 6)$ , $\v{v}=(7,\ 0,\ 0)$
- $\v{u}=\v{i}+\v{j}+\v{k}$ , $\v{v}=2\v{i}+\v{j}-\v{k}$
- $\v{u}=\v{j}+6\v{k}$ , $\v{v}=\v{i}-2\v{j}+\v{k}$
* រក $\v{u}\times\v{v}$ និងរកវ៉ិចទ័រឯកតាដែលអរតូកូណាល់ទៅនឹងវ៉ិចទ័រ $\v{u}$ ផង និង $\v{v}$ ផង ក្នុងករណីនីមួយៗខាងក្រោម៖ ¦ Find $\v{u}\times\v{v}$, and find a unit vector orthogonal to both $\v{u}$ and $\v{v}$ in each of the following cases:
- $\v{u}=(4,\ -3.5,\ 7)$ , $\v{v}=(-1,\ 8,\ 4)$
- $\v{u}=(-8,\ -6,\ 4)$ , $\v{v}=(10,\ -12,\ -2)$
- $\v{u}=-3\v{i}+2\v{j}-5\v{k}$ , $\v{v}=\frac{1}{2}\v{i}-\frac{3}{4}\v{j}+\frac{1}{10}\v{k}$
- $\v{u}=\frac{2}{3}\v{k}$ , $\v{v}=\frac{1}{2}\v{i}+6\v{j}$
* រកផ្ទៃក្រឡាប្រលេឡូក្រាមដែលមានវ៉ិចទ័រ $\v{u}$ និង $\v{v}$ ជាជ្រុងជាប់ ក្នុងករណីនីមួយៗខាងក្រោមនេះ៖ ¦ Find the area of the parallelogram with the vectors $\v{u}$ and $\v{v}$ as adjacent sides in each of the following cases:
- $\v{u}=\v{j}$ , $\v{v}=\v{j}+\v{k}$
- $\v{u}=\v{i}+\v{j}+\v{k}$ , $\v{v}=\v{j}+\v{k}$
- $\v{u}=(3,\ 2,\ -1)$ , $\v{v}=(1,\ 2,\ 3)$
- $\v{u}=(2,\ -1,\ 0)$ , $\v{v}=(-1,\ 2,\ 0)$
* ផ្ទៀងផ្ទាត់ថាចំណុចខាងក្រោម ជាកំពូលរបស់ប្រលេឡូក្រាម រួចរកផ្ទៃក្រឡា៖ ¦ Check that the following points are the vertices of a parallelogram, then find its area:
- $(1,\ 1,\ 1)$ , $(2,\ 3,\ 4)$ , $(6,\ 5,\ 2)$ , $(7,\ 7,\ 5)$
- $(2,\ -1,\ 1)$ , $(5,\ 1,\ 4)$ , $(0,\ 1,\ 1)$ , $(3,\ 3,\ 4)$
* រកផ្ទៃក្រឡាត្រីកោណ ដែលមានកំពូលដូចខាងក្រោម៖ ¦ Find the area of the triangle with the following vertices:
- $(0,\ 0,\ 0)$ , $(1,\ 2,\ 3)$ , $(-3,\ 0,\ 0)$
- $(2,\ -3,\ 4)$ , $(0,\ 1,\ 2)$ , $(-1,\ 2,\ 0)$
- $(1,\ 3,\ 5)$ , $(3,\ 3,\ 0)$ , $(-2,\ 0,\ 5)$
- $(1,\ 2,\ 0)$ , $(-2,\ 1,\ 0)$ , $(0,\ 0,\ 0)$
* រក $\v{u}\cdot(\v{v}\times\v{w})$ ក្នុងករណីនីមួយៗខាងក្រោមនេះ៖ ¦ Find $\v{u}\cdot(\v{v}\times\v{w})$ in each of the following cases:
- $\v{u}=\v{i}$ , $\v{v}=\v{j}$ , $\v{w}=\v{k}$
- $\v{u}=(1,\ 1,\ 1)$ , $\v{v}=(2,\ 1,\ 0)$ , $\v{w}=(0,\ 0,\ 1)$
- $\v{u}=(2,\ 0,\ 1)$ , $\v{v}=(0,\ 3,\ 0)$ , $\v{w}=(0,\ 0,\ 1)$
- $\v{u}=(2,\ 0,\ 0)$ , $\v{v}=(1,\ 1,\ 1)$ , $\v{w}=(0,\ 2,\ 2)$
* ដោយប្រើផលគុណចម្រុះនៃបីវ៉ិចទ័រក្នុងលំហ ចូរគណនាមាឌប្រលេពីប៉ែតដែលមានវ៉ិចទ័រ $\v{u}$ , $\v{v}$ និង $\v{w}$ ជាជ្រុងជាប់ដូចខាងក្រោម៖ ¦ Use the mixed product of three vectors in space to calculate the volume of the parallelepiped with the vectors $\v{u}$ , $\v{v}$ and $\v{w}$ as adjacent edges:
- $\v{u}=\v{i}+\v{j}$ , $\v{v}=\v{j}+\v{k}$ , $\v{w}=\v{i}+\v{k}$
- $\v{u}=(1,\ 3,\ 1)$ , $\v{v}=(0,\ 5,\ 5)$ , $\v{w}=(4,\ 0,\ 4)$
* រកមាឌប្រលេពីប៉ែតដែលមានកំពូលដូចខាងក្រោម៖ ¦ Find the volume of the parallelepiped with the following vertices:
- $(0,\ 0,\ 0)$ , $(3,\ 0,\ 0)$ , $(0,\ 5,\ 1)$ , $(3,\ 5,\ 1)$ , $(2,\ 0,\ 5)$ , $(5,\ 0,\ 5)$ , $(2,\ 5,\ 6)$ , $(5,\ 5,\ 6)$
// book: 1, 1, 0 without brackets
- $(0,\ 0,\ 0)$ , $(1,\ 1,\ 0)$ , $(1,\ 0,\ 2)$ , $(0,\ 1,\ 1)$ , $(2,\ 1,\ 2)$ , $(1,\ 1,\ 3)$ , $(1,\ 2,\ 1)$ , $(2,\ 2,\ 3)$
`({f1,f2,f3,f4,f5,f6}));
}

;
/* ---------- Answers to grade 12, chapter 7 lesson 1, book 12a pages 174-185 ---------- */
{
// axes with i, j, k; the product (letter n, direction s) is the thick arrow
const E={i:[-34,38],j:[56,0],k:[0,-52]},ax=(a,b,n,s)=>DW(`${a} times ${b} is ${s<0?'minus ':''}${n}`,150,s<0&&n=='k'?168:s<0&&n=='i'?140:135,g=>{const x=68,y=s<0&&n=='i'?78:70;for(const q of'ijk'){const[u,v]=E[q];g.a(x,y,x+u,y+v,1.7)}g.v(x-44,y+42,'~i').v(x+66,y+5,'~j').v(x+12,y-46,'~k');const[u,v]=E[n];if(s<0)g.a(x,y,x-u,y-v,3.6).v(x-u+(n=='j'?-2:14),y-v+(n=='j'?-10:4),'−~'+n,15,n=='j'?'middle':'start');else g.a(x,y,x+u,y+v,3.6)}),
z=['j i k -1','i j k 1','j k i 1','k j i -1','i k j -1','k i j 1'].map(t=>{const[a,b,n,s]=t.split(' ');return ax(a,b,n,+s)}),[z1,z2,z3,z4,z5,z6]=z;
answers('g12-cross-product',MA`
do
*
L \v{u}\times\v{v}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\\sqrt2&\sqrt3&2\\-1&1&0\end{vmatrix} ; \small=(0-2)\v{i}-(0+2)\v{j}+(\sqrt2+\sqrt3)\v{k} ; =-2\v{i}-2\v{j}+(\sqrt2+\sqrt3)\v{k}
L |\v{u}\times\v{v}|=\sqrt{4+4+(\sqrt2+\sqrt3)^2} ; =\sqrt{13+2\sqrt6}
l ដោយ $\v{v}\times\v{u}=-(\v{u}\times\v{v})$ គេបាន ¦ Since $\v{v}\times\v{u}=-(\v{u}\times\v{v})$ we get
L \v{v}\times\v{u}=2\v{i}+2\v{j}-(\sqrt2+\sqrt3)\v{k} ; |\v{v}\times\v{u}|=\sqrt{13+2\sqrt6}
l ដូចនេះ $|\v{u}\times\v{v}|=|\v{v}\times\v{u}|$។ ¦ So $|\v{u}\times\v{v}|=|\v{v}\times\v{u}|$.
*
k1 $\ov{AB}=(1,\ -1,\ 2)$ , $\ov{AC}=(-2,\ 1,\ -1)$
L \ov{AB}\times\ov{AC}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\1&-1&2\\-2&1&-1\end{vmatrix} ; \small=(1-2)\v{i}-(-1+4)\v{j}+(1-2)\v{k} ; =-\v{i}-3\v{j}-\v{k} ; S=\frac{1}{2}|\ov{AB}\times\ov{AC}| ; =\frac{1}{2}\sqrt{1+9+1}=\frac{\sqrt{11}}{2}\approx1.66
l ដូចនេះ ផ្ទៃក្រឡាត្រីកោណ $ABC$ គឺ $\frac{\sqrt{11}}{2}$ ឯកតាផ្ទៃក្រឡា។ ¦ So the area of the triangle $ABC$ is $\frac{\sqrt{11}}{2}$ square units.
k2 $\ov{AB}=(-3,\ 4,\ 1)$ , $\ov{DC}=(-3,\ 4,\ 1)$
l $\ov{AB}=\ov{DC}$ នោះ $ABCD$ ជាប្រលេឡូក្រាម។ ¦ $\ov{AB}=\ov{DC}$, so $ABCD$ is a parallelogram.
L \ov{AD}=(0,\ -2,\ 6) ; \ov{AB}\times\ov{AD}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\-3&4&1\\0&-2&6\end{vmatrix} ; \small=(24+2)\v{i}-(-18-0)\v{j}+(6-0)\v{k} ; =26\v{i}+18\v{j}+6\v{k} ; S=\sqrt{26^2+18^2+6^2} ; =\sqrt{1036}=2\sqrt{259}\approx32.19
l ដូចនេះ ផ្ទៃក្រឡាគឺ ប្រហែល $32.19$ ឯកតាផ្ទៃក្រឡា។ ¦ So the area is about $32.19$ square units.
*
k1 
L \v{u}\cdot(\v{v}\times\v{w})=\begin{vmatrix}1&1&0\\0&1&1\\1&0&1\end{vmatrix} ; =1(1-0)-1(0-1)+0=2
l ដូចនេះ $V=2$ ឯកតាមាឌ។ ¦ So $V=2$ cubic units.
k2 
L \v{u}\cdot(\v{v}\times\v{w})=\begin{vmatrix}1&3&1\\0&5&5\\4&0&4\end{vmatrix} ; \small=1(20-0)-3(0-20)+1(0-20) ; =20+60-20=60
l ដូចនេះ $V=60$ ឯកតាមាឌ។ ¦ So $V=60$ cubic units.
q
*
- $\v{j}\times\v{i}=-\v{k}$
- $\v{i}\times\v{j}=\v{k}$
- $\v{j}\times\v{k}=\v{i}$
- $\v{k}\times\v{j}=-\v{i}$
- $\v{i}\times\v{k}=-\v{j}$
- $\v{k}\times\v{i}=\v{j}$
p ក្នុងរូប ព្រួញក្រាស់ជាផលគុណ ហើយវាកែងនឹងវ៉ិចទ័រទាំងពីរ។ ¦ In the figures the thick arrow is the product; it is perpendicular to both vectors.
figs @z1 @z2 @z3 @z4 @z5 @z6
*
p តាង $\v{w}=\v{u}\times\v{v}$។ បើ $\v{w}\cdot\v{u}=0$ និង $\v{w}\cdot\v{v}=0$ នោះ $\v{w}$ អរតូកូណាល់នឹងវ៉ិចទ័រទាំងពីរ។ ¦ Let $\v{w}=\v{u}\times\v{v}$. If $\v{w}\cdot\v{u}=0$ and $\v{w}\cdot\v{v}=0$, then $\v{w}$ is orthogonal to both vectors.
k1 
L \small\v{w}=(-3+2)\v{i}-(2-1)\v{j}+(-4+3)\v{k} ; =(-1,\ -1,\ -1) ; \v{w}\cdot\v{u}=-2+3-1=0 ; \v{w}\cdot\v{v}=-1+2-1=0
k2 
L \small\v{w}=(0-2)\v{i}-(0-0)\v{j}+(-1-0)\v{k} ; =(-2,\ 0,\ -1) ; \v{w}\cdot\v{u}=2+0-2=0 ; \v{w}\cdot\v{v}=0+0+0=0
k3 
L \small\v{w}=(0-0)\v{i}-(0-0)\v{j}+(60-6)\v{k} ; =(0,\ 0,\ 54) ; \v{w}\cdot\v{u}=0+0+0=0 ; \v{w}\cdot\v{v}=0+0+0=0
k4 
L \small\v{w}=(0-0)\v{i}-(0-42)\v{j}+(0-0)\v{k} ; =(0,\ 42,\ 0) ; \v{w}\cdot\v{u}=0+0+0=0 ; \v{w}\cdot\v{v}=0+0+0=0
k5 
L \small\v{w}=(-1-1)\v{i}-(-1-2)\v{j}+(1-2)\v{k} ; =-2\v{i}+3\v{j}-\v{k} ; \v{w}\cdot\v{u}=-2+3-1=0 ; \v{w}\cdot\v{v}=-4+3+1=0
k6 
L \small\v{w}=(1+12)\v{i}-(0-6)\v{j}+(0-1)\v{k} ; =13\v{i}+6\v{j}-\v{k} ; \v{w}\cdot\v{u}=0+6-6=0 ; \v{w}\cdot\v{v}=13-12-1=0
l ដូចនេះ ក្នុងករណីនីមួយៗ $\v{u}\times\v{v}$ អរតូកូណាល់ទៅនឹង $\v{u}$ ផង និង $\v{v}$ ផង។ ¦ So in each case $\v{u}\times\v{v}$ is orthogonal to both $\v{u}$ and $\v{v}$.
*
p តាង $\v{w}=\v{u}\times\v{v}$។ វ៉ិចទ័រឯកតាគឺ $\v{n}=\frac{\v{w}}{|\v{w}|}$ ($-\v{n}$ ក៏ជាចម្លើយដែរ)។ ¦ Let $\v{w}=\v{u}\times\v{v}$. A unit vector is $\v{n}=\frac{\v{w}}{|\v{w}|}$ ($-\v{n}$ is also an answer).
k1 
L \v{w}=(-14-56)\v{i}-(16+7)\v{j} ; \quad+(32-3.5)\v{k} ; =(-70,\ -23,\ 28.5) ; |\v{w}|=\sqrt{4900+529+812.25} ; =\sqrt{6241.25}=\frac{\sqrt{24965}}{2} ; \small\v{n}=\left(-\frac{140}{\sqrt{24965}},\ -\frac{46}{\sqrt{24965}},\ \frac{57}{\sqrt{24965}}\right)
k2 
L \v{w}=(12+48)\v{i}-(16-40)\v{j} ; \quad+(96+60)\v{k} ; =(60,\ 24,\ 156)=12(5,\ 2,\ 13) ; |\v{w}|=12\sqrt{25+4+169} ; =12\sqrt{198}=36\sqrt{22} ; \v{n}=\left(\frac{5}{3\sqrt{22}},\ \frac{2}{3\sqrt{22}},\ \frac{13}{3\sqrt{22}}\right)
k3 
L \v{w}=\left(\frac{1}{5}-\frac{15}{4}\right)\v{i}-\left(-\frac{3}{10}+\frac{5}{2}\right)\v{j} ; \quad+\left(\frac{9}{4}-1\right)\v{k} ; =-\frac{71}{20}\v{i}-\frac{11}{5}\v{j}+\frac{5}{4}\v{k} ; =\frac{1}{20}(-71,\ -44,\ 25) ; |\v{w}|=\frac{1}{20}\sqrt{5041+1936+625} ; =\frac{\sqrt{7602}}{20} ; \small\v{n}=\left(-\frac{71}{\sqrt{7602}},\ -\frac{44}{\sqrt{7602}},\ \frac{25}{\sqrt{7602}}\right)
k4 
L \v{w}=(0-4)\v{i}-\left(0-\frac{1}{3}\right)\v{j}+0\v{k} ; =-4\v{i}+\frac{1}{3}\v{j}=\frac{1}{3}(-12,\ 1,\ 0) ; |\v{w}|=\frac{1}{3}\sqrt{144+1}=\frac{\sqrt{145}}{3} ; \v{n}=\left(-\frac{12}{\sqrt{145}},\ \frac{1}{\sqrt{145}},\ 0\right)
*
p ផ្ទៃក្រឡា $S=|\v{u}\times\v{v}|$ (ឯកតាផ្ទៃក្រឡា) ¦ Area $S=|\v{u}\times\v{v}|$ (square units)
k1 
L \v{u}\times\v{v}=\v{j}\times\v{j}+\v{j}\times\v{k}=\v{i} ; S=1
k2 
L \small\v{u}\times\v{v}=(1-1)\v{i}-(1-0)\v{j}+(1-0)\v{k} ; =-\v{j}+\v{k} ; S=\sqrt{1+1}=\sqrt2
k3 
L \small\v{u}\times\v{v}=(6+2)\v{i}-(9+1)\v{j}+(6-2)\v{k} ; =8\v{i}-10\v{j}+4\v{k} ; S=\sqrt{64+100+16} ; =\sqrt{180}=6\sqrt5
k4 
L \v{u}\times\v{v}=0\v{i}-0\v{j}+(4-1)\v{k}=3\v{k} ; S=3
*
p តាង $A$ , $B$ , $C$ , $D$ ជាចំណុចទាំងបួនតាមលំដាប់។ បើ $\ov{AB}=\ov{CD}$ នោះ $ABDC$ ជាប្រលេឡូក្រាម ហើយ $S=|\ov{AB}\times\ov{AC}|$។ ¦ Call the four points $A$ , $B$ , $C$ , $D$ in this order. If $\ov{AB}=\ov{CD}$, then $ABDC$ is a parallelogram and $S=|\ov{AB}\times\ov{AC}|$.
k1 
L \ov{AB}=(1,\ 2,\ 3) ; \ov{CD}=(1,\ 2,\ 3)
l $\ov{AB}=\ov{CD}$ នោះ $ABDC$ ជាប្រលេឡូក្រាម។ ¦ $\ov{AB}=\ov{CD}$, so $ABDC$ is a parallelogram.
L \ov{AC}=(5,\ 4,\ 1) ; \ov{AB}\times\ov{AC} ; \small=(2-12)\v{i}-(1-15)\v{j}+(4-10)\v{k} ; =-10\v{i}+14\v{j}-6\v{k} ; S=\sqrt{100+196+36} ; =\sqrt{332}=2\sqrt{83}\approx18.22
k2 
L \ov{AB}=(3,\ 2,\ 3) ; \ov{CD}=(3,\ 2,\ 3)
l $\ov{AB}=\ov{CD}$ នោះ $ABDC$ ជាប្រលេឡូក្រាម។ ¦ $\ov{AB}=\ov{CD}$, so $ABDC$ is a parallelogram.
L \ov{AC}=(-2,\ 2,\ 0) ; \ov{AB}\times\ov{AC} ; \small=(0-6)\v{i}-(0+6)\v{j}+(6+4)\v{k} ; =-6\v{i}-6\v{j}+10\v{k} ; S=\sqrt{36+36+100} ; =\sqrt{172}=2\sqrt{43}\approx13.11
*
p តាង $A$ , $B$ , $C$ ជាកំពូលតាមលំដាប់៖ $S=\frac{1}{2}|\ov{AB}\times\ov{AC}|$ ¦ Call the vertices $A$ , $B$ , $C$ in this order: $S=\frac{1}{2}|\ov{AB}\times\ov{AC}|$
k1 
L \ov{AB}=(1,\ 2,\ 3) ; \ov{AC}=(-3,\ 0,\ 0) ; \ov{AB}\times\ov{AC}=(0,\ -9,\ 6) ; S=\frac{1}{2}\sqrt{81+36} ; =\frac{\sqrt{117}}{2}=\frac{3\sqrt{13}}{2}
k2 
L \ov{AB}=(-2,\ 4,\ -2) ; \ov{AC}=(-3,\ 5,\ -4) ; \ov{AB}\times\ov{AC}=(-6,\ -2,\ 2) ; S=\frac{1}{2}\sqrt{36+4+4} ; =\frac{\sqrt{44}}{2}=\sqrt{11}
k3 
L \ov{AB}=(2,\ 0,\ -5) ; \ov{AC}=(-3,\ -3,\ 0) ; \ov{AB}\times\ov{AC}=(-15,\ 15,\ -6) ; S=\frac{1}{2}\sqrt{225+225+36} ; =\frac{\sqrt{486}}{2}=\frac{9\sqrt6}{2}
k4 យក $\ov{CA}$ និង $\ov{CB}$ ព្រោះ $C$ ជាគល់តម្រុយ ¦ Use $\ov{CA}$ and $\ov{CB}$, because $C$ is the origin
L \ov{CA}=(1,\ 2,\ 0) ; \ov{CB}=(-2,\ 1,\ 0) ; \ov{CA}\times\ov{CB}=(0,\ 0,\ 5) ; S=\frac{1}{2}\times5=\frac{5}{2}
*
k1 
L \v{j}\times\v{k}=\v{i} ; \v{u}\cdot(\v{v}\times\v{w})=\v{i}\cdot\v{i}=1
k2 
L \v{u}\cdot(\v{v}\times\v{w})=\begin{vmatrix}1&1&1\\2&1&0\\0&0&1\end{vmatrix} ; \small=1(1-0)-1(2-0)+1(0-0)=-1
k3 
L \v{u}\cdot(\v{v}\times\v{w})=\begin{vmatrix}2&0&1\\0&3&0\\0&0&1\end{vmatrix} ; =2(3-0)-0+1(0-0)=6
k4 
L \v{u}\cdot(\v{v}\times\v{w})=\begin{vmatrix}2&0&0\\1&1&1\\0&2&2\end{vmatrix} ; =2(2-2)-0+0=0
l ($\v{u}$ , $\v{v}$ , $\v{w}$ ស្ថិតក្នុងប្លង់តែមួយ) ¦ ($\v{u}$ , $\v{v}$ , $\v{w}$ are in one plane)
*
k1 
L V=\left|\begin{vmatrix}1&1&0\\0&1&1\\1&0&1\end{vmatrix}\right| ; =|1(1-0)-1(0-1)+0| ; =|1+1|=2
l ដូចនេះ $V=2$ ឯកតាមាឌ។ ¦ So $V=2$ cubic units.
k2 
L V=\left|\begin{vmatrix}1&3&1\\0&5&5\\4&0&4\end{vmatrix}\right| ; \small=|1(20-0)-3(0-20)+1(0-20)| ; =|20+60-20|=60
l ដូចនេះ $V=60$ ឯកតាមាឌ។ ¦ So $V=60$ cubic units.
*
p ចំណុច $(0,\ 0,\ 0)$ ជាកំពូលមួយ។ យើងរកបីវ៉ិចទ័រចេញពីវា ដែលផលបូករបស់ពួកវាឱ្យកំពូលផ្សេងទៀត។ ¦ The point $(0,\ 0,\ 0)$ is one vertex. We look for three vectors from it whose sums give the other vertices.
k1 
L \v{u}=(3,\ 0,\ 0) ; \v{v}=(0,\ 5,\ 1) ; \v{w}=(2,\ 0,\ 5)
L \v{u}+\v{v}=(3,\ 5,\ 1) ; \v{u}+\v{w}=(5,\ 0,\ 5) ; \v{v}+\v{w}=(2,\ 5,\ 6) ; \v{u}+\v{v}+\v{w}=(5,\ 5,\ 6)
L V=\left|\begin{vmatrix}3&0&0\\0&5&1\\2&0&5\end{vmatrix}\right| ; =|3(25-0)|=75
l ដូចនេះ $V=75$ ឯកតាមាឌ។ ¦ So $V=75$ cubic units.
k2 
L \v{u}=(1,\ 1,\ 0) ; \v{v}=(1,\ 0,\ 2) ; \v{w}=(0,\ 1,\ 1)
L \v{u}+\v{v}=(2,\ 1,\ 2) ; \v{u}+\v{w}=(1,\ 2,\ 1) ; \v{v}+\v{w}=(1,\ 1,\ 3) ; \v{u}+\v{v}+\v{w}=(2,\ 2,\ 3)
L V=\left|\begin{vmatrix}1&1&0\\1&0&2\\0&1&1\end{vmatrix}\right| ; =|1(0-2)-1(1-0)+0| ; =|-3|=3
l ដូចនេះ $V=3$ ឯកតាមាឌ។ ¦ So $V=3$ cubic units.
`({z1,z2,z3,z4,z5,z6}));
}

;
/* ---------- Grade 12, chapter 7 lesson 2 and the exercises of chapter 7, book 12a pages 186-200 ---------- */
{
const D=DW,
f1=D('Line L through P with the direction of the vector v, and a point Q of L',320,262,g=>g.a(112,177,112,20,1.8).a(112,177,256,177,1.8).a(112,177,48,251,1.8).l(34,130,256,35,2.2).a(60,119,185,65.5,2.2).dot(60,119).dot(185,65.5).a(112,177,215,136,2.2).t(100,26,'z').t(254,194,'y').t(42,250,'x').t(101,174,'O').v(256,28,'L').v(105,94,'P(x_0, y_0, z_0)',15,'end').v(176,48,'Q(x, y, z)').v(222,138,'~v=(a, b, c)',15,'start').v(112,214,'~P~Q=t~v',15,'start')),
f2=D('Planes alpha 1 and alpha 2 with their normal vectors; the angle between the normals equals the angle between the planes',262,190,g=>g.p('M14 180L37 103H218L194 180Z',2).l(14,180,67,127,1.7,1).l(67,127,244,127,1.7,1).l(194,180,244,127,2).a(126,145,67,28,2.2).a(126,145,126,22,2.2).l(126,145,126,172,1.6,1).p('M126 138H134V145H126',1.4).p('M126 92A53 53 0 0 0 102 98',1.6).l(102,98,109,92,1.5).l(102,98,111,100,1.5).p('M222 151A34 34 0 0 0 210 138',1.6).l(210,138,213,146,1.5).l(210,138,219,139,1.5).v(48,28,'~n_1').v(144,28,'~n_2').t(112,82,'θ').t(210,158,'θ').v(50,118,'α_1').v(76,143,'α_2')),
// book: the point R is labelled R(x2, y2, z2)
f3=D('Box with the diagonal d from P to Q; R is below Q',360,226,g=>g.p('M100 110L150 88H245L195 110Z',0,.22).p('M100 172L150 150H245L195 172Z',0,.22).a(56,150,56,14,1.8).a(56,150,324,150,1.8).a(56,150,18,216,1.8).p('M100 110H195V172H100Z',2).p('M100 110L150 88H245L195 110',2).l(245,88,245,150,2).l(245,150,195,172,2).l(150,88,150,150,1.6,1).l(150,150,100,172,1.6,1).l(150,150,195,172,1.6,1).a(150,150,195,110,2.2).dot(150,150).l(104,192,147,153,1).l(248,107,199,110,1).v(172,122,'d').v(250,112,'Q(x_2, y_2, z_2)',14,'start').v(202,192,'R(x_2, y_2, z_1)',14,'start').v(96,206,'P(x_1, y_1, z_1)',14).t(44,22,'z').t(320,168,'y').t(12,212,'x').t(46,146,'O')),
f4=D('Sphere with the centre C and the radius r = CP',282,238,g=>g.a(72,160,72,12,1.8).a(72,160,224,160,1.8).a(72,160,16,232,1.8).c(148,88,56,0,1.8).dot(148,88).a(148,88,187.6,48.4,2.2).v(166,58,'r').v(148,110,'C(x_0, y_0, z_0)',14).v(196,44,'P(x, y, z)',14,'start').t(60,20,'z').t(220,178,'y').t(32,232,'x').t(61,158,'O')),
f5=D('The distance D from Q to the plane alpha is the length of the projection of PQ on the normal vector n',300,262,g=>g.p('M20 218L98 142H282L226 218Z',0,.14).a(110,182,110,16,2.2).a(110,182,212,80,2.2).l(110,108,212,80,1.5,1).l(212,80,212,154,1.5,1).l(110,182,212,154,1.5,1).p('M202 156.7V147L212 144.3',1.4).l(110,182,110,112,2.6).a(110,140,110,108,2.6).p('M238 80Q245 81 244 89V108Q244 116 250 117Q244 118 244 126V145Q245 153 238 154',1.4).v(97,24,'~n').v(94,114,'Q\'').t(110,200,'P').t(218,74,'Q').t(262,122,'D').t(40,212,'α').v(74,250,'|~P~Q\'| = D',15,'start')),
f6=D('Two parallel planes; the distance D from the point (2, 0, 0) of the first plane to the second',270,226,g=>g.v(135,24,'α_1: 3x−y+2z−6=0').t(135,54,'(2, 0, 0)',14).dot(135,66).dot(135,176).l(135,66,135,176,1.8,1).p('M150 66Q157 67 156 75V112Q156 120 162 121Q156 122 156 130V167Q157 175 150 176',1.4).t(174,126,'D').v(135,206,'α_2: 6x−2y+4z+4=0')),
f7=D('The distance D from Q to the line L, with the angle θ between u and PQ',310,160,g=>g.l(26,124,228,124,2).a(26,124,133,17,2.2).a(26,124,92,124,2.4).l(133,17,133,124,1.5,1).p('M122 124V113H133',1.4).p('M66 124A40 40 0 0 0 54.3 95.7',1.6).t(72,104,'θ').p('M138 17Q145 18 144 26V62Q144 70 150 71Q144 72 144 80V115Q145 123 138 124',1.4).v(156,76,'D=|~P~Q|sinθ',15,'start').t(118,13,'Q').t(16,136,'P').v(86,146,'~u').t(214,114,'L'));

chapter('g12-planes-intersection','7.2',_`អនុវត្តន៍នៃផលគុណវ៉ិចទ័រ ¦ Applications of the product of vectors`,['g12-point-line-space'],MD`
goal កំណត់សមីការបន្ទាត់ និងសមីការប្លង់ក្នុងលំហ ¦ Find the equations of a line and of a plane in space || កំណត់សមីការស្វ៊ែក្នុងលំហ ¦ Find the equation of a sphere in space || កំណត់ចម្ងាយពីចំណុចមួយទៅបន្ទាត់មួយ ¦ Find the distance from a point to a line || កំណត់ចម្ងាយពីចំណុចមួយទៅប្លង់មួយ។ ¦ Find the distance from a point to a plane.
h1 1 បន្ទាត់និងប្លង់ក្នុងលំហ ¦ Lines and planes in space
h2 1.1. បន្ទាត់ក្នុងលំហ ¦ Lines in space
p នៅក្នុងប្លង់គេប្រើមេគុណប្រាប់ទិសសម្រាប់កំណត់សមីការបន្ទាត់ ចំណែកនៅក្នុងលំហគេប្រើវ៉ិចទ័រប្រាប់ទិសសម្រាប់កំណត់សមីការបន្ទាត់។ ¦ In a plane we use the slope to find the equation of a line; in space we use a direction vector to find the equation of a line.
@f1
p គេឱ្យបន្ទាត់ $L$ កាត់តាមចំណុច $P(x_0,\ y_0,\ z_0)$ ដែលស្របទៅនឹងវ៉ិចទ័រ $\v{v}=(a,\ b,\ c)$ (ដូចក្នុងរូប)។ ¦ The line $L$ passes through the point $P(x_0,\ y_0,\ z_0)$ and is parallel to the vector $\v{v}=(a,\ b,\ c)$ (see the figure).
p វ៉ិចទ័រ $\v{v}=(a,\ b,\ c)$ ជាវ៉ិចទ័រប្រាប់ទិសនៃបន្ទាត់ $L$។ ¦ The vector $\v{v}=(a,\ b,\ c)$ is a direction vector of the line $L$.
p គេដៅចំណុច $Q(x,\ y,\ z)$ នៅលើ $L$ ហើយគេបានវ៉ិចទ័រ $\ov{PQ}$ ស្របនឹង $\v{v}$។ ¦ Mark a point $Q(x,\ y,\ z)$ on $L$; the vector $\ov{PQ}$ is parallel to $\v{v}$.
p ដោយ $\ov{PQ}$ ស្របនឹង $\v{v}$ នោះមានចំនួនពិត $t$ ដែល $\ov{PQ}=t\v{v}$។ ¦ Since $\ov{PQ}$ is parallel to $\v{v}$, there is a real number $t$ with $\ov{PQ}=t\v{v}$.
p នាំឱ្យគេបាន $x=x_0+at$ , $y=y_0+bt$ , $z=z_0+ct$ ឬ ¦ So we get $x=x_0+at$ , $y=y_0+bt$ , $z=z_0+ct$ or
L \begin{cases}x=x_0+at\\y=y_0+bt\\z=z_0+ct\end{cases}\quad(t\in\mathbb{R})
p បើ $a$ , $b$ និង $c$ ខុសពីសូន្យ ហើយយើងបំបាត់ $t$ ពីសមីការ គេបានសមីការឆ្លុះនៃបន្ទាត់ $L$ គឺ៖ ¦ If $a$ , $b$ and $c$ are not zero and we eliminate $t$ from the equations, we get the symmetric equations of the line $L$:
L \frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}
p តាមនេះ គេបានសមីការប៉ារ៉ាម៉ែត្រនៃបន្ទាត់ក្នុងលំហដូចខាងក្រោម៖ ¦ This gives the parametric equations of a line in space:
boxt ទ្រឹស្តីបទ ¦ Theorem || បើបន្ទាត់ $L$ មួយមានវ៉ិចទ័រប្រាប់ទិស $\v{v}=(a,\ b,\ c)$ ហើយកាត់តាមចំណុច $P(x_0,\ y_0,\ z_0)$ នោះ**សមីការប៉ារ៉ាម៉ែត្រនៃបន្ទាត់** $L$ គឺ $x=x_0+at$ , $y=y_0+bt$ , $z=z_0+ct$ ឬ $\begin{cases}x=x_0+at\\y=y_0+bt\\z=z_0+ct\end{cases}\ t\in\mathbb{R}$ ¦ If a line $L$ has the direction vector $\v{v}=(a,\ b,\ c)$ and passes through the point $P(x_0,\ y_0,\ z_0)$, then the **parametric equations of the line** $L$ are $x=x_0+at$ , $y=y_0+bt$ , $z=z_0+ct$ or $\begin{cases}x=x_0+at\\y=y_0+bt\\z=z_0+ct\end{cases}\ t\in\mathbb{R}$ || បើ $a$ , $b$ និង $c$ ខុសពីសូន្យ នោះ**សមីការឆ្លុះ**នៃបន្ទាត់ $L$ គឺ៖ $\frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}$។ ¦ If $a$ , $b$ and $c$ are not zero, the **symmetric equations** of the line $L$ are: $\frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}$.
model 1 រកសមីការប៉ារ៉ាម៉ែត្រ និងសមីការឆ្លុះនៃបន្ទាត់ $L$ ដែលកាត់តាមចំណុច $(1,\ -2,\ 4)$ ហើយមានវ៉ិចទ័រប្រាប់ទិស $\v{v}=(2,\ 4,\ -4)$។ ¦ Find the parametric equations and the symmetric equations of the line $L$ that passes through the point $(1,\ -2,\ 4)$ and has the direction vector $\v{v}=(2,\ 4,\ -4)$.
ans ដើម្បីរកសមីការប៉ារ៉ាម៉ែត្រនៃបន្ទាត់ $L$ យើងប្រើកូអរដោនេ $x_0=1$ , $y_0=-2$ និង $z_0=4$ និង $a=2$ , $b=4$ និង $c=-4$ នោះយើងបានសមីការប៉ារ៉ាម៉ែត្រ៖ ¦ To find the parametric equations of the line $L$ we use the coordinates $x_0=1$ , $y_0=-2$ and $z_0=4$, and $a=2$ , $b=4$ and $c=-4$. The parametric equations are:
l $x=1+2t$ , $y=-2+4t$ , $z=4-4t\quad(1)$ ; $t\in\mathbb{R}$
p ដោយបំបាត់ $t$ ពី $(1)$ គេបានសមីការឆ្លុះ៖ ¦ Eliminate $t$ from $(1)$ to get the symmetric equations:
L \frac{x-1}{2}=\frac{y+2}{4}=\frac{z-4}{-4}
model 2 រកសមីការប៉ារ៉ាម៉ែត្រនៃបន្ទាត់ដែលកាត់តាមចំណុច $A(-2,\ 1,\ 0)$ និង $B(1,\ 3,\ 5)$។ ¦ Find the parametric equations of the line through the points $A(-2,\ 1,\ 0)$ and $B(1,\ 3,\ 5)$.
ans ដោយបន្ទាត់កាត់តាម $A(-2,\ 1,\ 0)$ និង $B(1,\ 3,\ 5)$ នោះវ៉ិចទ័រប្រាប់ទិសនៃបន្ទាត់ដែលកាត់តាម $A$ និង $B$ គឺ ¦ The line passes through $A(-2,\ 1,\ 0)$ and $B(1,\ 3,\ 5)$, so a direction vector of the line through $A$ and $B$ is
L \v{v}=\ov{AB}=(1-(-2),\ 3-1,\ 5-0) ; =(3,\ 2,\ 5)
l ហើយសមីការប៉ារ៉ាម៉ែត្រគឺ $x=-2+3t$ , $y=1+2t$ , $z=5t$ ; $t\in\mathbb{R}$។ ¦ and the parametric equations are $x=-2+3t$ , $y=1+2t$ , $z=5t$ ; $t\in\mathbb{R}$.
do - រកសមីការប៉ារ៉ាម៉ែត្រនៃបន្ទាត់ដែលកាត់តាមចំណុចមួយ ហើយស្របនឹងវ៉ិចទ័រមួយ ឬបន្ទាត់មួយដូចខាងក្រោម៖ ¦ Find the parametric equations of the line that passes through the point and is parallel to the vector or the line given:
- $A(0,\ 0,\ 0)$ និង $\v{u}=(1,\ 2,\ 3)$ ¦ $A(0,\ 0,\ 0)$ and $\v{u}=(1,\ 2,\ 3)$
- $B(-2,\ 0,\ 3)$ និង $\v{u}=2\v{i}+4\v{j}-2\v{k}$ ¦ $B(-2,\ 0,\ 3)$ and $\v{u}=2\v{i}+4\v{j}-2\v{k}$
- $C(1,\ 0,\ 1)$ និងបន្ទាត់ដែលមានសមីការ $x=3t+3$ , $y=-2t+5$ , $z=t-7$ ; $t\in\mathbb{R}$។ ¦ $C(1,\ 0,\ 1)$ and the line with the equations $x=3t+3$ , $y=-2t+5$ , $z=t-7$ ; $t\in\mathbb{R}$.
h2 1.2. ប្លង់ក្នុងលំហ ¦ Planes in space
p គេឱ្យប្លង់ $\alpha$ មួយ និងចំណុច $P(x_0,\ y_0,\ z_0)$ ឋិតនៅក្នុងប្លង់នេះ ហើយប្លង់ $\alpha$ កែងនឹងវ៉ិចទ័រ $\v{n}=(a,\ b,\ c)$ ដែលខុសពីវ៉ិចទ័រសូន្យ។ វ៉ិចទ័រ $\v{n}$ នេះ ហៅថាវ៉ិចទ័រណរម៉ាល់នៃប្លង់ $\alpha$។ ¦ Let $\alpha$ be a plane and $P(x_0,\ y_0,\ z_0)$ a point in this plane, with the plane $\alpha$ perpendicular to the non-zero vector $\v{n}=(a,\ b,\ c)$. This vector $\v{n}$ is called a normal vector of the plane $\alpha$.
p គ្រប់ចំណុច $Q(x,\ y,\ z)$ នៃប្លង់ $\alpha$ គេបាន $\ov{PQ}$ អរតូកូណាល់នឹង $\v{n}$។ ¦ For every point $Q(x,\ y,\ z)$ of the plane $\alpha$, $\ov{PQ}$ is orthogonal to $\v{n}$.
p គេបានផលគុណស្កាលែរវាង $\ov{PQ}$ និង $\v{n}$ គឺ៖ $\v{n}\cdot\ov{PQ}=0$ នាំឱ្យគេបាន ¦ The scalar product of $\ov{PQ}$ and $\v{n}$ is: $\v{n}\cdot\ov{PQ}=0$, so we get
l $a(x-x_0)+b(y-y_0)+c(z-z_0)=0$ ហៅថា**សមីការស្តង់ដា**នៃប្លង់ $\alpha$។ ¦ $a(x-x_0)+b(y-y_0)+c(z-z_0)=0$, called the **standard equation** of the plane $\alpha$.
boxt ទ្រឹស្តីបទ ¦ Theorem || បើប្លង់មួយកាត់តាមចំណុច $P(x_0,\ y_0,\ z_0)$ និងមានវ៉ិចទ័រណរម៉ាល់ $\v{n}=(a,\ b,\ c)$ នោះប្លង់នោះមានសមីការស្តង់ដា $a(x-x_0)+b(y-y_0)+c(z-z_0)=0\ \ (1)$។ ដោយពន្លាត $(1)$ គេបាន $ax+by+cz+d=0$ ជាសមីការទូទៅនៃប្លង់នោះ (ដែល $d=-(ax_0+by_0+cz_0)$)។ ¦ If a plane passes through the point $P(x_0,\ y_0,\ z_0)$ and has the normal vector $\v{n}=(a,\ b,\ c)$, its standard equation is $a(x-x_0)+b(y-y_0)+c(z-z_0)=0\ \ (1)$. Expand $(1)$ to get $ax+by+cz+d=0$, the general equation of the plane (with $d=-(ax_0+by_0+cz_0)$).
model - រកសមីការទូទៅនៃប្លង់ដែលកំណត់ដោយចំណុច $A(2,\ 1,\ 1)$ , $B(0,\ 4,\ 1)$ និង $C(-2,\ 1,\ 4)$។ ¦ Find the general equation of the plane given by the points $A(2,\ 1,\ 1)$ , $B(0,\ 4,\ 1)$ and $C(-2,\ 1,\ 4)$.
ans ដើម្បីរកសមីការប្លង់ គេត្រូវរកវ៉ិចទ័រណរម៉ាល់ $\v{n}=(a,\ b,\ c)$។ វ៉ិចទ័រណរម៉ាល់ $\v{n}=(a,\ b,\ c)$ ជាផលគុណនៃវ៉ិចទ័រ $\ov{AB}$ និង $\ov{AC}$ ដែល ¦ To find the equation of the plane we need a normal vector $\v{n}=(a,\ b,\ c)$. The normal vector $\v{n}=(a,\ b,\ c)$ is the product of the vectors $\ov{AB}$ and $\ov{AC}$, where
L \ov{AB}=(0-2,\ 4-1,\ 1-1) ; =(-2,\ 3,\ 0) ; \ov{AC}=(-2-2,\ 1-1,\ 4-1) ; =(-4,\ 0,\ 3)
p គេបាន ¦ We get
L \ov{AB}\times\ov{AC}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\-2&3&0\\-4&0&3\end{vmatrix} ; =9\v{i}+6\v{j}+12\v{k}
p ដោយ $\ov{AB}\times\ov{AC}\ne\v{0}$ នោះមានប្លង់តែមួយគត់កាត់តាមចំណុច $A$ , $B$ និង $C$ ដែលមានវ៉ិចទ័រណរម៉ាល់ $\v{n}=(9,\ 6,\ 12)$។ ដូចនេះ សមីការប្លង់ដែលកាត់តាមចំណុច $A(2,\ 1,\ 1)$ គឺ ¦ Since $\ov{AB}\times\ov{AC}\ne\v{0}$, there is exactly one plane through the points $A$ , $B$ and $C$, with the normal vector $\v{n}=(9,\ 6,\ 12)$. So the equation of the plane through the point $A(2,\ 1,\ 1)$ is
L a(x-x_0)+b(y-y_0)+c(z-z_0)=0 ; 9(x-2)+6(y-1)+12(z-1)=0
l $9x+6y+12z-36=0$ ឬ $3x+2y+4z-12=0$។ ¦ $9x+6y+12z-36=0$ or $3x+2y+4z-12=0$.
do - រកសមីការប្លង់ដែលកំណត់ដោយចំណុច $A(3,\ 2,\ -1)$ , $B(1,\ -1,\ 3)$ និង $C(3,\ -2,\ 4)$។ ¦ Find the equation of the plane given by the points $A(3,\ 2,\ -1)$ , $B(1,\ -1,\ 3)$ and $C(3,\ -2,\ 4)$.
h2 1.3. មុំរវាងប្លង់ពីរ ¦ Angle between two planes
p បើ $\alpha_1$ និង $\alpha_2$ ជាប្លង់ពីរផ្សេងគ្នា នោះប្លង់ទាំងពីរអាចជាប្លង់ស្របគ្នា ឬប្រសព្វគ្នា។ បើវ៉ិចទ័រ $\ov{n_1}$ និង $\ov{n_2}$ ជាវ៉ិចទ័រណរម៉ាល់នៃប្លង់ $\alpha_1$ និង $\alpha_2$ នោះមុំ $\theta$ រវាងវ៉ិចទ័រណរម៉ាល់ទាំងពីរនេះស្មើនឹងមុំដែលកើតឡើងរវាងប្លង់ទាំងពីរនេះ ហើយគេបានមុំរវាងប្លង់ពីរគឺ ¦ If $\alpha_1$ and $\alpha_2$ are two different planes, they are either parallel or they meet. If the vectors $\ov{n_1}$ and $\ov{n_2}$ are normal vectors of the planes $\alpha_1$ and $\alpha_2$, the angle $\theta$ between these two normal vectors equals the angle between the two planes. So the angle between two planes is given by
L \cos\theta=\frac{|\ov{n_1}\cdot\ov{n_2}|}{|\ov{n_1}||\ov{n_2}|}
@f2
boxt វិបាក ¦ Consequences || បើប្លង់ពីរមានវ៉ិចទ័រណរម៉ាល់ $\ov{n_1}$ និង $\ov{n_2}$ រៀងគ្នា នោះគេបាន៖ ¦ If two planes have the normal vectors $\ov{n_1}$ and $\ov{n_2}$, then: || **ក.** ប្លង់ទាំងពីរកែងគ្នា បើ $\ov{n_1}\cdot\ov{n_2}=0$។ ¦ **a.** The two planes are perpendicular if $\ov{n_1}\cdot\ov{n_2}=0$. || **ខ.** ប្លង់ទាំងពីរស្របគ្នា បើ $\ov{n_1}=k\ov{n_2}$ ដែល $k$ ជាចំនួនពិតខុសពីសូន្យ។ ¦ **b.** The two planes are parallel if $\ov{n_1}=k\ov{n_2}$, where $k$ is a non-zero real number.
model -
- រកមុំរវាងប្លង់ $\alpha_1:\ x-2y+z=0$ និងប្លង់ $\alpha_2:\ 2x+3y-2z=0$ (គេយក $\cos53.55^\circ=0.5941$) ¦ Find the angle between the plane $\alpha_1:\ x-2y+z=0$ and the plane $\alpha_2:\ 2x+3y-2z=0$ (take $\cos53.55^\circ=0.5941$)
- រកសមីការប៉ារ៉ាម៉ែត្រនៃបន្ទាត់ $L$ ដែលជាប្រសព្វរវាងប្លង់ $\alpha_1$ និង $\alpha_2$។ ¦ Find the parametric equations of the line $L$ where the planes $\alpha_1$ and $\alpha_2$ meet.
ans
k1 ដោយវ៉ិចទ័រណរម៉ាល់នៃប្លង់ $\alpha_1:\ x-2y+z=0$ គឺ $\ov{n_1}=(1,\ -2,\ 1)$ និង $\alpha_2:\ 2x+3y-2z=0$ គឺ $\ov{n_2}=(2,\ 3,\ -2)$ នោះគេបានមុំរវាងប្លង់ទាំងពីរគឺ ¦ The normal vector of the plane $\alpha_1:\ x-2y+z=0$ is $\ov{n_1}=(1,\ -2,\ 1)$ and that of $\alpha_2:\ 2x+3y-2z=0$ is $\ov{n_2}=(2,\ 3,\ -2)$. So the angle between the two planes is given by
L \cos\theta=\frac{|\ov{n_1}\cdot\ov{n_2}|}{|\ov{n_1}||\ov{n_2}|}=\frac{|{-}6|}{\sqrt6\sqrt{17}} ; =\frac{6}{\sqrt{102}}\approx0.59409
l ដូចនេះ $\theta\approx53.55^\circ$។ ¦ So $\theta\approx53.55^\circ$.
k2 រកសមីការប៉ារ៉ាម៉ែត្រនៃបន្ទាត់ $L$ ¦ Find the parametric equations of the line $L$
p ដោយ $\alpha_1:\ x-2y+z=0$ និង $\alpha_2:\ 2x+3y-2z=0$ គេបាន ¦ With $\alpha_1:\ x-2y+z=0$ and $\alpha_2:\ 2x+3y-2z=0$ we get
l $\alpha_1:\ -2x+4y-2z=0\quad(1)$ (គុណអង្គទាំងពីរនឹង $(-2)$) ¦ $\alpha_1:\ -2x+4y-2z=0\quad(1)$ (multiply both sides by $(-2)$)
l $\alpha_2:\ 2x+3y-2z=0\quad(2)$
p បូក $(1)$ និង $(2)$ គេបាន៖ $7y-4z=0$ នាំឱ្យ $y=\frac{4z}{7}$ ជំនួសក្នុងសមីការនៃ $\alpha_1$ ¦ Add $(1)$ and $(2)$: $7y-4z=0$, so $y=\frac{4z}{7}$. Put this into the equation of $\alpha_1$:
l គេបាន $\alpha_1:\ x-\frac{8z}{7}+z=0$ ឬ $x=\frac{z}{7}$ ¦ we get $\alpha_1:\ x-\frac{8z}{7}+z=0$ or $x=\frac{z}{7}$
l តាង $t=\frac{z}{7}$ ; $t\in\mathbb{R}$ នោះគេបានសមីការប៉ារ៉ាម៉ែត្រគឺ៖ $x=t$ , $y=4t$ និង $z=7t$ ; $t\in\mathbb{R}$ ¦ Let $t=\frac{z}{7}$ ; $t\in\mathbb{R}$. The parametric equations are: $x=t$ , $y=4t$ and $z=7t$ ; $t\in\mathbb{R}$
p តាមសមីការប៉ារ៉ាម៉ែត្រនេះ គេទាញបាន $\v{u}=(1,\ 4,\ 7)$ ជាវ៉ិចទ័រប្រាប់ទិសនៃបន្ទាត់ $L$។ ¦ From these parametric equations, $\v{u}=(1,\ 4,\ 7)$ is a direction vector of the line $L$.
p តាមឧទាហរណ៍នេះ គេអាចរកវ៉ិចទ័រប្រាប់ទិសនៃបន្ទាត់ $L$ ដូចខាងក្រោម៖ ¦ In this example the direction vector of the line $L$ can also be found as follows:
p ដោយវ៉ិចទ័រណរម៉ាល់នៃប្លង់ ¦ The normal vectors of the planes are
l $\alpha_1:\ x-2y+z=0$ គឺ $\ov{n_1}=(1,\ -2,\ 1)$ ¦ $\alpha_1:\ x-2y+z=0$: $\ov{n_1}=(1,\ -2,\ 1)$
l $\alpha_2:\ 2x+3y-2z=0$ គឺ $\ov{n_2}=(2,\ 3,\ -2)$ ¦ $\alpha_2:\ 2x+3y-2z=0$: $\ov{n_2}=(2,\ 3,\ -2)$
p និងតាងវ៉ិចទ័រ $\v{u}$ ជាវ៉ិចទ័រប្រាប់ទិសនៃបន្ទាត់ $L$ នោះគេបាន ¦ Let the vector $\v{u}$ be the direction vector of the line $L$. Then
L \v{u}=\ov{n_1}\times\ov{n_2}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\1&-2&1\\2&3&-2\end{vmatrix} ; =\v{i}+4\v{j}+7\v{k}
do -
- រកសមីការប្លង់ដែលកំណត់ដោយចំណុច $A(3,\ 2,\ 4)$ , $B(-3,\ -7,\ -8)$ និង $C(0,\ 1,\ 3)$។ ¦ Find the equation of the plane given by the points $A(3,\ 2,\ 4)$ , $B(-3,\ -7,\ -8)$ and $C(0,\ 1,\ 3)$.
- រកសមីការប៉ារ៉ាម៉ែត្រ និងសមីការឆ្លុះនៃបន្ទាត់ $L$ ដែលជាប្រសព្វរវាងប្លង់ $\alpha_1$ និង $\alpha_2$៖ $\alpha_1:\ 3x-y+2z=0$ និង $\alpha_2:\ 6x-2y+4z+4=0$។ ¦ Find the parametric equations and the symmetric equations of the line $L$ where the planes $\alpha_1$ and $\alpha_2$ meet: $\alpha_1:\ 3x-y+2z=0$ and $\alpha_2:\ 6x-2y+4z+4=0$.
h1 2 សមីការស្វ៊ែ ¦ Equation of a sphere
h2 2.1. ចម្ងាយរវាងពីរចំណុចក្នុងលំហ ¦ Distance between two points in space
p គេឱ្យចំណុចពីរ $P(x_1,\ y_1,\ z_1)$ និង $Q(x_2,\ y_2,\ z_2)$ (ដូចរូប)។ ¦ Two points $P(x_1,\ y_1,\ z_1)$ and $Q(x_2,\ y_2,\ z_2)$ are given (see the figure).
@f3
p តាមទ្រឹស្តីបទពីតាគ័រ គេបាន ¦ By the theorem of Pythagoras we get
L PQ^2=PR^2+RQ^2\quad(1)
l ដោយ $PR^2=(x_2-x_1)^2+(y_2-y_1)^2$ និង $RQ^2=(z_2-z_1)^2$ ហើយ $PQ^2=d^2$ ¦ with $PR^2=(x_2-x_1)^2+(y_2-y_1)^2$ and $RQ^2=(z_2-z_1)^2$, and $PQ^2=d^2$
p នោះទំនាក់ទំនង $(1)$ អាចសរសេរ ¦ So the relation $(1)$ can be written
L d^2=(x_2-x_1)^2+(y_2-y_1)^2 ; \quad+(z_2-z_1)^2
p នាំឱ្យ ¦ so
L \footnotesize d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}
box ដូចនេះ ចម្ងាយរវាងចំណុច $P(x_1,\ y_1,\ z_1)$ និង $Q(x_2,\ y_2,\ z_2)$ នៅក្នុងលំហគឺ $\footnotesize d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$។ ¦ So the distance between the points $P(x_1,\ y_1,\ z_1)$ and $Q(x_2,\ y_2,\ z_2)$ in space is $\footnotesize d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$.
model - ចម្ងាយរវាងចំណុច $P(2,\ -1,\ 3)$ និង $Q(1,\ 0,\ -2)$ គឺ ¦ The distance between the points $P(2,\ -1,\ 3)$ and $Q(1,\ 0,\ -2)$ is
L d=\sqrt{(1-2)^2+(0+1)^2+(-2-3)^2} ; =\sqrt{1+1+25}=\sqrt{27}=3\sqrt3
do - រកចម្ងាយរវាងពីរចំណុចខាងក្រោម៖ ¦ Find the distance between the following two points:
- $P(2,\ -1,\ 3)$ , $Q(-4,\ 7,\ 5)$
- $M(1,\ -2,\ 3)$ , $Q(2,\ 1,\ 0)$
- $R(-2,\ 3,\ 1)$ , $S(0,\ -4,\ 4)$
h2 2.2. សមីការស្វ៊ែ ¦ Equation of a sphere
p ស្វ៊ែផ្ចិត $C(x_0,\ y_0,\ z_0)$ កាំ $r$ គឺជាសំណុំនៃចំណុច $P(x,\ y,\ z)$ ដែលមានចម្ងាយថេរ $r$ ពីចំណុចនឹង $C$។ ដោយចំណុច $P(x,\ y,\ z)$ នៅលើស្វ៊ែ $S$ នោះសមីការស្វ៊ែផ្ចិត $C(x_0,\ y_0,\ z_0)$ កាំ $r$ កំណត់ដោយ $CP^2=r^2$ នាំឱ្យ ¦ The sphere with the centre $C(x_0,\ y_0,\ z_0)$ and the radius $r$ is the set of the points $P(x,\ y,\ z)$ at the constant distance $r$ from the fixed point $C$. The point $P(x,\ y,\ z)$ is on the sphere $S$, so the equation of the sphere with the centre $C(x_0,\ y_0,\ z_0)$ and the radius $r$ is given by $CP^2=r^2$. Therefore
@f4
box $\small(x-x_0)^2+(y-y_0)^2+(z-z_0)^2=r^2$ ជាសមីការស្តង់ដានៃស្វ៊ែផ្ចិត $C(x_0,\ y_0,\ z_0)$ កាំ $r$។ ¦ $\small(x-x_0)^2+(y-y_0)^2+(z-z_0)^2=r^2$ is the standard equation of the sphere with the centre $C(x_0,\ y_0,\ z_0)$ and the radius $r$.
box ពន្លាតសមីការស្តង់ដា គេបានសមីការរាង $x^2+y^2+z^2-2x_0x-2y_0y-2z_0z+k=0$ , $k=x_0^2+y_0^2+z_0^2-r^2$ ហៅថាសមីការទូទៅនៃស្វ៊ែ។ ¦ Expand the standard equation to get an equation of the form $x^2+y^2+z^2-2x_0x-2y_0y-2z_0z+k=0$ , $k=x_0^2+y_0^2+z_0^2-r^2$, called the general equation of the sphere.
model - រកសមីការស្តង់ដានៃស្វ៊ែដែលមានចំណុច $A(2,\ 2,\ 0)$ និង $B(0,\ 0,\ 2)$ ជាចំណុចចុងសងខាងនៃអង្កត់ផ្ចិត។ ¦ Find the standard equation of the sphere with the points $A(2,\ 2,\ 0)$ and $B(0,\ 0,\ 2)$ as the two ends of a diameter.
ans ដោយចំណុច $A(2,\ 2,\ 0)$ និង $B(0,\ 0,\ 2)$ ជាចំណុចចុងសងខាងនៃអង្កត់ផ្ចិតស្វ៊ែ នោះគេបានកូអរដោនេផ្ចិតស្វ៊ែគឺ ¦ The points $A(2,\ 2,\ 0)$ and $B(0,\ 0,\ 2)$ are the ends of a diameter of the sphere, so the coordinates of the centre are
L \left(\frac{2+0}{2},\ \frac{2+0}{2},\ \frac{0+2}{2}\right)=(1,\ 1,\ 1)
p កាំស្វ៊ែ ¦ The radius is
L r=\sqrt{(2-1)^2+(2-1)^2+(0-1)^2}
l $=\sqrt3$ ឯកតាប្រវែង ¦ $=\sqrt3$ units of length
p ដូចនេះសមីការស្វ៊ែកំណត់ដោយ ¦ So the equation of the sphere is
L \small S:\ (x-1)^2+(y-1)^2+(z-1)^2=3
model - រកកូអរដោនេផ្ចិត $C$ និងកាំ $r$ នៃស្វ៊ែ $S$ ដែលមានសមីការ $S:\ x^2+y^2+z^2-4x+4y-4z+4=0$។ ¦ Find the coordinates of the centre $C$ and the radius $r$ of the sphere $S$ with the equation $S:\ x^2+y^2+z^2-4x+4y-4z+4=0$.
ans ដោយស្វ៊ែ $S:\ x^2+y^2+z^2-4x+4y-4z+4=0$ ¦ The sphere is $S:\ x^2+y^2+z^2-4x+4y-4z+4=0$
p សមមូល ¦ equivalent to
L (x^2-4x+4)+(y^2+4y+4) ; \quad+(z^2-4z+4)-8=0
p សមមូល ¦ equivalent to
L (x-2)^2+(y+2)^2+(z-2)^2=8
l ដូចនេះ កូអរដោនេផ្ចិត $C(2,\ -2,\ 2)$ និងកាំ $r=2\sqrt2$ ឯកតាប្រវែង។ ¦ So the centre is $C(2,\ -2,\ 2)$ and the radius is $r=2\sqrt2$ units of length.
do -
- រកកូអរដោនេផ្ចិត $C$ និងកាំ $r$ នៃស្វ៊ែដែលមានសមីការ $x^2+y^2+z^2-2x+6y+8z+1=0$។ ¦ Find the coordinates of the centre $C$ and the radius $r$ of the sphere with the equation $x^2+y^2+z^2-2x+6y+8z+1=0$.
- គេឱ្យស្វ៊ែ $S$ មួយនៅក្នុងតម្រុយអរតូណរម៉ាល់។ កូអរដោនេទាំងអស់នៃផ្ចិតរបស់វាជាចំនួនវិជ្ជមាន ហើយស្វ៊ែ $S$ នេះប៉ះទៅនឹងប្លង់ $xoy$ , $yoz$ និង $zox$ ព្រមទាំងប្លង់ $\alpha:\ x+2y-2z-3=0$។ ចូររកសមីការស្វ៊ែ $S$ នេះ។ ¦ A sphere $S$ is given in an orthonormal system. All the coordinates of its centre are positive, and this sphere $S$ touches the planes $xoy$ , $yoz$ and $zox$ and also the plane $\alpha:\ x+2y-2z-3=0$. Find the equation of this sphere $S$.
h1 3 ចម្ងាយពីចំណុចមួយទៅប្លង់មួយ និងចម្ងាយពីចំណុចមួយទៅបន្ទាត់មួយក្នុងលំហ ¦ Distance from a point to a plane and from a point to a line in space
h2 3.1. ចម្ងាយពីចំណុចមួយទៅប្លង់មួយក្នុងលំហ ¦ Distance from a point to a plane in space
p ចម្ងាយ $D$ រវាងចំណុច $Q$ និងប្លង់ $\alpha$ គឺជាប្រវែងនៃអង្កត់កែងដែលភ្ជាប់ពីចំណុច $Q$ មកប្លង់ $\alpha$ (ដូចរូប)។ ¦ The distance $D$ between the point $Q$ and the plane $\alpha$ is the length of the perpendicular segment from the point $Q$ to the plane $\alpha$ (see the figure).
@f5
p បើ $P$ ជាចំណុចមួយក្នុងប្លង់ នោះយើងអាចរកចម្ងាយដោយធ្វើចំណោលកែងវ៉ិចទ័រ $\ov{PQ}$ លើវ៉ិចទ័រណរម៉ាល់ $\v{n}$។ ¦ If $P$ is a point in the plane, we can find the distance by projecting the vector $\ov{PQ}$ orthogonally on the normal vector $\v{n}$.
p ប្រវែងនៃចំណោលកែងនេះ គឺជាចម្ងាយពីចំណុច $Q$ មកប្លង់ $\alpha$។ ¦ The length of this projection is the distance from the point $Q$ to the plane $\alpha$.
p គេបាន៖ ¦ We get:
// book: D has an arrow in the second equality
l $\ov{PQ}\cdot\v{n}=\ov{PQ'}\cdot\v{n}$ ឬ $|\ov{PQ}\cdot\v{n}|=D\cdot|\v{n}|$ ឬ $D=\frac{|\ov{PQ}\cdot\v{n}|}{|\v{n}|}$។ ¦ $\ov{PQ}\cdot\v{n}=\ov{PQ'}\cdot\v{n}$ or $|\ov{PQ}\cdot\v{n}|=D\cdot|\v{n}|$ or $D=\frac{|\ov{PQ}\cdot\v{n}|}{|\v{n}|}$.
boxt ទ្រឹស្តីបទ ¦ Theorem || ចម្ងាយពីចំណុច $Q$ ទៅប្លង់ $\alpha$ ដែលចំណុច $Q$ មិននៅក្នុងប្លង់ $\alpha$ កំណត់ដោយ $D=\frac{|\ov{PQ}\cdot\v{n}|}{|\v{n}|}$ ដែល $P$ ជាចំណុចនៅក្នុងប្លង់ និង $\v{n}$ ជាវ៉ិចទ័រណរម៉ាល់នៃប្លង់។ ¦ The distance from the point $Q$ to the plane $\alpha$, where the point $Q$ is not in the plane $\alpha$, is given by $D=\frac{|\ov{PQ}\cdot\v{n}|}{|\v{n}|}$, where $P$ is a point in the plane and $\v{n}$ is a normal vector of the plane.
note ដើម្បីរកចំណុចនៅក្នុងប្លង់ $ax+by+cz+d=0$ ($a\ne0$) គេត្រូវឱ្យ $y=0$ និង $z=0$ នោះគេបានសមីការ $ax+d=0$ នាំឱ្យបានចំណុច $\left(-\frac{d}{a},\ 0,\ 0\right)$ ស្ថិតនៅក្នុងប្លង់ $ax+by+cz+d=0$។ ¦ To find a point in the plane $ax+by+cz+d=0$ ($a\ne0$), put $y=0$ and $z=0$. We get the equation $ax+d=0$, so the point $\left(-\frac{d}{a},\ 0,\ 0\right)$ is in the plane $ax+by+cz+d=0$.
model - រកចម្ងាយពីចំណុច $Q(1,\ 5,\ -4)$ ទៅប្លង់ $\alpha:\ 3x-y+2z=6$។ ¦ Find the distance from the point $Q(1,\ 5,\ -4)$ to the plane $\alpha:\ 3x-y+2z=6$.
ans ដោយសមីការប្លង់ $\alpha:\ 3x-y+2z=6$ នោះយើងបានវ៉ិចទ័រណរម៉ាល់ $\v{n}=(3,\ -1,\ 2)$ ហើយដើម្បីរកចំណុចនៅក្នុងប្លង់ យើងឱ្យ $y=0$ និង $z=0$ នោះយើងបានសមីការ $3x=6$ នាំឱ្យ $x=2$។ ¦ The equation of the plane is $\alpha:\ 3x-y+2z=6$, so a normal vector is $\v{n}=(3,\ -1,\ 2)$. To find a point in the plane we put $y=0$ and $z=0$. We get the equation $3x=6$, so $x=2$.
p ដូចនេះ គេបានចំណុច $P(2,\ 0,\ 0)$ នៅក្នុងប្លង់ $\alpha$ គេបាន៖ ¦ So the point $P(2,\ 0,\ 0)$ is in the plane $\alpha$. We get:
L \ov{PQ}=(1-2,\ 5-0,\ -4-0) ; =(-1,\ 5,\ -4)
p តាមទ្រឹស្តីបទ យើងបានចម្ងាយពីចំណុច $Q$ ទៅប្លង់ $\alpha$ គឺ ¦ By the theorem the distance from the point $Q$ to the plane $\alpha$ is
L D=\frac{|\ov{PQ}\cdot\v{n}|}{|\v{n}|} ; =\frac{|(-1,\ 5,\ -4)\cdot(3,\ -1,\ 2)|}{\sqrt{9+1+4}} ; =\frac{|{-}3-5-8|}{\sqrt{14}}
l $=\frac{16}{\sqrt{14}}$ ឯកតាប្រវែង។ ¦ $=\frac{16}{\sqrt{14}}$ units of length.
p តាមទ្រឹស្តីបទចម្ងាយពីចំណុចទៅប្លង់ យើងអាចកំណត់ចម្ងាយពីចំណុច $Q(x_0,\ y_0,\ z_0)$ ទៅប្លង់ $\alpha:\ ax+by+cz+d=0$ ដោយ ¦ With the theorem on the distance from a point to a plane, the distance from the point $Q(x_0,\ y_0,\ z_0)$ to the plane $\alpha:\ ax+by+cz+d=0$ is given by
L \small D=\frac{|a(x-x_0)+b(y-y_0)+c(z-z_0)|}{\sqrt{a^2+b^2+c^2}}
p នាំឱ្យ ¦ so
box $D=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}$
model - រកចម្ងាយរវាងប្លង់ពីរស្របគ្នា ដែលប្លង់ $\alpha_1:\ 3x-y+2z-6=0$ និង $\alpha_2:\ 6x-2y+4z+4=0$ ¦ Find the distance between the two parallel planes $\alpha_1:\ 3x-y+2z-6=0$ and $\alpha_2:\ 6x-2y+4z+4=0$
ans ដើម្បីរកចម្ងាយរវាងប្លង់ពីរ មុនដំបូងគេត្រូវជ្រើសរើសចំណុច $(x_0,\ y_0,\ z_0)$ នៅក្នុងប្លង់ទីមួយ ដោយឱ្យ $y=0$ និង $z=0$ នោះយើងបាន $(x_0,\ y_0,\ z_0)=(2,\ 0,\ 0)$ ហើយបន្ទាប់មកយើងត្រូវកំណត់មេគុណ $a=6$ , $b=-2$ , $c=4$ និង $d=4$ នៅប្លង់ទីពីរ (ដូចរូប) នោះគេបាន៖ ¦ To find the distance between two planes we first choose a point $(x_0,\ y_0,\ z_0)$ in the first plane: put $y=0$ and $z=0$ to get $(x_0,\ y_0,\ z_0)=(2,\ 0,\ 0)$. Then we take the coefficients $a=6$ , $b=-2$ , $c=4$ and $d=4$ of the second plane (see the figure). We get:
@f6
// book: |9(2) + …|
L D=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}} ; D=\frac{|6(2)+(-2)(0)+(4)(0)+4|}{\sqrt{6^2+(-2)^2+4^2}} ; =\frac{16}{\sqrt{56}}
l $=\frac{8}{\sqrt{14}}\approx2.14$ ឯកតាប្រវែង។ ¦ $=\frac{8}{\sqrt{14}}\approx2.14$ units of length.
do -
- រកចម្ងាយពីចំណុច $A(0,\ 0,\ 0)$ ទៅប្លង់ $\alpha:\ 2x+3y+z=12$។ ¦ Find the distance from the point $A(0,\ 0,\ 0)$ to the plane $\alpha:\ 2x+3y+z=12$.
- រកចម្ងាយពីចំណុច $Q(1,\ 2,\ 3)$ ទៅប្លង់ $\alpha:\ 2x-y+z=4$។ ¦ Find the distance from the point $Q(1,\ 2,\ 3)$ to the plane $\alpha:\ 2x-y+z=4$.
- រកចម្ងាយរវាងប្លង់ពីរស្របគ្នា ដែល $\alpha_1:\ x-3y+4z=10$ និងប្លង់ $\alpha_2:\ x-3y+4z=6$។ ¦ Find the distance between the two parallel planes $\alpha_1:\ x-3y+4z=10$ and $\alpha_2:\ x-3y+4z=6$.
h2 3.2. ចម្ងាយពីចំណុចមួយទៅបន្ទាត់មួយក្នុងលំហ ¦ Distance from a point to a line in space
boxt ទ្រឹស្តីបទ ¦ Theorem || ចម្ងាយពីចំណុច $Q$ ទៅបន្ទាត់ $L$ ក្នុងលំហ កំណត់ដោយ $D=\frac{|\ov{PQ}\times\v{u}|}{|\v{u}|}$ ដែល $\v{u}$ ជាវ៉ិចទ័រប្រាប់ទិសនៃបន្ទាត់ $L$ និង $P$ ជាចំណុចនៅលើបន្ទាត់ $L$។ ¦ The distance from the point $Q$ to the line $L$ in space is given by $D=\frac{|\ov{PQ}\times\v{u}|}{|\v{u}|}$, where $\v{u}$ is a direction vector of the line $L$ and $P$ is a point on the line $L$.
lab ans សម្រាយបញ្ជាក់ ¦ Proof || តាង $D$ ជាចម្ងាយពីចំណុច $Q$ ទៅបន្ទាត់ $L$ (ដូចរូប)។ ¦ Let $D$ be the distance from the point $Q$ to the line $L$ (see the figure).
@f7
p នោះ $D=|\ov{PQ}|\sin\theta$ ដែល $\theta$ ជាមុំរវាង $\v{u}$ និង $\ov{PQ}$។ ¦ Then $D=|\ov{PQ}|\sin\theta$, where $\theta$ is the angle between $\v{u}$ and $\ov{PQ}$.
p យើងបាន ¦ We have
L |\v{u}||\ov{PQ}|\sin\theta=|\v{u}\times\ov{PQ}|=|\ov{PQ}\times\v{u}|
l យើងទាញបាន $D=|\ov{PQ}|\sin\theta=\frac{|\ov{PQ}\times\v{u}|}{|\v{u}|}$។ ¦ so $D=|\ov{PQ}|\sin\theta=\frac{|\ov{PQ}\times\v{u}|}{|\v{u}|}$.
model - រកចម្ងាយពីចំណុច $Q(3,\ -1,\ 4)$ ទៅបន្ទាត់ $L$ ដែលមានសមីការ $x=-2+3t$ , $y=-2t$ និង $z=1+4t$ ; $t\in\mathbb{R}$។ ¦ Find the distance from the point $Q(3,\ -1,\ 4)$ to the line $L$ with the equations $x=-2+3t$ , $y=-2t$ and $z=1+4t$ ; $t\in\mathbb{R}$.
ans ដោយ $L$ មានសមីការ $x=-2+3t$ , $y=-2t$ និង $z=1+4t$ ; $t\in\mathbb{R}$ នោះ $L$ មានវ៉ិចទ័រប្រាប់ទិស $\v{u}=(3,\ -2,\ 4)$។ ដើម្បីរកចំណុចនៅលើបន្ទាត់ $L$ យើងត្រូវយក $t=0$ នោះយើងទាញបានចំណុច $P(-2,\ 0,\ 1)$។ ¦ The equations of $L$ are $x=-2+3t$ , $y=-2t$ and $z=1+4t$ ; $t\in\mathbb{R}$, so a direction vector of $L$ is $\v{u}=(3,\ -2,\ 4)$. To find a point on the line $L$ we take $t=0$; this gives the point $P(-2,\ 0,\ 1)$.
p ដូចនេះ ¦ So
// book: (3 − (−2), −1 − 4, 4 − 0)
L \ov{PQ}=(3-(-2),\ -1-0,\ 4-1) ; =(5,\ -1,\ 3)
p នោះយើងបានផលគុណ ¦ and the product is
L \ov{PQ}\times\v{u}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\5&-1&3\\3&-2&4\end{vmatrix} ; =2\v{i}-11\v{j}-7\v{k}=(2,\ -11,\ -7)
p តាមទ្រឹស្តីបទ យើងបានចម្ងាយ ¦ By the theorem the distance is
// book: ≈ 2.25
L D=\frac{|\ov{PQ}\times\v{u}|}{|\v{u}|}=\frac{\sqrt{174}}{\sqrt{29}}
l $=\sqrt6\approx2.45$ ឯកតាប្រវែង។ ¦ $=\sqrt6\approx2.45$ units of length.
do -
- រកចម្ងាយពីចំណុចទៅបន្ទាត់ដូចខាងក្រោម៖ $A(10,\ 3,\ -2)$ និងបន្ទាត់ $L:\ x=4t-2$ , $y=3$ , $z=-t+1$ ; $t\in\mathbb{R}$។ ¦ Find the distance from the point to the line: $A(10,\ 3,\ -2)$ and the line $L:\ x=4t-2$ , $y=3$ , $z=-t+1$ ; $t\in\mathbb{R}$.
- រកចម្ងាយរវាងបន្ទាត់ $L_1:\ x=\frac{y}{2}=\frac{z}{3}$ និងបន្ទាត់ $L_2:\ \frac{x-1}{-1}=y-4=z+1$។ ¦ Find the distance between the line $L_1:\ x=\frac{y}{2}=\frac{z}{3}$ and the line $L_2:\ \frac{x-1}{-1}=y-4=z+1$.
- រកចម្ងាយរវាងបន្ទាត់ $L_1:\ x=3t$ , $y=-t+2$ , $z=t-1$ ; $t\in\mathbb{R}$ និងបន្ទាត់ $L_2:\ x=4s+1$ , $y=s-2$ , $z=-3s-3$ ; $s\in\mathbb{R}$។ ¦ Find the distance between the line $L_1:\ x=3t$ , $y=-t+2$ , $z=t-1$ ; $t\in\mathbb{R}$ and the line $L_2:\ x=4s+1$ , $y=s-2$ , $z=-3s-3$ ; $s\in\mathbb{R}$.
sum សមីការប៉ារ៉ាម៉ែត្រនៃបន្ទាត់ $L$ កាត់តាមចំណុចមួយ $P(x_0,\ y_0,\ z_0)$ ហើយស្របនឹងវ៉ិចទ័រ $\v{v}=(a,\ b,\ c)$ គឺ $x=x_0+at$ , $y=y_0+bt$ , $z=z_0+ct$ ឬ $\begin{cases}x=x_0+at\\y=y_0+bt\\z=z_0+ct\end{cases}\ (t\in\mathbb{R})$ ¦ The parametric equations of the line $L$ through the point $P(x_0,\ y_0,\ z_0)$ parallel to the vector $\v{v}=(a,\ b,\ c)$ are $x=x_0+at$ , $y=y_0+bt$ , $z=z_0+ct$ or $\begin{cases}x=x_0+at\\y=y_0+bt\\z=z_0+ct\end{cases}\ (t\in\mathbb{R})$ || សមីការឆ្លុះនៃបន្ទាត់ $L$ គឺ៖ $\frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}$។ ¦ The symmetric equations of the line $L$ are: $\frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}$. || សមីការស្តង់ដានៃប្លង់ដែលកាត់តាមចំណុច $P(x_0,\ y_0,\ z_0)$ និងមានវ៉ិចទ័រណរម៉ាល់ $\v{n}=(a,\ b,\ c)$ គឺ $a(x-x_0)+b(y-y_0)+c(z-z_0)=0$។ ¦ The standard equation of the plane through the point $P(x_0,\ y_0,\ z_0)$ with the normal vector $\v{n}=(a,\ b,\ c)$ is $a(x-x_0)+b(y-y_0)+c(z-z_0)=0$. || សមីការទូទៅនៃប្លង់គឺ៖ $ax+by+cz+d=0$ (ដែល $d=-(ax_0+by_0+cz_0)$)។ ¦ The general equation of the plane is: $ax+by+cz+d=0$ (with $d=-(ax_0+by_0+cz_0)$). || មុំរវាងប្លង់ពីរគឺ៖ $\cos\theta=\frac{|\v{n}_1\cdot\v{n}_2|}{|\v{n}_1||\v{n}_2|}$ ដែល $\v{n}_1$ និង $\v{n}_2$ ជាវ៉ិចទ័រណរម៉ាល់នៃប្លង់។ ¦ The angle between two planes: $\cos\theta=\frac{|\v{n}_1\cdot\v{n}_2|}{|\v{n}_1||\v{n}_2|}$, where $\v{n}_1$ and $\v{n}_2$ are the normal vectors of the planes. || ចម្ងាយរវាងចំណុច $P(x_1,\ y_1,\ z_1)$ និង $Q(x_2,\ y_2,\ z_2)$ នៅក្នុងលំហគឺ $\footnotesize d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$។ ¦ The distance between the points $P(x_1,\ y_1,\ z_1)$ and $Q(x_2,\ y_2,\ z_2)$ in space is $\footnotesize d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$. || សមីការស្តង់ដានៃស្វ៊ែផ្ចិត $C(x_0,\ y_0,\ z_0)$ កាំ $r$ គឺ៖ $\small(x-x_0)^2+(y-y_0)^2+(z-z_0)^2=r^2$។ ¦ The standard equation of the sphere with the centre $C(x_0,\ y_0,\ z_0)$ and the radius $r$ is: $\small(x-x_0)^2+(y-y_0)^2+(z-z_0)^2=r^2$. || សមីការទូទៅនៃស្វ៊ែ៖ $x^2+y^2+z^2-2x_0x-2y_0y-2z_0z+k=0$ , $k=x_0^2+y_0^2+z_0^2-r^2$។ ¦ The general equation of the sphere: $x^2+y^2+z^2-2x_0x-2y_0y-2z_0z+k=0$ , $k=x_0^2+y_0^2+z_0^2-r^2$. || ចម្ងាយពីចំណុច $Q$ ទៅប្លង់ $\alpha$ ដែលចំណុច $Q$ មិននៅក្នុងប្លង់ $\alpha$ កំណត់ដោយ $D=\frac{|\ov{PQ}\cdot\v{n}|}{|\v{n}|}$ ឬ $D=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}$ ដែល $P$ ជាចំណុចនៅក្នុងប្លង់ និង $\v{n}$ ជាវ៉ិចទ័រណរម៉ាល់នៃប្លង់។ ¦ The distance from the point $Q$ to the plane $\alpha$, where the point $Q$ is not in the plane $\alpha$, is given by $D=\frac{|\ov{PQ}\cdot\v{n}|}{|\v{n}|}$ or $D=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}$, where $P$ is a point in the plane and $\v{n}$ is a normal vector of the plane. || ចម្ងាយពីចំណុច $Q$ ទៅបន្ទាត់ $L$ ក្នុងលំហកំណត់ដោយ $D=\frac{|\ov{PQ}\times\v{u}|}{|\v{u}|}$ ដែល $\v{u}$ ជាវ៉ិចទ័រប្រាប់ទិសនៃបន្ទាត់ $L$ និង $P$ ជាចំណុចនៅលើបន្ទាត់ $L$។ ¦ The distance from the point $Q$ to the line $L$ in space is given by $D=\frac{|\ov{PQ}\times\v{u}|}{|\v{u}|}$, where $\v{u}$ is a direction vector of the line $L$ and $P$ is a point on the line $L$.
q
* រកសមីការប៉ារ៉ាម៉ែត្រ និងសមីការឆ្លុះនៃបន្ទាត់ដែលកាត់តាមចំណុចមួយ ហើយមានវ៉ិចទ័រប្រាប់ទិសដូចខាងក្រោម៖ ¦ Find the parametric equations and the symmetric equations of the line through a point with the direction vector given:
- $A(0,\ 0,\ 0)$ , $\v{u}=(1,\ 2,\ 3)$
- $B(0,\ 0,\ 0)$ , $\v{u}=\left(-2,\ \frac{5}{2},\ 1\right)$
- $C(-2,\ 0,\ 3)$ , $\v{u}=(2\v{i}+4\v{j}-2\v{k})$
- $D(-2,\ 0,\ 3)$ , $\v{u}=6\v{i}+3\v{j}$
- $P(1,\ 0,\ 1)$ , $x=3+3t$ , $y=5-2t$ , $z=-7+t$
- $Q(-3,\ 5,\ 4)$ , $\frac{x-1}{3}=\frac{y+1}{-2}=z-3$
* រកសមីការប៉ារ៉ាម៉ែត្រ និងសមីការឆ្លុះដែលកាត់តាមពីរចំណុចខាងក្រោម៖ ¦ Find the parametric equations and the symmetric equations of the line through the following two points:
- $A(5,\ -3,\ 2)$ , $B\left(-\frac{2}{3},\ \frac{2}{2},\ 1\right)$
- $P(1,\ 0,\ 1)$ , $Q(1,\ 3,\ -2)$
* រកសមីការប៉ារ៉ាម៉ែត្រនៃបន្ទាត់ ¦ Find the parametric equations of the line
- កាត់តាមចំណុច $A(2,\ 3,\ 4)$ ហើយស្របទៅនឹងប្លង់ $xoz$ និងប្លង់ $yoz$។ ¦ through the point $A(2,\ 3,\ 4)$ and parallel to the plane $xoz$ and to the plane $yoz$.
- កាត់តាមចំណុច $P(2,\ 3,\ 4)$ ហើយកែងទៅនឹងប្លង់ $3x+2y-z=6$។ ¦ through the point $P(2,\ 3,\ 4)$ and perpendicular to the plane $3x+2y-z=6$.
* រកសមីការប៉ារ៉ាម៉ែត្រនៃបន្ទាត់ $L$ ដូចខាងក្រោម៖ ¦ Find the parametric equations of the line $L$:
- បន្ទាត់ $L$ កាត់តាមចំណុច ហើយស្របទៅនឹងវ៉ិចទ័រ $\v{v}=4\v{i}-\v{k}$៖ $(i)$ $(2,\ 3,\ 0)$; $(ii)$ $(-6,\ 3,\ 2)$; $(iii)$ $(2,\ 1,\ 0)$; $(iv)$ $(6,\ 3,\ -2)$។ ¦ The line $L$ passes through the point and is parallel to the vector $\v{v}=4\v{i}-\v{k}$: $(i)$ $(2,\ 3,\ 0)$; $(ii)$ $(-6,\ 3,\ 2)$; $(iii)$ $(2,\ 1,\ 0)$; $(iv)$ $(6,\ 3,\ -2)$.
- បន្ទាត់ $L$ កាត់តាមចំណុចមួយ ហើយស្របទៅនឹងវ៉ិចទ័រ $\v{u}=(2,\ 2,\ 1)$៖ $(i)$ $(4,\ 1,\ -2)$; $(ii)$ $\left(\frac{5}{2},\ \frac{1}{2},\ -\frac{11}{4}\right)$; $(iii)$ $(2,\ 3,\ 4)$។ ¦ The line $L$ passes through a point and is parallel to the vector $\v{u}=(2,\ 2,\ 1)$: $(i)$ $(4,\ 1,\ -2)$; $(ii)$ $\left(\frac{5}{2},\ \frac{1}{2},\ -\frac{11}{4}\right)$; $(iii)$ $(2,\ 3,\ 4)$.
- បន្ទាត់ $L$ ជាប្រសព្វរវាងប្លង់ពីរដូចខាងក្រោម៖ ¦ The line $L$ is where the following two planes meet:
l $\alpha_1:\ x-3y+4z=10$ និង $\alpha_2:\ 2x-y+z+1=0$។ ¦ $\alpha_1:\ x-3y+4z=10$ and $\alpha_2:\ 2x-y+z+1=0$.
l $\alpha_1:\ 3x+2y-z=7$ និង $\alpha_2:\ 5x+y-z=4$។ ¦ $\alpha_1:\ 3x+2y-z=7$ and $\alpha_2:\ 5x+y-z=4$.
* រកសមីការប្លង់ដែលកាត់តាមចំណុចមួយ និងមានវ៉ិចទ័រណរម៉ាល់ដូចខាងក្រោម៖ ¦ Find the equation of the plane through a point with the given normal vector:
l $A(2,\ 1,\ 2)$ : $\v{n}=\v{i}$
l $B(1,\ 0,\ -3)$ : $\v{n}=\v{k}$
l $C(3,\ 2,\ 2)$ : $\v{n}=2\v{i}+3\v{j}-\v{k}$
l $D(0,\ 0,\ 0)$ : $\v{n}=-3\v{i}+2\v{k}$
l $E(0,\ 0,\ 6)$ : $x=1-t$ , $y=2+t$ , $z=4-2t$
l $F(3,\ 2,\ 2)$ : $\frac{x-1}{4}=y+2=\frac{z+3}{-3}$
* រកសមីការប្លង់ដែលកាត់តាមចំណុចដូចខាងក្រោម៖ ¦ Find the equation of the plane through the following points:
- $A(0,\ 0,\ 0)$ , $B(1,\ 2,\ 3)$ និង $C(-2,\ 3,\ 3)$ ¦ $A(0,\ 0,\ 0)$ , $B(1,\ 2,\ 3)$ and $C(-2,\ 3,\ 3)$
- $A(1,\ 2,\ -3)$ , $B(2,\ 3,\ 1)$ និង $C(0,\ -2,\ -1)$ ¦ $A(1,\ 2,\ -3)$ , $B(2,\ 3,\ 1)$ and $C(0,\ -2,\ -1)$
- $A(1,\ 2,\ 3)$ , $B(3,\ 2,\ 1)$ និង $C(-1,\ -2,\ 2)$ ¦ $A(1,\ 2,\ 3)$ , $B(3,\ 2,\ 1)$ and $C(-1,\ -2,\ 2)$
- $A(2,\ 0,\ 0)$ និងស្របទៅនឹងប្លង់ $yoz$ ¦ $A(2,\ 0,\ 0)$ and parallel to the plane $yoz$
- $A(1,\ 2,\ 3)$ និងស្របទៅនឹងប្លង់ $xoz$។ ¦ $A(1,\ 2,\ 3)$ and parallel to the plane $xoz$.
* រកសមីការប្លង់ដែលកំណត់ដោយបន្ទាត់ $\frac{x-1}{-2}=y-4=z$ និង $\frac{x-2}{-3}=\frac{y-1}{4}=\frac{z-2}{-1}$។ ¦ Find the equation of the plane given by the lines $\frac{x-1}{-2}=y-4=z$ and $\frac{x-2}{-3}=\frac{y-1}{4}=\frac{z-2}{-1}$.
* រកសមីការប្លង់ដែលកំណត់ដោយចំណុច $A(2,\ 2,\ 1)$ និងបន្ទាត់ $\frac{x}{2}=\frac{y-4}{-1}=z$។ ¦ Find the equation of the plane given by the point $A(2,\ 2,\ 1)$ and the line $\frac{x}{2}=\frac{y-4}{-1}=z$.
* រកមុំដែលផ្គុំឡើងដោយប្លង់ដូចខាងក្រោម៖ ¦ Find the angle formed by the following planes:
- $5x-3y+z=4$ , $x+4y+7z=1$
- $3x+y-4z=3$ , $-9x-3y+12z=4$
- $x-3y+6z=4$ , $5x+y-z=4$
* រកសមីការប៉ារ៉ាម៉ែត្រនៃបន្ទាត់ប្រសព្វរវាងប្លង់ដូចខាងក្រោម៖ ¦ Find the parametric equations of the line where the following planes meet:
- $3x+2y-z=7$ , $x-4y+2z=0$
- $x-3y+6z=4$ , $5x+y-z=4$
* រកចម្ងាយពីចំណុចមួយទៅបន្ទាត់មួយដូចខាងក្រោម៖ ¦ Find the distance from a point to a line:
- $(10,\ 3,\ -2)$ , $x=4t-2$ , $y=3$ , $z=-t+1$ ; $t\in\mathbb{R}$
- $(4,\ 1,\ -2)$ , $x=2t+2$ , $y=2t$ , $z=t-3$ ; $t\in\mathbb{R}$
* ក្នុងចតុមុខនិយ័ត $OABC$ តាង $E$ ជាចំណុចកណ្តាលនៃជ្រុង $AB$ , $F$ និង $P$ ចែកក្នុង $OC$ និង $OA$ តាមផលធៀប $\frac{FO}{FC}=\frac{2}{1}$ និង $\frac{PO}{OA}=\frac{1}{2}$។ ចំពោះចំណុច $Q$ នៅលើជ្រុង $BC$ យក $\ov{BQ}=t\ov{BC}$។ បើជ្រុង $PQ$ ប្រសព្វនឹងជ្រុង $EF$ ចូរកំណត់តម្លៃ $t$។ ¦ In a regular tetrahedron $OABC$, let $E$ be the midpoint of the edge $AB$, and let $F$ and $P$ divide $OC$ and $OA$ internally in the ratios $\frac{FO}{FC}=\frac{2}{1}$ and $\frac{PO}{OA}=\frac{1}{2}$. For a point $Q$ on the edge $BC$ put $\ov{BQ}=t\ov{BC}$. If the side $PQ$ meets the side $EF$, find the value of $t$.
* ឧបមាថា $4$ ចំណុចផ្សេងគ្នា $O$ , $A$ , $B$ និង $C$ មិនឋិតនៅក្នុងប្លង់តែមួយ ហើយចំនួនពិត $s$ និង $t$ បំពេញលក្ខខណ្ឌ $0\lt s\lt1$ និង $0\lt t\lt1$។ តាង $M$ និង $N$ ជាចំណុចកណ្តាលនៃអង្កត់ $OA$ និង $BC$ រៀងគ្នា តាង $P$ និង $Q$ ជាចំណុចដែលចែកអង្កត់ $AB$ និង $OC$ ខាងក្នុងតាមផលធៀប $s$ លើ $1-s$ និង $t$ លើ $1-t$ រៀងគ្នា។ ¦ Suppose that $4$ different points $O$ , $A$ , $B$ and $C$ are not in one plane, and the real numbers $s$ and $t$ satisfy $0\lt s\lt1$ and $0\lt t\lt1$. Let $M$ and $N$ be the midpoints of the segments $OA$ and $BC$, and let $P$ and $Q$ be the points that divide the segments $AB$ and $OC$ internally in the ratios $s$ to $1-s$ and $t$ to $1-t$.
- យក $\ov{OR}=\alpha\ov{OA}+\beta\ov{OB}+\gamma\ov{OC}$។ បង្ហាញថាបើ $\alpha+\beta=\frac{1}{2}$ និង $\beta=\gamma$ នោះចំណុច $R$ នៅលើបន្ទាត់ $MN$។ ¦ Let $\ov{OR}=\alpha\ov{OA}+\beta\ov{OB}+\gamma\ov{OC}$. Show that if $\alpha+\beta=\frac{1}{2}$ and $\beta=\gamma$, then the point $R$ is on the line $MN$.
- រកលក្ខខណ្ឌចាំបាច់និងគ្រប់គ្រាន់ដើម្បីឱ្យ $MN$ ប្រសព្វនឹង $PQ$។ ¦ Find the necessary and sufficient condition for $MN$ to meet $PQ$.
* ក្នុងចតុមុខនិយ័ត $ABCD$ ដែលមានជ្រុងស្មើ $1$ តាង $E$ ជាចំណុចចែកជ្រុង $CD$ ខាងក្នុងតាមផលធៀប $1$ លើ $2$។ យកចំណុច $F$ នៅលើជ្រុង $AD$ ហើយតាង $G$ ជាចំណុចប្រសព្វរវាងជ្រុង $AE$ និង $CF$។ ហើយយក $AF\div AD=1\div m$ ដែល $m\ne0$។ ¦ In a regular tetrahedron $ABCD$ with edge $1$, let $E$ divide the edge $CD$ internally in the ratio $1$ to $2$. Take a point $F$ on the edge $AD$ and let $G$ be the point where the sides $AE$ and $CF$ meet. Put $AF\div AD=1\div m$ with $m\ne0$.
- បង្ហាញថា $\ov{AG}=\alpha\ov{AC}+\beta\ov{AD}$ ដែល $\alpha$ និង $\beta$ ជាអនុគមន៍នៃ $m$។ ¦ Show that $\ov{AG}=\alpha\ov{AC}+\beta\ov{AD}$, where $\alpha$ and $\beta$ are functions of $m$.
- រកតម្លៃនៃ $m$ ដើម្បីឱ្យចម្ងាយ $BG$ មានតម្លៃអប្បបរមា។ ¦ Find the value of $m$ so that the distance $BG$ is smallest.
qc
* ក្នុងចតុមុខនិយ័ត $OABC$ ដែលមានជ្រុងស្មើនឹង $1$ តាង $M$ និង $N$ ជាចំណុចកណ្តាលនៃជ្រុង $AB$ និង $OC$ ហើយយក $\ov{OA}=\v{a}$ , $\ov{OB}=\v{b}$ និង $\ov{OC}=\v{c}$។ ¦ In a regular tetrahedron $OABC$ with edge $1$, let $M$ and $N$ be the midpoints of the edges $AB$ and $OC$, and put $\ov{OA}=\v{a}$ , $\ov{OB}=\v{b}$ and $\ov{OC}=\v{c}$.
- កំណត់តម្លៃផលគុណស្កាលែ $\ov{NM}\cdot\ov{NB}$ ¦ Find the value of the scalar product $\ov{NM}\cdot\ov{NB}$
- យក $\angle BNM=\theta$។ រកតម្លៃ $\cos\theta$។ ¦ Let $\angle BNM=\theta$. Find the value of $\cos\theta$.
* ក្នុងចតុមុខនិយ័ត $OABC$ ដែលមានជ្រុងស្មើនឹង $1$ តាង $P$ , $Q$ និង $R$ ជាចំណុចចែកជ្រុង $OA$ , $OB$ និង $OC$ ខាងក្នុងតាមផលធៀប $1:2$ , $2:1$ និង $3:1$ រៀងគ្នា។ ហើយយក $\ov{OA}=\v{a}$ , $\ov{OB}=\v{b}$ និង $\ov{OC}=\v{c}$។ ¦ In a regular tetrahedron $OABC$ with edge $1$, let $P$ , $Q$ and $R$ divide the edges $OA$ , $OB$ and $OC$ internally in the ratios $1:2$ , $2:1$ and $3:1$. Put $\ov{OA}=\v{a}$ , $\ov{OB}=\v{b}$ and $\ov{OC}=\v{c}$.
- បង្ហាញថាវ៉ិចទ័រ $\ov{PQ}$ និង $\ov{PR}$ អាចសរសេរជាអនុគមន៍នៃវ៉ិចទ័រ $\v{a}$ , $\v{b}$ និង $\v{c}$។ ¦ Show that the vectors $\ov{PQ}$ and $\ov{PR}$ can be written in terms of the vectors $\v{a}$ , $\v{b}$ and $\v{c}$.
- កំណត់តម្លៃកូស៊ីនុសនៃមុំ $\angle RPQ$។ ¦ Find the value of the cosine of the angle $\angle RPQ$.
* គេឱ្យបីចំណុច $A(1,\ -1,\ 0)$ , $B(-2,\ -2,\ 2)$ និង $C(0,\ 1,\ 1)$ យក $\ov{AB}=\v{a}$ និង $\ov{AC}=\v{b}$។ ¦ Three points $A(1,\ -1,\ 0)$ , $B(-2,\ -2,\ 2)$ and $C(0,\ 1,\ 1)$ are given. Put $\ov{AB}=\v{a}$ and $\ov{AC}=\v{b}$.
- កំណត់តម្លៃនៃ $t$ ដើម្បីឱ្យមុំផ្គុំរវាងវ៉ិចទ័រ $\v{a}+t\v{b}$ និង $\v{b}$ មានរង្វាស់ $60^\circ$។ ¦ Find the value of $t$ so that the angle between the vectors $\v{a}+t\v{b}$ and $\v{b}$ measures $60^\circ$.
- រកផ្ទៃក្រឡានៃត្រីកោណ $ABC$។ ¦ Find the area of the triangle $ABC$.
* តាង $\ell$ ជាបន្ទាត់មួយដែលកំណត់ដោយ $x=t$ , $y=-3+3t$ , $z=-2+2t$ ; $t\in\mathbb{R}$ និង $\alpha$ ជាប្លង់ដែលកាត់តាមបន្ទាត់ $\ell$ និងកាត់តាមចំណុច $P(1,\ 2,\ 1)$។ រកកូអរដោនេនៃចំណុចប្រសព្វរវាងប្លង់ $\alpha$ និងអ័ក្ស $z$។ ¦ Let $\ell$ be the line given by $x=t$ , $y=-3+3t$ , $z=-2+2t$ ; $t\in\mathbb{R}$, and let $\alpha$ be the plane through the line $\ell$ and the point $P(1,\ 2,\ 1)$. Find the coordinates of the point where the plane $\alpha$ meets the $z$ axis.
* តាង $\ell$ ជាបន្ទាត់កាត់តាមចំណុច $(4,\ 0,\ 3)$ ហើយស្របនឹងវ៉ិចទ័រ $\v{u}(1,\ 1,\ 1)$ និង $m$ ជាបន្ទាត់ដែលកាត់ចំណុច $(3,\ 2,\ -4)$ ហើយស្របនឹងវ៉ិចទ័រ $\v{v}(-2,\ 1,\ 4)$។ តាង $\alpha$ ជាប្លង់ដែលស្របទៅនឹង $\ell$ និង $m$ ហើយចម្ងាយពីបន្ទាត់ទាំងពីរទៅប្លង់មានចម្ងាយស្មើគ្នា។ រកកូអរដោនេនៃចំណុចប្រសព្វរវាង $\alpha$ និងអ័ក្ស $z$។ ¦ Let $\ell$ be the line through the point $(4,\ 0,\ 3)$ parallel to the vector $\v{u}(1,\ 1,\ 1)$, and $m$ the line through the point $(3,\ 2,\ -4)$ parallel to the vector $\v{v}(-2,\ 1,\ 4)$. Let $\alpha$ be the plane that is parallel to $\ell$ and $m$ and at the same distance from both lines. Find the coordinates of the point where $\alpha$ meets the $z$ axis.
* តាង $\ell$ និង $m$ ជាបន្ទាត់ដែលកំណត់ដូចខាងក្រោម៖ ¦ Let $\ell$ and $m$ be the lines given by:
l $\ell:\ x=3+p$ , $y=1+2p$ , $z=4-2p$
l $m:\ x=2+3q$ , $y=-2+2q$ , $z=-3q$
p ដែល $p$ និង $q$ ជាប៉ារ៉ាម៉ែត្រ ហើយតាង $n$ ជាបន្ទាត់ដែលកាត់តាមចំណុច $A(1,\ -1,\ 2)$ និងប្រសព្វបន្ទាត់ $\ell$ និង $m$ ផងដែរ។ ឧបមាថាបន្ទាត់ $n$ ប្រសព្វបន្ទាត់ $\ell$ និង $m$ ត្រង់ចំណុច $P$ និង $Q$ រៀងគ្នា។ ¦ where $p$ and $q$ are parameters. Let $n$ be the line that passes through the point $A(1,\ -1,\ 2)$ and also meets the lines $\ell$ and $m$. Suppose that the line $n$ meets the lines $\ell$ and $m$ at the points $P$ and $Q$.
- រកសមីការបន្ទាត់ $n$ ¦ Find the equation of the line $n$
- រកចម្ងាយរវាងចំណុច $P$ និង $Q$។ ¦ Find the distance between the points $P$ and $Q$.
* តាង $\ell$ និង $m$ ជាបន្ទាត់ដែលកំណត់ដូចខាងក្រោម៖ ¦ Let $\ell$ and $m$ be the lines given by:
L \ell:\ \begin{cases}x=1-s\\y=-2+s\\z=-1+2s\end{cases} ; m:\ \begin{cases}x=-3+2t\\y=-1+t\\z=1-t\end{cases}
p ដែល $s$ និង $t$ ជាប៉ារ៉ាម៉ែត្រ។ ¦ where $s$ and $t$ are parameters.
p តាង $f(s)$ ជាចម្ងាយពីចំណុច $P(-s+1,\ s-2,\ 2s-1)$ ឋិតនៅលើបន្ទាត់ $\ell$ ទៅបន្ទាត់ $m$។ គណនា $f(s)$ ជាអនុគមន៍នៃ $s$។ ¦ Let $f(s)$ be the distance from the point $P(-s+1,\ s-2,\ 2s-1)$ on the line $\ell$ to the line $m$. Calculate $f(s)$ as a function of $s$.
* យក $A(1,\ -1,\ -2)$ , $B(0,\ 3,\ 0)$ , $\v{u}(3,\ -1,\ 2)$ និង $\v{n}(2,\ 1,\ -1)$។ $\ell$ ជាបន្ទាត់ដែលកាត់តាមចំណុច $A$ ហើយស្របទៅនឹងវ៉ិចទ័រ $\v{u}$ និងប្លង់ $\alpha$ ជាប្លង់ដែលកាត់តាមចំណុច $B$ ហើយកែងនឹងវ៉ិចទ័រ $\v{n}$។ តាង $PQ$ ជាបន្ទាត់កែងដែលគូសចេញពីចំណុច $P$ ឋិតនៅលើបន្ទាត់ $\ell$ ទៅចំណុច $Q$ ឋិតនៅក្នុងប្លង់ $\alpha$។ ចូររកសមីការនៃសំណុំចំណុច $Q$ កាលណាចំណុច $P$ ចល័តនៅលើបន្ទាត់ $\ell$។ ¦ Take $A(1,\ -1,\ -2)$ , $B(0,\ 3,\ 0)$ , $\v{u}(3,\ -1,\ 2)$ and $\v{n}(2,\ 1,\ -1)$. $\ell$ is the line through the point $A$ parallel to the vector $\v{u}$, and $\alpha$ is the plane through the point $B$ perpendicular to the vector $\v{n}$. Let $PQ$ be the perpendicular drawn from a point $P$ on the line $\ell$ to the point $Q$ in the plane $\alpha$. Find the equation of the set of the points $Q$ when the point $P$ moves on the line $\ell$.
* យក $A(0,\ 0,\ 1)$ , $\v{u}(-2,\ 1,\ 1)$ និង $\v{n}(1,\ 1,\ 1)$។ តាង $\ell$ ជាបន្ទាត់ដែលកាត់តាមចំណុច $O(0,\ 0,\ 0)$ ហើយស្របនឹងវ៉ិចទ័រ $\v{u}$ និងប្លង់ $\alpha$ ជាប្លង់ដែលកាត់តាមចំណុច $A$ ហើយកែងនឹងវ៉ិចទ័រ $\v{n}$។ ឧបមាថា $P(-1,\ 2,\ -3)$ ជាចំណុចដែលនៅតែម្ខាងនៃបន្ទាត់ $\ell$ ធៀបទៅនឹងប្លង់ $\alpha$។ ¦ Take $A(0,\ 0,\ 1)$ , $\v{u}(-2,\ 1,\ 1)$ and $\v{n}(1,\ 1,\ 1)$. Let $\ell$ be the line through the point $O(0,\ 0,\ 0)$ parallel to the vector $\v{u}$, and $\alpha$ the plane through the point $A$ perpendicular to the vector $\v{n}$. Suppose that $P(-1,\ 2,\ -3)$ is a point on the same side of the plane $\alpha$ as the line $\ell$.
- តាង $P'$ ជាចំណុចឆ្លុះនៃ $P$ ធៀបនឹងប្លង់ $\alpha$។ រកកូអរដោនេនៃ $P'$ និងចម្ងាយរវាងចំណុច $P$ និង $P'$។ ¦ Let $P'$ be the reflection of $P$ in the plane $\alpha$. Find the coordinates of $P'$ and the distance between the points $P$ and $P'$.
- យកចំណុច $R(-2t,\ t,\ t)$ ឋិតនៅលើបន្ទាត់ $\ell$ និងចំណុច $Q$ ឋិតនៅក្នុងប្លង់ $\alpha$។ ដោយប្រើ $t$ រកកូអរដោនេនៃ $Q$ ដើម្បីឱ្យផលបូកប្រវែង $PQ+QR$ មានតម្លៃអប្បបរមា។ ¦ Take a point $R(-2t,\ t,\ t)$ on the line $\ell$ and a point $Q$ in the plane $\alpha$. In terms of $t$, find the coordinates of $Q$ so that the sum of lengths $PQ+QR$ is smallest.
- ចូររកសំណុំចំណុច $Q$ កាលណាចំណុច $R$ ចល័តនៅលើបន្ទាត់ $\ell$។ ¦ Find the set of the points $Q$ when the point $R$ moves on the line $\ell$.
* នៅក្នុងគូប $ABCD-EFGH$ តាង $AB=1$ , $\ov{AB}=\v{b}$ , $\ov{AD}=\v{d}$ និង $\ov{AE}=\v{e}$។ តាង $P$ ជាចំណុចនៅលើអង្កត់ $DF$ ដែល $DF\perp AP$ និង $R$ ជាចំណុចប្រសព្វរវាងបន្លាយនៃ $AP$ និងប្លង់ $CDHG$។ ¦ In a cube $ABCD-EFGH$ let $AB=1$ , $\ov{AB}=\v{b}$ , $\ov{AD}=\v{d}$ and $\ov{AE}=\v{e}$. Let $P$ be the point on the segment $DF$ with $DF\perp AP$, and $R$ the point where $AP$ extended meets the plane $CDHG$.
- រក $\ov{AP}$ ជាអនុគមន៍នៃ $\v{b}$ , $\v{d}$ និង $\v{e}$ ¦ Find $\ov{AP}$ in terms of $\v{b}$ , $\v{d}$ and $\v{e}$
- រក $\ov{AR}$ ជាអនុគមន៍នៃ $\v{b}$ , $\v{d}$ និង $\v{e}$។ ¦ Find $\ov{AR}$ in terms of $\v{b}$ , $\v{d}$ and $\v{e}$.
* នៅក្នុងចតុមុខនិយ័ត ដែលជ្រុងរបស់វាមានប្រវែងស្មើនឹង $1$ ឯកតា។ តាង $D$ និង $E$ ជាចំណុចឋិតនៅលើជ្រុង $OA$ និង $BC$ ដែល $OD:DA=2:1$ និង $BE:EC=2:1$ រៀងគ្នា។ ¦ In a regular tetrahedron the edges have length $1$ unit. Let $D$ and $E$ be the points on the edges $OA$ and $BC$ with $OD:DA=2:1$ and $BE:EC=2:1$.
p រកផ្ទៃក្រឡាត្រីកោណ $ODE$។ ¦ Find the area of the triangle $ODE$.
* តាង $\ell$ ជាបន្ទាត់ដែលកាត់តាមពីរចំណុច $A(4,\ 1,\ 2)$ និង $B(6,\ 3,\ 3)$ ហើយ $\alpha$ ជាប្លង់ដែលកាត់តាមចំណុច $O(0,\ 0,\ 0)$ , $C(1,\ 1,\ 1)$ និង $D(2,\ 5,\ 3)$។ តាង $P$ ជាចំណុចប្រសព្វរវាងបន្ទាត់ $\ell$ និងប្លង់ $\alpha$។ ¦ Let $\ell$ be the line through the two points $A(4,\ 1,\ 2)$ and $B(6,\ 3,\ 3)$, and $\alpha$ the plane through the points $O(0,\ 0,\ 0)$ , $C(1,\ 1,\ 1)$ and $D(2,\ 5,\ 3)$. Let $P$ be the point where the line $\ell$ meets the plane $\alpha$.
- រកកូអរដោនេនៃចំណុច $P$។ ¦ Find the coordinates of the point $P$.
- រកសមីការបន្ទាត់ $m$ នៅក្នុងប្លង់ $\alpha$ ដែលកាត់តាមចំណុច $P$ ហើយកែងនឹងបន្ទាត់ $\ell$។ ¦ Find the equation of the line $m$ in the plane $\alpha$ that passes through the point $P$ and is perpendicular to the line $\ell$.
`({f1,f2,f3,f4,f5,f6,f7}));
}

;
/* ---------- Answers to grade 12, chapter 7 lesson 2 and the exercises of chapter 7, book 12a pages 186-200 ---------- */
answers('g12-planes-intersection',MA`
do
*
- $x=t$ , $y=2t$ , $z=3t$ ($t\in\mathbb{R}$)
- $\v{u}=(2,\ 4,\ -2)$៖ $x=-2+2t$ , $y=4t$ , $z=3-2t$ ($t\in\mathbb{R}$) ¦ $\v{u}=(2,\ 4,\ -2)$: $x=-2+2t$ , $y=4t$ , $z=3-2t$ ($t\in\mathbb{R}$)
- បន្ទាត់ដែលឱ្យមានវ៉ិចទ័រប្រាប់ទិស $(3,\ -2,\ 1)$៖ $x=1+3t$ , $y=-2t$ , $z=1+t$ ($t\in\mathbb{R}$) ¦ The given line has the direction vector $(3,\ -2,\ 1)$: $x=1+3t$ , $y=-2t$ , $z=1+t$ ($t\in\mathbb{R}$)
*
L \ov{AB}=(-2,\ -3,\ 4) ; \ov{AC}=(0,\ -4,\ 5) ; \ov{AB}\times\ov{AC}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\-2&-3&4\\0&-4&5\end{vmatrix} ; \small=(-15+16)\v{i}-(-10-0)\v{j}+(8-0)\v{k} ; =\v{i}+10\v{j}+8\v{k}
p វ៉ិចទ័រណរម៉ាល់ $\v{n}=(1,\ 10,\ 8)$ និងចំណុច $A(3,\ 2,\ -1)$៖ ¦ Normal vector $\v{n}=(1,\ 10,\ 8)$ and point $A(3,\ 2,\ -1)$:
L (x-3)+10(y-2)+8(z+1)=0
l ដូចនេះ សមីការប្លង់គឺ $x+10y+8z-15=0$។ ¦ So the equation of the plane is $x+10y+8z-15=0$.
*
k1 $\ov{AB}=(-6,\ -9,\ -12)$ , $\ov{AC}=(-3,\ -1,\ -1)$
L \ov{AB}\times\ov{AC} ; =(9-12)\v{i}-(6-36)\v{j} ; \quad+(6-27)\v{k} ; =-3\v{i}+30\v{j}-21\v{k} ; =-3(\v{i}-10\v{j}+7\v{k})
p យក $\v{n}=(1,\ -10,\ 7)$ និងចំណុច $A$៖ ¦ Take $\v{n}=(1,\ -10,\ 7)$ and the point $A$:
L (x-3)-10(y-2)+7(z-4)=0
l ដូចនេះ $x-10y+7z-11=0$។ ¦ So $x-10y+7z-11=0$.
k2 $\ov{n_1}=(3,\ -1,\ 2)$ , $\ov{n_2}=(6,\ -2,\ 4)$
l $\ov{n_2}=2\ov{n_1}$ នោះប្លង់ទាំងពីរស្របគ្នា។ ¦ $\ov{n_2}=2\ov{n_1}$, so the two planes are parallel.
p សមីការ $\alpha_2$ អាចសរសេរ $3x-y+2z=-2$ ខុសពី $\alpha_1:\ 3x-y+2z=0$ ដូចនេះប្លង់ទាំងពីរមិនត្រួតគ្នា។ ¦ The equation of $\alpha_2$ can be written $3x-y+2z=-2$, different from $\alpha_1:\ 3x-y+2z=0$, so the planes are not the same.
l ដូចនេះ ប្លង់ទាំងពីរគ្មានចំណុចរួម ហើយគ្មានបន្ទាត់ប្រសព្វ $L$ ទេ (លំហាត់ក្នុងសៀវភៅមានកំហុស)។ ¦ So the two planes have no common point and there is no line $L$ (the exercise in the book has a mistake).
*
k1 
L PQ=\sqrt{(-6)^2+8^2+2^2} ; =\sqrt{104}=2\sqrt{26}\approx10.20
k2 
L MQ=\sqrt{1^2+3^2+(-3)^2} ; =\sqrt{19}\approx4.36
k3 
L RS=\sqrt{2^2+(-7)^2+3^2} ; =\sqrt{62}\approx7.87
*
k1 
L \small(x^2-2x+1)+(y^2+6y+9) ; \small\quad+(z^2+8z+16)-26+1=0 ; \small(x-1)^2+(y+3)^2+(z+4)^2=25
l ដូចនេះ $C(1,\ -3,\ -4)$ និង $r=5$។ ¦ So $C(1,\ -3,\ -4)$ and $r=5$.
k2 ស្វ៊ែប៉ះប្លង់ $xoy$ , $yoz$ , $zox$ ហើយកូអរដោនេផ្ចិតវិជ្ជមាន នោះ $C(r,\ r,\ r)$ , $r\gt0$។ ¦ The sphere touches the planes $xoy$ , $yoz$ , $zox$ and its centre has positive coordinates, so $C(r,\ r,\ r)$ , $r\gt0$.
p ចម្ងាយពី $C$ ទៅប្លង់ $\alpha$ ស្មើ $r$៖ ¦ The distance from $C$ to the plane $\alpha$ is $r$:
L \frac{|r+2r-2r-3|}{\sqrt{1+4+4}}=r ; |r-3|=3r
l $r-3=3r$ ឱ្យ $r=-\frac{3}{2}$ (មិនយក) ¦ $r-3=3r$ gives $r=-\frac{3}{2}$ (rejected)
l $3-r=3r$ ឱ្យ $r=\frac{3}{4}$ ¦ $3-r=3r$ gives $r=\frac{3}{4}$
p ដូចនេះ សមីការស្វ៊ែ $S$ គឺ ¦ So the equation of the sphere $S$ is
L \footnotesize\left(x-\frac{3}{4}\right)^2+\left(y-\frac{3}{4}\right)^2+\left(z-\frac{3}{4}\right)^2=\frac{9}{16}
*
k1 
L D=\frac{|0+0+0-12|}{\sqrt{4+9+1}}=\frac{12}{\sqrt{14}} ; =\frac{6\sqrt{14}}{7}\approx3.21
k2 
L D=\frac{|2\times1-2+3-4|}{\sqrt{4+1+1}}=\frac{1}{\sqrt6} ; =\frac{\sqrt6}{6}\approx0.41
k3 យកចំណុច $(10,\ 0,\ 0)$ នៅក្នុង $\alpha_1$ ហើយ $\alpha_2:\ x-3y+4z-6=0$ ¦ Take the point $(10,\ 0,\ 0)$ in $\alpha_1$, and $\alpha_2:\ x-3y+4z-6=0$
L D=\frac{|10-0+0-6|}{\sqrt{1+9+16}}=\frac{4}{\sqrt{26}} ; =\frac{2\sqrt{26}}{13}\approx0.78
*
k1 យក $t=0$៖ $P(-2,\ 3,\ 1)$ និង $\v{u}=(4,\ 0,\ -1)$ ¦ Take $t=0$: $P(-2,\ 3,\ 1)$ and $\v{u}=(4,\ 0,\ -1)$
L \ov{PA}=(12,\ 0,\ -3)=3\v{u} ; \ov{PA}\times\v{u}=\v{0}
l ដូចនេះ $D=0$៖ ចំណុច $A$ នៅលើបន្ទាត់ $L$ (ត្រង់ $t=3$)។ ¦ So $D=0$: the point $A$ is on the line $L$ (at $t=3$).
k2 $L_1$ កាត់តាម $P_1(0,\ 0,\ 0)$ , $\ov{u_1}=(1,\ 2,\ 3)$ ហើយ $L_2$ កាត់តាម $P_2(1,\ 4,\ -1)$ , $\ov{u_2}=(-1,\ 1,\ 1)$ ¦ $L_1$ passes through $P_1(0,\ 0,\ 0)$ , $\ov{u_1}=(1,\ 2,\ 3)$ and $L_2$ passes through $P_2(1,\ 4,\ -1)$ , $\ov{u_2}=(-1,\ 1,\ 1)$
p វ៉ិចទ័រ $\v{n}=\ov{u_1}\times\ov{u_2}$ កែងនឹងបន្ទាត់ទាំងពីរ។ ប្លង់ដែលមាន $L_2$ និងស្របនឹង $L_1$ មានវ៉ិចទ័រណរម៉ាល់ $\v{n}$ ហើយចម្ងាយរវាងបន្ទាត់គឺចម្ងាយពី $P_1$ ទៅប្លង់នោះ៖ ¦ The vector $\v{n}=\ov{u_1}\times\ov{u_2}$ is perpendicular to both lines. The plane that contains $L_2$ and is parallel to $L_1$ has the normal vector $\v{n}$, and the distance between the lines is the distance from $P_1$ to that plane:
L \small\v{n}=(2-3)\v{i}-(1+3)\v{j}+(1+2)\v{k} ; =(-1,\ -4,\ 3) ; \ov{P_1P_2}\cdot\v{n}=-1-16-3=-20 ; D=\frac{|\ov{P_1P_2}\cdot\v{n}|}{|\v{n}|}=\frac{20}{\sqrt{26}} ; =\frac{10\sqrt{26}}{13}\approx3.92
k3 $P_1(0,\ 2,\ -1)$ , $\ov{u_1}=(3,\ -1,\ 1)$ និង $P_2(1,\ -2,\ -3)$ , $\ov{u_2}=(4,\ 1,\ -3)$ ¦ $P_1(0,\ 2,\ -1)$ , $\ov{u_1}=(3,\ -1,\ 1)$ and $P_2(1,\ -2,\ -3)$ , $\ov{u_2}=(4,\ 1,\ -3)$
L \small\v{n}=(3-1)\v{i}-(-9-4)\v{j}+(3+4)\v{k} ; =(2,\ 13,\ 7) ; \ov{P_1P_2}=(1,\ -4,\ -2) ; \ov{P_1P_2}\cdot\v{n}=2-52-14=-64 ; D=\frac{64}{\sqrt{4+169+49}}=\frac{64}{\sqrt{222}} ; =\frac{32\sqrt{222}}{111}\approx4.30
q
*
k1 
l $x=t$ , $y=2t$ , $z=3t$
L x=\frac{y}{2}=\frac{z}{3}
k2 
l $x=-2t$ , $y=\frac{5}{2}t$ , $z=t$
L \frac{x}{-2}=\frac{2y}{5}=z
k3 
l $x=-2+2t$ , $y=4t$ , $z=3-2t$
L \frac{x+2}{2}=\frac{y}{4}=\frac{z-3}{-2}
k4 $\v{u}=(6,\ 3,\ 0)$
l $x=-2+6t$ , $y=3t$ , $z=3$
l ដោយ $c=0$ សមីការឆ្លុះគឺ $\frac{x+2}{6}=\frac{y}{3}$ និង $z=3$។ ¦ Since $c=0$, the symmetric equations are $\frac{x+2}{6}=\frac{y}{3}$ and $z=3$.
k5 វ៉ិចទ័រប្រាប់ទិស $(3,\ -2,\ 1)$ ¦ direction vector $(3,\ -2,\ 1)$
l $x=1+3t$ , $y=-2t$ , $z=1+t$
L \frac{x-1}{3}=\frac{y}{-2}=z-1
k6 វ៉ិចទ័រប្រាប់ទិស $(3,\ -2,\ 1)$ ¦ direction vector $(3,\ -2,\ 1)$
l $x=-3+3t$ , $y=5-2t$ , $z=4+t$
L \frac{x+3}{3}=\frac{y-5}{-2}=z-4
*
k1 $\frac{2}{2}=1$ នោះ ¦ $\frac{2}{2}=1$, so
L \ov{AB}=\left(-\frac{17}{3},\ 4,\ -1\right)
l យក $\v{u}=-3\ov{AB}=(17,\ -12,\ 3)$ ¦ Take $\v{u}=-3\ov{AB}=(17,\ -12,\ 3)$
l $x=5+17t$ , $y=-3-12t$ , $z=2+3t$
L \frac{x-5}{17}=\frac{y+3}{-12}=\frac{z-2}{3}
k2 $\ov{PQ}=(0,\ 3,\ -3)$ យក $\v{u}=(0,\ 1,\ -1)$ ¦ $\ov{PQ}=(0,\ 3,\ -3)$, take $\v{u}=(0,\ 1,\ -1)$
l $x=1$ , $y=t$ , $z=1-t$
l សមីការឆ្លុះ៖ $x=1$ និង $y=\frac{z-1}{-1}$ ¦ Symmetric equations: $x=1$ and $y=\frac{z-1}{-1}$
*
k1 បន្ទាត់ស្របនឹងប្លង់ទាំងពីរ នោះវាស្របនឹងបន្ទាត់ប្រសព្វរបស់ប្លង់ គឺអ័ក្ស $z$៖ $\v{u}=(0,\ 0,\ 1)$ ¦ The line is parallel to both planes, so it is parallel to the line where they meet, the $z$ axis: $\v{u}=(0,\ 0,\ 1)$
l $x=2$ , $y=3$ , $z=4+t$
k2 វ៉ិចទ័រណរម៉ាល់នៃប្លង់ជាវ៉ិចទ័រប្រាប់ទិស៖ $\v{u}=(3,\ 2,\ -1)$ ¦ The normal vector of the plane is a direction vector: $\v{u}=(3,\ 2,\ -1)$
l $x=2+3t$ , $y=3+2t$ , $z=4-t$
*
k1 $\v{v}=(4,\ 0,\ -1)$
l $(i)$ $x=2+4t$ , $y=3$ , $z=-t$
l $(ii)$ $x=-6+4t$ , $y=3$ , $z=2-t$
l $(iii)$ $x=2+4t$ , $y=1$ , $z=-t$
l $(iv)$ $x=6+4t$ , $y=3$ , $z=-2-t$
k2 $\v{u}=(2,\ 2,\ 1)$
l $(i)$ $x=4+2t$ , $y=1+2t$ , $z=-2+t$
l $(ii)$ $x=\frac{5}{2}+2t$ , $y=\frac{1}{2}+2t$ , $z=-\frac{11}{4}+t$
l $(iii)$ $x=2+2t$ , $y=3+2t$ , $z=4+t$
k3 គូប្លង់ទី $1$៖ ¦ Pair of planes $1$:
L \ov{n_1}\times\ov{n_2}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\1&-3&4\\2&-1&1\end{vmatrix} ; =\v{i}+7\v{j}+5\v{k}
l យក $y=0$៖ $x+4z=10$ និង $2x+z=-1$ ឱ្យ $x=-2$ , $z=3$ ¦ Take $y=0$: $x+4z=10$ and $2x+z=-1$ give $x=-2$ , $z=3$
l ដូចនេះ $x=-2+t$ , $y=7t$ , $z=3+5t$ ¦ So $x=-2+t$ , $y=7t$ , $z=3+5t$
p គូប្លង់ទី $2$៖ ¦ Pair of planes $2$:
L \ov{n_1}\times\ov{n_2}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\3&2&-1\\5&1&-1\end{vmatrix} ; =-\v{i}-2\v{j}-7\v{k}
l យក $\v{u}=(1,\ 2,\ 7)$។ បើ $x=0$៖ $2y-z=7$ និង $y-z=4$ ឱ្យ $y=3$ , $z=-1$ ¦ Take $\v{u}=(1,\ 2,\ 7)$. If $x=0$: $2y-z=7$ and $y-z=4$ give $y=3$ , $z=-1$
l ដូចនេះ $x=t$ , $y=3+2t$ , $z=-1+7t$ ¦ So $x=t$ , $y=3+2t$ , $z=-1+7t$
*
l $A$ : $1(x-2)=0$ គឺ $x-2=0$ ¦ $A$ : $1(x-2)=0$, that is $x-2=0$
l $B$ : $1(z+3)=0$ គឺ $z+3=0$ ¦ $B$ : $1(z+3)=0$, that is $z+3=0$
l $C$ : $2(x-3)+3(y-2)-(z-2)=0$ គឺ $2x+3y-z-10=0$ ¦ $C$ : $2(x-3)+3(y-2)-(z-2)=0$, that is $2x+3y-z-10=0$
l $D$ : $-3x+2z=0$
p ចំពោះ $E$ និង $F$ ប្លង់កែងនឹងបន្ទាត់ដែលឱ្យ នោះវ៉ិចទ័រប្រាប់ទិសនៃបន្ទាត់ជាវ៉ិចទ័រណរម៉ាល់។ ¦ For $E$ and $F$ the plane is perpendicular to the given line, so the direction vector of the line is the normal vector.
l $E$ : $\v{n}=(-1,\ 1,\ -2)$ ឱ្យ $-x+y-2(z-6)=0$ គឺ $x-y+2z-12=0$ ¦ $E$ : $\v{n}=(-1,\ 1,\ -2)$ gives $-x+y-2(z-6)=0$, that is $x-y+2z-12=0$
l $F$ : $\v{n}=(4,\ 1,\ -3)$ ឱ្យ $4(x-3)+(y-2)-3(z-2)=0$ គឺ $4x+y-3z-8=0$ ¦ $F$ : $\v{n}=(4,\ 1,\ -3)$ gives $4(x-3)+(y-2)-3(z-2)=0$, that is $4x+y-3z-8=0$
*
k1 $\ov{AB}=(1,\ 2,\ 3)$ , $\ov{AC}=(-2,\ 3,\ 3)$
L \ov{AB}\times\ov{AC} ; \small=(6-9)\v{i}-(3+6)\v{j}+(3+4)\v{k} ; =(-3,\ -9,\ 7)
l ដូចនេះ $3x+9y-7z=0$ ¦ So $3x+9y-7z=0$
k2 $\ov{AB}=(1,\ 1,\ 4)$ , $\ov{AC}=(-1,\ -4,\ 2)$
L \ov{AB}\times\ov{AC} ; \small=(2+16)\v{i}-(2+4)\v{j}+(-4+1)\v{k} ; =(18,\ -6,\ -3)=3(6,\ -2,\ -1) ; 6(x-1)-2(y-2)-(z+3)=0
l ដូចនេះ $6x-2y-z-5=0$ ¦ So $6x-2y-z-5=0$
k3 $\ov{AB}=(2,\ 0,\ -2)$ , $\ov{AC}=(-2,\ -4,\ -1)$
L \ov{AB}\times\ov{AC} ; \small=(0-8)\v{i}-(-2-4)\v{j}+(-8-0)\v{k} ; =(-8,\ 6,\ -8)=-2(4,\ -3,\ 4) ; 4(x-1)-3(y-2)+4(z-3)=0
l ដូចនេះ $4x-3y+4z-10=0$ ¦ So $4x-3y+4z-10=0$
k4 ប្លង់ $yoz$ មានវ៉ិចទ័រណរម៉ាល់ $\v{i}$៖ $x-2=0$ ¦ The plane $yoz$ has the normal vector $\v{i}$: $x-2=0$
k5 ប្លង់ $xoz$ មានវ៉ិចទ័រណរម៉ាល់ $\v{j}$៖ $y-2=0$ ¦ The plane $xoz$ has the normal vector $\v{j}$: $y-2=0$
*
p បន្ទាត់ទីមួយ៖ $P(1,\ 4,\ 0)$ , $\v{u}=(-2,\ 1,\ 1)$។ បន្ទាត់ទីពីរ៖ $Q(2,\ 1,\ 2)$ , $\v{v}=(-3,\ 4,\ -1)$។ ¦ First line: $P(1,\ 4,\ 0)$ , $\v{u}=(-2,\ 1,\ 1)$. Second line: $Q(2,\ 1,\ 2)$ , $\v{v}=(-3,\ 4,\ -1)$.
L \v{u}\times\v{v} ; \small=(-1-4)\v{i}-(2+3)\v{j}+(-8+3)\v{k} ; =(-5,\ -5,\ -5)
p យក $\v{n}=(1,\ 1,\ 1)$។ ដោយ $\ov{PQ}\cdot\v{n}=1-3+2=0$ បន្ទាត់ទាំងពីរនៅក្នុងប្លង់តែមួយ។ ¦ Take $\v{n}=(1,\ 1,\ 1)$. Since $\ov{PQ}\cdot\v{n}=1-3+2=0$, the two lines are in one plane.
L (x-1)+(y-4)+z=0
l ដូចនេះ $x+y+z-5=0$។ ¦ So $x+y+z-5=0$.
*
p បន្ទាត់កាត់តាម $P(0,\ 4,\ 0)$ និងមាន $\v{u}=(2,\ -1,\ 1)$ ហើយ $\ov{PA}=(2,\ -2,\ 1)$ ¦ The line passes through $P(0,\ 4,\ 0)$ with $\v{u}=(2,\ -1,\ 1)$, and $\ov{PA}=(2,\ -2,\ 1)$
L \v{u}\times\ov{PA} ; \small=(-1+2)\v{i}-(2-2)\v{j}+(-4+2)\v{k} ; =(1,\ 0,\ -2) ; (x-0)+0(y-4)-2(z-0)=0
l ដូចនេះ $x-2z=0$។ ¦ So $x-2z=0$.
*
k1 $\ov{n_1}=(5,\ -3,\ 1)$ , $\ov{n_2}=(1,\ 4,\ 7)$
l $\ov{n_1}\cdot\ov{n_2}=5-12+7=0$ នោះ $\theta=90^\circ$ ¦ $\ov{n_1}\cdot\ov{n_2}=5-12+7=0$, so $\theta=90^\circ$
k2 $\ov{n_1}=(3,\ 1,\ -4)$ , $\ov{n_2}=(-9,\ -3,\ 12)$
l $\ov{n_2}=-3\ov{n_1}$ នោះប្លង់ទាំងពីរស្របគ្នា៖ $\theta=0^\circ$ ¦ $\ov{n_2}=-3\ov{n_1}$, so the planes are parallel: $\theta=0^\circ$
k3 $\ov{n_1}=(1,\ -3,\ 6)$ , $\ov{n_2}=(5,\ 1,\ -1)$
L \cos\theta=\frac{|5-3-6|}{\sqrt{46}\sqrt{27}}=\frac{4}{\sqrt{1242}} ; \cos\theta\approx0.1135 ; \theta\approx83.48^\circ
*
k1 
L \ov{n_1}\times\ov{n_2}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\3&2&-1\\1&-4&2\end{vmatrix} ; =-7\v{j}-14\v{k}
l យក $\v{u}=(0,\ 1,\ 2)$។ ¦ Take $\v{u}=(0,\ 1,\ 2)$.
p គុណសមីការទីមួយនឹង $2$ រួចបូក៖ $7x=14$ នោះ $x=2$ និង $2y-z=1$។ បើ $y=0$ នោះ $z=-1$។ ¦ Multiply the first equation by $2$ and add: $7x=14$, so $x=2$ and $2y-z=1$. If $y=0$, then $z=-1$.
l ដូចនេះ $x=2$ , $y=t$ , $z=-1+2t$ ¦ So $x=2$ , $y=t$ , $z=-1+2t$
k2 
L \ov{n_1}\times\ov{n_2}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\1&-3&6\\5&1&-1\end{vmatrix} ; =-3\v{i}+31\v{j}+16\v{k}
l បើ $z=0$៖ $x-3y=4$ និង $5x+y=4$ ឱ្យ $x=1$ , $y=-1$ ¦ If $z=0$: $x-3y=4$ and $5x+y=4$ give $x=1$ , $y=-1$
l ដូចនេះ $x=1-3t$ , $y=-1+31t$ , $z=16t$ ¦ So $x=1-3t$ , $y=-1+31t$ , $z=16t$
*
k1 យក $Q(10,\ 3,\ -2)$ , $P(-2,\ 3,\ 1)$ , $\v{u}=(4,\ 0,\ -1)$ ¦ Take $Q(10,\ 3,\ -2)$ , $P(-2,\ 3,\ 1)$ , $\v{u}=(4,\ 0,\ -1)$
l $\ov{PQ}=(12,\ 0,\ -3)=3\v{u}$ នោះ $D=0$ (ចំណុចនៅលើបន្ទាត់) ¦ $\ov{PQ}=(12,\ 0,\ -3)=3\v{u}$, so $D=0$ (the point is on the line)
k2 យក $Q(4,\ 1,\ -2)$ , $P(2,\ 0,\ -3)$ , $\v{u}=(2,\ 2,\ 1)$ ¦ Take $Q(4,\ 1,\ -2)$ , $P(2,\ 0,\ -3)$ , $\v{u}=(2,\ 2,\ 1)$
L \ov{PQ}=(2,\ 1,\ 1) ; \ov{PQ}\times\v{u} ; \small=(1-2)\v{i}-(2-2)\v{j}+(4-2)\v{k} ; =(-1,\ 0,\ 2) ; D=\frac{\sqrt{1+0+4}}{\sqrt{4+4+1}}=\frac{\sqrt5}{3}\approx0.75
*
p តាង $\ov{OA}=\v{a}$ , $\ov{OB}=\v{b}$ , $\ov{OC}=\v{c}$។ គេបាន ¦ Let $\ov{OA}=\v{a}$ , $\ov{OB}=\v{b}$ , $\ov{OC}=\v{c}$. We get
L \ov{OE}=\frac{1}{2}\v{a}+\frac{1}{2}\v{b} ; \ov{OF}=\frac{2}{3}\v{c} ; \ov{OP}=\frac{1}{2}\v{a} ; \ov{OQ}=(1-t)\v{b}+t\v{c}
p ចំណុចនៅលើ $PQ$ និងចំណុចនៅលើ $EF$ ($\lambda$ និង $\mu$ ពី $0$ ដល់ $1$)៖ ¦ A point of $PQ$ and a point of $EF$ ($\lambda$ and $\mu$ from $0$ to $1$):
L \frac{1-\lambda}{2}\v{a}+\lambda(1-t)\v{b}+\lambda t\v{c} ; \frac{1-\mu}{2}\v{a}+\frac{1-\mu}{2}\v{b}+\frac{2\mu}{3}\v{c}
p $\v{a}$ , $\v{b}$ , $\v{c}$ មិននៅក្នុងប្លង់តែមួយ នោះមេគុណត្រូវស្មើគ្នា៖ ¦ $\v{a}$ , $\v{b}$ , $\v{c}$ are not in one plane, so the coefficients must be equal:
l $\frac{1-\lambda}{2}=\frac{1-\mu}{2}$ នោះ $\lambda=\mu$ ¦ $\frac{1-\lambda}{2}=\frac{1-\mu}{2}$, so $\lambda=\mu$
l $\lambda t=\frac{2\lambda}{3}$ នោះ $t=\frac{2}{3}$ ¦ $\lambda t=\frac{2\lambda}{3}$, so $t=\frac{2}{3}$
l $\frac{\lambda}{3}=\frac{1-\lambda}{2}$ នោះ $\lambda=\frac{3}{5}$ (នៅចន្លោះ $0$ និង $1$) ¦ $\frac{\lambda}{3}=\frac{1-\lambda}{2}$, so $\lambda=\frac{3}{5}$ (between $0$ and $1$)
l ដូចនេះ $t=\frac{2}{3}$។ ¦ So $t=\frac{2}{3}$.
*
p តាង $\ov{OA}=\v{a}$ , $\ov{OB}=\v{b}$ , $\ov{OC}=\v{c}$ នោះ $\ov{OM}=\frac{1}{2}\v{a}$ , $\ov{ON}=\frac{1}{2}(\v{b}+\v{c})$ ¦ Let $\ov{OA}=\v{a}$ , $\ov{OB}=\v{b}$ , $\ov{OC}=\v{c}$. Then $\ov{OM}=\frac{1}{2}\v{a}$ , $\ov{ON}=\frac{1}{2}(\v{b}+\v{c})$
k1 បើ $\beta=\gamma$ នោះ ¦ If $\beta=\gamma$, then
L \ov{OR}=\alpha\v{a}+\beta(\v{b}+\v{c}) ; =2\alpha\ov{OM}+2\beta\ov{ON}
p ដោយ $\alpha+\beta=\frac{1}{2}$ គេបាន $2\alpha=1-2\beta$ ¦ Since $\alpha+\beta=\frac{1}{2}$, we have $2\alpha=1-2\beta$
L \ov{OR}=\ov{OM}+2\beta(\ov{ON}-\ov{OM}) ; \ov{MR}=2\beta\ov{MN}
l ដូចនេះ $R$ នៅលើបន្ទាត់ $MN$។ ¦ So $R$ is on the line $MN$.
k2 
L \ov{OP}=(1-s)\v{a}+s\v{b} ; \ov{OQ}=t\v{c}
p ចំណុច $R$ នៅលើ $PQ$៖ ¦ A point $R$ of $PQ$:
L \ov{OR}=(1-k)\ov{OP}+k\ov{OQ} ; \small=(1-k)(1-s)\v{a}+(1-k)s\v{b}+kt\v{c}
p ចំណុចនៅលើ $MN$ គឺជាចំណុចដែល $\alpha+\beta=\frac{1}{2}$ និង $\beta=\gamma$ (សំណួរ ក និងច្រាសមកវិញ ព្រោះ $\ov{OM}+k'\ov{MN}$ មានមេគុណ $\frac{1-k'}{2}$ , $\frac{k'}{2}$ , $\frac{k'}{2}$)។ នាំឱ្យ ¦ The points of $MN$ are exactly the points with $\alpha+\beta=\frac{1}{2}$ and $\beta=\gamma$ (part a, and conversely, because $\ov{OM}+k'\ov{MN}$ has the coefficients $\frac{1-k'}{2}$ , $\frac{k'}{2}$ , $\frac{k'}{2}$). So
l $(1-k)(1-s)+(1-k)s=\frac{1}{2}$ នោះ $1-k=\frac{1}{2}$ , $k=\frac{1}{2}$ ¦ $(1-k)(1-s)+(1-k)s=\frac{1}{2}$, so $1-k=\frac{1}{2}$ , $k=\frac{1}{2}$
l $(1-k)s=kt$ នោះ $s=t$ ¦ $(1-k)s=kt$, so $s=t$
p ច្រាសមកវិញ បើ $s=t$ នោះចំណុចដែល $k=\frac{1}{2}$ នៅលើបន្ទាត់ទាំងពីរ។ ¦ Conversely, if $s=t$, the point with $k=\frac{1}{2}$ is on both lines.
l ដូចនេះ លក្ខខណ្ឌចាំបាច់និងគ្រប់គ្រាន់គឺ $s=t$។ ¦ So the necessary and sufficient condition is $s=t$.
*
p តាង $\ov{AB}=\v{b}$ , $\ov{AC}=\v{c}$ , $\ov{AD}=\v{d}$។ $CE:ED=1:2$ និង $\ov{AF}=\frac{1}{m}\v{d}$ ($m\ge1$ ព្រោះ $F$ នៅលើ $AD$) ¦ Let $\ov{AB}=\v{b}$ , $\ov{AC}=\v{c}$ , $\ov{AD}=\v{d}$. $CE:ED=1:2$ and $\ov{AF}=\frac{1}{m}\v{d}$ ($m\ge1$ because $F$ is on $AD$)
k1 
L \ov{AE}=\frac{2\v{c}+\v{d}}{3} ; \ov{AG}=k\ov{AE}=\frac{2k}{3}\v{c}+\frac{k}{3}\v{d}
p $G$ នៅលើ $CF$ ហើយ $\v{d}=m\ov{AF}$ នោះ $\ov{AG}=\frac{2k}{3}\ov{AC}+\frac{km}{3}\ov{AF}$ មានផលបូកមេគុណស្មើ $1$៖ ¦ $G$ is on $CF$ and $\v{d}=m\ov{AF}$, so in $\ov{AG}=\frac{2k}{3}\ov{AC}+\frac{km}{3}\ov{AF}$ the coefficients add up to $1$:
L \frac{2k}{3}+\frac{km}{3}=1 ; k=\frac{3}{m+2}
l ដូចនេះ $\ov{AG}=\frac{2}{m+2}\ov{AC}+\frac{1}{m+2}\ov{AD}$ គឺ $\alpha=\frac{2}{m+2}$ , $\beta=\frac{1}{m+2}$ ¦ So $\ov{AG}=\frac{2}{m+2}\ov{AC}+\frac{1}{m+2}\ov{AD}$, that is $\alpha=\frac{2}{m+2}$ , $\beta=\frac{1}{m+2}$
k2 តាង $u=\frac{1}{m+2}$ នោះ $\ov{BG}=u(2\v{c}+\v{d})-\v{b}$ ¦ Let $u=\frac{1}{m+2}$. Then $\ov{BG}=u(2\v{c}+\v{d})-\v{b}$
l ជ្រុងស្មើ $1$ នោះ $\v{b}\cdot\v{c}=\v{c}\cdot\v{d}=\v{b}\cdot\v{d}=\frac{1}{2}$ ¦ The edges are $1$, so $\v{b}\cdot\v{c}=\v{c}\cdot\v{d}=\v{b}\cdot\v{d}=\frac{1}{2}$
L |2\v{c}+\v{d}|^2=4+4\times\frac{1}{2}+1=7 ; (2\v{c}+\v{d})\cdot\v{b}=1+\frac{1}{2}=\frac{3}{2} ; BG^2=7u^2-3u+1 ; =7\left(u-\frac{3}{14}\right)^2+\frac{19}{28}
l $BG$ អប្បបរមាពេល $u=\frac{3}{14}$៖ $m+2=\frac{14}{3}$ ¦ $BG$ is smallest when $u=\frac{3}{14}$: $m+2=\frac{14}{3}$
l ដូចនេះ $m=\frac{8}{3}$ (បំពេញលក្ខខណ្ឌ $m\ge1$)។ ¦ So $m=\frac{8}{3}$ (it satisfies $m\ge1$).
qc
*
p មុខទាំងអស់ជាត្រីកោណសម័ង្សជ្រុង $1$ នោះ $\v{a}\cdot\v{b}=\v{b}\cdot\v{c}=\v{a}\cdot\v{c}=\frac{1}{2}$ ¦ All faces are equilateral triangles with side $1$, so $\v{a}\cdot\v{b}=\v{b}\cdot\v{c}=\v{a}\cdot\v{c}=\frac{1}{2}$
k1 
L \ov{NM}=\frac{\v{a}+\v{b}-\v{c}}{2} ; \ov{NB}=\v{b}-\frac{1}{2}\v{c} ; \ov{NM}\cdot\ov{NB} ; \small=\frac{1}{2}\left[\v{a}\cdot\v{b}-\frac{1}{2}\v{a}\cdot\v{c}+|\v{b}|^2\right. ; \small\quad\left.-\frac{3}{2}\v{b}\cdot\v{c}+\frac{1}{2}|\v{c}|^2\right] ; =\frac{1}{2}\left[\frac{1}{2}-\frac{1}{4}+1-\frac{3}{4}+\frac{1}{2}\right] ; =\frac{1}{2}
k2 
L |\ov{NM}|^2=\frac{1}{4}(3+1-1-1)=\frac{1}{2} ; |\ov{NM}|=\frac{\sqrt2}{2} ; |\ov{NB}|=\frac{\sqrt3}{2}
L \cos\theta=\frac{\ov{NM}\cdot\ov{NB}}{|\ov{NM}||\ov{NB}|} ; =\frac{1}{2}\div\frac{\sqrt6}{4}=\frac{2}{\sqrt6}=\frac{\sqrt6}{3}
*
k1 
L \ov{OP}=\frac{1}{3}\v{a} ; \ov{OQ}=\frac{2}{3}\v{b} ; \ov{OR}=\frac{3}{4}\v{c}
L \ov{PQ}=\ov{OQ}-\ov{OP}=\frac{2}{3}\v{b}-\frac{1}{3}\v{a} ; \ov{PR}=\ov{OR}-\ov{OP}=\frac{3}{4}\v{c}-\frac{1}{3}\v{a}
k2 $\v{a}\cdot\v{b}=\v{b}\cdot\v{c}=\v{a}\cdot\v{c}=\frac{1}{2}$
L \ov{PQ}\cdot\ov{PR} ; \small=\frac{1}{2}\v{b}\cdot\v{c}-\frac{2}{9}\v{a}\cdot\v{b}-\frac{1}{4}\v{a}\cdot\v{c}+\frac{1}{9}|\v{a}|^2 ; =\frac{1}{4}-\frac{1}{9}-\frac{1}{8}+\frac{1}{9}=\frac{1}{8}
L |\ov{PQ}|^2=\frac{4}{9}+\frac{1}{9}-\frac{2}{9}=\frac{1}{3} ; |\ov{PR}|^2=\frac{9}{16}+\frac{1}{9}-\frac{1}{4}=\frac{61}{144}
L \cos\angle RPQ=\frac{1}{8}\div\left(\frac{1}{\sqrt3}\times\frac{\sqrt{61}}{12}\right) ; =\frac{12\sqrt3}{8\sqrt{61}}=\frac{3\sqrt3}{2\sqrt{61}} ; =\frac{3\sqrt{183}}{122}\approx0.333
*
p $\v{a}=(-3,\ -1,\ 2)$ , $\v{b}=(-1,\ 2,\ 1)$
L |\v{a}|^2=14 ; |\v{b}|^2=6 ; \v{a}\cdot\v{b}=3-2+2=3
k1 
L (\v{a}+t\v{b})\cdot\v{b}=3+6t ; |\v{a}+t\v{b}|^2=14+6t+6t^2
p មុំ $60^\circ$៖ $\cos60^\circ=\frac{1}{2}$ ¦ The angle is $60^\circ$: $\cos60^\circ=\frac{1}{2}$
L 3+6t=\frac{1}{2}\sqrt6\sqrt{14+6t+6t^2}
p ត្រូវមាន $3+6t\gt0$ គឺ $t\gt-\frac{1}{2}$។ លើកជាការេ៖ ¦ We need $3+6t\gt0$, that is $t\gt-\frac{1}{2}$. Square both sides:
L 4(3+6t)^2=6(14+6t+6t^2) ; 108t^2+108t-48=0 ; 9t^2+9t-4=0 ; t=\frac{-9\pm\sqrt{81+144}}{18}=\frac{-9\pm15}{18}
l $t=\frac{1}{3}$ ឬ $t=-\frac{4}{3}$ (មិនយក) ¦ $t=\frac{1}{3}$ or $t=-\frac{4}{3}$ (rejected)
l ដូចនេះ $t=\frac{1}{3}$។ ¦ So $t=\frac{1}{3}$.
k2 
L \v{a}\times\v{b} ; \small=(-1-4)\v{i}-(-3+2)\v{j}+(-6-1)\v{k} ; =(-5,\ 1,\ -7) ; S=\frac{1}{2}\sqrt{25+1+49}=\frac{\sqrt{75}}{2} ; =\frac{5\sqrt3}{2}\approx4.33
*
p បន្ទាត់ $\ell$ កាត់តាម $A(0,\ -3,\ -2)$ និងមាន $\v{u}=(1,\ 3,\ 2)$ ហើយ $\ov{AP}=(1,\ 5,\ 3)$ ¦ The line $\ell$ passes through $A(0,\ -3,\ -2)$ with $\v{u}=(1,\ 3,\ 2)$, and $\ov{AP}=(1,\ 5,\ 3)$
L \v{u}\times\ov{AP} ; \small=(9-10)\v{i}-(3-2)\v{j}+(5-3)\v{k} ; =(-1,\ -1,\ 2)
p យក $\v{n}=(1,\ 1,\ -2)$ និងចំណុច $P(1,\ 2,\ 1)$៖ ¦ Take $\v{n}=(1,\ 1,\ -2)$ and the point $P(1,\ 2,\ 1)$:
L (x-1)+(y-2)-2(z-1)=0 ; \alpha:\ x+y-2z-1=0
p លើអ័ក្ស $z$ គេមាន $x=0$ , $y=0$៖ $-2z-1=0$ ¦ On the $z$ axis $x=0$ , $y=0$: $-2z-1=0$
l ដូចនេះ ចំណុចប្រសព្វគឺ $\left(0,\ 0,\ -\frac{1}{2}\right)$។ ¦ So the point is $\left(0,\ 0,\ -\frac{1}{2}\right)$.
*
L \v{u}\times\v{v} ; \small=(4-1)\v{i}-(4+2)\v{j}+(1+2)\v{k} ; =(3,\ -6,\ 3)=3(1,\ -2,\ 1)
p $\alpha$ ស្របនឹងបន្ទាត់ទាំងពីរ នោះ $\alpha:\ x-2y+z=k$។ ចម្ងាយពីចំណុចនៃបន្ទាត់នីមួយៗទៅ $\alpha$ ស្មើគ្នា៖ ¦ $\alpha$ is parallel to both lines, so $\alpha:\ x-2y+z=k$. The distances from a point of each line to $\alpha$ are equal:
L \frac{|4-0+3-k|}{\sqrt6}=\frac{|3-4-4-k|}{\sqrt6} ; |7-k|=|{-}5-k|
l $7-k=-5-k$ មិនអាច ¦ $7-k=-5-k$ is impossible
l $7-k=5+k$ ឱ្យ $k=1$ ¦ $7-k=5+k$ gives $k=1$
p $\alpha:\ x-2y+z=1$។ បើ $x=0$ , $y=0$ នោះ $z=1$ ¦ $\alpha:\ x-2y+z=1$. If $x=0$ , $y=0$, then $z=1$
l ដូចនេះ ចំណុចប្រសព្វគឺ $(0,\ 0,\ 1)$។ ¦ So the point is $(0,\ 0,\ 1)$.
*
k1 $P(3+p,\ 1+2p,\ 4-2p)$ , $Q(2+3q,\ -2+2q,\ -3q)$
L \ov{AP}=(2+p,\ 2+2p,\ 2-2p) ; \small\ov{AQ}=(1+3q,\ -1+2q,\ -2-3q)
p $A$ , $P$ , $Q$ នៅលើបន្ទាត់តែមួយ នោះ $\ov{AP}\times\ov{AQ}=\v{0}$៖ ¦ $A$ , $P$ , $Q$ are on one line, so $\ov{AP}\times\ov{AQ}=\v{0}$:
L \footnotesize(2+2p)(-2-3q)-(2-2p)(-1+2q)=0 ; \footnotesize(2+p)(-1+2q)-(2+2p)(1+3q)=0 ; \footnotesize(2+p)(-2-3q)-(2-2p)(1+3q)=0
p ពន្លាត និងសម្រួល៖ ¦ Expand and simplify:
L 1+5q+3p+pq=0\quad(1) ; 4+2q+3p+4pq=0\quad(2) ; 6+12q-3pq=0\quad(3)
p $(2)-(1)$៖ $3-3q+3pq=0$ បូកនឹង $(3)$៖ $9+9q=0$ នោះ $q=-1$។ $(3)$ ឱ្យ $-6+3p=0$ នោះ $p=2$។ ¦ $(2)-(1)$: $3-3q+3pq=0$. Add $(3)$: $9+9q=0$, so $q=-1$. Then $(3)$ gives $-6+3p=0$, so $p=2$.
l ផ្ទៀងផ្ទាត់ $(1)$៖ $1-5+6-2=0$ ពិត ¦ Check $(1)$: $1-5+6-2=0$, true
l $P(5,\ 5,\ 0)$ , $Q(-1,\ -4,\ 3)$
L \ov{AP}=(4,\ 6,\ -2)=2(2,\ 3,\ -1)
l ដូចនេះ $n:\ x=1+2t$ , $y=-1+3t$ , $z=2-t$ ឬ $\frac{x-1}{2}=\frac{y+1}{3}=\frac{z-2}{-1}$ ¦ So $n:\ x=1+2t$ , $y=-1+3t$ , $z=2-t$ or $\frac{x-1}{2}=\frac{y+1}{3}=\frac{z-2}{-1}$
k2 
L PQ=\sqrt{(-6)^2+(-9)^2+3^2} ; =\sqrt{126}=3\sqrt{14}\approx11.22
*
p បន្ទាត់ $m$ កាត់តាម $M(-3,\ -1,\ 1)$ និងមាន $\v{u}=(2,\ 1,\ -1)$ ¦ The line $m$ passes through $M(-3,\ -1,\ 1)$ with $\v{u}=(2,\ 1,\ -1)$
L \ov{MP}=(4-s,\ s-1,\ 2s-2)
L \small\ov{MP}\times\v{u}=\begin{vmatrix}\v{i}&\v{j}&\v{k}\\4-s&s-1&2s-2\\2&1&-1\end{vmatrix} ; =(3-3s)\v{i}+3s\v{j}+(6-3s)\v{k} ; =3\left[(1-s)\v{i}+s\v{j}+(2-s)\v{k}\right]
L f(s)=\frac{|\ov{MP}\times\v{u}|}{|\v{u}|} ; =\frac{3\sqrt{(1-s)^2+s^2+(2-s)^2}}{\sqrt6} ; =\frac{3\sqrt{3s^2-6s+5}}{\sqrt6}
l ដូចនេះ $f(s)=\frac{\sqrt6}{2}\sqrt{3s^2-6s+5}$។ ¦ So $f(s)=\frac{\sqrt6}{2}\sqrt{3s^2-6s+5}$.
*
l $P(1+3t,\ -1-t,\ -2+2t)$ នៅលើ $\ell$ ¦ $P(1+3t,\ -1-t,\ -2+2t)$ on $\ell$
L \alpha:\ 2x+(y-3)-z=0 ; \alpha:\ 2x+y-z-3=0
p $PQ$ កែងនឹង $\alpha$ នោះ $\ov{PQ}=k\v{n}$៖ ¦ $PQ$ is perpendicular to $\alpha$, so $\ov{PQ}=k\v{n}$:
L \small Q(1+3t+2k,\ -1-t+k,\ -2+2t-k)
p $Q$ នៅក្នុង $\alpha$៖ ¦ $Q$ is in $\alpha$:
L 2(1+3t+2k)+(-1-t+k) ; \quad-(-2+2t-k)-3=0 ; 3t+6k=0 ; k=-\frac{t}{2}
L \small Q\left(1+2t,\ -1-\frac{3t}{2},\ -2+\frac{5t}{2}\right)
p តាង $t=2s$។ សំណុំចំណុច $Q$ ជាបន្ទាត់៖ ¦ Put $t=2s$. The set of the points $Q$ is the line:
l $x=1+4s$ , $y=-1-3s$ , $z=-2+5s$
L \frac{x-1}{4}=\frac{y+1}{-3}=\frac{z+2}{5}
*
p $\alpha:\ x+y+(z-1)=0$ គឺ $x+y+z=1$ ¦ $\alpha:\ x+y+(z-1)=0$, that is $x+y+z=1$
k1 $\ov{PP'}=k\v{n}$ នោះ $P'(-1+k,\ 2+k,\ -3+k)$ ¦ $\ov{PP'}=k\v{n}$, so $P'(-1+k,\ 2+k,\ -3+k)$
p ចំណុចកណ្តាលនៃ $[PP']$ នៅក្នុង $\alpha$៖ ¦ The midpoint of $[PP']$ is in $\alpha$:
L \footnotesize\left(-1+\frac{k}{2}\right)+\left(2+\frac{k}{2}\right)+\left(-3+\frac{k}{2}\right)=1 ; -2+\frac{3k}{2}=1 ; k=2
l ដូចនេះ $P'(1,\ 4,\ -1)$ និង $PP'=2|\v{n}|=2\sqrt3$។ ¦ So $P'(1,\ 4,\ -1)$ and $PP'=2|\v{n}|=2\sqrt3$.
k2 ចំណុច $Q$ នៅក្នុង $\alpha$ នោះ $PQ=P'Q$ និង $PQ+QR=P'Q+QR\ge P'R$ ¦ $Q$ is in $\alpha$, so $PQ=P'Q$ and $PQ+QR=P'Q+QR\ge P'R$
p ផលបូកអប្បបរមាពេល $Q$ ជាចំណុចប្រសព្វរវាង $[P'R]$ និង $\alpha$។ ¦ The sum is smallest when $Q$ is the point where $[P'R]$ meets $\alpha$.
L \ov{OQ}=(1-k)\ov{OP'}+k\ov{OR}
p ផលបូកកូអរដោនេនៃ $P'$ គឺ $4$ នៃ $R$ គឺ $0$ និងនៃ $Q$ ត្រូវស្មើ $1$៖ ¦ The coordinates of $P'$ add up to $4$, those of $R$ to $0$ and those of $Q$ must add up to $1$:
L 4(1-k)=1 ; k=\frac{3}{4}
L \ov{OQ}=\frac{1}{4}\ov{OP'}+\frac{3}{4}\ov{OR}
l ដូចនេះ $Q\left(\frac{1-6t}{4},\ \frac{4+3t}{4},\ \frac{-1+3t}{4}\right)$។ ¦ So $Q\left(\frac{1-6t}{4},\ \frac{4+3t}{4},\ \frac{-1+3t}{4}\right)$.
k3 
L \small\ov{OQ}=\left(\frac{1}{4},\ 1,\ -\frac{1}{4}\right)+\frac{3t}{4}(-2,\ 1,\ 1)
p ពេល $t$ រត់លើ $\mathbb{R}$ សំណុំចំណុច $Q$ ជាបន្ទាត់ក្នុង $\alpha$ ស្របនឹង $\ell$៖ ¦ When $t$ takes all values in $\mathbb{R}$, the set of the points $Q$ is a line in $\alpha$ parallel to $\ell$:
l $x=\frac{1}{4}-2s$ , $y=1+s$ , $z=-\frac{1}{4}+s$ ($s\in\mathbb{R}$)
*
p $\v{b}$ , $\v{d}$ , $\v{e}$ កែងគ្នាពីរៗ និងមានប្រវែង $1$។ ¦ $\v{b}$ , $\v{d}$ , $\v{e}$ are perpendicular to each other and have length $1$.
k1 
L \ov{AF}=\v{b}+\v{e} ; \ov{DF}=\ov{AF}-\ov{AD}=\v{b}-\v{d}+\v{e}
p $P$ នៅលើ $DF$៖ $\ov{DP}=k\ov{DF}$ ¦ $P$ is on $DF$: $\ov{DP}=k\ov{DF}$
L \ov{AP}=\v{d}+k(\v{b}-\v{d}+\v{e}) ; =k\v{b}+(1-k)\v{d}+k\v{e}
L \ov{AP}\cdot\ov{DF}=k-(1-k)+k=0 ; k=\frac{1}{3}
l ដូចនេះ $\ov{AP}=\frac{1}{3}\v{b}+\frac{2}{3}\v{d}+\frac{1}{3}\v{e}$ ¦ So $\ov{AP}=\frac{1}{3}\v{b}+\frac{2}{3}\v{d}+\frac{1}{3}\v{e}$
k2 $\ov{AR}=k'\ov{AP}$។ ចំណុចនៃប្លង់ $CDHG$ មានមេគុណនៃ $\v{d}$ ស្មើ $1$៖ ¦ $\ov{AR}=k'\ov{AP}$. For the points of the plane $CDHG$ the coefficient of $\v{d}$ is $1$:
L \frac{2}{3}k'=1 ; k'=\frac{3}{2}
l ដូចនេះ $\ov{AR}=\frac{1}{2}\v{b}+\v{d}+\frac{1}{2}\v{e}$។ ¦ So $\ov{AR}=\frac{1}{2}\v{b}+\v{d}+\frac{1}{2}\v{e}$.
*
p ចតុមុខគឺ $OABC$។ តាង $\ov{OA}=\v{a}$ , $\ov{OB}=\v{b}$ , $\ov{OC}=\v{c}$ នោះ $\v{a}\cdot\v{b}=\v{b}\cdot\v{c}=\v{a}\cdot\v{c}=\frac{1}{2}$ ¦ The tetrahedron is $OABC$. Let $\ov{OA}=\v{a}$ , $\ov{OB}=\v{b}$ , $\ov{OC}=\v{c}$; then $\v{a}\cdot\v{b}=\v{b}\cdot\v{c}=\v{a}\cdot\v{c}=\frac{1}{2}$
L \ov{OD}=\frac{2}{3}\v{a} ; \ov{OE}=\frac{\v{b}+2\v{c}}{3}
L |\ov{OD}|^2=\frac{4}{9} ; |\ov{OE}|^2=\frac{1+4\times\frac{1}{2}+4}{9}=\frac{7}{9} ; \ov{OD}\cdot\ov{OE}=\frac{2}{9}\left(\frac{1}{2}+1\right)=\frac{1}{3}
p ផ្ទៃក្រឡា ($|\v{u}\times\v{v}|^2=|\v{u}|^2|\v{v}|^2-(\v{u}\cdot\v{v})^2$)៖ ¦ Area ($|\v{u}\times\v{v}|^2=|\v{u}|^2|\v{v}|^2-(\v{u}\cdot\v{v})^2$):
L S=\frac{1}{2}\sqrt{\frac{4}{9}\times\frac{7}{9}-\frac{1}{9}}=\frac{1}{2}\sqrt{\frac{19}{81}} ; =\frac{\sqrt{19}}{18}\approx0.24
l ដូចនេះ ផ្ទៃក្រឡាត្រីកោណ $ODE$ គឺ $\frac{\sqrt{19}}{18}$ ឯកតាផ្ទៃក្រឡា។ ¦ So the area of the triangle $ODE$ is $\frac{\sqrt{19}}{18}$ square units.
*
k1 
L \ov{AB}=(2,\ 2,\ 1)
l $\ell:\ x=4+2t$ , $y=1+2t$ , $z=2+t$
L \ov{OC}\times\ov{OD} ; \small=(3-5)\v{i}-(3-2)\v{j}+(5-2)\v{k} ; =(-2,\ -1,\ 3)
l $\alpha:\ 2x+y-3z=0$
L 2(4+2t)+(1+2t)-3(2+t)=0 ; 3+3t=0 ; t=-1
l ដូចនេះ $P(2,\ -1,\ 1)$។ ¦ So $P(2,\ -1,\ 1)$.
k2 $m$ នៅក្នុង $\alpha$ និងកែងនឹង $\ell$ នោះវ៉ិចទ័រប្រាប់ទិសរបស់វាកែងនឹង $\v{n}=(2,\ 1,\ -3)$ និង $\ov{AB}=(2,\ 2,\ 1)$៖ ¦ $m$ is in $\alpha$ and perpendicular to $\ell$, so its direction vector is perpendicular to $\v{n}=(2,\ 1,\ -3)$ and $\ov{AB}=(2,\ 2,\ 1)$:
L \v{n}\times\ov{AB} ; \small=(1+6)\v{i}-(2+6)\v{j}+(4-2)\v{k} ; =(7,\ -8,\ 2)
l ដូចនេះ $m:\ x=2+7s$ , $y=-1-8s$ , $z=1+2s$ ឬ $\frac{x-2}{7}=\frac{y+1}{-8}=\frac{z-1}{2}$។ ¦ So $m:\ x=2+7s$ , $y=-1-8s$ , $z=1+2s$ or $\frac{x-2}{7}=\frac{y+1}{-8}=\frac{z-1}{2}$.
`({}));

;
/* ---------- Grade 12, chapter 8 lesson 1, book 12a pages 202-209 ---------- */
{
chapter('g12-euclid','8.1',_`ភាពចែកដាច់ និងវិធីចែកអឺគ្លីត ¦ Divisibility and Euclidean division`,['g12-divisibility-rules','g12-remainder-powers'],MD`
goal កំណត់ភាពចែកដាច់ក្នុង $\mathbb{Z}$ ¦ Determine divisibility in $\mathbb{Z}$ || កំណត់វិធីចែកបែបអឺគ្លីត។ ¦ Determine the Euclidean division.
h1 1 ភាពចែកដាច់ក្នុង $\mathbb{Z}$ ¦ Divisibility in $\mathbb{Z}$
h2 1.1 តួចែក និងពហុគុណនៃចំនួនគត់រ៉ឺឡាទីប ¦ Divisors and multiples of integers
ex - $24$ ចែកដាច់នឹង $3$ នោះគេថា $3$ ជាតួចែកនៃ $24$ ហើយ $24$ ជាពហុគុណនៃ $3$។ ¦ $24$ is divisible by $3$, so we say that $3$ is a divisor of $24$ and $24$ is a multiple of $3$.
p $49$ ចែកដាច់នឹង $7$ នោះគេថា $7$ ជាតួចែកនៃ $49$ ហើយ $49$ ជាពហុគុណនៃ $7$។ ¦ $49$ is divisible by $7$, so we say that $7$ is a divisor of $49$ and $49$ is a multiple of $7$.
p $\ldots,\ -5k,\ \ldots,\ -20,\ -15,\ -10,$ $-5,\ 0,\ 5,\ \ldots,\ 5k,\ \ldots$ ជាពហុគុណនៃ $5$។ ¦ $\ldots,\ -5k,\ \ldots,\ -20,\ -15,\ -10,$ $-5,\ 0,\ 5,\ \ldots,\ 5k,\ \ldots$ are multiples of $5$.
boxt និយមន័យ ¦ Definition || ចំនួនគត់រ៉ឺឡាទីប $a$ ជាពហុគុណនៃចំនួនគត់រ៉ឺឡាទីប $b$ លុះត្រាតែមានចំនួនគត់រ៉ឺឡាទីប $q$ មួយដែល $a=bq$។ ក្នុងករណីនេះ $b$ ហៅថាតួចែកនៃ $a$។ ¦ An integer $a$ is a multiple of an integer $b$ if and only if there is an integer $q$ such that $a=bq$. In this case $b$ is called a divisor of $a$.
p បើ $b\ne0$ នោះគេថា $b$ ជាតួចែកមួយនៃ $a$ ឬ $b$ ចែកដាច់ $a$ ហើយគេកំណត់សរសេរ $b|a$ (អានថា $b$ ចែកដាច់ $a$)។ ¦ If $b\ne0$, we say that $b$ is a divisor of $a$, or $b$ divides $a$, and we write $b|a$ (read: $b$ divides $a$).
note
list បើ $a\ne0$ , $b\ne0$ នោះគេបាន “$a$ ជាពហុគុណនៃ $b$” សមមូល “$b$ ជាតួចែកមួយនៃ $a$”។ ¦ If $a\ne0$ , $b\ne0$, then “$a$ is a multiple of $b$” is equivalent to “$b$ is a divisor of $a$”. || បើ $q=0$ នោះ $a=0$។ $0$ គឺជាពហុគុណនៃគ្រប់ចំនួនគត់រ៉ឺឡាទីប $a$។ ¦ If $q=0$, then $a=0$. $0$ is a multiple of every integer $a$.
h2 1.2 លក្ខណៈចែកដាច់នៃផលបូក និងផលដក ¦ Divisibility of sums and differences
box $a,\ b,\ c$ និង $x$ ជាចំនួនគត់រ៉ឺឡាទីប ដែល $x$ ខុសពីសូន្យ។ បើ $x|a$ , $x|b$ និង $x|c$ នោះ $x|(a+b-c)$។ ¦ $a,\ b,\ c$ and $x$ are integers, with $x$ different from zero. If $x|a$ , $x|b$ and $x|c$, then $x|(a+b-c)$.
// book: line (3) "b = xq3"
lab ans សម្រាយបញ្ជាក់ ¦ Proof
list បើ $x|a$ នោះមានចំនួនគត់រ៉ឺឡាទីប $q_1$ ដែល $a=xq_1$ $(1)$ ¦ If $x|a$, there is an integer $q_1$ such that $a=xq_1$ $(1)$ || បើ $x|b$ នោះមានចំនួនគត់រ៉ឺឡាទីប $q_2$ ដែល $b=xq_2$ $(2)$ ¦ If $x|b$, there is an integer $q_2$ such that $b=xq_2$ $(2)$ || បើ $x|c$ នោះមានចំនួនគត់រ៉ឺឡាទីប $q_3$ ដែល $c=xq_3$ $(3)$ ¦ If $x|c$, there is an integer $q_3$ such that $c=xq_3$ $(3)$
p បូក $(1)$ និង $(2)$ យើងបាន $a+b=(q_1+q_2)x$ $(4)$ ¦ Adding $(1)$ and $(2)$ we get $a+b=(q_1+q_2)x$ $(4)$
p យក $(4)$ ដក $(3)$ យើងបាន $a+b-c=(q_1+q_2-q_3)x$ ¦ Subtracting $(3)$ from $(4)$ we get $a+b-c=(q_1+q_2-q_3)x$
p ដូចនេះ $x|(a+b-c)$។ ¦ So $x|(a+b-c)$.
model - បង្ហាញថា $10^{2009}-1$ និង $10^{2010}-1$ ចែកដាច់នឹង $9$។ ¦ Show that $10^{2009}-1$ and $10^{2010}-1$ are divisible by $9$.
ans
L 10^{2009}-1 ; \footnotesize=(10-1)(10^{2008}+10^{2007}+10^{2006}+\ldots+1) ; =9(10^{2008}+10^{2007}+10^{2006}+\ldots+1)
p ដូចនេះ $10^{2009}-1$ ចែកដាច់នឹង $9$។ ¦ So $10^{2009}-1$ is divisible by $9$.
p ដូចគ្នាដែរ ¦ In the same way
L 10^{2010}-1 ; \footnotesize=(10-1)(10^{2009}+10^{2008}+10^{2007}+\ldots+1) ; =9(10^{2009}+10^{2008}+10^{2007}+\ldots+1)
p ដូចនេះ $10^{2010}-1$ ចែកដាច់នឹង $9$។ ¦ So $10^{2010}-1$ is divisible by $9$.
do - ដោយមិនចាំបាច់គណនាផលបូក និងផលដក បង្ហាញថា៖ ¦ Without calculating the sum and the difference, show that:
- $777777+4136$ និង $777777-4136$ ចែកដាច់នឹង $11$ ¦ $777777+4136$ and $777777-4136$ are divisible by $11$
- $1097894+17633$ និង $1097894-17633$ ចែកដាច់នឹង $7$ ¦ $1097894+17633$ and $1097894-17633$ are divisible by $7$
- បង្ហាញថា $8^{2007}-1$ និង $8^{2008}-1$ ចែកដាច់នឹង $7$។ ¦ Show that $8^{2007}-1$ and $8^{2008}-1$ are divisible by $7$.
h2 1.3 លក្ខណៈចែកដាច់នឹងមួយចំនួន ¦ Divisibility by some numbers
box • មួយចំនួនគត់ចែកដាច់នឹង $2$ លុះត្រាតែលេខខ្ទង់រាយចែកដាច់នឹង $2$ បានន័យថា ចំនួននោះត្រូវមានលេខខាងចុងជាលេខគូ ($0,\ 2,\ 4,\ 6$ និង $8$)។ ¦ • An integer is divisible by $2$ if and only if its units digit is divisible by $2$, that is, the number must end in an even digit ($0,\ 2,\ 4,\ 6$ and $8$). || • មួយចំនួនចែកដាច់នឹង $5$ លុះត្រាតែវាមានលេខចុង $0$ ឬ $5$។ ¦ • A number is divisible by $5$ if and only if its last digit is $0$ or $5$. || • មួយចំនួនចែកដាច់នឹង $4$ លុះត្រាតែចំនួនពីរខ្ទង់ខាងចុងចែកដាច់នឹង $4$ ឬលេខពីរខ្ទង់ខាងចុងជាលេខ $0$។ ¦ • A number is divisible by $4$ if and only if the number made by its last two digits is divisible by $4$, or its last two digits are $0$. || • មួយចំនួនចែកដាច់នឹង $25$ លុះត្រាតែចំនួនពីរខ្ទង់ខាងចុងចែកដាច់នឹង $25$ (គឺ $00,\ 25,\ 50,\ 75$)។ ¦ • A number is divisible by $25$ if and only if the number made by its last two digits is divisible by $25$ (that is $00,\ 25,\ 50,\ 75$). || • មួយចំនួនចែកដាច់នឹង $3$ (នឹង $9$) លុះត្រាតែផលបូកលេខគ្រប់ខ្ទង់នៃចំនួននោះចែកដាច់នឹង $3$ (នឹង $9$)។ ¦ • A number is divisible by $3$ (by $9$) if and only if the sum of all its digits is divisible by $3$ (by $9$). || • មួយចំនួនចែកដាច់នឹង $11$ លុះត្រាតែផលដករវាងផលបូកលេខខ្ទង់សេស និងផលបូកលេខខ្ទង់គូនៃចំនួននោះ (រាប់ពីស្តាំទៅឆ្វេង) ចែកដាច់នឹង $11$។ ¦ • A number is divisible by $11$ if and only if the difference between the sum of its digits in odd places and the sum of its digits in even places (counted from right to left) is divisible by $11$.
model - គេមានចំនួន $n=abcd_{10}$ (របាប់គោល $10$)។ ¦ We have the number $n=abcd_{10}$ (written in base $10$).
- បង្ហាញថា $n$ ចែកដាច់នឹង $3$ (នឹង $9$) កាលណា $a+b+c+d$ ចែកដាច់នឹង $3$ (នឹង $9$)។ ¦ Show that $n$ is divisible by $3$ (by $9$) when $a+b+c+d$ is divisible by $3$ (by $9$).
- បង្ហាញថា $n$ ចែកដាច់នឹង $11$ កាលណា $(b+d)-(a+c)$ ចែកដាច់នឹង $11$។ ¦ Show that $n$ is divisible by $11$ when $(b+d)-(a+c)$ is divisible by $11$.
ans
k1
L n=1000a+100b+10c+d ; =(999+1)a+(99+1)b ; \quad+(9+1)c+d ; =9(111a+11b+c)+(a+b+c+d)
p ដូចនេះ $n$ ចែកដាច់នឹង $3$ (នឹង $9$) កាលណា $a+b+c+d$ ចែកដាច់នឹង $3$ (នឹង $9$)។ ¦ So $n$ is divisible by $3$ (by $9$) when $a+b+c+d$ is divisible by $3$ (by $9$).
k2
// book: last line 11(91a + 96 + c)
L n=1000a+100b+10c+d ; =(1100-110+11-1)a ; \quad+(110-11+1)b+(11-1)c+d ; =(1100-110+11)a-a ; \quad+(110-11)b+b+11c-c+d ; =11(91a+9b+c)+(b+d)-(a+c)
p ដូចនេះ $n$ ចែកដាច់នឹង $11$ កាលណា $(b+d)-(a+c)$ ចែកដាច់នឹង $11$។ ¦ So $n$ is divisible by $11$ when $(b+d)-(a+c)$ is divisible by $11$.
do - គេមានចំនួន $n=8x6y_{10}$ (របាប់គោល $10$)។ បើផលគុណនៃលេខពីរខ្ទង់ $xy=12$។ ចូរកំណត់ $n$ ដើម្បីឱ្យវាចែកដាច់នឹង $3$។ ¦ We have the number $n=8x6y_{10}$ (written in base $10$). The product of the two digits is $xy=12$. Determine $n$ so that it is divisible by $3$.
h1 2 វិធីចែកបែបអឺគ្លីត ¦ Euclidean division
h2 2.1 និយមន័យ ¦ Definition
ex
list ចំនួន $65\times22\lt1473\lt65\times23$ គេឃើញថាចំនួន $1473=65\times22+43$ នេះមានន័យថា ការចែក $1473$ នឹង $65$ ឱ្យផលចែក $22$ និងសំណល់ $43$។ ¦ $65\times22\lt1473\lt65\times23$; we see that $1473=65\times22+43$. This means that dividing $1473$ by $65$ gives the quotient $22$ and the remainder $43$. || ចំនួន $65\times(-23)\lt-1473\lt65\times(-22)$ គេសង្កេតឃើញថា ចំនួន $-1473=65\times(-23)+22$ នេះមានន័យថា ការចែក $-1473$ នឹង $65$ ឱ្យផលចែក $-23$ និងសំណល់ $22$។ វិធីចែករបៀបនេះ ហៅថា **វិធីចែកបែបអឺគ្លីត**។ ¦ $65\times(-23)\lt-1473\lt65\times(-22)$; we observe that $-1473=65\times(-23)+22$. This means that dividing $-1473$ by $65$ gives the quotient $-23$ and the remainder $22$. Dividing in this way is called **Euclidean division**.
boxt និយមន័យ ¦ Definition || ធ្វើវិធីចែកបែបអឺគ្លីតនៃចំនួនគត់រ៉ឺឡាទីប $a$ និងចំនួនគត់ធម្មជាតិ $b$ គឺកំណត់ចំនួនគត់រ៉ឺឡាទីប $q$ និងចំនួនគត់ធម្មជាតិ $r$ ដែល $a=bq+r$ ដោយ $0\le r\lt b$។ ¦ To do the Euclidean division of an integer $a$ by a natural number $b$ is to determine an integer $q$ and a natural number $r$ such that $a=bq+r$ with $0\le r\lt b$. || $a$ ហៅថាតំណាំងចែក $b$ ហៅថាតួចែក $q$ ហៅថាផលចែក និង $r$ ហៅថាសំណល់។ ¦ $a$ is called the dividend, $b$ the divisor, $q$ the quotient and $r$ the remainder.
note
list បើ $0\le a\lt b$ នោះ $q=0$ និង $r=a$។ ¦ If $0\le a\lt b$, then $q=0$ and $r=a$. || បើ $r=0$ នោះ $a$ ជាពហុគុណនៃ $b$ ឬ $b$ ចែកដាច់ $a$ ហើយ $q$ ជាផលចែកប្រាកដនៃ $a$ និង $b$។ ¦ If $r=0$, then $a$ is a multiple of $b$, or $b$ divides $a$, and $q$ is the exact quotient of $a$ and $b$.
// book: a = -1317 in the question, and q = -15 in the answer
model - រកផលចែក $q$ និងសំណល់ $r$ ក្នុងវិធីចែកបែបអឺគ្លីតនៃ $a$ និង $b$ ដូចខាងក្រោម៖ ¦ Find the quotient $q$ and the remainder $r$ in the Euclidean division of $a$ by $b$ below:
- $a=194,\ b=7$
- $a=-317,\ b=21$
ans
- ដោយ $194=7\times27+5$ នាំឱ្យ $q=27$ និង $r=5$ ¦ $194=7\times27+5$, so $q=27$ and $r=5$
- ដោយ $-317=21\times(-16)+19$ នាំឱ្យ $q=-16$ និង $r=19$។ ¦ $-317=21\times(-16)+19$, so $q=-16$ and $r=19$.
do - រកផលចែក $q$ និងសំណល់ $r$ ក្នុងវិធីចែកបែបអឺគ្លីតនៃ $a$ និង $b$ ដូចខាងក្រោម៖ ¦ Find the quotient $q$ and the remainder $r$ in the Euclidean division of $a$ by $b$ below:
- $a=569,\ b=7$
- $a=-671,\ b=6$
- $a=-734,\ b=5$
- $a=-849,\ b=13$
h2 2.2 ទ្រឹស្តីបទ ¦ Theorem
boxt ទ្រឹស្តីបទ ¦ Theorem || បើ $a$ ជាចំនួនគត់រ៉ឺឡាទីប និង $b$ ជាចំនួនគត់ធម្មជាតិ នោះមានចំនួនគត់រ៉ឺឡាទីប $q$ តែមួយគត់ និងចំនួនគត់ធម្មជាតិ $r$ តែមួយគត់ ដែល $a=bq+r$ ដោយ $0\le r\lt b$។ ¦ If $a$ is an integer and $b$ is a natural number, there is exactly one integer $q$ and exactly one natural number $r$ such that $a=bq+r$ with $0\le r\lt b$.
lab ans សម្រាយបញ្ជាក់ ¦ Proof
p • បង្ហាញអត្ថិភាពនៃ $q$ និង $r$៖ ¦ • Show that $q$ and $r$ exist:
list បើ $a$ ជាពហុគុណនៃ $b$ ក្នុង $\mathbb{Z}$ នោះគេបាន $a=bq+0$ , $r=0$ ¦ If $a$ is a multiple of $b$ in $\mathbb{Z}$, then $a=bq+0$ , $r=0$ || បើ $a$ មិនមែនជាពហុគុណនៃ $b$ ក្នុង $\mathbb{Z}$ នោះមានពហុគុណនៃ $b$ ដែលតូចជាង $a$ និងពហុគុណផ្សេងទៀតនៃ $b$ ដែលធំជាង $a$។ ¦ If $a$ is not a multiple of $b$ in $\mathbb{Z}$, there are multiples of $b$ smaller than $a$ and other multiples of $b$ greater than $a$.
p បើ $bq$ និង $b(q+1)$ ជាពហុគុណនៃ $b$ ដែលតូចជាង និងធំជាង $a$ នោះគេបាន ¦ If $bq$ and $b(q+1)$ are the multiples of $b$ smaller and greater than $a$, then
l $bq\lt a\lt b(q+1)$ ឬ $0\le a-bq\lt b$ ¦ $bq\lt a\lt b(q+1)$ or $0\le a-bq\lt b$
p តាង $r=a-bq$ គេបាន $a=bq+r$ ដែល $0\le r\lt b$។ ¦ Let $r=a-bq$. We get $a=bq+r$ with $0\le r\lt b$.
p ដូចនេះ ចំពោះពីរចំនួនគត់ $a$ និង $b$ មាន $q$ និង $r$ ដែល $a=bq+r$ , $0\le r\lt b$។ ¦ So for two integers $a$ and $b$ there are $q$ and $r$ such that $a=bq+r$ , $0\le r\lt b$.
p • បង្ហាញពីភាពមានតែមួយគត់នៃ $q$ និង $r$៖ ¦ • Show that there is only one $q$ and one $r$:
p បង្ហាញថាមាន $q$ , $r$ តែមួយគត់ ដែល $a=bq+r$ , $0\le r\lt b$ ¦ Show that there is exactly one $q$ , $r$ such that $a=bq+r$ , $0\le r\lt b$
p ឧបមាថាមាន $q$ , $r$ និង $q'$ , $r'$ ($q\ne q',\ r\ne r'$) ដែល $a=bq+r$ $(0\le r\lt b)$ និង $a=bq'+r'$ $(0\le r'\lt b)$ ¦ Suppose there are $q$ , $r$ and $q'$ , $r'$ ($q\ne q',\ r\ne r'$) such that $a=bq+r$ $(0\le r\lt b)$ and $a=bq'+r'$ $(0\le r'\lt b)$
p ឧបមាថា $r\lt r'$ ¦ Suppose that $r\lt r'$
p $a=bq+r$ នាំឱ្យ $r=a-bq$ និង $a=bq'+r'$ នាំឱ្យ $r'=a-bq'$ នោះគេបាន ¦ $a=bq+r$ gives $r=a-bq$, and $a=bq'+r'$ gives $r'=a-bq'$. Then we get
// book: r' − r = b·(q' − q)
L r'-r=b\cdot(q-q')
// book: "r > 0, r' > 0 so r − r' < b"
p ដោយ $r'\gt r$ គេបាន $r'-r$ ជាពហុគុណមិនសូន្យនៃ $b$ ដែលជាករណីមិនអាចមាន ព្រោះ $0\le r\lt r'\lt b$ ហើយ $r\ge0$ , $r'\gt0$ នាំឱ្យ $r'-r\lt b$។ ¦ Because $r'\gt r$, $r'-r$ is a positive multiple of $b$. This is impossible, because $0\le r\lt r'\lt b$, and $r\ge0$ , $r'\gt0$ give $r'-r\lt b$.
model - គេដឹងថា ចំនួន $m$ ចែកនឹង $17$ បានសំណល់ $8$ ហើយ $n$ ចែកនឹង $17$ បានសំណល់ $12$។ កំណត់សំណល់នៃវិធីចែកបែបអឺគ្លីតនៃ $m+n$ , $mn$ និង $m^2$ នឹង $17$។ ¦ We know that the number $m$ divided by $17$ leaves the remainder $8$, and $n$ divided by $17$ leaves the remainder $12$. Determine the remainders of the Euclidean divisions of $m+n$ , $mn$ and $m^2$ by $17$.
ans គេមានចំនួនគត់ធម្មជាតិ $q$ និង $q'$ ដែល $m=17q+8$ $(1)$ និង $n=17q'+12$ $(2)$ ¦ There are natural numbers $q$ and $q'$ such that $m=17q+8$ $(1)$ and $n=17q'+12$ $(2)$
p យក $(1)$ បូក $(2)$ គេបាន៖ ¦ Adding $(1)$ and $(2)$ we get:
L m+n=(17q+8)+(17q'+12) ; =17q+17q'+20 ; =17(q+q')+17\times1+3 ; =17(q+q'+1)+3
p ដូចនេះ សំណល់នៃវិធីចែកបែបអឺគ្លីតនៃ $m+n$ នឹង $17$ គឺ $3$។ ¦ So the remainder of the Euclidean division of $m+n$ by $17$ is $3$.
L mn=(17q+8)(17q'+12) ; =17^2qq'+17q\times12+17q'\times8+96 ; =17^2qq'+17\times12q+17\times8q' ; \quad+17\times5+11 ; =17(17qq'+12q+8q'+5)+11
p ដូចនេះ សំណល់នៃវិធីចែកបែបអឺគ្លីតនៃ $mn$ នឹង $17$ គឺ $11$។ ¦ So the remainder of the Euclidean division of $mn$ by $17$ is $11$.
L m^2=(17q+8)^2 ; =17^2q^2+2\times17\times8q+64 ; =17(17q^2+16q)+3\times17+13 ; =17(17q^2+16q+3)+13
p ដូចនេះ សំណល់នៃវិធីចែកបែបអឺគ្លីតនៃ $m^2$ នឹង $17$ គឺ $13$។ ¦ So the remainder of the Euclidean division of $m^2$ by $17$ is $13$.
do
- គេឱ្យចំនួនគត់រ៉ឺឡាទីប៖ $-27$ , $-18$ , $-12$ , $21$ , $13$ , $37$។ រកសំណល់នៃវិធីចែកអឺគ្លីតនៃចំនួនទាំងនេះនឹង $5$។ ¦ Given the integers: $-27$ , $-18$ , $-12$ , $21$ , $13$ , $37$. Find the remainders of the Euclidean divisions of these numbers by $5$.
- កំណត់សំណល់រៀងគ្នាក្នុងវិធីចែកបែបអឺគ្លីតនៃ $3,\ 3^2,\ 3^3,\ 3^4,\ 3^5$ នឹង $11$។ រួចទាញរកសំណល់ក្នុងវិធីចែកបែបអឺគ្លីតនៃ $3^{37}$ នឹង $11$។ ¦ Determine the remainders of the Euclidean divisions of $3,\ 3^2,\ 3^3,\ 3^4,\ 3^5$ by $11$. Then deduce the remainder of the Euclidean division of $3^{37}$ by $11$.
- រកគ្រប់គូចំនួនគត់វិជ្ជមាន $(x,\ y)$ ដែល $7x+y=37$។ ¦ Find all pairs of positive integers $(x,\ y)$ such that $7x+y=37$.
sum • ចំនួនគត់រ៉ឺឡាទីប $a$ ជាពហុគុណនៃចំនួនគត់រ៉ឺឡាទីប $b$ លុះត្រាតែមានចំនួនគត់រ៉ឺឡាទីប $q$ មួយដែល $a=bq$។ ក្នុងករណីនេះ $b$ ហៅថាតួចែកនៃ $a$។ ¦ • An integer $a$ is a multiple of an integer $b$ if and only if there is an integer $q$ such that $a=bq$. In this case $b$ is called a divisor of $a$. || • $a,\ b,\ c$ និង $x$ ជាចំនួនគត់រ៉ឺឡាទីប ដែល $x$ ខុសពីសូន្យ បើ $x|a$ , $x|b$ , $x|c$ នោះ $x|a+b+c$។ ¦ • $a,\ b,\ c$ and $x$ are integers, with $x$ different from zero. If $x|a$ , $x|b$ , $x|c$, then $x|a+b+c$. || • គ្រប់ចំនួនគត់រ៉ឺឡាទីប $a$ ចែកដាច់ខ្លួនឯងជានិច្ច។ ¦ • Every integer $a$ always divides itself. || • បើ $a$ ចែកដាច់ $b$ និង $b$ ចែកដាច់ $c$ នោះគេបាន $a$ ចែកដាច់ $c$។ ¦ • If $a$ divides $b$ and $b$ divides $c$, then $a$ divides $c$. || • ធ្វើវិធីចែកបែបអឺគ្លីតនៃចំនួនគត់រ៉ឺឡាទីប $a$ និងចំនួនគត់ធម្មជាតិ $b$ គឺកំណត់ចំនួនគត់រ៉ឺឡាទីប $q$ និងចំនួនគត់ធម្មជាតិ $r$ ដែល $a=bq+r$ ដោយ $0\le r\lt b$។ ¦ • To do the Euclidean division of an integer $a$ by a natural number $b$ is to determine an integer $q$ and a natural number $r$ such that $a=bq+r$ with $0\le r\lt b$. || $a$ ហៅថាតំណាំងចែក $b$ ហៅថាតួចែក $q$ ហៅថាផលចែក និង $r$ ហៅថាសំណល់។ ¦ $a$ is called the dividend, $b$ the divisor, $q$ the quotient and $r$ the remainder. || • បើ $a$ ជាចំនួនគត់រ៉ឺឡាទីប និង $b$ ជាចំនួនគត់ធម្មជាតិ នោះមានចំនួនគត់រ៉ឺឡាទីប $q$ តែមួយគត់ និងចំនួនគត់ធម្មជាតិ $r$ តែមួយគត់ ដែល $a=bq+r$ ដោយ $0\le r\lt b$។ ¦ • If $a$ is an integer and $b$ is a natural number, there is exactly one integer $q$ and exactly one natural number $r$ such that $a=bq+r$ with $0\le r\lt b$.
q
* ដោយប្រើសម្រាយបញ្ជាក់តាមកំណើន ស្រាយថា $8$ ចែកដាច់ $7^{2k}-1$ ដែល $k$ ជាចំនួនគត់ធម្មជាតិ។ ¦ Using proof by induction, show that $8$ divides $7^{2k}-1$, where $k$ is a natural number.
* បង្ហាញថា $n^4-n^2$ ចែកដាច់នឹង $12$។ ¦ Show that $n^4-n^2$ is divisible by $12$.
* បង្ហាញថា $n(n+1)(2n+1)$ ចែកដាច់នឹង $6$។ ¦ Show that $n(n+1)(2n+1)$ is divisible by $6$.
* បង្ហាញថា $n^5-n$ ចែកដាច់នឹង $30$។ ¦ Show that $n^5-n$ is divisible by $30$.
* បង្ហាញថា $13^{1985}+13^{1986}+\ldots+13^{1992}$ ចែកដាច់នឹង $170$។ ¦ Show that $13^{1985}+13^{1986}+\ldots+13^{1992}$ is divisible by $170$.
* គ្រប់ $n$ ជាចំនួនគត់ ស្រាយបញ្ជាក់ថា $n(n^4-1)$ ចែកដាច់នឹង $5$។ ¦ For every integer $n$, prove that $n(n^4-1)$ is divisible by $5$.
* គ្រប់ $n$ ជាចំនួនគត់ ស្រាយបញ្ជាក់ថា $4^n+6n-1$ ចែកដាច់នឹង $9$។ ¦ For every integer $n$, prove that $4^n+6n-1$ is divisible by $9$.
* គ្រប់ $a$ និង $b$ ជាចំនួនគត់ ស្រាយបញ្ជាក់ថា $ab(a^2-b^2)$ ចែកដាច់នឹង $3$។ ¦ For all integers $a$ and $b$, prove that $ab(a^2-b^2)$ is divisible by $3$.
* ស្រាយបញ្ជាក់ថា $34^{57}-1$ ចែកដាច់នឹង $11$។ ¦ Prove that $34^{57}-1$ is divisible by $11$.
* បើ $k$ ជាចំនួនគត់ រកសំណល់ក្នុងវិធីចែកបែបអឺគ្លីតនឹង $9$ នៃចំនួន $65^{6k}$ , $65^{6k+1}$ , $65^{6k+2}$ , $65^{6k+3}$ , $65^{6k+4}$ , $65^{6k+5}$។ ¦ If $k$ is an integer, find the remainders of the Euclidean divisions by $9$ of the numbers $65^{6k}$ , $65^{6k+1}$ , $65^{6k+2}$ , $65^{6k+3}$ , $65^{6k+4}$ , $65^{6k+5}$.
* រកសំណល់ក្នុងវិធីចែកនឹង $4$ នៃ $437^{25}+214^{29}$។ ¦ Find the remainder when $437^{25}+214^{29}$ is divided by $4$.
* រកសំណល់ក្នុងវិធីចែកបែបអឺគ្លីតនៃចំនួន៖ ¦ Find the remainder of the Euclidean division of:
- $3286^{374}$ នឹង $10$ ¦ $3286^{374}$ by $10$
- $371^{238}$ នឹង $5$ ¦ $371^{238}$ by $5$
- $76^{784}$ នឹង $12$ ¦ $76^{784}$ by $12$
- $42573^{17}$ នឹង $9$។ ¦ $42573^{17}$ by $9$.
// book: part ឃ "a = -734, a = 5"
* កំណត់ផលចែក $q$ និងសំណល់ $r$ នៃវិធីចែកបែបអឺគ្លីតនៃចំនួន $a$ និង $b$ ដូចខាងក្រោម៖ ¦ Determine the quotient $q$ and the remainder $r$ of the Euclidean division of $a$ by $b$ below:
- $a=194,\ b=7$
- $a=-317,\ b=21$
- $a=487,\ b=9$
- $a=-734,\ b=5$
- $a=973,\ b=17$
- $a=-849,\ b=13$
- $a=569,\ b=7$
- $a=-671,\ b=6$
* កំណត់សំណុំនៃចំនួនគត់រ៉ឺឡាទីប $n$ ដែល $1000\lt n\lt1080$ និងសំណល់ក្នុងវិធីចែកបែបអឺគ្លីតនឹង $17$ គឺ $3$។ ¦ Determine the set of integers $n$ such that $1000\lt n\lt1080$ and the remainder of the Euclidean division by $17$ is $3$.
* កំណត់គ្រប់គូចំនួនគត់ធម្មជាតិ $(x,\ y)$ ដែល $7x+y=37$។ ¦ Determine all pairs of natural numbers $(x,\ y)$ such that $7x+y=37$.
* កំណត់ផលចែក និងសំណល់នៃវិធីចែកបែបអឺគ្លីតនៃ $456$ នឹង $29$។ ¦ Determine the quotient and the remainder of the Euclidean division of $456$ by $29$.
* កំណត់តួចែក និងសំណល់ដូចខាងក្រោម៖ ¦ Determine the divisor and the remainder below:
- តំណាំងចែកគឺ $1753$ និងផលចែកគឺ $34$។ ¦ The dividend is $1753$ and the quotient is $34$.
- តំណាំងចែកគឺ $2137$ និងផលចែកគឺ $79$។ ¦ The dividend is $2137$ and the quotient is $79$.
`({}));
}

;
/* ---------- Answers to grade 12, chapter 8 lesson 1, book 12a pages 202-209 ---------- */
answers('g12-euclid',MA`
do
*
k1 $777777=11\times70707$ និង $4136=11\times376$ ¦ $777777=11\times70707$ and $4136=11\times376$
l $11|777777$ និង $11|4136$ នោះ $11$ ចែកដាច់ផលបូក និងផលដករបស់វា។ ¦ $11|777777$ and $11|4136$, so $11$ divides their sum and their difference.
k2 $1097894=7\times156842$ និង $17633=7\times2519$ ¦ $1097894=7\times156842$ and $17633=7\times2519$
l $7|1097894$ និង $7|17633$ នោះ $7$ ចែកដាច់ផលបូក និងផលដករបស់វា។ ¦ $7|1097894$ and $7|17633$, so $7$ divides their sum and their difference.
k3
L 8^{2007}-1 ; =(8-1)(8^{2006}+8^{2005}+\ldots+1) ; =7(8^{2006}+8^{2005}+\ldots+1) ; 8^{2008}-1 ; =7(8^{2007}+8^{2006}+\ldots+1)
l ដូចនេះ $8^{2007}-1$ និង $8^{2008}-1$ ចែកដាច់នឹង $7$។ ¦ So $8^{2007}-1$ and $8^{2008}-1$ are divisible by $7$.
*
p $x$ និង $y$ ជាលេខមួយខ្ទង់ ហើយ $xy=12$ នោះ $(x,\ y)$ អាចជា $(2,\ 6)$ , $(6,\ 2)$ , $(3,\ 4)$ , $(4,\ 3)$ ¦ $x$ and $y$ are digits and $xy=12$, so $(x,\ y)$ can be $(2,\ 6)$ , $(6,\ 2)$ , $(3,\ 4)$ , $(4,\ 3)$
p $n$ ចែកដាច់នឹង $3$ កាលណា $8+x+6+y=14+x+y$ ចែកដាច់នឹង $3$ ¦ $n$ is divisible by $3$ when $8+x+6+y=14+x+y$ is divisible by $3$
l $x+y=8$៖ $14+8=22$ ចែកមិនដាច់នឹង $3$ ¦ $x+y=8$: $14+8=22$ is not divisible by $3$
l $x+y=7$៖ $14+7=21$ ចែកដាច់នឹង $3$ ¦ $x+y=7$: $14+7=21$ is divisible by $3$
l ដូចនេះ $n=8364$ ឬ $n=8463$។ ¦ So $n=8364$ or $n=8463$.
*
- $569=7\times81+2$ នោះ $q=81$ , $r=2$ ¦ $569=7\times81+2$, so $q=81$ , $r=2$
- $-671=6\times(-112)+1$ នោះ $q=-112$ , $r=1$ ¦ $-671=6\times(-112)+1$, so $q=-112$ , $r=1$
- $-734=5\times(-147)+1$ នោះ $q=-147$ , $r=1$ ¦ $-734=5\times(-147)+1$, so $q=-147$ , $r=1$
- $-849=13\times(-66)+9$ នោះ $q=-66$ , $r=9$ ¦ $-849=13\times(-66)+9$, so $q=-66$ , $r=9$
*
k1
L -27=5\times(-6)+3 ; -18=5\times(-4)+2 ; -12=5\times(-3)+3 ; 21=5\times4+1 ; 13=5\times2+3 ; 37=5\times7+2
l សំណល់រៀងគ្នាគឺ $3,\ 2,\ 3,\ 1,\ 3,\ 2$។ ¦ The remainders are $3,\ 2,\ 3,\ 1,\ 3,\ 2$ in this order.
k2
L 3=11\times0+3 ; 3^2=9=11\times0+9 ; 3^3=27=11\times2+5 ; 3^4=81=11\times7+4 ; 3^5=243=11\times22+1
l សំណល់រៀងគ្នាគឺ $3,\ 9,\ 5,\ 4,\ 1$។ ¦ The remainders are $3,\ 9,\ 5,\ 4,\ 1$ in this order.
p ដោយ $37=5\times7+2$ គេបាន $3^{37}=(3^5)^7\times3^2$ ¦ Since $37=5\times7+2$, $3^{37}=(3^5)^7\times3^2$
l $3^5$ មានសំណល់ $1$ នោះ $(3^5)^7$ មានសំណល់ $1^7=1$ ហើយ $3^{37}$ មានសំណល់ $1\times9=9$ ¦ $3^5$ leaves $1$, so $(3^5)^7$ leaves $1^7=1$ and $3^{37}$ leaves $1\times9=9$
l ដូចនេះ សំណល់គឺ $9$។ ¦ So the remainder is $9$.
k3 $y=37-7x\gt0$ នោះ $x\le5$ ¦ $y=37-7x\gt0$, so $x\le5$
tab $x$ | $1$ | $2$ | $3$ | $4$ | $5$ ;; $y$ | $30$ | $23$ | $16$ | $9$ | $2$
l ដូចនេះ $(1,\ 30)$ , $(2,\ 23)$ , $(3,\ 16)$ , $(4,\ 9)$ , $(5,\ 2)$។ ¦ So $(1,\ 30)$ , $(2,\ 23)$ , $(3,\ 16)$ , $(4,\ 9)$ , $(5,\ 2)$.
q
*
p ចំពោះ $k=0$៖ $7^0-1=0$ ចែកដាច់នឹង $8$ ¦ For $k=0$: $7^0-1=0$ is divisible by $8$
p ឧបមាថា $8$ ចែកដាច់ $7^{2k}-1$ គឺ $7^{2k}-1=8m$ ¦ Suppose that $8$ divides $7^{2k}-1$, that is $7^{2k}-1=8m$
L 7^{2(k+1)}-1=49\times7^{2k}-1 ; =49(7^{2k}-1)+48 ; =49\times8m+8\times6 ; =8(49m+6)
l នោះ $8$ ចែកដាច់ $7^{2(k+1)}-1$ ដែរ។ ¦ So $8$ also divides $7^{2(k+1)}-1$.
l ដូចនេះ $8$ ចែកដាច់ $7^{2k}-1$ ចំពោះគ្រប់ចំនួនគត់ធម្មជាតិ $k$។ ¦ So $8$ divides $7^{2k}-1$ for every natural number $k$.
*
L n^4-n^2=n^2(n^2-1) ; =n\cdot(n-1)n(n+1)
l $(n-1)n(n+1)$ ជាផលគុណបីចំនួនគត់តគ្នា នោះចែកដាច់នឹង $3$ ¦ $(n-1)n(n+1)$ is a product of three consecutive integers, so it is divisible by $3$
l បើ $n$ គូ នោះ $n^2$ ចែកដាច់នឹង $4$ ¦ If $n$ is even, $n^2$ is divisible by $4$
l បើ $n$ សេស នោះ $n-1$ និង $n+1$ សុទ្ធតែគូ នាំឱ្យ $(n-1)(n+1)$ ចែកដាច់នឹង $4$ ¦ If $n$ is odd, $n-1$ and $n+1$ are both even, so $(n-1)(n+1)$ is divisible by $4$
l $3$ និង $4$ គ្មានតួចែករួមក្រៅពី $1$ ដូចនេះ $n^4-n^2$ ចែកដាច់នឹង $3\times4=12$។ ¦ $3$ and $4$ have no common divisor except $1$, so $n^4-n^2$ is divisible by $3\times4=12$.
*
L n(n+1)(2n+1) ; =n(n+1)[(n+2)+(n-1)] ; =n(n+1)(n+2) ; \quad+(n-1)n(n+1)
l ផលគុណបីចំនួនគត់តគ្នា ចែកដាច់នឹង $2$ និងនឹង $3$ នោះចែកដាច់នឹង $6$ ¦ A product of three consecutive integers is divisible by $2$ and by $3$, so by $6$
l ដូចនេះ ផលបូកនេះ ចែកដាច់នឹង $6$។ ¦ So this sum is divisible by $6$.
*
L n^5-n=n(n^2-1)(n^2+1) ; =n(n^2-1)[(n^2-4)+5] ; =(n-2)(n-1)n(n+1)(n+2) ; \quad+5(n-1)n(n+1)
l តួទី $1$ ជាផលគុណប្រាំចំនួនគត់តគ្នា នោះចែកដាច់នឹង $2,\ 3$ និង $5$ គឺចែកដាច់នឹង $30$ ¦ Term $1$ is a product of five consecutive integers, so it is divisible by $2,\ 3$ and $5$, that is by $30$
l $(n-1)n(n+1)$ ចែកដាច់នឹង $6$ នោះតួទី $2$ ចែកដាច់នឹង $5\times6=30$ ¦ $(n-1)n(n+1)$ is divisible by $6$, so term $2$ is divisible by $5\times6=30$
l ដូចនេះ $n^5-n$ ចែកដាច់នឹង $30$។ ¦ So $n^5-n$ is divisible by $30$.
*
p ផលបូកនេះមាន $8$ តួ។ តាង $S$ ជាផលបូក៖ ¦ The sum has $8$ terms. Let $S$ be the sum:
L S=13^{1985}(1+13+\ldots+13^7) ; =13^{1985}[(1+13)+13^2(1+13) ; \quad+13^4(1+13)+13^6(1+13)] ; =13^{1985}\times14(1+13^2+13^4+13^6) ; =13^{1985}\times14(1+13^2)(1+13^4)
l ដោយ $1+13^2=170$ ដូចនេះ $S$ ចែកដាច់នឹង $170$។ ¦ Since $1+13^2=170$, $S$ is divisible by $170$.
*
L n(n^4-1)=n(n^2-1)(n^2+1) ; =n(n^2-1)[(n^2-4)+5] ; =(n-2)(n-1)n(n+1)(n+2) ; \quad+5n(n^2-1)
l តួទី $1$ ជាផលគុណប្រាំចំនួនគត់តគ្នា នោះចែកដាច់នឹង $5$ ហើយតួទី $2$ ជាពហុគុណនៃ $5$ ¦ Term $1$ is a product of five consecutive integers, so it is divisible by $5$; term $2$ is a multiple of $5$
l ដូចនេះ $n(n^4-1)$ ចែកដាច់នឹង $5$។ ¦ So $n(n^4-1)$ is divisible by $5$.
*
p ស្រាយតាមកំណើន ចំពោះ $n$ ជាចំនួនគត់ធម្មជាតិ។ តាង $A_n=4^n+6n-1$ ¦ By induction, for natural numbers $n$. Let $A_n=4^n+6n-1$
l $A_0=1+0-1=0$ ចែកដាច់នឹង $9$ ¦ $A_0=1+0-1=0$ is divisible by $9$
p ឧបមាថា $A_n$ ចែកដាច់នឹង $9$ ¦ Suppose that $A_n$ is divisible by $9$
L A_{n+1}=4\times4^n+6(n+1)-1 ; =4(4^n+6n-1)-18n+9 ; =4A_n-9(2n-1)
l នោះ $A_{n+1}$ ចែកដាច់នឹង $9$ ដែរ។ ¦ So $A_{n+1}$ is also divisible by $9$.
l ដូចនេះ $4^n+6n-1$ ចែកដាច់នឹង $9$ ចំពោះគ្រប់ $n$។ ¦ So $4^n+6n-1$ is divisible by $9$ for every $n$.
*
l បើ $a$ ឬ $b$ ចែកដាច់នឹង $3$ នោះ $ab(a^2-b^2)$ ចែកដាច់នឹង $3$ ¦ If $a$ or $b$ is divisible by $3$, then $ab(a^2-b^2)$ is divisible by $3$
p បើ $a$ និង $b$ ចែកមិនដាច់នឹង $3$ គេសរសេរ $a=3k\pm1$ ¦ If neither $a$ nor $b$ is divisible by $3$, write $a=3k\pm1$
L a^2=9k^2\pm6k+1 ; =3(3k^2\pm2k)+1
l $a^2$ មានសំណល់ $1$ ហើយ $b^2$ ក៏មានសំណល់ $1$ ដែរ នោះ $a^2-b^2$ ចែកដាច់នឹង $3$ ¦ $a^2$ leaves the remainder $1$, and so does $b^2$ (remainder $1$), so $a^2-b^2$ is divisible by $3$
l ដូចនេះ $ab(a^2-b^2)$ ចែកដាច់នឹង $3$។ ¦ So $ab(a^2-b^2)$ is divisible by $3$.
*
L 34^{57}-1 ; =(34-1)(34^{56}+34^{55}+\ldots+1) ; =33(34^{56}+34^{55}+\ldots+1) ; =11\times3(34^{56}+34^{55}+\ldots+1)
l ដូចនេះ $34^{57}-1$ ចែកដាច់នឹង $11$។ ¦ So $34^{57}-1$ is divisible by $11$.
*
p $65=9\times7+2$ នោះ $65^m$ និង $2^m$ មានសំណល់ដូចគ្នា ហើយ $2^6=64=9\times7+1$ ¦ $65=9\times7+2$, so $65^m$ and $2^m$ leave the same remainder, and $2^6=64=9\times7+1$
l $65^{6k}$ មានសំណល់ដូច $(2^6)^k$ គឺ $1$។ គុណនឹង $2$ ម្តងមួយៗ៖ ¦ $65^{6k}$ leaves the same remainder as $(2^6)^k$, which is $1$. Multiply by $2$ each time:
tab $65^{6k}$ | $1$ ;; $65^{6k+1}$ | $2$ ;; $65^{6k+2}$ | $4$ ;; $65^{6k+3}$ | $8$ ;; $65^{6k+4}$ | $16-9=7$ ;; $65^{6k+5}$ | $14-9=5$
l ដូចនេះ សំណល់រៀងគ្នាគឺ $1,\ 2,\ 4,\ 8,\ 7,\ 5$។ ¦ So the remainders are $1,\ 2,\ 4,\ 8,\ 7,\ 5$ in this order.
*
l $437=4\times109+1$ នោះ $437^{25}$ មានសំណល់ $1^{25}=1$ ¦ $437=4\times109+1$, so $437^{25}$ leaves $1^{25}=1$
l $214=2\times107$ នោះ $214^{29}=2^{29}\times107^{29}$ ចែកដាច់នឹង $4$ ¦ $214=2\times107$, so $214^{29}=2^{29}\times107^{29}$ is divisible by $4$
l ដូចនេះ សំណល់គឺ $1$។ ¦ So the remainder is $1$.
*
k1 $3286=10\times328+6$ ហើយ $6^2=36=10\times3+6$ នោះគ្រប់ស្វ័យគុណនៃ $6$ មានសំណល់ $6$ ¦ $3286=10\times328+6$ and $6^2=36=10\times3+6$, so every power of $6$ leaves $6$
l សំណល់គឺ $6$ ¦ The remainder is $6$
k2 $371=5\times74+1$ នោះ $371^{238}$ មានសំណល់ $1^{238}=1$ ¦ $371=5\times74+1$, so $371^{238}$ leaves $1^{238}=1$
l សំណល់គឺ $1$ ¦ The remainder is $1$
k3 $76=12\times6+4$ ហើយ $4^2=16=12\times1+4$ នោះគ្រប់ស្វ័យគុណនៃ $4$ មានសំណល់ $4$ ¦ $76=12\times6+4$ and $4^2=16=12\times1+4$, so every power of $4$ leaves $4$
l សំណល់គឺ $4$ ¦ The remainder is $4$
k4 $42573=9\times4730+3$ ហើយ $3^{17}=3^2\times3^{15}=9\times3^{15}$ ចែកដាច់នឹង $9$ ¦ $42573=9\times4730+3$, and $3^{17}=3^2\times3^{15}=9\times3^{15}$ is divisible by $9$
l សំណល់គឺ $0$ ¦ The remainder is $0$
*
- $194=7\times27+5$ នោះ $q=27$ , $r=5$ ¦ $194=7\times27+5$, so $q=27$ , $r=5$
- $-317=21\times(-16)+19$ នោះ $q=-16$ , $r=19$ ¦ $-317=21\times(-16)+19$, so $q=-16$ , $r=19$
- $487=9\times54+1$ នោះ $q=54$ , $r=1$ ¦ $487=9\times54+1$, so $q=54$ , $r=1$
- $-734=5\times(-147)+1$ នោះ $q=-147$ , $r=1$ ¦ $-734=5\times(-147)+1$, so $q=-147$ , $r=1$
- $973=17\times57+4$ នោះ $q=57$ , $r=4$ ¦ $973=17\times57+4$, so $q=57$ , $r=4$
- $-849=13\times(-66)+9$ នោះ $q=-66$ , $r=9$ ¦ $-849=13\times(-66)+9$, so $q=-66$ , $r=9$
- $569=7\times81+2$ នោះ $q=81$ , $r=2$ ¦ $569=7\times81+2$, so $q=81$ , $r=2$
- $-671=6\times(-112)+1$ នោះ $q=-112$ , $r=1$ ¦ $-671=6\times(-112)+1$, so $q=-112$ , $r=1$
*
p $n=17q+3$ ហើយ $1000\lt17q+3\lt1080$ ¦ $n=17q+3$ and $1000\lt17q+3\lt1080$
L 997\lt17q\lt1077 ; 58.6\lt q\lt63.4
p នោះ $q\in\{59,\ 60,\ 61,\ 62,\ 63\}$ ¦ So $q\in\{59,\ 60,\ 61,\ 62,\ 63\}$
L n\in\{1006,\ 1023,\ 1040,\ 1057,\ 1074\}
*
p $y=37-7x\ge0$ នោះ $x\le5$ ¦ $y=37-7x\ge0$, so $x\le5$
tab $x$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ ;; $y$ | $37$ | $30$ | $23$ | $16$ | $9$ | $2$
l ដូចនេះ $(0,\ 37)$ , $(1,\ 30)$ , $(2,\ 23)$ , $(3,\ 16)$ , $(4,\ 9)$ , $(5,\ 2)$។ ¦ So $(0,\ 37)$ , $(1,\ 30)$ , $(2,\ 23)$ , $(3,\ 16)$ , $(4,\ 9)$ , $(5,\ 2)$.
*
L 456=29\times15+21
l ផលចែកគឺ $15$ និងសំណល់គឺ $21$។ ¦ The quotient is $15$ and the remainder is $21$.
*
k1 $1753=34b+r$ ដោយ $0\le r\lt b$ ¦ $1753=34b+r$ with $0\le r\lt b$
L 34b\le1753\lt35b ; 50.09\lt b\le51.56
l នោះ $b=51$ ហើយ $r=1753-34\times51=19$ ¦ So $b=51$ and $r=1753-34\times51=19$
l តួចែកគឺ $51$ និងសំណល់គឺ $19$។ ¦ The divisor is $51$ and the remainder is $19$.
k2 $2137=79b+r$ ដោយ $0\le r\lt b$ ¦ $2137=79b+r$ with $0\le r\lt b$
L 79b\le2137\lt80b ; 26.71\lt b\le27.05
l នោះ $b=27$ ហើយ $r=2137-79\times27=4$ ¦ So $b=27$ and $r=2137-79\times27=4$
l តួចែកគឺ $27$ និងសំណល់គឺ $4$។ ¦ The divisor is $27$ and the remainder is $4$.
`({}));

;
/* ---------- Grade 12, chapter 8 lesson 2, book 12a pages 210-217 ---------- */
{
const f1=DW('Tree diagram: the 12 divisors of 150, choosing from 1, 2, then 1, 3, then 1, 5, 5²',350,340,g=>{let r=0;[1,2].forEach((a,i)=>{const ya=20+(i*6+2.5)*27;g.t(16,ya+5,String(a));[1,3].forEach((b,j)=>{const yb=20+(i*6+j*3+1)*27;g.l(26,ya,84,yb,1.4).t(94,yb+5,String(b));[[1,'1'],[5,'5'],[25,'5²']].forEach(([v,t],k)=>{const y=20+(i*6+j*3+k)*27;g.l(104,yb,154,y,1.4).t(166,y+5,t).l(180,y,214,y,1.4).t(222,y+5,`${a}×${b}×${t} = ${a*b*v}`,15,'start');r++})})})})();
chapter('g12-primes','8.2',_`ចំនួនបឋម ¦ Prime numbers`,['g12-square-factor'],MD`
goal កំណត់និយមន័យចំនួនបឋម ¦ State the definition of a prime number || បកស្រាយទ្រឹស្តីបទនៃចំនួនបឋម ¦ Explain the theorems about prime numbers || រកឃើញពីរបៀបកំណត់ចំនួនបឋម។ ¦ Find out how to determine prime numbers.
h1 1 អនន្តភាពនៃចំនួនបឋម ¦ Infinitely many prime numbers
h2 1.1 ចំនួនបឋម ¦ Prime numbers
lab note និយមន័យ ¦ Definition || ចំនួនគត់ធម្មជាតិ $n$ ជាចំនួនបឋម លុះត្រាតែ $n\gt1$ ហើយ $n$ មានតួចែករួមតែពីរគត់គឺ $1$ និង $n$ ខ្លួនឯង។ ករណីផ្សេងពីនេះ គេហៅថា ចំនួនមិនបឋម។ ¦ A natural number $n$ is a prime number if and only if $n\gt1$ and $n$ has only two divisors, $1$ and $n$ itself. Otherwise it is called a composite number (not prime).
p ចំនួន $37$ ជាចំនួនបឋម ពីព្រោះវាមានតួចែកតែពីរគត់គឺ $1$ និងខ្លួនឯង ¦ The number $37$ is a prime number because it has only two divisors, $1$ and itself
// book: "up to six (ប្រាំមួយ): 1, 2, 3, 4, 6, 9, 18 and 36", 12 is missing
p ចំនួន $36$ មិនមែនជាចំនួនបឋមទេ ពីព្រោះវាមានតួចែកដល់ទៅប្រាំបួនគឺ $1,\ 2,\ 3,\ 4,\ 6,\ 9,\ 12,\ 18$ និង $36$។ ¦ The number $36$ is not a prime number because it has as many as nine divisors: $1,\ 2,\ 3,\ 4,\ 6,\ 9,\ 12,\ 18$ and $36$.
boxt ទ្រឹស្តីបទ ¦ Theorem || គ្រប់ចំនួនគត់ធម្មជាតិ $n$ ធំជាង $1$ មានតួចែកជាចំនួនបឋមមួយដែលជាតួចែកតូចបំផុតក្រៅពី $1$។ ¦ Every natural number $n$ greater than $1$ has a prime divisor, which is its smallest divisor other than $1$.
lab ans សម្រាយបញ្ជាក់ ¦ Proof
list បើ $n$ ជាចំនួនបឋម នោះ $n$ ជាតួចែកបឋមតូចបំផុតនៃចំនួន $n$ ខ្លួនឯង។ ¦ If $n$ is a prime number, then $n$ is itself the smallest prime divisor of $n$. || បើ $n$ មិនបឋម នោះ $n$ មានតួចែកមួយយ៉ាងតិច ដែលខុសពី $n$ ខ្លួនឯង។ ¦ If $n$ is not prime, then $n$ has at least one divisor different from $n$ itself.
p តាង $d$ ជាតួចែកតូចបំផុតនៃ $n$ ¦ Let $d$ be the smallest divisor of $n$
p ឧបមាថា $d$ មិនបឋម នោះ $d$ មានតួចែក $b$ មួយទៀត ដែល $b\lt d$។ ¦ Suppose that $d$ is not prime. Then $d$ has another divisor $b$ such that $b\lt d$.
p ដូចនេះ $b$ ក៏ជាតួចែកនៃ $n$ ដែរ នាំឱ្យយើងបាន $b|n$ និង $b\lt d$ ដែលផ្ទុយពី $d$ ជាតួចែកតូចបំផុតនៃ $n$។ ¦ So $b$ is also a divisor of $n$. We get $b|n$ and $b\lt d$, which contradicts that $d$ is the smallest divisor of $n$.
p ដូចនេះ $d$ មិនអាចមានតួចែក $b$ បានទេ មានន័យថា $d$ ជាតួចែកបឋមតូចបំផុតនៃ $n$។ ¦ So $d$ cannot have such a divisor $b$, which means that $d$ is the smallest prime divisor of $n$.
p គ្រប់ចំនួនគត់ធម្មជាតិមិនបឋម គឺមានតួចែកជាចំនួនបឋមមួយ ហើយតួចែកចំនួនបឋមជាចំនួនតូចបំផុត ក្រៅពី $1$។ ពោលគឺ គ្រប់ចំនួនគត់ធម្មជាតិក្រៅពី $1$ និងចំនួនបឋម គឺជាចំនួនមិនបឋម។ ¦ Every natural number that is not prime has a prime divisor, and this prime divisor is its smallest divisor other than $1$. That is, every natural number other than $1$ and the prime numbers is a composite number.
boxt ទ្រឹស្តីបទ ¦ Theorem || បើ $n\in\mathbb{N}$ ហើយ $n$ មិនមែនជាចំនួនបឋម នោះមានចំនួនគត់ធម្មជាតិបឋម $b$ ដែល $b|n$ និង $b^2\le n$។ ¦ If $n\in\mathbb{N}$ and $n$ is not a prime number, there is a prime natural number $b$ such that $b|n$ and $b^2\le n$.
lab ans សម្រាយបញ្ជាក់ ¦ Proof || តាង $n$ ជាចំនួនគត់ធម្មជាតិមិនបឋម។ តាមទ្រឹស្តីបទខាងលើ $n$ មានតួចែកជាចំនួនបឋមតូចបំផុតមួយតាងដោយ $b$។ គេបាន $n=bq$ ហើយ $b$ ជាតួចែកតូចបំផុតនៃ $n$ នោះ $b\le q$។ ដូចនេះ $b^2\le n$ មានន័យថា $n$ ចែកដាច់នឹងចំនួនបឋមណាមួយ ដែលការេរបស់វាតូចជាង ឬស្មើ $n$។ ¦ Let $n$ be a natural number that is not prime. By the theorem above, $n$ has a smallest prime divisor; call it $b$. We get $n=bq$, and $b$ is the smallest divisor of $n$, so $b\le q$. So $b^2\le n$, which means that $n$ is divisible by some prime number whose square is smaller than or equal to $n$.
boxt ទ្រឹស្តីបទ ¦ Theorem || បើ $n\in\mathbb{N}$ , $n$ ចែកមិនដាច់នឹងចំនួនបឋមដែលមានការេតូចជាង ឬស្មើ $n$ នោះ $n$ ជាចំនួនបឋម។ ¦ If $n\in\mathbb{N}$ , and $n$ is not divisible by any prime number whose square is smaller than or equal to $n$, then $n$ is a prime number.
lab ans សម្រាយបញ្ជាក់ ¦ Proof || ឧបមាថា $n$ មិនមែនជាចំនួនបឋម នោះតាមទ្រឹស្តីបទខាងលើ មានចំនួនគត់ធម្មជាតិបឋមចែកដាច់ $n$ ដែលការេរបស់វាតូចជាង ឬស្មើ $n$ ដែលផ្ទុយពីសម្មតិកម្មថា $n$ ចែកមិនដាច់នឹងចំនួនបឋមដែលមានការេតូចជាង ឬស្មើ $n$។ ¦ Suppose that $n$ is not a prime number. By the theorem above, there is a prime natural number that divides $n$ and whose square is smaller than or equal to $n$. This contradicts the hypothesis that $n$ is not divisible by any prime number whose square is smaller than or equal to $n$.
p ដូចនេះ $n$ មិនមែនជាចំនួនបឋម មិនពិតទេ នាំឱ្យ $n$ ជាចំនួនបឋមពិត។ ¦ So it is not true that $n$ is not prime, and therefore $n$ is a prime number.
model - បង្ហាញថា $173$ ជាចំនួនបឋម។ ¦ Show that $173$ is a prime number.
ans $173$ ចែកមិនដាច់នឹងចំនួនបឋម $2,\ 3,\ 5,\ 7,\ 11$ និង $13$ ទេ។ ¦ $173$ is not divisible by the prime numbers $2,\ 3,\ 5,\ 7,\ 11$ and $13$.
p $13$ ជាចំនួនបឋមធំបំផុត ដែល $13^2=169\le173$ ¦ $13$ is the greatest prime number such that $13^2=169\le173$
p ដូចនេះ $173$ ជាចំនួនបឋម។ ¦ So $173$ is a prime number.
do - បង្ហាញថាចំនួន $997$ ជាចំនួនបឋម។ ¦ Show that the number $997$ is a prime number.
h1 2 ការបំបែកមួយចំនួនជាផលគុណកត្តាបឋម ¦ Writing a number as a product of prime factors
h2 2.1 អត្ថិភាព និងភាពតែមួយគត់នៃការបំបែក ¦ The factorisation exists and is unique
ex - គេមានចំនួន $1001=7\times11\times13$ ដែល $7,\ 11,\ 13$ ជាកត្តាបឋម។ ¦ We have the number $1001=7\times11\times13$, where $7,\ 11,\ 13$ are prime factors.
p គេថាចំនួន $1001$ អាចបំបែកជាផលគុណនៃកត្តាបឋម។ ¦ We say that the number $1001$ can be written as a product of prime factors.
boxt ទ្រឹស្តីបទ ¦ Theorem || គ្រប់ចំនួនគត់ធម្មជាតិមិនបឋម ហើយធំជាង $1$ អាចបំបែកជាផលគុណកត្តាបឋមបាន ហើយបានតែមួយបែបគត់។ ¦ Every natural number that is not prime and is greater than $1$ can be written as a product of prime factors, and in only one way.
lab ans សម្រាយបញ្ជាក់ ¦ Proof || តាង $n$ ជាចំនួនគត់ធម្មជាតិមិនបឋម នោះ $n$ អាចមានតួចែកបឋមមួយតាងដោយ $a$ ហើយ $n=a\cdot q$។ ¦ Let $n$ be a natural number that is not prime. Then $n$ has a prime divisor, call it $a$, and $n=a\cdot q$.
list បើ $q$ ជាចំនួនបឋម នោះ $n$ អាចសរសេរជាផលគុណនៃពីរកត្តាបឋមបាន។ ដូចនេះ ទ្រឹស្តីបទខាងលើពិត។ ¦ If $q$ is a prime number, then $n$ can be written as a product of two prime factors. So the theorem above is true. || បើ $q$ មិនមែនជាចំនួនបឋម នោះ $q$ អាចមានតួចែកបឋមមួយតាងដោយ $b$ ហើយ $q=b\cdot q'$ ដែល $q'\lt q$ ¦ If $q$ is not a prime number, then $q$ has a prime divisor, call it $b$, and $q=b\cdot q'$ with $q'\lt q$
p បើ $q'$ បឋម នោះគេបាន $n=a\cdot b\cdot q'$ ហើយ $q'\lt q$។ ¦ If $q'$ is prime, we get $n=a\cdot b\cdot q'$ and $q'\lt q$.
p បើ $q'$ មិនបឋម នោះគេបង្កើតបានស្វ៊ីតនៃផលចែក៖ $q,\ q',\ q'',\ \ldots$ ជាស្វ៊ីតចុះ ហើយដែលតួចុងក្រោយជាចំនួនបឋម។ ¦ If $q'$ is not prime, we make a sequence of quotients $q,\ q',\ q'',\ \ldots$ This is a decreasing sequence whose last term is a prime number.
// book: "prime divisors of a"
p តាង $a,\ b,\ c,\ \ldots,\ l$ ជាស្វ៊ីតតួចែកបឋមនៃ $n$។ ¦ Let $a,\ b,\ c,\ \ldots,\ l$ be the sequence of prime divisors of $n$.
// book: natural numbers "greater than 1"
p ដូចនេះ គេអាចសរសេរចំនួនគត់ធម្មជាតិ $n$ ជាទម្រង់ $n=a^\alpha\times b^\beta\times c^\gamma\times\ldots\times l^\lambda$ ដែល $a,\ b,\ c,\ \ldots,\ l$ ជាចំនួនបឋម និង $\alpha,\ \beta,\ \gamma,\ \ldots,\ \lambda$ ជាចំនួនគត់ធម្មជាតិធំជាង ឬស្មើ $1$។ ¦ So the natural number $n$ can be written in the form $n=a^\alpha\times b^\beta\times c^\gamma\times\ldots\times l^\lambda$, where $a,\ b,\ c,\ \ldots,\ l$ are prime numbers and $\alpha,\ \beta,\ \gamma,\ \ldots,\ \lambda$ are natural numbers greater than or equal to $1$.
lab note សន្និដ្ឋាន ¦ Conclusion || គ្រប់ចំនួនមិនបឋម អាចសរសេរជាផលគុណនៃកត្តាបឋមបាន។ ¦ Every number that is not prime can be written as a product of prime factors.
p ដូចនេះ គ្រប់ចំនួនគត់មិនបឋមធំជាង $1$ អាចបំបែកជាផលគុណកត្តាបឋមបាន ហើយបានតែមួយបែបគត់។ ¦ So every integer that is not prime and is greater than $1$ can be written as a product of prime factors, and in only one way.
model - បំបែកចំនួន $666$ , $510511$ និង $231231$ ជាផលគុណនៃកត្តាបឋម។ ¦ Write the numbers $666$ , $510511$ and $231231$ as products of prime factors.
ans
// book: 231231 = 7×11×13×231 (231 is not prime)
L 666=2\times3\times3\times37 ; 510511=19\times97\times277 ; 231231=3\times7^2\times11^2\times13
do - បំបែកចំនួនខាងក្រោមជាផលគុណកត្តាបឋម៖ ¦ Write the numbers below as products of prime factors:
- $925925$
- $253253$
- $5!,\ 6!$ និង $7!$។ ¦ $5!,\ 6!$ and $7!$.
h2 2.2 លក្ខខណ្ឌចែកដាច់ ¦ Condition for divisibility
boxt ទ្រឹស្តីបទ ¦ Theorem || តាង $n$ និង $p$ ជាចំនួនគត់ធម្មជាតិធំជាង $1$។ ¦ Let $n$ and $p$ be natural numbers greater than $1$. || ដើម្បីឱ្យ $p$ ជាតួចែកមួយនៃ $n$ លុះត្រាតែគ្រប់តួចែកបឋមនៃ $p$ ជាតួចែកនៃ $n$ ហើយនិទស្សន្តនៃតួចែកនីមួយៗនៃ $p$ មិនធំជាងនិទស្សន្តនៃតួចែកដែលដូចរៀងគ្នានៃ $n$។ ¦ $p$ is a divisor of $n$ if and only if every prime divisor of $p$ is a divisor of $n$ and the exponent of each prime divisor of $p$ is not greater than the exponent of the same divisor of $n$.
lab ans សម្រាយបញ្ជាក់ ¦ Proof || ឧបមាថា $n=a^\alpha\times b^\beta\times c^\gamma$ ដែល $a,\ b$ និង $c$ ជាចំនួនបឋម ហើយ $\alpha,\ \beta$ និង $\gamma$ ជាចំនួនគត់ធម្មជាតិ។ ¦ Suppose that $n=a^\alpha\times b^\beta\times c^\gamma$, where $a,\ b$ and $c$ are prime numbers and $\alpha,\ \beta$ and $\gamma$ are natural numbers.
p បើ $p$ ជាតួចែកមួយនៃ $n$ នោះគេបាន $n=p\cdot q$ ហើយការបំបែក $p\cdot q$ ជាផលគុណនៃកត្តាបឋម គឺជាការបំបែក $n$ ជាផលគុណនៃកត្តាបឋមដែរ។ ដូចនេះ $p$ មិនអាចមានកត្តាបឋមផ្សេងទៀតក្រៅពី $a,\ b$ និង $c$ ទេ។ ¦ If $p$ is a divisor of $n$, then $n=p\cdot q$, and the factorisation of $p\cdot q$ into prime factors is also the factorisation of $n$ into prime factors. So $p$ cannot have any prime factor other than $a,\ b$ and $c$.
p ច្រាសមកវិញ បើ $p=a^{\alpha'}\times b^{\beta'}\times c^{\gamma'}$ ដែល $0\lt\alpha'\le\alpha$ , $0\lt\beta'\le\beta$ និង $0\lt\gamma'\le\gamma$។ ¦ Conversely, let $p=a^{\alpha'}\times b^{\beta'}\times c^{\gamma'}$ with $0\lt\alpha'\le\alpha$ , $0\lt\beta'\le\beta$ and $0\lt\gamma'\le\gamma$.
p គេអាចសរសេរ ¦ We can write
L n=p\times\frac{a^\alpha\times b^\beta\times c^\gamma}{p} ; =p\times\frac{a^\alpha\times b^\beta\times c^\gamma}{a^{\alpha'}\times b^{\beta'}\times c^{\gamma'}} ; =p\times a^{\alpha-\alpha'}\times b^{\beta-\beta'}\times c^{\gamma-\gamma'}
p នោះ $p$ គឺជាតួចែកនៃ $n$។ ¦ So $p$ is a divisor of $n$.
model
- រកសំណុំតួចែកនៃ $150$ ¦ Find the set of divisors of $150$
- បើ $n=a^\alpha\times b^\beta\times c^\gamma$ ដែល $a,\ b$ និង $c$ ជាចំនួនបឋម និង $\alpha,\ \beta$ និង $\gamma$ ជាចំនួនគត់ធម្មជាតិ បង្ហាញថាចំនួនតួចែកទាំងអស់នៃ $n$ គឺ $(\alpha+1)(\beta+1)(\gamma+1)$។ ¦ If $n=a^\alpha\times b^\beta\times c^\gamma$, where $a,\ b$ and $c$ are prime numbers and $\alpha,\ \beta$ and $\gamma$ are natural numbers, show that the number of all divisors of $n$ is $(\alpha+1)(\beta+1)(\gamma+1)$.
- ឧបមាថា $k$ ជាចំនួនគត់រ៉ឺឡាទីបវិជ្ជមាន។ រកតម្លៃអប្បបរមានៃ $k$ ដើម្បីឱ្យចំនួន $12k$ ជាការេប្រាកដ។ ¦ Suppose that $k$ is a positive integer. Find the smallest value of $k$ for which the number $12k$ is a perfect square.
ans
k1 គេបាន $150=2\times3\times5^2$។ គេអាចសរសេរកត្តាបឋមរបស់ $150$ ជាបីក្រុមគឺ៖ ¦ We get $150=2\times3\times5^2$. We can write the prime factors of $150$ in three groups:
p ក្រុមទី $1$ មានធាតុ $1,\ 2$ ក្រុមទី $2$ មានធាតុ $1,\ 3$ និងក្រុមទី $3$ មានធាតុ $1,\ 5,\ 5^2$។ ¦ group $1$ has the elements $1,\ 2$, group $2$ has the elements $1,\ 3$ and group $3$ has the elements $1,\ 5,\ 5^2$.
p គេផ្សំធាតុនៃក្រុមទី $1$ ជាមួយគ្រប់ធាតុនៃក្រុមទី $2$ រួចជាមួយគ្រប់ធាតុនៃក្រុមទី $3$ ¦ We combine the elements of group $1$ with all the elements of group $2$, then with all the elements of group $3$
@f1
p សំណុំតួចែកនៃ $150$ គឺ៖ $\{1,\ 2,\ 3,\ 5,\ 6,\ 10,$ $15,\ 25,\ 30,\ 50,\ 75,\ 150\}$។ ¦ The set of divisors of $150$ is $\{1,\ 2,\ 3,\ 5,\ 6,\ 10,$ $15,\ 25,\ 30,\ 50,\ 75,\ 150\}$.
note ក្រុមទី $1$ មាន $2$ ធាតុ ក្រុមទី $2$ មាន $2$ ធាតុ ក្រុមទី $3$ មាន $3$ ធាតុ។ តាមគោលការណ៍នៃរបាប់ ចំនួនតួចែកនៃ $150$ ស្មើ $2\times2\times3=12$។ ¦ Group $1$ has $2$ elements, group $2$ has $2$ elements and group $3$ has $3$ elements. By the counting principle, the number of divisors of $150$ is $2\times2\times3=12$.
k2 $n=a^\alpha\times b^\beta\times c^\gamma$
p កត្តារបស់ $n$ ចែកជា $3$ ក្រុម៖ ¦ The factors of $n$ are divided into $3$ groups:
l ក្រុមទី $1$៖ $1,\ a,\ a^2,\ \ldots,\ a^\alpha$ ដែលមាន $\alpha+1$ ធាតុ ¦ Group $1$: $1,\ a,\ a^2,\ \ldots,\ a^\alpha$, which has $\alpha+1$ elements
l ក្រុមទី $2$៖ $1,\ b,\ b^2,\ \ldots,\ b^\beta$ ដែលមាន $\beta+1$ ធាតុ ¦ Group $2$: $1,\ b,\ b^2,\ \ldots,\ b^\beta$, which has $\beta+1$ elements
l ក្រុមទី $3$៖ $1,\ c,\ c^2,\ \ldots,\ c^\gamma$ ដែលមាន $\gamma+1$ ធាតុ ¦ Group $3$: $1,\ c,\ c^2,\ \ldots,\ c^\gamma$, which has $\gamma+1$ elements
p ដើម្បីបានតួចែក $n$ គេផ្សំធាតុនៃក្រុមទាំង $3$។ ¦ To get a divisor of $n$ we combine elements of the $3$ groups.
p តាមគោលការណ៍នៃរបាប់ ចំនួនតួចែកនៃ $n$ ស្មើ $(\alpha+1)(\beta+1)(\gamma+1)$។ ¦ By the counting principle, the number of divisors of $n$ is $(\alpha+1)(\beta+1)(\gamma+1)$.
k3 ដោយ $k$ ជាចំនួនគត់រ៉ឺឡាទីបវិជ្ជមាន នោះគេបាន $12k=2^2\cdot3\cdot k$។ ¦ Since $k$ is a positive integer, we get $12k=2^2\cdot3\cdot k$.
p ដើម្បីឱ្យ $12k=2^2\cdot3\cdot k$ ជាការេប្រាកដ គេគ្រាន់តែឱ្យ $3k$ ជាការេប្រាកដ។ ¦ For $12k=2^2\cdot3\cdot k$ to be a perfect square, it is enough that $3k$ is a perfect square.
p គេបាន៖ $3k=a^2$ , $a$ ជាចំនួនគត់វិជ្ជមាន នាំឱ្យ $k=\frac{a^2}{3}=\frac{a\times a}{3}$ ¦ We get $3k=a^2$ , with $a$ a positive integer, so $k=\frac{a^2}{3}=\frac{a\times a}{3}$
p ដោយ $k$ ជាចំនួនគត់វិជ្ជមាន នោះ $a$ ត្រូវចែកដាច់នឹង $3$ ឬ $a$ ជាពហុគុណនៃ $3$ ¦ Since $k$ is a positive integer, $a$ must be divisible by $3$, or $a$ is a multiple of $3$
L a\in\{3,\ 6,\ 9,\ 12,\ \ldots\}
p បើ $a=3$ នោះ $k=\frac{3\times3}{3}=3$ ហើយ $12k=12\times3=36$ ជាការេប្រាកដ ¦ If $a=3$, then $k=\frac{3\times3}{3}=3$ and $12k=12\times3=36$ is a perfect square
p ដូចនេះ តម្លៃតូចបំផុតនៃ $k$ ដែល $12k$ ជាការេប្រាកដគឺ $k=3$។ ¦ So the smallest value of $k$ for which $12k$ is a perfect square is $k=3$.
note
tab $a$ | $3$ | $6$ | $9$ | … ;; $k$ | $3$ | $12$ | $27$ | … ;; $12k$ | $\small36{=}6^2$ | $\small144{=}12^2$ | $\small324{=}18^2$ | …
do
- រកសំណុំតួចែកនៃ $4258$ និង $30030$ រួចរកចំនួនតួចែកនៃចំនួនទាំងនេះ។ ¦ Find the sets of divisors of $4258$ and $30030$, then find the number of divisors of these numbers.
- រកតម្លៃអប្បបរមានៃ $m$ ដែលធ្វើឱ្យ $20\times m$ ជាការេនៃមួយចំនួនគត់រ៉ឺឡាទីប។ ¦ Find the smallest value of $m$ that makes $20\times m$ the square of an integer.
sum • ចំនួនគត់ធម្មជាតិ $n$ ជាចំនួនបឋម កាលណា $n$ មានតួចែកតែពីរគត់គឺ $1$ និង $n$ ខ្លួនឯង។ ករណីផ្សេងពីនេះ គេហៅថា ចំនួនមិនបឋម។ ¦ • A natural number $n$ is a prime number when $n$ has only two divisors, $1$ and $n$ itself. Otherwise it is called a composite number (not prime). || • គ្រប់ចំនួនគត់ធម្មជាតិ $n$ ធំជាង $1$ មានតួចែកជាចំនួនបឋមមួយដែលជាតួចែកតូចបំផុតក្រៅពី $1$។ ¦ • Every natural number $n$ greater than $1$ has a prime divisor, which is its smallest divisor other than $1$. || • បើ $n\in\mathbb{N}$ ហើយ $n$ មិនមែនជាចំនួនបឋម នោះមានចំនួនបឋម $b$ ដែល $b|n$ និង $b^2\le n$។ ¦ • If $n\in\mathbb{N}$ and $n$ is not a prime number, there is a prime number $b$ such that $b|n$ and $b^2\le n$. || • បើ $n\in\mathbb{N}$ , $n$ ចែកមិនដាច់នឹងចំនួនបឋមដែលមានការេតូចជាង ឬស្មើ $n$ នោះ $n$ ជាចំនួនបឋម។ ¦ • If $n\in\mathbb{N}$ , and $n$ is not divisible by any prime number whose square is smaller than or equal to $n$, then $n$ is a prime number. || • ដើម្បីស្គាល់ចំនួន $a$ ជាចំនួនបឋម គេចែក $a$ នឹងចំនួនបឋមតៗគ្នា។ បើគ្មានវិធីចែកណាមួយផ្តល់សំណល់ $0$ និងផលចែកតូចជាងតួចែកដែលបានយកមកប្រើនោះ $a$ ជាចំនួនបឋម។ ¦ • To find out whether a number $a$ is prime, we divide $a$ by the prime numbers one after another. If none of the divisions gives the remainder $0$, until the quotient is smaller than the divisor used, then $a$ is a prime number. || • ស្វ៊ីតនៃចំនួនបឋម ជាស្វ៊ីតអនន្តតួ។ ¦ • The sequence of prime numbers has infinitely many terms. || • គ្រប់ចំនួនគត់ធម្មជាតិមិនបឋម ហើយធំជាង $1$ អាចបំបែកជាផលគុណនៃកត្តាបឋមបាន ហើយបានតែមួយបែបគត់។ ¦ • Every natural number that is not prime and is greater than $1$ can be written as a product of prime factors, and in only one way.
q
* បញ្ជាក់ថាចំនួន $937$ និង $1933$ ជាចំនួនបឋម។ ¦ Verify that the numbers $937$ and $1933$ are prime numbers.
* តើចំនួន $3411$ , $2677$ និង $191$ ជាចំនួនបឋមឬទេ? ¦ Are the numbers $3411$ , $2677$ and $191$ prime numbers?
* គេឱ្យសំណុំ $E=\{122,\ 123,\ 124,\ 125,\ 126\}$។ តើសំណុំ $E$ មានធាតុជាចំនួនបឋមឬទេ? ¦ Given the set $E=\{122,\ 123,\ 124,\ 125,\ 126\}$. Does the set $E$ have an element that is a prime number?
* ផ្ទៀងផ្ទាត់ថាសំណុំ $E=\{5042,\ 5043,\ 5044,$ $5045,\ 5046,\ 5047\}$ គ្មានធាតុជាចំនួនបឋមឬទេ? ¦ Check whether the set $E=\{5042,\ 5043,\ 5044,$ $5045,\ 5046,\ 5047\}$ has no element that is a prime number.
* បំបែកចំនួន $126,\ 525$ និង $720$ ជាផលគុណកត្តាបឋម។ ¦ Write the numbers $126,\ 525$ and $720$ as products of prime factors.
* បំបែកចំនួន $5042$ និង $6045$ ជាផលគុណកត្តាបឋម។ ¦ Write the numbers $5042$ and $6045$ as products of prime factors.
* បំបែកចំនួន $925925$ និង $253253$ ជាផលគុណកត្តាបឋម។ ¦ Write the numbers $925925$ and $253253$ as products of prime factors.
* បំបែកចំនួន $5!$ , $6!$ និង $7!$ ជាផលគុណកត្តាបឋម។ ¦ Write the numbers $5!$ , $6!$ and $7!$ as products of prime factors.
* ចូរកំណត់ចំនួនបឋមដែលតូចជាង $100$។ ¦ Determine the prime numbers smaller than $100$.
* $n$ ជាចំនួនគត់ធម្មជាតិ ដែល $n\ge3$។ បង្ហាញថាបើ $n$ ជាចំនួនបឋម នោះ $n+1$ មិនមែនជាចំនួនបឋម។ ¦ $n$ is a natural number with $n\ge3$. Show that if $n$ is a prime number, then $n+1$ is not a prime number.
* $n$ ជាចំនួនគត់ធម្មជាតិ ដែល $n\ge3$។ បង្ហាញថាបើ $n$ ជាចំនួនបឋម នោះ $n+3$ មិនមែនជាចំនួនបឋម។ ¦ $n$ is a natural number with $n\ge3$. Show that if $n$ is a prime number, then $n+3$ is not a prime number.
* $n$ ជាចំនួនបឋម។ បង្ហាញថា $n^2$ មិនមែនជាចំនួនបឋម។ ¦ $n$ is a prime number. Show that $n^2$ is not a prime number.
* $n$ ជាចំនួនបឋមដែល $n\ge3$។ បង្ហាញថា $n^2+1$ និង $n^2-1$ មិនមែនជាចំនួនបឋម។ ¦ $n$ is a prime number with $n\ge3$. Show that $n^2+1$ and $n^2-1$ are not prime numbers.
* តាង $n$ ជាចំនួនគត់ធម្មជាតិ ដែល $n\ge3$។ តើ $n^2-n$ ជាចំនួនបឋមឬទេ? ¦ Let $n$ be a natural number with $n\ge3$. Is $n^2-n$ a prime number?
* តាង $n$ ជាចំនួនគត់ធម្មជាតិ ដែល $n\ge4$។ តើ $n^2-4n+3$ ជាចំនួនបឋមឬទេ? ¦ Let $n$ be a natural number with $n\ge4$. Is $n^2-4n+3$ a prime number?
// book: part ខ "f(n) ∈ N"; chapter exercise 14 prints the same exercise with ∉
* តាង $p$ ជាចំនួនបឋម ហើយ $f$ ជាអនុគមន៍កំណត់ដោយ $f(x)=\frac{2x^2+p}{x}$។ ¦ Let $p$ be a prime number and $f$ the function given by $f(x)=\frac{2x^2+p}{x}$.
- រក $f(1)$ និង $f(p)$។ ¦ Find $f(1)$ and $f(p)$.
- បង្ហាញថា ចំពោះគ្រប់ចំនួនគត់ធម្មជាតិ $n$ ផ្សេងពី $1$ និង $p$ គេបាន $f(n)\notin\mathbb{N}$។ ¦ Show that for every natural number $n$ different from $1$ and $p$ we have $f(n)\notin\mathbb{N}$.
* រកតម្លៃអប្បបរមានៃ $k$ ដែលធ្វើឱ្យ $30k$ ជាការេប្រាកដ។ ¦ Find the smallest value of $k$ that makes $30k$ a perfect square.
* រកគ្រប់ចំនួនគត់រ៉ឺឡាទីប $x$ ដែល $x^2-2x+2$ ជាចំនួនបឋមតូចជាង $10$។ ¦ Find all integers $x$ such that $x^2-2x+2$ is a prime number smaller than $10$.
* តើចំនួន $n!+1$ ជាចំនួនបឋមឬទេ ចំពោះ $n\in\{1,\ 3,\ 4,\ 5,\ 6\}$? ¦ Is the number $n!+1$ a prime number for $n\in\{1,\ 3,\ 4,\ 5,\ 6\}$?
* $p$ ជាចំនួនបឋមតូចជាង $10$។ បង្ហាញថា $2^p-2$ ចែកដាច់នឹង $p$។ ¦ $p$ is a prime number smaller than $10$. Show that $2^p-2$ is divisible by $p$.
* រកសំណុំតួចែកនៃ $720$។ ¦ Find the set of divisors of $720$.
// book: part ឃ "2.700"
* បំបែកចំនួនខាងក្រោមជាកត្តាបឋម រួចរកចំនួនតួចែកនៃចំនួនទាំងនោះ៖ ¦ Write the numbers below as products of prime factors, then find the number of divisors of each number:
- $360$
- $1350$
- $1500$
- $2700$
// book: the fraction (36x + 25)/(20x) "= 13"
* បង្ហាញថាចំពោះ $x=1$ , $x=2$ , $x=3$ ប្រភាគ $\frac{36x+25}{20x}$ ជាប្រភាគសម្រួលមិនបាន។ ¦ Show that for $x=1$ , $x=2$ , $x=3$ the fraction $\frac{36x+25}{20x}$ is irreducible.
* រកចំនួនគត់ធម្មជាតិ $n$ ដែលនាំឱ្យប្រភាគ $\frac{n^2+n+6}{n+1}$ ក្លាយទៅជាចំនួនគត់វិជ្ជមាន។ ¦ Find the natural numbers $n$ for which the fraction $\frac{n^2+n+6}{n+1}$ becomes a positive integer.
* សម្រួលប្រភាគខាងក្រោម៖ ¦ Simplify the fractions below:
- $\frac{474}{534}$
- $\frac{1005}{885}$
- $\frac{1020}{1260}$
- $\frac{51300}{16650}$
`({f1}));
}

;
/* ---------- Answers to grade 12, chapter 8 lesson 2, book 12a pages 210-217 ---------- */
{
// Remainders r of n divided by the primes p with p² ≤ n, six in a row
const R=n=>{const P=[];for(let p=2;p*p<=n;p++)if(P.every(q=>p%q))P.push(p);const T=[];for(let i=0;i<P.length;i+=6){const c=P.slice(i,i+6),e=Array(6-c.length).fill('');T.push(['$p$',...c.map(p=>`$${p}$`),...(i?e:[])],['$r$',...c.map(p=>`$${n%p}$`),...(i?e:[])])}return['tab',T]};
answers('g12-primes',MA`
do
*
p $31$ ជាចំនួនបឋមធំបំផុត ដែល $31^2=961\le997$ (ព្រោះ $37^2=1369$)។ ចែក $997$ នឹងចំនួនបឋម $p\le31$ បានសំណល់ $r$៖ ¦ $31$ is the greatest prime such that $31^2=961\le997$ (because $37^2=1369$). Divide $997$ by the primes $p\le31$; the remainders $r$ are:
@r997
l គ្មានសំណល់ណាស្មើ $0$ ដូចនេះ $997$ ជាចំនួនបឋម។ ¦ No remainder is $0$, so $997$ is a prime number.
*
k1 $925925=925\times1001$
L 925=5^2\times37 ; 1001=7\times11\times13 ; 925925=5^2\times7\times11\times13\times37
k2 $253253=253\times1001$
L 253=11\times23 ; 253253=7\times11^2\times13\times23
k3
L 5!=120=2^3\times3\times5 ; 6!=6\times5!=2^4\times3^2\times5 ; 7!=7\times6!=2^4\times3^2\times5\times7
*
k1 $4258=2\times2129$ ហើយ $2129$ ជាចំនួនបឋម (ចែកមិនដាច់នឹងចំនួនបឋម $p\le43$ ហើយ $47^2=2209\gt2129$) ¦ $4258=2\times2129$, and $2129$ is prime (it is not divisible by any prime $p\le43$, and $47^2=2209\gt2129$)
l សំណុំតួចែក៖ $\{1,\ 2,\ 2129,\ 4258\}$ ¦ Set of divisors: $\{1,\ 2,\ 2129,\ 4258\}$
l ចំនួនតួចែក៖ $(1+1)(1+1)=4$ ¦ Number of divisors: $(1+1)(1+1)=4$
L 30030 ; =2\times3\times5\times7\times11\times13
l ចំនួនតួចែក៖ $(1+1)^6=2^6=64$ ¦ Number of divisors: $(1+1)^6=2^6=64$
p សំណុំតួចែក៖ $\{1,\ 2,\ 3,\ 5,\ 6,\ 7,$ $10,\ 11,\ 13,\ 14,\ 15,$ $21,\ 22,\ 26,\ 30,\ 33,$ $35,\ 39,\ 42,\ 55,\ 65,$ $66,\ 70,\ 77,\ 78,\ 91,$ $105,\ 110,\ 130,\ 143,$ $154,\ 165,\ 182,\ 195,$ $210,\ 231,\ 273,\ 286,$ $330,\ 385,\ 390,\ 429,$ $455,\ 462,\ 546,\ 715,$ $770,\ 858,\ 910,$ $1001,\ 1155,\ 1365,$ $1430,\ 2002,\ 2145,$ $2310,\ 2730,\ 3003,$ $4290,\ 5005,\ 6006,$ $10010,\ 15015,$ $30030\}$ ¦ Set of divisors: $\{1,\ 2,\ 3,\ 5,\ 6,\ 7,$ $10,\ 11,\ 13,\ 14,\ 15,$ $21,\ 22,\ 26,\ 30,\ 33,$ $35,\ 39,\ 42,\ 55,\ 65,$ $66,\ 70,\ 77,\ 78,\ 91,$ $105,\ 110,\ 130,\ 143,$ $154,\ 165,\ 182,\ 195,$ $210,\ 231,\ 273,\ 286,$ $330,\ 385,\ 390,\ 429,$ $455,\ 462,\ 546,\ 715,$ $770,\ 858,\ 910,$ $1001,\ 1155,\ 1365,$ $1430,\ 2002,\ 2145,$ $2310,\ 2730,\ 3003,$ $4290,\ 5005,\ 6006,$ $10010,\ 15015,$ $30030\}$
k2 $20m=2^2\times5\times m$
p ដើម្បីឱ្យ $20m$ ជាការេ គេត្រូវឱ្យ $5m$ ជាការេ នោះ $m=5t^2$ ($t$ ជាចំនួនគត់វិជ្ជមាន) ¦ For $20m$ to be a square, $5m$ must be a square, so $m=5t^2$ ($t$ a positive integer)
l តម្លៃតូចបំផុតគឺ $m=5$ ហើយ $20\times5=100=10^2$។ ¦ The smallest value is $m=5$, and $20\times5=100=10^2$.
q
*
p $937$៖ $29^2=841\le937$ និង $31^2=961\gt937$។ សំណល់ $r$ ពេលចែក $937$ នឹងចំនួនបឋម $p\le29$៖ ¦ $937$: $29^2=841\le937$ and $31^2=961\gt937$. The remainders $r$ of $937$ divided by the primes $p\le29$:
@r937
l គ្មានសំណល់ណាស្មើ $0$ ដូចនេះ $937$ ជាចំនួនបឋម។ ¦ No remainder is $0$, so $937$ is a prime number.
p $1933$៖ $43^2=1849\le1933$ និង $47^2=2209\gt1933$។ សំណល់ $r$ ពេលចែក $1933$ នឹងចំនួនបឋម $p\le43$៖ ¦ $1933$: $43^2=1849\le1933$ and $47^2=2209\gt1933$. The remainders $r$ of $1933$ divided by the primes $p\le43$:
@r1933
l គ្មានសំណល់ណាស្មើ $0$ ដូចនេះ $1933$ ជាចំនួនបឋម។ ¦ No remainder is $0$, so $1933$ is a prime number.
*
l $3411=9\times379$ ដូចនេះ $3411$ មិនមែនជាចំនួនបឋម។ ¦ $3411=9\times379$, so $3411$ is not a prime number.
p $2677$៖ $47^2=2209\le2677$ និង $53^2=2809\gt2677$ ¦ $2677$: $47^2=2209\le2677$ and $53^2=2809\gt2677$
@r2677
l គ្មានសំណល់ណាស្មើ $0$ ដូចនេះ $2677$ ជាចំនួនបឋម។ ¦ No remainder is $0$, so $2677$ is a prime number.
p $191$៖ $13^2=169\le191$ និង $17^2=289\gt191$ ¦ $191$: $13^2=169\le191$ and $17^2=289\gt191$
@r191
l គ្មានសំណល់ណាស្មើ $0$ ដូចនេះ $191$ ជាចំនួនបឋម។ ¦ No remainder is $0$, so $191$ is a prime number.
*
L 122=2\times61 ; 123=3\times41 ; 124=2^2\times31 ; 125=5^3 ; 126=2\times3^2\times7
l ដូចនេះ $E$ គ្មានធាតុជាចំនួនបឋមទេ។ ¦ So no element of $E$ is a prime number.
*
L 5042=2\times2521 ; 5043=3\times41^2 ; 5044=2^2\times13\times97 ; 5045=5\times1009 ; 5046=2\times3\times29^2 ; 5047=7^2\times103
l ធាតុនីមួយៗមានតួចែកក្រៅពី $1$ និងខ្លួនឯង ដូចនេះ $E$ គ្មានធាតុជាចំនួនបឋមទេ។ ¦ Each element has a divisor other than $1$ and itself, so no element of $E$ is a prime number.
*
L 126=2\times3^2\times7 ; 525=3\times5^2\times7 ; 720=2^4\times3^2\times5
*
L 5042=2\times2521 ; 6045=3\times5\times13\times31
l $2521$ ជាចំនួនបឋម ព្រោះវាចែកមិនដាច់នឹងចំនួនបឋម $p\le47$ ហើយ $53^2=2809\gt2521$ ¦ $2521$ is prime because it is not divisible by any prime $p\le47$, and $53^2=2809\gt2521$
*
L 925925=925\times1001 ; =5^2\times7\times11\times13\times37 ; 253253=253\times1001 ; =7\times11^2\times13\times23
*
L 5!=120=2^3\times3\times5 ; 6!=720=2^4\times3^2\times5 ; 7!=5040=2^4\times3^2\times5\times7
*
p ដោយ $11^2=121\gt100$ គេលុបពហុគុណនៃ $2,\ 3,\ 5$ និង $7$ (ក្រៅពីខ្លួនវា) ក្នុងចំនួនពី $2$ ដល់ $99$។ នៅសល់ $25$ ចំនួន៖ ¦ Since $11^2=121\gt100$, cross out the multiples of $2,\ 3,\ 5$ and $7$ (except these numbers) among the numbers from $2$ to $99$. There are $25$ numbers left:
L 2,\ 3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19 ; 23,\ 29,\ 31,\ 37,\ 41,\ 43,\ 47 ; 53,\ 59,\ 61,\ 67,\ 71,\ 73,\ 79 ; 83,\ 89,\ 97
*
p $n$ បឋម ហើយ $n\ge3$ នោះ $n$ ចែកមិនដាច់នឹង $2$ គឺ $n$ ជាចំនួនសេស ¦ $n$ is prime and $n\ge3$, so $n$ is not divisible by $2$: $n$ is odd
l $n+1$ ជាចំនួនគូ ហើយ $n+1\ge4$ នោះ $2$ ជាតួចែកនៃ $n+1$ ដែលខុសពី $1$ និង $n+1$ ¦ $n+1$ is even and $n+1\ge4$, so $2$ is a divisor of $n+1$ different from $1$ and $n+1$
l ដូចនេះ $n+1$ មិនមែនជាចំនួនបឋម។ ¦ So $n+1$ is not a prime number.
*
p $n$ បឋម ហើយ $n\ge3$ នោះ $n$ ជាចំនួនសេស ¦ $n$ is prime and $n\ge3$, so $n$ is odd
l $n+3$ ជាចំនួនគូ ហើយ $n+3\ge6$ នោះ $2$ ជាតួចែកនៃ $n+3$ ដែលខុសពី $1$ និង $n+3$ ¦ $n+3$ is even and $n+3\ge6$, so $2$ is a divisor of $n+3$ different from $1$ and $n+3$
l ដូចនេះ $n+3$ មិនមែនជាចំនួនបឋម។ ¦ So $n+3$ is not a prime number.
*
p $n^2=n\times n$ នោះ $n$ ជាតួចែកនៃ $n^2$ ហើយ $1\lt n\lt n^2$ ¦ $n^2=n\times n$, so $n$ is a divisor of $n^2$ and $1\lt n\lt n^2$
l $n^2$ មានតួចែកបី៖ $1,\ n,\ n^2$ ដូចនេះ $n^2$ មិនមែនជាចំនួនបឋម។ ¦ $n^2$ has three divisors $1,\ n,\ n^2$, so $n^2$ is not a prime number.
*
p $n$ បឋម ហើយ $n\ge3$ នោះ $n$ និង $n^2$ ជាចំនួនសេស ¦ $n$ is prime and $n\ge3$, so $n$ and $n^2$ are odd
l $n^2+1$ ជាចំនួនគូ ហើយ $n^2+1\ge10$ នោះវាចែកដាច់នឹង $2$ ហើយមិនមែនជាចំនួនបឋម។ ¦ $n^2+1$ is even and $n^2+1\ge10$, so it is divisible by $2$ and is not a prime number.
l $n^2-1=(n-1)(n+1)$ ដែល $n-1\ge2$ និង $n+1\ge4$ នោះវាមិនមែនជាចំនួនបឋម។ ¦ $n^2-1=(n-1)(n+1)$ with $n-1\ge2$ and $n+1\ge4$, so it is not a prime number.
*
l $n^2-n=n(n-1)$ ដែល $n\ge3$ និង $n-1\ge2$ ¦ $n^2-n=n(n-1)$ with $n\ge3$ and $n-1\ge2$
l ដូចនេះ $n^2-n$ មិនមែនជាចំនួនបឋមទេ។ ¦ So $n^2-n$ is not a prime number.
*
L n^2-4n+3=(n-1)(n-3)
l បើ $n=4$ គេបាន $3\times1=3$ ជាចំនួនបឋម ¦ If $n=4$, we get $3\times1=3$, a prime number
l បើ $n\ge5$ នោះ $n-1\ge4$ និង $n-3\ge2$ នាំឱ្យ $(n-1)(n-3)$ មិនមែនជាចំនួនបឋម ¦ If $n\ge5$, then $n-1\ge4$ and $n-3\ge2$, so $(n-1)(n-3)$ is not a prime number
l ដូចនេះ $n^2-4n+3$ ជាចំនួនបឋមតែចំពោះ $n=4$ ប៉ុណ្ណោះ។ ¦ So $n^2-4n+3$ is a prime number only for $n=4$.
*
k1
L f(1)=\frac{2\times1^2+p}{1}=p+2 ; f(p)=\frac{2p^2+p}{p}=2p+1
k2 ចំពោះ $n\ne0$៖ ¦ For $n\ne0$:
L f(n)=\frac{2n^2+p}{n}=2n+\frac{p}{n}
l បើ $f(n)\in\mathbb{N}$ នោះ $\frac{p}{n}=f(n)-2n$ ជាចំនួនគត់ គឺ $n$ ជាតួចែកនៃ $p$ ¦ If $f(n)\in\mathbb{N}$, then $\frac{p}{n}=f(n)-2n$ is an integer, so $n$ is a divisor of $p$
l $p$ បឋម នោះ $n=1$ ឬ $n=p$ ដែលផ្ទុយពីសម្មតិកម្ម ¦ $p$ is prime, so $n=1$ or $n=p$, which contradicts the hypothesis
l ដូចនេះ $f(n)\notin\mathbb{N}$។ ¦ So $f(n)\notin\mathbb{N}$.
*
L 30k=2\times3\times5\times k
l ដើម្បីឱ្យ $30k$ ជាការេប្រាកដ $k$ ត្រូវមានកត្តា $2,\ 3$ និង $5$ ¦ For $30k$ to be a perfect square, $k$ must contain the factors $2,\ 3$ and $5$
l តម្លៃតូចបំផុតគឺ $k=2\times3\times5=30$ ហើយ $30\times30=30^2$។ ¦ The smallest value is $k=2\times3\times5=30$, and $30\times30=30^2$.
*
L x^2-2x+2=(x-1)^2+1
p ចំនួនបឋមតូចជាង $10$ គឺ $2,\ 3,\ 5,\ 7$ នោះ $(x-1)^2$ ត្រូវស្មើ $1,\ 2,\ 4$ ឬ $6$។ មានតែ $1$ និង $4$ ជាការេ។ ¦ The primes smaller than $10$ are $2,\ 3,\ 5,\ 7$, so $(x-1)^2$ must be $1,\ 2,\ 4$ or $6$. Only $1$ and $4$ are squares.
l $(x-1)^2=1$ នាំឱ្យ $x=0$ ឬ $x=2$ ¦ $(x-1)^2=1$ gives $x=0$ or $x=2$
l $(x-1)^2=4$ នាំឱ្យ $x=-1$ ឬ $x=3$ ¦ $(x-1)^2=4$ gives $x=-1$ or $x=3$
l ដូចនេះ $x\in\{-1,\ 0,\ 2,\ 3\}$។ ¦ So $x\in\{-1,\ 0,\ 2,\ 3\}$.
*
l $1!+1=2$ ជាចំនួនបឋម ¦ $1!+1=2$ is prime
l $3!+1=7$ ជាចំនួនបឋម ¦ $3!+1=7$ is prime
l $4!+1=25=5^2$ មិនមែនជាចំនួនបឋម ¦ $4!+1=25=5^2$ is not prime
l $5!+1=121=11^2$ មិនមែនជាចំនួនបឋម ¦ $5!+1=121=11^2$ is not prime
l $6!+1=721=7\times103$ មិនមែនជាចំនួនបឋម ¦ $6!+1=721=7\times103$ is not prime
*
p ចំនួនបឋមតូចជាង $10$ គឺ $2,\ 3,\ 5$ និង $7$ ¦ The primes smaller than $10$ are $2,\ 3,\ 5$ and $7$
L p=2:\ 2^2-2=2=2\times1 ; p=3:\ 2^3-2=6=3\times2 ; p=5:\ 2^5-2=30=5\times6 ; p=7:\ 2^7-2=126=7\times18
l ដូចនេះ $2^p-2$ ចែកដាច់នឹង $p$។ ¦ So $2^p-2$ is divisible by $p$.
*
L 720=2^4\times3^2\times5
l ចំនួនតួចែក៖ $(4+1)(2+1)(1+1)=30$ ¦ Number of divisors: $(4+1)(2+1)(1+1)=30$
p សំណុំតួចែក៖ $\{1,\ 2,\ 3,\ 4,\ 5,\ 6,$ $8,\ 9,\ 10,\ 12,\ 15,$ $16,\ 18,\ 20,\ 24,\ 30,$ $36,\ 40,\ 45,\ 48,\ 60,$ $72,\ 80,\ 90,\ 120,$ $144,\ 180,\ 240,\ 360,$ $720\}$ ¦ Set of divisors: $\{1,\ 2,\ 3,\ 4,\ 5,\ 6,$ $8,\ 9,\ 10,\ 12,\ 15,$ $16,\ 18,\ 20,\ 24,\ 30,$ $36,\ 40,\ 45,\ 48,\ 60,$ $72,\ 80,\ 90,\ 120,$ $144,\ 180,\ 240,\ 360,$ $720\}$
*
k1
L 360=2^3\times3^2\times5 ; (3+1)(2+1)(1+1)=24
k2
L 1350=2\times3^3\times5^2 ; (1+1)(3+1)(2+1)=24
k3
L 1500=2^2\times3\times5^3 ; (2+1)(1+1)(3+1)=24
k4
L 2700=2^2\times3^3\times5^2 ; (2+1)(3+1)(2+1)=36
p ដូចនេះ ចំនួនតួចែករៀងគ្នាគឺ $24,\ 24,\ 24$ និង $36$។ ¦ So the numbers of divisors are $24,\ 24,\ 24$ and $36$ in this order.
*
l $x=1$៖ $\frac{61}{20}$ ដែល $61$ ជាចំនួនបឋម ហើយ $20=2^2\times5$ ¦ $x=1$: $\frac{61}{20}$, where $61$ is prime and $20=2^2\times5$
l $x=2$៖ $\frac{97}{40}$ ដែល $97$ ជាចំនួនបឋម ហើយ $40=2^3\times5$ ¦ $x=2$: $\frac{97}{40}$, where $97$ is prime and $40=2^3\times5$
l $x=3$៖ $\frac{133}{60}$ ដែល $133=7\times19$ ហើយ $60=2^2\times3\times5$ ¦ $x=3$: $\frac{133}{60}$, where $133=7\times19$ and $60=2^2\times3\times5$
l ភាគយក និងភាគបែងគ្មានកត្តាបឋមរួមទេ ដូចនេះ ប្រភាគទាំងបីសម្រួលមិនបាន។ ¦ The numerator and the denominator have no common prime factor, so the three fractions are irreducible.
p ក្នុងសៀវភៅមានសរសេរ $=13$ ក្រោយប្រភាគនេះ ដែលគ្មានន័យក្នុងលំហាត់នេះទេ។ ¦ In the book $=13$ is printed after the fraction; it has no meaning in this exercise.
*
L \frac{n^2+n+6}{n+1}=\frac{n(n+1)+6}{n+1} ; =n+\frac{6}{n+1}
p $n+1$ ត្រូវជាតួចែកនៃ $6$៖ $n+1\in\{1,\ 2,\ 3,\ 6\}$ ¦ $n+1$ must be a divisor of $6$: $n+1\in\{1,\ 2,\ 3,\ 6\}$
tab $n$ | $0$ | $1$ | $2$ | $5$ ;; $n+\frac{6}{n+1}$ | $6$ | $4$ | $4$ | $6$
l ដូចនេះ $n\in\{0,\ 1,\ 2,\ 5\}$។ ¦ So $n\in\{0,\ 1,\ 2,\ 5\}$.
*
- $\frac{474}{534}=\frac{6\times79}{6\times89}=\frac{79}{89}$
- $\frac{1005}{885}=\frac{15\times67}{15\times59}=\frac{67}{59}$
- $\frac{1020}{1260}=\frac{60\times17}{60\times21}=\frac{17}{21}$
- $\frac{51300}{16650}=\frac{450\times114}{450\times37}=\frac{114}{37}$
`({r997:R(997),r937:R(937),r1933:R(1933),r2677:R(2677),r191:R(191)}));
}

;
/* ---------- Grade 12, chapter 8 lesson 3 and the exercises of chapter 8, book 12a pages 218-234 ---------- */
{
// GCD(…), LCM(…) in one piece as in the book
const M=s=>MD({raw:[s.raw[0].replace(/(?<![A-Z{])(PGCD|GCD|PPCM|LCM)(?=\(|\\left|\\\{)/g,'\\mathit{$1}')]}),
q=['ផលចែក','quotient'],r=['សំណល់','remainder'],
t1=['tab',[['','$\\footnotesize 5$','$\\footnotesize 1$','$\\footnotesize 3$','$\\footnotesize 10$',q],['$\\footnotesize 5664$','$\\footnotesize 984$','$\\footnotesize 744$','$\\footnotesize 240$','$\\footnotesize 24$',''],['$\\footnotesize 744$','$\\footnotesize 240$','$\\footnotesize 24$','$\\footnotesize 0$','',r],['$r_1$','$r_2$','$r_3$','','','']]],
// book: the quotients are printed 252, 252, 252
t2=['tab',[['','$4$','$1$','$2$',q],['$1176$','$252$','$168$','$84$',''],['$168$','$84$','$0$','',r]]];
chapter('g12-gcd-lcm','8.3',_`តួចែករួម និងពហុគុណរួម ¦ Common divisors and common multiples`,['g12-bezout'],M`
goal កំណត់តួចែករួមធំបំផុត ¦ Determine the greatest common divisor || កំណត់ពហុគុណរួមតូចបំផុត។ ¦ Determine the least common multiple.
h1 1 តួចែករួមធំបំផុត ¦ Greatest common divisor
h2 1.1 តួចែករួមនៃពីរចំនួនគត់ធម្មជាតិ ¦ Common divisors of two natural numbers
boxt និយមន័យ $1$ ¦ Definition $1$ || $a$ និង $b$ ជាចំនួនគត់ធម្មជាតិ។ គ្រប់ចំនួនគត់ធម្មជាតិ $d$ ជាតួចែករួមនៃ $a$ និង $b$ កាលណា $d$ ជាតួចែកនៃ $a$ ផង និងជាតួចែកនៃ $b$ ផង។ ¦ $a$ and $b$ are natural numbers. A natural number $d$ is a common divisor of $a$ and $b$ when $d$ is a divisor of $a$ and also a divisor of $b$.
ex - $20$ ជាតួចែករួមនៃ $40$ និង $500$។ ¦ $20$ is a common divisor of $40$ and $500$.
boxt និយមន័យ $2$ ¦ Definition $2$ || តួចែករួមធំបំផុតនៃចំនួនគត់ធម្មជាតិ $a$ និង $b$ ជាចំនួនគត់ធម្មជាតិដែលធំជាងគេក្នុងចំណោមតួចែករួមនៃ $a$ និង $b$ ហើយតាងដោយ $\delta=PGCD(a,\ b)$ ឬ $\delta=GCD(a,\ b)$។ ¦ The greatest common divisor of the natural numbers $a$ and $b$ is the greatest natural number among the common divisors of $a$ and $b$. It is written $\delta=PGCD(a,\ b)$ or $\delta=GCD(a,\ b)$.
ex - តួចែកនៃ $42$ គឺ $1,\ 2,\ 3,\ 6,\ 7,\ 14,\ 21,\ 42$ ¦ The divisors of $42$ are $1,\ 2,\ 3,\ 6,\ 7,\ 14,\ 21,\ 42$
p តួចែកនៃ $30$ គឺ $1,\ 2,\ 3,\ 5,\ 6,\ 10,\ 15,\ 30$ ¦ The divisors of $30$ are $1,\ 2,\ 3,\ 5,\ 6,\ 10,\ 15,\ 30$
p តួចែករួមនៃ $42$ និង $30$ គឺ $1,\ 2,\ 3$ និង $6$ នោះគេបាន $GCD(42,\ 30)=6$។ ¦ The common divisors of $42$ and $30$ are $1,\ 2,\ 3$ and $6$, so $GCD(42,\ 30)=6$.
note បើ $a$ ជាពហុគុណនៃ $b$ នោះ $GCD(a,\ b)=b$។ ¦ If $a$ is a multiple of $b$, then $GCD(a,\ b)=b$.
ex - គេមាន $36$ ជាពហុគុណនៃ $12$ នោះគេបាន $GCD(36,\ 12)=12$។ ¦ $36$ is a multiple of $12$, so $GCD(36,\ 12)=12$.
boxt របៀបរកតួចែករួមធំបំផុត ¦ How to find the greatest common divisor || ដើម្បីរកតួចែករួមធំបំផុតនៃពីរចំនួន $a$ និង $b$ គេត្រូវបំបែក $a$ និង $b$ ជាកត្តាបឋម។ តួចែករួមធំបំផុតនៃ $a$ និង $b$ ជាផលគុណកត្តាបឋមដែលដូចគ្នា និងមាននិទស្សន្តតូចនៃ $a$ និង $b$។ ¦ To find the greatest common divisor of two numbers $a$ and $b$, write $a$ and $b$ as products of prime factors. The greatest common divisor of $a$ and $b$ is the product of the prime factors that are the same in $a$ and $b$, taken with the smaller exponent.
// book: 60 = 2×3×5
ex - $60=2^2\times3\times5$ និង $90=2\times3^2\times5$ ¦ $60=2^2\times3\times5$ and $90=2\times3^2\times5$
p ដូចនេះ $GCD(60,\ 90)=2\times3\times5=30$។ ¦ So $GCD(60,\ 90)=2\times3\times5=30$.
do - រកតួចែករួមធំបំផុតនៃចំនួនខាងក្រោម៖ ¦ Find the greatest common divisor of the numbers below:
- $36$ និង $180$ ¦ $36$ and $180$
- $56$ និង $84$ ¦ $56$ and $84$
- $60,\ 84$ និង $96$ ¦ $60,\ 84$ and $96$
- $96,\ 144$ និង $180$។ ¦ $96,\ 144$ and $180$.
boxt និយមន័យ $3$ ¦ Definition $3$ || ពីរចំនួនគត់ធម្មជាតិ $a$ និង $b$ ជាចំនួនបឋមរវាងគ្នា កាលណា $GCD(a,\ b)=1$។ ¦ Two natural numbers $a$ and $b$ are relatively prime when $GCD(a,\ b)=1$.
ex - $9$ និង $8$ ជាចំនួនបឋមរវាងគ្នា ពីព្រោះ $GCD(9,\ 8)=1$។ ¦ $9$ and $8$ are relatively prime because $GCD(9,\ 8)=1$.
p ប្រភាគ $\frac{4}{15}$ មានភាគយក និងភាគបែងជាចំនួនបឋមរវាងគ្នា ព្រោះ $GCD(4,\ 15)=1$។ ¦ The numerator and the denominator of the fraction $\frac{4}{15}$ are relatively prime because $GCD(4,\ 15)=1$.
p គេថា $\frac{4}{15}$ ជាប្រភាគសម្រួលមិនបាន។ ¦ We say that $\frac{4}{15}$ is an irreducible fraction.
do - សម្រួលប្រភាគខាងក្រោម៖ ¦ Simplify the fractions below:
- $\frac{1581}{306}$
- $\frac{912}{12312}$
h2 1.2 លក្ខណៈនៃតួចែករួមធំបំផុតនៃពីរចំនួន ¦ Properties of the greatest common divisor of two numbers
p គេមានពីរចំនួនគត់ធម្មជាតិ $a$ និង $b$។ ¦ We have two natural numbers $a$ and $b$.
list បើ $a$ ចែកដាច់នឹង $b$ នោះ $GCD(a,\ b)=b$ ¦ If $a$ is divisible by $b$, then $GCD(a,\ b)=b$ || បើ $a$ ចែកមិនដាច់នឹង $b$ នោះមាន $q$ និង $r$ តែមួយគត់ដែល $a=bq+r$ និង $0\lt r\lt b$។ $a=bq+r$ នាំឱ្យ $r=a-bq$ $(1)$ ¦ If $a$ is not divisible by $b$, there is exactly one $q$ and one $r$ such that $a=bq+r$ and $0\lt r\lt b$. $a=bq+r$ gives $r=a-bq$ $(1)$
p បើ $d$ ជាតួចែករួមនៃ $a$ និង $b$ នោះមានចំនួនគត់ធម្មជាតិ $k_1,\ k_2$ ដែល $a=dk_1$ និង $b=dk_2$ ហើយតាម $(1)$៖ ¦ If $d$ is a common divisor of $a$ and $b$, there are natural numbers $k_1,\ k_2$ such that $a=dk_1$ and $b=dk_2$, and by $(1)$:
L r=dk_1-dk_2q=d(k_1-k_2q)
p ដូចនេះ គ្រប់តួចែករួមនៃ $a$ និង $b$ ជាតួចែកនៃសំណល់ $r$។ ¦ So every common divisor of $a$ and $b$ is a divisor of the remainder $r$.
p មានន័យទៀតថា៖ គ្រប់តួចែករួមនៃ $a$ និង $b$ ជាតួចែករួមនៃ $b$ និង $r$។ ¦ This also means that every common divisor of $a$ and $b$ is a common divisor of $b$ and $r$.
p ច្រាសមកវិញ៖ បើ $a=bq+r$ ហើយ $d'$ ជាតួចែករួមនៃ $b$ និង $r$ នោះមានចំនួនគត់ធម្មជាតិ $k_3,\ k_4$ ដែល $b=d'k_3$ , $r=d'k_4$ ¦ Conversely, if $a=bq+r$ and $d'$ is a common divisor of $b$ and $r$, there are natural numbers $k_3,\ k_4$ such that $b=d'k_3$ , $r=d'k_4$
p $a=d'k_3q+d'k_4=d'(k_3q+k_4)$ នាំឱ្យ $d'$ ជាតួចែកនៃ $a$។ ¦ $a=d'k_3q+d'k_4=d'(k_3q+k_4)$, so $d'$ is a divisor of $a$.
p ដូចនេះ $d'$ ជាតួចែកនៃ $a$ និង $b$។ ¦ So $d'$ is a divisor of $a$ and $b$.
boxt ទ្រឹស្តីបទ ¦ Theorem || បើ $a$ និង $b$ ជាចំនួនគត់ធម្មជាតិ ដែល $a=bq+r$ ដោយ $0\lt r\lt b$ នោះ $GCD(a,\ b)=GCD(b,\ r)$។ ¦ If $a$ and $b$ are natural numbers such that $a=bq+r$ with $0\lt r\lt b$, then $GCD(a,\ b)=GCD(b,\ r)$.
model
- រក $GCD(75,\ 25)$ ¦ Find $GCD(75,\ 25)$
- រក $GCD(213,\ 63)$។ ¦ Find $GCD(213,\ 63)$.
ans
k1 ដោយ $75=3\times25+0$ នាំឱ្យ $GCD(75,\ 25)=25$។ ¦ $75=3\times25+0$, so $GCD(75,\ 25)=25$.
k2 $213=3\times63+24$ នាំឱ្យ ¦ $213=3\times63+24$ gives
L GCD(213,\ 63)=GCD(63,\ 24)
p $63=2\times24+15$ នាំឱ្យ ¦ $63=2\times24+15$ gives
L GCD(213,\ 63)=GCD(63,\ 24) ; =GCD(24,\ 15)
p $24=1\times15+9$ នាំឱ្យ ¦ $24=1\times15+9$ gives
L GCD(213,\ 63)=GCD(63,\ 24) ; =GCD(24,\ 15)=GCD(15,\ 9)
p $15=1\times9+6$ នាំឱ្យ ¦ $15=1\times9+6$ gives
L GCD(213,\ 63)=GCD(63,\ 24) ; =GCD(24,\ 15)=GCD(15,\ 9) ; =GCD(9,\ 6)
p $9=1\times6+3$ នាំឱ្យ ¦ $9=1\times6+3$ gives
L GCD(213,\ 63)=GCD(6,\ 3)
p $6=2\times3+0$ នាំឱ្យ ¦ $6=2\times3+0$ gives
L GCD(213,\ 63)=GCD(6,\ 3)=3
p $3$ ជាសំណល់ចុងក្រោយបំផុតខុសពីសូន្យ។ ¦ $3$ is the last remainder different from zero.
do
- រក $GCD(90,\ 45)$ ¦ Find $GCD(90,\ 45)$
- រក $GCD(125,\ 95)$ ¦ Find $GCD(125,\ 95)$
h2 1.3 អាល់កូរីតអឺគ្លីត ¦ The Euclidean algorithm
p $a=bq+r$ នាំឱ្យ $GCD(a,\ b)=GCD(b,\ r)$ ¦ $a=bq+r$ gives $GCD(a,\ b)=GCD(b,\ r)$
list បើ $b$ ចែកដាច់នឹង $r$ នោះ $r$ ជា GCD នៃ $a$ និង $b$ ¦ If $b$ is divisible by $r$, then $r$ is the GCD of $a$ and $b$ || បើ $b$ ចែកមិនដាច់នឹង $r$ នោះ $b=rq_1+r_1$ ¦ If $b$ is not divisible by $r$, then $b=rq_1+r_1$
p គេបាន $GCD(a,\ b)=GCD(b,\ r)=GCD(r,\ r_1)$ ¦ We get $GCD(a,\ b)=GCD(b,\ r)=GCD(r,\ r_1)$
p ដោយ $b\gt r\gt r_1\gt\ldots$ វិធីចែកបន្តបន្ទាប់ត្រូវតែចប់ត្រង់កន្លែងណាមួយ។ ¦ Because $b\gt r\gt r_1\gt\ldots$, the successive divisions must stop somewhere.
p បើវិធីចែកនៃ $r_{n-1}$ និង $r_n$ ត្រង់តម្លៃ $n$ ណាមួយ បានសំណល់ $0$ នោះ $r_n$ ជា GCD នៃ $r_{n-1}$ និង $r_n$។ ¦ If for some value of $n$ the division of $r_{n-1}$ by $r_n$ gives the remainder $0$, then $r_n$ is the GCD of $r_{n-1}$ and $r_n$.
p ដូចនេះ $r_n$ ជា GCD នៃ $a$ និង $b$ បានន័យថា ¦ So $r_n$ is the GCD of $a$ and $b$, which means that
L GCD(a,\ b)=GCD(b,\ r) ; =GCD(r,\ r_1)=\ldots ; =GCD(r_{n-1},\ r_n)=r_n
p វិធីចែកបន្តបន្ទាប់បែបនេះហៅថា **អាល់កូរីតអឺគ្លីត**។ ¦ This way of dividing again and again is called the **Euclidean algorithm**.
boxt ទ្រឹស្តីបទ ¦ Theorem || GCD នៃ $a$ និង $b$ គឺជាសំណល់ចុងក្រោយបំផុតខុសពីសូន្យ ក្នុងវិធីចែកបន្តបន្ទាប់គ្នា ឬអាល់កូរីតអឺគ្លីត។ ¦ The GCD of $a$ and $b$ is the last remainder different from zero in the successive divisions, or Euclidean algorithm.
note បើ $r_n=1$ នោះ $a$ និង $b$ ជាចំនួនបឋមរវាងគ្នា។ ¦ If $r_n=1$, then $a$ and $b$ are relatively prime.
h2 1.4 របៀបរក GCD តាមអាល់កូរីតអឺគ្លីត ¦ Finding the GCD with the Euclidean algorithm
model - រក GCD នៃ $5664$ និង $984$។ ¦ Find the GCD of $5664$ and $984$.
ans គេយក $5664$ ចែកនឹង $984$ បាន $5$ និងសំណល់ $744$។ បន្ទាប់មកយក $984$ ចែកនឹង $744$ បាន $1$ និងសំណល់ $240$ …។ គេធ្វើតារាងខាងក្រោម៖ ¦ Divide $5664$ by $984$: we get $5$ and the remainder $744$. Next divide $984$ by $744$: we get $1$ and the remainder $240$ … We make the table below:
@t1
p តាមតារាង គេបាន $GCD(5664,\ 984)=24$។ ¦ From the table, $GCD(5664,\ 984)=24$.
do
- រក GCD តាមអាល់កូរីតអឺគ្លីតនៃ $165$ និង $14$។ ¦ Find the GCD of $165$ and $14$ with the Euclidean algorithm.
- ក្នុងសំណុំចំនួនគត់ធម្មជាតិ គ្រប់តួចែករួមនៃចំនួនគត់ $a$ និង $b$ ជាតួចែកនៃគ្រប់ចំនួនធម្មជាតិ ដែលមានរាង $z=xa+yb$ ដែល $x$ និង $y$ ជាចំនួនគត់រ៉ឺឡាទីប។ ¦ In the set of natural numbers, every common divisor of the numbers $a$ and $b$ is a divisor of every natural number of the form $z=xa+yb$, where $x$ and $y$ are integers.
boxt ទ្រឹស្តីបទ ¦ Theorem || $a$ និង $b$ ជាពីរចំនួនគត់ធម្មជាតិ។ សំណុំតួចែករួមនៃ $a$ និង $b$ ស្មើនឹងសំណុំតួចែកនៃតួចែករួមធំបំផុតរបស់វា។ ¦ $a$ and $b$ are two natural numbers. The set of common divisors of $a$ and $b$ is equal to the set of divisors of their greatest common divisor.
p តាមសម្រាយបញ្ជាក់ខាងលើនេះ គេទាញបាន៖ ¦ From the proof above we get:
L GCD(a,\ b)=GCD(b,\ r) ; =GCD(r,\ r_1)=\ldots ; =GCD(r_{n-1},\ r_n)=r_n
p សំណុំតួចែករួមនៃ $a$ និង $b$ $=$ សំណុំតួចែករួមនៃ $b$ និង $r$ $=$ សំណុំតួចែករួមនៃ $r$ និង $r_1$ $=$ សំណុំតួចែករួមនៃ $r_{n-1}$ និង $r_n$ $=$ សំណុំតួចែកនៃ $r_n$ $(r_n=GCD(a,\ b))$។ ¦ Set of common divisors of $a$ and $b$ $=$ set of common divisors of $b$ and $r$ $=$ set of common divisors of $r$ and $r_1$ $=$ set of common divisors of $r_{n-1}$ and $r_n$ $=$ set of divisors of $r_n$ $(r_n=GCD(a,\ b))$.
boxt ទ្រឹស្តីបទ ¦ Theorem || គ្រប់ចំនួនគត់ធម្មជាតិ $a,\ b,\ n$ និងគ្រប់តួចែករួម $d$ នៃ $a$ និង $b$ គេបាន៖ ¦ For all natural numbers $a,\ b,\ n$ and every common divisor $d$ of $a$ and $b$ we have: || • $GCD(na,\ nb)=n\,GCD(a,\ b)$ || • $GCD\left(\frac{a}{d},\ \frac{b}{d}\right)=\frac{GCD(a,\ b)}{d}$
lab ans សម្រាយបញ្ជាក់ ¦ Proof
p • ក្នុងអាល់កូរីតអឺគ្លីត បើ $a$ ចែកនឹង $b$ បានសំណល់ $r$ នោះ ¦ • In the Euclidean algorithm, if $a$ divided by $b$ leaves the remainder $r$, then
l $a=bq+r$ នាំឱ្យ $na=nbq+nr$ ¦ $a=bq+r$ gives $na=nbq+nr$
// book: nb = nrq + nr1
l $b=rq_1+r_1$ នាំឱ្យ $nb=nrq_1+nr_1$ ¦ $b=rq_1+r_1$ gives $nb=nrq_1+nr_1$
l ……………………
// book: r(n-1) = r(n) q(n-1)
l $r_{n-1}=r_nq_{n+1}$ នាំឱ្យ $nr_{n-1}=nr_nq_{n+1}$ ¦ $r_{n-1}=r_nq_{n+1}$ gives $nr_{n-1}=nr_nq_{n+1}$
p ដូចនេះ $GCD(na,\ nb)=GCD(nb,\ nr)$ $=\ldots=nr_n$ តែ $r_n=GCD(a,\ b)$ ¦ So $GCD(na,\ nb)=GCD(nb,\ nr)$ $=\ldots=nr_n$, but $r_n=GCD(a,\ b)$
p ដូចនេះ $GCD(na,\ nb)=n\,GCD(a,\ b)$។ ¦ So $GCD(na,\ nb)=n\,GCD(a,\ b)$.
p • បើ $d$ ជាតួចែករួមនៃ $a$ និង $b$ នោះតាម $1)$ គេបាន៖ ¦ • If $d$ is a common divisor of $a$ and $b$, then by $1)$ we get:
L d\cdot GCD\left(\frac{a}{d},\ \frac{b}{d}\right)=GCD\left(\frac{da}{d},\ \frac{db}{d}\right) ; =GCD(a,\ b)
p ដូចនេះ $GCD\left(\frac{a}{d},\ \frac{b}{d}\right)=\frac{GCD(a,\ b)}{d}$។ ¦ So $GCD\left(\frac{a}{d},\ \frac{b}{d}\right)=\frac{GCD(a,\ b)}{d}$.
boxt ទ្រឹស្តីបទ ¦ Theorem || $a$ និង $b$ ជាពីរចំនួនគត់ធម្មជាតិ ហើយ $\delta$ ជាតួចែករួមនៃ $a$ និង $b$។ $\delta$ ជាតួចែករួមធំបំផុតនៃ $a$ និង $b$ លុះត្រាតែ $\frac{a}{\delta}$ និង $\frac{b}{\delta}$ បឋមរវាងគ្នា។ ¦ $a$ and $b$ are two natural numbers and $\delta$ is a common divisor of $a$ and $b$. $\delta$ is the greatest common divisor of $a$ and $b$ if and only if $\frac{a}{\delta}$ and $\frac{b}{\delta}$ are relatively prime.
lab ans សម្រាយបញ្ជាក់ ¦ Proof
// book: a/d and b/d in the first line; GCD(a, b)/δ = δ in the second
list តាមទ្រឹស្តីបទខាងលើ គេបាន $GCD\left(\frac{a}{\delta},\ \frac{b}{\delta}\right)=1$ សមមូល $\delta\cdot GCD\left(\frac{a}{\delta},\ \frac{b}{\delta}\right)=\delta\cdot1$ នាំឱ្យ $GCD(a,\ b)=\delta$ ¦ By the theorem above, $GCD\left(\frac{a}{\delta},\ \frac{b}{\delta}\right)=1$ is equivalent to $\delta\cdot GCD\left(\frac{a}{\delta},\ \frac{b}{\delta}\right)=\delta\cdot1$, which gives $GCD(a,\ b)=\delta$ || ច្រាសមកវិញ៖ $\delta=GCD(a,\ b)$ នាំឱ្យ $\frac{GCD(a,\ b)}{\delta}=1$ នាំឱ្យ $GCD\left(\frac{a}{\delta},\ \frac{b}{\delta}\right)=1$ ¦ Conversely, $\delta=GCD(a,\ b)$ gives $\frac{GCD(a,\ b)}{\delta}=1$, which gives $GCD\left(\frac{a}{\delta},\ \frac{b}{\delta}\right)=1$
p ដូចនេះ $\frac{a}{\delta}$ និង $\frac{b}{\delta}$ បឋមរវាងគ្នា។ ¦ So $\frac{a}{\delta}$ and $\frac{b}{\delta}$ are relatively prime.
h2 1.5 តួចែករួមធំបំផុតនៃច្រើនចំនួនគត់ ¦ Greatest common divisor of several integers
h3 ក និយមន័យ ¦ Definition
boxt និយមន័យ ¦ Definition || $a_1,\ a_2,\ \ldots,\ a_n$ ជាចំនួនគត់ធម្មជាតិ។ តួចែករួមធំបំផុតនៃ $a_1,\ a_2,\ \ldots,\ a_n$ ជាចំនួនគត់ធម្មជាតិធំជាងគេបណ្តាតួចែករួមនៃ $a_1,\ a_2,\ \ldots,\ a_n$។ និមិត្តសញ្ញា៖ $\delta=GCD(a_1,\ a_2,\ \ldots,\ a_n)$។ ¦ $a_1,\ a_2,\ \ldots,\ a_n$ are natural numbers. The greatest common divisor of $a_1,\ a_2,\ \ldots,\ a_n$ is the greatest natural number among the common divisors of $a_1,\ a_2,\ \ldots,\ a_n$. Symbol: $\delta=GCD(a_1,\ a_2,\ \ldots,\ a_n)$.
h3 ខ លក្ខណៈ ¦ Properties
list ដើម្បីរក GCD នៃចំនួន $a_1,\ a_2,\ \ldots,\ a_n$ គេរក $GCD(a_1,\ a_2)=\delta_1$ រួចរក $GCD(\delta_1,\ a_3)\ldots$ ហើយធ្វើបែបនេះរហូតដល់ $a_n$។ ¦ To find the GCD of the numbers $a_1,\ a_2,\ \ldots,\ a_n$, find $GCD(a_1,\ a_2)=\delta_1$, then $GCD(\delta_1,\ a_3)\ldots$, and continue in this way until $a_n$.
L GCD(a_1,\ a_2,\ \ldots,\ a_n) ; =GCD\{[(a_1,\ a_2),\ a_3],\ \ldots,\ a_n\}
list សំណុំតួចែករួមនៃ $a_1,\ a_2,\ \ldots,\ a_n$ ស្មើសំណុំតួចែកនៃ GCD របស់វា។ ¦ The set of common divisors of $a_1,\ a_2,\ \ldots,\ a_n$ is equal to the set of divisors of their GCD.
model - រក GCD នៃ $315,\ 225$ និង $525$។ ¦ Find the GCD of $315,\ 225$ and $525$.
ans $GCD(315,\ 225)=45$ ហើយ $GCD(45,\ 525)=15$ ¦ $GCD(315,\ 225)=45$ and $GCD(45,\ 525)=15$
p ដូចនេះ $GCD(315,\ 225,\ 525)=15$។ ¦ So $GCD(315,\ 225,\ 525)=15$.
do - រក GCD នៃ $210,\ 115$ និង $620$។ ¦ Find the GCD of $210,\ 115$ and $620$.
h2 1.6 ទ្រឹស្តីបទបឺស៊ូ (Bezout) និងទ្រឹស្តីបទហ្គោស (Gauss) ¦ Bezout’s theorem and Gauss’s theorem
h3 ក ទ្រឹស្តីបទបឺស៊ូ (Etienne Bezout (1730-1783) គណិតវិទូបារាំង) ¦ Bezout’s theorem (Etienne Bezout (1730-1783), French mathematician)
boxt ទ្រឹស្តីបទ ¦ Theorem || $a$ និង $b$ ជាចំនួនគត់ធម្មជាតិបឋមរវាងគ្នា លុះត្រាតែមានចំនួនគត់រ៉ឺឡាទីប $u$ និង $v$ ដែល $au+bv=1$។ ¦ $a$ and $b$ are relatively prime natural numbers if and only if there are integers $u$ and $v$ such that $au+bv=1$.
lab ans សម្រាយបញ្ជាក់ ¦ Proof
p • បើ $a$ និង $b$ ជាចំនួនបឋមរវាងគ្នា នោះ $GCD(a,\ b)=1$។ ¦ • If $a$ and $b$ are relatively prime, then $GCD(a,\ b)=1$.
p គេឃើញថា គ្រប់តួចែករួមនៃ $a$ និង $b$ ជាតួចែករួមនៃ $ax,\ by$ និង $z=ax+by$ ដែល $x$ និង $y$ ជាចំនួនគត់ធម្មជាតិ។ ¦ We see that every common divisor of $a$ and $b$ is a common divisor of $ax,\ by$ and $z=ax+by$, where $x$ and $y$ are natural numbers.
p $GCD(a,\ b)=1$ សមមូល $a$ និង $b$ មានតួចែករួមតែមួយគត់គឺ $d=1$។ ¦ $GCD(a,\ b)=1$ is equivalent to: $a$ and $b$ have only one common divisor, $d=1$.
p ដូចនេះ $z$ មានតួចែកស្មើ $1$។ ¦ So $z$ has the divisor $1$.
p ដូចនេះ មានចំនួនគត់រ៉ឺឡាទីប $u$ និង $v$ ដែល $ua+vb=1$។ ¦ So there are integers $u$ and $v$ such that $ua+vb=1$.
p • ច្រាសមកវិញ បើមានចំនួនគត់ $u$ និង $v$ ដែល $ua+vb=1$ ¦ • Conversely, suppose there are integers $u$ and $v$ such that $ua+vb=1$
p តួចែករួម $d$ នៃ $a$ និង $b$ គឺជាតួចែកនៃ $ua$ និង $vb$។ ¦ A common divisor $d$ of $a$ and $b$ is a divisor of $ua$ and $vb$.
p ដូចនេះ $d$ ជាតួចែកនៃ $ua+vb$ តែ $ua+vb=1$។ ¦ So $d$ is a divisor of $ua+vb$, but $ua+vb=1$.
p ដូចនេះ $d$ ជាតួចែកនៃ $1$ នាំឱ្យ $a$ និង $b$ មានតួចែករួមតែមួយគត់គឺ $1$។ ¦ So $d$ is a divisor of $1$, and $a$ and $b$ have only one common divisor, $1$.
p ដូចនេះ $a$ និង $b$ ជាចំនួនបឋមរវាងគ្នា។ ¦ So $a$ and $b$ are relatively prime.
model 1 រក $GCD(12,\ 18)$ និង $GCD(12,\ 18\times5)$ រួចសន្និដ្ឋាន $GCD(12,\ 18)$ និង $GCD(12,\ 18\times5)$។ ¦ Find $GCD(12,\ 18)$ and $GCD(12,\ 18\times5)$, then draw a conclusion about $GCD(12,\ 18)$ and $GCD(12,\ 18\times5)$.
ans គេបាន $GCD(12,\ 18)=6$ និង $GCD(12,\ 18\times5)=GCD(12,\ 90)=6$ ¦ We get $GCD(12,\ 18)=6$ and $GCD(12,\ 18\times5)=GCD(12,\ 90)=6$
p ដូចនេះ គេអាចសន្និដ្ឋានបានថា $GCD(12,\ 18)=GCD(12,\ 18\times5)$។ ¦ So we can conclude that $GCD(12,\ 18)=GCD(12,\ 18\times5)$.
model 2 បង្ហាញថា $c$ និង $a$ បឋមរវាងគ្នា លុះត្រាតែ $GCD(a,\ b)=GCD(a,\ bc)$។ ឬនិយាយម៉្យាងទៀត តួចែករួមធំបំផុតនៃពីរចំនួន $a$ និង $b$ មិនផ្លាស់ប្តូរ បើគេគុណចំនួនណាមួយនឹងមួយចំនួន $c$ ដែលបឋមរវាងគ្នាជាមួយចំនួនមួយទៀត។ ¦ Show that $c$ and $a$ are relatively prime if and only if $GCD(a,\ b)=GCD(a,\ bc)$. In other words, the greatest common divisor of two numbers $a$ and $b$ does not change if one of them is multiplied by a number $c$ that is relatively prime to the other.
ans
p • បើ $d$ ជាតួចែករួមនៃ $a$ និង $b$ នោះ $d$ ជាតួចែកនៃ $bc$។ ដូចនេះ $d$ ជាតួចែករួមនៃ $a$ និង $bc$។ ¦ • If $d$ is a common divisor of $a$ and $b$, then $d$ is a divisor of $bc$. So $d$ is a common divisor of $a$ and $bc$.
p • ច្រាសមកវិញ បើ $d$ ជាតួចែករួមនៃ $a$ និង $bc$។ ¦ • Conversely, let $d$ be a common divisor of $a$ and $bc$.
p ដោយ $a$ និង $c$ បឋមរវាងគ្នា នោះ $GCD(a,\ c)=1$ ហើយតាមទ្រឹស្តីបទ Bezout មានចំនួនគត់ $u$ និង $v$ ដែល $ua+vc=1$ ¦ $a$ and $c$ are relatively prime, so $GCD(a,\ c)=1$, and by Bezout’s theorem there are integers $u$ and $v$ such that $ua+vc=1$
p គុណអង្គទាំងពីរនឹង $b$៖ $uba+vbc=b$ ¦ Multiply both sides by $b$: $uba+vbc=b$
p ដោយ $d$ ជាតួចែកនៃ $a$ នាំឱ្យ $d$ ជាតួចែកនៃ $uba$ ¦ $d$ is a divisor of $a$, so $d$ is a divisor of $uba$
l $d$ ជាតួចែកនៃ $bc$ នាំឱ្យ $d$ ជាតួចែកនៃ $vbc$ ¦ $d$ is a divisor of $bc$, so $d$ is a divisor of $vbc$
p ដូចនេះ $d$ ជាតួចែកនៃ $uba+vbc$ នាំឱ្យ $d$ ជាតួចែកនៃ $b$ ¦ So $d$ is a divisor of $uba+vbc$, and therefore $d$ is a divisor of $b$
p ដូចនេះ $d$ ជាតួចែករួមនៃ $a$ និង $b$។ ¦ So $d$ is a common divisor of $a$ and $b$.
// book: GCD(a, c) = GCD(a, bc)
p តួចែករួមធំបំផុតនៃ $a$ និង $b$ ស្មើតួចែករួមធំបំផុតនៃ $a$ និង $bc$ គឺថា៖ $GCD(a,\ b)=GCD(a,\ bc)$។ ¦ The greatest common divisor of $a$ and $b$ is equal to the greatest common divisor of $a$ and $bc$, that is: $GCD(a,\ b)=GCD(a,\ bc)$.
do
// book: part ក ends with GCD(10, 10×7); part ខ "បើ c បើ a"
- រក $GCD(10,\ 16)$ និង $GCD(10,\ 16\times7)$ រួចសន្និដ្ឋាន $GCD(10,\ 16)$ និង $GCD(10,\ 16\times7)$។ ¦ Find $GCD(10,\ 16)$ and $GCD(10,\ 16\times7)$, then draw a conclusion about $GCD(10,\ 16)$ and $GCD(10,\ 16\times7)$.
- ស្រាយបញ្ជាក់ថា បើ $c$ និង $a$ បឋមរវាងគ្នា ហើយ $c$ និង $b$ ជាចំនួនបឋមរវាងគ្នា នោះ $c$ និង $ab$ ជាចំនួនបឋមរវាងគ្នា។ ¦ Prove that if $c$ and $a$ are relatively prime and $c$ and $b$ are relatively prime, then $c$ and $ab$ are relatively prime.
h3 ខ ទ្រឹស្តីបទហ្គោស (Carl Friedrich Gauss (1777-1855) គណិតវិទូអាល្លឺម៉ង់) ¦ Gauss’s theorem (Carl Friedrich Gauss (1777-1855), German mathematician)
boxt ទ្រឹស្តីបទ ¦ Theorem || បើផលគុណ $ab$ ចែកដាច់នឹង $c$ ហើយ $c$ និង $a$ បឋមរវាងគ្នា នោះ $b$ ចែកដាច់នឹង $c$។ បានន័យថា $c|ab$ និង $GCD(a,\ c)=1$ នាំឱ្យ $c|b$។ ¦ If the product $ab$ is divisible by $c$ and $c$ and $a$ are relatively prime, then $b$ is divisible by $c$. That is, $c|ab$ and $GCD(a,\ c)=1$ give $c|b$.
lab ans សម្រាយបញ្ជាក់ ¦ Proof || តាមទ្រឹស្តីបទបឺស៊ូ គេបាន៖ ¦ By Bezout’s theorem:
p $GCD(a,\ c)=1$ នាំឱ្យមានចំនួនគត់ $u$ និង $v$ ដែល $ua+vc=1$ នាំឱ្យ $uab+vcb=b$ ¦ $GCD(a,\ c)=1$, so there are integers $u$ and $v$ such that $ua+vc=1$, which gives $uab+vcb=b$
p $ab$ ចែកដាច់នឹង $c$ នាំឱ្យ $uab$ ចែកដាច់នឹង $c$ ¦ $ab$ is divisible by $c$, so $uab$ is divisible by $c$
p ម៉្យាងទៀត $(uab+vcb)$ ចែកដាច់នឹង $c$ នាំឱ្យ $b$ ចែកដាច់នឹង $c$។ ¦ Moreover $(uab+vcb)$ is divisible by $c$, so $b$ is divisible by $c$.
ex - $600=25\times24$ ចែកដាច់នឹង $12$ ¦ $600=25\times24$ is divisible by $12$
p $25$ និង $12$ បឋមរវាងគ្នា នាំឱ្យ $24$ ចែកដាច់នឹង $12$។ ¦ $25$ and $12$ are relatively prime, so $24$ is divisible by $12$.
boxt វិបាក ¦ Corollary || បើមួយចំនួនគត់ $n$ ចែកដាច់នឹង $a$ ផង ចែកដាច់នឹង $b$ ផង ហើយ $a$ និង $b$ បឋមរវាងគ្នា នោះ $n$ ចែកដាច់នឹងផលគុណ $ab$។ បានន័យថា $a|n$ , $b|n$ និង $GCD(a,\ b)=1$ នាំឱ្យ $ab|n$។ ¦ If an integer $n$ is divisible by $a$ and also by $b$, and $a$ and $b$ are relatively prime, then $n$ is divisible by the product $ab$. That is, $a|n$ , $b|n$ and $GCD(a,\ b)=1$ give $ab|n$.
lab ans សម្រាយបញ្ជាក់ ¦ Proof || $n$ ចែកដាច់នឹង $a$ នាំឱ្យមានចំនួនគត់ធម្មជាតិ $q$ ដែល $n=aq$ ¦ $n$ is divisible by $a$, so there is a natural number $q$ such that $n=aq$
p $n$ ចែកដាច់នឹង $b$ នាំឱ្យ $aq$ ចែកដាច់នឹង $b$ ¦ $n$ is divisible by $b$, so $aq$ is divisible by $b$
// book: "q ចែកដាច់ b" (q divides b)
p តាមទ្រឹស្តីបទ Gauss $GCD(a,\ b)=1$ គេបាន $q$ ចែកដាច់នឹង $b$ ¦ By Gauss’s theorem, with $GCD(a,\ b)=1$, $q$ is divisible by $b$
p ដូចនេះ មាន $q'\in\mathbb{N}$ , $q=bq'$ ¦ So there is $q'\in\mathbb{N}$ , $q=bq'$
p $n=aq=abq'$ នាំឱ្យ $n$ ចែកដាច់នឹង $ab$។ ¦ $n=aq=abq'$, so $n$ is divisible by $ab$.
ex - $100$ ចែកដាច់នឹង $25$ និង $100$ ចែកដាច់នឹង $4$ ហើយ $GCD(4,\ 25)=1$ នាំឱ្យ $100$ ចែកដាច់នឹង $25\times4$។ ¦ $100$ is divisible by $25$ and $100$ is divisible by $4$, and $GCD(4,\ 25)=1$, so $100$ is divisible by $25\times4$.
note $100$ ចែកដាច់នឹង $4$ និង $100$ ចែកដាច់នឹង $10$ តែ $4$ និង $10$ មិនបឋមរវាងគ្នាទេ នាំឱ្យ $100$ ចែកមិនដាច់នឹង $4\times10$ ទេ។ ¦ $100$ is divisible by $4$ and $100$ is divisible by $10$, but $4$ and $10$ are not relatively prime, so $100$ is not divisible by $4\times10$.
p $1000$ ចែកដាច់នឹង $4$ និង $1000$ ចែកដាច់នឹង $10$ ហើយ $4$ និង $10$ មិនបឋមរវាងគ្នាទេ តែ $1000$ ចែកដាច់នឹង $4\times10$។ ¦ $1000$ is divisible by $4$ and $1000$ is divisible by $10$, and $4$ and $10$ are not relatively prime, but $1000$ is divisible by $4\times10$.
do
- ដោះស្រាយសមីការ $75x+125y=5$ ដែល $x$ និង $y$ ជាចំនួនគត់រ៉ឺឡាទីប។ ¦ Solve the equation $75x+125y=5$, where $x$ and $y$ are integers.
- ដោះស្រាយសមីការ $40x+80y=4$ ដែល $x$ និង $y$ ជាចំនួនគត់រ៉ឺឡាទីប។ ¦ Solve the equation $40x+80y=4$, where $x$ and $y$ are integers.
h1 2 ពហុគុណរួមតូចបំផុត (LCM) ¦ Least common multiple (LCM)
h2 2.1 ពហុគុណរួមតូចបំផុតនៃពីរចំនួនគត់ធម្មជាតិ ¦ Least common multiple of two natural numbers
h3 ក និយមន័យ ¦ Definition
p ពហុគុណរួមតូចបំផុតនៃពីរចំនួនគត់ធម្មជាតិ $a$ និង $b$ គឺជាចំនួនគត់ធម្មជាតិ ដែលជាពហុគុណរួមវិជ្ជមាន ហើយតូចជាងគេនៃ $a$ និង $b$។ ¦ The least common multiple of two natural numbers $a$ and $b$ is the natural number that is the smallest positive common multiple of $a$ and $b$.
p គេកំណត់សរសេរ៖ $\mu=PPCM(a,\ b)$ ឬ $\mu=LCM(a,\ b)$។ ¦ We write: $\mu=PPCM(a,\ b)$ or $\mu=LCM(a,\ b)$.
ex - $LCM(3,\ 4)=12$។ ¦ $LCM(3,\ 4)=12$.
note គ្រប់ចំនួនគត់ធម្មជាតិខាងលើ $a$ និង $b$ គេបានសំណុំពហុគុណរួមនៃ $a$ និង $b$ ជាសំណុំមិនទទេ ព្រោះយ៉ាងហោចណាស់ក៏មាន $ab$ ជាពហុគុណរួមនៃ $a$ និង $b$ ដែរ។ ¦ For all natural numbers $a$ and $b$ above, the set of common multiples of $a$ and $b$ is not empty, because there is at least $ab$, which is a common multiple of $a$ and $b$.
model 1 រក $LCM(168,\ 180)$។ ¦ Find $LCM(168,\ 180)$.
ans
p **ជំហានទី** $1$៖ បំបែកចំនួនទាំងពីរជាផលគុណកត្តាបឋម ¦ **Step** $1$: write the two numbers as products of prime factors
L 168=2^3\times3\times7 ; 180=2^2\times3^2\times5
p **ជំហានទី** $2$៖ គណនាផលគុណនៃកត្តាបឋមទាំងអស់ ដោយយកកត្តាដែលមាននិទស្សន្តធំចំពោះកត្តាណាដែលដូចគ្នា៖ ¦ **Step** $2$: calculate the product of all the prime factors, taking the factor with the greater exponent when factors are the same:
p ដូចនេះ គេបាន ¦ So we get
L LCM(168,\ 180)=2^3\times3^2\times5\times7 ; =2520
p **ជាទូទៅ៖** ដើម្បីរកពហុគុណរួមតូចបំផុត គេត្រូវគណនាតាមជំហានដូចខាងក្រោម៖ ¦ **In general:** to find the least common multiple, calculate in the steps below:
box **ជំហានទី** $1$៖ បំបែកចំនួន $a$ និង $b$ ជាផលគុណកត្តាបឋម ¦ **Step** $1$: write the numbers $a$ and $b$ as products of prime factors || **ជំហានទី** $2$៖ គណនាផលគុណនៃកត្តាបឋមទាំងអស់ ដោយយកកត្តាដែលមាននិទស្សន្តធំចំពោះកត្តាណាដែលដូចគ្នា។ ផលគុណនេះ ជាពហុគុណរួមតូចបំផុតនៃ $a$ និង $b$។ ¦ **Step** $2$: calculate the product of all the prime factors, taking the factor with the greater exponent when factors are the same. This product is the least common multiple of $a$ and $b$.
model 2 គណនា $\frac{1581}{306}-\frac{912}{12312}$ ¦ Calculate $\frac{1581}{306}-\frac{912}{12312}$
ans ដោយ GCD នៃ $1581$ និង $306$ គឺ $3\times17=51$ និង GCD នៃ $912$ និង $12312$ គឺ $8\times19\times3=456$ ¦ The GCD of $1581$ and $306$ is $3\times17=51$, and the GCD of $912$ and $12312$ is $8\times19\times3=456$
p ដូចនេះ ¦ So
// book: (21×51)/(6×51)
L \frac{1581}{306}-\frac{912}{12312} ; =\frac{31\times51}{6\times51}-\frac{2\times456}{27\times456} ; =\frac{31}{6}-\frac{2}{27}
p ដោយ LCM នៃ $6$ និង $27$ គឺ $2\times27=54$ ¦ The LCM of $6$ and $27$ is $2\times27=54$
p ដូចនេះ គេបាន ¦ So we get
// book: (279 − 9)/54
L \frac{31}{6}-\frac{2}{27}=\frac{31\times9-2\times2}{54} ; =\frac{279-4}{54}=\frac{275}{54}
do
- រក LCM នៃ $120$ និង $164$។ ¦ Find the LCM of $120$ and $164$.
- គេឱ្យ $a=\frac{315}{1176}$ និង $b=\frac{132}{2079}$។ គណនា $a-b$។ ¦ Given $a=\frac{315}{1176}$ and $b=\frac{132}{2079}$. Calculate $a-b$.
h3 ខ ទ្រឹស្តីបទ ¦ Theorem
p គ្រប់ពហុគុណនៃ $LCM(a,\ b)$ គឺជាពហុគុណរួមនៃ $a$ និង $b$។ ¦ Every multiple of $LCM(a,\ b)$ is a common multiple of $a$ and $b$.
lab ans សម្រាយបញ្ជាក់ ¦ Proof || តាង $m=LCM(a,\ b)$។ ¦ Let $m=LCM(a,\ b)$.
p $km$ ដែល $k$ ជាចំនួនគត់ធម្មជាតិ គឺជាពហុគុណមិនសូន្យនៃ $m$។ ¦ $km$, where $k$ is a natural number, is a multiple of $m$ different from zero.
p ម៉្យាងទៀត $m=as$ , $m=bt$ ¦ Also $m=as$ , $m=bt$
// book: km = k(bt) = a(kt); and the whole sentence is printed a second time
p ដូចនេះ $km=k(as)=a(ks)$ គឺជាពហុគុណនៃ $a$ ហើយ $km=k(bt)=b(kt)$ គឺជាពហុគុណនៃ $b$។ ¦ So $km=k(as)=a(ks)$ is a multiple of $a$, and $km=k(bt)=b(kt)$ is a multiple of $b$.
ex - $LCM(24,\ 36)=72$ ហើយ $144$ ជាពហុគុណនៃ $72$។ ¦ $LCM(24,\ 36)=72$ and $144$ is a multiple of $72$.
p ដូចនេះ $144$ ជាពហុគុណរួមនៃ $24$ និង $36$ ព្រោះ $144=24\times6$ និង $144=36\times4$។ ¦ So $144$ is a common multiple of $24$ and $36$, because $144=24\times6$ and $144=36\times4$.
do - តើ $756$ ជាពហុគុណរួមនៃគូចំនួនណា? ¦ Of which pair of numbers is $756$ a common multiple?
- $40$ និង $50$ ¦ $40$ and $50$
- $42$ និង $52$ ¦ $42$ and $52$
- $40$ និង $54$ ¦ $40$ and $54$
- $42$ និង $54$ ¦ $42$ and $54$
h2 2.2 លក្ខណៈនៃពហុគុណរួមតូចបំផុតនៃពីរចំនួនគត់ធម្មជាតិ ¦ Properties of the least common multiple of two natural numbers
boxt លក្ខណៈ ¦ Properties || គ្រប់ $a,\ b$ និង $n$ ជាចំនួនគត់ធម្មជាតិ និងគ្រប់តួចែករួម $d$ នៃ $a$ និង $b$ គេបាន៖ ¦ For all natural numbers $a,\ b$ and $n$ and every common divisor $d$ of $a$ and $b$ we have: || $1)$ $LCM(a,\ b)=LCM(b,\ a)$ || $2)$ $LCM(a,\ a)=a$ || $3)$ $LCM(1,\ a)=a$ || $4)$ $LCM(a,\ na)=na$ || $5)$ $LCM(na,\ nb)=n\,LCM(a,\ b)$ || $6)$ $LCM\left(\frac{a}{d},\ \frac{b}{d}\right)=\frac{LCM(a,\ b)}{d}$
lab ans សម្រាយបញ្ជាក់ ¦ Proof
// book: "if n is a common multiple of a and b"
p $5)$ – បើ $m$ ជាពហុគុណរួមនៃ $a$ និង $b$ នោះមានចំនួនគត់ធម្មជាតិ $k_1$ និង $k_2$ ដែល $m=ak_1$ និង $m=bk_2$ នាំឱ្យ $nm=nak_1$ និង $nm=nbk_2$ ¦ $5)$ – If $m$ is a common multiple of $a$ and $b$, there are natural numbers $k_1$ and $k_2$ such that $m=ak_1$ and $m=bk_2$, which gives $nm=nak_1$ and $nm=nbk_2$
p ដូចនេះ $nm$ ជាពហុគុណរួមនៃ $na$ និង $nb$។ ¦ So $nm$ is a common multiple of $na$ and $nb$.
p ផលគុណនៃពហុគុណរួមនៃ $a$ និង $b$ នឹងចំនួន $n$ ជាពហុគុណរួមនៃ $na$ និង $nb$ $(1)$ ¦ The product of a common multiple of $a$ and $b$ and the number $n$ is a common multiple of $na$ and $nb$ $(1)$
p – បើ $p$ ជាពហុគុណរួមនៃ $na$ និង $nb$ នោះ $p=naq_1=nbq_2$ ¦ – If $p$ is a common multiple of $na$ and $nb$, then $p=naq_1=nbq_2$
p តាង $aq_1=bq_2=m$ ដែល $m$ ជាពហុគុណរួមនៃ $a$ និង $b$។ ¦ Let $aq_1=bq_2=m$, where $m$ is a common multiple of $a$ and $b$.
p ដូចនេះ មាន $m$ ជាពហុគុណរួមនៃ $a$ និង $b$ ដែល $p=nm$។ ¦ So there is a common multiple $m$ of $a$ and $b$ such that $p=nm$.
p ពហុគុណរួមនៃ $na$ និង $nb$ ជាផលគុណនៃចំនួន $n$ និងពហុគុណរួមនៃ $a$ និង $b$ $(2)$ ¦ A common multiple of $na$ and $nb$ is the product of the number $n$ and a common multiple of $a$ and $b$ $(2)$
p តាម $(1)$ និង $(2)$ នាំឱ្យសំណុំនៃ $nm$ ស្មើនឹងសំណុំពហុគុណរួមនៃ $na$ និង $nb$។ ¦ From $(1)$ and $(2)$, the set of the numbers $nm$ is equal to the set of common multiples of $na$ and $nb$.
p ដូចនេះ $LCM(na,\ nb)=n\,LCM(a,\ b)$។ ¦ So $LCM(na,\ nb)=n\,LCM(a,\ b)$.
p $6)$ តាម $5)$ ដោយយក $n=\frac{1}{d}$ គេបាន៖ ¦ $6)$ By $5)$ with $n=\frac{1}{d}$ we get:
L LCM\left(\frac{a}{d},\ \frac{b}{d}\right)=\frac{LCM(a,\ b)}{d}
model - រក $LCM(25,\ 15)$។ ¦ Find $LCM(25,\ 15)$.
ans
L LCM(25,\ 15)=LCM(5\times5,\ 5\times3) ; =5LCM(5,\ 3)=5(5\times3)=75
do - រក $LCM(175,\ 125)$។ ¦ Find $LCM(175,\ 125)$.
h2 2.3 ទំនាក់ទំនងរវាង $LCM(a,\ b)$ និង $GCD(a,\ b)$ ¦ Relation between $LCM(a,\ b)$ and $GCD(a,\ b)$
h3 ក ពហុគុណរួមតូចបំផុតនៃពីរចំនួនបឋមរវាងគ្នា ¦ Least common multiple of two relatively prime numbers
boxt ទ្រឹស្តីបទ ¦ Theorem || បើ $a$ និង $b$ ជាពីរចំនួនគត់ធម្មជាតិបឋមរវាងគ្នា នោះ $LCM(a,\ b)=ab$។ ¦ If $a$ and $b$ are two relatively prime natural numbers, then $LCM(a,\ b)=ab$.
p តាង $m=LCM(a,\ b)$ ¦ Let $m=LCM(a,\ b)$
p គេបាន $m=ak_1=bk_2$ នាំឱ្យ $ak_1$ ចែកដាច់នឹង $b$ តែ $a$ និង $b$ បឋមរវាងគ្នា ¦ We get $m=ak_1=bk_2$, so $ak_1$ is divisible by $b$, but $a$ and $b$ are relatively prime
p ដូចនេះ $k_1$ ចែកដាច់នឹង $b$ នាំឱ្យបាន $k_1=bq$ ¦ So $k_1$ is divisible by $b$, which gives $k_1=bq$
p $ak_1=bk_2$ សរសេរជា $abq=bk_2$ ឬ $k_2=aq$ នាំឱ្យ $m=bk_2=abq$ នោះ $m$ ជាពហុគុណនៃ $ab$។ $m$ តូចបំផុត បើ $q=1$។ ¦ $ak_1=bk_2$ is written $abq=bk_2$, or $k_2=aq$, which gives $m=bk_2=abq$. So $m$ is a multiple of $ab$. $m$ is smallest if $q=1$.
// book: m(a, b) = ab
p ដូចនេះ $LCM(a,\ b)=ab$។ ¦ So $LCM(a,\ b)=ab$.
boxt ទ្រឹស្តីបទ ¦ Theorem || ចំពោះគ្រប់ចំនួនគត់ធម្មជាតិ $a$ និង $b$ គេបាន $GCD(a,\ b)\times LCM(a,\ b)=ab$ ឬ $\delta\mu=ab$។ ¦ For all natural numbers $a$ and $b$ we have $GCD(a,\ b)\times LCM(a,\ b)=ab$ or $\delta\mu=ab$.
lab ans សម្រាយបញ្ជាក់ ¦ Proof || មានចំនួនគត់ធម្មជាតិ $a$ និង $b$។ ¦ Let $a$ and $b$ be natural numbers.
p យក $\mu=LCM(a,\ b)$ ¦ Let $\mu=LCM(a,\ b)$
p បើ $\delta=GCD(a,\ b)$ នោះ $a=\delta a'$ និង $b=\delta b'$ ដែល $GCD(a',\ b')=1$ ¦ If $\delta=GCD(a,\ b)$, then $a=\delta a'$ and $b=\delta b'$ with $GCD(a',\ b')=1$
p ដូចនេះ ¦ So
L \mu=LCM(a,\ b)=LCM(\delta a',\ \delta b') ; =\delta\,LCM(a',\ b')
p តាមទ្រឹស្តីបទខាងលើ $LCM(a',\ b')=a'b'$ ព្រោះ $a',\ b'$ បឋមរវាងគ្នា នោះគេបាន ¦ By the theorem above, $LCM(a',\ b')=a'b'$ because $a',\ b'$ are relatively prime. So we get
L \mu=\delta\,LCM(a',\ b')=\delta a'b' ; \delta\mu=(\delta a')(\delta b') ; \delta\mu=ab
p ដូចនេះ $GCD(a,\ b)\times LCM(a,\ b)=ab$។ ¦ So $GCD(a,\ b)\times LCM(a,\ b)=ab$.
p តាមទ្រឹស្តីបទនេះ គេទាញបាន $\mu=\frac{ab}{\delta}$ ឬ $LCM(a,\ b)=\frac{ab}{GCD(a,\ b)}$។ ¦ From this theorem we get $\mu=\frac{ab}{\delta}$ or $LCM(a,\ b)=\frac{ab}{GCD(a,\ b)}$.
model - រក LCM នៃចំនួន $1176$ និង $252$។ ¦ Find the LCM of the numbers $1176$ and $252$.
ans
p **ជំហានទី** $1$ រក GCD តាមអាល់កូរីតអឺគ្លីត ¦ **Step** $1$ Find the GCD with the Euclidean algorithm
@t2
// book: GCD(1176, 168) = 84 and LCM(1176, 168)
p គេបាន $GCD(1176,\ 252)=84$ ¦ We get $GCD(1176,\ 252)=84$
p **ជំហានទី** $2$ រក LCM ¦ **Step** $2$ Find the LCM
L LCM(1176,\ 252)=\frac{1176\times252}{GCD(1176,\ 252)} ; =\frac{1176\times252}{84}=3528
do - រក LCM នៃចំនួន $2468$ និង $442$ តាមរបៀបខាងលើ។ ¦ Find the LCM of the numbers $2468$ and $442$ in the way above.
h3 ខ ពហុគុណរួមតូចបំផុតនៃច្រើនចំនួនគត់ ¦ Least common multiple of several integers
p $5$ មានពហុគុណ $5,\ 10,\ 15,\ 20,\ 25,\ 30,\ 35,\ldots$ ¦ $5$ has the multiples $5,\ 10,\ 15,\ 20,\ 25,\ 30,\ 35,\ldots$
p $10$ មានពហុគុណ $10,\ 20,\ 30,\ 40,\ 50,\ldots$ ¦ $10$ has the multiples $10,\ 20,\ 30,\ 40,\ 50,\ldots$
p $15$ មានពហុគុណ $15,\ 30,\ 45,\ 60,\ldots$ ¦ $15$ has the multiples $15,\ 30,\ 45,\ 60,\ldots$
p $5,\ 10$ និង $15$ មានពហុគុណរួមតូចបំផុតគឺ $30$។ ¦ The least common multiple of $5,\ 10$ and $15$ is $30$.
// book: μ = LCM(a1, b2, …, an)
boxt និយមន័យ ¦ Definition || ពហុគុណរួមតូចបំផុតនៃ $n$ ចំនួនគត់ធម្មជាតិ $a_1,\ a_2,\ \ldots,\ a_n$ គឺជាចំនួនគត់ធម្មជាតិដែលតូចជាងគេបណ្តាពហុគុណរួមវិជ្ជមាននៃ $a_1,\ a_2,\ \ldots,\ a_n$ ដែលកំណត់ដោយ $\mu=LCM(a_1,\ a_2,\ \ldots,\ a_n)$ ឬ $\mu=PPCM(a_1,\ a_2,\ \ldots,\ a_n)$។ ¦ The least common multiple of $n$ natural numbers $a_1,\ a_2,\ \ldots,\ a_n$ is the smallest natural number among the positive common multiples of $a_1,\ a_2,\ \ldots,\ a_n$. It is written $\mu=LCM(a_1,\ a_2,\ \ldots,\ a_n)$ or $\mu=PPCM(a_1,\ a_2,\ \ldots,\ a_n)$.
list សំណុំពហុគុណរួមនៃ $a_1,\ a_2,\ \ldots,\ a_n$ ស្មើនឹងពហុគុណនៃ LCM របស់វា។ ¦ The set of common multiples of $a_1,\ a_2,\ \ldots,\ a_n$ is equal to the set of multiples of their LCM. || ដើម្បីរកពហុគុណរួមតូចបំផុតនៃចំនួន $a_1,\ a_2,\ \ldots,\ a_n$ គេរក $LCM(a_1,\ a_2)=\mu_1$ រួច $LCM(\mu_1,\ a_3)\ldots$ ហើយធ្វើបែបនេះរហូតដល់ $a_n$។ ¦ To find the least common multiple of the numbers $a_1,\ a_2,\ \ldots,\ a_n$, find $LCM(a_1,\ a_2)=\mu_1$, then $LCM(\mu_1,\ a_3)\ldots$, and continue in this way until $a_n$.
do
- រកពហុគុណរួមតូចបំផុតនៃ $45,\ 65$ និង $85$។ ¦ Find the least common multiple of $45,\ 65$ and $85$.
- បើពហុគុណរួមតូចបំផុតនៃ $126$ និង $70\times a$ គឺ $42$។ រកតម្លៃអប្បបរមានៃ $a$។ ¦ The least common multiple of $126$ and $70\times a$ is $42$. Find the smallest value of $a$.
sum • $a$ និង $b$ ជាចំនួនគត់ធម្មជាតិ។ ចំនួនគត់ធម្មជាតិ $d$ ជាតួចែករួមនៃ $a$ និង $b$ កាលណា $d$ ជាតួចែកនៃ $a$ ផង និងជាតួចែកនៃ $b$ ផង។ ¦ • $a$ and $b$ are natural numbers. A natural number $d$ is a common divisor of $a$ and $b$ when $d$ is a divisor of $a$ and also a divisor of $b$. || • តួចែករួមធំបំផុតនៃចំនួនគត់ធម្មជាតិ $a$ និង $b$ ជាចំនួនគត់ធំជាងគេបណ្តាតួចែករួមនៃ $a$ និង $b$។ និមិត្តសញ្ញា $\delta=PGCD(a,\ b)$ ឬ $\delta=GCD(a,\ b)$។ ¦ • The greatest common divisor of the natural numbers $a$ and $b$ is the greatest integer among the common divisors of $a$ and $b$. Symbol $\delta=PGCD(a,\ b)$ or $\delta=GCD(a,\ b)$. || • ចំនួនគត់ធម្មជាតិ $a$ និង $b$ ជាចំនួនបឋមរវាងគ្នា កាលណា $GCD(a,\ b)=1$។ ¦ • The natural numbers $a$ and $b$ are relatively prime when $GCD(a,\ b)=1$. || • បើ $a,\ b\in\mathbb{N}$ ដែល $a=bq+r$ , $0\lt r\lt b$ នោះ $GCD(a,\ b)=GCD(b,\ r)$។ ¦ • If $a,\ b\in\mathbb{N}$ with $a=bq+r$ , $0\lt r\lt b$, then $GCD(a,\ b)=GCD(b,\ r)$. || • គ្រប់ $a\in\mathbb{N}$ , គ្រប់ $n\in\mathbb{N}$ និងគ្រប់តួចែករួម $d$ នៃ $a$ និង $b$ គេបាន៖ ¦ • For all $a\in\mathbb{N}$ , all $n\in\mathbb{N}$ and every common divisor $d$ of $a$ and $b$ we have: || $1)$ $GCD(na,\ nb)=n\,GCD(a,\ b)$ || $2)$ $GCD\left(\frac{a}{d},\ \frac{b}{d}\right)=\frac{GCD(a,\ b)}{d}$ || • $a$ និង $b$ ជាចំនួនគត់ធម្មជាតិបឋមរវាងគ្នា លុះត្រាតែមានចំនួនគត់រ៉ឺឡាទីប $u$ និង $v$ ដែល $au+bv=1$។ ¦ • $a$ and $b$ are relatively prime natural numbers if and only if there are integers $u$ and $v$ such that $au+bv=1$. || • $c|ab$ និង $GCD(a,\ c)=1$ នាំឱ្យ $c|b$។ ¦ • $c|ab$ and $GCD(a,\ c)=1$ give $c|b$. || • $a|n$ , $b|n$ និង $GCD(a,\ b)=1$ នាំឱ្យ $ab|n$។ ¦ • $a|n$ , $b|n$ and $GCD(a,\ b)=1$ give $ab|n$. || • ពហុគុណរួមតូចបំផុតនៃពីរចំនួនគត់ $a$ និង $b$ គឺជាចំនួនគត់ធម្មជាតិ ដែលតូចជាងគេបណ្តាពហុគុណរួមវិជ្ជមានខុសពីសូន្យនៃ $a$ និង $b$ ដែលកំណត់ដោយ $\mu=PPCM(a,\ b)$ ឬ $\mu=LCM(a,\ b)$។ ¦ • The least common multiple of two integers $a$ and $b$ is the smallest natural number among the positive common multiples, different from zero, of $a$ and $b$. It is written $\mu=PPCM(a,\ b)$ or $\mu=LCM(a,\ b)$. || • គ្រប់ $a,\ b$ និង $n$ ជាចំនួនគត់ធម្មជាតិ និងគ្រប់តួចែករួម $d$ នៃ $a$ និង $b$ គេបាន៖ ¦ • For all natural numbers $a,\ b$ and $n$ and every common divisor $d$ of $a$ and $b$ we have: || $1)$ $LCM(na,\ nb)=n\,LCM(a,\ b)$ || $2)$ $LCM\left(\frac{a}{d},\ \frac{b}{d}\right)=\frac{LCM(a,\ b)}{d}$
q
* កំណត់សំណុំតួចែកនៃ $375$ និង $2070$ រួចទាញរកសំណុំតួចែករួមនៃចំនួនទាំងនោះ។ ¦ Determine the sets of divisors of $375$ and $2070$, then deduce the set of common divisors of these numbers.
* កំណត់សំណុំតួចែករួមនៃ $1625$ និង $825$។ ¦ Determine the set of common divisors of $1625$ and $825$.
* បំបែកចំនួនខាងក្រោមជាកត្តាបឋម រួចរកសំណុំតួចែករួម ¦ Write the numbers below as products of prime factors, then find the set of common divisors
- $3570$ និង $5455$ ¦ $3570$ and $5455$
- $1331$ និង $4913$។ ¦ $1331$ and $4913$.
* កំណត់ GCD និង LCM នៃចំនួន $a$ និង $b$ ខាងក្រោម៖ ¦ Determine the GCD and the LCM of the numbers $a$ and $b$ below:
- $a=90,\ b=105$
- $a=3960,\ b=819$
- $a=7020,\ b=52272$
* កំណត់ GCD និង LCM នៃចំនួន $a$ និង $b$ ខាងក្រោម ដោយប្រើអាល់កូរីតអឺគ្លីត៖ ¦ Determine the GCD and the LCM of the numbers $a$ and $b$ below, using the Euclidean algorithm:
- $a=2600,\ b=1925$
- $a=168,\ b=819$
- $a=3920,\ b=2025$
- $a=2600,\ b=1540$
- $a=3920,\ b=2025$
* រកពីរចំនួនដែលមានផលបូក $72$ និង $\mathit{GCD}=72$។ ¦ Find two numbers whose sum is $72$ and $\mathit{GCD}=72$.
* រកពីរចំនួនដែលមានផលបូក $150$ និង $\mathit{GCD}=15$។ ¦ Find two numbers whose sum is $150$ and $\mathit{GCD}=15$.
* កំណត់ចំនួនគត់ធម្មជាតិ $n$ ដែលតូចជាង $100$ ដែល $GCD(n,\ 252)=7$។ ¦ Determine the natural numbers $n$ smaller than $100$ such that $GCD(n,\ 252)=7$.
* រកពីរចំនួនដែលមានផលគុណ $6750$ និង $\mathit{GCD}=15$។ ¦ Find two numbers whose product is $6750$ and $\mathit{GCD}=15$.
* រកពីរចំនួនដែលមានផលគុណ $735$ និង $\mathit{LCM}=105$។ ¦ Find two numbers whose product is $735$ and $\mathit{LCM}=105$.
* រកពីរចំនួនដែលមានផលបូក $20$ និង $\mathit{LCM}=42$។ ¦ Find two numbers whose sum is $20$ and $\mathit{LCM}=42$.
// book: "a and b are two prime numbers" (រវាងគ្នា is missing)
* ប្រើទ្រឹស្តីបទហ្គោស (Gauss) កំណត់ពីរចំនួនគត់ធម្មជាតិ $a$ និង $b$ ដែល $a$ និង $b$ ជាពីរចំនួនបឋមរវាងគ្នា ហើយ $33a-45b=0$។ ¦ Using Gauss’s theorem, determine two natural numbers $a$ and $b$ such that $a$ and $b$ are relatively prime and $33a-45b=0$.
* ប្រើទ្រឹស្តីបទហ្គោស (Gauss) កំណត់ពីរចំនួនគត់ធម្មជាតិ $a$ និង $b$ ដែល $GCD(a,\ b)=21$ និង $99a-1665b=0$។ ¦ Using Gauss’s theorem, determine two natural numbers $a$ and $b$ such that $GCD(a,\ b)=21$ and $99a-1665b=0$.
qc
* គេឱ្យ $m=93145751$ និង $n=84175277$ ¦ Given $m=93145751$ and $n=84175277$
- កំណត់សំណល់នៃវិធីចែកនឹង $43$ នៃ $m$ និង $n$ ¦ Determine the remainders of the divisions of $m$ and $n$ by $43$
- ទាញរក $m+n$ , $mn$ , $m^3$ , $n^4$។ ¦ Deduce those of $m+n$ , $mn$ , $m^3$ , $n^4$.
* កំណត់គូចំនួនគត់រ៉ឺឡាទីប $(x,\ y)$ ជាចម្លើយនៃសមីការខាងក្រោម៖ ¦ Determine the pairs of integers $(x,\ y)$ that are solutions of the equations below:
- $xy=-6$
- $x^2-y^2=15$
- $x^2y+xy^2=12$
- $4x^2-y^2=20$
- $(2x-3)(3y+1)=-2$
- $(x-2)(y+3)=14$
* បង្ហាញថា $13^{1985}+13^{1986}+\ldots+13^{1992}$ ចែកដាច់នឹង $170$។ ¦ Show that $13^{1985}+13^{1986}+\ldots+13^{1992}$ is divisible by $170$.
* គ្រប់ $n$ ជាចំនួនគត់ ស្រាយបញ្ជាក់ថា $n(n^2-1)$ ចែកដាច់នឹង $3$។ ¦ For every integer $n$, prove that $n(n^2-1)$ is divisible by $3$.
* គ្រប់ $n$ ជាចំនួនគត់ ស្រាយបញ្ជាក់ថា $n(n^4-1)$ ចែកដាច់នឹង $5$។ ¦ For every integer $n$, prove that $n(n^4-1)$ is divisible by $5$.
* គ្រប់ $n$ ជាចំនួនគត់ ស្រាយបញ្ជាក់ថា $n(n^6-1)$ ចែកដាច់នឹង $7$។ ¦ For every integer $n$, prove that $n(n^6-1)$ is divisible by $7$.
* គ្រប់ $n$ ជាចំនួនគត់ ស្រាយបញ្ជាក់ថា $4^n+6n-1$ ចែកដាច់នឹង $9$។ ¦ For every integer $n$, prove that $4^n+6n-1$ is divisible by $9$.
* គ្រប់ $n$ ជាចំនួនគត់ ស្រាយបញ្ជាក់ថា $(a+1)^{n+1}-a(n+1)-1$ ចែកដាច់នឹង $a^2$។ ¦ For every integer $n$, prove that $(a+1)^{n+1}-a(n+1)-1$ is divisible by $a^2$.
* គ្រប់ $a$ និង $b$ ជាចំនួនគត់ ស្រាយបញ្ជាក់ថា $ab(a^2-b^2)$ ចែកដាច់នឹង $3$។ ¦ For all integers $a$ and $b$, prove that $ab(a^2-b^2)$ is divisible by $3$.
* ស្រាយបញ្ជាក់ថា $34^{57}-1$ ចែកដាច់នឹង $11$។ ¦ Prove that $34^{57}-1$ is divisible by $11$.
* គ្រប់ $n$ ជាចំនួនគត់ ស្រាយបញ្ជាក់ថា $n^{4n+1}-(n+1)4^n+1$ ចែកដាច់នឹង $3$។ ¦ For every integer $n$, prove that $n^{4n+1}-(n+1)4^n+1$ is divisible by $3$.
* គ្រប់ $n$ ជាចំនួនគត់ ស្រាយបញ្ជាក់ថា $3^{2n+1}+2^{n+2}$ ចែកដាច់នឹង $7$។ ¦ For every integer $n$, prove that $3^{2n+1}+2^{n+2}$ is divisible by $7$.
// book: 5! + K
* បង្ហាញថា ចំពោះ $k\in\{2,\ 3,\ 4,\ 5\}$ នោះ $5!+k$ មិនមែនជាចំនួនបឋម។ ¦ Show that for $k\in\{2,\ 3,\ 4,\ 5\}$ the number $5!+k$ is not a prime number.
* តាង $p$ ជាចំនួនបឋម ហើយ $f$ ជាអនុគមន៍កំណត់ដោយ $f(x)=\frac{2x^2+p}{x}$។ ¦ Let $p$ be a prime number and $f$ the function given by $f(x)=\frac{2x^2+p}{x}$.
- រក $f(1)$ និង $f(p)$។ ¦ Find $f(1)$ and $f(p)$.
- បង្ហាញថា ចំពោះគ្រប់ចំនួនគត់ធម្មជាតិ $n$ ផ្សេងពី $1$ និង $p$ គេបាន $f(n)\notin\mathbb{N}$។ ¦ Show that for every natural number $n$ different from $1$ and $p$ we have $f(n)\notin\mathbb{N}$.
* រកតម្លៃអប្បបរមានៃ $k$ ដែលធ្វើឱ្យ $60k$ ជាការេប្រាកដ។ ¦ Find the smallest value of $k$ that makes $60k$ a perfect square.
* ប្រើទ្រឹស្តីបទហ្គោស (Gauss) កំណត់ពីរចំនួនគត់ធម្មជាតិ $a$ និង $b$ ដែល $\frac{a}{b}$ ជាប្រភាគមិនអាចសម្រួលបាន និង $\frac{a+21}{b+15}=\frac{a}{b}$។ ¦ Using Gauss’s theorem, determine two natural numbers $a$ and $b$ such that $\frac{a}{b}$ is an irreducible fraction and $\frac{a+21}{b+15}=\frac{a}{b}$.
* កំណត់គូចម្លើយចំនួនគត់រ៉ឺឡាទីបនៃសមីការខាងក្រោម៖ ¦ Determine the pairs of integers that are solutions of the equations below:
- $5x+16y=1$
- $44x-40y=4$
- $44x-20y=4$
* រកសំណុំតួចែករួមនៃពីរចំនួន $a$ និង $b$ ដែលឱ្យខាងក្រោម រួចបញ្ជាក់តួចែករួមធំបំផុត $a$ និង $b$៖ ¦ Find the set of common divisors of the two numbers $a$ and $b$ given below, then state the greatest common divisor of $a$ and $b$:
- $a=171,\ b=99$
- $a=924,\ b=336$
- $a=345,\ b=285$
- $a=208,\ b=308$
* រកគ្រប់គូ $(a,\ b)$ នៃចំនួនគត់ធម្មជាតិ ដែល $a+b=360$ និង $GCD(a,\ b)=18$។ ¦ Find all pairs $(a,\ b)$ of natural numbers such that $a+b=360$ and $GCD(a,\ b)=18$.
* រកគ្រប់គូ $(a,\ b)$ នៃចំនួនគត់ធម្មជាតិ ដែល $a+b=960$ និង $GCD(a,\ b)=40$។ ¦ Find all pairs $(a,\ b)$ of natural numbers such that $a+b=960$ and $GCD(a,\ b)=40$.
* រកគ្រប់គូ $(a,\ b)$ នៃចំនួនគត់ធម្មជាតិ ដែល $a+b=15$ និង $LCM(a,\ b)=56$។ ¦ Find all pairs $(a,\ b)$ of natural numbers such that $a+b=15$ and $LCM(a,\ b)=56$.
* រកគ្រប់គូ $(a,\ b)$ នៃចំនួនគត់ធម្មជាតិ ដែល $GCD(a,\ b)=6$ និង $LCM(a,\ b)=36$។ ¦ Find all pairs $(a,\ b)$ of natural numbers such that $GCD(a,\ b)=6$ and $LCM(a,\ b)=36$.
* រកគ្រប់គូ $a$ និង $b$ ដោយដឹងថា $LCM(a,\ b)=126$ និង $GCD(a,\ b)=21$។ ¦ Find all pairs $a$ and $b$ knowing that $LCM(a,\ b)=126$ and $GCD(a,\ b)=21$.
`({t1,t2}));
}

;
/* ---------- Answers to grade 12, chapter 8 lesson 3 and the chapter exercises, book 12a pages 218-234 ---------- */
{
const M=s=>MA({raw:[s.raw[0].replace(/(?<![A-Z{])(GCD|LCM)(?=\()/g,'\\mathit{$1}')]}),
// The divisions of the Euclidean algorithm, one per line
E=(a,b)=>{const L=[];while(b){L.push(`$${a}=${Math.floor(a/b)}\\times${b}+${a%b}$`);[a,b]=[b,a%b]}return['l',_(L.join(' , '))]};
answers('g12-gcd-lcm',M`
do
*
k1
L 36=2^2\times3^2 ; 180=2^2\times3^2\times5 ; GCD(36,\ 180)=2^2\times3^2=36
k2
L 56=2^3\times7 ; 84=2^2\times3\times7 ; GCD(56,\ 84)=2^2\times7=28
k3
L 60=2^2\times3\times5 ; 84=2^2\times3\times7 ; 96=2^5\times3 ; GCD(60,\ 84,\ 96)=2^2\times3=12
k4
L 96=2^5\times3 ; 144=2^4\times3^2 ; 180=2^2\times3^2\times5 ; GCD(96,\ 144,\ 180)=2^2\times3=12
*
k1 $1581=3\times17\times31$ និង $306=2\times3^2\times17$ នោះ $\mathit{GCD}=3\times17=51$ ¦ $1581=3\times17\times31$ and $306=2\times3^2\times17$, so $\mathit{GCD}=3\times17=51$
L \frac{1581}{306}=\frac{51\times31}{51\times6}=\frac{31}{6}
k2 $912=2^4\times3\times19$ និង $12312=2^3\times3^4\times19$ នោះ $\mathit{GCD}=2^3\times3\times19=456$ ¦ $912=2^4\times3\times19$ and $12312=2^3\times3^4\times19$, so $\mathit{GCD}=2^3\times3\times19=456$
L \frac{912}{12312}=\frac{456\times2}{456\times27}=\frac{2}{27}
*
k1 $90=2\times45+0$ នាំឱ្យ $GCD(90,\ 45)=45$ ¦ $90=2\times45+0$, so $GCD(90,\ 45)=45$
k2
@e125
l សំណល់ចុងក្រោយខុសពីសូន្យគឺ $5$ នោះ $GCD(125,\ 95)=5$ ¦ The last remainder different from zero is $5$, so $GCD(125,\ 95)=5$
*
k1
@e165
l សំណល់ចុងក្រោយខុសពីសូន្យគឺ $1$ នោះ $GCD(165,\ 14)=1$។ $165$ និង $14$ បឋមរវាងគ្នា។ ¦ The last remainder different from zero is $1$, so $GCD(165,\ 14)=1$. $165$ and $14$ are relatively prime.
k2 តាង $d$ ជាតួចែករួមនៃ $a$ និង $b$ នោះមានចំនួនគត់ធម្មជាតិ $k_1,\ k_2$ ដែល $a=dk_1$ , $b=dk_2$ ¦ Let $d$ be a common divisor of $a$ and $b$. There are natural numbers $k_1,\ k_2$ such that $a=dk_1$ , $b=dk_2$
L z=xa+yb=xdk_1+ydk_2 ; =d(xk_1+yk_2)
l $xk_1+yk_2$ ជាចំនួនគត់ ដូចនេះ $d$ ជាតួចែកនៃ $z$។ ¦ $xk_1+yk_2$ is an integer, so $d$ is a divisor of $z$.
*
@e210
l នោះ $GCD(210,\ 115)=5$ ¦ So $GCD(210,\ 115)=5$
l $620=124\times5+0$ នោះ $GCD(5,\ 620)=5$ ¦ $620=124\times5+0$, so $GCD(5,\ 620)=5$
l ដូចនេះ $GCD(210,\ 115,\ 620)=5$។ ¦ So $GCD(210,\ 115,\ 620)=5$.
*
k1
L GCD(10,\ 16)=2 ; GCD(10,\ 16\times7)=GCD(10,\ 112)=2
l ដូចនេះ $GCD(10,\ 16)=GCD(10,\ 16\times7)$ ព្រោះ $7$ និង $10$ បឋមរវាងគ្នា។ ¦ So $GCD(10,\ 16)=GCD(10,\ 16\times7)$, because $7$ and $10$ are relatively prime.
k2 $a$ និង $c$ បឋមរវាងគ្នា នោះតាមលំហាត់គំរូ $2$ គេអាចគុណ $b$ នឹង $a$ ដោយ GCD ជាមួយ $c$ មិនផ្លាស់ប្តូរ៖ ¦ $a$ and $c$ are relatively prime, so by model exercise $2$ we can multiply $b$ by $a$ and the GCD with $c$ does not change:
L GCD(c,\ ab)=GCD(c,\ b)
l តែ $GCD(c,\ b)=1$ នោះ $GCD(c,\ ab)=1$ ¦ But $GCD(c,\ b)=1$, so $GCD(c,\ ab)=1$
l ដូចនេះ $c$ និង $ab$ ជាចំនួនបឋមរវាងគ្នា។ ¦ So $c$ and $ab$ are relatively prime.
*
k1 $75x+125y=25(3x+5y)$
l អង្គទី $1$ ចែកដាច់នឹង $25$ តែ $5$ ចែកមិនដាច់នឹង $25$ ¦ The left side (side $1$) is divisible by $25$, but $5$ is not divisible by $25$
l ដូចនេះ សមីការគ្មានចម្លើយជាចំនួនគត់ទេ។ ¦ So the equation has no integer solution.
k2 $40x+80y=40(x+2y)$
l អង្គទី $1$ ចែកដាច់នឹង $40$ តែ $4$ ចែកមិនដាច់នឹង $40$ ¦ The left side (side $1$) is divisible by $40$, but $4$ is not divisible by $40$
l ដូចនេះ សមីការគ្មានចម្លើយជាចំនួនគត់ទេ។ ¦ So the equation has no integer solution.
*
k1
L 120=2^3\times3\times5 ; 164=2^2\times41 ; LCM(120,\ 164)=2^3\times3\times5\times41 ; =4920
k2
L a=\frac{315}{1176}=\frac{21\times15}{21\times56}=\frac{15}{56} ; b=\frac{132}{2079}=\frac{33\times4}{33\times63}=\frac{4}{63}
l $56=2^3\times7$ , $63=3^2\times7$ នោះ $LCM(56,\ 63)=2^3\times3^2\times7=504$ ¦ $56=2^3\times7$ , $63=3^2\times7$, so $LCM(56,\ 63)=2^3\times3^2\times7=504$
L a-b=\frac{15\times9-4\times8}{504} ; =\frac{135-32}{504}=\frac{103}{504}
*
L 756=2^2\times3^3\times7 ; 756=42\times18 ; 756=54\times14
l $756$ ចែកមិនដាច់នឹង $40$ ($756=40\times18+36$) ហើយចែកមិនដាច់នឹង $52$ ($756=52\times14+28$) ¦ $756$ is not divisible by $40$ ($756=40\times18+36$) and not divisible by $52$ ($756=52\times14+28$)
l ដូចនេះ $756$ ជាពហុគុណរួមនៃគូ **ឃ** គឺ $42$ និង $54$។ ¦ So $756$ is a common multiple of pair **d**, $42$ and $54$.
*
L LCM(175,\ 125) ; =LCM(25\times7,\ 25\times5) ; =25LCM(7,\ 5)=25\times35=875
*
@e2468
l នោះ $GCD(2468,\ 442)=2$ ¦ So $GCD(2468,\ 442)=2$
L LCM(2468,\ 442)=\frac{2468\times442}{2} ; =1234\times442=545428
*
k1
L 45=3^2\times5 ; 65=5\times13 ; 85=5\times17 ; LCM(45,\ 65,\ 85) ; =3^2\times5\times13\times17=9945
k2 ពហុគុណរួមនៃ $126$ និង $70a$ ត្រូវជាពហុគុណនៃ $126$ នោះវាមិនអាចស្មើ $42$ ទេ ព្រោះ $42\lt126$។ លំហាត់ដូចក្នុងសៀវភៅគ្មានចម្លើយទេ។ ¦ A common multiple of $126$ and $70a$ must be a multiple of $126$, so it cannot be $42$, because $42\lt126$. As printed in the book, the exercise has no answer.
p បើគេចង់និយាយពី**តួចែករួមធំបំផុត** $GCD(126,\ 70a)=42$៖ ¦ If the **greatest common divisor** is meant, $GCD(126,\ 70a)=42$:
l $126=42\times3$ ហើយ $70a$ ត្រូវចែកដាច់នឹង $42$ គឺ $5a$ ចែកដាច់នឹង $3$ នោះ $a$ ចែកដាច់នឹង $3$ ¦ $126=42\times3$, and $70a$ must be divisible by $42$, that is $5a$ is divisible by $3$, so $a$ is divisible by $3$
l $a=3$៖ $70\times3=210=42\times5$ ហើយ $GCD(3,\ 5)=1$ នោះ $GCD(126,\ 210)=42$ ¦ $a=3$: $70\times3=210=42\times5$ and $GCD(3,\ 5)=1$, so $GCD(126,\ 210)=42$
l ក្នុងករណីនេះ តម្លៃតូចបំផុតគឺ $a=3$។ ¦ In that case the smallest value is $a=3$.
q
*
l $375=3\times5^3$ ហើយសំណុំតួចែករបស់វាគឺ $\{1,\ 3,\ 5,\ 15,\ 25,$ $75,\ 125,\ 375\}$ ¦ $375=3\times5^3$, and its set of divisors is $\{1,\ 3,\ 5,\ 15,\ 25,$ $75,\ 125,\ 375\}$
l $2070=2\times3^2\times5\times23$ ហើយសំណុំតួចែករបស់វាគឺ $\{1,\ 2,\ 3,\ 5,\ 6,\ 9,$ $10,\ 15,\ 18,\ 23,\ 30,$ $45,\ 46,\ 69,\ 90,$ $115,\ 138,\ 207,\ 230,$ $345,\ 414,\ 690,$ $1035,\ 2070\}$ ¦ $2070=2\times3^2\times5\times23$, and its set of divisors is $\{1,\ 2,\ 3,\ 5,\ 6,\ 9,$ $10,\ 15,\ 18,\ 23,\ 30,$ $45,\ 46,\ 69,\ 90,$ $115,\ 138,\ 207,\ 230,$ $345,\ 414,\ 690,$ $1035,\ 2070\}$
l ដូចនេះ សំណុំតួចែករួមគឺ $\{1,\ 3,\ 5,\ 15\}$។ ¦ So the set of common divisors is $\{1,\ 3,\ 5,\ 15\}$.
*
L 1625=5^3\times13 ; 825=3\times5^2\times11 ; GCD(1625,\ 825)=5^2=25
l សំណុំតួចែករួម គឺសំណុំតួចែកនៃ $25$៖ $\{1,\ 5,\ 25\}$ ¦ The common divisors are the divisors of $25$: $\{1,\ 5,\ 25\}$
*
k1
L 3570=2\times3\times5\times7\times17 ; 5455=5\times1091
l $\mathit{GCD}=5$ នោះសំណុំតួចែករួមគឺ $\{1,\ 5\}$ ¦ $\mathit{GCD}=5$, so the set of common divisors is $\{1,\ 5\}$
k2
L 1331=11^3 ; 4913=17^3
l គ្មានកត្តាបឋមរួមទេ នោះសំណុំតួចែករួមគឺ $\{1\}$ ¦ There is no common prime factor, so the set of common divisors is $\{1\}$
*
k1
L 90=2\times3^2\times5 ; 105=3\times5\times7 ; GCD(90,\ 105)=3\times5=15 ; LCM(90,\ 105)=2\times3^2\times5\times7 ; =630
k2
L 3960=2^3\times3^2\times5\times11 ; 819=3^2\times7\times13 ; GCD(3960,\ 819)=3^2=9 ; LCM(3960,\ 819)=\frac{3960\times819}{9} ; =440\times819=360360
k3
L 7020=2^2\times3^3\times5\times13 ; 52272=2^4\times3^3\times11^2 ; GCD(7020,\ 52272)=2^2\times3^3 ; =108 ; LCM(7020,\ 52272)=\frac{7020\times52272}{108} ; =65\times52272=3397680
*
k1
@e2600
L GCD(2600,\ 1925)=25 ; LCM(2600,\ 1925)=\frac{2600\times1925}{25} ; =104\times1925=200200
k2
@e819
L GCD(168,\ 819)=21 ; LCM(168,\ 819)=\frac{168\times819}{21} ; =8\times819=6552
k3
@e3920
L GCD(3920,\ 2025)=5 ; LCM(3920,\ 2025)=\frac{3920\times2025}{5} ; =784\times2025=1587600
k4
@e1540
L GCD(2600,\ 1540)=20 ; LCM(2600,\ 1540)=\frac{2600\times1540}{20} ; =130\times1540=200200
k5 ដូចផ្នែក **គ**៖ ¦ The same numbers as in part **c**:
L GCD(3920,\ 2025)=5 ; LCM(3920,\ 2025)=1587600
*
p តាង $a=72a'$ , $b=72b'$ ដែល $a',\ b'$ បឋមរវាងគ្នា ¦ Let $a=72a'$ , $b=72b'$ with $a',\ b'$ relatively prime
L 72a'+72b'=72 ; a'+b'=1
l បើ $a$ និង $b$ ខុសពី $0$ នោះ $a'+b'\ge2$ ដូចនេះ គ្មានពីរចំនួនបែបនេះទេ។ ¦ If $a$ and $b$ are different from $0$, then $a'+b'\ge2$, so there are no such two numbers.
l បើគេទទួលយក $0$ នោះមានតែ $0$ និង $72$ ព្រោះ $72$ ជាតួចែកធំបំផុតនៃ $72$ ហើយ $0$ ចែកដាច់នឹង $72$។ ¦ If $0$ is allowed, the only answer is $0$ and $72$, because $72$ is the greatest divisor of $72$ and $0$ is divisible by $72$.
*
p តាង $a=15a'$ , $b=15b'$ ដែល $GCD(a',\ b')=1$ និង $a'\lt b'$ ¦ Let $a=15a'$ , $b=15b'$ with $GCD(a',\ b')=1$ and $a'\lt b'$
L 15(a'+b')=150 ; a'+b'=10
l $(a',\ b')$ គឺ $(1,\ 9)$ ឬ $(3,\ 7)$ ¦ $(a',\ b')$ is $(1,\ 9)$ or $(3,\ 7)$
l ដូចនេះ ពីរចំនួននោះគឺ $15$ និង $135$ ឬ $45$ និង $105$។ ¦ So the two numbers are $15$ and $135$, or $45$ and $105$.
*
p $252=7\times36$ ហើយ $n=7k$ នោះ $GCD(7k,\ 7\times36)=7GCD(k,\ 36)=7$ ¦ $252=7\times36$ and $n=7k$, so $GCD(7k,\ 7\times36)=7GCD(k,\ 36)=7$
l គេត្រូវមាន $GCD(k,\ 36)=1$ គឺ $k$ ចែកមិនដាច់នឹង $2$ និងនឹង $3$ ¦ We need $GCD(k,\ 36)=1$: $k$ is divisible neither by $2$ nor by $3$
l $7k\lt100$ នោះ $k\le14$៖ $k\in\{1,\ 5,\ 7,\ 11,\ 13\}$ ¦ $7k\lt100$, so $k\le14$: $k\in\{1,\ 5,\ 7,\ 11,\ 13\}$
l ដូចនេះ $n\in\{7,\ 35,\ 49,\ 77,\ 91\}$។ ¦ So $n\in\{7,\ 35,\ 49,\ 77,\ 91\}$.
*
p តាង $a=15a'$ , $b=15b'$ ដែល $GCD(a',\ b')=1$ និង $a'\lt b'$ ¦ Let $a=15a'$ , $b=15b'$ with $GCD(a',\ b')=1$ and $a'\lt b'$
L 15a'\times15b'=6750 ; a'b'=\frac{6750}{225}=30
tab $a'$ | $1$ | $2$ | $3$ | $5$ ;; $b'$ | $30$ | $15$ | $10$ | $6$ ;; $a$ | $15$ | $30$ | $45$ | $75$ ;; $b$ | $450$ | $225$ | $150$ | $90$
l ដូចនេះ ពីរចំនួននោះគឺ $15$ និង $450$ ឬ $30$ និង $225$ ឬ $45$ និង $150$ ឬ $75$ និង $90$។ ¦ So the two numbers are $15$ and $450$, or $30$ and $225$, or $45$ and $150$, or $75$ and $90$.
*
L GCD(a,\ b)=\frac{ab}{LCM(a,\ b)} ; =\frac{735}{105}=7
p តាង $a=7a'$ , $b=7b'$ ដែល $GCD(a',\ b')=1$ និង $a'\lt b'$ ¦ Let $a=7a'$ , $b=7b'$ with $GCD(a',\ b')=1$ and $a'\lt b'$
L a'b'=\frac{735}{49}=15
l $(a',\ b')$ គឺ $(1,\ 15)$ ឬ $(3,\ 5)$ ¦ $(a',\ b')$ is $(1,\ 15)$ or $(3,\ 5)$
l ដូចនេះ ពីរចំនួននោះគឺ $7$ និង $105$ ឬ $21$ និង $35$។ ¦ So the two numbers are $7$ and $105$, or $21$ and $35$.
*
p តាង $\delta=GCD(a,\ b)$ , $a=\delta a'$ , $b=\delta b'$ ដែល $a',\ b'$ បឋមរវាងគ្នា ¦ Let $\delta=GCD(a,\ b)$ , $a=\delta a'$ , $b=\delta b'$ with $a',\ b'$ relatively prime
L \delta(a'+b')=20 ; \delta a'b'=42
l $\delta$ ជាតួចែករួមនៃ $20$ និង $42$ នោះ $\delta=1$ ឬ $\delta=2$ ¦ $\delta$ is a common divisor of $20$ and $42$, so $\delta=1$ or $\delta=2$
l $\delta=1$៖ $a'+b'=20$ , $a'b'=42$ តែ $42=1\times42=2\times21=3\times14=6\times7$ គ្មានផលបូក $20$ ទេ ¦ $\delta=1$: $a'+b'=20$ , $a'b'=42$, but $42=1\times42=2\times21=3\times14=6\times7$ and no sum is $20$
l $\delta=2$៖ $a'+b'=10$ , $a'b'=21$ នោះ $a'=3$ , $b'=7$ ¦ $\delta=2$: $a'+b'=10$ , $a'b'=21$, so $a'=3$ , $b'=7$
l ដូចនេះ ពីរចំនួននោះគឺ $6$ និង $14$។ ¦ So the two numbers are $6$ and $14$.
*
L 33a=45b ; 11a=15b
l $11$ ចែកដាច់ $15b$ ហើយ $GCD(11,\ 15)=1$ នោះតាមទ្រឹស្តីបទហ្គោស $11|b$ គឺ $b=11k$ ¦ $11$ divides $15b$ and $GCD(11,\ 15)=1$, so by Gauss’s theorem $11|b$, that is $b=11k$
L 11a=15\times11k ; a=15k
l $GCD(a,\ b)=GCD(15k,\ 11k)=k=1$
l ដូចនេះ $a=15$ និង $b=11$។ ¦ So $a=15$ and $b=11$.
*
L 99a=1665b ; 11a=185b
l $GCD(11,\ 185)=1$ ហើយ $11|185b$ នោះតាមទ្រឹស្តីបទហ្គោស $11|b$ គឺ $b=11k$ និង $a=185k$ ¦ $GCD(11,\ 185)=1$ and $11|185b$, so by Gauss’s theorem $11|b$, that is $b=11k$ and $a=185k$
l $GCD(a,\ b)=k\,GCD(185,\ 11)=k=21$
L a=185\times21=3885 ; b=11\times21=231
qc
*
k1
L 93145751=43\times2166180+11 ; 84175277=43\times1957564+25
l សំណល់នៃ $m$ គឺ $11$ និងសំណល់នៃ $n$ គឺ $25$។ ¦ The remainder of $m$ is $11$ and the remainder of $n$ is $25$.
k2 សំណល់នៃវិធីចែកនឹង $43$៖ ¦ The remainders of the divisions by $43$:
l $m+n$៖ $11+25=36$ សំណល់ $36$ ¦ $m+n$: $11+25=36$, remainder $36$
l $mn$៖ $11\times25=275=43\times6+17$ សំណល់ $17$ ¦ $mn$: $11\times25=275=43\times6+17$, remainder $17$
l $m^3$៖ $11^3=1331=43\times30+41$ សំណល់ $41$ ¦ $m^3$: $11^3=1331=43\times30+41$, remainder $41$
l $n^2$៖ $25^2=625=43\times14+23$ ¦ $n^2$: $25^2=625=43\times14+23$
l $n^4$៖ $23^2=529=43\times12+13$ សំណល់ $13$ ¦ $n^4$: $23^2=529=43\times12+13$, remainder $13$
*
k1 $x$ ជាតួចែកនៃ $6$ ហើយ $y=\frac{-6}{x}$៖ ¦ $x$ is a divisor of $6$ and $y=\frac{-6}{x}$:
tab $x$ | $1$ | $2$ | $3$ | $6$ ;; $y$ | $-6$ | $-3$ | $-2$ | $-1$
tab $x$ | $-1$ | $-2$ | $-3$ | $-6$ ;; $y$ | $6$ | $3$ | $2$ | $1$
k2 $(x-y)(x+y)=15$
tab $x-y$ | $1$ | $3$ | $5$ | $15$ ;; $x+y$ | $15$ | $5$ | $3$ | $1$ ;; $x$ | $8$ | $4$ | $4$ | $8$ ;; $y$ | $7$ | $1$ | $-1$ | $-7$
l ជាមួយកត្តាអវិជ្ជមាន គេបានចំនួនផ្ទុយ។ ដូចនេះ $(8,\ \pm7)$ , $(-8,\ \pm7)$ , $(4,\ \pm1)$ , $(-4,\ \pm1)$ ¦ With negative factors we get the opposite numbers. So $(8,\ \pm7)$ , $(-8,\ \pm7)$ , $(4,\ \pm1)$ , $(-4,\ \pm1)$
k3 $xy(x+y)=12$។ តាង $S=x+y$ , $P=xy$ នោះ $SP=12$ ហើយ $x,\ y$ ជាឫសនៃ $t^2-St+P=0$ ¦ $xy(x+y)=12$. Let $S=x+y$ , $P=xy$. Then $SP=12$ and $x,\ y$ are the roots of $t^2-St+P=0$
l $S^2-4P$ ត្រូវជាការេប្រាកដ៖ ¦ $S^2-4P$ must be a perfect square:
tab $S$ | $P$ | $S^2-4P$ ;; $1$ | $12$ | $-47$ ;; $2$ | $6$ | $-20$ ;; $3$ | $4$ | $-7$ ;; $4$ | $3$ | $4=2^2$ ;; $6$ | $2$ | $28$ ;; $12$ | $1$ | $140$ ;; $-1$ | $-12$ | $49=7^2$ ;; $-2$ | $-6$ | $28$ ;; $-3$ | $-4$ | $25=5^2$ ;; $-4$ | $-3$ | $28$ ;; $-6$ | $-2$ | $44$ ;; $-12$ | $-1$ | $148$
l $S=4$ , $P=3$៖ $1$ និង $3$ ¦ $S=4$ , $P=3$: $1$ and $3$
l $S=-1$ , $P=-12$៖ $3$ និង $-4$ ¦ $S=-1$ , $P=-12$: $3$ and $-4$
l $S=-3$ , $P=-4$៖ $1$ និង $-4$ ¦ $S=-3$ , $P=-4$: $1$ and $-4$
l ដូចនេះ $(1,\ 3)$ , $(3,\ 1)$ , $(3,\ -4)$ , $(-4,\ 3)$ , $(1,\ -4)$ , $(-4,\ 1)$ ¦ So $(1,\ 3)$ , $(3,\ 1)$ , $(3,\ -4)$ , $(-4,\ 3)$ , $(1,\ -4)$ , $(-4,\ 1)$
k4 $(2x-y)(2x+y)=20$
l ផលបូកកត្តាទាំងពីរគឺ $4x$ នោះកត្តាទាំងពីរគូដូចគ្នា ឬសេសដូចគ្នា។ ផលគុណ $20$ ជាចំនួនគូ នោះកត្តាទាំងពីរគូ៖ $2$ និង $10$ ឬ $-2$ និង $-10$ ¦ The sum of the two factors is $4x$, so they are both even or both odd. The product $20$ is even, so both are even: $2$ and $10$, or $-2$ and $-10$
l $4x=12$ នោះ $x=3$ , $y=\pm4$ ហើយ $4x=-12$ នោះ $x=-3$ , $y=\pm4$ ¦ $4x=12$ gives $x=3$ , $y=\pm4$, and $4x=-12$ gives $x=-3$ , $y=\pm4$
l ដូចនេះ $(3,\ 4)$ , $(3,\ -4)$ , $(-3,\ 4)$ , $(-3,\ -4)$ ¦ So $(3,\ 4)$ , $(3,\ -4)$ , $(-3,\ 4)$ , $(-3,\ -4)$
k5 $2x-3$ ជាតួចែកសេសនៃ $2$ នោះ $2x-3=1$ ឬ $2x-3=-1$ ¦ $2x-3$ is an odd divisor of $2$, so $2x-3=1$ or $2x-3=-1$
l $2x-3=1$៖ $x=2$ ហើយ $3y+1=-2$ នោះ $y=-1$ ¦ $2x-3=1$: $x=2$ and $3y+1=-2$, so $y=-1$
l $2x-3=-1$៖ $3y+1=2$ នោះ $y=\frac{1}{3}$ មិនមែនជាចំនួនគត់ ¦ $2x-3=-1$: $3y+1=2$, so $y=\frac{1}{3}$ is not an integer
l ដូចនេះ $(2,\ -1)$ ¦ So $(2,\ -1)$
k6 $x-2$ ជាតួចែកនៃ $14$ ¦ $x-2$ is a divisor of $14$
tab $x-2$ | $y+3$ | $(x,\ y)$ ;; $1$ | $14$ | $(3,\ 11)$ ;; $2$ | $7$ | $(4,\ 4)$ ;; $7$ | $2$ | $(9,\ -1)$ ;; $14$ | $1$ | $(16,\ -2)$ ;; $-1$ | $-14$ | $(1,\ -17)$ ;; $-2$ | $-7$ | $(0,\ -10)$ ;; $-7$ | $-2$ | $(-5,\ -5)$ ;; $-14$ | $-1$ | $(-12,\ -4)$
*
p តាង $S$ ជាផលបូក $8$ តួនេះ៖ ¦ Let $S$ be this sum of $8$ terms:
L S=13^{1985}(1+13+\ldots+13^7) ; =13^{1985}[(1+13)+13^2(1+13) ; \quad+13^4(1+13)+13^6(1+13)] ; =13^{1985}\times14(1+13^2+13^4+13^6) ; =13^{1985}\times14(1+13^2)(1+13^4)
l ដោយ $1+13^2=170$ ដូចនេះ $S$ ចែកដាច់នឹង $170$។ ¦ Since $1+13^2=170$, $S$ is divisible by $170$.
*
L n(n^2-1)=(n-1)n(n+1)
l ក្នុងចំណោមបីចំនួនគត់តគ្នា មានមួយចែកដាច់នឹង $3$ ¦ Among three consecutive integers, one is divisible by $3$
l ដូចនេះ $n(n^2-1)$ ចែកដាច់នឹង $3$។ ¦ So $n(n^2-1)$ is divisible by $3$.
*
L n(n^4-1)=n(n^2-1)(n^2+1) ; =n(n^2-1)[(n^2-4)+5] ; =(n-2)(n-1)n(n+1)(n+2) ; \quad+5n(n^2-1)
l តួទី $1$ ជាផលគុណប្រាំចំនួនគត់តគ្នា នោះចែកដាច់នឹង $5$ ហើយតួទី $2$ ជាពហុគុណនៃ $5$ ¦ Term $1$ is a product of five consecutive integers, so it is divisible by $5$; term $2$ is a multiple of $5$
l ដូចនេះ $n(n^4-1)$ ចែកដាច់នឹង $5$។ ¦ So $n(n^4-1)$ is divisible by $5$.
*
L n(n^6-1)=n(n^3-1)(n^3+1)
p សំណល់នៃវិធីចែក $n$ និង $n^3$ នឹង $7$៖ ¦ The remainders of $n$ and $n^3$ divided by $7$:
tab $n$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ ;; $n^3$ | $0$ | $1$ | $1$ | $6$ | $1$ | $6$ | $6$
l សំណល់ $0$៖ $n$ ចែកដាច់នឹង $7$ ¦ Remainder $0$: $n$ is divisible by $7$
l $n^3$ មានសំណល់ $1$៖ $n^3-1$ ចែកដាច់នឹង $7$ ¦ $n^3$ has the remainder $1$: $n^3-1$ is divisible by $7$
l $n^3$ មានសំណល់ $6$៖ $n^3+1$ ចែកដាច់នឹង $7$ ¦ $n^3$ has the remainder $6$: $n^3+1$ is divisible by $7$
l ដូចនេះ $n(n^6-1)$ ចែកដាច់នឹង $7$ គ្រប់ករណី។ ¦ So $n(n^6-1)$ is divisible by $7$ in every case.
*
p ស្រាយតាមកំណើន ចំពោះ $n$ ជាចំនួនគត់ធម្មជាតិ។ តាង $A_n=4^n+6n-1$ ¦ By induction, for natural numbers $n$. Let $A_n=4^n+6n-1$
l $A_0=1+0-1=0$ ចែកដាច់នឹង $9$ ¦ $A_0=1+0-1=0$ is divisible by $9$
p ឧបមាថា $A_n$ ចែកដាច់នឹង $9$ ¦ Suppose that $A_n$ is divisible by $9$
L A_{n+1}=4\times4^n+6(n+1)-1 ; =4(4^n+6n-1)-18n+9 ; =4A_n-9(2n-1)
l នោះ $A_{n+1}$ ចែកដាច់នឹង $9$ ដែរ។ ¦ So $A_{n+1}$ is also divisible by $9$.
l ដូចនេះ $4^n+6n-1$ ចែកដាច់នឹង $9$ ចំពោះគ្រប់ $n$។ ¦ So $4^n+6n-1$ is divisible by $9$ for every $n$.
*
p ស្រាយតាមកំណើន ចំពោះ $n$ ជាចំនួនគត់ធម្មជាតិ ($a\ne0$)។ តាង ¦ By induction, for natural numbers $n$ ($a\ne0$). Let
L A_n=(a+1)^{n+1}-a(n+1)-1
l $A_0=(a+1)-a-1=0$ ចែកដាច់នឹង $a^2$ ¦ $A_0=(a+1)-a-1=0$ is divisible by $a^2$
p ឧបមាថា $A_n$ ចែកដាច់នឹង $a^2$។ ដោយ $(a+1)^{n+1}=A_n+a(n+1)+1$ គេបាន ¦ Suppose that $A_n$ is divisible by $a^2$. Since $(a+1)^{n+1}=A_n+a(n+1)+1$, we get
L A_{n+1}=(a+1)^{n+2}-a(n+2)-1 ; =(a+1)[A_n+a(n+1)+1] ; \quad-a(n+2)-1 ; =(a+1)A_n+a^2(n+1) ; \quad+a(n+1)+a+1-a(n+2)-1 ; =(a+1)A_n+a^2(n+1)
l នោះ $A_{n+1}$ ចែកដាច់នឹង $a^2$ ដែរ។ ¦ So $A_{n+1}$ is also divisible by $a^2$.
l ដូចនេះ $A_n$ ចែកដាច់នឹង $a^2$ ចំពោះគ្រប់ $n$។ ¦ So $A_n$ is divisible by $a^2$ for every $n$.
*
l បើ $a$ ឬ $b$ ចែកដាច់នឹង $3$ នោះ $ab(a^2-b^2)$ ចែកដាច់នឹង $3$ ¦ If $a$ or $b$ is divisible by $3$, then $ab(a^2-b^2)$ is divisible by $3$
p បើ $a$ និង $b$ ចែកមិនដាច់នឹង $3$ គេសរសេរ $a=3k\pm1$ ¦ If neither $a$ nor $b$ is divisible by $3$, write $a=3k\pm1$
L a^2=9k^2\pm6k+1 ; =3(3k^2\pm2k)+1
l $a^2$ មានសំណល់ $1$ ហើយ $b^2$ ក៏មានសំណល់ $1$ ដែរ នោះ $a^2-b^2$ ចែកដាច់នឹង $3$ ¦ $a^2$ leaves the remainder $1$, and so does $b^2$ (remainder $1$), so $a^2-b^2$ is divisible by $3$
l ដូចនេះ $ab(a^2-b^2)$ ចែកដាច់នឹង $3$។ ¦ So $ab(a^2-b^2)$ is divisible by $3$.
*
L 34^{57}-1 ; =(34-1)(34^{56}+34^{55}+\ldots+1) ; =33(34^{56}+34^{55}+\ldots+1) ; =11\times3(34^{56}+34^{55}+\ldots+1)
l ដូចនេះ $34^{57}-1$ ចែកដាច់នឹង $11$។ ¦ So $34^{57}-1$ is divisible by $11$.
*
p $4=3+1$ នោះ $4^n$ មានសំណល់ $1$ ពេលចែកនឹង $3$ ហើយ $(n+1)4^n$ មានសំណល់ដូច $n+1$ ¦ $4=3+1$, so $4^n$ leaves the remainder $1$ when divided by $3$, and $(n+1)4^n$ leaves the same remainder as $n+1$
l បើ $n$ ចែកដាច់នឹង $3$ នោះ $n^{4n+1}$ និង $n$ ចែកដាច់នឹង $3$ ទាំងពីរ ¦ If $n$ is divisible by $3$, then $n^{4n+1}$ and $n$ are both divisible by $3$
l បើ $n$ ចែកមិនដាច់នឹង $3$ នោះ $n^2$ មានសំណល់ $1$ ហើយ $n^{4n+1}=(n^2)^{2n}\times n$ មានសំណល់ដូច $n$ ¦ If $n$ is not divisible by $3$, then $n^2$ leaves the remainder $1$ and $n^{4n+1}=(n^2)^{2n}\times n$ leaves the same remainder as $n$
p ដូចនេះ $n^{4n+1}-(n+1)4^n+1$ មានសំណល់ដូច ¦ So $n^{4n+1}-(n+1)4^n+1$ leaves the same remainder as
L n-(n+1)+1=0
l គឺវាចែកដាច់នឹង $3$។ ¦ That is, it is divisible by $3$.
*
p ស្រាយតាមកំណើន។ តាង $A_n=3^{2n+1}+2^{n+2}$ ¦ By induction. Let $A_n=3^{2n+1}+2^{n+2}$
l $A_0=3+4=7$ ចែកដាច់នឹង $7$ ¦ $A_0=3+4=7$ is divisible by $7$
p ឧបមាថា $A_n$ ចែកដាច់នឹង $7$ ¦ Suppose that $A_n$ is divisible by $7$
L A_{n+1}=3^{2n+3}+2^{n+3} ; =9\times3^{2n+1}+2\times2^{n+2} ; =2(3^{2n+1}+2^{n+2})+7\times3^{2n+1} ; =2A_n+7\times3^{2n+1}
l នោះ $A_{n+1}$ ចែកដាច់នឹង $7$ ដែរ។ ដូចនេះ $3^{2n+1}+2^{n+2}$ ចែកដាច់នឹង $7$ ចំពោះគ្រប់ $n$។ ¦ So $A_{n+1}$ is also divisible by $7$. So $3^{2n+1}+2^{n+2}$ is divisible by $7$ for every $n$.
*
p $5!=1\times2\times3\times4\times5=120$ ចែកដាច់នឹង $k$ នោះ $5!+k$ ចែកដាច់នឹង $k$ ហើយ $1\lt k\lt5!+k$ ¦ $5!=1\times2\times3\times4\times5=120$ is divisible by $k$, so $5!+k$ is divisible by $k$ and $1\lt k\lt5!+k$
L 5!+2=122=2\times61 ; 5!+3=123=3\times41 ; 5!+4=124=4\times31 ; 5!+5=125=5\times25
l ដូចនេះ $5!+k$ មិនមែនជាចំនួនបឋម។ ¦ So $5!+k$ is not a prime number.
*
k1
L f(1)=\frac{2\times1^2+p}{1}=p+2 ; f(p)=\frac{2p^2+p}{p}=2p+1
k2 ចំពោះ $n\ne0$៖ ¦ For $n\ne0$:
L f(n)=\frac{2n^2+p}{n}=2n+\frac{p}{n}
l បើ $f(n)\in\mathbb{N}$ នោះ $\frac{p}{n}=f(n)-2n$ ជាចំនួនគត់ គឺ $n$ ជាតួចែកនៃ $p$ ¦ If $f(n)\in\mathbb{N}$, then $\frac{p}{n}=f(n)-2n$ is an integer, so $n$ is a divisor of $p$
l $p$ បឋម នោះ $n=1$ ឬ $n=p$ ដែលផ្ទុយពីសម្មតិកម្ម ¦ $p$ is prime, so $n=1$ or $n=p$, which contradicts the hypothesis
l ដូចនេះ $f(n)\notin\mathbb{N}$។ ¦ So $f(n)\notin\mathbb{N}$.
*
L 60k=2^2\times3\times5\times k
l ដើម្បីឱ្យ $60k$ ជាការេប្រាកដ គេគ្រាន់តែឱ្យ $15k$ ជាការេប្រាកដ ¦ For $60k$ to be a perfect square, it is enough that $15k$ is a perfect square
l តម្លៃតូចបំផុតគឺ $k=3\times5=15$ ហើយ $60\times15=900=30^2$។ ¦ The smallest value is $k=3\times5=15$, and $60\times15=900=30^2$.
*
L b(a+21)=a(b+15) ; 21b=15a ; 7b=5a
l $7|5a$ ហើយ $GCD(7,\ 5)=1$ នោះតាមទ្រឹស្តីបទហ្គោស $7|a$ គឺ $a=7k$ និង $b=5k$ ¦ $7|5a$ and $GCD(7,\ 5)=1$, so by Gauss’s theorem $7|a$, that is $a=7k$ and $b=5k$
l $\frac{a}{b}$ សម្រួលមិនបាន នោះ $GCD(a,\ b)=k=1$ ¦ $\frac{a}{b}$ is irreducible, so $GCD(a,\ b)=k=1$
l ដូចនេះ $a=7$ និង $b=5$ ($\frac{28}{20}=\frac{7}{5}$)។ ¦ So $a=7$ and $b=5$ ($\frac{28}{20}=\frac{7}{5}$).
*
k1 ចម្លើយពិសេសមួយ៖ $5\times(-3)+16\times1=1$ ¦ One solution: $5\times(-3)+16\times1=1$
L 5x+16y=5\times(-3)+16\times1 ; 5(x+3)=16(1-y)
l $GCD(5,\ 16)=1$ នោះតាមទ្រឹស្តីបទហ្គោស $16|(x+3)$ គឺ $x+3=16t$ និង $1-y=5t$ ¦ $GCD(5,\ 16)=1$, so by Gauss’s theorem $16|(x+3)$, that is $x+3=16t$ and $1-y=5t$
l ដូចនេះ $(x,\ y)=(16t-3,\ 1-5t)$ , $t\in\mathbb{Z}$ ¦ So $(x,\ y)=(16t-3,\ 1-5t)$ , $t\in\mathbb{Z}$
k2 ចែកនឹង $4$៖ $11x-10y=1$ ហើយ $11\times1-10\times1=1$ ¦ Divide by $4$: $11x-10y=1$, and $11\times1-10\times1=1$
L 11(x-1)=10(y-1)
l $GCD(11,\ 10)=1$ នោះ $x-1=10t$ និង $y-1=11t$ ¦ $GCD(11,\ 10)=1$, so $x-1=10t$ and $y-1=11t$
l ដូចនេះ $(x,\ y)=(10t+1,\ 11t+1)$ , $t\in\mathbb{Z}$ ¦ So $(x,\ y)=(10t+1,\ 11t+1)$ , $t\in\mathbb{Z}$
k3 ចែកនឹង $4$៖ $11x-5y=1$ ហើយ $11\times1-5\times2=1$ ¦ Divide by $4$: $11x-5y=1$, and $11\times1-5\times2=1$
L 11(x-1)=5(y-2)
l $GCD(11,\ 5)=1$ នោះ $x-1=5t$ និង $y-2=11t$ ¦ $GCD(11,\ 5)=1$, so $x-1=5t$ and $y-2=11t$
l ដូចនេះ $(x,\ y)=(5t+1,\ 11t+2)$ , $t\in\mathbb{Z}$ ¦ So $(x,\ y)=(5t+1,\ 11t+2)$ , $t\in\mathbb{Z}$
*
p សំណុំតួចែករួម ស្មើសំណុំតួចែកនៃ GCD។ ¦ The set of common divisors is the set of divisors of the GCD.
k1
L 171=3^2\times19 ; 99=3^2\times11 ; GCD(171,\ 99)=9
l តួចែករួម៖ $\{1,\ 3,\ 9\}$ ¦ Common divisors: $\{1,\ 3,\ 9\}$
k2
L 924=2^2\times3\times7\times11 ; 336=2^4\times3\times7 ; GCD(924,\ 336)=2^2\times3\times7=84
l តួចែករួម៖ $\{1,\ 2,\ 3,\ 4,\ 6,\ 7,$ $12,\ 14,\ 21,\ 28,\ 42,\ 84\}$ ¦ Common divisors: $\{1,\ 2,\ 3,\ 4,\ 6,\ 7,$ $12,\ 14,\ 21,\ 28,\ 42,\ 84\}$
k3
L 345=3\times5\times23 ; 285=3\times5\times19 ; GCD(345,\ 285)=15
l តួចែករួម៖ $\{1,\ 3,\ 5,\ 15\}$ ¦ Common divisors: $\{1,\ 3,\ 5,\ 15\}$
k4
L 208=2^4\times13 ; 308=2^2\times7\times11 ; GCD(208,\ 308)=4
l តួចែករួម៖ $\{1,\ 2,\ 4\}$ ¦ Common divisors: $\{1,\ 2,\ 4\}$
*
p តាង $a=18a'$ , $b=18b'$ ដែល $GCD(a',\ b')=1$ ¦ Let $a=18a'$ , $b=18b'$ with $GCD(a',\ b')=1$
L a'+b'=\frac{360}{18}=20
tab $a'$ | $1$ | $3$ | $7$ | $9$ ;; $b'$ | $19$ | $17$ | $13$ | $11$ ;; $a$ | $18$ | $54$ | $126$ | $162$ ;; $b$ | $342$ | $306$ | $234$ | $198$
l ដូចនេះ $(18,\ 342)$ , $(54,\ 306)$ , $(126,\ 234)$ , $(162,\ 198)$ និងគូដែលប្តូរលំដាប់ $a$ និង $b$។ ¦ So $(18,\ 342)$ , $(54,\ 306)$ , $(126,\ 234)$ , $(162,\ 198)$ and the pairs with $a$ and $b$ exchanged.
*
p តាង $a=40a'$ , $b=40b'$ ដែល $GCD(a',\ b')=1$ ¦ Let $a=40a'$ , $b=40b'$ with $GCD(a',\ b')=1$
L a'+b'=\frac{960}{40}=24
tab $a'$ | $1$ | $5$ | $7$ | $11$ ;; $b'$ | $23$ | $19$ | $17$ | $13$ ;; $a$ | $40$ | $200$ | $280$ | $440$ ;; $b$ | $920$ | $760$ | $680$ | $520$
l ដូចនេះ $(40,\ 920)$ , $(200,\ 760)$ , $(280,\ 680)$ , $(440,\ 520)$ និងគូដែលប្តូរលំដាប់ $a$ និង $b$។ ¦ So $(40,\ 920)$ , $(200,\ 760)$ , $(280,\ 680)$ , $(440,\ 520)$ and the pairs with $a$ and $b$ exchanged.
*
p $\delta=GCD(a,\ b)$ ចែកដាច់ $15$ និង $56$ ហើយ $GCD(15,\ 56)=1$ នោះ $\delta=1$ ¦ $\delta=GCD(a,\ b)$ divides $15$ and $56$, and $GCD(15,\ 56)=1$, so $\delta=1$
L ab=\delta\times56=56 ; a+b=15
l $a$ និង $b$ ជាឫសនៃ $t^2-15t+56=0$ គឺ $(t-7)(t-8)=0$ ¦ $a$ and $b$ are the roots of $t^2-15t+56=0$, that is $(t-7)(t-8)=0$
l ដូចនេះ $(7,\ 8)$ និង $(8,\ 7)$។ ¦ So $(7,\ 8)$ and $(8,\ 7)$.
*
p តាង $a=6a'$ , $b=6b'$ ដែល $GCD(a',\ b')=1$។ តាម $ab=GCD(a,\ b)\times LCM(a,\ b)$៖ ¦ Let $a=6a'$ , $b=6b'$ with $GCD(a',\ b')=1$. By $ab=GCD(a,\ b)\times LCM(a,\ b)$:
L 36a'b'=6\times36 ; a'b'=6
l $(a',\ b')$ គឺ $(1,\ 6)$ , $(2,\ 3)$ , $(3,\ 2)$ , $(6,\ 1)$ ¦ $(a',\ b')$ is $(1,\ 6)$ , $(2,\ 3)$ , $(3,\ 2)$ , $(6,\ 1)$
l ដូចនេះ $(6,\ 36)$ , $(12,\ 18)$ , $(18,\ 12)$ , $(36,\ 6)$។ ¦ So $(6,\ 36)$ , $(12,\ 18)$ , $(18,\ 12)$ , $(36,\ 6)$.
*
p តាង $a=21a'$ , $b=21b'$ ដែល $GCD(a',\ b')=1$ ¦ Let $a=21a'$ , $b=21b'$ with $GCD(a',\ b')=1$
L 21^2a'b'=21\times126 ; a'b'=6
l $(a',\ b')$ គឺ $(1,\ 6)$ , $(2,\ 3)$ , $(3,\ 2)$ , $(6,\ 1)$ ¦ $(a',\ b')$ is $(1,\ 6)$ , $(2,\ 3)$ , $(3,\ 2)$ , $(6,\ 1)$
l ដូចនេះ $(21,\ 126)$ , $(42,\ 63)$ , $(63,\ 42)$ , $(126,\ 21)$។ ¦ So $(21,\ 126)$ , $(42,\ 63)$ , $(63,\ 42)$ , $(126,\ 21)$.
`({e125:E(125,95),e165:E(165,14),e210:E(210,115),e2468:E(2468,442),e2600:E(2600,1925),e819:E(819,168),e3920:E(3920,2025),e1540:E(2600,1540)}));
}

;
/* ---------- Grade 12, chapter 9 lesson 1, book 12a pages 236-249 ---------- */
{
const D=DW,PI=Math.PI,R=Math.round,q=v=>R(v*10)/10,
// curve f(t)=[x,y] from a to b on the scales X, Y ; arrow head on it at t (direction of growing t)
cv=(f,a,b,X,Y,n=120)=>'M'+Array.from({length:n+1},(_,i)=>{const[x,y]=f(a+(b-a)*i/n);return q(X(x))+' '+q(Y(y))}).join('L'),
ah=(g,f,t,X,Y,z=9)=>{const[a,b]=f(t-.002),[c,d]=f(t+.002),u=Math.atan2(Y(d)-Y(b),X(c)-X(a)),x=X(c),y=Y(d);for(const w of[2.6,-2.6])g.l(x,y,x+z*Math.cos(u+w),y+z*Math.sin(u+w),1.8);return g},
// fraction a over b with its bar at height y
fr=(g,x,y,a,b,z=13)=>{const w=Math.max(String(a).length,String(b).length)*z*.31+1;g.t(x,y-4,a,z).l(x-w,y,x+w,y,1.1).t(x,y+z,b,z);return g},
// axes with numbers
ax=(g,X,Y,x0,x1,y0,y1,xt,yt,o='O')=>{g.a(X(x0),Y(0),X(x1),Y(0),1.5).a(X(0),Y(y0),X(0),Y(y1),1.5).t(X(x1)-3,Y(0)+17,'x',14).t(X(0)-12,Y(y1)+9,'y',14);if(o)g.t(X(0)-10,Y(0)+15,o,13);for(const v of xt)g.l(X(v),Y(0)-3,X(v),Y(0)+3,1.2).t(X(v),Y(0)+16,String(v).replace('-','−'),12);for(const v of yt)g.l(X(0)-3,Y(v),X(0)+3,Y(v),1.2).t(X(0)-7,Y(v)+4,String(v).replace('-','−'),12,'end');return g},
pol=r=>t=>[r(t)*Math.cos(t),r(t)*Math.sin(t)],
f1=D('Path of the object: from (0, 0) at t = 0 up and down again to x = 72; the point at t = 1',330,150,g=>{const X=x=>42+x*3.4,Y=y=>112-y*3.4,f=t=>[24*Math.SQRT2*t,-16*t*t+24*Math.SQRT2*t];ax(g,X,Y,-3,81,-3,29,[9,18,27,36,45,54,63,72],[9,18],'');g.p(cv(f,0,1.5*Math.SQRT2,X,Y),2.2);ah(g,f,1.5,X,Y);const p=f(1);g.dot(X(0),Y(0)).dot(X(p[0]),Y(p[1])).t(X(p[0])+10,Y(p[1])-9,'(24√2, 24√2−16)',12).t(X(p[0]),Y(p[1])+18,'t = 1',13).t(20,130,'(0, 0)',12).t(26,146,'t = 0',13)}),
f2=D('Curve x = t² − 4, y = t/2 from t = −2 to t = 3 with the points of the table',330,160,g=>{const X=x=>134+x*26,Y=y=>84-y*26,f=t=>[t*t-4,t/2];ax(g,X,Y,-4.9,7.1,-2.6,2.9,[2,4,6],[2,-2],'');g.t(X(-4)-8,Y(0)+16,'−4',12).p(cv(f,-2,3,X,Y),2.2);ah(g,f,-1.45,X,Y);ah(g,f,1.55,X,Y);ah(g,f,2.55,X,Y);for(let t=-2;t<4;t++)g.dot(X(t*t-4),Y(t/2));g.t(X(-4)-2,Y(0)-10,'t = 0',12).t(X(-3)+6,Y(.5)-10,'t = 1',12).t(X(0)+8,Y(1)-9,'t = 2',12,'start').t(X(5),Y(1.5)-9,'t = 3',12).t(X(-3)+8,Y(-.5)+19,'t = −1',12).t(X(0)+8,Y(-1)+12,'t = −2',12,'start').t(X(1.9),Y(-2)+8,'−2 ≤ t ≤ 3',12,'start')}),
fl=D('From parametric equations to a Cartesian equation: solve one equation for t, put it into the other equation',330,262,g=>{const T=[[['សមីការប៉ារ៉ាម៉ែត្រ','Parametric equations']],[['ដោះស្រាយរក t','Solve one equation'],['ក្នុងសមីការមួយ','for t']],[['ជំនួសទៅក្នុង','Put it into the'],['សមីការទីពីរ','second equation']],[['សមីការដេកាត','Cartesian equation']]];T.forEach((r,i)=>{const y=6+i*66;g.r(8,y,172,46,0,1.6,3);if(r.length==1)g.t(94,y+28,r[0],14);else g.t(94,y+20,r[0],14).t(94,y+38,r[1],14);if(i<3)g.a(94,y+46,94,y+65,1.8)});g.t(196,25,'x = t² − 4',14,'start').t(196,46,'y =',14,'start');fr(g,229,41,'t','2',13);g.t(196,100,'t = 2y',14,'start').t(196,166,'x = (2y)² − 4',14,'start').t(196,232,'x = 4y² − 4',14,'start')}),
par=(en,m)=>D(en,280,230,g=>{const X=x=>104+x*42,Y=y=>74-y*42,f=x=>[x,1-x*x];ax(g,X,Y,-2.3,3.1,-3.6,1.7,[-2,-1,1,2],[1,-1,-2,-3],'');const h=t=>f(1/Math.sqrt(t+1));g.p(cv(f,0.02,2.12,X,Y),2.2).c(X(0),Y(1),3.4,-1,1.6);if(m){g.dot(X(.5),Y(.75)).dot(X(1),Y(0)).dot(X(2),Y(-3)).t(X(.5)+9,Y(.75)-2,'t = 3',13,'start').t(X(1)+5,Y(0)-9,'t = 0',13,'start').t(X(2)+9,Y(-3)+4,'t = −0.75',13,'start');ah(g,h,-.36,X,Y);ah(g,h,-.68,X,Y)}}),
f4=par('Curve x = 1/√(t+1), y = t/(t+1) with the points t = −0.75, t = 0 and t = 3',1),f5=par('Graph of y = 1 − x² for x > 0',0),
f6=D('Ellipse x = 3 cos θ, y = 4 sin θ, drawn anticlockwise from θ = 0',300,276,g=>{const X=x=>146+x*25,Y=y=>144-y*25,f=t=>[3*Math.cos(t),4*Math.sin(t)];ax(g,X,Y,-5.2,5.4,-5,5.6,[-2,-1,1,2],[3,2,1,-1,-2,-3],'');g.c(X(0),Y(0),0,0,0).raw(`<ellipse cx="${X(0)}" cy="${Y(0)}" rx="75" ry="100" fill="none" stroke="var(--ink)" stroke-width="2.2"/>`);for(const t of[PI/4,PI*1.2])ah(g,f,t,X,Y);for(const[x,y]of[[3,0],[-3,0],[0,4],[0,-4]])g.dot(X(x),Y(y));g.t(X(3)+9,Y(0)+16,'3',12).t(X(-3)-12,Y(0)+16,'−3',12).t(X(0)-7,Y(4)-6,'4',12,'end').t(X(0)-7,Y(-4)+15,'−4',12,'end').t(X(3)+8,Y(0)-8,'θ = 0',13,'start').t(X(-3)-8,Y(0)-8,'θ = π',13,'end').t(X(0)+10,Y(4)-8,'θ =',13,'start').t(X(0)+10,Y(-4)+22,'θ =',13,'start');fr(g,X(0)+44,Y(4)-12,'π','2',12);fr(g,X(0)+46,Y(-4)+18,'3π','2',12)}),
f7=D('Graph of y = 1 − x² drawn from right to left as m grows from −4 to 4',300,246,g=>{const X=x=>146+x*42,Y=y=>80-y*42,f=m=>[-m/2,1-m*m/4];ax(g,X,Y,-2.6,2.9,-3.7,1.8,[-2,2],[-1,-2,-3]);g.p(cv(f,-4.3,4.3,X,Y),2.2);ah(g,f,-3,X,Y);ah(g,f,3,X,Y);for(const m of[-4,-2,0,2,4]){const[x,y]=f(m);g.dot(X(x),Y(y))}g.t(X(0)-10,Y(1)-6,'1',12).t(X(0)+16,Y(1)-6,'m = 0',13,'start').t(X(1)+8,Y(0)-10,'m = −2',13,'start').t(X(-1)-8,Y(0)-10,'m = 2',13,'end').t(X(2)+9,Y(-3)+4,'m = −4',13,'start').t(X(-2)-9,Y(-3)+4,'m = 4',13,'end')}),
f8=D('Cycloid: two arches with the tops (πa, 2a) and (3πa, 2a); the rolling circle with centre C, the point P and the letters A, B, D',420,146,g=>{const a=28,X=x=>34+x*a,Y=y=>112-y*a,f=t=>[t-Math.sin(t),1-Math.cos(t)],t=2.2,[px,py]=f(t);g.a(20,Y(0),412,Y(0),1.5).a(X(0),124,X(0),12,1.5).t(408,Y(0)-7,'x',14).t(X(0)-11,18,'y',14).t(X(0)-9,Y(0)+15,'0',13);g.p(cv(f,0,4*PI,X,Y,240),2.2).p(cv(f,4*PI,4*PI+1.75,X,Y,30),2.2);ah(g,f,4*PI+1.75,X,Y);g.c(X(t),Y(1),a,0,1.4).l(X(0),Y(2),X(PI),Y(2),1.2,1).l(X(0),Y(1),X(t),Y(1),1.2,1).l(X(px),Y(py),X(px),Y(0),1.2,1).l(X(t),Y(1),X(t),Y(0),1.2);const ux=px-t,uy=py-1;g.a(X(t),Y(1),X(t+ux*1.6),Y(1+uy*1.6),1.8);for(const[x,y]of[[0,0],[px,py],[px,1],[t,1],[px,0],[t,0],[PI,2],[2*PI,0],[3*PI,2],[4*PI,0]])g.c(X(x),Y(y),2.4,1,0);g.p(`M${q(X(t))} ${q(Y(1)+10)}A10 10 0 0 1 ${q(X(t)+10*ux)} ${q(Y(1)-10*uy)}`,1.2).t(X(t)-9,Y(1)+21,'θ',12);g.p(`M${q(X(t)+15)} ${q(Y(1)-14)}A21 21 0 0 1 ${q(X(t)+15)} ${q(Y(1)+14)}`,1.2).l(X(t)+15,Y(1)+14,X(t)+17,Y(1)+7,1.2).l(X(t)+15,Y(1)+14,X(t)+22,Y(1)+11,1.2);g.l(X(0)-3,Y(2),X(0)+3,Y(2),1.2).l(X(0)-3,Y(1),X(0)+3,Y(1),1.2).t(X(0)-6,Y(2)+4,'2a',12,'end').t(X(0)-6,Y(1)+4,'a',12,'end').t(X(px)-8,Y(1)+13,'A',12).t(X(t)+7,Y(1)-3,'C',12,'start').t(X(px),Y(0)+15,'B',12).t(X(t),Y(0)+15,'D',12).t(X(t+ux*1.6)+8,Y(2)-9,'P = (x, y)',12).l(X(PI),Y(0)-3,X(PI),Y(0)+3,1.2).l(X(3*PI),Y(0)-3,X(3*PI),Y(0)+3,1.2).t(X(PI)+3,Y(0)+15,'πa',12).t(X(3*PI),Y(0)+15,'3πa',12).t(X(2*PI),Y(0)+17,'(2πa, 0)',12).t(X(4*PI)-4,Y(0)+17,'(4πa, 0)',12).t(X(PI)+22,Y(2)-9,'(πa, 2a)',12).t(X(3*PI),Y(2)-9,'(3πa, 2a)',12)}),
pt=(en,w)=>D(en,300,150,g=>{g.a(34,120,288,120,1.8).l(34,120,196,22,2.2).dot(196,22).p('M80 120A46 46 0 0 0 73.4 96.2',1.6).l(73.4,96.2,74.5,104,1.5).l(73.4,96.2,80.5,100,1.5).t(206,24,'P(r, θ)',14,'start').t(108,64,'r',14).t(92,110,'θ',14).t(22,130,'O',14).t(236,140,['អ័ក្សប៉ូលែ','polar axis'],13);if(w)g.t(154,100,['មុំមានទិសដៅ','directed angle'],13);else g.t(22,108,['ប៉ូល','pole'],13)}),
f9=pt('Point P(r, θ): r is the distance OP, θ the directed angle from the polar axis',1),f16=pt('Point P(r, θ), the pole O and the polar axis',0),
pc=(en,l,th,lab,pa,nm)=>D(en,272,236,g=>{const x=108,y=112,s=25;for(const r of[1,2,3])g.c(x,y,r*s,0,1.4);g.a(x-88,y,x+102,y,1.4).l(x,y-86,x,y+86,1.4);g.t(x-97,y+5,'π',14).t(x+112,y+5,'0',14);fr(g,x-14,18,'π','2',12);fr(g,x-14,210,'3π','2',12);(nm?[1,2,3]:[2,3]).forEach(r=>g.t(x+r*s+7,y+14,r,12));const u=Math.cos(th),v=Math.sin(th),r=pa[0];g.a(x,y,x+u*100,y-v*100,2.2).dot(x+u*r*s,y-v*r*s);const Lx=x+u*100+8,Ly=y-v*100;g.t(Lx,Ly+(nm?0:16),'θ =',13,'start');fr(g,Lx+(lab[2]?46:nm?36:40),Ly+(nm?-4:12),lab[0],lab[1],12);if(lab[2])g.t(Lx+31,Ly+16,'−',13);const a=nm?x+64:x+u*r*s+2,b=nm?y-46:y+82;g.l(x+u*r*s,y-v*r*s,nm?a-2:x+u*r*s,nm?b+2:b-18,1.1);if(nm){g.t(a,b+4,'(2,',13,'start');fr(g,a+26,b,'π','3',12);g.t(a+33,b+4,')',13,'start')}else{g.t(a-16,b+4,lab[2]?'(3, −':'(3,',13,'start');fr(g,a+(lab[2]?26:21),b,lab[2]?'π':'11π','6',12);g.t(a+(lab[2]?33:34),b+4,')',13,'start')}g.t(24,224,l,14)}),
f10=pc('(a) The point (2, π/3) on the ray θ = π/3','(a)',PI/3,['π','3'],[2],1),f11=pc('(b) The point (3, −π/6) on the ray θ = −π/6','(b)',-PI/6,['π','6',1],[3],0),f12=pc('(c) The point (3, 11π/6) on the ray θ = 11π/6','(c)',-PI/6,['11π','6'],[3],0),
f13=D('A point with the polar coordinates (r, θ) and the Cartesian coordinates (x, y)',290,206,g=>{g.a(24,158,270,158,1.8).a(44,176,44,14,1.8).l(44,158,170,50,2.4).dot(170,50).l(170,50,170,158,1.5,1).p('M178 50Q185 51 184 59V96Q184 104 190 105Q184 106 184 114V149Q185 157 178 158',1.4).p('M82 158A38 38 0 0 0 72.9 133.3',1.6).l(72.9,133.3,73.5,141,1.4).l(72.9,133.3,80,137,1.4).t(96,146,'θ',14).t(98,96,'r',14).t(200,110,'y',14).t(166,24,'(r, θ)',14,'start').t(166,41,'(x, y)',14,'start').t(268,176,'x',14).t(32,22,'y',14).t(32,174,'O',14).t(20,150,['ប៉ូល','pole'],13).t(96,192,['គល់តម្រុយ','origin'],13).t(214,192,['អ័ក្សប៉ូលែ','polar axis'],13)}),
f14=D('The points (−2, 0) and (3/2, √3/2) in the Cartesian plane',330,206,g=>{const X=x=>150+x*46,Y=y=>104-y*38;ax(g,X,Y,-2.9,3.6,-2.5,2.6,[-2,-1,1,2],[2,1,-1,-2]);const h=Math.sqrt(3)/2;g.dot(X(-2),Y(0)).dot(X(1.5),Y(h)).l(X(0),Y(h),X(1.5),Y(h),1.4,1).l(X(1.5),Y(h),X(1.5),Y(0),1.4,1).dot(X(1.5),Y(0));fr(g,X(1.5),Y(0)+16,'3','2',12);g.t(X(-2)-8,Y(0)-14,'(r, θ) = (2, π)',12).t(X(-2)-6,Y(0)+34,'(x, y) = (−2, 0)',12).t(X(1.5)-2,Y(h)-44,'(r, θ) = (√3,',12,'start').t(X(1.5)-2,Y(h)-12,'(x, y) = (',12,'start');fr(g,X(1.5)+85,Y(h)-48,'π','6',12);g.t(X(1.5)+91,Y(h)-44,')',12,'start');fr(g,X(1.5)+62,Y(h)-16,'3','2',12);g.t(X(1.5)+68,Y(h)-12,',',12,'start');fr(g,X(1.5)+82,Y(h)-16,'√3','2',12);g.t(X(1.5)+92,Y(h)-12,')',12,'start')}),
f15=D('Cardioid r = 2 + 2 cos θ on polar graph paper',344,330,g=>{const x=168,y=164,s=24,X=a=>x+a*s,Y=b=>y-b*s;for(let r=1;r<6;r++)g.c(x,y,r*s,0,1.1);g.a(x-128,y,x+158,y,1.4);for(const[d,a,b]of[[30,'π','6'],[45,'π','4'],[60,'π','3'],[90,'π','2'],[120,'2π','3'],[135,'3π','4'],[150,'5π','6'],[210,'7π','6'],[225,'5π','4'],[240,'4π','3'],[270,'3π','2'],[300,'5π','3'],[315,'7π','4'],[330,'11π','6']]){const u=Math.cos(d*PI/180),v=Math.sin(d*PI/180);g.l(x,y,x+u*127,y-v*127,1);fr(g,x+u*143,y-v*143-2,a,b,11)}g.t(x-138,y+4,'π',12).t(x+136,y-6,'0',12).p(cv(pol(t=>2+2*Math.cos(t)),0,2*PI,X,Y,180),3)}),
f17=D('Graph of r = a sin 2θ: four loops, one in each quadrant, with the points (a, π/4), (−a, 3π/4), (a, 5π/4), (−a, 7π/4)',330,270,g=>{const s=98,X=a=>160+a*s,Y=b=>128-b*s,f=pol(t=>Math.sin(2*t));g.a(34,128,300,128,1.5).l(160,16,160,240,1.5).t(150,143,'0',13).p(cv(f,0,2*PI,X,Y,240),2.4);for(let k=0;k<4;k++){ah(g,f,k*PI/2+.24,X,Y);ah(g,f,k*PI/2+1.33,X,Y);const p=f(k*PI/2+PI/4);g.dot(X(p[0]),Y(p[1]))}const L=(x,y,a,n,d)=>{g.t(x,y+4,'('+a+',',13,'start');const w=a.length>1?28:21;fr(g,x+w+8,y,n,d,12);g.t(x+w+19,y+4,')',13,'start')};L(238,48,'a','π','4');L(236,214,'−a','3π','4');L(28,214,'a','5π','4');L(22,46,'−a','7π','4');g.l(214,212,202,238,1.2).r(150,238,104,26,-1,1.4).t(202,256,'r = a sin2θ',14)}),
f18=D('Graph of r = 2 + 4 cos θ: a large loop and a small loop inside it',300,248,g=>{const s=30,X=a=>70+a*s,Y=b=>106-b*s;g.l(20,106,290,106,1.4).l(70,8,70,224,1.4).t(56,102,'O',13);for(let i=1;i<7;i++)g.l(X(i),103,X(i),109,1.2);for(const i of[-3,-2,-1,1,2,3])g.l(67,Y(i),73,Y(i),1.2);g.p(cv(pol(t=>2+4*Math.cos(t)),0,2*PI,X,Y,240),2.2).l(132,218,118,190,1.2).r(84,218,112,24,-1,1.4).t(140,235,'r = 2 + 4cosθ',14)}),
f19=D('P(r, θ): r is the distance OP, θ the directed angle from the polar axis to the segment OP',330,120,g=>g.r(4,4,322,112,0,1.4).t(165,28,'P (r , θ)',15).a(160,36,92,66,1.7).a(180,36,232,62,1.7).t(80,86,['ចម្ងាយ OP','distance OP'],14).t(232,82,['មុំមានទិសដៅពីអ័ក្ស','directed angle from the'],14).t(232,102,['ប៉ូលែទៅអង្កត់ OP','polar axis to segment OP'],14));

const tb1=['tab',[['$\\theta$','$r$',['$r$ (តម្លៃប្រហែល)','$r$ (approximate value)']],['$0$','$4$','$4$'],['$\\frac{\\pi}{6}$','$2+\\sqrt3$','$3.7$'],['$\\frac{\\pi}{4}$','$2+\\sqrt2$','$3.4$'],['$\\frac{\\pi}{3}$','$3$','$3$'],['$\\frac{\\pi}{2}$','$2$','$2$'],['$\\frac{2\\pi}{3}$','$1$','$1$'],['$\\frac{3\\pi}{4}$','$2-\\sqrt2$','$0.6$'],['$\\frac{5\\pi}{6}$','$2-\\sqrt3$','$0.3$'],['$\\pi$','$0$','$0$']],{head:1}],
tb2=['tab',[['$\\theta$','$r$',['$r$ (តម្លៃប្រហែល)','$r$ (approximate value)']],['$0$','$6$','$6$'],['$\\frac{\\pi}{6}$','$2+2\\sqrt3$','$5.5$'],['$\\frac{\\pi}{4}$','$2+2\\sqrt2$','$4.8$'],['$\\frac{\\pi}{3}$','$4$','$4$'],['$\\frac{\\pi}{2}$','$2$','$2$'],['$\\frac{2\\pi}{3}$','$0$','$0$'],['$\\frac{3\\pi}{4}$','$2-2\\sqrt2$','$-0.8$'],['$\\frac{5\\pi}{6}$','$2-2\\sqrt3$','$-1.5$'],['$\\pi$','$-2$','$-2$']],{head:1}];

chapter('g12-polar','9.1',_`សមីការប៉ារ៉ាម៉ែត្រនិងកូអរដោនេប៉ូលែ ¦ Parametric equations and polar coordinates`,['g12-parametric','g12-polar-curves'],MD`
goal កំណត់និយមន័យខ្សែកោងរាបនិងសមីការប៉ារ៉ាម៉ែត្រ ¦ Define plane curves and parametric equations || បំប្លែងសមីការប៉ូលែទៅជាសមីការដេកាតនិងច្រាសមកវិញ ¦ Change polar equations into Cartesian equations and back || សង់ក្រាបនៃសមីការប៉ូលែ។ ¦ Draw the graphs of polar equations.
h1 1 ខ្សែកោងរាបនិងសមីការប៉ារ៉ាម៉ែត្រ ¦ Plane curves and parametric equations
p គេបានតាងក្រាបដោយសមីការមួយដែលទាក់ទងនឹងអថេរពីរ។ ក្នុងផ្នែកនេះ គេនឹងសិក្សាពីករណីដែលគេប្រើអថេរទីបីតាងខ្សែកោងនៅក្នុងប្លង់។ ¦ So far a graph was given by one equation with two variables. In this part we study the case where a third variable is used to describe a curve in the plane.
p ពិនិត្យមើលគន្លងនៃចលនារបស់វត្ថុមួយផ្លាស់ទីនៅក្នុងលំហអាកាសត្រង់មុំ $45^\circ$។ វត្ថុនោះមានល្បឿនដើម $48\ \text{cm/s}$ ហើយមានគន្លងជាប៉ារ៉ាបូលដែលកំណត់ដោយសមីការ ¦ Look at the path of an object that moves through the air at an angle of $45^\circ$. The object has an initial speed of $48\ \text{cm/s}$ and its path is a parabola given by the equation
l $y=-\frac{x^2}{72}+x$ (សមីការដេកាត) ¦ $y=-\frac{x^2}{72}+x$ (Cartesian equation)
@f1
l សមីការដេកាត៖ $y=-\frac{x^2}{72}+x$ ¦ Cartesian equation: $y=-\frac{x^2}{72}+x$
l សមីការប៉ារ៉ាម៉ែត្រ៖ $x=24\sqrt2\,t$ , $y=-16t^2+24\sqrt2\,t$ ¦ Parametric equations: $x=24\sqrt2\,t$ , $y=-16t^2+24\sqrt2\,t$
p ដើម្បីកំណត់រយៈពេលចរនៃវត្ថុ គេអាចប្រើអថេរទីបី $t$ ថ្មីមួយទៀតដែលហៅថាប៉ារ៉ាម៉ែត្រ។ កូអរដោនេនៃចំណុចមួយនៅរយៈពេល $t$ គឺ ¦ To give the time of the movement we can use a new third variable $t$, called the parameter. The coordinates of a point at the time $t$ are
L x=(v_0\cos\theta)t=(48\cos45^\circ)t ; =24\sqrt2\,t ; y=-\frac{x^2}{72}+x ; =-\frac{(24\sqrt2\,t)^2}{72}+24\sqrt2\,t ; =-16t^2+24\sqrt2\,t
p ដោយ $x$ និង $y$ ជាអនុគមន៍នៃ $t$ ¦ Here $x$ and $y$ are functions of $t$:
l $x=24\sqrt2\,t$ និង $y=-16t^2+24\sqrt2\,t$ ហៅថា**សមីការប៉ារ៉ាម៉ែត្រ**។ ¦ $x=24\sqrt2\,t$ and $y=-16t^2+24\sqrt2\,t$ are called **parametric equations**.
p តាមសមីការនេះ គេអាចកំណត់បានថានៅរយៈពេល $t=0$ វត្ថុនេះនៅត្រង់ចំណុច $(0,\ 0)$។ ដូចគ្នាដែរនៅរយៈពេល $t=1$ វត្ថុនេះនៅត្រង់ចំណុច $(24\sqrt2,\ 24\sqrt2-16)$ , …។ ¦ From these equations we find that at the time $t=0$ the object is at the point $(0,\ 0)$. In the same way, at the time $t=1$ the object is at the point $(24\sqrt2,\ 24\sqrt2-16)$ , ….
p ចំពោះចលនាពិសេសនេះ $x$ និង $y$ ជាអនុគមន៍ជាប់នៃ $t$ ហើយគន្លងដែលបានហៅថាខ្សែកោងរាប។ ¦ For this particular movement $x$ and $y$ are continuous functions of $t$, and the path is called a plane curve.
boxt និយមន័យ ¦ Definition || បើ $f$ និង $g$ ជាអនុគមន៍ជាប់នៃអថេរ $t$ នៅលើចន្លោះ $I$ នោះសមីការ $x=f(t)$ និង $y=g(t)$ ហៅថាសមីការប៉ារ៉ាម៉ែត្រនៃ $t$ និង $t$ ហៅថាប៉ារ៉ាម៉ែត្រ។ កាលណា $t$ ប្រែប្រួលនៅលើចន្លោះ $I$ សំណុំចំណុចនៃចំណុច $(x,\ y)$ ដែលបានហៅថាក្រាបនៃសមីការប៉ារ៉ាម៉ែត្រ។ ¦ If $f$ and $g$ are continuous functions of the variable $t$ on the interval $I$, the equations $x=f(t)$ and $y=g(t)$ are called parametric equations in $t$, and $t$ is called the parameter. When $t$ varies over the interval $I$, the set of the points $(x,\ y)$ obtained is called the graph of the parametric equations. || ខ្សែកោងតាងឱ្យ $x=f(t)$ និង $y=g(t)$ , $t$ នៅលើចន្លោះ $I$ ហៅថា**ខ្សែកោងរាប**។ ¦ The curve given by $x=f(t)$ and $y=g(t)$ , $t$ in the interval $I$, is called a **plane curve**.
ex 1 គូសខ្សែកោងដែលកំណត់ដោយសមីការប៉ារ៉ាម៉ែត្រ $x=t^2-4$ និង $y=\frac{t}{2}$ , $-2\le t\le3$។ ¦ Draw the curve given by the parametric equations $x=t^2-4$ and $y=\frac{t}{2}$ , $-2\le t\le3$.
p ចំពោះតម្លៃខ្លះនៃ $t$ នៅលើចន្លោះ $[-2,\ 3]$ គេបានចំណុច $(x,\ y)$ ដូចក្នុងតារាងខាងក្រោម៖ ¦ For some values of $t$ in the interval $[-2,\ 3]$ we get the points $(x,\ y)$ in the following table:
tab $t$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ ;; $x$ | $0$ | $-3$ | $-4$ | $-3$ | $0$ | $5$ ;; $y$ | $-1$ | $-\frac{1}{2}$ | $0$ | $\frac{1}{2}$ | $1$ | $\frac{3}{2}$
@f2
l $x=t^2-4$ , $y=\frac{t}{2}$
p ដោយដៅចំណុចទាំងនេះតាមលំដាប់កើននៃ $t$ ហើយប្រើភាពជាប់នៃ $f$ និង $g$ គេបានខ្សែកោង $(C)$ បង្ហាញដូចរូប។ ¦ Mark these points in the order of growing $t$ and use the continuity of $f$ and $g$ to get the curve $(C)$ shown in the figure.
p ចំពោះសញ្ញាព្រួញនៅលើខ្សែកោងបញ្ជាក់ពីទិសដៅរបស់វា កាលណា $t$ កើនពី $-2$ ទៅ $3$។ ¦ The arrows on the curve show its direction when $t$ grows from $-2$ to $3$.
lab note ការបំប្លែងសមីការប៉ារ៉ាម៉ែត្រទៅជាសមីការដេកាត ¦ Changing parametric equations into a Cartesian equation
@fl
note សមីការ $x=4y^2-4$ មិនមែនជាអនុគមន៍ទេ។ ¦ The equation $x=4y^2-4$ is not a function.
p បើគេបំបាត់ប៉ារ៉ាម៉ែត្រ នោះគេនឹងបានទំនាក់ទំនងរវាង $x$ និង $y$ ដែលគ្មានប៉ារ៉ាម៉ែត្រដូចខាងក្រោម៖ ¦ If we eliminate the parameter, we get a relation between $x$ and $y$ without the parameter, as follows:
p $x=4y^2-4$ ជាសមីការនៃប៉ារ៉ាបូលដែលមានអ័ក្សឆ្លុះជាអ័ក្សដេកនិងកំពូលនៅត្រង់ចំណុច $(-4,\ 0)$ ហើយមានមែកអវិជ្ជមានត្រូវនឹង $-4\le x\le0$ និងមែកវិជ្ជមានត្រូវនឹង $-4\le x\le5$។ ¦ $x=4y^2-4$ is the equation of a parabola with a horizontal axis of symmetry and the vertex at the point $(-4,\ 0)$. Its negative branch belongs to $-4\le x\le0$ and its positive branch to $-4\le x\le5$.
ex 2 គូសខ្សែកោងតាងសមីការប៉ារ៉ាម៉ែត្រ $x=\frac{1}{\sqrt{t+1}}$ និង $y=\frac{t}{t+1}$ , $-1\lt t$ ដោយបំប្លែងជាសមីការដេកាត។ ¦ Draw the curve of the parametric equations $x=\frac{1}{\sqrt{t+1}}$ and $y=\frac{t}{t+1}$ , $-1\lt t$ by changing them into a Cartesian equation.
l ដោយ $x=\frac{1}{\sqrt{t+1}}$ នោះគេបាន $x^2=\frac{1}{t+1}$ ¦ Since $x=\frac{1}{\sqrt{t+1}}$, we get $x^2=\frac{1}{t+1}$
l នាំឱ្យ $t+1=\frac{1}{x^2}$ ¦ so $t+1=\frac{1}{x^2}$
L t=\frac{1-x^2}{x^2}
p ហើយ ¦ and
L y=\dfrac{t}{t+1}=\dfrac{\dfrac{1-x^2}{x^2}}{\dfrac{1-x^2}{x^2}+1}=1-x^2
@f4
l សមីការប៉ារ៉ាម៉ែត្រ៖ $x=\frac{1}{\sqrt{t+1}}$ , $y=\frac{t}{t+1}$ ¦ Parametric equations: $x=\frac{1}{\sqrt{t+1}}$ , $y=\frac{t}{t+1}$
@f5
l សមីការដេកាត៖ $y=1-x^2$ , $x\gt0$ ¦ Cartesian equation: $y=1-x^2$ , $x\gt0$
p តាមសមីការប៉ារ៉ាម៉ែត្រចំពោះ $x$ គេឃើញថាខ្សែកោងកំណត់ចំពោះ $t\gt-1$ នោះសមីការដេកាត $y=1-x^2$ កំណត់ចំពោះ $x\gt0$។ ¦ The parametric equation for $x$ shows that the curve is defined for $t\gt-1$, so the Cartesian equation $y=1-x^2$ holds for $x\gt0$.
ex 3 គូសខ្សែកោងតាងសមីការប៉ារ៉ាម៉ែត្រ $x=3\cos\theta$ និង $y=4\sin\theta$ , $0\le\theta\le2\pi$ ¦ Draw the curve of the parametric equations $x=3\cos\theta$ and $y=4\sin\theta$ , $0\le\theta\le2\pi$
p ដើម្បីងាយគូសខ្សែកោង គេបំប្លែងជាសមីការដេកាត ¦ To draw the curve easily, change to a Cartesian equation.
l តាមសមីការប៉ារ៉ាម៉ែត្រ គេទាញបាន $\cos\theta=\frac{x}{3}$ និង $\sin\theta=\frac{y}{4}$ ¦ The parametric equations give $\cos\theta=\frac{x}{3}$ and $\sin\theta=\frac{y}{4}$
l តាមរូបមន្ត $\cos^2\theta+\sin^2\theta=1$ គេបាន ¦ With the formula $\cos^2\theta+\sin^2\theta=1$ we get
l $\left(\frac{x}{3}\right)^2+\left(\frac{y}{4}\right)^2=1$ ឬ $\frac{x^2}{9}+\frac{y^2}{16}=1$ ¦ $\left(\frac{x}{3}\right)^2+\left(\frac{y}{4}\right)^2=1$ or $\frac{x^2}{9}+\frac{y^2}{16}=1$
@f6
l សមីការប៉ារ៉ាម៉ែត្រ៖ $x=3\cos\theta$ , $y=4\sin\theta$ ¦ Parametric equations: $x=3\cos\theta$ , $y=4\sin\theta$
l សមីការដេកាត៖ $\frac{x^2}{9}+\frac{y^2}{16}=1$ ¦ Cartesian equation: $\frac{x^2}{9}+\frac{y^2}{16}=1$
p តាមសមីការដេកាត គេឃើញថាខ្សែកោងនេះជាអេលីបមានផ្ចិតត្រង់ $(0,\ 0)$ កំពូលត្រង់ $(0,\ 4)$ និង $(0,\ -4)$ និងកាត់អ័ក្សតូច (អ័ក្សអាប់ស៊ីស) ត្រង់ $(-3,\ 0)$ និង $(3,\ 0)$។ ¦ The Cartesian equation shows that this curve is an ellipse with the centre $(0,\ 0)$ and the vertices $(0,\ 4)$ and $(0,\ -4)$; it cuts the minor axis (the $x$ axis) at $(-3,\ 0)$ and $(3,\ 0)$.
p គេកត់សម្គាល់ឃើញថា អេលីបនេះត្រូវបានគូសផ្ទុយនឹងទិសដៅនៃដំណើរទ្រនិចនាឡិកា កាលណា $\theta$ ប្រែប្រួលពី $0$ ទៅ $2\pi$។ ¦ Note that this ellipse is drawn anticlockwise when $\theta$ varies from $0$ to $2\pi$.
p តាមឧទាហរណ៍ $3$ ខាងលើនេះអាចឱ្យគេសន្និដ្ឋានបានថា ក្រាបនៃសមីការប៉ារ៉ាម៉ែត្រ ¦ From example $3$ above we can conclude that the graph of the parametric equations
l $x=h+a\cos\theta$ និង $y=k+b\sin\theta$ , $0\le\theta\le2\pi$ ¦ $x=h+a\cos\theta$ and $y=k+b\sin\theta$ , $0\le\theta\le2\pi$
p ជាអេលីប (គូសផ្ទុយនឹងទិសដៅនៃដំណើរទ្រនិចនាឡិកា) ឱ្យដោយ $\frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1$។ ¦ is an ellipse (drawn anticlockwise) given by $\frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1$.
// book: x = h + a sin θ and y = k + b cos θ (that one is drawn clockwise)
box ក្រាបនៃសមីការប៉ារ៉ាម៉ែត្រ៖ $x=h+a\cos\theta$ និង $y=k+b\sin\theta$ , $0\le\theta\le2\pi$ ជាអេលីប (គូសផ្ទុយនឹងទិសដៅនៃដំណើរទ្រនិចនាឡិកា) ដែលមានសមីការ $\frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1$។ ¦ The graph of the parametric equations $x=h+a\cos\theta$ and $y=k+b\sin\theta$ , $0\le\theta\le2\pi$ is an ellipse (drawn anticlockwise) with the equation $\frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1$.
p ឧទាហរណ៍ $2$ និង $3$ ខាងលើបានបង្ហាញឱ្យឃើញពីសារៈសំខាន់នៃការបំបាត់ប៉ារ៉ាម៉ែត្រ ដែលជាជំនួយដល់ការគូសខ្សែកោង។ បើសមីការប៉ារ៉ាម៉ែត្រជាសមីការគន្លងនៃចលនារបស់វត្ថុមួយ នោះការមានតែក្រាបវាមិនគ្រប់គ្រាន់សម្រាប់ពណ៌នាចលនារបស់វត្ថុនោះទេ គឺគេនឹងត្រូវការសមីការប៉ារ៉ាម៉ែត្រដែលនឹងអាចប្រាប់គេឱ្យដឹងនូវទីតាំង ទិសដៅនិងល្បឿននៅត្រង់ពេលដែលឱ្យ។ ¦ Examples $2$ and $3$ above show how useful it is to eliminate the parameter when drawing a curve. If the parametric equations describe the path of a moving object, the graph alone is not enough to describe the movement: we need the parametric equations, which tell us the position, the direction and the speed at a given time.
model 1 រកសមីការប៉ារ៉ាម៉ែត្រដើម្បីតាងក្រាបនៃ $y=1-x^2$ ដោយប្រើប៉ារ៉ាម៉ែត្រខាងក្រោម៖ ¦ Find parametric equations for the graph of $y=1-x^2$ with the following parameter:
- $t=x$
- មេគុណប្រាប់ទិស $m=\frac{dy}{dx}$ ត្រង់ចំណុច $(x,\ y)$។ ¦ the slope $m=\frac{dy}{dx}$ at the point $(x,\ y)$.
ans
k1 បើ $x=t$ នោះគេបានសមីការប៉ារ៉ាម៉ែត្រ $x=t$ និង $y=1-x^2=1-t^2$ ; $t\in\mathbb{R}$ ¦ If $x=t$, we get the parametric equations $x=t$ and $y=1-x^2=1-t^2$ ; $t\in\mathbb{R}$
k2 ដើម្បីសរសេរ $x$ និង $y$ ជាអនុគមន៍ប៉ារ៉ាម៉ែត្រ $m$ គេអាចធ្វើដូចខាងក្រោម៖ ¦ To write $x$ and $y$ as functions of the parameter $m$ we can do the following:
// book: x = −m²/2
l $m=\frac{dy}{dx}=-2x$ នោះ $x=-\frac{m}{2}$ ¦ $m=\frac{dy}{dx}=-2x$, so $x=-\frac{m}{2}$
p ជំនួស $x=-\frac{m}{2}$ ក្នុងសមីការដើម ¦ Put $x=-\frac{m}{2}$ into the first equation:
L y=1-x^2=1-\left(-\frac{m}{2}\right)^2 ; =1-\frac{m^2}{4}
p ដូចនេះ សមីការប៉ារ៉ាម៉ែត្រគឺ៖ ¦ So the parametric equations are:
l $x=-\frac{m}{2}$ និង $y=1-\frac{m^2}{4}$ , $m\in\mathbb{R}$។ ¦ $x=-\frac{m}{2}$ and $y=1-\frac{m^2}{4}$ , $m\in\mathbb{R}$.
@f7
l $x=-\frac{m}{2}$ , $y=1-\frac{m^2}{4}$
l ក្រាបនៃ $y=1-x^2$ ¦ Graph of $y=1-x^2$
p តាមរូបមន្ត គេកត់សម្គាល់ឃើញថាខ្សែកោងដែលសង់បានមានទិសដៅពីស្តាំទៅឆ្វេងដូចបានកំណត់តាមទិសដៅតម្លៃកើននៃមេគុណប្រាប់ទិស $m$។ ចំពោះសំណួរ (ក) ខ្សែកោងត្រូវមានទិសដៅផ្ទុយពីនេះ។ ¦ The formulas show that the curve goes from right to left, the direction given by growing values of the slope $m$. In question (a) the curve has the opposite direction.
note បើតាង $-\frac{m}{2}=t$ នោះសមីការ $x=-\frac{m}{2}$ និង $y=1-\frac{m^2}{4}$ ក្លាយទៅជា $x=t$ និង $y=1-t^2$ សំណួរ (ក) ហើយ $-\frac{m}{2}=t$ នាំឱ្យ $m$ និង $t$ មានសញ្ញាផ្ទុយគ្នា។ ដូចនេះខ្សែកោងទាំងពីរមានទិសដៅផ្ទុយគ្នា។ ¦ If we put $-\frac{m}{2}=t$, the equations $x=-\frac{m}{2}$ and $y=1-\frac{m^2}{4}$ become $x=t$ and $y=1-t^2$ of question (a), and $-\frac{m}{2}=t$ shows that $m$ and $t$ have opposite signs. So the two curves have opposite directions.
model 2 កំណត់ខ្សែកោងដែលបានគូសដោយចំណុច $P$ មួយដែលស្ថិតនៅលើរង្វង់មានកាំ $a$ ហើយរមៀលដោយឥតរអិលតាមបន្ទាត់មួយនៅក្នុងប្លង់។ ខ្សែកោងនេះហៅថា **ស៊ីក្លូអ៊ីត** (Cycloid)។ ¦ Find the curve drawn by a point $P$ on a circle with the radius $a$ that rolls without slipping along a line in the plane. This curve is called a **cycloid**.
ans តាងប៉ារ៉ាម៉ែត្រ $\theta$ ជារង្វាស់មុំផ្ចិតដែលជាមុំរង្វិលរបស់ចំណុច $P(x,\ y)$ ផ្តើមចេញពីគល់តម្រុយកូអរដោនេ។ បើ $\theta=0$ នោះ $P$ ស្ថិតនៅត្រង់គល់តម្រុយ។ បើ $\theta=\pi$ នោះ $P$ ស្ថិតនៅត្រង់ចំណុចអតិបរមា $(\pi a,\ 2a)$។ បើ $\theta=2\pi$ នោះ $P$ នៅលើអ័ក្សអាប់ស៊ីសត្រង់ចំណុច $(2\pi a,\ 0)$។ ¦ Let the parameter $\theta$ be the measure of the central angle, the angle of rotation of the point $P(x,\ y)$, which starts at the origin of the coordinates. If $\theta=0$, $P$ is at the origin. If $\theta=\pi$, $P$ is at the highest point $(\pi a,\ 2a)$. If $\theta=2\pi$, $P$ is on the $x$ axis at the point $(2\pi a,\ 0)$.
@f8
l ស៊ីក្លូអ៊ីត៖ $x=a(\theta-\sin\theta)$ , $y=a(1-\cos\theta)$ ¦ Cycloid: $x=a(\theta-\sin\theta)$ , $y=a(1-\cos\theta)$
l តាមរូបគេឃើញថា $\angle APC=180^\circ-\theta$ ¦ In the figure $\angle APC=180^\circ-\theta$
p ដូចនេះ ¦ So
L \sin\theta=\sin(180^\circ-\theta)=\sin\angle APC ; =\frac{AC}{a}=\frac{BD}{a} ; \cos\theta=-\cos(180^\circ-\theta) ; =-\cos\angle APC=-\frac{AP}{a}
l នាំឱ្យ $AP=-a\cos\theta$ និង $BD=a\sin\theta$ ¦ which gives $AP=-a\cos\theta$ and $BD=a\sin\theta$
l ដោយរង្វង់នេះរមៀលតាមអ័ក្សអាប់ស៊ីស គេដឹងថា $OD=\overset{\frown}{PD}=a\theta$ ¦ The circle rolls along the $x$ axis, so $OD=\overset{\frown}{PD}=a\theta$
p ម្យ៉ាងទៀតដោយ $BA=DC=a$ គេបាន៖ ¦ Also $BA=DC=a$, so we get:
L x=OD-BD=a\theta-a\sin\theta ; y=BA+AP=a-a\cos\theta
l ដូចនេះ សមីការប៉ារ៉ាម៉ែត្រគឺ $x=a(\theta-\sin\theta)$ និង $y=a(1-\cos\theta)$។ ¦ So the parametric equations are $x=a(\theta-\sin\theta)$ and $y=a(1-\cos\theta)$.
do - គូសខ្សែកោងដែលបានតាងដោយសមីការប៉ារ៉ាម៉ែត្រ (បញ្ជាក់ទិសដៅនៃខ្សែកោង) និងសរសេរសមីការដេកាតត្រូវគ្នាដោយបំបាត់ប៉ារ៉ាម៉ែត្រ។ ¦ Draw the curve given by the parametric equations (show the direction of the curve) and write the Cartesian equation by eliminating the parameter.
- $\begin{cases}x=3t-1\\y=2t+1\end{cases}\ ,\ (t\in\mathbb{R})$
- $\begin{cases}x=4+2\cos\theta\\y=-1+4\sin\theta\end{cases}\ ,\ (\theta\in\mathbb{R})$
h1 2 កូអរដោនេប៉ូលែ ¦ Polar coordinates
h2 2.1. កូអរដោនេប៉ូលែ ¦ Polar coordinates
p ក្រៅពីកូអរដោនេនៅក្នុងតម្រុយដេកាត ទីតាំងនៃចំណុចនៅក្នុងប្លង់អាចកំណត់តាមមួយបែបទៀតដែលហៅថាកូអរដោនេប៉ូលែ។ ¦ Besides the coordinates in a Cartesian system, the position of a point in the plane can be given in another way, called polar coordinates.
@f9
p ដើម្បីបង្កើតតម្រុយកូអរដោនេប៉ូលែនៅក្នុងប្លង់ ដំបូងគេដៅចំណុចនឹង $O$ មួយហៅថាប៉ូល (ឬគល់តម្រុយ) ហើយតាមចំណុច $O$ គេសង់កន្លះបន្ទាត់ដើមមួយហៅថាអ័ក្សប៉ូលែ (ដូចរូប)។ ¦ To make a polar coordinate system in the plane, first mark a fixed point $O$, called the pole (or origin). From the point $O$ draw a first half-line, called the polar axis (see the figure).
p តាង $OP=r$ និង $\theta$ ជារង្វាស់មុំមានទិសដៅដែលផ្គុំដោយអ័ក្សប៉ូលែនិងអង្កត់ $OP$។ ¦ Let $OP=r$, and let $\theta$ be the measure of the directed angle formed by the polar axis and the segment $OP$.
p គេកំណត់យកទិសដៅវិជ្ជមាន ជាទិសដៅផ្ទុយនឹងដំណើរទ្រនិចនាឡិកា។ ¦ The positive direction is anticlockwise.
p ចំណុច $P$ នៅក្នុងប្លង់កំណត់ដោយ $(r,\ \theta)$ ហៅថាកូអរដោនេប៉ូលែ។ ¦ The point $P$ of the plane is given by $(r,\ \theta)$, called its polar coordinates.
note
list បើ $0\le\theta\le2\pi$ នោះចំណុចនីមួយៗនៃប្លង់កំណត់ដោយគូ $(r,\ \theta)$ តែមួយគត់ (លើកលែងគល់ $O$)។ ¦ If $0\le\theta\le2\pi$, each point of the plane is given by exactly one pair $(r,\ \theta)$ (except the origin $O$). || បើ $\theta$ យកតម្លៃក្នុង $\mathbb{R}$ នោះចំណុចមួយនៃប្លង់កំណត់ដោយគូ $(r,\ \theta)$ ច្រើនដែលតាងដោយ $(r,\ \theta+2n\pi)$ , $n$ ជាចំនួនគត់រ៉ឺឡាទីប ¦ If $\theta$ takes values in $\mathbb{R}$, a point of the plane is given by many pairs $(r,\ \theta)$, written $(r,\ \theta+2n\pi)$ , $n$ an integer
ex - រូបខាងក្រោមនេះ បង្ហាញបីចំណុចនៅក្នុងតម្រុយកូអរដោនេប៉ូលែ។ គេកត់សម្គាល់ឃើញថា នៅក្នុងតម្រុយនេះ វាមានភាពងាយស្រួលក្នុងការដៅចំណុចដែលជាប្រសព្វរវាងរង្វង់មានផ្ចិតរួមជាមួយនិងបន្ទាត់រ៉ាដ្យាល់ (radial line) ដែលកាត់តាមប៉ូល។ ¦ The figures below show three points in a polar coordinate system. Note that in this system it is easy to mark points where circles with the same centre meet radial lines, which pass through the pole.
@f10
@f11
@f12
p ចំពោះកូអរដោនេដេកាត ចំណុចនីមួយៗមានកូអរដោនេ $(x,\ y)$ តែមួយគត់ដែលមានលក្ខណៈខុសគ្នាពីកូអរដោនេប៉ូលែ។ ជាឧទាហរណ៍កូអរដោនេ $(r,\ \theta)$ និង $(r,\ 2\pi+\theta)$ តាងដោយចំណុចតែមួយ (មើលរូប $(b)$ និង $(c)$)។ ¦ In Cartesian coordinates each point has only one pair of coordinates $(x,\ y)$; polar coordinates are different. For example the coordinates $(r,\ \theta)$ and $(r,\ 2\pi+\theta)$ stand for the same point (see figures $(b)$ and $(c)$).
box ចំណុចមួយនៅក្នុងប្លង់មានកូអរដោនេប៉ូលែ $(r,\ \theta)$ ឬ $(r,\ \theta+2n\pi)$ ដែល $n$ ជាចំនួនគត់រ៉ឺឡាទីប។ ¦ A point of the plane has the polar coordinates $(r,\ \theta)$ or $(r,\ \theta+2n\pi)$, where $n$ is an integer.
model - រកកូអរដោនេប៉ូលែផ្សេងទៀតនៃចំណុច $\left(2,\ \frac{\pi}{6}\right)$។ ¦ Find other polar coordinates of the point $\left(2,\ \frac{\pi}{6}\right)$.
ans កូអរដោនេប៉ូលែនៃចំណុច $\left(2,\ \frac{\pi}{6}\right)$ កំណត់ដោយ $\left(2,\ \frac{\pi}{6}+2n\pi\right)$ ដែល $n$ ជាចំនួនគត់រ៉ឺឡាទីប។ ¦ The polar coordinates of the point $\left(2,\ \frac{\pi}{6}\right)$ are given by $\left(2,\ \frac{\pi}{6}+2n\pi\right)$, where $n$ is an integer.
p ដូចនេះ កូអរដោនេនៃចំណុច $\left(2,\ \frac{\pi}{6}\right)$ មានច្រើនរាប់មិនអស់ដូចជា៖ ¦ So the point $\left(2,\ \frac{\pi}{6}\right)$ has infinitely many pairs of coordinates, such as:
l $n=1$ កូអរដោនេប៉ូលែគឺ $\left(2,\ \frac{\pi}{6}+2\pi\right)$ ឬ $\left(2,\ \frac{13}{6}\pi\right)$ ¦ $n=1$: the polar coordinates are $\left(2,\ \frac{\pi}{6}+2\pi\right)$ or $\left(2,\ \frac{13}{6}\pi\right)$
l $n=-1$ កូអរដោនេប៉ូលែគឺ $\left(2,\ \frac{\pi}{6}-2\pi\right)$ ឬ $\left(2,\ -\frac{11}{6}\pi\right)$ ¦ $n=-1$: the polar coordinates are $\left(2,\ \frac{\pi}{6}-2\pi\right)$ or $\left(2,\ -\frac{11}{6}\pi\right)$
l $n=2$ កូអរដោនេប៉ូលែគឺ $\left(2,\ \frac{\pi}{6}+4\pi\right)$ ឬ $\left(2,\ \frac{25}{6}\pi\right)$ ¦ $n=2$: the polar coordinates are $\left(2,\ \frac{\pi}{6}+4\pi\right)$ or $\left(2,\ \frac{25}{6}\pi\right)$
l ……………………………………
do - រកកូអរដោនេប៉ូលែផ្សេងទៀតនៃចំណុច $\left(3,\ \frac{\pi}{2}\right)$។ ¦ Find other polar coordinates of the point $\left(3,\ \frac{\pi}{2}\right)$.
h2 2.2. ទំនាក់ទំនងរវាងកូអរដោនេដេកាតនិងកូអរដោនេប៉ូលែ ¦ Relation between Cartesian and polar coordinates
p យកអ័ក្សប៉ូលែឱ្យត្រួតស៊ីគ្នាជាមួយនឹងអ័ក្សអាប់ស៊ីសវិជ្ជមាននិងប៉ូលឱ្យត្រួតស៊ីគ្នាជាមួយគល់តម្រុយ។ ¦ Let the polar axis lie on the positive $x$ axis and the pole on the origin.
@f13
l គេបាន $\cos\theta=\frac{x}{r}$ និង $\sin\theta=\frac{y}{r}$ ¦ We get $\cos\theta=\frac{x}{r}$ and $\sin\theta=\frac{y}{r}$
l ដូចនេះ $x=r\cos\theta$ និង $y=r\sin\theta$ ¦ So $x=r\cos\theta$ and $y=r\sin\theta$
l ម្យ៉ាងទៀត $\cos^2\theta+\sin^2\theta=1$ ¦ Also $\cos^2\theta+\sin^2\theta=1$
l នាំឱ្យ $x^2+y^2=r^2$ ហើយ $\tan\theta=\frac{y}{x}$។ ¦ so $x^2+y^2=r^2$ and $\tan\theta=\frac{y}{x}$.
box កូអរដោនេប៉ូលែ $(r,\ \theta)$ និងកូអរដោនេដេកាត $(x,\ y)$ នៃចំណុចមួយមានទំនាក់ទំនងគ្នាដូចខាងក្រោម៖ ¦ The polar coordinates $(r,\ \theta)$ and the Cartesian coordinates $(x,\ y)$ of a point are related as follows: || $x=r\cos\theta$ , $y=r\sin\theta$ ¦ $x=r\cos\theta$ , $y=r\sin\theta$ || $r^2=x^2+y^2$ , $\tan\theta=\frac{y}{x}$ បើ $x\ne0$។ ¦ $r^2=x^2+y^2$ , $\tan\theta=\frac{y}{x}$ if $x\ne0$.
note
list ដើម្បីរក $\theta$ ពី $\tan\theta=\frac{y}{x}$ គេត្រូវគិតពីកាដ្រង់ដែលចំណុចស្ថិតនៅហើយកំណត់យក $\theta$ ឱ្យត្រូវនឹងកាដ្រង់នោះ។ ¦ To find $\theta$ from $\tan\theta=\frac{y}{x}$, look at the quadrant the point is in and choose $\theta$ for that quadrant. || ក្នុងតម្រុយកូអរដោនេប៉ូលែ សមីការដែលមានរាង $r=f(\theta)$ គឺជាសមីការនៃខ្សែកោងមួយ។ ¦ In a polar coordinate system an equation of the form $r=f(\theta)$ is the equation of a curve.
model 1 បំប្លែងកូអរដោនេប៉ូលែទៅជាកូអរដោនេដេកាត រួចដៅចំណុចទាំងនោះក្នុងតម្រុយកូអរដោនេដេកាត។ ¦ Change the polar coordinates into Cartesian coordinates, then mark the points in the Cartesian coordinate system.
- ចំណុច $(r,\ \theta)=(2,\ \pi)$ ¦ the point $(r,\ \theta)=(2,\ \pi)$
- $(r,\ \theta)=\left(\sqrt3,\ \frac{\pi}{6}\right)$
ans
k1 $x=r\cos\theta=2\cos\pi=-2$
l និង $y=r\sin\theta=2\sin\pi=0$ ¦ and $y=r\sin\theta=2\sin\pi=0$
l កូអរដោនេដេកាតគឺ $(-2,\ 0)$។ ¦ The Cartesian coordinates are $(-2,\ 0)$.
k2 $x=\sqrt3\cos\frac{\pi}{6}=\frac{3}{2}$ និង $y=\sqrt3\sin\frac{\pi}{6}=\frac{\sqrt3}{2}$ ¦ $x=\sqrt3\cos\frac{\pi}{6}=\frac{3}{2}$ and $y=\sqrt3\sin\frac{\pi}{6}=\frac{\sqrt3}{2}$
l ដូចនេះ កូអរដោនេដេកាតគឺ $(x,\ y)=\left(\frac{3}{2},\ \frac{\sqrt3}{2}\right)$។ ¦ So the Cartesian coordinates are $(x,\ y)=\left(\frac{3}{2},\ \frac{\sqrt3}{2}\right)$.
@f14
model 2 រកសមីការប៉ូលែនៃអ៊ីពែបូល $x^2-y^2=16$។ ¦ Find the polar equation of the hyperbola $x^2-y^2=16$.
ans តាមរូបមន្ត $x=r\cos\theta$ និង $y=r\sin\theta$។ គេបានសមីការប៉ូលែដូចខាងក្រោម៖ ¦ With the formulas $x=r\cos\theta$ and $y=r\sin\theta$ we get the following polar equation:
L (r\cos\theta)^2-(r\sin\theta)^2=16
l $(\cos^2\theta-\sin^2\theta)r^2=16$ ឬ $r^2\cos2\theta=16$ ¦ $(\cos^2\theta-\sin^2\theta)r^2=16$ or $r^2\cos2\theta=16$
l នាំឱ្យ $r^2=\frac{16}{\cos2\theta}$ ($\cos2\theta\gt0$) ¦ so $r^2=\frac{16}{\cos2\theta}$ ($\cos2\theta\gt0$)
l ដូចនេះ $r^2=\frac{16}{\cos2\theta}$ ជាសមីការប៉ូលែនៃអ៊ីពែបូលខាងលើ។ ¦ So $r^2=\frac{16}{\cos2\theta}$ is the polar equation of the hyperbola above.
do - ដៅចំណុច $(-1,\ 1)$ ក្នុងតម្រុយកូអរដោនេដេកាត ហើយរកកូអរដោនេប៉ូលែត្រូវគ្នានៃចំណុចនោះ។ ¦ Mark the point $(-1,\ 1)$ in a Cartesian coordinate system and find the polar coordinates of that point.
h2 2.3. ក្រាបនៃសមីការប៉ូលែ ¦ Graphs of polar equations
ex 1 គូសក្រាបនៃសមីការប៉ូលែ $r=2+2\cos\theta$។ ¦ Draw the graph of the polar equation $r=2+2\cos\theta$.
p ដោយអនុគមន៍កូស៊ីនុសចុះពី $1$ ទៅ $-1$ កាលណា $\theta$ ប្រែប្រួលពី $0$ ទៅ $\pi$ នាំឱ្យ $r$ ចុះពី $4$ ទៅ $0$។ តារាងខាងក្រោមនេះបង្ហាញចម្លើយខ្លះៗនៃសមីការប៉ូលែខាងលើ។ ¦ The cosine function falls from $1$ to $-1$ when $\theta$ varies from $0$ to $\pi$, so $r$ falls from $4$ to $0$. The following table shows some solutions of the polar equation above.
// book: 2π/4 in the place of 2π/3
@tb1
p បើគេដៅចំណុចដែលមានក្នុងតារាងខាងលើនៅលើក្រដាសក្រាបប៉ូលែ ដែលនៅលើក្រដាសនោះមានបន្ទាត់ច្រើនដែលគូសចេញពីប៉ូល $O$ និងកំណត់បានមុំប៉ូលែផ្សេងៗដូចក្នុងតារាងខាងលើនិងមានរង្វង់ច្រើនមានផ្ចិតរួម $O$ នោះគេនឹងបានផ្នែកពាក់កណ្តាលខាងលើនៃក្រាប។ ¦ Mark the points of the table on polar graph paper. This paper has many lines drawn from the pole $O$ that show the polar angles of the table, and many circles with the same centre $O$. We get the upper half of the graph.
l $r=2+2\cos\theta$
@f15
p បើ $\theta$ កើនពី $\pi$ ទៅ $2\pi$ នោះ $\cos\theta$ កើនពី $-1$ ទៅ $1$ ហើយគេទាញបាន $r$ កើនពី $0$ ទៅ $4$។ គេដៅចំណុចចំពោះ $\pi\le\theta\le2\pi$ នៅពាក់កណ្តាលផ្នែកខាងក្រោមនៃក្រាប។ ¦ If $\theta$ grows from $\pi$ to $2\pi$, $\cos\theta$ grows from $-1$ to $1$, so $r$ grows from $0$ to $4$. The points for $\pi\le\theta\le2\pi$ are on the lower half of the graph.
p នៅក្នុងឧទាហរណ៍ $1$ ខាងលើនេះ ក្រាបដែលបានមានរាងដូចបេះដូង ហើយហៅថា កាដ្យូអ៊ីត (Cardioid)។ ¦ In example $1$ above the graph has the shape of a heart and is called a cardioid.
box ចំពោះគ្រប់ចំនួនពិត $a$ ខុសពីសូន្យ សមីការប៉ូលែដែលមានទម្រង់ណាមួយខាងក្រោម៖ $r=a(1+\cos\theta)$ , $r=a(1+\sin\theta)$ , $r=a(1-\cos\theta)$ , $r=a(1-\sin\theta)$ មានក្រាបជាកាដ្យូអ៊ីត Cardioid។ ¦ For every non-zero real number $a$, a polar equation of one of the forms $r=a(1+\cos\theta)$ , $r=a(1+\sin\theta)$ , $r=a(1-\cos\theta)$ , $r=a(1-\sin\theta)$ has a cardioid as its graph. || សមីការប៉ូលែដែលមានទម្រង់ណាមួយខាងក្រោម $r=a+b\cos\theta$ ឬ $r=a+b\sin\theta$ មានក្រាបជាលីម៉ាសុន Limaçon ¦ A polar equation of one of the forms $r=a+b\cos\theta$ or $r=a+b\sin\theta$ has a limaçon as its graph || បើ $|a|=|b|$ នោះគេបានក្រាបជាកាដ្យូអ៊ីត។ ¦ If $|a|=|b|$, the graph is a cardioid.
note លីម៉ាសុនខ្លះមានគំនូចជុំវិញ។ ¦ Some limaçons have a loop.
ex 2 គូសក្រាបនៃសមីការប៉ូលែ $r=a\sin2\theta$ ចំពោះ $a\gt0$។ ¦ Draw the graph of the polar equation $r=a\sin2\theta$ for $a\gt0$.
p បើ $\theta$ កើនពី $0$ ទៅ $\frac{\pi}{4}$ នោះ $2\theta$ ប្រែប្រួលពី $0$ ទៅ $\frac{\pi}{2}$។ ដូចនេះ $\sin2\theta$ កើនពី $0$ ទៅ $1$។ នេះបានសេចក្តីថា $r$ កើនពី $0$ ទៅ $a$ ដែល $\theta$ នៅក្នុងចន្លោះ $\left[0,\ \frac{\pi}{4}\right]$។ ¦ If $\theta$ grows from $0$ to $\frac{\pi}{4}$, $2\theta$ varies from $0$ to $\frac{\pi}{2}$. So $\sin2\theta$ grows from $0$ to $1$. This means that $r$ grows from $0$ to $a$ for $\theta$ in the interval $\left[0,\ \frac{\pi}{4}\right]$.
p បើគេយក $\theta$ កើនពី $\frac{\pi}{4}$ ទៅ $\frac{\pi}{2}$ នោះ $2\theta$ ប្រែប្រួលពី $\frac{\pi}{2}$ ទៅ $\pi$ ហើយ $\sin2\theta$ ចុះពី $1$ ទៅ $0$។ ដូចនេះ $r$ ចុះពី $a$ ទៅ $0$ ដែល $\theta$ នៅចន្លោះ $\left[\frac{\pi}{4},\ \frac{\pi}{2}\right]$។ ¦ If $\theta$ grows from $\frac{\pi}{4}$ to $\frac{\pi}{2}$, $2\theta$ varies from $\frac{\pi}{2}$ to $\pi$ and $\sin2\theta$ falls from $1$ to $0$. So $r$ falls from $a$ to $0$ for $\theta$ in $\left[\frac{\pi}{4},\ \frac{\pi}{2}\right]$.
p ចំណុចត្រូវគ្នានៅលើក្រាបជាគំនូចព័ទ្ធជុំវិញក្នុងកាដ្រង់ទីមួយ។ ¦ The points on the graph form a loop in the first quadrant.
@f17
p គេកត់សម្គាល់ឃើញថាចំណុច $(r,\ \theta)$ គូសគំនូចជុំវិញក្នុងទិសដៅផ្ទុយនឹងដំណើរទ្រនិចនាឡិកា កាលណា $\theta$ កើនពី $0$ ទៅ $\frac{\pi}{2}$។ ¦ Note that the point $(r,\ \theta)$ draws the loop anticlockwise when $\theta$ grows from $0$ to $\frac{\pi}{2}$.
p បើ $\frac{\pi}{2}\le\theta\le\pi$ នោះ $\pi\le2\theta\le2\pi$ និង $r=a\sin2\theta\le0$។ ¦ If $\frac{\pi}{2}\le\theta\le\pi$, then $\pi\le2\theta\le2\pi$ and $r=a\sin2\theta\le0$.
p ដូចនេះ បើ $\frac{\pi}{2}\lt\theta\lt\pi$ នោះ $r\lt0$ ហើយចំណុច $(r,\ \theta)$ គឺនៅក្នុងកាដ្រង់ទីបួន។ ¦ So if $\frac{\pi}{2}\lt\theta\lt\pi$, then $r\lt0$ and the point $(r,\ \theta)$ is in the fourth quadrant.
p បើ $\theta$ កើនពី $\frac{\pi}{2}$ ទៅ $\pi$ នោះគេអាចបង្ហាញបានថាដោយដៅចំណុច $(r,\ \theta)$ គូសគំនូចនៅក្នុងកាដ្រង់ទីបួន។ ¦ If $\theta$ grows from $\frac{\pi}{2}$ to $\pi$, we can show by marking points that $(r,\ \theta)$ draws a loop in the fourth quadrant.
p ដូចគ្នាដែរចំពោះ $\pi\le\theta\le\frac{3\pi}{2}$ គេបានគំនូចនៅក្នុងកាដ្រង់ទីបីនិង $\frac{3\pi}{2}\le\theta\le2\pi$ គេបានគំនូចនៅក្នុងកាដ្រង់ទីពីរ។ គំនូចទាំងពីរត្រូវបានគូសតាមទិសដៅផ្ទុយនឹងដំណើរទ្រនិចនាឡិកាកាលណា $\theta$ កើនឡើង។ ¦ In the same way, for $\pi\le\theta\le\frac{3\pi}{2}$ we get a loop in the third quadrant and for $\frac{3\pi}{2}\le\theta\le2\pi$ a loop in the second quadrant. Both loops are drawn anticlockwise when $\theta$ grows.
p ក្រាបនៅក្នុងឧទាហរណ៍ $2$ ខាងលើគឺជាលីម៉ាសុនដែលមានទម្រង់ដូចជាស្រទាប់ផ្កាដែលមានបួនសន្លឹក។ ¦ The graph in example $2$ above is a limaçon with the shape of a flower with four petals.
box ចំពោះចំនួនគត់រ៉ឺឡាទីប $n\gt1$ និងចំនួនពិត $a\ne0$ សមីការប៉ូលែដែលមានទម្រង់៖ $r=a\sin n\theta$ ឬ $r=a\cos n\theta$ មានក្រាបដែលមានគំនូចកាត់តាមគល់តម្រុយកូអរដោនេ ហើយមានចំនួនគំនូចទៅតាមតម្លៃ $n$ ដូចខាងក្រោម៖ ¦ For an integer $n\gt1$ and a real number $a\ne0$, a polar equation of the form $r=a\sin n\theta$ or $r=a\cos n\theta$ has a graph with loops through the origin of the coordinates. The number of loops depends on $n$: || បើ $n$ ជាចំនួនគត់គូ នោះក្រាបមានគំនូចចំនួន $2n$ ¦ if $n$ is even, the graph has $2n$ loops || បើ $n$ ជាចំនួនគត់សេស នោះក្រាបមានគំនូចចំនួន $n$។ ¦ if $n$ is odd, the graph has $n$ loops.
model - គូសក្រាបនៃសមីការប៉ូលែ $r=2+4\cos\theta$។ ¦ Draw the graph of the polar equation $r=2+4\cos\theta$.
ans កូអរដោនេនៃចំណុចខ្លះៗត្រូវនឹង $0\le\theta\le\pi$ មានដូចក្នុងតារាងខាងក្រោម៖ ¦ The coordinates of some points for $0\le\theta\le\pi$ are in the following table:
// book: 5.4 and −1.4
@tb2
p គេកត់សម្គាល់ឃើញថា $r=0$ ត្រង់ $\theta=\frac{2\pi}{3}$។ ¦ Note that $r=0$ at $\theta=\frac{2\pi}{3}$.
// book: the lower half of the large loop
p តម្លៃ $r\lt0$ បើ $\frac{2\pi}{3}\lt\theta\lt\pi$ នោះគេបានពាក់កណ្តាលផ្នែកខាងក្រោមនៃគំនូចតូចនិងពាក់កណ្តាលផ្នែកខាងលើនៃគំនូចធំ។ ¦ The value $r\lt0$ if $\frac{2\pi}{3}\lt\theta\lt\pi$, so we get the lower half of the small loop and the upper half of the large loop.
// book: the upper half of the large loop
p យក $\theta$ នៅក្នុងចន្លោះពី $\pi$ ទៅ $2\pi$ នាំឱ្យគេបានពាក់កណ្តាលផ្នែកខាងលើនៃគំនូចតូចនិងពាក់កណ្តាលផ្នែកខាងក្រោមនៃគំនូចធំ។ ¦ Take $\theta$ from $\pi$ to $2\pi$ to get the upper half of the small loop and the lower half of the large loop.
@f18
do - គូសក្រាបនៃសមីការប៉ូលែ $r=2\cos3\theta$។ ¦ Draw the graph of the polar equation $r=2\cos3\theta$.
sum **ខ្សែកោងរាបនិងសមីការប៉ារ៉ាម៉ែត្រ។** បើ $f$ និង $g$ ជាអនុគមន៍ពីរកំណត់លើចន្លោះ $I$។ ¦ **Plane curves and parametric equations.** Let $f$ and $g$ be two functions defined on the interval $I$. || ខ្សែកោងរាបគឺជាសំណុំ $c$ នៃគូមានលំដាប់ $(f(t),\ g(t))$។ ¦ A plane curve is the set $c$ of the ordered pairs $(f(t),\ g(t))$. || សមីការ $x=f(t)$ , $y=g(t)$ ដែល $t$ នៅក្នុងចន្លោះ $I$ ជាសមីការប៉ារ៉ាម៉ែត្រនៃខ្សែកោងរាប $c$ ដែលមានប៉ារ៉ាម៉ែត្រ $t$។ ¦ The equations $x=f(t)$ , $y=g(t)$ with $t$ in the interval $I$ are the parametric equations of the plane curve $c$ with the parameter $t$. || **កូអរដោនេប៉ូលែនិងក្រាបប៉ូលែ** ¦ **Polar coordinates and polar graphs** || កូអរដោនេប៉ូលែ៖ ¦ Polar coordinates:
@f19
@f16
boxt ទំនាក់ទំនងរវាងកូអរដោនេប៉ូលែនិងកូអរដោនេដេកាត ¦ Relation between polar and Cartesian coordinates || កូអរដោនេប៉ូលែ $(r,\ \theta)$ និងកូអរដោនេដេកាត $(x,\ y)$ នៃចំណុច $P$ ត្រូវមានទំនាក់ទំនង៖ $x=r\cos\theta$ , $y=r\sin\theta$ និង $r^2=x^2+y^2$ , $\tan\theta=\frac{y}{x}$ បើ $x\ne0$។ ¦ The polar coordinates $(r,\ \theta)$ and the Cartesian coordinates $(x,\ y)$ of a point $P$ satisfy: $x=r\cos\theta$ , $y=r\sin\theta$ and $r^2=x^2+y^2$ , $\tan\theta=\frac{y}{x}$ if $x\ne0$.
q
* គេឱ្យសមីការប៉ារ៉ាម៉ែត្រ $x=\sqrt t$ និង $y=1-t$ ¦ Given the parametric equations $x=\sqrt t$ and $y=1-t$
k1 បំពេញតារាង ¦ Fill in the table
tab $t$ | $0$ | $1$ | $2$ | $3$ | $4$ ;; $x$ | $\,$ | $\,$ | $\,$ | $\,$ | $\,$ ;; $y$ | $\,$ | $\,$ | $\,$ | $\,$ | $\,$
k2 ដៅចំណុច $(x,\ y)$ ដែលបានបង្កើតនៅក្នុងតារាង ហើយគូសក្រាបនៃសមីការប៉ារ៉ាម៉ែត្រ។ បញ្ជាក់ទិសដៅនៃក្រាប។ ¦ Mark the points $(x,\ y)$ found in the table and draw the graph of the parametric equations. Show the direction of the graph.
k3 រកសមីការដេកាតដោយបំបាត់ប៉ារ៉ាម៉ែត្រ។ ¦ Find the Cartesian equation by eliminating the parameter.
// book: the parts are lettered ក ខ គ ឃ ង ច ជ ឈ (ឆ is left out)
* គូសខ្សែកោងដែលបានតាងដោយសមីការប៉ារ៉ាម៉ែត្រ (បញ្ជាក់ទិសដៅនៃខ្សែកោង) ហើយសរសេរសមីការដេកាតត្រូវគ្នាដោយបំបាត់ប៉ារ៉ាម៉ែត្រក្នុងករណីខាងក្រោម៖ ¦ Draw the curve given by the parametric equations (show the direction of the curve) and write the corresponding Cartesian equation by eliminating the parameter in the following cases:
- $x=3t-1$ និង $y=2t+1$ ¦ $x=3t-1$ and $y=2t+1$
- $x=t+1$ និង $y=t^2$ ¦ $x=t+1$ and $y=t^2$
- $x=t-1$ និង $y=\frac{t}{t-1}$ ¦ $x=t-1$ and $y=\frac{t}{t-1}$
- $x=2t$ និង $y=|t-2|$ ¦ $x=2t$ and $y=|t-2|$
- $x=3\cos\theta$ និង $y=3\sin\theta$ ¦ $x=3\cos\theta$ and $y=3\sin\theta$
- $x=4\sin2\theta$ និង $y=2\cos2\theta$ ¦ $x=4\sin2\theta$ and $y=2\cos2\theta$
- $x=4+2\sin\theta$ និង $y=-1+\sin\theta$ ¦ $x=4+2\sin\theta$ and $y=-1+\sin\theta$
- $x=\frac{4}{\cos\theta}$ និង $y=3\tan\theta$។ ¦ $x=\frac{4}{\cos\theta}$ and $y=3\tan\theta$.
* បំបាត់ប៉ារ៉ាម៉ែត្រពីសមីការ $x=h+a\frac{1}{\cos\theta}$ និង $y=k+b\tan\theta$ ដើម្បីឱ្យបានសមីការស្តង់ដានៃអ៊ីពែរបូល។ ¦ Eliminate the parameter from the equations $x=h+a\frac{1}{\cos\theta}$ and $y=k+b\tan\theta$ to get the standard equation of a hyperbola.
* រកសមីការប៉ារ៉ាម៉ែត្រនៃអ៊ីពែរបូល ដែលមានកំពូលទាំងពីរនៅត្រង់ $(\pm4,\ 0)$ និងកំណុំទាំងពីរនៅត្រង់ចំណុច $(\pm5,\ 0)$។ ¦ Find the parametric equations of the hyperbola with its two vertices at $(\pm4,\ 0)$ and its two foci at the points $(\pm5,\ 0)$.
* ដៅចំណុចខាងក្រោម រួចរកកូអរដោនេប៉ូលែផ្សេងទៀតនៃចំណុចនីមួយៗ៖ ¦ Mark the following points, then find other polar coordinates of each point:
- $\left(3,\ \frac{\pi}{4}\right)$
- $(2,\ 0)$
- $\left(2,\ -\frac{\pi}{2}\right)$
* រកកូអរដោនេដេកាតនៃចំណុចខាងក្រោម៖ ¦ Find the Cartesian coordinates of the following points:
- $\left(\sqrt2,\ \frac{\pi}{4}\right)$
- $\left(0,\ \frac{\pi}{2}\right)$
- $\left(+3,\ \frac{5\pi}{6}\right)$
* បំប្លែងសមីការដេកាតនីមួយៗខាងក្រោមទៅជាសមីការប៉ូលែ ¦ Change each of the following Cartesian equations into a polar equation
- $x-y=3$
- $x^2+y^2=4$
- $\frac{x^2}{9}+\frac{y^2}{4}=1$
- $x^2+y^2-2ax=0$
- $3x-y+2=0$
- $x^2-4ay-4a^2=0$
* បំប្លែងសមីការប៉ូលែខាងក្រោមទៅជាសមីការដេកាត ¦ Change the following polar equations into Cartesian equations
- $r\cos\theta=5$
- $r-6\sin\theta=0$
- $r(\sin\theta+r\cos^2\theta)=1$
- $r=8\sin\theta-2\cos\theta$
- $r=\tan\theta$
- $r=\frac{6}{2-3\sin\theta}$
- $r=4\cos2\theta\cdot\frac{1}{\cos\theta}$
* គូសក្រាបនៃសមីការប៉ូលែនីមួយៗខាងក្រោម៖ ¦ Draw the graph of each of the following polar equations:
- $r=-\frac{\pi}{6}$
- $r=3\cos\theta$
- $r=2\cos3\theta$
- $r=4-4\sin\theta$
- $r=2+3\sin\theta$
- $r=-6(1+\cos\theta)$
- $r=3\sin2\theta$
- $r=6\sin^2\left(\frac{\theta}{2}\right)$
- $r=8\cos3\theta$
`({f1,f2,fl,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13,f14,f15,f16,f17,f18,f19,tb1,tb2}));
}

;
/* ---------- Answers to grade 12, chapter 9 lesson 1, book 12a pages 236-249 ---------- */
{
const D=DW,PI=Math.PI,R=Math.round,q=v=>R(v*10)/10,
// curve f(t)=[x,y] from a to b on the scales X, Y ; arrow head on it at t (direction of growing t)
cv=(f,a,b,X,Y,n=120)=>'M'+Array.from({length:n+1},(_,i)=>{const[x,y]=f(a+(b-a)*i/n);return q(X(x))+' '+q(Y(y))}).join('L'),
ah=(g,f,t,X,Y,z=9)=>{const[a,b]=f(t-.002),[c,d]=f(t+.002),u=Math.atan2(Y(d)-Y(b),X(c)-X(a)),x=X(c),y=Y(d);for(const w of[2.6,-2.6])g.l(x,y,x+z*Math.cos(u+w),y+z*Math.sin(u+w),1.8);return g},
// fraction a over b with its bar at height y
fr=(g,x,y,a,b,z=13)=>{const w=Math.max(String(a).length,String(b).length)*z*.31+1;g.t(x,y-4,a,z).l(x-w,y,x+w,y,1.1).t(x,y+z,b,z);return g},
// axes with numbers
ax=(g,X,Y,x0,x1,y0,y1,xt,yt,o='O')=>{g.a(X(x0),Y(0),X(x1),Y(0),1.5).a(X(0),Y(y0),X(0),Y(y1),1.5).t(X(x1)-3,Y(0)+17,'x',14).t(X(0)-12,Y(y1)+9,'y',14);if(o)g.t(X(0)-10,Y(0)+15,o,13);for(const v of xt)g.l(X(v),Y(0)-3,X(v),Y(0)+3,1.2).t(X(v),Y(0)+16,String(v).replace('-','−'),12);for(const v of yt)g.l(X(0)-3,Y(v),X(0)+3,Y(v),1.2).t(X(0)-7,Y(v)+4,String(v).replace('-','−'),12,'end');return g},
pol=r=>t=>[r(t)*Math.cos(t),r(t)*Math.sin(t)],
a1=D('Line y = 2x/3 + 5/3 through (−4, −1), (−1, 1) and (2, 3), drawn upwards to the right',290,220,g=>{const X=x=>150+x*24,Y=y=>140-y*24,f=t=>[3*t-1,2*t+1];ax(g,X,Y,-5.6,5.2,-2.8,5.2,[-4,-1,2],[-1,1,3],'');g.p(cv(f,-1.4,1.7,X,Y,2),2.2);ah(g,f,.55,X,Y);ah(g,f,-.45,X,Y);for(const t of[-1,0,1]){const[x,y]=f(t);g.dot(X(x),Y(y)).t(X(x)+(t<0?8:-8),Y(y)+(t<0?17:-9),'t = '+String(t).replace('-','−'),13,t<0?'start':'end')}}),
a2=D('Ellipse with the centre (4, −1), from x = 2 to x = 6 and from y = −5 to y = 3, drawn anticlockwise',290,262,g=>{const X=x=>44+x*26,Y=y=>104-y*26,f=t=>[4+2*Math.cos(t),-1+4*Math.sin(t)];ax(g,X,Y,-1.3,8.8,-5.8,3.7,[],[3,-1,-5]);g.t(X(2)-9,Y(0)+16,'2',12).t(X(6)+9,Y(0)+16,'6',12).t(X(4)+9,Y(0)+16,'4',12);g.raw(`<ellipse cx="${X(4)}" cy="${Y(-1)}" rx="52" ry="104" fill="none" stroke="var(--ink)" stroke-width="2.2"/>`);ah(g,f,PI/5,X,Y);ah(g,f,PI*1.2,X,Y);g.l(X(0),Y(-1),X(6),Y(-1),1.2,1).l(X(4),Y(3),X(4),Y(-5),1.2,1).dot(X(4),Y(-1)).dot(X(6),Y(-1)).dot(X(4),Y(3)).t(X(4)+6,Y(-1)+17,'(4, −1)',13,'start').t(X(6)+8,Y(-1)+5,'θ = 0',13,'start').t(X(4)+9,Y(3)-3,'θ =',13,'start');fr(g,X(4)+44,Y(3)-7,'π','2',12)}),
a3=D('The point (−1, 1) with r = √2 and the angle θ = 3π/4',230,170,g=>{const X=x=>126+x*56,Y=y=>120-y*56;ax(g,X,Y,-2.1,1.7,-.7,1.9,[-1,1],[]);g.l(X(0),Y(0),X(-1),Y(1),2.2).dot(X(-1),Y(1)).l(X(-1),Y(1),X(-1),Y(0),1.3,1).l(X(-1),Y(1),X(0),Y(1),1.3,1).t(X(0)+8,Y(1)+5,'1',12,'start').t(X(-1)-4,Y(1)-9,'(−1, 1)',13).t(X(-.5)+6,Y(.5)-7,'√2',13,'start').p(`M${X(0)+22} ${Y(0)}A22 22 0 0 0 ${q(X(0)-15.6)} ${q(Y(0)-15.6)}`,1.5).t(X(0)+22,Y(0)-20,'θ =',12,'start');fr(g,X(0)+54,Y(0)-24,'3π','4',12)}),
a4=D('Graph of r = 2 cos 3θ: three loops, with the tips (2, 0), (2, 2π/3) and (2, 4π/3)',300,240,g=>{const s=62,X=a=>126+a*s,Y=b=>120-b*s,f=pol(t=>2*Math.cos(3*t));g.a(30,120,290,120,1.5).l(126,8,126,232,1.5).t(139,143,'O',13);for(const d of[2*PI/3,4*PI/3])g.l(X(0),Y(0),X(2.1*Math.cos(d)),Y(2.1*Math.sin(d)),1.1,1);g.p(cv(f,0,PI,X,Y,240),2.4);for(const t of[.28,PI/3+.28,2*PI/3+.28])ah(g,f,t,X,Y);for(const d of[0,2*PI/3,4*PI/3])g.dot(X(2*Math.cos(d)),Y(2*Math.sin(d)));g.t(X(2)+22,Y(0)+20,'(2, 0)',13);const L=(x,y,n)=>{g.t(x,y+4,'(2,',13,'start');fr(g,x+29,y,n,'3',12);g.t(x+39,y+4,')',13,'start')};L(2,20,'2π');L(2,216,'4π')}),
// exercises: G(description, width, height, x and y of the origin, px for 1, [axis ends x0 x1 y0 y1], numbers on x, numbers on y, drawing)
// HD: like DW, with the words on top of the lines and a clear edge round them
HD=(...a)=>()=>{const T=[];return D(...a)().replace(/<text[\s\S]*?<\/text>/g,t=>{T.push(t.replace('<text','<text paint-order="stroke" stroke="var(--bg)" stroke-width="4" stroke-linejoin="round"'));return''}).replace('</svg>',T.join('')+'</svg>')},
G=(en,w,h,ox,oy,s,[x0,x1,y0,y1],xt,yt,f)=>HD(en,w,h,g=>{const X=x=>ox+x*s,Y=y=>oy-y*s;ax(g,X,Y,x0,x1,y0,y1,xt,yt,'');f(g,X,Y,(...P)=>P.forEach(([x,y])=>g.dot(X(x),Y(y))))}),
// (a, n/d) beside a point
pp=(g,x,y,a,n,d)=>{g.t(x,y+4,'('+a+',',13,'start');const v=x+(a.length>1?28:21)+(n.length>1?10:7);fr(g,v,y,n,d,12);g.t(v+(n.length>1?11:7),y+4,')',13,'start')},
b1=G('Half parabola y = 1 − x² for x ≥ 0 with the points t = 0, 1, 2, 3, 4, drawn downwards',250,252,66,80,42,[-.9,3,-3.8,1.75],[1,2],[1,-1,-2,-3],(g,X,Y,P)=>{const f=t=>[Math.sqrt(t),1-t];g.p(cv(u=>f(u*u),0,2.09,X,Y),2.2);ah(g,f,.5,X,Y);ah(g,f,2.5,X,Y);for(let t=0;t<5;t++){const[x,y]=f(t);P([x,y]);g.t(X(x)+9,Y(y)+(t==1?-7:4),'t = '+t,13,'start')}}),
b2=G('Parabola y = (x − 1)² with the points t = −2, −1, 0, 1, 2, drawn from left to right',290,226,104,190,34,[-2.4,4.8,-.7,5.3],[-1,1,2,3],[1,4],(g,X,Y,P)=>{const f=t=>[t+1,t*t];g.p(cv(f,-2.2,2.2,X,Y),2.2);ah(g,f,-1.5,X,Y);ah(g,f,1.5,X,Y);for(const t of[-2,-1,0,1,2])P(f(t));g.t(X(-1)-9,Y(4)+5,'t = −2',13,'end').t(X(3)+9,Y(4)+5,'t = 2',13,'start').t(X(1),Y(0)-15,'t = 0',13)}),
b3=G('Hyperbola y = 1 + 1/x with the asymptotes x = 0 and y = 1; both branches are drawn from left to right',290,270,140,150,26,[-4.6,5.2,-4.2,5.4],[-3,-2,1,2,3],[-2,2,3,4],(g,X,Y,P)=>{const f=x=>[x,1+1/x];g.l(X(-4.5),Y(1),X(4.9),Y(1),1.3,1).p(cv(f,-4.4,-.215,X,Y),2.2).p(cv(f,.25,4.6,X,Y),2.2);for(const x of[-2.5,-.45,.5,2.6])ah(g,f,x,X,Y);P([-1,0],[1,2]);g.l(X(-1),Y(0)-3,X(-1),Y(0)+3,1.2).t(X(-1)-6,Y(0)+16,'−1',12).t(X(4.9)-2,Y(1)+15,'y = 1',13,'end').t(X(1)+8,Y(2)-6,'t = 2',13,'start').t(X(-1)-18,Y(0)+33,'t = 0',13)}),
b4=G('Graph of y = |x/2 − 2|: two half lines from the point (4, 0), drawn from left to right',310,150,52,112,26,[-1.7,9.4,-1,3.7],[2,4,6,8],[1],(g,X,Y,P)=>{const f=t=>[2*t,Math.abs(t-2)];g.p(cv(f,-.6,2,X,Y,2)+'L'+q(X(8.9))+' '+q(Y(2.45)),2.2);ah(g,f,.9,X,Y);ah(g,f,3.2,X,Y);P([0,2],[4,0],[8,2]);g.t(X(0)-8,Y(2)+11,'2',12,'end').t(X(0)+8,Y(2)-7,'t = 0',13,'start').t(X(4),Y(0)-13,'t = 2',13).t(X(8)-7,Y(2)-7,'t = 4',13,'end')}),
b5=G('Circle with the centre O and the radius 3, drawn anticlockwise from (3, 0)',270,250,126,124,28,[-4,4.6,-4,4.1],[-2,-1,1,2],[-2,-1,1,2],(g,X,Y,P)=>{const f=t=>[3*Math.cos(t),3*Math.sin(t)];g.c(X(0),Y(0),84,0,2.2);for(const t of[PI/4,PI*.8,PI*1.3])ah(g,f,t,X,Y);P([3,0]);g.t(X(-3)-11,Y(0)+16,'−3',12).t(X(0)-8,Y(3)-6,'3',12,'end').t(X(0)-8,Y(-3)+16,'−3',12,'end').t(X(3)+8,Y(0)-8,'θ = 0',13,'start').t(X(3)+8,Y(0)+16,'3',12)}),
b6=G('Ellipse with the half axes 4 and 2, drawn clockwise from (0, 2)',330,190,148,98,30,[-4.7,5.4,-2.8,3.1],[-3,-2,-1,1,2,3],[-1,1],(g,X,Y,P)=>{const f=t=>[4*Math.sin(2*t),2*Math.cos(2*t)];g.p(cv(f,0,PI,X,Y),2.2);for(const t of[PI/8,PI*.62,PI*.9])ah(g,f,t,X,Y);P([0,2],[4,0],[0,-2],[-4,0]);g.t(X(0)+10,Y(2)-8,'θ = 0',13,'start').t(X(4)+8,Y(0)+16,'4',12).t(X(-4)-10,Y(0)+16,'−4',12).t(X(0)-8,Y(2)-7,'2',12,'end').t(X(0)-8,Y(-2)+15,'−2',12,'end').t(X(4)+6,Y(0)-15,'θ =',12,'start');fr(g,X(4)+38,Y(0)-19,'π','4',11)}),
b7=G('Segment from (2, −2) to (6, 0), run in both directions',290,152,44,36,34,[-.8,6.9,-3,.8],[1,2,3,4,6],[-1,-2],(g,X,Y,P)=>{const f=t=>[4+2*t,-1+t],k=t=>f(-t);g.l(X(2),Y(-2),X(6),Y(0),2.2);ah(g,f,.55,X,Y);ah(g,k,.55,X,Y);P([2,-2],[4,-1],[6,0]);g.t(X(2)+4,Y(-2)+18,'(2, −2)',13).t(X(4)+8,Y(-1)+16,'(4, −1)',13,'start').t(X(6)+2,Y(0)-10,'(6, 0)',13)}),
b8=G('Hyperbola with the vertices (−4, 0) and (4, 0) and the asymptotes y = 3x/4 and y = −3x/4; both branches are drawn upwards',320,236,154,118,15.5,[-9.6,10.2,-7.1,7.2],[-8,8],[-3,3],(g,X,Y,P)=>{const f=t=>[4/Math.cos(t),3*Math.tan(t)],k=t=>f(t+PI);for(const m of[.75,-.75])g.l(X(-8.6),Y(-8.6*m),X(8.6),Y(8.6*m),1.2,1);g.p(cv(f,-1.09,1.09,X,Y),2.2).p(cv(k,-1.09,1.09,X,Y),2.2);for(const t of[-.8,.8]){ah(g,f,t,X,Y);ah(g,k,t,X,Y)}P([4,0],[-4,0]);g.t(X(4)+14,Y(0)-6,'θ = 0',12,'start').t(X(-4)-14,Y(0)-6,'θ = π',12,'end').t(X(4)-8,Y(0)+16,'4',12).t(X(-4)+10,Y(0)+16,'−4',12)}),
b9=HD('The points A(3, π/4), B(2, 0) and C(2, −π/2) with circles of radius 1, 2, 3 round the pole',290,236,g=>{const x=116,y=116,s=30,u=Math.SQRT1_2;for(const r of[1,2,3])g.c(x,y,r*s,0,1.1);g.a(x-100,y,x+118,y,1.4).l(x,y-104,x,y+104,1.4).l(x,y,x+100*u,y-100*u,2);[1,2,3].forEach(r=>g.t(x+r*s+7,y+14,r,12));g.dot(x+90*u,y-90*u).dot(x+60,y).dot(x,y+60);g.t(x+90*u+12,y-90*u+4,'A',14,'start');pp(g,x+90*u+23,y-90*u,'3','π','4');g.t(x+66,y-8,'B(2, 0)',13,'start').t(x+8,y+64,'C',14,'start');g.t(x+19,y+64,'(2, −',13,'start');fr(g,x+57,y+60,'π','2',12);g.t(x+64,y+64,')',13,'start')}),
d1=G('Circle with the centre O and the radius π/6, about 0.52',230,200,108,100,120,[-.8,.95,-.75,.75],[],[],(g,X,Y)=>{g.c(X(0),Y(0),120*PI/6,0,2.4).t(X(0)-10,Y(0)+15,'O',13).l(X(0),Y(0),X(PI/6*Math.cos(.8)),Y(PI/6*Math.sin(.8)),1.4);fr(g,X(.16)-6,Y(.27),'π','6',12)}),
d2=G('Circle through the pole with the centre (3/2, 0) and the radius 3/2',250,190,44,94,50,[-.6,3.8,-1.8,1.8],[1,2],[-1,1],(g,X,Y,P)=>{g.c(X(1.5),Y(0),75,0,2.4);P([0,0],[3,0],[1.5,0]);g.t(X(3)+10,Y(0)+16,'3',12);fr(g,X(1.5),Y(0)+22,'3','2',11)}),
d4=G('Cardioid r = 4 − 4 sin θ: it starts at the pole and reaches down to y = −8',290,266,140,46,23,[-6,6.3,-9.2,1.9],[],[-4],(g,X,Y,P)=>{g.p(cv(pol(t=>4-4*Math.sin(t)),0,2*PI,X,Y,200),2.4);P([4,0],[-4,0],[0,-8]);pp(g,X(0)+8,Y(-8)+16,'8','3π','2');g.t(X(4)+7,Y(0)-8,'(4, 0)',13,'start').t(X(-4)-4,Y(0)-8,'(4, π)',13,'end')}),
d5=G('Limaçon r = 2 + 3 sin θ with a small loop inside, from the pole up to y = 1; the top is y = 5',290,256,140,212,35,[-3.8,4.1,-1.1,5.8],[-2,2],[],(g,X,Y,P)=>{g.p(cv(pol(t=>2+3*Math.sin(t)),0,2*PI,X,Y,240),2.4);P([2,0],[-2,0],[0,5],[0,1]);g.t(X(0)+12,Y(1)-8,'1',12);pp(g,X(0)+10,Y(5)-12,'5','π','2')}),
d6=G('Cardioid r = −6(1 + cos θ): it starts at the pole and reaches left to x = −12',310,270,232,134,16,[-13.8,4.4,-8.2,8.2],[-6],[-6,6],(g,X,Y,P)=>{g.t(X(-12)-13,Y(0)+17,'−12',12);g.p(cv(pol(t=>-6*(1+Math.cos(t))),0,2*PI,X,Y,200),2.4);P([-12,0],[0,6],[0,-6])}),
d7=G('Four loops r = 3 sin 2θ, one in each quadrant, with the tips at the distance 3',300,260,144,130,38,[-3.3,3.7,-3.2,3.2],[],[],(g,X,Y,P)=>{g.p(cv(pol(t=>3*Math.sin(2*t)),0,2*PI,X,Y,240),2.4).c(X(0),Y(0),114,0,1.1,1);const u=3*Math.SQRT1_2;P([u,u],[-u,u],[-u,-u],[u,-u]);pp(g,X(u)+6,Y(u)-14,'3','π','4');g.t(X(3)+7,Y(0)+16,'3',12)}),
d8=G('Cardioid r = 3(1 − cos θ): it starts at the pole and reaches left to x = −6',300,234,216,116,26,[-8,2.8,-4.3,4.3],[-3],[-3,3],(g,X,Y,P)=>{g.p(cv(pol(t=>3*(1-Math.cos(t))),0,2*PI,X,Y,200),2.4);P([-6,0],[0,3],[0,-3]);g.t(X(-6)-6,Y(0)-8,'(6, π)',13,'end')}),
d9=G('Three loops r = 8 cos 3θ with the tips (8, 0), (8, 2π/3) and (8, 4π/3)',300,250,126,125,15.5,[-6.4,10.6,-7.9,7.9],[4],[],(g,X,Y,P)=>{for(const d of[2*PI/3,4*PI/3])g.l(X(0),Y(0),X(8.3*Math.cos(d)),Y(8.3*Math.sin(d)),1.1,1);g.p(cv(pol(t=>8*Math.cos(3*t)),0,PI,X,Y,240),2.4);for(const d of[0,2*PI/3,4*PI/3])P([8*Math.cos(d),8*Math.sin(d)]);g.t(X(8)+7,Y(0)-8,'(8, 0)',13,'start');pp(g,4,20,'8','2π','3');pp(g,4,226,'8','4π','3')});
answers('g12-polar',MA`
do
*
k1 បំបាត់ $t$៖ $x=3t-1$ នោះ $t=\frac{x+1}{3}$ ¦ Eliminate $t$: $x=3t-1$, so $t=\frac{x+1}{3}$
L y=2t+1=\frac{2(x+1)}{3}+1 ; y=\frac{2}{3}x+\frac{5}{3}
l ដូចនេះ សមីការដេកាតគឺ $2x-3y+5=0$ ខ្សែកោងជាបន្ទាត់។ ¦ So the Cartesian equation is $2x-3y+5=0$; the curve is a line.
tab $t$ | $-1$ | $0$ | $1$ ;; $x$ | $-4$ | $-1$ | $2$ ;; $y$ | $-1$ | $1$ | $3$
@a1
p កាលណា $t$ កើន $x$ និង $y$ កើន នោះទិសដៅគឺពីឆ្វេងទៅស្តាំ ឡើងលើ។ ¦ When $t$ grows, $x$ and $y$ grow, so the direction is from left to right, upwards.
k2 បំបាត់ $\theta$៖ ¦ Eliminate $\theta$:
L \cos\theta=\frac{x-4}{2} ; \sin\theta=\frac{y+1}{4}
l ដោយ $\cos^2\theta+\sin^2\theta=1$ គេបាន ¦ Since $\cos^2\theta+\sin^2\theta=1$, we get
L \frac{(x-4)^2}{4}+\frac{(y+1)^2}{16}=1
p ខ្សែកោងជាអេលីបមានផ្ចិត $(4,\ -1)$ កំពូល $(4,\ 3)$ និង $(4,\ -5)$ ហើយអ័ក្សតូចពី $(2,\ -1)$ ទៅ $(6,\ -1)$។ ¦ The curve is an ellipse with the centre $(4,\ -1)$ and the vertices $(4,\ 3)$ and $(4,\ -5)$; its minor axis goes from $(2,\ -1)$ to $(6,\ -1)$.
@a2
p កាលណា $\theta$ កើន ចំណុចផ្លាស់ទីពី $(6,\ -1)$ ទៅ $(4,\ 3)$ គឺផ្ទុយនឹងដំណើរទ្រនិចនាឡិកា ហើយវិលជុំរៀងរាល់ $2\pi$។ ¦ When $\theta$ grows, the point moves from $(6,\ -1)$ to $(4,\ 3)$: anticlockwise, once round for every $2\pi$.
*
p កូអរដោនេប៉ូលែនៃចំណុចនេះគឺ $\left(3,\ \frac{\pi}{2}+2n\pi\right)$ ដែល $n$ ជាចំនួនគត់រ៉ឺឡាទីប។ ¦ The polar coordinates of this point are $\left(3,\ \frac{\pi}{2}+2n\pi\right)$, where $n$ is an integer.
l $n=1$៖ $\left(3,\ \frac{\pi}{2}+2\pi\right)=\left(3,\ \frac{5\pi}{2}\right)$ ¦ $n=1$: $\left(3,\ \frac{\pi}{2}+2\pi\right)=\left(3,\ \frac{5\pi}{2}\right)$
l $n=-1$៖ $\left(3,\ \frac{\pi}{2}-2\pi\right)=\left(3,\ -\frac{3\pi}{2}\right)$ ¦ $n=-1$: $\left(3,\ \frac{\pi}{2}-2\pi\right)=\left(3,\ -\frac{3\pi}{2}\right)$
l $n=2$៖ $\left(3,\ \frac{\pi}{2}+4\pi\right)=\left(3,\ \frac{9\pi}{2}\right)$ ¦ $n=2$: $\left(3,\ \frac{\pi}{2}+4\pi\right)=\left(3,\ \frac{9\pi}{2}\right)$
*
@a3
L r=\sqrt{x^2+y^2}=\sqrt{(-1)^2+1^2}=\sqrt2 ; \tan\theta=\frac{y}{x}=\frac{1}{-1}=-1
p ចំណុចស្ថិតនៅក្នុងកាដ្រង់ទីពីរ ($x\lt0$ , $y\gt0$) នោះ $\theta=\pi-\frac{\pi}{4}=\frac{3\pi}{4}$ ¦ The point is in the second quadrant ($x\lt0$ , $y\gt0$), so $\theta=\pi-\frac{\pi}{4}=\frac{3\pi}{4}$
l ដូចនេះ កូអរដោនេប៉ូលែគឺ $\left(\sqrt2,\ \frac{3\pi}{4}\right)$ ឬ $\left(\sqrt2,\ \frac{3\pi}{4}+2n\pi\right)$ , $n\in\mathbb{Z}$។ ¦ So the polar coordinates are $\left(\sqrt2,\ \frac{3\pi}{4}\right)$ or $\left(\sqrt2,\ \frac{3\pi}{4}+2n\pi\right)$ , $n\in\mathbb{Z}$.
*
p $n=3$ ជាចំនួនសេស នោះក្រាបមានគំនូច $3$។ ¦ $n=3$ is odd, so the graph has $3$ loops.
th $\theta$ | $3\theta$ | $r$ ;; $0$ | $0$ | $2$ ;; $\frac{\pi}{6}$ | $\frac{\pi}{2}$ | $0$ ;; $\frac{\pi}{3}$ | $\pi$ | $-2$ ;; $\frac{\pi}{2}$ | $\frac{3\pi}{2}$ | $0$ ;; $\frac{2\pi}{3}$ | $2\pi$ | $2$ ;; $\frac{5\pi}{6}$ | $\frac{5\pi}{2}$ | $0$ ;; $\pi$ | $3\pi$ | $-2$
list បើ $0\le\theta\le\frac{\pi}{6}$៖ $r$ ចុះពី $2$ ទៅ $0$ គេបានពាក់កណ្តាលខាងលើនៃគំនូចនៅលើអ័ក្សប៉ូលែ។ ¦ If $0\le\theta\le\frac{\pi}{6}$: $r$ falls from $2$ to $0$ and we get the upper half of the loop on the polar axis. || បើ $\frac{\pi}{6}\lt\theta\lt\frac{\pi}{2}$៖ $r\lt0$ គេបានគំនូចក្នុងកាដ្រង់ទីបី មានចុងត្រង់ $\left(-2,\ \frac{\pi}{3}\right)$ គឺ $\left(2,\ \frac{4\pi}{3}\right)$។ ¦ If $\frac{\pi}{6}\lt\theta\lt\frac{\pi}{2}$: $r\lt0$ and we get the loop in the third quadrant with its tip at $\left(-2,\ \frac{\pi}{3}\right)$, that is $\left(2,\ \frac{4\pi}{3}\right)$. || បើ $\frac{\pi}{2}\lt\theta\lt\frac{5\pi}{6}$៖ $r\gt0$ គេបានគំនូចក្នុងកាដ្រង់ទីពីរ មានចុងត្រង់ $\left(2,\ \frac{2\pi}{3}\right)$។ ¦ If $\frac{\pi}{2}\lt\theta\lt\frac{5\pi}{6}$: $r\gt0$ and we get the loop in the second quadrant with its tip at $\left(2,\ \frac{2\pi}{3}\right)$. || បើ $\frac{5\pi}{6}\lt\theta\le\pi$៖ $r\lt0$ គេបានពាក់កណ្តាលខាងក្រោមនៃគំនូចទីមួយ។ ¦ If $\frac{5\pi}{6}\lt\theta\le\pi$: $r\lt0$ and we get the lower half of the first loop.
@a4
p ពី $\pi$ ទៅ $2\pi$ ក្រាបត្រូវបានគូសម្តងទៀតលើខ្សែដដែល។ ¦ From $\pi$ to $2\pi$ the same graph is drawn again.
q
*
k1 ជំនួស $t$ ក្នុង $x=\sqrt t$ និង $y=1-t$៖ ¦ Put $t$ into $x=\sqrt t$ and $y=1-t$:
tab $t$ | $0$ | $1$ | $2$ | $3$ | $4$ ;; $x$ | $0$ | $1$ | $\sqrt2$ | $\sqrt3$ | $2$ ;; $y$ | $1$ | $0$ | $-1$ | $-2$ | $-3$
k2 ($\sqrt2\approx1.41$ , $\sqrt3\approx1.73$) ¦ ($\sqrt2\approx1.41$ , $\sqrt3\approx1.73$)
@b1
p កាលណា $t$ កើន $x$ កើន ហើយ $y$ ចុះ នោះទិសដៅគឺពីឆ្វេងទៅស្តាំ ចុះក្រោម ចាប់ពីចំណុច $(0,\ 1)$។ ¦ When $t$ grows, $x$ grows and $y$ falls, so the direction is from left to right, downwards, starting at the point $(0,\ 1)$.
k3 $x=\sqrt t$ នោះ $x\ge0$ និង $t=x^2$ ¦ $x=\sqrt t$, so $x\ge0$ and $t=x^2$
l ដូចនេះ សមីការដេកាតគឺ $y=1-x^2$ ចំពោះ $x\ge0$។ ¦ So the Cartesian equation is $y=1-x^2$ for $x\ge0$.
*
k1 $t=\frac{x+1}{3}$
L y=\frac{2(x+1)}{3}+1 ; y=\frac{2}{3}x+\frac{5}{3}
@a1
p បន្ទាត់ គូសពីឆ្វេងទៅស្តាំ ឡើងលើ។ ¦ A line, drawn from left to right, upwards.
k2 $t=x-1$
L y=(x-1)^2
@b2
p ប៉ារ៉ាបូលមានកំពូល $(1,\ 0)$ គូសពីឆ្វេងទៅស្តាំ ព្រោះ $x$ កើនតាម $t$។ ¦ A parabola with the vertex $(1,\ 0)$, drawn from left to right because $x$ grows with $t$.
k3 $t=x+1$ , $t\ne1$ ¦ $t=x+1$ , $t\ne1$
L y=\frac{x+1}{x}=1+\frac{1}{x} ; x\ne0
@b3
p អ៊ីពែបូលមានអាស៊ីមតូត $x=0$ និង $y=1$។ មែកឆ្វេងត្រូវនឹង $t\lt1$ មែកស្តាំត្រូវនឹង $t\gt1$ ទាំងពីរគូសពីឆ្វេងទៅស្តាំ។ ¦ A hyperbola with the asymptotes $x=0$ and $y=1$. The left branch belongs to $t\lt1$, the right branch to $t\gt1$; both are drawn from left to right.
k4 $t=\frac{x}{2}$
L y=\left|\frac{x}{2}-2\right|
@b4
p កន្លះបន្ទាត់ពីរចេញពីចំណុច $(4,\ 0)$ គូសពីឆ្វេងទៅស្តាំ។ ¦ Two half lines from the point $(4,\ 0)$, drawn from left to right.
k5 $\cos\theta=\frac{x}{3}$ , $\sin\theta=\frac{y}{3}$ ¦ $\cos\theta=\frac{x}{3}$ , $\sin\theta=\frac{y}{3}$
L \frac{x^2}{9}+\frac{y^2}{9}=1 ; x^2+y^2=9
@b5
p រង្វង់ផ្ចិត $O$ កាំ $3$ គូសផ្ទុយនឹងដំណើរទ្រនិចនាឡិកា។ ¦ A circle with the centre $O$ and the radius $3$, drawn anticlockwise.
k6 $\sin2\theta=\frac{x}{4}$ , $\cos2\theta=\frac{y}{2}$ ¦ $\sin2\theta=\frac{x}{4}$ , $\cos2\theta=\frac{y}{2}$
L \frac{x^2}{16}+\frac{y^2}{4}=1
@b6
p អេលីប។ $\theta=0$ ឱ្យ $(0,\ 2)$ ហើយ $\theta=\frac{\pi}{4}$ ឱ្យ $(4,\ 0)$ នោះគូសតាមដំណើរទ្រនិចនាឡិកា ហើយវិលជុំរៀងរាល់ $\pi$។ ¦ An ellipse. $\theta=0$ gives $(0,\ 2)$ and $\theta=\frac{\pi}{4}$ gives $(4,\ 0)$, so it is drawn clockwise, once round for every $\pi$.
k7 $\sin\theta=\frac{x-4}{2}$
L y=-1+\frac{x-4}{2} ; y=\frac{x}{2}-3
l ដោយ $-1\le\sin\theta\le1$ នោះ $2\le x\le6$ ¦ Since $-1\le\sin\theta\le1$, we have $2\le x\le6$
@b7
p អង្កត់ពី $(2,\ -2)$ ទៅ $(6,\ 0)$។ ចំណុចផ្លាស់ទីទៅមកលើអង្កត់នេះ៖ ទៅ $(6,\ 0)$ កាលណា $\sin\theta$ កើន និងទៅ $(2,\ -2)$ កាលណា $\sin\theta$ ចុះ។ ¦ The segment from $(2,\ -2)$ to $(6,\ 0)$. The point moves to and fro on it: towards $(6,\ 0)$ when $\sin\theta$ grows and towards $(2,\ -2)$ when $\sin\theta$ falls.
k8 $\frac{1}{\cos\theta}=\frac{x}{4}$ , $\tan\theta=\frac{y}{3}$ ¦ $\frac{1}{\cos\theta}=\frac{x}{4}$ , $\tan\theta=\frac{y}{3}$
l ដោយ $\frac{1}{\cos^2\theta}-\tan^2\theta=1$ គេបាន ¦ Since $\frac{1}{\cos^2\theta}-\tan^2\theta=1$, we get
L \frac{x^2}{16}-\frac{y^2}{9}=1
@b8
p អ៊ីពែបូលមានកំពូល $(\pm4,\ 0)$។ $\tan\theta$ កើនតាម $\theta$ នោះមែកទាំងពីរគូសពីក្រោមទៅលើ។ ¦ A hyperbola with the vertices $(\pm4,\ 0)$. $\tan\theta$ grows with $\theta$, so both branches are drawn upwards.
*
L \frac{1}{\cos\theta}=\frac{x-h}{a} ; \tan\theta=\frac{y-k}{b}
l ដោយ $\frac{1}{\cos^2\theta}-\tan^2\theta=1$ គេបាន ¦ Since $\frac{1}{\cos^2\theta}-\tan^2\theta=1$, we get
L \frac{(x-h)^2}{a^2}-\frac{(y-k)^2}{b^2}=1
*
p ផ្ចិត $(0,\ 0)$ , $a=4$ , $c=5$ ¦ Centre $(0,\ 0)$ , $a=4$ , $c=5$
L b^2=c^2-a^2=25-16=9 ; b=3 ; \frac{x^2}{16}-\frac{y^2}{9}=1
l ដូចនេះ សមីការប៉ារ៉ាម៉ែត្រគឺ ¦ So the parametric equations are
L x=\frac{4}{\cos\theta} ; y=3\tan\theta
*
@b9
p កូអរដោនេប៉ូលែផ្សេងទៀតគឺ $(r,\ \theta+2n\pi)$ ដែល $n$ ជាចំនួនគត់រ៉ឺឡាទីប។ ¦ Other polar coordinates are $(r,\ \theta+2n\pi)$, where $n$ is an integer.
k1 $\left(3,\ \frac{\pi}{4}+2n\pi\right)$ ដូចជា $\left(3,\ \frac{9\pi}{4}\right)$ , $\left(3,\ -\frac{7\pi}{4}\right)$ ¦ $\left(3,\ \frac{\pi}{4}+2n\pi\right)$, for example $\left(3,\ \frac{9\pi}{4}\right)$ , $\left(3,\ -\frac{7\pi}{4}\right)$
k2 $(2,\ 2n\pi)$ ដូចជា $(2,\ 2\pi)$ , $(2,\ -2\pi)$ ¦ $(2,\ 2n\pi)$, for example $(2,\ 2\pi)$ , $(2,\ -2\pi)$
k3 $\left(2,\ -\frac{\pi}{2}+2n\pi\right)$ ដូចជា $\left(2,\ \frac{3\pi}{2}\right)$ , $\left(2,\ -\frac{5\pi}{2}\right)$ ¦ $\left(2,\ -\frac{\pi}{2}+2n\pi\right)$, for example $\left(2,\ \frac{3\pi}{2}\right)$ , $\left(2,\ -\frac{5\pi}{2}\right)$
*
p ប្រើ $x=r\cos\theta$ និង $y=r\sin\theta$៖ ¦ Use $x=r\cos\theta$ and $y=r\sin\theta$:
k1
L x=\sqrt2\cos\frac{\pi}{4}=\sqrt2\times\frac{\sqrt2}{2}=1 ; y=\sqrt2\sin\frac{\pi}{4}=1
l ដូចនេះ $(1,\ 1)$ ¦ So $(1,\ 1)$
k2
L x=0\times\cos\frac{\pi}{2}=0 ; y=0\times\sin\frac{\pi}{2}=0
l ដូចនេះ $(0,\ 0)$ ¦ So $(0,\ 0)$
k3
L x=3\cos\frac{5\pi}{6}=-\frac{3\sqrt3}{2} ; y=3\sin\frac{5\pi}{6}=\frac{3}{2}
l ដូចនេះ $\left(-\frac{3\sqrt3}{2},\ \frac{3}{2}\right)$ ¦ So $\left(-\frac{3\sqrt3}{2},\ \frac{3}{2}\right)$
*
p ជំនួស $x=r\cos\theta$ , $y=r\sin\theta$ , $x^2+y^2=r^2$៖ ¦ Put in $x=r\cos\theta$ , $y=r\sin\theta$ , $x^2+y^2=r^2$:
k1
L r\cos\theta-r\sin\theta=3 ; r=\frac{3}{\cos\theta-\sin\theta}
k2
L r^2=4 ; r=2
k3
L \frac{r^2\cos^2\theta}{9}+\frac{r^2\sin^2\theta}{4}=1 ; r^2(4\cos^2\theta+9\sin^2\theta)=36 ; r^2=\frac{36}{4\cos^2\theta+9\sin^2\theta}
k4
L r^2-2ar\cos\theta=0 ; r=2a\cos\theta
l (ករណី $r=0$ ជាប៉ូល មាននៅក្នុងសមីការនេះ ពេល $\theta=\frac{\pi}{2}$) ¦ (the case $r=0$, the pole, is in this equation for $\theta=\frac{\pi}{2}$)
k5
L 3r\cos\theta-r\sin\theta+2=0 ; r=\frac{2}{\sin\theta-3\cos\theta}
k6 បូក $y^2$ លើអង្គទាំងពីរនៃ $x^2=4ay+4a^2$៖ ¦ Add $y^2$ to both sides of $x^2=4ay+4a^2$:
L x^2+y^2=y^2+4ay+4a^2=(y+2a)^2 ; r^2=(r\sin\theta+2a)^2
l យក $r=r\sin\theta+2a$ នោះ ¦ Take $r=r\sin\theta+2a$, so
L r=\frac{2a}{1-\sin\theta}
l ករណី $r=-(r\sin\theta+2a)$ ឱ្យ $r=\frac{-2a}{1+\sin\theta}$ ដែលជាខ្សែកោងដដែល។ ¦ The case $r=-(r\sin\theta+2a)$ gives $r=\frac{-2a}{1+\sin\theta}$, which is the same curve.
*
p ប្រើ $r\cos\theta=x$ , $r\sin\theta=y$ , $r^2=x^2+y^2$៖ ¦ Use $r\cos\theta=x$ , $r\sin\theta=y$ , $r^2=x^2+y^2$:
k1 $x=5$
k2 គុណនឹង $r$៖ $r^2=6r\sin\theta$ ¦ Multiply by $r$: $r^2=6r\sin\theta$
L x^2+y^2-6y=0 ; x^2+(y-3)^2=9
k3
L r\sin\theta+r^2\cos^2\theta=1 ; y+x^2=1 ; y=1-x^2
k4 គុណនឹង $r$៖ $r^2=8r\sin\theta-2r\cos\theta$ ¦ Multiply by $r$: $r^2=8r\sin\theta-2r\cos\theta$
L x^2+y^2+2x-8y=0 ; (x+1)^2+(y-4)^2=17
k5 លើកជាការេ៖ $r^2=\tan^2\theta$ ¦ Square: $r^2=\tan^2\theta$
L x^2+y^2=\frac{y^2}{x^2} ; x^2(x^2+y^2)=y^2
k6
L 2r-3r\sin\theta=6 ; 2r=3y+6 ; 4(x^2+y^2)=(3y+6)^2 ; 4x^2-5y^2-36y-36=0
k7 $r\cos\theta=4\cos2\theta$ និង $\cos2\theta=\cos^2\theta-\sin^2\theta=\frac{x^2-y^2}{r^2}$ ¦ $r\cos\theta=4\cos2\theta$ and $\cos2\theta=\cos^2\theta-\sin^2\theta=\frac{x^2-y^2}{r^2}$
L x=\frac{4(x^2-y^2)}{x^2+y^2} ; x(x^2+y^2)=4(x^2-y^2)
*
k1 $|r|=\frac{\pi}{6}\approx0.52$ ចំពោះគ្រប់ $\theta$ នោះក្រាបជារង្វង់ផ្ចិត $O$ កាំ $\frac{\pi}{6}$។ ¦ $|r|=\frac{\pi}{6}\approx0.52$ for every $\theta$, so the graph is the circle with the centre $O$ and the radius $\frac{\pi}{6}$.
@d1
k2
tab $\theta$ | $0$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\frac{2\pi}{3}$ | $\pi$ ;; $r$ | $3$ | $1.5$ | $0$ | $-1.5$ | $-3$
l $r^2=3r\cos\theta$ ឱ្យ $x^2+y^2=3x$ គឺ $\left(x-\frac{3}{2}\right)^2+y^2=\frac{9}{4}$ ¦ $r^2=3r\cos\theta$ gives $x^2+y^2=3x$, that is $\left(x-\frac{3}{2}\right)^2+y^2=\frac{9}{4}$
p ក្រាបជារង្វង់ផ្ចិត $\left(\frac{3}{2},\ 0\right)$ កាំ $\frac{3}{2}$។ ¦ The graph is the circle with the centre $\left(\frac{3}{2},\ 0\right)$ and the radius $\frac{3}{2}$.
@d2
k3
tab $\theta$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\frac{2\pi}{3}$ ;; $r$ | $2$ | $0$ | $-2$ | $0$ | $2$
p $n=3$ ជាចំនួនសេស នោះក្រាបមានគំនូច $3$ ប្រវែង $2$។ ¦ $n=3$ is odd, so the graph has $3$ loops of length $2$.
@a4
k4
tab $\theta$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{2}$ | $\pi$ | $\frac{7\pi}{6}$ | $\frac{3\pi}{2}$ ;; $r$ | $4$ | $2$ | $0$ | $4$ | $6$ | $8$
p $r=4(1-\sin\theta)$ ក្រាបជាកាដ្យូអ៊ីត ឆ្លុះនឹងអ័ក្ស $y$។ ¦ $r=4(1-\sin\theta)$: the graph is a cardioid, symmetric about the $y$ axis.
@d4
k5
tab $\theta$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{2}$ | $\pi$ | $\frac{7\pi}{6}$ | $\frac{3\pi}{2}$ ;; $r$ | $2$ | $3.5$ | $5$ | $2$ | $0.5$ | $-1$
p ក្រាបជាលីម៉ាសុន។ $r=0$ ពេល $\sin\theta=-\frac{2}{3}$ ($\theta\approx3.87$ និង $\theta\approx5.55$)។ ចន្លោះតម្លៃទាំងពីរ $r\lt0$ គេបានគំនូចតូច។ ¦ The graph is a limaçon. $r=0$ for $\sin\theta=-\frac{2}{3}$ ($\theta\approx3.87$ and $\theta\approx5.55$). Between these two values $r\lt0$ and we get the small loop.
@d5
k6
tab $\theta$ | $0$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\frac{2\pi}{3}$ | $\pi$ ;; $r$ | $-12$ | $-9$ | $-6$ | $-3$ | $0$
p ក្រាបជាកាដ្យូអ៊ីត។ ដោយ $r\le0$ ចំណុចនីមួយៗស្ថិតនៅម្ខាងទៀតនៃប៉ូល៖ $(-12,\ 0)$ គឺ $(12,\ \pi)$។ ក្រាបឆ្លុះនឹងអ័ក្សប៉ូលែ។ ¦ The graph is a cardioid. Since $r\le0$, each point is on the other side of the pole: $(-12,\ 0)$ is $(12,\ \pi)$. The graph is symmetric about the polar axis.
@d6
k7
tab $\theta$ | $0$ | $\frac{\pi}{4}$ | $\frac{\pi}{2}$ | $\frac{3\pi}{4}$ | $\pi$ | $\frac{5\pi}{4}$ ;; $r$ | $0$ | $3$ | $0$ | $-3$ | $0$ | $3$
p $n=2$ ជាចំនួនគូ នោះក្រាបមានគំនូច $2n=4$ ប្រវែង $3$។ ¦ $n=2$ is even, so the graph has $2n=4$ loops of length $3$.
@d7
k8 $\sin^2\frac{\theta}{2}=\frac{1-\cos\theta}{2}$ នោះ $r=3(1-\cos\theta)$ ¦ $\sin^2\frac{\theta}{2}=\frac{1-\cos\theta}{2}$, so $r=3(1-\cos\theta)$
tab $\theta$ | $0$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\frac{2\pi}{3}$ | $\pi$ ;; $r$ | $0$ | $1.5$ | $3$ | $4.5$ | $6$
p ក្រាបជាកាដ្យូអ៊ីត ឆ្លុះនឹងអ័ក្សប៉ូលែ។ ¦ The graph is a cardioid, symmetric about the polar axis.
@d8
k9
tab $\theta$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\frac{2\pi}{3}$ ;; $r$ | $8$ | $0$ | $-8$ | $0$ | $8$
p $n=3$ ជាចំនួនសេស នោះក្រាបមានគំនូច $3$ ប្រវែង $8$។ ¦ $n=3$ is odd, so the graph has $3$ loops of length $8$.
@d9
`({a1,a2,a3,a4,b1,b2,b3,b4,b5,b6,b7,b8,b9,d1,d2,d4,d5,d6,d7,d8,d9}));
}

;
// Final order: book by book (basic, then advanced), chapter by chapter. Runs after the textbook files.
// Grades 11 and 12 have a basic (b) and an advanced (a) book that use the same chapter numbers: these lessons are the advanced book's.
{const ADV='g11-sums g11-recurrence g11-induction g11-exp-log-graphs g11-log-equations g11-trig-equation-types g11-linear-map g11-derivative-equation g11-conditional g11-complex-algebra g11-complex-modulus g11-de-moivre-trig g11-complex-loci g11-space-vectors g11-space-line g12-sequence-limit g12-differential g12-special-graphs g12-mixed-trig-graph g12-integral g12-volume g12-diff-eq g12-second-order g12-random-variable g12-binomial g12-normal g12-cross-product g12-planes-intersection g12-euclid g12-primes g12-gcd-lcm g12-polar'.split(' ');
const no=l=>String(l.n).split('.').reduce((a,x)=>a*100+ +x,0)*(/\./.test(l.n)?1:100),place=l=>l.grade*1e6+(ADV.includes(l.id)?5e5:0)+no(l),
own=(l,b,e)=>l.grade==b.g&&(!/^1[12]/.test(b.id)||/a$/.test(b.id)==ADV.includes(l.id))&&(l.n==e.n||String(l.n).startsWith(e.n+'.'));
LESSONS.sort((a,b)=>place(a)-place(b));
// Each chapter in "Lessons by textbook" opens its own lesson, and each lesson the pages of its own book.
BOOKS.forEach(b=>b.e.forEach(e=>{e.l=LESSONS.filter(l=>own(l,b,e)).map(l=>l.id);if(!e.l.length)console.error('No lesson for '+b.id+' '+e.n)}))}

;
{
const app=document.getElementById('app'),root=document.documentElement,KN='០១២៣៤៥៦៧៨៩',kn=n=>String(n).replace(/\d/g,d=>KN[d]);
let store={};try{store=JSON.parse(localStorage.getItem('kmathlab')||'{}')}catch(e){}store.s=store.s||{};
const save=()=>{try{localStorage.setItem('kmathlab',JSON.stringify(store))}catch(e){}};
const grades=[7,8,9,10,11,12],by=g=>LESSONS.filter(l=>l.grade==g),done=l=>store.s[l.id]>=4;
const setScore=(k,v)=>{store.s[k]=v;save();try{window.KMathApp&&window.KMathApp.postMessage(JSON.stringify({type:'score',key:k,value:v}))}catch(e){}};
let timer,redraw=()=>{};
const stop=()=>{clearInterval(timer);timer=0};
const H=(km,en)=>`<h2>${T([km,en])}</h2>`;
document.querySelectorAll('[data-t]').forEach(e=>e.innerHTML=T(e.dataset.t.split('|')));
const setLang=l=>{l=l=='en'?'en':'km';root.dataset.l=l;root.lang=l=='en'?'en':'km';store.l=l;save();document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang==l));redraw()};
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));

/* Small pictures in the headings */
const ang=(r,t)=>`${rd(50+r*Math.sin(t))} ${rd(50-r*Math.cos(t))}`;
const lotus=(n,on)=>`<svg class="lo" viewBox="0 0 100 100" aria-hidden="true"><path class="rt" d="M8 56L20 51L37 84L52 20H92"/></svg>`;
// The square root of the logo, in one colour
const mark='<svg class="lt" viewBox="40 240 944 564" fill="none" stroke="currentColor" stroke-width="70" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M76 578L136 548L220 762L300 286H948"/></svg>';
const bars=(n,on)=>`<span class="pb">${Array.from({length:n},(_,i)=>`<i class="${on(i)}"></i>`).join('')}</span>`;
const ic={back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',test:'M4 6h9M4 12h7M4 18h5M14 16l3 3 5-7',exam:'M6 3h9l4 4v14H6zM9 12h7M9 16h5',book:'M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14'},icon=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ic[k]}"/></svg>`;
const field=g=>document.body.dataset.g=g||0,num=n=>lang()=='en'?n:kn(n);
const head=(g,t,back,cls='')=>{field(g);return`<div class="fld w top ${cls}">${mark}${back?`<a href="#g${g}" class="in bk">${icon('back')}<span>${T([`ថ្នាក់ទី${kn(g)}`,`Grade ${g}`])}</span></a>`:''}<h1>${T(t)}</h1></div>`};
const fill=e=>e.style.setProperty('--p',(e.value-e.min)/(e.max-e.min)*100+'%');

function home(g){g=g||store.g||7;store.g=g;save();field(g);const L=by(g);
app.innerHTML=`<div class="fld w hero">${mark}<div><h1>${T(['គណិតវិទ្យា ថ្នាក់ទី៧ ដល់ ទី១២','Maths of grades 7 to 12'])}</h1>
<nav class="gr" aria-label="Grades">${grades.map(k=>`<a href="#g${k}"${k==g?' aria-current="true"':''} aria-label="Grade ${k}"><b>${num(k)}</b><small>${num(by(k).filter(done).length)}/${num(by(k).length)}</small></a>`).join('')}</nav></div></div>
<div class="acts w"><a href="#test-g${g}">${icon('test')}<span>${T([`តេស្តចម្រុះ ១០ សំណួរ`,`Mixed test, 10 questions`])}</span>${store.s['t'+g]!=null?`<em>${num(store.s['t'+g])}/${num(10)}</em>`:''}</a>${EXAM[g]?`<a href="#exam-g${g}">${icon('exam')}<span>${T([`វិញ្ញាសាសាកល្បង`,`Practice exam`])}</span>${store.s['x'+g]!=null?`<em>${num(store.s['x'+g])}%</em>`:''}</a>`:''}<a href="#book">${icon('book')}<span>${T(['មេរៀនតាមសៀវភៅពុម្ព','Lessons by textbook chapter'])}</span></a></div>
<div class="lh w"><h2 class="in">${T([`${kn(L.length)} មេរៀន`,`${L.length} lessons`])}</h2><input id="flt" type="search" autocomplete="off" aria-label="${one('ស្វែងរកមេរៀន','Find a lesson')}" placeholder="${one('ស្វែងរកមេរៀន','Find a lesson')}"></div>
<ul class="ls w">${L.map(l=>`<li data-s="${(l.t[0]+' '+l.t[1]).toLowerCase().replace(/"/g,'')}"><a href="#${l.id}"><b class="cn${done(l)?' ok':''}">${num(l.n||'')}</b><span class="t">${T(l.t)}</span><span class="f">${tex(l.f[0])}</span></a></li>`).join('')}</ul>`;
const f=document.getElementById('flt');f.oninput=()=>{const q=f.value.trim().toLowerCase();app.querySelectorAll('.ls li').forEach(e=>e.hidden=!e.dataset.s.includes(q))};redraw=()=>home(g)}

/* Lesson */
function visual(box,v,after){const s={...(v.init?JSON.parse(JSON.stringify(v.init)):{})};v.c.forEach(c=>c.k&&(s[c.k]=c.val));
box.innerHTML=`<svg role="img" aria-label="Interactive diagram"></svg><div class="out" aria-live="off"></div><div class="ctl">${v.c.map((c,j)=>c.btn?'':c.opts?`<div class="seg" style="grid-column:1/-1">${c.opts.map(o=>`<button data-k="${c.k}" data-v="${o[0]}">${both(o[1])}</button>`).join('')}</div>`:`<label for="c-${c.k}"><span class="v" id="v-${c.k}"></span><span class="in">${T(c.l)}</span><input id="c-${c.k}" type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.val}"></label>`).join('')}</div><div class="seg" style="margin-top:12px">${v.play?`<button class="pri" id="play"></button>`:''}${v.c.map((c,j)=>c.btn?`<button data-b="${j}">${T(c.btn)}</button>`:'').join('')}${v.c.some(c=>c.k)||v.drag&&!v.c.length?`<button id="rs">${T(['កំណត់ឡើងវិញ','Reset'])}</button>`:''}</div>`;
const svg=box.querySelector('svg'),out=box.querySelector('.out');let P;
const draw=()=>{const r=v.d(s);P=r[0];svg.setAttribute('viewBox',`0 0 ${P.w} ${rd(P.h)}`);svg.innerHTML=P.s;out.innerHTML=T(r[1]);v.c.forEach(c=>{if(c.min!=null){const e=document.getElementById('c-'+c.k);if(e){if(+e.value!=s[c.k])e.value=s[c.k];fill(e);document.getElementById('v-'+c.k).textContent=rd(s[c.k])}}});box.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',s[b.dataset.k]==b.dataset.v));after&&after(s)};
v.c.forEach(c=>{if(c.min!=null)document.getElementById('c-'+c.k).oninput=e=>{stop();lab();s[c.k]=+e.target.value;draw()}});
box.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{s[b.dataset.k]=b.dataset.v;draw()});box.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{v.c[b.dataset.b].f(s);draw()});
const rs=box.querySelector('#rs');if(rs)rs.onclick=()=>{stop();lab();Object.assign(s,v.init?JSON.parse(JSON.stringify(v.init)):{});v.c.forEach(c=>c.k&&(s[c.k]=c.val));draw()};
const pb=box.querySelector('#play'),lab=()=>{if(pb)pb.innerHTML=T(timer?['❚❚ ផ្អាក','❚❚ Pause']:['▶ ចាក់ចលនា','▶ Play'])};lab();
if(pb)pb.onclick=()=>{if(timer){stop();return lab()}const c=v.c.find(c=>c.k==v.play),n=Math.round((c.max-c.min)/c.step),q=Math.max(1,Math.round(n/90)),ms=n<20?600:n<60?90:50,dir=v.back?-1:1,a=v.back?c.max:c.min,z=v.back?c.min:c.max;s[c.k]=a;draw();timer=setInterval(()=>{if(!svg.isConnected)return stop();const x=rd(s[c.k]+dir*c.step*q,4);s[c.k]=dir>0?Math.min(x,z):Math.max(x,z);const w=s[c.k];draw();if(w==z){stop();lab()}},ms);lab()};
if(v.drag){let h=null;const mv=e=>{const b=svg.getBoundingClientRect();v.drag(h,...P.inv((e.clientX-b.left)/b.width*P.w,(e.clientY-b.top)/b.height*P.h),s);draw()};svg.onpointerdown=e=>{const t=e.target.closest('[data-h]');if(!t)return;h=t.dataset.h;svg.setPointerCapture(e.pointerId);e.preventDefault()};svg.onpointermove=e=>h!=null&&mv(e);svg.onpointerup=svg.onpointercancel=()=>h=null}
draw();draw.set=o=>{stop();Object.assign(s,o);draw()};return draw}

function quiz(box,pool,n,key,again){let k=0,ok=0,log=[],q;const flower=()=>bars(n,i=>log[i]==null?'':log[i]?'y':'x');
const ask=()=>{const l=pool(k);q=l.g(n==5?k:undefined);box.innerHTML=`<div class="qz"><div class="qp"><span id="fw">${flower()}</span><span class="in">${T([`សំណួរទី ${kn(k+1)} ក្នុង ${kn(n)}`,`Question ${k+1} of ${n}`])}</span></div>${q.pic||''}<div class="q">${T(q.q)}</div><div class="ch">${q.c.map((c,j)=>`<button data-j="${j}">${rich(c)}</button>`).join('')}</div>${q.h=q.h||l.h,q.h?`<button class="hint" id="hint">${T(['តម្រុយ','Hint'])}</button>`:''}<div id="fb" aria-live="polite"></div></div>`;const hb=box.querySelector('#hint');if(hb)hb.onclick=()=>{hb.outerHTML=`<div class="say"><p>${md(q.h)}</p></div>`};
box.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const good=q.c[b.dataset.j]==q.a,why=!good&&q.y&&q.y[q.c[b.dataset.j]];const hx=box.querySelector('#hint');if(hx)hx.remove();log[k]=good;ok+=good;box.querySelectorAll('[data-j]').forEach(x=>{x.disabled=true;if(q.c[x.dataset.j]==q.a)x.classList.add('good')});if(!good)b.classList.add('bad');box.querySelector('#fw').innerHTML=flower();
box.querySelector('#fb').innerHTML=`<div class="ex ${good?'':'no'}"><b class="in">${T(good?['ត្រឹមត្រូវ!','Correct!']:['មិនទាន់ត្រូវទេ។ មើលដំណោះស្រាយ៖','Not yet. Look at the solution:'])}</b>${why?`<p>${md(why)}</p>`:''}<div>${T(q.s)}</div>${good||n==5?'':`<a href="#${l.id}">${T(l.t)}</a>`}</div><button class="pri" id="nx">${T(k+1<n?['សំណួរបន្ទាប់','Next question']:['មើលលទ្ធផល','See result'])}</button>`;const x=box.querySelector('#nx');x.onclick=()=>{k++;k<n?ask():end()};x.focus({preventScroll:true})})};
const end=()=>{setScore(key,Math.max(store.s[key]||0,ok));const p=ok/n;box.innerHTML=`<div class="qz"><div class="res">${flower()}<div class="big">${num(ok)}/${num(n)}</div></div><p>${T(p>=.8?['ល្អណាស់! អ្នកយល់មេរៀននេះហើយ។','Very good! You understand this.']:p>=.5?['ជិតដល់ហើយ។ សាកម្តងទៀត ដើម្បីបាន ៤ ក្នុង ៥។','Almost there. Try again to reach 4 out of 5.']:['កុំបារម្ភ។ ត្រឡប់ទៅមើលរូប និងឧទាហរណ៍ រួចសាកម្តងទៀត។','No worries. Go back to the diagram and the example, then try again.'])}</p><button class="pri" id="ag">${T(['សំណួរថ្មី','New questions'])}</button></div>`;box.querySelector('#ag').onclick=again};ask()}

// What the colours of the diagram mean, shown above it
const key=l=>l.see&&l.see.length?`<div class="see"><b>${T(['របៀបមើលរូប','How to read the picture'])}</b><ul>${l.see.map(([c,p])=>`<li><i>${[...c].map(x=>`<u class="${x}"></u>`).join('')}</i><div>${T(p)}</div></li>`).join('')}</ul></div>`:'';
// Bold in lesson text: **word**
const md=p=>T(p).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const pager=(L,j,nx)=>`<nav class="pn">${j?`<a href="#${L[j-1].id}">${icon('back')}<div>${T(L[j-1].t)}</div></a>`:''}${nx?`<a class="nx" href="#${nx.id}"><div>${T(nx.t)}</div>${icon('next')}</a>`:''}</nav>`;

/* A chapter with the text of the textbook, then five practice questions made by the app */
function bookView(l){const L=by(l.grade),j=L.indexOf(l),nx=LESSONS[LESSONS.indexOf(l)+1],nums=l.bk.filter(b=>b[0]=='h1').map(b=>b[1]);
app.innerHTML=`${head(l.grade,l.t,1)}
<div class="w"><div class="flow txb"><div class="toc"><span class="src">${T([`មេរៀនទី ${kn(l.n)}`,`Chapter ${l.n}`])}</span>${nums.map(n=>`<button data-s="s${n}">${n}</button>`).join('')}${l.bk.some(b=>b[0]=='q')?`<button data-s="sq">${T(['លំហាត់','Exercises'])}</button>`:''}</div>
${bookHtml(l)}
<section>${H('សាកសមត្ថភាព ៥ សំណួរ','Test yourself, 5 questions')}<div id="quiz"></div></section></div>
${pager(L,j,nx)}</div>`;
app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.s).scrollIntoView({behavior:'smooth'}));
const go=()=>quiz(document.getElementById('quiz'),()=>l,5,l.id,go);go();redraw=()=>bookView(l)}

/* Clear lesson: story, idea, guided diagram, formula, example with reasons, practice from easy to hard */
function clearView(l){const L=by(l.grade),j=L.indexOf(l),nx=LESSONS[LESSONS.indexOf(l)+1],e=l.e,$=i=>document.getElementById(i),P=a=>a.map(p=>`<p>${md(p)}</p>`).join('');
app.innerHTML=`${head(l.grade,l.t,1)}
<div class="w"><div class="flow"><section>${H('គិតមើលសិន','Think about it')}<div class="story">${l.o.pic?'<div id="opic"></div>':''}<p>${md(l.o.p)}</p><p class="ask">${md(l.o.q)}</p><div class="opts">${l.o.c.map((c,i)=>`<button data-o="${i}">${T(c[0])}</button>`).join('')}</div><div id="osay" aria-live="polite"></div></div></section>
<section>${H('យល់ពីគំនិត','The idea')}${P(l.i)}</section>
${l.def?`<section class="def">${H('និយមន័យ','Definition')}<p>${md(l.def.d)}</p><dl>${l.def.w.map(w=>`<div><dt>${md(w[0])}</dt><dd>${md(w[1])}</dd></div>`).join('')}</dl><p class="eg"><b>${T(['ឧទាហរណ៍៖','Example:'])}</b> ${md(l.def.x)}</p></section>`:''}
${l.grade==7?'':`<section>${H('សាកដោយខ្លួនឯង','Try it yourself')}<div class="guide" id="guide" aria-live="polite"></div><div class="stage">${key(l)}<div id="viz"></div></div></section>`}
${l.m?`<section>${H(...l.m.t)}${P(l.m.p)}</section>`:''}
<section>${H('រូបមន្ត','The formula')}${l.f.map((f,i)=>`<div class="fx">${fx(f,R`\displaystyle `)}</div><p class="mean">${md(l.fm[i])}</p>`).join('')}${l.fo?`<p class="fo">${md(l.fo)}</p>`:''}</section>
<section>${H('ឧទាហរណ៍ មួយជំហានម្តងៗ','Example, step by step')}<p><b>${T(e.q)}</b></p><ol class="st" id="st"></ol><button id="step"></button></section>
<section>${l.h?H('លំហាត់អនុវត្ត','Practice'):H('លំហាត់ ពីងាយទៅពិបាក','Practice, easy to hard')}<div id="quiz"></div></section>
</div>
${pager(L,j,nx)}</div>`;
const story=()=>{if(l.o.pic)$('opic').innerHTML=l.o.pic()};story();
app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const c=l.o.c[b.dataset.o];b.classList.add(c[2]?'good':'no');$('osay').innerHTML=`<div class="say ${c[2]?'ok':''}"><p>${md(c[1])}</p></div>`;if(c[2])app.querySelectorAll('[data-o]').forEach(x=>x.disabled=true)});
let k=0,ok=false,draw;
const fits=(d,s)=>d.ok?d.ok(s):Object.keys(d.set).every(x=>String(s[x])==String(d.set[x]));
const guide=()=>{const d=l.d[k];if(!l.d.length){$('guide').innerHTML=`<p>${md(l.y)}</p>`;return}$('guide').innerHTML=d?`<div class="n">${T([`ជំហាន ${kn(k+1)} ក្នុង ${kn(l.d.length)}`,`Step ${k+1} of ${l.d.length}`])}</div><p>${md(d.t)}</p>${ok?`<div class="say ok"><p>${md(d.say)}</p></div><button class="pri" id="gn">${T(['បន្ត','Continue'])}</button>`:`<div class="seg"><button id="gs">${T(['បង្ហាញខ្ញុំ','Show me'])}</button></div>`}`:`<p><b>${T(['ល្អណាស់! ឥឡូវផ្លាស់លេខតាមចិត្ត ហើយមើលអ្វីកើតឡើង។','Well done! Now change the numbers as you like and see what happens.'])}</b></p>`;
if($('gn'))$('gn').onclick=()=>{k++;ok=false;guide()};if($('gs'))$('gs').onclick=()=>draw.set(d.set)};
if(l.grade!=7)draw=visual($('viz'),l.v,s=>{const d=l.d[k];if(d&&!ok&&fits(d,s)){ok=true;guide()}});if(draw&&!ok)guide();
let n=1;const show=()=>{$('st').innerHTML=e.s.slice(0,n).map(x=>`<li>${T(x[0])}<div class="why">${md(x[1])}</div></li>`).join('');$('step').innerHTML=T(['បង្ហាញជំហានបន្ទាប់','Show next step']);$('step').hidden=n>=e.s.length};$('step').onclick=()=>{n++;show()};show();
const go=()=>quiz($('quiz'),()=>l,5,l.id,go);go();redraw=()=>{story();draw&&draw()}}

// The clear text of each grade is in clear-g7.js … clear-g12.js and loads the first time a lesson of that grade opens.
const loaded={};window.CLEAR=o=>LESSONS.forEach(l=>o[l.id]&&Object.assign(l,o[l.id]));
const need=(g,go)=>{if(loaded[g])return go();if(window.kmLoad)return kmLoad(`clear-g${g}.js`,()=>{loaded[g]=1;go()});const s=document.createElement('script');s.src=`clear-g${g}.js`;s.onload=s.onerror=()=>{loaded[g]=1;go()};document.head.append(s)};
function lessonView(l){if(l.bk)return bookView(l);if(!l.o&&!loaded[l.grade])return need(l.grade,()=>{if(location.hash.slice(1)==l.id)lessonView(l)});if(l.o)return clearView(l);const L=by(l.grade),j=L.indexOf(l),nx=LESSONS[LESSONS.indexOf(l)+1],e=l.e;
app.innerHTML=`${head(l.grade,l.t,1)}
<div class="w"><div class="two"><div><section>${H('យល់ពីគំនិត','The idea')}${l.i.map(p=>`<p>${T(p)}</p>`).join('')}</section><section style="padding-top:0">${H('រូបមន្ត','Formulas')}${l.f.map(f=>`<div class="fx">${fx(f,R`\displaystyle `)}</div>`).join('')}</section></div>
${l.grade==7?'':`<section class="viz">${H('សាកដោយខ្លួនឯង','Explore')}<div class="stage">${key(l)}<div id="viz"></div><div class="try">${lotus(l.grade,()=>'f')}<div><b class="in">${T(['សាកល្បង','Try this'])}</b>${T(l.y)}</div></div></div></section>`}</div>
<div class="two"><section>${H('ឧទាហរណ៍','Worked example')}<p><b>${T(e.q)}</b></p><ol class="st" id="st"></ol><button id="step"></button></section>
<section>${H('លំហាត់អនុវត្ត','Practice')}<div id="quiz"></div></section></div>

<nav class="pn">${j?`<a href="#${L[j-1].id}">${icon('back')}<div>${T(L[j-1].t)}</div></a>`:''}${nx?`<a class="nx" href="#${nx.id}"><div>${T(nx.t)}</div>${icon('next')}</a>`:''}</nav></div>`;
const draw=l.grade==7?()=>{}:visual(document.getElementById('viz'),l.v);let n=1;const st=document.getElementById('st'),b=document.getElementById('step'),show=()=>{st.innerHTML=e.s.slice(0,n).map(x=>`<li>${T(x)}</li>`).join('');b.innerHTML=T(['បង្ហាញជំហានបន្ទាប់','Show next step']);b.hidden=n>=e.s.length};b.onclick=()=>{n++;show()};show();
const go=()=>quiz(document.getElementById('quiz'),()=>l,5,l.id,go);go();redraw=draw}

function test(g){app.innerHTML=`${head(g,[`តេស្តចម្រុះ ថ្នាក់ទី${kn(g)}`,`Grade ${g} mixed test`],1)}<section class="w"><div id="quiz"></div></section>`;const go=()=>{const o=by(g).sort(()=>Math.random()-.5);quiz(document.getElementById('quiz'),k=>o[k%o.length],10,'t'+g,go)};go();redraw=()=>{}}
function formulas(){app.innerHTML=`${head(0,['តារាងរូបមន្ត','Formula sheet'])}<div class="w">${grades.map(g=>`<section data-g="${g}"><div class="gh">${lotus(g,()=>'f')}${H(`ថ្នាក់ទី${kn(g)}`,`Grade ${g}`)}</div><div class="fl">${by(g).map(l=>`<div><a href="#${l.id}">${T(l.t)}</a>${l.f.map(f=>`<div class="fx">${fx(f)}</div>`).join('')}</div>`).join('')}</div></section>`).join('')}</div>`;redraw=()=>{}}
function words(){const seen=new Set(),A=LESSONS.flatMap(l=>l.w.map(w=>[...w,l])).filter(w=>!seen.has(w[0])&&seen.add(w[0]));app.innerHTML=`${head(0,['វាក្យសព្ទគណិតវិទ្យា','Math words, Khmer–English'])}<section class="w"><label for="find">${T([`ស្វែងរកក្នុង ${kn(A.length)} ពាក្យ`,`Search ${A.length} words`])}</label><input id="find" type="search" autocomplete="off"><table id="tb"></table></section>`;
const f=document.getElementById('find'),show=()=>{const q=f.value.trim().toLowerCase(),r=A.filter(w=>(w[0]+' '+w[1]).toLowerCase().includes(q));document.getElementById('tb').innerHTML=r.map(w=>`<tr><td lang="km"><b>${w[0]}</b></td><td lang="en">${w[1]}</td><td data-g="${w[2].grade}"><a class="gd" href="#${w[2].id}" aria-label="Grade ${w[2].grade}">${num(w[2].grade)}</a></td></tr>`).join('')||`<tr><td>${T(['រកមិនឃើញ','No match'])}</td></tr>`};f.oninput=show;show();redraw=show}
function exam(g){const P=examPaper(g),tot=P.reduce((a,x)=>a+x.p,0),mk={};let t0=0,sec=0;
app.innerHTML=`${head(g,[`វិញ្ញាសាសាកល្បង ថ្នាក់ទី${kn(g)}`,`Grade ${g} practice exam`],1)}<div class="w"><section><p>${T([`លំហាត់ ${kn(P.length)} សរុប ${kn(tot)} ពិន្ទុ។ ធ្វើលើក្រដាស រួចបើកដំណោះស្រាយ និងដាក់ពិន្ទុខ្លួនឯង។ ពិន្ទុនេះសម្រាប់ហាត់ មិនមែនជាទម្រង់ផ្លូវការទេ។`,`${P.length} problems, ${tot} points. Work on paper, then open each solution and mark yourself. The points are for practice, not an official format.`])}</p><div class="row" style="display:flex;gap:12px;padding-block:4px 0"><button class="pri" id="tm">${T(['ចាប់ផ្តើមម៉ោង','Start timer'])}</button><b id="clk" style="font-size:22px">0:00</b><button id="np">${T(['វិញ្ញាសាថ្មី','New exam'])}</button></div></section>${P.map((x,i)=>{const l=LESSONS.find(z=>z.id==x.l);return`<section class="xp"><h2>${T([`លំហាត់ទី ${kn(i+1)}`,`Problem ${i+1}`])}<span class="en" style="margin-left:8px">(${x.p})</span></h2><p>${T(x.q)}</p><ol class="st">${x.a.map(a=>`<li>${T(a)}</li>`).join('')}</ol><button data-so="${i}">${T(['មើលដំណោះស្រាយ','Show solution'])}</button><div id="so${i}" hidden><div class="ex"><ol class="st">${x.s.map(a=>`<li>${T(a)}</li>`).join('')}</ol><a href="#${l.id}">${T(l.t)}</a></div><div class="seg">${[[0,'មិនបាន','Not yet'],[.5,'បានខ្លះ','Partly'],[1,'បានត្រូវ','Correct']].map(([v,k,e])=>`<button data-mk="${i}" data-v="${v}">${T([k,e])}</button>`).join('')}</div></div></section>`}).join('')}<section><div class="big" id="tot">0/${tot}</div></section></div>`;
const $=i=>document.getElementById(i),sh=()=>$('clk').textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
$('tm').onclick=()=>{if(timer){stop();sec=Math.floor((Date.now()-t0)/1000)}else{t0=Date.now()-sec*1000;timer=setInterval(()=>{if(!$('clk'))return stop();sec=Math.floor((Date.now()-t0)/1000);sh()},500)}$('tm').innerHTML=T(timer?['ផ្អាកម៉ោង','Pause timer']:['បន្តម៉ោង','Resume timer'])};$('np').onclick=()=>{stop();exam(g);scrollTo(0,0)};
app.querySelectorAll('[data-so]').forEach(b=>b.onclick=()=>{$('so'+b.dataset.so).hidden=false;b.hidden=true});
app.querySelectorAll('[data-mk]').forEach(b=>b.onclick=()=>{mk[b.dataset.mk]=+b.dataset.v;app.querySelectorAll(`[data-mk="${b.dataset.mk}"]`).forEach(x=>x.setAttribute('aria-pressed',x==b));const s=rd(P.reduce((a,x,i)=>a+(mk[i]||0)*x.p,0),1);$('tot').textContent=`${s}/${tot}`;if(Object.keys(mk).length==P.length)setScore('x'+g,Math.max(store.s['x'+g]||0,Math.round(s/tot*100)))});redraw=()=>{}}
function book(){app.innerHTML=`${head(0,['មេរៀនតាមសៀវភៅពុម្ព','Lessons by textbook chapter'])}<div class="w"><section>${BOOKS.map(b=>`<details data-g="${b.g}"${b.g==store.g?' open':''}><summary>${lotus(b.g,()=>'f')}<div>${T(b.t)}</div>${icon('next')}</summary><table>${b.e.map(e=>`<tr><td style="width:3.2em"><b>${e.n}</b></td><td><span class="km" lang="km">${e.t}</span>${e.l.map(i=>{const l=LESSONS.find(x=>x.id==i);return`<div><a href="#${i}" class="in">${T(l.grade==b.g?l.t:[l.t[0]+` (ថ្នាក់ទី${kn(l.grade)})`,l.t[1]+` (grade ${l.grade})`])}</a></div>`}).join('')}</td></tr>`).join('')}</table></details>`).join('')}</section></div>`;redraw=()=>{}}
/* The answer of the exercise solver: Markdown with LaTeX. Everything is escaped first, so an answer can never add HTML. */
let solution={};
const mdown=src=>{const keep=[],esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'),put=(s,d)=>{let h;try{h=0;s=s.trim();
// A long line of a calculation may break before the next =; what only works as a block (align, tag) stays one.
if(d)try{h=katex.renderToString('\\displaystyle '+s,{strict:false})}catch(e){}
h=h||katex.renderToString(s,{displayMode:!!d,throwOnError:false,strict:false})}catch(e){h=esc(s)}keep.push(d?`<div class="dm">${h}</div>`:h);return`\u0001${keep.length-1}\u0002`};
let t=String(src).replace(/\r/g,'').replace(/\\\[([\s\S]+?)\\\]/g,'$$$$$1$$$$').replace(/\\\((.+?)\\\)/g,'$$$1$$').replace(/\$\$([\s\S]+?)\$\$/g,(m,s)=>`\n${put(s,1)}\n`).replace(/\$([^$\n]+?)\$/g,(m,s)=>put(s,0));t=esc(t);
const line=s=>s.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'$1'),out=[];let list=0,tab=[];
const endList=()=>{if(list)out.push(`</${list}>`);list=0},endTab=()=>{if(!tab.length)return;const R=tab.filter(r=>!/^[\s|:-]+$/.test(r)).map(r=>r.replace(/^\s*\||\|\s*$/g,'').split('|'));out.push(`<div class="fg"><table class="tab">${R.map((r,i)=>`<tr>${r.map(c=>i?`<td>${line(c.trim())}</td>`:`<th>${line(c.trim())}</th>`).join('')}</tr>`).join('')}</table></div>`);tab=[]};
for(const raw of t.split('\n')){const l=raw.trim();if(/^\|.*\|$/.test(l)){endList();tab.push(l);continue}endTab();if(!l)continue;let m;
if(m=l.match(/^#{1,6}\s+(.*)/)){endList();out.push(`<h3>${line(m[1])}</h3>`)}else if(m=l.match(/^[-*•]\s+(.*)/)){if(list!='ul'){endList();out.push('<ul>');list='ul'}out.push(`<li>${line(m[1])}</li>`)}else if(/^(-{3,}|\*{3,})$/.test(l)){endList()}
else if(m=l.match(/^&gt;\s?(.*)/)){endList();out.push(`<p class="nt">${line(m[1])}</p>`)}else{if(!/^\u0001\d+\u0002$/.test(l)||!list)endList();out.push(/^\u0001\d+\u0002$/.test(l)?l:`<p>${line(l)}</p>`)}}
endTab();endList();return out.join('').replace(/\u0001(\d+)\u0002/g,(m,i)=>keep[i])};
function solved(){app.innerHTML=`${head(0,['ដំណោះស្រាយ','Solution'])}<div class="w"><div class="flow txb sol">${solution.q?`<div class="sq">${mdown(solution.q)}</div>`:''}${mdown(solution.a||'')}<p class="src">${T(['ចម្លើយអាចមានកំហុស។ សូមផ្ទៀងផ្ទាត់ជាមួយគ្រូ ឬសៀវភៅ។','Answers can be wrong. Check with your teacher or the book.'])}</p></div></div>`;redraw=()=>{}}
const tell=m=>{try{window.KMathApp&&window.KMathApp.postMessage(JSON.stringify(m))}catch(e){}};
function route(){stop();const h=location.hash.slice(1),l=LESSONS.find(x=>x.id==h),g=h.match(/^(test-)?g(\d+)$/);if(l)lessonView(l);else if(g&&by(+g[2]).length)g[1]?test(+g[2]):home(+g[2]);else if(h=='formulas')formulas();else if(h=='words')words();else if(h=='book')book();else if(h=='solve')solved();else if(/^exam-g(9|12)$/.test(h))exam(+h.slice(6));else home();
const y=scrollY;if(g&&!g[1]&&route.on)route.on=='h'?scrollTo(0,y):document.querySelector('.lh').scrollIntoView();else scrollTo(0,0);route.on=document.querySelector('.hero')?'h':1}
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(root.classList.contains('embed')&&(/^g\d+$/.test(h)||h=='home'||!h))return tell({type:'close'});route();tell({type:'page',id:h})});
// Used by the mobile app: open one page without the site header, with the app's language, theme and scores.
/* Places for the app's native ads, between two parts of a textbook lesson. The app draws the ad over the empty place;
   here we choose where, say when one is near, and report where it is. Never beside a "show answer" button or the quiz. */
const ads=(()=>{let list=[],see,flat2;
// Where an element really is. Inside enlarged text (CSS zoom) Safari's engine leaves the enlargement out; Chrome's does not.
const at=e=>{if(flat2===undefined){const t=document.createElement('div');t.style.cssText='position:absolute;zoom:2;width:10px;height:1px';root.append(t);flat2=t.getBoundingClientRect().width<15;t.remove()}
let k=1;if(flat2)for(let n=e;n&&n.nodeType==1;n=n.parentNode)k*=+getComputedStyle(n).zoom||1;const r=e.getBoundingClientRect();const Y=v=>(v+scrollY)*k-scrollY;return{left:(r.left+scrollX)*k-scrollX,top:Y(r.top),bottom:Y(r.bottom),width:r.width*k,height:r.height*k}};
const report=()=>{const flat=!window.visualViewport||visualViewport.scale<1.02;for(const s of list){if(!s.h)continue;const r=at(s.e);tell({type:'ad',id:s.id,x:r.left+scrollX,y:r.top+scrollY,w:r.width,show:flat&&r.height>0})}};
// The place opens only while it is off the screen, so the text a student is reading never jumps.
const grow=()=>{for(const s of list){if(!s.want||s.h)continue;const r=at(s.e),above=r.bottom<0;if(!above&&r.top<innerHeight)continue;
s.h=s.want;s.e.className='ad on';s.e.style.height=s.want+'px';const k=at(s.e).height;if(Math.abs(k-s.want)>1)s.e.style.height=s.want*s.want/k+'px';
if(above){const d=at(s.e).bottom-r.bottom;if(Math.abs(d)>1)scrollBy({top:d,behavior:'instant'})}report()}};
new ResizeObserver(report).observe(document.body);addEventListener('scroll',grow,{passive:true});window.visualViewport&&visualViewport.addEventListener('resize',report);
return{clear(){see&&see.disconnect();list.forEach(s=>s.e.remove());list=[]},
start({max,screens}){this.clear();const box=document.querySelector('.txb');if(!box||!max)return;let last=at(box).top;
see=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;see.unobserve(e.target);const s=list.find(x=>x.e==e.target);if(s)tell({type:'adwant',id:s.id,w:at(s.e).width})}),{rootMargin:'1400px 0px'});
for(const h of box.querySelectorAll(':scope>h2.b1,:scope>h3,:scope>.l-ex,:scope>.l-model,:scope>.l-do')){if(list.length>=max)break;const y=at(h).top,p=h.previousElementSibling;if(y-last<screens*innerHeight||!p||/^(H\d|DETAILS)$/.test(p.tagName)||p.classList.contains('lb')||p.querySelector(':scope>details:last-child'))continue;
const e=document.createElement('div');e.className='ad';h.before(e);list.push({e,id:'a'+list.length+'-'+Date.now()});last=y}
list.forEach(s=>see.observe(s.e))},
ready(id,h){const s=list.find(x=>x.id==id);if(s){s.want=h;grow()}}}})();
window.KMath={ads:o=>ads.start(o),adReady:(i,h)=>ads.ready(i,h),open(o){root.classList.add('embed');if(o.theme)root.dataset.theme=o.theme;store.s=o.scores||{};solution=o.solution||{};setLang(o.lang);const h='#'+o.page;if(location.hash==h)route();else{let ok=1;try{history.replaceState(null,'',h)}catch(e){ok=0}ok?route():location.replace(h)}tell({type:'ready'})},lang:l=>setLang(l)};
root.dataset.l=store.l=store.l=='en'?'en':'km';route();setLang(store.l);
}
