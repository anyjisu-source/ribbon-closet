const $=id=>document.getElementById(id), scene=$('scene'),modal=$('modal'),names=['딸기 옷장','달빛 드레스룸','아이돌 스테이지'],inks=['#b73957','#804690','#ad284d']


const labels={lashes:'속눈썹',eyeform:'눈 모양',shadow:'섀도',tops:'상의',skirts:'치마',day:'원피스',pants:'바지',coats:'겉옷',hats:'장식',shoes:'신발',gown:'공주복',idol:'무대복',heads:'머리',expr:'표정',make:'화장',iris:'눈동자',brow:'눈썹',nose:'코',lip:'입모양',blush:'볼터치',skin:'얼굴색',shape:'얼굴형',glass:'안경',room:'배경'}
let faceKeys='expr make iris brow nose lip blush skin shape glass eyeform lashes shadow'.split(' '),wear='tops skirts day pants coats hats shoes gown idol'.split(' '),dresses=['day','gown','idol']
const skin='#ffdfcd #ffe9dc #fff0e1 #ffe3dc #ffd9c4 #fcd0b6 #fbd5b0 #f2c5a2 #ecb898 #e2ae8c #dfa58d #d19c7a #c58a6b #b67f62 #a87053 #965f47 #86523c #764737 #683d2e #5a342a'.split(' ')
const iris='#673523 #462b22 #251c23 #885734 #c07b35 #ce9445 #6e8338 #416843 #318477 #2d778b #508fcb #344b88 #384071 #8e63ab #58367d #ba6882 #ab4655 #743442 #74737a #505058'.split(' ')
const pink='#ff947e #f17475 #ffa9ad #f58267 #e77696 #ec6855 #fa779c #d54959 #fc996a #d27888 #e582ac #df8694 #d592c1 #ec7b5d #da5262 #ffabb9 #ff829b #c58282 #bd586b #ef775b'.split(' ')
let theme=0,cat='tops',s,historyList=[],book=[],tm
const studioNames=['딸기 마들렌','달빛 세레나데','오로라 비트']
function runwayLook(t){
 let v=fresh(t)
 return {...v,[dresses[t]]:20,shoes:20+t,heads:30+t,hats:[0,1,-1][t],iris:[0,1,4][t],eyeSize:105,irisGlow:4,lashLength:110,liner:2,eyeRound:104,blushPower:82,eyeYOffset:1,browHeight:1,lipGloss:88,lashes:[4,6,8][t],make:[0,2,3][t],expr:[0,0,1][t],shape:[0,1,2][t]}
}
function fresh(t){return {theme:t,room:t*10,heads:0,hats:t,shoes:t,tops:0,skirts:0,pants:0,coats:-1,day:0,gown:0,idol:0,suit:dresses[t],bottom:'skirts',expr:0,make:0,iris:0,brow:0,nose:0,lip:-1,blush:0,skin:0,shape:0,eyeform:0,lashes:2,glass:-1,tint:{}}}
const previewMode=location.pathname.endsWith('tablet-preview.html');let existed=false;let looks=[0,1,2].map(runwayLook)
const slot=previewMode?'ribbonDev3':'ribbonWardrobe3'
function readSlot(raw){try{let o=JSON.parse(raw);if(o&&Array.isArray(o.looks)&&o.looks.length===3&&o.looks.every(v=>v&&typeof v==='object'&&Number.isInteger(v.heads)&&v.heads>=0&&v.heads<33&&Number.isInteger(v.room)&&v.room>=0&&v.room<30)&&Array.isArray(o.book)&&[0,1,2].includes(o.theme))return o}catch{}return null}
let usedBackup=false
try{let raw=localStorage[slot],o=readSlot(raw);if(!o&&(raw||localStorage[slot+'Last']||localStorage[slot+'Prev'])){o=readSlot(localStorage[slot+'Last'])||readSlot(localStorage[slot+'Prev']);usedBackup=true;try{if(raw)localStorage[slot+'Broken']=raw}catch{}}if(o){existed=true;looks=o.looks;theme=o.theme;book=o.book}}catch{}
s=looks[theme]||fresh(theme);cat=s.suit||'tops'
let wiping=false
function store(){if(wiping)return true;try{let v=JSON.stringify({looks,theme,book}),previous=localStorage[slot]
if(!readSlot(v)){note('코디를 확인해 주세요. 기존 저장본을 유지했어요.');return false}
if(previous!==v&&readSlot(previous))try{localStorage[slot+'Prev']=previous}catch{}
try{localStorage[slot]=v}catch{localStorage.removeItem(slot+'Prev');localStorage[slot]=v}try{localStorage[slot+'Last']=v}catch{}return true}catch{note('저장할 공간이 부족해요. 앨범에서 백업해 주세요.');return false}}
function clone(v){return JSON.parse(JSON.stringify(v))}
function note(msg){clearTimeout(tm);$('toast').textContent=msg;$('toast').hidden=false;tm=setTimeout(()=>$('toast').hidden=true,1900)}
const eyeX=[159,425,693,965,158,413,695,965,150,425,689,965,154,427,692,966,157,427,694,968],eyeY=[177,179,180,175,463,465,464,462,730,732,734,729,1005,1007,1004,1003,1276,1277,1277,1277]
let ctx
function oval(x,y,w,h,f,b,l=1.5){ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,7);paint(f,b,l)}
function paint(f,b,l){if(f){ctx.fillStyle=f;ctx.fill()}if(b){ctx.strokeStyle=b;ctx.lineWidth=l;ctx.stroke()}}
function path(d,f,b,l=2){let p=new Path2D(d);if(f){ctx.fillStyle=f;ctx.fill(p)}if(b){ctx.lineWidth=l;ctx.strokeStyle=b;ctx.stroke(p)}}
function at(x,y,a,fn,sx=1,sy=1){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(sx,sy);fn();ctx.restore()}
function grad(x,y,r,a,b){let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);return g}
const dyes=['#fff1da','#f6cd73','#ff9eba','#c53640','#be96cd','#94b9db','#9db087','#75615b']
function colorOf(o,k,i=o[k]){return o.tint[k+':'+i]||0}
const dyed=new Map()
function fabric(im,n,k,i){
if(!n)return im
let id=[k,i,n,im.path].join()
if(dyed.has(id))return dyed.get(id)
let c=document.createElement('canvas');c.width=im.width;c.height=im.height
let g=c.getContext('2d');g.drawImage(im,0,0)
let layer=g.getImageData(0,0,c.width,c.height),v=layer.data
let rgb=(validHex(n)?n:dyes[n]).slice(1).match(/../g).map(s=>parseInt(s,16))
for(let p=0;p<v.length;p+=4){
if(!v[p+3])continue
let r=v[p],b=v[p+2],a=v[p+1],lum=(r*.27+a*.61+b*.12),sat=Math.max(r,a,b)-Math.min(r,a,b)
let alpha=(k==='shoes'&&lum>194&&sat<61?0:1)*Math.min(1,Math.max(0,(lum-18)/40))*Math.min(1,Math.max(0,(250-lum)/31))*(.66+.34*Math.min(1,sat/40))
let shade=lum<168?lum/168:1,white=Math.max(0,(lum-168)/100)
for(let j=0;j<3;j++){let val=rgb[j]*shade+(255-rgb[j])*white;v[p+j]+=alpha*(val-v[p+j])}
}
g.putImageData(layer,0,0);keepTexture(dyed,id,c,prefs.light?24e6:prefs.hd?90e6:60e6);return c
}
function sprite(o,k,x,y,w,h,i=o[k]){if(i<0)return;let a=fabricImage(k,i);ctx.drawImage(styleFabric(o,k,i,a),x-w/2,y,w,h||w*a.height/a.width)}
function equipped(o,k){if(k==='shoes'&&o.boots>=0)return false;if(dresses.includes(k))return o.suit===k;if(k==='tops')return !o.suit;if(k==='skirts'||k==='pants')return !o.suit&&o.bottom===k;return o[k]>=0}
function tint(i){
if(!equipped(s,cat)){note('먼저 색을 바꿀 아이템을 골라 주세요');return}
snapshot();softCut='look';s.tint[cat+':'+s[cat]]=i;store()
let selected=$('grid').querySelector('.pick canvas');if(selected)preview(selected,cat,s[cat]);redraw();colors()
}

const layers=new Map()
function keepTexture(map,key,c,limit){
let size=c.width*c.height*4;map.bytes=(map.bytes||0)+size
for(let [k,v] of map){if(map.bytes<=limit)break;map.delete(k);map.bytes-=v.width*v.height*4}
map.set(key,c)}
// 화면에 크게 그릴 때는 3배 원화, 작은 미리보기는 1배로 그려 속도를 지킵니다
function detail(){return ctx.canvas.width>=400?(prefs.light||quickDraw?1.5:prefs.hd||ctx.canvas.id==='hairDemo'||(ctx.canvas===scene||stagePaint)&&zoomK>1.25?4:3):1}
function texture(key,w,h,draw){
if(!layers.has(key)){
let c=document.createElement('canvas');c.width=w;c.height=h
let g=c.getContext('2d',{willReadFrequently:true});draw(g)
keepTexture(layers,key,c,prefs.light?36e6:prefs.hd?150e6:104e6);return c
}
return layers.get(key)
}
function soft(x,y,w,h,col,alpha=1){
ctx.save();ctx.globalAlpha*=alpha
at(x,y,0,()=>oval(0,0,w,w,grad(0,0,w,col,col+'00')),1,h/w)
ctx.restore()
}
const rgbOf=hex=>hex.slice(1).match(/../g).map(x=>parseInt(x,16))
const blend=(hex,v,t)=>'#'+rgbOf(hex).map((x,i)=>Math.round(x*(1-t)+rgbOf(v)[i]*t).toString(16).padStart(2,'0')).join('')
// 피부색마다 어울리는 그늘색과 윤기색을 그 색에서 직접 뽑습니다. 고정된 색을 얹으면 어두운 피부가 잿빛으로 떠 보입니다
const lightOf=c=>{let [r,g,b]=rgbOf(c);return clamp(((r*.3+g*.59+b*.11)-55)/170)}
const deepOf=c=>'#'+rgbOf(c).map((x,i)=>Math.round(x*[.87,.68,.62][i]).toString(16).padStart(2,'0')).join('')
const glowOf=c=>blend(c,blend('#ee9a66','#ffe9d6',lightOf(c)),.2+.42*lightOf(c))
const edgeOf=c=>blend(deepOf(c),'#5e2a1f',.5)
const clamp=x=>Math.min(1,Math.max(0,x))
// 머리의 밝은 윤기를 이마 피부로 잘못 알고 구멍 내지 않도록, 넓게 이어진 피부 영역만 골라냅니다
// 머리 그림판의 세로 크기. 허리까지 오는 긴 머리도 잘리지 않습니다
const HAIR_H=360
// 21번째부터는 앞머리(heads)와 뒷머리(headback)를 미리 나눠 둔 그림이라 피부를 지우는 과정이 필요 없습니다
// 몸 뒤로 넘어가는 긴 머리
const longHair=o=>[20,21,30,31,32].includes(o.heads)||!!freshPage(o.heads)?.ok&&[3,11,25].includes(o.heads)
function skinArea(v,W,S){
let w=320,h=324,m=new Uint8Array(w*h),t=new Uint8Array(w*h)
for(let y=0;y<h;y++)for(let x=0;x<w;x++){let p=4*(Math.floor((y+.5)*S)*W+Math.floor((x+.5)*S));m[y*w+x]=v[p+3]>90&&v[p+1]>122&&v[p]>180&&v[p+2]>v[p]*.6?1:0}
// want=0: 주변에 빈칸이 있으면 깎기, want=1: 주변에 피부가 있으면 넓히기
let pass=(src,dst,r,want,dx)=>{
let step=dx?1:w
for(let y=0;y<h;y++)for(let x=0;x<w;x++){
let n=y*w+x,at=dx?x:y,end=(dx?w:h)-1,found=false
for(let j=-r;j<=r&&!found;j++)if(at+j>=0&&at+j<=end)found=src[n+j*step]===want
dst[n]=found?want:1-want}}
pass(m,t,3,0,true);pass(t,m,3,0,false);pass(m,t,5,1,true);pass(t,m,5,1,false)
// 경계가 계단처럼 보이지 않게 번지게 한 뒤, 칸 사이를 이어서 읽습니다
let f=Float32Array.from(m),b=new Float32Array(w*h)
for(let step of [1,w,1,w]){for(let n=2*step;n<w*h-2*step;n++)b[n]=(f[n-2*step]+f[n-step]+f[n]+f[n+step]+f[n+2*step])/5;[f,b]=[b,f]}
return (x,y)=>{let i=Math.max(0,Math.min(w-2,x-.5|0)),j=Math.max(0,Math.min(h-2,y-.5|0)),u=clamp(x-.5-i),k=clamp(y-.5-j),n=j*w+i;return clamp(((f[n]*(1-u)+f[n+1]*u)*(1-k)+(f[n+w]*(1-u)+f[n+w+1]*u)*k)*2)}}
// 귀 옆에서 묶은 머리와 짧은 머리는 턱 옆이 이미 비어 있습니다
const keepsInside=i=>[30,31,32,20,21,22,26,28,29].includes(i)
// 앞머리와 뒷머리는 같은 원화에서 나누므로, 방금 풀어 둔 원화를 한 번 더 씁니다
// 새 원화의 세로 결을 읽어 색과 분리합니다. 1회만 준비하고 모든 머리색에 재사용합니다.
let silkMap
function hairFibers(){
if(!fiberArt.ok)return null
if(silkMap)return silkMap
let c=document.createElement('canvas');c.width=c.height=1024
let g=c.getContext('2d');g.drawImage(fiberArt,0,0,1024,1024)
let a=g.getImageData(0,0,1024,1024).data,b=new Int8Array(1024*1024)
for(let n=0;n<b.length;n++){
let p=4*n,L=a[p+1],x=n&1023
if(x>5&&x<1018)b[n]=Math.max(-60,Math.min(60,L-(a[p-19]+a[p+21]+a[p-7]+a[p+9])*.25))
}
silkMap=b;return b
}
// 정수리 쪽은 가르마에서 양쪽으로 흐르고, 아래는 스타일별 곡률을 따릅니다.
function fiberRows(i,S,H){
let rows=new Float32Array(H*2),amp=[0,1,2,4,6,2,1,2,3,1,0,3,0,2,0,6,3,5,1,1,0,0,4,3,5,5,6,4,0,1,4,6,7][i]
for(let n=0;n<H;n++){
let y=n/S-160
rows[2*n]=1+.008*Math.min(72,Math.max(0,-y-38))
rows[2*n+1]=amp*Math.sin(y*.095+i)*clamp((y+63)/45)
}
return rows
}
// 바깥 윤곽에서 시작해 다시 머리 안으로 들어오는 가는 잔머리. 얼굴 안쪽은 건드리지 않습니다.
function flyaways(g,data,S,id,front){
if(S<1.5||front&&id<20)return
let {width:W,data:v}=data,seed=733+id*199+(front?37:0)
let rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
g.save();g.scale(S,S);g.globalCompositeOperation='destination-over'
for(let dir of [0,-1,1]){
if(id>=20&&(front?dir!==0:dir===0))continue
let vertical=dir!==0,edge=[],start=vertical?50:83,end=vertical?265:237
function sample(x,y){return 4*(Math.round(y*S)*W+Math.round(x*S))}
for(let a=start;a<=end;a++){
let b=2
for(;b<132;b++){
let p=vertical?sample(160+dir*(160-b),a):sample(a,b)
if(v[p+3]>155)break
}
edge[a]=b
}
for(let a=start+2;a<end-18;a+=18+Math.floor(rand()*16)){
let len=25+Math.floor(rand()*22),z=a+len,m=a+(len>>1)
if(z>end||edge[a]>96||edge[z]>96||Math.abs(edge[a]-edge[z])>len*.94)continue
let mid=(edge[a]+edge[z])/2
if(Math.abs(edge[m]-mid)>4)continue
let point=(u,b)=>vertical?[160+dir*(160-b),u]:[u,b]
let [x,y]=point(m,edge[m]+3),p=sample(x,y)
if(v[p+3]<130)continue
let color='rgb('+v[p]+','+v[p+1]+','+v[p+2]+')'
{
let arch=1.6+rand()*2.1,depth=3.1,ctrl=2*(edge[m]-arch)-mid-depth
let [ax,ay]=point(a,edge[a]+depth),[bx,by]=point(z,edge[z]+depth),[cx,cy]=point(m+rand()*5-2.5,ctrl)
g.fillStyle=color;g.globalAlpha=.52
g.beginPath();g.moveTo(ax,ay);g.quadraticCurveTo(cx,cy,bx,by)
g.quadraticCurveTo(cx+(vertical?dir:0)*.92,cy-(vertical?0:1)*.92,ax,ay);g.fill()
}
}
}
g.restore()
}
const bangEnds=[131,129,132,129,130,130,132,131,130,130,131,129,128,129,130,129,130,131,131,129].map(y=>(y-174)/2.1)
// 눈 옆의 계단 모양을 실제 옆머리 색으로 덮고 눈썹 위 짧은 가닥은 끝으로 갈수록 가늘게 잇습니다.
// 앞머리 원화에서 누락된 짧은 선들. 양쪽 끝점과 폭을 같은 좌표계에 두고 염색 후의 색을 뽑아 연결합니다.
const strandEnds={
0:[[26.4,-41,29.6,-34.1,1.42],[-33.8,-40,-36,-31,.32]],
1:[[-29.8,-41.6,-27.5,-32.8,.78],[18.9,-43,21.5,-32,.36]],
3:[[-27,-40.7,-26,-32.4,.53]],
13:[[33.6,-41.6,36.9,-33.2,1.53]],
16:[[-24.8,-41,-24.6,-32,.33],[22.1,-42.5,23.6,-33.6,.47]],
18:[[-25.4,-40.7,-23,-32.8,.86],[-34.4,-41,-36,-33,.82],[22.4,-41,26,-32,.38]]
}
function stitchEnds(g,S,id){
let lines=[...(strandEnds[id]||[])]
// 앞머리 끝이 수평으로 끊긴 부분에만 원래 결 색의 잔머리를 연결합니다.
if(S>=3&&id<20){
let w=100*S,p=g.getImageData(110*S,99*S,w,44*S).data
for(let x=2*S;x<w-2*S;x+=Math.round(1.27*S)){
 let end=dx=>{let y=44*S-1;while(y>0&&p[(y*w+x+dx)*4+3]<162)y--;return y}
 let y=end(0),u=x/S-50,v=y/S-61
 if(v< -47||v> -24||Math.abs(end(S)-y)>2*S||Math.abs(end(-S)-y)>2*S)continue
 let curl=Math.sign(u)*(.52+.6*Math.cos(u*.41+id))
 lines.push([u,v-1.35,u+curl,v+1.15+.95*Math.sin(u*.79+id)+.4*Math.sin(2*u),.42+.21*Math.cos(u*2)])
}
}
if(!lines.length)return
g.save();g.scale(S,S);g.translate(160,160)
for(let [x,y,X,Y,w] of lines){
let px=g.getImageData(Math.round((160+x)*S)-2,Math.round((160+y)*S)-2,5,5).data,best=0
for(let n=4;n<px.length;n+=4)if(px[n+3]>px[best+3])best=n
if(px[best+3]<30)continue
g.fillStyle='rgb('+px[best]+','+px[best+1]+','+px[best+2]+')'
g.globalAlpha=w<.55?.76:.95
g.beginPath();g.moveTo(x-w*.38,y);g.bezierCurveTo(x-w*.16,y+3,X-w*.91,Y-2,X-w*.04,Y)
g.lineTo(X+w*.04,Y);g.bezierCurveTo(X+w*.27,Y-2,x+w*.85,y+3,x+w*.38,y);g.closePath();g.fill()
}
g.restore()
}
function finishFringe(data,S,i){
let W=data.width,a=data.data,at=(x,y)=>4*((160*S+y)*W+160*S+x)
if(i===21){
for(let d of [-1,1])for(let r=-27*S;r<58*S;r++){
let y=r/S,start=63.4+3*clamp((y-23)/23)-6.4*clamp((-y-2)/18)**2-1.3*Math.sin(y*.068)
let strength=clamp((y+18)/13)*clamp((49-y)/14)
for(let b=Math.floor(49*S);b<79*S;b++){
let x=b/S,p=at(d*b,r),q=at(d*Math.round((69+.52*(x-start)+.38*Math.sin(y*.09))*S),Math.round((-18+Math.min(1,Math.max(0,(y+18)/58))*12)*S))
let edge=clamp((x-start+.32*Math.sin(y*.24))*1.65+.5)
let k=strength*clamp((79-x)/5)
if(x<start-1){a[p+3]*=1-k;continue}
if(a[q+3]<90)continue
for(let c=0;c<3;c++)a[p+c]=a[p+c]*(1-k)+a[q+c]*k
a[p+3]=a[p+3]*(1-k)+a[q+3]*k*edge
}
}
}
if(i<20||i===24||i===29)return
let radius=Math.round(1.65*S),ends=[],left=Math.round(-52*S),right=-left
for(let x=left;x<=right;x++){
let y=-14*S|0
while(y>-61*S&&a[at(x,y)+3]<145)y--
ends.push(y)
}
for(let x=left+radius;x<right-radius;x++){
let u=x/S,idx=x-left,last=ends[idx],sum=0,n=0
if(last< -46*S||last>=-14*S)continue
for(let j=-radius;j<=radius;j++){let v=ends[idx+j];if(Math.abs(last-v)<8*S){sum+=v;n++}}
let end=sum/n+S*(.35+.65*Math.sin(u*.32+i)+.32*Math.sin(u*.67))
if(i===21&&Math.abs(u)>17&&Math.abs(u)<44){
for(let y=Math.floor(-29*S);y<last;y++){
let p=at(x,y),q=at(x,y-7*S),m=clamp((-y/S-20)/3)*clamp((y/S+29)/2)
if(a[q+3]>170)for(let c=0;c<3;c++)a[p+c]+=(a[q+c]-a[p+c])*m
}
}
for(let y=Math.floor(Math.min(last,end)-2*S);y<=Math.ceil(Math.max(last,end)+S);y++){
let p=at(x,y),q=at(x,last-Math.ceil(1.6*S)),k=clamp(.5+(end-y)/(.95*S))
if(a[q+3]<140)continue
if(y>=last-S)for(let c=0;c<3;c++)a[p+c]=a[q+c]
if(y>=last-S||k<1)a[p+3]=255*k
}
}
}
let rawHair={}
// 원화의 빛과 결만 옮기고, 앞머리·귀·얼굴의 투명 경계는 보존합니다.
function sheetReady(i){return !!hdStyles.get(i)?.ok}
function polishHair(g,i,S,dyed){
let {im,n,rows}=coutureCells[i]
if(!im.ok||prefs.light||S<2)return
let sw=im.naturalWidth/3,sh=im.naturalHeight/rows,w=Math.round(sw),h=Math.round(sh)
let plate=texture('silkplate'+[i,!!dyed],w,h,p=>{
 p.drawImage(im,n%3*sw,Math.floor(n/3)*sh,sw,sh,0,0,w,h)
 let raw=p.getImageData(0,0,w,h),v=raw.data
 for(let j=0;j<v.length;j+=4){
 let r=v[j],b=v[j+2],l=(r+v[j+1]*2+b)/4
 let strength=clamp((r-b-9)/41)*clamp((238-b)/55)
 if(dyed){v[j]=v[j+1]=v[j+2]=l>120?255:28;strength*=Math.min(.38,Math.abs(l-120)/265)}
 v[j+3]=Math.round(255*strength)
 }
 p.putImageData(raw,0,0)
})
g.save();g.globalCompositeOperation='source-atop';g.globalAlpha=dyed?.68:.46;g.imageSmoothingQuality='high'
g.drawImage(plate,0,0,320*S,320*S*480/420)
g.restore()
}
// 각 원화의 이마선과 턱을 얼굴 좌표에 맞추고, 뒷머리와 관자놀이를 나눠 합성합니다.
// Remove the white studio backdrop before resampling. Limit unmatting to the
// border so that bright reflections inside the hair retain their original hue.
function cleanLocks(im){
 const W=im.naturalWidth,H=im.naturalHeight
 return texture('clean861:'+im.path,W,H,g=>{
 g.drawImage(im,0,0)
 const frame=g.getImageData(0,0,W,H),p=frame.data,N=W*H,dist=new Uint8Array(N)
 const blonde=im.path==='couture4',falloff=blonde?8:20
 const queue=new Uint32Array(N)
 let count=0
 for(let n=0,j=0;n<N;n++,j+=4){
   const lo=Math.min(p[j],p[j+1],p[j+2])
   dist[n]=lo>=(blonde?229:218)||p[j+3]<10?1:24
   if(dist[n]===1&&(n<W||n>=N-W||n%W===0||n%W===W-1)){
     dist[n]=0;queue[count++]=n
   }
 }
 function visit(n){if(dist[n]===1){dist[n]=0;queue[count++]=n}}
 for(let i=0;i<count;i++){
   const n=queue[i];visit(n-W);visit(n+W);visit(n-1);visit(n+1)
 }
 const outside=dist.slice()
 // Enclosed air gaps have a neutral center or a sharp boundary against
 // dark outlines. Reflected light instead fades gradually into the hair.
 for(let n=0;n<N;n++){
   if(dist[n]!==1)continue
   count=1;queue[0]=n;dist[n]=0
   let white=0,edge=0,near=false
   for(let i=0;i<count;i++){
     const k=queue[i],j=k*4
     if(Math.min(p[j],p[j+1],p[j+2])>=251)white++
     if(!near&&(outside[k-14]===0||outside[k+14]===0||outside[k-14*W]===0||outside[k+14*W]===0))near=true
     if(Math.min(p[j-2],p[j+6],p[j-4*W+2],p[j+4*W+2])<145)edge++
     visit(k-W);visit(k+W);visit(k-1);visit(k+1)
   }
   // A closed loop at the left temple of style 16 surrounds white paper.
   const curlGap=im.path==='silk82-5' && n%W<W*.095 && n/W>H*.24 && n/W<H*.39
   if(!curlGap && (im.path==='couture4' ? white<count*.65&&edge<Math.sqrt(count)*2 : !near&&white<count*.38&&edge<Math.sqrt(count)*2))
     for(let i=0;i<count;i++)dist[queue[i]]=24
 }
 for(let n=0;n<N;n++){
   if(!dist[n])continue
   let cost=p[n*4+2]<88?3:1
   dist[n]=Math.min(24,(n%W?dist[n-1]:24)+cost,(n>=W?dist[n-W]:24)+cost)
 }
 for(let n=N-1;n>=0;n--){
   let j=n*4,cost=p[j+2]<88?3:1,d=dist[n]=Math.min(dist[n],(n%W===W-1?24:dist[n+1])+cost,(n+W<N?dist[n+W]:24)+cost)
   if(d>=falloff)continue
   let lo=Math.min(p[j],p[j+1],p[j+2])
   if(lo>=243&&d===0){p[j+3]=0;continue}
   let mix=clamp((falloff-d)/(blonde?5:10)),coverage=clamp((236-lo)/(blonde?145:180))
   let a=1-mix*(1-coverage)
   if(a<.015){p[j+3]=0;continue}
   for(let c=j;c<j+3;c++)p[c]=255-(255-p[c])/a
   if(!blonde&&a<1){
     const scale=Math.min(1,(148+68*a)/Math.max(1,p[j],p[j+1],p[j+2]))
     for(let c=j;c<j+3;c++)p[c]*=scale
   }
   p[j+3]*=a*(1-mix*(1-clamp((232-lo)/62)))
 }
 g.putImageData(frame,0,0)
 })
}
function studioLocks(g,im,j,S,front){
 let w=g.canvas.width,h=g.canvas.height
 let top=[-137,-146,-153][j],span=[333,334,336][j]
 g.drawImage(cleanLocks(im),0,(160+top)*S,w,span*S)
 let frame=g.getImageData(0,0,w,h),v=frame.data
 for(let y=0;y<h;y++){
 let dy=y/S-160
 for(let x=0,p=4*y*w;x<w;x++,p+=4){
 if(!v[p+3])continue
 let u=Math.abs(x/S-160),low=Math.min(v[p],v[p+1],v[p+2])
 let a=1
 if(front){
 let mask=clamp((-dy-10)/12)+clamp((u-52)/6)*clamp((44-dy)/14)
 if(j!==2)mask+=clamp((u-60)/9)*clamp((dy-23)/10)*clamp((92-dy)/24)
 a*=clamp(mask)
 }else if(dy>-72&&dy<55&&u<72){
 let inside=clamp((71-u)/7)*clamp((55-dy)/9)*clamp((dy+72)/4)
 if(inside>a){let col=[[91,43,23],[142,89,59],[42,16,69]][j];for(let n=0;n<3;n++)v[p+n]=col[n];a=inside}
 }
 v[p+3]*=a
 }}
 g.putImageData(frame,0,0)
}
// 각 원화의 눈 중심, 가로 및 세로 배율, 아래쪽 길이
const silkFit=[
[73,83,1.63,1.73,2.75],[225,83,1.77,1.73,2.15],[376,82,1.75,1.95,2.4],
[75,86,1.84,1.71,3.26],[225,81,1.92,1.81,2.35],[372,85,1.92,1.8,3.28],
[80,84,2,1.7,2.5],[225,82,1.92,1.77,2.89],[370,82,1.89,1.77,2.75],
[74,86,1.92,1.95,2.33],[224,89,1.89,1.73,2.1],[373,84,1.88,1.81,3],
[75,82,1.78,1.77,2.15],[225,80,1.78,1.84,2.16],[375,81,1.79,1.84,2.85],
[76,86,1.87,1.83,2.38],[226,85,1.95,1.84,2.4],[376,86,1.84,1.85,2.42],
[76,84,1.92,1.87,2.5],[225,83,1.9,1.71,2.47],[374,72,2.19,1.92,2.46],
[73,71,2.33,1.93,2.47],[224,75,2.06,1.8,2.74],[377,79,2.01,1.76,2.13],
[74,84,1.94,1.92,2.4],[225,84,1.96,1.81,3.25],[375,85,1.91,1.97,2.49],
[74,82,1.82,1.8,2.19],[228,81,1.85,1.75,2.87],[376,71,1.91,2.2,2.18]]
function paintSilk(g,i,S,front){
 let im=freshPage(i),[cx,cy,sx,sy,tail]=silkFit[i],w=g.canvas.width,h=g.canvas.height
 let cuts=[[0,146,298,450],[0,150,302,450],[0,152,296,450],[0,149,294,450],[0,145,302,450],[0,150,299,450],[0,150,303,450],[0,145,296,450],[0,149,296,450],[0,152,300,450]][Math.floor(i/3)]
 let l=cuts[i%3],r=cuts[i%3+1],q=im.naturalWidth/450;im=cleanLocks(im)
 for(let [a,b,k] of [[0,cy,sy],[cy,150,tail]])g.drawImage(im,l*q,a*q,(r-l)*q,(b-a)*q,(160+(l-cx)*sx)*S,(160+(a-cy)*k)*S,(r-l)*sx*S,(b-a)*k*S)
 let frame=g.getImageData(0,0,w,h),v=frame.data
 for(let y=0;y<h;y++){
 let dy=y/S-160
 for(let x=0,p=4*y*w;x<w;x++,p+=4){
 let u=Math.abs(x/S-160),a=v[p+3]/255
 if(front)a*=clamp(clamp((-dy-10)/10)+clamp((u-54)/8)*clamp((48-dy)/18))
 else if(dy>-85&&dy<53&&u<72){
 let inside=clamp((70-Math.hypot(u,(dy+27)*.96))/7)*clamp((dy+85)/6)
 if(inside>a){v[p]=102;v[p+1]=47;v[p+2]=30;a=inside}
 }
 v[p+3]=255*a
 }}
 g.putImageData(frame,0,0)
}
function strands(o,front){
let i=o.heads,renew=!!freshPage(i)?.ok,layered=i>=20||renew,im=layered&&!front?img.headback[i-20]:img.heads[i],h=colorOf(o,'heads')
let treatment=o.hairPaint?.[i],rgb=validHex(treatment?.color)&&rgbOf(treatment.color),S=detail(),W=320*S,H=HAIR_H*S;return texture('hair'+[i,h,front,S,renew,coutureCells[i]?.im.ok,fiberArt.ok,sheetReady(i),JSON.stringify(treatment)],W,H,g=>{
let sheet=!renew&&S===4&&!h&&!treatment&&hdStyles.get(i)
if(sheet?.ok&&sheet.naturalWidth===2*W&&sheet.naturalHeight===H){g.drawImage(sheet,front?W:0,0,W,H,0,0,W,H);polishHair(g,i,S,false);if(front)stitchEnds(g,S,i);return}
g.imageSmoothingQuality='high'
if(renew){
 paintSilk(g,i,S,front)
 if(!h&&!treatment)return
}else if(i>=30)studioLocks(g,im,i-30,S,front);else if(layered)g.drawImage(im,0,0,W,H);else g.drawImage(im,(160+headSpot[i][0]-eyeX[i]-HEAD_PAD)*S,(160+headSpot[i][1]-eyeY[i]-HEAD_PAD)*S,im.width*S/HEAD_SCALE,im.height*S/HEAD_SCALE)
let raw=[i,S,renew,layered&&!front].join(),data
if(rawHair.key===raw){data=rawHair.data;rawHair={}}else{data=g.getImageData(0,0,W,H);if(!layered)rawHair={key:raw,data:new ImageData(data.data.slice(),W,H)}}
let v=data.data,skinAt=front&&!layered?skinArea(v,W,S):null
let t=validHex(h)?rgbOf(h).map((v,j)=>.15+v/[148,88,64][j]):[[1,1,1],[1.48,1.62,1.29],[1.44,1,1.52],[1.19,.72,.79],[1.08,1,1.84],[.73,1.13,1.82],[.74,1.28,1.03],[.46,.57,.66]][h]
// 원화의 명암에서 가는 결과 넓은 컬을 따로 읽습니다. 투명 경계는 주변색으로 간주하지 않습니다.
let silk=S>=3?hairFibers():null,flow=silk?fiberRows(i,S,H):null
let grain=(treatment?.grain||0)/100,gloss=(treatment?.glow||0)/100
let fine=Math.max(1,Math.round(S*.72)),wide=Math.round(S*2.7)
let luma=new Uint8Array(W*H),mask=new Uint8Array(W*H)
for(let n=0;n<luma.length;n++){let p=n*4;mask[n]=v[p+3];luma[n]=(v[p]+2*v[p+1]+v[p+2])>>2}
function ridge(n,d,l){
let a=n-d,b=n+d,c=n-W*d,e=n+W*d
return l-((mask[a]>185?luma[a]:l)+(mask[b]>185?luma[b]:l)+(mask[c]>185?luma[c]:l)+(mask[e]>185?luma[e]:l))*.25
}
for(let p=0;p<v.length;p+=4){
if(!v[p+3])continue
let x=(p/4%W)/S-160,u=Math.abs(x),y=Math.floor(p/4/W)/S-160
if(front&&!layered&&y>10){v[p+3]=0;continue}
// 피부인지: 밝고, 파랑이 빨강에 가까워야 합니다. 머리 윤기는 밝아도 금빛이라 걸러집니다
let a=clamp((v[p+1]-108)/68)*clamp((v[p]-168)/55)*clamp((v[p+2]/v[p]-.55)/.07)
if(layered){}else if(front){
if(y< -96)a=0;else if(a>0&&y< -60)a*=1-clamp((-60-y)/9)*(1-skinAt(x+160,y+160))
let side=clamp((u-(74+y*.75))/7+.68)
// 앞머리 끝은 원화 그대로 살리고 원본 눈썹에 닿는 부분과 옆머리만 곡선으로 정리합니다.
let cut=bangEnds[i],temple=clamp((u-29)/27),tip=clamp((24-u)/9)
let bangs=clamp((cut-y+tip*(i===4?5.8:3.3)-temple*(1-temple)*21)/(1.4+temple*3))
v[p+3]*=(1-a)*Math.max(side,bangs)*clamp((10-y)/9)
}else if(y> -95&&y<3&&u<85){
// 얼굴 뒤에 완전히 가려지는 높이만 머리색으로 메웁니다
let k=u<69?1:clamp((a-.04)*4);v[p]+=(94-v[p])*k;v[p+1]+=(48-v[p+1])*k;v[p+2]+=(33-v[p+2])*k
}
// 원화의 귀와 목 피부를 먼저 제거하고 tuckedHair에서 안쪽 머릿결을 복원합니다
if(!renew&&!front&&y>=3&&y<96&&u<90&&!keepsInside(i)){
let jaw=y<61?73*Math.sqrt(Math.max(0,1-((y-6)/55)**2)):0

v[p+3]*=clamp((u-Math.min(69,y<6?69:jaw))*1.2+.5)
if(!layered&&y<58)v[p+3]*=1-clamp((a-.04)*4)
}
if(v[p+3]<1)continue
let n=p>>2,l=luma[n],line=ridge(n,fine,l),curl=ridge(n,wide,l)
let relief=(line*(.42+grain*.52)+curl*(.17+grain*.18))*(layered?1:.65)
if(silk&&l>36&&v[p+3]>100){
let row=Math.floor(n/W)*2,a=flow[row],b=flow[row+1],fx=x*(1+(a-1)*clamp(1-u/145))+b*clamp(u/52)
let col=(512+fx*3.7+(x<0?-1:1)*line*.024)|0,sy=((y+160)*2.75)|0
let vert=silk[sy*1024+(col&1023)],cross=silk[((Math.floor((x+160)*2.7))<<10)+((sy+Math.round(24*Math.sin(x*.064)))&1023)]
let dx=Math.abs(luma[n+fine]-luma[n-fine])||0,dy=Math.abs(luma[n+fine*W]-luma[n-fine*W])||0,ratio=dx/(dx+dy+8)
let strand=vert*ratio+cross*(1-ratio)*.34
relief+=strand*(layered? .44:.29)*clamp((l-36)/50)*(.8+grain*.6)
}
let bright=clamp((l-88+curl*.58)/105),hollow=clamp((100-l)/68)
let arc=clamp(1-Math.abs(y+85-.004*u*u)/31),sideLight=clamp((u-45)/38)*clamp(1-Math.abs(y-27)/85)
let shine=bright*bright*(14+gloss*36)*(.56+.5*arc+.22*sideLight)
let shade=hollow*(6+grain*2)+clamp((y+42)/92)*clamp((78-u)/30)*7
let amount=0,light=(v[p]+v[p+1]+v[p+2])/3
if(treatment&&rgb&&treatment.mix){
let w=treatment.mode===0?clamp((y+52)/86):treatment.mode===1?clamp(1-Math.abs(u-(68+11*Math.sin(y*.029)))/21):treatment.mode===2?(x<0?clamp(1-Math.abs(u-70-10*Math.sin(y*.025))/24):0):treatment.mode===3?clamp((-y-12)/40)*clamp((70-u)/21):clamp((x+5)/10)
amount=treatment.mix/100*w*w*(3-2*w)
}
for(let j=0;j<3;j++){
let base=v[p+j]*t[j]*(1-amount)+(amount?rgb[j]*light/110*amount:0)
let color=base+relief*(.51+.49*clamp(base/100))+shine*(1-j*.055)*(.55+.45*clamp((240-base)/110))-shade*(1-j*.24)*clamp(base/56)
v[p+j]=color>204?204+51*(color-204)/(color-153):color
}
}
if(!renew&&front&&i<30)finishFringe(data,S,i)
g.putImageData(data,0,0)
if(!renew&&i<30)polishHair(g,i,S,h||treatment?.color)
if(!renew)flyaways(g,data,S,i,front)
if(!renew&&front)stitchEnds(g,S,i)
})
}
// 얼굴 윤곽의 오른쪽 폭을 높이별로 잽니다. faceLine과 같은 곡선을 씁니다
function jawWidths(o){
let [w,a,b,j,k,p]=shapes[o.shape];a+=o.cheekWidth||0;j=j+3+(o.chinWidth||0)*.81;k+=o.chinLength||0
let v=k-p*4,line=[]
for(let n=0;n<=60;n++){let t=n/60,u=1-t;line.push([u*u*u*w+3*u*u*t*a+3*u*t*t*j,u*u*u*5+3*u*u*t*b+3*u*t*t*v+t*t*t*k])}
return y=>{if(y<=5)return w;for(let n=1;n<line.length;n++)if(line[n][1]>=y){let [x0,y0]=line[n-1],[x1,y1]=line[n];return x0+(x1-x0)*(y-y0)/(y1-y0||1)}return 0}}
// 땋은 머리와 옆으로 흘러내린 잔머리는 갸름한 얼굴에서 허공에 떠 보이므로 턱선까지 당겨 붙입니다
function tuckedHair(o){
let base=strands(o,false)
if(longHair(o))return base
let W=base.width,H=base.height,S=W/320,vol=JSON.stringify(o.hairPaint?.[o.heads]||0)
return texture('tuck'+[freshPage(o.heads)?.ok,coutureCells[o.heads]?.im.ok,sheetReady(o.heads),o.heads,colorOf(o,'heads'),S,vol,o.shape,o.chinLength,o.chinWidth,o.cheekWidth,o.earX,o.earSize],W,H,g=>{
let loose=[2,5,6,7,8,9,11,16,22,26,28,29].includes(o.heads),end=loose?40:56
let jaw=jawWidths(o),pull=[],hv=(o.hairPaint?.[o.heads]?.vol||100)/100
let rim=y=>y<6?69:Math.min(69,73*Math.sqrt(Math.max(0,1-((Math.min(y,56)-6)/55)**2)))
let gap=y=>Math.max(0,rim(y)-Math.max(16/hv,jaw(y)/hv-5-(loose?0:5*Math.exp(-(((y-24)/10)**2)))))
for(let y=-6;y<120;y++){
let t=clamp((y-end)/56)
pull[y+6]=y<0?0:y<=end?gap(y)*clamp(y/8):gap(end)*(1-t*t*(3-2*t))
}
// 턱 끝이나 귀 아래에서 머리카락이 꺾이지 않게 이동량을 부드럽게 이어 줍니다.
let envelope=pull.map((v,i)=>Math.max(...pull.map((w,j)=>w-.05*(i-j)**2)))
pull=envelope.map((v,i)=>{let sum=0;for(let j=-6;j<=6;j++)sum+=(envelope[i+j]||0)*(7-Math.abs(j));return sum/49*clamp(i/9)})
g.drawImage(base,0,0)
let top=Math.round(154*S),rows=Math.min(H,Math.round(278*S))-top
let from=base.getContext('2d').getImageData(0,top,W,rows),to=g.createImageData(W,rows),a=from.data,b=to.data
for(let r=0;r<rows;r++){
let y=(r+top)/S-160,q=y+6,n=Math.max(0,Math.min(pull.length-2,Math.floor(q))),d=pull[n]+(pull[n+1]-pull[n])*(q-n)
let edge=Math.max(14,69-.012*Math.max(0,Math.min(y,58)-8)**2-d)
for(let x=0;x<W;x++){
let u=(x+.5)/S-160,m=Math.abs(u),t=clamp((m-edge)/(99-edge)),src=m+d*(1-t*t*(3-2*t))*(m<edge?m/edge:1)
let px=Math.max(0,Math.min(W-1.001,(Math.sign(u)*src+160)*S-.5)),i=px|0,f=px-i,A=4*(r*W+i),B=A+4,P=4*(r*W+x),wa=a[A+3]*(1-f),wb=a[B+3]*f,sum=wa+wb
if(sum){for(let c=0;c<3;c++)b[P+c]=(a[A+c]*wa+a[B+c]*wb)/sum;b[P+3]=sum}}}
// 턱 아래는 목선에 맞춰 안쪽 머릿결을 잇고 원화의 각진 절단면을 걷어 냅니다.
if([1,3,10,12,13,17,19,23,24,25,27].includes(o.heads)){
let chin=shapes[o.shape][4]+(o.chinLength||0)
for(let r=0;r<rows;r++){
let y=(r+top+.5)/S-160
if(y<38||y>105)continue
let neck=14.8+.013*Math.min(15,Math.max(0,y-54))**2,fade=clamp((y-38)/6)*clamp((105-y)/30)
for(let d of [-1,1]){
let mid=r*W+W/2+(d<0?-1:0),start=Math.floor(12*S/hv),stop=Math.ceil(49*S/hv)
// 긴 옆머리는 끝을 잘라내지 않고 목선을 따라 바깥으로 옮깁니다.
if((o.heads===3||o.heads===25)&&y>55){
let t=clamp((y-55)/9),v=clamp((y-68)/35),shift=(o.heads===3?5:8)*t*t*(3-2*t)*(1-v*v*(3-2*v))*S/hv
for(let j=54*S|0;j>=0;j--){
let u=clamp((j*hv/S-20)/34),src=Math.max(0,j-shift*(1-u*u*(3-2*u))),a0=Math.floor(src),f=src-a0
let P=4*(mid+d*j),A=4*(mid+d*a0),B=A+4*d,wa=b[A+3]*(1-f),wb=b[B+3]*f,sum=wa+wb
if(sum)for(let c=0;c<3;c++)b[P+c]=(b[A+c]*wa+b[B+c]*wb)/sum
b[P+3]=sum
}
}
let x=start
while(x<stop&&b[4*(mid+d*x)+3]<190)x++
let flow=o.heads===25,contact=Math.max(neck+(flow? .017*Math.max(0,y-55)**2:0),jaw(y)-4),dist=x/S*hv-contact
if(x<stop&&dist>0&&y<(flow?71:61)&&(flow||y<chin+7)){
let opacity=fade*clamp(((flow?71:chin+7)-y)/5)
for(let j=Math.floor(contact*S/hv);j<x;j++){
let P=4*(mid+d*j),A=4*(mid+d*(x+Math.floor((x-j)*.52+S))),weight=opacity*clamp(((j+.5)*hv/S-contact)*1.5+.5)*(1-b[P+3]/255),alpha=b[P+3]/255+weight
if(!alpha)continue
if(b[A+3]<128)A=4*(mid+d*x)
for(let c=0;c<3;c++)b[P+c]=(b[P+c]*b[P+3]/255+b[A+c]*weight*(1-.2*clamp((x-j)/(6*S))))/alpha
b[P+3]=255*alpha
}
}
for(let j=0;j<Math.ceil((neck+1)*S/hv);j++){
let P=4*(mid+d*j),u=(j+.5)*hv/S
b[P+3]*=1-fade*clamp((neck-u)*1.4+.5)
}
}
}
}
g.putImageData(to,0,top)
// 귀 뒤쪽의 작은 삼각형 틈은 같은 쪽 머리의 안쪽 색으로 연결합니다.
g.globalCompositeOperation='destination-over'
g.scale(S,S);g.translate(160,160)
for(let d of [-1,1]){
let rgb=[0,0,0],count=0
for(let y=-4;y<9;y++)for(let x=65;x<88;x++){
let p=4*(Math.floor((160+y)*S-top)*W+Math.floor((160+x*d)*S))
if(a[p+3]>220&&a[p]<230){for(let c=0;c<3;c++)rgb[c]+=a[p+c];count++}
}
if(!count)continue
g.save();g.scale(d/hv,1)
let ear=68+(o.earX||0),endY=loose?29:41
g.fillStyle='rgb('+rgb.map(v=>Math.round(.73*v/count)).join(',')+')'
g.beginPath();g.moveTo(30,-4);g.lineTo(ear+3,-4);g.lineTo(ear+3,17)
g.quadraticCurveTo(ear+(loose?-3:o.heads===19?9:0),loose?25:32,jaw(endY)-2,endY);g.lineTo(25,18);g.closePath();g.fill();g.restore()
}})}
// 원화에서 눈동자만 오려 씁니다. 원화 속눈썹까지 쓰면 아래에서 그리는 속눈썹과 겹쳐 두 겹이 됩니다
function irisTexture(o){return dollIris(o)}
// 속눈썹 한 가닥: 뿌리는 도톰하고 끝은 가늘게
function lashHair(x,y,dx,dy,w=1.5){lashes94(x,y,dx,dy,w);
let n=Math.hypot(dx,dy),a=-dy/n*w,b=dx/n*w
path('M'+(x-a)+' '+(y-b)+'Q'+(x+dx*.5-a*.2)+' '+(y+dy*.38-b*.2)+' '+(x+dx)+' '+(y+dy)+'Q'+(x+dx*.55+a*.9)+' '+(y+dy*.5+b*.9)+' '+(x+a)+' '+(y+b)+'Z','#46211b')}
// 0~5는 이전 코디의 가닥 수를 유지합니다. 각 묶음은 눈꺼풀 기준점과 길이, 기울기, 굵기로 구성됩니다.
const lashPatterns=[
[[0,.8],[1,.72],[2,.62]],
[[0,1.65,1.4],[1,1.35,1],[2,.84,.6]],
[[0,1.65,1],[.52,1.38,1],[1,1.12,1],[1.6,.78,.8]],
[[0,1.2,0,.58],[.48,.9,0,.5],[1,1.32,0,.62],[1.5,1,0,.5],[2,1.38,0,.61],[2.6,1,0,.54],[3.3,.84,0,.5]],
[[0,.92],[1,1.22],[2,1.65,-1],[3,1.4,-.6],[4,1.1,-1]],
[[0,1.35,1],[.67,1.26,.7],[1.34,1.32],[2,1.4],[2.67,1.32,-.6],[3.34,1.24,-1],[4,1.1,-1]],
[[.6,.75],[1.4,1.08],[2.2,1.35],[3,1.05],[3.8,.78]],
[[0,1.4,0,1.5],[1,1.38,0,1.48],[2,1.44,0,1.38],[3,1.18,0,1.27]],
[[0,1.2,1],[0,1.25,-1.5],[1.4,1.32,1],[1.4,1.25,-1.8],[2.8,1,1],[2.8,1,-1.4]],
[[0,1.56,1],[.25,1.59,-1],[1,1.12],[1.85,1.58,0,1.45],[2.65,.93],[3.5,.7]],
[[0,1.4],[.75,.75],[1.5,1.45],[2.25,.78],[3,1.4],[4,.72]],
[[0,1.38],[1,1.42],[1.5,.84,0,.65],[2,1.54],[2.5,.8,0,.6],[3,1.45],[4,1.24]],
[[.3,1.5,1.8],[.3,1.46,-1.8],[1.6,1.35,1.8],[1.6,1.27,-1.9],[3,1.17,1.7],[3,1.17,-1.7],[4,.93]],
[[0,1.72,1.5,1.28],[.46,1.5,1],[1,1.57,.6,1.3],[1.54,1.24],[2,1.57,0,1.3],[2.52,1],[3,1.36,-.6],[4,1.12,-1]]]
function drawLashes(o,hairs,width){
let id=o.lashes??2,len=(o.lashLength??100)/100
if(id<=5){for(let j=0;j<id;j++){let [x,y,a,b]=hairs[j];lashHair(x,y,a*len,b*len,width)}return}
for(let [pos,k,tilt=0,weight=1] of lashPatterns[id-6]||[]){
let i=Math.floor(pos),p=hairs[i],q=hairs[Math.min(i+1,4)]
let [x,y,a,b]=p.map((v,j)=>v+(q[j]-v)*(pos-i))
lashHair(x,y,(a*k+tilt)*len,b*k*len,width*weight)}}
const eyeOpening=new Path2D('M21.500 -5C24 -13 30 -16 37 -16C46 -16 51.500 -11 52.600 -3.500C53 1.500 48 8 43 10.500C36 13.500 26 12 22.300 6C21 3 20.800 -1 21.500 -5Z')
function openEye(o,d){
ctx.save();ctx.fillStyle='#fffdfa';ctx.fill(eyeOpening);ctx.clip(eyeOpening);soft(37,-14,25,10,'#a8736f',.46);soft(50.500,-3,6,11,'#c99a92',.32);ctx.restore()
// 눈동자와 반사광은 같은 좌표계에서 흰자 윤곽 안에만 그립니다.
ctx.save();ctx.clip(eyeOpening)
ctx.translate(d*(stagePaint||ctx.canvas===scene?lookDirection+idleGaze:0)+.6,-1.1+((stagePaint||ctx.canvas===scene)&&!calm()&&performance.now()<gazeUntil94?gazeY94:0))
let z=(o.irisSize||100)/100;ctx.translate(35,0);ctx.scale(z,z);ctx.translate(-35,0)
at(35,0,0,()=>ctx.drawImage(irisTexture(o),-15.65,-15.65,31.3,31.3),d,1)
soft(36,-11,16,8,'#2c1110',.51)
soft(34,9,10,4,'#ffdaa8',.19)
path('M27 7Q34 13 42 7Q35 15 27 7','#fff6d947')
eyeLight(o,d)
if(o.spark)ctx.drawImage(stampImgs[o.spark-1],31-4*d,-9,8,8)
ctx.restore()
path('M23 7C27 12 36 13.5 43 10.5',null,'#92534348',.65)
eyelid(o)
if(o.underEye??1){soft(35,16,15,2.5,'#fff5d9',.16*(o.underEye??1));soft(36,18,13,1.6,'#b65747',.09*(o.underEye??1))}
}
function eyelid(o){
let lash=o.lashes??2,pen=o.liner??1,t=2.300+pen*1.250,y=-17.300
path('M19.300 -3.800C21.500 -12.800 28.500 '+y+' 37 '+y+'C46 '+y+' 52.300 -12.500 56.800 -6.800Q54 -5 53 .2C52 -5 46.500 '+(y+t+1.300)+' 37 '+(y+t)+'C30 '+(y+t)+' 23.500 '+(-12+t*.5)+' 19.300 -3.800Z','#46211b')
let hairs=[[54,-9.200,5.400,-2.900],[50,-12.900,4.800,-4.200],[44.300,-15.900,3.600,-5.300],[38.500,-16.900,1.800,-4.900],[32.500,-16.600,-.4,-4.300]]
drawLashes(o,hairs,1.35)
if(lash>0)path('M49 -11Q56 -10 60 -14Q57 -8 51 -8Z','#46211bd9')
if(pen||lash)path('M52.500 3.500Q50.500 8 46.500 10.500',null,'#7a4034a0',.9)}
const shapes=[
[68,62,29,45,55,0],[72,70,32,50,53,0],[65,56,33,34,62,0],[68,59,28,24,58,1],[70,69,42,49,55,0],
[67,63,40,30,62,0],[69,58,21,20,55,1],[73,71,34,55,50,0],[66,58,24,42,52,0],[70,66,40,56,60,0],
[65,54,27,26,57,0],[70,64,22,22,62,1],[69,67,38,46,50,0],[67,62,37,35,58,1],[72,69,22,38,58,0],
[66,57,34,48,57,0],[68,68,41,57,53,0],[71,61,32,25,60,1],[69,64,27,45,49,0],[67,57,28,29,63,1]]
function brows(o,d){
let b=o.brow
let [angle,arch,thick]=[[0,4,2.5],[.18,3,2],[-.25,5,2.2],[0,1,3],[.1,6,2.6],[-.12,3,4],[.24,1,2.3],[-.22,1,3.5],[.14,4,4.2],[0,6,1.9],[-.18,7,3.4],[.32,5,2.3],[-.08,1,1.6],[.1,2,3.7],[0,4,4.2],[-.31,3,2],[.04,6,3.5],[.27,2,3.4],[-.17,2,2.1],[.1,5,1.6]][b]
let color=!o.browTone&&o.heads>=30&&!colorOf(o,'heads')?['#86412d','#a87149','#54205d'][o.heads-30]:!o.browTone&&validHex(colorOf(o,'heads'))?blend(colorOf(o,'heads'),'#44261e',.32):['#834831','#ac733e','#9d5061','#8a3b30','#72496a','#4e5274','#4c6452','#493633'][o.browTone?o.browTone-1:colorOf(o,'heads')]
at(31,-26+(b%3),angle,()=>{
let g=ctx.createLinearGradient(-14,0,14,0);g.addColorStop(0,color+'42');g.addColorStop(.32,color+'dc');g.addColorStop(.74,color+'ec');g.addColorStop(1,color+'36')
path('M-13 1Q-14 0 -11 -1C-3 '+(-arch)+' 5 '+(-arch-1)+' 15 1C5 '+(-arch+thick)+' -3 '+(-arch+thick*1.25)+' -13 1',g);brow94(arch,thick,color)
})
}
function cheeks(o,lit=1){
let b=o.blush,c=['#fa826e','#ec725d','#ec86a2','#f59d81','#ee615f','#f6a167','#e68891','#ed91ab','#fc8496','#f37952','#d97169','#e58cac','#e97274','#fa9584','#df717c','#fa9480','#e57383','#f89b64','#e38496','#f48983'][b]
let [x,y,w,h]=[[45,21,24,15],[43,22,28,13],[43,21,21,18],[46,18,23,12],[39,20,31,11]][b%5]
ctx.save();ctx.globalCompositeOperation='multiply';soft(x,y,w,h,c,[.38,.37,.56,.46][b/5|0]);ctx.restore()
soft(x-5,y-2,w*1.19,h*.91,c,.14)
soft(x-3,y-2,w*.8,h*.63,lit>.5?'#ffbdac':'#e8765c',.1+.12*lit)
if(b>=15)for(let j=-1;j<2;j++)path('M'+(x+j*4)+' '+(y-2)+'l1.6 4',null,'#db605056',1.05)
if(b>=5&&b<10)for(let j=0;j<5;j++)oval(x-8+j*4,y+(j%2)*3-2,.8,.65,'#ae583880')
}
function noseOf(n,lit=1){
let x=0,y=10+(n%3-1)*.85,w=[2.6,3.2,3.9,4.6,5.1][n%5],style=n/5|0
soft(x-1,y-3,w*.64,4.3,"#fff3d8",.32*lit)
ctx.save();ctx.globalCompositeOperation='multiply'
soft(x,y+1,w*1.65,style===2?4:2.9,'#d96c4d',.36)
soft(1,y-1,w*.9,4,'#cd7b5e',.16)
if(style===1)path('M-1 '+(y-2)+'q-2 3 2 3',null,'#b6654d99',.9)
if(style===2)path('M-2 '+(y+1)+'q2 1.8 4 0',null,'#a45d4899',.9)
if(style===3)for(let d of [-1,1])soft(d*w*.56,y+1,1.5,1,'#a4513e',.56)
ctx.restore();soft(-.6,y-1,w*.8,1.7,'#fff8e8',.2+.7*lit)
}

const mouths=[
'M-12 -6Q0 -4 12 -6C12 14 -12 14 -12 -6Z',
'M-10 -2Q0 6 10 -2','M-13 -4Q-6 1 0 -3Q6 1 13 -4',
'M-6 0A6 7 0 1 0 6 0A6 7 0 1 0 -6 0',
'M-13 1Q-3 7 11 -4','M-9 3Q0 -4 9 3','M-7 0Q0 1 7 0',
'M-4 0A4 3 0 1 0 4 0A4 3 0 1 0 -4 0',
'M-10 2Q-6 -2 -2 1T6 0L10 2',
'M-14 -5Q0 -2 14 -5Q0 24 -14 -5Z',
'M-8 -3Q-4 -6 0 -2Q6 -6 8 -3Q3 5 0 4Q-5 5 -8 -3Z',
'M-11 -4Q0 3 11 -4Q0 12 -11 -4Z',
'M-9 -3Q0 -6 9 -3C9 5 -8 7 -9 -3Z',
'M-10 -1Q-6 6 0 -1Q5 6 10 -1',
'M-5 -5C-5 -10 5 -10 5 -5L5 3C5 11 -5 11 -5 3Z',
'M-6 -3Q3 -1 -2 1Q3 3 -6 5',
'M-8 3L-3 -1H4L8 3',
'M-13 -5Q0 -3 13 -5Q6 9 -5 4Q-10 3 -13 -5Z',
'M-9 0C-9 -9 9 -9 9 0C9 9 -9 9 -9 0Z',
'M-10 1Q0 -2 10 1Q4 7 -4 5Z']
function lips(o){
let n=o.lip<0?o.expr:o.lip,p=mouths[n],color=o.lipColor?pink[o.lipColor-1]:o.make?pink[o.make]:'#e87865'
at(0,29+(o.lipY||0),0,()=>{
ctx.scale((o.lipWidth||100)/100,(o.lipHeight||100)/100)
soft(0,2,16,8,color,.14)
if(!p.endsWith('Z')){path(p,null,o.lipColor?blend(color,'#76233b',.35):'#9e4d3e',1.7);soft(0,5,5,1.4,'#fffaf0',(o.lipGloss??65)/100);return}
let g=ctx.createLinearGradient(0,-5,0,9);g.addColorStop(0,blend(color,'#78252c',.62));g.addColorStop(.8,color)
path(p,g,'#a74238',1.15)
ctx.save();ctx.clip(new Path2D(p));oval(0,7,9,6,blend(color,'#ffd6bc',.47))
if([0,9,11,12,17,19].includes(n))path('M-10 -7Q0 -9 10 -7L8 -2Q0 0 -8 -2Z','#fffdf7')
soft(2,6,1.6,.9,'#fff4ee',(o.lipGloss??65)/130);soft(-3,5,3,1.3,'#fff9e5',(o.lipGloss??65)/100);ctx.restore()
})
}
function glasses(g,h,ink=0){
if(g<0)return
let a=finish94(fabric(img.frames[g],ink,'glass',g),'glass',g,ink),w=132+(shapes[h][0]-68)*.5,H=Math.max(42,Math.min(51,w*a.height/a.width)),y=[2,6,9,12,19].includes(g)?-2:0
ctx.save();ctx.shadowColor='#8b423872';ctx.shadowBlur=2;ctx.shadowOffsetY=1.6
if(g>=20)ctx.drawImage(a,-80,-49,160,100);else ctx.drawImage(a,-w/2,y-H/2,w,H);ctx.restore();for(let d of [-1,1]){at(d*32,y,0,()=>{path('M-20 -5Q-16 -14 -5 -14L-14 -4Z','#fffefa44');path('M-16 11Q1 18 17 9Q3 20 -16 11','#b7e7ff55')});soft(d*32-7,y-9,9,2,'#fffdee',.22);soft(d*32-11,y-6,2.1,1.6,'#ffffff',.51)}
}

function pin(o){
let k=o.hats;if(k<0)return
let i=o.heads,tiara=[1,6,9].includes(k),high=[2,9,16].includes(i),side=[5,7,8,13].includes(i)?-1:1
let w=tiara?104:[0,2,8,10,12,14,15,16,17,19].includes(k)?39:54
let x=tiara?0:side*(high?58:69)*(o.hairPaint?.[i]?.vol||100)/100,y=tiara?(high?-120:-116):high?-94:-76
let a=fabricImage('hats',k),h=w*a.height/a.width
at(x+(o.maskX||0),y+(o.maskY||0),(tiara?0:side*.38)+(o.maskAngle||0)*.01745,()=>{ctx.scale((o.maskSize||100)/100,(o.maskSize||100)/100);
soft(0,3,w*.62,h*.52,'#3b140c',.49)
ctx.save();ctx.shadowColor='#4e1a1259';ctx.shadowBlur=2;ctx.shadowOffsetY=1.4;sprite(o,'hats',0,-h*.54,w,h);ctx.restore()

})
}
function eyeLight(o,d){
let shine=o.irisGlow??2,fill=o.pupil??2
if(fill)soft(35,-1,5+fill*1.15,6+fill*1.1,'#2d1017',.13*fill)
if(shine){
ctx.save();ctx.globalCompositeOperation='screen'
soft(35,8,11,6,iris[o.iris],.13*shine)
ctx.save();ctx.translate(35,0);ctx.scale(d,1)
ctx.globalAlpha*=shine*.16
path('M-10 5Q-2 12 8 6Q1 15 -10 5','#ffe2aa99')
path('M-10 -5Q-7 -11 -1 -11Q-7 -9 -10 -5','#fffcf6')
oval(-2,-9,1.25,1.0,'#fffbef')
ctx.restore()
for(let j=0;j<10;j++){let a=.56+j*.218;at(35+10*Math.cos(a),10*Math.sin(a),a,()=>oval(0,0,1.34,.43,'rgba(255,213,143,'+shine*.096+')'))}
soft(35-6*d,-6,4.5,4.5,'#fff4de',.12*shine);oval(35-6*d,-6,1.3+shine*.3,1.4+shine*.3,'#fffff4dd');oval(35+6*d,6,1.1,1,'#fff0c8aa')
ctx.restore()}}
function teardrop(x,y){
at(x,y,0,()=>{let g=ctx.createLinearGradient(0,-3,0,6);g.addColorStop(0,'#fffaff30');g.addColorStop(.6,'#92d9ecaa');g.addColorStop(1,'#eaffffff');soft(0,4,4,3,'#9f584b',.2);path('M0 -4C1 0 5 3 2 5Q0 6 -2 5C-5 3 -1 0 0 -4',g,'#8799b390',.5);oval(-1,2,.8,1,'#fff')})
}
const eyeForms=[[1,1,0],[1.05,.91,.12],[.95,1.07,0],[1.09,.73,-.14],[1.04,.84,-.06],[.86,.96,.04],[.98,1.06,-.08],[1.09,.83,.16],[1,.89,-.16],[.98,.75,.08],[1.08,1,.04],[.89,1.01,-.09],[1.1,.9,-.1],[1,.78,.19],[.93,.85,-.18],[.88,.76,.1],[.88,.85,-.03],[1.05,.8,.04],[1.04,.71,-.02],[.94,1.01,.14]]
const eyeNames='기본 맑은눈 동그란눈 도도한눈 차분한눈 소녀눈 별빛눈 강아지눈 고양이눈 아련한눈 사슴눈 반달눈 새침한눈 졸린눈 여우눈 미소눈 다람쥐눈 다정한눈 나른한눈 순한눈'.split(' ')
function faceLine(o){
let [w,a,b,j,k,p]=shapes[o.shape],v,fore=69+(o.forehead||0);a+=o.cheekWidth||0;j=j+3+(o.chinWidth||0)*.81;k+=o.chinLength||0;v=k-p*4
return 'M-'+fore+' -26C-'+fore+' -107 '+fore+' -107 '+fore+' -26Q'+(w+2)+' -11 '+w+' 5C'+a+' '+b+' '+(j*.93)+' '+v+' 0 '+k+'C-'+(j*.93)+' '+v+' -'+a+' '+b+' -'+w+' 5Q-'+(w+2)+' -11 -'+fore+' -26Z'
}
function portrait(o){
let c=complexion(o),e=o.expr,m=o.make,mood=moods[e]
let hv=(o.hairPaint?.[o.heads]?.vol||100)/100;if(!(longHair(o)&&hairBehind)){fittedCap(o,true);underCap(o,false,hv)}
for(let d of [-1,1])at(d*(68+(o.earX||0)),12,-d*.24,()=>{oval(0,0,12,16,c,edgeOf(c),1.15);soft(0,1,10,14,blend(deepOf(c),'#e0705c',.3),.5);path('M4 -7Q10 -3 5 6Q7 -1 2 0Q6 -2 4 -7',edgeOf(c)+'55');soft(5,9,4,3,glowOf(c),.5);soft(4,-6,3,6,glowOf(c),.55);soft(2,4,3,4,deepOf(c),.23)},d*(o.earSize||100)/100,(o.earSize||100)/100)
let outline=faceLine(o),deep=deepOf(c),glow=glowOf(c),lit=lightOf(c),skinTone=grad(0,4,92,blend(c,glow,.4),blend(c,deep,.42))
skinTone.addColorStop(.66,c);path(outline,skinTone,edgeOf(c),1.42)
ctx.save();ctx.clip(new Path2D(outline))
skinPaper(-80,-90,160,175);face94(o,c)
soft(-31,-24,48,32,glow,.14);soft(0,60,30,9,deep,.19)
for(let side of [-1,1]){soft(47*side,12,20,11,blend(c,'#df846d',.55),.19);soft(44*side,9,11,4,glow,.28)}
shadeFace61(c);reflect94(o,c);soft(0,-74,92,40,deep,.5);soft(60,18,26,50,deep,.16);soft(0,-22,46,24,glow,.3);soft(0,40,28,10,glow,.22)
for(let d of [-1,1])at(0,0,0,()=>{
ctx.save();ctx.globalAlpha=Math.min(1,(o.blushPower??70)/70);cheeks(o,lit);ctx.restore();decorateCheek(o,d)
let closed=o.closedEyes===1||(visibleBlink&&ctx.canvas===scene)||shutPaint||[2,5,9,14,17].includes(e)||(d===1?[1,7,11,15]:[4,12,19]).includes(e)
at(31,-26+(stagePaint?d*idleGaze*.64:0)+mood[0]+(o.browHeight||0),mood[1],()=>{ctx.translate(-31,26);brows(o,d)})
let sc=(o.eyeSize||100)/100,[ew,eh,et]=eyeForms[o.eyeform||0]
ctx.save();ctx.translate(35+(o.eyeXoff||0),o.eyeYOffset||0);ctx.rotate(et+mood[3]-(o.eyeTilt||0)*.01745);ctx.scale(sc*ew,eh*sc*mood[2]*(!closed&&[3,8,16].includes(e)?.88:1)*(o.eyeRound||100)/100);ctx.translate(-35,0)
if(!closed){soft(36,-10,26,13,deep,.34);soft(39,13,19,6,deep,.26);soft(45,19,4,1.8,'#fff6da',.12+.6*lit)}
let sh=o.shadow??m;let shade=['#c96b48','#c15f5b','#ca8869','#cb7c91','#9e5970','#b37853','#d1665b','#c98b66','#ba7c73','#ab6393','#a77555','#c15862','#bc8069','#a488a6','#dc805c','#bf7993','#d76e4e','#895e67','#9d6755','#ae5361'][sh]
if(sh&&!closed){ctx.save();ctx.globalAlpha*=(o.shadowAlpha??70)/100;ctx.globalCompositeOperation='multiply';soft(35,-12,24,10,shade,.34+.1*(sh%4));soft(47,-7,11,9,shade,.25);soft(38,16,15,3,shade,.25);ctx.restore()}
if(closed){
let down=[5,14,17].includes(e),w=1.200+(o.liner??1)*.450
if(sh){
 ctx.save();ctx.globalAlpha*=(o.shadowAlpha??70)/100
 const lid=down?'M19 -3 Q35 8 51 -4':'M19 3 Q34 -13 51 1'
 ctx.lineCap='round'
 for(let j=4;j>0;j--)path(lid,null,shade+'10',1+j*1.15)
 ctx.restore()
}
if(down){path('M18.500 -3Q35 '+(8+w)+' 52 -4Q35 '+(5.500-w)+' 18.500 -3Z','#46211b');let hairs=[[49.500,-2.300,4.600,2.600],[44.500,.6,3.400,4],[38.500,2.300,1.400,4.200],[32,2.500,-.8,4],[26,1.200,-2.400,3.400]];drawLashes(o,hairs,1)}
else{path('M18.500 3Q34 '+(-13-w)+' 52 1.500Q34 '+(-9.500+w)+' 18.500 3Z','#46211b');let hairs=[[50,-.2,5,-2.600],[45.500,-3.600,4.200,-3.800],[40,-5.600,2.600,-4.400],[33.500,-6.200,.6,-4.400],[27,-4.300,-1.600,-3.900]];drawLashes(o,hairs,1)}
}else openEye(o,d)

ctx.restore()
if(o.tear===2||o.tear===1&&d===1||[5,8,17].includes(e))teardrop(42,16+(o.eyeYOffset||0))
},d,1)
noseOf(o.nose,lit);lips(o);ctx.restore()
let lensFit=(o.glassScale||100)/100
at(0,o.glassY||0,0,()=>glasses(o.glass,o.shape,colorOf(o,'glass')),lensFit*(1+(o.cheekWidth||0)*.004),lensFit)
ctx.save();ctx.shadowColor='#5b251e4d';ctx.shadowBlur=7;ctx.shadowOffsetY=4;underCap(o,true,hv);ctx.restore()
pin(o);headExtras(o)
accessory(o,'shades',0,0);accessory(o,'crown',0,-111);if(!separatingHair)drawEars94(o,0,0);accessory(o,'mic',-32,39);if(o.suit==='idol'&&!o.noMic&&!(o.mic>=0)){path('M-81 8Q-79 41 -33 39',null,'#50313a',3);oval(-32,39,7.4,4.8,grad(-34,37,9,'#996e79','#372633'),'#563844',.65);soft(-34,37,3,1.3,'#ffe3d6',.69)}
}
function face(o){portrait(o)}


function dressPart(o,k,x,y,w,h){
ctx.save();ctx.imageSmoothingQuality='high';ctx.shadowColor=k==='coats'?'#692a2159':'#77332742';ctx.shadowBlur=k==='coats'?6:3;ctx.shadowOffsetY=k==='coats'?4:2;underLayer(o,k,x,y,w,h);ctx.restore();embroidery(o,k,x,y,w,h)
}
// 배경마다 꼭 보여야 할 곳 [세로로 긴 화면의 좌우 초점, 가로로 넓은 화면의 위아래 초점]. 0은 왼쪽·위, 1은 오른쪽·아래
// 양탄자가 있는 방(0, 1, 10, 20)은 발이 양탄자 위에 오도록 아래쪽을 맞춥니다
const roomFocus={2:[.82,.1],3:[.7,.15],4:[.62,.15],5:[.9,.05],6:[.6,.15],7:[.3,.2],8:[.5,.2],9:[.8,.15],11:[.55,.12],12:[.7,.2],13:[.85,.03],14:[.5,.2],15:[.6,.25],16:[.5,.3],17:[.65,.05],18:[.5,.12],19:[.5,.05],21:[.5,.2],22:[.5,.25],23:[.5,.1],24:[.5,.2],25:[.5,.25],26:[.5,.05],27:[.5,.2],28:[.45,.2],29:[.5,.05]}
function background(i,w,h,small){
let im=(small?img.roomThumb:img.room)[i],W=im.width,H=im.height,[fx,fy]=roomFocus[i]||[.5,.81]
let crop=Math.min(W,H*w/h),ch=Math.min(H,W*h/w)
ctx.drawImage(im,(W-crop)*fx,(H-ch)*fy,crop,ch,0,0,w,h)
}
function complexion(o){
let skinColor=skin[o.skin],time=o.timeOfDay||0
return time?blend(skinColor,['','#ffe0ac','#ff9878','#8283c8'][time],[0,.065,.125,.15][time]):skinColor}
function skinPaper(x,y,w,h){
if(prefs.light)return
let paper=texture('ricePaper',96,96,g=>{
let img=g.createImageData(96,96),p=img.data,n=701
for(let i=0;i<p.length;i+=4){
n=(n*1664525+1013904223)>>>0
let v=n>>>24;let q=v>127
p[i]=q?255:129;p[i+1]=q?247:62;p[i+2]=q?217:36;p[i+3]=Math.abs(v-128)*.035}
g.putImageData(img,0,0)})
ctx.save();ctx.fillStyle=ctx.createPattern(paper,'repeat');ctx.fillRect(x,y,w,h);ctx.restore()}
function fitTop(o){
let coats=[174,167,182,152,182,150,183,156,169,160,147,182,154,184,159,148,154,152,182,147]
return o.coats>=0?coats[o.coats]:184}
function underLayer(o,k,x,y,w,h){
let jacket=o.coats>=0,vest=[2,4,6,11,13,18].includes(o.coats)
if(!jacket||vest||!['day','gown','idol','tops'].includes(k))return sprite(o,k,x,y,w,h)
ctx.save();ctx.clip(new Path2D('M-62 212H62L67 274L52 306L57 335L171 378V568H-171V378L-57 335L-52 306L-67 274Z'))
sprite(o,k,x,y,w,h);ctx.restore()}

const bootStarts=[498,495,479,495,487,500,491,495,475,491,488,477,476,480,484,488,491,493,484,493]
const bootWidths=[59,64,58,70,57,64,62,66,72,65,72,65,68,60,72,64,65,65,65,68]
function bootTop(i){return bootStarts[i]||493}
function bootsOn(o,overlay=false,covered=false){
let i=o.boots,t=bootTop(i),h=608-t,w=bootWidths[i]
let a=styleFabric(o,'boots',i,fabricImage('boots',i))
if(!overlay&&o.socks>=0&&[10,30,53,75][o.socks%4]>531-t+5){ctx.save();ctx.beginPath();ctx.rect(0,0,78,t+16);ctx.clip();sockTop(o,i);ctx.restore()}
let bottom=t+h*[.101,.104,.094,.13,.096,.111,.112,.096,.1,.1,.088,.106,.095,.108,.102,.104,.102,.097,.113,.087][i]
if(overlay&&o.pants===5)bottom-=1.3
let left=t<490?18.3:20,right=t<490?55:54
ctx.save();ctx.beginPath();ctx.rect(-1,t-7,80,h+13);ctx.moveTo(left,t-5);ctx.lineTo(left+1,bottom-3);ctx.quadraticCurveTo(37,bottom+2,right-1,bottom-3);ctx.lineTo(right,t-5);ctx.closePath();if(!covered)ctx.clip('evenodd')
ctx.shadowColor='#4a281836';ctx.shadowOffsetY=1.6;ctx.shadowBlur=2.5;ctx.drawImage(a,39-w/2,t,w,h);ctx.restore()
if(covered)return
soft(37,bottom-1.6,19,3.8,'#743623',.23)
path('M'+(left+1)+' '+(bottom-3)+'Q37 '+(bottom+2)+' '+(right-1)+' '+(bottom-3),null,'#75352070',.86)}
function ankleTrim(o){
if(!(o.socks>=0))soft(39,525,16,3.4,'#734031',.24)}
function leg(o,d,c){
at(0,0,0,()=>{
ctx.save();if(o.boots>=0){ctx.beginPath();ctx.rect(0,360,80,bootTop(o.boots)-340);ctx.clip()}if(o.suit||o.bottom!=='pants'||[2,7,11,13,18].includes(o.pants)){
let contour='M14 387 C13 426 17 462 19 475 C18 486 17 498 21 510 Q25 525 28 533 L50 533 C52 515 57 504 54 488 C53 477 59 451 61 387Z'
let g=ctx.createLinearGradient(14,0,58,0)
g.addColorStop(0,blend(c,deepOf(c),.55));g.addColorStop(.48,blend(c,glowOf(c),.3));g.addColorStop(.86,c);g.addColorStop(1,blend(c,deepOf(c),.4))
path(contour,g,edgeOf(c),1.12);hose(o,d,contour)
ctx.save();ctx.clip(new Path2D(contour));if(!(o.tights>=0))skinPaper(10,384,54,156);soft(35,480,20,15,blend(deepOf(c),'#e0705c',.25),.24);soft(38,488,14,4,deepOf(c),.15);soft(31,457,10,26,glowOf(c),.25);soft(32,477,12,6,glowOf(c),.44);soft(46,493,8,20,deepOf(c),.13);soft(38,406,49,50,deepOf(c),.5);soft(41,527,28,8,deepOf(c),.3);ctx.restore()
}
ctx.restore();if(o.boots>=0){if(o.suit||o.bottom!=='pants'||[2,7,11,13,18].includes(o.pants))bootsOn(o)}else{ankleTrim(o);shoeAndSock(o)}
},d,1)}
function handProps(o,k,i){
if(k==='bag'){let a=inked(fabricImage('bag',i),k,i),f=Math.min(84/a.width,89/a.height);ctx.save();ctx.translate(0,2);ctx.shadowColor='#4e221b40';ctx.shadowBlur=3;ctx.shadowOffsetY=2;ctx.drawImage(a,-a.width*f/2,-4,a.width*f,a.height*f);ctx.restore()}
if(k==='plush'){let a=inked(pets[i],k,i),f=Math.min(81/a.width,87/a.height);let loop='M-9 27C-19 6 -12 2 0 2C12 2 19 6 9 27';ctx.drawImage(a,-a.width*f/2,17,a.width*f,a.height*f);path(loop,null,'#8c4a4f',4.6);path(loop,null,stoneOf(i),3.2);path(loop,null,'#ffffff70',1);at(0,25,0,()=>gem(i,.8))}
if(k==='wand'){path('M0 21V-61',null,'#8c5143',6);path('M0 21V-61',null,metal(i),4.3);path('M-1 21V-61',null,'#fff6cb',1.3);if(i>=20)at(0,-68,0,()=>{oval(0,0,17,17,null,blend(metal(i),'#6d312a',.4),5);oval(0,0,17,17,null,metal(i),3.4);for(let j=0;j<10;j++)pearl(17*Math.sin(j*.628),17*Math.cos(j*.628),2.1,i);gem(i,2);for(let d of [-1,1])at(0,21,0,()=>path('M0 0Q9 -7 15 -2Q15 6 0 1Q9 8 9 17L5 14L2 17Z',stones[(i+4)%10],blend(stones[(i+4)%10],'#51202c',.45),1),d,1)});else at(0,-64,0,()=>{let n=4+i%5;for(let j=0;j<n;j++)at(0,0,j*6.283/n,()=>{path('M-5 0 Q-12 -11 0 -24 Q12 -11 5 0Z',stoneOf(i),metal(i),1.8);pearl(0,-17,2.3,i)});gem(i,1.35);chain('M-6 12Q-20 22 -11 35',i);pearl(-11,35,3.5,i)})}
}
// 팔 원화(가장 밝은 피부 1장)에 피부색과 장갑 색을 입힙니다

function arm(o,d,c,b,su){dollArm(o,d,c,b,su)}
function gloveTrim(i,x,y,c){at(x,y,-.74,()=>{
for(let n=0;n<4;n++)path('M-19 '+(5+n*2.200)+'q15 3 42 -1',null,'#ffffff48',.85)
path('M-18 1Q0 7 18 1',null,blend(c,'#a65642',.42),4)
for(let n=-15;n<17;n+=4)pearl(n,3-n*n*.011,2,i)
at(0,5,0,()=>gem(i,.6))})}
// 옷 그림에는 목 뒤쪽 안감까지 그려져 있습니다. 옷마다 앞깃과 안감의 경계선(왼쪽에서 오른쪽으로 x y)을 두고,
// 안감 앞에 목이 오고 앞깃은 목 앞에 오게 합니다. 공주복은 안감이 없어 필요 없습니다. 옷 그림을 바꾸면 이 선도 다시 따야 합니다
const neckLines={day:'-29 220.8 -28.6 224.6 -27.1 228.2 -24.1 232.9 -20.2 237.2 -15.1 242 -11.2 244.9 -5.6 247.9 -1.2 249.6 1.1 252.1 0.8 251 1.6 249.8 6.1 248.1 10.9 245.7 16.9 241.3 21.9 236.5 25.3 232.5 27.7 228.5 29.3 225 29.8 221.2 30.2 220.8|-31.1 221.2 -29.9 221.3 -29.3 221.8 -29 225.5 -27.1 230.5 -23.1 236.1 -20 239.1 -16.2 242 -13.5 243.5 -7.6 245.9 -0.9 247.7 0.9 249 2.6 247.8 9.1 246.3 13.2 244.6 18.1 241.8 22.1 238.8 26.6 234 29.1 230 31.2 225.5 31.6 222.5 32.9 221.2|-30.4 220.8 -29.8 222 -29.4 224.8 -27.6 230.1 -20.1 243.8 -17.9 247.2 -17.1 246 -14.1 245.1 -7 243.9 -2.8 243.6 6.8 243.6 10.8 244.2 17.1 245.8 17.8 246.3 18.1 247.2 26.4 232.2 28.3 227.9 29.6 222.4 31.5 220.8|-25.9 222.9 -25.7 224.2 -22.5 229.5 -20 232.5 -17.2 234.9 -10 239.8 -5.4 241.5 0.6 242.4 1.9 243.6 3.1 242.7 7 242.1 12.1 240.4 14.9 239.1 19.4 236.1 24.3 231.4 27.3 226.6 28.9 223.2 29.4 222.9|-26.4 221.2 -24.7 222 -23.2 225.5 -21.5 228.2 -18.8 231 -15.5 233.6 -13.1 234.8 -11.8 235.2 -7.4 237.6 -1.5 238.9 7.1 238.5 10.6 237.4 13.9 235.8 19.2 232.7 22.4 229.1 25.1 224.5 25.5 222 24.6 220 24.9 219.1 26.2 218.5 27.9 218.7 30.2 220.9 30.2 221.2|-26.9 221.2 -26.6 221.5 -26.5 224 -25.6 226.5 -23.9 229.6 -19.9 233.9 -16.8 236.4 -13.1 238.5 -6.9 240.7 0.5 242 2.7 243.6 4.8 242.6 8.6 242 10.4 241.3 12.1 241.2 15.8 240 19.9 238.1 22 236.7 26.2 232.9 27.8 230.9 30.3 225.4 30.6 222.2 31.5 221.1 32 221.2|-28.5 221.2 -28.3 223.4 -26.5 227.2 -25 229.5 -21.8 233.1 -20.1 233.8 -17.2 235.7 -12.9 239.6 -10 241.1 -0.8 244.3 0.7 245.1 2.5 244.1 5.2 243.3 12.2 240.4 17.2 237.4 21.2 234.3 23.5 232.2 25.7 229.5 28.2 225.4 29.2 222.2 30.2 221.2|-28.2 221.2 -27.4 222.5 -27.1 224.9 -25.7 228 -23.4 230.2 -19.9 232.2 -21.2 231.8 -22 232 -22.4 232.8 -22 233.8 -16.5 239.3 -12.5 242.1 -7.8 244.5 1.1 247.5 9.8 244.3 14.1 241.6 17.9 238.7 23.6 232.6 25.1 229.5 26.6 227.6 27.4 223.6 26.3 221.2 26.4 220.6 27.9 219.9 29.8 219.8 30.7 220.3 31.1 220.8 31 221.2|-26.4 221.2 -25.8 223.9 -23.6 228 -20.5 231.9 -16.2 235.7 -9.4 240 -5.5 241.4 0 242.5 0.8 243.2 1 244.5 1 243.2 1.5 242.6 7.9 241.1 11.1 239.8 14.8 237.9 19.1 234.8 21.8 232.4 24.1 229.6 25 227.4 26.6 225.4 28 221.4 28.8 221 29.6 221.2|-25.9 221.2 -25.5 221.5 -23.8 226 -21.7 229.5 -17.1 234.5 -12.8 237.7 -8.4 240.1 -2.1 242.5 1 243.2 2 244.2 1.9 245.3 3.9 243.4 10 241.8 12 241 17.1 238.1 20.1 236 24 232.4 25.9 229.9 28.1 226.5 29.6 221.9 32 221.2|-28.5 221.2 -28.2 221.5 -28 224.1 -25.7 228.2 -23.2 231.4 -18.9 235.5 -11.2 240.8 -4.5 243.4 -1.5 244.3 -0.1 245.2 1.2 244.3 7.5 242.2 14 238.6 17 236.2 20.8 232.8 24 228.6 26.1 224.9 26.6 223 28.1 221.2|-27.8 221.2 -28.2 221.8 -28.6 223.4 -27.8 225.9 -24.7 231.1 -22.5 233.3 -21 234.1 -20.6 235.2 -19.5 236.4 -16.1 238.9 -11.1 241.4 -7 242.9 -0.9 244.2 -0.2 245.1 0 247.5 0.2 245.4 1.2 244.3 6.6 243 10.9 241.2 16.1 238.2 20.4 234.9 26.2 228.8 28 226.2 29.3 223.2 29.2 221.8 28.9 221.2|-25 221.2 -26.1 221.4 -26.7 222.1 -26.7 224 -25.9 225.6 -16.8 230.5 -22.9 227.5 -23.8 227.7 -24.3 228.5 -24 229.4 -21.9 232.4 -18 236.2 -14.4 238.7 -10.2 240.9 -6.1 242.2 -4.1 243.2 1.2 244.2 6 243.4 14.2 240 20.5 235.3 22.4 233.4 24.7 230.5 26.3 227.8 27.5 224.4 27.7 222 27.2 219.4 27.9 219.1 30 219.4 31.2 220.5 31.2 221.1 30.8 221.2|-27.8 221.2 -27.4 221.5 -26.2 225.6 -24 230.1 -21.7 233.1 -18.1 236.7 -13.2 240.1 -10.9 241.4 -7.1 242.9 0.4 244.7 6.9 243.3 11.1 241.8 13.8 240.4 21.2 234.4 23.9 230.9 26.1 226.6 27.5 221.8 28.2 221.3 30.2 221.2|-27.8 221.2 -25.8 225.8 -23 230 -20 233.1 -15.5 236.6 -11.5 239.4 -7 241.5 -2.9 242.9 1.9 243.8 3.6 243.7 10.4 241.5 14.5 239.4 18.2 236.7 23.4 231.6 27.1 226.2 28.5 222.1 29.2 221.5 30.2 221.2|-28.5 221.2 -28.2 224.1 -25.9 228 -24 230.4 -20.6 233.6 -14.1 238 -8.9 240.2 -2.5 242.4 0.1 244.6 2.9 242.6 10.8 239.9 13.2 238.6 15.8 237 21.9 232 24.9 228.8 26.3 226.5 27.4 224 27.6 221.2|-24.2 221.2 -25.4 221.5 -25.8 222.2 -25.6 224 -23.9 227.5 -21.5 229.9 -18.4 234.1 -14.6 237.4 -9.2 241.2 -4.4 243.9 2.4 246.1 8.9 244.1 13.9 241.3 18 238.2 23.1 233.2 26.1 229.1 27.7 226.4 28.6 223.8 28.6 222.4 28 220.9 28.2 219.4 29.4 219.1 30.9 219.7 31.9 220.8 31.5 221.2|-24.2 221.2 -24.6 221.6 -24.6 224 -24.3 224.9 -22.3 227.5 -17.6 232.2 -11.4 235.8 -6.5 237.4 -0.9 238.2 1.8 238.2 2.7 237.9 4.5 238.1 8.1 237.4 11 236.5 15.1 234.5 19.1 231.5 23 227 24.8 222.1 24.1 220.5 24.5 219.7 25.6 219.2 27.1 219.2 29 220.8 28.9 221.2|-29.5 221.2 -30 222.6 -29.9 224.4 -28.2 228 -26.6 230 -24.2 231.9 -18.5 237.5 -13.1 241.4 -10.6 241.9 -8.1 243.8 -6.1 244.6 -0.1 246.2 5.6 244.7 10 243.1 14.6 240.5 22.5 234.5 26.3 230.4 28.8 226.4 29.6 224.2 29.9 222.2 31 221.2 31.5 221.2|-28.5 221.2 -28.8 221.5 -28.7 223.4 -26.6 228.2 -23 231.9 -20.7 233.3 -20.3 235.1 -19.8 236 -15.8 239.1 -10.5 242.3 -6.4 244.1 -1.1 245.4 -0.6 246 -0.3 247.1 1.2 245.5 5.5 244.6 11.5 242.1 16.6 239.2 19.4 236.9 22.3 234 25.2 229.9 28.1 224.5 28.9 221.2',idol:'-20.6 220.8 -21.1 221.2 -20.6 222.6 -16.4 227.2 -9.6 232.2 -3.6 235.1 -1.2 237.9 0.5 236.9 2.2 236.7 12.2 231.1 14.5 229.4 20.2 223.6 21.4 222 21.5 220.8|-25 220.2 -25.6 220.9 -25.7 223 -23.8 229.2 -18.2 241.4 -17.1 243.4 -16.1 243.9 -15.2 243.5 -15 242.5 -13.6 243.4 -3 242.6 8.8 242.6 16.1 243.7 16.9 243.6 18.4 241.3 20.1 237 21.5 234.4 25.9 221.6 27.1 220.2 27.6 220.2|-23.8 221.2 -22.8 223 -21.2 224.9 -17.5 227.7 -11.9 230.7 -2.9 234.2 0.1 237 1.1 237.5 4.5 234.3 14.9 229.1 21 224.9 23 222.2 22.9 221.6 21.9 220.1 22.3 219.3 23.4 219.2 24.6 219.6 25.8 220.8 25.5 221.2|-26.9 220.8 -25.5 223.5 -23.8 225.7 -19.8 226.9 -17.6 228.9 -16.5 230.8 -14.1 231.1 -9.2 231 -5.1 233.2 -3 235.1 -1.8 237 -1.2 238.5 -1.2 239.7 -1 239.9 0.5 239.2 1.1 237.2 2.6 235.1 5.5 232.6 7.5 231.6 9.6 231.3 14.2 231.6 14.8 231.1 15.7 229.4 16.6 228.5 19.9 227.1 22 227.2 22.9 226.9 24.2 223.4 23.6 222.4 22.2 222|-23.8 220.8 -24.1 222.2 -23.5 223.8 -22.2 225.5 -18.9 228.8 -11.1 234.4 -2 239.1 0.6 241.2 2.9 239.3 8 236.8 13.8 233.3 19 229.5 24.1 224.4 25.7 221.2 26.8 220.8|-23.8 221.2 -23.2 221.2 -22.5 222 -21.4 225.9 -20 228.2 -16.9 232.4 -8.8 239.9 -2.4 244 -0.3 246.1 1.5 249 3.6 245.9 10.4 241.2 12.8 239.2 16.9 235.1 22.4 228 23.7 225.1 23.8 220.1 25.6 219.9 27 221.2|-34.2 220.8 -33.8 220.6 -31.2 223.9 -28.2 226.6 -20.4 231.5 -13.9 234.5 -5.9 237.3 -1.4 237.6 6.8 237.3 8.2 236.6 12.1 235.7 17 233.7 23.4 230.3 27.2 227.6 29.6 225.5 31.8 223 32.4 220.9 33.4 218.7 34.8 218.6 35.8 219.2 36.1 219.9 35.5 220.8|-29.5 221.2 -30.1 221.6 -30.6 222.6 -29.7 225.9 -27 231.1 -23.8 234.3 -16.2 235.5 -1.8 236.4 13.1 235.5 23.2 234.1 25.9 230.8 28.9 225.2 29.6 222.9 29.6 221.5 29.4 221.2|-25.9 221.2 -26.5 221.9 -26.1 223.6 -23.6 227.4 -19.9 231.5 -11.6 238.2 -5.8 241.6 -2.6 243 -1.2 244.5 0.1 246.6 0.9 247.1 1.8 246.5 3.3 243.8 17.1 235.4 20.4 232.5 24.7 228 28.9 221.2|-24.2 221.2 -23.9 221.6 -22.9 224.5 -21.2 227.2 -18.9 230 -15.2 233.6 -13.5 234.8 -9.8 238.2 -2.1 242.5 0.6 245 2.4 245.4 3.4 246.1 3.6 245.1 5.2 243.4 10.5 240.1 14.9 236.7 20.7 231 23.8 226.8 25.2 223.9 25.5 222.6 25.2 220.6 25.5 219.1 26.1 218.9 27.2 219.3 29.4 221.2|-23.8 221.2 -22.8 224.9 -22 226.6 -20 229.4 -16.6 232.9 -10.4 237.7 -2.3 242.3 0.5 242.7 2.8 242.4 13.6 235.5 16.8 232.5 20.4 228.2 22.3 225.2 23.5 221.7 25 221.2|-27.1 221.2 -27.5 221.6 -27.4 222.5 -26.1 224.9 -21.2 230 -14.2 235.2 -3.1 241.3 -2 242.4 -1.1 244.2 -0.4 244.6 2.1 243.8 1.1 244 0.7 243.4 1.2 242.5 2.5 241.5 10.4 237.2 18.2 232.1 24.5 225.5 26.6 221.7 27.6 221.2|-18.5 220.8 -19.1 221.2 -18.8 225.6 -17.4 229.4 -15.9 230.4 -6.1 231.8 9.1 231.6 11.8 232.3 13.4 231.8 15.2 231.9 15.8 231.6 16.9 229.8 19.3 222 20 221.1 21 220.8|-23 221.2 -22.8 223.5 -21.1 226.1 -16.6 230.3 -15 231.3 -10.2 235.1 -4.9 238.1 -3 237.9 0.5 236.2 1.9 236.1 3.1 236.4 6.2 238.2 11.5 235.1 18.6 229.5 22.4 225.4 24 222 25.5 221.2|-25.9 221.2 -25.4 223 -23.5 226.1 -20.8 229.4 -14.4 235.4 -9.5 239.3 0.9 245.9 7.5 241.8 12.5 238.1 17.2 234 21.8 229.5 24.1 226.8 25.2 224.9 26.2 222.5 26.4 220 26.7 219.4 27.5 219.2 29 219.7 29.8 220.8 29.4 221.2|-25.9 221.2 -25.8 222.6 -25.4 223.5 -19.4 229.7 -15.5 232.7 -12.6 234.4 -9.2 237.2 -4.5 239.8 -1.4 242.9 -0.3 243.4 0.6 243.2 2.1 241.7 4.4 240.4 5.9 239.1 7.2 238.5 13.8 234.2 18.4 230.1 22.9 225.6 26.2 221.2|-25.9 221.2 -24.9 223.9 -23.5 226.1 -18.2 231.5 -15.2 233.5 -13.1 235.6 -2.4 242.3 -1.6 242.2 0.2 241 2.6 242.5 15.2 234.2 19.8 229.5 23.2 225.1 24.8 222.1 25.8 221.2 26.2 221.2|-21.6 221.2 -21.3 223.1 -19.7 225.9 -17 229.1 -11.1 234.6 -3.5 240 0.1 242 1.8 242.2 3.5 242.9 7.1 241.9 14 237.5 17.2 234.9 22.1 230.1 24 227.8 25.8 224.9 27.2 221.8 27.9 221.3 28.9 221.2|-29 221.2 -28.8 222.8 -26.8 225.1 -24.1 227.9 -20.8 230.6 -15.4 233.9 -13.2 234.3 -11 236 0.8 241.5 1.8 241.2 4.4 239.4 11.4 236.4 17.4 233.1 19.1 231.6 20.6 230.8 24.5 227.2 26.6 224.6 28 222 29 221.3 30.2 221.2|-24.5 220.8 -24 221.2 -23.9 222.6 -22.7 225.1 -19.4 230.4 -12 238 -7.9 241.5 -2.1 245.6 -1.1 245.7 0.8 244.4 2.8 245.9 5 244.5 10.6 240.3 15 236.2 18.9 232 23.4 225.1 24.2 221.8 23.6 220.1 23.7 219.3 24.6 219 26.1 219.2 27.6 220.4 27.6 220.8',tops:'-25 221.2 -24.8 221.5 -24.6 224.4 -23.2 227.1 -21.8 229.2 -16.5 234.5 -13.6 236.8 -10.2 239 -6.4 240.9 -3.1 241.9 -0.4 243.1 2.8 245.7 4.2 244.6 7.9 243 9.4 241.9 11.9 241.5 16.8 239.1 21.8 235 23.9 232.9 24.8 231.4 26.3 229.8 28.6 226.2 29.5 224.1 29.8 221.8 30.2 221.2|-26.9 221.2 -26.4 221.8 -25.9 224.5 -24.8 226.5 -22 229.9 -19 232.7 -13.1 237 -8.2 239.7 -1.2 242.5 0.8 244.1 2.9 242.6 12.1 238.5 18.4 234.3 25.1 227.6 26.8 224.9 27.5 222.5 28.9 221.2|-26.9 222 -26.7 223.8 -24.9 226.6 -23.5 228.4 -17.6 234.1 -12.1 237.8 -5.8 240.4 -2.4 241.4 -0.3 243 1.4 241.9 4.4 240.8 8.6 239.9 10.6 238.7 13.6 237.5 16.6 235.5 21.2 231.1 24.6 227.2 26 224.5 26.4 222.6 27.5 220.6 28.4 220.4 29.1 220.8 29.4 221.9 28.9 222|-26.4 222 -26 224.4 -25.5 225.5 -24 227.5 -20.6 230.5 -11.6 235 -6 236.2 0.5 236.9 7.6 236.6 13.1 235.4 21.4 231 22.9 229.9 25.2 227.2 26.2 225 26.6 223.4 27.6 222|-23.2 222 -24.5 224.2 -24.4 225.4 -15.2 241.6 -14.5 242.1 -10.9 242.8 -1.6 243.9 5.9 243.6 11.1 242.7 16 241.5 22.3 229.6 24.3 225.1 24.5 223.6 23.6 222|-25.9 221.2 -25.4 224.1 -23.4 227.1 -20.9 230 -17 233.3 -13.9 235.4 -10.4 237.2 -1.2 240.2 1.1 241.8 4.2 240 10.5 237.6 15.5 234.9 18.2 233 22.8 228.6 25.4 224.8 26.2 222.1 27 221.2|-23 220.8 -22.9 222.5 -21.8 225.6 -18.7 230.4 -11.2 237.8 -7.2 241 -0.2 246 8.8 239.9 15.4 233.6 20.6 226.4 22.2 223.2 22.9 220.8|-20.6 221.2 -21.5 221.5 -22 222.1 -21.9 224.2 -17.8 231.2 -13.2 237.1 -11.8 237.9 -5.5 239 -4 238.8 -2.2 239.1 8.6 238.6 10.2 238.1 12.9 237.9 14.9 236.9 18.6 232 22.1 225.8 23.1 222.5 22.8 221.6 22.2 221.2|-31.1 221.2 -30 222.8 -29.8 224.6 -29.4 225.6 -25.7 230.8 -22.8 234 -19.1 237 -14.9 239.7 -11.6 241.3 -4.8 243.4 0.1 244 6.6 243.7 12.9 242.3 19.1 239.6 22.9 237.2 26.8 233.9 30.5 229.2 32 226.2 32.1 223.1 32.9 221.2|-25 221.2 -25.2 223.5 -24.1 226.9 -22.1 230.6 -18.5 235.4 -14.5 239.1 -10.9 241.6 -7.1 243.5 -1.4 245.5 0.6 247.2 2.5 245.6 12.5 241.9 15.1 240.2 21.1 234.2 22.5 231.4 23.7 229.6 25.4 225.5 26 221.5 26.5 221.2 27.6 221.2|-28.5 221.2 -28.1 223.1 -25.2 228.8 -23.2 231.6 -20 235 -17.9 236.3 -16.1 238.2 -12.8 240.4 -6.4 243.3 -1.8 244.8 0.2 246.6 2.9 244.7 7.2 243.5 12.5 241.4 16.8 238.9 18.6 237.5 22.7 233.6 26.2 228.6 28.1 223.9 28.4 221.2|-30.4 221.2 -30 224.1 -28.8 227 -27.2 228.8 -24.5 230.6 -22.1 231.8 -20.8 232.9 -18.2 233.7 -16 235.8 -12.4 236.9 -10.4 238.3 -5.6 239.3 -0.9 239.9 4.2 239.8 10.5 238.9 14.7 236.4 16.4 234.2 18.8 233.6 24.5 230.8 27.1 228.8 28.3 227.4 29.6 224 29.8 221.8 30.2 221.2|-26.9 221.2 -27.4 221.1 -28.8 222.8 -29 224.4 -28.8 225.2 -25.1 230.5 -20.6 235 -17.4 237.8 -13.8 240.2 -9.9 242.1 -2.6 244.8 -0.1 246.6 2.9 244.8 7.1 243.3 12.8 240.5 16.1 238.2 19.8 235.3 25.1 229.9 27.9 224.9 28.2 222.6 29.4 221.2|-27.8 221.2 -27.2 221.6 -25.8 226.5 -24.1 229.4 -17 236.7 -13.4 239.5 -8.8 242.2 -5.2 243.9 0 245.1 2.1 246.6 4 245.5 11.5 242.7 19.9 236.4 22.1 233.6 24.9 231.1 27.3 227.5 28.6 224.1 28.9 221.2|-28.2 221.2 -28.1 221.8 -26.7 222.9 -27.5 224 -27.6 224.9 -26.4 227.6 -23.8 230.8 -20.5 233.6 -15.8 235.9 -14 237.4 -11.1 239 -6 240.9 0.5 242.6 7.6 240.8 12.2 239.1 14.6 237.9 21.9 232.9 25.6 229.2 28.2 225 28.8 222.7 30.2 221.2|-35 222 -35.1 225.4 -32.4 233.2 -30.8 235.2 -28.4 237 -28.6 238.6 -27.3 240.8 -25.5 242.6 -22.6 243.6 -18.4 246 -15.2 246.7 -11.3 248 -5.4 248.5 -0.4 249.5 8.1 248.9 12.9 247.5 16.5 247.3 21.2 244.9 25.4 243.2 29.1 239.6 30.1 238.2 30.9 235.9 32 234.4 34.9 225.4 35 222.4 34.6 222|-30.4 221.2 -29.8 221.6 -29 223.8 -27.1 227.5 -21.3 233.3 -17.8 235.8 -15 237.2 -10 239 -7.1 239.7 -0.9 240.4 5.2 240.1 8.4 239.5 13.1 238.2 18.8 235.5 22 233.1 26.8 228 28.7 224.9 29.2 222.4 30.1 221.6 31.5 221.2|-27.8 221.2 -28.2 221.9 -28.2 223.8 -26.9 226.2 -23.8 230 -20 233.1 -17.8 234.4 -16.1 235.6 -12.2 237.6 -8.8 239 -1.6 240.8 2.3 243 1.5 242.2 2 241.5 6.8 240 8.9 239.7 16.8 236.6 24 231.3 25.6 229.9 28.7 225.8 29.5 223.6 29.7 222.1 29.4 221.2|-30.9 221.2 -30.5 221.5 -29.6 226.4 -26.1 234.9 -24.5 238.2 -22.9 240 -23.2 238.9 -24.9 236.5 -25 235.7 -24.6 235.3 -22.5 236 -19.6 236.1 -11 238.2 -3.4 239 12.4 239 14.5 238.2 18 237.9 19.9 237.1 22.4 236.6 24.4 235.7 25.2 235.6 25.6 236.1 25.4 237.2 24.7 238.8 23.7 239.8 23.5 239.7 23.7 238.9 25.4 236.2 25.9 234.9 27.1 233.4 28.4 230.6 30.3 225 30.8 222.2 31.5 221.2|-28.5 221.2 -29 221.9 -29.1 224.4 -28 227.4 -26 230.5 -19.6 236.8 -11.9 242.2 -6.2 244.8 1.5 247.8 12.9 242.8 19 238.5 23.1 234.4 25.6 231.1 25.7 229.9 25 228.1 24.9 226.5 25.4 227.8 27.2 228.1 28.1 227.7 28.9 226.5 29.6 224.2 29.6 222.6 28.9 221.2',coats:'-23.8 227.2 -23.8 227.6 -22.8 228.4 -20 227.8 -16 228 -13.5 228.9 -9.2 232.7 -8 234.8 -5.1 236.9 1.6 237.5 8.4 237.2 9.4 236.1 10.3 233.6 11.6 232.1 13.9 230.4 16.1 229.5 20.8 228.5 22.2 227.2|-23.8 222 -26.1 223.6 -27.2 227.6 -27.2 230 -26.4 236.3 -25.4 239.2 -24.6 240.2 -23.6 240.7 -18.1 241.7 -12.5 242.3 -0.9 242.6 9.6 242.4 17.9 241.6 24.4 240.5 25 239.6 25.9 236.5 27 229.1 26.8 225.1 25.4 222.4 25.8 222|-35.6 222 -36 221.5 -37.1 221.5 -38 222 -38.1 223.4 -37.6 225.8 -34.6 229.9 -34.4 235.4 -32.9 237.4 -32.3 239.1 -31.6 239.7 -28.4 240.8 -20.2 242.1 -5.2 243.6 8.2 243.5 18.8 242.3 29.8 240.2 30.2 239.7 30.6 237.5 33.4 235 34.1 229.4 36.1 226.8 37.3 222 36.6 221.4 35.9 221.5 35.5 222|-30.4 227.2 -30.4 229.8 -29.9 230.9 -28.5 232.8 -26.4 238.7 -19.6 241.5 -16.2 242.6 -14.8 243.5 -9.6 244 -8.6 243.7 -7.9 242.3 -7.1 242 7.8 241.9 8.3 242.2 8.9 243.4 10 243.8 12 243.8 18.1 242.6 21.1 241.5 28 233.2 30.2 230.6 30.7 229.1 31.8 228.1 32 227.2|-33 222 -32.8 222.2 -32.8 223.6 -33.5 226.2 -33.1 229.1 -31.2 236.4 -29 241 -28.4 240.5 -27.4 240.4 -17.5 242.2 -4.1 243.3 6 243.2 12.5 242.7 22.2 241.5 29.4 240.1 31.4 236.8 32 234.9 33.2 230.5 34.1 227.1 34.1 223.1 35.5 222|-29.5 222 -31.5 222.2 -32.4 222.8 -32.6 223.5 -32.4 225.8 -27 232.5 -26 237 -21 241.7 -18.6 243.2 -14 244.5 -4.5 245.6 3.9 245.6 9.4 245.2 18.2 243.7 20.9 242.9 26.1 238.2 30.1 231.2 31.6 228.9 32.9 226.2 33.1 224.5 32.9 223.2 32 222|-35.6 222 -36.4 223.8 -36.2 225.6 -35 227.1 -34 229.1 -32.9 232.9 -29.9 238.3 -28.6 241.4 -27.2 242.9 -22.4 244.8 -19.4 245.2 -16.6 246.1 -13.8 246.2 -10.6 246.8 -7.9 246.7 -5.2 247.1 -3.2 246.9 -0.9 245.5 1 245.6 3.4 247 10.4 246.7 18.5 245.6 26.4 243.6 29.1 241.2 29.9 238.8 33.1 233.2 33.6 229.1 35.9 226.5 37.1 223.8 36.6 222.5 36.8 222|-27.8 223.4 -26.9 227.9 -25.1 231 -24.8 234 -23.7 238 -22.8 240.3 -22.6 242.4 -20.7 244.9 -20.5 244.1 -19.8 243.9 -11.2 246.1 -2.9 246.8 8.5 246.2 15.5 244.8 19.5 243.7 20.7 244.1 22.5 241.8 23.1 239.6 24.8 234.6 25.3 231.2 27.3 228.6 27.6 223.4|-25 222.9 -24.6 223.5 -24.6 225.4 -25.1 227.2 -25.3 236.2 -23.1 238.6 -21 240.1 -19.1 238.8 -17.2 238.6 -14.9 240.1 -12.9 240.3 -11 241.4 2 241.8 11.6 241.2 12.3 241.5 13.4 242.6 14.1 242.8 17.1 242.7 18.6 242.1 23 241.5 23.9 241 24.3 239.8 24.4 237.2 24.9 231 25.6 230 27.1 229.3 27.5 228.5 27.5 226.1 27.1 224 26.2 222.9 25.8 222.9|-27.8 222.9 -28.4 223.5 -28.4 225.1 -27.2 229.1 -23.4 237.1 -21.6 238.4 -18.8 239.5 -11.1 241.4 -10.7 242 -10.6 243.4 -10.6 242.2 -10.1 241.7 -6.1 242 -4.6 241 2.5 241.3 8.8 240.7 15.2 239.5 16.8 240 18.6 240 19.2 241 19 242.3 15.5 244.9 19.9 241.8 25.1 236.6 28.4 228.9 28.9 227.4 29.3 223.6 29.9 222.9 30.2 222.9|-29 227.2 -29.9 228.8 -29.2 230.8 -27 233.8 -23.9 236.4 -21.4 239.6 -19 241.5 -17 242.1 -15.2 243.4 -13.1 243.9 -11 245.6 -9.2 246.1 -2 246.8 1.8 246.8 10.3 246.1 13.9 243.7 17.2 242.1 19.4 241.7 21.8 240 23.8 239.2 27.7 233 29.3 230.5 28.9 227.2|-35.6 222 -35 222 -33.9 223.5 -34 225 -34.8 226.6 -34.6 227.5 -31.8 230 -31 231.2 -31.1 237 -28.9 238.5 -27 240.2 -26.8 239.5 -26.1 239.3 -16.5 241.2 -4.9 242.2 6.4 242 15.9 241.2 27 238.8 29.5 238.6 31.2 238 32 238.2 32.4 238.8 32.7 241.5 32.5 239 31.1 235.8 30.9 234.2 31.8 230.1 34.6 227.8 34.7 226.4 34.1 224.1 34.4 223.1 35.5 222 36.8 222|-29 222 -29.6 221.9 -30.2 222.5 -30.4 223.4 -29.7 225.4 -28.7 227.2 -26.1 230.5 -21.9 237 -20.1 238.2 -14.5 239.5 -9.1 240.4 -3.1 240.8 4 240.8 13 239.8 17.4 239 18.4 239.1 18.4 239.6 18 240.2 14.4 242.7 21.8 237.3 27.3 229.4 29.4 226.2 30.4 223.9 30.2 222|-32.4 222 -33.3 222.9 -33.6 224.1 -32.7 228.1 -29.4 237.8 -26.8 240.5 -25.5 240.9 -23.4 240.9 -20.2 242.2 -16.2 242.2 -13.1 243.1 -9.5 242.9 -6.2 243.8 -3 243.2 0.1 243.9 3.5 243.2 6.5 243.6 10.5 242.8 13.6 243.1 17.1 242.1 20 242.1 23.5 240.9 27.5 240.2 29.2 238.8 30.5 237.2 33.8 227.9 34.9 223.8 34.1 222|-29.8 222.9 -30.2 224.2 -32.5 226.9 -32.6 229.5 -29.4 240.5 -27 245.8 -25.6 245.5 -9.8 247.4 -0.8 247.8 10.2 247.4 24.8 245.3 30.8 229.4 30.5 227.6 28 224.6 28.2 223.8 29.4 222.9|-29 223.4 -29.5 223.9 -29.7 224.9 -29 227.5 -23.1 239.7 -22 239.2 -20.5 239.2 -14.1 240.8 -3.6 242 4.6 242 8.8 241.7 17.9 240.3 22.8 239 25.2 236.6 28.5 229.4 30 225.8 30.2 223.4|-26.9 222 -26.8 222.6 -28.3 224.8 -28.5 226.5 -29.5 228.1 -29.6 229.2 -25.4 239.2 -23.4 241.5 -22.5 242.1 -20.8 242.6 -18.1 242.7 -16.5 243.3 -6.9 243.8 9.4 243.5 18.8 242.7 22.7 242 25.1 239.3 27.5 232.4 31.9 226.2 32 225.4 31.7 224.6 28.9 222|-31.6 222 -30.6 223 -29.9 226.4 -28 229.5 -27.7 231.8 -25 236.5 -23.4 240 -20.2 241 -18.1 242.6 -14.6 243.7 -1.9 244.9 4.5 244.8 9.9 244.3 18.2 242.6 21.5 240.7 24.4 240.4 24.6 238.4 25.1 237.3 26.5 235.7 28.4 232 28.6 229.5 30.6 226.4 31 223.9 32.6 222.4 34.1 222|-33 222 -34 221.9 -34.6 222.3 -35.9 224.4 -35.9 226.1 -34 228.8 -33.6 231.4 -30.7 236.6 -29.1 239.5 -28.1 240.4 -25.1 241.4 -17.1 243 -11.1 243.6 -1.9 244.2 7.8 243.9 16 243.2 21 242.4 27.6 240.8 28.4 239.8 29.4 237.6 33.6 231.5 33.4 229.4 33.6 228.4 35.7 224.6 35.8 222.5 35.5 222|-27.8 223.4 -30 225.1 -30.3 227.1 -30.1 227.8 -21.1 239.8 -17.8 242.4 -16.2 243 -11.2 244.2 -3.4 245 5.8 244.9 14 244 14.3 244.6 13.4 245.5 17.6 242.9 24 238.1 29.1 230.8 30.7 228.2 30.8 225.5 30.3 224.5 28.9 223.4'}
const neckAreas=new Map()
function neckArea(k,i){
let key=k+i;if(!neckLines[k])return null
if(typeof neckLines[k]==='string')neckLines[k]=neckLines[k].split('|')
if(!neckLines[k][i])return null
if(!neckAreas.has(key)){let v=neckLines[k][i].split(' ').map(Number),d='M'+v[0]+' 180';for(let n=0;n<v.length;n+=2)d+='L'+v[n]+' '+v[n+1];neckAreas.set(key,[new Path2D(d+'L'+v[v.length-2]+' 180Z'),'M'+d.slice(d.indexOf('L')+1)])}
return neckAreas.get(key)}
const bloomNeck95={
 day:{3:'M-30 219 Q0 250 30 219',4:'M-29 218 Q0 244 29 218',5:'M-28 219 Q0 240 28 219',6:'M-28 219 Q0 251 28 219'},
 idol:{3:'M-27 218 Q-13 221 0 230 Q13 221 27 218',4:'M-27 219 L0 235 L27 219',5:'M-28 218 Q0 242 28 218',6:'M-27 218 Q0 242 27 218'}
}
function neckFront(o,c,k){
let line=bloomNeck95[k]?.[o[k]]
if((k==='day'||k==='idol')&&o[k]>=7&&fabricImage(k,o[k])?.path?.startsWith('salon96-')){
 const depth=k==='day'?[14,13,13,11,13,12,14,12,13,14,13,12,12,12,12]:[11,10,9,13,10,9,10,9,9,10,11,10,10,10,10]
 const v=depth[o[k]-7]
 line='M-26 218 Q0 '+(218+2*v)+' 26 218'
}
let area=line&&!prefs.classicDress&&editions84[k]?.[o[k]]?.ok?[new Path2D(line+' V180 H-35 Z'),line]:neckArea(k,o[k]===21?1:o[k]===20?0:o[k]);if(!area)return
ctx.save();ctx.clip(area[0])
let g=ctx.createLinearGradient(0,213,0,252);g.addColorStop(0,blend(c,deepOf(c),.95));g.addColorStop(.62,blend(c,deepOf(c),.3));g.addColorStop(1,c)
soft(0,232,30,17,deepOf(c),.55)
path('M-15 183L-15 224Q-15 233 -36 238L-36 270L36 270L36 238Q15 233 15 224L15 183Z',g,edgeOf(c),1)
path(area[1],null,deepOf(c)+'90',3.2);path(area[1],null,edgeOf(c)+'50',1)
ctx.restore()}
const gloveTone=i=>['#fff5e6','#f4b4c7','#d8b9ed','#a6c1ed','#fff3c2','#93ced1','#d55b76','#b65832','#675275','#424054'][i%10]
let hairBehind=false
function doll(o){
ctx.imageSmoothingQuality='high'
let c=complexion(o),su=o.suit,b=su==='gown',r=su==='idol'
accessory(o,'wings',0,296,0,1.47);if(longHair(o))at(0,173,0,()=>{fittedCap(o,true);underCap(o,false,(o.hairPaint?.[o.heads]?.vol||100)/100)},.98,.98);soft(0,607,114,14,o.timeOfDay===3?'#201937':'#692e17',.27);if(!prefs.light)soft(o.room>=20?0:21,604,82,9,'#43203d',.19);for(let d of [-1,1])soft(d*39,606,31,4,'#582421',.28);for(let d of [-1,1]){soft(d*39,606,39,7,'#622e22',.29);soft(d*39,606,29,3.5,'#51261b',.28)}
// stepLift: 패션쇼에서 걸을 때 한 발씩 듭니다
for(let d of [-1,1])at(0,stepLift*d<0?-Math.abs(stepLift):0,0,()=>leg(o,d,c))
let neck=ctx.createLinearGradient(0,213,0,250);neck.addColorStop(0,blend(c,deepOf(c),.95));neck.addColorStop(.8,blend(c,deepOf(c),.2));neck.addColorStop(1,c);let neckShape='M-15 183L-15 225Q-15 235 -31 238L-22 253L22 253L31 238Q15 235 15 225L15 183Z';if(su==='gown'&&o.gown>=7&&fabricImage(su,o.gown)?.path?.startsWith('salon96-'))neckShape='M-15 183V224Q-15 232 -42 239L-23 265H23L42 239Q15 232 15 224V183Z'
if(su==='gown'&&o.gown===5&&fabricImage('gown',5)===editions84.gown[5])neckShape='M-15 183V224Q-15 233 -49 240L-25 270H25L49 240Q15 233 15 224V183Z'
path(neckShape,neck,edgeOf(c),1)
accessory(o,'wand',144,378,.5);accessory(o,'bag',-142,379,.08);accessory(o,'plush',-142,375,.04);arm(o,-1,c,b,su);arm(o,1,c,b,su)
if(su)dressPart(o,su,0,218,b?317:r?237:254,b?327:r?234:274)
else{
if(o.bottom==='pants'){let shorts=[2,7,11,13,18].includes(o.pants);let trouserWidth=[175,174,164,172,172,178,168,166,176,169,174,166,170,164,174,172,177,170,164,171][o.pants]||159
if(shorts||o.boots<0) dressPart(o,'pants',0,335,trouserWidth,shorts?117:239)
else{
 const top=bootTop(o.boots),tucked=[4,5,8,10,16].includes(o.pants)
 const pair=()=>{for(let d of [-1,1])at(0,0,0,()=>bootsOn(o,true,!tucked),d,1)}
 if(!tucked)pair()
 ctx.save()
 if(tucked){
  // Keep the gathered cuffs within each shaft, behind the front lip.
  ctx.beginPath()
  for(const d of [-1,1]){
   ctx.moveTo(0,328);ctx.lineTo(d*104,328);ctx.lineTo(d*104,top-16)
   ctx.lineTo(d*90,top-16);ctx.bezierCurveTo(d*83,top-1,d*70,top+3,d*55,top+4)
   ctx.lineTo(d*54,top+18);ctx.lineTo(d*19,top+18);ctx.lineTo(d*18,top+5)
   ctx.quadraticCurveTo(d*6,top+2,0,top-9);ctx.closePath()
  }
  ctx.clip()
 }
 dressPart(o,'pants',0,335,trouserWidth,top-335+(tucked?(o.pants===5?21:18):12))
 ctx.restore()
 if(tucked)pair()
}}
else dressPart(o,'skirts',0,331,243,159)
dressPart(o,'tops',0,219,fitTop(o),139)
}
neckFront(o,c,su||'tops')
if(o.coats>=0){
const outerWidth=[215,218,211,226,212,222,211,222,218,221,232,212,222,211,217,232,228,222,212,225][o.coats]||210
ctx.save();ctx.scale(outerWidth/210,1)
dressPart(o,'coats',0,219,210,150)
let inside=neckArea('coats',o.coats)
if(inside){ctx.save();ctx.clip(inside[0]);path(neckShape,neck,edgeOf(c),1)
if(su)dressPart(o,su,0,218,b?317:r?237:254,b?327:r?234:274);else dressPart(o,'tops',0,219,fitTop(o),139)
neckFront(o,c,su||'tops');ctx.restore()}
ctx.restore()}

accessory(o,'necklace',0,o.coats>=0?250:o.suit==='gown'?244:246,0,o.coats>=0?.94:1);accessory(o,'watch',-126,366,.76);accessory(o,'bracelet',126,366,-.76);hairBehind=true;at(0,173,0,()=>face(o),.98,.98);hairBehind=false;if(ctx.canvas!==scene&&!stagePaint||sceneView().z<=scene.height/730)accessory(o,'pet',130,606)
}
function render(canvas,o,zoom=false){withArt(needs(o),()=>paintLook(canvas,o,zoom))}
function paintLook(canvas,o,zoom){
ctx=canvas.getContext('2d');ctx.imageSmoothingQuality='high';ctx.lineCap=ctx.lineJoin='round'
let w=canvas.width,h=canvas.height;scenePaint(o,w,h);sceneProps(o,w,h,false)
let scale=Math.min(w/437,h/747)
if(zoom)scale=Math.min(w/360,h/413)
at(w/2,zoom?h*.20:h*.134,0,()=>doll(o),scale,scale);sceneProps(o,w,h,true)
}
let undoForward=[],prefs={},lens='auto',zoomK=1,panX=0,panY=0,hold=new Map(),gesture=null,lockSet=new Set()
try{prefs=JSON.parse(localStorage[previewMode?'ribbonDevPrefs':'ribbonPrefs']||'{}')||{}}catch{}
const VERSION='9.8.2'
function savePrefs(){if(!wiping)try{localStorage[previewMode?'ribbonDevPrefs':'ribbonPrefs']=JSON.stringify(prefs)}catch{}}
function preference(key){prefs[key]=!prefOn(key);if(key==='classicHair'||key==='classicDress'){draftCache={};layers.clear();layers.bytes=0;tabIcons={};refresh()}
if(key==='light'){layers.clear();layers.bytes=0;dyed.clear();dyed.bytes=0}savePrefs();document.body.classList.toggle('quiet',!!prefs.quiet||!!prefs.light);settings();redraw()}
function play(){
if(!$('lobby').hidden&&!calm()){
let ghost=$('lobby').cloneNode(true);ghost.querySelectorAll('#front8 canvas').forEach((c,i)=>c.getContext('2d').drawImage($('front8').querySelectorAll('canvas')[i],0,0));ghost.removeAttribute('id');ghost.classList.add('lobbyGhost');ghost.inert=true;ghost.setAttribute('aria-hidden','true');ghost.querySelectorAll('[id]').forEach(el=>{if(el.tagName!=='linearGradient'&&el.tagName!=='g')el.removeAttribute('id')})
document.querySelector('main').append(ghost);ghost.animate([{opacity:1,transform:'none'},{opacity:0,transform:'scale(1.06)'}],{duration:380,easing:'ease-in-out'}).onfinish=()=>ghost.remove()}
modal.close();$('stage').inert=false;$('panel').inert=false;$('lobby').hidden=true;redraw();playSong()}
function homeScreen(){
$('front8').querySelectorAll('canvas').forEach((cv,i)=>{render(cv,looks[i])});if($('lobby').hidden&&!calm())$('lobby').animate([{opacity:0,transform:'scale(1.04)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'});profileIcon();modal.close();$('stage').inert=true;$('panel').inert=true;$('lobby').hidden=false;$('enter').textContent=existed||historyList.length?'이어서 꾸미기':'시작하기';playSong()}
function updates(){pop('리본 옷장 '+VERSION,'<ul class="news"><li><b>9.8.2 부츠와 바지</b>조거 팬츠는 부츠 안으로 넣고 넓은 바짓단은 부츠 위로 내려오게 다듬었어요.</li><li><b>9.8.1 어깨와 바지 핏</b>망토와 후드 안으로 어깨가 들어가도록 팔 선을 다듬고, 겉옷과 바지의 폭을 옷마다 맞췄어요.</li><li><b>9.8 장밋빛 드레스룸</b>새로운 홈 화면에서 금빛 거울을 골라 보세요. 버튼을 누르면 살짝 들어가요.</li><li><b>9.7 리본 옷장 새 단장</b>첫 화면과 도구, 설정, 컬렉션의 버튼을 새로 그렸어요. 도움말에서 꾸미는 방법도 살펴보세요.</li><li><b>9.6.1 옷장 디자인</b>일곱 가지 탭과 코디 도구를 그림 아이콘으로 바꾸고, 옷을 더 잘 볼 수 있게 정리했어요.</li><li><b>9.6 새 원화 238종</b>의상 125벌, 신발과 부츠 39개, 모자 26개, 가방 28개, 헤어 장식 20개가 새로워졌어요. 피팅룸에서 종류별로 비교해 보세요.</li><li><b>9.5 새 원화 18종</b>피팅룸에서 새 의상 12벌, 구두와 모자, 가방을 이전 그림과 비교해 보세요.</li><li><b>9.4 리본 원단실</b>코디 도구에서 옷과 신발의 원단을 바꿔 보세요. 눈빛과 피부, 소품의 광택, 배경 조명과 옷자락의 움직임을 다듬고 옷장 탭을 새로 그렸어요.</li><li><b>8.6.2 손 모양</b>지팡이와 가방, 인형을 쥔 손에 엄지와 구부린 손끝이 보이도록 다듬었어요.</li><li><b>8.6.1 헤어라인과 손</b>이마와 잔머리 사이의 흰 점을 줄이고, 손잡이를 감싸는 손가락을 다시 그렸어요.</li><li><b>8.6 헤어와 표정</b>머리카락 가장자리의 흰색을 줄이고 감은 눈에 맞춰 화장을 바꿨어요. 편 손과 가방, 지팡이를 잡은 손도 새로 그렸어요.</li><li><b>8.5 의상과 소품</b>피팅룸에서 의상 세 벌, 구두 두 켤레, 모자 두 개, 머리핀과 왕관을 새 디자인으로 비교해 보세요.</li><li><b>8.4 리본 피팅룸</b>배경 아래 피팅룸에서 여섯 벌의 이전 디자인과 새 디자인을 비교해 보세요. 설정에서 이전 의상 원화로 돌아갈 수 있어요.</li><li><b>8.3 새 컬렉션</b>체리 파티시에, 별자리 무도회, 핑크 펄스를 입어 보세요. 모자 아래의 옆머리와 양말 색이 이어지는 부분을 다듬었어요.</li><li><b>8.2 리본 미용실</b>헤어 30종을 새로 그렸어요. 미용실에서 전후를 비교해 보세요. 눈동자 크기와 입의 폭, 높이도 조절할 수 있어요.</li><li><b>8.1 컬렉션 슈즈</b>새 구두와 운동화 세 켤레를 신어 보세요. 컬렉션에서 신발만 고를 수도 있어요.</li><li><b>8.0 리본 컬렉션</b>새 헤어와 의상을 만나 보세요. 컬렉션에서 세트로 입거나 헤어와 옷을 따로 고를 수 있어요.</li><li><b>7.0 머릿결과 표정</b>헤어 30종의 빛과 결을 다듬었어요. 바람을 켜고 머리끝과 눈빛을 살펴보세요.</li><li><b>옷감과 조명</b>배경 효과에서 아침과 저녁, 밤의 빛을 바꿔 보세요. 옷 주름과 보석에도 명암이 생겼어요.</li><li><b>코디 보관</b>저장본이 손상됐을 때 이전 기록도 확인해요.</li><li><b>리본 옷장 새 단장</b>돋보기로 아이템을 찾고, 옆 버튼으로 카드 크기를 바꿔 보세요.</li><li><b>한 번 더 입어 보기</b>이전 버튼을 누르면 배경 아래에 다시 버튼이 나타나요.</li><li><b>바람에 흔들리는 머릿결</b>헤어 화면에서 산들·강풍·바람 끔을 골라 보세요. 미용실에서는 앞머리를 확대할 수 있어요.</li><li><b>눈매에 속눈썹이 생겼어요</b>20가지 중 골라 길이도 조절해 보세요.</li><li><b>눈동자 위치를 고쳤어요</b>시선을 움직일 때도 눈동자가 눈꺼풀 안에 머물러요.</li><li><b>인형을 새로 그렸어요</b>눈동자와 얼굴선, 손, 다리를 다듬고 눈가 펄을 뺐어요.</li><li><b>배경마다 다른 움직임</b>물결과 분수, 등불, 무대 조명을 찾아보세요.</li><li><b>기기 성능 확인</b>설정에서 30분 동안 화면 갱신과 배터리 변화를 살펴볼 수 있어요.</li></ul><div class="line"><button onclick="help()">사용법 보기</button></div>')}
function profileCard(){
let list=[...(s.suit?[s.suit]:['tops',s.bottom]),'coats','heads','hats','glass',s.boots>=0?'boots':'shoes','socks','tights',...jewelKeys].filter(k=>s[k]>=0)
pop('내 캐릭터','<div class="profileCard"><canvas id="myImage" width="500" height="720"></canvas><div><strong>'+names[theme]+'</strong><p>착용한 아이템 '+list.length+'개</p><div class="profileList">'+list.map(k=>'<button data-part="'+k+'"><canvas></canvas><span>'+itemTitle(k,s[k])+'</span></button>').join('')+'</div></div></div><div class="line"><button onclick="play()">이어서 꾸미기</button><button onclick="play();photo()">사진 찍기</button><button onclick="play();saveLook()">코디 저장</button></div>')
render($('myImage'),s);for(let b of modal.querySelectorAll('[data-part]')){let k=b.dataset.part;previewLater(b.firstChild,k,s[k]);b.onclick=()=>{play();favoritesOnly=false;go(k)}}}
function profileIcon(){
let icon=$('profileIcon');if(!icon)return;$('profileTheme').textContent=names[theme]
withArt(needs(s,false),()=>{let keep=ctx;ctx=icon.getContext('2d');ctx.clearRect(0,0,160,160)
at(80,106,0,()=>portrait(s),.65,.65);ctx=keep})}

function tryHats(style=0){
pop('모자 착용 미리보기','<div class="hatCheck">'+[11,7].map(i=>'<button onclick="wearSample('+i+','+style+')"><canvas width="610" height="560"></canvas>'+itemTitle('bonnet',i)+' 착용</button>').join('')+'</div><div class="line"><button onclick="tryHats(0)">땋은 머리</button><button onclick="tryHats(2)">올림머리</button><button onclick="tryHats(4)">단발</button><button onclick="tryHats(-1)">내 캐릭터</button></div>')
modal.querySelectorAll('.hatCheck canvas').forEach((cv,n)=>{
let o=style===-1?clone(s):{...fresh(0),heads:style,expr:4,animal:1}
setItem(o,'bonnet',[11,7][n]);if(o.adjust)delete o.adjust.bonnet
withArt(needs(o,false),()=>{let last=ctx;ctx=cv.getContext('2d');ctx.translate(305,407);ctx.scale(2.05,2.05);ctx.lineCap=ctx.lineJoin='round';portrait(o);ctx=last})
})}
function wearSample(i,style){play();snapshot();setItem(s,'bonnet',i);if(s.adjust)delete s.adjust.bonnet;store();go('bonnet')}

function readyHome(){homeScreen();if(previewMode)$('version').textContent='v'+VERSION+' · 시험판';else $('version').textContent='v'+VERSION;
document.body.classList.toggle('quiet',!!prefs.quiet||!!prefs.light)
$('bow').innerHTML='<i></i>'.repeat(9)
$('homeCollection').hidden=false;$('enter').disabled=false;$('enter').textContent='이어서 꾸미기'
if(!existed)$('enter').textContent='시작하기'
soundButton();fullButton();$('profileBtn').hidden=$('homeActions').hidden=$('homeTools').hidden=false
$('homeActions').innerHTML=[['themes',0,'옷장 고르기'],['album',7,'코디 앨범'],['club',13,'리본 클럽'],['finder',15,'내 옷장']].map(([fn,n,title])=>'<button onclick="'+fn+'()">'+art(n)+title+'</button>').join('')
}
function myCloset(){play();favoritesOnly=false;go(s.suit||'tops')}
function help(){pop('이렇게 꾸며요','<div class="guide97">'+[['60% 0','옷 입고 벗기','마음에 드는 옷을 눌러 보세요. 안경, 겉옷, 머리 장식은 한 번 더 누르면 벗을 수 있어요.'],['80% 33.333%','가까이 보기','두 손가락을 벌려 확대하고 한 손가락으로 옮겨요. 컴퓨터에서는 마우스 휠을 돌려 보세요.'],['100% 66.667%','다른 옷장 열기','옷 목록을 옆으로 밀어 보세요. 캐릭터의 얼굴이나 신발을 눌러도 해당 옷장으로 이동해요.'],['0 33.333%','마음에 드는 코디 간직하기','하트를 누르면 즐겨찾기에 모여요. 완성한 모습은 코디 저장을 눌러 앨범에 남겨 보세요.']].map(([xy,t,d])=>'<section style="--xy:'+xy+'"><b>'+t+'</b><span>'+d+'</span></section>').join('')+'</div><div class="line"><button class="accent" onclick="play();setTimeout(startGuide,500)">따라 하며 배우기</button></div>')}
// 전체화면: 지원하지 않는 기기에서는 버튼을 숨기고 홈 화면 설치를 안내합니다
const isFull=()=>!!(document.fullscreenElement||document.webkitFullscreenElement)
const canFull=()=>!!(document.fullscreenEnabled||document.webkitFullscreenEnabled)
async function full(){
if(!canFull())return installApp()
let page=document.documentElement
try{if(isFull())await (document.exitFullscreen||document.webkitExitFullscreen).call(document);else await (page.requestFullscreen||page.webkitRequestFullscreen).call(page,{navigationUI:'hide'})}
catch{note('전체화면으로 바꾸지 못했어요')}}
function fullButton(){
for(let b of document.querySelectorAll('.fullBtn')){b.hidden=!canFull();b.innerHTML=glyph(isFull()?'window':'full');b.setAttribute('aria-label',isFull()?'전체화면 끝내기':'전체화면');b.setAttribute('aria-pressed',isFull())}
let row=$('fullRow');if(row)row.setAttribute('aria-checked',isFull())
if(modal.open&&modal.getAttribute('aria-label')==='화면 보기')viewOptions()}
for(let k of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(k,()=>{fullButton();fitSoon()})
// 전체화면이 아닌데도 화면이 기기 끝까지 차 있으면 시스템 막대가 게임 위에 겹친 것입니다.
// 브라우저가 막대 높이를 알려 주지 않는 기기에서는 이때 아래를 48px 비워 둡니다
function fitBars(){
let told=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--eb'))>0,tall=innerWidth>innerHeight?Math.min(screen.width,screen.height):Math.max(screen.width,screen.height)
let over=/Android/i.test(navigator.userAgent)&&!isFull()&&!told&&innerHeight>=Math.round(tall)-1
document.documentElement.style.setProperty('--navbar',over?'48px':'0px')}
// 돌린 직후에는 크기가 아직 예전 값일 수 있어 조금 뒤에 한 번 더 잽니다
let fitTimer=0
const fitSoon=()=>{fitBars();clearTimeout(fitTimer);fitTimer=setTimeout(()=>{fitBars();redraw()},350)}
for(let k of ['resize','orientationchange'])addEventListener(k,fitSoon)
let installEvent=null
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e})
async function installApp(){
if(matchMedia('(display-mode:standalone)').matches)return pop('홈 화면에 설치','<p>이미 앱으로 실행하고 있어요.</p>')
if(installEvent){let e=installEvent;installEvent=null;modal.close();await e.prompt();return}
pop('홈 화면에 설치','<p>브라우저 메뉴에서 <b>홈 화면에 추가</b> 또는 <b>앱 설치</b>를 누르면 태블릿 앱처럼 열려요.</p>')}
function settings(){
let level=(k,name)=>'<label class="setRow"><span>'+name+'</span><input type="range" min="0" max="100" step="5" value="'+volumeOf(k)+'" aria-label="'+name+' 크기" oninput="setVolume(\''+k+'\',this.value);this.nextElementSibling.value=this.value" onchange="'+(k==='fx'?"sfx('sparkle')":'')+'"><output>'+volumeOf(k)+'</output></label>'
let toggle=(k,name,info)=>'<button class="setRow" role="switch" aria-checked="'+!!prefOn(k)+'" onclick="preference(\''+k+'\')"><span>'+name+'<small>'+info+'</small></span><i class="switch"></i></button>'
pop('설정','<button class="chip" onclick="performancePanel()">기기 성능 확인</button><div class="setList">'+level('music','배경음악')+level('fx','효과음')+level('air','날씨 소리')+toggle('follow94','시선 이동','화면을 누르면 그쪽을 바라봐요')+toggle('blink','눈 깜빡임','캐릭터가 가끔 눈을 깜빡여요')+toggle('breeze','산들바람','머리끝과 치맛단이 바람에 살랑거려요')+toggle('classicDress','이전 의상 원화','피팅룸 의상과 소품을 이전 디자인으로 봐요')+toggle('classicHair','이전 헤어 원화','기존 30종의 그림을 8.1 스타일로 봐요')+toggle('quiet','움직임 줄이기','화면 효과를 멈춰요')+'<div class="line quality">'+['절전','표준','고화질'].map((name,i)=>'<button class="'+((prefs.light?0:prefs.hd?2:1)===i?'selected':'')+'" onclick="qualityMode('+i+')">'+name+'</button>').join('')+'</div>'+(canFull()?'<button class="setRow" id="fullRow" role="switch" aria-checked="'+isFull()+'" onclick="full()"><span>전체화면<small>주소창을 숨기고 크게 봐요</small></span><i class="switch"></i></button>':'')+'</div><div class="line"><button onclick="backup();settings();note(\'백업 파일을 저장했어요\')">코디 백업</button><button onclick="installApp()">홈 화면에 설치</button><button onclick="updates()">업데이트 안내</button><button onclick="resetMenu()">초기화</button></div><p class="fine">버전 '+VERSION+' · '+offlineLabel+' · 마지막 백업 '+backupWord()+'</p>')}
function resetMenu(){pop('초기화','<div class="setList"><button class="setRow" onclick="askReset()"><span>지금 코디만 처음으로<small>현재 테마의 옷과 배경만 돌아가요. 앨범은 그대로예요</small></span></button><button class="setRow danger" onclick="askWipe()"><span>전체 초기화<small>앨범, 사진첩, 기록, 즐겨찾기, 설정까지 모두 지워요</small></span></button></div><div class="line"><button onclick="settings()">설정으로 돌아가기</button></div>')}
function askWipe(){pop('정말 모두 지울까요?','<p>저장한 코디 '+book.length+'개와 사진첩, 꾸미기 기록, 즐겨찾기, 내 색상, 설정이 모두 사라지고 처음 상태로 돌아가요.<br><strong>지운 뒤에는 되돌릴 수 없어요.</strong></p><div class="line"><button onclick="resetMenu()">취소</button><button onclick="sendBackup()">먼저 백업하기</button><button class="dangerBtn" onclick="wipeAll()">모두 지우기</button></div>')}
async function wipeAll(){
wiping=true
try{for(let k of [slot,slot+'Last',slot+'Prev',slot+'Broken',journalKey,customKey,...(previewMode?['ribbonDevPrefs','ribbonDevHearts','recentDev','newTest','ribbonRescueDev']:['ribbonPrefs','ribbonHearts','recentCloset','newLive','ribbonRescue'])])localStorage.removeItem(k)}catch{wiping=false;return note('이 기기에서는 지울 수 없어요')}
await erasePhotoBook();location.reload()}
function askReset(){pop('처음부터 꾸밀까요?','<p>현재 테마의 옷과 배경만 처음 모습으로 돌아가요.<br>저장한 앨범은 그대로 남아요.</p><button class="accent" onclick="resetLook()">초기화하기</button>')}
function redo(){if(!undoForward.length)return note('다시 실행할 작업이 없어요');historyList.push(clone(s));swap(undoForward.pop())}
function fitLens(mode='auto'){softCut=true;lens=mode;zoomK=1;panX=panY=0;redraw()}
function clean(){let is=$('stage').classList.toggle('clean');$('hideUi').classList.toggle('shut',is);$('hideUi').setAttribute('aria-label',is?'메뉴 보기':'메뉴 숨기기');fitLens('all')}
function viewOptions(){pop('화면 보기',toolGrid([...[['body','전신','all'],['face','얼굴 확대','face'],['shoe','신발 확대','feet'],['auto','자동','auto']].map(([i,n,k])=>[i,n,"modal.close();fitLens('"+k+"')",lens===k]),['plus','크게','zoomStep(1)'],['minus','작게','zoomStep(-1)'],...(canFull()?[[isFull()?'window':'full',isFull()?'전체화면 끝내기':'전체화면','full()',isFull()]]:[])]))}
function sceneView(){
let w=scene.width,h=scene.height,k=scene.width/scene.clientWidth
let mode=lens==='auto'?sceneZone(cat):lens
// 세로형 옷장의 하단 도구 영역을 제외하고 발끝을 맞춘다.
let portrait=matchMedia('(max-aspect-ratio:11/10)').matches&&!$('stage').classList.contains('clean')
let free=portrait?h-Math.min(h*.21,Math.max(68,innerWidth*.02+58)*k):h
let z=mode==='face'?Math.min(w/350,h/390):mode==='feet'?Math.min(w/326,free/315):Math.min(w/437,free/747)
let origin=mode==='face'?h*.16:mode==='feet'?free*.61-510*z:free*.134
return {x:w*.5+panX*k,y:(origin-h/2)*zoomK+h/2+panY*k,z:z*zoomK,k}
}
let drawTicket=0
// 한 화면 갱신 사이에 연달아 선택하면 마지막 코디만 그립니다.
let choiceFrame=0
function queueChoice(){
if(!choiceFrame)choiceFrame=requestAnimationFrame(()=>{choiceFrame=0;redraw()})}
function redraw(){
hairWindLabel()
if(choiceFrame){cancelAnimationFrame(choiceFrame);choiceFrame=0}
let ticket=++drawTicket,now=withArt(needs(s),()=>{if(ticket===drawTicket){$('stage').classList.remove('busy');paintScene()}})
if(!now)$('stage').classList.add('busy')}
let softCut=false,lastScene=null,lastMove=null
const calm=()=>!!(prefs.quiet||prefs.light)
// 바뀌기 전 장면을 겹쳐 두고 서서히 걷어 냅니다
// softCut: true는 장면이 바뀔 때, 'look'은 옷·얼굴·색이 바뀔 때 (자리는 그대로 두고 모습만 스며들듯 바꿉니다)
function dissolve(){
let look=softCut==='look';softCut=false;if(calm()||!scene.width||!$('lobby').hidden)return
let k=look?1:.5,w=Math.round(scene.width*k),h=Math.round(scene.height*k)
// 빠르게 눌러도 메모리가 늘지 않도록 겹침용 그림판 하나를 계속 다시 씁니다
if(!lastScene){lastScene=document.createElement('canvas');lastScene.className='lastScene';scene.after(lastScene)}
lastMove?.cancel();lastScene.hidden=false
if(lastScene.width!==w||lastScene.height!==h){lastScene.width=w;lastScene.height=h}
lastScene.getContext('2d').drawImage(scene,0,0,w,h)
lastMove=lastScene.animate([{opacity:1,transform:'none'},{opacity:0,transform:look?'none':'scale(1.03)'}],{duration:look?(faceKeys.includes(cat)?165:345):300,easing:look?'ease-in-out':'ease-out',fill:'forwards'})
lastMove.onfinish=()=>{lastScene.hidden=true}}
function paintScene(){
$('stage').dataset.room=Math.floor(s.room/10)
if(softCut)dissolve()
let b=$('stage').getBoundingClientRect();if(!b.width||!b.height)return
let ratio=prefs.light?1:prefs.hd?Math.min(2.5,Math.sqrt(4000000/(b.width*b.height))):Math.min(2.5,Math.sqrt(4000000/(b.width*b.height)),Math.max(1.5,devicePixelRatio||1,zoomK>1.7?2.5:zoomK>1.15?2:1.5)),w=Math.round(b.width*ratio),h=Math.round(b.height*ratio)
if(scene.width!==w||scene.height!==h){scene.width=w;scene.height=h}
ctx=scene.getContext('2d');ctx.lineCap=ctx.lineJoin='round';ctx.imageSmoothingQuality=prefs.light?'low':'high';depthPaint(s,w,h);roomBeams(ctx,s,w,h,0);farProps(s,w,h,false);environment()
let {x,y,z}=sceneView();at(x,y,0,()=>doll(s),z,z);farProps(s,w,h,true);wakeWind();playAir()
}
function pointerState(){let [a,b=a]=[...hold.values()];return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,dist:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}}
let drawPending=false
scene.onpointerdown=e=>{if(hold.size>=2)return;if(e.isTrusted)scene.setPointerCapture(e.pointerId);hold.set(e.pointerId,{x:e.offsetX,y:e.offsetY});gesture={...pointerState(),panX,panY,z:zoomK,tap:hold.size===1}}
scene.onpointermove=e=>{
if(!hold.has(e.pointerId)||!gesture)return;hold.set(e.pointerId,{x:e.offsetX,y:e.offsetY});let p=pointerState(),g=gesture
if(g.tap&&Math.hypot(p.x-g.x,p.y-g.y)<8)return;g.tap=false
let w=scene.clientWidth,h=scene.clientHeight;zoomK=Math.min(3.8,Math.max(1,g.z*p.dist/g.dist));let m=zoomK/g.z
let limit=(x,v)=>Math.max(-v,Math.min(v,x))
panX=limit(p.x-w/2-(g.x-w/2-g.panX)*m,w*(zoomK-1)/2)
panY=limit(p.y-h/2-(g.y-h/2-g.panY)*m,h*(zoomK-1)/2)
if(!drawPending){drawPending=true;requestAnimationFrame(()=>{drawPending=false;redraw()})}}
function pointerEnd(e){
if(!hold.delete(e.pointerId))return
if(hold.size){gesture={...pointerState(),panX,panY,z:zoomK,tap:false};return}
if(gesture?.tap&&e.type==='pointerup'&&!$('stage').classList.contains('clean')){
let v=sceneView(),x=Math.abs((e.offsetX*v.k-v.x)/v.z),y=(e.offsetY*v.k-v.y)/v.z
if(x<145&&y>0&&y<425&&!calm()&&prefs94()&&performance.now()>gazeUntil94){
 reactLook(e.offsetX*v.k>=v.x?1:0)
 lookDirection*=Math.min(1,x/68)
}
if(x<112&&y>-19&&y<244)go(y<108&&s.bonnet>=0?'bonnet':y<135||x>75?'heads':'expr')
else if(x<74&&y>520&&y<614)go(s.boots>=0?'boots':'shoes')
else if(x>111&&x<196&&y>350&&y<476&&s.bag>=0&&e.offsetX*v.k<v.x)go('bag');else if(x<(s.suit==='gown'?145:107)&&y>245&&y<(s.suit==='gown'?540:480))go(s.suit||(y>343?s.bottom:'tops'))}
gesture=null;wakeWind()}
scene.onpointerup=scene.onpointercancel=scene.onlostpointercapture=pointerEnd
function clearTouches(){hold.clear();gesture=null}
window.addEventListener('blur',clearTouches)
window.addEventListener('orientationchange',clearTouches)
document.addEventListener('visibilitychange',()=>{if(document.hidden){
clearTouches();layers.clear();layers.bytes=0;dyed.clear();dyed.bytes=0
for(let cv of Object.values(windPages))cv.width=cv.height=1
windSet=null
}else if(window.ready)redraw()})
function zoomAt(x,y,scale){
let w=scene.clientWidth,h=scene.clientHeight,old=zoomK;zoomK=Math.min(3.8,Math.max(1,zoomK*scale));let m=zoomK/old,limit=(v,b)=>Math.max(-b,Math.min(b,v))
panX=limit(x-w/2-(x-w/2-panX)*m,w*(zoomK-1)/2);panY=limit(y-h/2-(y-h/2-panY)*m,h*(zoomK-1)/2);redraw()}
scene.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.offsetX,e.offsetY,Math.exp(-Math.max(-80,Math.min(80,e.deltaY))*.003))},{passive:false})
function zoomStep(d){zoomAt(scene.clientWidth/2,scene.clientHeight/2,d>0?1.35:1/1.35)}
document.addEventListener('keydown',e=>{
if(modal.open||!$('lobby').hidden||e.target.matches?.('input,select')||!(e.ctrlKey||e.metaKey))return
let k=e.key.toLowerCase();if(k==='z'&&!e.shiftKey){e.preventDefault();undo()}else if(k==='y'||k==='z'){e.preventDefault();redo()}})
function shuffle(one=false,seed=null){
let o=clone(s),rand=n=>seed===null?Math.floor(Math.random()*n):((seed=(seed*1664525+1013904223)>>>0)%n)
for(let k of one?[cat]:[s.suit||'tops',...(!s.suit?[s.bottom]:[]),'heads','hats','shoes','iris','expr','blush','room']){
if(lockSet.has(k))continue
let before=clone(o)
if(k==='hats'&&['bonnet','band','crown'].some(t=>o[t]>=0&&lockSet.has(t)))continue;if(k==='expr'&&lockSet.has('lip')&&o.lip<0)o.lip=o.expr;let i=k==='room'?theme*10+rand(10):rand(countFor(k))
if(k==='shoes'&&o.boots>=0&&lockSet.has('boots'))continue;if(!one&&dresses.includes(k)){o[k]=i;continue}
let keepLip=o.lip;setItem(o,k,i);if(k==='expr'&&lockSet.has('lip'))o.lip=keepLip
if([...lockSet].some(t=>before[t]!==o[t]||equipped(before,t)!==equipped(o,t))){
o=before;if(one)note('잠근 아이템과 함께 쓸 수 없어요')}}
snapshot();swap(o);modal.close()}
const toolArt={
sky:'M8 15H17A3.800 3.800 0 0 0 17.300 7.500A5.600 5.600 0 0 0 6.700 8.200A3.500 3.500 0 0 0 8 15M8 18.500L7 21M12.500 18.500L11.500 21M17 18.500L16 21',
play:'M12 3L14.6 9L21 9.6L16.2 13.9L17.6 20.3L12 17L6.4 20.3L7.8 13.9L3 9.6L9.4 9Z',search:'M10.5 4A6.5 6.5 0 1 0 10.5 17A6.5 6.5 0 1 0 10.5 4M15.5 15.5L20.5 20.5',
quest:'M6 21V4M6 5Q10 2.5 13 5T20 5V13Q17 15.5 13 13T6 13',heart:'M12 20C5 15 3 11.5 3 8.5A4.6 4.6 0 0 1 12 7A4.6 4.6 0 0 1 21 8.5C21 11.5 19 15 12 20Z',
recent:'M12 3.5A8.5 8.5 0 1 0 12 20.5A8.5 8.5 0 1 0 12 3.5M12 7.5V12L15.5 14',dice:'M7 3.5H17Q20.5 3.5 20.5 7V17Q20.5 20.5 17 20.5H7Q3.5 20.5 3.5 17V7Q3.5 3.5 7 3.5M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01',
one:'M4 8H8Q11 8 13 12T18 16H20M17.5 13L20.5 16L17.5 19M4 16H8Q9.5 16 10.6 14.8M14.5 8.6Q15.8 8 18 8H20M17.5 5L20.5 8L17.5 11',lock:'M6.5 11H17.5Q19 11 19 12.5V19Q19 20.5 17.5 20.5H6.5Q5 20.5 5 19V12.5Q5 11 6.5 11M8 11V8A4 4 0 0 1 16 8V11M12 14.5V17',
redo:'M16 5L20 9L16 13M20 9H10Q4 9 4 14.5T10 20H13',view:'M10.5 4A6.5 6.5 0 1 0 10.5 17A6.5 6.5 0 1 0 10.5 4M15.5 15.5L20.5 20.5M10.5 7.5V13.5M7.5 10.5H13.5',gear:'M4 7H13M19 7H20M4 17H5M11 17H20M16 4.2A2.8 2.8 0 1 0 16 9.8A2.8 2.8 0 1 0 16 4.2M8 14.2A2.8 2.8 0 1 0 8 19.8A2.8 2.8 0 1 0 8 14.2',
body:'M12 3A2.8 2.8 0 1 0 12 8.6A2.8 2.8 0 1 0 12 3M12 8.6L7.5 17H16.5ZM10 17V21M14 17V21',face:'M12 3.5A8.5 8.5 0 1 0 12 20.5A8.5 8.5 0 1 0 12 3.5M9 10v1M15 10v1M8.8 14.2Q12 17.5 15.2 14.2',shoe:'M4 8Q8 12 12 8L16 13Q20.5 13.5 20.5 17H4Z',auto:'M4 12A8 8 0 0 1 18 6.7L20 9M20 4.5V9H15.5M20 12A8 8 0 0 1 6 17.3L4 15M4 19.5V15H8.5',plus:'M12 5V19M5 12H19',minus:'M5 12H19',full:'M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15',window:'M9 4V9H4M20 9H15V4M15 20V15H20M4 15H9V20'}
function glyph(k){return '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+toolArt[k]+'"/></svg>'}
function toolGrid(list){return '<div class="toolGrid">'+list.map(([icon,name,act,on])=>'<button class="'+(on?'on':'')+'" onclick="'+act+'">'+glyph(icon)+'<span>'+name+'</span></button>').join('')+'</div>'}
function toolsMenu(){
let name=labels[cat],locked=lockSet.has(cat)
pop('코디 도구',toolGrid([['studio','원단실','studio94()'],['play','놀이방','activity()'],['search','옷장 검색','finder()'],['quest','미션 확인','quest()'],['heart','전체 즐겨찾기','favouriteShelf()'],['recent','최근 사용','favouriteShelf(true)'],['dice','랜덤 코디','shuffle()'],['one',name+'만 랜덤','shuffle(true)'],['lock',name+(locked?' 잠금 해제':' 랜덤 잠금'),'toggleLock()',locked],['redo','다시 실행','modal.close();redo()'],['sky','날씨와 배경','roomOptions()'],['view','화면 보기','viewOptions()'],['gear','설정','settings()']])+(lockSet.size?'<p class="fine">랜덤에서 그대로 두는 것 · '+[...lockSet].map(k=>labels[k]).join(', ')+'</p>':''))}
function toggleLock(){if(lockSet.has(cat))lockSet.delete(cat);else lockSet.add(cat);toolsMenu()}

function snapshot(){undoForward=[];shiftHistory();historyList.push(clone(s));if(historyList.length>70)historyList.shift()}
function swap(o){softCut||='look';s=o;theme=s.theme;looks[theme]=s;store();refresh()}
// 창만 열었다 닫아 달라진 것이 없는 기록은 건너뜁니다
function undo(){let now=JSON.stringify(s);while(historyList.length&&JSON.stringify(historyList.at(-1))===now)historyList.pop();if(!historyList.length)return note('처음 모습이에요');undoForward.push(clone(s));swap(historyList.pop())}
function setItem(o,k,i){if(k==='shoes')o.boots=-1;if(k==='shadow'&&o.shadowAlpha===0)o.shadowAlpha=70;if(k==='blush'&&o.blushPower===0)o.blushPower=70;
o[k]=i;if(i>=0&&['crown','band','bonnet','hats'].includes(k))for(let x of ['crown','band','bonnet','hats'])if(x!==k)o[x]=-1;if(k==='bag'&&i>=0)o.plush=-1;if(k==='plush'&&i>=0)o.bag=-1;if(k==='shades'&&i>=0)o.glass=-1;if(k==='glass'&&i>=0)o.shades=-1;if(k==='crown'&&i>=0)o.hats=-1;if(k==='hats'&&i>=0)o.crown=-1;if(k==='mic')o.noMic=i<0;
if(dresses.includes(k)){o.suit=k;o.coats=-1}
if(['tops','skirts','pants'].includes(k)){o.suit=null;if(k!=='tops')o.bottom=k}
if(k==='expr'&&!o.lockLip)o.lip=-1;if(k==='lip')o.lockLip=true
}
function choose(i){reactLook(i);snapshot();softCut=cat==='room'||'look';if(['hats','glass','coats',...jewelKeys,...legwear].includes(cat)&&s[cat]===i)i=-1;setItem(s,cat,i);rememberItem(cat,i);store();queueChoice();highlight();colors();sfx('cloth');if(i>=0&&[...wear,'heads',...hairExtras].includes(cat))celebrate(cat)}
// 목록 그림은 한꺼번에 그리면 화면이 멈춥니다. 보이는 칸은 바로 이어서, 안 보이는 칸은 틈날 때 조금씩 그립니다
let paintList=[],paintId=0
const paintSoon=()=>{paintId||=requestAnimationFrame(()=>paintSome())}
function paintLater(cv,art,fn){
// 아직 받지 못한 그림이 있을 때만 반짝이는 대기 표시를 합니다
cv.classList.add('soon');cv.classList.toggle('wait',art.some(im=>im&&!im.ok));paintList.push({cv,art,fn});paintSoon()}
function previewLater(cv,k,i){
let o={...s};setItem(o,k,i);if(k==='socks')o.boots=-1;cv.width=216;cv.height=faceKeys.includes(k)&&k!=='glass'||k==='room'?216:164
paintLater(cv,k==='room'?[img.roomThumb[i]]:needs(o,false),()=>preview(cv,k,i))}
function paintNow(p){p.cv.classList.remove('soon','wait');p.fn()}
function paintSome(){
cancelAnimationFrame(paintId);paintId=0
paintList=paintList.filter(p=>p.cv.isConnected);if(!paintList.length)return
// 0: 보이는 칸, 1: 보이는 작은 탭 그림, 2: 화면 밖
let box=$('grid').getBoundingClientRect(),near=p=>{let b=p.cv.getBoundingClientRect(),shelf=!modal.open&&$('grid').contains(p.cv);return b.width&&b.bottom>(shelf?box.top:0)&&b.top<(shelf?box.bottom:innerHeight)&&b.right>0&&b.left<innerWidth?p.cv.closest('#sub')?1:0:2}
let order=paintList.map(p=>[near(p),p]).sort((a,b)=>a[0]-b[0]),busy=order.filter(v=>v[1].busy).length,start=performance.now(),did=false
for(let [far,p] of order){
if(p.art.every(im=>!im||im.warm||im.lost&&!im.job)){if(did&&performance.now()-start>(far===2?6:12))break;did=true;paintList.splice(paintList.indexOf(p),1);paintNow(p)}
else if(!p.busy&&busy<8){busy++;p.busy=true;Promise.all(p.art.filter(Boolean).map(warmArt)).then(()=>{p.busy=false;paintSoon()})}}
if(paintList.some(p=>!p.busy&&p.art.every(im=>!im||im.warm||im.lost&&!im.job)))paintSoon()}
// 남은 칸을 기다리지 않고 모두 그립니다(검사용)
function paintAll(){for(let p of paintList.splice(0))if(p.cv.isConnected)paintNow(p)}
function preview(cv,k,i){
let o={...s};setItem(o,k,i);if(k==='socks')o.boots=-1;cv.width=216;cv.height=faceKeys.includes(k)&&k!=='glass'||k==='room'?216:164
if(!withArt(k==='room'?[img.roomThumb[i]]:needs(o,false),()=>{cv.classList.remove('wait');paintThumb(cv,k,i,o)}))cv.classList.add('wait')}
function paintThumb(cv,k,i,o){
ctx=cv.getContext('2d');ctx.lineCap=ctx.lineJoin='round';ctx.imageSmoothingQuality='high';if(cv.height===216&&k!=='room')ctx.translate(0,26)
if(prefs.showWorn&&cv.closest('#grid')&&tabGroups()[0][2].includes(k)){
 cv.classList.add('worn84')
 return at(108,0,0,()=>doll(o),.263,.263)
}
if(jewels[k])return accessoryThumb(o,k,cv);if(k==='room')return background(i,216,216,true)
if(k==='shoes'||legwear.includes(k)){if(k==='boots')return at(108,-511,0,()=>{for(let d of [-1,1])leg({...o,suit:'day'},d,complexion(o))},1.09,1.09);if(k==='socks')o.boots=-1;
o.suit='day';if(k==='tights')o.socks=-1
let z=k==='shoes'?1.28:k==='socks'?.96:.74
return at(108,k==='shoes'?-645:k==='socks'?-425:-294,0,()=>{for(let d of [-1,1])leg(o,d,complexion(o))},z,z)}
if(k==='glass')return at(108,83,0,()=>glasses(i,0,colorOf(o,'glass')),1.4,1.4)
if(faceKeys.includes(k)){
o.shades=-1;o.bonnet=-1;o.crown=-1;o.band=-1;if(k!=='glass')o.glass=-1
if(k!=='expr'&&k!=='lip'){o.expr=0;o.closedEyes=0};if(k==='skin'||k==='shape')o.heads=s.heads
o.suit=null;o.hats=-1
if(k==='lashes'){
// 앞머리나 안경에 가리지 않게 실제 렌더러로 눈 한쪽만 표시합니다.
ctx.fillStyle=complexion(o);ctx.fillRect(0,-26,216,216)
return at(-29,103,0,()=>{ctx.lineJoin=ctx.lineCap='round';openEye({...o,spark:0},1)},3.7,3.7)}
if(['shadow','eyeform'].includes(k))return at(24,82,0,()=>face(o),2.45,2.45);let scale=k==='nose'?4.1:k==='lip'?3.55:k==='iris'?2:k==='shape'?.94:1.04
return at(k==='iris'?38:108,k==='lip'?18:k==='nose'?48:80,0,()=>face(o),scale,scale)
}
let a=fabricImage(k,i),w=Math.min(195,150*a.width/a.height);if(k==='heads')return at(108,87,0,()=>portrait({...o,hats:-1,glass:-1,suit:null}),.53,.53);sprite(o,k,108,82-w*a.height/a.width/2,w)
}
function symbol(k){return art(['wardrobe','shoes','heads','face','iris','make','room','album','photo','back','reset',,,'jewel'].indexOf(k))}
function tabGroups(){
return [['wardrobe','의상',[dresses[theme],'tops','skirts','pants','coats',...dresses.filter((k,i)=>i!==theme)]],['shoes','신발',['shoes','boots','socks','tights']],['heads','헤어',['heads','hats',...hairExtras]],['face','얼굴',['expr','shape','skin','nose']],['iris','눈매',['iris','eyeform','lashes','brow','glass']],['make','화장',['make','lip','blush','shadow']],['jewel','장식',jewelKeys.filter(k=>!hairExtras.includes(k))]]}
// 작은 탭 그림은 캐릭터 모습이 그대로인 동안 다시 그리지 않고 씁니다
let tabIcons={}
function tabs(){
let groups=tabGroups()
let look=JSON.stringify(s);if(tabIcons.look!==look)tabIcons={look}
let row=groups.find(g=>g[2].includes(cat))||(dresses.includes(cat)?groups[0]:null)
let tab=(k,title,link,selected,mark=symbol(k))=>'<button type="button" aria-pressed="'+selected+'" class="'+(selected?'active':'')+'" onclick="go(\''+link+'\')">'+mark+'<span>'+title+(isNew(k)?'<sup> N</sup>':'')+'</span></button>'
$('tabs').innerHTML=groups.map((g,i)=>tab(g[0],g[1],g[2][0],row===g,coutureTab(i))).join('')
let sub=$('sub')
sub.innerHTML=''
if(row&&row[2].length>1){
let ks=row[2]
sub.innerHTML=ks.map(k=>tab(k,labels[k],k,cat===k,'<i></i>')).join('')
for(let [i,b] of Array.from(sub.children).entries()){
let k=ks[i];{
let old=tabIcons.look===look&&tabIcons[k],cv=old||document.createElement('canvas');tabIcons[k]=cv;if(!old||cv.classList.contains('soon'))previewLater(cv,k,{lashes:15,shadow:9,expr:1,shape:3,skin:5,nose:4,brow:4,make:4,lip:9,blush:10,iris:9}[k]||0);b.firstElementChild.replaceWith(cv)
}}
let active=sub.querySelector('.active');if(active){let x=active.offsetLeft,w=active.offsetWidth;if(x<sub.scrollLeft||x+w>sub.scrollLeft+sub.clientWidth)sub.scrollLeft=x-(sub.clientWidth-w)/2}
}else sub.innerHTML='<span>✦　'+labels[cat]+'　·　'+(cat==='room'?'30':countFor(cat))+'종　✦</span>'
for(let k of ['room','album','reset']){let el=$(k+'Shortcut');el.innerHTML=symbol(k)+({room:'배경',album:'앨범',reset:'초기화'})[k];el.classList.toggle('active',cat===k)}
}


function go(k){let from=cat;clearNew(k);softCut=sceneZone(k)!==sceneZone(from)||zoomK>1;zoomK=1;panX=panY=0;lens='auto';if(k==='room')favoritesOnly=false;modal.close();cat=k;refresh();if(from!==k)slideShelf(from,k)}
function sceneZone(k){return faceKeys.includes(k)||[...hairExtras,'heads','hats','earring','mic','shades','crown'].includes(k)?'face':['shoes','boots','socks','tights'].includes(k)?'feet':'all'}
// 다음 분류는 오른쪽에서, 이전 분류는 왼쪽에서 들어옵니다
function slideShelf(from,to){
if(calm())return
let all=tabGroups().flatMap(g=>g[2]),d=all.indexOf(to)<all.indexOf(from)?-1:1
$('grid').animate([{opacity:.2,transform:'translateX('+d*34+'px)'},{opacity:1,transform:'none'}],{duration:200,easing:'ease-out'})}
function art(n){return '<img class="art" alt="" draggable="false" src="'+pictures[n]+'">'}
const heart='<svg class="heart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21C10 19 2 14 2 8A5.5 5.5 0 0 1 12 5A5.5 5.5 0 0 1 22 8C22 14 14 19 12 21Z"/></svg>'
let favoritesOnly=false,liked=new Set()
try{liked=new Set(JSON.parse(localStorage[previewMode?'ribbonDevHearts':'ribbonHearts']||'[]'))}catch{}
function like(i,btn){
let key=cat+i
if(liked.has(key))liked.delete(key);else liked.add(key)
try{localStorage[previewMode?'ribbonDevHearts':'ribbonHearts']=JSON.stringify([...liked])}catch{note('이번에만 표시됩니다')}
btn.classList.toggle('active',liked.has(key));btn.setAttribute('aria-pressed',liked.has(key))
if(favoritesOnly){let p=$('grid').scrollTop;refresh();$('grid').scrollTop=p}
}
function toggleLikes(){favoritesOnly=!favoritesOnly;refresh()}
const itemNames=Object.fromEntries(Object.entries({"day":"딸기 피크닉|분홍 솜사탕|토끼 선장|잼 가게 앞치마|데님 토끼|소풍 바구니|체리 축제|가을 탐정|토끼 정원|보랏빛 꽃밭|숲속 체크|데이지 소다|로즈 티타임|레몬꽃 체크|해바라기 꿀|딸기 주머니|민트 화원|라벤더 코르셋|파랑새 정원|언덕 위의 집","skirts":"딸기 체크|네이비 스쿨|장미 케이크|꽃잎 데님|민트 데이지|라일락 보석|장미 화원|클래식 타탄|버터 리본|하늘 별사탕|복숭아 캉캉|산딸기 리본|은하수 자수|라벤더 체크|보랏빛 들꽃|로즈 코르셋|새벽 데이지|초콜릿 프릴|노을 별빛|분홍 튤립","coats":"로즈 볼레로|데님 재킷|벚꽃 조끼|겨울 여왕|다람쥐 탐정|꿀빛 케이프|초원 조끼|보라 망토|별빛 야구점퍼|장미 숄|겨울 별망토|카라멜 레이스|라일락 케이프|선원 조끼|복숭아 후드|왕실 망토|숲속 후드|크림 프릴|들꽃 데님|체크 망토","hats":"산딸기 꽃핀|초승달 왕관|분홍 별핀|체크 왕리본|꽃자수 레이스|수정 나비|얼음 왕관|해바라기|체리 두 알|루비 왕관|아기 토끼|진주 조개|복숭아꽃|솜방울|하트 보석|천사 깃털|금빛 음표|푸른 보석|장미 한 송이|눈 결정","idol":"첫 무대|바다의 노래|레드 퍼레이드|라벤더 왈츠|블랙 다이아|딸기 팬미팅|민트 나비|캠퍼스 스타|핑크 하트|하늘 궁전|레몬 소다|별자리 요정|오로라 팝|장미 콘서트|포도 사탕|한밤의 멜로디|얼음 리본|복숭아 앙코르|라임 체크|무지개 쇼","gown":"보랏빛 달|장미 궁전|푸른 성|황금 나비|비취 정원|진홍 여왕|별이 뜬 밤|눈의 궁전|벚꽃 무도회|딸기 왕국|백조의 호수|공작 정원|살구 꽃잎|등나무 요정|봄의 왈츠|무지개 구름|복숭아 궁전|은빛 달|숲의 여왕|진주 신부","shoes":"딸기 메리제인|보라 리본|별빛 하이탑|꽃잎 구두|하늘 운동화|밤색 부츠|데이지 구두|민트 운동화|자수정 리본|핑크 발레화|별밤 구두|곰돌이 부츠|숲속 리본|진주 구두|체리 운동화|라일락 하이탑|장미 구두|데님 슬립온|토끼 슬리퍼|하트 구두","tops":"딸기 니트|빨간 나비넥타이|체크 퍼프|크림 니트|마린 리본|장미 블라우스|캠퍼스 셔츠|야구 점퍼|분홍 프릴|포도 리본|파란 체크|복숭아 니트|라일락 셔츠|체리 퍼프|푸른 왕리본|하늘 코르셋|무지개 곰|로즈 카라|체크 가디건|세일러 카라","pants":"리본 와이드|체크 와이드|장미 반바지|별 토끼|카고 팬츠|달빛 조거|데이지 진|체리 반바지|보라 조거|정원 레이스|핑크 카고|소풍 체크|초콜릿 체크|딸기 데님|꿀빛 레이스|숲속 카고|사탕 줄무늬|밤하늘 데님|라벤더 반바지|핑크 나팔바지","glass":"금빛 동그라미|로즈 타원|꽃잎 안경|카라멜 사각|하트 렌즈|팔각 골드|버건디 캣아이|은빛 타원|꿀빛 사각|보라 나비|루비 장식|하늘 리본|장미 덩굴|흑진주|민트 라운드|산호빛 원형|네이비 사각|호박석|자두 타원|진주 날개|황금별|딸기 안경|고양이 귀|뭉게구름|은빛 체인|데이지 안경|토끼 귀 안경|라벤더 육각|민트 사각|빨간 리본","bag":"딸기 점심|진주 조개|닻과 리본|꽃바구니|보랏빛 달|황금 마차|눈꽃|장미 한 송이|곰돌이|토끼|고양이|개구리|검은 별|디스코볼|핑크 하트|헤드폰|데이지|체리 두 알|꿀벌|빈티지 여행|수박 한 조각|오리 책가방|딸기 마카롱|곰인형 토트|아기 고래|진주 레이스|음악 노트|아이스크림|아기 공룡|라벤더 공주","bonnet":"딸기 챙모자|꽃 밀짚모자|선장 모자|보라 베레모|루비 보닛|눈꽃 털모자|장미 챙모자|별빛 마법사|고양이 비니|토끼 귀|곰돌이 비니|버섯 요정|은빛 캡|실크햇|핑크 뉴스보이|하늘 야구모자|체크 벙거지|병아리 우비|꼬마 셰프|딸기 털모자|분홍 토끼 비니|행진 악대|데이지 뜨개|산타 모자|꼬마 탐정|간호사 모자|호박 비니|별 배지 경찰|판다 비니|무지개 고깔"}).map(([k,v])=>[k,v.split('|')]))
const bootNames96=['딸기 레이스','보라 리본','가을 가죽','눈꽃 털부츠','빗방울 장화','토끼 발바닥','해군 리본','장미 정원','보랏빛 달','봄나비','발레 리본','얼음 결정','핑크 별빛','검정 체인','진주 음표','오로라','곰돌이 발바닥','겨울 체크','도토리 숲','하트 털부츠']
function itemTitle(k,i){if(k==='boots'&&bootNames96[i])return bootNames96[i];if(k==='shoes'&&i>=20)return ['딸기 리본 슈즈','초승달 구두','오로라 스니커즈'][i-20];if(i===21&&dresses.includes(k))return seasonNames[dresses.indexOf(k)];if(i===20&&dresses.includes(k))return studioNames[dresses.indexOf(k)];return itemNames[k]?.[i]||(k==='eyeform'?eyeNames[i]:k==='expr'?moodNames[i]:k==='heads'?hairNames[i]:labels[k]+' '+(i+1))}
function highlight(){
let picked=cat==='lip'&&s.lip<0?s.expr:s[cat];if(cat==='shoes'&&s.boots>=0)picked=-1;if(cat==='shadow')picked=s.shadow??s.make;if((cat==='tops'&&s.suit)||(dresses.includes(cat)&&s.suit!==cat)||(['skirts','pants'].includes(cat)&&(s.suit||s.bottom!==cat)))picked=-1
for(let b of $('grid').querySelectorAll('.item')){let chosen=+b.dataset.i===picked;b.classList.toggle('pick',chosen);b.setAttribute('aria-pressed',chosen)}
}
function flipWorn84(){
 let top=$('grid').scrollTop
 prefs.showWorn=!prefs.showWorn;savePrefs();refresh();$('grid').scrollTop=top
}
function refresh(){document.body.dataset.studio=theme;
let view=$('view84');view.hidden=!tabGroups()[0][2].includes(cat)
view.innerHTML=symbol(prefs.showWorn?'wardrobe':'face')+(prefs.showWorn?'옷만':'착용샷')
view.setAttribute('aria-label',prefs.showWorn?'옷만 보기':'착용 모습 보기')
view.setAttribute('aria-pressed',!!prefs.showWorn)
shiftHistory();shelfSize();$('edits')?.remove();dyeing=null;
document.body.style.setProperty('--ink',inks[theme]);document.body.style.setProperty('--light',['#ffe4e5','#f2dff8','#ffdeed'][theme])
$('title').innerHTML=themeMark(theme)+'<span><small>옷장 바꾸기</small><b>'+names[theme]+'</b></span>';$('title').setAttribute('aria-label',names[theme]+', 옷장 바꾸기')
$('home').innerHTML=art(11);$('photo').innerHTML=art(8);$('back').innerHTML=art(9)+'이전'
$('favorites').innerHTML=heart+'즐겨찾기';$('favorites').classList.toggle('active',favoritesOnly);$('favorites').setAttribute('aria-pressed',favoritesOnly)
$('barIcon').innerHTML=art(12);$('category').textContent=labels[cat]
tabs();redraw()
let grid=$('grid');grid.replaceChildren()
let order=Array.from({length:countFor(cat)},(_,i)=>i)
if(cat==='shoes')order.unshift(...order.splice(20));else if(cat==='heads')order.unshift(...order.splice(30));else if(dresses.includes(cat))order=[0,2,21,20,...order.filter(i=>i!==0&&i!==2&&i<20)]
for(let i of order){
let fav=liked.has(cat+i);if(favoritesOnly&&!fav)continue
let tile=document.createElement('div'),btn=document.createElement('button'),cv=document.createElement('canvas'),f=document.createElement('button')
tile.className='tile';if(cat==='heads'?i>=30:cat==='shoes'?i>=20:dresses.includes(cat)&&i>=20)tile.classList.add('premiere');btn.className='item';btn.dataset.i=i;btn.title=itemTitle(cat,i);btn.setAttribute('aria-label',btn.title);btn.append(cv);if(tile.classList.contains('premiere')||itemNames[cat]||['expr','eyeform','heads'].includes(cat)){let tag=document.createElement('span');tag.className='tagName';tag.textContent=btn.title;btn.append(tag)}btn.onclick=()=>choose(i)
f.innerHTML=heart;f.className='fav'+(fav?' active':'');f.setAttribute('aria-label',btn.title+' 즐겨찾기');f.setAttribute('aria-pressed',fav);f.onclick=()=>like(i,f)
tile.append(btn,f);grid.append(tile);previewLater(cv,cat,i)}
$('count').textContent=grid.children.length+'개'
if(!grid.children.length)grid.innerHTML='<div id="empty">아직 찜한 '+labels[cat]+' 아이템이 없어요.<br><button class="primary" style="border-radius:2em;padding:.4em 1.2em;margin-top:1em" onclick="toggleLikes()">전체 보기</button></div>'
highlight();grid.scrollTop=0
let pick=grid.querySelector('.pick');if(pick&&pick.parentNode.offsetTop+pick.offsetHeight>grid.clientHeight)grid.scrollTop=pick.parentNode.offsetTop-3
let rail=$('subRail');rail.classList.remove('paged');rail.classList.toggle('paged',$('sub').scrollWidth>$('sub').clientWidth+2)
let active=$('sub').querySelector('.active');if(active)$('sub').scrollLeft=active.offsetLeft-$('sub').offsetLeft-$('sub').clientWidth/2+active.clientWidth/2
shelfScroll();colors();paintSome()
}
// 아이템 목록을 옆으로 밀면 다음 분류로 넘어갑니다. 위아래 스크롤은 그대로입니다
let swipe=null,swiped=false
function besideCat(d){
let all=tabGroups().flatMap(g=>g[2]),i=all.indexOf(cat);return i<0?null:all[i+d]||null}
$('grid').addEventListener('pointerdown',e=>{swiped=false;swipe=e.isPrimary&&e.pointerType!=='mouse'?{id:e.pointerId,x:e.clientX,y:e.clientY,on:false}:null})
$('grid').addEventListener('pointermove',e=>{
if(!swipe||swipe.id!==e.pointerId)return
let dx=e.clientX-swipe.x,dy=e.clientY-swipe.y
if(!swipe.on){if(Math.abs(dy)>14&&Math.abs(dy)>Math.abs(dx)){swipe=null;return}if(Math.abs(dx)<14||Math.abs(dx)<Math.abs(dy)*1.5)return;swipe.on=swiped=true}
swipe.dx=dx;let room=besideCat(dx<0?1:-1)?.45:.12;$('grid').style.transform='translateX('+dx*room+'px)';$('grid').style.opacity=1-Math.min(.45,Math.abs(dx)/600)})
function swipeEnd(e){
if(!swipe||swipe.id!==e.pointerId)return
let {on,dx=0}=swipe;swipe=null;$('grid').style.transform=$('grid').style.opacity='';if(!on)return
let next=e.type==='pointerup'&&Math.abs(dx)>60?besideCat(dx<0?1:-1):null
if(next){sfx('tap');go(next)}else if(!calm())$('grid').animate([{transform:'translateX('+dx*.3+'px)'},{transform:'none'}],{duration:180,easing:'ease-out'})}
for(let k of ['pointerup','pointercancel'])$('grid').addEventListener(k,swipeEnd)
// 밀기가 끝날 때 손가락 아래 옷이 잘못 선택되지 않게 합니다
$('grid').addEventListener('click',e=>{if(swiped){swiped=false;e.stopPropagation();e.preventDefault()}},true)
// 컴퓨터에서는 작은 분류 줄을 마우스 휠로 넘길 수 있습니다
$('sub').addEventListener('wheel',e=>{if($('sub').scrollWidth>$('sub').clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();$('sub').scrollLeft+=e.deltaY}},{passive:false})
function unequip(){if(s[cat]>=0)choose(s[cat]);else if(cat==='mic'){snapshot();s.noMic=true;store();refresh()}}
let copiedColor=null,customKey=previewMode?'devColors':'closetColors',libraryColors={recent:[],star:[]}
const validHex=v=>typeof v==='string'&&/^#[a-f0-9]{6}$/i.test(v)
try{let d=JSON.parse(localStorage[customKey]);if(d)for(let k of ['recent','star'])libraryColors[k]=d[k].filter(validHex).slice(0,32)}catch{}
function toHex(h,s,v){
let a=h/60,b=v*s,c=b*(1-Math.abs(a%2-1)),p=[[b,c,0],[c,b,0],[0,b,c],[0,c,b],[c,0,b],[b,0,c]][Math.floor(a)%6]
return '#'+p.map(n=>Math.round((n+v-b)*255).toString(16).padStart(2,'0')).join('')}
function hueColor(o,k){let n=colorOf(o,k);return validHex(n)?n:dyes[n]||dyes[0]}
function rememberColor(v,key='recent'){
let list=libraryColors[key];libraryColors[key]=[v,...list.filter(c=>c!==v)].slice(0,key==='star'?32:12)
try{localStorage[customKey]=JSON.stringify(libraryColors)}catch{}}
function applyColor(v){if(v!==0&&!validHex(v))return;modal.close();if(v)rememberColor(v);if(dyeing&&$('edits')){liveDye(v);finishDye()}else tint(v)}
function swatchGroup(values){return '<div class="swatches">'+values.map(v=>'<button style="background:'+v+'" aria-label="'+v+'" onclick="pickHex(\''+v+'\')"></button>').join('')+'</div>'}
function changePalette(k){
let n=k===0?32:24
let list=k===3?libraryColors.recent:k===4?libraryColors.star:Array.from({length:n},(_,i)=>toHex(360*(i%(n/2))/(n/2),[.55,.24,.88][k],i<n/2?1:[.72,.9,.76][k]))
$('swatches').innerHTML=list.length?swatchGroup(list):'<p>저장한 색이 없어요.</p>'
$('palTabs').querySelectorAll('button').forEach((el,i)=>el.classList.toggle('selected',i===k))}
function pickHex(v,quiet){
$('chosen').value=v;let a=rgbOf(v).map(x=>x/255),[r,g,b]=a,m=Math.max(...a),d=m-Math.min(...a)
$('hue').value=d===0?0:((m===r?(g-b)/d:m===g?(b-r)/d+2:(r-g)/d+4)*60+360)%360
$('sat').value=m?100*d/m:0;$('val').value=m*100;$('hex').textContent=v.toUpperCase()
if(!quiet)liveDye(v)}
function slideHex(){let v=toHex(+$('hue').value,+$('sat').value/100,+$('val').value/100);$('chosen').value=v;$('hex').textContent=v.toUpperCase();liveDye(v)}
// 고르는 즉시 캐릭터에 입혀 보여 주고, 한 번의 되돌리기로 처음 색까지 돌아갑니다
let dyeing=null,dyeFrame=0,dyeRest=0,quickDraw=false
function liveDye(v){
if(!dyeing||!$('edits'))return
if(!dyeing.touched){snapshot();dyeing.touched=true}
s.tint[dyeing.key]=v;dyeing.now=v
// 막대를 끄는 동안은 가볍게 그리고, 멈추면 선명하게 다시 그립니다
if(!dyeFrame)dyeFrame=requestAnimationFrame(()=>{dyeFrame=0;quickDraw=true;redraw();quickDraw=false})
clearTimeout(dyeRest);dyeRest=setTimeout(()=>{redraw();store()},170)}
function palette(){
if(!equipped(s,cat))return note('먼저 아이템을 착용해 주세요')
modal.close();$('edits')?.remove();dyeing={key:cat+':'+s[cat],first:colorOf(s,cat),now:colorOf(s,cat),touched:false}
let box=document.createElement('section');box.id='edits';box.className='dyeBox'
box.innerHTML='<div class="line"><strong>'+labels[cat]+' 색상</strong><button onclick="dyeBack()">되돌리기</button><button class="selected" onclick="finishDye()">완료</button></div><div class="line" id="palTabs">'+['기본','파스텔','비비드','최근','즐겨찾기'].map((v,i)=>'<button onclick="changePalette('+i+')">'+v+'</button>').join('')+'</div><div id="swatches"></div><div class="line"><input type="color" id="chosen" aria-label="직접 색상 선택" oninput="pickHex(this.value)"><b id="hex"></b><button onclick="rememberColor($(\'chosen\').value,\'star\');changePalette(4)">추가</button><button onclick="copiedColor=$(\'chosen\').value;note(\'색을 복사했어요\')">복사</button><button onclick="copiedColor?pickHex(copiedColor):note(\'먼저 색을 복사해 주세요\')">붙여넣기</button><button onclick="liveDye(0);pickHex(hueColor(s,cat),true)">원래 색</button></div>'+['hue','sat','val'].map((k,i)=>'<label class="tone">'+['색상','채도','밝기'][i]+'<input type="range" id="'+k+'" max="'+(i?100:359)+'" oninput="slideHex()"></label>').join('')
$('panel').append(box);pickHex(hueColor(s,cat),true);changePalette(0)}
function dyeBack(){if(!dyeing)return;if(dyeing.touched)liveDye(dyeing.first);pickHex(validHex(dyeing.first)?dyeing.first:dyes[dyeing.first]||dyes[0],true)}
function finishDye(){let v=dyeing?.now;if(dyeing?.touched&&validHex(v))rememberColor(v);clearTimeout(dyeRest);closeFeatures()}
function colors(){
let a=$('colors'),link=(fn,title)=>'<button class="utility" onclick="'+fn+'()">'+glyph(toolArt[fn]?fn:fn==='roomOptions'?'sky':(fn==='roomDesign'||fn==='studio94')?'studio':'gear')+title+'</button>',dye='<button class="utility moretone" onclick="palette()"><i style="background:'+(equipped(s,cat)&&colorOf(s,cat)?hueColor(s,cat):'conic-gradient(#ff9db0,#ffe294,#a9dfba,#98cbf4,#c7abec,#ff9db0)')+'"></i>색상표</button>'
if(legwear.includes(cat)){a.innerHTML=link('palette','색상표')+(cat==='boots'?link('studio94','원단실'):'')+link('unequip','벗기');return}
if(jewels[cat]){a.innerHTML=dye+(cat==='glove'?link('originalColor','원래 색'):link('adjustJewel','위치 · 크기'))+(cat==='bonnet'?link('resetCap','머리에 맞추기'):'')+link('unequip','벗기');return}
if(cat==='glass'){a.innerHTML=dye+link('featureOptions','세부 조정')+link('unequip','벗기');return}
if(faceKeys.includes(cat)||cat==='hats'){a.innerHTML=link('featureOptions','세부 조정')+(cat==='hats'?link('unequip','벗기'):link('myCloset','옷장'))+(cat==='hats'?link('palette','색상'):'');return}
if(cat==='room'){a.innerHTML=link('roomDesign','방 꾸미기')+link('roomOptions','배경 효과');return}
let v=hueColor(s,cat);a.innerHTML='<button class="utility moretone" onclick="palette()"><i style="background:'+v+'"></i>색상표</button>'+link('originalColor','원래 색')+(cat==='heads'?link('hairLab','미용실'):link('studio','꾸미기')+link('studio94','원단실'))+(cat==='coats'?link('unequip','벗기'):'')}
function originalColor(){if(!equipped(s,cat))return note('아이템을 먼저 입어 주세요');tint(0);if(s.paint)delete s.paint[cat+':'+s[cat]];if(cat==='heads'&&s.hairPaint)delete s.hairPaint[s.heads];store();refresh()}

// 뒤로 가기: 열린 창이 있으면 그 창만 닫고, 없으면 종료할지 묻습니다
// 최신 안드로이드는 CloseWatcher(방문 기록을 건드리지 않아 바로 종료 가능), 그 밖에는 방문 기록 한 칸으로 붙잡습니다
let leaving=false,backWatch=null
const watcherBack='CloseWatcher' in window&&matchMedia('(any-pointer:coarse)').matches
function guardBack(){
if(leaving||modal.open)return
if(watcherBack){if(!backWatch)try{backWatch=new CloseWatcher();backWatch.onclose=()=>{backWatch=null;backPressed()}}catch{backWatch=null}}
else if(!history.state?.closet)history.pushState({closet:true},'')}
function backPressed(){
if(guideStep>=0){endGuide();guardBack();return}
if(modal.open){modal.close();return}
if($('edits')){if(dyeing)finishDye();else closeFeatures();guardBack();return}
askExit()}
function askExit(){pop('종료하시겠습니까?','<p>지금 코디는 저장되어 있어서, 다음에 이어서 꾸밀 수 있어요.</p><div class="line exitLine"><button onclick="modal.close()">계속하기</button><button class="selected" onclick="exitGame()">종료</button></div>')}
function exitGame(){
store();leaving=true;modal.close();window.close()
setTimeout(()=>{
if(history.length>(watcherBack?1:2))history.go(watcherBack?-1:-2);else if(!watcherBack)history.back()
setTimeout(()=>{if(document.visibilityState==='visible')note('뒤로 가기를 한 번 더 누르면 종료돼요')},500)},150)
setTimeout(()=>addEventListener('pointerdown',()=>{leaving=false},{once:true,capture:true}),700)}
addEventListener('popstate',()=>{if(leaving||watcherBack||history.state?.closet)return;history.pushState({closet:true},'');backPressed()})
addEventListener('click',guardBack,true)
modal.addEventListener('close',()=>setTimeout(guardBack))
guardBack()
function pop(title,body){modal.scrollTop=0;modal.innerHTML='<h2>'+title+'</h2>'+body+'<div class="pop"><button aria-label="닫기" onclick="modal.close()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6L18 18M18 6L6 18"/></svg></button></div>';if(!modal.open){modal.tabIndex=-1;modal.showModal();modal.focus({preventScroll:true})}modal.setAttribute('aria-label',title);modal.scrollTop=0}
function resetLook(){editing=-1;favoritesOnly=false;snapshot();cat=dresses[theme];swap(fresh(theme));modal.close()}
const themeMark=i=>'<img class="themeMark" alt="" draggable="false" src="art/theme-'+i+'.webp">'
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5L16 12L9 19"/></svg>'
function inheritFace8(v,keepFace){
 if(keepFace){
  for(let key of new Set([...faceKeys,...Object.keys(options21),'lockLip','glass','shades'])){
   if(key in s)v[key]=s[key];else delete v[key]
  }
  for(let [id,color] of Object.entries(s.tint))if(faceKeys.includes(id.split(':')[0])||id.startsWith('shades:'))v.tint[id]=color
 }
 return v
}
const seasonNames=['체리 파티시에','별자리 무도회','핑크 펄스']
function seasonLook(i){
 let o=runwayLook(i);o[dresses[i]]=21;o.heads=[10,3,11][i];o.hats=-1;o.iris=[5,1,4][i]
 return o
}
function showRunway(season=true){
 let face=$('keepFace8')?.checked,room=$('wearRoom8')?.checked
 let tabs='<div class="seasonTabs"><button aria-pressed="'+season+'" onclick="showRunway(true)">새 컬렉션</button><button aria-pressed="'+(!season)+'" onclick="showRunway(false)">첫 컬렉션</button></div>'
 pop('리본 컬렉션','<div class="seasonHead">'+tabs+'<div class="setPrefs"><label><input type="checkbox" id="keepFace8"> 내 얼굴 유지</label><label><input type="checkbox" id="wearRoom8"> 세트 배경 적용</label></div></div><div class="coutureGrid" data-season="'+Number(season)+'">'+(season?seasonNames:studioNames).map((name,i)=>'<section><button class="look8" onclick="wearRunway('+i+',0)"><canvas width="504" height="756"></canvas><b>'+name+'</b><span>세트 입기</span></button><div><button onclick="wearRunway('+i+',1)">헤어만</button><button onclick="wearRunway('+i+',2)">옷만</button><button onclick="wearRunway('+i+',3)">신발만</button></div></section>').join('')+'</div>')
 let keep=$('keepFace8');keep.checked=!!face;$('wearRoom8').checked=!!room
 let previewSets=()=>modal.querySelectorAll('.look8 canvas').forEach((cv,i)=>{
  let o=inheritFace8(season?seasonLook(i):runwayLook(i),keep.checked),rev=cv.rev=(cv.rev||0)+1
  withArt(needs(o),()=>{if(cv.rev===rev&&cv.isConnected)paintLook(cv,o,false)})
 })
 keep.onchange=previewSets;previewSets()
}
function wearRunway(i,part){
 let season=modal.querySelector('.coutureGrid')?.dataset.season==='1',keepFace=$('keepFace8')?.checked,withRoom=$('wearRoom8')?.checked
 if(!$('lobby').hidden)play()
 snapshot();let o=season?seasonLook(i):runwayLook(i),k=dresses[i],v=clone(s)
 if(!part){v=o;v.theme=theme;v.room=s.room;v.objects=clone(s.objects||[]);v.timeOfDay=s.timeOfDay;v.weather=s.weather;v.lightness=s.lightness;v.blurBg=s.blurBg
 if(withRoom){v.room=i*10;v.objects=[];v.timeOfDay=0;v.lightness=100;v.weather=0;v.blurBg=0}
 inheritFace8(v,keepFace)}
 else if(part===1)setItem(v,'heads',o.heads)
 else if(part===3)setItem(v,'shoes',o.shoes)
 else setItem(v,k,o[k])
 cat=part===3?'shoes':part===1?'heads':k;favoritesOnly=false;lens='auto';zoomK=1;panX=panY=0;modal.close();swap(v);sfx('cloth')
}
function themes(){
pop('어디에서 꾸밀까요?','<button class="pickTop back" onclick="modal.close()" aria-label="뒤로"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4M11 5L4 12L11 19"/></svg></button><div class="pickTop right"><button onclick="album()" aria-label="저장한 코디">'+art(7)+'</button><button class="soundBtn" onclick="toggleSound()"></button></div><div id="picker">'+names.map((n,i)=>'<button class="themeCard t'+i+'"'+(i===theme?' aria-current="true"':'')+' onclick="changeTheme('+i+')"><span class="shot"><canvas width="540" height="810" aria-hidden="true"></canvas></span>'+(i===theme?'<em>꾸미는 중</em>':'')+'<span class="goTheme"><b>'+n+'</b>'+arrow+'</span></button>').join('')+'</div>')
modal.querySelectorAll('.themeCard canvas').forEach((cv,i)=>render(cv,looks[i]));soundButton()}
function changeTheme(t){sfx('theme');editing=-1;play();softCut=true;undoForward=[];zoomK=1;panX=panY=0;lens='auto';favoritesOnly=false;theme=t;historyList=[];cat=looks[t].suit||'tops';swap(looks[t]);modal.close();playSong()}

let albumMode='all',albumPage=0,editing=-1
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function saveLook(){
let label=editing>=0&&book[editing]?book[editing].name||names[theme]:names[theme]+' '+(book.length+1)
pop('코디 저장','<input id="lookName" maxlength="32" aria-label="코디 이름" value="'+esc(label)+'"><div class="line"><button onclick="recordLook(-1)">새 코디로 저장</button>'+(editing>=0&&book[editing]?'<button onclick="recordLook(editing)">기존 코디에 덮어쓰기</button>':'')+'</div>')
}
function recordLook(i){
let a=clone(s),old=book.slice();a.name=$('lookName').value.trim()||names[theme];a.date=new Date().toLocaleDateString('ko-KR');a.star=i>=0&&!!book[i]?.star
if(i<0)book.unshift(a);else book[i]=a
if(!store()){book=old;pop('저장 공간 부족','<p>백업 파일을 내려받고 보관함을 정리해 주세요.</p><button class="chip" onclick="backup()">백업하기</button>');return}
let gifts=discover();editing=Math.max(0,i);if(i<0)countSaved();modal.close();celebrate('saved');if(gifts.length)paperGift(gifts);else if(!backupNudge())note('코디를 저장했어요 ♡')
}
function starLook(i){book[i].star=!book[i].star;if(!store())book[i].star=!book[i].star;album(albumMode,albumPage)}
function removeLook(i,yes=false){
if(!yes){pop('이 코디를 지울까요?','<p>'+esc(book[i].name||names[book[i].theme])+'</p><div class="line"><button onclick="album(albumMode,albumPage)">취소</button><button onclick="removeLook('+i+',true)">삭제</button></div>');return}
let old=book.slice();book.splice(i,1);if(!store())book=old;editing=-1;album(albumMode,albumPage)
}
function album(filter=albumMode,page=0){
albumMode=filter
let ids=book.map((o,i)=>i).filter(i=>filter==='all'||(filter==='star'?book[i].star:book[i].theme===Number(filter)))
page=albumPage=Math.max(0,Math.min(page,Math.ceil(ids.length/6)-1))
let tabs=['전체','♥',...names].map((n,i)=>{let k=['all','star','0','1','2'][i];return '<button class="'+(k===filter?'selected':'')+'" onclick="album(\''+k+'\')">'+n+'</button>'}).join('')
let rows=ids.slice(page*6,page*6+6)
pop('코디 앨범','<div class="line">'+tabs+'</div><div id="themes">'+rows.map(i=>'<div><button onclick="recall('+i+')"><canvas width="300" height="360"></canvas>'+esc(book[i].name||names[book[i].theme])+'</button><small style="display:block">'+esc(book[i].date||'')+'</small><div class="line"><button aria-label="즐겨찾기" onclick="starLook('+i+')">'+(book[i].star?'♥':'♡')+'</button><button onclick="compareLook('+i+')">비교</button><button onclick="removeLook('+i+')">삭제</button></div></div>').join('')+'</div>'+(rows.length?'':'<p>이곳에 저장한 코디가 없어요.</p>')+'<div class="line">'+(page?'<button onclick="album(albumMode,'+(page-1)+')">이전</button>':'')+(ids.length>(page+1)*6?'<button onclick="album(albumMode,'+(page+1)+')">다음</button>':'')+'</div><div class="line"><button onclick="gallery()">사진첩</button><button onclick="codeBox()">코디 코드</button><button onclick="sendBackup()">다른 기기로 보내기</button><button onclick="backup()">백업 내려받기</button><button onclick="document.getElementById(\'restore\').click()">백업 불러오기</button><input type="file" hidden accept=".json,.txt" id="restore" onchange="importLooks(this.files[0])"></div><p class="fine">사진은 사진첩에서 따로 백업해 주세요.<br>마지막 코디 백업 · '+backupWord()+'</p>')
modal.querySelectorAll('canvas').forEach((cv,j)=>render(cv,book[rows[j]]))}
function compareLook(i){pop('지금 코디와 저장한 코디','<div class="compare"><canvas width="480" height="600"></canvas><canvas width="480" height="600"></canvas></div><div class="line"><button onclick="album(albumMode,albumPage)">앨범으로</button><button onclick="recall('+i+')">불러오기</button></div>');modal.querySelectorAll('canvas').forEach((cv,j)=>render(cv,j?book[i]:s))}
function recall(i){changeTheme(book[i].theme);snapshot();editing=i;cat=book[i].suit||'tops';swap(clone(book[i]))}
function backupText(){return JSON.stringify({format:'ribbon-2',journal,libraryColors,looks,book,liked:[...liked],theme})}
async function sendBackup(){
let file=new File([backupText()],'RibbonCloset.json',{type:'application/json'}),text=new File([backupText()],'RibbonCloset.txt',{type:'text/plain'})
for(let f of [file,text])if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f],title:'리본 옷장 백업'});markBackup()}catch(e){if(e.name!=='AbortError')backup()}return}
backup();note('백업 파일을 내려받았어요. 다른 기기에서 백업 불러오기를 눌러 주세요.')}
// 코디 한 벌을 글자로 바꿔 메신저로 보내고, 다른 기기에서 붙여 넣습니다
async function squeeze(text,mode){
let st=mode==='in'?new DecompressionStream('deflate-raw'):new CompressionStream('deflate-raw')
let bytes=mode==='in'?Uint8Array.from(atob(text.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)):new TextEncoder().encode(text)
let out=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(st)).arrayBuffer())
if(mode==='in')return new TextDecoder().decode(out)
let raw='';for(let i=0;i<out.length;i+=4096)raw+=String.fromCharCode(...out.subarray(i,i+4096));return btoa(raw).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function lookCode(o){
let base=fresh(o.theme),small={theme:o.theme};for(let k in o)if(!['star','date'].includes(k)&&JSON.stringify(o[k])!==JSON.stringify(base[k]))small[k]=o[k]
return 'RIBBON:'+await squeeze(JSON.stringify(small),'out')}
async function readCode(text){
let m=/RIBBON:([\w-]+)/.exec(text);if(!m||m[1].length>60000)throw Error('code')
let o=JSON.parse(await squeeze(m[1],'in'));return validateLook({...fresh([0,1,2].includes(o.theme)?o.theme:0),...o})}
async function codeBox(){
pop('코디 코드','<p>지금 입은 코디를 글자로 바꿨어요. 복사해서 다른 기기에 보내고, 그 기기에서 붙여 넣으면 똑같이 입을 수 있어요.</p><textarea id="codeOut" readonly aria-label="지금 코디 코드"></textarea><div class="line"><button class="selected" onclick="copyCode()">코드 복사</button></div><textarea id="codeIn" aria-label="받은 코디 코드" placeholder="받은 코드를 여기에 붙여 넣어 주세요"></textarea><div class="line"><button onclick="wearCode()">받은 코디 입기</button><button onclick="album()">앨범으로</button></div>')
let code;try{code=await lookCode(s)}catch{code='이 브라우저에서는 코드를 만들 수 없어요.'}if($('codeOut'))$('codeOut').value=code}
async function copyCode(){let box=$('codeOut');try{await navigator.clipboard.writeText(box.value);note('코드를 복사했어요')}catch{box.focus();box.select();note('선택된 글자를 복사해 주세요')}}
async function wearCode(){
try{let o=await readCode($('codeIn').value);changeTheme(o.theme);snapshot();cat=o.suit||'tops';swap(o);note('받은 코디를 입었어요 ♡')}
catch{note('코드를 다시 확인해 주세요')}}
function backup(){
let link=document.createElement('a');link.download='RibbonCloset-'+Date.now()+'.json';let url=URL.createObjectURL(new Blob([backupText()],{type:'application/json'}));link.href=url;link.click();setTimeout(()=>URL.revokeObjectURL(url),60000);markBackup()}
function validateLook(o){
if(!o||![0,1,2].includes(o.theme)||![null,...dresses].includes(o.suit)||!['skirts','pants'].includes(o.bottom))throw Error('format')
let a=fresh(o.theme);safePaint(o,a);restoreWeave94(o,a);
if([0,1,2,3,4].includes(o.petCharm))a.petCharm=o.petCharm
if([0,1,2,3].includes(o.signature))a.signature=o.signature;a.objects=validateProps(o);
for(let k of ['room',...wear,'heads',...faceKeys]){let v=o[k];if(['eyeform','shadow','lashes'].includes(k)&&v==null)continue;if(!Number.isInteger(v)||v<(['hats','glass','lip','coats'].includes(k)?-1:0)||v>=countFor(k))throw Error(k);a[k]=v}
for(let [k,[lo,hi]]of Object.entries(options21))if(Number.isInteger(o[k])&&o[k]>=lo&&o[k]<=hi)a[k]=o[k];for(let [k,vals] of Object.entries({timeOfDay:[0,1,2,3],weather:WEATHER.map((v,i)=>i),lightness:[70,85,100,115],blurBg:[0,2,5]}))if(vals.includes(o[k]))a[k]=o[k];for(let k of legwear)if(Number.isInteger(o[k])&&o[k]>=-1&&o[k]<20)a[k]=o[k];a.adjust={};a.noMic=!!o.noMic;for(let k of jewelKeys){if(Number.isInteger(o[k])&&o[k]>=-1&&o[k]<countFor(k))a[k]=o[k];let v=o.adjust?.[k];if(Array.isArray(v)&&v.length===5&&v.every((n,i)=>Number.isInteger(n)&&n>=[-18,-20,-40,60,-1][i]&&n<=[18,20,40,145,1][i])&&Math.abs(v[4])===1)a.adjust[k]=v}a.bottom=o.bottom;a.suit=o.suit;a.lockLip=!!o.lockLip;a.name=String(o.name||'').slice(0,32);a.star=!!o.star;a.date=String(o.date||'').slice(0,24)
for(let [key,v] of Object.entries(o.tint||{}))if(!key.startsWith('glitter:')&&/^[a-z]+:\d{1,2}$/.test(key)&&(validHex(v)||Number.isInteger(v)&&v>=0&&v<8))a.tint[key]=v
return a}
let pendingRestore
async function importLooks(f){if(!f)return;try{if(f.size>24e6)throw Error();let d=JSON.parse(await f.text());if(d.format!=='ribbon-2'||!Array.isArray(d.looks)||d.looks.length!==3||!Array.isArray(d.book)||!Array.isArray(d.liked)||![0,1,2].includes(d.theme))throw Error()
pendingRestore={journal:d.journal?cleanJournal(d.journal):null,palette:d.libraryColors,looks:d.looks.map(validateLook),theme:d.theme,book:d.book.map(validateLook),liked:d.liked.filter(k=>typeof k==='string'&&!k.startsWith('glitter')&&/^[a-z]+\d{1,2}$/.test(k))}
if(pendingRestore.looks.some((o,i)=>o.theme!==i))throw Error()
let plan=restorePlan(pendingRestore)
if(plan.friends.length>12){pendingRestore=null;return pop('친구 옷장 공간 부족','<p>합치면 친구가 '+plan.friends.length+'명이 돼요. 12명까지 보관할 수 있어 불러오기를 멈췄어요. 기존 기록은 그대로예요.</p>')}
pop('백업 불러오기','<p>테마별 모습을 백업으로 바꾸고, 이전 모습과 백업 중 새 코디 '+plan.add.length+'개를 앨범에 추가해요. 친구는 총 '+plan.friends.length+'명이 돼요. 사진첩은 그대로예요.</p><button class="accent" onclick="restoreNow()">불러오기</button>')
}catch{pendingRestore=null;pop('파일 확인','리본 옷장에서 저장한 백업 파일을 선택해 주세요.')}}
function restorePlan(d){
let key=o=>JSON.stringify(validateLook(o),function(k,v){
if(v&&typeof v==='object'&&!Array.isArray(v))return Object.fromEntries(Object.keys(v).sort().map(n=>[n,v[n]]))
return v})
// 같은 파일을 다시 읽어도 중복되지 않게 하되 원본의 같은 이름 코디 수도 보존합니다.
function merge(existing,incoming){
let counts=new Map(),extra=[]
for(let o of existing){let id=key(o);counts.set(id,(counts.get(id)||0)+1)}
for(let o of incoming){let id=key(o),n=counts.get(id)||0;if(n)counts.set(id,n-1);else extra.push(o)}
return extra}
let add=merge(book,d.book),previous=looks.filter((o,i)=>key(o)!==key(d.looks[i]))
add.push(...merge([...book,...add],previous))
return {add,friends:[...journal.friends,...merge(journal.friends,d.journal?.friends||[])]}}
function restoreNow(){
if(!pendingRestore)return
let d=pendingRestore;pendingRestore=null
let plan=restorePlan(d)
if(plan.friends.length>12)return pop('복원 중단','친구 옷장에 자리가 부족해요.')
let nextBook=[...plan.add,...book],nextLiked=new Set([...liked,...d.liked]),nextJournal={...journal,friends:plan.friends},palette=clone(libraryColors)
if(d.journal)for(let k of ['badges','days','discovered','done','stories'])nextJournal[k]=[...new Set([...(journal[k]||[]),...(d.journal[k]||[])])]
for(let k of ['star','recent'])if(Array.isArray(d.palette?.[k]))palette[k]=[...new Set([...palette[k],...d.palette[k].filter(validHex)])].slice(0,k==='star'?32:12)
let entries=[[journalKey,nextJournal],[customKey,palette],[previewMode?'ribbonDevHearts':'ribbonHearts',[...nextLiked]],[slot,{looks:d.looks,theme:d.theme,book:nextBook}]],undoWrites=[]
try{for(let [k,value] of entries){let old=localStorage.getItem(k);localStorage.setItem(k,JSON.stringify(value));undoWrites.push([k,old])}}
catch{for(let [k,v] of undoWrites.reverse())try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch{}
return pop('복원 중단','기기에 저장할 수 없어요. 저장 공간과 브라우저 설정을 확인해 주세요.')}
book=nextBook;looks=d.looks;liked=nextLiked;journal=nextJournal;libraryColors=palette
changeTheme(d.theme);note('백업을 불러왔어요')}

function decode(src){return new Promise((ok,no)=>{let im=new Image;im.onload=()=>{totalLoaded++;ok(im)};im.onerror=no;im.src=src})}
const moodNames=['기본 미소','발랄한 윙크','눈웃음','깜짝','수줍은 윙크','울먹임','새침','장난','감동','활짝 웃음','뽀뽀','자신만만','반가움','두근두근','졸림','메롱','걱정','눈물','기대','애교']
const moods=[[0,0,1,0],[-2,-.1,.96,.04],[-2,-.08,1,.09],[-4,-.06,1.09,0],[-1,.14,.88,-.05],[2,.19,.86,.14],[1,-.18,.84,-.07],[-4,-.2,1.06,.03],[-3,.11,1.04,.02],[-4,-.19,1,-.13],[2,.09,.77,.04],[1,-.23,.8,-.12],[-3,-.1,1.07,-.08],[-2,.08,1.05,.04],[2,.01,.61,-.12],[-1,.14,.78,.12],[1,.23,.83,.1],[0,.26,.83,-.15],[-4,.03,1.05,-.02],[0,.22,.93,.15]]
const options21={irisSize:[85,107,100,'눈동자 크기'],lipWidth:[75,120,100,'입 너비'],lipHeight:[75,120,100,'입 세로폭'],lipY:[-4,4,0,'입 높이'],closedEyes:[0,1,0,'두 눈 감기'],chinWidth:[-10,10,0,'턱 너비'],chinLength:[-6,7,0,'턱 길이'],cheekWidth:[-8,8,0,'볼 너비'],forehead:[-5,5,0,'이마 폭'],earX:[-4,4,0,'귀 위치'],earSize:[75,115,100,'귀 크기'],shadowAlpha:[0,100,70,'섀도 농도'],lipGloss:[0,100,65,'입술 윤기'],lashLength:[65,130,100,'속눈썹 길이'],liner:[0,4,1,'아이라인'],pupil:[0,5,2,'동공 음영'],irisGlow:[0,5,2,'홍채 빛'],underEye:[0,5,1,'눈 밑'],eyeSize:[88,108,100,'눈 크기'],eyeXoff:[-4,4,0,'눈 간격'],eyeYOffset:[-4,4,0,'눈 높이'],eyeTilt:[-12,12,0,'눈꼬리'],eyeRound:[78,106,100,'눈 세로폭'],browHeight:[-5,5,0,'눈썹 높이'],blushPower:[0,100,70,'볼터치 농도'],freckles:[0,3,0,'주근깨'],spark:[0,3,0,'눈 반짝임'],lipColor:[0,20,0,'입술 색'],browTone:[0,8,0,'눈썹 색'],tear:[0,2,0,'눈물'],cheekArt:[0,4,0,'볼 스티커'],maskX:[-10,10,0,'장식 좌우'],maskY:[-12,12,0,'장식 높이'],maskSize:[75,125,100,'장식 크기'],maskAngle:[-30,30,0,'장식 회전'],glassScale:[90,110,100,'안경 크기'],glassY:[-6,6,0,'안경 높이']}
function featureOptions(){
let keys=cat==='lashes'?['lashLength','liner']:cat==='iris'?['irisSize','lashLength','liner','pupil','irisGlow','underEye','spark','eyeSize','eyeTilt','eyeRound','eyeXoff','eyeYOffset','browTone','browHeight']:cat==='hats'?['maskX','maskY','maskSize','maskAngle']:cat==='glass'?['glassScale','glassY']:cat==='shape'?['chinWidth','chinLength','cheekWidth','forehead','earX','earSize']:['make','lip','blush','shadow'].includes(cat)?['lipWidth','lipHeight','lipY','blushPower','lipColor','shadowAlpha','lipGloss','freckles','cheekArt','tear']:['expr','shape','skin','nose'].includes(cat)?['closedEyes','eyeSize','eyeXoff','eyeYOffset','browHeight','tear']:['eyeSize','eyeXoff','eyeYOffset','eyeTilt','eyeRound','browHeight','browTone','spark']
let ui=keys.map(k=>{let [min,max,base,title]=options21[k],n=s[k]??base;return '<label>'+title+'<input aria-label="'+title+'" type="range" min="'+min+'" max="'+max+'" value="'+n+'" oninput="adjustFeature(\''+k+'\',this)"><output>'+n+'</output></label>'}).join('')
$('edits')?.remove();let box=document.createElement('section');box.id='edits';box.innerHTML='<div class="line"><strong>'+labels[cat]+' 조정</strong><button onclick="resetOptions()">기본값</button><button onclick="closeFeatures()">완료</button></div>'+ui+'<div class="line">'+(faceKeys.includes(cat)?'<button onclick="toggleLip()">'+(s.lockLip?'입모양 고정 해제':'입모양 고정')+'</button><button onclick="clearFace()">민낯</button>':'')+'</div>'
$('panel').append(box);snapshot()}
function closeFeatures(){$('edits')?.remove();store();refresh()}
function adjustFeature(k,el){s[k]=Number(el.value);el.nextElementSibling.value=el.value;redraw();store()}
function resetOptions(){for(let el of $('edits').querySelectorAll('input')){let k=Object.keys(options21).find(v=>options21[v][3]===el.getAttribute('aria-label'));s[k]=options21[k][2]}closeFeatures()}
function toggleLip(){s.lockLip=!s.lockLip;s.lip=s.lockLip?(s.lip<0?s.expr:s.lip):-1;closeFeatures()}
function clearFace(){Object.assign(s,{make:0,shadow:0,blushPower:0,lipColor:0,freckles:0,cheekArt:0,tear:0});closeFeatures()}
function decorateCheek(o,d){
if(o.freckles)for(let j=0;j<o.freckles*3;j++)oval(36+(j*7+d*2)%17,17+(j*5)%9,.72,.63,'#8745268c')
if(o.cheekArt&&d===1)at(48,21,.15,()=>ctx.drawImage(stampImgs[o.cheekArt-1],-6,-6,12,12))
}
let stampImgs=[]

let visibleBlink=false,blinkTimer,offlineLabel='연결 중'
// 확대하면 배경은 인물보다 천천히 커지고, 얼굴을 볼 때는 은은하게 흐려져 인물이 앞으로 나와 보입니다
let farCache={}
function farView(w,h){
let {x,y,z}=sceneView(),base=Math.min(w/437,h/747),far=1+Math.max(0,z/base-1)*.42,fit=(v,size)=>Math.min(0,Math.max(size*(1-far),v))
return {y,z,base,far,left:fit(x-far*w/2,w),top:fit(y+606*z-far*(h*.134+606*base),h)}}
// 방에 놓은 소품은 배경과 함께 움직입니다
function farProps(o,w,h,front){let {far,left,top}=farView(w,h);at(left,top,0,()=>sceneProps(o,w,h,front),far,far)}
function roomBeams(g,o,w,h,t){
if(prefs.light||!o.timeOfDay)return
let night=o.timeOfDay===3,dim=o.weather===4||o.weather===5
g.save()
g.scale(w,h);g.globalCompositeOperation='screen'
g.globalAlpha=(dim?.42:1)*(.84+.14*Math.sin(t*.74))
let x=(o.timeOfDay===2?.84:.18)+.038*Math.sin(t*.47)
g.translate(x,0);g.transform(1,0,x>.5?-.39:.39,1,0,0)
let beam=g.createLinearGradient(-.36,0,.36,0)
for(let [n,a] of [[0,0],[.22,.12],[.4,.06],[.48,.16],[.62,.18],[.67,.07],[.8,.11],[1,0]])beam.addColorStop(n,'rgba('+(night?'143,169,255':o.timeOfDay===2?'255,159,75':'255,238,180')+','+a+')')
g.fillStyle=beam;g.fillRect(-.36,0,.72,1);g.restore()
}
function depthPaint(o,w,h){
let {y,z,base,far,left,top}=farView(w,h)
if(far<1.01)return scenePaint(o,w,h)
let soften=prefs.light||(h/2-y)/z>330?0:Math.min(3,Math.round((z/base-1)*2.6))
let key=[o.room,w,h,o.lightness,o.timeOfDay,o.blurBg,soften].join()
if(farCache.key!==key){
let cv=document.createElement('canvas'),k=soften?.5:1,outer=ctx;cv.width=Math.round(w*k);cv.height=Math.round(h*k)
ctx=cv.getContext('2d');ctx.imageSmoothingQuality='high';scenePaint({...o,blurBg:(o.blurBg||0)+soften*.55},cv.width,cv.height);ctx=outer;farCache={key,cv}}
ctx.drawImage(farCache.cv,left,top,w*far,h*far)}
// 사파리(아이패드, 아이폰)에는 캔버스 필터가 없어 밝기와 흐림을 직접 만듭니다
let canFilter='filter' in CanvasRenderingContext2D.prototype
function scenePaint(o,w,h){
let {lightness=100,timeOfDay=0,blurBg=0}=o
let px=Math.round(blurBg*w/540),extra=Math.ceil(blurBg*w/210),W=w+extra*2,H=h+extra*2
ctx.save();ctx.translate(-extra,-extra)
if(canFilter){if(blurBg||lightness!==100)ctx.filter='blur('+px+'px) brightness('+lightness+'%)';background(o.room,W,H)}
else{
if(px){let cv=document.createElement('canvas'),outer=ctx,k=1/(1+px*1.1);cv.width=Math.max(8,Math.round(W*k));cv.height=Math.max(8,Math.round(H*k));ctx=cv.getContext('2d');ctx.imageSmoothingQuality='high';background(o.room,cv.width,cv.height);ctx=outer;ctx.drawImage(cv,0,0,W,H)}else background(o.room,W,H)
if(lightness<100){ctx.fillStyle='rgba(0,0,0,'+(1-lightness/100)+')';ctx.fillRect(0,0,W,H)}
else if(lightness>100){let v=Math.round(255*(1-100/lightness));ctx.globalCompositeOperation='color-dodge';ctx.fillStyle='rgb('+v+','+v+','+v+')';ctx.fillRect(0,0,W,H)}}
ctx.restore()
roomGlow(o,w,h);room94(o,w,h)
if(timeOfDay){let g=ctx.createLinearGradient(0,0,0,h)
g.addColorStop(0,['','#ffeed06b','#ff9c5969','#25205ba8'][timeOfDay]);g.addColorStop(1,['','#fffea007','#ae295744','#58226964'][timeOfDay]);ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}
}
function field(k,v){if(s[k]===v)return;snapshot();s[k]=v;store();redraw();roomOptions()}
// 배경 효과: 옷 목록 자리에 열려, 고르는 동안 캐릭터와 효과가 그대로 보입니다
function roomOptions(){
modal.close();if(cat!=='room')go('room')
let box=$('edits');if(!box?.classList.contains('skyBox')){box?.remove();box=document.createElement('section');box.id='edits';box.className='dyeBox skyBox';$('panel').append(box)}
let keep=box.scrollTop,now=(k,v)=>(s[k]??(k==='lightness'?100:0))===v
let list=(title,k,names,vals)=>'<h3>'+title+'</h3><div class="line">'+names.map((n,i)=>'<button class="'+(now(k,vals[i])?'selected':'')+'" aria-pressed="'+now(k,vals[i])+'" onclick="field(\''+k+'\','+vals[i]+')">'+n+'</button>').join('')+'</div>'
box.innerHTML='<div class="line"><strong>배경 효과</strong><button class="selected" onclick="closeFeatures()">완료</button></div><h3>날씨와 장식</h3><div class="skyGrid">'+WEATHER.map(([n],i)=>'<button class="'+(now('weather',i)?'on':'')+'" aria-pressed="'+now('weather',i)+'" onclick="field(\'weather\','+i+')"><canvas></canvas>'+n+'</button>').join('')+'</div>'+(calm()?'<p>움직임 줄이기나 저사양 모드에서는 화면 효과를 쉬어요. 코디 스튜디오 사진에는 담겨요.</p>':'')+list('시간','timeOfDay',['낮','아침','노을','밤'],[0,1,2,3])+list('배경 밝기','lightness',['70%','85%','100%','115%'],[70,85,100,115])+list('배경 흐림','blurBg',['선명하게','은은하게','부드럽게'],[0,2,5])
box.querySelectorAll('.skyGrid canvas').forEach(weatherThumb);box.scrollTop=keep}
function celebrate(k){
if(k==='saved')sfx('save');else if(['gown','idol'].includes(k))sfx('sparkle')
if(prefs.quiet||prefs.light)return
let host=$('burst');host.replaceChildren()
let isHead=['heads','hats',...hairExtras].includes(k),isSave=k==='saved'
for(let i=0;i<12;i++){
let el=document.createElement('b');el.textContent=isSave?'♥':k==='gown'?'❀':k==='idol'?'★':'✦'
el.style.cssText='top:'+(isHead?34:isSave?76:56)+'%;left:50%;color:'+['#fff6cf','#ffcad0','#ffe599'][i%3]
host.append(el);let a=i*Math.PI/6,dx=Math.cos(a),dy=Math.sin(a)
let anim=el.animate([{transform:'translate('+dx*6+'vmin,'+dy*6+'vmin) scale(.3)',opacity:0},{opacity:1,offset:.36},{transform:'translate('+dx*23+'vmin,'+(dy*18-6)+'vmin) scale(1.3) rotate(55deg)',opacity:0}],{duration:540+i*17,easing:'ease-out'});anim.onfinish=()=>el.remove()}}
function favouriteShelf(recent=false){
let items=(recent?recently:[...liked]).map(k=>/^([a-z]+)(\d+)$/.exec(k)).filter(m=>m&&[...wear,'heads',...faceKeys,...jewelKeys,...legwear,'room'].includes(m[1])&&+m[2]<countFor(m[1]))
pop(recent?'최근 입어 본 아이템':'전체 즐겨찾기','<div class="line"><button onclick="favouriteShelf(false)">모든 하트</button><button onclick="favouriteShelf(true)">최근 사용</button></div>'+(items.length?'<div class="shelf">'+items.map((m,i)=>'<button data-index="'+i+'"><canvas></canvas>'+labels[m[1]]+' '+(+m[2]+1)+(itemNames[m[1]]?'<br>'+itemTitle(m[1],+m[2]):'')+'</button>').join('')+'</div>':'<p>여기에 표시할 아이템이 없어요.</p>'))
modal.querySelectorAll('.shelf button').forEach((b,i)=>{let [,k,n]=items[i];previewLater(b.firstChild,k,+n);b.onclick=()=>{favoritesOnly=false;go(k);if(s[k]!==+n||!equipped(s,k))choose(+n)}})}
let recently=[]
try{recently=JSON.parse(localStorage[previewMode?'recentDev':'recentCloset']||'[]').filter(x=>typeof x==='string').slice(0,32)}catch{}
function rememberItem(k,i){if(i<0)return;let key=k+i;recently=[key,...recently.filter(v=>v!==key)].slice(0,32);try{localStorage[previewMode?'recentDev':'recentCloset']=JSON.stringify(recently)}catch{}}
function installOffline(){
if(!previewMode&&location.protocol==='https:'&&'serviceWorker'in navigator){
offlineLabel='그림을 모두 받으면 준비돼요';navigator.serviceWorker.register('./wardrobe-worker.js').then(()=>navigator.serviceWorker.ready).catch(()=>{offlineLabel='다시 연결 필요'})
}else offlineLabel='온라인 실행'}

const hairExtras=['bonnet','band','barrette','animal'];const jewels={bonnet:['모자',30],band:['머리띠',30],barrette:['머리핀',30],animal:['동물핀',20],bag:['가방',30],glove:['장갑',20],plush:['인형',20],wand:['마법봉',30],pet:['친구',20],earring:['귀걸이',30],necklace:['목걸이',30],bracelet:['팔찌',20],watch:['시계',20],crown:['왕관',20],wings:['날개',20],mic:['마이크',20],shades:['선글라스',20]}
let jewelKeys=Object.keys(jewels)
for(let [k,[title]]of Object.entries(jewels))labels[k]=title
function countFor(k){if(k==='shoes')return 23;if(k==='heads')return 33;if(dresses.includes(k))return 22;return jewels[k]?.[1]||(['room','heads','glass'].includes(k)?30:20)}
function trinket(o,k,fn){
let i=o[k];if(!Number.isInteger(i)||i<0)return
let [x,y,r,m,side]=o.adjust?.[k]||[0,0,0,100,1]
// 색상표로 고른 색은 그리는 동안만 jewelInk에 담아 두고 보석과 천에 씁니다
let keep=jewelInk,v=colorOf(o,k);jewelInk=v?validHex(v)?v:dyes[v]:'';at(x,y,r*Math.PI/180,()=>fn(i),m/100*side,m/100);jewelInk=keep}
let jewelInk=''
const stoneOf=i=>jewelInk||stones[i%10],inked=(a,k,i)=>finish94(jewelInk?fabric(a,jewelInk,k,i):a,k,i,jewelInk)
const stones=['#ffc2c3','#9ab4ef','#9fdbd5','#fdc24c','#e189a8','#bb9cdd','#faefe1','#54b4c6','#cf3e61','#92ad71']
function metal(i){return ['#dfad53','#c2cadb','#dc8e75'][Math.floor(i/10)%3]}
function gem(i,size=1){
let color=stoneOf(i),gold=metal(i),border=blend(gold,'#623439',.44)
at(0,0,0,()=>{
let g=grad(-1.7,-2,8,blend(color,'#fff8db',.7),blend(color,'#6c324a',.58));g.addColorStop(.36,color)
let motifs=['M0 5C-12 -2 -4 -9 0 -4C4 -9 12 -2 0 5Z','M0 -6L1.7 -2L6 -1.4L3 1.2L4 5L0 3L-4 5L-3 1.2L-6 -1.4L-1.7 -2Z','M0 -6Q10 5 0 6Q-10 5 0 -6Z','M0 -6L5 0L0 6L-5 0Z','M-5 0A5 5 0 1 0 5 0A5 5 0 1 0 -5 0','M0 -5L5 -2V3L0 6L-5 3V-2Z','M3 -6A6 6 0 1 0 5 4A6 6 0 0 1 3 -6Z','M0 -2C-9 -11 -8 1 -4 1C-7 6 -1 5 0 2C1 5 7 6 4 1C8 1 9 -11 0 -2Z','M-6 0Q0 -10 6 0Q0 10 -6 0Z','M0 -6Q5 -7 3 -3Q8 -2 4 1Q7 7 1 4Q-3 8 -4 2Q-10 -2 -4 -3Q-4 -8 0 -6Z']
let p=motifs[i%10];path(p,g,border,1.5)
ctx.save();ctx.clip(new Path2D(p));path('M-6 -6L0 0L4 -6Z M0 0L5 4L-4 6Z','#fff5cf60');path('M-6 -6L0 0L-6 4Z','#70335552');ctx.restore();path(p,null,blend(gold,'#fffee9',.53),.83)
oval(-1.6,-1.8,.95,.7,'#fffcea');oval(1.4,1.6,.55,.45,'#ffebbc')
},size,size)}
function chain(p,i,w=1.35){
path(p,null,blend(metal(i),'#6d312a',.45),w+.8);path(p,null,metal(i),w);path(p,null,'#fff4d4',w*.32)}
function pearl(x,y,r,i){oval(x,y,r,r,grad(x-r*.3,y-r*.4,r*1.6,'#fffef9',blend(metal(i),'#fff4dd',.36)),'#9a634982',.6)}
function hairAccessory(k,i){
if(k==='bonnet'){
let a=inked(fabricImage('bonnet',i),k,i),width=[189,192,151,159,172,162,186,154,161,169,166,178,153,141,154,159,177,174,132,151][i],height=a.height/a.width*width
let dy=[14,14,6,10,23,18,11,8,19,20,16,16,14,6,9,10,9,12,8,9][i]
ctx.save();ctx.shadowColor='#67312260';ctx.shadowBlur=4;ctx.shadowOffsetY=3
ctx.drawImage(a,-width/2,dy-height,width,height);ctx.restore()
}
if(k==='animal'){let a=inked(pets[i],k,i),w=46,h=w*a.height/a.width;ctx.save();ctx.shadowColor='#56372970';ctx.shadowBlur=3;ctx.shadowOffsetY=2;ctx.drawImage(a,-23,-h*.55,w,h);ctx.restore()}}
const hatCut=[
[250,140,-10],[254,141,-19],[206,109,-43],[207,120,-38],[218,139,-18],
[215,132,-29],[253,140,-15],[234,155,-29],[211,148,-25],[218,146,-10],
[212,139,-27],[235,133,-9],[211,127,-32],[183,143,-40],[212,122,-35],
[209,130,-35],[225,127,-29],[224,127,-22],[194,132,-40],[213,148,-29],
// 21번째부터 [너비, 높이, 모자 아래 끝 위치]
[266,169,-16],[150,176,-52],[250,163,-14],[232,172,-18],[242,160,-18],[226,121,-34],[212,179,-18],[242,167,-18],[218,175,-18],[116,131,-82]]
function capFit(o){
let k=o.bonnet,[width,height,hem]=hatCut[k],n=o.heads
let vol=(o.hairPaint?.[n]?.vol||100)/100,fit=[1,.98,1,.99,1.02,1,1,.99,1,1,1.01,.99,1,1,1,1.04,1,1.02,1.04,1.01,1.01,1.015,1,1.02,1.01,1.035,1.01,1.015,1.02,1][n]
return {width:width*vol*(fit||1),height,hem,vol}}
const brimEdges={
0:'M0 292 L38 269 Q64 300 101 262 Q143 274 176 247 Q197 217 231 238 L271 229 Q285 219 309 235 Q335 254 358 231 Q380 263 423 248 Q447 277 500 255',
1:'M0 291 Q46 298 75 272 Q105 307 148 269 Q180 300 231 261 Q261 290 296 262 Q320 285 364 265 Q391 289 425 264 Q444 288 500 279',
6:'M0 252 L50 237 Q82 212 112 236 Q147 249 157 228 Q184 264 212 254 Q246 289 268 268 Q301 296 339 280 L333 325 L402 340 L399 309 L411 279 L416 339 L469 315 L458 266 L500 245',
7:'M0 316 C50 249 160 314 265 311 C370 312 426 260 500 309',
11:'M0 287 L35 275 Q58 279 77 252 Q109 276 141 246 Q181 264 205 228 Q242 249 272 222 Q290 221 295 217 Q325 257 370 238 Q409 275 441 251 Q468 285 500 287',
16:'M0 311 L77 308 Q103 335 145 330 Q186 337 200 321 L260 324 Q302 334 355 318 Q394 315 421 312 L500 304',
17:'M0 307 C49 316 178 274 258 277 Q342 276 431 304 L500 311'}
function fittedCap(o,back=false){
if(!(o.bonnet>=0))return
let {width,height,hem}=capFit(o),edge=(o.bonnet===11&&fabricImage('bonnet',11)!==bonnets[11])?'M0 290L26 279Q63 257 76 249Q105 262 138 230Q175 247 198 216Q237 230 282 207Q313 231 354 229Q397 258 432 251L500 290':brimEdges[o.bonnet]
if(back&&!edge)return
at(0,hem-height*.5,0,()=>trinket(o,'bonnet',i=>{
ctx.save();ctx.translate(-width/2,-height/2);ctx.scale(width/500,height/340)
if(edge&&!back)ctx.clip(new Path2D(edge+' L500 0 H0 Z'))
if(!back){ctx.shadowColor='#4c211982';ctx.shadowBlur=4;ctx.shadowOffsetY=3}
ctx.drawImage(inked(fabricImage('bonnet',i),'bonnet',i),0,0,500,340)
if(edge&&!back){ctx.shadowBlur=9;ctx.shadowOffsetY=6;ctx.shadowColor='#451628aa';path(edge,null,'#5f351c81',3)}
ctx.restore()
}))}
const capSource=new WeakMap()
let capId=0
function underCap(o,front,vol){
if(!front&&separatingHair)splitWindLayer('under')
let im=front?fringe(o):tuckedHair(o)
ctx.save()
ctx.scale(vol,1)
if(o.bonnet>=0&&o.bonnet!==29){
 let {width,hem}=capFit(o),[x,y,angle,m]=o.adjust?.bonnet||[0,0,0,100]
 // With the wizard hat centered, hide high side buns behind its tapered crown.
 if(o.bonnet===7&&x===0&&y===0&&angle===0&&m===100){
   ctx.clip(new Path2D('M-165 640V70 Q-159 -20 -79 -58 L-57 -76 L-33 -131 H33 L57 -76 L79 -58 Q159 -20 165 70 V640Z'))
 }
 let brim=hem+y-([7,11].includes(o.bonnet)?22:12)
 let strength=clamp((m-72)/22)*clamp((35-Math.abs(angle))/18)*clamp((24-Math.abs(x))/12)
 let ratio=clamp((width/vol)*m/100/([2,5,9,11,16,25,26].includes(o.heads)?299:251))
 let narrow=(1-ratio)*strength
 const twin=o.heads===32&&[7,11].includes(o.bonnet)
 if(twin)narrow=Math.max(narrow,.49*strength)
 if(o.bonnet===21)narrow*=.35
 if(narrow>.01||strength>.2){
 if(!capSource.has(im))capSource.set(im,++capId)
 let liner=texture("bonnetFit"+[capSource.get(im),o.bonnet,brim,narrow,strength,x],im.width,im.height,g=>{
 g.scale(im.height/HAIR_H,im.height/HAIR_H);g.translate(160,160)
 let unit=im.height/HAIR_H,stop=Math.min(230,Math.round(brim+208+(twin?20:0)))
 let lift=clamp((brim+64)/50)*strength*(o.bonnet===21?0:53)
 for(let row=0;row<stop;row+=2){
 let t=clamp(((twin?stop:brim+208)-row)/(twin?102:86)),ease=t*t*(3-2*t),span=320*(1-narrow*ease)
 let n=Math.min(2,stop-row)
 let from=row+lift*(1-row/stop)**2,to=row+n+lift*(1-(row+n)/stop)**2
 g.drawImage(im,0,row*unit,im.width,n*unit,-span/2+x*ease,from-160,span,to-from+.18)
 }
 g.drawImage(im,0,stop*unit,im.width,(HAIR_H-stop)*unit,-160,stop-160,320,HAIR_H-stop)
 })
 ctx.drawImage(liner,-160,-160,320,HAIR_H)
 }else ctx.drawImage(im,-160,-160,320,HAIR_H)
}else ctx.drawImage(im,-160,-160,320,HAIR_H)
ctx.restore();if(!front&&separatingHair)splitWindLayer('locks')}
function headExtras(o){
let scale=(o.hairPaint?.[o.heads]?.vol||100)/100
accessory(o,'band',0,-88,0,scale)
fittedCap(o)
accessory(o,'barrette',-70*scale,-61,-.55)
accessory(o,'animal',72*scale,-62,.35)}

// 장신구 그림이 놓일 자리 [왼쪽, 위, 너비, 높이]. 머리·귀·목·손목의 기준점에서 잰 값입니다
const jewelBox={crown:[[-48.5,-39.0,97.0,47.0],[-48.5,-41.3,97.0,49.3],[-48.5,-39.5,97.0,47.5],[-48.5,-45.4,97.0,53.4],[-48.5,-37.8,97.0,45.8],[-48.5,-39.3,97.0,47.3],[-48.5,-38.9,97.0,46.9],[-48.5,-40.1,97.0,48.1],[-48.5,-36.4,97.0,44.4],[-48.5,-39.0,97.0,47.0],[-48.5,-44.9,97.0,52.9],[-48.5,-42.3,97.0,50.3],[-48.5,-38.2,97.0,46.2],[-48.5,-37.1,97.0,45.1],[-48.5,-41.3,97.0,49.3],[-48.5,-45.2,97.0,53.2],[-48.5,-37.9,97.0,45.9],[-48.5,-40.9,97.0,48.9],[-48.5,-43.9,97.0,51.9],[-48.5,-43.8,97.0,51.8]],band:[[-96.0,-47.8,192.2,85.5],[-96.0,-41.1,192.4,78.7],[-96.2,-41.4,192.6,79.0],[-96.0,-46.0,192.6,83.6],[-95.7,-44.6,191.8,82.2],[-96.0,-52.5,192.3,90.1],[-96.1,-40.3,192.6,77.9],[-95.8,-47.4,192.4,85.1],[-96.3,-39.8,192.8,77.4],[-95.6,-47.9,191.6,85.5],[-98.7,-44.1,197.6,83.6],[-99.1,-43.5,198.6,83.1],[-98.6,-42.7,197.9,82.3],[-99.0,-45.4,198.5,84.9],[-98.3,-47.7,198.0,87.3],[-99.1,-43.9,198.9,83.4],[-98.8,-43.5,197.7,83.1],[-98.8,-45.6,198.0,85.1],[-99.3,-43.2,199.1,82.7],[-98.5,-59.2,197.8,98.8],[-97.0,-55.6,194.3,94.1],[-97.1,-58.3,194.4,96.9],[-97.0,-60.4,194.6,99.0],[-97.3,-63.2,194.9,101.8],[-96.8,-53.0,194.1,91.6],[-96.8,-55.1,194.1,93.6],[-97.7,-57.0,195.6,95.6],[-96.5,-55.7,193.3,94.3],[-96.9,-48.8,194.1,87.4],[-96.8,-56.4,194.0,94.9]],barrette:[[-22.5,-11.5,45.0,26.8],[-22.5,-12.2,45.0,22.2],[-22.5,-11.8,45.0,26.9],[-22.5,-11.7,45.0,22.7],[-22.5,-10.5,45.0,24.2],[-22.5,-10.1,45.0,26.1],[-22.5,-12.7,45.0,24.5],[-22.5,-10.5,45.0,19.6],[-22.5,-10.6,45.0,24.4],[-22.5,-12.4,45.0,23.9],[-22.5,-11.3,45.0,35.6],[-22.5,-12.2,45.0,38.7],[-22.5,-11.9,45.0,36.1],[-22.5,-12.4,45.0,37.3],[-22.5,-12.1,45.0,37.3],[-22.5,-10.6,45.0,34.9],[-22.5,-13.6,45.0,38.5],[-22.5,-11.3,45.0,36.0],[-22.5,-10.5,45.0,34.0],[-22.5,-15.7,45.0,41.9],[-22.5,-10.4,45.0,20.1],[-22.5,-10.6,45.0,20.1],[-22.5,-11.2,45.0,22.4],[-22.5,-11.2,45.0,26.5],[-22.5,-9.7,45.0,19.3],[-22.5,-10.0,45.0,20.9],[-22.5,-10.8,45.0,26.7],[-22.5,-9.9,45.0,18.7],[-22.5,-9.2,45.0,18.5],[-22.5,-10.8,45.0,21.4]],earring:[[-7.4,-6.5,14.9,13.0],[-7.4,-6.8,14.9,13.7],[-5.4,-6.9,10.8,13.8],[-6.2,-6.9,12.3,13.8],[-6.6,-6.9,13.3,13.8],[-6.5,-6.9,13.0,13.8],[-6.2,-6.9,12.3,13.8],[-6.2,-6.9,12.3,13.8],[-6.7,-6.9,13.4,13.8],[-7.1,-6.9,14.3,13.8],[-7.5,-3.7,14.9,23.0],[-7.5,-3.7,14.8,23.7],[-5.9,-3.7,11.5,23.7],[-6.4,-3.7,12.7,23.7],[-6.6,-3.7,13.1,23.7],[-6.5,-3.7,12.5,23.7],[-6.4,-3.7,12.0,23.7],[-7.5,-3.7,14.9,21.9],[-6.9,-3.7,13.7,23.7],[-7.4,-3.7,14.5,23.7],[-7.0,-3.7,14.0,31.4],[-8.0,-3.7,14.9,30.2],[-5.1,-3.7,10.2,31.4],[-6.5,-3.7,13.0,31.4],[-6.5,-3.7,12.6,31.4],[-6.6,-3.7,13.0,31.4],[-5.8,-3.7,11.6,31.4],[-7.4,-3.7,14.9,24.3],[-7.6,-3.7,14.9,29.7],[-7.1,-3.7,14.1,31.4]],necklace:[[-9.4,0.0,18.6,21.8],[-9.9,0.0,19.7,21.8],[-7.8,0.0,15.5,21.8],[-8.0,0.0,16.0,21.8],[-7.6,0.0,14.7,21.8],[-7.9,0.0,15.5,21.8],[-7.7,0.0,14.9,21.8],[-11.6,0.0,23.1,21.8],[-9.3,0.0,18.1,21.8],[-9.8,0.0,19.1,21.8],[-10.1,0.0,20.2,21.8],[-9.0,0.0,18.1,21.8],[-6.9,0.0,13.5,21.8],[-7.7,0.0,15.4,21.8],[-8.1,0.0,16.2,21.8],[-7.7,0.0,15.3,21.8],[-8.2,0.0,15.1,21.8],[-11.5,0.0,22.9,21.8],[-9.9,0.0,19.2,21.8],[-9.7,0.0,18.9,21.8],[-8.9,0.0,17.6,21.8],[-9.0,0.0,18.0,21.8],[-7.2,0.0,14.3,21.8],[-7.4,0.0,14.6,21.8],[-8.4,0.0,16.3,21.8],[-9.3,0.0,18.7,21.8],[-7.9,0.0,14.9,21.8],[-10.1,0.0,20.2,21.8],[-9.0,0.0,17.4,21.8],[-9.8,0.0,19.0,21.8]],bracelet:[[-11.2,-4.0,22.5,12.9],[-11.2,-4.0,22.5,10.5],[-11.2,-4.0,22.5,10.9],[-11.2,-4.0,22.5,10.8],[-11.2,-4.0,22.5,9.9],[-11.2,-4.0,22.5,10.1],[-11.2,-4.0,22.5,10.2],[-11.2,-4.0,22.5,9.5],[-11.2,-4.0,22.5,10.7],[-11.2,-4.0,22.5,9.8],[-11.2,-4.0,22.5,8.1],[-11.2,-4.0,22.5,9.9],[-11.2,-4.0,22.5,12.0],[-11.2,-4.0,22.5,11.0],[-11.2,-4.0,22.5,13.0],[-11.2,-4.0,22.5,11.5],[-11.2,-4.0,22.5,12.1],[-11.2,-4.0,22.5,9.5],[-11.2,-4.0,22.5,10.6],[-11.2,-4.0,22.5,10.6]],watch:[[-12.9,-8.1,25.8,16.4],[-12.9,-10.9,25.8,24.4],[-12.9,-7.9,25.8,15.8],[-12.9,-9.3,25.8,17.6],[-12.9,-8.9,25.8,17.4],[-12.9,-7.1,25.8,14.0],[-12.9,-10.1,25.8,22.1],[-12.9,-8.0,25.8,16.1],[-12.9,-8.0,25.8,15.3],[-12.9,-8.2,25.8,16.0],[-12.9,-10.9,25.8,22.9],[-12.9,-10.4,25.8,21.9],[-12.9,-10.0,25.8,21.1],[-12.9,-9.5,25.8,20.4],[-12.9,-9.2,25.8,20.5],[-12.9,-8.3,25.8,17.0],[-12.9,-8.4,25.8,16.3],[-12.9,-10.1,25.8,21.8],[-12.9,-8.3,25.8,16.3],[-12.9,-9.4,25.8,18.5]],mic:[[-45.2,-26.0,54.0,35.9],[-45.2,-26.0,54.0,33.2],[-45.2,-26.0,54.0,34.6],[-45.2,-26.0,54.0,32.7],[-45.2,-26.0,54.0,34.8],[-45.2,-26.0,54.0,35.3],[-45.2,-26.0,54.0,32.7],[-45.2,-26.0,54.0,34.5],[-45.2,-26.0,54.0,34.0],[-45.2,-26.0,54.0,37.3],[-45.2,-26.0,54.0,33.0],[-45.2,-26.0,54.0,33.1],[-45.2,-26.0,54.0,32.6],[-45.2,-26.0,54.0,32.3],[-45.2,-26.0,54.0,32.1],[-45.2,-26.0,54.0,32.2],[-45.2,-26.0,54.0,31.7],[-45.2,-26.0,54.0,32.7],[-45.2,-26.0,54.0,35.2],[-45.2,-26.0,54.0,32.5]]}
// 표시해 둔 자리(보석, 끈)만 새 색으로 물들이고 금속·진주·꽃은 그대로 둡니다
function jewelDye(k,i,color){
let id=['jewel',k,i,color].join();if(dyed.has(id))return dyed.get(id)
let a=jewelArt[k][i],ink=jewelInks[k];if(!ink.ok)return a
let w=a.width,h=a.height,c=document.createElement('canvas'),m=document.createElement('canvas');c.width=m.width=w;c.height=m.height=h
let g=c.getContext('2d'),q=m.getContext('2d');g.drawImage(a,0,0);q.imageSmoothingQuality='high';q.drawImage(ink,i%10*128,(i/10|0)*128,128,128,0,0,w,h)
let layer=g.getImageData(0,0,w,h),v=layer.data,z=q.getImageData(0,0,w,h).data,rgb=color.slice(1).match(/../g).map(s=>parseInt(s,16)),tally=new Uint32Array(256),all=0
let light=p=>v[p]*.27+v[p+1]*.61+v[p+2]*.12
for(let p=0;p<v.length;p+=4)if(z[p]>127&&v[p+3]>127){tally[light(p)|0]++;all++}
let mid=0;for(let n=0;mid<255&&(n+=tally[mid])<all/2;)mid++
mid=Math.max(30,mid)
for(let p=0;p<v.length;p+=4){if(z[p]<8||!v[p+3])continue
let l=light(p),dark=l<mid?(l/mid)**1.1:1,white=l>mid?((l-mid)/(262-mid))**1.1:0,mix=Math.min(1,z[p]/235)
for(let j=0;j<3;j++)v[p+j]+=mix*(rgb[j]*dark+(255-rgb[j])*white-v[p+j])}
g.putImageData(layer,0,0);keepTexture(dyed,id,c,prefs.light?24e6:90e6);return c}
function jewelPaint(k,i){let b=jewelBox[k][i],a=fabricImage(k,i);if(!a.ok)return
ctx.save();ctx.imageSmoothingQuality='high';if(k!=='necklace'){ctx.shadowColor='#5b2a2066';ctx.shadowBlur=3;ctx.shadowOffsetY=2}
ctx.drawImage(finish94(jewelInk?(a===jewelArt[k][i]?jewelDye(k,i,jewelInk):fabric(a,jewelInk,k,i)):a,k,i,jewelInk),...b);ctx.restore()}
function jewelsAt(o,k){
trinket(o,k,i=>{
if(hairExtras.includes(k))hairAccessory(k,i);if(['bag','wand','plush'].includes(k))handProps(o,k,i);if(k==='pet'){let a=inked(pets[i],k,i),h=119,w=h*a.width/a.height;soft(0,0,w*.58,9,'#67291f',.23);ctx.drawImage(a,-w/2,-h,w,h);charm(o.petCharm)}
if(k==='necklace'){
// 줄의 양 끝은 얼굴과 머리 뒤로 숨어, 목을 한 바퀴 두른 것처럼 보입니다
let drape=(w,t)=>'M'+-w+' -62L'+-w+' -34C'+(-w+1)+' -12 '+-w*.55+' '+t+' 0 '+t+'C'+w*.55+' '+t+' '+(w-1)+' -12 '+w+' -34L'+w+' -62'
let beads=(w,t,n,r)=>{for(let d of [-1,1])for(let j=0;j<n;j++){let u=.12+j/n*.88,v=1-u,x=v*v*v*w+3*v*v*u*(w-1)+3*v*u*u*w*.55,y=v*v*v*-34+3*v*v*u*-12+3*v*u*u*t+u*u*u*t;pearl(d*x,y,r,i)}}
let kind=Math.floor(i/10),t=[5,13,23][kind],w=[21,22,24][kind]
ctx.save();ctx.translate(0,1.600);path(drape(w,t),null,'#6b2f2438',3);ctx.restore()
chain(drape(w,t),i,1.500)
if(kind)beads(w,t,8,1.900)
if(kind===2)chain(drape(20,3),i,1.200)
soft(0,t+8,8,8,'#6b2f24',.3);at(0,t-3,0,()=>jewelPaint(k,i))}
if(k!=='necklace'&&jewelArt[k])jewelPaint(k,i)
if(k==='shades'){
let a=finish94(img.frames[i],'shades',i),w=135,h=46;for(let d of [-1,1])at(d*34,0,0,()=>{let g=ctx.createLinearGradient(0,-21,0,20);g.addColorStop(0,'#3c263efa');g.addColorStop(1,stoneOf(i)+'88');oval(0,0,24,18,g);path('M-12 -10l-6 9M-7 -11l-4 6',null,'#fffc',1.2)})
ctx.drawImage(a,-w/2,-h/2,w,h)}
if(k==='wings'){let a=inked(wingImages[i],k,i),h=245*a.height/a.width;ctx.drawImage(a,-122.5,-h/2,245,h)}
})}
function accessory(o,k,x,y,rot=0,scale=1){if(o[k]>=0)at(x,y,rot,()=>jewelsAt(o,k),scale,scale)}
function accessoryThumb(o,k,cv){
// 새 장신구 그림은 칸 가운데에 꽉 차게 보여 줍니다. 목걸이는 펜던트가 크게 보이도록 줄 윗부분을 잘라 냅니다
if(k==='necklace')return at(108,142-([5,13,23][o[k]/10|0]+19)*3.7,0,()=>jewelsAt({...o,adjust:{}},k),3.7,3.7)
if(jewelArt[k]){let [x,y,w,h]=jewelBox[k][o[k]],z=Math.min(176/w,122/h);return at(108-(x+w/2)*z,82-(y+h/2)*z,0,()=>jewelsAt({...o,adjust:{}},k),z,z)}
if(k==='bonnet'){let a=fabric(fabricImage('bonnet',o.bonnet),colorOf(o,'bonnet'),'bonnet',o.bonnet),[width,height]=hatCut[o.bonnet],z=Math.min(200/width,141/height);return ctx.drawImage(a,108-width*z/2,82-height*z/2,width*z,height*z)}if(k==='glove')return at(-233,-824,0,()=>arm({...o,wand:-1,coats:-1},1,skin[o.skin],false,null),2.65,2.45);let z=({bonnet:.89,animal:2.13,bag:1.57,plush:1.56,wand:1.34,pet:1.16,wings:.8,shades:1.4})[k]
at(108,({bonnet:131,bag:22,plush:9,wand:125,pet:150,wings:82})[k]||82,0,()=>jewelsAt({...o,adjust:{}},k),z,z)}
function resetCap(){if(!(s.bonnet>=0))return note('먼저 모자를 골라 주세요.');snapshot();s.adjust??={};delete s.adjust.bonnet;store();redraw();note('머리에 맞췄어요.')}
function adjustJewel(){
if(!(s[cat]>=0))return note('장식을 먼저 선택해 주세요')
snapshot();s.adjust??={};let a=s.adjust[cat]??=[0,0,0,100,1]
let box=document.createElement('section');box.id='edits';box.innerHTML='<div class="line"><strong>'+labels[cat]+' 조정</strong><button onclick="s.adjust[cat]=[0,0,0,100,1];closeFeatures()">원위치</button><button onclick="closeFeatures()">완료</button></div>'+['좌우','높이','회전','크기'].map((n,i)=>'<label>'+n+'<input type="range" min="'+[-18,-20,-40,60][i]+'" max="'+[18,20,40,145][i]+'" value="'+a[i]+'" oninput="s.adjust[cat]['+i+']=+this.value;this.nextElementSibling.value=this.value;store();redraw()"><output>'+a[i]+'</output></label>').join('')+'<button class="chip" onclick="s.adjust[cat][4]*=-1;store();redraw()">좌우 반전</button>'
$('panel').append(box)}

// validateLook이 쓰는 값이라 아래에서 기록을 읽기 전에 있어야 합니다
let legwear=['socks','tights','boots'];labels.boots='부츠'
// 장신구와 동물, 양말에도 이름을 붙입니다. 이름이 있으면 목록에 표시되고 옷장 검색에도 나옵니다
{let gems='분홍 하트,파란 별,민트 물방울,노란 마름모,장미 구슬,보라 육각,크림 초승달,청록 나비,붉은 루비,초록 꽃'.split(','),gold=i=>['금빛','은빛','장밋빛'][i/10|0],row=(n,f)=>Array.from({length:n},(_,i)=>f(i))
let zoo='흰 고양이,치즈 고양이,회색 고양이,삼색 고양이,푸들,스패니얼,웰시코기,포메라니안,흰 토끼,갈색 토끼,회색 토끼,분홍 토끼,아기 곰,다람쥐,고슴도치,판다,흰 여우,유니콘,아기 용,아기 오리'.split(',')
// 같은 번호의 장신구는 한 세트라 이름도 같습니다
let sets='딸기 하트,별빛 동화,이슬방울,햇살 정원,장미 진주,라벤더 꽃밭,초승달 꿈,청록 나비,루비 리본,네잎클로버,눈꽃 하트,은하수,인어 눈물,레몬 데이지,벚꽃 구슬,포도 요정,달토끼,물빛 나비,체리 보석,숲속 요정,왕실 하트,유니콘 별,바다 진주,꿀벌 정원,장미 무도회,수정 라일락,밤하늘 달,공작 나비,붉은 장미,비밀의 화원'.split(',')
for(let k of ['earring','necklace','crown','bracelet','barrette','band','watch','mic'])itemNames[k]=row(countFor(k),i=>sets[i]+' '+labels[k])
itemNames.lashes='없음 한올 자연스러운 세가닥 네가닥 클래식 새싹 고양이 눈꼬리 깃털 인형눈 부채꼴 반달 볼륨 쌍둥이 나비 물결 공주 리본 무대'.split(' ').map((n,i)=>i?n+' 속눈썹':n)
itemNames.wand=row(30,i=>gold(i)+' '+gems[i%10]+(i<20?' 꽃 마법봉':' 리본 마법봉'))
itemNames.shades=row(20,i=>itemNames.glass[i].replace('안경','').trim()+' 선글라스');itemNames.pet=zoo;itemNames.plush=zoo.map(n=>n+' 인형');itemNames.animal=zoo.map(n=>n+' 핀')
itemNames.wings='하얀 꽃,복숭아,라벤더,하늘,장미 나비,보라 나비,숲 나비,황금 나비,민트 요정,분홍 요정,청록 요정,보라 요정,산호 천사,크림 천사,보석 천사,밤하늘,잎사귀,딸기,리본,얼음'.split(',').map(n=>n+' 날개')
let cloth='크림,분홍,라벤더,하늘,레몬,민트,빨강,갈색,보라,먹색'.split(','),sock='크림,분홍,라벤더,하늘,와인,노랑,민트,밤색,하양,남색'.split(',')
itemNames.glove=row(20,i=>cloth[i%10]+(i<10?' 장갑':' 긴 장갑'));itemNames.socks=row(20,i=>sock[i%10]+[' 발목',' 짧은',' 긴',' 무릎'][i%4]+' 양말');itemNames.tights=row(20,i=>sock[i%10]+(i<10?' 스타킹':' 물방울 스타킹'))
itemNames.boots=["딸기 리본","라벤더 오팔","갈색 가죽","눈꽃 방울","노란 장화","분홍 토끼","세일러","장미 덩굴","초승달 요정","민트 나비","발레 리본","얼음 수정","분홍 별 무대","검정 별 체인","진주 음표","홀로그램","곰돌이 털","체크 솔방울","도토리 숲","하트 털"]}
const journalKey=previewMode?'ribbonDiaryDev':'ribbonDiary'
let journal={badges:[],friends:[],days:[],discovered:[],done:[]},challenge=-1
function cleanJournal(j){
let good=(a,max)=>Array.isArray(a)?[...new Set(a.filter(n=>Number.isInteger(n)&&n>=0&&n<=max))]:[]
return {stories:good(j.stories,12),badges:good(j.badges,15),friends:(Array.isArray(j.friends)?j.friends:[]).slice(0,12).flatMap(o=>{try{return [validateLook(o)]}catch{return []}}),days:good(j.days,99999),discovered:good(j.discovered,62),done:good(j.done,MISSIONS.length-1)}}
try{let j=JSON.parse(localStorage[journalKey]);if(j)journal=cleanJournal(j)}catch{}
function keepJournal(){if(!wiping)try{localStorage[journalKey]=JSON.stringify(journal)}catch{note('이 기기에 기록을 저장할 수 없어요')}}
function localDay(){return Math.floor((Date.now()+9*3600000)/86400000)}
function addFriend(){
if(journal.friends.length>=12)return pop('친구 옷장','친구 12명까지 보관할 수 있어요.')
pop('친구 만들기','<p>지금 꾸민 모습을 친구로 저장해요.</p><input id="lookName" aria-label="친구 이름" maxlength="18" placeholder="이름을 지어 주세요"><div class="line"><button onclick="confirmFriend()">친구 추가</button></div>')}
function confirmFriend(){let friend=clone(s);friend.name=$('lookName').value.trim()||'친구 '+(journal.friends.length+1);journal.friends.push(friend);keepJournal();friendsMenu()}
function deleteFriend(i,yes=false){if(!yes)return pop('친구 옷장에서 지울까요?','<div class="line"><button onclick="friendsMenu()">취소</button><button onclick="deleteFriend('+i+',true)">지우기</button></div>');for(let v of [...photoBox.one.shots,...photoBox.four.shots])if(v.friend===journal.friends[i])v.friend=null;journal.friends.splice(i,1);keepJournal();friendsMenu()}
function withFriend(i){play();let shot=studioShot();shot.friend=journal.friends[i];shot.photo=null;if(!photoBox.mode)photoBox.shape=2;photo('shot')}
function loadFriend(i){let o=journal.friends[i];changeTheme(o.theme);snapshot();cat=o.suit||'tops';swap(clone(o))}
// 받침이 있으면 '과', 없으면 '와'
const withWord=name=>{let c=String(name||'').trim().charCodeAt(String(name||'').trim().length-1)-44032;return c>=0&&c<11172&&c%28?'과':'와'}
function friendsMenu(){
pop('친구 옷장','<div class="line"><button onclick="addFriend()">지금 코디로 친구 만들기</button><button onclick="activity()">놀이방</button></div><div id="themes">'+journal.friends.map((f,i)=>'<div><button onclick="withFriend('+i+')"><canvas width="280" height="350"></canvas>'+esc(f.name)+withWord(f.name)+' 사진</button><div class="line"><button onclick="loadFriend('+i+')">입어 보기</button><button onclick="deleteFriend('+i+')">지우기</button></div></div>').join('')+'</div>')
modal.querySelectorAll('canvas').forEach((cv,i)=>render(cv,journal.friends[i]))}
modal.addEventListener('close',()=>{setTimeout(()=>{if(!modal.open){stopShow();dropUrls();shotCache.clear()}})})
function fourCuts(){play();if(!photoBox.mode)photoBox.mode=1;photoBox.focus=-1;photo('shot')}
function activity(){
pop('리본 놀이방','<button class="chip" onclick="club()">리본 클럽 · 이야기와 대결</button><div class="playGrid">'+[['quest',13,challenge<0?'코디 미션':'미션 확인'],['runway',0,'패션쇼'],['friendsMenu',3,'친구 옷장'],['checkIn',14,'출석 선물'],['collection',7,'코디 도감'],['today',12,'오늘의 코디'],['seasonal',6,'계절 꾸미기'],['fourCuts',8,'네컷 사진'],['gallery',5,'사진첩']].map(([k,n,name])=>'<button onclick="'+k+'()">'+art(n)+name+'</button>').join('')+'</div>')}

const sockTones=['#fff3d7','#f9afbf','#d4beef','#87bde0','#86404b','#f1d987','#7bcbb6','#63464b','#fffaf4','#416084']
function hose(o,d,contour){
let i=o.tights;if(!(i>=0))return
let color=colorOf(o,'tights')?hueColor(o,'tights'):sockTones[i%10]
ctx.save();ctx.clip(new Path2D(contour))
ctx.globalAlpha=i<10?.57:.82;path(contour,color);ctx.globalAlpha=.55
if(i>=10)for(let y=402;y<537;y+=10)for(let x=13;x<66;x+=10)oval(x+(y%20?4:0),y,1,1,'#fff7e8')
ctx.restore()}
function sockTop(o,i){
let n=o.socks;if(!(n>=0))return
let color=colorOf(o,'socks')?hueColor(o,'socks'):sockTones[n%10],height=[10,30,53,75][n%4]
let a=texture('sockBand'+[color,i,n],228,402,g=>{g.scale(3,3);
let prev=ctx;ctx=g;ctx.lineJoin='round'
let y=93-height,w=[15.5,18.6,19.5,20.6][n%4],cx=[37.5,36.5,36,36.5][n%4],p='M'+(cx-w)+' '+y+' Q'+(cx-w)+' '+(y+height*.46)+' 25.7 110 L50.3 110 Q'+(cx+w)+' '+(y+height*.46)+' '+(cx+w)+' '+y+'Z'
let shade=g.createLinearGradient(19,0,57,0);shade.addColorStop(0,blend(color,'#643c39',.25));shade.addColorStop(.42,blend(color,'#fffaf0',.3));shade.addColorStop(1,blend(color,'#573c38',.25))
path(p,shade,blend(color,'#593331',.63),.85);g.save();g.clip(new Path2D(p));g.globalAlpha=.85
if(n%3===0)for(let x=21;x<58;x+=3)path('M'+x+' '+y+'v100',null,'#fff7ef69',1)
if(n%3===1)for(let j=y+7;j<96;j+=8)for(let x=22;x<56;x+=8)oval(x+(j%16>7?4:0),j,1.5,1.5,'#fff8e2ae')
if(n%3===2)for(let j=y+8;j<100;j+=10)path('M18 '+j+'q19 5 40 0',null,'#fff8e272',4)
g.restore();g.save();g.clip(new Path2D(p));let trans=g.createLinearGradient(0,88,0,106);trans.addColorStop(0,color+'00');trans.addColorStop(1,blend(color,'#fff2dc',.045));g.fillStyle=trans;g.fillRect(0,87,76,23);for(let x=17;x<56;x+=1.8)path('M'+x+' '+y+'v100',null,'#71433121',.42);g.restore();
if(n<10)for(let x=cx-w;x<=cx+w;x+=4)pearl(x,y+1+Math.sin(x*.58),3.6,0)
else{path('M'+(cx-w)+' '+y+'q'+w+' 3 '+w*2+' 0',null,blend(color,'#784736',.22),6);path('M'+(cx-w)+' '+y+'q'+w+' 3 '+w*2+' 0',null,'#fff8eb',1)}
at(cx,y+5,0,()=>gem(n,.7))
ctx=prev
})
ctx.save();if(!o.suit&&o.bottom==='pants'&&![2,7,11,13,18].includes(o.pants)){ctx.beginPath();ctx.rect(0,530,80,35);ctx.clip()}ctx.drawImage(a,1,438,76,134);ctx.restore()
}
function shoeAndSock(o){
let i=o.shoes,n=o.socks
if(!(n>=0))return at(39,572,0,()=>sprite(o,'shoes',0,-48,57,84),-1,1)
let base=styleFabric(o,'shoes',i,fabricImage('shoes',i)),color=colorOf(o,'socks')?hueColor(o,'socks'):sockTones[n%10]
let tex=texture('shoesWithSocks'+[prefs.light,textile94.ok,o.weave?.['shoes:'+i],trimLight94(o),o.room>=20,prefs.classicDress,i,n,color,colorOf(o,'shoes'),JSON.stringify(paintArea(o,'shoes'))],base.width,base.height,g=>{
let w=base.width,h=base.height;g.drawImage(base,0,0);let data=g.getImageData(0,0,w,h),a=data.data,rgb=rgbOf(color)
let end=[.68,.68,.27,.57,.31,.23,.69,.31,.62,.245,.68,.32,.64,.65,.225,.215,.65,.29,.34,.47,.65,.66,.20][i]
for(let k=0;k<a.length;k+=4){
let y=k/4/w/h,x=Math.abs(k/4%w/w-.5);if(y<(i===22?.148:.205)){a[k+3]=0;continue}
if(y>end||x>.231+.13*y)continue
let weight=clamp((end-y)/.038)*clamp((a[k+1]-115)/64)*clamp((80-Math.abs(a[k]-a[k+2]))/31)
for(let j=0;j<3;j++)a[k+j]=a[k+j]*(1-weight)+(rgb[j]*(.62+.38*a[k+j]/245)+Math.max(0,a[k+j]-191)*.29)*weight
}let u=h/262;for(let y=0;y<24*u;y++){let j=Math.floor(h*(i===22?.148:.205))+y;for(let x=0;x<w;x++)a[(j*w+x)*4+3]*=Math.min(1,y/9/u)}g.putImageData(data,0,0)})
sockTop(o,i)
soft(39,i===22?538:543,14,3,'#4e2623',.16)
at(39,572,0,()=>ctx.drawImage(tex,-28.5,-48,57,84),-1,1)
}

labels.socks='양말';labels.tights='스타킹';let painting=null
function paintArea(o,k,i=o[k]){return o.paint?.[k+':'+i]}
function stitch(g,m,x,y,r,c){
let outer=ctx;ctx=g;g.save();g.translate(x,y);g.scale(r/20,r/20);g.lineJoin=g.lineCap='round'
let edge=blend(c,'#41151a',.54),hi=blend(c,'#fff8ec',.76)
let satin=g.createLinearGradient(0,-12,0,12);satin.addColorStop(0,edge);satin.addColorStop(.24,hi);satin.addColorStop(.49,c);satin.addColorStop(.8,blend(c,edge,.45));satin.addColorStop(1,hi)
g.shadowColor='#51231865';g.shadowBlur=r*.18;g.shadowOffsetY=r*.11
if(m===6){
for(let d of [-1,1])at(0,0,0,()=>{
path('M0 1Q2 11 11 21L12 15L19 16Q8 8 6 -2Z',satin,edge,.8)
path('M0 -2Q16 -15 19 -10Q22 -3 19 9Q15 13 0 3Z',satin,edge,.85)
g.shadowColor='transparent';path('M4 0Q10 -1 17 -5M5 1Q11 2 14 5',null,edge,.65)
path('M3 -2Q12 -9 18 -9',null,hi,1.15)},d,1)
oval(0,0,4.8,5.4,satin,edge,.9);pearl(0,0,3.2,0)
}else if(m===7){
path('M-21 -6H21V2H-21Z',satin,edge,.6)
g.shadowColor='transparent';for(let j=-18;j<=18;j+=6){oval(j,2,3.6,3.8,hi,edge,.32);for(let a=0;a<5;a++){let t=a*1.257;oval(j+1.9*Math.sin(t),2+1.9*Math.cos(t),.7,.86,c)}pearl(j,1.7,.83,1)}
path('M-20 -4H20',null,hi,2);g.setLineDash([2,2]);path('M-20 -1H20',null,edge,.65)
}else{
oval(0,0,16,16,grad(-5,-5,23,hi,edge),edge,1.4)
oval(0,0,12,12,c,hi,1.8)
for(let j of [-1,1])for(let l of [-1,1])oval(j*4,l*4,2.4,2.4,edge)
path('M-4 -4L4 4M-4 4L4 -4',null,hi,1.75)}
g.restore();ctx=outer}
function trimAt(list,u,v,ratio){
for(let i=list.length-1;i>=0;i--){let [m,x,y,r]=list[i];if(m>=6&&Math.hypot(u-x,(v-y)*ratio)<r*1.15)return i}
return -1}
function tintTrim(list,i,c){
if(i<0)return false
list[i][4]=c;return true}
let strokeHistory=[]
function keepStroke(list){strokeHistory.push(clone(list));if(strokeHistory.length>40)strokeHistory.shift()}
function tailor70(g,w,h,k){
g.save()
g.scale(w,h)
let shoe=k==='shoes'||k==='boots',flared=dresses.includes(k)||k==='skirts'
if(shoe){
 let shine=g.createRadialGradient(.38,.78,0,.38,.78,.36)
 shine.addColorStop(0,'#fff5df4d');shine.addColorStop(.5,'#fff5df00');shine.addColorStop(1,'#66253d21')
 g.fillStyle=shine;g.fillRect(0,0,1,1)
}else{
 let fade=g.createLinearGradient(0,.28,0,1)
 fade.addColorStop(0,'#66243200');fade.addColorStop(.8,'#66243225');fade.addColorStop(1,'#66243208')
 if(flared)for(let i=-4;i<=4;i++){
  let x=.5+i*.105
  g.beginPath();g.moveTo(.5+i*.037,.28);g.quadraticCurveTo(.5+i*.078,.79,x+.016,1);g.lineTo(x-.023,1);g.fillStyle=fade;g.fill()
  g.strokeStyle='#fffbe91c';g.lineWidth=.003;g.stroke()
 }
 g.lineWidth=.75/w;g.strokeStyle='#fff8df18';g.beginPath()
 for(let x=-.1;x<1;x+=3/w){g.moveTo(x,0);g.lineTo(x+.1,1)}g.stroke()
 g.strokeStyle='#682d4612';g.beginPath()
 for(let y=0;y<1.1;y+=4/h){g.moveTo(0,y);g.lineTo(1,y-.08)}g.stroke()
}
g.restore()
}
function styleFabric(o,k,i,a){
// 작은 아이템 카드 때문에 원본 크기의 옷감 캐시가 밀려나지 않게 한다.
if(ctx.canvas.width<=216&&!o.weave?.[k+':'+i]&&!colorOf(o,k,i)&&!paintArea(o,k,i)?.length)return a
let im=fabric(a,colorOf(o,k,i),k,i+(a.path?'':'s')),w=im.width,h=im.height,work=paintArea(o,k,i)
let mode94=fabricMode94(o,k,i),chosen94=!!o.weave?.[k+':'+i],key94=[mode94,chosen94,textile94.ok,trimLight94(o),o.room>=20,prefs.light,prefs.classicDress,editions84[k]?.[i]?.ok]
if(!work?.length){
if(k==='hats')return finish94(im,k,i,colorOf(o,k,i))
if(!cloth94.includes(k)||prefs.light||prefs.classicDress||!a.ok)return im
return texture('silk'+[key94,k,i,a.path,w,h,colorOf(o,k,i)],w,h,g=>{
g.drawImage(im,0,0);g.globalCompositeOperation='source-atop'
let sheen=g.createLinearGradient(0,0,w,h*.24)
for(let [p,c] of [[0,'#84314512'],[.27,'#fff5cb14'],[.43,'#68274505'],[.61,'#fff9da1b'],[1,'#84314516']])sheen.addColorStop(p,c)
g.fillStyle=sheen;g.fillRect(0,0,w,h);tailor70(g,w,h,k);if(mode94!==1){sew94(g,w,h,k,i,mode94,chosen94);bounce94(g,o,w,h)}g.globalCompositeOperation='source-over'})}
let key='draw'+[key94,k,i,a.path,w,colorOf(o,k,i),JSON.stringify(work)],grid=Math.max(1,w/265)
return texture(key,w,h,g=>{g.drawImage(im,0,0)
let dat=g.getImageData(0,0,w,h),p=dat.data
for(let [mode,u,v,rad,hex] of work){
if(mode>=6)continue;let rgb=rgbOf(hex),cx=Math.round(u*w),cy=Math.round(v*h),r=rad*w
for(let y=Math.max(0,Math.floor(cy-r));y<Math.min(h,cy+r);y++)for(let x=Math.max(0,Math.floor(cx-r));x<Math.min(w,cx+r);x++){
let j=4*(y*w+x);if(!p[j+3])continue
let dist=Math.hypot(x-cx,y-cy)/r;if(dist>=1)continue
let light=.28*p[j]+.59*p[j+1]+.13*p[j+2],sat=Math.max(p[j],p[j+1],p[j+2])-Math.min(p[j],p[j+1],p[j+2])
let amount=clamp((1-dist)*8)*clamp((light-20)/28)
if(mode===1)amount*=clamp((light-165)/43)*clamp((82-sat)/43)
if(mode===2)amount*=clamp((sat-23)/27)
if(mode===3)amount*=clamp(2.6-Math.hypot(x/grid%14-7,y/grid%14-7))
if(mode===4)amount*=x/grid%14<5||y/grid%14<5?.56:0
if(mode===5)amount*=Math.abs(x-cx)/r<.65||Math.abs(y-cy)/r<.65?1:0
for(let c=0;c<3;c++){
let target=rgb[c]*Math.min(1,light/187)+(255-rgb[c])*clamp((light-190)/67)*.51
p[j+c]+=amount*(target-p[j+c])}
}}g.putImageData(dat,0,0);if(!prefs.classicDress&&!prefs.light&&mode94!==1){g.save();g.globalCompositeOperation='source-atop';sew94(g,w,h,k,i,mode94,chosen94);bounce94(g,o,w,h);g.restore()}for(let [mode,u,v,rad,hex] of work)if(mode>=6)stitch(g,mode,u*w,v*h,rad*w,hex)})}
function studio(){
if(!equipped(s,cat))return note('먼저 아이템을 착용해 주세요')
strokeHistory=[];painting=clone(s);let key=cat+':'+s[cat];painting.paint??={};painting.paint[key]??=[]
pop('나만의 의상','<canvas id="clothCanvas" aria-label="부분 염색 작업대"></canvas><div class="line"><select id="brushMode" aria-label="칠할 부분"><option>전체 영역</option><option>밝은 레이스</option><option>색이 진한 리본</option><option>물방울무늬</option><option>체크무늬</option><option>작은 단추</option><option>리본 붙이기</option><option>레이스 붙이기</option><option>단추 붙이기</option><option>장식 염색</option><option>장식 떼기</option></select><input type="color" aria-label="붓 색상" value="#c269ad" id="inkColor"><label>크기 <input id="tip" type="range" min="1" max="30" value="8"></label></div><p id="brushNote">리본·레이스·단추를 붙인 후 장식 염색으로 색을 바꿔 보세요.</p><div class="line"><button onclick="undoStroke()">한 번 지우기</button><button onclick="undoStroke(true)">모두 지우기</button><button class="selected" onclick="finishStudio()">입어 보기</button></div>')
let cv=$('clothCanvas'),im=fabricImage(cat,s[cat]);cv.width=Math.round(im.width/ART_SCALE)*2;cv.height=Math.round(im.height/ART_SCALE)*2
let pid=null,last
function dot(e){
let b=cv.getBoundingClientRect(),u=clamp((e.clientX-b.x)/b.width),v=clamp((e.clientY-b.y)/b.height),m=$('brushMode').selectedIndex,r=+$('tip').value/100*(m===5?.37:1)
let a=painting.paint[key]
if(m>=9){let i=trimAt(a,u,v,cv.height/cv.width);if(i<0){$('brushNote').textContent='직접 붙인 장식의 가운데를 눌러 주세요.';return}
if(m===9)tintTrim(a,i,$('inkColor').value);else a.splice(i,1)
$('brushNote').textContent=m===9?'선택한 장식만 염색했어요.':'장식을 뗐어요.';paintCloth();return}
if(m===8)r*=.54
if(m>=6){let g=cv.getContext('2d');if(g.getImageData(Math.min(cv.width-1,Math.floor(cv.width*u)),Math.min(cv.height-1,Math.floor(cv.height*v)),1,1).data[3]<90){$('brushNote').textContent='옷 위에 장식을 놓아 주세요.';return}}
if(a.length>=150){$('brushNote').textContent='한 아이템에 150번까지 칠할 수 있어요.';return}
if(last&&Math.hypot(last[0]-u,last[1]-v)<r*.43)return
a.push([m,+u.toFixed(4),+v.toFixed(4),r,$('inkColor').value]);last=[u,v];paintCloth()}
cv.onpointerdown=e=>{pid=e.pointerId;last=null;if(e.isTrusted)cv.setPointerCapture(pid);keepStroke(painting.paint[key]);dot(e)}
cv.onpointermove=e=>{if(pid===e.pointerId&&$('brushMode').selectedIndex<6)dot(e)}
cv.onpointerup=cv.onpointercancel=()=>pid=null;paintCloth()}
function paintCloth(){let cv=$('clothCanvas'),i=s[cat],g=cv.getContext('2d');g.clearRect(0,0,cv.width,cv.height);g.imageSmoothingQuality='high';g.drawImage(styleFabric(painting,cat,i,draftArt(cat,i)),0,0,cv.width,cv.height)}
// 칠하는 동안은 가벼운 크기로 계산해서 붓이 밀리지 않게 합니다
let draftCache={}
function draftArt(k,i){let im=fabricImage(k,i);if(draftCache.key===im.path)return draftCache.cv;let cv=document.createElement('canvas');cv.width=Math.round(im.width/ART_SCALE*1.5);cv.height=Math.round(im.height/ART_SCALE*1.5);let g=cv.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,cv.width,cv.height);cv.path=im.path+':draft';draftCache={key:im.path,cv};return cv}
function undoStroke(all=false){let a=paintArea(painting,cat);if(all){keepStroke(a);a.length=0}else if(strokeHistory.length)a.splice(0,a.length,...strokeHistory.pop());else a.pop();paintCloth()}
function finishStudio(){snapshot();s.paint=painting.paint;painting=null;modal.close();store();refresh()}
function fringe(o){
let mode=o.hairPaint?.[o.heads],i=mode?.bangs,part=mode?.sides
let main=strands(o,true)
if(!(i>=0||part>=0))return main
let S=detail(),W=320*S,H=HAIR_H*S,key=JSON.stringify([freshPage(o.heads)?.ok,freshPage(i)?.ok,freshPage(part)?.ok,o.heads,colorOf(o,'heads'),mode,S])
return texture('fringe'+key,W,H,g=>{
g.drawImage(main,0,0)
let data=g.getImageData(0,0,W,H),v=data.data
for(let side of [false,true]){
let id=side?part:i;if(!(id>=0)||id===o.heads)continue
let alt={...o,heads:id,hairPaint:{[id]:mode},tint:{['heads:'+id]:colorOf(o,'heads')}}
let src=strands(alt,true).getContext('2d').getImageData(0,0,W,H).data
for(let yy=-103*S;yy<11*S;yy++)for(let xx=-88*S;xx<=88*S;xx++){let y=yy/S,x=xx/S
let u=Math.abs(x),w=clamp((y+103)/28)*(side?clamp((u-41)/14)*clamp((84-u)/15):clamp((61-u)/16))
if(w<=0)continue
let p=4*((yy+160*S)*W+xx+160*S),a=v[p+3]*(1-w),b=src[p+3]*w
if(a+b>0)for(let j=0;j<3;j++)v[p+j]=(v[p+j]*a+src[p+j]*b)/(a+b)
v[p+3]=a+b
}}
g.putImageData(data,0,0)})}
const hairNames=['양갈래 땋기','둥근 단발','만두머리','긴 웨이브','물결 단발','높은 포니테일','숏컷','한쪽 땋기','낮은 포니테일','두 갈래 올림','일자 앞머리','트윈테일','칼단발','옆 가르마','굵은 두 갈래','꽃송이 컬','리본 올림','옆 웨이브','땋은 왕관','시스루 단발','긴 생머리','공주 앞머리','양갈래 웨이브','울프컷','폭신 곱슬','반묶음 똥머리','소용돌이 트윈테일','바깥말림 단발','한쪽 땋은 머리','아기 앞머리 숏컷','허니 브레이드','샴페인 웨이브','오로라 트윈']
function hairChoice(key,label,chosen){
let names=hairNames
return '<label>'+label+' <select id="'+key+'" onchange="showHair()"><option value="-1">원래 모양</option>'+names.map((v,i)=>'<option value="'+i+'" '+(i===chosen?'selected':'')+'>'+(i+1)+' '+v+'</option>').join('')+'</select></label>'}
function dressRoom84(n=33,detailView=false){
 const rows=[...dresses.map(k=>[k,0]),...dresses.map(k=>[k,2]),...fittings85,...bloom95,...collection96]
 const [k,i]=rows[n],group=['shoes','boots'].includes(k)?1:dresses.includes(k)?0:2
 const tabs=[['day','기본'],['gown','공주'],['idol','아이돌'],['tops','상의'],['skirts','치마'],['pants','바지'],['coats','겉옷'],['shoes','신발'],['boots','부츠'],['bonnet','모자'],['bag','가방'],['hats','헤어핀'],['acc','장식']]
 const category=j=>tabs.some(([v])=>v===j)?j:'acc',current=category(k)
 const ids=v=>rows.map(([key],id)=>id).filter(id=>category(rows[id][0])===v).sort((a,b)=>(b>=33)-(a>=33)||rows[a][1]-rows[b][1])
 const fitButton=(id,label,active)=>'<button aria-pressed="'+active+'" onclick="dressRoom84('+id+','+detailView+')">'+label+'</button>'
 const page=tabs.map(([key,label])=>fitButton(ids(key)[0],label,current===key)).join('')+'</nav><nav class="fitItems">'+ids(current).map(id=>fitButton(id,itemTitle(...rows[id]),id===n)).join('')
 pop('리본 피팅룸','<div class="fitting84"><nav class="fitGroups">'+page+'</nav><div class="pair82">'+['이전 디자인','새 디자인'].map(label=>'<figure><canvas width="720" height="760"></canvas><figcaption>'+label+'</figcaption></figure>').join('')+'</div><div class="fitTools"><button id="detail84" aria-pressed="'+detailView+'" onclick="dressRoom84('+n+','+(!detailView)+')">'+(detailView?'전신 보기':'확대 보기')+'</button><button id="apply84" disabled>준비하고 있어요</button></div></div>')
 const picked=modal.querySelector('.fitItems [aria-pressed=true]')
 if(picked) picked.parentElement.scrollTop=Math.max(0,picked.offsetTop-picked.parentElement.offsetTop-picked.parentElement.clientHeight/2+picked.offsetHeight/2)
 const btn=$('apply84'),cards=modal.querySelectorAll('.fitting84 canvas'),o=clone(s)
 setItem(o,k,i)
 if(['tops','skirts','pants'].includes(k))o.coats=-1
 if(k==='pants')o.boots=-1
 if(k==='boots'||k==='shoes'){o.suit=null;o.bottom='skirts'}
 let art=editions84[k][i]
 withArt([...new Set([...needs(o,false),art,artOf(k)[i]])],()=>{
 if(!modal.open||!btn.isConnected)return
 if(!art.ok||!artOf(k)[i].ok){btn.textContent='그림을 다시 불러와 주세요';return}
 let old=prefs.classicDress,outer=ctx
 try{cards.forEach((cv,j)=>{
 prefs.classicDress=!j;ctx=cv.getContext('2d');ctx.lineCap=ctx.lineJoin='round'
 ctx.imageSmoothingQuality='high';if(detailView&&['tops','coats','skirts','pants'].includes(k)){let y=k==='pants'?451:k==='skirts'?409:290,z=k==='pants'?2.6:k==='skirts'?2.55:3.05;at(360,380-y*z,0,()=>doll(o),z,z)}else if(detailView&&k==='bag'){at(360+142*4.6,380-417*4.6,0,()=>doll(o),4.6,4.6)}else if(detailView&&(group===1||group===2)){let z=group===1?3.8:2.4;at(360,380-(group===1?550:132)*z,0,()=>doll(o),z,z)}else if(detailView){let z=k==='gown'?1.96:2.34;at(360,380-(k==='gown'?380:350)*z,0,()=>doll(o),z,z)}else at(360,28,0,()=>doll(o),1.15,1.15)
 })}finally{prefs.classicDress=old;ctx=outer}
 btn.disabled=false;btn.textContent=itemTitle(k,i)+(dresses.includes(k)?' 입기':' 착용')
 btn.onclick=()=>{
 if(prefs.classicDress){prefs.classicDress=false;savePrefs();tabIcons={};draftCache={};note('의상과 소품에 새 디자인을 켰어요')}
 if(!$('lobby').hidden)play()
 favoritesOnly=false;go(k);if((jewelKeys.includes(k)||legwear.includes(k)||k==='hats'||k==='coats')&&s[k]===i){redraw();return}choose(i)
 }
 })
}

function compareHair(i=s.heads){
 i=i>=0&&i<30?i:0
 pop('헤어 비교실','<section class="cmp82"><div class="pair82"><figure><canvas width="768" height="830"></canvas><figcaption>이전 원화</figcaption></figure><figure><canvas width="768" height="830"></canvas><figcaption>새 원화</figcaption></figure></div><div class="step82"><button aria-label="이전 머리" onclick="compareHair('+((i+29)%30)+')">‹</button><select aria-label="머리 모양" onchange="compareHair(+this.value)">'+hairNames.slice(0,30).map((n,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+(j+1)+' · '+n+'</option>').join('')+'</select><button aria-label="다음 머리" onclick="compareHair('+((i+1)%30)+')">›</button></div><button id="apply82" disabled onclick="applySilk('+i+')">불러오는 중…</button></section>')
 let o={...s,heads:i,hats:-1,bonnet:-1,band:-1,crown:-1,barrette:-1,glass:-1,shades:-1,hairPaint:{}}
 let canvases=modal.querySelectorAll('.pair82 canvas'),btn=$('apply82')
 function preview(classic,fn){let old=prefs.classicHair,outer=ctx;try{prefs.classicHair=classic;return fn()}finally{prefs.classicHair=old;ctx=outer}}
 let assets=[...new Set([true,false].flatMap(b=>preview(b,()=>needs(o,false))))]
 withArt(assets,()=>{
 if(!btn.isConnected||!modal.open)return
 if(!silkPages[Math.floor(i/3)].ok){btn.textContent='새 그림을 불러오지 못했어요';return}
 canvases.forEach((cv,j)=>preview(!j,()=>{
 ctx=cv.getContext('2d');ctx.lineCap=ctx.lineJoin='round';at(384,365,0,()=>portrait(o),2.3,2.3)
 }))
 btn.disabled=false;btn.textContent='새 머리 적용'
 })
}
function applySilk(i){
 prefs.classicHair=false;savePrefs();tabIcons={}
 if(!$('lobby').hidden)play()
 go('heads');choose(i)
}
function hairLab(){
let old=s.hairPaint?.[s.heads]||{},tone=old.color||'#ff91b2'
pop('리본 미용실','<div class="cutView"><canvas id="hairDemo" width="1152" height="984"></canvas><button class="chip" id="cutZoom" aria-pressed="false" onclick="flipHairPreview(this)">앞머리 확대</button></div><div class="cutForm"><button class="chip" onclick="compareHair()">헤어 30종 전후 비교</button><div class="line">'+hairChoice('bangs','앞머리',old.bangs)+hairChoice('sides','옆머리',old.sides)+'</div><div class="line"><select id="colorMode" onchange="showHair()"><option>끝부분 투톤</option><option>양옆 브릿지</option><option>왼쪽 브릿지</option><option>앞머리 포인트</option><option>반반 염색</option></select><input id="hairInk" type="color" value="'+tone+'" oninput="useHairColor()" aria-label="부분 염색 색상"></div><label class="tone">농도<input id="toneMix" type="range" value="'+(old.mix??0)+'" min="0" max="100" oninput="showHair()"></label><label class="tone">머릿결<input id="grain" type="range" min="0" max="100" value="'+(old.grain??0)+'" oninput="showHair()"></label><label class="tone">윤기<input id="glow" type="range" min="0" max="100" value="'+(old.glow??0)+'" oninput="showHair()"></label><label class="tone">볼륨<input id="volume" type="range" value="'+(old.vol??100)+'" min="96" max="109" oninput="showHair()"></label><div class="line"><button onclick="setHair(true)">기본값</button><button class="accent" onclick="setHair(false)">적용</button></div></div>')
$('colorMode').selectedIndex=old.mode||0;showHair()}
function useHairColor(){if(+$('toneMix').value===0)$('toneMix').value=65;showHair()}
function flipHairPreview(btn){
let near=btn.getAttribute('aria-pressed')!=='true'
btn.setAttribute('aria-pressed',near);btn.textContent=near?'전체 보기':'앞머리 확대';paintHair()
}
function hairInput(){return {bangs:+$('bangs').value,sides:+$('sides').value,grain:+$('grain').value,glow:+$('glow').value,mode:$('colorMode').selectedIndex,color:$('hairInk').value,mix:+$('toneMix').value,vol:+$('volume').value}}
// 손잡이를 끄는 동안에는 가볍게 그리고, 멈추면 곱게 다시 그립니다
let hairFrame=0,hairRest=0
function showHair(){
for(let el of modal.querySelectorAll('.cutForm input[type=range]'))el.parentElement.dataset.val=el.value+'%'
if(!$('hairDemo').drawn)return paintHair()
if(!hairFrame)hairFrame=requestAnimationFrame(()=>{hairFrame=0;if($('hairDemo')){quickDraw=true;try{paintHair()}finally{quickDraw=false}}})
clearTimeout(hairRest);hairRest=setTimeout(()=>{if($('hairDemo'))paintHair()},220)}
function paintHair(){let o=clone(s);o.hairPaint??={};o.hairPaint[o.heads]=hairInput();let cv=$('hairDemo');cv.drawn=true;withArt(needs(o,false),()=>{ctx=cv.getContext('2d');ctx.lineCap=ctx.lineJoin='round';ctx.clearRect(0,0,cv.width,cv.height);let near=$('cutZoom')?.getAttribute('aria-pressed')==='true',z=near?6.7:3.35;at(576,near?752:504,0,()=>portrait(o),z,z)})}
function setHair(reset){snapshot();s.hairPaint??={};if(reset)delete s.hairPaint[s.heads];else s.hairPaint[s.heads]=hairInput();store();modal.close();refresh()}
function safePaint(o,a){
a.paint={};a.hairPaint={}
for(let [k,work]of Object.entries(o.paint||{})){
let [kind,id]=k.split(':');if(!wear.includes(kind)||!/^\d{1,2}$/.test(id)||+id>=countFor(kind)||!Array.isArray(work))continue
a.paint[k]=work.slice(0,150).filter(t=>Array.isArray(t)&&t.length===5&&[0,1,2,3,4,5,6,7,8].includes(t[0])&&t.slice(1,4).every(v=>Number.isFinite(v)&&v>=0&&v<=1)&&t[3]>.001&&validHex(t[4]))}
for(let [k,v] of Object.entries(o.hairPaint||{}))if(/^\d{1,2}$/.test(k)&&+k<33&&v&&validHex(v.color)&&[0,1,2,3,4].includes(v.mode)&&Number.isInteger(v.mix)&&v.mix>=0&&v.mix<=100&&Number.isInteger(v.vol)&&v.vol>=96&&v.vol<=109){a.hairPaint[k]={mode:v.mode,mix:v.mix,color:v.color,vol:v.vol};for(let f of ['bangs','sides','grain','glow'])if(Number.isInteger(v[f])&&(['bangs','sides'].includes(f)?v[f]>=-1&&v[f]<33:v[f]>=0&&v[f]<=100))a.hairPaint[k][f]=v[f]}
}
let draftRoom=null,focusObj=-1
const furnitureNames=['딸기 의자','리본 화장대','보랏빛 옷장','찻상','레이스 조명','드레스 마네킹','금빛 촛대','재봉틀','곰 인형','장미 화병','선물 상자','보물 가방','마이크','스피커','별 풍선','흔들목마','꽃바구니','오르골','전신 거울','반려동물 침대']
function sceneProps(o,w,h,front){
for(let el of o.objects||[]){
if(!!el.front!==front)continue
let a=furnishings[el.i];if(!a)continue
let scale=Math.min(w,h)*el.scale/100/Math.max(a.width,a.height),fw=scale*a.width,fh=scale*a.height
at(el.x*w,el.y*h,0,()=>{soft(0,fh*.48,fw*.58,fh*.078,'#66241b',.34);ctx.drawImage(a,-fw/2,-fh/2,fw,fh)},el.flip?-1:1,1)}}
function roomDesign(){
draftRoom=clone(s);draftRoom.objects??=[];focusObj=draftRoom.objects.length-1
pop('나의 방 꾸미기','<canvas id="design" width="960" height="670" aria-label="소품을 드래그해 옮기세요"></canvas><div class="propRow">'+furnitureNames.map((name,i)=>'<button onclick="addProp('+i+')" title="'+name+'"><img src="'+artUrl(furnishings[i].path)+'" alt="'+name+'"></button>').join('')+'</div><div class="line"><button onclick="changeProp(\'smaller\')">작게</button><button onclick="changeProp(\'larger\')">크게</button><button onclick="changeProp(\'flip\')">반전</button><button id="depth" onclick="changeProp(\'depth\')">앞뒤</button><button onclick="changeProp(\'delete\')">빼기</button><button class="selected" onclick="commitRoom()">방 적용</button></div><p id="designHint">소품을 고르고 손가락으로 옮겨 보세요.</p>')
let cv=$('design'),grab=null;cv.width=Math.round(670*scene.width/scene.height)
cv.onpointerdown=e=>{
let arr=draftRoom.objects,x=e.offsetX/cv.clientWidth,y=e.offsetY/cv.clientHeight
let order=arr.map((o,i)=>i).reverse().sort((a,b)=>Number(arr[b].front)-Number(arr[a].front))
focusObj=order.find(i=>{let p=arr[i],a=furnishings[p.i],max=Math.max(a.width,a.height),r=p.scale*Math.min(cv.width,cv.height)/200;return Math.abs(p.x-x)*cv.width<r*a.width/max+10&&Math.abs(p.y-y)*cv.height<r*a.height/max+10})??-1
if(focusObj>=0){let p=arr[focusObj];grab=[e.pointerId,p.x-x,p.y-y];cv.setPointerCapture(e.pointerId)}paintRoom()}
cv.onpointermove=e=>{if(!grab||grab[0]!==e.pointerId||focusObj<0)return;let p=draftRoom.objects[focusObj];p.x=clamp(e.offsetX/cv.clientWidth+grab[1]);p.y=clamp(e.offsetY/cv.clientHeight+grab[2]);paintRoom()}
cv.onlostpointercapture=cv.onpointerup=cv.onpointercancel=()=>grab=null
paintRoom()}
function addProp(i){if(draftRoom.objects.length>=14){$('designHint').textContent='소품은 14개까지 놓을 수 있어요.';return}
focusObj=draftRoom.objects.push({i,x:draftRoom.objects.length%2?.8:.2,y:.76,scale:24,front:false,flip:false})-1;paintRoom()}
function changeProp(action){let p=draftRoom.objects[focusObj];if(!p)return
if(action==='delete'){draftRoom.objects.splice(focusObj,1);focusObj--}
if(action==='smaller')p.scale=Math.max(7,p.scale-3)
if(action==='larger')p.scale=Math.min(52,p.scale+3)
if(action==='depth')p.front=!p.front
if(action==='flip')p.flip=!p.flip
paintRoom()}
function paintRoom(){withArt(needs(draftRoom),drawRoom)}
function drawRoom(){
let cv=$('design');if(!cv||!draftRoom)return;paintLook(cv,draftRoom)
let p=draftRoom.objects[focusObj];if(!p)return
let r=Math.min(cv.width,cv.height)*p.scale/100
ctx.save();ctx.lineWidth=3;ctx.strokeStyle='#bc345c';ctx.setLineDash([6,4]);ctx.strokeRect(p.x*cv.width-r/2,p.y*cv.height-r/2,r,r);ctx.restore()
$('depth').textContent=p.front?'뒤로':'앞으로'
$('designHint').textContent=furnitureNames[p.i]+' · '+draftRoom.objects.length+' / 14'}
function commitRoom(){snapshot();s.objects=draftRoom.objects;draftRoom=null;modal.close();fitLens('all');store()}
function validateProps(o){return Array.isArray(o.objects)?o.objects.slice(0,14).filter(p=>p&&Number.isInteger(p.i)&&p.i>=0&&p.i<20&&[p.x,p.y].every(t=>Number.isFinite(t)&&t>=0&&t<=1)&&Number.isInteger(p.scale)&&p.scale>=7&&p.scale<=52).map(({i,x,y,scale,front,flip})=>({i,x,y,scale,front:!!front,flip:!!flip})):[]}
function seasonal(){
let season=Math.floor((new Date(Date.now()+9*3600000).getUTCMonth()+10)%12/3)
let title=['벚꽃 피크닉','바다 콘서트','단풍 찻집','눈꽃 파티'][season]
pop(title,'<p>계절 소품과 배경 효과로 지금 입은 옷을 꾸며 볼까요?</p><button class="accent" onclick="applySeason('+season+')">계절 꾸미기</button>')}
function applySeason(i){play();snapshot();s.weather=[1,4,7,2][i];s.timeOfDay=[1,0,2,3][i]
s.objects??=[];let j=[16,14,3,10][i];if(!s.objects.some(v=>v.i===j)&&s.objects.length<14)s.objects.push({i:j,x:.2,y:.79,scale:25,flip:false,front:false})
store();go('room')}

const shadesList=['빨강','주황','노랑','초록','하늘','파랑','보라','분홍','아이보리','어두운색']
const stylesList=['일상복','공주풍','무대 의상','발랄한 운동화','리본 구두','부츠','헤어 장식','모자','안경','가방','동물 친구','장신구','장갑·양말','날개·마법봉','머리 모양']
const searchKeys=()=>[...Object.keys(itemNames),'heads']
const styleOf={gown:1,idol:2,boots:5,hats:6,band:6,barrette:6,crown:6,bonnet:7,glass:8,shades:8,bag:9,pet:10,plush:10,animal:10,earring:11,necklace:11,bracelet:11,watch:11,mic:11,glove:12,socks:12,tights:12,wings:13,wand:13,heads:14}
// 아이템마다 어느 색 묶음인지 미리 재어 둔 값(shadesList 순서). 그림을 바꾸거나 늘리면 이 줄도 다시 만들어야 합니다
const searchTints={'day':'00501011012818112811','skirts':'09058719150167108111','coats':'18001117118181012110','hats':'01101182011101181108','idol':'18079028712680718121','gown':'71811098018117481891','shoes':'01011111111121011111','tops':'18018180088181280108','pants':'80171880710818121870','glass':'110101081818098181711001821889','bag':'018181801112180810102101511027','bonnet':'119708120111897502170110181511','earring':'712276147278427684721111711171','necklace':'112276147278427684721111711171','crown':'11111111118888888888','bracelet':'11111111118888888872','barrette':'111111111188827684721111111111','band':'758276147275427614727531771472','watch':'11111111111682761102','mic':'11211111111882781802','wand':'111111111288827884781111111111','shades':'78817684787881818179','pet':'81811111818011108081','plush':'81811111818011108081','animal':'81811111818011108081','wings':'81881121818811882108','glove':'11111171198765247189','socks':'10000100111011021010','tights':'10080180181005013018','boots':'07182091710509871020','heads':'111111111111111111111111111111'}
let searchWord='',searchList=[],queryOpts=[-1,-1,-1],catalogPage=0
function inventory(){
if(searchList.length)return
for(let k of searchKeys())for(let i=0;i<countFor(k);i++){
let color=+(searchTints[k]?.[i]??8),style=k==='shoes'?[2,4,7,9,14,15,17].includes(i)?3:[5,11].includes(i)?5:4:styleOf[k]||0
let themes=k==='day'?[0]:k==='gown'?[1]:k==='idol'?[2]:[0,1,2]
searchList.push({color,k,i,style,themes,name:itemTitle(k,i)})}}
function finder(page=0){
// 검색은 목록 데이터만 사용하고 화면의 썸네일만 요청합니다.
inventory();catalogPage=page;let lists=[shadesList,names,stylesList]
let found=searchList.filter(v=>(v.name+labels[v.k]).replaceAll(' ','').includes(searchWord.replaceAll(' ',''))&&(queryOpts[0]<0||v.color===queryOpts[0])&&(queryOpts[1]<0||v.themes.includes(queryOpts[1]))&&(queryOpts[2]<0||v.style===queryOpts[2]))
let part=found.slice(page*12,page*12+12)
pop('옷장 둘러보기 · '+found.length,'<form class="line" id="findForm"><input type="search" id="findName" maxlength="28" aria-label="이름 검색" placeholder="딸기, 장미, 운동화…"><button class="accent" type="submit">검색</button></form><div class="line">'+lists.map((opts,j)=>'<select aria-label="'+['색상','테마','스타일'][j]+'" onchange="queryOpts['+j+']=+this.value;finder()"><option value="-1">모든 '+['색상','테마','스타일'][j]+'</option>'+opts.map((n,i)=>'<option value="'+i+'" '+(queryOpts[j]===i?'selected':'')+'>'+n+'</option>').join('')+'</select>').join('')+'<button onclick="queryOpts=[-1,-1,-1];searchWord=String();finder()">필터 초기화</button></div><div class="shelf">'+part.map(v=>'<button><canvas></canvas>'+v.name+'</button>').join('')+'</div>'+(part.length?'':'<p>이 조합에 맞는 옷이 없어요. 필터를 바꿔 보세요.</p>')+'<div class="line">'+(page?'<button onclick="finder(catalogPage-1)">이전</button>':'')+(found.length>(page+1)*12?'<button onclick="finder(catalogPage+1)">다음</button>':'')+'</div><small>원래 색을 기준으로 찾아요. 공용 아이템은 세 테마에 모두 보여요.</small>')
$('findName').value=searchWord;$('findForm').onsubmit=e=>{e.preventDefault();searchWord=$('findName').value.trim();finder()};modal.querySelectorAll('.shelf button').forEach((b,i)=>{let v=part[i];previewLater(b.firstChild,v.k,v.i);b.onclick=()=>{play();favoritesOnly=false;go(v.k);if(s[v.k]!==v.i||!equipped(s,v.k))choose(v.i)}})}
function clearNew(k){try{let prev=JSON.parse(localStorage[previewMode?'newTest':'newLive']||'[]');if(Array.isArray(prev)&&!prev.includes(k))localStorage[previewMode?'newTest':'newLive']=JSON.stringify([...prev,k])}catch{}}
function isNew(k){if(![...jewelKeys,...legwear].includes(k))return false;try{return !JSON.parse(localStorage[previewMode?'newTest':'newLive']||'[]').includes(k)}catch{return false}}

async function boot(){
function recoverWardrobe(data){
let errors=0
let read=(o,i)=>{try{let a=validateLook(o);if(i!=null&&a.theme!==i)throw Error();return a}catch{errors++;return i==null?null:fresh(i)}}
let outfits=[0,1,2].map(i=>read(data.looks[i],i)),album=data.book.map(o=>read(o)).filter(Boolean)
return {outfits,album,errors}}
if(usedBackup)note(existed?'예비 저장본에서 복원했어요.':'저장 파일을 읽지 못했어요. 앨범에서 백업을 불러와 주세요.')
for(let key of liked)if(/^glitter\d+$/.test(key))liked.delete(key)
recently=recently.filter(k=>!/^glitter\d+$/.test(k))
if(existed){let result=recoverWardrobe({looks,book});if(result.errors){try{localStorage[previewMode?'ribbonRescueDev':'ribbonRescue']=JSON.stringify({looks,book,theme})}catch{}note('읽을 수 없는 코디 '+result.errors+'개를 제외하고 불러왔어요.')}
looks=result.outfits;book=result.album;s=looks[theme];cat=s.suit||'tops'}
$('enter').textContent='옷장 준비 중…'
// 첫 화면 그림까지 받고 여는데, 그것이 늦으면 기다리지 않습니다
let irisReady=decode(ART+'silk82-10.webp').catch(()=>decode('art/iris61.png')).then(im=>irisMaster=im).catch(()=>null)
let cover=decode(ART+(innerWidth/innerHeight>1.1?'cover':'portrait')+'.webp').catch(()=>{}),jobs=[14,13,12,0].map(i=>decode(pictures[i])),arts=needs(s).map(im=>fetchArt(im))
loadingSteps([...jobs,...arts,cover])
stampImgs=await Promise.all(jobs)
await Promise.all([...arts,irisReady])
await Promise.race([cover,new Promise(r=>setTimeout(r,2500))])
refresh();readyHome();openCloset();blinkNext();installOffline();if(new URLSearchParams(location.search).get('collection')==='8')showRunway();new ResizeObserver(redraw).observe($('stage'));window.ready=true;restInBackground();let sample=new URLSearchParams(location.search).get('hair');if(new URLSearchParams(location.search).has('fitting'))dressRoom84();else if(sample&&+sample>=1&&+sample<=30&&Number.isInteger(+sample))compareHair(+sample-1);else if(new URLSearchParams(location.search).get('review')==='hats')tryHats()}
// 시작 로딩 화면: 실제로 받은 그림 수만큼 막대가 찹니다
const loadTips=['옷을 누르면 바로 갈아입어요','머리와 얼굴도 마음대로 바꿔 보세요','마음에 드는 옷은 하트로 모아 두세요','두 손가락으로 캐릭터를 크게 볼 수 있어요','코디 저장을 누르면 앨범에 담겨요','색상표로 나만의 색을 만들 수 있어요']
function loadingSteps(list){
if(!$('loading'))return
$('loadTip').textContent=loadTips[Math.random()*loadTips.length|0]
let n=0,step=()=>{let box=$('loadFill');if(!box)return;let part=Math.round(++n/list.length*100);box.style.width=Math.max(7,part)+'%';$('loadNum').textContent=part+'%';$('loadWord').textContent=part>=100?'다 됐어요':part>60?'예쁜 옷을 꺼내고 있어요':'옷장을 열고 있어요'}
for(let job of list)Promise.resolve(job).then(step,step)}
function openCloset(){
let box=$('loading');if(!box)return
box.inert=true;if(calm()){box.remove();return}
box.style.pointerEvents='none';box.animate([{opacity:1},{opacity:0}],{duration:420,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>box.remove()
setTimeout(()=>box.remove(),700)}
// 옷장 바로가기 및 터치 화면용 보기 설정
Object.assign(toolArt,{
air:'M2 8h11a3 3 0 1 0-3-3M4 12h15a2.7 2.7 0 1 0-2.7-2.7M2 16h11a3 3 0 1 1-3 3',tiles:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
large:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2zM8 12h8M12 8v8',
bookmark:'M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4zM9 9h6m-3-3v6',
originalColor:'M4 11a8 8 0 1 1 2 7M4 5v6h6',
hairLab:'M5 4a3 3 0 1 0 .01 0M5 14a3 3 0 1 0 .01 0M8 9l12 10M8 15L20 5',
studio:'M4 18l1-4L16 3l5 5-11 11-6 1zM13 6l5 5',
unequip:'M5 5l14 14M5 19L19 5',myCloset:'M4 21V3h16v18M12 3v18M9 11v2M15 11v2M3 21h18',
next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7'
})
function shelfSize(){
let btn=$('density')
$('grid').classList.toggle('bigTiles',!!prefs.bigTiles)
btn.innerHTML=glyph(prefs.bigTiles?'tiles':'large')
btn.setAttribute('aria-pressed',!!prefs.bigTiles)
btn.title=prefs.bigTiles?'여러 개 보기':'아이템 크게 보기'
btn.setAttribute('aria-label',btn.title)
}
function switchSize(){
let grid=$('grid'),item=Array.from(grid.querySelectorAll('.tile')).find(t=>t.offsetTop>=grid.scrollTop-2)
prefs.bigTiles=!prefs.bigTiles;savePrefs();shelfSize()
if(item)grid.scrollTop=item.offsetTop-3
paintSome()
}
function shelfScroll(){
let el=$('sub'),max=el.scrollWidth-el.clientWidth
$('prevCat').hidden=el.scrollLeft<2
$('nextCat').hidden=max-el.scrollLeft<2
}
function shelfStep(dir){let sub=$('sub');sub.scrollLeft+=dir*sub.clientWidth*.73;shelfScroll()}
function hairWindLabel(){
let btn=$('hairWind')
if(!btn)return
btn.hidden=cat!=='heads';if(btn.hidden)return
let off=calm()||!prefOn('breeze')||windTired
let label=off?'바람 끔':prefs.strongWind?'강풍':'산들'
if(btn.dataset.label===label)return
btn.dataset.label=label;btn.innerHTML=glyph('air')+'<span>'+label+'</span>'
btn.setAttribute('aria-label','머리 바람 세기 · '+label)
btn.title='머리 바람 세기 · '+label
btn.classList.toggle('active',!off)
}
function cycleHairWind(){
if(calm()){note('설정에서 절전과 움직임 줄이기를 끄면 바람을 켤 수 있어요');return}
if(windTired||!prefOn('breeze')){prefs.breeze=true;prefs.strongWind=false}
else if(!prefs.strongWind)prefs.strongWind=true
else{prefs.breeze=false;prefs.strongWind=false}
windTired=false;windGap=42;windCount=0;savePrefs();hairWindLabel();wakeWind()
note(!prefs.breeze?'바람을 껐어요':prefs.strongWind?'머리끝이 더 크게 흔들려요':'산들바람이 불어요')
}
function prepareShelf(){
let btn=document.createElement('button');btn.id='hairWind';btn.className='pill';btn.hidden=true;btn.onclick=cycleHairWind
$('resetShortcut').after(btn)
$('findNow').innerHTML=glyph('search')
$('again').innerHTML=art(9)+'다시'
$('save').innerHTML=glyph('bookmark')+'코디 저장'
$('prevCat').innerHTML=glyph('prev')
$('nextCat').innerHTML=glyph('next')
$('sub').addEventListener('scroll',shelfScroll,{passive:true})
new ResizeObserver(()=>{let el=$('sub'),rail=$('subRail');rail.classList.toggle('paged',el.scrollWidth>rail.clientWidth+2);shelfScroll()}).observe($('subRail'))
}
function shiftHistory(){if($('again'))$('again').hidden=!undoForward.length}

scene.addEventListener('pointerdown',follow94,{passive:true})
prepareShelf()
boot().catch(e=>{$('loading')?.remove();$('enter').disabled=false;$('enter').textContent='다시 불러오기';$('enter').onclick=()=>location.reload();note('불러오기 오류 '+e.message);console.error(e)})
