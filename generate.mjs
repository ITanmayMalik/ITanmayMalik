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
const weeks = cal.weeks.slice(0,-1).filter(w=>w.contributionDays.length===7).slice(-26)
assert.equal(weeks.length,26)
const windowDays = weeks.flatMap(w=>w.contributionDays)
const sum = windowDays.reduce((s,d)=>s+d.contributionCount,0)
const levels = ['NONE','FIRST_QUARTILE','SECOND_QUARTILE','THIRD_QUARTILE','FOURTH_QUARTILE']

const totals=weeks.map(w=>w.contributionDays.reduce((s,d)=>s+d.contributionCount,0))
const peak=Math.max(1,...totals)
const heights=totals.map(n=>n ? Math.max(1, Math.round(7*n/peak)) : 0)
const ridge=Array.from({length:7},(_,i)=>{
  const line=heights.map(n=>n<7-i?'  ':n===7-i?'/\\':i<4?'..':'::').join('')
  return '     '+line
})
const rows=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((label,i)=>{
  const cells=weeks.map(w=>{
    const day=w.contributionDays[i], level=levels.indexOf(day.contributionLevel)
    assert(level>=0 && day.weekday===i)
    return '.:oO#'[level]
  })
  return label+'  '+cells.join(' ')
})
const chart=[
  '**'+sum.toLocaleString('en-US')+' contributions** on **'+windowDays.filter(d=>d.contributionCount).length+' active days** across 26 complete weeks.',
  '',date(windowDays[0].date)+' to '+date(windowDays.at(-1).date),'',
  '~~~','     Weekly volume'+(' '.repeat(22))+'Peak: '+peak,...ridge,
  '     '+'-'.repeat(52),...rows,'','     Less  . : o O #  More','~~~'
].map(s=>s.trimEnd()).join('\n')
let readme=fs.readFileSync('profile.md','utf8').replaceAll('\r\n','\n').replace('{{calendar}}',chart)
for(const key of ['projects','studio','archive','afterhours']){
  const p=data[key]
  assert(/^[a-zA-Z0-9-]+$/.test(p.name) && Date.parse(p.pushedAt))
  readme=readme.replace('{{'+key+'}}','['+date(p.pushedAt)+'](https://github.com/ITanmayMalik/'+p.name+')')
}
assert(!/<\w|!\[|\.png|\.svg|\{\{/i.test(readme))
for(const block of readme.split('~~~').filter((_,i)=>i%2)) assert(/^[\x20-\x7e\n]*$/.test(block))
fs.writeFileSync('README.md',readme)
