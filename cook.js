const got={},S2={mode:null,i:0,n:0,p:0,ang:0,fire:0,done:0};
const goal=t=>$('goal').innerHTML='<span class="t">'+t+'</span>';
const thing=(px,pz,n,go)=>things.push({f:0,x:X(px),z:Z(pz),get n(){return n()},go});
function next(){goal(!got.pot?'Get the pot from the cabinet':!got.meat?'Get chicken from the fridge':!got.wash?'Wash your hands at the sink':!got.chop?'Chop at the dining table':!S2.done?'Cook tinola at the stove':'Tinola is ready. Head out any time')}
/* house details */
for(const x of[282,330,400,450,530]){box(.02,.7,.02,0x5c3a1e,X(x+22),.45,Z(223));box(.14,.04,.04,0xdddddd,X(x),.7,Z(227))}
for(const[px,c]of[[282,0xc96f4a],[548,0xc96f4a]])box(.2,.25,.2,c,X(px),1.02,Z(175));
for(const[px,pz,f]of[[456,460,0],[220,570,0],[200,280,1],[600,260,1],[220,660,1]]){box(.03,.4,.03,0x333333,X(px),f*H+H-.2,Z(pz));box(.45,.18,.45,0xfff1c2,X(px),f*H+H-.48,Z(pz)).material.emissive.set(0x665522)}
for(const z of[465,590])box(.06,1.6,.22,0x2a9d8f,X(118),1.5,Z(z));
box(.9,.02,.5,0xb5563c,X(340),.06,Z(815));box(.06,.5,.5,0xffffff,X(116),1.9,Z(400));box(.07,.2,.03,0x222222,X(117),1.98,Z(400));
for(let i=0;i<14;i++)box(.08,.3+i%3*.06,.2,[0xe63946,0x457b9d,0xffb000][i%3],X(120+i*8),H+1.45,Z(770-320));
for(const px of[415,500])box(.2,.02,.2,0xffffff,X(px),.74,Z(427));
/* stove, pot, flame */
const pot3=new T.Group();pot3.position.set(X(475),.98,Z(188));sc.add(pot3);pot3.visible=false;box(.34,.24,.34,0x9aa5b1,0,.14,0,pot3);box(.5,.04,.06,0x222222,0,.22,0,pot3);
const flame=new T.Group();flame.position.copy(pot3.position);sc.add(flame);flame.visible=false;
for(let i=0;i<8;i++){const m=new T.Mesh(new T.ConeGeometry(.04,.13,5),new T.MeshBasicMaterial({color:i%2?0x2f8cff:0xff8c1a}));m.position.set(Math.cos(i*.785)*.21,.05,Math.sin(i*.785)*.21);flame.add(m)}
const led=box(.07,.07,.03,0x444444,X(475),.8,Z(228));
thing(300,225,()=>got.pot?'Cabinet':'Cabinet: take pot',()=>{got.pot=1;say('You took the pot');next()});
thing(505,290,()=>got.meat?'Fridge':'Fridge: take chicken',()=>{got.meat=1;say('Chicken thighs in hand');next()});
thing(370,215,()=>'Sink: wash hands',()=>{if(!washT){washT=3.5;say('Washing hands...')}});
thing(456,427,()=>'Table: chop',()=>got.meat?open2('chop'):say('Get the chicken first'));
thing(475,222,()=>'Stove: cook',()=>got.chop&&got.pot?(pot3.visible=true,open2('cook')):say(got.pot?'Chop the ingredients first':'You need the pot'));
/* TV: sheep jumping a fence */
const tc=document.createElement('canvas');tc.width=256;tc.height=128;const tg=tc.getContext('2d'),tex=new T.CanvasTexture(tc);
const screen=new T.Mesh(new T.PlaneGeometry(1.5,.68),new T.MeshBasicMaterial({map:tex}));screen.position.set(X(135)+.05,1.05,Z(567));screen.rotation.y=Math.PI/2;screen.visible=false;sc.add(screen);
thing(150,567,()=>'TV',()=>screen.visible=!screen.visible);
function sheep(t){const g=tg;g.fillStyle='#9fdcff';g.fillRect(0,0,256,128);g.fillStyle='#69b34c';g.fillRect(0,95,256,33);g.fillStyle='#8b5a2b';for(const x of[112,128,144])g.fillRect(x,70,6,34);g.fillRect(108,78,46,5);
for(let k=0;k<2;k++){const u=(t/3+k/2)%1,x=u*300-22,y=92-(Math.abs(x-130)<60?Math.cos((x-130)/60*1.57)*42:0);g.fillStyle='#fff';for(const[a,b]of[[0,0],[10,-5],[20,0],[10,4]]){g.beginPath();g.arc(x+a,y+b,9,0,7);g.fill()}g.fillStyle='#333';g.fillRect(x+25,y-9,11,11);g.fillRect(x+2,y+8,3,9);g.fillRect(x+17,y+8,3,9)}tex.needsUpdate=true}
/* 2D mode */
const ui=document.createElement('div');ui.style.cssText='position:fixed;inset:0;z-index:5;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;background:#14213d';
ui.innerHTML='<h2 id="t2"></h2><canvas id="c2" width="360" height="400" style="width:100%;max-width:360px;touch-action:none"></canvas><button class="btn" id="act"></button><button class="btn" id="back" style="background:#fff">Back to house</button>';document.body.append(ui);
const c=$('c2'),g=c.getContext('2d');
const FOOD=[['chicken','#f4c2b0'],['ginger','#d9a441'],['onion','#f3ecd9'],['garlic','#fff3c4'],['sayote','#a8d66d']];
const STEPS=[['Turn on the stove','Turn on'],['Add ginger, onion, garlic','Add spices',[1,2,3]],['Stir in circles','',0],['Add the chopped chicken','Add chicken',[0]],['Stir until the chicken turns white','',0],['Season with patis','Add patis'],['Pour in water','Add water'],['Add sayote','Add sayote',[4]],['Let it simmer',''],['Add malunggay leaves','Add malunggay'],['Stir it in','',0],['Turn off the stove','Turn off']];
let inPot=[];
function open2(m){S2.mode=m;mv=lk=null;for(const k in keys)keys[k]=0;ui.style.display='flex';draw()}
$('back').onclick=()=>{S2.mode=null;ui.style.display='none';next()};
$('act').onclick=()=>{if(S2.mode!='cook'||S2.done)return;const st=STEPS[S2.i];if(!st[1])return;if(S2.i==0)S2.fire=1;if(st[2])inPot.push(...st[2]);S2.i++;if(S2.i==STEPS.length){S2.fire=0;S2.done=1}draw()};
let last2;
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);last2=[e.clientX,e.clientY];
if(S2.mode=='chop'&&!got.chop){if(++S2.n>=5){S2.n=0;if(++S2.i>=5){got.chop=1;S2.i=0}}}draw()};
c.onpointermove=e=>{if(!e.buttons||!last2)return;const d=Math.hypot(e.clientX-last2[0],e.clientY-last2[1]);last2=[e.clientX,e.clientY];
if(S2.mode=='cook'&&STEPS[S2.i]&&STEPS[S2.i][2]===0){S2.ang+=d/70;S2.p+=d/12;if(S2.p>=100){S2.p=0;S2.i++}}};
c.width=720;c.height=800;
const E=(x,y,rx,ry,col,a=0)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,rx,ry,a,0,7);g.fill()};
const Q=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
const RG=(x,y,r,...s)=>{const q=g.createRadialGradient(x-r*.3,y-r*.3,0,x,y,r);s.forEach((k,i)=>q.addColorStop(i/(s.length-1),k));return q};
const rnd=i=>{const v=Math.sin(i*91.7)*4375.5;return v-Math.floor(v)};
const line=(col,w,f)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();f();g.stroke()};
function blob(r,col,seed){g.fillStyle=col;g.beginPath();for(let i=0;i<=10;i++){const a=i/10*6.283,k=r*(.82+rnd(seed+i%10)*.3),x=Math.cos(a)*k*1.15,y=Math.sin(a)*k*.85;i?g.quadraticCurveTo(Math.cos(a-.31)*k*1.3,Math.sin(a-.31)*k,x,y):g.moveTo(x,y)}g.fill()}
/* one ingredient: type, position, size, angle, cooked, seed */
function food(f,x,y,s,a,ck,i=1){g.save();g.translate(x,y);g.rotate(a);g.scale(s/30,s/30);
if(f==0){blob(30,RG(0,0,40,ck?'#fbf0da':'#ffe0d6',ck?'#e4c48e':'#f0b3a6',ck?'#b98748':'#cf8379'),i);for(let k=0;k<14;k++)E(rnd(i+k)*40-20,rnd(k+i*3)*28-14,1.2,1,ck?'#a9743466':'#fff8');line('#ffffff77',2,()=>{g.moveTo(-18,-6);g.quadraticCurveTo(-4,-18,16,-9)})}
if(f==1){blob(28,RG(0,0,34,'#fff0ae','#e9c465','#b8894a'),i+4);for(let k=0;k<16;k++)line('#a8793677',1,()=>{const q=k*.4;g.moveTo(Math.cos(q)*8,Math.sin(q)*6);g.lineTo(Math.cos(q)*22,Math.sin(q)*16)})}
if(f==2){for(let k=0;k<4;k++)line(k%2?'#fffdf2':'#ddd3b4',5,()=>g.arc(0,8,30-k*6,3.4,6))}
if(f==3){g.fillStyle=RG(0,0,30,'#fffdf3','#f3e6c0','#cdb987');g.beginPath();g.moveTo(0,-28);g.bezierCurveTo(26,-6,22,24,0,24);g.bezierCurveTo(-22,24,-20,-6,0,-28);g.fill();line('#b9a06f88',1,()=>{g.moveTo(2,-20);g.quadraticCurveTo(10,0,5,20)})}
if(f==4){blob(30,'#6fa63f',i+9);blob(25,RG(0,0,30,'#f2fbd9','#cfe8a4','#a5cc72'),i+9);E(0,0,7,4,'#fbfae6')}
g.restore()}
function board(){const q=g.createLinearGradient(0,50,360,350);q.addColorStop(0,'#e9c184');q.addColorStop(1,'#c2894a');g.fillStyle=q;g.beginPath();g.roundRect(10,40,340,320,18);g.fill();line('#9a662f88',3,()=>g.roundRect(26,56,308,288,10));for(let i=0;i<45;i++)line(i%2?'#8a57242b':'#fff0c933',1+rnd(i)*2,()=>{const y=45+i*7;g.moveTo(14,y);g.bezierCurveTo(100,y+rnd(i)*9-4,240,y-rnd(i+2)*9+4,346,y)})}
function whole(f){if(f==0){food(0,180,200,100,.15,0,7);E(268,222,17,13,'#f4e6d3');E(271,222,9,7,'#d9a58f')}
if(f==1){for(const[x,y,r,q]of[[165,205,65,0],[222,180,38,-.7],[135,165,30,.9],[232,232,26,.4]]){E(x,y,r,r*.62,RG(x,y,r,'#e8cb8e','#c79c5c','#8f6a38'),q);line('#7d5a2c88',2,()=>g.arc(x,y,r*.45,1,2.6))}}
if(f==2){E(180,205,82,76,RG(180,205,95,'#fffaf0','#eadfc2','#bda374'));for(let k=-3;k<4;k++)line('#a88f5d66',1.5,()=>{g.moveTo(180,132);g.quadraticCurveTo(180+k*42,205,180,280)});E(180,126,9,20,'#b89a68')}
if(f==3){for(const k of[-2,2,-1,1,0])food(3,180+k*30,205+Math.abs(k)*5,70-Math.abs(k)*5,k*.22,0)}
if(f==4){g.fillStyle=RG(180,200,120,'#e3f5ad','#96c455','#4f7f28');g.beginPath();g.moveTo(180,95);g.bezierCurveTo(250,110,285,250,230,295);g.quadraticCurveTo(180,320,130,295);g.bezierCurveTo(75,250,110,110,180,95);g.fill();for(const k of[-45,0,45])line('#3f6b2066',3,()=>{g.moveTo(180,110);g.quadraticCurveTo(180+k*1.6,200,180+k*.6,295)})}}
function draw(){const t=performance.now()/1000,m=S2.mode;g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,360,400);let title='',btn='';
if(m=='chop'){title=got.chop?'Everything is chopped':'Tap to chop the '+FOOD[S2.i][0];board();
if(got.chop)[[105,135],[250,130],[180,205],[100,280],[255,285]].forEach(([x,y],f)=>{for(let k=0;k<9;k++)food(f,x+rnd(k+f*9)*70-35,y+rnd(k*3+f)*50-25,f?15:22,rnd(k+f)*6,0,k+2)});
else{const n=S2.n,w=240/(n+1);for(let k=0;k<=n;k++){g.save();g.translate((k-n/2)*11,(k%2)*n*3);g.beginPath();g.rect(60+k*w,40,w,330);g.clip();whole(S2.i);g.restore()}
const kx=n?60+n*w+(n/2-1)*11:300,q=g.createLinearGradient(kx,0,kx+26,0);q.addColorStop(0,'#f8fbff');q.addColorStop(.5,'#aab4bf');q.addColorStop(1,'#6d7783');g.fillStyle=q;g.beginPath();g.moveTo(kx,190);g.quadraticCurveTo(kx+2,75,kx+22,68);g.lineTo(kx+24,190);g.fill();g.fillStyle='#3b2416';g.beginPath();g.roundRect(kx+6,8,20,66,8);g.fill();E(kx+16,28,3,3,'#cfd6dd');E(kx+16,54,3,3,'#cfd6dd')}}
if(m=='cook'){const st=STEPS[S2.i],water=S2.i>6||S2.done,hot=S2.fire;title=S2.done?'Tinola manok is ready':st[0];btn=S2.done?'':st[1];
Q(0,0,360,400,RG(180,200,300,'#4a4f57','#24272d'));
if(hot){E(180,200,185,185,RG(180,200,185,'#ff8c1a88','#ff8c1a00'));for(let i=0;i<30;i++){const a=i/30*6.283,r=163+Math.sin(t*14+i*2)*6;E(180+Math.cos(a)*r,200+Math.sin(a)*r,15,6,'#2f8cffcc',a);E(180+Math.cos(a)*(r+9),200+Math.sin(a)*(r+9),7,3,'#ffb347cc',a)}}
for(let i=0;i<4;i++){const a=i*1.571+.785;line('#0d0e10',13,()=>{g.moveTo(180+Math.cos(a)*145,200+Math.sin(a)*145);g.lineTo(180+Math.cos(a)*215,200+Math.sin(a)*215)})}
for(const s of[-1,1]){g.fillStyle='#1b1d21';g.beginPath();g.roundRect(180+s*155-17,165,34,70,12);g.fill()}
E(180,200,156,156,RG(180,200,190,'#ffffff','#aeb8c2','#59626d'));E(180,200,142,142,RG(180,200,160,'#59616b','#8c96a1','#dce3ea'));E(180,200,132,132,RG(180,200,150,'#c3ccd5','#858f9a','#555d68'));
g.save();g.beginPath();g.arc(180,200,132,0,7);g.clip();
if(water)Q(40,60,280,280,RG(180,200,160,'#fbeeb0cc','#e3c766cc','#b8973fdd'));
inPot.forEach((f,j)=>{const num=f==0?8:f==4?9:10;for(let k=0;k<num;k++){const r=18+rnd(k*7+f)*95,a=S2.ang*(1.1-r/300)+rnd(k+f*13)*6.3;g.globalAlpha=water?.93:1;food(f,180+Math.cos(a)*r,200+Math.sin(a)*r,f==0?27:f==4?20:f==2?17:11,a*1.3+k,S2.i>4||S2.done,k+f*5+1)}});g.globalAlpha=1;
if(S2.i>9||S2.done)for(let k=0;k<22;k++){const r=rnd(k+40)*112,a=S2.ang+rnd(k+80)*6.3;g.save();g.translate(180+Math.cos(a)*r,200+Math.sin(a)*r);g.rotate(a*2);line('#4c7a2a',1.5,()=>{g.moveTo(-14,0);g.lineTo(12,0)});for(let q=-1;q<2;q++)for(const s of[-1,1])E(q*9,s*5,5.5,4,q?'#3f8f34':'#55a843',s*.4);g.restore()}
if(water){for(let i=0;i<40;i++){const r=rnd(i)*122,a=rnd(i+50)*6.3+S2.ang*.4;E(180+Math.cos(a)*r,200+Math.sin(a)*r,1.5+rnd(i+9)*3,1.5+rnd(i+9)*3,'#fff0a566')}
if(hot)for(let i=0;i<28;i++){const u=(t*(.7+rnd(i))+rnd(i+3))%1,r=Math.sqrt(rnd(i+7))*122,a=rnd(i+11)*6.3;line('rgba(255,255,255,'+(.8-u*.8)+')',1.5,()=>g.arc(180+Math.cos(a)*r,200+Math.sin(a)*r,2+u*8,0,7))}
line('#ffffff55',7,()=>g.arc(180,200,115,3.5,4.6))}
g.restore();
if(st&&st[2]===0){g.save();g.translate(180+Math.cos(S2.ang)*60,200+Math.sin(S2.ang)*60);g.rotate(.7);const q=g.createLinearGradient(-9,0,9,0);q.addColorStop(0,'#d49a5b');q.addColorStop(1,'#7a4a22');g.fillStyle=q;g.beginPath();g.roundRect(-9,-190,18,180,9);g.fill();E(0,0,25,34,RG(0,0,36,'#d49a5b','#8a5426'));E(0,3,14,20,'#6b3f1a88');g.restore();Q(30,8,300,10,'#0006');Q(30,8,S2.p*3,10,'#35e0ff')}
if(S2.i==8){Q(30,8,300,10,'#0006');Q(30,8,S2.p*3,10,'#ffb000')}
if(water&&(hot||S2.done))for(let i=0;i<14;i++){const u=(t*.25+rnd(i))%1,x=90+rnd(i+5)*180+Math.sin(t+i)*20,y=240-u*220,r=20+u*40;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(255,255,255,'+.22*(1-u)+')');q.addColorStop(1,'rgba(255,255,255,0)');E(x,y,r,r,q)}}
$('t2').textContent=title;$('t2').style.cssText='font-size:18px;text-align:center';$('act').textContent=btn;$('act').style.display=btn?'':'none'}
/* 3D hand washing: hands show only now */
let washT=0;arms.forEach(a=>a.visible=false);
box(.05,.3,.05,0xdddddd,X(370),1.11,Z(172));box(.05,.05,.6,0xdddddd,X(370),1.26,Z(193));
const stream=box(.035,.3,.035,0x5ec8ff,X(370),1.1,Z(215));stream.visible=false;stream.material.transparent=true;stream.material.opacity=.75;
const drops=[...Array(10)].map(()=>{const m=box(.025,.025,.025,0xffffff,0,0,0);m.visible=false;return m});
function washing(dt,t){const on=washT>0;if(!on)return;washT-=dt;mv=lk=null;pos.x=X(370);pos.z=Z(250);yaw=0;pitch=-.65;
const end=washT<=0,r=Math.sin(t*14)*.035;stream.visible=!end;
arms.forEach((a,i)=>{const s=i?1:-1;a.visible=!end;a.position.x=end?s*.28:s*.075+r;a.position.y=end?-.34:-.1+s*r*.6;a.rotation.y=end?0:s*.45});
drops.forEach((m,i)=>{m.visible=!end;const u=(t*2+i/10)%1;m.position.set(X(370)+Math.cos(i*2.4)*u*.16,1.02+Math.sin(u*3.14)*.1,Z(215)+Math.sin(i*2.4)*u*.1)});
if(end){got.wash=1;pitch=-.1;say('Clean hands');next()}}
let prev=0;(function anim(n){requestAnimationFrame(anim);const dt=Math.min(.05,(n-prev)/1000||0);prev=n;washing(dt,n/1000);
if(S2.mode=='cook'&&S2.i==8&&S2.fire){S2.p+=dt*16;if(S2.p>=100){S2.p=0;S2.i++}}
flame.visible=!!S2.fire;flame.scale.y=1+Math.sin(n/60)*.25;led.material.color.set(S2.fire?0xff2222:0x444444);led.material.emissive.set(S2.fire?0xaa0000:0);
if(screen.visible)sheep(n/1000);if(S2.mode)draw()})(0);
next();
