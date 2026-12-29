export function next(p,now){
 if(!p.from)return null
 const fmt=new Intl.DateTimeFormat('sv-SE',{timeZone:p.zone,dateStyle:'short',timeStyle:'short',hourCycle:'h23'})
 const local=t=>Date.parse(fmt.format(t).replace(' ','T')+'Z')
 const today=local(now)-local(now)%86400000
 for(let i=0;i<9;i++){
   const d=new Date(Math.max(today,Date.parse(p.from))+i*86400000)
   if(!p.days.includes(d.getUTCDay()))continue
   const date=d.toISOString().slice(0,10)
   if(date===p.sent)continue
   const target=Date.parse(date+'T'+p.time+'Z')
   let at=target
   for(let j=0;j<4;j++)at+=target-local(at)
   if(at>now && local(at)===target)return {at,date}
 }
 return null
}
