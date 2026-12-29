(()=>{
const q=s=>document.querySelector(s),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e};
document.head.append(el('style','',`
main{padding:12px 14px 96px}header{border-radius:0 0 28px 28px;margin:-12px -14px 12px;padding:22px 14px}
h2{border:0;font-size:1.05rem;margin:16px 0 8px}#intro{display:none}
.card{background:var(--card);border-radius:18px;padding:14px;margin:12px 0;box-shadow:0 2px 10px #0002}.card h2{margin-top:0}
.ev{border:0;border-left:5px solid var(--line);border-radius:14px;box-shadow:0 2px 10px #0002;padding:14px}
button,a{min-height:44px;padding:8px 16px;border-radius:14px}a{display:inline-flex;align-items:center}
select,input,textarea{min-height:48px;border-radius:12px!important}input:not([type=file]):not([type=checkbox]){font:inherit;width:100%;margin-bottom:8px;padding:8px;color:var(--ink);background:var(--card);border:1px solid var(--line)}
summary{min-height:44px;font-weight:700;cursor:pointer}[data-add],#qb,#gg,.go{background:var(--brand);color:var(--on);border:0}
nav{position:fixed;left:0;right:0;bottom:0;display:flex;background:var(--card);border-top:1px solid var(--line);padding:6px 6px calc(6px + env(safe-area-inset-bottom,0px))}
nav button{flex:1;border:0;margin:0;padding:4px;font-size:.8rem}nav button[aria-current=true]{background:var(--brand);color:var(--on)}
.gate{position:fixed;inset:0;z-index:20;background:var(--bg);overflow:auto;padding:calc(24px + env(safe-area-inset-top,0px)) 20px 24px;text-align:center}
.track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory}.slide{flex:0 0 100%;scroll-snap-align:start;padding:40px 12px}.slide b{display:block;font-size:4rem}
.gate .go,.gate #gg,.gate .skip{width:100%;margin:8px 0}#out{display:${window.FIREBASE_CONFIG?.apiKey?'inline-block':'none'}}.gate #out{display:none}`));
const main=q('main');
const pages=['🪔 Today','📅 Events','🔔 Reminders','👤 Profile','Calendar'].map(()=>el('section'));
const card=(page,...nodes)=>{const c=el('div','card');c.append(...nodes.filter(Boolean));pages[page].append(c);return c};
const row=id=>$(id).closest('.row');
const prefs=row('lang'),help=[...main.querySelectorAll(':scope>details')].find(d=>d.querySelector('#help'));
const box=[...main.querySelectorAll(':scope>details')].find(d=>d!==help&&d.id!='chooser');
card(0,$('hToday'),$('today'));
card(1,$('chooser'));
const set=el('details','',''),sum=el('summary');sum.append($('hSet'));
set.append(sum,row('rep'),$('before').closest('p'),row('at'),$('nl').closest('p'));card(1,set);
card(1,$('hNext'),q('label[for=month]'),row('month'));pages[1].append($('list'));
card(3,q('label[for=qs]').closest('p'),row('qs'),$('qm'));pages[3].append($('hMine'),$('mine'));
card(4,prefs);if(box){box.open=true;card(4,box)}card(4,help);
main.querySelectorAll(':scope>details').forEach(d=>card(4,d));
const nav=el('nav');
const tab=i=>{pages.forEach((p,k)=>p.hidden=k!=i);[...nav.children].forEach((b,k)=>b.setAttribute('aria-current',k==i));scrollTo(0,0)};
['🪔<br>Today','📅<br>Events','🗓️<br>Calendar','🔔<br>Reminders','👤<br>Profile'].forEach((t,i)=>{const b=el('button','',t);b.onclick=()=>tab(i);nav.append(b)});
main.append(...pages);document.body.append(nav);tab(0);

const sys=$('theme').options[0];sys.textContent='Auto';
const names=[['இன்று','நிகழ்வுகள்','நாள்காட்டி','நினைவூட்டல்','சுயவிவரம்'],['ഇന്ന്','ദിവസങ്ങൾ','കലണ്ടർ','ഓർമ്മ','പ്രൊഫൈൽ'],['Today','Events','Calendar','Reminders','Profile']];
const words=[['⚙️ அமைப்புகள்: மொழி, தோற்றம்','சுயவிவரம், உள்நுழைவு, காப்புப்பிரதி'],['⚙️ ക്രമീകരണം: ഭാഷ, തീം','പ്രൊഫൈൽ, ലോഗിൻ, ബാക്കപ്പ്'],['⚙️ Settings: language and theme','Profile, login, backup']];
const head=el('h2'),relabel=()=>{const n=+$('lang').value;[...nav.children].forEach((b,i)=>b.innerHTML=['🪔','📅','🗓️','🔔','👤'][i]+'<br>'+names[n][i]);head.textContent=words[n][0];if(box)box.querySelector('summary').textContent=words[n][1]};
$('lang').addEventListener('change',relabel);relabel();
pages[4].prepend(head);
if(localStorage.getItem('welcomed'))return;
const gate=el('div','gate');document.body.append(gate);
const done=()=>{const a=$('acct');if(a&&gate.contains(a))box.querySelector('summary').after(a,$('msg'));try{localStorage.setItem('welcomed','1')}catch(e){}gate.remove()};
function login(){gate.innerHTML='<img src="logo.png" alt="" width="110"><h1>Welcome</h1><p>Sign in to keep your reminders safe on any phone.</p>';
const a=$('acct');if(a&&!a.hidden){gate.append(a,$('msg'));$('msg').textContent='';firebase.auth().onAuthStateChanged(u=>u&&gate.isConnected&&done())}
else gate.append(el('p','','Login is available in the Android app after Firebase set-up.'));
const s=el('button','skip','Continue without login');s.onclick=done;gate.append(s)}
function start(){const slides=[['🪔','Your panchangam','Nakshatram, tithi, Rahu kalam and Kuligai for Paramakudi.'],['📅','Only your events','Ashtami, Sankatahara Chaturthi, Pradosham, your star and more.'],['🔔','Reminders your way','Choose days before, time, tone and a pooja note. The Android app can notify you even when closed.'],['💬','Share and back up','Share to WhatsApp. Copy a backup and restore it any time.'],['🔒','Your data','Login is optional. Without it, data stays on this phone. With it, data is saved in your own Firebase project. Nothing is shared unless you share it.']];
gate.innerHTML='<div class="track">'+slides.map(s=>`<div class="slide"><b>${s[0]}</b><h2>${s[1]}</h2><p>${s[2]}</p></div>`).join('')+'</div><p class="dots" aria-hidden="true"></p><button class="go">Next</button><button class="skip">Skip</button>';
const t=gate.querySelector('.track'),at=()=>Math.round(t.scrollLeft/t.clientWidth),go=gate.querySelector('.go');
const dots=()=>{gate.querySelector('.dots').textContent=slides.map((_,i)=>i==at()?'●':'○').join(' ');go.textContent=at()==slides.length-1?'Get started':'Next'};
t.onscroll=dots;dots();go.onclick=()=>at()==slides.length-1?login():t.scrollBy({left:t.clientWidth,behavior:'smooth'});gate.querySelector('.skip').onclick=login}
gate.innerHTML='<img src="logo.png" alt="" width="110"><h2>மொழி · ഭാഷ · Language</h2>';
['தமிழ்','മലയാളം','English'].forEach((t,i)=>{const b=el('button','go',t);b.onclick=()=>{$('lang').value=i;$('lang').dispatchEvent(new Event('change'));start()};gate.append(b)});
})();
