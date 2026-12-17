import {currencies,today,date,shift,money,units} from './core.js'
import {makeStatement} from './statement-core.js'
const $=s=>document.querySelector(s),form=$('#statement'),list=$('#entries')
const client=$('#customer'),currency=$('#currency'),sender=$('#sender')
for(const c of currencies)currency.add(new Option(c,c))
const fields=['id','due','amount','paid']
function add(item={}){
 const copy=$('#row').content.cloneNode(true)
 for(const name of fields)copy.querySelector('[name="'+name+'"]').value=item[name]??(name==='due'?today():name==='paid'?'0':'')
 list.append(copy)
}
function update(){
 const rows=[...list.children]
 rows.forEach((row,i)=>{
  row.querySelector('legend').textContent='Invoice '+(i+1)
  row.querySelector('button').disabled=rows.length===1
 })
 $('#add').disabled=rows.length>=100
 const items=rows.map(row=>Object.fromEntries(fields.map(k=>[k,row.querySelector('[name="'+k+'"]').value])))
 const output=$('#prepared')
 output.hidden=true
 $('#sheet').replaceChildren()
 $('#message').value=''
 try{
  const now=today()
  const r=makeStatement({client:client.value,currency:currency.value,sender:sender.value,items},now)
  $('#message').value=r.email
  $('#recipient').textContent=client.value+' · '+date(now)
  $('#issuer').textContent=sender.value
  $('#total').textContent=r.total
  $('#late').textContent=r.late
  for(const entry of r.open){
   const line=document.createElement('div')
   for(const value of [entry.id,date(entry.due),money(entry.amount-entry.paid,entry.currency)]){
    const col=document.createElement('span')
    col.textContent=value
    line.append(col)
   }
   $('#sheet').append(line)
  }
  $('#problem').textContent=r.open.length===items.length?'':'Fully paid invoices are excluded.'
  output.hidden=false
 }catch(e){$('#problem').textContent=e.message}
}
function reset(){
 selector.replaceChildren();selector.onchange=null;selector.parentElement.hidden=true
 $('#loadInfo').textContent='Enter the invoices for one client in a single currency.'
 list.replaceChildren();client.value='';sender.value='';currency.value='USD';add();update()
}
$('#clear').onclick=reset
$('#add').onclick=()=>{add();update();list.lastElementChild.querySelector('input').focus()}
list.onclick=e=>{const target=e.target.closest('button');if(target){target.closest('fieldset').remove();update()}}
form.oninput=update
form.onsubmit=e=>{e.preventDefault();update()}
$('#print').onclick=()=>window.print()
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('#message').value);$('#copy').textContent='Copied';setTimeout(()=>$('#copy').textContent='Copy email',1700)}
 catch{$('#message').select();$('#problem').textContent='Copy the selected email manually.'}
}
const selector=$('#saved')
$('#load').onclick=()=>{
 try{
  const state=JSON.parse(localStorage.getItem('duefinch.v1'))
  if(!state||state.sample)throw Error()
  const groups=new Map()
  for(const r of state.rows){
   if(r.amount<=r.paid)continue
   // Split identical names by contact address as well as currency.
   const group=JSON.stringify([r.client,r.email,r.currency])
   if(!groups.has(group))groups.set(group,[])
   groups.get(group).push(r)
  }
  if(!groups.size)throw Error()
  selector.replaceChildren(new Option('Select a client and currency',''))
  const sets=[...groups.values()]
  sets.forEach(([r],i)=>selector.add(new Option([r.client,r.email,r.currency].filter(Boolean).join(' · ')+' ('+sets[i].length+')',String(i))))
  selector.parentElement.hidden=false
  selector.onchange=()=>{
   if(!selector.value)return
   const rows=sets[Number(selector.value)]
   if(rows.length>100){$('#loadInfo').textContent='More than 100 invoices. Enter a smaller selection manually.';return}
   if(!confirm('Replace the current draft with these invoices? Your tracker stays unchanged.'))return
   const first=rows[0]
   list.replaceChildren();client.value=first.client;currency.value=first.currency;sender.value=state.sender||''
   for(const r of rows)add({...r,amount:units(r.amount,r.currency),paid:units(r.paid,r.currency)})
   update()
   $('#loadInfo').textContent='Check that every invoice belongs to the intended recipient.'
  }
  $('#loadInfo').textContent='Only open invoices saved on this device are available.'
 }catch{$('#loadInfo').textContent='No saved open invoices found. Enter invoices below or add them in the tracker.'}
}
client.value='Avery'
add({id:'INV-101',due:shift(today(),-10),amount:'850',paid:'300'})
add({id:'INV-102',due:shift(today(),5),amount:'400'})
update()
