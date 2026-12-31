// sound/*.mp3 네 곡의 악보와 합성 코드입니다. 게임에서는 불러오지 않습니다.
// 곡을 고칠 때만: 게임 페이지에서 이 파일을 불러와 composeSong('lobby')를 실행해 결과를 녹음합니다.
function chordNotes(name,oct){
let m=/^([A-G][#b]?)(m?)(7?)$/.exec(name),r=pitch(m[1]+oct);return [r,r*2**((m[2]?3:4)/12),r*2**(7/12),...(m[3]?[r*2**(10/12)]:[])]}
// 멜로디: 마디는 |, 칸은 띄어쓰기. '-'는 이어서, '.'은 쉼표
const songs={
lobby:{bpm:98,beats:8,lead:'box',arp:'box',pad:.05,chords:'C Am F G C Em F G F G Em Am Dm G C C',tune:`
E5 - G5 - C6 - B5 A5|A5 - E5 - C5 - D5 E5|F5 - A5 - C6 - A5 F5|G5 - - - D5 - G5 -|
E5 - G5 - C6 - D6 C6|B5 - G5 - E5 - G5 -|A5 - G5 F5 E5 - D5 -|D5 - G5 - - - . .|
C6 - A5 - F5 - A5 -|B5 - G5 - D5 - G5 -|G5 - B5 - E6 - D6 B5|C6 - - - A5 - B5 C6|
D6 - C6 - A5 - F5 -|G5 - A5 - B5 - D6 -|C6 - - - G5 - E5 -|C5 - - - . . . .`},
berry:{bpm:118,beats:8,lead:'pluck',arp:'pluck',shake:1,pad:.025,chords:'F Dm Bb C F Dm Gm C Bb C Am Dm Gm C F F',tune:`
C5 . F5 . A5 G5 F5 .|D5 . F5 . A5 - F5 .|Bb5 . A5 G5 F5 . D5 .|E5 . G5 . C5 - - .|
C5 . F5 . A5 G5 A5 .|C6 . A5 . F5 - D5 .|G5 . A5 Bb5 A5 . G5 .|G5 - E5 . C5 - . .|
D5 . F5 . Bb5 - A5 G5|G5 . E5 . C6 - Bb5 .|A5 . C6 . A5 G5 E5 .|F5 - A5 . D5 - . .|
Bb5 . A5 . G5 . F5 .|E5 . G5 . Bb5 . G5 .|A5 . F5 . C5 . E5 .|F5 - - . . . . .`},
moon:{bpm:92,beats:6,lead:'box',arp:'harp',pad:.075,chords:'Em C G D Em C Am B7 C D Bm Em Am B7 Em Em',tune:`
B5 - - - G5 A5|G5 - - - E5 -|D5 - G5 - B5 -|A5 - - - - F#5|
G5 - - - F#5 E5|E5 - G5 - C6 -|C6 - B5 - A5 -|B5 - - - . .|
E6 - - - D6 C6|D6 - A5 - F#5 -|D6 - - - B5 -|G5 - - - E5 -|
A5 - C6 - E6 -|D#6 - B5 - A5 -|G5 - F#5 - E5 -|E5 - - - . .`},
stage:{bpm:124,beats:8,lead:'synth',arp:'synth',drum:1,pad:.035,chords:'D A Bm G D A Em A G A F#m Bm Em A D D',tune:`
F#5 . F#5 A5 . F#5 E5 D5|E5 . E5 . C#5 - A4 .|D5 . F#5 . B5 A5 F#5 .|G5 - F#5 . D5 - . .|
F#5 . F#5 A5 . D6 C#6 A5|C#6 - A5 . E5 - A5 .|B5 . G5 . E5 . G5 .|A5 - - - . A5 B5 C#6|
D6 - B5 . G5 . B5 .|C#6 - A5 . E5 . A5 .|C#6 . A5 . F#5 . A5 .|B5 - - . F#5 A5 B5 .|
B5 . G5 . E5 . G5 .|A5 . C#6 . E6 . C#6 .|D6 - - - A5 . F#5 .|D5 - - - . . . .`}}
async function composeSong(name){
let q=songs[name],rate=32000,step=30/q.bpm,bars=q.chords.split(' '),tune=q.tune.replace(/\n/g,'').split('|').map(b=>b.trim().split(/\s+/)),n=bars.length,length=2*n*q.beats*step,tail=2.4
let Off=window.OfflineAudioContext||window.webkitOfflineAudioContext,a=new Off(2,Math.ceil((length+tail)*rate),rate)
let mix=a.createGain(),wet=a.createConvolver(),wetGain=a.createGain(),ir=a.createBuffer(2,rate*1.7,rate)
for(let c=0;c<2;c++){let d=ir.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**3.2}
wet.buffer=ir;wetGain.gain.value=name==='stage'?.12:.24;mix.connect(a.destination);mix.connect(wet).connect(wetGain).connect(a.destination)
for(let round=0;round<2;round++)for(let b=0;b<n;b++){
let at0=(round*n+b)*q.beats*step,c=chordNotes(bars[b],4),low=chordNotes(bars[b],2)[0],row=tune[b]
for(let i=0;i<row.length;i++){if(row[i]==='-'||row[i]==='.')continue
let len=1;while(row[i+len]==='-')len++
voice(a,mix,q.lead,pitch(row[i]),at0+i*step,len*step*.92,.2)
if(round)voice(a,mix,q.lead,pitch(row[i])*2,at0+i*step,len*step*.8,.05)}
for(let i=0;i<q.beats;i++){
let k=q.beats===6?[0,1,2,1,2,1][i]:[0,2,1,2,0,2,1,2][i]
if(q.arp!=='synth'||i%2)voice(a,mix,q.arp,c[k]*(round&&i%4===3?2:1),at0+i*step,step*.8,q.arp==='synth'?.05:.06)}
for(let i of q.beats===6?[0]:q.drum?[0,2,3,4,6,7]:[0,4])voice(a,mix,'bass',low*(i===4&&!q.drum?1.5:1),at0+i*step,step*(q.beats===6?5:q.drum?1.1:3),q.drum?.23:.2)
for(let f of c){let o=a.createOscillator(),e=a.createGain(),end=at0+q.beats*step;o.type='triangle';o.frequency.value=f;e.gain.setValueAtTime(0,at0);e.gain.linearRampToValueAtTime(q.pad,at0+.35);e.gain.setValueAtTime(q.pad,end-.2);e.gain.linearRampToValueAtTime(0,end+.15);o.connect(e).connect(mix);o.start(at0);o.stop(end+.2)}
if(q.shake)for(let i=0;i<8;i++)noiseHit(a,mix,at0+i*step,'hat',i%4===2?.045:.018)
if(q.drum)for(let i=0;i<8;i++){if(i%2===0)noiseHit(a,mix,at0+i*step,'kick',.36);else noiseHit(a,mix,at0+i*step,'hat',.06);if(i===2||i===6)noiseHit(a,mix,at0+i*step,'clap',.17)}}
let long=await a.startRendering(),size=Math.round(length*rate),out=audio.createBuffer(2,size,rate),peak=0
// 끝의 잔향을 처음에 겹쳐서 이음새 없이 반복합니다
for(let c=0;c<2;c++){let src=long.getChannelData(c),d=out.getChannelData(c);d.set(src.subarray(0,size));for(let i=size;i<src.length;i++)d[i-size]+=src[i];for(let v of d)peak=Math.max(peak,Math.abs(v))}
for(let c=0;c<2;c++){let d=out.getChannelData(c),k=.72/peak;for(let i=0;i<d.length;i++)d[i]*=k}
return out}
