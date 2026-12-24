import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const {rows,search}=Function(['data.js','search.js'].map(f=>readFileSync(f,'utf8')).join('\n')+'\nreturn {rows:indexCompanies(companies),search}')()
const find=(...args)=>search(rows,...args)
assert.equal(find('').length,600)
for(const r of rows){
  assert.equal(find(r.number)[0].number,r.number)
  assert(find(r.name).some(x=>x.number===r.number&&x.rank===0))
  if(r.old)assert(find(r.old).some(x=>x.number===r.number&&x.rank<=0.5))
}
assert.equal(find('Aarohan Agro Pvt Ltd').filter(x=>x.rank===0).length,2)
assert.equal(find('Aarohan Agro','Telangana','Amalgamated')[0].number,'U62177TG1996PTC124660')
assert.equal(find('U62177TG1996PTC124606')[0].number,'U62177TG1996PTC124660')
assert(find('Everlien Foods')[0].oldMatch)
for(const query of ['!!!','x'.repeat(500),'zzzqqqq','private private private'])assert.equal(find(query).length,0)
assert.equal(find('AarohanAgor').filter(x=>x.name.startsWith('Aarohan Agro')).length,3)
for(const r of rows){
  const typo=r.number.slice(0,-1)+'X'
  assert(find(typo).some(x=>x.number===r.number))
  for(const name of [r.name,r.old].filter(Boolean)){
    const swapped=name[1]+name[0]+name.slice(2)
    assert(find(swapped).some(x=>x.number===r.number),swapped)
  }
}
assert(find('','Maharashtra','Active').every(x=>x.status==='Active'&&x.state==='Maharashtra'))
console.log('Passed all 600 records, typo checks and edge cases')
