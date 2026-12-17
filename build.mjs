import {extra,tools,block,links,draft} from './growth.mjs'
import {rmSync,cpSync,readFileSync,writeFileSync} from 'node:fs'
import {icon} from './public/icons.js'
const write=(path,data)=>writeFileSync('dist/'+path,data)
rmSync('dist',{force:true,recursive:true})
cpSync('public','dist',{recursive:true})
for(const w of [400,700])write(w+'.woff',Buffer.from(readFileSync(w+'.b64','utf8'),'base64'))
const base='https://'+(process.env.SITE_HOST||process.env.VERCEL_PROJECT_PRODUCTION_URL||'duefinch.vercel.app')
const guides=[
 ['overdue-invoice-reminder-email','Overdue invoice reminder email generator','Write a courteous request for a payment date. Enter your details, choose a tone and copy the email. No signup required.','A first reminder','Hi Alex, I’m checking on invoice 104 for USD 850, due on March 8. Could you confirm when payment is scheduled? I can resend the invoice if helpful. Thanks, Sam.','After a partial payment','Acknowledge the payment you received. Enter that amount in the paid field so the message requests only the remaining balance. Confirm your records before sending.','How to follow up again','If a promised date passes, reference the previous exchange and ask whether a purchase order, approval or invoice correction is missing. Keep a copy of replies in your email app.','overview'],
 ['accounts-receivable-aging-report','Free accounts receivable aging report from CSV','Group outstanding balances by days past due and see which invoices need attention first. Import a CSV or add individual invoices to the report.','Prepare your export','Use client, id, due and amount as the first four column names. Include paid, email and currency if available. Use one row per invoice and dates in YYYY-MM-DD format.','How the buckets work','An invoice due May 1 is current on May 1, one day late on May 2 and 31 days late on June 1. A payment of 200 against a total of 900 leaves 700 in the applicable bucket.','Reconcile your totals','Review the report one currency at a time. Match the outstanding total to your ledger and check for missing payments and credits before following up.','reports'],
 ['invoice-follow-up-calendar','Invoice follow-up calendar for freelancers','Create a three-step payment reminder schedule for your own calendar. Download an ICS file for each open invoice and import it into a compatible calendar.','Choose your first check-in','Start with the due date or the day your client promised to pay. For a payment already late, confirm it is still outstanding before contacting the client.','Set a realistic interval','Choose three, seven or fourteen days between scheduled checks. A Monday start with a weekly interval gives you three Mondays. Weekend dates move forward to Monday.','Close the loop','Each event is a personal prompt. The calendar file is a snapshot. Once paid, mark the invoice paid in Duefinch and remove future checks from your calendar. No client emails are sent automatically.','follow-ups']
]
const brand='<a href="/" class="brand"><img src="/finch.svg" width="38" height="36" alt="">Duefinch</a>'
function page(path,title,description,body,script=''){
 const canonical=base+'/'+path
 write((path||'index')+'.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | Duefinch</title><meta name="description" content="${description}"><link rel="canonical" href="${canonical}"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${canonical}"><meta name="theme-color" content="#ffffff"><link rel="icon" href="/finch.svg"><link rel="stylesheet" href="/style.css">${script}</head><body>${body}
 <footer class="wrap"><span>© Duefinch</span><a href="/faq">FAQ</a><a href="/net-30-calculator">Calculators</a><a href="/pricing">Pricing</a><a href="/overdue-invoice-reminder-email">Reminder emails</a><a href="/accounts-receivable-aging-report">Aging reports</a><a href="/invoice-follow-up-calendar">Follow-up calendar</a><a href="/privacy">Privacy</a></footer></body></html>`)
}
page('','Free Invoice Tracker & Payment Reminders','Track overdue invoices, record partial payments, draft payment reminders and export an invoice follow-up calendar. Works in your browser with no signup.',
`<header><div class="wrap top">${brand}<nav>${[['grid','Overview'],['bell','Follow-ups'],['chart','Reports']].map(([ic,k])=>`<a href="#${k.toLowerCase()}">${icon(ic)}${k}</a>`).join('')}</nav>
<button class="plain workspace" data-do="settings" aria-label="Workspace settings"><span id="avatar">DF</span><span id="space">My workspace</span>${icon('caret')}</button></div></header>
<main class="wrap"><div id="board"><h1>Invoice tracker and payment reminders</h1><p>Track invoices, plan follow-ups and review unpaid balances.</p><noscript>Enable JavaScript to use this workspace.</noscript></div>
<section id="list"></section>
${block}</main>
<dialog aria-labelledby="heading"></dialog><div id="toast" role="status"></div>`,'<script type="module" src="/app.js"></script>')
function article(path,title,desc,text,destination='overview'){
 page(path,title,desc,`<header><div class="wrap top">${brand}<a class="btn primary" href="/#${destination}">Open tracker ${icon('arrow')}</a></div></header><article><h1>${title}</h1><p>${desc}</p>${path===guides[0][0]?draft:''}${text}<h2>Free calculators</h2><div class="toolgrid">${links}</div></article>`,path===guides[0][0]?'<script type="module" src="/draft.js"></script>':'')
}
for(const [path,title,desc,h,a,j,b,k,c,dest] of guides)article(path,title,desc,`<h2>${h}</h2><p>${a}</p><h2>${j}</h2><p>${b}</p><h2>${k}</h2><p>${c}</p>`,dest)
article('privacy','Your data in Duefinch','Invoices, contact details and preferences are stored in this browser on this device. There is no account recovery or automatic backup.',
 `<h2>On your device</h2><p>Anyone using this browser profile can read saved invoices. Use a private device. Clearing site data removes records. Download a CSV backup first and keep it somewhere safe. Private browsing may discard records when closed.</p>
 <h2>Network requests</h2><p>Vercel serves the app and may log requests including IP address, browser information, time and URL. For Pro batch exports, the server checks your license key with Lemon Squeezy and processes dates. Keys are not saved by the app. Checkout and billing are hosted by Lemon Squeezy. There are no third-party trackers or advertising cookies added by Duefinch. Calendar downloads send a start date, interval and random identifier. Client names, invoice references and balances are added on your device.</p>
 <h2>Sharing and deletion</h2><p>Copying a draft, opening a mail app, printing or exporting files places information outside the app. Check recipients and keep these copies private. Delete individual invoices from their menus or clear your records in workspace settings. Delete exported files and calendar events separately.</p>`)
extra(page,brand)
write('robots.txt','User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: '+base+'/sitemap.xml\n')
write('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['',...guides.map(g=>g[0]),...tools.map(t=>t[0]),'faq','pricing','privacy'].map(p=>'<url><loc>'+base+'/'+p+'</loc></url>').join('')+'</urlset>')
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
