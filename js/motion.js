// 살아 있는 캐릭터: 숨쉬기와 산들바람, 눈 깜빡임. 그리고 처음 온 사람에게 보여 주는 따라 하기 안내.
// 눈 깜빡임과 산들바람은 따로 끄지 않았으면 켜진 것으로 봅니다
const prefOn=k=>prefs[k]??(k==='follow94'||k==='blink'||k==='breeze')
// 화면이 가만히 있으면 배경과 인물을 따로 그려 두고, 인물만 가로로 잘게 나눠 조금씩 밀어 움직입니다.
// 무대 그림(#scene)은 그대로 두고 그 위의 #wind에 덮어 그리므로, 바뀌는 순간 #wind만 비우면 됩니다
let windId=0,windTimer=0,windSet=null,windStart=0,windLast=0,windGap=42,windCount=0,windTired=false,windShut=false,stagePaint=false,shutPaint=false
const windPages={}
function windAllowed(){return !document.hidden&&!calm()&&prefOn('breeze')&&!windTired&&!modal.open&&$('lobby').hidden&&!hold.size}
function windPage(name,w,h){let c=windPages[name]??=document.createElement('canvas');if(c.width!==w||c.height!==h){c.width=w;c.height=h}else c.getContext('2d').clearRect(0,0,w,h);let g=c.getContext('2d');g.lineCap=g.lineJoin='round';g.imageSmoothingQuality='high';return g}
// 몸과 얼굴 사이의 실제 뒷머리만 분리해 목선과 뿌리는 고정하고 끝단으로 갈수록 늦게 움직입니다.
let separatingHair=false
function splitWindLayer(name){
let g=ctx,c=g.canvas
if(!shutPaint)windPage(name,c.width,c.height).drawImage(c,0,0)
g.save();g.resetTransform();g.clearRect(0,0,c.width,c.height);g.restore()
}
const hairTravel=[4.5,3,2,8,4,6,1,4,6,4,2,8,2,3,4,6,3,5,2,4,7,6,8,4,6,8,5,4,5,1,8,9,10]
// 뿌리의 이동은 0이고 가닥이 길어질수록 진폭과 지연이 커집니다.
function lockFlow(h,t,amp,strength,d){
let k=clamp((h-(s.heads>=30?53:34))/((hairTravel[s.heads]||3)>4?97:52)),fall=k*k*(3-2*k)
let phase=t*2.48-h*.016+d*.21+.12*Math.sin(t*.77)
return amp*fall*((.78*Math.sin(phase)+.32*Math.sin(t*3.87-h*.025+.62))*strength+d*Math.sin(t*2.32-h*.014)*1.6)
}
function windLocks(g,q,t,amp,dx,dy,r,n){
let {x,y,z,left}=q,src=windPages.locks,split=Math.max(0,Math.min(src.width,Math.round(x-left)))
let h=(r-y)/z-173,strength=(hairTravel[s.heads]||3)*(prefs.strongWind?1.72:1)
if(h<30){g.drawImage(src,0,r,src.width,n,left+dx,r+dy,src.width,n);return}
let gap=Math.max(2,Math.round(z*2.25))
for(let d of [-1,1]){
let a=d<0?0:split,w=d<0?split:src.width-split
if(!w)continue
for(let j=0;j<n-1;j+=gap){
let m=Math.min(gap,n-1-j),offset=lockFlow(h+(j+m*.5)/z,t,amp,strength,d)
// 같은 경계를 공유하는 구간마다 지연을 달리해 가닥 사이가 벌어지지 않게 합니다.
let u=0,last=0,count=h>37&&h<202&&w>9?3:1
for(let k=1;k<=count;k++){
let v=Math.round(w*k/count),rad=d<0?w-v:v
let delay=k===count?offset:lockFlow(h+(j+m*.5)/z,t-(.26+.06*Math.sin(t*1.2))*(1-rad/w),amp,strength,d)
let end=v+d*delay*v/93
if(d<0){
 if(k===1)last=-offset*w/93
 end=v-delay*(w-v)/93
}
g.drawImage(src,a+u,r+j,v-u,m+1,left+dx+a+last,r+dy+j,end-last,m+1)
last=end;u=v
}
}
}
}
function buildWind(){
let w=scene.width,h=scene.height;if(!w||!h||!needs(s).every(im=>!im||im.ok||im.sheet&&im.lost))return null
let {x,y,z}=sceneView(),left=Math.max(0,Math.floor(x-235*z)),right=Math.min(w,Math.ceil(x+235*z)),outer=ctx;if(right-left<4)return null
stagePaint=separatingHair=true
try{
ctx=windPage('back',w,h);depthPaint(s,w,h);farProps(s,w,h,false)
let front=(s.objects||[]).some(p=>p.front);if(front){ctx=windPage('front',w,h);farProps(s,w,h,true)}
for(let k of prefOn('blink')?['open','shut']:['open']){ctx=windPage(k,right-left,h);ctx.save();ctx.translate(-left,0);shutPaint=k==='shut';at(x,y,0,()=>doll(s),z,z);ctx.restore()}
return {w,h,x,y,z,left,front,blink:prefOn('blink')}}
finally{ctx=outer;stagePaint=shutPaint=separatingHair=false}}
// 발은 바닥에 붙고 위로 갈수록 조금 더 흔들립니다. 치맛단에는 물결이 하나 더 지나갑니다
function swayAt(y,t,hem){
let part=s.suit||s.bottom,material=prefs.classicDress||prefs.light?1:fabricMode94(s,part,s[part])
let flow=[1,1,1.38,1.17,.71,1,.54,.66,.43,1.46][material]||1
let breath=clamp((450-y)/210)*(.86*Math.sin(t*1.66+.16*Math.sin(t*.62))+.14*Math.sin(t*3.32)),tilt=clamp((215-y)/185)*Math.sin(t*.94),up=clamp((560-y)/520)**1.4,wave=hem&&y>hem-110?clamp((y-hem+110)/90)*clamp((hem+16-y)/16):0
return [(Math.sin(t*1.25)*2+Math.sin(t*2.1+.7)*.7)*up+Math.sin(t*2.3-y*.035)*1.6*wave*flow+1.2*tilt,-.95-.95*breath+clamp((y-440)/100)*.95]}
function windFrame(t,amp=1){
windSet??=buildWind();let q=windSet;if(!q)return
let cv=$('wind'),{w,h,x,y,z,left}=q;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
let g=cv.getContext('2d'),body=windPages[windShut&&q.blink?'shut':'open'],hem=s.suit==='gown'?536:s.suit==='idol'?446:s.suit||s.bottom==='skirts'?486:0
let step=Math.max(4,Math.round(5*z)),still=Math.min(h,Math.ceil(y+572*z)),top=Math.max(0,Math.floor(y-70*z)),pad=Math.ceil(4*z),x0=Math.max(0,left-pad),wide=Math.min(w-x0,body.width+pad*2),tall=still-top
// 움직이는 자리만 배경부터 다시 그립니다. 그 밖은 아래의 무대 그림이 그대로 보입니다
if(tall<2)return
g.clearRect(0,0,w,h);g.drawImage(windPages.back,0,0);g.save();animateRoom(g,s,w,h,t);roomBeams(g,s,w,h,t)
g.imageSmoothingQuality='high'
for(let src of [windPages.under,windPages.locks,body]){
if(top>0)g.drawImage(src,0,0,src.width,top,left,0,src.width,top)
if(still<h)g.drawImage(src,0,still,src.width,h-still,left,still,src.width,h-still)
for(let r=top;r<still;r+=step){
let n=Math.min(step,still-r),[dx,dy]=swayAt((r-y)/z,t,hem)
dx*=z*amp;dy=Math.round(dy*z*amp)
let rows=Math.min(n+1,h-r)
if(src===windPages.locks){
if(r<y+380*z)windLocks(g,q,t,amp,dx,dy,r,rows)
}else g.drawImage(src,0,r,src.width,rows,left+dx,r+dy,src.width,rows)
}
}
if(s.earring>=0){
let prev=ctx,[dx,dy]=swayAt(198,t,hem)
try{ctx=g;at(x+dx*z*amp,y+z*(173+dy*amp),0,()=>drawEars94(s,t,amp),.98*z,.98*z)}finally{ctx=prev}}
if(q.front)g.drawImage(windPages.front,0,0)
g.restore()}
function wakeWind(){
clearTimeout(windTimer);cancelAnimationFrame(windId);windSet=null;windShut=false
let cv=$('wind');cv.getContext('2d').clearRect(0,0,cv.width,cv.height)
if(windAllowed())windTimer=setTimeout(()=>{if(!windAllowed())return;windStart=windLast=0;windId=requestAnimationFrame(windTick)},420)}
function windTick(now){
if(!windAllowed())return wakeWind()
windId=requestAnimationFrame(windTick)
if(windLast&&now-windLast<(prefs.hd?32:42))return
if(!windStart){windStart=now;windLast=now;windFrame(0,0);return}
// 느린 기기에서는 이번에 켜 둔 동안 바람을 쉽니다
windGap=windGap*.94+Math.min(400,now-windLast)*.06;if(++windCount>60&&windGap>70){windTired=true;hairWindLabel();return wakeWind()}
windLast=now;let t=(now-windStart)/1000;windFrame(t,Math.min(1,t/.8))}
document.addEventListener('visibilitychange',wakeWind);document.getElementById('modal').addEventListener('close',wakeWind)
let idleGaze=0
function glanceAfterBlink(q){
if(!q||q!==windSet||!windAllowed()||lookDirection||prefs.light||windGap>57)return
let outer=ctx
try{
idleGaze=!q.gazing?0:(Math.random()<.5?-.87:.87)
separatingHair=stagePaint=true
ctx=windPage('open',windPages.open.width,q.h)
ctx.save();ctx.translate(-q.left,0);at(q.x,q.y,0,()=>doll(s),q.z,q.z);ctx.restore()
}finally{ctx=outer;stagePaint=separatingHair=false;idleGaze=0}
}
function blinkNext(){
clearTimeout(blinkTimer)
blinkTimer=setTimeout(()=>{
if(!document.hidden&&!calm()&&prefOn('blink')&&$('lobby').hidden&&!modal.open&&!hold.size){
// 바람이 부는 중이면 눈 감은 그림으로 잠깐 바꾸기만 하고, 아니면 무대를 다시 그립니다
if(windSet?.blink){let q=windSet;windShut=true;setTimeout(()=>{windShut=false;if(q.gazing||Math.random()<.48){q.gazing=!q.gazing;glanceAfterBlink(q)}},106+Math.random()*43)}
else if(!$('stage').classList.contains('busy')){visibleBlink=true;redraw();setTimeout(()=>{visibleBlink=false;redraw()},130)}}
blinkNext()},3000+Math.random()*3200)}

// ---- 따라 하기 안내: 눌러야 할 곳만 환하게 두고 손가락으로 가리킵니다
const guideSteps=[
{find:()=>$('grid').querySelectorAll('.item:not(.pick)')[1],text:'마음에 드는 옷을 눌러 보세요',tap:true},
{find:()=>$('tabs').children[2],text:'이번에는 머리를 바꿔 볼까요?<br>헤어를 눌러요',tap:true},
{find:()=>$('grid').querySelectorAll('.item:not(.pick)')[3],text:'하고 싶은 머리를 골라요',tap:true},
{find:()=>$('colors').querySelector('.moretone'),text:'색상표를 누르면<br>색도 바꿀 수 있어요'},
{find:()=>$('photo'),text:'카메라로 사진을 찍고<br>스티커로 꾸며요'},
{find:()=>$('save'),text:'다 꾸몄으면 코디 저장!<br>앨범에서 다시 만나요'}]
let guideStep=-1,guideWatch=0
function enterGame(){play();if(!existed&&!prefs.toured)setTimeout(startGuide,650)}
function startGuide(){
if(guideStep>=0||modal.open||!$('lobby').hidden||$('stage').classList.contains('clean'))return
guideStep=0;go(s.suit||'tops')
let box=document.createElement('div');box.id='guide';box.innerHTML='<div class="shade"></div><div class="ring"></div><svg class="finger" viewBox="0 0 64 72" aria-hidden="true"><path d="M24 66C14 60 8 50 6 43C4 37 11 34 15 39L20 45V12C20 4 31 4 31 12V31C33 27 40 28 40 33C43 29 49 31 49 36C52 33 58 35 58 41V50C58 60 53 66 46 69H29Z" fill="#fffaf4" stroke="#8a3a52" stroke-width="3.4" stroke-linejoin="round"/><path d="M31 31V42M40 33V43M49 37V44" fill="none" stroke="#8a3a52" stroke-width="2.6" stroke-linecap="round"/></svg><div class="tip" role="status" aria-live="polite"></div>'
document.querySelector('main').append(box);box.addEventListener('click',guideTap);document.addEventListener('click',guideHit,true);placeGuide();guideWatch=setInterval(placeGuide,250);addEventListener('resize',placeGuide)}
function placeGuide(){
let box=$('guide'),step=guideSteps[guideStep];if(!box||!step)return
let el=step.find();if(!el||modal.open)return box.classList.add('wait')
box.classList.remove('wait');let m=box.getBoundingClientRect(),r=el.getBoundingClientRect(),p=7,x=r.left-m.left-p,y=r.top-m.top-p,w=r.width+p*2,h=r.height+p*2,c=Math.min(22,h/2),key=[guideStep,x,y,w,h,m.width,m.height].map(Math.round).join()
if(box.dataset.key===key)return
box.dataset.key=key
let hole='M'+(x+c)+' '+y+'h'+(w-2*c)+'a'+c+' '+c+' 0 0 1 '+c+' '+c+'v'+(h-2*c)+'a'+c+' '+c+' 0 0 1 '+-c+' '+c+'h'+-(w-2*c)+'a'+c+' '+c+' 0 0 1 '+-c+' '+-c+'v'+-(h-2*c)+'a'+c+' '+c+' 0 0 1 '+c+' '+-c+'Z'
let [shade,ring,finger,tip]=box.children;shade.style.clipPath='path(evenodd,"M0 0H'+m.width+'V'+m.height+'H0Z'+hole+'")'
ring.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;border-radius:'+c+'px'
finger.style.left=Math.min(m.width-58,x+w*.56)+'px';finger.style.top=Math.min(m.height-60,y+h*.62)+'px'
tip.innerHTML='<p>'+step.text+'</p><div><button data-guide="skip">그만 보기</button>'+(step.tap?'':'<button data-guide="next">'+(guideStep===guideSteps.length-1?'시작하기':'다음')+'</button>')+'</div><small>'+(guideStep+1)+' / '+guideSteps.length+'</small>'
let tw=tip.offsetWidth,th=tip.offsetHeight,below=y+h+66+th<m.height
tip.style.left=Math.max(10,Math.min(m.width-tw-10,x+w/2-tw/2))+'px';tip.style.top=(below?y+h+58:Math.max(10,y-th-14))+'px'}
function guideTap(e){let b=e.target.closest('[data-guide]');if(b?.dataset.guide==='skip')endGuide();else if(b)nextGuide()}
function guideHit(e){if(guideSteps[guideStep]?.tap&&guideSteps[guideStep].find()?.contains(e.target))setTimeout(nextGuide,420)}
function nextGuide(){if(guideStep<0)return;if(++guideStep>=guideSteps.length){endGuide();celebrate('saved');note('이제 마음껏 꾸며 보세요 ♡');return}placeGuide()}
function endGuide(){guideStep=-1;clearInterval(guideWatch);removeEventListener('resize',placeGuide);document.removeEventListener('click',guideHit,true);$('guide')?.remove();prefs.toured=true;savePrefs()}
