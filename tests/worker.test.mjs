import test from 'node:test'
import assert from 'node:assert/strict'
import {batch,offer} from '../api/pro.js'
import worker from '../worker.js'
const env={LS_STORE_ID:'101',LS_VARIANT_ID:'303',LS_CHECKOUT_URL:'https://example.lemonsqueezy.com/checkout/buy/sample'}
const input={license:'test-key-example',starts:['2026-12-26','2027-01-01']}
function mock(status='active',store_id=101,variant_id=303){
 return async()=>Response.json({valid:true,license_key:{status},meta:{store_id,variant_id}})
}
test('reject wrong checkout domains and missing configuration',async()=>{
 assert.equal(offer({...env,LS_CHECKOUT_URL:'https://invalid.example/checkout/buy/abcd'}),null)
 assert.equal((await batch(input,{}))[0],503)
})
test('subscription checks fail closed',async()=>{
 for(const stub of [mock('expired'),mock('disabled'),mock('active',202),mock('active',101,404),async()=>Response.json({valid:false})])
 assert.equal((await batch(input,env,stub))[0],403)
 assert.equal((await batch(input,env,async()=>{throw Error()}))[0],502)
})
test('valid subscription mock yields weekday checks per invoice',async()=>{
 const [status,result]=await batch(input,env,mock())
 assert.equal(status,200)
 assert.deepEqual(result.plans[0],['2026-12-28','2027-01-04','2027-01-11'])
 assert.equal(result.plans.length,2)
})
test('invalid dates and oversized batches rejected',async()=>{
 for(const starts of [[],['2026-02-29'],Array(101).fill('2026-01-01')])assert.equal((await batch({...input,starts},env,mock()))[0],400)
})
test('Cloudflare calendar and disabled billing endpoints',async()=>{
 const request=p=>worker.fetch(new Request('https://example.org/api/'+p),{})
 const res=await request('calendar?start=2027-01-01&interval=7&key=123456789012345678901234')
 assert.equal(res.status,200)
 assert.equal((await res.text()).match(/BEGIN:VEVENT/g).length,3)
 assert.equal((await request('calendar')).status,400)
 assert.deepEqual(await (await request('pro')).json(),{checkout:null})
})
