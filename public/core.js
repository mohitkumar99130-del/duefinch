export const currencies='USD EUR GBP INR CAD AUD NZD CHF JPY CNY HKD SGD AED SAR ZAR MXN BRL ARS COP CLP PEN PHP IDR KRW THB MYR VND TWD BDT PKR LKR NPR NGN GHS KES EGP TRY ILS PLN CZK DKK NOK SEK HUF RON BGN ISK UAH QAR KWD BHD OMR'.split(' ')
const formats=new Map()
function fmt(c){
 if(!formats.has(c)) formats.set(c,new Intl.NumberFormat('en-US',{style:'currency',currency:c}))
 return formats.get(c)
}
export const digits=c=>fmt(c).resolvedOptions().maximumFractionDigits
export const units=(n,c)=> (n/10**digits(c)).toFixed(digits(c))
export const money=(n,c)=>fmt(c).format(n/10**digits(c))
export const today=()=>{let d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
export const shift=(iso,d)=>new Date(Date.parse(iso)+d*86400000).toISOString().slice(0,10)
export const age=(r,now=today())=>(Date.parse(now)-Date.parse(r.due))/86400000
export const status=(r,now)=>r.amount===r.paid?'Paid':age(r,now)>0?'Overdue':age(r,now)===0?'Due today':'Upcoming'
export const date=(iso)=>new Date(iso+'T00:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})
export function validDate(v){return /^(19|20|21)\d\d-\d\d-\d\d$/.test(v)&&Number.isFinite(Date.parse(v))&&shift(v,0)===v}
function parseAmount(v,c){
 const [a,b='']=v.split('.'),d=digits(c)
 if(!/^\d{1,9}(\.\d+)?$/.test(v)||b.length>d)throw Error('Use a number below 1 billion with up to '+d+' decimal places for '+c+'.')
 return Number(a+b.padEnd(d,'0'))
}
export function invoice({client,id,due,amount,paid,email,currency,last},fallback='USD'){
 const c=(currency||fallback).trim().toUpperCase()
 if(!currencies.includes(c))throw Error('Unsupported currency.')
 client=client?.trim();id=id?.trim();email=(email||'').trim()
 if(!client||client.length>80||!id||id.length>36||/[\x00-\x1F\x7F]/.test(client+id))throw Error('Enter a client (1–80 characters) and invoice number (1–36).')
 if(email&&(email.length>160||!/^[-a-zA-Z0-9._+]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)))throw Error('Check the email address or leave it blank.')
 if(!validDate(due)||last&&!validDate(last))throw Error('Use real dates in YYYY-MM-DD format (1900–2199).')
 amount=parseAmount(amount||'',c);paid=parseAmount(paid||'0',c)
 if(!amount||paid>amount)throw Error('Amount must be positive and cover the paid amount.')
 return {client,id,due,amount,paid,email,currency:c,last:last||''}
}
export function summary(rows,now=today()){
 let total=0,paid=0,late=0,open=0,count=0
 for(const r of rows){
  total+=r.amount;paid+=r.paid
  if(r.amount>r.paid){open++;if(age(r,now)>0){late+=r.amount-r.paid;count++}}
 }
 return {total,paid,balance:total-paid,late,open,count,pct:total?Math.round(paid/total*100):0}
}
const columns=['client','id','due','amount','paid','email','currency','last']
const protect=/^[=+@\-\t\r\n＝＋－＠']/
export function csv(rows){
 return [columns.join(','),...rows.map(r=>columns.map(k=>{
 let str=(k==='amount'||k==='paid')?units(r[k],r.currency):r[k]||''
 return '"'+(protect.test(str)?"'":'')+str.replaceAll('"','""')+'"'
 }).join(','))].join('\r\n')
}
export function parseCSV(str,existing=[],fallback='USD'){
 if(str.length>1000000)throw Error('CSV exceeds 1 MB.')
 let lines=[],row=[],field='',quoted=false,end=false
 str=str.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')+'\n'
 for(let i=0;i<str.length;i++){
  const ch=str[i]
  if(quoted){
   if(ch==='"'){if(str[i+1]==='"'){field+='"';i++}else{quoted=false;end=true}}
   else field+=ch
  }else if(ch===','||ch==='\n'){
   row.push(field.trim());field='';end=false
   if(row.length>16)throw Error('Too many columns.')
   if(ch==='\n'){if(row.some(Boolean))lines.push(row);row=[]}
  }else if(ch==='"'&&!field&&!end)quoted=true
  else if(end||ch==='"')throw Error('Check CSV quotes.')
  else field+=ch
 }
 if(quoted||lines.length<2)throw Error('Include a header and at least one complete invoice.')
 const keys=lines.shift().map(k=>k.toLowerCase())
 if(!columns.slice(0,4).every(k=>keys.includes(k))||new Set(keys).size!==keys.length||keys.some(k=>!columns.includes(k)))throw Error('Use the column names in the CSV template.')
 if(existing.length+lines.length>1000)throw Error('Workspace limit is 1,000 invoices.')
 const ids=new Set(existing.map(r=>r.id.toLowerCase()))
 return lines.map((a,i)=>{
  try{
   if(a.length!==keys.length)throw Error('Wrong column count.')
   let r=invoice(Object.fromEntries(keys.map((k,j)=>[k,a[j].startsWith("'")&&protect.test(a[j].slice(1))?a[j].slice(1):a[j]])),fallback)
   if(ids.has(r.id.toLowerCase()))throw Error('Duplicate invoice number.')
   ids.add(r.id.toLowerCase());return r
  }catch(e){throw Error('Row '+(i+2)+' · '+e.message)}
 })
}
export function letter(r,tone,sender){
 const sum=money(r.amount-r.paid,r.currency)+' '+r.currency,when=date(r.due),n=age(r)
 const subject=(tone==='Firm'?'Payment update requested':tone==='Friendly'?'Friendly reminder':'Payment reminder')+' · '+r.id
 const info='Invoice '+r.id+' has an outstanding balance of '+sum+' and '+(n>0?'was due on ':n===0?'is due today, ':'is due on ')+when+'.'
 const ask=tone==='Firm'?'Please confirm the payment date in writing and let me know today if anything is holding up processing.':tone==='Friendly'?'Could you let me know if you need another copy or any details from me?':n>0?'Could you confirm when we can expect payment?':'Please confirm that payment is scheduled by the due date.'
 return {subject,body:'Hi '+r.client+',\n\n'+(tone==='Friendly'?'Just a quick check-in. ':'')+info+'\n\n'+ask+' If you’ve already paid, please disregard this reminder.\n\nThank you'+(sender?',\n'+sender:'!')}
}
export function nextDate(r,now=today()){
 const start=r.last?shift(r.last,7):r.due
 return [start,now,r.due].sort().pop()
}

export function endOfMonth(iso){
 if(!validDate(iso))throw Error('Invalid invoice date')
 const d=new Date(iso)
 d.setUTCMonth(d.getUTCMonth()+1,0)
 return d.toISOString().slice(0,10)
}
