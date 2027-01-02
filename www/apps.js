// The "Other apps" list comes from this file on GitHub. Edit apps.json there to change it.
addEventListener('load',()=>{
const BUILD=0; // GitHub sets this number during the build
const update=list=>{const x=list.find(a=>a.name=='Subha Naal');document.getElementById('upd')?.remove();
if(!BUILD||!x||!(x.version>BUILD)||!String(x.url).startsWith('https://'))return;
const a=document.createElement('a');a.id='upd';a.href=x.url;a.target='_blank';a.rel='noopener';
a.textContent='⬇️ '+['புதிய பதிப்பு உள்ளது: புதுப்பிக்கவும்','പുതിയ പതിപ്പ്: അപ്ഡേറ്റ് ചെയ്യൂ','Update available: tap to download'][+document.getElementById('lang').value];
a.style.cssText='display:flex;justify-content:center;font-weight:700;background:var(--brand);color:var(--on);margin:0 0 12px;min-height:56px';
document.querySelector('header').after(a)};
const URL_='https://raw.githubusercontent.com/Mirage7991/my-apps/refs/heads/main/apps.json';
const s=[...document.querySelectorAll('summary')].find(x=>x.textContent.includes('Other apps'));if(!s)return;
const box=s.parentNode;
const render=list=>{update(list);box.replaceChildren(s);
for(const x of list){if(!String(x.url).startsWith('https://'))continue;const a=document.createElement('a');const ic=document.createElement(String(x.logo).startsWith('https://')?'img':'span');
if(ic.tagName=='IMG'){ic.src=x.logo;ic.alt='';ic.onerror=()=>ic.replaceWith('📱 ')}else ic.textContent='📱';
ic.style.cssText='width:48px;height:48px;border-radius:12px;margin-right:12px;font-size:2rem;line-height:48px;text-align:center';a.append(ic,x.name);a.href=x.url;a.target='_blank';a.rel='noopener';a.style.cssText='display:flex;align-items:center;margin:8px 0;min-height:64px;font-weight:700';box.append(a)}
if(!list.length)box.append('Coming soon.')};
try{render(JSON.parse(localStorage.getItem('apps'))||[])}catch(e){render([])}
fetch(URL_,{cache:'no-store'}).then(r=>r.ok?r.json():Promise.reject()).then(list=>{render(list);localStorage.setItem('apps',JSON.stringify(list))}).catch(()=>{});
});

// What's new: edit these lines for each update. The pop-up shows once when they change.
addEventListener('load',()=>{
const NEWS=['Opening screen is smoother','Space above the title removed','Logos in Other apps','This "What is new" pop-up'];
const key=JSON.stringify(NEWS);
if(!localStorage.getItem('welcomed')||localStorage.getItem('news')==key)return;
const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:30;background:#0008;display:flex;align-items:flex-end';
d.innerHTML='<div style="width:100%;background:var(--card);border-radius:24px 24px 0 0;padding:20px 20px calc(20px + env(safe-area-inset-bottom,0px))"><h2>🎉 What\u2019s new</h2><ul>'+NEWS.map(n=>'<li>'+n+'</li>').join('')+'</ul><button style="width:100%;min-height:58px;background:var(--brand);color:var(--on);border:0">OK</button></div>';
d.querySelector('button').onclick=()=>{localStorage.setItem('news',key);d.remove()};document.body.append(d)});
