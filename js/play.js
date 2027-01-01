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
let idx=dresses.indexOf(s.suit)*20+s[s.suit];if(idx<0||journal.discovered.includes(idx))return []
let shut=PAPERS.map((v,i)=>i).filter(i=>!paperOpen(i));journal.discovered.push(idx);keepJournal();return shut.filter(paperOpen)}
const paperCard=i=>'<div class="paperCard'+(paperOpen(i)?'':' locked')+'"><canvas width="120" height="120" data-paper="'+i+'"></canvas><b>'+PAPERS[i][0]+'</b><small>'+(paperOpen(i)?'받았어요':paperHint(i))+'</small></div>'
function drawPapers(){modal.querySelectorAll('[data-paper]').forEach(async cv=>{await paperReady(+cv.dataset.paper);paintPaper(cv.getContext('2d'),120,120,+cv.dataset.paper,.34)})}
function collection(t=theme){
let n=journal.discovered.length
pop('코디 도감 · '+n+' / 60','<p>세트 의상을 입고 코디를 저장하면 도감에 기록돼요. 모을수록 사진 액자가 열려요.</p><progress max="60" value="'+n+'" aria-label="모은 코디"></progress><div class="strip paperRow">'+PAPERS.map((v,i)=>v[4]===undefined?'':paperCard(i)).join('')+'</div><div class="line">'+dresses.map((k,i)=>'<button class="'+(i===t?'selected':'')+'" onclick="collection('+i+')">'+labels[k]+' '+setCount(k)+'/20</button>').join('')+'</div><div class="shelf">'+Array.from({length:20},(_,i)=>'<button data-set-no="'+i+'" onclick="play();go(\''+dresses[t]+'\');if(s[\''+dresses[t]+'\']!=='+i+'||s.suit!==\''+dresses[t]+'\')choose('+i+')"><canvas></canvas>'+(journal.discovered.includes(t*20+i)?'✓ 완성':'입어 보기')+'</button>').join('')+'</div>')
modal.querySelectorAll('[data-set-no] canvas').forEach((cv,i)=>preview(cv,dresses[t],i));drawPapers()}
function paperGift(list){pop('새 액자를 받았어요!','<div class="strip paperRow">'+list.map(paperCard).join('')+'</div><p>도감을 '+journal.discovered.length+'벌 모았어요.<br>코디 스튜디오의 액자에서 쓸 수 있어요.</p><div class="line"><button onclick="collection()">도감 보기</button><button class="accent" onclick="photoBox.mode=0;photoBox.cut=false;photoBox.one.paper='+list[0]+';photo(\'paper\')">액자 써 보기</button></div>');drawPapers()}

// 백업 알림: 새 코디가 3벌 넘게 쌓였고 백업한 지 2주가 지났을 때만, 저장한 직후 한 번 묻습니다
const backupWord=()=>{if(prefs.backupDay==null)return '아직 없어요';let d=localDay()-prefs.backupDay;return d<=0?'오늘':d+'일 전'}
function markBackup(){prefs.backupDay=localDay();prefs.unsaved=0;prefs.backupLater=0;savePrefs()}
function countSaved(){prefs.unsaved=(prefs.unsaved??book.length-1)+1;savePrefs();navigator.storage?.persist?.().catch(()=>{})}
function backupNudge(){
let day=localDay();if((prefs.unsaved||0)<3||prefs.backupDay!=null&&day-prefs.backupDay<14||day<(prefs.backupLater||0))return false
pop('코디를 안전하게 지켜요','<p>백업하지 않은 코디가 <b>'+prefs.unsaved+'벌</b> 있어요.<br>코디는 이 기기 안에만 있어서, 인터넷 기록을 지우거나 기기를 바꾸면 사라져요.</p><p class="fine">마지막 백업 · '+backupWord()+'</p><div class="line"><button class="accent" onclick="backup();modal.close();note(\'백업 파일을 저장했어요\')">지금 백업하기</button><button onclick="prefs.backupLater=localDay()+7;savePrefs();modal.close()">일주일 뒤에</button></div>');return true}
