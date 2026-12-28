import assert from 'node:assert/strict'
import {broadcast} from './broadcast.mjs'
for(let i=0;i<520;i++){
  const date=new Date(Date.UTC(2026,11,27+7*i)).toISOString().slice(0,10)
  const game=broadcast(date)
  assert.equal(game,broadcast(date))
  const digits=[...game.matchAll(/DIGIT  \[ (\d) \]/g)].map(m=>m[1])
  const clues=[...game.matchAll(/\*\*[ABC]\*\* · Find (.*)/g)].map(m=>['home of all','team that','workspace where','label that','app for making','coach that'].findIndex(key=>m[1].includes(key)))
  assert.equal(new Set(digits).size,6)
  assert.equal(new Set(clues).size,3)
  assert(!clues.includes(-1))
  const code=clues.map(n=>digits[n]).join('')
  const sum=digits.reduce((v,d,j)=>v+(clues.includes(j)?0:Number(d)),0)
  const presets=[...game.matchAll(/\[[ABCD]\]   (\d\d)\.(\d) FM/g)].map(m=>m[1]+m[2])
  assert.equal(new Set(presets).size,4)
  assert.equal(game.split('O N   A I R')[0].match(/\d\d\.\d FM/g).at(-1),code.slice(0,2)+'.'+code[2]+' FM')
  assert.equal(Number(game.split('SIDE B')[0].match(/Tape (\d+)/g).at(-1).slice(5)),sum)
  assert.equal(game.match(/<details>/g).length,game.match(/<\/details>/g).length)
  assert.equal(game.match(/Broadcast unlocked/g).length,1)
  assert.equal(game.match(/All six stations collected/g).length,1)
}
console.log('520 weekly broadcasts passed')
