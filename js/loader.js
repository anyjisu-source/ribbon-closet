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
const boxes96=[[[0,0,478,483],[548,0,522,487],[1096,0,481,480],[0,548,481,504],[548,548,521,505],[1096,548,479,507]],[[0,0,483,489],[548,0,503,492],[1096,0,449,486],[0,548,493,493],[548,548,507,489],[1096,548,487,484]],[[0,0,496,504],[548,0,513,497],[1096,0,472,504],[0,548,500,513],[548,548,520,509],[1096,548,476,501]],[[0,0,491,482],[548,0,509,488],[1096,0,472,489],[0,548,489,496],[548,548,501,498],[1096,548,487,503]],[[0,0,496,491],[548,0,504,487],[1096,0,497,491],[0,548,498,503],[548,548,506,502],[1096,548,501,498]],[[0,0,488,489],[548,0,516,503],[1096,0,479,492],[0,548,497,495],[548,548,516,501],[1096,548,485,485]],[[0,0,479,486],[548,0,511,491],[1096,0,482,477],[0,548,482,497],[548,548,506,497],[1096,548,475,487]],[[0,0,475,485],[548,0,491,489],[1096,0,466,484],[0,548,476,484],[548,548,498,490],[1096,548,463,486]],[[0,0,211,297],[350,0,200,297],[700,0,189,298],[1050,0,210,297],[0,350,207,298],[350,350,247,300],[700,350,232,297],[1050,350,239,303],[0,700,221,297],[350,700,232,298],[700,700,242,298],[1050,700,219,296],[0,1050,225,298],[350,1050,217,296],[700,1050,250,300],[1050,1050,219,297]],[[0,0,201,299],[350,0,205,300],[700,0,216,300],[1050,0,172,301],[0,350,199,301],[350,350,163,301],[700,350,208,302],[1050,350,161,301],[0,700,189,302],[350,700,193,302],[700,700,200,302],[1050,700,229,303],[0,1050,193,302],[350,1050,224,302],[700,1050,194,302],[1050,1050,227,302]],[[0,0,178,295],[350,0,239,296],[700,0,194,297],[1050,0,196,298],[0,350,203,297],[350,350,208,297],[700,350,213,296],[1050,350,294,194],[0,700,299,234],[350,700,306,248],[700,700,294,244],[1050,700,314,235],[0,1050,282,254],[350,1050,314,249],[700,1050,300,252],[1050,1050,304,243]],[[0,0,291,239],[350,0,294,222],[700,0,289,247],[1050,0,305,224],[0,350,306,223],[350,350,294,238],[700,350,297,289],[1050,350,307,215],[0,700,260,304],[350,700,309,216],[700,700,306,235],[1050,700,304,224],[0,1050,302,176],[350,1050,295,265],[700,1050,303,215],[1050,1050,300,245]],[[0,0,274,298],[350,0,293,304],[700,0,300,301],[1050,0,289,303],[0,350,296,297],[350,350,295,301],[700,350,297,300],[1050,350,281,304],[0,700,305,297],[350,700,287,304],[700,700,295,302],[1050,700,289,301],[0,1050,274,300],[350,1050,296,299],[700,1050,297,298],[1050,1050,296,295]],[[0,0,277,296],[350,0,285,296],[700,0,290,295],[1050,0,275,291],[0,350,289,290],[350,350,251,291],[700,350,297,291],[1050,350,301,286],[0,700,298,279],[350,700,293,292],[700,700,200,303],[1050,700,279,299],[0,1050,288,292],[350,1050,293,289],[700,1050,307,211],[1050,1050,292,283]],[[0,0,291,248],[350,0,301,252],[700,0,299,252],[1050,0,294,251],[0,350,296,245],[350,350,301,248],[700,350,299,246],[1050,350,300,250],[0,700,299,246],[350,700,303,244],[700,700,299,242],[1050,700,296,238],[0,1050,296,252],[350,1050,301,248],[700,1050,297,254],[1050,1050,301,242]],[[0,0,302,241],[350,0,301,255],[700,0,296,261],[1050,0,297,254],[0,350,304,229],[350,350,309,224],[700,350,307,226],[1050,350,306,217],[0,700,303,239],[350,700,303,239],[700,700,306,238],[1050,700,309,228],[0,1050,305,229],[350,1050,306,230],[700,1050,308,230],[1050,1050,307,229]],[[0,0,299,235],[350,0,301,235],[700,0,308,235],[1050,0,300,233],[0,350,305,234],[350,350,307,234],[700,350,309,235],[1050,350,305,233],[0,700,297,299],[350,700,290,300],[700,700,314,228],[1050,700,291,301],[0,1050,262,297],[350,1050,272,298],[700,1050,283,300],[1050,1050,304,204]],[[0,0,251,294],[350,0,308,288],[700,0,254,295],[1050,0,299,219],[0,350,299,296],[350,350,311,208],[700,350,304,298],[1050,350,290,298],[0,700,252,305],[350,700,293,303],[700,700,313,235],[1050,700,281,303],[0,1050,297,246],[350,1050,313,247],[700,1050,304,274],[1050,1050,308,247]],[[0,0,288,294],[350,0,308,221],[700,0,300,273],[1050,0,304,223],[0,350,297,255],[350,350,310,231],[700,350,313,236],[1050,350,299,264],[0,700,306,235],[350,700,302,295],[700,700,319,232],[1050,700,300,228],[0,1050,301,260],[350,1050,309,242],[700,1050,303,283],[1050,1050,315,230]],[[0,0,291,243],[350,0,292,255],[700,0,295,239],[1050,0,299,210],[0,350,293,262],[350,350,292,278],[700,350,301,283],[1050,350,287,302],[0,700,286,291],[350,700,299,239],[700,700,281,298],[1050,700,300,259],[0,1050,295,272],[350,1050,279,283],[700,1050,297,271],[1050,1050,301,260]],[[0,0,390,513]]]
const collection96=[...Array.from({length:15},(_,n)=>['day','gown','idol'].map(k=>[k,n+7])).flat(),...[["shoes",3],["shoes",4],["shoes",5],["shoes",6],["shoes",7],["shoes",8],["shoes",9],["shoes",11],["shoes",12],["shoes",13],["shoes",14],["shoes",15],["shoes",16],["shoes",17],["shoes",18],["shoes",19],["shoes",20],["shoes",21],["shoes",22],["boots",0],["boots",1],["boots",2],["boots",3],["boots",4],["boots",5],["boots",6],["boots",7],["boots",8],["boots",9],["boots",10],["boots",11],["boots",12],["boots",13],["boots",14],["boots",15],["boots",16],["boots",17],["boots",18],["boots",19],["bonnet",2],["bonnet",3],["bonnet",4],["bonnet",5],["bonnet",6],["bonnet",8],["bonnet",9],["bonnet",10],["bonnet",12],["bonnet",13],["bonnet",14],["bonnet",15],["bonnet",16],["bonnet",17],["bonnet",18],["bonnet",19],["bonnet",20],["bonnet",21],["bonnet",22],["bonnet",23],["bonnet",24],["bonnet",25],["bonnet",26],["bonnet",27],["bonnet",28],["bonnet",29],["bag",1],["bag",2],["bag",4],["bag",5],["bag",6],["bag",7],["bag",8],["bag",9],["bag",10],["bag",11],["bag",12],["bag",13],["bag",14],["bag",15],["bag",16],["bag",17],["bag",18],["bag",19],["bag",20],["bag",21],["bag",22],["bag",23],["bag",24],["bag",25],["bag",26],["bag",27],["bag",28],["bag",29],["hats",0],["hats",1],["hats",2],["tops",0],["tops",1],["tops",2],["tops",3],["tops",4],["tops",5],["tops",6],["tops",7],["tops",8],["tops",9],["tops",10],["tops",11],["tops",12],["tops",13],["tops",14],["tops",15],["tops",16],["tops",17],["tops",18],["tops",19],["skirts",0],["skirts",1],["skirts",2],["skirts",3],["skirts",4],["skirts",5],["skirts",6],["skirts",7],["skirts",8],["skirts",9],["skirts",10],["skirts",11],["skirts",12],["skirts",13],["skirts",14],["skirts",15],["skirts",16],["skirts",17],["skirts",18],["skirts",19],["pants",0],["pants",1],["pants",2],["pants",3],["pants",4],["pants",5],["pants",6],["pants",7],["pants",8],["pants",9],["pants",10],["pants",11],["pants",12],["pants",13],["pants",14],["pants",15],["pants",16],["pants",17],["pants",18],["pants",19],["coats",0],["coats",1],["coats",2],["coats",3],["coats",4],["coats",5],["coats",6],["coats",7],["coats",8],["coats",9],["coats",10],["coats",11],["coats",12],["coats",13],["coats",14],["coats",15],["coats",16],["coats",17],["coats",18],["coats",19],["hats",3],["hats",4],["hats",5],["hats",6],["hats",7],["hats",8],["hats",9],["hats",10],["hats",11],["hats",12],["hats",13],["hats",14],["hats",15],["hats",16],["hats",17],["hats",18],["hats",19]]]
const crops96={},sheets96=boxes96.map((_,i)=>lazyArt('salon96-'+i))
collection96.forEach(([k,i],n)=>{
 const sheet=n<45?Math.floor(n/6):8+Math.floor((n-45)/16),cell=n<45?n%6:(n-45)%16
 ;(editions84[k]??={})[i]=sheets96[sheet]
 crops96[k+':'+i]=boxes96[sheet][cell]
})
function fabricImage(k,i){
 let im=editions84[k]?.[i]
 if(prefs.classicDress||!im?.ok)return artOf(k)[i]
 let name=k+':'+i,box=crops96[name]
 if(!box)return im
 const [x,y,w,h]=box,path=im.path+'-'+name
 const a=texture(path,w,h,g=>g.drawImage(im,x,y,w,h,0,0,w,h))
 a.path=path;a.ok=true
 return a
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
