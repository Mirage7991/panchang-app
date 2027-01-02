(()=>{
const h=(t,c,x)=>{const e=document.createElement(t);e.className=c;e.innerHTML=x||'';return e};
document.head.append(h('style','',`.splash,.ask{position:fixed;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:24px}
.splash{z-index:40;background:#500b26;color:#ffe8aa}.ask{z-index:19;background:var(--bg)}.splash img,.ask img{width:130px}
.stars{border:3px solid var(--line);border-radius:18px;padding:14px;margin:12px 0;background:var(--card)}.stars p{margin:8px 0;padding:10px;border-radius:12px}.stars .now{background:var(--brand);color:var(--on)}
.ask select{width:100%;min-height:58px;font-size:1.2rem;margin:12px 0}.ask button{width:100%;min-height:60px;font-size:1.2rem;background:var(--brand);color:var(--on)}#date{text-decoration:underline}`));
const s=h('div','splash','<img src="logo.png" alt=""><h1>Subha Naal</h1><p>CREATED BY DVS</p>');document.body.append(s);setTimeout(()=>s.remove(),1800);
const H=36e5,edge=(t,dir)=>{const n=nak(new Date(t));let a=t,b=t;do{a=b;b+=dir*H}while(nak(new Date(b))==n);while(Math.abs(b-a)>6e4){const m=(a+b)/2;nak(new Date(m))==n?a=m:b=m}return b};
const when=t=>fmt(new Date(t),{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
const W=[['நட்சத்திர நேரம்','தொடக்கம்','முடிவு'],['നക്ഷത്ര സമയം','തുടക്കം','അവസാനം'],['Nakshatram timings','Starts','Ends']];
window.starsHtml=day=>{let t=day,out='';const w=W[lang];while(t<day+DAY){const a=edge(t,-1),b=edge(t,1),now=Date.now()>=a&&Date.now()<b;
out+=`<p class="${now?'now':''}"><b>${L[lang].n[nak(new Date(t))]}</b><br>${w[1]}: ${when(a)}<br>${w[2]}: ${when(b)}</p>`;t=b+12e4}return`<b>✨ ${w[0]}</b>${out}`};
const box=h('div','stars');$('today').closest('.card').after(box);
const draw=()=>box.innerHTML=starsHtml(+start);draw();$('lang').addEventListener('change',draw);setInterval(draw,6e4);
$('date').onclick=()=>document.querySelector('nav').children[4].click();
$('date').textContent='📍 '+$('date').textContent;$('lang').addEventListener('change',()=>$('date').textContent='📍 '+$('date').textContent);
if(localStorage.getItem('place'))return;
const ask=h('div','ask',`<img src="logo.png" alt=""><h2>📍 உங்கள் ஊர் / നിങ്ങളുടെ സ്ഥലം / Your place</h2><select>${PL.map(p=>`<option>${p[0]}</option>`).join('')}</select><button>✓ OK</button><p>Change later: <b>Profile → 📍 Place</b>, or tap the place name at the top.<br>பிறகு மாற்ற: சுயவிவரம் → ஊர்</p>`);
document.body.append(ask);ask.querySelector('button').onclick=()=>{put('place',ask.querySelector('select').value);location.reload()};
})();
