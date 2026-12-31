const CACHE='ribbon-offline-v31',root=self.registration.scope,home=new URL('index.html',root).href
const resources=['art/accessories-31.js','art/closet-15.js','art/cover.css','art/portrait.css','closet.webmanifest','ribbon.svg'].map(p=>new URL(p,root).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{let c=await caches.open(CACHE);await c.addAll([home,...resources].map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting()})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();await caches.delete('ribbon-offline-v1')})()))
self.addEventListener('fetch',e=>{
let r=e.request,url=new URL(r.url);if(r.method!=='GET'||!url.href.startsWith(root))return
if(resources.includes(url.href)){e.respondWith((async()=>{let c=await caches.open(CACHE);let a=await c.match(r);if(a)return a;let res=await fetch(r);if(res.ok)await c.put(r,res.clone());return res})());return}
if(r.mode==='navigate'&&[root,home].includes(url.origin+url.pathname)){
e.respondWith((async()=>{let c=await caches.open(CACHE);try{let res=await fetch(r,{cache:'no-cache'});if(res.ok){await c.put(home,res.clone());return res}return (await c.match(home))||res}catch{return (await c.match(home))||Response.error()}})())}
})

