import { broadcast } from './broadcast.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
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
const data=process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2])):await fetchData()
const cal=data.user.contributionsCollection.contributionCalendar
const days=cal.weeks.flatMap(w=>w.contributionDays)
assert(days.length>=365 && days.reduce((s,d)=>s+d.contributionCount,0)===cal.totalContributions)
const date = d => new Date(d).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
const updates = ['projects','studio','archive','afterhours'].map(k => data[k])
  .sort((a,b)=>b.pushedAt.localeCompare(a.pushedAt)).slice(0,2)
  .map(p=>'['+p.name+'](https://github.com/ITanmayMalik/'+p.name+'/commits/main/) · '+date(p.pushedAt))
const weeks = cal.weeks.slice(0,-1).filter(w=>w.contributionDays.length===7).slice(-26)
assert.equal(weeks.length,26)
const windowDays = weeks.flatMap(w=>w.contributionDays)
const sum = windowDays.reduce((s,d)=>s+d.contributionCount,0)
const levels = ['NONE','FIRST_QUARTILE','SECOND_QUARTILE','THIRD_QUARTILE','FOURTH_QUARTILE']
const rows = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((label,i)=>{
  const cells = weeks.map(w=>{
    const day=w.contributionDays[i], level=levels.indexOf(day.contributionLevel)
    assert(level>=0 && day.weekday===i)
    return '·░▒▓█'[level]
  })
  return label+'  '+cells.join(' ')
})
const fence=String.fromCharCode(96).repeat(3)
const chart=['**'+sum.toLocaleString('en-US')+' contributions** across **'+windowDays.filter(d=>d.contributionCount).length+' active days** in the last 26 complete weeks.',
  '',date(windowDays[0].date)+' – '+date(windowDays.at(-1).date),'',fence,...rows,'','     Less  · ░ ▒ ▓ █  More',fence].join('\n')
const readme=fs.readFileSync('profile.md','utf8').replaceAll('\r\n','\n')
  .replace('<!-- game -->',broadcast(cal.weeks.at(-1).contributionDays[0].date))
  .replace('<!-- updates -->','**Recent pushes** · '+updates.join('  /  '))
  .replace('<!-- calendar -->',chart)
assert(!/<img|<svg|!\[|\.png|\.svg|<!--/i.test(readme))
fs.writeFileSync('README.md',readme)
