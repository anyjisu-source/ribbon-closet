// 그림 불러오기: 화면에 필요한 그림을 먼저, 나머지는 조용히 나중에 받습니다.
// 그림을 교체할 때는 art/v4 안의 같은 이름 파일을 바꾸고 폴더 이름(v5 …)과 ART를 함께 올리세요.
const ART='art/v4/',ART_SCALE=3,HEAD_SCALE=4,HEAD_PAD=8
const artUrl=path=>ART+path+'.webp'
const allArt=[]
// 새로 그린 그림은 다른 이름으로 넣어, 이미 설치한 기기에서도 새 그림이 보이게 합니다
// 아래 폴더는 전부 새 그림(번호 뒤에 b)입니다. 한 장만 다시 바꿀 때는 이 목록 대신 파일 이름 규칙을 따로 두세요
const redrawn=new Set(['day','gown','idol','tops','skirts','pants','coats','room','roomthumb','hats','shoes','boots'])
// 머리는 0~19번만 b. 20~29번은 처음부터 새 원화라 그대로입니다
function lazyArt(path){let [folder,n]=path.split('/');if(redrawn.has(folder)||folder==='heads'&&+n<20)path+='b';let im=new Image();im.path=path;im.ok=false;allArt.push(im);return im}
const artSet=(folder,n)=>Array.from({length:n},(_,i)=>lazyArt(folder+'/'+i))
const img={room:artSet('room',30),roomThumb:artSet('roomthumb',30)}
for(let k of ['heads','day','gown','idol','tops','skirts','pants','coats','hats','shoes','frames'])img[k]=artSet(k,k==='heads'||k==='frames'?30:20)
img.headback=Array.from({length:10},(_,i)=>lazyArt('headback/'+(i+20)))
for(let i=0;i<3;i++){
 img.shoes.push(lazyArt('runway-shoe'+i))
 let locks=lazyArt('couture'+(i+3))
 img.heads.push(locks);img.headback.push(locks)
 img[['day','gown','idol'][i]].push(lazyArt('couture'+i),lazyArt('season83-'+i))
}
const bootImages=artSet('boots',20),bonnets=artSet('hat',30),pets=artSet('pet',20),purses=artSet('purse',30),furnishings=artSet('prop',20),wingImages=artSet('wing',20)
// 장신구 그림. ink는 색상표로 물들일 자리를 표시한 그림(한 칸 128px, 가로 10칸)입니다
const jewelArt={},jewelInks={};for(let [k,n] of Object.entries({crown:20,band:30,barrette:30,earring:30,necklace:30,bracelet:20,watch:20,mic:20})){jewelArt[k]=artSet(k,n);jewelInks[k]=lazyArt(k+'/ink')}
// 팔: 편 손, 가방을 쥔 손, 마법봉을 쥔 손 (모두 화면 오른쪽 팔 방향)
const pictures=Array.from({length:16},(_,i)=>artUrl('icon/'+i))
// 머리 원화가 원래 판에서 놓여 있던 자리(눈 위치를 맞추는 기준점)
const headSpot=[[36,38],[295,42],[556,44],[823,38],[31,325],[307,309],[578,316],[857,326],[34,592],[290,596],[556,595],[819,593],[34,866],[293,861],[575,863],[834,864],[24,1140],[286,1126],[575,1139],[836,1135]]
const BLANK='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
let totalLoaded=0
// 지금 화면에 필요한 그림(urgent)을 받는 동안에는 뒤에서 받던 것을 잠시 멈춥니다
const urgent=new Set()
function fetchArt(im,later=false){
if(im.ok||im.lost&&Date.now()<im.retryAfter)return Promise.resolve(im)
if(!later)urgent.add(im)
return im.job??=new Promise(done=>{
let tries=0,finish=()=>{
let recovered=im.lost
im.lost=false;im.ok=true;urgent.delete(im);im.job=null;totalLoaded++
if(recovered){layers.clear();layers.bytes=0;dyed.clear();dyed.bytes=0;scheduleArtRefresh()}
done(im)}
im.onload=finish
im.onerror=()=>{
if(im.sheet){im.lost=true;im.retryAfter=Date.now()+30000;im.job=null;urgent.delete(im);done(im);return}
if(++tries<3){setTimeout(()=>{im.src=artUrl(im.path)+'?again='+tries},450*tries*tries);return}
im.onerror=null
im.onload=()=>{urgent.delete(im);im.lost=true;im.ok=im.warm=false;im.job=null;im.retryAfter=Date.now()+4000;done(im)}
im.src=BLANK;if(typeof note==='function')note('그림을 불러오지 못했어요. 인터넷 연결을 확인해 주세요.')}
im.fetchPriority=later===true?'low':'high';im.src=artUrl(im.path)+(im.lost?"?retry="+Date.now():"")})}
// 압축된 그림을 푸는 일은 화면을 멈추지 않는 곳에서 미리 해 둡니다
function warmArt(im){return im.warm?Promise.resolve(im):fetchArt(im).then(()=>im.decode().catch(()=>{})).then(()=>{im.warm=im.ok;return im})}
let recoveryFrame=0
function scheduleArtRefresh(){
if(!recoveryFrame)recoveryFrame=requestAnimationFrame(()=>{recoveryFrame=0;if(window.ready){if($('edits')||modal.open)redraw();else{let top=$('grid').scrollTop;refresh();$('grid').scrollTop=top}}})}
window.addEventListener('online',async()=>{
let queue=allArt.filter(im=>im.lost)
for(let im of queue)im.retryAfter=0
async function retry(){while(queue.length)await fetchArt(queue.shift(),true)}
await Promise.all([retry(),retry(),retry(),retry()])})
// list가 모두 준비되면 fn 실행. 이미 준비돼 있으면 그 자리에서 바로 실행하고 true를 돌려줍니다
function withArt(list,fn){
let miss=list.filter(im=>im&&!im.ok);if(!miss.length){fn();return true}
Promise.all(miss.map(im=>fetchArt(im))).then(fn);return false}
function artOf(k){return {bag:purses,bonnet:bonnets,glass:img.frames,shades:img.frames,boots:bootImages,plush:pets,pet:pets,animal:pets,wings:wingImages}[k]||jewelArt[k]||img[k]||[]}
const armKind=(o,d)=>d===1?o.wand>=0?'wand':'open':o.bag>=0||o.plush>=0?'bag':'open'
// 코디 하나를 그리는 데 필요한 그림 목록
const coutureSheets=[0,1,2,3].map(i=>lazyArt('redo'+i)),coutureCells=[]
;[[0,3,21],[1,2,4,5,6,7,8,9,10],[11,12,13,14,15,16,17,18,19],[20,22,23,24,25,26,27,28,29]].forEach((ids,page)=>ids.forEach((id,n)=>coutureCells[id]={im:coutureSheets[page],n,rows:ids.length/3}))
const silkPages=Array.from({length:10},(_,i)=>lazyArt('silk82-'+i))
const freshPage=i=>i>=0&&i<30&&!prefs.classicHair?silkPages[Math.floor(i/3)]:null
const textile94=lazyArt('textile94')
const fiberArt=lazyArt("fiber616")
// 앞·뒤를 한 장에 보관하고 선택한 헤어만 읽습니다. 원화가 없으면 기존 레이어로 합성합니다.
const hdStyles=new Map()
function hairSheet(id){
let im=hdStyles.get(id)
if(!im){
im=new Image();im.path='hair620/'+id;im.sheet=true
}
hdStyles.delete(id);hdStyles.set(id,im)
if(hdStyles.size>3)hdStyles.delete(hdStyles.keys().next().value)
return im
}
const editions84=Object.fromEntries(['day','gown','idol'].map((key,n)=>[key,{0:lazyArt('ribbon84-'+n),2:lazyArt('ribbon84-'+(n+3))}]))
const fittings85=[['day',1],['gown',1],['idol',1],['shoes',0],['bonnet',7],['bonnet',11],['barrette',0],['crown',6],['shoes',10]]
fittings85.forEach(([key,index],id)=>{(editions84[key]??={})[index]=lazyArt('satin85-'+id)})
const bloom95=[...[3,4,5,6].flatMap(i=>['day','gown','idol'].map(k=>[k,i])),['shoes',1],['shoes',2],['bonnet',0],['bonnet',1],['bag',0],['bag',3]]
bloom95.forEach(([k,i],id)=>{(editions84[k]??={})[i]=lazyArt('bloom95-'+id)})
function fabricImage(k,i){
 let im=editions84[k]?.[i]
 return !prefs.classicDress&&im?.ok?im:artOf(k)[i]
}
function needs(o,scene=true){
let a=[img.heads[o.heads],fiberArt,...(prefs.light||prefs.classicDress?[]:[textile94])],mix=o.hairPaint?.[o.heads],add=(k,i)=>{if(!prefs.classicDress&&editions84[k]?.[i])a.push(editions84[k][i]);if(i>=0&&artOf(k)[i])a.push(artOf(k)[i]);if(k==='heads'&&freshPage(i))a.push(freshPage(i));else if(k==='heads'&&coutureCells[i]&&!prefs.light&&!navigator.connection?.saveData)a.push(coutureCells[i].im);if(k==='heads'&&i>=20)a.push(img.headback[i-20])}
if(!freshPage(o.heads)&&o.heads<30&&scene&&prefs.hd&&!prefs.light&&!navigator.connection?.saveData&&!mix&&!o.tint?.['heads:'+o.heads])a.push(hairSheet(o.heads))
add('heads',o.heads);add('heads',mix?.bangs);add('heads',mix?.sides)
if(scene){a.push(img.room[o.room]);for(let p of o.objects||[])a.push(furnishings[p.i])}
if(o.suit)add(o.suit,o[o.suit]);else{add('tops',o.tops);add(o.bottom,o[o.bottom])}
if(o.boots>=0)add('boots',o.boots);else add('shoes',o.shoes)
for(let k of ['coats','hats','bonnet','glass','shades','bag','plush','pet','animal','wings'])add(k,o[k])
for(let k in jewelArt)if(o[k]>=0){add(k,o[k]);if(colorOf(o,k))a.push(jewelInks[k])}
return [...new Set(a)]}
// 남은 그림: 지금 테마의 옷 → 머리·신발 → 나머지 순서로 4개씩 받습니다
async function restInBackground(){
if(navigator.connection?.saveData){offlineLabel='데이터 절약 중 · 선택한 그림만 받아요';return}
let t=theme,first=[...img[dresses[t]],...img.heads,...img.shoes,...img.roomThumb],queue=[...new Set([...first,...img.room.slice(t*10,t*10+10),...allArt])]
let worker=async()=>{while(queue.length){while(urgent.size)await new Promise(r=>setTimeout(r,120));let im=queue.shift();if(im&&!im.ok)await fetchArt(im,true)}}
await Promise.all([worker(),worker(),worker(),worker()]);keepOffline()}
function loadAll(){return Promise.all(allArt.map(im=>fetchArt(im)))}
// 받은 그림을 기기에 보관해 인터넷 없이도 열리게 합니다
async function keepOffline(){
if(previewMode||!('caches'in window)||!navigator.serviceWorker)return
try{await navigator.serviceWorker.ready;let c=await caches.open('ribbon-art-v4'),paths=[...allArt.map(im=>artUrl(im.path)),...pictures,...soundFiles()],n=0
// 예전 버전에서 받아 둔 음원과 그림은 지웁니다
let keep=new Set(paths.map(p=>new URL(p,location.href).href));for(let r of await c.keys())if(!keep.has(r.url)&&!r.url.includes('/art/v4/hair620/'))await c.delete(r)
for(let p of paths){let url=new URL(p,location.href).href;if(!await c.match(url))await c.add(url);offlineLabel='그림 보관 중 '+Math.round(++n/paths.length*100)+'%'}
offlineLabel='준비 완료 · 인터넷 없이도 열려요'}catch(e){offlineLabel=e.name==='QuotaExceededError'?'저장 공간이 부족해요':'오프라인 준비 실패 · 연결 후 다시 열어 주세요'}}
