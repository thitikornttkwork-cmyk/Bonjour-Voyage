// Peer-to-peer room. The host relays validated state; no chat history stored on a server.
const peers=new Map(),connections=new Map();let peer=null,host=false,hostConn=null,roomCode="",pname="Alex",myBubble=null,chatVoice=true,chatAuto=false,chatBusy=false;
const chatCache=new Map(), quick=[
["Bonjour !","Hello!","สวัสดี!"],["Comment ça va ?","How are you?","สบายดีไหม"],["Venez avec moi !","Come with me!","มากับฉันสิ"],["On étudie ensemble ?","Shall we study together?","มาเรียนด้วยกันไหม"],["Merci beaucoup !","Thank you very much!","ขอบคุณมาก"],["Je ne comprends pas.","I don't understand.","ฉันไม่เข้าใจ"],["Pouvez-vous m’aider ?","Can you help me?","ช่วยฉันได้ไหม"],["À bientôt !","See you soon!","ไว้เจอกัน"]
];
const roomStatus=t=>$("onlineStatus").textContent=t;
function safeText(v,max=180){return typeof v==="string"?v.replace(/[\x00-\x1f\x7f]/g," ").trim().slice(0,max):""}
function setName(){pname=safeText($("playerName").value,20)||"Alex";try{localStorage.setItem("bv-name",pname)}catch{}}
function chatSpeak(text,lang){if(!chatVoice||!text||!('speechSynthesis'in window))return;if(activeAudio||speechSynthesis.speaking){$("chatStatus").textContent="Tap a chat line to hear it after the current voice.";return}let u=new SpeechSynthesisUtterance(text);u.lang=lang;let v=speechSynthesis.getVoices().find(x=>x.lang.toLowerCase()===lang.toLowerCase())||speechSynthesis.getVoices().find(x=>x.lang.toLowerCase().startsWith(lang.slice(0,2)));if(v)u.voice=v;u.rate=.95;u.volume=typeof getVoiceVolume==='function'?getVoiceVolume():1;u.onerror=()=>{$("chatStatus").textContent="Voice unavailable on this device."};speechSynthesis.speak(u)}
function langOf(t){return /[\u0e00-\u0e7f]/.test(t)?"th-TH":$("chatLang").value}
const knownFrench=new Map(quick.flatMap(([fr,en,th])=>[[en.toLowerCase(),fr],[th,fr],[fr.toLowerCase(),fr]]).concat([["this is","c’est"],["hello","bonjour"],["hi","salut"],["thanks","merci"],["good night","bonne nuit"],["how are you","comment ça va ?"]]));
async function translateToFrench(t,lang){
 if(lang.startsWith("fr"))return t;let known=knownFrench.get(t.trim().toLowerCase());if(known)return known;let k=lang+"|"+t;if(chatCache.has(k))return chatCache.get(k);
 if(!chatAuto)return "";try{let bytes=new TextEncoder().encode(t);if(bytes.length>450)return "";let u="https://api.mymemory.translated.net/get?langpair="+lang.slice(0,2)+"%7Cfr&q="+encodeURIComponent(t);let r=await fetch(u,{signal:AbortSignal.timeout(8000)});let j=await r.json();if(j.responseStatus!==200||!j.responseData?.translatedText)return "";let val=safeText(j.responseData.translatedText,240);if(val)chatCache.set(k,val);return val}catch{return ""}
}
function addChat(m,own=false){
 let d=document.createElement("div");d.className="chatLine";let n=document.createElement("b");n.textContent=m.name+" · ";let t=document.createElement("span");t.textContent=m.text;d.append(n,t);
 if(m.fr&&m.fr!==m.text){let p=document.createElement("div");p.className="chatTranslation";p.textContent="🇫🇷 "+m.fr;d.append(p)}
 let button=document.createElement("button");button.type="button";button.textContent="🔊";button.className="tiny";button.onclick=()=>chatSpeak(m.fr||m.text,m.fr?"fr-FR":m.lang);d.append(button);
 if(!m.fr&&!m.lang.startsWith("fr")){let tr=document.createElement("button");tr.type="button";tr.textContent="FR";tr.className="tiny";tr.onclick=async()=>{if(!chatAuto){$("chatStatus").textContent="Enable online translation to translate this message.";return}tr.disabled=true;let v=await translateToFrench(m.text,m.lang);if(v){m.fr=v;let p=document.createElement("div");p.className="chatTranslation";p.textContent="🇫🇷 "+v;d.insertBefore(p,button);chatSpeak(v,"fr-FR");tr.remove()}else{tr.disabled=false;$("chatStatus").textContent="Translation unavailable. Try again."}};d.append(tr)}
 $("chatLog").append(d);while($("chatLog").childNodes.length>70)$("chatLog").firstChild.remove();$("chatLog").scrollTop=$("chatLog").scrollHeight;
 if(own)myBubble={text:m.fr||m.text,until:performance.now()+6500};else if(peers.has(m.id))peers.get(m.id).bubble={text:m.fr||m.text,until:performance.now()+6500};
 chatSpeak(m.fr||m.text,m.fr?"fr-FR":m.lang);
}
function chatMessage(text,fr="",lang=langOf(text)){return {type:"chat",id:peer?.id||"local",name:pname,text:safeText(text),fr:safeText(fr,240),lang:["th-TH","en-US","fr-FR"].includes(lang)?lang:"en-US"}}
function broadcast(p,except=""){for(const [id,conn] of connections)if(id!==except&&conn.open)try{conn.send(p)}catch{}}
function sendPacket(p){if(host)broadcast(p);else if(hostConn?.open)try{hostConn.send(p)}catch{}}
async function sendChat(text,pretranslated="",lang=langOf(text)){
 text=safeText(text);if(!text||chatBusy)return;setName();chatBusy=true;$("sendChat").disabled=true;
 let fr=pretranslated||await translateToFrench(text,lang);let p=chatMessage(text,fr,lang);addChat(p,true);sendPacket(p);if(!fr&&chatAuto&&!lang.startsWith("fr"))$("chatStatus").textContent="Sent original message; translation unavailable.";chatBusy=false;$("sendChat").disabled=false;
}
function localState(){return {type:"state",id:peer?.id,name:pname,x:player.x,y:player.y,dir:player.dir,walk:player.walk>0,avatar,level,emote:typeof localEmote==='function'?localEmote():''}}
function validState(p,id){if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.y)||!walkable(p.x,p.y))return null;return {type:"state",id,name:safeText(p.name,20)||"Traveler",x:p.x,y:p.y,dir:p.dir===-1?-1:1,walk:!!p.walk,avatar:p.avatar===1?1:0,level:levels.includes(p.level)?p.level:"A1",emote:["wave","heart","dance","think","spark"].includes(p.emote)?p.emote:""}}
function acceptState(p){if(p.id===peer?.id)return;let old=peers.get(p.id);peers.set(p.id,{...p,rx:old?.rx??p.x,ry:old?.ry??p.y,bubble:old?.bubble,seen:performance.now()})}
function acceptChat(p,id){let q={type:"chat",id,name:safeText(p.name,20)||"Traveler",text:safeText(p.text),fr:safeText(p.fr,240),lang:["th-TH","en-US","fr-FR"].includes(p.lang)?p.lang:"en-US"};return q.text?q:null}
function handlePacket(p,conn){
 if(!p||typeof p!=="object")return;let id=host?conn.peer:safeText(p.id,80);if(!id||id===peer?.id)return;
 if(p.type==="state"){let q=validState(p,id);if(!q)return;acceptState(q);if(host)broadcast(q,id)}
 if(p.type==="chat"){let q=acceptChat(p,id);if(!q)return;let now=Date.now();if(now-(conn.lastChat||0)<300)return;conn.lastChat=now;addChat(q);if(host)broadcast(q,id)}
 if(p.type==="leave"&&!host){peers.delete(id)}
}
function roomInfo(){const count=host?connections.size+1:peers.size+1;roomStatus(roomCode?roomCode+" · "+count+" online"+(host?" · Host":""):"Solo · not connected")}
function bindConnection(conn){
 let open=()=>{if(host){if(connections.size>=7){conn.close();return}connections.set(conn.peer,conn);conn.send(localState());for(let p of peers.values())conn.send({type:"state",id:p.id,name:p.name,x:p.x,y:p.y,dir:p.dir,walk:p.walk,avatar:p.avatar,level:p.level})}else{hostConn=conn;roomInfo()}conn.send(localState());roomInfo()};
 conn.on("open",open);conn.on("data",p=>handlePacket(p,conn));conn.on("close",()=>{if(host){connections.delete(conn.peer);peers.delete(conn.peer);broadcast({type:"leave",id:conn.peer})}else if(hostConn===conn){hostConn=null;peers.clear();roomStatus("Host disconnected · rejoin room") }if(host)roomInfo()});conn.on("error",()=>{roomStatus("Connection failed · retry or change network")});
}
function leaveRoom(){if(peer)try{peer.destroy()}catch{};peer=null;hostConn=null;host=false;connections.clear();peers.clear();roomCode="";$("inviteLink").disabled=true;roomInfo()}
function openRoom(create){
 leaveRoom();setName();if(typeof Peer==="undefined"){roomStatus("Online service unavailable. Refresh and retry.");return}
 const code=create?Array.from(crypto.getRandomValues(new Uint8Array(8)),x=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[x%32]).join(""):$("roomInput").value.trim().toUpperCase();
 if(!/^[A-Z2-9]{8}$/.test(code)){roomStatus("Enter an 8-character room code.");return}
 roomCode=code;host=create;$("roomInput").value=code;roomStatus("Connecting…");let roomPeer="bv-v3-"+code.toLowerCase();const p=create?new Peer(roomPeer):new Peer();peer=p;
 p.on("open",()=>{if(p!==peer)return;if(create){roomInfo();$("inviteLink").disabled=false}else{let conn=p.connect(roomPeer,{reliable:true,serialization:"json"});bindConnection(conn);setTimeout(()=>{if(peer===p&&!hostConn?.open)roomStatus("Could not reach the host. Check the code and network.")},12000)}});
 p.on("connection",conn=>{if(p!==peer||!host){conn.close();return}bindConnection(conn)});
 p.on("error",e=>{if(p!==peer)return;roomStatus(e.type==="peer-unavailable"?"Room not found · host must be online":"Online error · "+safeText(e.type,50));$("inviteLink").disabled=true});
 p.on("disconnected",()=>{if(p===peer)roomStatus("Signaling disconnected · retry room")});
}
function onlineInit(){
 try{pname=localStorage.getItem("bv-name")||"Alex"}catch{};$("playerName").value=pname;
 $("playerName").onchange=setName;$("onlineButton").onclick=()=>{$("onlinePanel").hidden=!$("onlinePanel").hidden;keys={}};
 $("onlineClose").onclick=()=>{$("onlinePanel").hidden=true};$("createRoom").onclick=()=>openRoom(true);$("joinRoom").onclick=()=>openRoom(false);$("leaveRoom").onclick=leaveRoom;
 $("inviteLink").onclick=async()=>{let u=new URL(location.href);u.searchParams.set("room",roomCode);u.searchParams.set("mode",$("roomTransport").value);try{await navigator.clipboard.writeText(u.href);roomStatus("Invite copied · "+roomCode)}catch{prompt("Share this link",u.href)}};
 let params=new URLSearchParams(location.search);let requested=params.get("room");if(params.get("mode")==="direct")$("roomTransport").value="direct";if(requested&&/^[A-Z2-9]{8}$/i.test(requested)){$("roomInput").value=requested.toUpperCase();$("onlinePanel").hidden=false}
 $("chatToggle").onclick=()=>{$("chatPanel").hidden=!$("chatPanel").hidden;keys={};if(!$("chatPanel").hidden&&!matchMedia("(pointer:coarse)").matches)$("chatInput").focus()};
 $("chatClose").onclick=()=>{$("chatPanel").hidden=true;canvas.focus()};$("chatForm").onsubmit=e=>{e.preventDefault();let t=$("chatInput").value;if(!t.trim()||chatBusy)return;$("chatInput").value="";sendChat(t)};
 $("chatVoice").onchange=e=>chatVoice=e.target.checked;$("autoFrench").onchange=e=>chatAuto=e.target.checked;
 for(let [fr,en,th] of quick){let b=document.createElement("button");b.textContent=fr;b.title=en+" · "+th;b.onclick=()=>{let l=$("chatLang").value;sendChat(l==="th-TH"?th:l==="fr-FR"?fr:en,fr,l)};$("quickChats").append(b)}
 setInterval(()=>{if(!peer||!started)return;sendPacket(localState());let now=performance.now();for(let [id,p] of peers)if(now-p.seen>12000)peers.delete(id);if(roomCode&&(host||hostConn?.open))roomInfo()},180)
}
function remoteSprites(dt){let out=[];for(let p of peers.values()){p.rx+=(p.x-p.rx)*Math.min(dt*12,1);p.ry+=(p.y-p.ry)*Math.min(dt*12,1);out.push({...p,x:p.rx,y:p.ry,i:-2})}return out}
function drawBubble(x,y,b){if(!b||performance.now()>b.until)return;let s=b.text;let lines=[];while(s.length){let max=38,ix=s.length<=max?s.length:s.lastIndexOf(" ",max);if(ix<=0)ix=max;lines.push(s.slice(0,ix));s=s.slice(ix).trim();if(lines.length===3){if(s)lines[2]+="…";break}};c.save();c.font="600 12px system-ui";let w=Math.max(...lines.map(t=>c.measureText(t).width))+18,h=lines.length*17+12;let left=Math.min(956-w,Math.max(4,x-w/2)),top=Math.max(4,y-h);c.fillStyle="#fff0d8";c.strokeStyle="#98764e";c.beginPath();c.roundRect(left,top,w,h,8);c.fill();c.stroke();c.fillStyle="#24192b";c.textAlign="left";lines.forEach((t,i)=>c.fillText(t,left+9,top+17+i*17));c.restore()}
// Vercel relay room mode. Useful on restrictive networks where WebRTC is blocked.
let relay=null,relayTimer=null,relayPending=false,relayQueue=[],relayEpoch=0;
const directOpen=openRoom,directLeave=leaveRoom,directSend=sendPacket,directInfo=roomInfo;
async function relayRequest(payload){let response=await fetch('/api/room',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(7000)});let result=await response.json();if(!response.ok)throw new Error(result.error||"Room service unavailable");return result}
function applyRelay(r){let present=new Set();for(let p of r.players||[]){if(p.id==='self')continue;let q=validState(p,p.id);if(q){acceptState(q);present.add(q.id)}}for(const id of peers.keys())if(!present.has(id))peers.delete(id);for(const q of r.events||[]){let m=acceptChat(q,q.id);if(m)addChat(m)}relay.seq=r.seq;roomStatus((r.room==="PUBLIC"?"Belle-Rive":r.room)+" · "+r.players.length+" online"+(r.host?" · Host":"")+(r.room==="PUBLIC"?" · Public world":" · Relay"));if(typeof refreshWorldBadge==="function")refreshWorldBadge(r.players.length)}
async function relayPoll(){if(!relay||relayPending||!started)return;relayPending=true;let current=relay,chat=relayQueue[0];try{let response=await relayRequest({action:'poll',room:current.room,id:current.id,after:current.seq,state:localState(),chat});if(relay!==current)return;if(chat)relayQueue.shift();current.failures=0;applyRelay(response)}catch(e){if(relay===current){current.failures++;roomStatus(e.message);if(current.failures>=3){clearInterval(relayTimer);relay=null;peers.clear();roomCode="";$("inviteLink").disabled=true;if(typeof reconnectPublic==="function")reconnectPublic(current.room)}}}finally{relayPending=false}}
leaveRoom=function(){relayEpoch++;clearInterval(relayTimer);let prev=relay;relay=null;relayQueue=[];relayPending=false;if(prev)relayRequest({action:'leave',room:prev.room,id:prev.id}).catch(()=>{});directLeave()};
sendPacket=function(p){if(relay){if(p.type==='chat')relayQueue.push(p);return}directSend(p)};
roomInfo=function(){if(!relay)directInfo()};
openRoom=async function(create){
 if($("roomTransport").value==="direct"){directOpen(create);return}
 leaveRoom();setName();if(!started){roomStatus("Choose a character and level first.");return}let requested=$("roomInput").value.trim().toUpperCase();if(!create&&!/^[A-Z2-9]{8}$/.test(requested)){roomStatus("Enter an 8-character room code.");return}let epoch=relayEpoch;roomStatus("Connecting to relay…");
 try{let r=await relayRequest({action:create?"create":"join",room:requested,state:localState()});if(epoch!==relayEpoch)return;relay={id:r.id,room:r.room,seq:r.seq,failures:0};roomCode=r.room;host=r.host;$("roomInput").value=r.room;$("inviteLink").disabled=false;applyRelay(r);relayTimer=setInterval(relayPoll,600)}catch(e){roomStatus(e.message+" · try Direct mode if needed")}
};
