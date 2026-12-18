// Incrementar VERSION en cada publicación que cambie la app.
const VERSION='1.2.0'
const prefix='lectura364-'
const cacheName=prefix+VERSION
const files=['index.html','art.js','plan.js','lectura-azul.png','manifest.webmanifest','192.png','512.png']
const absolute=file=>new URL(file,self.registration.scope).href
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(cache=>
  cache.addAll(files.map(file=>new Request(absolute(file),{cache:'reload'})))))
self.onactivate=e=>e.waitUntil((async()=>{
  await Promise.all((await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))
  await self.clients.claim()
})())
self.onmessage=e=>{
  if(e.data==='activate')e.waitUntil(self.skipWaiting())
  if(e.data==='version')e.source.postMessage({lecturaVersion:VERSION})
}
self.onfetch=e=>{
  if(e.request.method!=='GET')return
  const url=new URL(e.request.url)
  url.search=''
  const key=url.href===absolute('./')?absolute('index.html'):url.href
  if(!files.some(f=>absolute(f)===key))return
  e.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(key))||fetch(e.request)))
}
