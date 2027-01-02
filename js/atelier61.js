// 리본 옷장 6.1 · 인형 원화와 장면별 애니메이션
let irisMaster=null
function dollIris(o){
let S=detail(),W=32*S
return texture('watercolorIris'+[S,o.iris,!!irisMaster],W,W,g=>{
g.imageSmoothingQuality='high'
if(irisMaster)g.drawImage(irisMaster,2*S,2*S,28*S,28*S)
else{let q=g.createRadialGradient(16*S,13*S,4*S,16*S,16*S,14*S);q.addColorStop(0,'#281313');q.addColorStop(.71,'#b6744c');q.addColorStop(1,'#482216');g.fillStyle=q;g.beginPath();g.arc(16*S,16*S,13*S,0,7);g.fill()}
if(o.iris){
let pixels=g.getImageData(0,0,W,W),a=pixels.data,col=rgbOf(iris[o.iris])
for(let j=0;j<a.length;j+=4){
let l=(a[j]*.31+a[j+1]*.55+a[j+2]*.14)/255
if(l>.83||!a[j+3])continue
let shine=clamp((l-.43)/.55)
for(let k=0;k<3;k++)a[j+k]=Math.min(255,col[k]*Math.pow(l/.38,.87)*(1-shine)+shine*245)}
g.putImageData(pixels,0,0)}
iris94(g,S,o)
})}
// 어깨·팔꿈치·손목은 소매와 독립된 좌표, 손가락은 손 모양별 곡선으로 그립니다.
const fingers61={
open:'C143 366 145 366 149 368 C153 370 158 369 161 371 C164 373 162 376 159 376 L150 375 Q149 375 150 376 C156 379 161 379 165 382 C168 385 165 389 161 388 L148 383 Q146 382 147 384 C151 387 157 390 159 393 C161 397 157 399 154 397 L143 389 Q141 387 142 390 L148 397 C150 401 146 403 143 400 C138 396 133 391 131 388 Q128 385 125 389 C123 392 123 396 119 396 C115 396 115 393 116 390 Q117 384 123 377',
bag:'Q142 366 146 370 C151 372 155 375 156 380 L156 384 C156 388 154 390 150 389 Q148 394 143 392 Q139 396 135 392 C131 393 128 391 127 387 Q126 381 123 377',
wand:'C143 366 145 366 148 369 Q153 369 156 372 C159 374 158 378 156 379 Q157 384 152 386 Q151 390 146 391 Q143 396 137 393 C130 390 129 382 123 377'}
// The hand is continuous with the forearm. Light, creases and nails follow
// the same mirrored coordinates, including when a glove covers the fingers.
function finishHand86(mode,base,gloved){
 const shade=deepOf(base),ink=edgeOf(base),light=glowOf(base)
 const warm=gloved?shade:blend(base,'#e68272',.64)
 function stroke(line,tone,w,alpha){
 ctx.save();ctx.globalAlpha*=alpha;path(line,null,tone,w);ctx.restore()
 }
 function nail(x,y,r,w=1.95,h=1.32){
 if(gloved)return
 at(x,y,r,()=>{
 oval(0,0,w,h,blend(base,'#ffb7ac',.54),blend(base,ink,.2),.27)
 stroke('M-1 -.55Q0 -1 1 -.4','#fff9eb',.44,.8)
 })
 }
 soft(133,373,14,10,light,.38)
 if(mode==='open'){
 const tips=[[159.4,373.1,.22,149.4,375.4,145,373],[162.5,384.5,.36,147,383,142,378],[156,394.3,.65,141,388,137,382],[145.2,398.1,.85,130,386,131,382],[119.3,392,2,124,386,123,382]]
 for(let [x,y,r,u,v,b,c] of tips){
 soft(x,y,5,4,warm,.42);soft(b,c,4,4,light,.32)
 at(x,y,r,()=>{soft(-5,1.95,5,1.6,shade,.24);soft(-4,-1,5,1.4,light,.45)
 stroke('M-5.4 -1.3 Q-6 -.6 -5.7 .35',ink,.33,.35)})
 nail(x,y,r,1.66,1.13)
 soft(u,v,3,3,shade,.25)
 }
 stroke('M123 386 Q126 381 130 381',ink,.46,.33)
 stroke('M128 373 Q131 371 134 371',light,.65,.52)
 return
 }
 const bag=mode==='bag'
 // Fold the fingers toward the palm. The thumb crosses the index
 // finger on the viewer's side and stays joined to the wrist.
 const folds=bag?[
 'M135 392 Q133 389 133.5 386 L134 381',
 'M143 392 C141 390 141 386 141.5 380',
 'M150 389 C148 387 148 383 148.8 379',
 'M130 386 C130 382 132 381 134 381 Q138 378 141.5 380 Q145 377 148.8 379 Q153 376 156 381'
 ]:[
 'M156 379 C152 379 149 376 146 376',
 'M152 386 C148 386 145 383 141 382 Q138 381 139 376.2',
 'M146 391 Q143 391 137 387 C133 384.5 136 380 139 380.7'
 ]
 if(!bag)folds.push('M136 386 Q131 385 132 389')
 const pads=bag?[[131,386],[137,385],[145,384],[152,382]]:[[152,374],[148,380],[143,385],[138,389]]
 soft(131,378,10,10,warm,.35)
 for(let [x,y] of pads){
   soft(x,y+2,5,4,warm,.38);soft(x,y-1,4,3,light,.62)
 }
 for(let line of folds){stroke(line,shade,1.6,.16);stroke(line,ink,.65,.77)}
 const thumb=bag?'M145.5 369.5 C148 371 151 373 148 376.7 Q145.5 380 141.5 377.5 L137.5 375 Q136 374 135 375.5 Q133.5 377 131.5 377.2':'M148 369 Q150 370 151.5 373 C153.5 377 150 380 147 379 L141.5 376 Q140 375.3 138.5 376.3 Q137 377 136 377'
 const shadow=bag?'M137 374 Q146 383 149 375':'M139 375 Q150 385 152 376'
 stroke(shadow,shade,2.2,.28)
 let pad=ctx.createLinearGradient(136,368,140,379)
 pad.addColorStop(0,base+'00');pad.addColorStop(.57,blend(base,light,.27));pad.addColorStop(1,blend(base,warm,.38))
 path(thumb+(bag?' Q137 366 145.5 369.5Z':' Q135 365 148 369Z'),pad);stroke(thumb,ink,.85,.91)
 if(bag){
 for(let [x,y] of [[152.5,381.7],[145.4,382],[138,383],[132,384.2]])nail(x,y,-.04,1.43,1.15)
 soft(139,370,6,3,light,.5);nail(145,374.3,.62,2.24,1.55)}
 else{nail(141.6,379,.45,1.85,1.38);nail(138.6,383.8,.48,1.56,1.16);nail(134.9,388.2,.56,1.34,1.02);soft(141,370,6,3,light,.52);nail(148.3,375,.7,2.2,1.56)}
}
function dollArm(o,d,c,b,su){
let mode=armKind(o,d),x=b?50:su?46:39
// Set the upper arm inside the garment. Keep wrist and grip anchors fixed.
const sleeve=o.coats>=0&&![2,4,6,11,13,18].includes(o.coats)
const cape=sleeve&&[3,5,7,9,10,12,15,16,17,19].includes(o.coats)
if(sleeve)x=37
let n=o.glove??-1,col=n<0?c:colorOf(o,'glove')?hueColor(o,'glove'):gloveTone(n)
const outline=cape?'M22 243 L44 241 C55 262 84 299 103 324 Q127 356 139 365'+fingers61[mode]+'Q98 354 83 332 C65 309 37 281 22 243Z':
'M'+(x-10)+' 243L'+(x+17)+' 239C'+(x+28)+' 258 93 302 105 322Q127 356 139 365'+fingers61[mode]+'Q98 354 83 332C64 308 '+(x+4)+' 279 '+(x-10)+' 243Z'
let armPath=new Path2D(outline)
at(0,0,0,()=>{
function layer(base){
let g=ctx.createLinearGradient(91,338,110,324)
g.addColorStop(0,blend(base,deepOf(base),.36));g.addColorStop(.5,blend(base,glowOf(base),.22));g.addColorStop(1,base)
ctx.fillStyle=g;ctx.fill(armPath);ctx.strokeStyle=edgeOf(base);ctx.lineWidth=1.13;ctx.stroke(armPath)
ctx.save();ctx.clip(armPath)
soft(93,328,19,14,'#ce604d',.18);soft(96,318,8,15,glowOf(base),.26);soft(123,361,7,9,deepOf(base),.12);soft(141,384,24,17,'#ed8479',.22)
soft(119,351,16,18,glowOf(base),.32);soft(68,275,29,25,deepOf(base),.29)
finishHand86(mode,base,n>=0)
ctx.restore()}
layer(c)
if(n>=0){
let X=n<10?126:105,Y=n<10?365:344
ctx.save();ctx.beginPath();ctx.moveTo(X-32,Y+29);ctx.lineTo(X+32,Y-29);ctx.lineTo(200,382);ctx.lineTo(175,439);ctx.closePath();ctx.clip();layer(col);ctx.restore()
ctx.save();ctx.clip(armPath);gloveTrim(n,X,Y,col);ctx.restore()}
},d,1)}
function shadeFace61(c){
soft(-45,10,22,37,'#ed917c',.09);soft(47,14,23,35,'#ea8c80',.09)
soft(0,57,41,7,deepOf(c),.23);soft(-14,-24,47,18,glowOf(c),.29)}

// 원화의 실제 잘림 범위를 따라 빛과 움직임의 기준점을 옮깁니다.
function animateRoom(g,o,w,h,t){
let i=o.room,im=img.room[i],{far,left,top}=farView(w,h),W=im.width,H=im.height
if(!W||!H)return
let [fx,fy]=roomFocus[i]||[.5,.81],cw=Math.min(W,H*w/h),ch=Math.min(H,W*h/w)
g.save();g.translate(left-(W-cw)*fx*w*far/cw,top-(H-ch)*fy*h*far/ch)
g.scale(w*far*W/cw/200,h*far*H/ch/200)
let wave=(n=0)=>Math.sin(t*2+n)
function light(x,y,r,tint='#ffdc80',alpha=.46){
let q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'#ffffec');q.addColorStop(.25,tint);q.addColorStop(1,tint+'00')
g.save();g.globalAlpha=alpha*(.78+.22*wave(x+y));g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);g.restore()}
function glint(x,y,size){
g.save();g.translate(x,y);let v=size*(.56+.44*wave(x));g.scale(v,v);g.fillStyle='#fffde4';g.fill(new Path2D('M0 -1Q.1 -.1 .85 0Q.1 .1 0 1Q-.1 .1 -.85 0Q-.1 -.1 0 -1'));g.restore()}
function water(x,y,r){
for(let j=0;j<16;j++){let xx=x+Math.sin(j*54)*r*.86,yy=y+j*.93;g.fillStyle='rgba(255,250,216,'+(.22+.18*wave(j))+')';g.fillRect(xx+wave(j)*2,yy,(.7+.5*wave(j))*r*.23,.6)}}
function drift(x,y,r,n,color){
for(let j=0;j<n;j++){let a=(t*.075+j*.618)%1;g.save();g.translate(x+r*Math.sin(j*7.4)+wave(j)*3,y+65*a);g.rotate(t+j);g.globalAlpha=Math.sin(a*Math.PI)*.86;g.fillStyle=color;g.beginPath();g.ellipse(0,0,1.9,.78,0,0,7);g.fill();g.restore()}}
function beam(x,y,color,phase){
let dx=wave(phase)*42
g.save();g.translate(x,y);let q=g.createLinearGradient(0,0,0,125);q.addColorStop(0,color+'68');q.addColorStop(1,color+'00');g.fillStyle=q;g.beginPath();g.moveTo(-2,0);g.lineTo(dx-28,125);g.lineTo(dx+28,125);g.lineTo(2,0);g.fill();g.restore()}
switch(i){
case 0:case 1:case 10:{
let x=[102,97,54][i===10?2:i];light(x,48,31,i===10?'#c9d7ff':'#ffe8a4',.26)
drift(x,22,15,6,i===10?'#fffed5':'#fff9db')
for(let d of [-1,1]){g.save();g.translate(x+d*21,13);g.scale(d,1);g.strokeStyle='#fff4e97a';g.lineWidth=1.2;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(6+wave(d)*2,33,11,50);g.stroke();g.restore()}
if(i===1)light(98,24,16);break}
case 2:drift(86,5,74,9,'#fffabb');glint(151,42,4);break
case 3:water(100,128,53);drift(90,12,90,16,'#ffc7db');light(22,88,12);break
case 4:for(let x of [62,84,106])light(x,52,11);light(174,16,16);break
case 5:water(44,89,36);beam(160,25,'#fff7a5',2);light(160,25,12);break
case 6:for(let j=0;j<11;j++)light(95+83*Math.sin(j*7+t*.19),85+52*Math.cos(j*8+t*.25),4);break
case 7:drift(97,19,87,12,'#adc84d');light(147,53,30);break
case 8:light(104,43,40);drift(92,22,65,8,'#fff7ed');break
case 9:for(let j=0;j<6;j++)light(106+5*Math.sin(t+j),32-((t*8+j*6)%33),5+j,'#efe8ff',.12);light(111,87,15);light(181,112,14);break
case 11:case 18:case 25:for(let j=-2;j<=2;j++){light(100+j*10,19-Math.abs(j)*3,9);glint(100+j*8,29-Math.abs(j)*3,3)}break
case 12:water(151,137,33);for(let j=0;j<9;j++){let k=(t*1.1+j/9)%1;light(151+Math.sin(j*63)*16*k,103+32*k*k,2,'#a8f7ff',.85)}break
case 13:light(147,30,25,'#fffdeb');water(103,112,40);light(42,59,15);break
case 14:case 19:case 29:for(let j=0;j<15;j++)glint(100+89*Math.sin(5*j),18+((j*37)%110),4);break
case 15:light(155,54,38);drift(150,30,39,13,'#fff2bd');break
case 16:case 22:for(let j=0;j<16;j++){let y=125-(t*7+j*13)%99;g.strokeStyle='#def8ffa0';g.lineWidth=.55;g.beginPath();g.arc(100+65*Math.sin(j*9)+wave(j)*1.5,y,1+j%3,0,7);g.stroke()}break
case 17:for(let x of [29,162])light(x,38,12);drift(105,32,80,9,'#ffffff');break
case 20:case 21:case 23:case 27:for(let j=0;j<4;j++){let x=40+j*40;light(x,23,13);beam(x,23,j%2?'#ffbadf':'#bde9ff',j*1.6)}break
case 24:case 28:for(let j=0;j<6;j++)light(45+j*22,i===24?47+Math.abs(j-2.5)*4:51+Math.abs(j-2.5)*2,7);if(i===28)water(111,106,34);else drift(104,35,74,6,'#fff2bc');break
case 26:for(let j=0;j<13;j++)glint(100+73*Math.cos(j*.26),112-66*Math.sin(j*.26),4);break}
g.restore()}

let gauge=null
function measurePlay(){
if(gauge?.active)return
let v=gauge={active:true,elapsed:0,frames:0,slow:0,max:0,start:null,end:null,charge:false,started:Date.now(),timer:0,canvas:0}
function frame(now){
if(!v.active)return
if(!document.hidden&&v.last!=null){
let dt=now-v.last;v.frames++;v.elapsed+=dt;v.max=Math.max(v.max,dt)
if(dt>50)v.slow++
v.canvas=Math.max(v.canvas,(layers.bytes||0)+(dyed.bytes||0))
if(v.elapsed>=1800000){v.active=false;note('30분 측정이 끝났어요. 설정에서 확인해 주세요.');return}}
v.last=document.hidden?null:now;v.timer=requestAnimationFrame(frame)}
if(navigator.getBattery)navigator.getBattery().then(b=>{if(!v.active)return;v.battery=b;v.start=Math.round(b.level*100);v.charge=b.charging}).catch(()=>{})
v.timer=requestAnimationFrame(frame);modal.close();note('화면을 켜고 게임하는 동안만 측정해요.')}
document.addEventListener('visibilitychange',()=>{if(gauge)gauge.last=null})
function performancePanel(){
let v=gauge,result='게임을 열어 둔 시간과 화면 갱신 간격을 최대 30분간 측정해요. 측정값은 이 탭에만 남아요.'
if(v){if(v.battery&&v.active){v.end=Math.round(v.battery.level*100);v.charge||=v.battery.charging}
let secs=Math.floor(v.elapsed/1000)
result=(v.active?'측정 중':'측정 종료')+' · '+Math.floor(secs/60)+'분 '+secs%60+'초<br>화면 갱신 평균 '+(v.frames*1000/Math.max(1,v.elapsed)).toFixed(1)+'회/초<br>50ms 초과 '+v.slow+'회 · 최장 '+Math.round(v.max)+'ms<br>그림 캐시 최대 '+Math.round(v.canvas/1048576)+' MiB<br>배터리 '+(v.start==null?'읽기 미지원':v.start+'% → '+(v.end??Math.round(v.battery.level*100))+'%'+(v.charge?' (충전 포함)':''))}
pop('기기 성능 확인','<p>'+result+'</p><p class="fine">웹 브라우저에서는 기기 온도를 읽을 수 없어요. 화면 갱신 횟수는 게임이 그림을 그린 횟수와 다를 수 있어요.</p><div class="line">'+(v?.active?'<button onclick="performancePanel()">새로 보기</button><button onclick="gauge.active=false;cancelAnimationFrame(gauge.timer);performancePanel()">측정 끝내기</button>':'<button class="accent" onclick="play();measurePlay()">30분 측정 시작</button>')+'<button onclick="settings()">설정</button></div>')}
