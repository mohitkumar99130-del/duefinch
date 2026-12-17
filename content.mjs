export const footer=brand=>`<footer class="wrap foot">
 <div>${brand}<p>Invoice tracking for freelancers and small teams.</p><small>© 2026 Duefinch</small></div>
 <div><strong>Tools</strong><a href="/tools">All free tools</a><a href="/net-30-calculator">Net 30 &amp; EOM calculator</a><a href="/days-past-due-calculator">Days past due</a><a href="/partial-payment-calculator">Partial payments</a></div>
 <div><strong>Resources</strong><a href="/invoice-tracker-template">Excel invoice tracker</a><a href="/multiple-invoice-reminder">Multiple invoice reminder</a><a href="/overdue-invoice-reminder-email">Reminder email generator</a><a href="/accounts-receivable-aging-report">Aging report</a><a href="/invoice-follow-up-calendar">Follow-up calendar</a></div>
 <div><strong>Duefinch</strong><a href="/about">About us</a><a href="/contact">Contact us</a><a href="/faq">FAQ</a><a href="/pricing">Pricing</a><a href="/privacy">Privacy policy</a><a href="/disclaimer">Disclaimer</a></div>
</footer>`
const support='https://github.com/mohitkumar99130-del/duefinch/issues'
const stamp='<small>Last updated December 17, 2026</small>'
const info=[
 ['about','About us','Duefinch helps freelancers and small businesses track unpaid invoices, reconcile partial payments and write clear follow-ups.',
 `<h2>Why we built Duefinch</h2>
 <p>A client pays part of one invoice and asks for a copy of another. What do you send back? We built Duefinch to make it easy to answer with the right invoice numbers, dates and remaining balance in one message.</p>
 <h2>How it works</h2><p>Start with the <a href="/">invoice tracker</a> or use a <a href="/tools">free tool</a> on its own. You can calculate dates, prepare an email and export a payment schedule without creating an account. You decide what to send and when.</p>
 <h2>What you control</h2><p>Your saved invoices live in your browser. Export a backup before switching devices. The <a href="/privacy">privacy policy</a> lists which features use a server.</p>
 <h2>Help improve the tools</h2><p>Duefinch is an independent software project. You can <a href="https://github.com/mohitkumar99130-del/duefinch">inspect the code and tests</a> or <a href="/contact">suggest a change</a>. If a calculation looks wrong, share a fictional example so we can reproduce it.</p>`],
 ['contact','Contact us','Get help with Duefinch, report a bug, suggest an invoice tool or ask a general privacy question.',
 `<h2>Before you post</h2><p>For a missing invoice, open the same website in the browser profile where you created it. If you have a backup, import the CSV on the <a href="/">tracker</a>. We cannot recover records cleared from your device.</p>
 <div class="support"><h2>Public feedback on GitHub</h2><p>Use a GitHub account to open an issue. Include the tool name, what you expected and what happened. Use invented names, amounts and dates.</p>
 <p><strong>Everyone can see public issues.</strong> Never post invoices, personal details, client data, payment information, license keys or security vulnerabilities.</p>
 <a class="btn primary" href="${support}/new">Open a public issue →</a> <a class="btn" href="${support}">Browse existing issues</a></div>
 <h2>Billing and privacy</h2><p>For confidential billing support, use the support details on your payment receipt. For a private question about your data, request a private contact channel in a public issue without describing the matter. See the <a href="/privacy">privacy policy</a> for local deletion steps.</p>
 <p><a href="/faq">Browse frequently asked questions →</a></p>`],
 ['privacy','Privacy policy','This policy explains how Duefinch handles invoice data, calendar requests, subscription checks and public feedback.',
 `${stamp}<h2>What stays in your browser</h2><p>The tracker stores client names, optional email addresses, invoice references, amounts, payment information, dates and preferences in local storage on this website. This storage is not encrypted by Duefinch. Anyone with access to the same browser profile may be able to read it.</p>
 <p>CSV imports, calculations, email drafts and printable statements are processed in the browser. The multiple-invoice tool reads your local tracker when you choose to load saved invoices. Standalone tools do not save your drafts to our servers.</p>
 <h2>What leaves your device</h2><ul>
 <li><strong>Site delivery.</strong> Our hosting provider processes requests to serve and protect the site. Logs may include your IP address, browser, time and requested URL. The current site uses <a href="https://vercel.com/legal/privacy-policy">Vercel</a>.</li>
 <li><strong>Calendar files.</strong> Individual exports send a start date, interval and random identifier. For Pro batch exports the server receives dates and a subscription key. Names and invoice numbers are added to calendar entries on your device.</li>
 <li><strong>Subscriptions.</strong> When enabled, checkout and billing are handled by <a href="https://www.lemonsqueezy.com/privacy">Lemon Squeezy</a>. The server checks the key with that provider for each batch export. Duefinch does not save the key or collect card numbers in the tracker.</li>
 <li><strong>Feedback.</strong> If you post to <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub</a>, your account name and issue content can be public. Keep sensitive details out of issues.</li></ul>
 <h2>Cookies and analytics</h2><p>Duefinch uses local storage to remember your workspace. We do not add advertising cookies, cross-site tracking scripts or third-party analytics to these pages. External sites have their own data practices.</p>
 <h2>Retention, access and deletion</h2><p>Local records remain until you remove them or your browser clears them. Export a CSV from My workspace to access your records. Edit or delete one invoice from its options menu. To remove all local preferences and records, clear site data for this domain in your browser. Clearing site data is permanent unless you have a backup.</p>
 <p>Saved downloads, clipboard contents, printed statements, email and calendar copies must be deleted separately. If you open a spreadsheet in a cloud service, that service receives your file. Hosting, billing and feedback providers apply their own retention policies.</p>
 <h2>Questions or changes</h2><p>We will update this page and its date when these practices change. <a href="/contact">Contact us</a> about privacy without posting personal information.</p>`],
 ['disclaimer','Disclaimer','Use Duefinch to organize your records. Check every total, due date, recipient and message against your own documents before taking action.',
 `${stamp}<h2>Invoice terms and dates</h2><p>Calculators use the dates and terms you select. For example, the standard Net 30 calculation starts on the invoice date, while the month-end option starts on the last day of that month. Your agreement may use receipt, acceptance or another event. The tools do not account for local holidays or decide when a payment is legally late.</p>
 <h2>Balances and follow-ups</h2><p>Duefinch cannot check your bank account, confirm transfers or resolve disputes. Enter credits and partial payments accurately. Review drafts before sending and remove calendar reminders after payment. The tracker does not guarantee collection or a client response.</p>
 <h2>Professional advice</h2><p>Examples and templates are for general information. Consult a qualified professional about your contract, accounting, taxes, interest, collection notices or local requirements.</p>
 <h2>Backups and other services</h2><p>Keep independent copies of your records. Files and messages opened in other apps are subject to those services’ practices. Read our <a href="/privacy">privacy policy</a> and <a href="/contact">report an error</a> using sample details.</p>`]
]
const groups=[
 ['Organize invoices',[
  ['/','Free invoice tracker','Record payments and find outstanding balances by currency.'],
  ['/invoice-tracker-template','Excel invoice tracker template','Download a free spreadsheet with 200 rows and automatic balance formulas.'],
  ['/accounts-receivable-aging-report','Accounts receivable aging report','Group unpaid invoices by how long they have been overdue.']]],
 ['Check dates and balances',[
  ['/net-30-calculator','Net 30 vs. end of month','Compare the due dates for two ways of counting payment terms.'],
  ['/days-past-due-calculator','Days past due calculator','Find the aging bucket for a chosen review date.'],
  ['/partial-payment-calculator','Partial payment calculator','Check the amount left after a deposit or installment.']]],
 ['Follow up with clients',[
  ['/multiple-invoice-reminder','Multiple invoice reminder','Create a printable statement and one email for several open balances.'],
  ['/overdue-invoice-reminder-email','Payment reminder email','Choose a tone and copy a draft for one invoice.'],
  ['/invoice-follow-up-calendar','Follow-up calendar','Plan three check-ins and import them into your calendar.']]]
]
const template=`<div class="support"><a class="btn primary" href="/duefinch-invoice-tracker.xlsx" download>Download Excel template ↓</a><p>200 invoice rows · No macros · Two decimal places · One currency per sheet</p><a href="/duefinch-invoices.csv" download>Download a sample CSV for Duefinch →</a></div>
<h2>How to track invoices in Excel or Google Sheets</h2>
<ol><li>Open the workbook in Excel, or import it into Google Sheets. Use a separate copy for each currency.</li>
<li>Starting in row 7, fill the blue columns with a client, unique invoice number, due date, total and amount received. Use a real date in the due date column.</li>
<li>Filter Status to Overdue. Set your next follow-up date in the last column. The summary includes all valid rows even when filters are on.</li></ol>
<h2>Example with a partial payment</h2><p>Suppose you billed $850 and received a $300 deposit. Enter 850 under Amount and 300 under Paid to date. The balance is $550. If another $200 arrives, replace 300 with 500. The new balance is $350.</p>
<h2>What does “Check” mean?</h2><p>Look for a missing client or invoice number, an invalid date, a nonpositive total, or a payment larger than the amount billed. Correct flagged rows before using the totals.</p>
<h2>Move the spreadsheet into Duefinch</h2><p>Copy the first five data columns as values into a new sheet. Label the columns <code>client,id,due,amount,paid</code>. Use YYYY-MM-DD dates and plain numbers without currency symbols or grouping. Export CSV and select Import CSV on the <a href="/">tracker</a> with the correct currency selected.</p>
<p>The sample CSV contains two fictitious invoices and uses USD. Importing into an existing workspace adds rows. For one client with several bills, try the <a href="/multiple-invoice-reminder">multiple invoice reminder</a>.</p>`
const statement=`<form id="statement" autocomplete="off" class="panel aging">
<div class="line"><button type="button" id="clear">Clear entries</button><button type="button" id="load">Load from tracker</button></div>
<small id="loadInfo" role="status">Sample figures below. Edit them or start with Clear entries.</small>
<label hidden>Saved invoices<select id="saved"></select></label>
<label>Client or contact<input id="customer" maxlength="80" required></label>
<div class="pair"><label>Currency<select id="currency"></select></label><label>Sign-off name<input id="sender" maxlength="60"></label></div>
<template id="row"><fieldset><legend>Invoice</legend><div class="pair"><label>Invoice number<input name="id" maxlength="36" required></label><label>Due date<input type="date" name="due" required></label></div>
<div class="pair"><label>Amount<input name="amount" inputmode="decimal" maxlength="14" required></label><label>Paid to date<input name="paid" inputmode="decimal" maxlength="14"></label></div><button class="plain danger" type="button">Remove</button></fieldset></template>
<div id="entries"></div><button type="button" id="add">+ Add invoice</button>
<output role="status" id="problem"></output></form>
<section id="prepared" hidden>
<div id="paper"><small>Duefinch</small><h2>Statement of open invoices</h2><p id="recipient"></p>
<div class="ledger"><div><strong>Invoice</strong><strong>Due date</strong><strong>Balance</strong></div></div><div id="sheet" class="ledger"></div>
<div class="line"><span>Past due</span><strong id="late"></strong></div><div class="line"><b>Total outstanding</b><strong id="total"></strong></div><p id="issuer"></p></div>
<h2>Payment reminder email</h2><p>Review the recipient and balances. Changing an invoice will replace your edits.</p>
<textarea id="message" rows="12" aria-label="Editable reminder email"></textarea><div class="actions"><button id="copy" class="primary">Copy email</button><button id="print">Print / Save PDF</button></div></section>
<h2>How to ask for payment on multiple invoices</h2>
<p>Send one list per client and currency. Show each reference, remaining balance and due date. Separate what is overdue from the total so the client knows which payments require attention now.</p>
<h2>Example follow-up</h2><p>Hi Avery, I’m checking on the $550 remaining on INV-101. The other $400 on INV-102 is due next week, bringing the total outstanding to $950. Could you confirm the payment date for INV-101? Thanks, Sam.</p>
<h2>Can I attach the statement?</h2><p>Choose Print / Save PDF and select a PDF destination in your browser. Only the statement appears in the print layout. Check the preview and attach the file in your email app. For a single bill, try the <a href="/overdue-invoice-reminder-email">single invoice email generator</a>.</p>`
export function publish(page,brand){
 const header=`<header><div class="wrap top">${brand}<a class="btn primary" href="/">Open tracker →</a></div></header>`
 for(const [path,title,desc,content,js] of [...info,
  ['invoice-tracker-template','Free invoice tracker template for Excel and Google Sheets','Track paid, partially paid and overdue invoices in one spreadsheet. Download the Excel workbook or use the sample CSV to try Duefinch.',template],
  ['multiple-invoice-reminder','Payment reminder email for multiple invoices','Create one email and a printable statement for one client. Enter partial payments and separate overdue amounts from upcoming invoices.',statement,'statement']
 ]){
  page(path,title,desc,header+`<article class="reading ${js?'statement':''}"><a class="crumb" href="/tools">← Free invoice tools</a><h1>${title}</h1><p>${desc}</p>${content}</article>`,js?'<script type="module" src="/'+js+'.js"></script>':'')
 }
 const title='Free invoice tools for freelancers and small businesses'
 page('tools',title,'Choose a free invoice tracker, spreadsheet, payment reminder template or due date calculator. No account required.',header+
 `<main class="wrap directory"><h1>${title}</h1><p>No signup needed. Choose a task to get started.</p>${groups.map(([name,entries])=>`<h2>${name}</h2><div class="toolgrid">${entries.map(([href,label,text])=>`<a href="${href}"><strong>${label} →</strong><p>${text}</p></a>`).join('')}</div>`).join('')}</main>`)
}
