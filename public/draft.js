import {today,shift,invoice,currencies,letter,age} from './core.js'
const form=document.querySelector('#draft')
const control=n=>form.elements.namedItem(n)
control('due').value=shift(today(),-7)
for(const currency of currencies)control('currency').add(new Option(currency,currency))
function generate(){
 const data=Object.fromEntries(new FormData(form))
 const result=document.querySelector('#result')
 try{
  const r=invoice({...data,client:data.client||'there',id:data.id||'INV-001'})
  if(r.paid===r.amount)throw Error('This invoice is fully paid. No reminder is needed.')
  const message=letter(r,data.tone,data.sender.trim())
  result.value='Subject: '+message.subject+'\n\n'+message.body
  document.querySelector('#draftStatus').textContent=age(r)>0?'Days overdue · '+age(r):'This invoice is not overdue yet.'
 }catch(e){result.value='';document.querySelector('#draftStatus').textContent=e.message}
}
form.addEventListener('input',e=>{if(e.target.id!=='result')generate()})
form.onsubmit=e=>{e.preventDefault();generate()}
document.querySelector('#copyDraft').onclick=async()=>{
 const result=document.querySelector('#result')
 if(!result.value)return
 try{await navigator.clipboard.writeText(result.value);document.querySelector('#draftStatus').textContent='Draft copied.'}catch{result.select();document.querySelector('#draftStatus').textContent='Copy the selected text.'}
}
generate()
