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
