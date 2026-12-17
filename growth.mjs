export const recent=[
 ['How do I follow up after a client misses a promised payment date?', 'Reply in the original thread and reference the agreed date. Try “Hi Jo, you mentioned payment would go through on Tuesday. I haven’t seen it yet. Could you confirm whether it was sent or suggest a revised date?” Check your bank before sending.', 'overdue-invoice-reminder-email','Draft a reminder'],
 ['What should I say if a client paid only part of an invoice?', 'Acknowledge the amount received and ask about the balance. For example, “Thanks for the $300 payment toward invoice 118. The remaining amount is $450. Could you confirm when it will be processed?” Enter $750 as the original amount and $300 as paid.', 'partial-payment-calculator','Calculate the balance'],
 ['Does Net 30 mean the end of next month?', 'When the agreement specifies 30 calendar days from issue, add 30 days to the invoice date. An invoice dated January 31, 2027 is due March 2, 2027 under that rule. End-of-month terms use a different starting point. Check your agreement.', 'net-30-calculator','Find the due date'],
 ['How do I track overdue invoices without sharing my client list?', 'Import a CSV in your browser, filter by Overdue and export a backup. The tracker works locally. Use a private browser profile because anyone with access to that profile can open your workspace.', 'accounts-receivable-aging-report','Prepare a report']
]
recent.unshift(
 ['How do I remind one client about several unpaid invoices?', 'List the invoice number, due date and remaining amount for each open bill. Ask for a payment date only for the overdue portion. Keep separate currencies in separate statements.', 'multiple-invoice-reminder','Prepare a statement'],
 ['Can I track partial payments in Excel?', 'Keep one row per invoice. If a client pays 200 and later pays 150, record 350 as the amount received to date. Our template calculates the balance and days late.', 'invoice-tracker-template','Download the spreadsheet']
)
export const faq=[
 ['How do I start with my own invoices?', 'Select Start fresh or add your first invoice. Your first import or new invoice replaces all sample rows. Keep a backup before clearing browser storage.'],
 ['How do I move to a new phone or domain?', 'On the original site, open My workspace and export CSV. Open the new address, select Import CSV and choose your file. Compare invoice counts and balances for each currency before removing your old data. Use the exact new address for future visits.'],
 ['Can I import a spreadsheet?', 'Export it as a comma-separated CSV. Use client, id, due and amount as column names. Optional columns are paid, email, currency and last. Use YYYY-MM-DD dates and unique invoice numbers. The limit is 1,000 rows per workspace.'],
 ['Can I combine USD and INR?', 'You can track both in the same workspace. Select the currency above the invoice list to see each total separately. Duefinch does not convert exchange rates.'],
 ['Will clients receive automatic emails?', 'No. Open Remind, review the draft and send it from your own email app. Log the sent message to update the follow-up queue. Calendar entries are personal reminders.'],
 ['What happens when a client pays?', 'Open Invoice options and choose Mark paid for a full payment. For a partial payment, edit Amount paid to reflect the total received so far. Remove any future reminders from your calendar manually.'],
 ['Is the invoice tracker free?', 'Yes. Invoice tracking, drafts, CSV backups, aging reports and individual calendar exports are free. Pro adds a batch calendar export for multiple open invoices.']
]
export const tools=[
 ['net-30-calculator','Net 30 due date calculator and EOM comparison','Compare terms counted from the invoice date or the end of the month. Choose Net 7, 15, 30, 45, 60 or 90.','For an invoice dated March 1, Net 30 from issue gives March 31. If the agreement specifies 30 days after the end of March, count from March 31 to get April 30. Some agreements use the end of the following month instead. Confirm the wording and any weekend rule.'],
 ['days-past-due-calculator','Days past due calculator','Compare a payment deadline with any review date. Find the days overdue and the receivables aging bucket.','The due date itself is day zero. From March 1 to April 1 there are 31 elapsed days, putting an unpaid invoice in the 31–60 day bucket.'],
 ['partial-payment-calculator','Partial payment balance calculator','Enter the invoice total and all payments received so far to calculate the unpaid balance in your currency.','For an invoice of $1,250 with deposits of $300 and $200, enter $500 as paid. The remaining balance is $750. Subtract any agreed credits from the original amount before calculating.']
]
export const questions=(rows)=>rows.map(([q,a,url,label])=>`<details><summary>${q}</summary><p>${a} ${url?'<a href="/'+url+'">'+label+' →</a>':''}</p></details>`).join('')
export const links=tools.map(([path,title])=>'<a href="/'+path+'">'+title+' →</a>').join('')
export const block=`<section class="resources"><h2>Free invoice tracker and payment reminders</h2><p>Import a CSV or add an invoice to track unpaid balances. Use Remind to draft an email, or try the <a href="/overdue-invoice-reminder-email">standalone reminder generator</a>. Your invoices stay in this browser. <a href="/faq">See how backups work →</a></p><h2>Free invoice tools</h2><div class="toolgrid"><a href="/invoice-tracker-template">Excel invoice tracker template →</a><a href="/multiple-invoice-reminder">Multiple invoice reminder →</a><a href="/tools">All tools and calculators →</a></div><h2>Recently added questions</h2><small>Added December 17, 2026</small>${questions(recent)}<h2>Frequently asked questions</h2>${questions(faq)}<a href="/faq">All questions and answers →</a></section>`
export function extra(page,brand){
 const header='<header><div class="wrap top">'+brand+'<a href="/" class="btn primary">Open tracker →</a></div></header>'
 const shell=(title,description,content)=>header+'<article class="resources"><h1>'+title+'</h1><p>'+description+'</p>'+content+'<h2>More invoice tools</h2><a href="/tools">Explore templates, reminders and calculators →</a><div class="toolgrid">'+links+'</div><a href="/faq">Read the FAQ →</a></article>'
 for(const [i,[path,title,desc,example]] of tools.entries()){
  page(path,title,desc,shell(title,desc,`<form id="calc" class="panel" data-tool="${i}"></form><h2>Worked example</h2><p>${example}</p><a class="btn primary" href="/#overview">Track this invoice →</a><h2>Related question</h2>${questions([recent[[4,5,3][i]]])}`),'<script type="module" src="/calc.js"></script>')
 }
 const title='Invoice tracker FAQ',desc='Answers about invoice reminders, overdue balances, CSV imports and moving your records to a new device.'
 page('faq',title,desc,shell(title,desc,'<h2>Recently added questions</h2><small>Added December 17, 2026</small>'+questions(recent)+'<h2>Frequently asked questions</h2>'+questions(faq)))
}
export const draft=`<form id="draft" class="panel aging" autocomplete="off">
 <div class="pair"><label>Client<input name="client" maxlength="80" placeholder="Alex"></label><label>Invoice number<input name="id" maxlength="36" placeholder="INV-001"></label></div>
 <div class="pair"><label>Invoice total<input name="amount" inputmode="decimal" maxlength="14" required value="850"></label><label>Already paid<input name="paid" inputmode="decimal" maxlength="14" value="0"></label></div>
 <div class="pair"><label>Due date<input type="date" name="due" required></label><label>Currency<select name="currency"></select></label></div>
 <div class="pair"><label>Sign-off name<input name="sender" maxlength="60" placeholder="Sam"></label><label>Tone<select name="tone"><option>Friendly</option><option>Professional</option><option>Firm</option></select></label></div>
 <label>Editable email<textarea id="result" rows="9"></textarea></label>
 <output id="draftStatus" aria-live="polite"></output>
 <div class="actions"><button>Regenerate</button><button type="button" id="copyDraft" class="primary">Copy email</button></div>
 <small>Changing an input regenerates your draft. Copy your edits before leaving. Nothing is saved or sent.</small></form>`
