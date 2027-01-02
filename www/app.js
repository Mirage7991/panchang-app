(()=>{
document.head.insertAdjacentHTML('beforeend','<style>#acct [hidden]{display:none!important}nav button{overflow-wrap:anywhere;line-height:1.2}</style>');
const KEYS=['lang','theme','note','sel','rem','star','rasi','tone','dp','sysTone','colors'];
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
function apply(data,upd){const o=JSON.parse(data);KEYS.forEach(k=>o[k]==null?LS.removeItem(k):LS.setItem(k,o[k]));LS.upd=upd;LS.welcomed='1';location.reload()}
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
a.onAuthStateChanged(async u=>{user=u;['gg','em','pw','in','up'].forEach(i=>$(i).hidden=!!u);$('out').hidden=!u;$('pw').value='';if(!u)return say('You can use the app without login.');
try{const c=(await db.doc('users/'+u.uid).get()).data();if(c&&LS.synced!=u.uid){LS.synced=u.uid;const o=JSON.parse(c.data),have=JSON.parse(o.rem||'[]'),keys=new Set(have.map(r=>JSON.stringify(r)));o.rem=JSON.stringify(have.concat(JSON.parse(LS.rem||'[]').filter(r=>!keys.has(JSON.stringify(r)))));apply(JSON.stringify(o),Date.now())}
else{LS.synced=u.uid;if(c&&c.upd>(+LS.upd||0))apply(c.data,c.upd);else push()}}catch(e){say(e.message)}})}
else $('acct').hidden=true;
const card=el=>{const d=document.createElement('details');d.innerHTML=el;box.after(d);return d};
card(`<summary>Feedback, suggestion, help request</summary><select id="ftype"><option>Feedback</option><option>Suggestion</option><option>Help</option></select><textarea id="ftext" rows="4" maxlength="1500" placeholder="Write here"></textarea><button id="fsend">Send</button><p id="fmsg" role="status">Login is needed to send.</p>`);
card(`<summary>Help</summary><p><b>No notification?</b> Allow notifications, set battery to Unrestricted and do not force stop the app.</p><p><b>New phone?</b> Sign in with the same account; your reminders load automatically.</p><p><b>Dates differ?</b> This app uses Thirukanitha with Lahiri ayanamsa. Check your panchangam.</p>`);
card(`<summary>Delete account</summary><p>Deletes your login and cloud data permanently. Reminders on this phone stay.</p><button id="del">Delete my account</button><p id="dmsg" role="status"></p>`);
$('fsend').onclick=async()=>{const text=$('ftext').value.trim();if(!user)return $('fmsg').textContent='Please log in first.';if(!text)return;
$('fmsg').textContent='Sending…';try{await db.collection('feedback').add({type:$('ftype').value,text,email:user.email,uid:user.uid,at:new Date().toISOString()});$('ftext').value='';$('fmsg').textContent='Sent. Thank you.'}catch(e){$('fmsg').textContent=e.code=='permission-denied'?'Not sent: publish the new firestore.rules in Firebase, then try again.':'Not sent: '+e.message}};
let sure=false;$('del').onclick=async()=>{const m=t=>$('dmsg').textContent=t;if(!user)return m('You are not logged in.');
if(Date.now()-Date.parse(user.metadata.lastSignInTime)>24e4)return m('For safety, log out, log in again, then delete within 4 minutes.');
if(!sure){sure=true;return m('Tap the button again to delete permanently.')}
const u=user;user=null;try{await db.doc('users/'+u.uid).delete();await u.delete();LS.removeItem('synced');await window.Capacitor?.Plugins?.FirebaseAuthentication?.signOut();m('Account deleted.')}catch(e){user=u;m(e.message)}sure=false};
setInterval(()=>{const s=snap();if(s==last)return;last=s;LS.upd=Date.now();schedule();push()},3000);
schedule();
})();
