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
for(const x of list){if(!String(x.url).startsWith('https://'))continue;const a=document.createElement('a');a.textContent=x.name;a.href=x.url;a.target='_blank';a.rel='noopener';a.style.cssText='display:flex;margin:8px 0';box.append(a)}
if(!list.length)box.append('Coming soon.')};
try{render(JSON.parse(localStorage.getItem('apps'))||[])}catch(e){render([])}
fetch(URL_,{cache:'no-store'}).then(r=>r.ok?r.json():Promise.reject()).then(list=>{render(list);localStorage.setItem('apps',JSON.stringify(list))}).catch(()=>{});
});
