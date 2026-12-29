import {next} from './schedule.mjs'
const site='https://trazka.github.io'
const headers={'Access-Control-Allow-Origin':site,'Access-Control-Allow-Headers':'content-type','Access-Control-Allow-Methods':'POST','Cache-Control':'no-store'}
const b64=bytes=>btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')
const encode=text=>new TextEncoder().encode(text)
export default {
 async fetch(req,env){
   if(req.headers.get('Origin')!==site)return new Response(null,{status:403})
   if(req.method==='OPTIONS')return new Response(null,{headers})
   try{
     if(req.method!=='POST'||Number(req.headers.get('Content-Length')||9999)>4096)throw Error()
     const {token,action,settings}=await req.json()
     if(!/^[a-f0-9]{64}$/.test(token))throw Error()
     const device=env.DEVICES.get(env.DEVICES.idFromName(token))
     return await device.fetch('https://internal/'+action,{method:'POST',body:JSON.stringify(settings||{})})
   }catch{return new Response(null,{status:400,headers})}
 }
}
export class Reminder{
 constructor(ctx){this.ctx=ctx;this.db=ctx.storage}
 async fetch(req){
   return this.ctx.blockConcurrencyWhile(async()=>{
     const route=new URL(req.url).pathname
     if(route==='/key'){
       let keys=await this.db.get('keys')
       if(!keys){
         const pair=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify'])
         keys={pub:b64(await crypto.subtle.exportKey('raw',pair.publicKey)),priv:await crypto.subtle.exportKey('jwk',pair.privateKey)}
         await this.db.put('keys',keys)
         await this.db.setAlarm(Date.now()+3600000)
       }
       return Response.json(keys.pub,{headers})
     }
     if(route==='/stop'){
       await this.db.deleteAlarm()
       await this.db.deleteAll()
       return Response.json(true,{headers})
     }
     const p=await req.json()
     if(route!=='/save'||!(await this.db.get('keys'))||!/^https:\/\/(?:[a-z0-9-]+\.)*push\.apple\.com\/|^https:\/\/(?:fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com)\//.test(p.endpoint)||
       !/^([01]\d|2[0-3]):[0-5]\d$/.test(p.time)||!Array.isArray(p.days)||!p.days.length||!p.days.every(n=>Number.isInteger(n)&&n>=0&&n<=6)||
       (p.from!==null&&!/^\d{4}-\d\d-\d\d$/.test(p.from)))return new Response(null,{status:400,headers})
     p.sent=(await this.db.get('settings'))?.sent
     await this.schedule(p)
     return Response.json(true,{headers})
   })
 }
 async schedule(p){
   p.due=next(p,Date.now())
   await this.db.put('settings',p)
   if(p.due)await this.db.setAlarm(p.due.at)
   else await this.db.deleteAlarm()
 }
 async alarm(){
   const p=await this.db.get('settings')
   if(!p)return this.db.deleteAll()
   if(!p.due)return
   const now=Date.now()
   if(now<p.due.at)return this.schedule(p)
   if(now-p.due.at<3600000){
     const keys=await this.db.get('keys')
     const key=await crypto.subtle.importKey('jwk',keys.priv,{name:'ECDSA',namedCurve:'P-256'},false,['sign'])
     const jwt=[{typ:'JWT',alg:'ES256'},{aud:new URL(p.endpoint).origin,exp:Math.floor(now/1000)+3600,sub:site+'/-mi-lectura-biblica/'}].map(x=>b64(encode(JSON.stringify(x)))).join('.')
     const signature=b64(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,encode(jwt)))
     const res=await fetch(p.endpoint,{method:'POST',redirect:'manual',headers:{TTL:'3600',Authorization:'vapid t='+jwt+'.'+signature+', k='+keys.pub},body:new Uint8Array(0)})
     if([404,410].includes(res.status))return this.db.deleteAll()
     if(!res.ok&&now-p.due.at<300000){
       await this.db.setAlarm(now+60000)
       return
     }
   }
   p.sent=p.due.date
   await this.schedule(p)
 }
}
