import {today,shift,age,date,money,units,currencies,invoice,summary,status,csv,parseCSV,letter,nextDate} from './core.js'
import {icon as I} from './icons.js'
const $=s=>document.querySelector(s), modal=$('dialog'), key='duefinch.v1'
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const btn=(act,label,ic='',cls='',extra='')=>`<button type="button" data-do="${act}" class="${cls}" ${extra}>${ic?I(ic):''}${label}</button>`
const small=(act,ic,label,extra='')=>btn(act,'',ic,'square',`title="${label}" aria-label="${label}" ${extra}`)
const choices=(a,v)=>a.map(k=>`<option ${k===v?'selected':''}>${esc(k)}</option>`).join('')
const demos=[
 ['Layers Studio',-12,3250,0],['Orbit Labs',-5,1800,0],['Acme Inc.',2,2400,0],['Capsule',-2,3600,3600],['Luminous',6,1650,0],['Vertex Design',12,2150,0],['Northstar',15,1200,0],['Formworks',-10,7850,7850],['Canvas Co.',-18,6000,6000],['Monument',-23,3300,3300]
]
function initial(){
 return {sample:true,currency:'USD',sender:'',rows:demos.map(([client,n,a,p],i)=>({client,id:'INV-'+(1048-i),due:shift(today(),n),paid:p*100,amount:a*100,email:'',currency:'USD',last:'',logo:i+1}))}
}
let raw='',state,blocked=false
try{raw=localStorage.getItem(key);state=raw?JSON.parse(raw):initial()}catch{state=initial();blocked=true}
let filter='All',q='',page=0,sort='Default',view,current,timer
const rows=()=>state.rows.filter(r=>r.currency===state.currency)
const cash=v=>money(v,state.currency)
function notify(text){clearTimeout(timer);$('#toast').textContent=text;timer=setTimeout(()=>$('#toast').textContent='',3500)}
function error(msg){if(modal.open)$('#error').textContent=msg;else notify(msg)}
function save(changes,msg='Saved'){
 const data={...state,...changes},next=JSON.stringify(data)
 try{
  if(blocked)throw Error()
  if(localStorage.getItem(key)!==raw){error('This workspace changed in another tab. Reload before editing.');return false}
  localStorage.setItem(key,next)
 }catch{error('Storage unavailable. Enable site storage and try again.');return false}
 raw=next;state=data;modal.close();reset();draw();notify(msg);return true
}
function reset(){q='';filter='All';page=0;sort='Default'}
function logo(r){
 const art=['','<path fill="#7158e5" d="M2 18l14-7 14 7-14 8z"/><path fill="#aa95ff" d="M2 14l14-7 14 7-14 8z"/><path fill="#6240df" d="M2 10l14-7 14 7-14 8z"/>','<circle cx="16" cy="16" r="13" fill="#222729"/><ellipse cx="16" cy="16" rx="16" ry="5" transform="rotate(-36 16 16)" stroke="white" stroke-width="2" fill="none"/>','<path fill="#fa7535" d="m2 27 13-23h5l-3 12 8-5 5 16H19l-2-7-4 7Z"/>','<rect x="4" y="9" width="25" height="14" rx="7" transform="rotate(-45 16 16)" fill="#3979ef"/><path d="M11 11l10 10" stroke="white" stroke-width="2"/>','<circle cx="16" cy="16" r="9" fill="none" stroke="#f4ae1e" stroke-width="10" stroke-dasharray="3 2.14"/>']
 return art[r.logo]?`<svg class="logo" viewBox="0 0 32 32" aria-hidden="true">${art[r.logo]}</svg>`:`<span class="initial">${esc(Array.from(r.client)[0].toUpperCase())}</span>`
}
function overview(rs){
 const s=summary(rs),v=s.balance-s.late
 const values=[['Paid',s.paid],['Upcoming',v],['Overdue',s.late]]
 let offset=0
 const ring=values.map(([name,n],i)=>{
  const length=s.total?n/s.total*100:0,gap=length===100?0:Math.min(.65,length/2)
  const seg=length?`<circle class="part${i}" cx="60" cy="60" r="51" pathLength="100" stroke-dasharray="${length-gap} 100" stroke-dashoffset="${-offset}" />`:''
  offset+=length;return seg
 }).join('')
 return `<div class="cards"><section class="valley"><div class="label">Total outstanding <span class="code">${state.currency}</span></div><strong class="big ${cash(s.balance).length>13?'long':''}">${cash(s.balance)}</strong>
 <div class="open">Across ${s.open} unpaid invoice${s.open===1?'':'s'}</div>
 <div class="mini"><div><span>${I('warning')}Overdue</span><b>${cash(s.late)}</b></div><div><span>${I('clock')}Upcoming</span><b>${cash(v)}</b></div></div></section>
 <section class="panel split"><div class="line"><h2>Payment overview</h2><button class="plain report" data-do="reports">View report ${I('arrow')}</button></div>
 <div class="chart"><div class="ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="51" stroke="#eff3f0"/>${ring}</svg><div><b>${s.pct}%</b><span>Collected</span></div></div>
 <div class="legend">${values.map(([k,n],i)=>`<div><i class="part${i}"></i>${k}<b>${cash(n)}</b></div>`).join('')}</div></div></section></div>`
}
function reports(rs){
 const s=summary(rs)
 let bands=['Current','1–30 days','31–60 days','61–90 days','91+ days'].map((title,i)=>{
 const items=rs.filter(r=>r.paid<r.amount&&Math.min(4,Math.max(0,Math.ceil(age(r)/30)))===i)
 const total=summary(items).balance
 return `<div class="band"><b>${title}</b><span>${items.length} invoices</span><progress value="${total}" max="${s.balance||1}"></progress><b>${cash(total)}</b></div>`
 })
 return `<section class="panel aging"><div class="line"><h2>Receivables aging · ${state.currency}</h2>${btn('print','Print / PDF','file')}</div>${bands.join('')}<div class="line"><b>Total outstanding</b><b>${cash(s.balance)}</b></div></section>`
}
function draw(){
 view=['follow-ups','reports'].includes(location.hash.slice(1))?location.hash.slice(1):'overview'
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+view))
 $('#space').textContent=state.sender||'My workspace';$('#avatar').textContent=state.sender?Array.from(state.sender)[0].toUpperCase():'DF'
 const rs=rows(),cs=[...new Set([state.currency,...state.rows.map(r=>r.currency)])]
 const title={overview:'Overview','follow-ups':'Follow-ups',reports:'Reports'}[view]
 $('#board').innerHTML=`<div class="title"><div><h1>${title}</h1>${state.sample?btn('fresh','Sample data <span>·</span> Start fresh '+I('arrow'),'','plain sample'):'<span class="muted">'+I('lock')+' Saved in this browser</span>'}</div>
 <div class="actions">${cs.length>1?'<select id="currency" aria-label="Show currency">'+choices(cs,state.currency)+'</select>':''}${btn('import','Import CSV','up')}${btn('add','Add invoice','plus','primary')}</div></div>
 ${view==='overview'?overview(rs):view==='reports'?reports(rs):'<p class="hint">Open invoices sorted by next check-in. After you log a reminder, the next check is seven days later or on the due date, whichever is later.</p>'+btn('batch','Batch calendar · Pro','calendar')}`
 $('#list').className='panel'
 $('#list').innerHTML=`<div class="line tools"><h2>${view==='overview'?'Invoices':view==='reports'?'Invoice details':'Reminder queue'} <span class="count">${rs.filter(r=>view!=='follow-ups'||status(r)!=='Paid').length}</span></h2>
 <div class="actions"><label class="search">${I('search')}<input id="query" type="search" placeholder="Search invoices..." aria-label="Search invoices" maxlength="80"></label>
 ${view!=='follow-ups'?small('sort','sort','Sort invoices'):''}${small('export','down','Export all invoices as CSV')}</div></div><div id="tabs"></div><div id="table"></div>`
 $('#query').oninput=e=>{q=e.target.value.trim().toLowerCase();page=0;table()}
 if($('#currency'))$('#currency').onchange=e=>save({currency:e.target.value},'Showing '+e.target.value)
 table()
}
function table(){
 const follow=view==='follow-ups'
 let all=rows().filter(r=>(!follow||status(r)!=='Paid')&&(r.client+' '+r.id+' '+r.email).toLowerCase().includes(q))
 const match=(r,f)=>f==='All'||f===status(r)||(f==='Upcoming'&&status(r)==='Due today')
 $('#tabs').innerHTML=['All','Overdue','Upcoming',...follow?[]:['Paid']].map(f=>btn('filter',(f==='All'?'All invoices':f)+' <span>'+all.filter(r=>match(r,f)).length+'</span>','','plain '+(filter===f?'selected':''),'data-f="'+f+'"')).join('')
 let rs=all.filter(r=>match(r,filter))
 if(follow)rs.sort((a,b)=>nextDate(a).localeCompare(nextDate(b))||a.due.localeCompare(b.due))
 else if(sort!=='Default')rs.sort((a,b)=>sort==='Client'?a.client.localeCompare(b.client):sort==='Highest balance'?b.amount-b.paid-a.amount+a.paid:a.due.localeCompare(b.due))
 const fields=['Client','Invoice','Amount',follow?'Next check':'Due date','Status','Actions']
 $('#table').innerHTML=rs.length?`<table><thead><tr>${fields.map(k=>'<th>'+k+'</th>').join('')}</tr></thead><tbody>${rs.slice(page*10,page*10+10).map(r=>{
 const s=status(r),paid=s==='Paid',n=age(r),when=follow?nextDate(r):r.due
 return `<tr data-index="${state.rows.indexOf(r)}"><td><button data-do="edit" class="plain client">${logo(r)}<span>${esc(r.client)}</span></button></td>
 <td>${esc(r.id)}</td><td><b>${cash(r.amount)}</b>${r.paid&&!paid?'<small>'+cash(r.amount-r.paid)+' left</small>':''}</td>
 <td>${follow&&when===today()?'Today':date(when)}${follow&&r.last?'<small>Last '+date(r.last)+'</small>':''}</td><td><span class="pill ${s.split(' ')[0]}">${s==='Overdue'?n+'d overdue':s}</span></td>
 <td><div class="actions">${paid?btn('edit','View','file','rowbtn'):btn('remind','Remind','mail','rowbtn')}${small('menu','more','Invoice options')}</div></td></tr>`
 }).join('')}</tbody></table><div class="bottom">Showing ${page*10+1}–${Math.min((page+1)*10,rs.length)} of ${rs.length}<div class="actions">${small('prev','left','Previous page',page?'':'disabled')}${small('next','right','Next page',(page+1)*10<rs.length?'':'disabled')}</div></div>`:`<div class="empty"><h2>${q||filter!=='All'?'No matching invoices':follow?'No upcoming follow-ups':'No invoices yet'}</h2>${q||filter!=='All'?btn('reset','Clear filters'):btn('add','Add invoice','plus','primary')}</div>`
}
modal.addEventListener('close',()=>{if(!modal.open)modal.replaceChildren()})
function popup(title,html,submit,handler){
 modal.innerHTML=`<form><div class="line"><h2 id="heading">${esc(title)}</h2>${small('close','close','Close')}</div>${html}<div id="error" role="alert"></div>${submit?`<div class="actions end">${btn('close','Cancel')}<button class="primary">${submit}</button></div>`:''}</form>`
 modal.querySelector('form').onsubmit=e=>{e.preventDefault();if(handler)try{handler(Object.fromEntries(new FormData(e.target)))}catch(err){error(err.message)}}
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
const field=(title,name,value='',extra='required')=>`<label>${title}<input name="${name}" value="${esc(value)}" ${extra}></label>`
const select=(title,name,items,v)=>`<label>${title}<select name="${name}">${choices(items,v)}</select></label>`
const explain='<p class="note">Your first invoice or import replaces the sample data.</p>'
function update(r,msg){save({rows:state.rows.map(x=>x===current?r:x),currency:r.currency},msg)}
function editor(r){
 const c=r?.currency||state.currency
 popup(r?'Edit invoice':'Add invoice',(!r&&state.sample?explain:'')+
 field('Client name','client',r?.client,'required maxlength="80" placeholder="Company or contact"')+
 field('Email (optional)','email',r?.email,'type="email" maxlength="160"')+
 '<div class="pair">'+field('Invoice number','id',r?.id,'required maxlength="36" placeholder="INV-001"')+field('Due date','due',r?.due||today(),'type="date" required min="1900-01-01" max="2199-12-31"')+'</div>'+
 '<div class="pair">'+field('Invoice amount','amount',r?units(r.amount,c):'','inputmode="decimal" required placeholder="0.00" maxlength="14"')+field('Amount paid','paid',r?units(r.paid,c):'0','inputmode="decimal" maxlength="14"')+'</div>'+
 select('Currency','currency',currencies,c)+(r?'<div class="line">'+btn('delete','Delete invoice','trash','plain danger')+(r.paid<r.amount?btn('paid','Mark paid','check','plain report'):'')+'</div>':''),
 r?'Save changes':'Save invoice',data=>{
  const val=invoice({...data,last:r?.last}),list=!r&&state.sample?[]:state.rows
  if(list.some(x=>x!==r&&x.id.toLowerCase()===val.id.toLowerCase()))throw Error('Invoice number already exists.')
  if(r)update({...r,...val},'Invoice updated')
  else if(list.length>=1000)throw Error('Workspace limit is 1,000 invoices.')
  else save({rows:[val,...list],sample:false,currency:val.currency},'Invoice added')
 })
}
function reminder(r){
 const tone=age(r)>14?'Firm':age(r)>0?'Professional':'Friendly'
 popup('Payment reminder',`<p>${esc(r.client)} · ${esc(r.id)} · ${cash(r.amount-r.paid)} due</p>
 ${select('Tone','tone',['Friendly','Professional','Firm'],tone)}
 ${field('Subject','subject','','maxlength="180"')}<label>Message<textarea name="body" rows="8" maxlength="1200"></textarea></label>
 <div class="actions">${btn('copy','Copy','copy')}${btn('email','Open email','mail','primary')}</div>
 <p class="hint">${r.email?'To '+esc(r.email)+'.':'Add the recipient in your email app.'} Review and send there, then log it here.</p>
 <div class="line">${btn('calendar','Plan follow-ups','calendar','plain report')}${btn('log','Log as sent','check','plain report')}</div>`)
 const f=modal.querySelector('form').elements
 function change(){const txt=letter(r,f.tone.value,state.sender);f.subject.value=txt.subject;f.body.value=txt.body}
 f.tone.onchange=change;change()
}
 const fold=s=>{let line='',out='';for(const char of s){if(new TextEncoder().encode(line+char).length>73){out+=line+'\r\n ';line=''}line+=char}return out+line}
function plan(r){
 popup('Plan follow-ups',`<p>Three calendar checks for ${esc(r.id)} · ${esc(r.client)}</p>
 ${field('First check','start',nextDate(r),'required type="date" min="'+today()+'" max="2199-12-31"')}
 ${select('Days between checks','interval',['3','7','14'],'7')}
 <p class="hint">Weekend checks move to Monday. Import the .ics file into your calendar. Remove events manually after payment. Only dates, interval and a random ID go to the server.</p>`,
 'Download calendar',async data=>{
 const submit=modal.querySelector('.primary');submit.disabled=true
 try{
 const key=Array.from(crypto.getRandomValues(new Uint8Array(12)),x=>x.toString(16).padStart(2,'0')).join('')
 const res=await fetch('/api/calendar?'+new URLSearchParams({...data,key}))
 if(!res.ok||!res.headers.get('content-type')?.includes('text/calendar'))throw Error()
 const body=await res.text()
 const text=(r.client+' · '+r.id).replace(/[\r\n]/g,' ').replace(/[\\;,]/g,c=>'\\'+c)

 download('duefinch.ics',body.replace(/^SUMMARY:.+$/gm,m=>fold(m+' · '+text)),'text/calendar')
 if(submit.isConnected)modal.close()
 notify('Calendar downloaded')
 }catch{error('Calendar unavailable. Check your connection and retry.')}finally{submit.disabled=false}
 })
}
function download(name,body,mime='text/csv'){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([body],{type:mime+';charset=utf-8'}))
 a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function importer(){
 popup('Import invoices',`<p>Use a comma-separated CSV with client, id, due (YYYY-MM-DD) and amount. Optional columns are paid, email, currency and last (last reminder date). Default currency is ${state.currency}.</p>
 ${btn('template','Download template','down','plain report')}${state.sample?explain:'<p class="hint">Rows will be added to your workspace. Duplicate numbers stop the entire import.</p>'}
 <label>CSV file · 1 MB max<input type="file" name="file" required accept=".csv,text/csv"></label>`,'Import CSV',async ({file})=>{
 const form=modal.querySelector('form')
 try{
 if(file.size>1000000)throw Error('File too large.')
 const list=state.sample?[]:state.rows,add=parseCSV(await file.text(),list,state.currency)
 if(form.isConnected&&modal.open)save({sample:false,rows:[...add,...list],currency:add[0].currency},'Imported '+add.length+' invoices')
 }catch(e){error(e.message)}
 })
}
function settings(){
 popup('My workspace',field('Your name or business (email sign-off)','sender',state.sender,'maxlength="60" placeholder="Your name"')+select('Default and active currency','currency',currencies,state.currency)+
 '<p class="hint">Balances stay separate by currency. Records are stored only in this browser and can be read by others using this profile. Export all invoices before clearing site data.</p><div class="line">'+btn('export','Export CSV','down')+btn('fresh',state.sample?'Clear sample data':'Clear invoices','trash','plain danger')+'</div>','Save settings',({sender,currency})=>save({sender:sender.trim(),currency}))
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-do]');if(!b)return
 const tr=b.closest('tr');if(tr)current=state.rows[Number(tr.dataset.index)]
 const r=current
 switch(b.dataset.do){
 case 'batch':batchExport();break
 case 'settings':settings();break
 case 'fresh':popup(state.sample?'Start fresh?':'Clear all invoices?',state.sample?'<p>Remove the sample invoices and start with an empty tracker.</p>':'<p>This removes every currency and invoice in this browser. Export a backup first. This cannot be undone.</p>'+btn('export','Export CSV','down'),state.sample?'Start fresh':'Clear all invoices',()=>save({sample:false,rows:[]},'Workspace cleared'));break
 case 'add':editor();break
 case 'edit':editor(r);break
 case 'delete':popup('Delete invoice?','<p>Remove '+esc(r.id)+' for '+esc(r.client)+' from your workspace?</p>','Delete invoice',()=>save({rows:state.rows.filter(x=>x!==r)},'Invoice deleted'));break
 case 'menu':popup(r.id+' · '+r.client,'<div class="menu">'+btn('edit','Edit invoice','edit')+(status(r)==='Paid'?'':btn('paid','Mark paid','check')+btn('calendar','Plan follow-ups','calendar')+btn('remind','Draft reminder','mail'))+btn('delete','Delete invoice','trash','danger')+'</div>');break
 case 'paid':popup('Mark invoice paid?','<p>Confirm receipt of the remaining '+cash(r.amount-r.paid)+' for '+esc(r.id)+'.</p>','Mark paid',()=>update({...r,paid:r.amount},'Marked paid'));break
 case 'filter':filter=b.dataset.f;page=0;table();break
 case 'reset':reset();draw();break
 case 'prev':page--;table();break
 case 'next':page++;table();break
 case 'sort':popup('Sort invoices',select('Order','sort',['Default','Earliest due','Highest balance','Client'],sort),'Apply',data=>{sort=data.sort;page=0;modal.close();table()});break
 case 'remind':reminder(r);break
 case 'log':update({...r,last:today()},'Reminder logged');break
 case 'copy':case 'email':{
  const {subject,body}=Object.fromEntries(new FormData(modal.querySelector('form')))
  if(b.dataset.do==='email')location.href='mailto:'+encodeURIComponent(r.email).replace('%40','@')+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
  else try{await navigator.clipboard.writeText('Subject: '+subject+'\n\n'+body);b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1800)}catch{modal.querySelector('textarea').select();error('Select and copy the draft manually.')}
  break
 }
 case 'calendar':plan(r);break
 case 'import':importer();break
 case 'export':download('duefinch-'+today()+'.csv',csv(state.rows));break
 case 'template':download('template.csv',csv([{client:'Example Co',id:'INV-001',due:today(),amount:1000,paid:0,email:'',currency:state.currency}]));break
 case 'reports':location.hash='reports';break
 case 'print':window.print();break
 case 'close':modal.close()
 }
})
window.addEventListener('hashchange',()=>{reset();modal.close();draw();window.scrollTo(0,0)})
let day=today()
setInterval(()=>{if(today()!==day&&!modal.open){day=today();reset();draw()}},30000)
draw()
function batchExport(){
 const list=rows().filter(r=>r.amount>r.paid).sort((a,b)=>a.due.localeCompare(b.due))
 if(!list.length)return notify('No open invoices for this currency.')
 const groups=Array.from({length:Math.ceil(list.length/100)},(_,i)=>i*100+1+'–'+Math.min(list.length,i*100+100))
 popup('Batch calendar · Pro','<p>Three weekly checks per open invoice in '+state.currency+', earliest due first. Only dates and your license key go to the server. The key is checked with Lemon Squeezy for each download.</p>'+select('Invoices','group',groups,groups[0])+field('Pro license key','license','','type="password" required maxlength="128" autocomplete="off"')+'<a class="btn" href="/pricing">Plans and billing</a>','Download calendar',async data=>{
  const submit=modal.querySelector('.primary');submit.disabled=true
  const start=groups.indexOf(data.group)*100,items=list.slice(start,start+100)
  try{
   const response=await fetch('/api/pro',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({license:data.license.trim(),starts:items.map(r=>nextDate(r))})})
   const result=await response.json()
   if(!submit.isConnected||!modal.open)return
   if(!response.ok)return error(result.error||'Unable to export.')
   const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
   const events=result.plans.flatMap((days,i)=>days.flatMap((d,n)=>[
    'BEGIN:VEVENT','UID:'+crypto.randomUUID()+'@duefinch','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+d.replaceAll('-',''),
    fold('SUMMARY:Check '+(n+1)+' · '+(items[i].client+' · '+items[i].id).replace(/[\r\n]/g,' ').replace(/[\\;,]/g,c=>'\\'+c)),
    'CLASS:PRIVATE','TRANSP:TRANSPARENT','END:VEVENT']))
   download('duefinch-batch.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Duefinch//Batch//EN',...events,'END:VCALENDAR',''].join('\r\n'),'text/calendar')
   modal.close();notify('Calendar downloaded')
  }catch{error('Calendar unavailable. Try again later.')}finally{submit.disabled=false}
 })
}
