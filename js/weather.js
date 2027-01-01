// 날씨와 장식 효과. 화면과 사진이 같은 함수(paintWeather)를 쓰므로 보이는 그대로 사진에 담깁니다.
// 모든 위치는 시각 t(초)로만 계산합니다. 같은 t로 그리면 언제나 같은 그림이 나옵니다.
// 번호는 저장 데이터(s.weather)에 쓰이므로 순서를 바꾸지 말고 뒤에 덧붙이세요. [이름, 개수]
const WEATHER=[['효과 끄기',0],['꽃잎',34],['눈송이',64],['별빛',34],['무대 조명',4],['리본 장식',10],['비',84],['단풍잎',24],['비눗방울',20],['하트',22]]
// i번째 조각의 k번째 난수(0~1). 매번 같은 값이 나옵니다
const lot=(i,k)=>{let v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)}
const loop01=v=>v-Math.floor(v)
const mapleLeaf=new Path2D('M0 10L-.6 5.5L-5 7L-4 4L-9 2.5L-7 .5L-9.5 -4L-5.5 -3L-4.5 -6.500L-2 -4L0 -10L2 -4L4.5 -6.500L5.500 -3L9.5 -4L7 .5L9 2.500L4 4L5 7L.6 5.500Z')
const ginkgoLeaf=new Path2D('M0 10Q-.6 4 -8.500 -1Q-7 -8 -.5 -7L0 -4L.5 -7Q7 -8 8.500 -1Q.6 4 0 10Z')
const petalLeaf=new Path2D('M0 9C-8 4 -7 -7 -1.500 -9L0 -6.500L1.500 -9C7 -7 8 4 0 9Z')
const heartLeaf=new Path2D('M0 9C-13 0 -8 -11 0 -5C8 -11 13 0 0 9Z')
const glowDots={}
// 부드럽게 번지는 빛 점. 색마다 한 번만 만들어 다시 씁니다
function glowDot(color){
return glowDots[color]??=(()=>{let c=document.createElement('canvas');c.width=c.height=64;let g=c.getContext('2d'),f=g.createRadialGradient(32,32,0,32,32,32)
f.addColorStop(0,color);f.addColorStop(.35,color+'b0');f.addColorStop(1,color+'00');g.fillStyle=f;g.fillRect(0,0,64,64);return c})()}
// 무대 조명 한 줄기. 가장자리가 번져 보이도록 폭을 줄여 가며 겹쳐 두고, 그릴 때는 늘려서 씁니다
const beams={}
function beamOf(color){
return beams[color]??=(()=>{let c=document.createElement('canvas');c.width=180;c.height=400;let g=c.getContext('2d'),f=g.createLinearGradient(0,0,0,400)
f.addColorStop(0,color+'e6');f.addColorStop(.5,color+'5c');f.addColorStop(1,color+'00');g.fillStyle=f;g.globalAlpha=.44
for(let n=0;n<9;n++){let wide=1.15-n*.085;g.beginPath();g.moveTo(90-7*wide,0);g.lineTo(90+7*wide,0);g.lineTo(90+75*wide,400);g.lineTo(90-75*wide,400);g.fill()}return c})()}
// 한 겹을 그립니다. layer: all(화면), back(인물 뒤), front(인물 앞). faces: 가리지 않을 얼굴 [{x,y,r}]
function paintWeather(g,w,h,kind,t,{layer='all',faces=[],unit=Math.min(w,h)/430,count=WEATHER[kind]?.[1]||0}={}){
if(!count)return
let u=unit,stars=['#fff3b8','#ffffff','#ffd6ec']
let put=(x,y,angle,scale,alpha,fn,flip=1)=>{g.save();g.globalAlpha=alpha;g.translate(x,y);g.rotate(angle);g.scale(scale*flip,scale);fn();g.restore()}
// 위에서 떨어지거나(dir 1) 아래에서 떠오르는(dir -1) 조각의 자리와 진하기
let drift=(i,speed,sway,dir=1)=>{
let p=loop01(t*speed*(.7+.6*lot(i,1))+lot(i,2)),y=(p*1.16-.08)*h
return {x:(loop01(i*.618+lot(i,3)*.12)*1.06-.03)*w+Math.sin(t*(.5+lot(i,4)*.6)+i)*sway*u,y:dir>0?y:h-y,a:clamp(p*14)*clamp((1-p)*9)}}
for(let i=0;i<count;i++){
// 사진에서는 절반이 인물 뒤로 지나가 깊이가 생깁니다. 조명과 리본은 뒤에만 놓습니다
let behind=kind===4||kind===5||i%2===1;if(layer==='back'&&!behind||layer==='front'&&behind)continue
if(kind===1){let d=drift(i,.085,26),size=(.72+lot(i,5)*.85)*u
put(d.x,d.y,t*(.4+lot(i,6))+i,size,d.a*.95,()=>{let f=g.createLinearGradient(0,-9,0,9);f.addColorStop(0,'#fff4f6');f.addColorStop(1,i%3?'#ff9fbd':'#ffc1d0');g.fillStyle=f;g.fill(petalLeaf);g.strokeStyle='#d9557f8c';g.lineWidth=.9;g.stroke(petalLeaf)},.35+.65*Math.abs(Math.cos(t*(.8+lot(i,7))+i)))}
if(kind===2){let d=drift(i,.07,20),far=lot(i,5)
if(i%6===0)put(d.x,d.y,t*.35+i,(.75+far*.5)*u,d.a*.95,()=>{g.strokeStyle='#8fb6dd';g.lineWidth=2.6;g.lineCap='round';let flake=()=>{g.beginPath();for(let k=0;k<6;k++){let c=Math.cos(k*Math.PI/3),s=Math.sin(k*Math.PI/3),q=(a,b)=>[a*c-b*s,a*s+b*c];g.moveTo(0,0);g.lineTo(...q(10,0));g.moveTo(...q(9,-3));g.lineTo(...q(6,0));g.lineTo(...q(9,3))}g.stroke()};g.globalAlpha*=.55;flake();g.globalAlpha/=.55;g.strokeStyle='#fff';g.lineWidth=1.5;flake()})
else{let r=(3.500+far*6.500+(i%11===1?7:0))*u;g.globalAlpha=d.a*(i%11===1?.6:.96);g.drawImage(glowDot('#ffffff'),d.x-r,d.y-r,r*2,r*2);g.drawImage(glowDot('#ffffff'),d.x-r*.6,d.y-r*.6,r*1.2,r*1.2)}}
if(kind===3){let beat=t/(2.4+lot(i,1)*2)+lot(i,2),n=i+Math.floor(beat)*31,p=loop01(beat),a=Math.sin(p*Math.PI)**1.5,c=stars[i%3]
let x=lot(n,3)*w,y=(.03+lot(n,4)*.9)*h,r=(8+lot(n,5)*11)*u
g.globalAlpha=a*.8;g.drawImage(glowDot('#ffd76a'),x-r*1.5,y-r*1.5,r*3,r*3)
put(x,y,.12,r*(.5+.5*a),a,()=>{g.fillStyle=c;g.beginPath();g.moveTo(0,-1);g.quadraticCurveTo(.1,-.1,1,0);g.quadraticCurveTo(.1,.1,0,1);g.quadraticCurveTo(-.1,.1,-1,0);g.quadraticCurveTo(-.1,-.1,0,-1);g.fill()})}
if(kind===4){let color=['#ffc9e6','#fff0b3','#c9dcff','#e7c7ff'][i],angle=Math.sin(t*.55+i*1.7)*.3+(1.5-i)*.1
put((.14+i*.24)*w,-h*.03,angle,1,.72+.2*Math.sin(t*1.3+i),()=>{g.globalAlpha*=layer==='all'?.85:1;g.drawImage(beamOf(color),-w*.18,0,w*.36,h*1.02)})
for(let j=0;j<7;j++){let d=drift(i*7+j,.03,30,-1),r=(3+lot(j+i*7,5)*4)*u;g.globalAlpha=d.a*(.45+.45*Math.sin(t*2+j*2+i));g.drawImage(glowDot(color),d.x-r,d.y-r,r*2,r*2)}}
if(kind===5){let im=stampImgs[i%2?1:2],left=i%2===0,row=i>>1,size=(30+lot(i,5)*12)*u
if(im)put((left?.045:.955)*w+(row%2?1:-1)*10*u,(.1+row*.19+lot(i,2)*.03)*h,Math.sin(t*1.1+i*1.3)*.2,1+.05*Math.sin(t*1.6+i),.95,()=>g.drawImage(im,-size/2,-size/2,size,size))}
if(kind===6){let p=loop01(t*(.95+.5*lot(i,1))+lot(i,2)),far=lot(i,5),len=(20+far*26)*u,x=(loop01(i*.618+lot(i,3)*.1)*1.2-.02)*w-p*h*.13,y=(p*1.15-.1)*h
g.globalAlpha=.5+far*.4;g.lineCap='round'
for(let [c,wide] of [['#5f8fc4',2.3],['#f2faff',1.1]]){g.strokeStyle=c;g.lineWidth=(.7+far*.6)*wide*u;g.beginPath();g.moveTo(x,y);g.lineTo(x-len*.13,y+len);g.stroke()}
if(i%3===0){let q=loop01(t*(.8+.4*lot(i,6))+lot(i,7)),sx=lot(i+Math.floor(t*(.8+.4*lot(i,6))+lot(i,7))*13,8)*w,sy=(.84+.14*lot(i,9))*h
g.globalAlpha=(1-q)*.75;g.strokeStyle='#f4fbff';g.lineWidth=1.3*u;g.beginPath();g.ellipse(sx,sy,(2+q*13)*u,(1+q*4)*u,0,0,7);g.stroke()}}
if(kind===7){let d=drift(i,.075,42),maple=i%3!==0,size=(.85+lot(i,5)*.75)*u,leaf=maple?mapleLeaf:ginkgoLeaf,c=maple?['#e8603c','#d9433a','#f08a3c'][i%3]:'#f6c243'
put(d.x,d.y,Math.sin(t*.8+i)*1.1+i,size,d.a,()=>{g.fillStyle=c;g.fill(leaf);g.strokeStyle=maple?'#8f2f2470':'#b0761f80';g.lineWidth=.8;g.lineJoin='round';g.stroke(leaf);g.beginPath();g.moveTo(0,12.500);g.lineTo(0,maple?-6:3);if(maple){g.moveTo(0,3);g.lineTo(-5.500,-1);g.moveTo(0,3);g.lineTo(5.500,-1)}g.stroke()},.4+.6*Math.abs(Math.cos(t*(.7+lot(i,7)*.6)+i)))}
if(kind===8){let d=drift(i,.055,24,-1),r=(9+lot(i,5)**2*21)*u
put(d.x,d.y,0,r,d.a*.95,()=>{let f=g.createRadialGradient(-.15,-.2,.2,0,0,1);f.addColorStop(0,'#ffffff08');f.addColorStop(.62,'#e8f6ff38');f.addColorStop(.8,'#ffb9e6b0');f.addColorStop(.92,'#8fd2ffe0');f.addColorStop(1,'#fffffff0');g.fillStyle=f;g.beginPath();g.arc(0,0,1,0,7);g.fill()
g.strokeStyle='#ffffffe6';g.lineWidth=.1;g.lineCap='round';g.beginPath();g.arc(0,0,.7,3.500,4.400);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(.42,.46,.08,0,7);g.fill()},1+.04*Math.sin(t*2+i))}
if(kind===9){let d=drift(i,.06,20,-1),size=(.7+lot(i,5)*.95)*u,c=['#ff7fa6','#ffa9c4','#f2557f','#ffc3b5'][i%4]
put(d.x,d.y,Math.sin(t*.9+i)*.28,size*(1+.06*Math.sin(t*3+i)),d.a*.95,()=>{let f=g.createLinearGradient(0,-8,0,9);f.addColorStop(0,'#fff0f4');f.addColorStop(.35,c);f.addColorStop(1,c);g.fillStyle=f;g.fill(heartLeaf);g.strokeStyle='#ffffffd9';g.lineWidth=1.2;g.stroke(heartLeaf);g.fillStyle='#ffffffb8';g.beginPath();g.ellipse(-4,-3.800,1.900,1.200,-.6,0,7);g.fill()})}
}
g.globalAlpha=1
// 얼굴 위는 옅게 지워, 효과가 표정을 가리지 않게 합니다
if(layer!=='back')for(let {x,y,r} of faces){g.save();g.globalCompositeOperation='destination-out';g.translate(x,y);g.scale(1,1.12)
let f=g.createRadialGradient(0,0,r*.3,0,0,r);f.addColorStop(0,'#000000e0');f.addColorStop(.7,'#000000a0');f.addColorStop(1,'#00000000');g.fillStyle=f;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.restore()}}
// 인물을 그린 자리(x, y)와 배율(z)에서 얼굴이 있는 곳
const faceSpot=(x,y,z)=>({x,y:y+155*z,r:118*z})
// 화면: 배경 꾸미기에서 고른 효과를 1초에 30번 그립니다. 움직임 줄이기와 저사양 모드에서는 쉽니다
let skyId=0,skyLast=0,skyScale=1.5,skyCost=0,skyGap=0,skyRest=31
const skyTime=()=>performance.now()/1000
const skyKind=()=>calm()||!$('lobby').hidden?0:s.weather||0
function skyFrame(cv,w,h,t=skyTime()){
if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
let g=cv.getContext('2d'),{x,y,z}=sceneView(),k=w/scene.width
g.clearRect(0,0,w,h);paintWeather(g,w,h,skyKind(),t,{faces:[faceSpot(x*k,y*k,z*k)]});return cv}
function skyTick(now){
let cv=$('weather');if(!skyKind()||document.hidden){skyId=0;cv.getContext('2d').clearRect(0,0,cv.width,cv.height);return}
skyId=requestAnimationFrame(skyTick)
if(now-skyLast<skyRest||!scene.clientWidth)return
// 그림판이 버거워 프레임 간격이 벌어지면 해상도를 낮추고, 그래도 느리면 1초에 20번만 그립니다
let gap=now-skyLast;if(gap<400)skyGap=skyGap*.9+gap*.1;if(skyGap>skyRest+17&&skyRest<48){if(skyScale>1)skyScale=1;else if(skyScale>.7)skyScale=.7;else skyRest=48;skyGap=0}
skyLast=now;let k=skyKind()===4?.6:Math.min(skyScale,devicePixelRatio||1),start=performance.now()
skyFrame(cv,Math.round(scene.clientWidth*k),Math.round(scene.clientHeight*k))
// 느린 기기에서는 효과만 조금 덜 촘촘하게 그립니다
skyCost=skyCost*.9+(performance.now()-start)*.1;if(skyCost>9&&skyScale>1){skyScale=1;skyCost=0}}
function environment(){if(!skyId)skyId=requestAnimationFrame(skyTick)}
document.addEventListener('visibilitychange',environment)
// 꾸미기 사진: 인물 뒤와 앞에 나눠 그립니다
function skyLayer(g,w,h,kind,layer,faces){
if(!kind)return
let cv=document.createElement('canvas');cv.width=w;cv.height=h;paintWeather(cv.getContext('2d'),w,h,kind,14.2,{layer,faces,count:Math.round(WEATHER[kind][1]*(kind===4||kind===5?1:1.4))});g.drawImage(cv,0,0)}
// 고르기 버튼에 들어가는 작은 그림
function weatherThumb(cv,kind){
let g=cv.getContext('2d'),w=cv.width=132,h=cv.height=96,f=g.createLinearGradient(0,0,0,h),sky=[['#fff4f0','#ffe9ea'],['#cfeaff','#fff0f5'],['#9dbfe6','#dcebfa'],['#4b4a86','#a583bd'],['#553a78','#c05f95'],['#ffe3ea','#fff4e6'],['#7d9dc2','#c9dcec'],['#ffe7c2','#fff6e4'],['#a9dcf2','#e9f7ef'],['#ffd9e4','#fff3ee']][kind]
f.addColorStop(0,sky[0]);f.addColorStop(1,sky[1]);g.fillStyle=f;g.fillRect(0,0,w,h)
if(!kind){g.strokeStyle='#c98a99';g.lineWidth=6;g.lineCap='round';g.beginPath();g.arc(w/2,h/2,21,0,7);g.moveTo(w/2-15,h/2+15);g.lineTo(w/2+15,h/2-15);g.stroke();return}
paintWeather(g,w,h,kind,kind===3?3.4:14.2,{unit:kind===8?.8:kind===5?.62:kind===6?.8:1.05,count:{1:9,2:16,3:9,6:16,7:7,8:8,9:8}[kind]})}
