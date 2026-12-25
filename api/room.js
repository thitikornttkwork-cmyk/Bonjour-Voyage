// Temporary in-memory relay for small, non-persistent game rooms.
// Vercel Fluid Compute may reuse the same instance; rooms expire after inactivity.
// No account details, secrets or chat history are stored permanently.
const {randomBytes}=require('node:crypto');
const rooms=globalThis.bvRooms||(globalThis.bvRooms=new Map());
const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const code=()=>Array.from(randomBytes(8),x=>alphabet[x%32]).join('');
const txt=(v,n=180)=>typeof v==='string'?v.replace(/[\x00-\x1f\x7f]/g,' ').trim().slice(0,n):'';
const numeric=(v,a,b,def)=>Number.isFinite(v)?Math.max(a,Math.min(b,v)):def;
function state(s,id){return {type:'state',id,name:txt(s?.name,20)||'Traveler',x:numeric(s?.x,16,944,360),y:numeric(s?.y,31,524,267),dir:s?.dir===-1?-1:1,walk:!!s?.walk,avatar:s?.avatar===1?1:0,level:['A1','A2','B1'].includes(s?.level)?s.level:'A1',emote:['wave','heart','dance','think','spark'].includes(s?.emote)?s.emote:''}}
function clean(now){for(const [k,r] of rooms){for(const [id,p] of r.players)if(now-p.seen>25000)r.players.delete(id);if((!r.public&&!r.players.has(r.host))||!r.players.size||now-r.last>30000)rooms.delete(k);else r.events=r.events.filter(e=>now-e.ts<25000).slice(-100)}}
module.exports=(req,res)=>{
 res.setHeader('Cache-Control','no-store');res.setHeader('Content-Type','application/json; charset=utf-8');
 if(req.method!=='POST')return res.status(405).json({error:'POST required'});
 if(req.headers['content-length']&&Number(req.headers['content-length'])>7000)return res.status(413).json({error:'Too large'});
 const now=Date.now();clean(now);let b=req.body||{};if(typeof b==='string')try{b=JSON.parse(b)}catch{return res.status(400).json({error:'Invalid request'})}
 let r,room=txt(b.room,8).toUpperCase(),p,id=txt(b.id,40);
 if(b.action==='world'){
 room='PUBLIC';r=rooms.get(room);if(!r){r={public:true,host:null,players:new Map(),events:[],seq:0,last:now};rooms.set(room,r)}
 if(r.players.size>=32)return res.status(409).json({error:'The village is full. Try again in a moment.'});
 id=randomBytes(16).toString('hex');p={id,seen:now,lastPost:0,lastChat:0,state:state(b.state,id)};r.players.set(id,p)
 }else if(b.action==='create'){
  if(rooms.size>=100)return res.status(503).json({error:'Room service busy. Try later.'});
  do{room=code()}while(rooms.has(room));id=randomBytes(16).toString('hex');r={host:id,players:new Map(),events:[],seq:0,last:now};rooms.set(room,r);p={id,seen:now,lastPost:0,lastChat:0,state:state(b.state,id)};r.players.set(id,p)
 }else if(b.action==='join'){
  r=rooms.get(room);if(!r||r.public)return res.status(404).json({error:'Room not found. Ask the host to reopen it.'});if(r.players.size>=8)return res.status(409).json({error:'Room is full'});
  id=randomBytes(16).toString('hex');p={id,seen:now,lastPost:0,lastChat:0,state:state(b.state,id)};r.players.set(id,p)
 }else{
  r=rooms.get(room);p=r?.players.get(id);if(!p)return res.status(404).json({error:'Room expired or relay instance changed. Rejoin or create a new room.'});
  if(b.action==='leave'){r.players.delete(id);if(!r.public&&id===r.host)rooms.delete(room);return res.json({ok:true})}
  if(b.action!=='poll')return res.status(400).json({error:'Invalid action'});
  if(now-p.lastPost<180)return res.status(429).json({error:'Slow down'});p.lastPost=now;p.seen=now;p.state=state(b.state,id);
  if(b.chat&&now-p.lastChat>=300){let text=txt(b.chat.text);if(text){p.lastChat=now;r.events.push({type:'chat',id,name:p.state.name,text,fr:txt(b.chat.fr,240),lang:['en-US','th-TH','fr-FR'].includes(b.chat.lang)?b.chat.lang:'en-US',seq:++r.seq,ts:now})}}
 }
 r.last=now;let after=b.action==='join'||b.action==='create'||b.action==='world'?r.seq:numeric(b.after,0,r.seq,0);
 return res.json({room,id,host:r.host===id,players:[...r.players.values()].map(p=>({...p.state,id:p.id===id?'self':p.id.slice(0,12)})),events:r.events.filter(e=>e.seq>after&&e.id!==id).map(e=>({...e,id:e.id.slice(0,12)})),seq:r.seq});
}
