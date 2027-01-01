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
})}
// 어깨·팔꿈치·손목은 소매와 독립된 좌표, 손가락은 손 모양별 곡선으로 그립니다.
const fingers61={
open:'C143 366 153 366 161 370C165 372 164 376 160 376L149 374L164 381C168 383 166 388 162 387L147 381L159 391C162 394 159 398 155 396L142 387L149 396C151 400 147 402 144 399L132 387Q128 384 126 389L122 396C119 400 115 397 116 393Q118 383 123 377',
bag:'C144 365 151 366 156 371Q161 376 161 384C161 389 157 392 153 390Q149 395 144 392Q139 396 134 392Q128 393 126 386L123 377',
wand:'C143 365 149 363 153 367Q160 370 160 377Q161 382 157 384Q157 390 151 391Q148 395 144 394Q137 398 130 390L123 377'}
function dollArm(o,d,c,b,su){
let mode=armKind(o,d),x=b?50:su?46:39
if(o.coats>=0&&![2,4,6,11,13,18].includes(o.coats))x=43
let n=o.glove??-1,col=n<0?c:colorOf(o,'glove')?hueColor(o,'glove'):gloveTone(n)
let outline='M'+(x-10)+' 243L'+(x+17)+' 239C'+(x+28)+' 258 93 302 105 322Q127 356 139 365'+fingers61[mode]+'Q98 354 83 332C64 308 '+(x+4)+' 279 '+(x-10)+' 243Z'
let armPath=new Path2D(outline)
at(0,0,0,()=>{
function layer(base){
let g=ctx.createLinearGradient(91,338,110,324)
g.addColorStop(0,blend(base,deepOf(base),.36));g.addColorStop(.5,blend(base,glowOf(base),.22));g.addColorStop(1,base)
ctx.fillStyle=g;ctx.fill(armPath);ctx.strokeStyle=edgeOf(base);ctx.lineWidth=1.13;ctx.stroke(armPath)
ctx.save();ctx.clip(armPath)
soft(93,328,19,14,'#ce604d',.16);soft(141,384,24,17,'#ed8479',.22)
soft(119,351,16,18,glowOf(base),.32);soft(68,275,29,25,deepOf(base),.29)
if(mode!=='open'){
let lines=mode==='bag'?['M134 392Q132 387 132 383','M144 392Q142 387 142 382','M153 390Q151 386 151 380','M156 377Q154 386 148 383L145 376']:['M144 394L135 388','M151 391L140 384','M157 384L145 379','M157 378Q154 381 151 376L147 371']
for(let line of lines)path(line,null,edgeOf(base),1.05)}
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
