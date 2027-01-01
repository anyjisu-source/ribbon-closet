// 리본 클럽의 진행 기록도 기존 코디 백업과 함께 이동합니다.
const stories=[
 ['딸기 정원','마카롱 소풍','소풍 가방과 모자를 챙겨 정원으로 출발해요.','day bonnet bag'],
 ['딸기 정원','길 잃은 고양이','꽃비 사이로 작은 발자국이 보여요. 함께 갈 친구를 찾아요.','pet hats socks'],
 ['딸기 정원','장미 축제','꽃 요정과 축제의 첫 춤을 준비해요.','day wings band necklace'],
 ['달빛 왕국','유리 온실의 초대장','공주님에게 편지가 왔어요. 드레스를 입고 온실 문을 열어요.','gown necklace'],
 ['달빛 왕국','별을 돌려주는 밤','별빛을 따라 마법봉으로 사라진 별을 찾아요.','gown wand earring'],
 ['달빛 왕국','대관식','별을 되찾은 왕국에서 새 여왕에게 왕관을 씌워 주세요.','gown crown bracelet necklace'],
 ['아이돌 데뷔','첫 오디션','선생님 앞에서 좋아하는 노래를 불러 봐요.','tops skirts mic'],
 ['아이돌 데뷔','뮤직비디오','카메라 앞에서 반짝일 포인트를 골라요.','idol barrette earring'],
 ['아이돌 데뷔','데뷔 무대','첫 응원봉이 빛나요. 오늘은 내가 주인공이에요!','idol mic band bracelet'],
 ['계절 여행','봄꽃 산책','벚꽃 아래에서 새 친구를 만나요.','pet day barrette'],
 ['계절 여행','여름 바다','햇빛 가득한 바다에서 여름 공연을 열어요.','shades idol mic'],
 ['계절 여행','가을 마법 학교','단풍길을 지나 첫 마법 수업에 가요.','bonnet wand boots'],
 ['계절 여행','겨울 연회','눈이 내리는 궁전의 파티에 초대받았어요.','gown glove crown']]
const rewards=['딸기 크림','은하수 왈츠','라일락 스타','오로라 눈꽃']
const wins=()=>journal.stories||[]
let activeStory=-1,duo=null,partner=0,issue=0
function club(){
let count=wins().length
let links=[['salon()',2,'뷰티 살롱'],['petShop()',13,'동물 살롱'],['together()',3,'둘이 꾸미기'],['magazine()',8,'패션 잡지'],['wardrobeGifts()',14,'비밀 의상'],['activity()',0,'놀이방']]
pop('리본 클럽','<div class="club"><div class="rank"><strong>'+['새싹 디자이너','리본 디자이너','스타 디자이너','마스터 디자이너'][count===13?3:count>=7?2:count>=3?1:0]+'</strong><progress value="'+count+'" max="13"></progress><b>'+count+' / 13</b></div><div class="stories">'+[0,3,6,9].map((a,t)=>{
let end=t===3?13:a+3,n=stories.slice(a,end).filter((_,j)=>wins().includes(j+a)).length
return '<button onclick="chapter('+a+')"><img alt="" src="art/v4/'+(t===3?'roomthumb/8b':'pick'+t)+'.webp"><span>'+stories[a][0]+'<small>'+n+' / '+(end-a)+' 완료</small></span></button>'}).join('')+'</div><div class="clubLinks">'+links.map(([fn,i,title])=>'<button onclick="'+fn+'">'+art(i)+title+'</button>').join('')+'</div><div class="line"><button class="accent" onclick="battle()">오늘의 코디 대결</button><button onclick="atelier()">의상 디자인</button><button onclick="myRoom()">방 꾸미기</button></div></div>')
}
function chapter(a){
let rows=stories.slice(a,a===9?13:a+3)
pop(stories[a][0],'<div class="chapters">'+rows.map(([_,name,desc],i)=>{
let k=a+i,locked=a!==9&&i>0&&!wins().includes(k-1)
return '<button '+(locked?'disabled':'')+' onclick="startStory('+k+')"><b>'+(wins().includes(k)?'✓':i+1)+'</b><span>'+name+'<small>'+(locked?'앞 이야기를 먼저 완성해 주세요.':desc)+'</small></span></button>'}).join('')+'</div><p>모두 완성하면 '+rewards[a/3]+' 의상이 열려요.</p><button class="chip" onclick="club()">리본 클럽</button>')
}
function startStory(i){
let t=i<9?Math.floor(i/3):[0,2,0,1][i-9]
changeTheme(t);activeStory=i
if(i>=9)applySeason(i-9)
questTag();storyPage()}
function questTag(){
let b=$('clubBtn');if(!b)return
b.textContent=activeStory<0?'리본 클럽':'미션 확인'
b.classList.toggle('ongoing',activeStory>=0)}
function openClub(){activeStory<0?club():storyPage()}
function storyPage(){
let i=activeStory;if(i<0)return club()
let [,title,desc,list]=stories[i],keys=list.split(' '),done=keys.every(k=>equipped(s,k))
pop(title,'<p>'+desc+'</p><div class="line">'+keys.map(k=>'<button class="'+(equipped(s,k)?'selected':'')+'" onclick="play();favoritesOnly=false;go(\''+k+'\')">'+(equipped(s,k)?'✓ ':'＋ ')+labels[k]+'</button>').join('')+'</div><p>아이템을 고른 뒤 위쪽의 미션 확인을 눌러 주세요.</p><div class="line">'+(done?'<button class="accent" onclick="finishStory()">완성하기</button>':'')+'<button onclick="play()">계속 꾸미기</button><button onclick="activeStory=-1;questTag();club()">다른 이야기</button></div>')}
function finishStory(){
let i=activeStory;if(i<0||!stories[i][3].split(' ').every(k=>equipped(s,k)))return
let prev=wins(),a=i<9?i-i%3:9,first=!prev.includes(i)
journal.stories=[...new Set([...prev,i])]
try{localStorage[journalKey]=JSON.stringify(journal)}catch{journal.stories=prev;return note('저장할 공간을 확인해 주세요.')}
activeStory=-1;questTag();sfx('quest');celebrate('saved')
pop(stories[i][1]+' 완성!','<p>'+(first?'리본 한 개를 모았어요. ':'다시 완성했어요. ')+(unlocked(a/3)?rewards[a/3]+' 의상을 입어 보세요!':'다음 이야기가 기다리고 있어요.')+'</p><div class="line"><button class="accent" onclick="chapter('+a+')">이야기 보기</button><button onclick="wardrobeGifts()">비밀 의상</button><button onclick="magazine()">표지 만들기</button></div>')}
function unlocked(i){return stories.slice(i*3,i===3?13:i*3+3).every((_,j)=>wins().includes(i*3+j))}
function secretLook(i){
let t=[0,1,2,1][i],o=clone(looks[t]),k=dresses[t],v=[1,4,8,15][i]
setItem(o,k,v);o.tint[k+':'+v]=['#f38592','#748edf','#be82ee','#77cdbd'][i]
o.signature=i;return o}
function wardrobeGifts(){
pop('비밀 의상','<div class="gifts">'+rewards.map((name,i)=>'<button onclick="'+(unlocked(i)?'wearGift('+i+')':'chapter('+i*3+')')+'"><canvas width="320" height="460"></canvas>'+name+'<small>'+(unlocked(i)?'입어 보기':stories[3*i][0]+' 완성하기')+'</small></button>').join('')+'</div><button class="chip" onclick="club()">리본 클럽</button>')
modal.querySelectorAll('canvas').forEach((cv,i)=>render(cv,secretLook(i)))}
function wearGift(i){if(!unlocked(i))return;let o=secretLook(i);changeTheme(o.theme);snapshot();cat=o.suit;swap(o)}
function atelier(){play();go(s.suit||'tops');studio()}
function myRoom(){play();go('room');roomDesign()}
function salon(){
pop('뷰티 살롱','<div class="beauty"><canvas width="540" height="480"></canvas><div class="line">'+['heads',...faceKeys].map(k=>'<button onclick="play();favoritesOnly=false;go(\''+k+'\');fitLens(\'face\')">'+labels[k]+'</button>').join('')+'</div></div><button class="chip" onclick="club()">리본 클럽</button>')
render(modal.querySelector('canvas'),s,true)}
function battle(){
let i=localDay()%9,keys=stories[i][3].split(' '),op=fresh(Math.floor(i/3))
op.heads=localDay()%30;op[op.suit]=localDay()%20
keys.slice(0,-1).forEach((k,j)=>setItem(op,k,(i+j)%20))
let score=o=>keys.filter(k=>equipped(o,k)).length
let a=score(s),b=score(op)
pop('오늘의 코디 대결','<p>'+stories[i][1]+' · 아래 아이템마다 1점</p><div class="versus"><div><canvas width="330" height="475"></canvas>나 '+a+'점</div><div><canvas width="330" height="475"></canvas>루미 '+b+'점</div></div><p>'+(a>b?'내가 이겼어요!':a===b?'무승부예요!':'루미가 앞서고 있어요.')+'</p><div class="line">'+keys.map(k=>'<button onclick="play();favoritesOnly=false;go(\''+k+'\')">'+(equipped(s,k)?'✓ ':'')+labels[k]+'</button>').join('')+'<button onclick="club()">리본 클럽</button></div>')
modal.querySelectorAll('canvas').forEach((cv,j)=>render(cv,j?op:s))}

function petShop(){
let o=clone(s);if(!(o.pet>=0))o.pet=0
pop('동물 살롱','<div class="beauty"><canvas width="430" height="400"></canvas><div><div class="line"><button id="petPrev">‹ 이전</button><span id="petNumber"></span><button id="petNext">다음 ›</button></div><div class="line">'+['기본','체리 리본','달빛 왕관','민트 모자','꽃 장식'].map((n,i)=>'<button data-charm="'+i+'">'+n+'</button>').join('')+'</div></div></div><div class="line"><button onclick="club()">돌아가기</button><button class="accent" id="adopt">함께하기</button></div>')
let cv=modal.querySelector('canvas'),ticket=0
function draw(){
let n=++ticket
$('petNumber').textContent=(o.pet+1)+' / 20'
for(let b of modal.querySelectorAll('[data-charm]'))b.classList.toggle('selected',+b.dataset.charm===(o.petCharm||0))
withArt([pets[o.pet]],()=>{if(n!==ticket||!cv.isConnected)return
let old=ctx;ctx=cv.getContext('2d');ctx.clearRect(0,0,430,400);at(215,356,0,()=>jewelsAt({...o,adjust:{}},'pet'),2.6,2.6);ctx=old})}
$('petNext').onclick=()=>{o.pet=(o.pet+1)%20;draw()}
$('petPrev').onclick=()=>{o.pet=(o.pet+19)%20;draw()}
for(let b of modal.querySelectorAll('[data-charm]'))b.onclick=()=>{o.petCharm=+b.dataset.charm;draw()}
$('adopt').onclick=()=>{play();snapshot();s.pet=o.pet;s.petCharm=o.petCharm||0;delete s.adjust?.pet;store();go('pet');fitLens('all')}
draw()}
function charm(n){
if(!n)return
at(0,-108,0,()=>{
ctx.shadowColor='#56263455';ctx.shadowBlur=3;ctx.shadowOffsetY=2
if(n===1){for(let d of [-1,1])at(0,0,0,()=>path('M0 0Q22 -19 21 -4Q24 13 0 4Z','#ea506d','#962d51',1.3),d,1);oval(0,1,6,6,'#ffcc85','#ae5330',1)}
if(n===2){path('M-16 4L-22 -16L-9 -8L0 -23L9 -8L22 -16L16 4Z','#f9c157','#ac6438',1.4);oval(0,-6,4,5,'#a17edc','#fff0b8',1)}
if(n===3){oval(0,-5,23,13,'#7ed1b9','#3f887d',1);oval(0,3,28,5,'#b5e6cd','#459384',1);oval(0,-17,5,4,'#fff3da')}
if(n===4)for(let j=0;j<5;j++)at((j-2)*11,Math.abs(j-2)*3,0,()=>{oval(0,0,7,7,j%2?'#ffb4ca':'#fff4ef');oval(0,0,3,3,'#edac47')})
})}
function together(){
duo=[clone(s),clone(journal.friends[0]||looks[(theme+1)%3])];partner=0
pop('둘이 꾸미기','<div class="beauty"><canvas id="pair" width="960" height="780"></canvas><div><div class="line"><button id="leftDoll">나</button><button id="rightDoll">친구</button></div><div class="pairControls">'+['heads','day','gown','idol','shoes','bonnet','expr'].map(k=>'<div><button aria-label="'+labels[k]+' 이전" data-step="-1" data-key="'+k+'">‹</button><span>'+labels[k]+'</span><button aria-label="'+labels[k]+' 다음" data-step="1" data-key="'+k+'">›</button></div>').join('')+'</div></div></div><div class="line"><button onclick="club()">돌아가기</button><button onclick="savePair()">두 코디 보관</button><button class="accent" id="pairPhoto">사진첩에 담기</button></div>')
$('leftDoll').onclick=()=>{partner=0;pairDraw()};$('rightDoll').onclick=()=>{partner=1;pairDraw()}
for(let b of modal.querySelectorAll('[data-step]'))b.onclick=()=>{let k=b.dataset.key,o=duo[partner],n=countFor(k);setItem(o,k,((o[k]??-1)+Number(b.dataset.step)+n)%n);pairDraw()}
$('pairPhoto').onclick=()=>clubPhoto($('pair'));pairDraw()}
let pairJob=0
function pairDraw(){
let cv=$('pair'),id=++pairJob
$('leftDoll').classList.toggle('selected',!partner);$('rightDoll').classList.toggle('selected',!!partner)
$('pairPhoto').disabled=true
withArt(duo.flatMap(o=>needs(o)),()=>{if(id!==pairJob||!cv.isConnected)return
let old=ctx;ctx=cv.getContext('2d');ctx.lineJoin=ctx.lineCap='round';scenePaint(duo[0],960,780)
duo.forEach((o,i)=>at(245+i*470,122,0,()=>doll(o)));ctx=old;$('pairPhoto').disabled=false})}
function savePair(){
let old=book;book=[...duo.map((o,i)=>({...clone(o),name:i?'둘이 · 친구':'둘이 · 나',date:new Date().toLocaleDateString('ko-KR')})),...book]
if(!store()){book=old;return}editing=-1;album()}
async function clubPhoto(cv){try{if(await keepPhoto(cv)){sfx('shutter');await gallery(0)}}catch{note('사진첩 저장 공간을 확인해 주세요.')}}
function magazine(){
pop('패션 잡지','<div class="beauty"><canvas id="coverArt" width="1080" height="1440"></canvas><div><input id="coverName" maxlength="16" aria-label="표지 제목" value="오늘의 주인공"><div class="line">'+['딸기 우유','달빛 정원','네온 쇼'].map((n,i)=>'<button onclick="issue='+i+';printCover()">'+n+'</button>').join('')+'</div><div class="line"><button class="accent" id="coverSave">표지 저장</button><button onclick="club()">돌아가기</button></div></div></div>')
$('coverName').oninput=printCover;$('coverSave').onclick=()=>clubPhoto($('coverArt'));printCover()}
function printCover(){
let cv=$('coverArt');$('coverSave').disabled=true
withArt(needs(s),()=>{if(!cv.isConnected)return
let old=ctx,g=ctx=cv.getContext('2d');g.lineCap=g.lineJoin='round'
scenePaint(s,1080,1440)
let color=['#9f254e','#463170','#20234c'][issue],ink=['#ffeae5','#ffeaab','#74f9ee'][issue]
let grad=g.createLinearGradient(0,0,0,1440);grad.addColorStop(0,color+'ca');grad.addColorStop(.32,color+'12');grad.addColorStop(.64,color+'00');grad.addColorStop(1,color+'ee');g.fillStyle=grad;g.fillRect(0,0,1080,1440)
at(540,368,0,()=>doll(s),1.46,1.46)
g.save();g.strokeStyle=ink;g.lineWidth=4;g.strokeRect(34,34,1012,1372);g.fillStyle=ink;g.textAlign='center';g.shadowColor=color;g.shadowBlur=12;g.font='bold 160px Georgia';g.fillText(['RIBBON','LUNA','STAGE'][issue],540,220,960)
g.font='bold 35px sans-serif';g.fillText('STYLE BOOK    /    VOL. 0'+(issue+1),540,80)
g.font='bold 74px sans-serif';g.fillText($('coverName').value,540,1352,945);g.restore();ctx=old;$('coverSave').disabled=false})}
function embroidery(o,k,x,y,w,h){
let n=o.signature
if(n==null||k!==o.suit||k!==['day','gown','idol','gown'][n]||o[k]!==[1,4,8,15][n])return
let color=['#fd6382','#544597','#ae59c1','#239881'][n]
at(x,y+90,0,()=>{for(let d of [-1,1])at(0,0,0,()=>{path('M0 0Q25 -21 31 -8Q36 14 0 4Z',color,'#ffe0a1',1.6);path('M5 2Q17 11 23 32L13 29L9 38L0 2Z',color,'#ffeab2',1)},d,1);oval(0,0,8,9,'#ffe6a0','#a97348',1);oval(0,0,5,6,color);oval(-2,-2,2,2,'white')})
for(let j=-5;j<=5;j++)at(x+j*w*.055,y+h*(.81-.003*j*j),0,()=>{path('M0 -6L2 -2L6 0L2 2L0 6L-2 2L-6 0L-2 -2Z','#fff4ce','#b76a51',.6);oval(0,0,1.6,1.6,color)})}

let lookDirection=0,lookTimer
function reactLook(i){
if(calm())return
lookDirection=i%2?1.25:-1.25
clearTimeout(lookTimer)
lookTimer=setTimeout(()=>{lookDirection=0;if(!document.hidden&&$('lobby').hidden&&!modal.open)redraw()},650)}
function qualityMode(i){
prefs.hd=i===2;windTired=false;windGap=42;windCount=0
if(!!prefs.light!==(i===0))preference('light')
else{layers.clear();layers.bytes=0;dyed.clear();dyed.bytes=0;savePrefs();settings();redraw()}}
function roomGlow(o,w,h){
if(prefs.light)return
let t=Math.floor(o.room/10),night=o.timeOfDay===3
ctx.save()
let sky=ctx.createRadialGradient(w*.26,0,0,w*.26,0,h*.71)
sky.addColorStop(0,night?'#afbcff42':['#fff8cd4b','#fff3d855','#ffa5de54'][t]);sky.addColorStop(1,'#ffeca400')
ctx.fillStyle=sky;ctx.fillRect(0,0,w,h)
let floor=ctx.createLinearGradient(0,h*.75,0,h)
floor.addColorStop(0,'#ffffff00');floor.addColorStop(1,night?'#b6aff827':'#fff5e632')
ctx.fillStyle=floor;ctx.fillRect(0,h*.75,w,h*.25)
ctx.restore()}
