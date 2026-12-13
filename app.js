/* Sabichão — enciclopédia ilustrada (PWA) */
'use strict';
{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const store={get(k,d){try{const v=localStorage.getItem('bau:'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('bau:'+k,JSON.stringify(v))}catch(e){}}};
const MESES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const DIAS=['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'];
const fmt=n=>n.toLocaleString('pt-BR');

/* ---------- ícones ---------- */
const P={
 home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
 grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.6 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z"/>',
 heartf:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.6 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z" fill="currentColor"/>',
 gear:'<circle cx="12" cy="12" r="3.2"/><path d="M19 12a7 7 0 00-.1-1.2l2-1.5-2-3.4-2.3.9a7 7 0 00-2-1.2L14.2 3h-4.4l-.4 2.6a7 7 0 00-2 1.2l-2.3-.9-2 3.4 2 1.5A7 7 0 005 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.3-.9a7 7 0 002 1.2l.4 2.6h4.4l.4-2.6a7 7 0 002-1.2l2.3.9 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z"/>',
 back:'<path d="M15 5l-7 7 7 7"/>', next:'<path d="M9 5l7 7-7 7"/>',
 speak:'<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 010 6M18.6 6.5a7.5 7.5 0 010 11"/>',
 dice:'<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.2" fill="currentColor"/>',
 play:'<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>', pause:'<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
 note:'<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', pin:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
 cake:'<path d="M4 21h16v-8H4zM4 16c2 1.5 4 1.5 5.3 0 1.4 1.5 3.6 1.5 5.4 0 1.3 1.5 3.3 1.5 5.3 0"/><path d="M12 13V9M12 6.5c-.8-.8-.8-2 0-3 .8 1 .8 2.2 0 3z"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
 /* temas */
 aves:'<path d="M3 13c3 0 5-2 6-5 1.5 2.5 4 3.5 7 3l5-2-3 4c0 4-3.5 7-8 7-3 0-5-1.5-6-3"/><circle cx="15.5" cy="9" r=".6" fill="currentColor"/>',
 plantas:'<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19c3-4 6-6 10-8"/>',
 ecologia:'<circle cx="12" cy="12" r="9"/><path d="M4 9c3 0 4 2 6 2s2 3 0 4-1 4 1 5M14 3.5c-1 2 0 3 2 3.5s3 2 2 4 1 3 2.5 3"/>',
 animais:'<circle cx="7" cy="9" r="2"/><circle cx="12" cy="6.5" r="2"/><circle cx="17" cy="9" r="2"/><path d="M8.5 17c0-3 1.6-5 3.5-5s3.5 2 3.5 5c0 1.8-1.6 2.5-3.5 2.5S8.5 18.8 8.5 17z"/>',
 minerio:'<path d="M4 20l7-7M14.5 3.5c3 1 5 3 6 6-3-.5-5.5-1.8-7.5-3.8M11 13l2.5-2.5"/><path d="M13.5 6.2L10 9.7l4.3 4.3 3.5-3.5"/>',
 economia:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 arqueologia:'<path d="M8 3h8M9 3c0 3-3 4-3 8 0 5 2.5 10 6 10s6-5 6-10c0-4-3-5-3-8"/><path d="M7 11h10"/>',
 historia:'<path d="M6 4h11a2 2 0 012 2v12a2 2 0 01-2 2H7"/><path d="M6 4a2 2 0 00-2 2v1h3M7 20a2 2 0 01-2-2V7M10 9h6M10 13h6"/>',
 paises:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
 vidas:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.5-7 8-7s7 2.5 8 7"/>',
 cinema:'<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M7 6l2 4M12 6l2 4M17 6l2 4"/>',
 literatura:'<path d="M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5zM12 6v14"/>',
 plasticas:'<path d="M12 3a9 9 0 100 18c1.3 0 2-1 1.6-2-.5-1.3.4-2.5 1.8-2.5H18a3 3 0 003-3C21 7 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.2" fill="currentColor"/><circle cx="10" cy="7" r="1.2" fill="currentColor"/><circle cx="15" cy="7.5" r="1.2" fill="currentColor"/>',
 artes:'<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
 bau:'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M7 8l10-5M8 14h3M16 14h.01"/><circle cx="16" cy="14" r="2"/>',
 ciencias:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 001.8 3h10.4a2 2 0 001.8-3l-5-9V3"/><path d="M7.5 14h9"/>',
 ideias:'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0012 3z"/>',
 opera:'<path d="M4 4h16v6a8 8 0 01-16 0z"/><path d="M8.5 9.5h.01M15.5 9.5h.01M9 13.5c1.8 1.4 4.2 1.4 6 0"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
 puzzle:'<path d="M10 4a2 2 0 114 0v2h4v4h-2a2 2 0 100 4h2v4h-4v-2a2 2 0 10-4 0v2H6v-4h2a2 2 0 100-4H6V6h4z"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
 antiguidade:'<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M3 10l9-6 9 6z"/>',
 cotidiano:'<path d="M4 11h16a8 8 0 01-16 0zM12 3v2M8 4v2M16 4v2"/><path d="M8 21h8"/>'
};
const I=(n,c='i')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n]||P.grid}</svg>`;

/* ---------- dados ---------- */
let DV='', IDX=[], SECS=[], BYID=new Map(), BYSEC={}, NORM=[];
const CH=new Map();
async function loadIndex(){
  const j=await (await fetch('data/index.json',{cache:'no-cache'})).json(); DV=j.v||'';
  SECS=j.secs;
  for(const s of SECS) BYSEC[s.id]=[];
  IDX=j.e.map((e,i)=>{const o={id:e[0],t:e[1],o:e[2],s:e[3],img:e[4],y:e[5],fl:e[6],bd:e[7],sd:e[8],ch:e[9],k:e[10]||''};BYID.set(o.id,o);(BYSEC[o.s]||(BYSEC[o.s]=[])).push(o);NORM[i]=norm(o.t)+' | '+norm(o.o);return o});
  for(const k in BYSEC) BYSEC[k].sort((a,b)=>a.t.localeCompare(b.t,'pt'));
}
const chunk=n=>{if(!CH.has(n))CH.set(n,fetch(`data/c/${n}.json?v=${DV}`,{cache:'no-cache'}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}));return CH.get(n)};
async function entry(id){const m=BYID.get(id);if(!m)return null;let c=await chunk(m.ch).catch(()=>({}));if(c[id])return {...m,...c[id]};
  CH.clear();const n=Math.max(...IDX.map(x=>x.ch))+1;for(let k=0;k<n;k++){c=await chunk(k).catch(()=>({}));if(c[id])return {...m,...c[id]}}return null}
const sec=id=>SECS.find(s=>s.id===id)||{id,name:id,c:'#555'};

/* ---------- imagens e sons (Wikimedia Commons) ---------- */
function imgURL(f,w){
  if(!f) return '';
  if(/^https:\/\//.test(f)) return f.replace('{w}',(w&&w<=843?w:843)+',');
  const [h,name]=f.split('|'); const n=encodeURIComponent(name).replace(/%2C/g,',').replace(/%28/g,'(').replace(/%29/g,')');
  const b='https://upload.wikimedia.org/wikipedia/commons/';
  if(!w) return b+`${h[0]}/${h}/${n}`;
  const svg=/\.svg$/i.test(name), tif=/\.tiff?$/i.test(name);
  return b+`thumb/${h[0]}/${h}/${n}/${tif?'lossy-page1-':''}${w}px-${n}${svg?'.png':tif?'.jpg':''}`;
}
const audURL=f=>{const [h,name]=f.split('|');const n=encodeURIComponent(name);return{orig:`https://upload.wikimedia.org/wikipedia/commons/${h[0]}/${h}/${n}`,mp3:`https://upload.wikimedia.org/wikipedia/commons/transcoded/${h[0]}/${h}/${n}/${n}.mp3`}};
const bg=(f,w)=>f?`background-image:url('${imgURL(f,w).replace(/'/g,'%27')}');`:'';
function imgFail(el){ if(el.dataset.f&&!el.dataset.tried){el.dataset.tried=1;el.src=imgURL(el.dataset.f,0)} else {const p=el.closest('.cover,.gal button');if(p)p.style.display='none'} }
document.addEventListener('error',ev=>{const t=ev.target;if(t.tagName!=='IMG')return;if(t.classList.contains('bgimg')){t.remove();return}if(t.dataset.f!==undefined)imgFail(t)},true);

/* ---------- preferências ---------- */
const prefs={fs:store.get('fs',20),theme:store.get('theme','light'),rate:store.get('rate',0.9)};
function applyPrefs(){
  document.documentElement.style.setProperty('--fs',prefs.fs+'px');
  document.documentElement.dataset.theme=prefs.theme==='dark'?'dark':'light';
  const m=$('meta[name=theme-color]'); if(m) m.content=prefs.theme==='dark'?'#0f1114':'#f4f4f2';
}
let favs=new Set(store.get('favs',[])), hist=store.get('hist',[]);
const toggleFav=id=>{favs.has(id)?favs.delete(id):favs.add(id);store.set('favs',[...favs])};
const pushHist=id=>{hist=[id,...hist.filter(x=>x!==id)].slice(0,300);store.set('hist',hist)};

/* ---------- peças ---------- */
const toast=msg=>{const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),2300)};
const PAL=['#7a2e3b','#2f4b7c','#5b3a8c','#1f6f6a','#8f5418','#3a3f78','#86365c','#2e5e3a','#9a3f28','#3f5468','#6d4c1f','#245f86'];
const hue=t=>{let h=0;for(const c of t)h=(h*31+c.charCodeAt(0))|0;return PAL[Math.abs(h)%PAL.length]};
const initial=t=>(t.replace(/^(o|a|os|as|the)\s+/i,'').match(/[A-Za-zÀ-ÿ0-9]/)||[''])[0].toUpperCase();
function card(m){
  const s=sec(m.s); const ini=esc(initial(m.t));
  if(!m.img) return `<a class="card tcard" href="#/e/${encodeURIComponent(m.id)}" style="--c:${hue(m.t)}"><div class="ph name"><span class="ini">${ini}</span><span class="nm"><b>${esc(m.t)}</b><small>${esc(m.sd&&!m.t.includes(m.sd)?m.sd:s.name)}</small></span></div></a>`;
  return `<a class="card" href="#/e/${encodeURIComponent(m.id)}"><div class="ph"><img class="bgimg" loading="lazy" decoding="async" src="${imgURL(m.img,330)}" alt="">${m.fl&2?`<span class="badge">${I('note')} som</span>`:''}</div><div class="tx"><b>${esc(m.t)}</b><small>${esc(m.sd||s.name)}</small></div></a>`;
}
function row(m,showSec){
  const s=sec(m.s);
  return `<li><a href="#/e/${encodeURIComponent(m.id)}"><span class="th" style="${m.img?'':'background:'+hue(m.t)}">${m.img?`<img class="bgimg" loading="lazy" decoding="async" src="${imgURL(m.img,250)}" alt="">`:esc(initial(m.t))}</span><span><b>${esc(m.t)}</b><small>${showSec?esc(s.name)+(m.sd?' · ':''):''}${esc(m.sd||'')}</small></span></a></li>`;
}
function rail(id,title,items,more,sub){
  if(!items.length) return '';
  return `<section><div class="sechead"><div><h2>${esc(title)}</h2>${sub?`<p>${esc(sub)}</p>`:''}</div>${more?`<a class="more" href="${more}">Ver tudo ${I('next')}</a>`:''}</div>
  <div class="rail" id="r-${id}"><button class="nav l" aria-label="Voltar" data-d="-1">${I('back')}</button><div class="track">${items.map(card).join('')}</div><button class="nav r" aria-label="Avançar" data-d="1">${I('next')}</button></div></section>`;
}
function bindRails(){ $$('.rail').forEach(r=>$$('.nav',r).forEach(b=>b.onclick=()=>{const t=$('.track',r);t.scrollBy({left:(+b.dataset.d)*t.clientWidth*0.85,behavior:'smooth'})})) }
function pick(arr,n,seed){
  const a=arr.slice(); let r=seed||0;
  const rnd=seed?()=>{r=(r*1103515245+12345)&0x7fffffff;return r/0x7fffffff}:Math.random;
  for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a.slice(0,n);
}
const todayKey=()=>{const d=new Date();return `${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const daySeed=()=>{const d=new Date();return d.getFullYear()*1000+d.getMonth()*40+d.getDate()};
const setTitle=t=>document.title=t?`${t} · Sabichão`:'Sabichão — Enciclopédia ilustrada';
const view=()=>$('#view');
const photo=m=>m.img&&!/\.(svg|png|gif)$|map|mapa|locator|location|flag|diagram|chart|graph|logo|plot|scheme|structure/i.test(m.img);
function themeImage(s){ // imagem representativa de cada tema, estável no dia
  const L=(BYSEC[s.id]||[]).filter(m=>photo(m)&&(m.fl&8)); const L2=L.length?L:(BYSEC[s.id]||[]).filter(photo);
  return L2.length?pick(L2,1,daySeed()+s.id.length*97)[0].img:'';
}

/* ---------- coleções ---------- */
const has=(m,k)=>m.k&&(' '+m.k+' ').includes(' '+k+' ');
const ARQ=[['ancient-greek-architecture','classical-order','doric-order','ionic-order','corinthian-order','ancient-greek-temple','acropolis-of-athens','parthenon','erechtheion'],['ancient-roman-architecture','vitruvius','pantheon-rome','coliseu','pont-du-gard','arch-of-constantine','basilica'],['byzantine-architecture','hagia-sophia','romanesque-architecture','leaning-tower-of-pisa','gothic-architecture','notre-dame-de-paris','catedral-de-chartres','stained-glass'],['renaissance-architecture','filippo-brunelleschi','florence-cathedral','leon-battista-alberti','donato-bramante','st-peter-s-basilica','andrea-palladio','villa-rotonda']];
const COLS={
  estrelas:{t:'Divas e galãs de Hollywood',sub:'Estrelas da era de ouro — as lembradas e as esquecidas',f:m=>has(m,'estrela')},
  ladob:{t:'Hollywood lado B',sub:'Filmes B, seriados, faroestes de matinê e diretores de segunda linha que viraram cult',f:m=>has(m,'ladob')},
  diretores:{t:'Diretores da velha Hollywood',sub:'Dos mestres aos artesãos de estúdio',f:m=>has(m,'diretor')},
  filmes:{t:'Filmes de outros tempos',sub:'Do cinema mudo aos anos 60',f:m=>has(m,'filme')&&m.y&&m.y<1966},
  obras:{t:'Obras-primas da arte',sub:'Pinturas, esculturas e gravuras, dos clássicos aos modernos',f:m=>has(m,'obra')&&m.img},
  artistas:{t:'Artistas plásticos',sub:'Pintores, escultores e fotógrafos',f:m=>m.s==='plasticas'&&(m.fl&1)},
  cantos:{t:'Para ouvir: cantos de aves',sub:'Toque no botão redondo dentro de cada verbete',f:m=>m.s==='aves'&&(m.fl&2)&&m.img},
  arquitetura:{t:'Arquitetura do Ocidente',sub:'Um passeio da Grécia ao Renascimento: as colunas, os templos, as catedrais e as cúpulas',f:m=>ARQ.flat().includes(m.id),caps:[['Grécia antiga','As ordens de colunas e os templos'],['Roma','O arco, a abóbada, o concreto e a cúpula'],['Bizâncio e Idade Média','Das cúpulas de Constantinopla às catedrais góticas'],['Renascimento','A volta das formas antigas, de Florença a Vicenza']]},
  leituras:{t:'Leituras do Sabichão',sub:'Verbetes reescritos com calma, como reportagem',f:m=>m.fl&16},
  arias:{t:'Árias para ouvir',sub:'As árias mais famosas, muitas com gravações históricas',f:m=>m.s==='opera'&&(m.fl&2)},
  cantores:{t:'Grandes vozes da ópera',sub:'Sopranos, tenores, barítonos e baixos lendários',f:m=>has(m,'cantor')},
  operas:{t:'As grandes óperas',sub:'De Monteverdi a Puccini, de Mozart a Carlos Gomes',f:m=>has(m,'operaobra')},
  fofocas:{t:'Fofocas de Hollywood',sub:'Casamentos, brigas, escândalos e bastidores das estrelas',f:m=>has(m,'fofoca')},
  antigos:{t:'Grécia e Roma',sub:'Deuses, heróis, filósofos e imperadores',f:m=>m.s==='antiguidade'&&m.img},
  memoria:{t:'Baú da memória',sub:'Rádio, TV, quadrinhos, marcas e música de antigamente',f:m=>m.s==='bau'&&m.img}
};

/* ---------- páginas ---------- */
/* ---------- almanaque: dados e curiosidades ---------- */
let ALM=null, GEO=null;
const loadAlm=async()=>ALM||(ALM=await (await fetch('data/almanaque.json?v='+DV)).json());
const loadGeo=async()=>GEO||(GEO=await (await fetch('data/geo.json?v='+DV)).json());
const n0=x=>x==null?'—':Math.round(x).toLocaleString('pt-BR');
const n1=(x,d=1)=>x==null?'—':x.toLocaleString('pt-BR',{maximumFractionDigits:d});
const big=x=>{if(x==null)return'—';if(x>=1e12)return n1(x/1e12)+' trilhões';if(x>=1e9)return n1(x/1e9)+' bilhões';if(x>=1e6)return n1(x/1e6)+' milhões';return n0(x)};
const lnk=(id,t)=>id&&BYID.get(id)?`<a href="#/e/${encodeURIComponent(id)}">${esc(t)}</a>`:esc(t);
const R=a=>a[Math.random()*a.length|0];
function haversine(a,b,c,d){const r=x=>x*Math.PI/180,R6=6371;const dl=r(c-a),dn=r(d-b);const h=Math.sin(dl/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(dn/2)**2;return 2*R6*Math.asin(Math.sqrt(h))}
const rankOf=(arr,key,id)=>{const s=arr.filter(x=>x[key]).sort((a,b)=>b[key]-a[key]);return s.findIndex(x=>x.id===id)+1};
function randomFact(){
  if(!ALM) return null;
  const P=ALM.paises.filter(p=>p.area&&p.pop);
  const kinds=[
    ()=>{const p=R(P);return `A moeda de ${lnk(p.id,p.n)} se chama <b>${esc(p.moe)}</b>, e a capital é <b>${esc(p.cap)}</b>.`},
    ()=>{const [a,b]=[R(P),R(P)].sort((x,y)=>y.area-x.area);const r=a.area/b.area;if(r<1.5)return null;return `${lnk(a.id,a.n)} é <b>${n1(r)} vezes</b> maior que ${lnk(b.id,b.n)}: ${n0(a.area)} km² contra ${n0(b.area)} km².`},
    ()=>{const p=R(P);const k=rankOf(P,'pop',p.id);return `${lnk(p.id,p.n)} tem cerca de <b>${big(p.pop)} de habitantes</b> — é o ${k}º país mais populoso desta lista.`},
    ()=>{const p=R(P);const k=rankOf(P,'area',p.id);return `Com ${n0(p.area)} km², ${lnk(p.id,p.n)} é o <b>${k}º maior país</b> em território.`},
    ()=>{const r=R(ALM.rios.slice(0,40));return `O ${lnk(r.id,r.n)} tem <b>${n0(r.km)} km</b> de comprimento e deságua em ${esc(r.foz)}.${r.af&&r.af.length>2?` Entre seus afluentes estão o ${esc(r.af[0])}, o ${esc(r.af[1])} e o ${esc(r.af[2])}.`:''}`},
    ()=>{const m=R(ALM.montanhas.slice(0,30));return `O ${lnk(m.id,m.n)} tem <b>${n0(m.v)} metros</b> de altura — mais de ${Math.floor(m.v/396)} Pães de Açúcar empilhados.`},
    ()=>{const x=R(ALM.inventos);return `Em <b>${x.y}</b>: ${esc(x.t)}`},
    ()=>{const l=R(ALM.lagos.slice(0,25));return `O ${lnk(l.id,l.n)} cobre <b>${n0(l.v)} km²</b> de água.`},
    ()=>{const i=R(ALM.ilhas.slice(0,25));const r=8510346/i.v;if(r<1.5)return null;return `A ilha ${lnk(i.id,i.n)} tem <b>${n0(i.v)} km²</b> — dentro do Brasil caberiam <b>${r<10?n1(r):n0(r)}</b> ilhas desse tamanho.`},
    ()=>{if(!GEO)return null;const c=GEO.filter(g=>BYID.get(g[0])?.s==='paises');const a=R(c),b=R(c);if(a===b)return null;return `De ${lnk(a[0],BYID.get(a[0]).t)} a ${lnk(b[0],BYID.get(b[0]).t)} são <b>${n0(haversine(a[1],a[2],b[1],b[2]))} km</b> em linha reta.`},
    ()=>{const [a,b]=[R(P),R(P)];if(!a.pib||!b.pib||a===b)return null;const [x,y]=a.pib>b.pib?[a,b]:[b,a];if(x.pib/y.pib<1.5)return null;return `A economia de ${lnk(x.id,x.n)} (PIB de US$ ${big(x.pib)}) é <b>${n1(x.pib/y.pib)} vezes</b> a de ${lnk(y.id,y.n)}.`}
  ];
  for(let i=0;i<20;i++){const f=R(kinds)();if(f)return f}
  return null;
}
function factCard(){
  const f=randomFact(); if(!f) return '';
  return `<div class="fact-card" id="fact"><span class="q">?</span><div><span class="lbl">VOCÊ SABIA?</span><p>${f}</p><div class="row"><button class="btn" id="morefact">${I('dice')} Outra curiosidade</button></div></div></div>`;
}
let FR=null;const loadFR=async()=>FR||(FR=await (await fetch('data/frases.json?v='+DV)).json());
function fraseHTML(f){return `<blockquote>${esc(f[0])}</blockquote><p class="au">— ${f[3]&&BYID.get(f[3])?`<a href="#/e/${encodeURIComponent(f[3])}">${esc(f[1])}</a>`:esc(f[1])}${f[2]?`<small>${esc(f[2])}</small>`:''}</p>`}
async function fraseDoDia(){
  const sl=$('#fslot');if(!sl)return;const J=await loadFR();const L=J.f;if(!L||!L.length)return;
  const d=new Date(),i0=J.inicio.split('-').map(Number);
  const dn=Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(i0[0],i0[1]-1,i0[2]))/864e5);
  const f=L[((dn%L.length)+L.length)%L.length];
  if(!$('#fslot'))return;
  $('#fslot').outerHTML=`<div class="frase-card" id="frase"><span class="q">“</span><div><span class="lbl">FRASE DO DIA</span><div id="fbody">${fraseHTML(f)}</div><div class="row"><button class="btn" id="morefrase">${I('dice')} Outra frase</button></div></div></div>`;
  $('#morefrase').onclick=()=>{$('#fbody').innerHTML=fraseHTML(R(L));$('#frase .lbl').textContent='FRASE AO ACASO'};
}
function bindFact(){const b=$('#morefact');if(b)b.onclick=()=>{const f=randomFact();if(f)$('#fact p').innerHTML=f}}
const OPENING=['opera','aves','plantas','ecologia','animais','plasticas','cinema','literatura','artes','bau','antiguidade','arqueologia','cotidiano'];
async function home(){
  setTitle('');
  const d=new Date(),h=d.getHours(), saud=h<5?'Boa noite':h<12?'Bom dia':h<18?'Boa tarde':'Boa noite';
  const pool=IDX.filter(m=>OPENING.includes(m.s)&&photo(m));
  const day=R(pool.length?pool:IDX);
  await Promise.all([loadAlm().catch(()=>null),loadGeo().catch(()=>null)]);
  const e=await entry(day.id).catch(()=>null);
  const born=IDX.filter(m=>m.bd===todayKey());
  const S=k=>{const c=COLS[k];const L=IDX.filter(c.f);const P=L.filter(photo);return pick(P.length>=8?P:L,14)};
  const first=e&&e.l&&e.l[0]?e.l[0].split(/(?<=[.!?])\s+/).slice(0,2).join(' '):'';
  view().innerHTML=`
  <div class="hi"><div class="date">${saud}! ${DIAS[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]}</div></div>
  <a class="hero" href="#/e/${encodeURIComponent(day.id)}"><img class="bgimg" fetchpriority="high" decoding="async" src="${imgURL(day.img,960)}" alt=""><div class="tx"><span class="tag">${esc(sec(day.s).name)}</span><b>${esc(day.t)}</b><span class="sub">${esc(first)}</span></div></a>
  <div class="row" style="margin-top:1rem"><a class="btn pri" href="#/e/${encodeURIComponent(day.id)}">Ler este verbete ${I('next')}</a><button class="btn" id="another">${I('dice')} Outro ao acaso</button></div>
  <div id="fslot"></div>
  ${factCard()}
  <div id="dslot"></div>
  <a class="searchbig" href="#/busca" style="margin-top:1.4rem">${I('search')} Procure um nome, um bicho, um filme…</a>
  <div class="sechead"><h2>Temas</h2><a class="more" href="#/temas">Todos ${I('next')}</a></div>
  <div class="themes">${SECS.map(themeTile).join('')}</div>
  ${rail('arquitetura',COLS.arquitetura.t,ARQ.flat().map(i=>BYID.get(i)).filter(Boolean),'#/colecao/arquitetura',COLS.arquitetura.sub)}
  ${rail('leituras',COLS.leituras.t,S('leituras'),'#/colecao/leituras',COLS.leituras.sub)}
  ${rail('fofocas',COLS.fofocas.t,S('fofocas'),'#/colecao/fofocas',COLS.fofocas.sub)}
  ${rail('arias',COLS.arias.t,S('arias'),'#/colecao/arias',COLS.arias.sub)}
  ${rail('obras',COLS.obras.t,S('obras'),'#/colecao/obras',COLS.obras.sub)}
  ${rail('antigos',COLS.antigos.t,S('antigos'),'#/colecao/antigos',COLS.antigos.sub)}
  ${rail('estrelas',COLS.estrelas.t,S('estrelas'),'#/colecao/estrelas',COLS.estrelas.sub)}
  ${rail('cantos',COLS.cantos.t,S('cantos'),'#/colecao/cantos',COLS.cantos.sub)}
  ${born.length?rail('hoje','Nasceram num dia como hoje',born.sort((a,b)=>a.y-b.y).slice(0,20),'#/hoje',`${d.getDate()} de ${MESES[d.getMonth()]}`):''}
  ${rail('ladob',COLS.ladob.t,S('ladob'),'#/colecao/ladob',COLS.ladob.sub)}
  ${rail('memoria',COLS.memoria.t,S('memoria'),'#/colecao/memoria',COLS.memoria.sub)}
  <p class="foot">${fmt(IDX.length)} verbetes · textos traduzidos da Wikipédia (CC BY-SA 4.0) · imagens e sons do Wikimedia Commons</p>`;
  bindRails(); bindFact(); $('#another').onclick=()=>home();
  fraseDoDia().catch(()=>{});
  desafio().then(ch=>{const sl=$('#dslot');if(!ch||!sl)return;sl.outerHTML=desafioCard(ch);$$('[data-dk]').forEach(b=>b.onclick=()=>{PEND={q:ch,k:+b.dataset.dk};location.hash='#/jogo/quiz?d='+Date.now()})}).catch(()=>{});
}
function themeTile(s){
  const im=themeImage(s);
  return `<a class="theme" href="#/t/${s.id}" style="--c:${s.c}">${im?`<img class="bgimg" loading="lazy" decoding="async" src="${imgURL(im,330)}" alt="">`:''}<div class="tx"><span class="ic">${I(s.id)}</span><span><b>${esc(s.name)}</b><small>${fmt((BYSEC[s.id]||[]).length)} verbetes</small></span></div></a>`;
}
function themes(){
  setTitle('Temas');
  view().innerHTML=`<h1>Temas</h1><p class="lede">Escolha um assunto para passear.</p><div class="themes" style="margin-top:1.2rem">${SECS.map(themeTile).join('')}</div>
  <div class="sechead"><h2>Passeios</h2></div>
  <ul class="list">
   ${[['#/colecao/arquitetura','artes','Arquitetura do Ocidente','Da Grécia ao Renascimento, em 32 verbetes'],['#/tempo','clock','Viagem no tempo','Filmes, livros e acontecimentos de cada década'],['#/hoje','cake','Nasceram num dia como hoje','Aniversariantes famosos do dia'],['#/sons','note','Sons e cantos','Verbetes com gravações para ouvir'],['#/galeria','image','Galeria','Folheie o acervo pelas imagens'],['#/mapa','pin','Mapa-múndi','Cidades, sítios e paisagens no mapa']]
     .map(([h,ic,t,s])=>`<li><a href="${h}"><span class="th" style="background:var(--accent)">${I(ic)}</span><span><b>${t}</b><small>${s}</small></span></a></li>`).join('')}
  </ul>`;
}
function theme(id,params){
  const s=sec(id), all=BYSEC[id]||[]; setTitle(s.name);
  const st={f:params.get('f')||'tudo',l:''};
  const letters=new Set(all.map(m=>norm(m.t)[0]?.toUpperCase()));
  const feat=all.filter(m=>m.img&&(m.fl&8));
  const cols=Object.entries(COLS).filter(([k,c])=>all.some(m=>c.f(m)&&m.s===id)&&all.filter(c.f).length>=6);
  view().innerHTML=`
  <header class="banner" style="--c:${s.c}">${(()=>{const im=themeImage(s);return im?`<img class="bgimg" decoding="async" src="${imgURL(im,960)}" alt="">`:''})()}<div class="tx"><small>${fmt(all.length)} verbetes</small><h1>${esc(s.name)}</h1><p>${esc(s.desc)}</p></div></header>
  ${cols.map(([k,c])=>rail(k,c.t,pick(all.filter(c.f),14),'#/colecao/'+k,c.sub)).join('')}
  ${feat.length?rail('dest','Destaques',pick(feat,14),null,'Uma seleção que muda a cada visita'):''}
  <div class="sechead"><h2>Todos os verbetes</h2></div>
  <div class="chips" role="group" aria-label="Filtrar">
    <button class="chip" data-f="tudo">Todos</button><button class="chip" data-f="img">Com imagem</button>
    ${all.some(m=>m.fl&1)?'<button class="chip" data-f="gente">Pessoas</button><button class="chip" data-f="temas">Assuntos</button>':''}
    ${all.some(m=>m.fl&2)?'<button class="chip" data-f="som">Com som</button>':''}
  </div>
  <div class="az" role="group" aria-label="Letra inicial"><button data-l="">A–Z</button>${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(L=>`<button data-l="${L}" ${letters.has(L)?'':'disabled'}>${L}</button>`).join('')}</div>
  <div class="grid" id="lst"></div><div class="morebtn" id="lmore"></div>`;
  bindRails();
  let shown=24;
  const render=()=>{
    $$('.chips .chip').forEach(b=>b.classList.toggle('on',b.dataset.f===st.f));
    $$('.az button').forEach(b=>b.classList.toggle('on',b.dataset.l===st.l));
    let L=all;
    if(st.f==='img')L=L.filter(m=>m.img);else if(st.f==='gente')L=L.filter(m=>m.fl&1);else if(st.f==='temas')L=L.filter(m=>!(m.fl&1));else if(st.f==='som')L=L.filter(m=>m.fl&2);
    if(st.l)L=L.filter(m=>norm(m.t)[0]?.toUpperCase()===st.l);
    $('#lst').innerHTML=L.slice(0,shown).map(card).join('')||'<p class="empty">Nada por aqui.</p>';
    $('#lmore').innerHTML=L.length>shown?`<button class="btn">Mostrar mais (${fmt(L.length-shown)})</button>`:'';
    const b=$('#lmore button'); if(b) b.onclick=()=>{shown+=48;render()};
  };
  $$('.chips .chip').forEach(b=>b.onclick=()=>{st.f=b.dataset.f;shown=24;render()});
  $$('.az button').forEach(b=>b.onclick=()=>{st.l=b.dataset.l;shown=24;render()});
  render();
}
function collection(k){
  const c=COLS[k]; if(!c){home();return}
  setTitle(c.t);
  if(c.caps){view().innerHTML=`<h1>${esc(c.t)}</h1><p class="lede">${esc(c.sub)}. Leia na ordem, capítulo por capítulo.</p>${c.caps.map(([h,d],n)=>{const L=ARQ[n].map(i=>BYID.get(i)).filter(Boolean);return `<div class="sechead"><div><h2>${n+1}. ${esc(h)}</h2><p>${esc(d)}</p></div></div><div class="grid">${L.map(card).join('')}</div>`}).join('')}`;return}
  const L=IDX.filter(c.f).sort((a,b)=>a.t.localeCompare(b.t,'pt'));
  view().innerHTML=`<h1>${esc(c.t)}</h1><p class="lede">${esc(c.sub)} · ${fmt(L.length)} verbetes</p><div class="grid" id="lst" style="margin-top:1.2rem"></div><div class="morebtn" id="lmore"></div>`;
  let shown=36; const render=()=>{$('#lst').innerHTML=L.slice(0,shown).map(card).join('');$('#lmore').innerHTML=L.length>shown?`<button class="btn">Mostrar mais (${fmt(L.length-shown)})</button>`:'';const b=$('#lmore button');if(b)b.onclick=()=>{shown+=48;render()}};render();
}

function linkify(html,see,self){
  if(!see||!see.length) return html;
  for(const id of see){
    const m=BYID.get(id); if(!m||id===self) continue;
    const t=esc(m.t.replace(/\s*\(.*\)$/,'')); if(t.length<4) continue;
    const re=new RegExp('(^|[\\s(“"\'])('+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?=[\\s,.;:!?)”"\'-]|$)');
    if(re.test(html)) html=html.replace(re,`$1<a class="xl" href="#/e/${encodeURIComponent(id)}">$2</a>`);
  }
  return html;
}
async function article(id){
  view().innerHTML='<p class="loading">Abrindo…</p>';
  const e=await entry(id);
  if(!e){ if(!sessionStorage.getItem('reidx')){sessionStorage.setItem('reidx','1');location.reload();return} view().innerHTML='<p class="empty">Verbete não encontrado.</p>';return}
  sessionStorage.removeItem('reidx');
  setTitle(e.t); pushHist(id);
  const s=sec(e.s), list=BYSEC[e.s], pos=list.findIndex(x=>x.id===id);
  const prev=list[(pos-1+list.length)%list.length], next=list[(pos+1)%list.length];
  const imgs=e.im||[], au=e.au||[], hero=imgs[0];
  const fields=Object.entries(e.f||{}).filter(([k])=>k!=='Nome científico');
  const paras=[...(e.l||[]).map(p=>({p})),...(e.x||[]).flatMap(x=>[{h:x.h,lvl:x.lvl},...x.p.map(p=>({p}))])];
  const body=paras.map(o=>o.h?`<h${o.lvl>2?3:2}>${esc(o.h)}</h${o.lvl>2?3:2}>`:`<p>${linkify(esc(o.p),e.see,id).replace(/\*([^*<>]+)\*/g,'<em>$1</em>')}</p>`).join('');
  const seeL=(e.see||[]).map(x=>BYID.get(x)).filter(Boolean).slice(0,16);
  const sci=e.f&&e.f['Nome científico'];
  const en='https://en.wikipedia.org/wiki/'+encodeURIComponent(e.en.replace(/ /g,'_'));
  view().innerHTML=`
  <article class="art">
    <a class="kick" href="#/t/${e.s}"><span class="dot" style="background:${s.c}"></span>${esc(s.name)}</a>
    ${hero?`<figure class="cover"><button data-g="0" aria-label="Ampliar a imagem"><img src="${imgURL(hero[0],960)}" data-f="${esc(hero[0])}" alt="${esc(hero[1]||e.t)}"></button>${hero[1]||hero[2]?`<figcaption>${esc(hero[1]||'')}${hero[2]?`<small class="cred">${hero[1]?' · ':''}${esc(hero[2])}</small>`:''}</figcaption>`:''}</figure>`
      :`<div class="cover name" style="--c:${hue(e.t)}"><span class="ini">${esc(initial(e.t))}</span><span>${esc(e.sd||s.name)}</span></div>`}
    <h1>${esc(e.t)}</h1>
    <div class="orig">${e.o?`Em inglês: <i>${esc(e.o)}</i>`:''}${sci?`${e.o?' · ':''}<i>${esc(sci)}</i>`:''}</div>
    <div class="actions">
      <button class="btn" id="fav">${favs.has(id)?I('heartf')+' Guardado':I('heart')+' Guardar'}</button>
      <a class="btn" href="#/acaso">${I('dice')} Outro</a>
    </div>
    ${au.slice(0,3).map((a,k)=>`<div class="sound"><button class="play" data-a="${k}" aria-label="Tocar">${I('play')}</button><span><b>${esc(a[1]||(e.s==='aves'?'Canto e chamados':e.s==='opera'?nomeAudio(a[0]):'Ouça uma gravação'))}</b><small>Toque para ouvir · Wikimedia Commons</small></span></div>`).join('')}
    ${!au.length&&(e.sci||e.s==='opera')?`<div class="sound" id="findsong"><button class="play" aria-label="Procurar e tocar uma gravação">${I('search')}</button><span><b>${e.sci?'Procurar o canto desta ave':'Procurar uma gravação'}</b><small>Busca uma gravação no acervo livre do Wikimedia Commons</small></span></div>`:''}
    ${fields.length?`<dl class="facts">${fields.map(([k,v])=>`<div class="fact"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`:''}
    <div id="countrybox"></div>
    ${e.ed?`<p class="edtag">${I('literatura')} Texto do Sabichão, escrito a partir ${e.fo&&e.fo.length?'de várias fontes':'da Wikipédia'}</p>`:''}<div class="body${e.ed?' ed':''}" id="body">${body}</div>
    ${e.fo&&e.fo.length?`<p class="fontes"><b>Fontes:</b> ${e.fo.map(esc).join('; ')}.</p>`:''}
    ${e.go&&e.go.length?`<section class="gossip"><h2>${I('chat')} Bastidores e fofocas</h2>${e.go.map(p=>`<p>${linkify(esc(p),e.see,id)}</p>`).join('')}</section>`:''}
    ${imgs.length>1?`<div class="sechead"><h2>${e.s==='plasticas'&&(e.fl&1)?'Obras':'Imagens'} <small class="muted" style="font-size:.9rem">(${imgs.length-1})</small></h2></div><div class="gal${imgs.length>7?' gm':''}">${imgs.slice(1).map((g,k)=>`<button data-g="${k+1}"><img loading="lazy" src="${imgURL(g[0],500)}" data-f="${esc(g[0])}" alt="${esc(g[1]||'')}">${g[1]?`<span>${esc(g[1])}</span>`:''}</button>`).join('')}</div>`:''}
    ${seeL.length?rail('see','Leia também',seeL,null,''):''}
    <nav class="pager"><a href="#/e/${encodeURIComponent(prev.id)}"><small>‹ Anterior</small><b>${esc(prev.t)}</b></a><a class="nx" href="#/e/${encodeURIComponent(next.id)}"><small>Próximo ›</small><b>${esc(next.t)}</b></a></nav>
    <p class="src">${e.ed?'Texto do Sabichão, com base no':'Texto traduzido automaticamente do'} verbete <a href="${en}" target="_blank" rel="noopener">“${esc(e.en)}”</a> da Wikipédia em inglês (licença CC BY-SA 4.0)${e.fo&&e.fo.length?' e nas fontes listadas acima':''}. Imagens e sons: Wikimedia Commons${imgs.some(g=>/^https:/.test(g[0]))?' e acervos abertos de museus':''}; amplie uma imagem para ver os créditos. · <a href="https://pt.wikipedia.org/w/index.php?search=${encodeURIComponent(e.t)}" target="_blank" rel="noopener">Procurar na Wikipédia em português</a></p>
  </article>`;
  bindRails();
  if(e.s==='paises') loadAlm().then(()=>{const P=ALM.paises,p=P.find(x=>x.id===id);if(!p||!$('#countrybox'))return;
    const rk=k=>rankOf(P,k,id);
    $$('.art > dl.facts').forEach(x=>x.remove());
    $('#countrybox').innerHTML=`<dl class="facts">${[['Capital',esc(p.cap)],['Moeda',esc(p.moe)],['Área',`${n0(p.area)} km² · ${rk('area')}º do mundo`],['População',`${big(p.pop)} · ${rk('pop')}º do mundo`],p.pib?['PIB',`US$ ${big(p.pib)} · ${rk('pib')}º do mundo`]:null,p.pibpc?['PIB por pessoa',`US$ ${n0(p.pibpc)}`]:null,p.idh?['IDH',`${n1(p.idh,3)} · ${rk('idh')}º`]:null,p.ddi?['Código de telefone',esc(p.ddi)]:null].filter(Boolean).map(([k,v])=>`<div class="fact"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <p><a class="btn" href="#/almanaque?v=comparar">${I('globe')} Comparar com outro país</a></p>`}).catch(()=>{});
  $('#fav').onclick=()=>{toggleFav(id);$('#fav').innerHTML=favs.has(id)?I('heartf')+' Guardado':I('heart')+' Guardar';toast(favs.has(id)?'Guardado':'Retirado dos guardados')};
  $$('[data-g]').forEach(b=>b.onclick=()=>lightbox(imgs,+b.dataset.g));
  let player=null;
  $$('.play[data-a]').forEach(b=>b.onclick=()=>{
    const k=+b.dataset.a,u=audURL(au[k][0]);
    if(player&&player.k===k){if(player.a.paused){player.a.play();b.innerHTML=I('pause')}else{player.a.pause();b.innerHTML=I('play')}return}
    if(player){player.a.pause();$$('.play[data-a]').forEach(x=>x.innerHTML=I('play'))}
    const a=new Audio();const ogg=a.canPlayType('audio/ogg; codecs="vorbis"');
    a.src=(/\.(ogg|oga|opus)$/i.test(au[k][0])&&!ogg)?u.mp3:u.orig;
    a.onerror=()=>{if(a.src!==u.mp3){a.src=u.mp3;a.play().catch(()=>{})}else toast('Não foi possível tocar agora')};
    a.onended=()=>b.innerHTML=I('play');
    a.play().then(()=>b.innerHTML=I('pause')).catch(()=>{});player={a,k};
  });
  const fs=$('#findsong'); if(fs) $('button',fs).onclick=async()=>{
    const b=$('button',fs),lab=$('b',fs),sm=$('small',fs);
    if(fs._a){if(fs._a.paused){fs._a.play();b.innerHTML=I('pause')}else{fs._a.pause();b.innerHTML=I('play')}return}
    lab.textContent='Procurando…';
    try{
      const q=`"${(e.sci||e.o||e.t).replace(/\s*\(.*\)$/,'').replace(/"/g,'')}" filemime:audio`;
      const r=await fetch(`https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch=${encodeURIComponent(q)}&prop=imageinfo&iiprop=url|mime`).then(r=>r.json());
      const pg=Object.values(r.query?.pages||{}).filter(p=>p.imageinfo&&/audio|ogg/.test(p.imageinfo[0].mime)).sort((a,b)=>(a.index||0)-(b.index||0));
      if(!pg.length){lab.textContent='Nenhuma gravação encontrada';sm.textContent=e.sci?'O acervo ainda não tem o canto desta ave.':'O acervo livre ainda não tem uma gravação disso.';return}
      const p=pg[0],url=p.imageinfo[0].url,name=url.split('/').pop(),mp3=url.replace('/wikipedia/commons/','/wikipedia/commons/transcoded/')+'/'+name+'.mp3';
      const a=new Audio();a.src=(/\.(ogg|oga|opus)$/i.test(name)&&!a.canPlayType('audio/ogg; codecs="vorbis"'))?mp3:url;a.onerror=()=>{if(a.src!==mp3){a.src=mp3;a.play().catch(()=>{})}};a.onended=()=>b.innerHTML=I('play');
      fs._a=a;await a.play();b.innerHTML=I('pause');lab.textContent=e.sci?'Canto encontrado':'Gravação encontrada';
      sm.innerHTML=`${esc(p.title.replace(/^File:/,''))} · <a href="https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title)}" target="_blank" rel="noopener">créditos</a>`;
    }catch(err){lab.textContent='Sem conexão para procurar agora'}
  };
  window.scrollTo(0,0);
}
function nomeAudio(f){return decodeURIComponent(f.split('|')[1]||'').replace(/\.(ogg|oga|mp3|wav|flac|opus)$/i,'').replace(/_/g,' ')}
function lightbox(imgs,k){
  stopReading();
  const box=document.createElement('div');box.className='lb';box.setAttribute('role','dialog');box.setAttribute('aria-label','Imagem ampliada');
  const show=()=>{const g=imgs[k],ext=/^https:/.test(g[0]),name=ext?'':g[0].split('|')[1];
    const credURL=ext?(g[3]||g[0]):`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(name)}`;
    box.innerHTML=`<img src="${imgURL(g[0],1280)}" data-f="${esc(g[0])}" alt="${esc(g[1]||'')}"><p>${esc(g[1]||'')}${g[2]?`<br><small>${esc(g[2])}</small>`:''}</p>
    <div class="row" style="justify-content:center">${imgs.length>1?`<button class="btn" data-m="-1">${I('back')} Anterior</button>`:''}<button class="btn" data-x>Fechar</button>${imgs.length>1?`<button class="btn" data-m="1">Próxima ${I('next')}</button>`:''}<a class="btn" target="_blank" rel="noopener" href="${esc(credURL)}">Créditos</a></div>`;
    $$('[data-m]',box).forEach(b=>b.onclick=()=>{k=(k+(+b.dataset.m)+imgs.length)%imgs.length;show()});$('[data-x]',box).onclick=close;$('[data-x]',box).focus()};
  const close=()=>{box.remove();document.removeEventListener('keydown',key)};
  const key=ev=>{if(ev.key==='Escape')close();if(ev.key==='ArrowRight'){k=(k+1)%imgs.length;show()}if(ev.key==='ArrowLeft'){k=(k-1+imgs.length)%imgs.length;show()}};
  document.addEventListener('keydown',key);box.onclick=ev=>{if(ev.target===box)close()};
  document.body.appendChild(box);show();
}

/* ---------- leitura em voz alta ---------- */
let reading=null;
const ptVoice=()=>{const v=speechSynthesis.getVoices();return v.find(x=>/pt[-_]BR/i.test(x.lang)&&/natural|google|luciana|francisca|online|thalita/i.test(x.name))||v.find(x=>/pt[-_]BR/i.test(x.lang))||v.find(x=>/^pt/i.test(x.lang))};
function stopReading(){if(reading){reading.stop=true;speechSynthesis.cancel();$$('.reading').forEach(p=>p.classList.remove('reading'));$('.reader')?.remove();reading=null}}
function readAloud(e){
  if(!('speechSynthesis' in window)){toast('Este aparelho não lê em voz alta');return}
  stopReading();
  const ps=$$('#body p,#body h2,#body h3');let i=-1;
  const bar=document.createElement('div');bar.className='reader';bar.innerHTML=`<span>Lendo em voz alta</span><button data-p>Pausar</button><button data-s>Parar</button>`;document.body.appendChild(bar);
  reading={stop:false};
  const say=(t,cb)=>{const u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';const v=ptVoice();if(v)u.voice=v;u.rate=prefs.rate;u.onend=cb;u.onerror=cb;speechSynthesis.speak(u)};
  const nx=()=>{if(!reading||reading.stop)return;$$('.reading').forEach(p=>p.classList.remove('reading'));i++;if(i>=ps.length){stopReading();return}
    const p=ps[i];p.classList.add('reading');p.scrollIntoView({block:'center',behavior:'smooth'});say(p.textContent,nx)};
  say(e.t+'.',nx);
  $('[data-p]',bar).onclick=ev=>{if(speechSynthesis.paused){speechSynthesis.resume();ev.target.textContent='Pausar'}else{speechSynthesis.pause();ev.target.textContent='Continuar'}};
  $('[data-s]',bar).onclick=stopReading;
}

/* ---------- busca ---------- */
function search(params){
  setTitle('Procurar');
  const canMic='webkitSpeechRecognition' in window||'SpeechRecognition' in window;
  view().innerHTML=`<h1>Procurar</h1>
  <form class="sbox" id="sf" role="search" style="margin-top:1rem">${I('search')}<input id="q" type="search" autocomplete="off" enterkeyhint="search" placeholder="Um nome, um lugar, um bicho…" aria-label="O que você procura?" value="${esc(params.get('q')||'')}">${canMic?`<button type="button" class="mic" id="mic" aria-label="Falar o que procura">${I('mic')}</button>`:''}</form>
  <p class="hint">Não precisa de acentos. Vale também o nome em inglês.${canMic?' Ou toque no microfone e fale.':''}</p>
  <div class="row" style="margin-bottom:1rem"><button class="chip" id="deep">Procurar também dentro dos textos</button></div>
  <ul class="list" id="res"></ul>`;
  const q=$('#q'); if(!params.get('q')) q.focus();
  const run=()=>{
    const v=norm(q.value); history.replaceState(null,'','#/busca?q='+encodeURIComponent(q.value));
    if(v.length<2){$('#res').innerHTML='';$('#res').style.display='none';return}
    const w=v.split(' '),sc=[];
    for(let i=0;i<IDX.length;i++){const n=NORM[i];if(w.every(x=>n.includes(x))){const t=norm(IDX[i].t);let s=t===v?0:t.startsWith(v)?1:(' '+n).includes(' '+w[0])?2:3;if(IDX[i].fl&8)s-=.5;sc.push([s,IDX[i]])}}
    sc.sort((a,b)=>a[0]-b[0]||a[1].t.localeCompare(b[1].t,'pt'));
    $('#res').style.display='';
    $('#res').innerHTML=sc.slice(0,80).map(x=>row(x[1],true)).join('')||'<li class="empty">Nenhum título encontrado. Tente “Procurar também dentro dos textos”.</li>';
  };
  q.oninput=run;$('#sf').onsubmit=ev=>{ev.preventDefault();run();q.blur()};run();
  $('#deep').onclick=async()=>{
    const v=norm(q.value);if(v.length<3){toast('Escreva ao menos 3 letras');return}
    const b=$('#deep');b.disabled=true;const found=[];const n=Math.max(...IDX.map(m=>m.ch))+1;
    for(let c=0;c<n;c++){b.textContent=`Procurando… ${Math.round(c/n*100)}%`;const d=await chunk(c);for(const id in d){const x=d[id];if(norm((x.l||[]).join(' ')+' '+(x.x||[]).map(s=>s.p.join(' ')).join(' ')).includes(v))found.push(BYID.get(id))}}
    b.textContent=`Encontrado em ${fmt(found.length)} texto${found.length===1?'':'s'}`;b.disabled=false;
    $('#res').style.display='';$('#res').innerHTML=found.filter(Boolean).slice(0,200).map(m=>row(m,true)).join('')||'<li class="empty">Nada encontrado.</li>';
  };
  const mic=$('#mic');if(mic)mic.onclick=()=>{const R=window.SpeechRecognition||window.webkitSpeechRecognition,r=new R();r.lang='pt-BR';mic.classList.add('on');r.onresult=ev=>{q.value=ev.results[0][0].transcript;run()};r.onend=()=>mic.classList.remove('on');r.onerror=()=>{mic.classList.remove('on');toast('Não entendi. Tente de novo.')};r.start()};
}

/* ---------- guardados ---------- */
function saved(params){
  setTitle('Guardados');const tab=params.get('v')||'fav';
  const L=(tab==='fav'?[...favs]:hist).map(x=>BYID.get(x)).filter(Boolean);
  view().innerHTML=`<h1>Guardados</h1><div class="chips"><a class="chip ${tab==='fav'?'on':''}" href="#/guardados">${I('heart')} Meus favoritos (${favs.size})</a><a class="chip ${tab==='hist'?'on':''}" href="#/guardados?v=hist">${I('clock')} Já li (${hist.length})</a></div>
  ${L.length?`<div class="grid">${L.map(card).join('')}</div>`:`<p class="empty">${tab==='fav'?'Nenhum favorito ainda. Dentro de um verbete, toque em “Guardar”.':'Os verbetes que você abrir aparecem aqui.'}</p>`}
  ${tab==='hist'&&L.length?'<div class="morebtn"><button class="btn" id="clr">Apagar esta lista</button></div>':''}`;
  const c=$('#clr');if(c)c.onclick=()=>{hist=[];store.set('hist',[]);saved(params)};
}

/* ---------- ajustes ---------- */
function settings(){
  setTitle('Ajustes');
  view().innerHTML=`<div class="art"><h1>Ajustes</h1><p class="lede">Deixe o Baú do jeito mais confortável para ler.</p>
  <section class="panel" style="margin-top:1.2rem"><h2>Tamanho da letra</h2><div class="row"><button class="btn" data-fs="-2" aria-label="Diminuir letra">A−</button><b id="fsv" style="min-width:5rem;text-align:center"></b><button class="btn" data-fs="2" aria-label="Aumentar letra">A+</button></div><p class="preview">Assim fica o texto dos verbetes: o joão-de-barro constrói sua casa de barro em forma de forno.</p></section>
  <section class="panel"><h2>Cores</h2><div class="row"><button class="btn" data-th="light">Fundo claro</button><button class="btn" data-th="dark">Fundo escuro</button></div></section>
  <section class="panel"><h2>Sons dos jogos</h2><div class="row"><button class="btn" data-som="1">Com som</button><button class="btn" data-som="0">Sem som</button></div><p class="muted" style="margin-top:.6rem">Efeitos curtos ao acertar, errar e terminar uma partida.</p></section>
  <section class="panel"><h2>Instalar no celular ou tablet</h2><p><b>Android:</b> no Chrome, toque nos três pontinhos ⋮ e escolha “Instalar app”.</p><p><b>iPhone e iPad:</b> no Safari, toque em Compartilhar e escolha “Adicionar à Tela de Início”.</p></section>
  <section class="panel"><h2>Sobre o Baú</h2><p>${fmt(IDX.length)} verbetes em ${SECS.length} temas. Os textos foram traduzidos automaticamente da Wikipédia em inglês (licença CC BY-SA 4.0); nomes de aves, plantas, bichos, filmes e obras de arte foram revisados à mão. Imagens e sons vêm do Wikimedia Commons e precisam de internet.</p></section></div>`;
  const r=()=>{$('#fsv').textContent=Math.round(prefs.fs/20*100)+'%';$$('[data-th]').forEach(b=>b.classList.toggle('on',b.dataset.th===prefs.theme));$$('[data-r]').forEach(b=>b.classList.toggle('on',+b.dataset.r===prefs.rate));$$('[data-som]').forEach(b=>b.classList.toggle('on',(b.dataset.som==='1')===store.get('sons',true)))};
  $$('[data-som]').forEach(b=>b.onclick=()=>{store.set('sons',b.dataset.som==='1');r();SOM.tocar('certo')});
  $$('[data-fs]').forEach(b=>b.onclick=()=>{prefs.fs=Math.min(34,Math.max(16,prefs.fs+(+b.dataset.fs)));store.set('fs',prefs.fs);applyPrefs();r()});
  $$('[data-th]').forEach(b=>b.onclick=()=>{prefs.theme=b.dataset.th;store.set('theme',prefs.theme);applyPrefs();r()});
  $$('[data-r]').forEach(b=>b.onclick=()=>{prefs.rate=+b.dataset.r;store.set('rate',prefs.rate);r()});
  r();
}

/* ---------- passeios ---------- */
function timeTravel(dec){
  setTitle('Viagem no tempo');dec=+dec||1950;
  const decs=[1900,1910,1920,1930,1940,1950,1960,1970,1980];
  const ev=IDX.filter(m=>m.y>=dec&&m.y<dec+10&&!(m.fl&1)), born=IDX.filter(m=>(m.fl&1)&&m.y>=dec&&m.y<dec+10);
  const order=['cinema','opera','bau','literatura','plasticas','antiguidade','artes','historia','ciencias','economia','minerio','arqueologia','ecologia','paises','cotidiano','ideias','vidas','aves','plantas','animais'];
  const g={};for(const m of ev)(g[m.s]||(g[m.s]=[])).push(m);
  view().innerHTML=`<h1>Viagem no tempo</h1><p class="lede">Escolha uma década e veja os filmes, livros, obras, invenções e acontecimentos daqueles anos.</p>
  <div class="chips">${decs.map(x=>`<a class="chip ${x===dec?'on':''}" href="#/tempo/${x}">Anos ${x}</a>`).join('')}</div>
  ${order.filter(k=>g[k]).map(k=>rail('d'+k,sec(k).name,g[k].sort((a,b)=>a.y-b.y).slice(0,30),null,fmt(g[k].length)+' verbetes')).join('')||'<p class="empty">Nada registrado nesta década.</p>'}
  ${born.length?rail('born','Nasceram nesta década',born.sort((a,b)=>a.y-b.y).slice(0,40),null,fmt(born.length)+' personalidades'):''}`;
  bindRails();
}
function bornToday(){
  setTitle('Nasceram num dia como hoje');const d=new Date();const L=IDX.filter(m=>m.bd===todayKey()).sort((a,b)=>a.y-b.y);
  view().innerHTML=`<h1>Nasceram num dia como hoje</h1><p class="lede">${d.getDate()} de ${MESES[d.getMonth()]}</p><div class="grid" style="margin-top:1.2rem">${L.map(card).join('')||'<p class="empty">Ninguém registrado hoje.</p>'}</div>`;
}
function sounds(params){
  setTitle('Sons e cantos');const all=IDX.filter(m=>m.fl&2),ss=SECS.filter(s=>all.some(m=>m.s===s.id)),f=params.get('s')||'aves';
  view().innerHTML=`<h1>Sons e cantos</h1><p class="lede">${fmt(all.length)} verbetes trazem gravações: cantos de pássaros, vozes de bichos, discos antigos. Abra um e toque no botão redondo.</p>
  <div class="chips">${ss.map(s=>`<a class="chip ${s.id===f?'on':''}" href="#/sons?s=${s.id}"><span class="dot" style="background:${s.c}"></span>${esc(s.name)}</a>`).join('')}</div>
  <div class="grid">${all.filter(m=>m.s===f).map(card).join('')}</div>`;
}
function gallery(){
  setTitle('Galeria');const W=IDX.filter(m=>m.img);
  view().innerHTML=`<h1>Galeria</h1><p class="lede">Imagens tiradas do acervo. Toque numa delas para abrir o verbete.</p><div class="grid" id="gal" style="margin-top:1.2rem"></div><div class="morebtn"><button class="btn" id="gm">${I('dice')} Mais imagens</button></div>`;
  const fill=()=>$('#gal').insertAdjacentHTML('beforeend',pick(W,24).map(card).join(''));fill();$('#gm').onclick=fill;
}
let LL=null;
const loadLeaflet=()=>LL||(LL=new Promise((ok,ko)=>{const l=document.createElement('link');l.rel='stylesheet';l.href='lib/leaflet.css';document.head.appendChild(l);const s=document.createElement('script');s.src='lib/leaflet.js';s.onload=ok;s.onerror=ko;document.head.appendChild(s)}));
async function mapPage(params){
  setTitle('Mapa-múndi');const f=params.get('s')||'';
  view().innerHTML=`<h1>Mapa-múndi</h1><p class="lede">Aproxime com dois dedos ou com os botões + e −. Toque num ponto para abrir o verbete.</p><div class="chips" id="mf"></div><div id="map"></div>`;
  const [geo]=await Promise.all([fetch('data/geo.json?v='+DV).then(r=>r.json()),loadLeaflet()]);
  const ss=SECS.filter(s=>geo.some(g=>BYID.get(g[0])?.s===s.id));
  $('#mf').innerHTML=`<a class="chip ${f?'':'on'}" href="#/mapa">Todos</a>`+ss.map(s=>`<a class="chip ${s.id===f?'on':''}" href="#/mapa?s=${s.id}"><span class="dot" style="background:${s.c}"></span>${esc(s.name)}</a>`).join('');
  const map=L.map('map',{worldCopyJump:true}).setView([0,-30],2);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).addTo(map);
  const ic=c=>L.divIcon({className:'',html:`<span style="display:block;width:20px;height:20px;border-radius:50%;background:${c};border:3px solid #fff;box-shadow:0 1px 5px rgba(0,0,0,.5)"></span>`,iconSize:[20,20],iconAnchor:[10,10]});
  for(const [id,la,lo] of geo){const m=BYID.get(id);if(!m||(f&&m.s!==f))continue;L.marker([la,lo],{icon:ic(sec(m.s).c),title:m.t}).addTo(map).bindPopup(`<a href="#/e/${encodeURIComponent(id)}"><b>${esc(m.t)}</b></a><br>${esc(sec(m.s).name)}`)}
}

/* ---------- almanaque ---------- */
async function almanac(params){
  setTitle('Almanaque'); await Promise.all([loadAlm(),loadGeo()]);
  const v=params.get('v')||'paises';
  const tabs=[['paises','Países'],['moedas','Capitais e moedas'],['rios','Rios'],['montanhas','Montanhas'],['agua','Lagos, ilhas e desertos'],['inventos','Invenções e descobertas'],['distancias','Distâncias'],['comparar','Comparar países'],['comercio','Comércio']];
  let body='';
  if(v==='paises'){
    const k=params.get('k')||'area', P=ALM.paises.filter(p=>p[k]).sort((a,b)=>b[k]-a[k]);
    const lab={area:'Área (km²)',pop:'População',pib:'PIB (US$)',pibpc:'PIB por pessoa (US$)',idh:'IDH'};
    const fmtv=x=>k==='idh'?n1(x,3):k==='pib'?big(x):n0(x);
    body=`<p class="lede">Os países do mundo em ordem, como nos velhos atlas escolares. Escolha o critério:</p>
    <div class="chips">${Object.entries(lab).map(([x,l])=>`<a class="chip ${x===k?'on':''}" href="#/almanaque?v=paises&k=${x}">${l}</a>`).join('')}</div>
    <div class="tablewrap"><table class="alm"><thead><tr><th>#</th><th>País</th><th style="text-align:right">${lab[k]}</th><th>Capital</th></tr></thead><tbody>
    ${P.map((p,i)=>`<tr><td class="rk">${i+1}º</td><td>${lnk(p.id,p.n)}</td><td class="n">${fmtv(p[k])}</td><td>${esc(p.cap)}</td></tr>`).join('')}</tbody></table></div>`;
  } else if(v==='moedas'){
    const P=ALM.paises.slice().sort((a,b)=>a.n.localeCompare(b.n,'pt'));
    body=`<p class="lede">A capital, a moeda e o código de telefone de cada país.</p><div class="tablewrap"><table class="alm"><thead><tr><th>País</th><th>Capital</th><th>Moeda</th><th>DDI</th></tr></thead><tbody>
    ${P.map(p=>`<tr><td>${lnk(p.id,p.n)}</td><td>${esc(p.cap)}</td><td>${esc(p.moe)}</td><td>${esc(p.ddi)}</td></tr>`).join('')}</tbody></table></div>`;
  } else if(v==='rios'){
    body=`<p class="lede">Os rios mais longos do mundo, com a foz, os países que atravessam e os principais afluentes.</p><div class="tablewrap"><table class="alm"><thead><tr><th>#</th><th>Rio</th><th style="text-align:right">Comprimento</th><th style="text-align:right">Bacia (km²)</th><th>Deságua em</th></tr></thead><tbody>
    ${ALM.rios.map((r,i)=>`<tr><td class="rk">${i+1}º</td><td>${lnk(r.id,r.n)}<br><small class="muted">${esc(r.paises)}</small>${r.af&&r.af.length?`<details class="af"><summary>${r.af.length} afluentes</summary>${esc(r.af.join(', '))}</details>`:''}</td><td class="n">${n0(r.km)} km</td><td class="n">${n0(r.bacia)}</td><td>${esc(r.foz)}</td></tr>`).join('')}</tbody></table></div>`;
  } else if(v==='montanhas'){
    body=`<p class="lede">As montanhas mais altas da Terra. Para comparar: o Pão de Açúcar tem 396 metros.</p><div class="tablewrap"><table class="alm"><thead><tr><th>#</th><th>Montanha</th><th style="text-align:right">Altura</th><th style="text-align:right">Pães de Açúcar</th></tr></thead><tbody>
    ${ALM.montanhas.map((m,i)=>`<tr><td class="rk">${i+1}º</td><td>${lnk(m.id,m.n)}</td><td class="n">${n0(m.v)} m</td><td class="n">${n1(m.v/396)}</td></tr>`).join('')}</tbody></table></div>`;
  } else if(v==='agua'){
    const t=(L,ti,u)=>`<h2 style="margin:1.4rem 0 .7rem">${ti}</h2><div class="tablewrap"><table class="alm"><thead><tr><th>#</th><th>Nome</th><th style="text-align:right">Área (km²)</th><th style="text-align:right">Comparado ao Brasil</th></tr></thead><tbody>${L.map((x,i)=>`<tr><td class="rk">${i+1}º</td><td>${lnk(x.id,x.n)}</td><td class="n">${n0(x.v)}</td><td class="n">${x.v>=8510346?n1(x.v/8510346)+' Brasis':n1(x.v/8510346*100)+'% do Brasil'}</td></tr>`).join('')}</tbody></table></div>`;
    body=t(ALM.lagos,'Maiores lagos')+t(ALM.ilhas,'Maiores ilhas')+t(ALM.desertos,'Maiores desertos');
  } else if(v==='inventos'){
    const L=ALM.inventos.slice().sort((a,b)=>a.y-b.y);
    body=`<p class="lede">Quando foi inventado, quando foi descoberto: ${fmt(L.length)} datas, de Gutenberg aos nossos dias.</p><div class="tablewrap"><table class="alm"><tbody>${L.map(x=>`<tr><td class="rk" style="width:4rem">${x.y}</td><td>${esc(x.t)}</td><td><small class="muted">${x.k==='inv'?'invenção':'descoberta'}</small></td></tr>`).join('')}</tbody></table></div>`;
  } else if(v==='distancias'){
    const C=GEO.filter(g=>BYID.get(g[0])?.s==='paises').map(g=>({id:g[0],t:BYID.get(g[0]).t,la:g[1],lo:g[2]})).sort((a,b)=>a.t.localeCompare(b.t,'pt'));
    const opt=C.map(c=>`<option value="${esc(c.id)}">${esc(c.t)}</option>`).join('');
    body=`<p class="lede">Escolha dois lugares e veja a distância em linha reta, como um avião voaria.</p>
    <div class="panel"><div class="calc"><div><label for="da">De</label><select id="da">${opt}</select></div><div><label for="db">Até</label><select id="db">${opt}</select></div></div><div id="dres"></div></div>`;
    view().innerHTML=almShell(tabs,v,body);
    const A=$('#da'),B=$('#db'); const rio=C.find(c=>c.t==='Rio de Janeiro'),par=C.find(c=>c.t==='Paris');if(rio)A.value=rio.id;if(par)B.value=par.id;
    const calc=()=>{const a=C.find(c=>c.id===A.value),b=C.find(c=>c.id===B.value);const d=haversine(a.la,a.lo,b.la,b.lo);
      const sp=C.find(c=>c.t==='São Paulo'),rj=C.find(c=>c.t==='Rio de Janeiro');const rs=sp&&rj?haversine(rj.la,rj.lo,sp.la,sp.lo):null;
      $('#dres').innerHTML=`<div class="big-answer">${n0(d)} km</div><p>De ${esc(a.t)} a ${esc(b.t)}, em linha reta. Num avião a 800 km/h, seriam umas <b>${n1(d/800)} horas</b> de voo.${rs?` É ${n1(d/rs)} vezes a distância entre o Rio e São Paulo.`:''} A volta ao mundo pelo Equador tem 40.075 km: esta distância é ${n1(d/40075*100)}% dela.</p>`};
    A.onchange=B.onchange=calc;calc();return;
  } else if(v==='comparar'){
    const P=ALM.paises.slice().sort((a,b)=>a.n.localeCompare(b.n,'pt'));const opt=P.map(p=>`<option value="${esc(p.id)}">${esc(p.n)}</option>`).join('');
    body=`<p class="lede">Quantas vezes um país cabe no outro? Quem tem mais gente, quem é mais rico?</p><div class="panel"><div class="calc"><div><label for="ca">País</label><select id="ca">${opt}</select></div><div><label for="cb">Comparado com</label><select id="cb">${opt}</select></div></div><div id="cres"></div></div>`;
    view().innerHTML=almShell(tabs,v,body);
    const A=$('#ca'),B=$('#cb');const br=P.find(p=>p.n==='Brasil'),pt=P.find(p=>p.n==='Portugal');if(br)A.value=br.id;if(pt)B.value=pt.id;
    const ln=(l,x,y,f,a,b)=>x&&y?`<tr><td>${l}</td><td class="n">${f(x)}</td><td class="n">${f(y)}</td><td class="n"><b>${x>=y?esc(a.n):esc(b.n)}: ${n1(Math.max(x,y)/Math.min(x,y))}×</b></td></tr>`:'';
    const calc=()=>{const a=P.find(p=>p.id===A.value),b=P.find(p=>p.id===B.value);
      const [G,S]=a.area>=b.area?[a,b]:[b,a];
      $('#cres').innerHTML=`<div class="big-answer">${esc(S.n)} cabe ${n1(G.area/S.area)} vezes em ${esc(G.n)}</div><div class="tablewrap"><table class="alm"><thead><tr><th></th><th style="text-align:right">${esc(a.n)}</th><th style="text-align:right">${esc(b.n)}</th><th style="text-align:right">Quem tem mais</th></tr></thead><tbody>
      ${ln('Área (km²)',a.area,b.area,n0,a,b)}${ln('População',a.pop,b.pop,big,a,b)}${ln('PIB (US$)',a.pib,b.pib,big,a,b)}${ln('PIB por pessoa (US$)',a.pibpc,b.pibpc,n0,a,b)}${ln('Habitantes por km²',a.pop/a.area,b.pop/b.area,x=>n1(x),a,b)}</tbody></table></div>`};
    A.onchange=B.onchange=calc;calc();return;
  } else if(v==='comercio'){
    const t=(L,ti,u)=>L.length?`<h2 style="margin:1.4rem 0 .7rem">${ti}</h2><div class="tablewrap"><table class="alm"><tbody>${L.map((x,i)=>`<tr><td class="rk">${i+1}º</td><td>${esc(x.n)}</td><td class="n">${u(x.v)}</td></tr>`).join('')}</tbody></table></div>`:'';
    body=t(ALM.exportacoes,'Maiores exportadores do mundo',x=>'US$ '+big(x*1e6))+t(ALM.soja,'Maiores produtores de soja',x=>big(x)+' de toneladas');
  }
  view().innerHTML=almShell(tabs,v,body);
}
function almShell(tabs,v,body){return `<h1>Almanaque</h1><div class="chips">${tabs.map(([k,l])=>`<a class="chip ${k===v?'on':''}" href="#/almanaque?v=${k}">${l}</a>`).join('')}</div>${body}<p class="src">Dados das listas e fichas da Wikipédia em inglês, convertidos para o português.</p>`}

/* ---------- jogos ---------- */
function games(){
  setTitle('Jogos');
  view().innerHTML=`<h1>Jogos do Sabichão</h1><p class="lede">Passatempos de conhecimentos gerais — e de conhecimentos inúteis também. Sem pressa e sem relógio.</p>
  <div class="themes" style="margin-top:1.2rem">
  ${[['quiz','Quiz do Sabichão','10 perguntas de tudo um pouco','#1f4fd1','puzzle'],['cultura','Cultura geral','Livros, quadros, óperas, filmes e frases','#7d1f3a','ideias'],['frases','Quem disse?','Frases célebres e quem as disse','#4b2a5c','chat'],['livros','Livros e escritores','Quem escreveu o quê','#5b1a1a','literatura'],['quadros','Quadros e esculturas','De quem é esta obra?','#a33a2b','plasticas'],['operas','Ópera e compositores','Quem compôs esta ópera?','#6a2340','opera'],['filmes','Cinema clássico','Quem dirigiu este filme?','#2a2a48','cinema'],['quem','Quem sou eu?','Adivinhe o verbete pela descrição','#86365c','vidas'],['maior','Qual é maior?','Países, rios e montanhas lado a lado','#1f6f6a','globe'],['ano','Em que ano?','Nascimentos famosos e filmes','#8f5418','clock'],['capitais','Capitais e moedas','A volta ao mundo em perguntas','#2f4b7c','paises'],['caca','Caça-palavras','Ache as palavras escondidas','#5b3a8c','search']]
   .map(([k,t,d,c,ic])=>{const r=store.get('rec:'+k,null);return `<a class="theme" href="#/jogo/${k}" style="--c:${c}"><div class="tx"><span class="ic">${I(ic)}</span><span><b>${t}</b><small>${d}${r!=null?`<br>Recorde: ${esc(nivel(r)[1])} (${r}/10)`:''}</small></span></div></a>`}).join('')}
  </div>`;
}
const shuffle=a=>pick(a,a.length);
let QZ=null;const loadQZ=async()=>QZ||(QZ=await (await fetch('data/quiz.json?v='+DV)).json());
const QKINDS=['frases','livros','quadros','operas','filmes'];
function others(right,pool,n){const seen=new Set([right]);const out=[];for(const x of shuffle(pool)){if(!seen.has(x)){seen.add(x);out.push(x);if(out.length>=n)break}}return out}
async function makeCQ(kind){
  const Z=await loadQZ();
  if(kind==='frases'){
    const IV=R(Z.inv);if(Math.random()<.2&&!(IV[4]&&Math.random()<.5)){const [q,a,g,id,opts]=IV;const pool=[...Z.frases.filter(f=>f[3]===g).map(f=>f[0]),...Z.inv.filter(x=>x[2]===g&&!x[4]).map(x=>x[1]),...(Z.extra[g]||[])];const o=shuffle([a,...others(a,opts||pool,3)]);return {q,o,a:o.indexOf(a),why:opts?`A fala é de ${a}.`:`Foi ${a}.`,id}}
    const [a,txt,ctx,g,id]=R(Z.frases);const pool=[...Z.frases.filter(f=>f[3]===g).map(f=>f[0]),...Z.inv.filter(x=>x[2]===g).map(x=>x[1]),...(Z.extra[g]||[])];const o=shuffle([a,...others(a,pool,3)]);
    return {q:'Quem disse esta frase?',clue:(ctx?ctx+': ':'')+'“'+txt+'”',o,a:o.indexOf(a),why:`A frase é de ${a}.`,id};
  }
  const L=Z[kind];if(!L||!L.length)return null;
  const it=R(L);const [id,t,au,extra]=it;
  const W={livros:['Quem escreveu','o livro','Qual destes livros é de','livro'],quadros:['Quem é o autor de','','Qual destas obras é de','obra'],operas:['Quem compôs','a ópera','Qual destas óperas é de','ópera'],filmes:['Quem dirigiu','o filme','Qual destes filmes foi dirigido por','filme']}[kind];
  const authors=[...new Set(L.map(x=>x[2]))];
  if(Math.random()<.3&&kind!=='filmes'){
    const ts=[];for(const x of shuffle(L)){if(x[2]!==au&&!ts.some(y=>y[1]===x[1])&&x[1]!==t)ts.push(x);if(ts.length>=3)break}
    const o=shuffle([it,...ts]);return {q:`${W[2]} ${au}?`,o:o.map(x=>x[1]),a:o.indexOf(it),why:`${t} é de ${au}.`,id};
  }
  let pool=authors;if(kind==='filmes'){const near=[...new Set(L.filter(x=>Math.abs(x[3]-extra)<=15).map(x=>x[2]))];if(near.length>=6)pool=near}
  const o=shuffle([au,...others(au,pool,3)]);
  const label=t;
  const img=kind==='quadros'&&extra?imgURL(extra,600):'';
  return {q:`${W[0]} ${W[1]?W[1]+' ':''}“${label}”${kind==='filmes'?`, de ${extra}`:''}?`,img,o,a:o.indexOf(au),why:kind==='filmes'?`${t} foi dirigido por ${au}.`:kind==='operas'?`${t} é uma ópera de ${au}.`:`${t} é de ${au}.`,id};
}
async function makeQ(kind){
  if(QKINDS.includes(kind))return makeCQ(kind);
  if(kind==='cultura')return makeCQ(R(QKINDS));
  await loadAlm(); const P=ALM.paises.filter(p=>p.cap&&p.moe&&p.pop);
  const four=(right,pool,key)=>{const seen=new Set([right[key]]),d=[];for(const x of shuffle(pool)){if(!seen.has(x[key])){seen.add(x[key]);d.push(x);if(d.length===3)break}}return shuffle([right,...d])};
  if(kind==='capitais'){
    const Z=await loadQZ();const PZ=Z.paises;const DE=new Set(['Angola','Moçambique','Cabo Verde','Malta','Cuba','Portugal','Honduras','Madagascar','Barbados','Trinidad e Tobago','Fiji','Samoa','Tonga','Vanuatu','Omã','Burkina Faso','Gana','Uganda','Camarões','Belarus','Israel','Ruanda']),DAS=new Set(['Filipinas','Bahamas']),DOS=new Set(['Emirados Árabes Unidos','Países Baixos','Estados Unidos']);
    const de=n=>DE.has(n)?'de '+n:DAS.has(n)?'das '+n:DOS.has(n)?'dos '+n:/a$/.test(n)&&!/^(Botsuana|Guatemala|Quênia|Camboja)$/.test(n)||/^(República|Costa|Serra|Nova|Coreia|Arábia|Bósnia|África|Papua|Guiné|Croácia|Suíça|Turquia)/.test(n)?'da '+n:n==='Guatemala'?'da '+n:'do '+n;
    if(Math.random()<.55){const L=PZ.filter(x=>x[1]);const p=R(L);const same=L.filter(x=>x[3]===p[3]&&x[1]!==p[1]).map(x=>x[1]);
      const o=shuffle([p[1],...others(p[1],same.length>=3?same:L.map(x=>x[1]),3)]);return {q:`Qual é a capital ${de(p[0])}?`,o,a:o.indexOf(p[1]),why:`A capital ${de(p[0])} é ${p[1]}.`}}
    const L=PZ.filter(x=>x[2]);const p=R(L);const near=[...new Set(L.filter(x=>x[3]===p[3]).map(x=>x[2]))].filter(x=>x!==p[2]);const all=[...new Set(L.map(x=>x[2]))];
    const d=others(p[2],near,2);for(const x of others(p[2],all,6)){if(d.length>=3)break;if(!d.includes(x))d.push(x)}
    const o=shuffle([p[2],...d]);const art=/^(Libra|Rupia|Coroa|Lira|Dobra|Kina|Grívnia)$/.test(p[2])?'a':'o';return {q:`Qual é a moeda ${de(p[0])}?`,o,a:o.indexOf(p[2]),why:`A moeda ${de(p[0])} é ${art} ${p[2]==='Renminbi'?p[2]:p[2].toLowerCase()}.`};
  }
  if(kind==='maior'){
    const t=R(['area','pop','rio','monte']);
    if(t==='rio'){let a,b;do{[a,b]=pick(ALM.rios.slice(0,60),2)}while(a.n===b.n||a.km===b.km);return {vs:1,q:'Qual destes rios é mais comprido?',o:[a.n,b.n],sub:[esc(a.paises),esc(b.paises)],a:a.km>b.km?0:1,why:`${a.n}: ${n0(a.km)} km · ${b.n}: ${n0(b.km)} km.`}}
    if(t==='monte'){let a,b;do{[a,b]=pick(ALM.montanhas,2)}while(a.n===b.n||a.v===b.v);return {vs:1,q:'Qual destas montanhas é mais alta?',o:[a.n,b.n],a:a.v>b.v?0:1,why:`${a.n}: ${n0(a.v)} m · ${b.n}: ${n0(b.v)} m.`}}
    const [a,b]=pick(P,2);const k=t;const lab=k==='area'?'maior território':'mais habitantes';
    return {vs:1,q:`Qual destes países tem ${lab}?`,o:[a.n,b.n],a:a[k]>b[k]?0:1,why:k==='area'?`${a.n}: ${n0(a.area)} km² · ${b.n}: ${n0(b.area)} km².`:`${a.n}: ${big(a.pop)} · ${b.n}: ${big(b.pop)} de habitantes.`};
  }
  if(kind==='ano'){
    const Z=await loadQZ();const lim=new Date().getFullYear()-1;
    const opts=(y,offs)=>{const ys=new Set([y]);for(const d of shuffle(offs)){const v=y+d;if(v>0&&v<=lim)ys.add(v);if(ys.size>=4)break}return shuffle([...ys])};
    if(Math.random()<.5){const [id,t,y]=R(Z.nasc);const o=opts(y,[-30,-20,-12,-7,7,12,20,30]);return {q:`Em que ano nasceu ${t}?`,o:o.map(String),a:o.indexOf(y),why:`${t} nasceu em ${y}.`,id}}
    const [id,t,dir,y]=R(Z.filmes);const o=opts(y,[-15,-10,-6,6,10,15]);
    return {q:`Em que ano foi lançado o filme “${t}”, de ${dir}?`,o:o.map(String),a:o.indexOf(y),why:`${t} é de ${y}.`,id};
  }
  if(kind==='quem'){
    const pool=IDX.filter(m=>(m.fl&16)&&[...OPENING,'vidas','paises','historia'].includes(m.s)&&!/\(/.test(m.t)&&m.t.length>3);const m=R(pool);const e=await entry(m.id);
    let clue=(e.l&&e.l[0]||'').split(/(?<=[.!?])\s+/).slice(0,2).join(' ');
    const words=[...new Set((m.t+' '+(m.o||'')).split(/[\s'’,.-]+/).filter(w=>w.length>2&&!/^(the|and|dos|das|del|von|van|der|les|los|las)$/i.test(w)))];
    for(const w of words)clue=clue.replace(new RegExp('(^|[^\\p{L}])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}])','giu'),'$1_____');
    if(clue.length<40)return null;
    const same=IDX.filter(x=>x.s===m.s&&x.id!==m.id&&(x.fl&16)&&!/\(/.test(x.t)&&((x.fl&1)===(m.fl&1)));const o=shuffle([m,...pick(same,3)]);
    return {q:'Quem ou o que é?',clue,o:o.map(x=>x.t),a:o.indexOf(m),why:`É ${m.t}.`,id:m.id};
  }
  return makeQ(R(['capitais','maior','ano','quem','cultura','cultura']));
}
const SOM={u:{},
  /* cada evento: [frequência, início (s), volume, decaimento (s), parciais [razão, peso]...] — sinos suaves com decaimento exponencial */
  wav(ev,len){const sr=44100,n=Math.round(len*sr),buf=new Float32Array(n);
    for(const [f,t0,v,tau,parts] of ev){const s0=Math.round(t0*sr);for(let i=0;s0+i<n;i++){const t=i/sr,env=Math.min(1,i/(sr*.004))*Math.exp(-t/tau);if(i>sr*.01&&env<.0005)break;let x=0;for(const [r,w,dr=1] of parts)x+=w*Math.sin(2*Math.PI*f*r*t)*Math.exp(-t/(tau*dr));buf[s0+i]+=x*v*Math.min(1,i/(sr*.004))}}
    const fo=Math.round(sr*.2);for(let k=0;k<fo&&k<n;k++)buf[n-1-k]*=k/fo;
    let pk=0;for(const x of buf)pk=Math.max(pk,Math.abs(x));const g=pk>.9?.9/pk:1;
    const b=new ArrayBuffer(44+n*2),dv=new DataView(b);const W=(o,t)=>[...t].forEach((c,k)=>dv.setUint8(o+k,c.charCodeAt(0)));
    W(0,'RIFF');dv.setUint32(4,36+n*2,true);W(8,'WAVEfmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);dv.setUint32(24,sr,true);dv.setUint32(28,sr*2,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);W(36,'data');dv.setUint32(40,n*2,true);
    for(let k=0;k<n;k++)dv.setInt16(44+k*2,Math.max(-1,Math.min(1,buf[k]*g))*32767,true);
    return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))},
  sino:[[1,1],[2.01,.28,.5],[3.0,.07,.3]],
  defs(){const S=this.sino,G=[[1,1],[2.76,.18,.35],[5.4,.05,.2]],T=[[1,1],[2,.15,.5]];return {
    clique:[[[1400,0,.06,.025,T]],.12],
    certo:[[[784,0,.32,.45,S],[1175,.11,.3,.6,S]],1.4],
    errado:[[[233,0,.38,.16,T],[220,.15,.38,.22,T]],.75],
    fimAlto:[[[523,0,.26,.5,S],[659,.13,.26,.5,S],[784,.26,.26,.6,S],[1047,.42,.3,.9,S],[262,.42,.2,1.1,G]],2.4],
    fimMeio:[[[523,0,.28,.5,S],[659,.15,.28,.55,S],[784,.3,.3,.8,S]],1.8],
    fimBaixo:[[[392,0,.3,.5,G],[330,.22,.3,.8,G]],1.6]}},
  tocar(k){if(!store.get('sons',true))return;try{const d=this.defs()[k];if(!d)return;const url=this.u[k]||(this.u[k]=this.wav(d[0],d[1]));const a=new Audio(url);a.volume=.7;a.play().catch(()=>{})}catch(e){}}};
let PEND=null;
async function desafio(){let q=null;for(let t=0;t<6&&!q;t++){try{const x=await makeQ('mix');if(x&&!x.vs&&x.o.length===4&&(!x.clue||x.clue.length<260))q=x}catch(e){}}return q}
function desafioCard(q){if(!q)return '';return `<div class="desafio" id="desafio"><span class="q">${I('puzzle')}</span><div><span class="lbl">SEU DESAFIO DE HOJE</span><p class="dq">${esc(q.q)}</p>${q.clue?`<p class="dc">${esc(q.clue)}</p>`:''}<div class="dopts">${q.o.map((o,k)=>`<button class="opt" data-dk="${k}">${esc(o)}</button>`).join('')}</div><small>Responda e continue no Quiz do Sabichão.</small></div></div>`}
const NIVEIS=[[0,'Sabe-Nada','Todo mundo começa de algum lugar. A boa notícia: daqui, só dá para subir.',0],[1,'Palpiteiro','Uns chutes certeiros. Já é um começo.',2],[3,'Curioso','A curiosidade é o primeiro degrau de todo sábio.',4],[5,'Bem-Informado','Metade ou mais: assunto para muita conversa.',6],[7,'Sabido','Conhece bem o assunto. Pouca coisa escapa.',8],[9,'Sabichão','Quase tudo certo. Fez jus ao nome da casa.',9],[10,'Doutor Sabe-Tudo','Dez em dez. O título máximo é seu!',10]];
const nivel=n=>NIVEIS.filter(x=>n>=x[0]).pop();
async function quiz(kind){
  setTitle('Jogos');const N=10;let i=0,pts=0;
  const titles={quiz:'Quiz do Sabichão',quem:'Quem sou eu?',maior:'Qual é maior?',ano:'Em que ano?',capitais:'Capitais e moedas',cultura:'Cultura geral',frases:'Quem disse?',livros:'Livros e escritores',quadros:'Quadros e esculturas',operas:'Ópera e compositores',filmes:'Cinema clássico'};
  const next=async()=>{
    if(i>=N){SOM.tocar(pts>=9?'fimAlto':pts>=5?'fimMeio':'fimBaixo');const lv=nivel(pts),rec=store.get('rec:'+kind,null),novo=rec==null||pts>rec;if(novo)store.set('rec:'+kind,pts);
      view().innerHTML=`<div class="game"><div class="qcard res"><p class="num">${esc(titles[kind])}</p><p class="acertos"><b>${pts}</b> ${pts===1?'acerto':'acertos'} em ${N}</p><p class="nvl">Você é <b>${esc(lv[1])}</b></p><p class="lede">${esc(lv[2])}</p>
      <p class="rec">${novo&&rec!=null?'Novo recorde neste jogo!':rec==null?'Primeira partida neste jogo.':`Seu recorde neste jogo: ${rec} de ${N} — ${esc(nivel(rec)[1])}.`}</p>
      <ol class="escada" aria-label="Os níveis do Sabichão">${NIVEIS.slice().reverse().map(x=>`<li class="${x===lv?'on':''}"><span>${esc(x[1])}</span><small>${x[0]===x[3]?x[0]:x[0]+' a '+x[3]} ${x[3]===1?'acerto':'acertos'}</small></li>`).join('')}</ol>
      <div class="row" style="justify-content:center;margin-top:1.2rem"><a class="btn pri" href="#/jogo/${kind}?r=${Date.now()}">Jogar de novo</a><a class="btn" href="#/jogos">Outros jogos</a></div></div></div>`;return}
    view().innerHTML='<p class="loading">Preparando a pergunta…</p>';
    let q=null,pre=null;if(i===0&&PEND&&kind==='quiz'){q=PEND.q;pre=PEND.k;PEND=null}
    for(let t=0;t<5&&!q;t++){try{q=await makeQ(kind==='quiz'?'mix':kind)}catch(e){}}
    if(!q){view().innerHTML='<p class="empty">Não consegui montar a pergunta.</p>';return}
    view().innerHTML=`<div class="game"><div class="score"><span>${esc(titles[kind])}</span><span>Pergunta ${i+1} de ${N} · ${pts} ${pts===1?'acerto':'acertos'}</span></div><div class="qcard"><h2>${esc(q.q)}</h2>${q.img?`<img class="qimg" src="${q.img}" alt="" onerror="this.remove()">`:''}${q.clue?`<p class="clue">${esc(q.clue)}</p>`:''}
      ${q.vs?`<div class="vs">${q.o.map((o,k)=>`<button data-k="${k}">${esc(o)}${q.sub?`<small>${q.sub[k]}</small>`:''}</button>`).join('')}</div>`:`<div class="opts">${q.o.map((o,k)=>`<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>`}
      <div class="feedback" id="fb"></div></div></div>`;
    const bs=$$('[data-k]');bs.forEach(b=>b.onclick=()=>{
      if(bs[0].disabled)return;bs.forEach(x=>x.disabled=true);const k=+b.dataset.k;const ok=k===q.a;if(ok)pts++;SOM.tocar(ok?'certo':'errado');
      b.classList.add(ok?'ok':'no');bs[q.a].classList.add('ok');
      $('#fb').innerHTML=`<p><b>${ok?'Acertou!':'Não foi dessa vez.'}</b> ${esc(q.why)} ${q.id?`<a href="#/e/${encodeURIComponent(q.id)}" target="_self">Ler o verbete</a>`:''}</p><button class="btn pri" id="nx">${i+1<N?'Próxima pergunta':'Ver resultado'} ${I('next')}</button>`;
      $('#nx').onclick=()=>{SOM.tocar('clique');i++;next()};$('#nx').focus();
    });
    if(pre!=null&&bs[pre])bs[pre].click();
  };
  next();
}
async function wordsearch(){
  setTitle('Caça-palavras');await loadAlm();
  const themesWS={
    'Capitais do mundo':()=>ALM.paises.map(p=>p.cap),
    'Aves':()=>IDX.filter(m=>m.s==='aves').map(m=>m.t),
    'Rios':()=>ALM.rios.map(r=>r.n.replace(/^(Rio|rio)\s+/,'')),
    'Grécia e Roma':()=>IDX.filter(m=>m.s==='antiguidade'&&(m.fl&1)).map(m=>m.t),
    'Estrelas de Hollywood':()=>IDX.filter(m=>has(m,'estrela')).map(m=>m.t.split(' ').slice(-1)[0]),
    'Países':()=>ALM.paises.map(p=>p.n),
    'Ópera':()=>IDX.filter(m=>m.s==='opera'&&(m.fl&1)).map(m=>m.t.split(' ').slice(-1)[0])};
  const tn=R(Object.keys(themesWS));
  const clean=w=>w.normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase().replace(/[^A-Z]/g,'');
  const cand=[...new Set(themesWS[tn]().filter(w=>w&&!/\s/.test(w.trim())).map(clean).filter(w=>w.length>=4&&w.length<=10))];
  const N=11,G=Array.from({length:N},()=>Array(N).fill('')),words=[];
  const dirs=[[0,1],[1,0],[1,1],[-1,1]];
  for(const w of shuffle(cand)){
    if(words.length>=8)break;
    for(let t=0;t<60;t++){const [dr,dc]=R(dirs);const r0=Math.random()*N|0,c0=Math.random()*N|0;const r1=r0+dr*(w.length-1),c1=c0+dc*(w.length-1);
      if(r1<0||r1>=N||c1>=N)continue;let ok=true;for(let k=0;k<w.length;k++){const x=G[r0+dr*k][c0+dc*k];if(x&&x!==w[k]){ok=false;break}}
      if(!ok)continue;for(let k=0;k<w.length;k++)G[r0+dr*k][c0+dc*k]=w[k];words.push({w,cells:[...Array(w.length)].map((_,k)=>(r0+dr*k)*N+c0+dc*k)});break}
  }
  const AZ='ABCDEFGHIJLMNOPRSTUV';for(const row of G)for(let c=0;c<N;c++)if(!row[c])row[c]=AZ[Math.random()*AZ.length|0];
  view().innerHTML=`<div class="game"><h1>Caça-palavras</h1><p class="lede">Tema: <b>${tn}</b>. Toque na primeira letra e depois na última letra de cada palavra.</p>
   <div class="wswords" id="ww">${words.map(x=>`<span data-w="${x.w}">${x.w}</span>`).join('')}</div>
   <div class="wsgrid" style="grid-template-columns:repeat(${N},1fr)">${G.flat().map((ch,k)=>`<button data-c="${k}" aria-label="${ch}">${ch}</button>`).join('')}</div>
   <div class="row" style="justify-content:center"><a class="btn" href="#/jogo/caca?r=${Date.now()}">${I('dice')} Outro caça-palavras</a></div></div>`;
  let a=null;const cells=$$('.wsgrid button');let found=0;
  cells.forEach(b=>b.onclick=()=>{const k=+b.dataset.c;
    if(a===null){a=k;b.classList.add('sel');return}
    const r0=a/N|0,c0=a%N,r1=k/N|0,c1=k%N;cells[a].classList.remove('sel');
    const dr=Math.sign(r1-r0),dc=Math.sign(c1-c0),len=Math.max(Math.abs(r1-r0),Math.abs(c1-c0))+1;
    const path=[...Array(len)].map((_,i)=>(r0+dr*i)*N+c0+dc*i);a=null;
    const hit=words.find(x=>!x.done&&(x.cells.join()===path.join()||x.cells.join()===[...path].reverse().join()));
    if(hit){hit.done=1;found++;hit.cells.forEach(c=>cells[c].classList.add('found'));$(`[data-w="${hit.w}"]`).classList.add('done');toast(found===words.length?'Parabéns! Achou todas!':'Achou: '+hit.w)}
  });
}

/* ---------- roteador ---------- */
async function route(){
  stopReading();
  const h=location.hash.slice(1)||'/',[path,qs]=h.split('?'),params=new URLSearchParams(qs||''),p=path.split('/').filter(Boolean).map(decodeURIComponent);
  const top=p[0]||'';
  document.body.classList.toggle('sub',!!top&&!['temas','busca','guardados','ajustes','almanaque','jogos'].includes(top));
  const tt=['temas','t','colecao'].includes(top)?'temas':['jogos','jogo'].includes(top)?'jogos':top===''?'inicio':top;$$('.tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t===tt));$$('.appbar .tb').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#/'+top));
  try{
    if(!top) await home();
    else if(top==='temas') themes();
    else if(top==='t') theme(p[1],params);
    else if(top==='e') await article(p[1]);
    else if(top==='acaso'){const pool=IDX.filter(m=>m.img||(m.fl&8));location.replace('#/e/'+encodeURIComponent(pool[Math.random()*pool.length|0].id));return}
    else if(top==='busca') search(params);
    else if(top==='guardados') saved(params);
    else if(top==='ajustes') settings();
    else if(top==='colecao') collection(p[1]);
    else if(top==='almanaque') await almanac(params);
    else if(top==='jogos') games();
    else if(top==='jogo'){ if(p[1]==='caca') await wordsearch(); else await quiz(p[1]||'quiz'); }
    else if(top==='tempo') timeTravel(p[1]);
    else if(top==='hoje') bornToday();
    else if(top==='sons') sounds(params);
    else if(top==='galeria') gallery();
    else if(top==='mapa') await mapPage(params);
    else home();
  }catch(err){console.error(err);view().innerHTML='<p class="empty">Não foi possível abrir esta página. Verifique a internet e tente de novo.</p>'}
  if(top!=='e') window.scrollTo(0,0);
}
async function start(){
  applyPrefs();
  $('#bk').onclick=()=>history.length>1?history.back():(location.hash='#/');
  $$('.tabs a,.appbar .tb').forEach(a=>a.innerHTML=I(a.dataset.i)+a.innerHTML);
  try{await loadIndex()}catch(e){view().innerHTML='<p class="empty">Não consegui abrir o acervo. Recarregue a página.</p>';return}
  addEventListener('hashchange',route);route();
  if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')) {navigator.serviceWorker.register('sw.js').then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')r.update().catch(()=>{})})}).catch(()=>{});let rl=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(rl)return;rl=true;location.reload()})}
}
start();
}
