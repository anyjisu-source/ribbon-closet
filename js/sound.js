// 배경음악 4곡과 효과음.
// 직접 만든 곡으로 바꾸려면 sound 폴더의 같은 이름 mp3를 덮어쓰면 됩니다. (lobby 홈, berry 딸기, moon 달빛, stage 아이돌)
const songLength={lobby:78.36734,berry:65.08475,moon:62.60869,stage:61.93547}
const songUrl=name=>'sound/'+name+'.mp3'
const songNames=['berry','moon','stage']
let audio=null,musicGain,fxGain,songNow='',songNode=null,songCache={},songTicket=0,fxQueue=''
const volumeOf=k=>prefs[k]??(k==='music'?35:60)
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
async function songBuffer(name){
let res=await fetch(songUrl(name));if(!res.ok)throw Error('song')
let data=await res.arrayBuffer();return new Promise((ok,no)=>audio.decodeAudioData(data,ok,no))}
function wantedSong(){return $('lobby').hidden?songNames[theme]:'lobby'}
async function playSong(){
if(!audio)return
let name=volumeOf('music')>0?wantedSong():'';if(name===songNow)return
songNow=name;let ticket=++songTicket,old=songNode;songNode=null
if(old){let t=audio.currentTime;old.fade.gain.cancelScheduledValues(t);old.fade.gain.setValueAtTime(old.fade.gain.value,t);old.fade.gain.linearRampToValueAtTime(0,t+.7);old.src.stop(t+.75)}
if(!name)return
let buf
try{buf=await(songCache[name]??=songBuffer(name))}catch{delete songCache[name];if(ticket===songTicket)songNow='';return}
if(ticket!==songTicket)return
let src=audio.createBufferSource(),fade=audio.createGain(),t=audio.currentTime;src.buffer=buf;src.loop=true
// 기본 곡은 앞뒤에 0.5초씩 겹쳐 둔 부분이 있어 그 안쪽만 반복하면 끊김이 없습니다
let len=songLength[name];if(Math.abs(buf.duration-len-1)<.2){src.loopStart=.5;src.loopEnd=.5+len}
fade.gain.setValueAtTime(0,t);fade.gain.linearRampToValueAtTime(1,t+1.1);src.connect(fade).connect(musicGain);src.start(0,src.loopStart);songNode={src,fade}
// 두 곡까지만 기억해 태블릿 메모리를 아낍니다
for(let k of Object.keys(songCache))if(k!==name&&k!=='lobby')delete songCache[k]}
function wakeAudio(){
if(!audio){let A=window.AudioContext||window.webkitAudioContext;if(!A)return
audio=new A();musicGain=audio.createGain();fxGain=audio.createGain();musicGain.connect(audio.destination);fxGain.connect(audio.destination);applyVolume()}
if(audio.state==='suspended'&&!document.hidden)audio.resume().catch(()=>{})
playSong()}
function applyVolume(){if(!audio)return;musicGain.gain.setTargetAtTime((volumeOf('music')/100)**1.5*.8,audio.currentTime,.05);fxGain.gain.setTargetAtTime((volumeOf('fx')/100)**1.4,audio.currentTime,.02)}
function setVolume(k,v){prefs[k]=Math.max(0,Math.min(100,Math.round(+v)||0));savePrefs();wakeAudio();applyVolume();playSong();soundButton()}
function toggleSound(){
let on=volumeOf('music')>0||volumeOf('fx')>0
if(on){prefs.keep=[volumeOf('music'),volumeOf('fx')];prefs.music=prefs.fx=0}else{let [m,f]=Array.isArray(prefs.keep)?prefs.keep:[35,60];prefs.music=m||(f?0:35);prefs.fx=f}
savePrefs();wakeAudio();applyVolume();playSong();soundButton()}
function soundButton(){
let on=volumeOf('music')>0||volumeOf('fx')>0
for(let b of document.querySelectorAll('.soundBtn')){b.setAttribute('aria-label',on?'소리 끄기':'소리 켜기');b.setAttribute('aria-pressed',on);b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5V14.5H8L13 19V5L8 9.5Z" fill="currentColor"/>'+(on?'<path d="M16.5 9Q18.5 12 16.5 15M19 6.5Q23 12 19 17.5"/>':'<path d="M17 9.5L22 14.5M22 9.5L17 14.5"/>')+'</svg>'}}
// 한 번의 터치에서 여러 소리가 겹치면 가장 알맞은 하나만 냅니다
const fxRank=['tap','cloth','sparkle','shutter','save']
function sfx(k){if(fxQueue){if(fxRank.indexOf(k)>fxRank.indexOf(fxQueue))fxQueue=k;return}
fxQueue=k;setTimeout(()=>{let now=fxQueue;fxQueue='';if(audio&&audio.state==='running'&&volumeOf('fx')>0)playFx(now)},0)}
function playFx(k){
let t=audio.currentTime+.005,v=(n,at,vol,kind='box')=>voice(audio,fxGain,kind,pitch(n),t+at,.2,vol)
if(k==='tap')v('G5',0,.13,'pluck')
if(k==='cloth'){noiseHit(audio,fxGain,t,'clap',.11);v('E5',.02,.15,'pluck');v('B5',.09,.15,'pluck')}
if(k==='sparkle')['E6','G6','B6','E7'].forEach((n,i)=>v(n,i*.055,.12-.014*i))
if(k==='shutter'){noiseHit(audio,fxGain,t,'hat',.5);noiseHit(audio,fxGain,t+.09,'clap',.4)}
if(k==='save')['C5','E5','G5','C6'].forEach((n,i)=>v(n,i*.09,.2))}
document.addEventListener('pointerup',wakeAudio);document.addEventListener('keydown',wakeAudio)
document.addEventListener('click',e=>{let b=e.target.closest?.('button');if(b&&!b.disabled)sfx('tap')},true)
document.addEventListener('visibilitychange',()=>{if(!audio)return;if(document.hidden)audio.suspend();else audio.resume().catch(()=>{})})
