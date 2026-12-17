// A stateless calendar service. Only dates, a cadence and an opaque random ID cross the network.
const move=(d,n)=>new Date(Date.parse(d)+n*86400000).toISOString().slice(0,10)
export function dates(start,interval){
 return [0,1,2].map(i=>{
  let d=move(start,interval*i),day=new Date(d).getUTCDay()
  return day===0?move(d,1):day===6?move(d,2):d
 })
}
export default function calendar(req,res){
 res.setHeader('Cache-Control','private, no-store')
 res.setHeader('X-Robots-Tag','noindex')
 if(req.method!=='GET')return res.status(405).end()
 const {start,interval,key}=req.query
 if(typeof start!=='string'||!/^(19|20|21)\d\d-\d\d-\d\d$/.test(start)||!Number.isFinite(Date.parse(start))||move(start,0)!==start||!['3','7','14'].includes(interval)||typeof key!=='string'||!/^[a-f0-9]{24}$/.test(key))return res.status(400).end('Invalid schedule')
 const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
 const events=dates(start,Number(interval)).flatMap((d,i)=>[
  'BEGIN:VEVENT','UID:'+key+'-'+i+'@duefinch','DTSTAMP:'+stamp,
  'DTSTART;VALUE=DATE:'+d.replaceAll('-',''),'SUMMARY:Invoice follow-up '+(i+1)+' of 3',
  'DESCRIPTION:Open Duefinch and check payment before following up.',
  'TRANSP:TRANSPARENT','CLASS:PRIVATE','END:VEVENT'])
 res.setHeader('Content-Type','text/calendar; charset=utf-8')
 res.setHeader('Content-Disposition','attachment; filename="duefinch.ics"')
 return res.end(['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Duefinch//Follow-ups//EN',...events,'END:VCALENDAR',''].join('\r\n'))
}
