import test from 'node:test'
import assert from 'node:assert/strict'
import {invoice,summary,parseCSV,csv,status,nextDate,age,letter} from '../public/core.js'
import calendar,{dates} from '../api/calendar.js'
const data={client:'Carla',id:'A1',due:'2026-03-08',amount:'800.65',paid:'150.40'}
const r=invoice(data)
test('exact partial payment and unpaid balance',()=>{
 assert.deepEqual(summary([r],'2026-03-10'),{total:80065,paid:15040,balance:65025,late:65025,open:1,count:1,pct:19})
 assert.match(letter(r,'Professional','Sam').body,/650\.25/)
})
test('date boundaries and full payments',()=>{
 assert.equal(age(r,'2026-03-09'),1)
 assert.equal(status(r,r.due),'Due today')
 assert.equal(status(r,'2026-03-07'),'Upcoming')
 assert.equal(status({...r,paid:r.amount},'2026-04-01'),'Paid')
 assert.equal(nextDate({...r,last:'2026-03-10'},'2026-03-12'),'2026-03-17')
})
test('bad inputs',()=>{
 for(const diff of [{amount:'0'},{amount:'1e7'},{amount:'-1'},{paid:'900'},{due:'2026-02-29'},{currency:'ABC'},{email:'x@example.org?cc=foo@example.org'},{client:'\n\n'},{id:'a\nb'}])
 assert.throws(()=>invoice({...data,...diff}))
})
test('zero and three decimal currencies',()=>{
 assert.throws(()=>invoice({...data,currency:'JPY'}))
 assert.equal(invoice({...data,currency:'KWD',amount:'900.123'}).amount,900123)
 assert.equal(invoice({...data,currency:'JPY',amount:'1500',paid:'0'}).amount,1500)
})
test('CSV quotes and spreadsheet formula protection',()=>{
 for(const client of ['=2+4','+sum','@test',"'Quote",'-macro','Bob, "Robert"','नमस्ते']){
 const item={...r,client}
 assert.deepEqual(parseCSV(csv([item])),[item])
 }
 assert.match(csv([{...r,client:'=2'}]),/"'=2"/)
})
test('invalid CSV and duplicates rejected',()=>{
 for(const bad of [csv([r,r]),'junk','client,id,due,amount\nA,B,2026-02-28,"90',csv([r])+'\ninvalid'])assert.throws(()=>parseCSV(bad))
 assert.throws(()=>parseCSV(csv([r]),[r]))
})
test('calendar skips weekends and handles year end',()=>{
 assert.deepEqual(dates('2026-12-26',7),['2026-12-28','2027-01-04','2027-01-11'])
})
test('calendar endpoint, format and invalid input',()=>{
 const query={start:'2026-12-17',interval:'7',key:'f'.repeat(24)}
 const res={setHeader(){},end(x){return x},status(n){this.code=n;return this}}
 const out=calendar({method:'GET',query},res)
 assert.equal(out.match(/BEGIN:VEVENT/g).length,3)
 assert.ok(out.endsWith('END:VCALENDAR\r\n'))
 for(const bad of [{interval:'0'},{key:'bad\r\n'},{start:'2026-02-29'}]){
 calendar({method:'GET',query:{...query,...bad}},res)
 assert.equal(res.code,400)
 }
 calendar({method:'POST',query},res)
 assert.equal(res.code,405)
})
