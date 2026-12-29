import {next} from './schedule.mjs'
import {Reminder} from './worker.mjs'
import assert from 'node:assert/strict'
const p={zone:'America/New_York',time:'09:00',days:[0,1,2,3,4,5,6],from:'2026-03-07'}
const now=Date.parse('2026-03-07T12:00Z')
assert.equal(next(p,now).at,Date.parse('2026-03-07T14:00Z'))
assert.equal(next({...p,sent:'2026-03-07'},now).at,Date.parse('2026-03-08T13:00Z'))
assert.equal(next({...p,days:[1]},now).date,'2026-03-09')
assert.equal(next({...p,from:'2027-01-01'},now).date,'2027-01-01')
assert.equal(next({...p,from:null},now),null)
const storage=new Map()
storage.setAlarm=t=>storage.alarm=t
storage.put=storage.set
storage.deleteAll=storage.clear
const device=new Reminder({storage,blockConcurrencyWhile:fn=>fn()})
const call=(name,params)=>device.fetch(new Request('https://internal/'+name,{method:'POST',body:JSON.stringify(params)}))
const key=await (await call('key',{})).json()
assert.equal(key.length,87)
assert.equal((await call('save',{...p,endpoint:'https://example.com'})).status,400)
await call('save',{...p,endpoint:'https://web.push.apple.com/test'})
storage.get('settings').due={at:Date.now(),date:'2026-03-07'}
let sends=0
globalThis.fetch=async(url,opts)=>{
 assert(opts.headers.Authorization.endsWith('k='+key))
 assert.equal(opts.body.length,0)
 sends++
 return new Response(null,{status:201})
}
await device.alarm()
await device.alarm()
assert.equal(sends,1)
console.log('Horario, cambio de hora, pausa, registro y envío simulado OK')
