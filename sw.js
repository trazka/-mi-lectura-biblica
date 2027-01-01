// Generar los valores de cada versión con release.mjs.
const VERSION='1.6.18'
const assets={"index.html":"HPzF8HSUrlDQ/wPGFZF4h3OwCUA0EZvtnQelPRd9s7Y=","art.js":"T7tR+p0ubI5Opjz+HQnF7a5rfYloJXIEKkTFHltFImg=","plan.js":"cCL820M3bTyBfgHnnzowjscVe/r4N+HETPSm42/FlC0=","lectura-azul.png":"3O1W8+++tHCWajji0BBrLwMEUkt+VnnTuyiHZsFyuX4=","manifest.webmanifest":"DzhFsd0ZQv+q+RpljqzBgeblVxjgqI83EFjxjQLMSHs=","192.png":"w2lPEWuMLS/QN1StWACZfjY8mBQQPlVENlPJHAsOZy8=","512.png":"+6rT7cf8Dwg0D1KcHnduL5T8icQPRaXv3VT1/9mUwM8=","tutorial.html":"66HeYt/oaLl/kTrFC3DNICEHZoMOepKjABOuT61DlEY=","tutorial-ios/safari.webp":"q3bGzhXBvjkqlCEu6oTP4rPK9DukgaCH2Bv90ns/48Q=","tutorial-ios/compartir.webp":"++Sj8OVxeWjy7UjjSq65/dJYM1rpr3EvHyBUlrKQg9Q=","tutorial-ios/mas.webp":"5K2eHeRI3YhTskqFslaX5thMruPhoUYb9j4JBX2eDaA=","tutorial-ios/inicio.webp":"Zq/kmg4VAKQf3R1RIJ8ocnGkNIEVlYFSz5XJDsBP6Rg=","tutorial-ios/confirmar.webp":"jUoKnnBqejhJlxxFdJfJRYfmF3K7Qf4aCHKaimLDtsw=","tutorial-ios/icono.webp":"xW64uXPo0sKcN/Bu+GAHfnCUDrpiMIBttwpCXD8+Lhg=","dia-001.webp":"xbEluEq7UqxxqWZiZt0kHBSt6xTjnsaQGT659Y+HENY=","dia-002.webp":"/zY5lNQzICGgINugj8oPNJ7wTXfuSVoUwk9AhEkndB0=","dia-003.webp":"TqzgTDDecj2u2udQwmMV6GPGNcOkzyMBGbLbeo82gfU=","dia-004.webp":"h4QfaxVQCblGpVdq90wT1o9wO9mrR2s8rc2FrZRQn/M=","dia-005.webp":"7FBQ5LEbzQe/1KSNPrjOtW1M81F42eE/Up7jkl7DWTE=","dia-006.webp":"29pQv4X5+ar18RoSHvIm71wcAspVxWxVpQWi2ierblM=","dia-007.webp":"SkUAP6NNtSyiSF6HDtT6zoB0rCGjI2SejUL+v2+OzJU=","dia-008.webp":"LJ2JXM3RCCNN3V7628Pcg5KUIIfrZ5MKN5hVgmpHuTk=","dia-009.webp":"0zvPtvzQGHtHh9PgOsEcImsReX59nKk2c5m7ZEWosU8=","dia-010.webp":"/Lrkx0G8UMuJvlGcyss+vqmyRGsDz3nf+6OVyQ9akyM=","dia-011.webp":"JTnA0vNWupK9BdtUTYo8KqYKiW7/I2bH6rmQqPk1DWg=","dia-012.webp":"AcobzfQ4ETF2ZkXV6mgIjxA1ZBhgccCkIgjT8KYueoU=","dia-013.webp":"RPBQ6WsSqegsx3Eacwt2qIdgvfb6nFoHDDw4Zy/d7eA=","dia-014.webp":"CSiQ0bRXDKmVjx5M2FoC6hJRu7KnXVFyk3q9qZ6sL9w=","dia-015.webp":"PIJ8vprK+cFFZZCJuBq9LQsuYW9So22YqAVkQtyS+dg=","dia-016.webp":"yLV1gI92zRrIZtIt3l9buQ0Pgge7pm2is8z9hfI7z3o=","dia-017.webp":"JwYZ9mrr+O9ZSpXST2RPDQbK1jAuEuBGrZPZQEJM+3Y=","dia-018.webp":"w5l0ChZePtrPNbuf2PM5RQehqbqIYciJrc1vBJe9npQ=","dia-019.webp":"cHKtjJWaZwc2f81RKI/DCCUBhSZlQKTCorcgG5bQKSg=","dia-020.webp":"eK+C8zqfmBR8sq6WGcOIFdkt7wPXwNTeSbhtDZYgLnU=","dia-021.webp":"/Cq2HYhuOiAvtZFC0ryKro67k5iYfP7IHBCmQjA6h78=","dia-022.webp":"iCKcpgDU8xqKYzGh7TSykYkmbMbk85fz+M/cGu2gbgI=","dia-023.webp":"+m93s5r+L1jlJgRl3jDIBrs9b1j0Vs5Ti/0y0KKhI7A=","dia-024.webp":"0eDXtj91wJV3utXHATxuDZLrf3ElTgwo4Whydoey6u4=","dia-025.webp":"u34wazKmnxt1DNo1kJSQKQVQG6ewWBHQX5YKZf8jjEg=","dia-026.webp":"btJhMlZCEp4dJQaEJqLc/lmVpsvL7kPy0cnVoiFLYN8=","dia-027.webp":"2UDEQ0LSz9AKBMTR9Yfy8NiC72+IDbo3vR3PJlE5z5g=","dia-028.webp":"iGdyp84hdekxh1k9gw8iKyXB9HsFPWxRXKRVVUKXkZk=","dia-029.webp":"ATd4fa06tat50cAY1FlW725HXUzfpNgctu+o7P7c+rM=","dia-030.webp":"Onp7kURnkVnflYFeiwTxZGepdrnCkqAHO+xdLUtF188=","dia-031.webp":"BkarcObEko5l2UG712JdExeyP01Aq5UqUfbJhkviVSg=","dia-032.webp":"AuWcgvYqTHvvZjgQzQwhWrNzpiw2mcFwf4JSYT7bkAU=","dia-033.webp":"pDdZD1qi22kEpT1Vr+h9OpTV8AV2ednD8z8vgMHYgUc=","dia-034.webp":"gG6HDJnskCWdSZ8tgmWQdJrNz3PDIdl4bMmFZ7Cs7cw=","dia-035.webp":"lX5ypJcro8TJDlAf2ocSFbH7lS7kUq8t18OSBhxwwws=","dia-036.webp":"VF3BuSJB3BPzFjO/fXsUvHVq6YFt8Lj+coyC4Iu34Nc=","dia-037.webp":"6q+f3W0aB/NnsRgr0rb8ejab7HossCmbtasfhEAgnOY=","dia-038.webp":"AaVMOx5jMZR31JSTxIY5AbP8XiWf6ZRd5FdSt1GpIso=","dia-039.webp":"T5yATlBUAmvD6aPh4vLdfNIo7xfT70G50pKg/aG8vTk=","dia-040.webp":"uFuaJVkUnUtHm9t+E1YqzgaUXzUsHJGckQsc0v1/qgM=","dia-041.webp":"ao1OcnuCNMf775sxQKMedWzPTU0ikqir1tlRYULeJwo=","dia-042.webp":"9QHI7x6gG4n66G11lnkueEmjwczBpv+sEtATOvGtVzM=","dia-043.webp":"iIleBiWb97hZLP9mqWEU/8aj6+M6/bhuabEbcfj2qu8=","dia-044.webp":"NRYZxeSqbei32EfZHIIbv6wvh0tLZhgNT7ryw47m5Po=","dia-045.webp":"R6BbqE1Z+QlGxWJxBN0PsmN+3MBQNGffOoVe2YAvwl4=","dia-046.webp":"33SvTk8kmprMj07yCl+EaNYFUKiZU8OET2v+NXdJoOI=","dia-047.webp":"tBT4ekXAxDhjXTY6LhNK8kxzXmBXePRFvfAiORyEYbE=","dia-048.webp":"SM1PDJr+VO3DgCz2Hs0c1JCdICD2NiIDcdmc5m9CqNM=","dia-049.webp":"1oNR9LQwMIqIk5yHvwM+hhnZsPI58AfPDInElpi28Oo=","dia-050.webp":"+JjjH/PKUc3I4dseeyfEq+MDGwzgxhXPBxsqHqvUsLI=","dia-051.webp":"A7ifiHqqs2H9STT4wVly6MZ6NtkfVN/xStPjfZ6x9uQ=","dia-052.webp":"NFAPlEFYzjkveWKkPxcRFLmMetWNCsEQiPXMBBVrtYg=","dia-053.webp":"hJ89fYImtLibvDITX0O63RBJzPg/myNQjMorh9svoA4="}
const prefix='lectura364-'
const cacheName=prefix+VERSION
const absolute=file=>new URL(file,self.registration.scope).href
const urls=Object.keys(assets).map(absolute)

async function verified(response,expected){
 if(!response||response.status!==200||response.redirected)return false
 const hash=await crypto.subtle.digest('SHA-256',await response.clone().arrayBuffer())
 return btoa(String.fromCharCode(...new Uint8Array(hash)))===expected
}
async function install(){
 // Una descarga parcial nunca se escribe sobre la versión activa.
 const responses=await Promise.all(Object.entries(assets).map(async ([file,expected])=>{
   if(file.endsWith('.webp')){
     const saved=await caches.match(absolute(file))
     if(await verified(saved,expected))return saved
   }
   const response=await fetch(absolute(file),{cache:'no-store'})
   if(!await verified(response,expected))throw Error(file)
   return response
 }))
 const cache=await caches.open(cacheName)
 await Promise.all(responses.map((response,i)=>cache.put(urls[i],response)))
}
self.oninstall=e=>e.waitUntil(install())
self.onactivate=e=>e.waitUntil((async()=>{
 await self.clients.claim()
 const names=await caches.keys()
 await Promise.all(names.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))
})())
self.onmessage=e=>{
 if(e.data==='activate')e.waitUntil(self.skipWaiting())
 if(e.data==='version')e.waitUntil((async()=>{
   const cache=await caches.open(cacheName)
   const ready=(await Promise.all(urls.map(url=>cache.match(url)))).every(Boolean)
   e.source.postMessage({lecturaVersion:VERSION,ready})
 })())
}
self.onfetch=e=>{
 if(e.request.method!=='GET')return
 const url=new URL(e.request.url)
 url.search=''
 url.hash=''
 const key=url.href===absolute('./')?absolute('index.html'):url.href
 if(!urls.includes(key))return
 e.respondWith(caches.open(cacheName).then(async cache=>{
   const hit=await cache.match(key)
   if(hit)return hit
   const response=await fetch(key,{cache:'reload'})
   if(response.ok)await cache.put(key,response.clone()).catch(()=>{})
   return response
 }))
}
self.onpush=e=>e.waitUntil((async()=>{
 if(e.data?.text()==='test'){
   await self.registration.showNotification('🔔 Prueba recibida',{body:'Los recordatorios están activos en este dispositivo.',icon:absolute('192.png'),tag:'lectura-prueba',lang:'es'})
   return
 }
 let title='📖 Tu programa de lectura'
 let body='Abre tu programa de lectura.'
 try{
   const cache=await caches.open('lectura-push-v1')
   const pending=await (await cache.match(absolute('next-reading'))).json()
   const today=new Intl.DateTimeFormat('sv-SE').format(new Date())
   const late=pending.filter(row=>row.date<today)
   const current=pending.find(row=>row.date===today)
   if(late.length){
     title='📖 Tienes '+late.length+(late.length===1?' lectura atrasada':' lecturas atrasadas')
     body='Continúa con '+late[0].title+'.'+(current?' Hoy toca '+current.title+'.':'')
   }else if(current){
     title='📖 Tu lectura de hoy'
     body=current.title+'. ¡Es momento de leer!'
   }else{
     title='📖 Estás al día'
     body='Ya completaste las lecturas previstas hasta hoy.'
   }
 }catch{}
 await self.registration.showNotification(title,{body,icon:absolute('192.png'),tag:'lectura-diaria',lang:'es'})
})())
self.onnotificationclick=e=>{
 e.notification.close()
 e.waitUntil((async()=>{
   const windows=await self.clients.matchAll({type:'window'})
   const app=windows.find(w=>w.url.startsWith(self.registration.scope))
   if(app){app.postMessage('openReading');return app.focus()}
   return self.clients.openWindow(self.registration.scope)
 })())
}
