import {publish,footer} from './content.mjs'
import {extra,tools,block,links,draft} from './growth.mjs'
import {rmSync,cpSync,readFileSync,writeFileSync} from 'node:fs'
import {icon} from './public/icons.js'
const write=(path,data)=>writeFileSync('dist/'+path,data)
rmSync('dist',{force:true,recursive:true})
cpSync('public','dist',{recursive:true})
for(const w of [400,700])write(w+'.woff',Buffer.from(readFileSync(w+'.b64','utf8'),'base64'))
const base='https://'+(process.env.SITE_HOST||process.env.VERCEL_PROJECT_PRODUCTION_URL||'duefinch.vercel.app')
if(!/^https:\/\/[a-z0-9.-]+$/i.test(base))throw Error('SITE_HOST must be a hostname')
const guides=[
 ['overdue-invoice-reminder-email','Overdue invoice reminder email generator','Write a courteous request for a payment date. Enter your details, choose a tone and copy the email. No signup required.','Polite payment reminder · 1 day overdue','Hi Alex, I’m checking on invoice 104 for USD 850, due on March 8. Could you confirm when payment is scheduled? I can resend the invoice if helpful. Thanks, Sam.','Following up after a partial payment','Acknowledge the payment you received. Enter that amount in the paid field so the message requests only the remaining balance. Confirm your records before sending.','How to follow up again','If a promised date passes, reference the previous exchange and ask whether a purchase order, approval or invoice correction is missing. Keep a copy of replies in your email app.','overview'],
 ['accounts-receivable-aging-report','Free accounts receivable aging report from CSV','Group outstanding balances by days past due and see which invoices need attention first. Import a CSV or add individual invoices to the report.','Prepare your export','Use client, id, due and amount as the first four column names. Include paid, email and currency if available. Use one row per invoice and dates in YYYY-MM-DD format.','How the buckets work','An invoice due May 1 is current on May 1, one day late on May 2 and 31 days late on June 1. A payment of 200 against a total of 900 leaves 700 in the applicable bucket.','Reconcile your totals','Review the report one currency at a time. Match the outstanding total to your ledger and check for missing payments and credits before following up.','reports'],
 ['invoice-follow-up-calendar','Invoice follow-up calendar for freelancers','Create a three-step payment reminder schedule for your own calendar. Download an ICS file for each open invoice and import it into a compatible calendar.','Choose your first check-in','Start with the due date or the day your client promised to pay. For a payment already late, confirm it is still outstanding before contacting the client.','Set a realistic interval','Choose three, seven or fourteen days between scheduled checks. A Monday start with a weekly interval gives you three Mondays. Weekend dates move forward to Monday.','Close the loop','Each event is a personal prompt. The calendar file is a snapshot. Once paid, mark the invoice paid in Duefinch and remove future checks from your calendar. No client emails are sent automatically.','follow-ups']
]
const brand='<a href="/" class="brand"><img src="/finch.svg" width="38" height="36" alt="">Duefinch</a>'
const pages=new Set()
write('duefinch-invoice-tracker.xlsx',Buffer.from(readFileSync('assets/template.b64','utf8'),'base64'))
write('duefinch-invoices.csv','client,id,due,amount,paid,currency\r\nExample Co,INV-101,2026-12-10,850,300,USD\r\nExample Co,INV-102,2026-12-24,400,0,USD\r\n')
function page(path,title,description,body,script=''){
 if(pages.has(path))throw Error('Duplicate page '+path)
 pages.add(path)
 const canonical=base+'/'+path
 const trail=[['Duefinch',base+'/']]
 if(path==='invoice-tracker-template'||path==='multiple-invoice-reminder'||tools.some(t=>t[0]===path)||guides.some(g=>g[0]===path))trail.push(['Free invoice tools',base+'/tools'])
 trail.push([title,canonical])
 const schema=path?{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:trail.map(([name,item],index)=>({'@type':'ListItem',position:index+1,name,item}))}:{'@context':'https://schema.org','@type':'WebSite',name:'Duefinch',url:canonical}
 write((path||'index')+'.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | Duefinch</title><meta name="description" content="${description}"><link rel="canonical" href="${canonical}"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${canonical}"><meta name="theme-color" content="#ffffff"><meta property="og:site_name" content="Duefinch"><script type="application/ld+json">${JSON.stringify(schema)}</script><link rel="icon" href="/finch.svg"><link rel="stylesheet" href="/style.css">${script}</head><body>${body}
 ${footer(brand)}</body></html>`)
}
page('','Free Invoice Tracker for Freelancers and Small Businesses','Track overdue invoices, record partial payments, draft payment reminders and export an invoice follow-up calendar. Works in your browser with no signup.',
`<header><div class="wrap top">${brand}<nav>${[['grid','Overview'],['bell','Follow-ups'],['chart','Reports']].map(([ic,k])=>`<a href="#${k.toLowerCase()}">${icon(ic)}${k}</a>`).join('')}<a href="/tools">${icon('file')}Tools</a></nav>
<button class="plain workspace" data-do="settings" aria-label="Workspace settings"><span id="avatar">DF</span><span id="space">My workspace</span>${icon('caret')}</button></div></header>
<main class="wrap"><div id="board"><h1>Invoice tracker and payment reminders</h1><p>Track invoices, plan follow-ups and review unpaid balances.</p><noscript>Enable JavaScript to use this workspace.</noscript></div>
<section id="list"></section>
${block}</main>
<dialog aria-labelledby="heading"></dialog><div id="toast" role="status"></div>`,'<script type="module" src="/app.js"></script>')
function article(path,title,desc,text,destination='overview'){
 page(path,title,desc,`<header><div class="wrap top">${brand}<a class="btn primary" href="/#${destination}">Open tracker ${icon('arrow')}</a></div></header><article class="reading"><h1>${title}</h1><p>${desc}</p>${path===guides[0][0]?draft:''}${text}${path===guides[0][0]?'<h2>Second reminder · 7 days overdue</h2><p>Subject · Payment date for invoice 104</p><p>Hi Alex, I’m following up on the $850 invoice due March 8. Could you confirm it reached accounts payable and let me know the scheduled payment date? If the team needs a purchase order number, I can send it today. Thanks, Sam.</p><h2>Firm payment reminder · 30 days past due</h2><p>Subject · Outstanding balance on invoice 104</p><p>Hi Alex, our records still show $850 outstanding on invoice 104, due March 8. Please reply by April 10 with a payment date or the details of any disputed amount. If someone else handles payment, could you introduce us? Thanks, Sam.</p><p>Several open invoices for the same customer? <a href="/multiple-invoice-reminder">Prepare one consolidated payment reminder</a>.</p>':path===guides[1][0]?'<p><a href="/invoice-tracker-template">Download the Excel tracker and CSV example</a> to prepare your first report.</p>':''}<h2>Free calculators</h2><div class="toolgrid">${links}</div></article>`,path===guides[0][0]?'<script type="module" src="/draft.js"></script>':'')
}
for(const [path,title,desc,h,a,j,b,k,c,dest] of guides)article(path,title,desc,`<h2>${h}</h2><p>${a}</p><h2>${j}</h2><p>${b}</p><h2>${k}</h2><p>${c}</p>`,dest)
publish(page,brand)
extra(page,brand)
write('robots.txt','User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: '+base+'/sitemap.xml\n')
if(process.argv.includes('--cloudflare')){
 const headers=JSON.parse(readFileSync('vercel.json')).headers[0].headers
 write('_headers','/*\n'+headers.map(h=>'  '+h.key+': '+h.value).join('\n')+'\n')
}
page('pricing','Invoice tracker pricing','Compare free invoice tracking with Duefinch Pro batch calendar exports.',
 `<header><div class="wrap top">${brand}<a href="/" class="btn">Open tracker</a></div></header>
 <article><h1>Choose your plan</h1><p>Start free without a card. Your invoices stay in this browser.</p>
 <section class="panel aging"><h2>Free · $0</h2><p>Track up to 1,000 invoices. Import and export CSV files, record partial payments, draft reminders and download one invoice schedule at a time.</p><a href="/" class="btn primary">Open free tracker</a></section>
 <section class="panel aging"><h2>Pro · Monthly subscription</h2><p>Export up to 100 open invoices in one calendar file. Schedule three weekly checks per invoice, with weekend checks moved to Monday. Your calendar won’t update automatically after payment.</p>
 <div id="offer">Checkout is currently closed. All free tools remain available.</div>
 <p>Already subscribed? Open Follow-ups, choose Batch calendar and enter the license key from your receipt.</p>
 <a class="btn" href="/#follow-ups">Open follow-ups</a> <a class="btn" href="https://app.lemonsqueezy.com/my-orders">Manage orders</a></section></article>`,'<script type="module" src="/pricing.js"></script>')

write('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[...pages].map(p=>'<url><loc>'+base+'/'+p+'</loc></url>').join('')+'</urlset>')
