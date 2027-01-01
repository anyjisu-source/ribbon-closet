// 코디 스튜디오: 한 장 사진과 네컷 사진, 스티커, 액자.
// 사진 한 칸(shot)의 설정은 칸마다 따로 가집니다. null은 '지금 모습 그대로'라는 뜻입니다
const newShot=(more={})=>({expr:null,view:0,zoom:100,dx:0,dy:0,tilt:0,bg:null,weather:null,look:null,lookName:'',friend:null,tone:0,photo:null,...more})
const newPage=(shots,more)=>({shots,stickers:[],past:[],paper:0,caption:'',date:false,...more})
const photoBox={mode:0,shape:0,hi:false,cut:false,focus:-1,pick:0,tab:'shot',group:'fx',brush:'fx:heart:0',color:0,sayShape:0,sel:-1,
one:newPage([newShot()],{}),four:newPage([newShot(),newShot({expr:1,view:1,bg:'p0'}),newShot({expr:9,view:2,bg:'p3'}),newShot({expr:10,view:1,bg:'p4'})],{paper:6,caption:'리본 옷장',date:true})}
const studioPage=()=>photoBox.mode?photoBox.four:photoBox.one
const studioShot=()=>studioPage().shots[photoBox.mode?photoBox.pick:0]
const shotViews=[['전신',715,420,322.5],['반신',390,330,212],['얼굴',262,262,146]]
const shotTones=['원래','화사','따뜻','시원','분홍','필름','흑백','추억']
const backdrops=[['분홍','#ffb9cb'],['하늘','#a9d8f5'],['크림','#ffe9c4'],['보라','#cdb9f2'],['민트','#b5e6d3'],['빨강','#d9485f'],['남색','#4d5a94'],['하양','#f6f2f0']]
// 액자와 네컷 종이. [이름, 바탕색, 무늬, 무늬색, 잠금]. 잠금은 숫자면 도감 벌 수, 글자면 그 옷장의 20벌. 순서는 바꾸지 않습니다
const PAPERS=[['없음','#ffffff'],['딸기','#f998a9'],['라벤더','#b38acb'],['골드','#e3bf75'],['하양','#fffdf8'],['까망','#2f2a35'],['딸기 체크','#fff6f4','check','#f7a3b2'],['하늘 체크','#f6fbff','check','#9fcdf0'],['물방울','#ffc6d4','dots','#ffffff'],['민트 줄무늬','#f3fffa','stripe','#a5dfca'],['하트','#ffe3ea','hearts','#ff9db7'],['구름','#bfe3fa','cloud','#ffffff'],['레몬 꽃','#fff3bf','flower','#ffffff'],
['별밤','#39386e','stars','#ffe28a',10],['꽃밭','#d8f0cf','flower','#ff9db7',20],['무지개','#ffffff','rainbow','#ffffff',30],['레이스','#f3c1cd','lace','#fffdf8',40],['금빛 왕관','#fff0c9','crown','#e2ab3f',50],['보석 가득','#e6dcff','gem','#a688e6',60],['딸기 옷장','#ffe1e1','mark0','#fff','day'],['달빛 드레스룸','#eadcfb','mark1','#fff','gown'],['아이돌 무대','#ffd9ea','mark2','#fff','idol'],
['솜사탕','#ffe3f2','cloud','#ffffff','v7'],['딸기우유','#ffd3db','dots','#fff6f0','v15'],['보랏빛 하트','#6a5596','hearts','#ffb3cf','v22'],['황금 별','#fff1c9','stars','#e8b23a','v30']]
const setCount=k=>journal.discovered.filter(n=>(n>=60?n-60:Math.floor(n/20))===dresses.indexOf(k)).length
const paperOpen=i=>{let need=PAPERS[i][4];return need===undefined||(/^v/.test(need)?journal.days.length>=+need.slice(1):typeof need==='number'?journal.discovered.length>=need:setCount(need)>=20)}
const paperHint=i=>/^v/.test(PAPERS[i][4])?'출석 '+PAPERS[i][4].slice(1)+'일':typeof PAPERS[i][4]==='number'?'도감 '+PAPERS[i][4]+'벌':labels[PAPERS[i][4]]+' 20벌'
const markImages={}
function paintPaper(g,w,h,id,u=Math.min(w,h)/900){
let [,base,kind,c]=PAPERS[id];g.save();g.fillStyle=base;g.fillRect(0,0,w,h)
let scatter=(gap,fn)=>{let n=0;for(let y=-gap*.2,row=0;y<h+gap;y+=gap*.8,row++)for(let x=(row%2?gap/2:0)-gap*.2;x<w+gap;x+=gap){g.save();g.translate(x,y);fn(n++,row);g.restore()}}
if(kind==='check'){let q=46*u;g.fillStyle=c;g.globalAlpha=.5;for(let x=0;x<w;x+=q*2)g.fillRect(x,0,q,h);for(let y=0;y<h;y+=q*2)g.fillRect(0,y,w,q)}
if(kind==='stripe'){let q=40*u;g.fillStyle=c;for(let x=0;x<w;x+=q*2)g.fillRect(x,0,q,h)}
if(kind==='dots'){g.fillStyle=c;scatter(74*u,()=>{g.beginPath();g.arc(0,0,11*u,0,7);g.fill()})}
if(kind==='lace'){g.fillStyle=c;let r=30*u,nx=Math.round(w/(r*1.9)),ny=Math.round(h/(r*1.9)),eye=(x,y)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle=base;g.beginPath();g.arc(x,y,r*.32,0,7);g.fill()};for(let i=0;i<=nx;i++)for(let y of[0,h])eye(i*w/nx,y);for(let i=0;i<=ny;i++)for(let x of[0,w])eye(x,i*h/ny)}
if(kind==='rainbow')['#ffb3c1','#ffd3a8','#fff0ae','#c0ebc6','#b9defa','#d6c8f7'].forEach((v,i,a)=>{g.fillStyle=v;g.beginPath();let q=w/a.length;for(let y=-w;y<h+w;y+=q*a.length){g.moveTo(0,y+i*q);g.lineTo(w,y+i*q-w*.6);g.lineTo(w,y+(i+1)*q-w*.6);g.lineTo(0,y+(i+1)*q)}g.fill()})
let fx={hearts:'heart',stars:'star',cloud:'cloud',crown:'crown',gem:'gem'}[kind]
if(fx)scatter(kind==='cloud'?170*u:112*u,n=>{let k=(kind==='cloud'?1:.38+(n%3)*.1)*u;g.rotate(n%2?.2:-.2);g.scale(k,k);g.globalAlpha=.92;if(kind==='hearts'||kind==='stars'||kind==='cloud'){g.fillStyle=c;if(kind==='cloud')g.fill(new Path2D('M-30 26C-52 24 -50 -6 -29 -5C-28 -32 8 -38 16 -14C40 -22 54 8 38 22C34 27 28 26 24 26Z'));else g.fill(new Path2D(kind==='stars'?starPath(46,.5):heartPath))}else drawFx(g,fx,c)})
if(kind==='flower')scatter(120*u,n=>{let k=(.5+(n%3)*.12)*u;g.scale(k,k);g.fillStyle=c;for(let q=0;q<5;q++){g.beginPath();g.ellipse(Math.cos(q*1.257+n)*24,Math.sin(q*1.257+n)*24,22,22,0,0,7);g.fill()}g.fillStyle='#ffd04a';g.beginPath();g.arc(0,0,14,0,7);g.fill()})
if(kind?.startsWith('mark')){let im=markImages[kind];if(im)scatter(170*u,n=>{g.rotate(n%2?.14:-.14);let k=104*u/Math.max(im.width,im.height);g.drawImage(im,-im.width*k/2,-im.height*k/2,im.width*k,im.height*k)})}
g.restore()}
async function paperReady(id){let k=PAPERS[id][2];if(k?.startsWith('mark')&&!markImages[k])markImages[k]=await decode('art/theme-'+k[4]+'.webp').catch(()=>null)}

// ---- 사진 한 칸 그리기
function shotLook(shot){
let o=clone(shot.look||s)
if(shot.expr!=null){o.expr=shot.expr;o.closedEyes=0;if(!o.lockLip)o.lip=-1}
if(Number.isInteger(shot.bg))o.room=shot.bg
if(shot.weather!=null)o.weather=shot.weather
return o}
function paintBackdrop(g,w,h,i){
let c=backdrops[i][1],n=Math.max(7,Math.round(w/h*9)),q=w/n
g.fillStyle=c;g.fillRect(0,0,w,h)
for(let k=0;k<n;k++){let f=g.createLinearGradient(k*q,0,(k+1)*q,0);f.addColorStop(0,blend(c,'#3c1d2d',.2));f.addColorStop(.3,blend(c,'#ffffff',.22));f.addColorStop(.62,c);f.addColorStop(1,blend(c,'#3c1d2d',.2));g.fillStyle=f;g.globalAlpha=.75;g.fillRect(k*q,0,q+1,h)}
g.globalAlpha=1;let v=g.createRadialGradient(w/2,h*.42,0,w/2,h*.42,Math.max(w,h)*.72);v.addColorStop(0,'#ffffff59');v.addColorStop(.6,'#ffffff00');v.addColorStop(1,blend(c,'#3c1d2d',.6)+'59');g.fillStyle=v;g.fillRect(0,0,w,h)}
function paintTone(g,w,h,tone){
let wash=(mode,color,a=1)=>{g.save();g.globalCompositeOperation=mode;g.globalAlpha=a;g.fillStyle=color;g.fillRect(0,0,w,h);g.restore()}
if(tone===1){wash('soft-light','#ffffff',.5);wash('screen','#ffe9ee',.12)}
if(tone===2)wash('soft-light','#ff9d4a',.5)
if(tone===3)wash('soft-light','#4d9dff',.5)
if(tone===4){wash('soft-light','#ff5f9d',.5);wash('screen','#ffc4d8',.14)}
if(tone===5){wash('multiply','#f6e6c8',.75);wash('lighten','#2c3350',.5)}
if(tone===6)wash('saturation','#808080')
if(tone===7){wash('saturation','#808080');wash('multiply','#ffe6c6',.9);wash('screen','#7a4630',.3)}
if(tone===5||tone===7){let v=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.35,w/2,h/2,Math.hypot(w,h)*.56);v.addColorStop(0,'#2a150c00');v.addColorStop(1,'#2a150c6b');g.fillStyle=v;g.fillRect(0,0,w,h)}}
const shotCache=new Map()
function shotCanvas(shot,w,h,cut){
let key=JSON.stringify([{...shot,photo:shot.photo?.id},shot.look||shot.photo?0:s,w,h,cut]),hit=shotCache.get(key)
if(hit)return hit
let job=(async()=>{
let o=shotLook(shot),pal=shot.photo?null:shot.friend
if(!shot.photo)await Promise.all([...needs(o),...(pal?needs(pal,false):[])].map(fetchArt))
let cv=document.createElement('canvas');cv.width=w;cv.height=h;let g=cv.getContext('2d');g.imageSmoothingQuality='high';g.lineCap=g.lineJoin='round'
if(shot.photo){
let im=shot.photo.img,k=Math.max(w/im.width,h/im.height)*Math.max(1,shot.zoom/100),W=im.width*k,H=im.height*k,slide=(room,v)=>Math.max(-room,Math.min(room,v))
g.drawImage(im,(w-W)/2+slide((W-w)/2,shot.dx*w/100),(h-H)/2+slide((H-h)/2,shot.dy*h/100),W,H);paintTone(g,w,h,shot.tone);return cv}
ctx=g
let [,span,wide,mid]=shotViews[shot.view],z=Math.min(w/(pal?[838,640,500][shot.view]:wide),h/span)*shot.zoom/100,gap=pal?[205,155,120][shot.view]*z:0,x=w/2+shot.dx*w/100,y=h/2-mid*z+shot.dy*h/100
let who=pal?[[o,x-gap],[pal,x+gap]]:[[o,x]],far=[1,1.22,1.5][shot.view],plain=typeof shot.bg==='string',lean=fn=>{g.save();g.translate(w/2,h/2);g.rotate(shot.tilt*Math.PI/180);g.translate(-w/2,-h/2);fn();g.restore()}
let sky=layer=>skyLayer(g,w,h,cut?0:o.weather||0,layer,who.map(([,x])=>faceSpot(x,y,z)))
let room=front=>{if(cut||plain)return;g.save();g.translate(w/2,h*.45);g.scale(far,far);g.translate(-w/2,-h*.45);if(!front)scenePaint(o,w,h);sceneProps(o,w,h,front);g.restore()}
if(plain&&!cut)paintBackdrop(g,w,h,+shot.bg.slice(1))
room(false);sky('back');lean(()=>{for(let [look,x] of who)at(x,y,0,()=>doll(look),z,z)});sky('front');room(true)
if(shot.tone){let mask=cut?document.createElement('canvas'):null;if(mask){mask.width=w;mask.height=h;mask.getContext('2d').drawImage(cv,0,0)}paintTone(g,w,h,shot.tone);if(mask){g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0);g.globalCompositeOperation='source-over'}}
return cv})()
shotCache.set(key,job);job.catch(()=>shotCache.delete(key));if(shotCache.size>10)shotCache.delete(shotCache.keys().next().value)
return job}

// ---- 종이 위에 칸 놓기. 모든 자리는 이 칸 크기로 계산하고, 그릴 때 배율만 바꿉니다
function sheetLayout(){
let p=studioPage(),words=p.caption||p.date
if(!photoBox.mode){
let im=p.shots[0].photo?.img,[w,h]=photoBox.shape===3&&im?(im.width>im.height?[1440,Math.round(1440*im.height/im.width)]:[Math.round(1440*im.width/im.height),1440]):[[1440,1440],[900,1440],[1440,900]][Math.min(2,photoBox.shape)]
let m=p.paper&&!photoBox.cut?Math.min(w,h)*.045:0,foot=words&&m?Math.min(w,h)*.14:m
return {w,h,round:m?10:0,cells:[{x:m,y:m,w:w-m*2,h:h-m-foot}],foot:{x:0,y:words&&!m?h*.985-Math.min(w,h)*.11:h-foot,w,h:m?foot:Math.min(w,h)*.11,over:!m}}}
if(photoBox.mode===1){let c=i=>({x:50,y:50+i*600,w:800,h:570});return {w:900,h:words?2610:2470,round:16,cells:[0,1,2,3].map(c),foot:{x:0,y:2430,w:900,h:150}}}
if(photoBox.mode===2){let c=i=>({x:60+i%2*758,y:60+(i>>1)*896,w:722,h:860});return {w:1600,h:words?2040:1876,round:22,cells:[0,1,2,3].map(c),foot:{x:0,y:1822,w:1600,h:190}}}
let c=i=>i?{x:60+(i-1)*505.333,y:1116,w:469.333,h:600}:{x:60,y:60,w:1480,h:1020}
return {w:1600,h:words?1950:1776,round:22,cells:[0,1,2,3].map(c),foot:{x:0,y:1722,w:1600,h:200}}}
const dayWord=()=>{let d=new Date();return d.getFullYear()+'. '+(d.getMonth()+1)+'. '+d.getDate()}
function drawSheet(g,L,shots,region,scale){
let p=studioPage();g.setTransform(scale,0,0,scale,-region.x*scale,-region.y*scale);g.imageSmoothingQuality='high'
let paper=photoBox.cut&&!photoBox.mode?0:p.paper,bare=!photoBox.mode&&!paper
if(!bare)paintPaper(g,L.w,L.h,paper)
L.cells.forEach((c,i)=>{if(!shots[i])return;g.save();if(L.round){let box=new Path2D();box.roundRect(c.x,c.y,c.w,c.h,L.round);g.fillStyle='#fffdfb';g.strokeStyle='#fffdfb';g.lineWidth=10;if(paper!==4)g.stroke(box);g.clip(box)}g.drawImage(shots[i],c.x,c.y,c.w,c.h);g.restore()})
let f=L.foot,words=[p.caption,p.date?dayWord():''].filter(Boolean)
if(words.length){
let size=Math.min(f.h*(words.length>1?.44:.5),L.w*.085),dark=lightOf(PAPERS[paper][1])<.45,line=(text,px,y)=>{g.font='800 '+px+'px "Ribbon Round","Apple SD Gothic Neo","Malgun Gothic",sans-serif';let fit=Math.min(1,L.w*.9/g.measureText(text).width);g.font=g.font.replace(/[\d.]+px/,px*fit+'px');g.lineJoin='round';g.strokeStyle=f.over?'#ffffffe6':PAPERS[paper][2]?PAPERS[paper][1]:'#0000';g.lineWidth=px*.28;g.strokeText(text,L.w/2,y);g.fillStyle=dark&&!f.over?'#fff6ea':'#b8385c';g.fillText(text,L.w/2,y)}
g.textAlign='center';g.textBaseline='middle'
if(words.length>1){line(words[0],size,f.y+f.h*.36);line(words[1],size*.56,f.y+f.h*.8)}else line(words[0],size*(p.caption?1:.8),f.y+f.h*.54)}
for(let st of p.stickers){let im=stickerNow(st.id);if(!im)continue;let b=stickerBox(st,L);g.save();g.translate(b.x,b.y);g.rotate(st.r);g.scale(st.flip?-1:1,1);g.drawImage(im,-im.width*b.k/2,-im.height*b.k/2,im.width*b.k,im.height*b.k);g.restore()}}
// 스티커는 붙은 칸을 기준으로 자리를 기억해, 배치를 바꿔도 그 칸을 따라갑니다
const cellBase=c=>Math.min(c.w,c.h)*.23
function stickerBox(st,L){let c=L.cells[st.cell]||L.cells[0];return {x:c.x+st.x*c.w,y:c.y+st.y*c.h,k:cellBase(c)*st.s/300}}
function moveSticker(st,L,x,y){
let old=L.cells[st.cell]||L.cells[0],gap=c=>Math.hypot(Math.max(c.x-x,0,x-c.x-c.w),Math.max(c.y-y,0,y-c.y-c.h)),n=L.cells.map(gap).reduce((b,v,i,a)=>v<a[b]?i:b,0),c=L.cells[n]
st.s*=cellBase(old)/cellBase(c);st.cell=n;st.x=(x-c.x)/c.w;st.y=(y-c.y)/c.h}

// ---- 편집 화면
let shown=null,snapTicket=0
async function paintSnap(){
let cv=$('snap');if(!cv)return
let ticket=++snapTicket,p=studioPage(),L=sheetLayout(),c=photoBox.mode&&photoBox.focus>=0?L.cells[photoBox.focus]:null,m=c?Math.min(c.w,c.h)*.06:0
let region=c?{x:c.x-m,y:c.y-m,w:c.w+m*2,h:c.h+m*2}:{x:0,y:0,w:L.w,h:L.h},scale=photoBox.mode?1250/Math.max(region.w,region.h):1
$('snapWrap')?.classList.add('busy')
let seen=L.cells.map(k=>k.x<region.x+region.w&&k.x+k.w>region.x&&k.y<region.y+region.h&&k.y+k.h>region.y)
let [shots]=await Promise.all([Promise.all(L.cells.map((k,i)=>seen[i]?shotCanvas(p.shots[i],Math.round(k.w*scale),Math.round(k.h*scale),photoBox.cut&&!photoBox.mode):null)),paperReady(p.paper),...p.stickers.map(st=>loadSticker(st.id).catch(()=>{}))])
if(ticket!==snapTicket||$('snap')!==cv)return
cv.width=Math.round(region.w*scale);cv.height=Math.round(region.h*scale);shown={L,shots,region,scale};$('snapWrap')?.classList.remove('busy');drawNow()}
function drawNow(){
let cv=$('snap');if(!cv||!shown)return
let g=cv.getContext('2d'),{L,shots,region,scale}=shown;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);drawSheet(g,L,shots,region,scale)
let px=region.w/Math.max(1,cv.clientWidth)
if(photoBox.mode&&photoBox.focus<0&&photoBox.tab==='shot'){let c=L.cells[photoBox.pick];g.strokeStyle='#e0446c';g.lineWidth=5*px;g.beginPath();g.roundRect(c.x-3*px,c.y-3*px,c.w+6*px,c.h+6*px,L.round);g.stroke()}
let st=studioPage().stickers[photoBox.sel];if(st&&stickerNow(st.id)){
let b=selectedBox();g.save();g.translate(b.x,b.y);g.rotate(st.r);for(let [v,w,dash] of [['#ffffff',4,[]],['#e0446c',2.2,[7,5]]]){g.strokeStyle=v;g.lineWidth=w*px;g.setLineDash(dash.map(n=>n*px));g.strokeRect(-b.w,-b.h,b.w*2,b.h*2)}g.setLineDash([]);g.restore()
let spots=handleSpots();for(let mark of ['turn','x']){g.save();g.translate(...spots[mark]);if(mark==='turn')g.rotate(st.r);g.scale(px,px);g.fillStyle='#fff';g.strokeStyle='#e0446c';g.lineWidth=2.4;g.beginPath();g.arc(0,0,14,0,7);g.fill();g.stroke();g.lineCap='round';g.beginPath();if(mark==='x'){g.moveTo(-5,-5);g.lineTo(5,5);g.moveTo(5,-5);g.lineTo(-5,5)}else{g.moveTo(-5,-5);g.lineTo(5,5);g.moveTo(-5,0);g.lineTo(-5,-5);g.lineTo(0,-5);g.moveTo(5,0);g.lineTo(5,5);g.lineTo(0,5)}g.stroke();g.restore()}}}
// 떼기(x)와 돌리기(turn) 단추 자리. 큰 스티커의 모서리가 사진 밖으로 나가도 단추는 안쪽에 남깁니다
function handleSpots(){
let st=studioPage().stickers[photoBox.sel],b=selectedBox(),q=shown.region,m=17*q.w/Math.max(1,$('snap').clientWidth),c=Math.cos(st.r),d=Math.sin(st.r),inside=(u,v)=>[Math.max(q.x+m,Math.min(q.x+q.w-m,b.x+u*c-v*d)),Math.max(q.y+m,Math.min(q.y+q.h-m,b.y+u*d+v*c))]
return {turn:inside(b.w,b.h),x:inside(-b.w,-b.h)}}
function selectedBox(st=studioPage().stickers[photoBox.sel]){
let b=stickerBox(st,shown.L),im=stickerNow(st.id),px=shown.region.w/Math.max(1,$('snap').clientWidth);return {...b,w:Math.max(20*px,(im.width/2-18)*b.k),h:Math.max(20*px,(im.height/2-18)*b.k)}}
function keepStickers(){let p=studioPage();p.past.push(JSON.stringify(p.stickers));if(p.past.length>60)p.past.shift()}
function undoSticker(){let p=studioPage();if(!p.past.length)return note('더 되돌릴 스티커가 없어요');p.stickers=JSON.parse(p.past.pop());photoBox.sel=-1;paintSnap();syncStudio()}
function clearStickers(){let p=studioPage();if(!p.stickers.length)return;keepStickers();p.stickers=[];photoBox.sel=-1;drawNow();syncStudio()}
async function addSticker(id,x,y){
let p=studioPage();if(p.stickers.length>=80)return note('스티커는 80장까지 붙일 수 있어요')
if(!shown)return
let st={id,cell:0,x:.5,y:.5,s:id.startsWith('say')?.72:id.startsWith('tape')?1.1:1,r:0,flip:false},{L,region}=shown
if(x==null){let c=photoBox.mode?L.cells[photoBox.focus>=0?photoBox.focus:photoBox.pick]:L.cells[0],[u,v]=[[.17,.2],[.83,.22],[.16,.58],[.84,.6],[.18,.86],[.82,.86],[.5,.9],[.34,.1],[.66,.1]][p.stickers.filter(v=>v.cell===L.cells.indexOf(c)).length%9];x=c.x+c.w*u;y=c.y+c.h*v}
st.cell=Math.max(0,L.cells.findIndex(c=>x>=c.x&&x<=c.x+c.w&&y>=c.y&&y<=c.y+c.h));moveSticker(st,L,x,y);st.s=id.startsWith('say')?.72:id.startsWith('tape')?1.1:1
keepStickers();p.stickers.push(st);photoBox.sel=p.stickers.length-1;sfx('tap')
try{await loadSticker(id)}catch{p.stickers=p.stickers.filter(v=>v!==st);photoBox.sel=-1;note('스티커를 불러오지 못했어요')}
drawNow();syncStudio()}
function changeSticker(action){
let p=studioPage(),st=p.stickers[photoBox.sel];if(!st)return note('사진에서 스티커를 먼저 눌러 주세요')
keepStickers()
if(action==='small')st.s=Math.max(.25,st.s/1.15)
if(action==='big')st.s=Math.min(5,st.s*1.15)
if(action==='left')st.r-=Math.PI/12
if(action==='right')st.r+=Math.PI/12
if(action==='flip')st.flip=!st.flip
if(action==='up'){p.stickers.splice(photoBox.sel,1);p.stickers.push(st);photoBox.sel=p.stickers.length-1}
if(action==='down'){p.stickers.splice(photoBox.sel,1);p.stickers.unshift(st);photoBox.sel=0}
if(action==='copy'){if(p.stickers.length>=80)return note('스티커는 80장까지 붙일 수 있어요');p.stickers.push({...st,x:st.x+.08,y:st.y+.08});photoBox.sel=p.stickers.length-1}
if(action==='delete'){p.stickers.splice(photoBox.sel,1);photoBox.sel=-1}
drawNow();syncStudio()}
function hitSticker(x,y){
let list=studioPage().stickers;for(let i=list.length-1;i>=0;i--){let st=list[i];if(!stickerNow(st.id))continue;let b=selectedBox(st),c=Math.cos(-st.r),d=Math.sin(-st.r),u=(x-b.x)*c-(y-b.y)*d,v=(x-b.x)*d+(y-b.y)*c;if(Math.abs(u)<b.w&&Math.abs(v)<b.h)return i}return -1}
function snapEvents(cv){
let hold=new Map(),drag=null,frame=0,soon=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;drawNow()})}
let spot=e=>{let r=cv.getBoundingClientRect();return {x:shown.region.x+(e.clientX-r.left)/r.width*shown.region.w,y:shown.region.y+(e.clientY-r.top)/r.height*shown.region.h}}
let pair=()=>{let [a,b]=[...hold.values()];return {d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)),r:Math.atan2(b.y-a.y,b.x-a.x)}}
let once=()=>{if(!drag.kept){keepStickers();drag.kept=true}}
cv.onpointerdown=e=>{
if(!shown||hold.size>1)return;if(e.isTrusted)cv.setPointerCapture(e.pointerId);let p=spot(e),st=studioPage().stickers[photoBox.sel],px=shown.region.w/cv.clientWidth;hold.set(e.pointerId,p)
if(hold.size===2){if(st&&drag?.kind!=='turn')drag={kind:'pinch',...pair(),s:st.s,a:st.r,kept:drag?.kept};return}
if(st&&stickerNow(st.id)){let b=selectedBox(),spots=handleSpots(),near=([x,y])=>Math.hypot(p.x-x,p.y-y)<24*px
if(near(spots.x)){hold.clear();changeSticker('delete');return}
if(near(spots.turn)){drag={kind:'turn',d:Math.max(1,Math.hypot(p.x-b.x,p.y-b.y)),r:Math.atan2(p.y-b.y,p.x-b.x),s:st.s,a:st.r};return}}
let n=hitSticker(p.x,p.y)
if(n>=0){photoBox.sel=n;let b=stickerBox(studioPage().stickers[n],shown.L);drag={kind:'move',dx:b.x-p.x,dy:b.y-p.y,x:e.clientX,y:e.clientY};drawNow();syncStudio();return}
drag={kind:'tap',x:e.clientX,y:e.clientY}}
cv.onpointermove=e=>{
if(!hold.has(e.pointerId)||!drag||!shown)return;let p=spot(e),st=studioPage().stickers[photoBox.sel];hold.set(e.pointerId,p)
if(drag.kind==='tap'){if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>12)drag=null;return}
if(!st)return
if(drag.kind==='move'){if(!drag.kept&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)return;once();let L=shown.L;moveSticker(st,L,Math.max(0,Math.min(L.w,p.x+drag.dx)),Math.max(0,Math.min(L.h,p.y+drag.dy)))}
else{let b=stickerBox(st,shown.L),now=drag.kind==='pinch'?hold.size<2?null:pair():{d:Math.max(1,Math.hypot(p.x-b.x,p.y-b.y)),r:Math.atan2(p.y-b.y,p.x-b.x)};if(!now)return;once();st.s=Math.max(.25,Math.min(5,drag.s*now.d/drag.d));st.r=drag.a+now.r-drag.r}
soon()}
let end=e=>{
if(!hold.delete(e.pointerId))return;let was=drag;if(hold.size){drag=null;return}drag=null
if(was?.kind!=='tap'||e.type!=='pointerup'||!shown)return
let p=spot(e),n=shown.L.cells.findIndex(c=>p.x>=c.x&&p.x<=c.x+c.w&&p.y>=c.y&&p.y<=c.y+c.h)
if(photoBox.tab==='stick'){if(photoBox.brush)addSticker(photoBox.brush,p.x,p.y);return}
photoBox.sel=-1;if(photoBox.mode&&n>=0&&n!==photoBox.pick){photoBox.pick=n;syncStudio()}drawNow()}
cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=end
cv.addEventListener('wheel',e=>{let st=studioPage().stickers[photoBox.sel];if(!st)return;e.preventDefault();st.s=Math.max(.25,Math.min(5,st.s*Math.exp(-Math.max(-80,Math.min(80,e.deltaY))*.002)));soon()},{passive:false})}
// 펼쳐 놓은 조절 판. data-set은 지금 칸의 값, data-page는 사진 전체의 값을 바꿉니다
const studioTabs=[['form','모양'],['shot','꾸미기'],['stick','스티커'],['paper','액자']]
function photo(tab){
if(tab)photoBox.tab=tab
photoBox.sel=-1;shown=null
pop('코디 스튜디오','<div class="studio"><div class="studioView"><div id="snapWrap"><canvas id="snap" aria-label="꾸미는 사진"></canvas></div><div class="cutBar" id="cutBar"></div></div><div class="studioSide"><div class="studioTabs" role="tablist">'+studioTabs.map(([k,n])=>'<button role="tab" data-tab="'+k+'">'+n+'</button>').join('')+'</div><div class="studioBody" id="studioBody"></div><div class="line studioEnd"><button onclick="gallery()">사진첩</button><button class="accent" onclick="downloadPhoto()">사진 저장</button></div></div></div>')
for(let b of modal.querySelectorAll('[data-tab]'))b.onclick=()=>{photoBox.tab=b.dataset.tab;if(photoBox.tab!=='stick')photoBox.sel=-1;studioSide();drawNow()}
$('studioBody').onclick=studioClick;$('cutBar').onclick=e=>{let b=e.target.closest('[data-cut]');if(!b)return;photoBox.focus=+b.dataset.cut;if(photoBox.focus>=0)photoBox.pick=photoBox.focus;photoBox.sel=-1;syncStudio();paintSnap()}
snapEvents($('snap'));studioSide();paintSnap()}
const strip=(title,inner,cls='')=>'<h3>'+title+'</h3><div class="strip '+cls+'">'+inner+'</div>'
const setBtn=(k,v,body,cls='')=>'<button class="'+cls+'" data-set="'+k+'" data-v="'+esc(JSON.stringify(v))+'">'+body+'</button>'
const pageBtn=(k,v,body,cls='',more='')=>'<button class="'+cls+'" data-page="'+k+'" data-v="'+esc(JSON.stringify(v))+'"'+more+'>'+body+'</button>'
function studioSide(){
let body=$('studioBody'),tab=photoBox.tab;if(!body)return
body.scrollTop=0;let p=studioPage()
if(tab==='form')body.innerHTML=strip('사진 종류',['한 장','네컷 세로','네컷 네모','네컷 큰 사진'].map((n,i)=>pageBtn('mode',i,'<i class="form f'+i+'">'+'<b></b>'.repeat(i?4:1)+'</i>'+n,'tall')).join(''),'wrap')+(photoBox.mode?'':strip('비율',['정사각','세로','가로'].map((n,i)=>pageBtn('shape',i,n)).join('')+(p.shots[0].photo?pageBtn('shape',3,'찍은 사진 그대로'):''),'wrap')+strip('배경',pageBtn('cut',false,'배경 포함')+pageBtn('cut',true,'투명 배경'),'wrap'))+strip('저장 크기',pageBtn('hi',false,'보통')+pageBtn('hi',true,'크고 선명하게'),'wrap')+'<p>네컷 사진은 아래 번호를 눌러 칸마다 표정, 배경, 옷, 스티커를 따로 꾸밀 수 있어요.</p>'
if(tab==='shot'){
let looks=[['지금 코디',null],...book.slice(0,24).map(o=>[o.name||names[o.theme],o])]
body.innerHTML='<div class="line shotTools" id="shotTools"><strong id="shotName"></strong>'+(photoBox.mode?'<button data-act="mix">표정 섞기</button><button data-act="all">모든 칸에 똑같이</button>':'')+'<button data-act="reset">처음으로</button></div><div id="photoNote"></div>'
+strip('사진 넣기','<button data-act="stage">지금 화면 찍어 넣기</button><button data-act="pickPhoto">사진첩에서 고르기</button>','wrap')
+'<div class="liveOnly">'+strip('표정',setBtn('expr',null,'<span class="plain">그대로</span>','pic')+moodNames.map((n,i)=>setBtn('expr',i,'<canvas data-face="'+i+'"></canvas><small>'+n+'</small>','pic')).join(''))
+strip('크게 보기',shotViews.map(([n],i)=>setBtn('view',i,n)).join(''),'wrap')
+strip('배경',setBtn('bg',null,'<span class="plain">지금<br>방</span>','pic')+backdrops.map(([n,c],i)=>setBtn('bg','p'+i,'<i class="cloth" style="background:repeating-linear-gradient(90deg,#0000 0 9px,#3c1d2d2e 14px,#ffffff59 17px,#0000 21px),'+c+'"></i><small>'+n+'</small>','pic')).join('')+img.roomThumb.map((im,i)=>setBtn('bg',i,'<img loading="lazy" alt="" src="'+artUrl(im.path)+'"><small>배경 '+(i+1)+'</small>','pic')).join(''))
+strip('날씨',setBtn('weather',null,'지금 그대로')+WEATHER.map(([n],i)=>setBtn('weather',i,n)).join(''))
+strip('옷',looks.map(([n],i)=>'<button data-look="'+i+'">'+esc(n)+'</button>').join(''))
+strip('친구와 함께','<button data-pal="-1">혼자</button>'+journal.friends.map((f,i)=>'<button data-pal="'+i+'">'+esc(f.name||'친구 '+(i+1))+'</button>').join('')+'<button data-act="friends">친구 만들기</button>')+'</div>'
+strip('사진 색감',shotTones.map((n,i)=>setBtn('tone',i,n)).join(''))
+'<h3>자리 맞추기</h3>'+[['zoom','크기',50,220],['dx','좌우',-50,50],['dy','위아래',-50,50],['tilt','기울기',-30,30]].map(([k,n,a,b])=>'<label class="tone'+(k==='tilt'?' liveOnly':'')+'">'+n+'<input type="range" data-slide="'+k+'" min="'+a+'" max="'+b+'"></label>').join('')
drawFaces()
for(let el of body.querySelectorAll('[data-slide]')){let wait=0;el.oninput=()=>{studioShot()[el.dataset.slide]=+el.value;if(!wait)wait=requestAnimationFrame(()=>{wait=0;paintSnap()})}}}
if(tab==='stick'){
body.innerHTML='<div class="stickTools" id="stickTools">'+[['small','작게'],['big','크게'],['left','왼쪽 돌리기'],['right','오른쪽 돌리기'],['flip','뒤집기'],['up','맨 앞'],['down','맨 뒤'],['copy','하나 더'],['delete','떼기']].map(([k,n])=>'<button data-edit="'+k+'">'+n+'</button>').join('')+'</div><div class="strip groupRow">'+stickerGroups.map(([k,n])=>'<button data-group="'+k+'">'+n+'</button>').join('')+'</div><div class="inkRow" id="inkRow">'+inkSet.map((c,i)=>'<button data-ink="'+i+'" style="background:'+c+'" aria-label="스티커 색 '+(i+1)+'"></button>').join('')+'</div><div id="sayBox" hidden><div class="line"><input id="sayText" maxlength="14" placeholder="직접 써서 붙이기" aria-label="스티커에 쓸 글자"><button data-act="say">붙이기</button></div><div class="strip">'+sayShapes.map((n,i)=>'<button data-shape="'+i+'">'+n+'</button>').join('')+'</div></div><div class="stickGrid" id="stickGrid"></div><p>스티커를 누르면 붙고, 사진의 빈 곳을 톡 누르면 하나 더 붙어요. 붙인 스티커는 끌어서 옮기고, 모서리를 끌거나 두 손가락으로 크기와 방향을 바꿔요.</p><div class="line"><button data-act="undo">되돌리기</button><button data-act="clear">모두 떼기</button></div>'
fillStickers()
$('sayText').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('studioBody').querySelector('[data-act=say]').click()}}}
if(tab==='paper'){
body.innerHTML=strip(photoBox.mode?'종이':'액자',PAPERS.map((v,i)=>photoBox.mode&&!i?'':pageBtn('paper',i,'<canvas width="120" height="120" data-sheet="'+i+'"></canvas><small>'+v[0]+'</small>'+(paperOpen(i)?'':'<em>'+paperHint(i)+'</em>'),'pic'+(paperOpen(i)?'':' locked'))).join(''),'grid')+'<h3>사진 글</h3><div class="line"><input id="captionText" maxlength="18" placeholder="사진에 넣을 글" aria-label="사진에 넣을 글" value="'+esc(p.caption)+'"></div>'+strip('날짜',pageBtn('date',true,'넣기')+pageBtn('date',false,'빼기'),'wrap')+(photoBox.cut&&!photoBox.mode?'<p>투명 배경에는 액자가 붙지 않아요.</p>':'')+'<p>잠긴 액자는 코디 도감을 모으거나 출석하면 열려요. 지금 '+journal.discovered.length+'벌을 모았어요.</p>'
body.querySelectorAll('[data-sheet]').forEach(async cv=>{let i=+cv.dataset.sheet;await paperReady(i);let g=cv.getContext('2d');if(i)paintPaper(g,120,120,i,.34);g.fillStyle='#ffffffd9';g.beginPath();g.roundRect(24,20,72,i?70:80,7);g.fill();g.strokeStyle='#e9c3cd';g.lineWidth=2;if(!i)g.stroke();if(i===4){g.beginPath();g.roundRect(1,1,118,118,14);g.stroke()}})
$('captionText').oninput=e=>{p.caption=e.target.value;clearTimeout(tmCaption);tmCaption=setTimeout(paintSnap,250)}}
syncStudio()}
let tmCaption=0
// 표정 그림은 지금 칸의 옷과 머리로 그립니다. 한 번에 몰아 그리지 않아 화면이 멈추지 않습니다
function drawFaces(){
let list=[...modal.querySelectorAll('[data-face]')],base=shotLook({...studioShot(),expr:null}),step=()=>{
for(let cv of list.splice(0,4)){if(!cv.isConnected)return;cv.width=cv.height=150;let o={...base,expr:+cv.dataset.face,closedEyes:0,lip:base.lockLip?base.lip:-1};withArt(needs(o,false),()=>{ctx=cv.getContext('2d');ctx.lineCap=ctx.lineJoin='round';ctx.imageSmoothingQuality='high';at(75,86,0,()=>face(o),.72,.72)})}
if(list.length)setTimeout(step,16)};step()}
let stickList=[]
function fillStickers(){
let box=$('stickGrid');if(!box)return
stickList=stickersIn(photoBox.group,photoBox.color)
if(photoBox.group==='say')stickList=stickList.map(([id,n],i)=>['say:'+(photoBox.sayShape<0?i%sayShapes.length:photoBox.sayShape)+':'+photoBox.color+':'+n,n])
box.className='stickGrid '+photoBox.group
box.innerHTML=stickList.map(([id,n,lock],i)=>{let im=stickerSource(id),drawn=!im||/^(medal|zoo)/.test(id);return '<button data-stick="'+i+'" title="'+esc(lock||n)+'" aria-label="'+esc(n)+(lock?' (잠김)':'')+'"'+(lock?' class="locked"':'')+'>'+(id.startsWith('icon')?'<img alt="" loading="lazy" src="'+pictures[id.split(':')[1]]+'">':drawn?'<canvas data-i="'+i+'"></canvas>':'<img alt="" loading="lazy" src="'+artUrl(im.path)+'">')+(lock?'<em>?</em>':'')+'</button>'}).join('')
let list=stickList;box.querySelectorAll('canvas').forEach(cv=>paintLater(cv,[],async()=>{let im=await loadSticker(list[+cv.dataset.i][0]).catch(()=>null);if(!im||!cv.isConnected)return;let k=Math.min(1,220/Math.max(im.width,im.height));cv.width=im.width*k;cv.height=im.height*k;let g=cv.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,cv.width,cv.height)}))}
function syncStudio(){
let body=$('studioBody');if(!body)return
let p=studioPage(),shot=studioShot(),on=(b,v)=>{b.classList.toggle('on',v);b.setAttribute('aria-pressed',v)}
for(let b of modal.querySelectorAll('[data-tab]')){b.classList.toggle('on',b.dataset.tab===photoBox.tab);b.setAttribute('aria-selected',b.dataset.tab===photoBox.tab)}
$('cutBar').hidden=!photoBox.mode
$('cutBar').innerHTML=photoBox.mode?[-1,0,1,2,3].map(i=>'<button data-cut="'+i+'" class="'+(i===photoBox.focus?'on':i===photoBox.pick?'pick':'')+'" aria-pressed="'+(i===photoBox.focus)+'">'+(i<0?'전체':i+1+'번')+'</button>').join(''):''
for(let b of body.querySelectorAll('[data-set]'))on(b,JSON.stringify(shot[b.dataset.set])===b.dataset.v)
for(let b of body.querySelectorAll('[data-page]')){let k=b.dataset.page;on(b,JSON.stringify(k in photoBox?photoBox[k]:p[k])===b.dataset.v)}
for(let b of body.querySelectorAll('[data-look]'))on(b,+b.dataset.look?shot.lookName===b.textContent&&!!shot.look:!shot.look)
for(let b of body.querySelectorAll('[data-pal]'))on(b,+b.dataset.pal<0?!shot.friend:journal.friends[+b.dataset.pal]===shot.friend)
for(let el of body.querySelectorAll('[data-slide]'))el.value=shot[el.dataset.slide]
if($('shotName')){$('shotName').textContent=photoBox.mode?photoBox.pick+1+'번 사진':'사진 꾸미기';body.classList.toggle('hasPhoto',!!shot.photo);$('photoNote').innerHTML=shot.photo?'<div class="line"><span>찍은 사진을 넣었어요.</span><button data-act="noPhoto">사진 빼기</button></div>':''}
if($('stickTools')){$('stickTools').classList.toggle('off',!p.stickers[photoBox.sel]);for(let b of body.querySelectorAll('[data-group]'))on(b,b.dataset.group===photoBox.group);for(let b of body.querySelectorAll('[data-ink]'))on(b,+b.dataset.ink===photoBox.color);for(let b of body.querySelectorAll('[data-shape]'))on(b,+b.dataset.shape===photoBox.sayShape);for(let b of body.querySelectorAll('[data-stick]'))on(b,stickList[+b.dataset.stick]?.[0]===photoBox.brush)
$('inkRow').hidden=!['fx','say','tape'].includes(photoBox.group);$('sayBox').hidden=photoBox.group!=='say'}}
function studioClick(e){
let b=e.target.closest('button');if(!b)return
let d=b.dataset,p=studioPage(),shot=studioShot()
if(d.set){shot[d.set]=JSON.parse(d.v);if(d.set==='view')Object.assign(shot,{dx:0,dy:0,zoom:100})}
else if(d.page){let v=JSON.parse(d.v);if(d.page==='paper'&&!paperOpen(v))return note(/^출석/.test(paperHint(v))?paperHint(v)+'째 선물이에요':'코디 도감에서 '+paperHint(v)+'을 모으면 열려요')
if(d.page in photoBox)photoBox[d.page]=v;else p[d.page]=v
if(d.page==='mode'){photoBox.focus=-1;photoBox.pick=0;photoBox.sel=-1;studioSide()}}
else if(d.look){let n=+d.look,o=n?book[n-1]:null;shot.look=o?clone(o):null;shot.lookName=o?b.textContent:'';drawFaces()}
else if(d.pal)shot.friend=journal.friends[+d.pal]||null
else if(d.edit)return changeSticker(d.edit)
else if(d.group){photoBox.group=d.group;fillStickers();$('stickGrid').scrollTop=0;return syncStudio()}
else if(d.ink){photoBox.color=+d.ink;let st=p.stickers[photoBox.sel],recolor=id=>{let v=id.split(':');if(['fx','tape','say'].includes(v[0]))v[2]=d.ink;return v.join(':')};photoBox.brush=photoBox.brush&&recolor(photoBox.brush);fillStickers();if(st&&recolor(st.id)!==st.id){keepStickers();st.id=recolor(st.id);paintSnap()}return syncStudio()}
else if(d.shape){photoBox.sayShape=+d.shape;let st=p.stickers[photoBox.sel];if(st?.id.startsWith('say:')){keepStickers();let v=st.id.split(':');v[1]=d.shape;st.id=v.join(':');paintSnap()}fillStickers();return syncStudio()}
else if(d.stick){let [id,,lock]=stickList[+d.stick];if(lock)return note(lock);photoBox.brush=id;return addSticker(id)}
else if(d.act==='say'){let text=$('sayText').value.trim();if(!text)return $('sayText').focus();photoBox.brush='say:'+photoBox.sayShape+':'+photoBox.color+':'+text;$('sayText').value='';return addSticker(photoBox.brush)}
else if(d.act==='undo')return undoSticker()
else if(d.act==='clear')return clearStickers()
else if(d.act==='mix')mixShots()
else if(d.act==='all'){p.shots=p.shots.map(()=>({...shot}));note('네 칸을 똑같이 맞췄어요')}
else if(d.act==='reset')Object.assign(shot,newShot())
else if(d.act==='noPhoto'){shot.photo=null;if(photoBox.shape===3)photoBox.shape=0}
else if(d.act==='pickPhoto')return gallery(0,true)
else if(d.act==='stage'){shot.photo=stagePhoto();Object.assign(shot,{zoom:100,dx:0,dy:0});if(!photoBox.mode)photoBox.shape=3}
else if(d.act==='friends')return friendsMenu()
else return
syncStudio();paintSnap()}
// 네 칸의 표정, 크기, 배경 천을 서로 다르게 뽑습니다
function mixShots(){
let draw=(n,k)=>{let a=Array.from({length:n},(_,i)=>i),o=[];while(o.length<k)o.push(...a.splice(Math.random()*a.length|0,1));return o},faces=draw(moodNames.length,4),cloth=draw(backdrops.length,4)
photoBox.four.shots.forEach((v,i)=>{if(!v.photo)Object.assign(v,{expr:faces[i],view:[0,1,2,1][(i+(Math.random()*4|0))%4],bg:Math.random()<.35?null:'p'+cloth[i],tilt:[0,0,-6,6][Math.random()*4|0],zoom:100,dx:0,dy:0})})}
let photoId=0
const asPhoto=im=>({id:++photoId,img:im})
// 무대에 보이는 그대로(확대, 날씨, 바람 포함) 한 장으로 옮깁니다
function stagePhoto(){return asPhoto(stageCanvas())}
function stageCanvas(){
if(visibleBlink){visibleBlink=false;paintScene()}
let view=$('scene'),wind=$('wind'),cv=document.createElement('canvas');cv.width=view.width;cv.height=view.height
let g=cv.getContext('2d');g.drawImage(view,0,0);if(wind.width&&wind.height)g.drawImage(wind,0,0,cv.width,cv.height)
if(skyKind())g.drawImage(skyFrame(document.createElement('canvas'),cv.width,cv.height),0,0)
return cv}
// 저장할 사진은 화면과 따로, 고른 크기로 다시 그립니다
async function makePhoto(){
let p=studioPage(),L=sheetLayout(),scale=photoBox.hi?photoBox.mode?1.6:2560/1440:1,cut=photoBox.cut&&!photoBox.mode
let shots=[];for(let [i,c] of L.cells.entries())shots.push(await shotCanvas(p.shots[i],Math.round(c.w*scale),Math.round(c.h*scale),cut))
await Promise.all([paperReady(p.paper),...p.stickers.map(st=>loadSticker(st.id).catch(()=>{}))])
let cv=document.createElement('canvas');cv.width=Math.round(L.w*scale);cv.height=Math.round(L.h*scale);drawSheet(cv.getContext('2d'),L,shots,{x:0,y:0},scale);return cv}
const toBlob=(cv,type='image/png',q)=>new Promise((ok,no)=>cv.toBlob(b=>b?ok(b):no(Error('blob')),type,q))
function saveFile(blob,name='RibbonCloset-'+Date.now()+(blob.type==='image/jpeg'?'.jpg':'.png')){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
let savingPhoto=false
async function downloadPhoto(){
if(savingPhoto)return;savingPhoto=true;sfx('shutter')
try{
let cv=await makePhoto();saveFile(await toBlob(cv));if(!calm())$('snap')?.animate([{opacity:.35},{opacity:1}],{duration:260})
let kept=await keepPhoto(cv,photoBox.cut&&!photoBox.mode).catch(()=>false);note(kept?'사진을 저장했어요. 사진첩에도 담았어요 ♡':'사진을 저장했어요 ♡')
}catch{note('사진을 만들지 못했어요. 크기를 보통으로 바꿔 다시 눌러 주세요.')}finally{savingPhoto=false}}

// ---- 찰칵: 캐릭터만 보는 화면의 촬영 버튼
let shotUrl='',shotBlob=null,shotSheet=null
async function snapView(){
sfx('shutter');let cv=stageCanvas()
if(!calm()){let flash=document.createElement('div');flash.className='flash';$('stage').append(flash);flash.animate([{opacity:.9},{opacity:0}],{duration:380,easing:'ease-out'}).onfinish=()=>flash.remove();setTimeout(()=>flash.remove(),600)}
let blob;try{blob=await toBlob(cv)}catch{return note('사진을 만들지 못했어요. 다시 찍어 주세요.')}
if(shotUrl)URL.revokeObjectURL(shotUrl)
shotBlob=blob;shotSheet=cv;shotUrl=URL.createObjectURL(blob)
pop('찰칵! 잘 나왔어요','<img class="shotView" src="'+shotUrl+'" alt="방금 찍은 사진"><div class="line"><button class="accent" onclick="saveShot()">사진 저장</button>'+(canShare(blob)?'<button onclick="sharePhoto(shotBlob)">보내기</button>':'')+'<button onclick="decorateShot()">스티커로 꾸미기</button><button onclick="shotToFour()">네컷에 넣기</button><button onclick="modal.close()">다시 찍기</button></div>')}
async function saveShot(){if(!shotBlob)return;saveFile(shotBlob);modal.close();let kept=await keepPhoto(shotSheet).catch(()=>false);note(kept?'사진을 저장했어요. 사진첩에도 담았어요 ♡':'사진을 저장했어요 ♡')}
function decorateShot(im=shotSheet){photoBox.mode=0;photoBox.shape=3;photoBox.cut=false;photoBox.one.shots[0]=newShot({photo:asPhoto(im)});photoBox.one.stickers=[];photoBox.one.past=[];photo('stick')}
// 옷을 갈아입으며 한 장씩 찍어 넣을 수 있게, 비어 있는 다음 칸을 채웁니다
function shotToFour(im=shotSheet){
if(!photoBox.mode)photoBox.mode=1
let shots=photoBox.four.shots,n=shots.findIndex(v=>!v.photo);if(n<0)n=(photoBox.pick+1)%4
shots[n]=newShot({photo:asPhoto(im)});photoBox.pick=n;photoBox.focus=-1;photo('shot');let left=shots.filter(v=>!v.photo).length;note(n+1+'번에 넣었어요.'+(left?' 닫고 더 찍어 넣어도 돼요.':''))}
const photoFile=blob=>new File([blob],'RibbonCloset.'+(blob.type==='image/jpeg'?'jpg':'png'),{type:blob.type})
const canShare=blob=>!!navigator.canShare?.({files:[photoFile(blob)]})
async function sharePhoto(blob){try{await navigator.share({files:[photoFile(blob)],title:'리본 옷장'})}catch(e){if(e.name!=='AbortError')saveFile(blob)}}

// ---- 사진첩: 이 기기의 브라우저 안(IndexedDB)에 보관합니다
const PHOTO_MAX=200,photoDB=()=>previewMode?'ribbonPhotosDev':'ribbonPhotos'
let photoOpen=null,photoUrls=[]
function openPhotos(){return photoOpen??=new Promise((ok,no)=>{
let r=indexedDB.open(photoDB(),1);r.onupgradeneeded=()=>r.result.createObjectStore('photos',{keyPath:'id',autoIncrement:true})
r.onsuccess=()=>{r.result.onversionchange=()=>{r.result.close();photoOpen=null};ok(r.result)};r.onerror=r.onblocked=e=>{photoOpen=null;no(e.type==='blocked'?Error('blocked'):r.error||Error('db'))}})}
async function photoStore(mode,fn){let db=await openPhotos();return new Promise((ok,no)=>{let t=db.transaction('photos',mode),q=fn(t.objectStore('photos'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)})}
async function keepPhoto(cv,clear=false){
if(await photoStore('readonly',o=>o.count())>=PHOTO_MAX){note('사진첩이 가득 찼어요. 사진첩에서 몇 장 지워 주세요.');return false}
let k=Math.min(1,360/Math.max(cv.width,cv.height)),t=document.createElement('canvas');t.width=Math.round(cv.width*k);t.height=Math.round(cv.height*k);let g=t.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(cv,0,0,t.width,t.height)
let blob=clear?await toBlob(cv):await toBlob(cv,'image/jpeg',.93),thumb=clear?await toBlob(t):await toBlob(t,'image/jpeg',.86)
await photoStore('readwrite',o=>o.add({date:Date.now(),blob,thumb}));navigator.storage?.persist?.().catch(()=>{});return true}
const photoUrl=blob=>{let u=URL.createObjectURL(blob);photoUrls.push(u);return u}
function dropUrls(){for(let u of photoUrls)URL.revokeObjectURL(u);photoUrls=[]}
let galleryPage=0,galleryPick=false
async function gallery(page=galleryPage,pick=false){
galleryPick=pick;let ids
try{ids=(await photoStore('readonly',o=>o.getAllKeys())).reverse()}catch{return pop('사진첩','<p>이 브라우저에서는 사진첩을 쓸 수 없어요. 시크릿 창이면 일반 창에서 열어 주세요.</p>')}
let per=12,last=Math.max(0,Math.ceil(ids.length/per)-1);page=galleryPage=Math.max(0,Math.min(page,last))
let rows=await Promise.all(ids.slice(page*per,page*per+per).map(id=>photoStore('readonly',o=>o.get(id))));dropUrls()
pop(pick?'넣을 사진 고르기':'사진첩 · '+ids.length+'장',(rows.length?'<div class="photoGrid">'+rows.map(v=>'<button data-id="'+v.id+'"><img alt="'+new Date(v.date).toLocaleDateString('ko-KR')+' 사진" src="'+photoUrl(v.thumb)+'"></button>').join('')+'</div>':'<p>아직 담은 사진이 없어요.<br>사진을 저장하면 여기에도 모여요.</p>')+'<div class="line">'+(page?'<button onclick="gallery('+(page-1)+','+pick+')">이전</button>':'')+(page<last?'<button onclick="gallery('+(page+1)+','+pick+')">다음</button>':'')+(pick?'<button onclick="photo()">돌아가기</button>':'<button class="accent" onclick="play();photo()">사진 찍으러 가기</button>')+'</div>'+(pick?'':'<p class="fine">코디 백업과 별도로 사진 원본을 보관해요. 같은 사진은 한 번만 불러와요.</p><div class="line"><button onclick="exportPhotos()">사진 전체 백업</button><button onclick="document.getElementById(\'photoArchive\').click()">사진 복원</button><input hidden id="photoArchive" type="file" accept=".rphotos" onchange="importPhotos(this.files[0]);this.value=\'\'"></div>'))
for(let b of modal.querySelectorAll('[data-id]'))b.onclick=()=>galleryPick?usePhoto(+b.dataset.id):photoDetail(+b.dataset.id)}
async function photoImage(id){let v=await photoStore('readonly',o=>o.get(id));let u=URL.createObjectURL(v.blob);try{return await decode(u)}finally{setTimeout(()=>URL.revokeObjectURL(u),5000)}}
async function usePhoto(id){let shot=studioShot();shot.photo=asPhoto(await photoImage(id));Object.assign(shot,{zoom:100,dx:0,dy:0});if(!photoBox.mode)photoBox.shape=3;photo('shot')}
let openPhoto=null
async function photoDetail(id){
let v=openPhoto=await photoStore('readonly',o=>o.get(id));if(!v)return gallery();dropUrls()
pop(new Date(v.date).toLocaleDateString('ko-KR',{year:'numeric',month:'long',day:'numeric'}),'<img class="shotView" alt="사진첩 사진" src="'+photoUrl(v.blob)+'"><div class="line"><button class="accent" onclick="saveFile(openPhoto.blob)">기기에 저장</button>'+(canShare(v.blob)?'<button onclick="sharePhoto(openPhoto.blob)">보내기</button>':'')+'<button onclick="photoImage('+id+').then(decorateShot)">스티커로 꾸미기</button><button onclick="photoImage('+id+').then(shotToFour)">네컷에 넣기</button><button onclick="erasePhoto('+id+')">지우기</button><button onclick="gallery()">목록</button></div>')}
async function erasePhoto(id,yes=false){
if(!yes)return pop('이 사진을 지울까요?','<p>지운 사진은 되돌릴 수 없어요.</p><div class="line"><button onclick="photoDetail('+id+')">취소</button><button onclick="erasePhoto('+id+',true)">지우기</button></div>')
await photoStore('readwrite',o=>o.delete(id));gallery()}
async function erasePhotoBook(){try{let db=await Promise.race([openPhotos(),new Promise(r=>setTimeout(r,800))]);db?.close()}catch{}photoOpen=null
await new Promise(done=>{try{let r=indexedDB.deleteDatabase(photoDB());r.onsuccess=r.onerror=r.onblocked=done}catch{done()}setTimeout(done,1200)})}

// 큰 사진은 문자열로 변환하지 않고 헤더 뒤에 Blob으로 이어 붙입니다.
async function photoArchive(){
let rows=await photoStore('readonly',o=>o.getAll())
if(!rows.length)return null
let manifest=rows.map(p=>[p.date,p.blob.type,p.blob.size,p.thumb.size])
let header=new TextEncoder().encode(JSON.stringify(manifest))
return new Blob(['RPH1',String(header.length).padStart(6,'0'),header,...rows.flatMap(p=>[p.blob,p.thumb])],{type:'application/octet-stream'})}
async function exportPhotos(){
try{let archive=await photoArchive()
if(!archive)return note('사진첩에 사진이 없어요.')
saveFile(archive,'RibbonPhotos-'+Date.now()+'.rphotos')}
catch{note('사진을 읽지 못했어요. 기기 저장 공간을 확인해 주세요.')}}
async function parsePhotos(file){
let start=await file.slice(0,10).text()
if(!/^RPH1[0-9]{6}$/.test(start))throw Error('format')
let pos=10+Number(start.slice(4))
let list=JSON.parse(await file.slice(10,pos).text())
if(!Array.isArray(list)||!list.length||list.length>PHOTO_MAX)throw Error('count')
let rows=[]
for(let [date,type,size,small] of list){
if(!Number.isSafeInteger(date)||date<0||date>8640000000000000||!['image/jpeg','image/png'].includes(type)||
!Number.isInteger(size)||size<1||size>64*1024*1024||!Number.isInteger(small)||small<1||small>2*1024*1024||pos+size+small>file.size)throw Error('data')
let blob=file.slice(pos,pos+size,type),thumb=file.slice(pos+size,pos+size+small,type)
pos+=size+small
for(let part of [blob,thumb]){
let image=await createImageBitmap(part,{resizeWidth:32,resizeHeight:32})
image.close()}
rows.push({date,blob,thumb})}
if(pos!==file.size)throw Error('length')
return rows}
async function mergePhotos(rows){
let db=await openPhotos()
return new Promise((resolve,reject)=>{
let tx=db.transaction('photos','readwrite'),table=tx.objectStore('photos'),q=table.getAll(),added=0,full=false
tx.oncomplete=()=>resolve(added)
tx.onabort=()=>reject(full?Error('full'):tx.error)
q.onsuccess=()=>{
let key=p=>[p.date,p.blob.type,p.blob.size,p.thumb.size].join('-'),seen=new Set(q.result.map(key))
let add=rows.filter(p=>{let k=key(p);if(seen.has(k))return false;seen.add(k);return true})
if(q.result.length+add.length>PHOTO_MAX){full=true;tx.abort();return}
for(let p of add)table.add(p)
added=add.length}})}
async function importPhotos(file){
if(!file)return
let rows
try{rows=await parsePhotos(file)}catch{return note('리본 옷장 사진 백업 파일을 확인해 주세요.')}
try{let count=await mergePhotos(rows);await gallery(0);note(count?count+'장을 추가했어요.':'모두 사진첩에 있는 사진이에요.')}
catch(e){note(e.message==='full'?'200장을 초과해 복원을 중단했어요.':'사진을 복원하지 못했어요. 저장 공간을 확인해 주세요.')}}
