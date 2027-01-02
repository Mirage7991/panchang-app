(()=>{
const h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.innerHTML=x;return e};
document.head.append(h('style','',`body{font-size:18px}summary h2{display:inline;font-size:1.05rem}
.big label{display:block;font-weight:700;margin-top:12px}.big select,.big input{width:100%;min-height:58px;font-size:1.15rem;font-weight:600;border:2px solid var(--line)!important;border-radius:14px;background:var(--card);color:var(--ink);padding:8px 12px}
.big .add{width:100%;min-height:60px;font-size:1.2rem;font-weight:700;background:var(--brand);color:var(--on);border:0;margin-top:16px}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;text-align:center}.cal button{margin:0;padding:2px;min-height:56px;font-size:1.1rem;border-radius:10px}
.cal small{display:block;font-size:.7rem;min-height:1.1em}.cal .has{background:var(--line);color:#2d1408;font-weight:700}.cal .sel{outline:3px solid var(--brand)}
.fab{position:fixed;right:16px;bottom:calc(92px + env(safe-area-inset-bottom,0px));z-index:10;width:60px;height:60px;border-radius:50%!important;padding:0;margin:0;font-size:2.2rem;line-height:1;background:var(--brand);color:var(--on);border:2px solid var(--line);box-shadow:0 4px 12px #0005}
main{padding-bottom:170px!important}nav button{min-width:0;font-size:.7rem!important}#sys{width:28px;height:28px;min-height:0;vertical-align:middle;margin-right:8px}
.head{display:flex;justify-content:space-between;align-items:center}.head button{min-width:56px;min-height:56px;font-size:1.4rem;margin:0}`));
const nav=document.querySelector('nav'),fab=h('button','fab','+');fab.setAttribute('aria-label','Set a reminder');document.body.append(fab);
const toForm=()=>{nav.children[3].click();document.querySelector('.card.big').scrollIntoView()};fab.onclick=toForm;
const T={add:['நினைவூட்டல் சேர்','ഓർമ്മ ചേർക്കുക','Set a reminder'],ev:['எந்த நிகழ்வு?','ഏത് ദിവസം?','Which event?'],rep:['எப்போது?','എപ്പോൾ?','How often?'],
r:[['ஒவ்வொரு மாதமும்','ஒரு தமிழ் மாதத்தில் மட்டும்','அடுத்த முறை மட்டும்'],['എല്ലാ മാസവും','ഒരു തമിഴ് മാസത്തിൽ മാത്രം','അടുത്ത തവണ മാത്രം'],['Every month','Only in one Tamil month','Next time only']],
mo:['தமிழ் மாதம்','തമിഴ് മാസം','Tamil month'],bf:['எத்தனை நாள் முன்?','എത്ര ദിവസം മുമ്പ്?','Days before'],tm:['நேரம்','സമയം','Time'],btn:['➕ சேர்','➕ ചേർക്കുക','➕ Add'],ok:['சேர்க்கப்பட்டது','ചേർത്തു','Added'],cal:['நாள்காட்டி','കലണ്ടർ','Calendar'],no:['நிகழ்வு இல்லை','ഒന്നുമില്ല','No events']};
const t=k=>T[k][lang],ids=()=>X.flatMap((x,i)=>x.star?L[lang].n.map((_,n)=>i+':'+n):x.cha?L[lang].r.map((_,n)=>i+':'+n):[String(i)]);
const opt=(a,v)=>a.map(([k,x])=>`<option value="${k}" ${k==v?'selected':''}>${x}</option>`).join('');
const old=$('qs').closest('.card'),page=old.parentNode;old.hidden=true;
const form=h('div','card big'),cal=h('div','card');page.prepend(form);document.querySelector('main>section:nth-of-type(3)').append(cal);
function build(){const v=id=>$(id)?.value;const a=v('aev'),r=v('arep'),m=v('amo'),b=v('abf'),tm=v('atm');
form.innerHTML=`<h2>🔔 ${t('add')}</h2><label for="aev">${t('ev')}</label><select id="aev">${opt(ids().map(i=>[i,name(i)]),a||'0')}</select>
<label for="arep">${t('rep')}</label><select id="arep">${opt(t('r').map((x,i)=>[[1,2,0][i],x]),r||1)}</select>
<div id="amw"><label for="amo">${t('mo')}</label><select id="amo">${opt(L[lang].m.map((x,i)=>[i,x]),m||0)}</select></div>
<label for="abf">${t('bf')}</label><select id="abf">${opt([0,1,2,3,7,14].map(n=>[n,n]),b||1)}</select>
<label for="atm">${t('tm')}</label><input type="time" id="atm" value="${tm||'06:00'}"><button class="add">${t('btn')}</button><p role="status"></p>`;
const mw=()=>$('amw').hidden=$('arep').value!='2';mw();$('arep').onchange=mw;
form.querySelector('.add').onclick=()=>{const id=$('aev').value,rep=+$('arep').value,month=+$('amo').value,before=+$('abf').value,at=$('atm').value||'06:00',msg=form.querySelector('[role=status]');
const list=occ(id).filter(e=>rep!=2||e.day.month==month),e=list.find(e=>+e.s>=+start);if(!e){msg.textContent=t('no');return}
const n={id,rep,month,date:gd(e.s),label:full(e.s),before,at,tone:+$('tone').value,note:$('note').value};
if(!rem.some(x=>x.id==id&&x.rep==rep&&x.before==before&&x.at==at&&(rep!=2||x.month==month)&&(rep!=0||x.date==n.date))){rem.push(n);put('rem',JSON.stringify(rem))}
mine();ringing=null;check();draw();msg.textContent='✓ '+t('ok')+': '+name(id)+' – '+full(e.s)}}
const dc={},D=i=>dc[i]||(dc[i]=makeDay(i)),vc={};
function val(x,i){const k=x.at+(x.t?'t':x.cha?'r':'n')+i;if(k in vc)return vc[k];const d=D(i),a=x.at;
const when=a=='dn'?d.dn:a=='moon'?rise(Astronomy.Body.Moon,1,d.dn):a=='noon'?new Date((+d.up+ +d.dn)/2):a=='night'?new Date((+d.dn+ +d.up+DAY)/2):d.up;
return vc[k]=(x.t?tithi:x.cha?rasi:nak)(when)}
function on(id,i){const[k,p]=id.split(':').map(Number),x=X[k];if(x.cha)return val(x,i)==(p+7)%12;
const size=x.t?30:27,targets=x.t||[x.star?p:x.n];
return targets.some(q=>{const hit=j=>val(x,j)==q||(val(x,j)==(q+size-1)%size&&val(x,j+1)==(q+1)%size);return hit(i)&&!hit(i-1)})}
const now=new Date(Date.now()+IST);let y=now.getUTCFullYear(),m=now.getUTCMonth(),picked=now.getUTCDate();
function draw(){const first=Date.UTC(y,m,1),len=new Date(Date.UTC(y,m+1,0)).getUTCDate(),lead=new Date(first).getUTCDay();
const want=[...new Set([...sel.map(key),...rem.map(r=>r.id)])],found={};
let cells='';for(let i=0;i<7;i++)cells+=`<b>${fmt(new Date(Date.UTC(2023,0,1+i,6)),{weekday:'narrow'})}</b>`;cells+='<span></span>'.repeat(lead);
for(let n=1;n<=len;n++){const i=Math.round((first+(n-1)*DAY-IST-start)/DAY),ev=want.filter(id=>on(id,i)),d=D(i);
const bell=rem.some(r=>ev.includes(r.id)&&(r.rep==1||(r.rep==2&&r.month==d.month)||r.date==gd(d.up)));
found[n]=ev;cells+=`<button data-n="${n}" class="${ev.length?'has':''} ${n==picked?'sel':''}" style="${ev.length?'background:'+colorOf(ev[0])+';color:#fff':''}">${n}<small>${bell?'🔔':ev.slice(1).map(id=>`<span style="color:#fff;text-shadow:0 0 3px ${colorOf(id)}">●</span>`).join('')}</small></button>`}
const day=new Date(first+(picked-1)*DAY-IST+DAY/2);
cal.innerHTML=`<h2>📅 ${t('cal')}</h2><div class="head"><button data-go="-1" aria-label="Previous month">‹</button><b>${fmt(day,{month:'long',year:'numeric'})}</b><button data-go="1" aria-label="Next month">›</button></div><div class="cal">${cells}</div><h2>${full(day)}</h2>`+
((found[picked]||[]).map(id=>`<div class="ev"><b>${name(id)}</b><br><button data-use="${id}">🔔 ${t('add')}</button></div>`).join('')||`<p>${t('no')}</p>`)+(window.starsHtml?`<div class="stars">${starsHtml(first+(picked-1)*DAY-IST)}</div>`:'')}
cal.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.go){const x=new Date(Date.UTC(y,m+ +d.go,1));y=x.getUTCFullYear();m=x.getUTCMonth();picked=1;draw()}else if(d.n){picked=+d.n;draw()}else if(d.use){$('aev').value=d.use;toForm()}};
build();draw();
const pc=h('div','card big','<label for="place">📍 ஊர் / സ്ഥലം / Place</label><select id="place"></select>');
document.querySelector('main>section:nth-of-type(5)').children[1].before(pc);
$('place').innerHTML=opt(PL.map(p=>[p[0],p[0]]),place[0]);$('place').onchange=e=>{put('place',e.target.value);location.reload()};
$('lang').addEventListener('change',()=>{build();draw()});$('boxes').addEventListener('change',draw);
document.querySelector('nav').children[2].addEventListener('click',draw);
})();
