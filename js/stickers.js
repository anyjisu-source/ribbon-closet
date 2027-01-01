// 사진에 붙이는 스티커. id 하나가 스티커 한 장입니다.
//   그림  pet:3  prop:0  pin:2  bonnet:5  purse:1  wing:4  icon:12   (이미 받아 둔 게임 그림을 씀)
//   도형  fx:heart:0        마지막 숫자는 색 번호
//   테이프 tape:2:0         무늬:색
//   글자  say:0:1:안녕!     말풍선 모양:색:글자
//   메달  medal:3           코디 미션 선물
//   동물  zoo:2             출석 선물
// 사진에 저장되는 이름이라 도형 이름과 번호 순서는 바꾸지 말고 뒤에 덧붙이세요
const inkSet=['#ff7fa6','#ee4d78','#ffa05a','#ffd04a','#79cd8c','#67b4ee','#a688e6','#5d4651','#ffffff']
const fxShapes=['heart','hearts','star','stars','sparkle','sparkles','flower','daisy','tulip','clover','cloud','rainbow','moon','sun','bolt','note','crown','gem','balloon','lips','paw','candy','arrow','burst']
const fxNames2='하트,두 하트,별,별 셋,반짝,반짝반짝,꽃,데이지,튤립,네잎클로버,구름,무지개,달,해,번개,음표,왕관,보석,풍선,입술,발바닥,사탕,화살표,팡팡'.split(',')
const sayWords=['안녕!','좋아!','최고!','사랑해','고마워','생일 축하해','오늘의 주인공','짱!','두근두근','반짝반짝','예쁘다!','찰칵!','행복해','쿨쿨','배고파','우리 우정 영원히','신난다!','메롱']
const sayShapes=['말풍선','구름','리본 띠','글자만','알약','팡팡']
const tapeNames=['체크','물방울','줄무늬','하트','민무늬','꽃무늬']
const stickerGroups=[['fx','하트·별'],['say','글자'],['tape','테이프'],['pet','동물'],['pin','리본·핀'],['prop','소품'],['bonnet','모자'],['purse','가방'],['wing','날개'],['icon','스티커북'],['medal','메달'],['zoo','모자 동물']]
const stickerArtOf=kind=>({pet:pets,prop:furnishings,pin:img.hats,bonnet:bonnets,purse:purses,wing:wingImages})[kind]
const starPath=(r,q=.46,n=5)=>{let d='';for(let i=0;i<n*2;i++){let a=i*Math.PI/n-Math.PI/2,k=i%2?r*q:r;d+=(i?'L':'M')+(Math.cos(a)*k).toFixed(2)+' '+(Math.sin(a)*k).toFixed(2)}return d+'Z'}
const heartPath='M0 40C-62 0 -42 -50 0 -22C42 -50 62 0 0 40Z',twinklePath='M0 -46Q5 -5 46 0Q5 5 0 46Q-5 5 -46 0Q-5 -5 0 -46Z'
// 도형은 가로세로 100칸 안에 그립니다
function drawFx(g,name,c){
let white=c==='#ffffff',dark=blend(c,'#5a1f35',white?.35:.42),light=blend(c,'#ffffff',.62),deep=white?'#f3dfe5':blend(c,'#7a2947',.12)
let fill=()=>{let f=g.createLinearGradient(-30,-45,25,45);f.addColorStop(0,light);f.addColorStop(.45,c);f.addColorStop(1,deep);return f}
let put=(d,x=0,y=0,k=1,r=0,f=fill())=>{g.save();g.translate(x,y);g.rotate(r);g.scale(k,k);let p=new Path2D(d);g.fillStyle=f;g.fill(p);g.strokeStyle=dark;g.lineWidth=2.6/Math.sqrt(k);g.lineJoin='round';g.stroke(p);g.restore()}
let shine=(x,y,w,h,r=-.6)=>{g.save();g.translate(x,y);g.rotate(r);g.fillStyle='#ffffffc9';g.beginPath();g.ellipse(0,0,w,h,0,0,7);g.fill();g.restore()}
let dot=(x,y,r,f=c,line=true)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=f;g.fill();if(line){g.strokeStyle=dark;g.lineWidth=2.4;g.stroke()}}
if(name==='heart'){put(heartPath);shine(-21,-17,9,5.500)}
if(name==='hearts'){put(heartPath,14,12,.72,.18);shine(0,-2,6,4);put(heartPath,-20,-14,.5,-.25);shine(-30,-22,4,2.600)}
if(name==='star'){put(starPath(46,.52),0,3);shine(-9,-15,8,4)}
if(name==='stars'){put(starPath(30,.52),-12,10);put(starPath(19,.52),25,-20,1,.3);put(starPath(13,.52),-24,-32,1,-.2);shine(-18,0,5,3)}
if(name==='sparkle')put(twinklePath)
if(name==='sparkles'){put(twinklePath,-8,8,.78);put(twinklePath,30,-28,.4);put(twinklePath,-34,-32,.28)}
if(name==='flower'||name==='daisy'){let n=name==='daisy'?9:5;for(let i=0;i<n;i++)put(name==='daisy'?'M0 0C-12 -14 -10 -42 0 -44C10 -42 12 -14 0 0Z':'M0 0C-27 -14 -20 -44 0 -42C20 -44 27 -14 0 0Z',0,0,1,i*Math.PI*2/n,name==='daisy'?'#fffdf6':fill());dot(0,0,name==='daisy'?14:11,name==='daisy'?c==='#ffffff'?'#ffd04a':c:'#ffe28a');shine(-4,-4,4,2.500)}
if(name==='tulip'){g.strokeStyle='#4f9a5c';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(0,46);g.stroke();put('M0 44C-10 22 -30 20 -34 14C-34 36 -18 46 0 44Z',0,0,1,0,'#7cc587');put('M0 44C10 22 30 20 34 14C34 36 18 46 0 44Z',0,0,1,0,'#7cc587');put('M-25 -40L-12 -24L0 -46L12 -24L25 -40C34 -8 20 8 0 8C-20 8 -34 -8 -25 -40Z');shine(-15,-14,4,8,0)}
if(name==='clover'){g.strokeStyle=dark;g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(2,4);g.quadraticCurveTo(4,30,16,44);g.stroke();for(let i=0;i<4;i++)put('M0 0C-34 -12 -24 -44 0 -30C24 -44 34 -12 0 0Z',0,-4,.92,Math.PI/4+i*Math.PI/2);shine(-20,-22,5,3)}
if(name==='cloud'){put('M-30 26C-52 24 -50 -6 -29 -5C-28 -32 8 -38 16 -14C40 -22 54 8 38 22C34 27 28 26 24 26Z',0,0,1,0,white?'#ffffff':fill());g.strokeStyle=dark;g.lineWidth=2.400;g.lineCap='round';for(let x of[-10,12]){g.beginPath();g.arc(x,4,3.500,Math.PI,0);g.stroke()}g.beginPath();g.arc(1,8,4,.2,Math.PI-.2);g.stroke();shine(-16,-16,8,4)}
if(name==='rainbow'){['#ff8ba7','#ffb870','#ffe083','#9adba4','#8ecbf4','#bba4ee'].forEach((v,i)=>{g.strokeStyle=v;g.lineWidth=6.400;g.beginPath();g.arc(0,24,44-i*5.600,Math.PI,0);g.stroke()});g.strokeStyle='#c86f8a';g.lineWidth=2;for(let r of[47.500,12.500]){g.beginPath();g.arc(0,24,r,Math.PI,0);g.stroke()}for(let d of[-1,1])put('M-15 9C-26 8 -25 -7 -14 -6C-12 -19 7 -19 9 -8C22 -10 24 8 12 9Z',d*30,28,1,0,'#fffdfb')}
if(name==='moon'){put('M14 -44A44 44 0 1 0 42 20A36 36 0 0 1 14 -44Z',-4,0);shine(-29,-4,4,11,.2);put(starPath(11,.5),26,-20)}
if(name==='sun'){put(starPath(47,.72,12));dot(0,0,26,fill());g.fillStyle=dark;for(let d of[-1,1]){g.beginPath();g.arc(d*9,-2,2.800,0,7);g.fill()}g.strokeStyle=dark;g.lineWidth=2.600;g.lineCap='round';g.beginPath();g.arc(0,4,6,.2,Math.PI-.2);g.stroke()}
if(name==='bolt'){put('M10 -47L-30 6H-5L-13 47L31 -11H4L22 -47Z');shine(-3,-21,3,11,.6)}
if(name==='note'){put('M-16 -34L32 -44V20C32 36 8 38 8 24C8 13 22 11 24 14V-20L-8 -13V30C-8 46 -32 47 -32 33C-32 22 -18 20 -16 23Z');shine(-25,30,4,2.500)}
if(name==='crown'){put('M-38 30L-46 -20L-22 -2L0 -38L22 -2L46 -20L38 30Z');put('M-38 30Q0 38 38 30V39Q0 47 -38 39Z');for(let[x,y]of[[-46,-22],[0,-40],[46,-22]])dot(x*.97,y,5,'#fff3c9');dot(0,14,6,'#ff7fa6');dot(-20,15,4,'#8ecbf4');dot(20,15,4,'#8ecbf4')}
if(name==='gem'){put('M-26 -32H26L46 -8L0 42L-46 -8Z');g.strokeStyle=blend(c,'#ffffff',.55);g.lineWidth=2.200;g.beginPath();for(let l of['-46 -8 46 -8','-26 -32 -14 -8','-14 -8 0 40','14 -8 0 40','26 -32 14 -8','-14 -8 0 -32','0 -32 14 -8']){let v=l.split(' ').map(Number);g.moveTo(v[0],v[1]);g.lineTo(v[2],v[3])}g.stroke();shine(-25,-18,6,3,-.3)}
if(name==='balloon'){g.strokeStyle=dark;g.lineWidth=2.400;g.beginPath();g.moveTo(0,26);g.bezierCurveTo(10,34,-10,38,2,48);g.stroke();put('M0 24C-34 14 -38 -46 0 -46C38 -46 34 14 0 24Z');put('M0 22L-6 31H6Z');shine(-15,-26,5,10,.4)}
if(name==='lips'){put('M-46 -2C-28 -26 -12 -32 0 -20C12 -32 28 -26 46 -2C30 30 -30 30 -46 -2Z');g.strokeStyle=dark;g.lineWidth=3;g.beginPath();g.moveTo(-44,-2);g.quadraticCurveTo(-14,-4,0,0);g.quadraticCurveTo(14,-4,44,-2);g.stroke();shine(-12,13,11,3,.1)}
if(name==='paw'){put('M0 2C22 2 36 42 14 42C6 42 4 38 0 38C-4 38 -6 42 -14 42C-36 42 -22 2 0 2Z');for(let[x,y,r]of[[-33,-4,-.4],[-13,-27,-.1],[13,-27,.1],[33,-4,.4]])put('M0 -15C11 -15 12 13 0 13C-12 13 -11 -15 0 -15Z',x,y,1,r);shine(-10,17,5,3)}
if(name==='candy'){for(let d of[-1,1])put('M0 0L24 -18Q20 0 24 18Z',d*22,0,1,d<0?Math.PI:0);dot(0,0,26,fill());g.save();g.beginPath();g.arc(0,0,24.500,0,7);g.clip();g.strokeStyle='#ffffffb5';g.lineWidth=6;for(let i=-2;i<3;i++){g.beginPath();g.moveTo(i*15-16,30);g.quadraticCurveTo(i*15+6,0,i*15+6,-30);g.stroke()}g.restore();shine(-10,-13,6,3.500)}
if(name==='arrow'){g.lineCap=g.lineJoin='round';for(let[v,w]of[[dark,15],[c,9.500]]){g.strokeStyle=v;g.lineWidth=w;g.beginPath();g.moveTo(-40,26);g.bezierCurveTo(-30,-34,10,-34,34,8);g.moveTo(38,-18);g.lineTo(35,11);g.lineTo(8,4);g.stroke()}}
if(name==='burst'){g.lineCap='round';for(let[v,w]of[[dark,10],[c,5.500]])for(let i=0;i<10;i++){let a=i*Math.PI/5;g.strokeStyle=v;g.lineWidth=w;g.beginPath();g.moveTo(Math.cos(a)*(i%2?24:19),Math.sin(a)*(i%2?24:19));g.lineTo(Math.cos(a)*(i%2?36:45),Math.sin(a)*(i%2?36:45));g.stroke()}}}
const sayFont='800 62px "Ribbon Round","Apple SD Gothic Neo","Malgun Gothic",sans-serif'
// 글자 스티커. 돌려주는 값은 [가로, 세로, 그리는 함수]
function sayParts(shape,c,text){
let m=document.createElement('canvas').getContext('2d');m.font=sayFont;let tw=Math.max(60,m.measureText(text).width),dark=blend(c,'#5a1f35',.5),white=c==='#ffffff'
let W=tw+[90,110,150,40,90,170][shape],H=[150,170,120,100,112,200][shape]
return [W,H,g=>{
g.font=sayFont;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round'
let body=new Path2D(),ink=dark,fill='#fffdfb',y=0,x=W/2
if(shape===0){body.roundRect(-x+4,-H/2+4,W-8,H-34,48);body.moveTo(-26,H/2-34);body.quadraticCurveTo(-26,H/2,-52,H/2-3);body.quadraticCurveTo(-4,H/2-4,10,H/2-34);y=-13}
if(shape===1){let n=Math.max(4,Math.round(W/74)),rx=x-34,ry=H/2-36;body.ellipse(0,0,rx,ry,0,0,7);for(let i=0;i<n*2;i++){let a=i*Math.PI/n,p=new Path2D();p.arc(Math.cos(a)*rx,Math.sin(a)*ry,31,0,7);body.addPath(p)}}
if(shape===2){g.fillStyle=blend(c,'#5a1f35',.28);for(let d of[-1,1]){g.beginPath();g.moveTo(d*(x-50),-H/2+30);g.lineTo(d*x,-H/2+30);g.lineTo(d*(x-20),8);g.lineTo(d*x,H/2-4);g.lineTo(d*(x-50),H/2-4);g.fill()}body.roundRect(-x+32,-H/2+6,W-64,H-26,10);fill=c;ink=white?'#b73957':'#ffffff';y=-7}
if(shape===4){body.roundRect(-x+4,-H/2+4,W-8,H-8,H/2);fill=c;ink=white?'#b73957':'#ffffff'}
if(shape===5){let n=18;for(let i=0;i<n*2;i++){let a=i*Math.PI/n,k=i%2?.82:1;body[i?'lineTo':'moveTo'](Math.cos(a)*(x-4)*k,Math.sin(a)*(H/2-4)*k)}body.closePath();fill=white?'#ffffff':blend(c,'#ffffff',.78)}
if(shape===3){g.strokeStyle='#ffffff';g.lineWidth=18;g.strokeText(text,0,0);g.strokeStyle=dark;g.lineWidth=8;g.strokeText(text,0,0);g.fillStyle=c;g.fillText(text,0,0);return}
if(shape===1){g.strokeStyle=c;g.lineWidth=10;g.stroke(body);g.fillStyle=fill;g.fill(body,'nonzero')}
else{g.fillStyle=fill;g.fill(body);g.strokeStyle=shape===2||shape===4?blend(c,'#5a1f35',.22):white?'#e9c3cd':c;g.lineWidth=6;g.stroke(body)}
if(shape===2||shape===4){g.strokeStyle='#ffffff99';g.lineWidth=2.500;g.setLineDash([9,8]);g.stroke(new Path2D((()=>{let a=-x+(shape===2?40:16),b=-a;return 'M'+a+' '+(-H/2+17)+'H'+b+'M'+a+' '+(H/2-(shape===2?31:17))+'H'+b})()));g.setLineDash([])}
g.fillStyle=ink;g.fillText(text,0,y+4)}]}
function drawTape(g,kind,c){
let W=300,H=84,p=new Path2D(),n=9;p.moveTo(-W/2,-H/2);p.lineTo(W/2,-H/2);for(let i=1;i<=n;i++)p.lineTo(W/2-(i%2?7:0),-H/2+H*i/n);p.lineTo(-W/2,H/2);for(let i=1;i<=n;i++)p.lineTo(-W/2+(i%2?7:0),H/2-H*i/n)
let base=blend(c,'#ffffff',c==='#ffffff'?0:.5);g.save();g.clip(p);g.globalAlpha=.9;g.fillStyle=base;g.fillRect(-W/2,-H/2,W,H);g.fillStyle=g.strokeStyle=c==='#ffffff'?'#f2b6c6':c
if(kind===0){g.globalAlpha=.42;for(let x=-W/2;x<W/2;x+=28)g.fillRect(x,-H/2,14,H);for(let y=-H/2;y<H/2;y+=28)g.fillRect(-W/2,y,W,14)}
if(kind===1){g.fillStyle='#fffffff0';for(let i=0;i<40;i++){g.beginPath();g.arc(-W/2+14+(i%10)*30+(i/10&1?15:0),-H/2+12+(i/10|0)*21,5.500,0,7);g.fill()}}
if(kind===2){g.globalAlpha=.55;g.lineWidth=11;for(let x=-W;x<W;x+=30){g.beginPath();g.moveTo(x,H/2);g.lineTo(x+H,-H/2);g.stroke()}}
if(kind===3||kind===5)for(let i=0;i<14;i++){g.save();g.translate(-W/2+22+(i%7)*43+(i>6?20:0),i>6?20:-19);g.scale(.24,.24);if(kind===3)g.fill(new Path2D(heartPath));else{g.fillStyle='#ffffff';for(let q=0;q<5;q++){g.beginPath();g.ellipse(Math.cos(q*1.257)*24,Math.sin(q*1.257)*24,20,20,0,0,7);g.fill()}g.fillStyle=c==='#ffffff'?'#f2b6c6':c;g.beginPath();g.arc(0,0,15,0,7);g.fill()}g.restore()}
g.globalAlpha=.3;g.fillStyle='#ffffff';g.fillRect(-W/2,-H/2,W,H*.28);g.restore()}
// 미션 선물 메달: 게임 그림을 금테 원 안에 넣습니다
function drawMedal(g,n,im){
let [,,hue]=medalArt[n],gold=g.createLinearGradient(-90,-130,90,130);gold.addColorStop(0,'#fff3b8');gold.addColorStop(.45,'#f2bd4e');gold.addColorStop(1,'#c98a2c')
for(let d of[-1,1]){g.fillStyle=blend(hue,'#7a2947',d<0?.22:.1);g.beginPath();g.moveTo(d*12,70);g.lineTo(d*66,62);g.lineTo(d*84,150);g.lineTo(d*54,132);g.lineTo(d*32,152);g.fill()}
g.fillStyle=gold;g.beginPath();for(let i=0;i<16;i++){let a=i*Math.PI/8;g.moveTo(Math.cos(a)*104+18,Math.sin(a)*104-18);g.arc(Math.cos(a)*104,Math.sin(a)*104-18,18,0,7)}g.arc(0,-18,108,0,7);g.fill()
g.strokeStyle='#9c6420';g.lineWidth=3;g.beginPath();g.arc(0,-18,98,0,7);g.stroke()
let f=g.createRadialGradient(-20,-50,10,0,-18,96);f.addColorStop(0,'#ffffff');f.addColorStop(1,blend(hue,'#ffffff',.45));g.fillStyle=f;g.beginPath();g.arc(0,-18,95,0,7);g.fill()
g.save();g.beginPath();g.arc(0,-18,94,0,7);g.clip();g.fillStyle='#ffffff80';for(let i=0;i<12;i+=2){g.beginPath();g.moveTo(0,-18);g.arc(0,-18,100,i*Math.PI/6,(i+1)*Math.PI/6);g.fill()}g.restore()
let k=Math.min(148/im.width,148/im.height);g.drawImage(im,-im.width*k/2,-18-im.height*k/2,im.width*k,im.height*k)
g.fillStyle='#fffdf0';for(let[x,y,r]of[[-78,-84,15],[84,-66,11],[72,40,13]]){g.save();g.translate(x,y);g.scale(r/46,r/46);g.fill(new Path2D(twinklePath));g.restore()}}
// 미션 9번부터 차례로 받는 메달 [그림 종류, 번호, 바탕색, 이름]
const medalArt=[['pet',19,'#7cc0ee','비 오는 날 오리'],['bonnet',19,'#8cb8f0','첫눈 털모자'],['pet',17,'#b9a0f0','별똥별 유니콘'],['pet',13,'#f0a35c','단풍 다람쥐'],['pet',6,'#8fd8d2','비눗방울 강아지'],['purse',14,'#ff8fb0','하트 가방'],['pet',8,'#ffb3c8','꽃잎 토끼'],['bonnet',24,'#c79a6a','탐정 모자'],['prop',7,'#f59ab8','염색 재봉틀'],['bonnet',7,'#86b97c','마법사 모자'],['prop',12,'#f0aa62','노을 마이크'],['pet',18,'#8fb6ee','동물 친구 용'],['prop',17,'#f3b6c8','발레 오르골'],['pet',14,'#e8c08a','졸린 고슴도치'],['pin',9,'#c58ae0','공주 왕관']]
// 출석 선물: 모자를 쓴 동물 [동물, 모자, 모자 가운데(0~1), 모자 아래 끝(0~1), 모자 너비(0~1), 기울기, 이름]
const zooArt=[[6,2,.47,.2,.62,-.06,'선장 코기'],[1,24,.47,.19,.66,-.08,'탐정 고양이'],[12,23,.5,.2,.62,-.06,'산타 곰돌이'],[3,18,.45,.18,.6,-.1,'요리사 고양이'],[15,13,.48,.16,.5,-.06,'신사 판다'],[7,29,.4,.17,.4,-.1,'생일 포메라니안'],[16,7,.4,.2,.56,-.12,'마법사 여우'],[9,0,.38,.16,.62,-.08,'소풍 토끼'],[4,3,.45,.14,.56,-.1,'화가 푸들'],[13,26,.36,.22,.5,-.08,'호박 다람쥐'],[18,27,.44,.24,.46,-.06,'경찰 아기 용'],[8,11,.42,.34,.62,-.1,'버섯 토끼'],[0,20,.38,.24,.62,-.06,'토끼 모자 고양이'],[5,21,.42,.14,.44,-.08,'행진하는 강아지']]
function drawZoo(g,n,im,hat){
let [,,cx,cy,hw,r]=zooArt[n],k=250/Math.max(im.width,im.height),w=im.width*k,h=im.height*k,z=hw*w/hat.width,top=Math.max(0,hat.height*z-cy*h)
g.translate(0,top/2);g.drawImage(im,-w/2,-h/2,w,h);g.save();g.translate(-w/2+cx*w,-h/2+cy*h);g.rotate(r);g.shadowColor='#5a2a2a70';g.shadowBlur=5;g.shadowOffsetY=3;g.drawImage(hat,-hat.width*z/2,-hat.height*z,hat.width*z,hat.height*z);g.restore()}
// 스티커 한 장을 흰 테두리까지 그려 둔 그림. 안쪽 내용의 긴 변이 300칸, 둘레 여백이 30칸입니다
const stickerCache=new Map()
function stickerSource(id){
let [kind,a]=id.split(':');if(kind==='medal')return stickerArtOf(medalArt[a][0])[medalArt[a][1]]
if(kind==='icon')return null
if(kind==='zoo')return pets[zooArt[a][0]]
return stickerArtOf(kind)?.[a]||null}
function stickerNow(id){return stickerCache.get(id)?.sprite||null}
function loadSticker(id){
let old=stickerCache.get(id);if(old){stickerCache.delete(id);stickerCache.set(id,old);return old.job}
let entry={sprite:null},[kind,a,b,...rest]=id.split(':')
entry.job=(async()=>{
let im=stickerSource(id);if(im)await fetchArt(im);if(kind==='icon')im=await decode(pictures[a]);if(kind==='zoo')await fetchArt(bonnets[zooArt[a][1]]);if(kind==='say')await document.fonts?.load?.(sayFont,rest.join(':')).catch(()=>{})
return entry.sprite=makeSticker(kind,a,b,rest.join(':'),im)})().catch(e=>{stickerCache.delete(id);throw e})
stickerCache.set(id,entry);if(stickerCache.size>90)stickerCache.delete(stickerCache.keys().next().value)
return entry.job}
function makeSticker(kind,a,b,text,im){
let w=300,h=300,draw
if(kind==='fx')draw=g=>{g.scale(3,3);drawFx(g,a,inkSet[b])}
else if(kind==='tape'){h=84;draw=g=>drawTape(g,+a,inkSet[b])}
else if(kind==='say'){let p=sayParts(+a,inkSet[b],text);[w,h,draw]=p}
else if(kind==='zoo')draw=g=>drawZoo(g,+a,im,bonnets[zooArt[a][1]])
else if(kind==='medal')draw=g=>drawMedal(g,+a,im)
else{let k=300/Math.max(im.width,im.height);w=im.width*k;h=im.height*k;draw=g=>g.drawImage(im,-w/2,-h/2,w,h)}
let pad=30,W=Math.ceil(w+pad*2),H=Math.ceil(h+pad*2),sheet=()=>{let c=document.createElement('canvas');c.width=W;c.height=H;return c}
let face=sheet(),g=face.getContext('2d');g.imageSmoothingQuality='high';g.translate(W/2,H/2);g.save();draw(g);g.restore()
let out=sheet(),o=out.getContext('2d');out.unit=1
if(kind==='tape'){o.shadowColor='#6a2b4333';o.shadowBlur=6;o.shadowOffsetY=2;o.drawImage(face,0,0);return out}
// 모양을 하얗게 칠해 빙 둘러 찍으면 오려 낸 스티커 테두리가 됩니다
let shape=sheet(),q=shape.getContext('2d');q.drawImage(face,0,0);q.drawImage(face,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#ffffff';q.fillRect(0,0,W,H)
let edge=sheet(),e=edge.getContext('2d');for(let i=0;i<28;i++)e.drawImage(shape,Math.cos(i*Math.PI/14)*9,Math.sin(i*Math.PI/14)*9);e.drawImage(shape,0,0)
o.shadowColor='#5a233a66';o.shadowBlur=9;o.shadowOffsetY=4;o.drawImage(edge,0,0);o.shadowColor='transparent';o.drawImage(face,0,0);return out}
// 묶음 하나에 들어가는 스티커 목록 [id, 이름, 잠김 안내]
function stickersIn(group,color){
if(group==='fx')return fxShapes.map((n,i)=>['fx:'+n+':'+color,fxNames2[i]])
if(group==='tape')return tapeNames.map((n,i)=>['tape:'+i+':'+color,n+' 테이프'])
if(group==='say')return sayWords.map((n,i)=>['say:'+i%sayShapes.length+':'+(color||[0,5,2,1,6,4][i%6])+':'+n,n])
if(group==='icon')return pictures.map((v,i)=>['icon:'+i,'스티커북 '+(i+1),journal.badges.includes(i)||[0,3,12,13,14].includes(i)?'':'출석 선물이나 미션으로 모아요'])
if(group==='medal')return medalArt.map((v,i)=>['medal:'+i,v[3]+' 메달',journal.done.includes(9+i)?'':'미션 '+MISSIONS[9+i][0]+'에서 받아요'])
if(group==='zoo')return zooArt.map((v,i)=>['zoo:'+i,v[6],journal.days.length>=visitDay('zoo:'+i)?'':'출석 '+visitDay('zoo:'+i)+'일째 선물이에요'])
let titles={prop:furnitureNames,pin:itemNames.hats}
return stickerArtOf(group).map((v,i)=>[group+':'+i,titles[group]?.[i]||itemNames[group==='purse'?'bag':group]?.[i]||stickerGroups.find(v=>v[0]===group)[1]+' '+(i+1)])}
