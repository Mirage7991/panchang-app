(()=>{
const KEYS=['lang','theme','note','sel','rem','star','rasi','tone','dp','sysTone'];
const LS=localStorage,snap=()=>JSON.stringify(Object.fromEntries(KEYS.map(k=>[k,LS.getItem(k)])));
const box=document.createElement('details');
box.innerHTML=`<summary>Profile, login, backup</summary>
<p><label>Profile photo <input type="file" id="dpf" accept="image/*"></label></p>
<p><label><input type="checkbox" id="sys"> Use phone default notification tone</label></p>
<div id="acct"><button id="gg">Sign in with Google</button><br><input id="em" type="email" placeholder="Email" autocomplete="email"> <input id="pw" type="password" placeholder="Password">
<button id="in">Log in</button><button id="up">Create account</button><button id="out">Log out</button></div>
<p id="msg">You can use the app without login.</p>
<textarea id="bk" rows="3" placeholder="Backup text"></textarea>
<button id="save">Copy backup</button><button id="load">Restore from text</button>
<p>Privacy: without login, data stays on this phone. With login, reminders, notes, settings and photo are stored in your Firebase project. Sharing sends event details to WhatsApp. Help: check Android notification and battery settings for this app.</p>`;
document.querySelector('main').append(box);
const say=t=>$('msg').textContent=t;
const dp=new Image(64,64);dp.alt='';dp.style.borderRadius='50%';
if(LS.dp){dp.src=LS.dp;document.querySelector('header').prepend(dp)}
$('dpf').onchange=e=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=128;const m=Math.min(img.width,img.height);c.getContext('2d').drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,128,128);LS.dp=dp.src=c.toDataURL('image/jpeg',.8);document.querySelector('header').prepend(dp)};img.src=URL.createObjectURL(e.target.files[0])};
$('sys').checked=LS.sysTone=='1';$('sys').onchange=e=>LS.sysTone=e.target.checked?'1':'0';
function apply(data,upd){const o=JSON.parse(data);KEYS.forEach(k=>o[k]==null?LS.removeItem(k):LS.setItem(k,o[k]));LS.upd=upd;location.reload()}
$('save').onclick=()=>{$('bk').value=snap();navigator.clipboard.writeText(snap()).then(()=>say('Backup copied. Paste it somewhere safe.'),()=>{$('bk').select();say('Copy the selected text.')})};
$('load').onclick=()=>{try{apply($('bk').value,Date.now())}catch(e){say('That is not a valid backup.')}};
const N=window.Capacitor?.Plugins?.LocalNotifications;
async function schedule(){if(!N)return;
await N.requestPermissions();
for(const id of['bell','chime','silent','system'])await N.createChannel({id,name:id,importance:id=='silent'?2:5,...(id=='bell'||id=='chime'?{sound:id+'.wav'}:{})});
const old=await N.getPending();if(old.notifications.length)await N.cancel(old);
const all=[];for(const r of rem)for(const e of occ(r.id)){const d=gd(e.s);if(r.rep==0&&d!=r.date)continue;if(r.rep==2&&e.day.month!=r.month)continue;
const[h,m]=r.at.split(':'),t=Math.floor((+e.s+IST)/DAY)*DAY-IST-r.before*DAY+h*36e5+m*6e4;
if(t>Date.now())all.push({t,title:name(r.id),body:when(e)+(r.note?'\n'+r.note:''),channelId:r.tone==2?'silent':LS.sysTone=='1'?'system':r.tone==1?'chime':'bell'})}
all.sort((a,b)=>a.t-b.t);
const list=all.slice(0,60).map(({t,...x},i)=>({...x,id:i+1,schedule:{at:new Date(t),allowWhileIdle:true}}));
if(list.length)await N.schedule({notifications:list})}
let db,user,last=snap();
const push=()=>user&&db.doc('users/'+user.uid).set({data:snap(),upd:+LS.upd||Date.now()}).then(()=>say('Synced: '+user.email),e=>say(e.message));
if(window.FIREBASE_CONFIG.apiKey){firebase.initializeApp(FIREBASE_CONFIG);db=firebase.firestore();const a=firebase.auth();
const go=f=>a[f]($('em').value.trim(),$('pw').value).catch(e=>say(e.message));
$('in').onclick=()=>go('signInWithEmailAndPassword');$('up').onclick=()=>go('createUserWithEmailAndPassword');$('out').onclick=async()=>{await window.Capacitor?.Plugins?.FirebaseAuthentication?.signOut();a.signOut()};
$('gg').onclick=async()=>{const F=window.Capacitor?.Plugins?.FirebaseAuthentication;if(!F)return say('Google sign-in works only in the Android app.');
try{const r=await F.signInWithGoogle();await a.signInWithCredential(firebase.auth.GoogleAuthProvider.credential(r.credential.idToken))}catch(e){say(e.message)}};
a.onAuthStateChanged(async u=>{user=u;if(!u)return say('You can use the app without login.');
try{const c=(await db.doc('users/'+u.uid).get()).data();if(c&&c.upd>(+LS.upd||0))apply(c.data,c.upd);else push()}catch(e){say(e.message)}})}
else $('acct').hidden=true;
setInterval(()=>{const s=snap();if(s==last)return;last=s;LS.upd=Date.now();schedule();push()},3000);
schedule();
})();
