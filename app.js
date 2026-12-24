const byId=id=>document.getElementById(id)
const query=byId('query'), region=byId('region'), condition=byId('condition')
const rows=indexCompanies(companies)
for(const [select,key] of [[region,'state'],[condition,'status']]){
  for(const value of [...new Set(rows.map(r=>r[key]))].sort()) select.add(new Option(value,value))
}
const dateFormat=new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
const colors={'Active':'green','Strike Off':'red','Amalgamated':'blue','Under Liquidation':'amber'}
let matches=[], page=1
const size=12
function row(r){
  const item=document.createElement('details')
  // Only the fixed, bundled directory is used in this markup.
  item.innerHTML=`<summary>
    <div><b>${r.name}</b><code>${r.number}</code>
    ${r.oldMatch?'<small>Formerly '+r.old+'</small>':''}
    ${r.rank>=5?'<small>Close match</small>':''}</div>
    <span>${r.state}</span><time>${dateFormat.format(new Date(r.date))}</time>
    <span class="badge ${colors[r.status]}">${r.status}</span>
    <i aria-hidden="true">⌄</i></summary>
    <div class="extra"><div>Former name<b>${r.old||'None listed'}</b></div>
    <div>Paid-up capital<b>₹${r.capital.toLocaleString('en-IN')}</b></div>
    <button>Copy company number</button></div>`
  const copy=item.querySelector('button')
  copy.onclick=async()=>{
    try{await navigator.clipboard.writeText(r.number);copy.textContent='Copied'}
    catch{copy.textContent='Select the number above to copy'}
  }
  return item
}
function render(){
  const results=byId('results'), total=matches.length
  const pages=Math.ceil(total/size)
  byId('count').textContent=total+' '+(total===1?'company':'companies')
  document.querySelector('nav').hidden=pages<=1
  byId('page').textContent='Page '+page+' of '+pages
  byId('back').disabled=page===1
  byId('next').disabled=page>=pages
  if(!total){
    const filtered=query.value.trim().length<=120&&(region.value||condition.value)
    const suggestion=query.value.trim().length>120?'Shorten your search to 120 characters or fewer.':
      filtered?'Remove the state and status filters or try a shorter name.':'Try a distinctive word from the name or check the company number.'
    results.innerHTML='<article><h2>No companies found</h2><p>'+suggestion+'</p><button>'+(filtered?'Remove filters':'Clear search')+'</button></article>'
    results.querySelector('button').onclick=()=>clear(!filtered)
    return
  }
  results.innerHTML='<div class="head"><span>Company / CIN</span><span>State</span><span>Incorporated</span><span>Status</span></div>'
  results.append(...matches.slice((page-1)*size,page*size).map(row))
}
function update(){
  page=1
  matches=search(rows,query.value,region.value,condition.value)
  const sort=byId('sort').selectedIndex
  if(sort===1)matches.sort((a,b)=>a.name.localeCompare(b.name))
  if(sort>=2)matches.sort((a,b)=>(sort===2?-1:1)*a.date.localeCompare(b.date))
  byId('reset').hidden=!(query.value||region.value||condition.value)
  render()
}
function clear(all){
  if(all)query.value=''
  region.value=condition.value=''
  update()
  query.focus()
}
byId('reset').onclick=()=>clear(true)
query.oninput=region.onchange=condition.onchange=update
for(const button of document.querySelectorAll('#examples button'))button.onclick=()=>{
  query.value=button.textContent
  clear(false)
}
for(const [id,step] of [['back',-1],['next',1]])byId(id).onclick=()=>{
  page+=step
  render()
  byId('count').scrollIntoView({block:'start'})
}
update()
const tips=document.querySelector('dialog')
byId('help').onclick=()=>tips.showModal()
byId('sort').onchange=update
document.addEventListener('keydown',event=>{
  if(tips.open||event.ctrlKey||event.altKey||event.metaKey)return
  if(event.key==='/'&&event.target!==query){
    event.preventDefault()
    query.focus()
  }
  if(event.key==='ArrowDown'&&event.target===query&&matches.length){
    event.preventDefault()
    document.querySelector('summary').focus()
  }
})
