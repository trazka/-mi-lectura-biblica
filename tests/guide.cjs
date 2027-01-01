const pw=require('playwright'),assert=require('node:assert/strict'),fs=require('fs')
;(async()=>{
 const browser=await pw.webkit.launch({executablePath:process.env.BROWSER_PATH})
 try{
 for(const [device,steps] of [['Macintosh',4],['iPad',4],['iPhone',6],['Android',5],['standalone',0]]){
 const p=await browser.newPage({userAgent:'Mozilla/5.0 ('+(device==='standalone'?'iPad':device)+') Safari/605.1.15',viewport:{width:device==='Macintosh'?820:375,height:760},hasTouch:true})
 p.setDefaultTimeout(6000)
 p.on('pageerror',e=>console.log(e.message))
 await p.addInitScript(standalone=>{
 Object.defineProperty(navigator,'maxTouchPoints',{value:5})
 Object.defineProperty(navigator,'standalone',{value:standalone})
 },!steps)
 await p.route('https://test.local/**',r=>{
 const name=new URL(r.request().url()).pathname.slice(1)
 if(!fs.existsSync(name)||name==='illustrations.json')return r.abort()
 return r.fulfill({path:process.cwd()+'/'+name})
 })
 await p.goto('https://test.local/index.html')
 const guide=p.frameLocator('#guideFrame')
 assert(!await p.isVisible('#hideInstall'))
 if(device==='iPad')await guide.getByText('Ahora no').click()
 else if(steps){
 await guide.locator('.primary').click()
 for(let i=1;i<=steps;i++){
 assert((await guide.locator('header').innerText()).includes('Paso '+i+' de '+steps))
 if(i===1&&steps===4)assert((await guide.locator('h1').innerText()).includes('Compartir'))
 await guide.locator('.primary').click()
 }
 }
 await p.waitForSelector('#editor[open]')
 assert(!await p.isVisible('#installGuide'))
 await p.click('#cancel')
 await p.reload()
 assert(!await p.isVisible('#installGuide'))
 assert.equal(await p.isVisible('#installHome'),Boolean(steps))
 if(steps){
 await p.click('#installHome')
 assert((await guide.locator('header').innerText()).includes('Paso 1 de '+steps))
 await p.click('#exitGuide')
 assert(await p.isVisible('#installHome'))
 if(device!=='Android'){
 await p.click('#installHome')
 await guide.locator('header').waitFor()
 await p.check('#hideInstall')
 assert.match(await p.innerText('#guideHint'),/Ver programa de lectura → Ajustes del plan/)
 await p.click('#exitGuide')
 assert(!await p.isVisible('#installHome'))
 await p.reload()
 assert(!await p.isVisible('#installHome'))
 }
 if(device==='Android'){
 await p.evaluate(()=>dispatchEvent(new Event('appinstalled')))
 assert(!await p.isVisible('#installHome'))
 }
 }
 await p.click('#showPlan');await p.click('#settings');await p.click('#installHelp')
 await guide.locator('header').waitFor()
 if(steps&&device!=='Android'){
 assert(await p.isChecked('#hideInstall'))
 await p.uncheck('#hideInstall')
 }else assert(!await p.isVisible('#hideInstall'))
 await p.click('#exitGuide')
 assert(await p.isVisible('#editor'))
 if(steps&&device!=='Android'){
 await p.reload()
 assert(await p.isVisible('#installHome'))
 }
 await p.close()
 console.log(device,'OK')
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
