// 패션쇼: 무대를 걸어 나와 점수를 받고 돌아갑니다. 지금 코디, 친구, 앨범 코디가 차례로 나옵니다
let show=null,stepLift=0
const judgePets=[2,12,17]
// 꾸민 정성에 따라 점수를 줍니다. [조건, 점수, 칭찬, 다음에 해 볼 것]
function rateLook(o){
let has=k=>o[k]>=0,small=['earring','necklace','bracelet','watch'].filter(has),tone=small.map(k=>o[k]%10)
let rules=[
[small.length>1,4,'반짝이는 장신구가 멋져요!','귀걸이나 목걸이를 더하면 더 반짝일 거예요'],
[['crown','hats','band','bonnet','barrette','animal'].some(has),3,'머리 장식이 오늘의 포인트예요!','머리에 장식을 하나 올려 볼까요?'],
[['pet','plush','wings','wand','bag'].some(has),3,'함께 나온 소품이 사랑스러워요!','가방이나 날개를 함께 들어 봐요'],
[Object.values(o.tint||{}).some(Boolean)||Object.values(o.paint||{}).some(v=>v.length),3,'나만의 색이 아주 특별해요!','색상표로 나만의 색을 만들어 봐요'],
[new Set(tone).size<tone.length,2,'색을 맞춘 장신구 세트가 돋보여요!','같은 색 장신구를 두 개 골라 봐요'],
[o.make>0||o.shadow>0||o.lipColor>0||o.glitter>0,2,'화장이 무대 조명에 잘 어울려요!','화장을 살짝 더해 봐요'],
[!!Object.keys(o.hairPaint||{}).length||o.heads>0,2,'머리 모양이 정말 잘 어울려요!','머리 모양도 바꿔 봐요'],
[o.coats>=0||o.boots>=0||o.glove>=0||o.socks>=0,1,'하나하나 꼼꼼하게 꾸몄어요!','양말이나 장갑도 어울릴 거예요']]
let got=rules.filter(r=>r[0]),total=Math.min(100,80+got.reduce((n,r)=>n+r[1],0)),miss=rules.find(r=>!r[0])
return {total,marks:total===100?[100,100,100]:[total,total+1,total-1],stars:total>=95?5:total>=89?4:3,praise:got[0]?.[2]||'당당한 걸음이 멋져요!',tip:total>=97?'':miss?.[3]||''}}
function runway(){
stopShow()
let wide=innerWidth/innerHeight>1,looks=[{...clone(s),name:'지금 코디'},...journal.friends,...book.slice(0,8)]
pop('나의 패션쇼','<canvas id="catwalk" width="'+(wide?1280:900)+'" height="'+(wide?800:1080)+'"></canvas><p id="caption" aria-live="polite"></p><div class="line"><button id="nextShow">다음 코디</button><button onclick="showPhoto()">사진으로 꾸미기</button><button onclick="friendsMenu()">친구 추가</button></div>')
show={looks,n:-1,best:null,raf:0,ready:false};playSong();$('nextShow').onclick=()=>nextWalk();nextWalk()}
function stopShow(){if(show){cancelAnimationFrame(show.raf);clearTimeout(show.timer);show=null;playSong()}}
async function nextWalk(){
let my=show,cv=$('catwalk');if(!my||!cv)return stopShow()
cancelAnimationFrame(my.raf);clearTimeout(my.timer);my.n++
let finale=my.n>=my.looks.length;if(finale&&my.looks.length<2){my.n=0;finale=false}
if(finale){my.look=my.best.look;my.rate=my.best.rate}else{my.look=my.looks[my.n];my.rate=rateLook(my.look)}
let turn=my.turn=(my.turn||0)+1,title=my.look.name||names[my.look.theme];my.finale=finale
$('caption').textContent=finale?'오늘의 주인공은 '+title+'!':my.n+1+'번째 무대 · '+title;$('nextShow').textContent=finale?'처음부터 다시':'다음 코디';if(finale)my.n=-1
my.stage=my.look.room>=20&&my.look.room<30?my.look.room:20+(my.looks.indexOf(my.look)*3+1)%10
await Promise.all([...needs(my.look,false),img.room[my.stage],...judgePets.map(i=>pets[i])].map(fetchArt))
if(show!==my||my.turn!==turn||$('catwalk')!==cv)return
my.back=paintStage(cv.width,cv.height,my.stage);my.body=[0,1,-1].map(walkPose);my.beat={};my.start=performance.now()
if(calm()){drawShow(cv,6.4);applause(.5);finishWalk(title);return}
let tick=now=>{if(show!==my||my.turn!==turn)return;if(!modal.open||!$('catwalk'))return stopShow();my.raf=requestAnimationFrame(tick);if(document.hidden)return
let t=(now-my.start)/1000;drawShow(cv,t)
let once=(k,at,fn)=>{if(t>=at&&!my.beat[k]){my.beat[k]=true;fn()}}
once('flash',3,()=>sfx('shutter'));once('score',5.3,()=>{applause(1);if(my.rate.stars>4||finale)sfx('quest');finishWalk(title)})
if(!finale)once('next',11.2,()=>nextWalk())}
my.raf=requestAnimationFrame(tick)}
function finishWalk(title){
let r=show.rate;if(!show.finale){if(!show.best||r.total>show.best.rate.total)show.best={look:show.look,rate:r}
if(show.look===show.looks[0]&&r.total>(prefs.showBest||0)){prefs.showBest=r.total;savePrefs()}}
$('caption').innerHTML='<b>'+esc(title)+' · '+r.total+'점</b> '+r.praise+(r.tip&&!show.finale?'<br><small>'+r.tip+'</small>':'')}
// 걷는 모습: 똑바로 선 그림, 왼발을 든 그림, 오른발을 든 그림
function walkPose(lift){
let c=document.createElement('canvas');c.width=760;c.height=1060;let outer=ctx;ctx=c.getContext('2d');ctx.lineCap=ctx.lineJoin='round';ctx.imageSmoothingQuality='high';stepLift=lift*9
try{at(380,80,0,()=>doll(show.look),1.55,1.55)}finally{ctx=outer;stepLift=0}return c}
function paintStage(w,h,room){
let c=document.createElement('canvas');c.width=w;c.height=h;let outer=ctx,g=ctx=c.getContext('2d');g.imageSmoothingQuality='high';background(room,w,h);ctx=outer
let f=g.createLinearGradient(0,0,0,h);f.addColorStop(0,'#2a124038');f.addColorStop(.55,'#2a124010');f.addColorStop(1,'#2a1240b0');g.fillStyle=f;g.fillRect(0,0,w,h)
// 가운데로 뻗은 무대 길
let y0=h*.64,a=w*.085,b=w*.27,road=new Path2D('M'+(w/2-a)+' '+y0+'H'+(w/2+a)+'L'+(w/2+b)+' '+h+'H'+(w/2-b)+'Z');f=g.createLinearGradient(0,y0,0,h);f.addColorStop(0,'#ffd7e6');f.addColorStop(.5,'#ffb3cd');f.addColorStop(1,'#f58bb0');g.fillStyle=f;g.fill(road)
g.save();g.clip(road);g.fillStyle='#ffffff47';g.beginPath();g.moveTo(w/2-a*.3,y0);g.lineTo(w/2+a*.3,y0);g.lineTo(w/2+b*.3,h);g.lineTo(w/2-b*.3,h);g.fill();g.restore()
for(let d of[-1,1])for(let i=0;i<9;i++){let p=(i/8)**1.7,x=w/2+d*(a+(b-a)*p),y=y0+(h-y0)*p,r=(3+p*9)*w/1280;g.drawImage(glowDot('#fff0a8'),x-r*2.4,y-r*2.4,r*4.8,r*4.8);g.fillStyle='#fffbe2';g.beginPath();g.arc(x,y,r*.7,0,7);g.fill()}
return c}
function drawShow(cv,t){
let g=cv.getContext('2d'),w=cv.width,h=cv.height,my=show,wide=w>h,u=Math.min(w,h)/800,ease=p=>p<.5?2*p*p:1-(2-2*p)**2/2,walk=3
g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(my.back,0,0);paintWeather(g,w,h*.9,4,t,{layer:'all'})
// 안쪽에서 앞으로 걸어 나왔다가, 점수를 받고 다시 들어갑니다
let out=my.finale?0:clamp((t-9)/2),p=t<walk?ease(t/walk):1-ease(out),moving=t<walk||out>0&&out<1,full=(wide?.84:.7)*h/640,k=full*(.36+.64*p)/1.55,foot=h*(.68+.285*p),step=t*2.1%1,pose=moving?step<.25?1:step<.5?0:step<.75?2:0:0,bob=moving?Math.abs(Math.sin(t*2.1*Math.PI*2))*7*u*(.4+.6*p):Math.sin(t*2)*1.5*u
g.globalAlpha=.34*clamp(t*3)*clamp((1-out)*4);g.fillStyle='#3a1030';g.beginPath();g.ellipse(w/2,foot,150*k*1.5,20*k*1.5,0,0,7);g.fill()
g.save();g.globalAlpha=clamp(t*2.5)*clamp((1-out)*4);g.translate(w/2+(moving?Math.sin(t*2.1*Math.PI)*9*u*p:0),foot-bob);g.rotate(moving?Math.sin(t*2.1*Math.PI)*.022:0);g.scale(k,k);g.drawImage(my.body[pose],-380,-(80+607*1.55));g.restore();g.globalAlpha=1
// 객석: 응원봉이 박자에 맞춰 흔들립니다
for(let i=0;i<(wide?16:12);i++){let n=wide?16:12,x=(i+.5)/n*w+Math.sin(i*7)*8*u,y=h*(1.012-.02*(i%2)),r=(26+lot(i,1)*8)*u;if(Math.abs(x-w/2)<w*.2)continue
let a=Math.sin(t*4.2+i*.8)*.35,c=['#ff8fb5','#ffe28a','#a9d8ff','#d3b8ff'][i%4],tx=x+Math.sin(a)*64*u+r*.6,ty=y-Math.cos(a)*74*u;g.strokeStyle='#4a2448';g.lineWidth=7*u;g.lineCap='round';g.beginPath();g.moveTo(x+r*.5,y-r*.4);g.lineTo(tx,ty);g.stroke();g.drawImage(glowDot(c),tx-30*u,ty-32*u,60*u,60*u);g.save();g.translate(tx,ty);g.rotate(a);g.scale(.3*u,.3*u);g.fillStyle=c;g.fill(new Path2D(heartPath));g.restore();g.fillStyle='#3a1a3c';g.beginPath();g.arc(x,y,r,0,7);g.fill()}
// 사진 찍는 불빛
for(let i=0;i<5;i++){let q=(t-3-i*.16)/.22;if(q>0&&q<1){let x=lot(i,4)*w,y=h*(.78+lot(i,5)*.16),r=150*u*(1-q);g.globalAlpha=1-q;g.drawImage(glowDot('#ffffff'),x-r,y-r,r*2,r*2);g.globalAlpha=1}}
if(t>3&&t<3.25){g.fillStyle='rgba(255,255,255,'+(.5*(1-(t-3)/.25))+')';g.fillRect(0,0,w,h)}
// 심사위원 셋
judgePets.forEach((n,i)=>{let q=clamp((t-3.6-i*.5)/.3),pet=pets[n];if(!q||out>=1)return
let pop=q<1?1.12*q:1,x=wide?w*.115:w*(.19+i*.31),y=wide?h*(.24+i*.25):h*.115,r=58*u;g.save();g.globalAlpha=clamp((1-out)*3);g.translate(x,y);g.scale(pop,pop);g.fillStyle='#fffaf5';g.strokeStyle='#f0a3ba';g.lineWidth=5*u;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.stroke();let z=Math.min(r*1.66/pet.width,r*1.66/pet.height);g.drawImage(pet,-pet.width*z/2,-pet.height*z/2,pet.width*z,pet.height*z)
let bw=74*u,bh=46*u,bx=wide?r*.72:-bw/2,by=wide?-bh*.2:r*.62;g.fillStyle='#d83b66';g.beginPath();g.roundRect(bx,by,bw,bh,14*u);g.fill();g.strokeStyle='#fff';g.lineWidth=3.5*u;g.stroke();g.fillStyle='#fff';g.font='800 '+30*u+'px "Ribbon Round",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(my.rate.marks[i],bx+bw/2,by+bh/2+2*u);g.restore()})
// 점수판
let q=clamp((t-5.3)/.35);if(q&&out<1){let x=wide?w*.86:w*.5,y=wide?h*.4:h*.265,big=(q<1?1.15*q:1)*u*(wide?1:.8);g.save();g.globalAlpha=clamp((1-out)*3);g.translate(x,y);g.scale(big,big);g.fillStyle='#fffaf5f2';g.strokeStyle='#f0a3ba';g.lineWidth=6;g.beginPath();g.roundRect(-118,wide?-96:-62,236,wide?192:124,30);g.fill();g.stroke()
g.fillStyle='#d83b66';g.textAlign='center';g.textBaseline='middle';g.font='800 '+(wide?78:58)+'px "Ribbon Round",sans-serif';g.fillText(Math.round(my.rate.total*clamp((t-5.3)/.7))+'점',0,wide?-24:-16)
for(let i=0;i<5;i++){g.save();g.translate((i-2)*40,wide?52:34);let on=i<my.rate.stars&&t>5.7+i*.12;g.scale(.38,.38);let d=new Path2D(starPath(46,.52));g.fillStyle=on?'#ffc93f':'#eedbe0';g.fill(d);if(on){g.strokeStyle='#c98a2c';g.lineWidth=5;g.stroke(d)}g.restore()}g.restore()}
if(t>5.3&&(my.finale||my.rate.stars>4))paintWeather(g,w,h,my.finale?9:1,t,{layer:'all'})}
// 박수 소리는 짧은 손뼉 소리를 여러 번 겹쳐 만듭니다
function applause(k){if(!audio||audio.state!=='running'||!(volumeOf('fx')>0))return;let t=audio.currentTime+.02;for(let i=0;i<46*k;i++){let at=Math.random()**.8*2*k;noiseHit(audio,fxGain,t+at,'clap',.05+.07*Math.random()*(1-at/2.4))}}
function showPhoto(){let cv=$('catwalk');if(!cv||!show?.back)return;let c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;c.getContext('2d').drawImage(cv,0,0);sfx('shutter');stopShow();decorateShot(c)}
