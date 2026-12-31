// Para añadir días, agrega títulos y dia-NNN.webp, ejecuta node illustrations.mjs
// y publica el JSON y las imágenes sin ejecutar release.mjs.
import {readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const entries=readFileSync('illustrations.txt','utf8').trim().split(/\r?\n/).map((title,i)=>{
 const day=i+54
 if(!title||day>364)throw Error('Revisa el día '+day)
 const file='dia-'+String(day).padStart(3,'0')+'.webp'
 return {day,title,hash:createHash('sha256').update(readFileSync(file)).digest('hex')}
})
writeFileSync('illustrations.json',JSON.stringify(entries,null,2)+'\n')
