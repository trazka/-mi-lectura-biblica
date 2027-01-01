import {readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const version=process.argv[2]
if(!/^\d+\.\d+\.\d+$/.test(version))throw Error('Usa node release.mjs 1.3.0')
const html=readFileSync('index.html','utf8').replace(/Versión \d+\.\d+\.\d+/g,'Versión '+version)
writeFileSync('index.html',html)
const files=['index.html','art.js','plan.js','lectura-azul.png','manifest.webmanifest','192.png','512.png']
files.push('tutorial.html',...['safari','compartir','mas','inicio','confirmar','icono'].map(name=>'tutorial-ios/'+name+'.webp'))
const titles=JSON.parse(html.match(/const dioramas=(\[.*\])/)[1])
titles.forEach((_,i)=>files.push('dia-'+String(i+1).padStart(3,'0')+'.webp'))
const hashes=Object.fromEntries(files.map(f=>[f,createHash('sha256').update(readFileSync(f)).digest('base64')]))
writeFileSync('sw.js',readFileSync('sw.js','utf8').replace(/^const VERSION=.*$/m,"const VERSION='"+version+"'").replace(/^const assets=.*$/m,'const assets='+JSON.stringify(hashes)))
