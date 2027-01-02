// All coordinates stay in the original garment space so painting, dyes and accessories still line up.
const cloth94=['day','gown','idol','tops','skirts','pants','coats','shoes','boots']
const metal94=['hats','crown','band','barrette','earring','necklace','bracelet','watch','mic','glass','shades','wings','bag','bonnet','wand','animal','plush','pet','glove']
const names94=['추천 원단','원래 원단','로즈 실크','진주 리본','왕실 벨벳','별빛 자수','트윌 데님','캐시미어','에나멜 가죽','꽃 레이스']
const catalog94={
 day:[2,3,6,9,6,7,2,6,3,2,7,3,2,9,5,7,3,4,9,5,2,3],
 gown:[4,2,5,4,4,4,5,9,2,3,9,4,2,2,9,5,3,5,4,9,4,5],
 idol:[5,3,4,9,8,3,5,6,3,4,5,5,8,2,4,5,9,3,6,5,5,8],
 tops:[9,3,7,6,5,2,7,6,9,3,2,7,4,5,3,7,2,6,9,5],
 skirts:[3,4,6,9,2,5,3,6,2,4,7,9,2,6,5,3,9,6,7,4],
 pants:[6,7,6,6,8,7,6,3,6,8,7,6,8,5,7,6,3,6,9,7],
 coats:[7,4,6,7,6,9,8,4,7,6,7,8,9,6,7,3,4,2,6,5],
 shoes:[8,3,5,2,6,8,9,6,4,3,8,7,8,9,6,5,2,6,7,3,3,5,8],
 boots:[8,4,8,7,8,7,6,2,5,3,9,8,5,8,3,8,4,6,7,8]}
function fabricMode94(o,k,i){
 const pick=o.weave?.[k+':'+i]
 return pick||catalog94[k]?.[i]||1
}
function restoreWeave94(o,a){
 if(!o.weave||typeof o.weave!=="object")return
 for(let k of cloth94)for(let i=0;i<countFor(k);i++){
 let id=k+':'+i,v=o.weave[id]
 if(Number.isInteger(v)&&v>0&&v<names94.length)(a.weave??={})[id]=v
 }
}
function sew94(g,w,h,k,i,mode,chosen){
 if(mode<2)return
 const shoe=k==='shoes'||k==='boots',trim=shoe?.43:k==='pants'?.09:k==='tops'?.12:k==='coats'?.17:k==='skirts'?.08:.40
 g.save();g.globalCompositeOperation='source-atop'
 let z=chosen?1:editions84[k]?.[i]?.ok?.36:.66
 let gradient=(stops,ax=0,ay=0,bx=w,by=h*.22)=>{
 let a=g.createLinearGradient(ax,ay,bx,by)
 for(let [p,c] of stops)a.addColorStop(p,c)
 g.fillStyle=a;g.fillRect(0,0,w,h)}
 if((mode<6||mode===9)&&textile94.ok){
 const n=mode===9?0:mode-2,W=textile94.width/2,H=textile94.height/2
 let pattern=texture('loom94:'+n,512,512,q=>{
 q.drawImage(textile94,(n%2)*W+6,Math.floor(n/2)*H+6,W-12,H-12,0,0,512,512)
 const dat=q.getImageData(0,0,512,512),v=dat.data
 for(let j=0;j<v.length;j+=4){
 let t=v[j]-(n===3?79:n===2?130:189),up=t>0
 v[j]=up?255:76;v[j+1]=up?247:37;v[j+2]=up?218:54;v[j+3]=Math.min(232,Math.abs(t)*1.62)}
 q.putImageData(dat,0,0)})
 g.save();g.beginPath();g.rect(0,h*trim,w,h*(1-trim));g.clip()
 g.globalAlpha=z*(mode===9?.86:.55)
 // Fan the skirt embroidery with the folds instead of stretching the bodice.
 let rows=Math.max(24,Math.ceil(h/6))
 for(let r=0;r<rows;r++){
 let t=r/rows,sy=t*512,wide=w*(shoe||k==='pants'||k==='tops'?1:.66+.34*t)
 let offset=Math.sin(6*t+i)*.009*w
 g.drawImage(pattern,0,sy,512,512/rows,(w-wide)/2+offset,h*(trim+t*(1-trim)),wide,h*(1-trim)/rows+.6)}
 g.restore()
 }
 if(mode===6||mode===7){
 let knit=mode===7
 let tile=texture('twist94'+mode,32,32,q=>{
 q.lineWidth=knit?3:1.6
 for(let j=-32;j<64;j+=knit?8:4){
 for(let t of [0,1]){
 q.strokeStyle=t?'#fff6da88':'#41273866';q.beginPath()
 if(knit){for(let b=0;b<32;b+=8){q.moveTo(b,j+t*3);q.lineTo(b+4,j+5+t*3);q.lineTo(b+8,j+t*3)}}
 else{q.moveTo(j+t*2,0);q.lineTo(j+t*2-32,32)}
 q.stroke()}}})
 g.globalAlpha=z*.5;g.fillStyle=g.createPattern(tile,'repeat');g.fillRect(0,0,w,h)
 }
 g.globalAlpha=z
 if(mode===8)gradient([[0,'#371d2b45'],[.18,'#fff2dd22'],[.29,'#ffffff88'],[.34,'#ffffff08'],[.63,'#220e253b'],[.85,'#fff5db40'],[1,'#48182631']],0,h*.38,w*.44,h*.79)
 else if(mode===4)gradient([[0,'#25062470'],[.32,'#fff4d030'],[.55,'#380c2450'],[.76,'#ffddb529'],[1,'#28103566']])
 else gradient([[0,'#58303536'],[.26,'#fffcdc38'],[.47,'#8e415318'],[.67,'#fff9e836'],[1,'#43203939']])
 // Individually spaced cord, bead and stitch bands at the hem.
 if(!shoe&&k!=='pants'&&k!=='tops'&&k!=='coats'){
 g.scale(w/400,h/400)
 let hem=mode===9?321:331+(i%3)*5
 for(let t=0;t<2;t++){
 g.lineWidth=t?1.55:2.7;g.strokeStyle=t?'#fff0bcce':'#793f3e72'
 g.setLineDash(mode===6?[4,3]:[1.5,3]);g.beginPath();g.moveTo(0,hem-47-t)
 g.quadraticCurveTo(200,hem+33-t,400,hem-47-t);g.stroke()}
 if(mode===9||mode===3){
 g.setLineDash([]);g.strokeStyle='#fff9e4da';g.lineWidth=1.65
 for(let x=0;x<400;x+=16){let y=hem-7-40*((x-200)/200)**2
 g.beginPath();g.arc(x+8,y,8,0,Math.PI);g.stroke()
 g.fillStyle='#fffdf3';g.beginPath();g.arc(x+8,y+8,2.25,0,7);g.fill()}}
 }
 g.restore()
}
function finish94(a,k,i,id=''){
 if(!a?.width||prefs.light||prefs.classicDress||!metal94.includes(k)||ctx.canvas.width<240)return a
 let w=a.width,h=a.height
 return texture('shine94:'+JSON.stringify([k,i,id,a.path,w,h,editions84[k]?.[i]?.ok]),w,h,g=>{
 g.drawImage(a,0,0);g.globalCompositeOperation='source-atop'
 let glass=k==='glass'||k==='shades',leather=['bag','bonnet','hats','pet','plush','glove','animal'].includes(k)
 let q=g.createLinearGradient(0,h*.12,w,h*.75)
 for(let [p,c] of [[0,'#38192942'],[.16,'#fff6df36'],[.30,'#fffceaa0'],[.35,'#fffafa18'],[.52,'#64153a27'],[.73,'#f9efff77'],[.83,'#ffffff06'],[1,'#30103154']])q.addColorStop(p,c)
 g.globalAlpha=leather?.48:.82;g.fillStyle=q;g.fillRect(0,0,w,h)
 if(!glass&&!leather){
 // Specular accents follow existing bright stones, never empty pixels.
 let data=g.getImageData(0,0,w,h).data,points=[],step=Math.max(2,Math.floor(w/90))
 for(let y=step;y<h-step&&points.length<5;y+=step)for(let x=step;x<w-step;x+=step){
 let p=4*(y*w+x)
 if(data[p+3]<245||data[p]+data[p+1]+data[p+2]<710)continue
 if(points.some(([u,v])=>Math.abs(u-x)+Math.abs(v-y)<w*.21))continue
 points.push([x,y]);if(points.length>=5)break
 }
 for(let [x,y] of points.slice(0,5)){
 let r=Math.min(w,h)*.08;let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,'#fff');a.addColorStop(1,'#fff4cc00')
 g.fillStyle=a;g.fillRect(x-r,y-r,2*r,2*r)
 g.fillStyle='#fffeef';g.beginPath();g.moveTo(x-r,y);g.lineTo(x-r*.12,y-r*.12);g.lineTo(x,y-r*1.4);g.lineTo(x+r*.12,y-r*.12);g.lineTo(x+r,y);g.lineTo(x+r*.12,y+r*.12);g.lineTo(x,y+r*1.4);g.lineTo(x-r*.12,y+r*.12);g.fill()}
 }
 })
}

function studio94(){
 let k=cloth94.includes(cat)&&equipped(s,cat)?cat:s.suit||'tops',look=clone(s),zoom=true,rev=0
 const worn=cloth94.filter(j=>equipped(s,j))
 if(!worn.includes(k))k=worn[0]
 pop('리본 원단실','<section id="weave94"><div class="fit94"><canvas width="720" height="840"></canvas><button id="zoom94">전신 보기</button></div><div class="book94"><select id="part94" aria-label="원단을 바꿀 옷">'+worn.map(j=>'<option value="'+j+'">'+labels[j]+' · '+itemTitle(j,s[j])+'</option>').join('')+'</select><div id="samples94"></div><small id="hint94" role="status"></small><div class="row94"><button id="reset94">되돌리기</button><button id="done94">코디에 적용</button></div></div></section>')
 const cv=$('weave94').querySelector('canvas'),list=$('samples94'),part=$('part94'),apply=$('done94')
 part.value=k
 list.innerHTML=names94.map((label,m)=>'<button data-m="'+m+'"><i class="thread94 t94-'+m+'"></i>'+label+'</button>').join('')
 function show(){
 let id=k+':'+look[k],mode=look.weave?.[id]||0,t=++rev
 for(let b of list.children)b.setAttribute('aria-pressed',+b.dataset.m===mode)
 $('hint94').textContent=(mode===0?'추천 · '+names94[fabricMode94(look,k,look[k])]:names94[mode])+'  /  입고 있는 아이템에만 적용돼요'
 apply.disabled=true
 withArt([...new Set([...needs(look,false),textile94,artOf(k)[look[k]],editions84[k]?.[look[k]]].filter(Boolean))],()=>{
 if(t!==rev||!cv.isConnected)return
 const prev=ctx,classic=prefs.classicDress,light=prefs.light
 try{
 prefs.classicDress=false;prefs.light=false
 ctx=cv.getContext('2d');ctx.clearRect(0,0,720,840);ctx.lineCap=ctx.lineJoin='round'
 let [y,z]=!zoom?[300,1.24]:k==='shoes'||k==='boots'?[536,4]:k==='gown'?[380,2.04]:['tops','coats'].includes(k)?[294,2.9]:[k==='pants'?454:374,2.48]
 at(360,420-y*z,0,()=>doll(look),z,z)
 }finally{prefs.classicDress=classic;prefs.light=light;ctx=prev}
 apply.disabled=false
 if(!textile94.ok)$('hint94').textContent='자수 그림을 불러오지 못했어요. 기본 원단으로 보여요.'
 })
 }
 part.onchange=()=>{k=part.value;show()}
 list.onclick=e=>{let b=e.target.closest('button');if(!b)return
 let id=k+':'+look[k];look.weave??={}
 if(+b.dataset.m)look.weave[id]=+b.dataset.m;else delete look.weave[id]
 show()}
 $('zoom94').onclick=e=>{zoom=!zoom;e.target.textContent=zoom?'전신 보기':'확대 보기';show()}
 $('reset94').onclick=()=>{look=clone(s);show()}
 apply.onclick=()=>{
 snapshot();let before=s.weave;s.weave=clone(look.weave||{})
 if(!store()){s.weave=before;historyList.pop();return}
 modal.close();refresh()
 note(prefs.classicDress||prefs.light?'저장했어요. 새 원단은 표준 화질과 새 디자인에서 보여요.':'원단을 바꿨어요')
 }
 show()
}
function iris94(g,S,o){
 const hue=iris[o.iris]||'#b15e38'
 g.save();g.scale(S,S);g.translate(16,16);g.globalCompositeOperation='source-atop'
 for(let n=0;n<56;n++){
 g.rotate(Math.PI/28)
 let end=10.4+1.7*Math.sin(n*13.17),start=6.5+.9*Math.cos(n*7.5)
 g.beginPath();g.moveTo(0,start);g.quadraticCurveTo(.44,9,.15,end)
 g.strokeStyle=n%3===0?'#fff6ca62':n%2?'#45182849':hue+'60';g.lineWidth=n%4===0?.46:.25;g.stroke()
 }
 let rim=g.createRadialGradient(0,0,9,0,0,14)
 rim.addColorStop(0,'#170f2400');rim.addColorStop(.78,'#26132620');rim.addColorStop(1,'#1b102ba1')
 g.fillStyle=rim;g.fillRect(-16,-16,32,32);g.restore()
}
function face94(o,c){
 if(prefs.light)return
 let edge=deepOf(c),hi=glowOf(c),night=o.timeOfDay===3
 soft(-34,-30,40,38,hi,.34);soft(0,49,21,6,hi,.44)
 soft(57,-9,26,64,night?'#735c90':edge,.18)
 soft(-66,6,12,47,night?'#bad6ff':'#fff0cd',.44)
 soft(0,40,11,3.2,edge,.14)
}
function lashes94(x,y,dx,dy,w){
 if(w<1||prefs.light)return
 let x1=x-1.15,y1=y+.36
 path('M'+x1+' '+y1+' q'+dx*.7+' '+dy*.23+' '+dx*.82+' '+dy*.92+' Q'+(x1+dx*.42)+' '+(y1+dy*.41)+' '+(x1-.48)+' '+y1+'Z','#5e3025bc')
}
function brow94(arch,thick,color){
 if(prefs.light)return
 for(let n=0;n<22;n++){
 let t=n/22,x=-12+t*25,y=1-(arch+.7)*3*t*(1-t)
 let rise=thick*(1-t)*.64+.38
 path('M'+x+' '+(y+rise)+' q1 '+(-rise*.88)+' '+(1.45+t*2)+' '+(-rise-1+t*2.2),null,color+'88',.36)
 }
}
function room94(o,w,h){
 if(prefs.light)return
 let t=o.timeOfDay||0,type=Math.floor(o.room/10)
 let accent=t===3?'#789fff':t===2?'#ff9262':['#ffdeae','#ffe39f','#bd9bff'][type]||'#fff5d4'
 ctx.save()
 let halo=ctx.createRadialGradient(w*.48,h*.40,0,w*.5,h*.41,Math.max(w,h)*.70)
 halo.addColorStop(0,accent+'33');halo.addColorStop(.46,accent+'06');halo.addColorStop(1,'#32152e50')
 ctx.fillStyle=halo;ctx.fillRect(0,0,w,h)
 if(type===2){
 for(let d of [0,1]){
 let x=w*(d?.83:.17),q=ctx.createLinearGradient(0,0,0,h*.8)
 q.addColorStop(0,d?'#ffc4ed99':'#b0e9ff99');q.addColorStop(1,'#fffaff00')
 ctx.fillStyle=q;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+w*.032,0)
 ctx.lineTo(w*(d?.55:.78),h*.83);ctx.lineTo(w*(d?.22:.45),h*.83);ctx.fill()
 }}
 ctx.restore()
}
function reflect94(o,c){
 if(prefs.light)return
 let time=o.timeOfDay||0,j=Math.floor(o.room/10)
 const tint=time===3?'#98b4ff':time===2?'#ff975b':['#ffe2ba','#ffda80','#b99afe'][j]
 soft(-52,-25,22,58,tint||'#ffe3ce',.13)
 if(j===2)soft(60,10,19,43,'#ffc1ef',.19)
}
function trimLight94(o,k,i){
 let t=o.timeOfDay||0,j=Math.floor(o.room/10)
 return t===3?'#89adff':t===2?'#ff885e':['#ffda95','#ffd170','#a88aff'][j]||'#ffda95'
}
function bounce94(g,o,w,h){
 const color=trimLight94(o)
 const edge=g.createLinearGradient(0,0,w,0)
 edge.addColorStop(0,color+'78');edge.addColorStop(.30,color+'05');edge.addColorStop(.72,'#ffeede00');edge.addColorStop(1,o.room>=20?'#ff8fcd75':color+'3a')
 g.fillStyle=edge;g.fillRect(0,0,w,h)
}
let gazeY94=0,gazeUntil94=0
function follow94(e){
 if(calm()||!prefs94()||!$('lobby').hidden||modal.open||!e.isPrimary)return
 let {x,y,z}=sceneView(),b=scene.getBoundingClientRect()
 let u=(e.clientX-b.left)*scene.width/b.width-x,v=(e.clientY-b.top)*scene.height/b.height-y-z*173
 if(!z||!isFinite(u+v))return
 lookDirection=Math.max(-2.7,Math.min(2.7,u/(z*51)))
 gazeY94=Math.max(-1.3,Math.min(1.5,v/(z*94)))
 gazeUntil94=performance.now()+880;clearTimeout(lookTimer)
 queueChoice();lookTimer=setTimeout(()=>{lookDirection=gazeY94=0;if(!document.hidden&&$('lobby').hidden&&!modal.open)queueChoice()},890)
}
function prefs94(){return prefs.follow94!==false}

function drawEars94(o,t,amp){
 if(!(o.earring>=0))return
 for(let d of [-1,1]){
 let a=amp*(.076*Math.sin(t*2.4+d*.3)+.029*Math.sin(t*4.15))
 at(d*(71+(o.earX||0)),12+13*(o.earSize||100)/100,a,()=>jewelsAt(o,'earring'),d,1)
 }
}
function icon94(i){
 const paths=[
 'M11 5h3q2 7 5 0h3l2 7-4 2 7 11q-10 5-21 0l7-11-4-2z M13 14h7',
 'M4 11l5-5q9 15 16 12 5 2 3 6H16l-7-9-1 10H5z M16 18l4-4 2 5',
 'M5 26Q1 4 16 4q14 0 11 22l-5-2-2-10-6-5Q13 17 5 18z M19 7q7 4 5 11',
 'M4 16a12 12 0 1 1 24 0 12 12 0 1 1-24 0M10 15v2m11-2v2m-8 4q3 3 6 0',
 'M3 16Q16 1 29 16Q16 31 3 16z M11 16a5 5 0 1 0 10 0 5 5 0 1 0-10 0M16 8V4M7 11 4 7M25 11l3-4',
 'M10 16h12v12H10z M12 16V8l8-5v13z M10 21h12',
 'M3 12l6-7h14l6 7-13 16z M3 12h26M9 5l7 23 7-23M11 12l5-7 5 7']
 return '<i class="fashionIcon gem94"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="'+['#ffb3bf','#f6c38b','#e8af89','#ffddbf','#b1e5da','#ef95b0','#d1baf7'][i]+'" stroke="#703952" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" d="'+paths[i]+'"/></svg></i>'
}
