import './build.mjs'
import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {extname} from 'node:path'
import calendar from './api/calendar.js'
const headers=JSON.parse(readFileSync('vercel.json')).headers[0].headers
createServer((req,res)=>{
 for(const {key,value} of headers)res.setHeader(key,value)
 const url=new URL(req.url,'http://localhost')
 if(url.pathname==='/api/calendar'){
  req.query=Object.fromEntries(url.searchParams)
  res.status=n=>{res.statusCode=n;return res}
  return calendar(req,res)
 }
 const file=url.pathname==='/'?'index.html':url.pathname.slice(1)+(extname(url.pathname)?'':'.html')
 const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.woff':'font/woff','.svg':'image/svg+xml','.txt':'text/plain','.xml':'application/xml'}
 try{
  if(!/^[\w.-]+$/.test(file))throw Error()
  const content=readFileSync('dist/'+file)
  res.setHeader('Content-Type',mime[extname(file)]||'text/plain')
  res.end(content)
 }catch{res.writeHead(404);res.end()}
}).listen(4317,'127.0.0.1')
