import {invoice,today,date,money,summary} from './core.js'

export function makeStatement({client,currency,items,sender},now=today()){
 if(!items.length || items.length>100)throw Error('Enter 1–100 invoices.')
 const ids=new Set()
 const open=items.map((fields,i)=>{
  try{
   const r=invoice({...fields,client,currency})
   if(ids.has(r.id.toLowerCase()))throw Error('Invoice number is repeated.')
   ids.add(r.id.toLowerCase())
   return r
  }catch(e){throw Error('Row '+(i+1)+' · '+e.message)}
 }).filter(r=>r.amount>r.paid).sort((a,b)=>a.due.localeCompare(b.due))
 if(!open.length)throw Error('No unpaid balance. No reminder is needed.')
 const {balance,late}=summary(open,now)
 const total=money(balance,currency)+' '+currency
 const subject='Payment update · '+open.length+' open invoice'+(open.length>1?'s':'')+' · '+total
 const lines=open.map(r=>r.id+' — '+money(r.amount-r.paid,currency)+' remaining, due '+date(r.due))
 const timing=late?'Of this total, '+money(late,currency)+' is past due. Could you confirm the expected payment date for the overdue balance?':'Could you confirm that payment is scheduled by the listed due dates?'
 const email=[ 'Subject: '+subject,'','Hi '+client.trim()+',','',
  'I’m following up on the open balance of '+total+' as of '+date(now)+'.','',...lines,'',timing,'',
  'If a payment is already on its way, please share the reference so I can match it to the right invoice.','',
  sender.trim()?'Thank you,':'Thank you!',sender.trim()].join('\n').trim()
 return {open,total,late:money(late,currency),email}
}
