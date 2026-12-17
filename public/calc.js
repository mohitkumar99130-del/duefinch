import {today,shift,endOfMonth,age,date,invoice,money,currencies,validDate} from './core.js'
const form=document.querySelector('#calc'),tool=Number(form.dataset.tool)
const when=(name,label,value)=>`<label>${label}<input required type="date" name="${name}" min="1900-01-01" max="2199-12-31" value="${value}"></label>`
form.innerHTML=(tool===2?`<label>Invoice amount<input name="amount" inputmode="decimal" required maxlength="14" value="1250"></label><label>Total paid<input name="paid" inputmode="decimal" required maxlength="14" value="500"></label><label>Currency<select name="currency">${currencies.map(c=>'<option>'+c+'</option>').join('')}</select></label>`:tool===0?when('due','Invoice date',today())+'<label>Payment terms<select name="days">'+[7,15,30,45,60,90].map(n=>'<option value="'+n+'" '+(n===30?'selected':'')+'>Net '+n+'</option>').join('')+'</select></label>':when('due','Invoice due date',shift(today(),-31))+when('review','Review date',today()))+'<output aria-live="polite"></output><button class="primary">Calculate</button>'
function compute(){
 const data=Object.fromEntries(new FormData(form)),out=form.querySelector('output')
 try{
  if(tool===2){
   const r=invoice({...data,id:'1',client:'Example',due:today()})
   out.textContent='Remaining balance · '+money(r.amount-r.paid,r.currency)+' '+r.currency
  }else{
   if(!validDate(data.due)||tool===1&&!validDate(data.review))throw Error('Choose dates between 1900 and 2199.')
   if(!tool){
    const format=d=>new Date(d).toLocaleDateString('en-US',{weekday:'long',timeZone:'UTC'})+', '+date(d)+([0,6].includes(new Date(d).getUTCDay())?' · Weekend':'')
    const end=endOfMonth(data.due)
    out.textContent='Net '+data.days+' from issue · '+format(shift(data.due,Number(data.days)))+'\n'+data.days+' days after month-end · '+format(shift(end,Number(data.days)))
   }else{
    const n=age(data,data.review)
    out.textContent=n<0?(-n)+' days remaining · Current':!n?'Due today · Current':n+' day'+(n===1?'':'s')+' overdue · '+['1–30','31–60','61–90','91+'][Math.min(3,Math.floor((n-1)/30))]+' days'
   }
  }
 }catch(e){out.textContent=e.message}
}
form.onsubmit=e=>{e.preventDefault();compute()}
form.oninput=compute
compute()
