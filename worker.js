import calendar from './api/calendar.js'
import {offer,batch} from './api/pro.js'
export default {
 async fetch(request,env){
  const url=new URL(request.url)
  const headers=new Headers({'Cache-Control':'private, no-store','X-Robots-Tag':'noindex','X-Content-Type-Options':'nosniff'})
  if(url.pathname==='/api/calendar'){
   let status=200
   const res={status(s){status=s;return this},setHeader:(k,v)=>headers.set(k,v),end:body=>new Response(body,{headers,status})}
   return calendar({method:request.method,query:Object.fromEntries(url.searchParams)},res)
  }
  if(url.pathname==='/api/pro'){
   if(request.method==='GET')return Response.json({checkout:offer(env)},{headers})
   if(request.method!=='POST'||request.headers.get('Content-Type')?.split(';')[0]!=='application/json')return new Response(null,{status:405,headers})
   if(!request.headers.get('Content-Length')||Number(request.headers.get('Content-Length'))>4096)return new Response(null,{status:413,headers})
   const [status,result]=await batch(await request.json().catch(()=>null),env)
   return Response.json(result,{status,headers})
  }
  return env.ASSETS.fetch(request)
 }
}
