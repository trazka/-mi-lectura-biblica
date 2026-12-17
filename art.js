// Motivos por día, en el orden del programa
const groups={
1:'garsgtwtmstwcwwww',18:'wcccbmmltttttt',32:'llllllllll',42:'tttmtmtmtmtm',54:'mmmmllmlmllmm',
67:'bccccmmm',75:'cmmtwmcmm',84:'w',85:'ltcccmmsmcm',96:'cccccccccc',106:'clllccmmccc',117:'mbcmcccccc',127:'ssssccccccl',138:'lllcccccccc',149:'lll',152:'ccccc',157:'cc',159:'smsmsmsmsms',170:'gmssmgmssgmsmgmsmgsmsmgllmgsm',199:'llllllll',207:'wsg',210:'g',211:'cmglcmsmccmsccmgmg',229:'lcgcccwcccccccccccm',248:'cc',250:'slcccccccgcmscllllb',269:'cccss',274:'gw',276:'w',277:'wm',279:'a',280:'m',281:'c',282:'l',283:'lcc',286:'l',287:'smabwmccgm',297:'babmcc',303:'smbawmccgc',313:'lwabglgc',321:'clmcmacccac',332:'llll',336:'llll',340:'lll',343:'l',344:'l',345:'l',346:'l',347:'l',348:'l',349:'l',350:'l',351:'l',352:'stm',355:'w',356:'m',357:'s',358:'l',359:'l',360:'lsscg'}
const motifs={
g:'<path d="M137 133q14-35 0-69l16 27 22-24-18 33 6 33" fill="#492c42"/><g fill="#215859"><circle cx="123" cy="70" r="30"/><circle cx="172" cy="68" r="27"/><circle cx="147" cy="51" r="32"/></g><g fill="#549378"><circle cx="113" cy="60" r="20"/><circle cx="139" cy="42" r="24"/><circle cx="169" cy="56" r="21"/></g>',
a:'<path fill="#ffeac6" d="M147 24v73H96zM152 39v58h35z"/><path d="M79 101h123l-24 23H99z" fill="#623948"/>',
t:'<path fill="#ffe4ad" d="M68 126l53-68h57l43 68z"/><path fill="#c97a51" d="M121 58l41 68h59l-43-68z"/><path d="M121 74l-17 52h25z"/>',
c:'<path d="M52 131V95h20V70h18v25h10V53h25v31h19V39h22v42h14V60h19v35h18v36z"/><path stroke="#ffc583" stroke-width="5" stroke-dasharray="6 9" d="M79 83h12m18-15h15m25-13h19m-65 47h85"/>',
l:'<path fill="#aa643c" d="M87 38h99l-11 88H78z"/><path fill="#ffe8b8" d="M87 32h100l-12 88H76z"/><path stroke="#a45e42" stroke-width="4" d="M102 55h65m-68 14h61m-63 14h66m-68 14h42"/><path stroke="#edb571" stroke-width="12" stroke-linecap="round" d="M81 32h111M72 120h109"/>',
w:Array.from({length:7},(_,i)=>'<g transform="translate('+(75+i*20)+' 130) rotate('+(i*8-24)+')" stroke="#ffcd73" stroke-width="3"><path d="M0 0V-65"/><path fill="#efab51" d="M0-35Q-14-45-12-57L0-45Q13-55 11-64L0-54Q-9-70 0-84Q10-70 0-54"/></g>').join(''),
m:'<path d="M12 132L132 24l95 108"/><path fill="#ffecda" d="M92 60l40-36 39 44-32-17-6 11-14-13z"/>',
s:'',b:'',r:''}
function scene(i){
let start=+Object.keys(groups).filter(x=>x<=i+1).pop(),k=groups[start][i+1-start]
let sea='abr'.includes(k),night=k==='s',x=55+i*31%118
return `<svg preserveAspectRatio="xMidYMid slice" viewBox="0 0 240 160" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${night?'#201842':'#8357a6'}"/><stop offset="1" stop-color="${night?'#805cae':['#ffc490','#ffad99','#f5ca89'][i%3]}"/></linearGradient></defs><rect width="240" height="160" fill="url(#sky)"/><circle cx="${x}" cy="64" r="32" fill="#ffdfae"/>${night?'<circle cx="'+(x-11)+'" cy="53" r="30" fill="#392961"/>':''}
${Array.from({length:night?55:8},(_,j)=>'<circle fill="white" cx="'+((i*5+j*83)%240)+'" cy="'+((j*j*31+i)%72)+'" r="'+(j%3+1)*.5+'"/>').join('')}
${k==='r'?['#ff8971','#ffd275','#8edcac','#8ecaff'].map((c,j)=>'<circle cx="134" cy="134" r="'+(107-j*7)+'" fill="none" stroke="'+c+'" stroke-width="7"/>').join(''):''}
<path fill="#89588a" d="M0 110L70 62l60 55 77-50 33 18v75H0z"/><path fill="#583f78" d="M0 133Q90 68 240 120v40H0z"/>
${sea?'<rect y="111" width="240" height="49" fill="#4985a5"/>':''}
<g fill="#422f5e">${i===1?'<path fill="#6b3935" d="M49 81h164l-16 39H65z"/><path fill="#d69459" d="M66 80V58h128v22z"/><path d="M51 59l32-15h94l32 15z"/><path stroke="#754533" stroke-width="7" stroke-dasharray="10 6" d="M77 69h110"/>':motifs[k]}</g>
<path fill="${sea?'#286588':'#382653'}" d="M0 129Q55 105 119 127T240 119v41H0z"/></svg>`
}
