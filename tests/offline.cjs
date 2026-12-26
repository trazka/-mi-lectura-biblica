const pw=require('playwright'),fs=require('fs'),assert=require('assert'),http=require('http')
const path=require('node:path')
const os=require('node:os')
const {execFileSync}=require('node:child_process')
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'lectura-test-'))
for(const name of ['index.html','art.js','plan.js','lectura-azul.png','192.png','512.png','sw.js','manifest.webmanifest']){
 fs.writeFileSync(path.join(temp,name),execFileSync('git',['show','1026c66:'+name]))
}
const type=process.argv[2]||'chromium',chrome=type==='chromium'
let phase='old',ctx,p,hits=[]
const srv=http.createServer((req,res)=>{
 if(phase==='off')return req.socket.destroy();const file=req.url.split('?')[0].split('/').pop()||'index.html'
 hits.push(file)
 const path=(phase==='old'?temp+'/':'./')+file
 if(!fs.existsSync(path)||phase==='off'){res.writeHead(503);return res.end()}
 res.setHeader('Content-Type',file.endsWith('js')?'application/javascript':file.endsWith('png')?'image/png':file.endsWith('manifest')?'application/manifest+json':'text/html')
 res.setHeader('Cache-Control','no-store')
 res.end(phase==='broken'&&file==='plan.js'?'bad':fs.readFileSync(path))
})
const profile=path.join(temp,'profile')
const url=()=> 'http://127.0.0.1:'+srv.address().port+'/-mi-lectura-biblica/'
async function launch(){
 ctx=await pw[type].launchPersistentContext(profile,{executablePath:process.env.BROWSER_PATH,viewport:{width:375,height:730},offline:chrome&&phase==='off'})
 p=await ctx.newPage()
 p.setDefaultTimeout(8000)
 p.on('pageerror',e=>console.log(e.message))
 await p.goto(url())
}
const read=()=>p.evaluate(()=>localStorage.biblia364)
const update=()=>p.evaluate(async()=>{await (await navigator.serviceWorker.ready).update()})
async function test(){
 await new Promise(r=>srv.listen(0,'127.0.0.1',r))
 await launch()
 await p.click('#cancel')
 await p.waitForFunction(()=>navigator.serviceWorker.controller)
 await p.evaluate(()=>{data.date='2025-01-01';data.dark=true;data.read={0:true,1:true,2:false,4:true};save()})
 const before=await read()
 phase='broken'
 await update()
 await p.waitForFunction(async()=>!(await navigator.serviceWorker.ready).installing)
 await p.reload()
 assert.equal(await read(),before)
 assert((await p.innerText('#version')).includes('1.2.3'))
 console.log(type,'rollback OK')
 phase='new'
 await update()
 await p.click('#updateBtn')
 await p.waitForFunction(()=>version.textContent.includes('1.3.0')&&version.textContent.includes('Disponible'))
 assert.equal(await read(),before)
 console.log(type,'upgrade OK')
 await p.click('#showPlan');await p.click('#settings')
 hits=[]
 await p.click('#checkUpdates')
 await p.waitForFunction(()=>checkStatus.textContent.includes('última'))
 assert(!hits.some(k=>['plan.js','art.js','index.html'].includes(k)))
 const dl=p.waitForEvent('download');await p.click('#exportPlan')
 const file=await (await dl).path()
 assert.deepEqual(JSON.parse(fs.readFileSync(file)).data,JSON.parse(before))
 const invalid=p.waitForEvent('dialog')
 const upload=p.setInputFiles('#filePlan',{name:'x.json',mimeType:'application/json',buffer:Buffer.from('{}')})
 const error=await invalid
 assert(error.message().includes('inválido'))
 await error.accept()
 await upload
 assert.equal(await read(),before)
 await p.evaluate(()=>{data.read={};save()})
 p.once('dialog',dlg=>dlg.accept())
 await p.setInputFiles('#filePlan',{name:'x.json',mimeType:'application/json',buffer:fs.readFileSync(file)})
 await p.waitForFunction(()=>!editor.open)
 assert.equal(await read(),before)
 console.log(type,'backup OK')
 phase='off';if(chrome)await ctx.setOffline(true);await p.reload()
 assert.equal(await read(),before)
 await p.click('#showPlan')
 assert.equal(await p.locator('#list article').count(),361)
 await p.click('#settings')
 await p.click('#checkUpdates')
 if(chrome)assert((await p.innerText('#checkStatus')).includes('Sin conexión'))
 await p.click('#cancel')
 await p.click('#program [aria-label="Cerrar"]')
 await p.click('#hero input')
 const after=await read()
 assert(JSON.parse(after).read[2])
 console.log(type,'offline OK')
 await ctx.close()
 await launch()
 await p.waitForSelector('#hero input')
 assert.equal(await read(),after)
 console.log(type,'cold OK')
}
test().catch(e=>{console.log(phase,hits.slice(-12),e.message);process.exitCode=1}).finally(async()=>{await ctx?.close();srv.close();fs.rmSync(temp,{recursive:true,force:true})})
