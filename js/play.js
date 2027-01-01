// 코디 미션과 보상, 도감 선물, 백업 알림.
// 미션 번호는 저장되는 기록(journal.done)이라 순서를 바꾸지 말고 뒤에 덧붙이세요.
// 조건: 옷 종류(gown, boots …), theme:n 배경 테마, weather:n 날씨, time:n 시간, expr:n 표정, dye 염색한 옷
// 0~8번의 선물은 스티커북 번호, 9번부터는 메달(medalArt)입니다
const MISSIONS=[['딸기꽃 소풍',['day','hats','theme:0'],12],['달빛 무도회',['gown','crown','theme:1'],13],['콘서트 첫날',['idol','mic','theme:2'],14],['별을 모으는 요정',['gown','wings','theme:1'],6],['반짝이는 데이트',['day','necklace','theme:0'],5],['앵콜 스테이지',['idol','earring','theme:2'],8],['햇살 가득한 정원',['day','shades','theme:0'],9],['시계탑의 비밀',['gown','watch','theme:1'],11],['우정의 무대',['idol','bracelet','theme:2'],1],
['비 오는 날 산책',['weather:6','boots','bonnet']],['첫눈 오는 날',['weather:2','coats','glove']],['한밤의 별똥별',['time:3','weather:3','wings']],['단풍 나들이',['weather:7','coats','bag']],['비눗방울 놀이터',['weather:8','pants','pet']],['하트 뿅뿅',['weather:9','expr:2','necklace']],['꽃잎 소풍',['weather:1','skirts','band']],['꼬마 탐정',['coats','glass','watch']],['나는야 염색가',['dye','hats','earring']],['마법 수업',['wand','gown','animal']],['노을 콘서트',['time:2','idol','shades']],['동물 친구 총출동',['pet','plush','animal']],['발끝까지 반짝',['socks','bracelet','necklace']],['졸린 아침',['time:1','expr:14','plush']],['리본 공주님',['gown','crown','weather:5']]]
// 조건 하나의 [보이는 이름, 지금 맞는지, 눌렀을 때 갈 곳]
function missionRule(rule){
let [k,n]=rule.split(':'),v=+n
if(k==='theme')return [['동화','궁전','무대'][v]+' 배경',Math.floor(s.room/10)===v,()=>go('room')]
if(k==='weather')return [WEATHER[v][0]+(v===6?' 날씨':' 효과'),(s.weather||0)===v,roomOptions]
if(k==='time')return [['낮','아침','노을','밤'][v]+' 시간',(s.timeOfDay||0)===v,roomOptions]
if(k==='expr')return ['표정 · '+moodNames[v],s.expr===v,()=>go('expr')]
if(k==='dye')return ['색을 바꾼 옷',(s.suit?[s.suit]:['tops',s.bottom]).some(x=>colorOf(s,x)||s.paint?.[x+':'+s[x]]?.length),()=>go(s.suit||'tops')]
return [labels[k],equipped(s,k),()=>go(k)]}
const missionGift=i=>i<9?art(MISSIONS[i][2]):'<canvas class="art" data-medal="'+(i-9)+'"></canvas>'
function drawMedals(){modal.querySelectorAll('[data-medal]').forEach(async cv=>{let im=await loadSticker('medal:'+cv.dataset.medal).catch(()=>null);if(!im)return;cv.width=Math.round(im.width*.7);cv.height=Math.round(im.height*.7);let g=cv.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,cv.width,cv.height)})}
function missionList(){
pop('코디 미션 · '+journal.done.length+' / '+MISSIONS.length,'<p>미션에 맞게 꾸미면 사진에 붙일 스티커를 받아요.</p><div class="missionGrid">'+MISSIONS.map(([n],i)=>{let ok=journal.done.includes(i);return '<button class="'+(ok?'done':'')+'" onclick="beginQuest('+i+')">'+missionGift(i)+'<span>'+n+'</span><small>'+(ok?'✓ 완성':'도전')+'</small></button>'}).join('')+'</div>');drawMedals()}
function beginQuest(i){
challenge=i;favoritesOnly=false;play();let rules=MISSIONS[i][1].map(missionRule);(rules.find(v=>!v[1])||rules[0])[2]();note(MISSIONS[i][0]+' · '+rules.map(v=>v[0]).join(' + '))}
function quest(){
if(challenge<0)return missionList()
let i=challenge,[title,list]=MISSIONS[i],rules=list.map(missionRule)
if(rules.every(v=>v[1])){
let first=!journal.done.includes(i);if(first)journal.done.push(i);if(i<9&&!journal.badges.includes(MISSIONS[i][2]))journal.badges.push(MISSIONS[i][2])
keepJournal();challenge=-1;celebrate('saved');sfx('quest')
pop('미션 완성!','<div class="giftShow">'+missionGift(i)+'</div><p>'+title+'에 어울리는 멋진 코디예요!<br>'+(i<9?'스티커북에 선물을 넣었어요.':medalArt[i-9][3]+' 메달 스티커를 받았어요.')+'</p><div class="line"><button onclick="saveLook()">코디 저장</button><button onclick="useGift('+i+')">사진에 붙이기</button><button onclick="missionList()">다른 미션</button></div>');return drawMedals()}
pop(title,'<div class="giftShow">'+missionGift(i)+'</div><p>아직 고르지 않은 항목을 눌러 보세요.</p><div class="line" id="ruleRow">'+rules.map(([n,ok],j)=>'<button data-rule="'+j+'">'+(ok?'✓ ':'')+n+'</button>').join('')+'</div><button class="chip" onclick="challenge=-1;quest()">다른 미션</button>');drawMedals()
for(let b of $('ruleRow').children)b.onclick=()=>rules[b.dataset.rule][2]()}
function useGift(i){play();stampStudio(i<9?'icon:'+MISSIONS[i][2]:'medal:'+(i-9))}
// 받은 스티커를 골라 둔 채로 스튜디오를 엽니다
function stampStudio(id){photoBox.group=id.split(':')[0];photoBox.brush=id;photo('stick')}

// 도감: 세트 의상을 입고 저장하면 기록하고, 모은 수에 따라 액자가 열립니다
function discover(){
if(!s.suit)return []
let group=dresses.indexOf(s.suit),idx=s[s.suit]===20?60+group:group*20+s[s.suit];if(idx<0||journal.discovered.includes(idx))return []
let shut=PAPERS.map((v,i)=>i).filter(i=>!paperOpen(i));journal.discovered.push(idx);keepJournal();return shut.filter(paperOpen)}
const paperCard=i=>'<div class="paperCard'+(paperOpen(i)?'':' locked')+'"><canvas width="120" height="120" data-paper="'+i+'"></canvas><b>'+PAPERS[i][0]+'</b><small>'+(paperOpen(i)?'받았어요':paperHint(i))+'</small></div>'
function drawPapers(){modal.querySelectorAll('[data-paper]').forEach(async cv=>{await paperReady(+cv.dataset.paper);paintPaper(cv.getContext('2d'),120,120,+cv.dataset.paper,.34)})}
function collection(t=theme){
let n=journal.discovered.length
pop('코디 도감 · '+n+' / 63','<p>세트 의상을 입고 코디를 저장하면 도감에 기록돼요. 모을수록 사진 액자가 열려요.</p><progress max="63" value="'+n+'" aria-label="모은 코디"></progress><div class="strip paperRow">'+PAPERS.map((v,i)=>v[4]===undefined||/^v/.test(v[4])?'':paperCard(i)).join('')+'</div><div class="line">'+dresses.map((k,i)=>'<button class="'+(i===t?'selected':'')+'" onclick="collection('+i+')">'+labels[k]+' '+setCount(k)+'/21</button>').join('')+'</div><div class="shelf">'+Array.from({length:21},(_,i)=>'<button data-set-no="'+i+'" onclick="play();go(\''+dresses[t]+'\');if(s[\''+dresses[t]+'\']!=='+i+'||s.suit!==\''+dresses[t]+'\')choose('+i+')"><canvas></canvas>'+(journal.discovered.includes(i===20?60+t:t*20+i)?'✓ 완성':'입어 보기')+'</button>').join('')+'</div>')
modal.querySelectorAll('[data-set-no] canvas').forEach((cv,i)=>previewLater(cv,dresses[t],i));drawPapers()}
function paperGift(list){pop('새 액자를 받았어요!','<div class="strip paperRow">'+list.map(paperCard).join('')+'</div><p>도감을 '+journal.discovered.length+'벌 모았어요.<br>코디 스튜디오의 액자에서 쓸 수 있어요.</p><div class="line"><button onclick="collection()">도감 보기</button><button class="accent" onclick="photoBox.mode=0;photoBox.cut=false;photoBox.one.paper='+list[0]+';photo(\'paper\')">액자 써 보기</button></div>');drawPapers()}

// 백업 알림: 새 코디가 3벌 넘게 쌓였고 백업한 지 2주가 지났을 때만, 저장한 직후 한 번 묻습니다
const backupWord=()=>{if(prefs.backupDay==null)return '아직 없어요';let d=localDay()-prefs.backupDay;return d<=0?'오늘':d+'일 전'}
function markBackup(){prefs.backupDay=localDay();prefs.unsaved=0;prefs.backupLater=0;savePrefs()}
function countSaved(){prefs.unsaved=(prefs.unsaved??book.length-1)+1;savePrefs();navigator.storage?.persist?.().catch(()=>{})}
function backupNudge(){
let day=localDay();if((prefs.unsaved||0)<3||prefs.backupDay!=null&&day-prefs.backupDay<14||day<(prefs.backupLater||0))return false
pop('코디를 안전하게 지켜요','<p>백업하지 않은 코디가 <b>'+prefs.unsaved+'벌</b> 있어요.<br>코디는 이 기기 안에만 있어서, 인터넷 기록을 지우거나 기기를 바꾸면 사라져요.</p><p class="fine">마지막 백업 · '+backupWord()+'</p><div class="line"><button class="accent" onclick="backup();modal.close();note(\'백업 파일을 저장했어요\')">지금 백업하기</button><button onclick="prefs.backupLater=localDay()+7;savePrefs();modal.close()">일주일 뒤에</button></div>');return true}

// 출석 달력: 들어온 날 수만큼 칸이 열립니다. 이어서 오지 않아도 괜찮고, 30칸을 채우면 선물이 끝납니다
const dayGifts='icon:0 zoo:0 icon:1 zoo:1 icon:8 zoo:2 paper:22 icon:2 zoo:3 icon:5 zoo:4 icon:6 zoo:5 icon:11 paper:23 zoo:6 icon:3 zoo:7 icon:10 zoo:8 icon:4 paper:24 zoo:9 icon:9 zoo:10 icon:15 zoo:11 zoo:12 zoo:13 paper:25'.split(' ')
const visitDay=id=>dayGifts.indexOf(id)+1
const giftName=id=>{let [k,n]=id.split(':');return k==='paper'?PAPERS[n][0]+' 액자':k==='zoo'?zooArt[n][6]:['분홍 드레스','보라 구두','갈색 머리','웃는 얼굴','반짝 눈','화장품','그림 액자','하트 사진책','분홍 카메라','분홍 화살표','빙글빙글','리본 집','왕리본','황금 별','하트 쿠션','리본 옷걸이'][n]+' 스티커'}
const giftMark=(id,cls='')=>{let [k,n]=id.split(':');return k==='icon'?'<img alt="" src="'+pictures[n]+'">':k==='paper'?'<canvas width="120" height="120" data-paper="'+n+'"></canvas>':'<canvas data-i data-zoo="'+id+'"></canvas>'}
function drawGifts(){drawPapers();modal.querySelectorAll('[data-zoo]').forEach(async cv=>{let im=await loadSticker(cv.dataset.zoo).catch(()=>null);if(!im)return;let k=Math.min(1,(cv.closest('.giftShow')?360:170)/Math.max(im.width,im.height));cv.width=im.width*k;cv.height=im.height*k;let g=cv.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,cv.width,cv.height)})}
function checkIn(){
let d=localDay(),fresh=!journal.days.includes(d);if(fresh){journal.days.push(d);sfx('quest')}
let n=journal.days.length
// 지나온 칸의 스티커북 선물이 빠져 있으면 채웁니다
for(let id of dayGifts.slice(0,n))if(id.startsWith('icon:')&&!journal.badges.includes(+id.slice(5))&&(fresh||n>1))journal.badges.push(+id.slice(5))
keepJournal()
let gift=dayGifts[n-1],show=fresh&&gift
pop('출석 달력 · '+n+'일째',(show?'<div class="giftShow">'+giftMark(gift)+'</div><p><b>'+giftName(gift)+'</b> 선물이 도착했어요!</p><div class="line"><button class="accent" onclick="useDayGift('+(n-1)+')">사진에 써 보기</button></div>':'<p>'+(n>30?'선물 30개를 모두 모았어요. 오늘도 반가워요!':'오늘 선물은 받았어요. 내일 또 만나요!')+'</p>')+'<div class="dayGrid">'+dayGifts.map((id,i)=>i<n?'<button class="got'+(i===n-1?' today':'')+'" onclick="useDayGift('+i+')" aria-label="'+(i+1)+'일 '+giftName(id)+'">'+giftMark(id)+'<small>'+(i+1)+'일</small></button>':'<span class="'+(i===n?'next':'')+'"><b>'+(id.startsWith('paper')?'♥':'?')+'</b><small>'+(i+1)+'일</small></span>').join('')+'</div><p class="fine">받은 선물을 누르면 사진에 쓸 수 있어요. 날마다 오지 않아도 칸은 그대로 이어져요.</p>');drawGifts()}
function useDayGift(i){let id=dayGifts[i];play();if(id.startsWith('paper')){photoBox.mode=0;photoBox.cut=false;photoBox.one.paper=+id.slice(6);photo('paper')}else stampStudio(id)}

// 오늘의 코디: 주제에 맞춰 미리 골라 둔 옷차림. [제목, 이야기, 나오는 달(없으면 언제나), 옷장, 옷, 배경, 나머지]
const dailyLooks=[
['딸기밭 소풍','바구니를 들고 사과나무 아래로 가요',0,0,0,7,{heads:0,hats:0,shoes:0,bag:0}],
['해바라기 언덕','꿀벌 가방을 메고 꽃밭을 걸어요',0,0,14,2,{heads:19,bonnet:1,shoes:17,bag:18}],
['빵집의 하루','갓 구운 빵 냄새가 솔솔 나요',0,0,3,4,{heads:9,bonnet:18,shoes:11,plush:12}],
['꼬마 선장','등대가 있는 바닷가로 출발해요',0,0,2,5,{heads:12,bonnet:2,shoes:17,bag:2}],
['버섯 숲 탐험','버섯 모자를 쓰고 숲속 친구를 만나요',0,0,8,6,{heads:27,bonnet:11,shoes:12,pet:13}],
['도서관 탐정','사라진 책을 찾아 나서요',0,0,7,15,{heads:10,bonnet:24,boots:18,glass:0,watch:3}],
['온실의 오후','꽃에 물을 주고 차를 마셔요',0,0,12,8,{heads:3,hats:18,shoes:16,necklace:4}],
['벚꽃 산책','꽃잎이 흩날리는 다리를 건너요',[3,4,5],0,1,3,{heads:20,hats:12,shoes:3,weather:1}],
['비 오는 날','노란 장화를 신고 물웅덩이를 첨벙첨벙',[6,7,8],0,4,3,{heads:28,bonnet:17,boots:4,weather:6,pet:19}],
['단풍길 나들이','바스락바스락 낙엽을 밟아요',[9,10,11],0,10,7,{heads:14,coats:4,boots:18,weather:7,bag:3}],
['눈 오는 오두막','따뜻하게 입고 눈사람을 만들어요',[12,1,2],0,5,9,{heads:7,coats:10,boots:3,bonnet:19,glove:6,weather:2}],
['크리스마스 아침','선물 상자를 열어 볼까요?',[12],0,6,9,{heads:0,bonnet:23,boots:19,glove:16,plush:12,weather:2}],
['달빛 무도회','보름달이 뜨면 춤을 춰요',0,1,0,13,{heads:20,hats:1,shoes:10,necklace:16,weather:3}],
['장미 정원의 공주','분수 옆에서 장미를 골라요',0,1,1,12,{heads:21,crown:4,shoes:16,necklace:24,earring:14}],
['인어의 궁전','바닷속 궁전에 초대받았어요',0,1,10,16,{heads:24,hats:11,shoes:13,necklace:12,weather:8}],
['수정 왕좌','오늘은 내가 여왕님',0,1,13,14,{heads:18,crown:15,shoes:8,wand:25}],
['구름 위의 성','날개를 펴고 성으로 날아가요',0,1,15,17,{heads:22,hats:5,shoes:9,wings:3}],
['딸기 왕국 잔치','왕국의 모두가 모이는 날이에요',0,1,9,18,{heads:1,hats:9,shoes:0,necklace:0}],
['눈의 여왕','얼음 궁전의 문이 열려요',[12,1,2],1,7,19,{heads:3,hats:6,boots:11,wings:19,weather:2}],
['호박 마법사','마법 모자를 쓰고 사탕을 모아요',[10],1,6,13,{heads:23,bonnet:7,boots:13,wand:26,pet:2,timeOfDay:3}],
['하트 콘서트','응원봉이 반짝반짝 빛나요',0,2,8,21,{heads:11,hats:14,shoes:19,earring:0,mic:0,weather:9}],
['파도 콘서트','노래가 물결처럼 퍼져요',0,2,1,22,{heads:20,hats:11,shoes:4,mic:1,weather:8}],
['별자리 무대','별들이 박수를 쳐요',0,2,11,23,{heads:22,hats:2,boots:12,earring:11,mic:11,weather:3}],
['숲속 음악회','꽃 아치 아래에서 노래해요',0,2,6,24,{heads:26,hats:5,shoes:7,mic:2,pet:8}],
['사탕 나라 공연','달콤한 무대로 놀러 오세요',0,2,14,26,{heads:24,hats:3,shoes:15,bag:22,mic:5}],
['반짝이는 밤 도시','네온 불빛 아래 주인공이 돼요',0,2,4,27,{heads:23,shades:3,boots:13,mic:13,weather:4}],
['노을 바다 공연','파도 소리에 맞춰 노래해요',[6,7,8],2,17,28,{heads:5,hats:12,shoes:17,shades:15,mic:3}],
['얼음 콘서트','하얀 입김도 반짝이는 무대예요',[12,1,2],2,16,29,{heads:13,hats:19,boots:11,mic:11,weather:2}]]
let dailyStep=0
function dailyList(){let month=new Date(Date.now()+9*3600000).getUTCMonth()+1;return dailyLooks.filter(v=>!v[2]||v[2].includes(month))}
// 얼굴과 피부색은 지금 모습을 그대로 두고 옷차림만 바꿉니다
function dailyLook(v){
let [,,,t,dress,room,more]=v,o=fresh(t);for(let k of [...faceKeys,'lockLip',...Object.keys(options21)])if(s[k]!==undefined&&k!=='glass')o[k]=s[k]
o.hats=-1;setItem(o,dresses[t],dress);o.room=room;for(let [k,i] of Object.entries(more))if(k==='weather'||k==='timeOfDay')o[k]=i;else setItem(o,k,i)
return o}
function today(step=0){
dailyStep=step;let list=dailyList(),v=list[(localDay()+step*5)%list.length]
pop(step?'이런 코디는 어때요?':'오늘의 코디','<canvas id="dailyPic" width="600" height="720"></canvas><p><b class="dailyName">'+v[0]+'</b><br>'+v[1]+'</p><div class="line"><button class="accent" onclick="wearDaily()">입어 보기</button><button onclick="today(dailyStep+1)">다른 추천</button></div>');render($('dailyPic'),dailyLook(v))}
function wearDaily(){let list=dailyList(),o=dailyLook(list[(localDay()+dailyStep*5)%list.length]);changeTheme(o.theme);snapshot();cat=o.suit;swap(o);note('오늘의 코디를 입었어요 ♡')}
