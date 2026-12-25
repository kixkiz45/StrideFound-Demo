
export class ApiError extends Error {
  constructor(message, status, fieldErrors = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}
import { rank } from './rank.js'

// These identities and this passphrase are deliberately public. No external requests.
const key = 'stridefound.demo.v1'
const pass = 'CampusDemo7!'
const person = (id, name, username, userType) => ({id,name,username,userType,email:username+'@example.test'})
function initial() {
 const users=[person(1,'Jordan Lee','student','STUDENT'),person(2,'Casey Chen','admin','ADMIN'),person(3,'Sam Park','faculty','FACULTY')]
 const reports=[]
 function seed(owner, side, itemName, category, color, description, day, place, campus='NYC', status='ACTIVE') {
  const user=users[owner-1]
  reports.push({id:reports.length+1,owner,ownerName:user.name,ownerEmail:user.email,side,itemName,category,color,description,
   date:'2026-09-'+String(day).padStart(2,'0'),campus,place,status,shareEmail:false,
   pickupInstructions:side==='FOUND'?'Ask the campus desk and describe the item.':'',removalReason:status==='REMOVED'?'Duplicate listing.':''})
 }
 seed(1,'LOST','Black wallet','Wallet','Black','Small black leather wallet with a zip pocket.',10,'Library')
 seed(3,'FOUND','Black wallet','Wallet','Black','Black leather wallet found on a library table.',11,'Library')
 seed(3,'FOUND','Red wallet','Wallet','Red','Leather wallet with a silver clasp.',10,'Cafeteria')
 seed(2,'FOUND','Brown wallet','Wallet','Brown','Brown leather wallet with a zip pocket.',13,'Gym')
 seed(1,'FOUND','Blue backpack','Bag','Blue','Blue canvas backpack with a front pocket.',10,'Gym')
 seed(3,'LOST','Blue canvas bag','Bag','Blue','Canvas backpack with a front pocket.',9,'Gym')
 seed(3,'FOUND','White headphones','Electronics','White','Wireless pair in a case.',12,'Cafeteria')
 seed(1,'LOST','Headphones','Electronics','White','White wireless headphones in a case.',11,'Cafeteria')
 seed(2,'LOST','Red scarf','Clothing','Red','Red wool scarf with fringe.',8,'Student Center','Westchester')
 seed(1,'FOUND','Keys','Keys','Gray','Ring with three keys.',7,'Library','NYC','RESOLVED')
 seed(1,'LOST','Phone','Phone','White','In a white case.',6,'Library','NYC','WITHDRAWN')
 seed(1,'FOUND','Keys','Keys','Gray','Spare key ring.',7,'Library','NYC','REMOVED')
 return {users,reports,current:null}
}
const db=JSON.parse(sessionStorage.getItem(key)||'null') || initial()
function save(value) {
 sessionStorage.setItem(key,JSON.stringify(db))
 return structuredClone(value)
}
function fail(message,status=400){throw new ApiError(message,status)}
export async function apiRequest(path,{method='GET',body={}}={}){
 const {pathname,searchParams:q}=new URL(path,location.origin)
 const identity=body.email?.trim().toLowerCase()
 const account=db.users.find(u=>u.email===identity||u.username===identity)
 if(pathname==='/api/auth/logout'){db.current=null;return save(null)}
 if(pathname==='/api/auth/register'){
  if(!/^[a-z0-9._+-]+@example\.test$/.test(identity))fail('Use a fictional address ending in @example.test.')
  if(account)fail('This demo email is already in use.',409)
  if(body.password!==pass)fail('Use the displayed demo password.')
  const created=person(db.users.length+1,body.name.trim(),identity.split('@')[0],body.userType==='FACULTY'?'FACULTY':'STUDENT')
  db.users.push(created)
  return save(created)
 }
 if(pathname==='/api/auth/login'){
  if(!account||body.password!==pass)fail('Incorrect demo username, email or password. Try the details shown above.',401)
  db.current=account.id
  return save(account)
 }
 const user=db.users.find(u=>u.id===db.current)
 if(!user)fail('Log in to the demo.',401)
 if(pathname==='/api/auth/me')return user
 const reports=[...db.reports].reverse()
 const active=reports.filter(r=>r.status==='ACTIVE')
 if(pathname==='/api/reports/mine')return reports.filter(r=>r.owner===user.id)
 if(pathname==='/api/reports'){
  const text=(q.get('q')||'').toLowerCase()
  const rows=active.filter(r=>[r.itemName,r.description,r.category,r.place,r.campus,r.color].join(' ').toLowerCase().includes(text)
   && ['side','category','campus','place','color'].every(k=>!q.get(k)||r[k].toLowerCase().includes(q.get(k).toLowerCase()))
   && (!q.get('dateFrom')||r.date>=q.get('dateFrom')) && (!q.get('dateTo')||r.date<=q.get('dateTo')))
  const page=Number(q.get('page')),size=Number(q.get('size'))||6
  return {items:rows.slice(page*size,(page+1)*size),totalItems:rows.length,totalPages:Math.ceil(rows.length/size),page,size}
 }
 if(['/api/reports/lost','/api/reports/found'].includes(pathname)){
  const row={...body,id:reports.length+1,owner:user.id,ownerName:user.name,ownerEmail:user.email,side:pathname.split('/').pop().toUpperCase(),status:'ACTIVE'}
  db.reports.push(row)
  return save(row)
 }
 const admin=pathname.startsWith('/api/admin/')
 if(admin&&user.userType!=='ADMIN')fail('Admin only.',403)
 if(pathname==='/api/admin/reports')return reports.filter(r=>!q.get('status')||r.status===q.get('status'))
 const row=reports.find(r=>r.id===Number(pathname.match(/reports\/(\d+)/)?.[1]))
 if(!row)fail('Report not found.',404)
 if(admin&&pathname.endsWith('/remove')&&row.status==='ACTIVE'&&body.reason?.trim()){
  row.removedByName=user.name
  row.removalReason=body.reason.trim()
  row.status='REMOVED'
  return save(row)
 }
 if(method==='GET'&&!pathname.endsWith('/matches'))return row
 if(row.owner!==user.id)fail('This report belongs to another user.',403)
 if(row.status!=='ACTIVE')fail('Report is closed.',409)
 if(pathname.endsWith('/matches'))return rank(row,active)
 if(method==='PUT')return save(Object.assign(row,body))
 if(pathname.endsWith('/resolve')){row.status='RESOLVED';return save(row)}
 if(pathname.endsWith('/withdraw')){row.status='WITHDRAWN';return save(row)}
 fail('Unknown operation.',404)
}
