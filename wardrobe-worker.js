// 프로그램 파일은 새 버전을 먼저 확인하고, 그림은 받아 둔 것을 바로 씁니다.
// 업데이트할 때 SHELL 이름의 버전과 index.html의 ?v= 숫자를 함께 올려 주세요.
const V='9.8.3',SHELL='ribbon-shell-'+V,ART='ribbon-art-v4',root=self.registration.scope,home=new URL('index.html',root).href
const files=['css/boutique98.css?v='+V,'art/v4/boutique98.webp','css/jewels97.css?v='+V,'js/jewels97.js?v='+V,'art/v4/gems97.webp','css/app.css?v='+V,'js/loader.js?v='+V,'js/sound.js?v='+V,'js/weather.js?v='+V,...['stickers','studio','motion','show','play','club','atelier61','salon94','game'].map(n=>'js/'+n+'.js?v='+V),'fonts/NanumSquareRoundB.woff2','fonts/NanumSquareRoundEB.woff2','art/v4/categories961.webp','art/v4/charms961.webp','art/v4/couture6.webp','art/v4/textile94.webp','art/v4/cover.webp','art/v4/portrait.webp','art/logo.webp','art/iris61.png','art/v4/silk82-10.webp','art/v4/loading.webp','art/v4/pick0.webp','art/v4/pick1.webp','art/v4/pick2.webp','art/theme-0.webp','art/theme-1.webp','art/theme-2.webp','art/girl-64.png','art/girl-192.png','art/girl-apple.png','closet.webmanifest'].map(p=>new URL(p,root).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{let c=await caches.open(SHELL);await c.addAll([home,...files].map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting()})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(let k of await caches.keys())if(k.startsWith('ribbon-')&&k!==SHELL&&k!==ART)await caches.delete(k);await self.clients.claim()})()))
self.addEventListener('fetch',e=>{
let r=e.request,url=new URL(r.url);if(r.method!=='GET'||!url.href.startsWith(root))return
if((url.pathname.includes('/art/v4/')||url.pathname.includes('/sound/'))&&!files.includes(url.href)){e.respondWith((async()=>{let c=await caches.open(ART),plain=url.origin+url.pathname,hit=await c.match(plain);if(hit)return hit;let res=await fetch(r);if(res.status===200)try{await c.put(plain,res.clone())}catch{}return res})());return}
if(files.includes(url.href)){e.respondWith((async()=>{let c=await caches.open(SHELL),hit=await c.match(r);if(hit)return hit;let res=await fetch(r);if(res.ok)try{await c.put(r,res.clone())}catch{}return res})());return}
if(r.mode==='navigate'&&[root,home].includes(url.origin+url.pathname))e.respondWith((async()=>{let c=await caches.open(SHELL);try{let res=await fetch(r,{cache:'no-cache'});if(res.ok){
// 다음 버전의 화면이 이전 버전 오프라인 파일과 섞이지 않도록 합니다.
try{if((await res.clone().text()).includes('js/game.js?v='+V+'"'))await c.put(home,res.clone())}catch{}
return res}return(await c.match(home))||res}catch{return(await c.match(home))||Response.error()}})())
})
