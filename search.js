function normalize(text){
  return text.toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ')
    .replace(/\bpvt\b/g,'private').replace(/\bltd\b/g,'limited').trim()
}
const compact=s=>s.replaceAll(' ','')
function indexCompanies(rows){
  return rows.map(row=>({...row,id:compact(normalize(row.number)),current:normalize(row.name),former:normalize(row.old)}))
}
// Optimal string alignment distance, including adjacent swaps.
function distance(a,b){
  let prev=Array.from({length:b.length+1},(_,i)=>i), older
  for(let i=1;i<=a.length;i++){
    const next=[i]
    for(let j=1;j<=b.length;j++){
      next[j]=Math.min(prev[j]+1,next[j-1]+1,prev[j-1]+Number(a[i-1]!==b[j-1]))
      if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])
        next[j]=Math.min(next[j],older[j-2]+1)
    }
    older=prev
    prev=next
  }
  return prev[b.length]
}
function near(a,b){
  const limit=a.length>=8?2:a.length>=4?1:0
  return Math.abs(a.length-b.length)<=limit && distance(a,b)<=limit
}
function nameRank(name,q){
  if(!name) return Infinity
  const key=compact(name), term=compact(q)
  if(key===term) return 0
  if(key.startsWith(term)) return 2
  if(key.includes(term)) return 3
  if(near(term,key)) return 5
  const core=name.replace(/ (private )?limited$/, "")
  if(near(term,compact(core))) return 5
  const words=name.split(' ')
  let rank=4
  for(const part of q.split(' ')){
    let i=words.findIndex(w=>w.startsWith(part))
    if(i<0){
      i=words.findIndex(w=>near(part,w))
      if(i<0) return Infinity
      rank=6
    }
    words.splice(i,1)
  }
  return rank
}
function search(rows,input,state='',status=''){
  const q=normalize(input), term=compact(q)
  if(input.trim().length>120||(!q&&input.trim())) return []
  const results=[]
  for(const row of rows){
    if((state&&state!==row.state)||(status&&status!==row.status)) continue
    let rank=0,oldMatch=false
    if(/\d/.test(term)){
      rank=row.id===term?0:row.id.includes(term)?2:near(term,row.id)?5:Infinity
    }else if(q){
      const current=nameRank(row.current,q), former=nameRank(row.former,q)
      oldMatch=former<current
      rank=oldMatch?former+0.5:current
    }
    if(Number.isFinite(rank)) results.push({...row,rank,oldMatch})
  }
  return results.sort((a,b)=>a.rank-b.rank||a.name.localeCompare(b.name)||a.state.localeCompare(b.state))
}
