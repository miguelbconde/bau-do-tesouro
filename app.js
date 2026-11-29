/* Baú do Tesouro — enciclopédia ilustrada (PWA) */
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
 cotidiano:'<path d="M4 11h16a8 8 0 01-16 0zM12 3v2M8 4v2M16 4v2"/><path d="M8 21h8"/>'
};
const I=(n,c='i')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n]||P.grid}</svg>`;

/* ---------- dados ---------- */
let IDX=[], SECS=[], BYID=new Map(), BYSEC={}, NORM=[];
const CH=new Map();
async function loadIndex(){
  const j=await (await fetch('data/index.json')).json();
  SECS=j.secs;
  for(const s of SECS) BYSEC[s.id]=[];
  IDX=j.e.map((e,i)=>{const o={id:e[0],t:e[1],o:e[2],s:e[3],img:e[4],y:e[5],fl:e[6],bd:e[7],sd:e[8],ch:e[9],k:e[10]||''};BYID.set(o.id,o);(BYSEC[o.s]||(BYSEC[o.s]=[])).push(o);NORM[i]=norm(o.t)+' | '+norm(o.o);return o});
  for(const k in BYSEC) BYSEC[k].sort((a,b)=>a.t.localeCompare(b.t,'pt'));
}
const chunk=n=>{if(!CH.has(n))CH.set(n,fetch(`data/c/${n}.json`).then(r=>r.json()));return CH.get(n)};
async function entry(id){const m=BYID.get(id);if(!m)return null;const c=await chunk(m.ch);return c[id]?{...m,...c[id]}:null}
const sec=id=>SECS.find(s=>s.id===id)||{id,name:id,c:'#555'};

/* ---------- imagens e sons (Wikimedia Commons) ---------- */
function imgURL(f,w){
  if(!f) return '';
  const [h,name]=f.split('|'); const n=encodeURIComponent(name).replace(/%2C/g,',').replace(/%28/g,'(').replace(/%29/g,')');
  const b='https://upload.wikimedia.org/wikipedia/commons/';
  if(!w) return b+`${h[0]}/${h}/${n}`;
  const svg=/\.svg$/i.test(name), tif=/\.tiff?$/i.test(name);
  return b+`thumb/${h[0]}/${h}/${n}/${tif?'lossy-page1-':''}${w}px-${n}${svg?'.png':tif?'.jpg':''}`;
}
const audURL=f=>{const [h,name]=f.split('|');const n=encodeURIComponent(name);return{orig:`https://upload.wikimedia.org/wikipedia/commons/${h[0]}/${h}/${n}`,mp3:`https://upload.wikimedia.org/wikipedia/commons/transcoded/${h[0]}/${h}/${n}/${n}.mp3`}};
const bg=(f,w)=>f?`background-image:url('${imgURL(f,w).replace(/'/g,'%27')}');`:'';
function imgFail(el){ if(el.dataset.f&&!el.dataset.tried){el.dataset.tried=1;el.src=imgURL(el.dataset.f,0)} else {const p=el.closest('.cover,.gal button');if(p)p.style.display='none'} }
document.addEventListener('error',ev=>{if(ev.target.tagName==='IMG'&&ev.target.dataset.f!==undefined)imgFail(ev.target)},true);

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
  return `<a class="card" href="#/e/${encodeURIComponent(m.id)}"><div class="ph" style="${bg(m.img,500)}">${m.fl&2?`<span class="badge">${I('note')} som</span>`:''}</div><div class="tx"><b>${esc(m.t)}</b><small>${esc(m.sd||s.name)}</small></div></a>`;
}
function row(m,showSec){
  const s=sec(m.s);
  return `<li><a href="#/e/${encodeURIComponent(m.id)}"><span class="th" style="${m.img?bg(m.img,330):'background:'+hue(m.t)}">${m.img?'':esc(initial(m.t))}</span><span><b>${esc(m.t)}</b><small>${showSec?esc(s.name)+(m.sd?' · ':''):''}${esc(m.sd||'')}</small></span></a></li>`;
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
const setTitle=t=>document.title=t?`${t} · Baú do Tesouro`:'Baú do Tesouro — Enciclopédia ilustrada';
const view=()=>$('#view');
const photo=m=>m.img&&!/\.(svg|png|gif)$|map|mapa|locator|location|flag|diagram|chart|graph|logo|plot|scheme|structure/i.test(m.img);
function themeImage(s){ // imagem representativa de cada tema, estável no dia
  const L=(BYSEC[s.id]||[]).filter(m=>photo(m)&&(m.fl&8)); const L2=L.length?L:(BYSEC[s.id]||[]).filter(photo);
  return L2.length?pick(L2,1,daySeed()+s.id.length*97)[0].img:'';
}

/* ---------- coleções ---------- */
const has=(m,k)=>m.k&&(' '+m.k+' ').includes(' '+k+' ');
const COLS={
  estrelas:{t:'Divas e galãs de Hollywood',sub:'Estrelas da era de ouro — as lembradas e as esquecidas',f:m=>has(m,'estrela')},
  ladob:{t:'Hollywood lado B',sub:'Filmes B, seriados, faroestes de matinê e diretores de segunda linha que viraram cult',f:m=>has(m,'ladob')},
  diretores:{t:'Diretores da velha Hollywood',sub:'Dos mestres aos artesãos de estúdio',f:m=>has(m,'diretor')},
  filmes:{t:'Filmes de outros tempos',sub:'Do cinema mudo aos anos 60',f:m=>has(m,'filme')&&m.y&&m.y<1966},
  obras:{t:'Obras-primas da arte',sub:'Pinturas, esculturas e gravuras, dos clássicos aos modernos',f:m=>has(m,'obra')&&m.img},
  artistas:{t:'Artistas plásticos',sub:'Pintores, escultores e fotógrafos',f:m=>m.s==='plasticas'&&(m.fl&1)},
  cantos:{t:'Para ouvir: cantos de aves',sub:'Toque no botão redondo dentro de cada verbete',f:m=>m.s==='aves'&&(m.fl&2)&&m.img},
  memoria:{t:'Baú da memória',sub:'Rádio, TV, quadrinhos, marcas e música de antigamente',f:m=>m.s==='bau'&&m.img}
};

/* ---------- páginas ---------- */
function home(){
  setTitle('');
  const d=new Date(),h=d.getHours(), saud=h<5?'Boa noite':h<12?'Bom dia':h<18?'Boa tarde':'Boa noite';
  const pool=IDX.filter(m=>photo(m)&&(m.fl&8));
  const day=pick(pool,1,daySeed())[0]||IDX[0];
  const born=IDX.filter(m=>m.bd===todayKey());
  const S=k=>{const c=COLS[k];const L=IDX.filter(c.f);const P=L.filter(photo);return pick(P.length>=8?P:L,14)};
  view().innerHTML=`
  <section class="hi">
    <div><div class="date">${DIAS[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]}</div><h1>${saud}! O que vamos descobrir hoje?</h1></div>
    <a class="searchbig" href="#/busca">${I('search')} Procure um nome, um bicho, um filme…</a>
  </section>
  <a class="hero" href="#/e/${encodeURIComponent(day.id)}" style="${bg(day.img,1280)}"><div class="tx"><span class="tag">Destaque do dia</span><b>${esc(day.t)}</b><span class="sub">${esc(sec(day.s).name)}${day.sd?' · '+esc(day.sd):''}</span></div></a>
  <div class="row" style="margin-top:1rem"><a class="btn pri" href="#/acaso">${I('dice')} Me surpreenda</a><a class="btn" href="#/tempo">${I('clock')} Viagem no tempo</a></div>
  <div class="sechead"><h2>Temas</h2><a class="more" href="#/temas">Todos ${I('next')}</a></div>
  <div class="themes">${SECS.map(themeTile).join('')}</div>
  ${rail('estrelas',COLS.estrelas.t,S('estrelas'),'#/colecao/estrelas',COLS.estrelas.sub)}
  ${rail('obras',COLS.obras.t,S('obras'),'#/colecao/obras',COLS.obras.sub)}
  ${rail('ladob',COLS.ladob.t,S('ladob'),'#/colecao/ladob',COLS.ladob.sub)}
  ${rail('cantos',COLS.cantos.t,S('cantos'),'#/colecao/cantos',COLS.cantos.sub)}
  ${born.length?rail('hoje','Nasceram num dia como hoje',born.sort((a,b)=>a.y-b.y).slice(0,20),'#/hoje',`${d.getDate()} de ${MESES[d.getMonth()]}`):''}
  ${rail('memoria',COLS.memoria.t,S('memoria'),'#/colecao/memoria',COLS.memoria.sub)}
  ${rail('acaso','Ao acaso',pick(IDX.filter(m=>m.img),14),'#/galeria','Uma gaveta aberta de surpresa')}
  <p class="foot">${fmt(IDX.length)} verbetes · textos traduzidos da Wikipédia (CC BY-SA 4.0) · imagens e sons do Wikimedia Commons</p>`;
  bindRails();
}
function themeTile(s){
  const im=themeImage(s);
  return `<a class="theme" href="#/t/${s.id}" style="--c:${s.c};${bg(im,500)}"><div class="tx"><span class="ic">${I(s.id)}</span><span><b>${esc(s.name)}</b><small>${fmt((BYSEC[s.id]||[]).length)} verbetes</small></span></div></a>`;
}
function themes(){
  setTitle('Temas');
  view().innerHTML=`<h1>Temas</h1><p class="lede">Escolha um assunto para passear.</p><div class="themes" style="margin-top:1.2rem">${SECS.map(themeTile).join('')}</div>
  <div class="sechead"><h2>Passeios</h2></div>
  <ul class="list">
   ${[['#/tempo','clock','Viagem no tempo','Filmes, livros e acontecimentos de cada década'],['#/hoje','cake','Nasceram num dia como hoje','Aniversariantes famosos do dia'],['#/sons','note','Sons e cantos','Verbetes com gravações para ouvir'],['#/galeria','image','Galeria','Folheie o acervo pelas imagens'],['#/mapa','pin','Mapa-múndi','Cidades, sítios e paisagens no mapa']]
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
  <header class="banner" style="--c:${s.c};${bg(themeImage(s),1280)}"><div class="tx"><small>${fmt(all.length)} verbetes</small><h1>${esc(s.name)}</h1><p>${esc(s.desc)}</p></div></header>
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
  setTitle(c.t); const L=IDX.filter(c.f).sort((a,b)=>a.t.localeCompare(b.t,'pt'));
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
  if(!e){view().innerHTML='<p class="empty">Verbete não encontrado.</p>';return}
  setTitle(e.t); pushHist(id);
  const s=sec(e.s), list=BYSEC[e.s], pos=list.findIndex(x=>x.id===id);
  const prev=list[(pos-1+list.length)%list.length], next=list[(pos+1)%list.length];
  const imgs=e.im||[], au=e.au||[], hero=imgs[0];
  const fields=Object.entries(e.f||{}).filter(([k])=>k!=='Nome científico');
  const paras=[...(e.l||[]).map(p=>({p})),...(e.x||[]).flatMap(x=>[{h:x.h,lvl:x.lvl},...x.p.map(p=>({p}))])];
  const body=paras.map(o=>o.h?`<h${o.lvl>2?3:2}>${esc(o.h)}</h${o.lvl>2?3:2}>`:`<p>${linkify(esc(o.p),e.see,id)}</p>`).join('');
  const seeL=(e.see||[]).map(x=>BYID.get(x)).filter(Boolean).slice(0,16);
  const sci=e.f&&e.f['Nome científico'];
  const en='https://en.wikipedia.org/wiki/'+encodeURIComponent(e.en.replace(/ /g,'_'));
  view().innerHTML=`
  <article class="art">
    <a class="kick" href="#/t/${e.s}"><span class="dot" style="background:${s.c}"></span>${esc(s.name)}</a>
    ${hero?`<figure class="cover"><button data-g="0" aria-label="Ampliar a imagem"><img src="${imgURL(hero[0],960)}" data-f="${esc(hero[0])}" alt="${esc(hero[1]||e.t)}"></button>${hero[1]?`<figcaption>${esc(hero[1])}</figcaption>`:''}</figure>`
      :`<div class="cover name" style="--c:${hue(e.t)}"><span class="ini">${esc(initial(e.t))}</span><span>${esc(e.sd||s.name)}</span></div>`}
    <h1>${esc(e.t)}</h1>
    <div class="orig">${e.o?`Em inglês: <i>${esc(e.o)}</i>`:''}${sci?`${e.o?' · ':''}<i>${esc(sci)}</i>`:''}</div>
    <div class="actions">
      <button class="btn pri" id="ler">${I('speak')} Ouvir</button>
      <button class="btn" id="fav">${favs.has(id)?I('heartf')+' Guardado':I('heart')+' Guardar'}</button>
      <a class="btn" href="#/acaso">${I('dice')} Outro</a>
    </div>
    ${au.slice(0,3).map((a,k)=>`<div class="sound"><button class="play" data-a="${k}" aria-label="Tocar">${I('play')}</button><span><b>${esc(a[1]||(e.s==='aves'?'Canto e chamados':'Ouça uma gravação'))}</b><small>Toque para ouvir · Wikimedia Commons</small></span></div>`).join('')}
    ${!au.length&&e.sci?`<div class="sound" id="findsong"><button class="play" aria-label="Procurar e tocar o canto">${I('search')}</button><span><b>Procurar o canto desta ave</b><small>Busca uma gravação no acervo livre do Wikimedia Commons</small></span></div>`:''}
    ${fields.length?`<dl class="facts">${fields.map(([k,v])=>`<div class="fact"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`:''}
    <div class="body" id="body">${body}</div>
    ${imgs.length>1?`<div class="sechead"><h2>Imagens</h2></div><div class="gal">${imgs.slice(1).map((g,k)=>`<button data-g="${k+1}"><img loading="lazy" src="${imgURL(g[0],500)}" data-f="${esc(g[0])}" alt="${esc(g[1]||'')}">${g[1]?`<span>${esc(g[1])}</span>`:''}</button>`).join('')}</div>`:''}
    ${seeL.length?rail('see','Leia também',seeL,null,''):''}
    <nav class="pager"><a href="#/e/${encodeURIComponent(prev.id)}"><small>‹ Anterior</small><b>${esc(prev.t)}</b></a><a class="nx" href="#/e/${encodeURIComponent(next.id)}"><small>Próximo ›</small><b>${esc(next.t)}</b></a></nav>
    <p class="src">Texto traduzido automaticamente do verbete <a href="${en}" target="_blank" rel="noopener">“${esc(e.en)}”</a> da Wikipédia em inglês (licença CC BY-SA 4.0). Imagens e sons: Wikimedia Commons; amplie uma imagem para ver os créditos. · <a href="https://pt.wikipedia.org/w/index.php?search=${encodeURIComponent(e.t)}" target="_blank" rel="noopener">Procurar na Wikipédia em português</a></p>
  </article>`;
  bindRails();
  $('#fav').onclick=()=>{toggleFav(id);$('#fav').innerHTML=favs.has(id)?I('heartf')+' Guardado':I('heart')+' Guardar';toast(favs.has(id)?'Guardado':'Retirado dos guardados')};
  $('#ler').onclick=()=>readAloud(e);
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
      const q=`"${e.sci.replace(/"/g,'')}" filemime:audio`;
      const r=await fetch(`https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch=${encodeURIComponent(q)}&prop=imageinfo&iiprop=url|mime`).then(r=>r.json());
      const pg=Object.values(r.query?.pages||{}).filter(p=>p.imageinfo&&/audio|ogg/.test(p.imageinfo[0].mime)).sort((a,b)=>(a.index||0)-(b.index||0));
      if(!pg.length){lab.textContent='Nenhuma gravação encontrada';sm.textContent='O acervo ainda não tem o canto desta ave.';return}
      const p=pg[0],url=p.imageinfo[0].url,name=url.split('/').pop(),mp3=url.replace('/wikipedia/commons/','/wikipedia/commons/transcoded/')+'/'+name+'.mp3';
      const a=new Audio();a.src=(/\.(ogg|oga|opus)$/i.test(name)&&!a.canPlayType('audio/ogg; codecs="vorbis"'))?mp3:url;a.onerror=()=>{if(a.src!==mp3){a.src=mp3;a.play().catch(()=>{})}};a.onended=()=>b.innerHTML=I('play');
      fs._a=a;await a.play();b.innerHTML=I('pause');lab.textContent='Canto encontrado';
      sm.innerHTML=`${esc(p.title.replace(/^File:/,''))} · <a href="https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title)}" target="_blank" rel="noopener">créditos</a>`;
    }catch(err){lab.textContent='Sem conexão para procurar agora'}
  };
  window.scrollTo(0,0);
}
function lightbox(imgs,k){
  stopReading();
  const box=document.createElement('div');box.className='lb';box.setAttribute('role','dialog');box.setAttribute('aria-label','Imagem ampliada');
  const show=()=>{const g=imgs[k],name=g[0].split('|')[1];
    box.innerHTML=`<img src="${imgURL(g[0],1280)}" data-f="${esc(g[0])}" alt="${esc(g[1]||'')}"><p>${esc(g[1]||'')}</p>
    <div class="row" style="justify-content:center">${imgs.length>1?`<button class="btn" data-m="-1">${I('back')} Anterior</button>`:''}<button class="btn" data-x>Fechar</button>${imgs.length>1?`<button class="btn" data-m="1">Próxima ${I('next')}</button>`:''}<a class="btn" target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(name)}">Créditos</a></div>`;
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
  <section class="panel"><h2>Velocidade da voz</h2><div class="row">${[[0.75,'Bem devagar'],[0.9,'Calma'],[1.05,'Normal']].map(([v,l])=>`<button class="btn" data-r="${v}">${l}</button>`).join('')}</div><div class="row" style="margin-top:.7rem"><button class="btn pri" id="testv">${I('speak')} Ouvir um teste</button></div></section>
  <section class="panel"><h2>Instalar no celular ou tablet</h2><p><b>Android:</b> no Chrome, toque nos três pontinhos ⋮ e escolha “Instalar app”.</p><p><b>iPhone e iPad:</b> no Safari, toque em Compartilhar e escolha “Adicionar à Tela de Início”.</p></section>
  <section class="panel"><h2>Sobre o Baú</h2><p>${fmt(IDX.length)} verbetes em ${SECS.length} temas. Os textos foram traduzidos automaticamente da Wikipédia em inglês (licença CC BY-SA 4.0); nomes de aves, plantas, bichos, filmes e obras de arte foram revisados à mão. Imagens e sons vêm do Wikimedia Commons e precisam de internet.</p></section></div>`;
  const r=()=>{$('#fsv').textContent=Math.round(prefs.fs/20*100)+'%';$$('[data-th]').forEach(b=>b.classList.toggle('on',b.dataset.th===prefs.theme));$$('[data-r]').forEach(b=>b.classList.toggle('on',+b.dataset.r===prefs.rate))};
  $$('[data-fs]').forEach(b=>b.onclick=()=>{prefs.fs=Math.min(34,Math.max(16,prefs.fs+(+b.dataset.fs)));store.set('fs',prefs.fs);applyPrefs();r()});
  $$('[data-th]').forEach(b=>b.onclick=()=>{prefs.theme=b.dataset.th;store.set('theme',prefs.theme);applyPrefs();r()});
  $$('[data-r]').forEach(b=>b.onclick=()=>{prefs.rate=+b.dataset.r;store.set('rate',prefs.rate);r()});
  $('#testv').onclick=()=>{if(!('speechSynthesis' in window))return toast('Este aparelho não lê em voz alta');speechSynthesis.cancel();const u=new SpeechSynthesisUtterance('Bom dia! Esta é a voz que vai ler os verbetes para você.');u.lang='pt-BR';const v=ptVoice();if(v)u.voice=v;u.rate=prefs.rate;speechSynthesis.speak(u)};
  r();
}

/* ---------- passeios ---------- */
function timeTravel(dec){
  setTitle('Viagem no tempo');dec=+dec||1950;
  const decs=[1900,1910,1920,1930,1940,1950,1960,1970,1980];
  const ev=IDX.filter(m=>m.y>=dec&&m.y<dec+10&&!(m.fl&1)), born=IDX.filter(m=>(m.fl&1)&&m.y>=dec&&m.y<dec+10);
  const order=['cinema','bau','literatura','plasticas','artes','historia','ciencias','economia','minerio','arqueologia','ecologia','paises','cotidiano','ideias','vidas','aves','plantas','animais'];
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
  const [geo]=await Promise.all([fetch('data/geo.json').then(r=>r.json()),loadLeaflet()]);
  const ss=SECS.filter(s=>geo.some(g=>BYID.get(g[0])?.s===s.id));
  $('#mf').innerHTML=`<a class="chip ${f?'':'on'}" href="#/mapa">Todos</a>`+ss.map(s=>`<a class="chip ${s.id===f?'on':''}" href="#/mapa?s=${s.id}"><span class="dot" style="background:${s.c}"></span>${esc(s.name)}</a>`).join('');
  const map=L.map('map',{worldCopyJump:true}).setView([0,-30],2);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).addTo(map);
  const ic=c=>L.divIcon({className:'',html:`<span style="display:block;width:20px;height:20px;border-radius:50%;background:${c};border:3px solid #fff;box-shadow:0 1px 5px rgba(0,0,0,.5)"></span>`,iconSize:[20,20],iconAnchor:[10,10]});
  for(const [id,la,lo] of geo){const m=BYID.get(id);if(!m||(f&&m.s!==f))continue;L.marker([la,lo],{icon:ic(sec(m.s).c),title:m.t}).addTo(map).bindPopup(`<a href="#/e/${encodeURIComponent(id)}"><b>${esc(m.t)}</b></a><br>${esc(sec(m.s).name)}`)}
}

/* ---------- roteador ---------- */
async function route(){
  stopReading();
  const h=location.hash.slice(1)||'/',[path,qs]=h.split('?'),params=new URLSearchParams(qs||''),p=path.split('/').filter(Boolean).map(decodeURIComponent);
  const top=p[0]||'';
  document.body.classList.toggle('sub',!!top&&!['temas','busca','guardados','ajustes'].includes(top));
  $$('.tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t===(['temas','t'].includes(top)?'temas':top==='busca'?'busca':top==='guardados'?'guardados':top==='ajustes'?'ajustes':top===''?'inicio':'')));
  try{
    if(!top) home();
    else if(top==='temas') themes();
    else if(top==='t') theme(p[1],params);
    else if(top==='e') await article(p[1]);
    else if(top==='acaso'){const pool=IDX.filter(m=>m.img||(m.fl&8));location.replace('#/e/'+encodeURIComponent(pool[Math.random()*pool.length|0].id));return}
    else if(top==='busca') search(params);
    else if(top==='guardados') saved(params);
    else if(top==='ajustes') settings();
    else if(top==='colecao') collection(p[1]);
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
  $$('.tabs a').forEach(a=>a.innerHTML=I(a.dataset.i)+a.innerHTML);
  $('.logo .mk').innerHTML=I('bau');
  try{await loadIndex()}catch(e){view().innerHTML='<p class="empty">Não consegui abrir o acervo. Recarregue a página.</p>';return}
  addEventListener('hashchange',route);route();
  if('speechSynthesis' in window) speechSynthesis.getVoices();
  if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')) navigator.serviceWorker.register('sw.js').catch(()=>{});
}
start();
}
