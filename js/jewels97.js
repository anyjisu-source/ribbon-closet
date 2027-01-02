// Ribbon Closet 9.7 • decorative sprites only. Preserve button contents and listeners.
(()=>{
const names='sound mute help close left right search plus heart clock dice lock flag weather power music bell feather copy paste down up trash check thread scissors pencil palette mirror frame gift crown moon berry mic bow home camera landscape hanger mannequin undo album wand reset volume zoom eye gear key royal gem medal closet paint spool cut star mail present dress shoes hair face lash makeup tiara'.split(' ')
function stamp(el,key){
 const i=names.indexOf(key)
 if(i<0||el.dataset.jewel===key)return
 const n=i<36?i:i<60?i-36:i-60,cols=i<60?6:4,rows=i<36?6:i<60?4:2
 el.dataset.jewel=key
 el.style.setProperty('--j-src','url("../art/v4/'+(i<36?'gems97':i<60?'charms961':'categories961')+'.webp")')
 el.style.setProperty('--j-size',cols*100+'% '+rows*100+'%')
 el.style.setProperty('--j-pos',(n%cols)*100/(cols-1)+'% '+Math.floor(n/cols)*100/(rows-1)+'%')
}
const labels={
'도움말':'help','설정':'gear','이렇게 꾸며요':'help','내 캐릭터':'mirror','리본 컬렉션':'royal','리본 컬렉션 보기':'royal','코디 도구':'wand','코디 스튜디오':'camera','리본 피팅룸':'mannequin','나만의 의상':'scissors','리본 원단실':'thread','코디 앨범':'album','리본 클럽':'crown','효과 끄기':'close','꽃잎':'bow','눈송이':'gem','별빛':'star','하트':'heart','무지개':'palette','반짝이':'star','전신':'mannequin','반신':'hanger','얼굴':'face','지금 그대로':'clock','비교':'mirror','코드 복사':'copy','날씨':'weather','맑음':'star','비':'weather','흐림':'weather','눈':'star','닫기':'close','뒤로':'left','저장한 코디':'album','새 컬렉션':'crown','첫 컬렉션':'bow','헤어만':'hair','옷만':'dress','신발만':'shoes','사진 찍기':'camera','코디 저장':'medal','이어서 꾸미기':'wand','사진 저장':'down','따라 하며 배우기':'wand','기기 성능 확인':'power','배경음악':'music','효과음':'bell','날씨 소리':'weather','시선 이동':'eye','눈 깜빡임':'lash','산들바람':'feather','이전 의상 원화':'dress','이전 헤어 원화':'hair','움직임 줄이기':'clock','전체화면':'frame','절전':'feather','표준':'star','고화질':'gem','코디 백업':'album','홈 화면에 설치':'home','업데이트 안내':'mail','초기화':'reset','원단실':'thread','놀이방':'gift','옷장 검색':'search','미션 확인':'flag','전체 즐겨찾기':'heart','최근 사용':'clock','랜덤 코디':'dice','다시 실행':'right','날씨와 배경':'weather','화면 보기':'zoom','확대 보기':'zoom','전신 보기':'mannequin','사진첩':'album','코디 코드':'key','다른 기기로 보내기':'mail','백업 내려받기':'down','백업 불러오기':'up','전체':'closet','♥':'heart','딸기 옷장':'berry','달빛 드레스룸':'moon','아이돌 스테이지':'mic','검색':'search','필터 초기화':'reset','다음':'right','이전':'left','오늘의 코디 대결':'medal','의상 디자인':'scissors','방 꾸미기':'home','뷰티 살롱':'makeup','동물 살롱':'bow','둘이 꾸미기':'mirror','패션 잡지':'camera','비밀 의상':'key','한 번 지우기':'undo','모두 지우기':'trash','입어 보기':'hanger','되돌리기':'undo','코디에 적용':'check','모양':'mirror','꾸미기':'wand','스티커':'star','액자':'frame','처음으로':'reset','지금 화면 찍어 넣기':'camera','사진첩에서 고르기':'album','완료':'check','기본':'berry','파스텔':'feather','비비드':'gem','최근':'clock','즐겨찾기':'heart','추가':'heart','복사':'copy','붙여넣기':'paste','원래 색':'reset','공주':'royal','아이돌':'mic','상의':'hanger','치마':'dress','바지':'mannequin','겉옷':'closet','신발':'shoes','부츠':'shoes','모자':'tiara','가방':'gift','헤어핀':'bow','장식':'gem','확인':'check','취소':'close','저장':'down','삭제':'trash','다시 하기':'reset','사진':'camera','배경':'landscape','전체 화면':'frame','크게 보기':'zoom','색상':'palette'}
const fixed={findNow:'search',clubBtn:'crown',favorites:'heart',runwayBtn:'royal',again:'right',shutter:'camera',prevCat:'left',nextCat:'right',homeCollection:'royal',apply84:'hanger',loadRetry:'reset'}
function dress(b){
 if(b.matches('.soundBtn'))return stamp(b,b.getAttribute('aria-pressed')==='true'?'sound':'mute')
 if(b.id==='enter')return stamp(b,'wand')
 if(b.id==='density')return stamp(b,b.getAttribute('aria-pressed')==='true'?'frame':'plus')
 if(b.matches('.fullBtn'))return stamp(b,'frame')
 if(fixed[b.id])return stamp(b,fixed[b.id])
 if(b.closest('#homeTools,#picker .goTheme,#front8,#modal,#edits')){
 if(b.closest('.clubLinks'))return stamp(b,labels[b.textContent.trim()]||'bow')
 if(b.matches('.themeCard,.look8,.fitItems button,#samples94 button,.profileList button,#swatches button')||b.querySelector('canvas,img,input[type=checkbox]'))return
 let t=(b.matches('.setRow')?b.querySelector('span')?.firstChild?.textContent:b.textContent)?.trim()||b.getAttribute('aria-label')||''
 if(t==='♥'||t==='♡'){b.setAttribute('aria-label','즐겨찾기');b.classList.toggle('empty97',t==='♡');b.classList.add('solo97');return stamp(b,'heart')}
 if(t==='?')t='도움말'
 let key=labels[t]||(/옷장 둘러보기/.test(t)?'search':/잠금/.test(t)?'lock':/랜덤/.test(t)?'dice':/ 입기$/.test(t)?'hanger':'')
 if(!key&&b.closest('.toolGrid'))key='wand'
 if(key)stamp(b,key)
 }
}
const sel='button,label.setRow,#modal>h2,.goTheme b,#front8 b'
function apply(node){
 if(node.nodeType!==1)return
 if(node.matches(sel))dress(node)
 node.querySelectorAll(sel).forEach(dress)
}
apply(document.body)
new MutationObserver(list=>{
 for(const m of list){
 if(m.target.closest('#grid,#tabs,#sub'))continue
 if(m.type==='attributes'||m.target.matches('button'))dress(m.target)
 for(const n of m.addedNodes)apply(n)
 }
}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-pressed']})
})()
