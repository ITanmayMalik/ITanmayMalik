import fs from 'node:fs'
import assert from 'node:assert/strict'
const out = process.argv[2] || 'ink'
async function fetchData() {
  const query = fs.readFileSync('query.graphql','utf8')
  const response = await fetch('https://api.github.com/graphql', {
    method:'POST', headers:{Authorization:'Bearer '+process.env.GH_TOKEN,'Content-Type':'application/json'},
    body:JSON.stringify({query}), signal:AbortSignal.timeout(30000)
  })
  assert(response.ok, 'GitHub API '+response.status)
  const result=await response.json()
  if(result.errors) throw Error(result.errors[0].message)
  return result.data
}
const data=process.argv[3]?JSON.parse(fs.readFileSync(process.argv[3])):await fetchData()
const cal=data.user.contributionsCollection.contributionCalendar
const days=cal.weeks.flatMap(w=>w.contributionDays)
assert(days.length>=365 && days.reduce((s,d)=>s+d.contributionCount,0)===cal.totalContributions)
fs.mkdirSync(out,{recursive:true})
const red='#a63927', black='#242722', cream='#f6f0e1'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const text=(x,y,s,size,color=black,extra='')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" '+extra+'>'+esc(s)+'</text>'
const path=(d,fill,extra='')=>'<path d="'+d+'" fill="'+fill+'" '+extra+'/>'
const circle=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+red+'"/>'
function save(key,w,h,title,body) {
  const corners=[[12,12,1,1],[w-12,12,-1,1],[12,h-12,1,-1],[w-12,h-12,-1,-1]].map(([x,y,i,j])=>
    '<path transform="translate('+x+' '+y+') scale('+i+' '+j+')" d="M0 34V0H34V5H20V13H13V20H5V34ZM5 5h4v4H5Z" fill="none" stroke="#873627" stroke-width="1.4"/>').join('')
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" font-family="Georgia,Times New Roman,serif"><title>'+esc(title)+'</title><defs><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".54" numOctaves="3" stitchTiles="stitch"/></filter></defs><rect width="100%" height="100%" fill="'+cream+'"/>'+body+corners+'<rect width="100%" height="100%" filter="url(#grain)" opacity=".105" pointer-events="none"/></svg>'
  fs.writeFileSync(out+'/'+key+'.svg',svg+'\n')
}
function seal(x,y,size,label) {
 const tm=path('M10 20V11H50V20 M30 11V25 M11 50V23L30 42L49 23V50','none','stroke="'+cream+'" stroke-width="5"')
 return '<g transform="translate('+x+' '+y+') rotate(-2) scale('+size/60+')"><rect width="60" height="60" fill="'+red+'"/><rect x="4" y="4" width="52" height="52" stroke="'+cream+'" stroke-width="2" fill="none"/>'+(label?text(30,41,label,30,cream,'text-anchor="middle"'):tm)+'</g>'
}
let seed=766
function random(){return (seed=seed*16807%2147483647)/2147483647}
function ridge(points,h,color,trees=0){
 let pts=[],pines=''
 function segment(x,y,u,v){
   if(u-x<2){pts.push([Math.round(x),Math.round(y)]);return}
   const m=(x+u)/2,n=(y+v)/2+(random()-.5)*(u-x)**.73
   segment(x,y,m,n);segment(m,n,u,v)
 }
 points.slice(1).forEach(([x,y],i)=>segment(...points[i],x,y))
 for(const [x,y] of pts)if(trees&&random()<.23){
  let s=Math.round(trees*(.15+random()**2)),r=Math.ceil(s*.16)
  pines+='M'+x+' '+(y-s)+'l-'+r+' '+(s+2)+'h'+2*r+'Z'
 }
 return path('M'+pts.join(' L')+' V'+h+' H'+points[0][0]+'Z '+pines,color)
}
const name=data.user.name||'Tanmay Malik'
const hero=circle(795,99,53)+ridge([[325,311],[600,179],[676,94],[755,158],[820,180],[947,52],[1002,106]],306,'#c1c2b5')+
 ridge([[396,310],[662,148],[764,236],[824,172],[868,194],[1002,103]],306,'#89958b',12)+
 ridge([[458,311],[630,228],[779,290],[1010,146]],306,'#485750',23)+
 ridge([[631,310],[826,279],[1005,205]],306,'#25332f',44)+
 path('M512 91q8 1 11 6q4-7 12-9 M568 62q9 0 12 7q4-8 12-9 M586 83q6 1 8 5q4-6 10-6','none','stroke="#242722" stroke-width="2"')+
 seal(54,48,55)+text(131,82,'ANDROID  /  FULL STACK',17,red,'letter-spacing="3" font-family="monospace"')+
 text(51,177,name,69)+text(56,222,'Founder of The NOX Projects',24,black,'font-style="italic"')
save('tanmay',1000,306,name,hero)
for(const [key,n,title] of [['ventures','I','The NOX Projects'],['apps','II','Android & Wear OS'],['notes','III','Engineering notes'],['activity','IV','Contribution activity']]){
 save(key,1000,80,title,seal(53,18,46,n)+text(120,52,title,34)+path('M481 38H941M481 42H941','none','stroke="#ae9a7b"'))
}
const cards=[
 ['projects','The NOX Projects','COMPANY','An Alberta home for my work in','software, design and streetwear.'],
 ['studio','NOX Studio','DESIGN','Brand identities, websites and','custom software for businesses.'],
 ['archive','NOX Archive','WORKSPACE','Shared documents, task boards','and chat on Android and web.'],
 ['afterhours','NOX Afterhours','STREETWEAR','Limited clothing drops and an','online storefront built in Calgary.']]
function date(d){return new Date(d).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})}
for(const [i,[key,title,tag,a,b]] of cards.entries()){
 const p=data[key],x=[400,439,394,407][i],y=[84,69,100,77][i]
 assert(p.pushedAt && p.primaryLanguage)
 save(key,500,262,title,circle(x,y,21)+ridge([[298,264],[x,y+51],[x+32,y+78],[501,91]],262,'#bec1b3')+
 ridge([[320,265],[411,185+i*8],[446,201],[501,142]],262,'#808e81',12)+ridge([[370,266],[501,190]],262,'#33473e',24)+
 seal(38,32,39,'0'+(i+1))+text(92,58,tag,17,red,'letter-spacing="3" font-family="monospace"')+
 text(35,116,title,36)+text(37,153,a,21)+text(37,182,b,21)+text(37,224,p.primaryLanguage.name+' · Pushed '+date(p.pushedAt),16,red))
}
const levels=['NONE','FIRST_QUARTILE','SECOND_QUARTILE','THIRD_QUARTILE','FOURTH_QUARTILE']
const palette=['#e6ddca','#e7b29a','#d77953','#ad402c','#72231d']
const active=days.filter(d=>d.contributionCount).length
const total=cal.totalContributions.toLocaleString('en-US')
const end=date(days.at(-1).date)
let grid=text(51,59,total+' contributions',32)+text(950,56,active+' active days  ·  '+date(days[0].date)+' – '+end,19,black,'text-anchor="end"')
const dx=895/cal.weeks.length
let targets=[],month=''
for(const [i,week] of cal.weeks.entries()){
 const x=Math.round(52+i*dx)
 const label=new Date(week.contributionDays[0].date).toLocaleString('en-US',{month:'short',timeZone:'UTC'})
 if(label!==month && i>0 && i<cal.weeks.length-1) grid+=text(x,99,label,16,'#675c4f')
 month=label
 for(const d of week.contributionDays){
   const y=111+17*d.weekday,level=levels.indexOf(d.contributionLevel)
   assert(level>=0)
   grid+='<rect x="'+x+'" y="'+y+'" width="14" height="14" rx="2" fill="'+palette[level]+'"><title>'+d.date+' · '+d.contributionCount+'</title></rect>'
   if(level)targets.push([x+7,y+7])
 }
}
const stops=Array.from({length:12},(_,i)=>targets[Math.floor((i+.5)*targets.length/12)]||[65+72*i,175])
let motion='',positions=[]
for(const [i,[x,y]] of stops.entries()){
 positions.push(x+' 254',x+' 254')
 const timing=' begin="'+(i*2)+'s" dur="24s" repeatCount="indefinite"'
 motion+='<g opacity="0"><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.004;.028;.033;1"'+timing+'/><circle cx="'+x+'" cy="244" r="3.5" fill="'+black+'"><animate attributeName="cy" values="244;'+y+';'+y+'" keyTimes="0;.029;1"'+timing+'/></circle></g>'
 motion+='<g opacity="0" transform="translate('+x+' '+y+')"><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;.028;.03;.052;1"'+timing+'/>'+path('M0 -15L3 -4L14 0L3 3L0 15L-3 3L-14 0L-3 -4Z',red,'stroke="#fff4df" stroke-width="1.5"')+'</g>'
}
positions.push(positions[0])
motion+='<g transform="translate('+positions[0]+')"><animateTransform attributeName="transform" type="translate" values="'+positions.join(';')+'" dur="24s" repeatCount="indefinite"/>'+path('M0 -15L6 -3L16 9L4 5L0 10L-4 5L-16 9L-6 -3Z',black)+path('M0 -7L3 2H-3Z',red)+'</g>'
grid+='<style>@media (prefers-reduced-motion:reduce){.flight{display:none}}</style><g class="flight">'+motion+'</g>'
grid+=text(52,304,'Daily contributions  /  UTC',16,'#655440')+text(743,304,'Less',16)
palette.forEach((col,i)=>{grid+='<rect x="'+(785+22*i)+'" y="291" width="15" height="15" rx="2" fill="'+col+'"/>'})
grid+=text(900,304,'More',16)
save('calendar',1000,340,total+' contributions through '+end,grid)
console.log(total,'contributions on',active,'days through',end)
