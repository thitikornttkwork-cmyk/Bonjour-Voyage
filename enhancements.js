// Viewport-aware world camera. Render 960x540 logical coordinates; transform taps back to world.
const camera={scale:1,x:0,y:0,ratio:1};
const mobileViewport=()=>matchMedia('(pointer:coarse), (max-width:800px)').matches;
function beginWorldFrame(){
 const bounds=canvas.getBoundingClientRect();if(!bounds.width||!bounds.height)return;
 let w=bounds.width,h=bounds.height,dpr=Math.min(2,window.devicePixelRatio||1);
 let pw=Math.max(1,Math.round(w*dpr)),ph=Math.max(1,Math.round(h*dpr));
 if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph}
 let scale=mobileViewport()?Math.max(w/960,h/540):Math.min(w/960,h/540);
 let visibleWidth=w/scale,visibleHeight=h/scale,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 let x=visibleWidth>=960?-(visibleWidth-960)/2:clamp(player.x-visibleWidth/2,0,960-visibleWidth);
 let y=visibleHeight>=540?-(visibleHeight-540)/2:clamp(player.y-visibleHeight/2,0,540-visibleHeight);
 camera.scale=scale;camera.x=x;camera.y=y;camera.ratio=dpr;
 c.setTransform(1,0,0,1,0,0);c.fillStyle='#191222';c.fillRect(0,0,pw,ph);
 c.setTransform(scale*dpr,0,0,scale*dpr,-x*scale*dpr,-y*scale*dpr);
}
function worldPoint(cx,cy){const r=canvas.getBoundingClientRect();return {x:(cx-r.left)/camera.scale+camera.x,y:(cy-r.top)/camera.scale+camera.y}}
const directions=document.querySelectorAll('#touch [data-key]'),touchPointers=new Map();
function releaseTouch(id){const b=touchPointers.get(id);if(!b)return;touchPointers.delete(id);if(![...touchPointers.values()].includes(b)){keys[b.dataset.key]=false;b.classList.remove('held')}}
function releaseAllTouch(){for(const id of [...touchPointers.keys()])releaseTouch(id);keys={};}
for(const b of directions){
 b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{b.setPointerCapture(e.pointerId)}catch{};touchPointers.set(e.pointerId,b);keys[b.dataset.key]=true;b.classList.add('held');window.getSelection()?.removeAllRanges()},{passive:false});
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,e=>{e.preventDefault();releaseTouch(e.pointerId)},{passive:false});
 b.addEventListener('contextmenu',e=>e.preventDefault());b.addEventListener('selectstart',e=>e.preventDefault());b.addEventListener('dragstart',e=>e.preventDefault());
 // iOS fallback prevents a long-press text callout even where pointer events are supported.
 for(const event of ['touchstart','touchmove','touchend'])b.addEventListener(event,e=>e.preventDefault(),{passive:false});
}
document.querySelector('.game').addEventListener('contextmenu',e=>{if(!e.target.matches('input,textarea'))e.preventDefault()});
window.addEventListener('blur',releaseAllTouch);window.addEventListener('orientationchange',releaseAllTouch);document.addEventListener('visibilitychange',()=>{if(document.hidden)releaseAllTouch()});
window.addEventListener('pointerup',e=>releaseTouch(e.pointerId));window.addEventListener('pointercancel',e=>releaseTouch(e.pointerId));
// BGM and speech volume use independently persisted settings.
let audioPrefs={music:true,musicVolume:.35,voiceVolume:1};
try{Object.assign(audioPrefs,JSON.parse(localStorage.getItem('bv-audio-v4')||'{}'))}catch{}
const volume=v=>Math.max(0,Math.min(1,Number(v)||0));
audioPrefs.musicVolume=volume(audioPrefs.musicVolume);audioPrefs.voiceVolume=volume(audioPrefs.voiceVolume);
const villageMusic=new Audio('assets/village-music.mp3');villageMusic.loop=true;villageMusic.preload='auto';
function getVoiceVolume(){return volume(audioPrefs.voiceVolume)}
function saveAudio(){try{localStorage.setItem('bv-audio-v4',JSON.stringify(audioPrefs))}catch{}}
function musicUpdate(tryPlay=false){
 $('musicEnabled').checked=audioPrefs.music;$('musicVolume').value=Math.round(audioPrefs.musicVolume*100);$('voiceVolume').value=Math.round(audioPrefs.voiceVolume*100);
 $('musicValue').textContent=$('musicVolume').value+'%';$('voiceValue').textContent=$('voiceVolume').value+'%';
 villageMusic.volume=volume(audioPrefs.musicVolume)*((activeAudio||('speechSynthesis'in window&&speechSynthesis.speaking)) ? .35 : 1);
 if(activeAudio)activeAudio.volume=getVoiceVolume();
 if(!audioPrefs.music||document.hidden||!started){villageMusic.pause();$('musicStatus').textContent=audioPrefs.music?'Music paused until play resumes.':'Music off';return}
 if(tryPlay&&villageMusic.paused)villageMusic.play().then(()=>$('musicStatus').textContent='Village ambience · playing').catch(()=>$('musicStatus').textContent='Tap Music on to enable playback.');
}
$('musicEnabled').onchange=e=>{audioPrefs.music=e.target.checked;saveAudio();musicUpdate(true)};
$('musicVolume').oninput=e=>{audioPrefs.musicVolume=+e.target.value/100;saveAudio();musicUpdate(true)};
$('voiceVolume').oninput=e=>{audioPrefs.voiceVolume=+e.target.value/100;saveAudio();musicUpdate()};
$('audioButton').onclick=()=>{releaseAllTouch();$('audioPanel').hidden=!$('audioPanel').hidden;musicUpdate(true)};
$('audioClose').onclick=()=>{$('audioPanel').hidden=true;canvas.focus()};
$('fullScreen').onclick=async()=>{try{if(document.fullscreenElement){await document.exitFullscreen()}else if(document.documentElement.requestFullscreen){await document.documentElement.requestFullscreen()}else showToast('This browser uses its own full-screen controls.')}catch{showToast('Full screen unavailable on this browser.')}};
document.addEventListener('visibilitychange',()=>musicUpdate(!document.hidden));
setInterval(()=>{if(audioPrefs.music&&started&&!document.hidden){let duck=activeAudio||('speechSynthesis'in window&&speechSynthesis.speaking);villageMusic.volume=volume(audioPrefs.musicVolume)*(duck ? .35 : 1)}},200);
// Public world: automatic matchmaking, with the old optional private room kept separate.
let publicWanted=true,publicConnecting=false,publicRetry=null,retryCount=0;
function refreshWorldBadge(count){$('onlineButton').textContent=Number.isInteger(count)?'🌐 '+count+' online':'🌐 World';$('onlineButton').title='Belle-Rive public world'}
function reconnectPublic(room){if(room!=='PUBLIC'||!publicWanted||document.hidden)return;refreshWorldBadge(null);clearTimeout(publicRetry);publicRetry=setTimeout(joinPublic,Math.min(12000,1800*2**Math.min(retryCount++,3)))}
async function joinPublic(){
 if(!started||publicConnecting||!publicWanted||document.hidden||relay?.room==='PUBLIC')return;
 publicConnecting=true;clearTimeout(publicRetry);leaveRoom();setName();let epoch=relayEpoch;roomStatus('Joining Belle-Rive…');refreshWorldBadge(null);
 try{let r=await relayRequest({action:'world',state:localState()});if(epoch!==relayEpoch||!publicWanted)return;
 relay={id:r.id,room:r.room,seq:r.seq,failures:0};roomCode=r.room;host=false;retryCount=0;applyRelay(r);relayTimer=setInterval(relayPoll,900);
 }catch(e){roomStatus(e.message+' · reconnecting');reconnectPublic('PUBLIC')}finally{publicConnecting=false}
}
$('worldJoin').onclick=()=>{publicWanted=true;retryCount=0;joinPublic()};
$('worldLeave').onclick=()=>{publicWanted=false;clearTimeout(publicRetry);leaveRoom();refreshWorldBadge(null);roomStatus('Solo practice · join public world anytime')};
$('worldInvite').onclick=async()=>{const u=location.origin+location.pathname;try{await navigator.clipboard.writeText(u);showToast('Game link copied!')}catch{prompt('Share game link',u)}};
const oldOpenRoom=openRoom;openRoom=async function(create){publicWanted=false;clearTimeout(publicRetry);await oldOpenRoom(create)};
$('leaveRoom').onclick=()=>{$('worldLeave').click()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&publicWanted&&!relay)joinPublic()});
// character editing keeps the current level progress and map position.
const previousSetLevel=setLevel;let editingProfile=false,previousAvatar=avatar,previousName=pname;
setLevel=function(l){const entering=!started;previousSetLevel(l);editingProfile=false;$('profileHeading').textContent='Bienvenue à Belle-Rive';$('profileApply').hidden=true;$('profileClose').hidden=true;musicUpdate(true);if(entering){publicWanted=true;joinPublic()}else if(publicWanted&&!relay)joinPublic()};
$('profileButton').onclick=()=>{if(!started)return;releaseAllTouch();stopVoice();closeDialog();$('journal').hidden=true;$('academy').hidden=true;$('finish').hidden=true;$('chatPanel').hidden=true;$('onlinePanel').hidden=true;$('audioPanel').hidden=true;target=null;route=[];pendingNpc=null;previousAvatar=avatar;previousName=pname;editingProfile=true;$('playerName').value=pname;$('profileHeading').textContent='Your character';$('profileApply').hidden=false;$('profileClose').hidden=false;$('start').hidden=false};
$('profileApply').onclick=()=>setLevel(level);
$('profileClose').onclick=()=>{avatar=previousAvatar;$('playerName').value=previousName;document.querySelectorAll('[data-avatar]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.avatar===avatar)));setLevel(level)};
// Animated emote effects synchronized through the shared server state.
let emoteState='',emoteUntil=0;const emoteLabels={wave:'👋',heart:'💗',dance:'🎉',think:'💭',spark:'✨'};
function localEmote(){return performance.now()<emoteUntil?emoteState:''}
function drawEmote(x,y,kind){
 if(!emoteLabels[kind])return;const t=performance.now()/1000;
 c.save();c.translate(x,y-82+Math.sin(t*5)*5);c.font='25px system-ui';c.textAlign='center';c.shadowColor='#f5b9fd';c.shadowBlur=10;c.fillText(emoteLabels[kind],0,0);c.shadowBlur=0;
 for(let i=0;i<6;i++){let a=t*2+i*Math.PI/3;let r=16+Math.sin(t*3+i)*4;c.fillStyle=i%2?'#ffd88f':'#edbdf8';c.beginPath();c.arc(Math.cos(a)*r,Math.sin(a)*r,1.5,0,Math.PI*2);c.fill()}c.restore()
}
$('emoteButton').onclick=()=>{$('emoteMenu').hidden=!$('emoteMenu').hidden;releaseAllTouch()};
document.querySelectorAll('[data-emote]').forEach(b=>b.onclick=()=>{emoteState=b.dataset.emote;emoteUntil=performance.now()+4500;$('emoteMenu').hidden=true});
window.addEventListener('keydown',e=>{if(e.code==='KeyG'&&!typingTarget(e)&&started&&$('start').hidden){e.preventDefault();$('emoteMenu').hidden=!$('emoteMenu').hidden}});
musicUpdate();refreshWorldBadge(null);
