// Static adaptation of MatchScorer and TextSimilarity for the Studio demo.
const form = document.querySelector('form')
const samples = {
 Wallet: ['Black wallet','Small black leather wallet with a zip pocket.','Black','NYC Library'],
 Backpack: ['Blue backpack','Blue canvas bag with front pocket.','Blue','NYC Gym'],
 Headphones: ['White headphones','White wireless headphones in a case.','White','NYC Cafeteria']
}
const reports = []
function report(side, category, title, description, color, day, place) {
 reports.push({side,category,title,description,color,day:'2026-09-'+day,place,created:reports.length})
}
report('Found','Wallet','Black wallet','Black leather wallet found on a library table.','Black',11,'NYC Library')
report('Found','Wallet','Red wallet','Leather wallet with a silver clasp.','Red',10,'NYC Cafeteria')
report('Found','Wallet','Two-tone wallet','Black leather card holder.','Black/Red',13,'NYC Gym')
report('Found','Backpack','Canvas backpack','Blue canvas bag with a front pocket.','Blue',10,'NYC Gym')
report('Found','Backpack','Red backpack','Red bag with a key ring.','Red',11,'Pleasantville Library')
report('Found','Headphones','White headphones','Wireless pair in a white case.','White',12,'NYC Cafeteria')
report('Found','Headphones','Blue headphones','Wired headphones with a pouch.','Blue',11,'NYC Gym')
report('Lost','Wallet','Leather wallet','Black wallet with zip pocket.','Black',10,'NYC Library')
report('Lost','Backpack','Blue backpack','Blue canvas backpack with a front pouch.','Blue',10,'NYC Gym')
report('Lost','Headphones','White headphones','Wireless white headphones with a case.','White',10,'NYC Cafeteria')
report('Lost','Wallet','Red wallet','Red leather wallet and keys.','Red',11,'NYC Gym')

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
  a.place===b.place?15:a.place.split(' ')[0]===b.place.split(' ')[0]?5:0
 ]
 return {report:b,points,days,total:points.reduce((sum,n)=>sum+n,0)}
}
function render() {
 const query=Object.fromEntries(new FormData(form))
 // All fixtures are active reports from other people. Never insert form text as HTML.
 const results=reports.filter(r=>r.side!==query.side).map(r=>score(query,r))
  .filter(r=>r.total>=35).sort((a,b)=>b.total-a.total||a.days-b.days||b.report.created-a.report.created).slice(0,5)
 document.querySelector('#heading').textContent='Possible matches ('+results.length+')'
 document.querySelector('#context').textContent=results.length?'Ranked by similarity. Expand a report to see the score.':'No reports reached 35 points. Try a different date or category.'
 document.querySelector('#cards').innerHTML=results.map(({report:r,points,total},i)=>
  '<details '+(i===0?'open':'')+'><summary><div><b>'+r.title+'</b><small>'+r.side+' · '+r.place+' · Sep '+r.day.slice(-2)+'</small></div><strong>'+total+'/100</strong></summary><p>'+r.description+'</p>'+
  points.map((n,j)=>'<div class="score">'+factors[j]+'<progress aria-label="'+factors[j]+'" value="'+n+'" max="'+weights[j]+'"></progress>'+n+' / '+weights[j]+'</div>').join('')+'</details>').join('')
}
form.elements.category.onchange=()=>{
 const [title,description,color,place]=samples[form.elements.category.value]
 for(const [key,value] of Object.entries({title,description,color,place})) form.elements[key].value=value
 render()
}
form.onchange=()=>{if(form.checkValidity())render()}
form.onsubmit=e=>{
 e.preventDefault()
 render()
 if(innerWidth<=780)document.querySelector('section').scrollIntoView()
}
form.onreset=()=>setTimeout(render,0)
render()
