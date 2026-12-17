import '../build.mjs'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
const read=p=>readFileSync('dist/'+p,'utf8')
test('all internal links resolve, pages have canonical URLs and sitemap entries',()=>{
 const urls=read('sitemap.xml')
 for(const page of readdirSync('dist').filter(p=>p.endsWith('.html'))){
  const html=read(page)
  assert.ok(urls.includes('<loc>'+html.match(/rel="canonical" href="([^"]+)"/)[1]+'</loc>'))
  for(const [,path] of html.matchAll(/(?:src|href)="\/(.*?)"/g)){
   const file=path.split('#')[0]||'index'
   assert.ok(existsSync('dist/'+file)||existsSync('dist/'+file+'.html'),file)
  }
 }
 assert.match(read('index.html'),/Recently added questions/)
 assert.match(read('index.html'),/Frequently asked questions/)
})
import {parseCSV} from '../public/core.js'
test('every page has unique search metadata, structured data and trust links',()=>{
 const titles=new Set(),descriptions=new Set()
 for(const file of readdirSync('dist').filter(s=>s.endsWith('.html'))){
  const page=read(file)
  const title=page.match(/<title>(.*?)<\/title>/)[1]
  const desc=page.match(/<meta name="description" content="([^"]+)"/)[1]
  assert.ok(title&&desc&&!titles.has(title)&&!descriptions.has(desc))
  titles.add(title);descriptions.add(desc)
  for(const path of ['about','contact','disclaimer','privacy','tools'])assert.ok(page.includes('href="/'+path+'"'))
  const json=JSON.parse(page.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
  assert.equal(json['@type'],file==='index.html'?'WebSite':'BreadcrumbList')
 }
 assert.equal(titles.size,read('sitemap.xml').match(/<loc>/g).length)
})
test('template exports open as workbook and importable CSV',()=>{
 assert.equal(readFileSync('dist/duefinch-invoice-tracker.xlsx').subarray(0,2).toString(),'PK')
 assert.equal(parseCSV(read('duefinch-invoices.csv')).length,2)
})
