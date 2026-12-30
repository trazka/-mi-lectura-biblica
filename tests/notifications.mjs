import vm from 'node:vm'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const today=new Intl.DateTimeFormat('sv-SE').format(new Date())
const current={date:today,title:'Génesis 4–7'}
const late={date:'2020-01-01',title:'Génesis 1–3'}
let pending,note
const self={registration:{scope:'https://example.org/app/',showNotification:(title,{body})=>{note={title,body}}}}
const caches={open:async()=>({match:async()=>new Response(JSON.stringify(pending))})}
vm.runInNewContext(readFileSync('sw.js','utf8'),{self,caches,URL})
for(const [rows,title,body] of [
 [null,'🔔 Prueba recibida','Los recordatorios'],
 [[current],'📖 Tu lectura de hoy',current.title],
 [[late],'📖 Tienes 1 lectura atrasada',late.title],
 [[late,late,late,current],'📖 Tienes 3 lecturas atrasadas','Continúa con Génesis 1–3. Hoy toca Génesis 4–7.'],
 [[], '📖 Estás al día','Ya completaste']
]){
 pending=rows
 await self.onpush({data:{text:()=>rows?'daily':'test'},waitUntil:p=>p})
 assert.equal(note.title,title)
 assert(note.body.includes(body))
}
