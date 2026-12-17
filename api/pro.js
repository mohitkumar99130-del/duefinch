import {dates} from './calendar.js'
export function offer(env){
 const url=env.LS_CHECKOUT_URL
 return /^https:\/\/[a-z0-9-]+\.lemonsqueezy\.com\/checkout\/buy\/[a-z0-9-]+$/i.test(url)&&[env.LS_STORE_ID,env.LS_VARIANT_ID].every(v=>/^\d+$/.test(v))?url:null
}
export async function batch(input,env,request=fetch){
 if(!offer(env))return [503,{error:'Subscriptions are not open yet.'}]
 const {license,starts}=input||{}
 if(typeof license!=='string'||!/^[-\w]{8,128}$/.test(license)||!Array.isArray(starts)||!starts.length||starts.length>100||starts.some(d=>typeof d!=='string'||!/^2[01]\d\d-\d\d-\d\d$/.test(d)||!Number.isFinite(Date.parse(d))||new Date(d).toISOString().slice(0,10)!==d))return [400,{error:'Check the license and select 1–100 valid open invoices.'}]
 try{
  const response=await request('https://api.lemonsqueezy.com/v1/licenses/validate',{method:'POST',headers:{Accept:'application/json'},body:new URLSearchParams({license_key:license}),signal:AbortSignal.timeout(7000),redirect:'error'})
  if(response.status===429||response.status>=500)throw Error()
  const data=await response.json()
  if(!response.ok||data.valid!==true||!['active','inactive'].includes(data.license_key?.status)||String(data.meta?.store_id)!==env.LS_STORE_ID||String(data.meta?.variant_id)!==env.LS_VARIANT_ID)return [403,{error:'A valid Duefinch Pro subscription key is required.'}]
  return [200,{plans:starts.map(d=>dates(d,7))}]
 }catch{return [502,{error:'License check unavailable. Try again later.'}]}
}
export default async function pro(req,res){
 res.setHeader('Cache-Control','no-store')
 res.setHeader('X-Robots-Tag','noindex')
 if(req.method==='GET')return res.json({checkout:offer(process.env)})
 if(req.method!=='POST'||req.headers['content-type']?.split(';')[0]!=='application/json')return res.status(405).end()
 if(Number(req.headers['content-length'])>4096)return res.status(413).end()
 const [status,result]=await batch(req.body,process.env)
 return res.status(status).json(result)
}
