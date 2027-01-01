// 배경음악 4곡, 효과음 7종, 날씨 소리 7종. 모두 직접 만든 음원입니다.
// songLoop는 [되돌아갈 곳, 반복이 끝나는 곳](초). 곡은 처음부터 시작해 끝나는 곳에 닿으면 되돌아갈 곳으로 이어집니다
// 음원을 바꿀 때는 폴더를 v3처럼 새로 만들고 SOUND 경로를 바꿉니다 (같은 이름으로 덮으면 예전 소리가 남습니다)
const SOUND='sound/v2/'
const songLoop={"lobby": [10.1, 88.435], "berry": [35.525, 95.008], "moon": [0, 120.0], "stage": [0, 119.96]}
const fxNames=['tap','cloth','theme','sparkle','shutter','save','quest']
// 날씨 번호(WEATHER)마다 은은하게 깔리는 소리. 리본 장식(5)과 하트(9)는 소리가 없습니다
const airOf={1:'petal',2:'snow',3:'star',4:'stage',6:'rain',7:'leaf',8:'bubble'},airLoop={bubble:[.15,19.05]}
const songUrl=name=>SOUND+name+'.mp3'
const soundFiles=()=>[...Object.keys(songLoop),...fxNames,...Object.values(airOf).map(n=>'air-'+n)].map(songUrl)
const songNames=['berry','moon','stage']
let audio=null,musicGain,fxGain,airGain,airNow='',airNode=null,airBuffer=[],airTicket=0,songNow='',songNode=null,songCache={},songTicket=0,fxQueue=''
const volumeOf=k=>prefs[k]??{music:35,fx:60,air:50}[k]
const NOTE={C:0,D:2,E:4,F:5,G:7,A:9,B:11}
function pitch(n){let m=/^([A-G])([#b]?)(\d)$/.exec(n);return 440*2**((NOTE[m[1]]+(m[2]==='#')-(m[2]==='b')+12*(+m[3]+1)-69)/12)}
function voice(a,out,kind,f,t,len,vol){
let g=a.createGain();g.connect(out)
let tone=(type,k,v,decay,detune=0)=>{let o=a.createOscillator(),e=a.createGain();o.type=type;o.frequency.value=f*k;o.detune.value=detune
e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(vol*v,t+.006);e.gain.exponentialRampToValueAtTime(.0001,t+decay);o.connect(e).connect(g);o.start(t);o.stop(t+decay+.02)}
if(kind==='box'){tone('sine',1,1,1.5);tone('sine',2,.32,.8);tone('sine',5.4,.07,.16)}
if(kind==='harp'){tone('triangle',1,.8,1.3);tone('sine',2,.25,.7)}
if(kind==='pluck'){tone('triangle',1,1,.42);tone('sine',2,.4,.22);tone('square',1,.06,.09)}
if(kind==='bass'){tone('sine',1,1,len);tone('triangle',2,.22,len*.6)}
if(kind==='synth'){
let lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(3400,t);lp.frequency.exponentialRampToValueAtTime(1100,t+len+.1);lp.connect(g)
for(let d of [-7,7]){let o=a.createOscillator(),e=a.createGain();o.type='sawtooth';o.frequency.value=f;o.detune.value=d;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(vol*.3,t+.012);e.gain.setValueAtTime(vol*.3,t+len*.7);e.gain.linearRampToValueAtTime(0,t+len+.09);o.connect(e).connect(lp);o.start(t);o.stop(t+len+.12)}
tone('sine',1,.5,len+.25)}}
function noiseHit(a,out,t,kind,vol){
if(kind==='kick'){let o=a.createOscillator(),e=a.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(44,t+.11);e.gain.setValueAtTime(vol,t);e.gain.exponentialRampToValueAtTime(.0001,t+.24);o.connect(e).connect(out);o.start(t);o.stop(t+.25);return}
let n=a.createBufferSource(),f=a.createBiquadFilter(),e=a.createGain(),len=kind==='clap'?.16:.05
n.buffer=a.hiss??=(()=>{let b=a.createBuffer(1,a.sampleRate*.3,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b})()
f.type=kind==='clap'?'bandpass':'highpass';f.frequency.value=kind==='clap'?1700:7200;e.gain.setValueAtTime(vol,t);e.gain.exponentialRampToValueAtTime(.0001,t+len);n.connect(f).connect(e).connect(out);n.start(t);n.stop(t+len+.02)}
// 효과음은 처음 한 번에 받아 두어 누르는 즉시 납니다
let fxBuffers={},fxPlaying=null
async function loadFx(){for(let k of fxNames)try{fxBuffers[k]=await songBuffer(k)}catch{}}
async function songBuffer(name){
let res=await fetch(songUrl(name));if(!res.ok)throw Error('song')
let data=await res.arrayBuffer();return new Promise((ok,no)=>audio.decodeAudioData(data,ok,no))}
function wantedSong(){return show?'stage':$('lobby').hidden?songNames[theme]:'lobby'}
// 지금 화면의 날씨 소리. 첫 화면에서는 쉬고, 패션쇼에서는 관객 소리가 납니다
function wantedAir(){return show?'stage':$('lobby').hidden?airOf[s.weather]||'':''}
async function playAir(){
if(!audio)return
let name=volumeOf('air')>0?wantedAir():'';if(name===airNow)return
airNow=name;let ticket=++airTicket,old=airNode;airNode=null
if(old){let t=audio.currentTime,g=old.fade.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+.9);old.src.stop(t+.95)}
if(!name)return
try{if(airBuffer[0]!==name)airBuffer=[name,await songBuffer('air-'+name)]}catch{if(ticket===airTicket)airNow='';return}
if(ticket!==airTicket||airBuffer[0]!==name)return
let src=audio.createBufferSource(),fade=audio.createGain(),t=audio.currentTime,[from,to]=airLoop[name]||[.15,18.05]
src.buffer=airBuffer[1];src.loop=true;src.loopStart=from;src.loopEnd=to
fade.gain.setValueAtTime(0,t);fade.gain.linearRampToValueAtTime(1,t+1.6);src.connect(fade).connect(airGain);src.start(t,from);airNode={src,fade}}
async function playSong(){
if(!audio)return
playAir()
let name=volumeOf('music')>0?wantedSong():'';if(name===songNow)return
songNow=name;let ticket=++songTicket,old=songNode;songNode=null
if(old){let t=audio.currentTime;old.fade.gain.cancelScheduledValues(t);old.fade.gain.setValueAtTime(old.fade.gain.value,t);old.fade.gain.linearRampToValueAtTime(0,t+.7);old.src.stop(t+.75)}
if(!name)return
let buf
try{buf=await(songCache[name]??=songBuffer(name))}catch{delete songCache[name];if(ticket===songTicket)songNow='';return}
if(ticket!==songTicket)return
let src=audio.createBufferSource(),fade=audio.createGain(),t=audio.currentTime;src.buffer=buf;src.loop=true
let loop=songLoop[name];if(loop&&buf.duration>loop[1]){src.loopStart=loop[0];src.loopEnd=loop[1]}
fade.gain.setValueAtTime(0,t);fade.gain.linearRampToValueAtTime(1,t+1.1);src.connect(fade).connect(musicGain);src.start();songNode={src,fade}
// 풀어 둔 곡은 용량이 커서 지금 곡만 기억합니다
for(let k of Object.keys(songCache))if(k!==name)delete songCache[k]}
function wakeAudio(){
if(!audio){let A=window.AudioContext||window.webkitAudioContext;if(!A)return
audio=new A();musicGain=audio.createGain();fxGain=audio.createGain();airGain=audio.createGain();airGain.connect(audio.destination);musicGain.connect(audio.destination);fxGain.connect(audio.destination);applyVolume();loadFx()}
if(audio.state==='suspended'&&!document.hidden)audio.resume().catch(()=>{})
playSong()}
function applyVolume(){if(!audio)return;musicGain.gain.setTargetAtTime((volumeOf('music')/100)**1.5*.8,audio.currentTime,.05);fxGain.gain.setTargetAtTime((volumeOf('fx')/100)**1.4,audio.currentTime,.02);airGain.gain.setTargetAtTime((volumeOf('air')/100)**1.5,audio.currentTime,.05)}
function setVolume(k,v){prefs[k]=Math.max(0,Math.min(100,Math.round(+v)||0));savePrefs();wakeAudio();applyVolume();playSong();soundButton()}
const soundOn=()=>['music','fx','air'].some(k=>volumeOf(k)>0)
function toggleSound(){
if(soundOn()){prefs.keep=[volumeOf('music'),volumeOf('fx'),volumeOf('air')];prefs.music=prefs.fx=prefs.air=0}else{let [m,f,a=50]=Array.isArray(prefs.keep)?prefs.keep:[35,60,50];prefs.music=m||(f||a?0:35);prefs.fx=f;prefs.air=a}
savePrefs();wakeAudio();applyVolume();playSong();soundButton()}
function soundButton(){
let on=soundOn()
for(let b of document.querySelectorAll('.soundBtn')){b.setAttribute('aria-label',on?'소리 끄기':'소리 켜기');b.setAttribute('aria-pressed',on);b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5V14.5H8L13 19V5L8 9.5Z" fill="currentColor"/>'+(on?'<path d="M16.5 9Q18.5 12 16.5 15M19 6.5Q23 12 19 17.5"/>':'<path d="M17 9.5L22 14.5M22 9.5L17 14.5"/>')+'</svg>'}}
// 한 번의 터치에서 여러 소리가 겹치면 가장 알맞은 하나만 냅니다
const fxRank=fxNames
function sfx(k){if(fxQueue){if(fxRank.indexOf(k)>fxRank.indexOf(fxQueue))fxQueue=k;return}
fxQueue=k;setTimeout(()=>{let now=fxQueue;fxQueue='';if(audio&&audio.state==='running'&&volumeOf('fx')>0)playFx(now)},0)}
function playFx(k){
if(fxBuffers[k]){
let now=audio.currentTime
// 긴 효과음이 나는 중에 새 효과음이 나면 앞의 것은 짧게 줄여 겹치지 않게 합니다
if(fxPlaying&&k!=='tap'){let g=fxPlaying.gain;g.cancelScheduledValues(now);g.setValueAtTime(g.value,now);g.linearRampToValueAtTime(0,now+.12)}
let src=audio.createBufferSource(),gain=audio.createGain();src.buffer=fxBuffers[k];src.connect(gain).connect(fxGain);src.start();if(k!=='tap')fxPlaying=gain;return}
if(k==='theme')k='sparkle';if(k==='quest')k='save'
let t=audio.currentTime+.005,v=(n,at,vol,kind='box')=>voice(audio,fxGain,kind,pitch(n),t+at,.2,vol)
if(k==='tap')v('G5',0,.13,'pluck')
if(k==='cloth'){noiseHit(audio,fxGain,t,'clap',.11);v('E5',.02,.15,'pluck');v('B5',.09,.15,'pluck')}
if(k==='sparkle')['E6','G6','B6','E7'].forEach((n,i)=>v(n,i*.055,.12-.014*i))
if(k==='shutter'){noiseHit(audio,fxGain,t,'hat',.5);noiseHit(audio,fxGain,t+.09,'clap',.4)}
if(k==='save')['C5','E5','G5','C6'].forEach((n,i)=>v(n,i*.09,.2))}
document.addEventListener('pointerup',wakeAudio);document.addEventListener('keydown',wakeAudio)
document.addEventListener('click',e=>{let b=e.target.closest?.('button');if(b&&!b.disabled)sfx('tap')},true)
document.addEventListener('visibilitychange',()=>{if(!audio)return;if(document.hidden)audio.suspend();else audio.resume().catch(()=>{})})
