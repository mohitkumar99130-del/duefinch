fetch('/api/pro').then(r=>r.json()).then(({checkout})=>{
 if(!checkout)return
 const a=document.createElement('a')
 a.href=checkout
 a.textContent='See monthly price and subscribe'
 a.className='btn primary'
 document.querySelector('#offer').replaceChildren('Review the price and renewal terms at checkout. Your plan renews monthly until canceled. ',a)
}).catch(()=>{})
