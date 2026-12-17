import test from 'node:test'
import assert from 'node:assert/strict'
import {endOfMonth,shift} from '../public/core.js'
import {makeStatement} from '../public/statement-core.js'
const old={id:'INV-1',due:'2026-12-01',amount:'850',paid:'300'}
const next={id:'INV-2',due:'2027-01-01',amount:'400'}
const run=(items,currency='USD')=>makeStatement({client:'Alex',sender:'Sam',currency,items},'2026-12-17')
test('separates overdue from future amounts and removes fully paid items',()=>{
 const result=run([next,old,{...old,id:'PAID',paid:'850'}])
 assert.equal(result.total,'$950.00 USD')
 assert.equal(result.late,'$550.00')
 assert.deepEqual(result.open.map(r=>r.id),['INV-1','INV-2'])
 assert.doesNotMatch(result.email,/PAID/)
 assert.match(result.email,/\$550.00 is past due/)
})
test('reject duplicate IDs, invalid amounts, oversize and zero balances',()=>{
 for(const items of [[old,{...old,id:'inv-1'}],[{...old,paid:'851'}],Array(101).fill(next),[{...old,paid:'850'}],[]])assert.throws(()=>run(items))
})
test('due today is current, three decimal amounts keep their precision',()=>{
 const result=run([{...next,due:'2026-12-17',amount:'44.001',paid:'0.999'}],'KWD')
 assert.equal(result.open[0].amount-result.open[0].paid,43002)
 assert.doesNotMatch(result.email,/past due/)
})
test('month-end offsets include leap years and calendar rollovers',()=>{
 assert.equal(endOfMonth('2028-02-10'),'2028-02-29')
 assert.equal(endOfMonth('2027-02-12'),'2027-02-28')
 assert.equal(shift(endOfMonth('2026-12-01'),30),'2027-01-30')
 assert.equal(shift(endOfMonth('2027-03-01'),30),'2027-04-30')
})
