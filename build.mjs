import {readFileSync,writeFileSync} from 'node:fs'
const [header,...lines]=readFileSync('companies.csv','utf8').trim().split(/\r?\n/)
// The supplied export contains no quoted fields. Reject schema changes.
if(header!=='company_number,name,old_name,state,incorporated,status,paid_up_capital_inr'||lines.length!==600) throw Error('Unexpected export')
const rows=lines.map(line=>{
  const fields=line.split(',')
  if(fields.length!==7||line.includes('"')) throw Error('Unexpected CSV format')
  const [number,name,old,state,date,status,capital]=fields
  return {number,name,old,state,date,status,capital:Number(capital)}
})
writeFileSync('data.js','const companies = '+JSON.stringify(rows,null,1)+';\n')
