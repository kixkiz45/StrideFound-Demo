const stop = new Set('a an the and or of in on at to for with is it its was has have my i this that near some very from by as be left lost found'.split(' '))
function singular(word) {
 if(word.length>4 && word.endsWith('ies')) return word.slice(0,-3)+'y'
 if(word.length>4 && /(sses|shes|ches|xes)$/.test(word)) return word.slice(0,-2)
 return word.length>3 && word.endsWith('s') && !/(ss|us)$/.test(word) ? word.slice(0,-1) : word
}
function words(str) {
 return new Set(str.toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>1 && !stop.has(w)).map(singular))
}
function shared(a,b) { return [...a].filter(w=>b.has(w)).length }
const weights = [30,25,15,15,15]
const factors = ['Category','Description','Color','Date','Location']
function score(a,b) {
 const x=words(a.title+' '+a.description), y=words(b.title+' '+b.description)
 const gap=(Date.parse(b.day)-Date.parse(a.day))/86400000*(a.side==='Lost'?1:-1)
 const days=Math.abs(gap)
 const points=[
  a.category===b.category?30:0,
  Math.round(50*shared(x,y)/(x.size+y.size||1)),
  a.color===b.color?15:shared(words(a.color),words(b.color))?8:0,
  gap < -1 ? 0 : days===0?15:days===1?12:days<=3?9:days<=7?5:0,
  a.campus!==b.campus?0:a.place===b.place?15:5
 ]
 return {report:b,points,days,total:points.reduce((sum,n)=>sum+n,0)}
}
export function rank(row,active){
 const adapt=r=>({...r,title:r.itemName,day:r.date,side:r.side==='LOST'?'Lost':'Found'})
 const matches=active.filter(r=>r.owner!==row.owner&&r.side!==row.side)
 .map(r=>score(adapt(row),adapt(r))).filter(m=>m.total>=35)
 .sort((a,b)=>b.total-a.total||a.days-b.days||b.report.id-a.report.id).slice(0,5)
 .map(({report:r,total,points})=>({...r,reportId:r.id,type:r.side.toUpperCase(),score:total,
  reason:points.map((value,i)=>factors[i]+' '+value+'/'+weights[i]).join(' · ')}))
 return {type:row.side,itemName:row.itemName,matches,minimumScore:35,maxResults:5}
}
