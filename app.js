/* Baú do Tesouro — enciclopédia ilustrada (PWA) */
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const store={get(k,d){try{const v=localStorage.getItem('bau:'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('bau:'+k,JSON.stringify(v))}catch(e){}}};
const MESES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const DIAS=['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'];
const ROMAN=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX'];

const ICON={
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
 text:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19l5-14 5 14M5 14h6"/><path d="M14 19l3.5-9 3.5 9M15.2 16h4.6"/></svg>',
 dice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><circle cx="8.5" cy="8.5" r="1.3" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.3" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.3" fill="currentColor"/></svg>',
 speak:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 010 6M18.5 6.5a7.5 7.5 0 010 11"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
 starf:'<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
 pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>',
 mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>',
 moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8 8 0 119.5 4a6.5 6.5 0 0010.5 10.5z"/></svg>',
 globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>',
 chest:'<svg width="38" height="38" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9b5a2a"/><stop offset="1" stop-color="#5d3214"/></linearGradient></defs><path d="M8 28c0-11 10-18 24-18s24 7 24 18v4H8z" fill="url(#g1)" stroke="#3a1f0c" stroke-width="2"/><rect x="8" y="30" width="48" height="24" rx="3" fill="url(#g1)" stroke="#3a1f0c" stroke-width="2"/><path d="M8 32h48" stroke="#d8b45a" stroke-width="4"/><path d="M20 12v42M44 12v42" stroke="#d8b45a" stroke-width="3"/><rect x="27" y="30" width="10" height="12" rx="2" fill="#e8c878" stroke="#3a1f0c" stroke-width="1.6"/><circle cx="32" cy="35" r="1.8" fill="#3a1f0c"/><path d="M14 22l3-4M50 22l-3-4M32 6v-3" stroke="#f3d57d" stroke-width="2.4" stroke-linecap="round"/></svg>'
};

/* ---------- dados ---------- */
let IDX=null, SECS=[], BYID=new Map(), BYSEC={}, NORM=[];
const CHUNKS=new Map();
async function loadIndex(){
  const r=await fetch('data/index.json'); const j=await r.json();
  SECS=j.secs; IDX=j.e;
  for(const s of SECS) BYSEC[s.id]=[];
  IDX.forEach((e,i)=>{const o={id:e[0],t:e[1],o:e[2],s:e[3],img:e[4],y:e[5],fl:e[6],bd:e[7],sd:e[8],ch:e[9],i}; IDX[i]=o; BYID.set(o.id,o); (BYSEC[o.s]||(BYSEC[o.s]=[])).push(o); NORM[i]=norm(o.t)+' | '+norm(o.o);});
  for(const k in BYSEC) BYSEC[k].sort((a,b)=>a.t.localeCompare(b.t,'pt'));
}
async function chunk(n){
  if(!CHUNKS.has(n)) CHUNKS.set(n,fetch(`data/c/${n}.json`).then(r=>r.json()));
  return CHUNKS.get(n);
}
async function entry(id){const m=BYID.get(id); if(!m) return null; const c=await chunk(m.ch); return c[id]?{...m,...c[id]}:null}
const sec=id=>SECS.find(s=>s.id===id)||{name:id,c:'#555',ic:'•'};

/* ---------- imagens (Wikimedia Commons) ---------- */
function imgURL(f,w){ // f = "ab|Nome_do_arquivo.jpg"
  if(!f) return '';
  const [h,name]=f.split('|'); const n=encodeURIComponent(name).replace(/%2C/g,',').replace(/%28/g,'(').replace(/%29/g,')');
  const base=`https://upload.wikimedia.org/wikipedia/commons/`;
  if(!w) return base+`${h[0]}/${h}/${n}`;
  const svg=/\.svg$/i.test(name), tif=/\.tiff?$/i.test(name);
  return base+`thumb/${h[0]}/${h}/${n}/${tif?'lossy-page1-':''}${w}px-${n}${svg?'.png':tif?'.jpg':''}`;
}
function audURL(f){const [h,name]=f.split('|');const n=encodeURIComponent(name);return {orig:`https://upload.wikimedia.org/wikipedia/commons/${h[0]}/${h}/${n}`, mp3:`https://upload.wikimedia.org/wikipedia/commons/transcoded/${h[0]}/${h}/${n}/${n}.mp3`}}
window.imgFail=function(el){ // tenta o arquivo original se a miniatura falhar
  if(el.dataset.f&&!el.dataset.tried){el.dataset.tried=1; el.src=imgURL(el.dataset.f,0);} else {const p=el.closest('.plate,.gallery button'); if(p) p.style.display='none';}
};
function bgImg(f,w){return f?`style="background-image:url('${imgURL(f,w).replace(/'/g,"%27")}')"`:''}

/* ---------- preferências ---------- */
const prefs={fs:store.get('fs',21),theme:store.get('theme',null),rate:store.get('rate',0.9)};
function applyPrefs(){
  document.documentElement.style.setProperty('--fs',prefs.fs+'px');
  const dark=prefs.theme==='dark';
  document.documentElement.dataset.theme=dark?'dark':'light';
  $('meta[name=theme-color]').content=dark?'#17140f':'#fbf6ea';
}
let favs=new Set(store.get('favs',[])), hist=store.get('hist',[]);
function toggleFav(id){favs.has(id)?favs.delete(id):favs.add(id); store.set('favs',[...favs]);}
function pushHist(id){hist=[id,...hist.filter(x=>x!==id)].slice(0,200); store.set('hist',hist);}

/* ---------- utilidades de exibição ---------- */
function toast(msg){const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),2200)}
function cardHTML(m){
  const s=sec(m.s);
  return `<a class="card" href="#/e/${m.id}"><div class="ph" ${bgImg(m.img,330)}>${m.img?'':`<span class="mono">${esc(m.t[0]||'')}</span>`}</div><div class="tx"><b>${esc(m.t)}</b><small><span class="secdot" style="background:${s.c}"></span>${esc(s.name)}${m.sd?' · '+esc(m.sd):''}</small></div></a>`;
}
function rowHTML(m,showSec){
  const s=sec(m.s);
  return `<li><a href="#/e/${m.id}"><span class="th" ${bgImg(m.img,330)}>${m.img?'':esc(m.t[0]||'')}</span><span><b>${esc(m.t)}</b><small>${showSec?`<span class="secdot" style="background:${s.c}"></span>${esc(s.name)}${m.sd?' · ':''}`:''}${esc(m.sd||'')}</small></span></a></li>`;
}
function pick(arr,n,seed){ // amostra (determinística se houver semente)
  const a=arr.slice(); let r=seed||Math.random()*1e9|0;
  const rnd=()=>{r=(r*1103515245+12345)&0x7fffffff;return r/0x7fffffff};
  for(let i=a.length-1;i>0;i--){const j=Math.floor((seed?rnd():Math.random())*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a.slice(0,n);
}
const todayKey=()=>{const d=new Date();return `${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const daySeed=()=>{const d=new Date();return d.getFullYear()*1000+d.getMonth()*40+d.getDate()};
function setTitle(t){document.title=t?`${t} — Baú do Tesouro`:'Baú do Tesouro — Enciclopédia Ilustrada'}
const view=()=>$('#view');

/* ---------- páginas ---------- */
function home(){
  setTitle('');
  const d=new Date(), h=d.getHours();
  const saud=h<5?'Boa noite':h<12?'Bom dia':h<18?'Boa tarde':'Boa noite';
  const withImg=IDX.filter(m=>m.img&&(m.fl&8));
  const day=pick(withImg.length?withImg:IDX,1,daySeed())[0];
  const born=IDX.filter(m=>m.bd===todayKey());
  const shelf=SECS.map((s,i)=>`<a class="vol${s.star?' star':''}" href="#/v/${s.id}" style="--c:${s.c}"><span class="n">Volume ${ROMAN[i]}</span><span class="ic" aria-hidden="true">${s.ic}</span><span><b>${esc(s.name)}</b><br><small>${(BYSEC[s.id]||[]).length.toLocaleString('pt-BR')} verbetes</small></span></a>`).join('');
  view().innerHTML=`
  <section class="hello">
    <div class="greet">
      <div class="kicker">Enciclopédia ilustrada</div>
      <h1>${saud}!</h1>
      <div class="date">${DIAS[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}</div>
      <p class="lede">Abra um volume da estante, deixe-se levar pelo acaso ou procure o que quiser. São ${IDX.length.toLocaleString('pt-BR')} verbetes — de aves e jardins ao cinema de Hollywood, de minérios a quadrinhos antigos.</p>
      <div class="row">
        <a class="btn primary" href="#/acaso">${ICON.dice} Surpreenda-me</a>
        <a class="btn" href="#/busca">${ICON.search} Procurar</a>
      </div>
    </div>
    <a class="daycard ${day.img?'':'noimg'}" href="#/e/${day.id}">
      ${day.img?`<div class="ph" ${bgImg(day.img,960)}></div>`:''}
      <div class="cap"><span class="kicker">O verbete do dia</span><b>${esc(day.t)}</b><span>${esc(sec(day.s).name)}${day.sd?' · '+esc(day.sd):''}</span></div>
    </a>
  </section>
  <div class="orn"><span>A estante</span></div>
  <nav class="shelf" aria-label="Volumes">${shelf}</nav>
  <div class="orn"><span>Passeios</span></div>
  <div class="tiles">
    <a class="tile" href="#/tempo"><span class="e">⏳</span><span><b>Viagem no tempo</b><small>Filmes, canções e fatos década por década</small></span></a>
    <a class="tile" href="#/hoje"><span class="e">🎂</span><span><b>Nasceram num dia como hoje</b><small>${born.length} personalidade${born.length===1?'':'s'} de ${d.getDate()} de ${MESES[d.getMonth()]}</small></span></a>
    <a class="tile" href="#/sons"><span class="e">🎶</span><span><b>Sons e cantos</b><small>Cantos de aves, gravações antigas e músicas</small></span></a>
    <a class="tile" href="#/galeria"><span class="e">🖼️</span><span><b>Galeria de imagens</b><small>Folheie o baú pelas figuras</small></span></a>
    <a class="tile" href="#/mapa"><span class="e">🗺️</span><span><b>Mapa-múndi</b><small>Cidades, sítios arqueológicos e paisagens</small></span></a>
    <a class="tile" href="#/favoritos"><span class="e">⭐</span><span><b>Meus favoritos</b><small>${favs.size} guardado${favs.size===1?'':'s'}</small></span></a>
    <a class="tile" href="#/historico"><span class="e">📖</span><span><b>Já li</b><small>Os últimos verbetes abertos</small></span></a>
    <a class="tile" href="#/sobre"><span class="e">ℹ️</span><span><b>Como usar</b><small>Letra maior, leitura em voz alta e mais</small></span></a>
  </div>
  <div class="orn"><span>Gabinete de curiosidades</span></div>
  <div class="cards" id="curio"></div>
  <div class="more"><button class="btn" id="morecurio">${ICON.dice} Mostrar outras curiosidades</button></div>
  <p class="foot">Baú do Tesouro · textos traduzidos da Wikipédia em inglês (licença CC BY-SA 4.0) · imagens e sons do Wikimedia Commons</p>`;
  const fill=()=>{$('#curio').innerHTML=pick(withImg,8).map(cardHTML).join('')};
  fill(); $('#morecurio').onclick=fill;
}

function volume(id,params){
  const s=sec(id), all=BYSEC[id]||[]; setTitle(s.name);
  const st={f:params.get('f')||'tudo',l:params.get('l')||''};
  const i=SECS.findIndex(x=>x.id===id);
  const letters=[...new Set(all.map(m=>norm(m.t)[0]?.toUpperCase()).filter(Boolean))];
  const feat=all.filter(m=>(m.fl&8)&&m.img);
  view().innerHTML=`
   <header class="volhead" style="--c:${s.c}"><div class="kicker">Volume ${ROMAN[i]} · ${all.length.toLocaleString('pt-BR')} verbetes</div><h1>${s.ic} ${esc(s.name)}</h1><p>${esc(s.desc)}</p></header>
   ${feat.length?`<h2>Destaques do volume</h2><div class="cards" id="feat"></div><div class="more"><button class="btn" id="morefeat">${ICON.dice} Outros destaques</button></div>`:''}
   <h2 id="ind">Índice de A a Z</h2>
   <div class="filters" role="group" aria-label="Filtrar">
     <button class="chip" data-f="tudo">Todos</button><button class="chip" data-f="img">Com imagens</button>
     <button class="chip" data-f="gente">Pessoas</button><button class="chip" data-f="temas">Temas</button>
     ${all.some(m=>m.fl&2)?'<button class="chip" data-f="som">Com som</button>':''}
   </div>
   <div class="letters" role="group" aria-label="Letra inicial"><button data-l="">Todas</button>${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(L=>`<button data-l="${L}" ${letters.includes(L)?'':'disabled'}>${L}</button>`).join('')}</div>
   <ul class="list" id="lst"></ul><div class="more" id="lmore"></div>`;
  if(feat.length){const ff=()=>$('#feat').innerHTML=pick(feat,8).map(cardHTML).join('');ff();$('#morefeat').onclick=ff;}
  let shown=60;
  const render=()=>{
    $$('.filters .chip').forEach(b=>b.classList.toggle('on',b.dataset.f===st.f));
    $$('.letters button').forEach(b=>b.classList.toggle('on',b.dataset.l===st.l));
    let L=all;
    if(st.f==='img') L=L.filter(m=>m.img); else if(st.f==='gente') L=L.filter(m=>m.fl&1); else if(st.f==='temas') L=L.filter(m=>!(m.fl&1)); else if(st.f==='som') L=L.filter(m=>m.fl&2);
    if(st.l) L=L.filter(m=>norm(m.t)[0]?.toUpperCase()===st.l);
    $('#lst').innerHTML=L.slice(0,shown).map(m=>rowHTML(m)).join('')||'<li class="empty">Nada por aqui.</li>';
    $('#lmore').innerHTML=L.length>shown?`<button class="btn">Mostrar mais (${(L.length-shown).toLocaleString('pt-BR')} restantes)</button>`:'';
    const b=$('#lmore button'); if(b) b.onclick=()=>{shown+=120;render()};
  };
  $$('.filters .chip').forEach(b=>b.onclick=()=>{st.f=b.dataset.f;shown=60;render()});
  $$('.letters button').forEach(b=>b.onclick=()=>{st.l=b.dataset.l;shown=60;render()});
  render();
}

function linkify(html,see,selfId){
  // transforma em link a primeira menção de outros verbetes citados
  if(!see||!see.length) return html;
  const used=new Set();
  for(const id of see){
    const m=BYID.get(id); if(!m||m.id===selfId||used.has(id)) continue;
    const t=m.t.replace(/\s*\(.*\)$/,''); if(t.length<4) continue;
    const re=new RegExp('(^|[\\s(“"\'])('+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?=[\\s,.;:!?)”"\'-]|$)');
    if(re.test(html)){html=html.replace(re,`$1<a class="xl" href="#/e/${id}">$2</a>`);used.add(id);}
  }
  return html;
}
async function article(id){
  view().innerHTML='<p class="loading">Abrindo o verbete…</p>';
  const e=await entry(id);
  if(!e){view().innerHTML='<p class="empty">Verbete não encontrado.</p>';return}
  setTitle(e.t); pushHist(id);
  const s=sec(e.s), list=BYSEC[e.s], pos=list.findIndex(x=>x.id===id);
  const prev=list[(pos-1+list.length)%list.length], next=list[(pos+1)%list.length];
  const imgs=(e.im||[]);
  const hero=imgs[0];
  const fields=Object.entries(e.f||{});
  const paras=[...(e.l||[]).map(p=>({p})),...(e.x||[]).flatMap(x=>[{h:x.h,lvl:x.lvl},...x.p.map(p=>({p}))])];
  const body=paras.map(o=>o.h?`<h${o.lvl>2?3:2}>${esc(o.h)}</h${o.lvl>2?3:2}>`:`<p>${linkify(esc(o.p),e.see,id)}</p>`).join('');
  const seeL=(e.see||[]).map(x=>BYID.get(x)).filter(Boolean).slice(0,14);
  const au=(e.au||[]);
  const enURL='https://en.wikipedia.org/wiki/'+encodeURIComponent(e.en.replace(/ /g,'_'));
  view().innerHTML=`
  <article class="art">
    <div class="crumbs"><a href="#/">Estante</a> › <a href="#/v/${e.s}">${s.ic} ${esc(s.name)}</a></div>
    <h1>${esc(e.t)}</h1>
    <div class="sub">${e.o&&norm(e.o)!==norm(e.t)?`Em inglês: <i>${esc(e.o)}</i>`:''}${e.f&&e.f['Nome científico']?` · <i>${esc(e.f['Nome científico'])}</i>`:''}</div>
    <div class="tools">
      <button class="btn primary" id="ler">${ICON.speak} Ouvir o verbete</button>
      <button class="btn" id="fav">${favs.has(id)?ICON.starf+' Guardado':ICON.star+' Guardar'}</button>
      <a class="btn" href="#/acaso">${ICON.dice} Outro ao acaso</a>
    </div>
    ${hero?`<figure class="plate"><button data-g="0" aria-label="Ampliar imagem"><img src="${imgURL(hero[0],960)}" data-f="${esc(hero[0])}" onerror="imgFail(this)" alt="${esc(hero[1]||e.t)}"></button>${hero[1]?`<figcaption>${esc(hero[1])}</figcaption>`:''}</figure>`:''}
    ${au.length?au.slice(0,3).map((a,k)=>`<div class="sound"><button class="playbig" data-a="${k}" aria-label="Tocar som">${ICON.play}</button><span><b>${esc(a[1]||(e.s==='aves'?'Canto e chamados':'Ouça uma gravação'))}</b><small>Toque no botão para ouvir · arquivo do Wikimedia Commons</small></span></div>`).join(''):''}
    ${!au.length&&e.sci?`<div class="sound" id="findsong"><button class="playbig" aria-label="Procurar e tocar o canto">${ICON.search}</button><span><b>Procurar o canto desta ave</b><small>Busca uma gravação no acervo livre do Wikimedia Commons</small></span></div>`:''}
    ${fields.length?`<section class="ficha"><h2>Ficha</h2><dl>${fields.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></section>`:''}
    <div class="body" id="body">${body}</div>
    ${imgs.length>1?`<h2>Imagens</h2><div class="gallery">${imgs.slice(1).map((g,k)=>`<button data-g="${k+1}" aria-label="${esc(g[1]||'Imagem')}"><img loading="lazy" src="${imgURL(g[0],330)}" data-f="${esc(g[0])}" onerror="imgFail(this)" alt="${esc(g[1]||'')}"></button>`).join('')}</div>`:''}
    ${seeL.length?`<h2>Veja também</h2><div class="see">${seeL.map(m=>`<a class="chip" href="#/e/${m.id}"><span class="secdot" style="background:${sec(m.s).c}"></span>${esc(m.t)}</a>`).join('')}</div>`:''}
    <nav class="pager"><a href="#/e/${prev.id}"><small>◀ Anterior neste volume</small><b>${esc(prev.t)}</b></a><a class="nx" href="#/e/${next.id}"><small>Próximo neste volume ▶</small><b>${esc(next.t)}</b></a></nav>
    <p class="src">Texto traduzido automaticamente do verbete <a href="${enURL}" target="_blank" rel="noopener">“${esc(e.en)}” da Wikipédia em inglês</a> (licença CC BY-SA 4.0), com revisão de títulos e nomes. Imagens e sons: Wikimedia Commons, cada qual com sua licença livre — toque numa imagem ampliada para ver a página do arquivo.
    · <a href="https://pt.wikipedia.org/w/index.php?search=${encodeURIComponent(e.t)}" target="_blank" rel="noopener">Procurar na Wikipédia em português</a></p>
  </article>`;
  $('#fav').onclick=()=>{toggleFav(id);$('#fav').innerHTML=favs.has(id)?ICON.starf+' Guardado':ICON.star+' Guardar';toast(favs.has(id)?'Guardado nos favoritos':'Retirado dos favoritos')};
  $('#ler').onclick=()=>readAloud(e);
  $$('[data-g]').forEach(b=>b.onclick=()=>lightbox(imgs,+b.dataset.g));
  let player=null;
  const fs=$('#findsong'); if(fs) fs.querySelector('button').onclick=async()=>{
    const b=fs.querySelector('button'), lab=fs.querySelector('b'), sm=fs.querySelector('small');
    if(fs._a){ if(fs._a.paused){fs._a.play();b.innerHTML=ICON.pause}else{fs._a.pause();b.innerHTML=ICON.play} return }
    lab.textContent='Procurando…';
    try{
      const q=`"${e.sci.replace(/["]/g,'')}" filemime:audio`;
      const r=await fetch(`https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch=${encodeURIComponent(q)}&prop=imageinfo&iiprop=url|mime|size`).then(r=>r.json());
      const pages=Object.values(r.query?.pages||{}).filter(p=>p.imageinfo&&/audio|ogg/.test(p.imageinfo[0].mime)).sort((a,b)=>(a.index||0)-(b.index||0));
      if(!pages.length){lab.textContent='Nenhuma gravação encontrada';sm.textContent='O acervo ainda não tem o canto desta ave.';return}
      const p=pages[0], url=p.imageinfo[0].url, name=url.split('/').pop();
      const a=new Audio(); const canOgg=a.canPlayType('audio/ogg; codecs="vorbis"');
      const mp3=url.replace('/wikipedia/commons/','/wikipedia/commons/transcoded/')+'/'+name+'.mp3';
      a.src=(!/\.(ogg|oga|opus)$/i.test(name)||canOgg)?url:mp3; a.onerror=()=>{if(a.src!==mp3){a.src=mp3;a.play().catch(()=>{})}};
      a.onended=()=>b.innerHTML=ICON.play;
      fs._a=a; await a.play(); b.innerHTML=ICON.pause;
      lab.textContent='Canto encontrado'; sm.innerHTML=`${esc(p.title.replace(/^File:/,''))} · <a href="https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title)}" target="_blank" rel="noopener">créditos</a>`;
    }catch(err){lab.textContent='Sem conexão para procurar agora';}
  };
  $$('.playbig').forEach(b=>b.onclick=()=>{
    const k=+b.dataset.a, u=audURL(au[k][0]);
    if(player&&player.k===k&&!player.a.paused){player.a.pause();b.innerHTML=ICON.play;return}
    if(player&&player.k===k){player.a.play();b.innerHTML=ICON.pause;return}
    if(player){player.a.pause();$$('.playbig').forEach(x=>x.innerHTML=ICON.play)}
    const a=new Audio(); a.preload='auto';
    const canOgg=a.canPlayType('audio/ogg; codecs="vorbis"')||a.canPlayType('audio/ogg');
    a.src=(canOgg&&/\.(ogg|oga|opus)$/i.test(au[k][0]))?u.orig:(/\.mp3$/i.test(au[k][0])?u.orig:u.mp3);
    a.onerror=()=>{if(a.src!==u.orig){a.src=u.orig;a.play().catch(()=>{})}else toast('Não foi possível tocar este som agora')};
    a.onended=()=>{b.innerHTML=ICON.play};
    a.play().then(()=>b.innerHTML=ICON.pause).catch(()=>{}); player={a,k};
  });
  window.scrollTo(0,0);
}

function lightbox(imgs,k){
  stopReading();
  const box=document.createElement('div');box.className='lb';box.setAttribute('role','dialog');
  const show=()=>{const g=imgs[k];const name=g[0].split('|')[1];
    box.innerHTML=`<img src="${imgURL(g[0],1280)}" data-f="${esc(g[0])}" onerror="this.dataset.tried?null:(this.dataset.tried=1,this.src='${imgURL(g[0],0).replace(/'/g,"%27")}')" alt="${esc(g[1]||'')}"><p>${esc(g[1]||'')}</p>
    <div class="row">${imgs.length>1?`<button class="btn" data-m="-1">◀ Anterior</button>`:''}<button class="btn" data-x>Fechar ✕</button>${imgs.length>1?`<button class="btn" data-m="1">Próxima ▶</button>`:''}<a class="btn" target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(name)}">Créditos</a></div>`;
    $$('[data-m]',box).forEach(b=>b.onclick=()=>{k=(k+(+b.dataset.m)+imgs.length)%imgs.length;show()});
    $('[data-x]',box).onclick=close;
  };
  const close=()=>{box.remove();document.removeEventListener('keydown',key)};
  const key=ev=>{if(ev.key==='Escape')close();if(ev.key==='ArrowRight'){k=(k+1)%imgs.length;show()}if(ev.key==='ArrowLeft'){k=(k-1+imgs.length)%imgs.length;show()}};
  document.addEventListener('keydown',key); box.onclick=ev=>{if(ev.target===box)close()};
  show(); document.body.appendChild(box);
}

/* ---------- leitura em voz alta ---------- */
let reading=null;
function ptVoice(){const v=speechSynthesis.getVoices();return v.find(x=>/pt[-_]BR/i.test(x.lang)&&/natural|google|luciana|francisca|online/i.test(x.name))||v.find(x=>/pt[-_]BR/i.test(x.lang))||v.find(x=>/^pt/i.test(x.lang))}
function stopReading(){if(reading){reading.stop=true;speechSynthesis.cancel();$$('.reading').forEach(p=>p.classList.remove('reading'));$('.reader')?.remove();reading=null}}
function readAloud(e){
  if(!('speechSynthesis' in window)){toast('Este aparelho não tem leitura em voz alta');return}
  stopReading();
  const ps=$$('#body p, #body h2, #body h3'); let i=-1;
  const bar=document.createElement('div');bar.className='reader';
  bar.innerHTML=`<span>Lendo…</span><button data-p>Pausar</button><button data-s>Parar</button>`;document.body.appendChild(bar);
  reading={stop:false};
  const speakText=(txt,cb)=>{const u=new SpeechSynthesisUtterance(txt);u.lang='pt-BR';const v=ptVoice();if(v)u.voice=v;u.rate=prefs.rate;u.onend=cb;u.onerror=cb;speechSynthesis.speak(u)};
  const nextP=()=>{ if(!reading||reading.stop) return; $$('.reading').forEach(p=>p.classList.remove('reading')); i++;
    if(i>=ps.length){stopReading();return}
    const p=ps[i]; p.classList.add('reading'); p.scrollIntoView({block:'center',behavior:'smooth'}); speakText(p.textContent,nextP)};
  speakText(e.t+'.',nextP);
  $('[data-p]',bar).onclick=ev=>{if(speechSynthesis.paused){speechSynthesis.resume();ev.target.textContent='Pausar'}else{speechSynthesis.pause();ev.target.textContent='Continuar'}};
  $('[data-s]',bar).onclick=stopReading;
}

/* ---------- busca ---------- */
function search(params){
  setTitle('Procurar');
  view().innerHTML=`<div class="wrap"><h1>Procurar</h1>
   <form class="sbox" id="sf" role="search"><input id="q" type="search" autocomplete="off" placeholder="Escreva um nome, um lugar, um bicho…" aria-label="O que você procura?" value="${esc(params.get('q')||'')}">
   ${('webkitSpeechRecognition' in window||'SpeechRecognition' in window)?`<button type="button" class="mic" id="mic" aria-label="Falar o que procura">${ICON.mic}</button>`:''}</form>
   <p class="hint">Não precisa de acentos. Também vale procurar pelo nome em inglês.</p>
   <div class="row" style="margin:.5rem 0 1rem"><button class="chip" id="deep">Procurar também dentro dos textos</button></div>
   <ul class="list" id="res"></ul></div>`;
  const q=$('#q'); q.focus();
  const run=()=>{
    const v=norm(q.value); history.replaceState(null,'','#/busca?q='+encodeURIComponent(q.value));
    if(v.length<2){$('#res').innerHTML='';return}
    const words=v.split(' ');
    const scored=[];
    for(let i=0;i<IDX.length;i++){const n=NORM[i]; if(words.every(w=>n.includes(w))){const t=norm(IDX[i].t);let sc=t===v?0:t.startsWith(v)?1:(' '+n).includes(' '+words[0])?2:3; if(IDX[i].fl&8) sc-=.5; scored.push([sc,IDX[i]])}}
    scored.sort((a,b)=>a[0]-b[0]||a[1].t.localeCompare(b[1].t,'pt'));
    $('#res').innerHTML=scored.slice(0,80).map(x=>rowHTML(x[1],true)).join('')||'<li class="empty">Nenhum título encontrado. Experimente “Procurar também dentro dos textos”.</li>';
  };
  q.oninput=run; $('#sf').onsubmit=ev=>{ev.preventDefault();run();q.blur()}; run();
  $('#deep').onclick=async()=>{
    const v=norm(q.value); if(v.length<3){toast('Escreva ao menos 3 letras');return}
    const b=$('#deep'); b.disabled=true; const found=[]; const nch=Math.max(...IDX.map(m=>m.ch))+1;
    for(let c=0;c<nch;c++){b.textContent=`Folheando os volumes… ${Math.round(c/nch*100)}%`;
      const d=await chunk(c); for(const id in d){const x=d[id]; const tx=norm((x.l||[]).join(' ')+' '+(x.x||[]).map(s=>s.p.join(' ')).join(' ')); if(tx.includes(v)) found.push(BYID.get(id))}}
    b.textContent=`Encontrado em ${found.length} texto${found.length===1?'':'s'}`;
    $('#res').innerHTML=found.filter(Boolean).slice(0,200).map(m=>rowHTML(m,true)).join('')||'<li class="empty">Nada encontrado.</li>';
  };
  const mic=$('#mic'); if(mic) mic.onclick=()=>{
    const R=window.SpeechRecognition||window.webkitSpeechRecognition; const r=new R(); r.lang='pt-BR'; r.interimResults=false;
    mic.classList.add('on'); r.onresult=ev=>{q.value=ev.results[0][0].transcript;run()}; r.onend=()=>mic.classList.remove('on'); r.onerror=()=>{mic.classList.remove('on');toast('Não entendi. Tente de novo.')}; r.start();
  };
}

/* ---------- passeios ---------- */
function timeTravel(dec){
  setTitle('Viagem no tempo');
  const decs=[1900,1910,1920,1930,1940,1950,1960,1970,1980,1990];
  dec=dec?+dec:1950;
  const inDec=IDX.filter(m=>m.y>=dec&&m.y<dec+10&&!(m.fl&1));
  const bornDec=IDX.filter(m=>(m.fl&1)&&m.y>=dec&&m.y<dec+10);
  const groups={};
  for(const m of inDec) (groups[m.s]||(groups[m.s]=[])).push(m);
  view().innerHTML=`<div class="wrap"><div class="kicker">Passeio</div><h1>Viagem no tempo</h1><p class="lede">Escolha uma década. Aparecem os filmes, livros, discos, invenções e acontecimentos daqueles anos — e as personalidades que nasceram neles.</p>
   <div class="decades">${decs.map(x=>`<a class="chip ${x===dec?'on':''}" href="#/tempo/${x}">${x}</a>`).join('')}</div>
   <div class="yr">A década de ${dec}</div></div>
   ${Object.keys(groups).length?['cinema','bau','literatura','artes','historia','ciencias','economia','minerio','arqueologia','ecologia','paises','cotidiano','ideias','vidas','aves','plantas','animais'].map(sec).filter(s=>groups[s.id]).map(s=>`<h2>${s.ic} ${esc(s.name)} <small style="font-family:var(--ui);font-size:.8rem;color:var(--muted)">(${groups[s.id].length})</small></h2><div class="cards">${groups[s.id].sort((a,b)=>a.y-b.y).slice(0,24).map(cardHTML).join('')}</div>`).join(''):'<p class="empty">Nada registrado nesta década.</p>'}
   ${bornDec.length?`<h2>👶 Nasceram nesta década</h2><ul class="list">${bornDec.sort((a,b)=>a.y-b.y).slice(0,150).map(m=>rowHTML(m,true)).join('')}</ul>`:''}`;
}
function bornToday(){
  setTitle('Nasceram num dia como hoje'); const d=new Date();
  const L=IDX.filter(m=>m.bd===todayKey()).sort((a,b)=>a.y-b.y);
  view().innerHTML=`<div class="wrap"><div class="kicker">${d.getDate()} de ${MESES[d.getMonth()]}</div><h1>Nasceram num dia como hoje</h1>
  <ul class="list">${L.map(m=>`<li><a href="#/e/${m.id}"><span class="th">${m.y||''}</span><span><b>${esc(m.t)}</b><small><span class="secdot" style="background:${sec(m.s).c}"></span>${esc(sec(m.s).name)} · ${esc(m.sd||'')}</small></span></a></li>`).join('')||'<li class="empty">Ninguém registrado hoje.</li>'}</ul></div>`;
}
function sounds(params){
  setTitle('Sons e cantos'); const f=params.get('s')||'aves';
  const all=IDX.filter(m=>m.fl&2); const secsWith=SECS.filter(s=>all.some(m=>m.s===s.id));
  const L=all.filter(m=>m.s===f).sort((a,b)=>a.t.localeCompare(b.t,'pt'));
  view().innerHTML=`<div class="wrap"><div class="kicker">Passeio</div><h1>Sons e cantos</h1><p class="lede">${all.length.toLocaleString('pt-BR')} verbetes trazem gravações: cantos de pássaros, vozes de bichos, discos antigos, trechos de música. Abra um deles e toque no botão redondo.</p>
  <div class="filters">${secsWith.map(s=>`<a class="chip ${s.id===f?'on':''}" href="#/sons?s=${s.id}">${s.ic} ${esc(s.name)}</a>`).join('')}</div>
  <ul class="list audiolist">${L.map(m=>rowHTML(m)).join('')}</ul></div>`;
}
function gallery(){
  setTitle('Galeria');
  const W=IDX.filter(m=>m.img);
  view().innerHTML=`<div class="kicker">Passeio</div><h1>Galeria de imagens</h1><p class="lede">Uma gaveta de figuras tiradas do baú. Toque numa delas para abrir o verbete.</p><div class="cards" id="gal"></div><div class="more"><button class="btn" id="gm">${ICON.dice} Mais figuras</button></div>`;
  const fill=()=>{$('#gal').insertAdjacentHTML('beforeend',pick(W,24).map(cardHTML).join(''))}; fill(); $('#gm').onclick=fill;
}
function favorites(){
  setTitle('Favoritos'); const L=[...favs].map(x=>BYID.get(x)).filter(Boolean);
  view().innerHTML=`<div class="wrap"><h1>⭐ Meus favoritos</h1>${L.length?`<ul class="list">${L.map(m=>rowHTML(m,true)).join('')}</ul>`:'<p class="empty">Ainda não há favoritos. Num verbete, toque em “Guardar”.</p>'}</div>`;
}
function historyPage(){
  setTitle('Já li'); const L=hist.map(x=>BYID.get(x)).filter(Boolean);
  view().innerHTML=`<div class="wrap"><h1>📖 Já li</h1>${L.length?`<ul class="list">${L.map(m=>rowHTML(m,true)).join('')}</ul><div class="more"><button class="btn" id="clr">Apagar esta lista</button></div>`:'<p class="empty">Os verbetes que você abrir vão aparecer aqui.</p>'}</div>`;
  const c=$('#clr'); if(c) c.onclick=()=>{hist=[];store.set('hist',[]);historyPage()};
}
let leafletLoaded=null;
function loadLeaflet(){ if(!leafletLoaded) leafletLoaded=new Promise((ok,ko)=>{const l=document.createElement('link');l.rel='stylesheet';l.href='lib/leaflet.css';document.head.appendChild(l);const s=document.createElement('script');s.src='lib/leaflet.js';s.onload=ok;s.onerror=ko;document.head.appendChild(s)}); return leafletLoaded }
async function mapPage(params){
  setTitle('Mapa-múndi'); const f=params.get('s')||'';
  view().innerHTML=`<div class="kicker">Passeio</div><h1>Mapa-múndi</h1><p class="lede">Aproxime com dois dedos ou com os botões + e −. Toque num alfinete para abrir o verbete.</p>
  <div class="filters" id="mf"></div><div id="map"></div>`;
  const [geo]=await Promise.all([fetch('data/geo.json').then(r=>r.json()),loadLeaflet()]);
  const secsWith=SECS.filter(s=>geo.some(g=>BYID.get(g[0])?.s===s.id));
  $('#mf').innerHTML=`<a class="chip ${f?'':'on'}" href="#/mapa">Todos</a>`+secsWith.map(s=>`<a class="chip ${s.id===f?'on':''}" href="#/mapa?s=${s.id}">${s.ic} ${esc(s.name)}</a>`).join('');
  const map=L.map('map',{worldCopyJump:true}).setView([0,-30],2);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© colaboradores do OpenStreetMap'}).addTo(map);
  const icon=c=>L.divIcon({className:'',html:`<span style="display:block;width:18px;height:18px;border-radius:50%;background:${c};border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.5)"></span>`,iconSize:[18,18],iconAnchor:[9,9]});
  for(const [id,la,lo] of geo){const m=BYID.get(id); if(!m||(f&&m.s!==f)) continue;
    L.marker([la,lo],{icon:icon(sec(m.s).c),title:m.t}).addTo(map).bindPopup(`<a href="#/e/${id}">${esc(m.t)}</a><br><small>${esc(sec(m.s).name)}</small>`);}
}
function about(){
  setTitle('Como usar');
  view().innerHTML=`<div class="wrap"><h1>Como usar o Baú</h1>
  <p class="lede">O Baú do Tesouro é uma enciclopédia para ler devagar, por gosto, pulando de um assunto a outro.</p>
  <h2>Letra e cores</h2><p>Toque em <b>Letra</b>, no alto da tela, para aumentar ou diminuir o tamanho do texto, mudar para o fundo escuro e escolher a velocidade da voz.</p>
  <h2>Ouvir em vez de ler</h2><p>Em cada verbete, o botão <b>Ouvir o verbete</b> lê o texto em voz alta, parágrafo por parágrafo, marcando o trecho que está sendo lido.</p>
  <h2>Sons</h2><p>Muitos verbetes de aves trazem o canto do pássaro; outros trazem gravações antigas. Procure o botão redondo vermelho.</p>
  <h2>Passeios</h2><p><b>Surpreenda-me</b> abre um verbete ao acaso. A <b>Viagem no tempo</b> mostra o que aconteceu em cada década. O <b>Mapa-múndi</b> mostra lugares; a <b>Galeria</b>, figuras.</p>
  <h2>Guardar</h2><p>Toque em <b>Guardar</b> para pôr um verbete nos favoritos. A lista <b>Já li</b> guarda o que você abriu.</p>
  <h2>Instalar no aparelho</h2><p>No celular ou tablet, abra o menu do navegador e escolha <b>Adicionar à tela inicial</b> ou <b>Instalar aplicativo</b>. O Baú ganha um ícone próprio, como qualquer aplicativo.</p>
  <h2>De onde vêm os textos</h2><p>Os textos foram traduzidos automaticamente para o português a partir da Wikipédia em inglês (licença CC BY-SA 4.0); títulos e nomes de aves, plantas e filmes foram revisados à mão. As imagens e os sons vêm do Wikimedia Commons e são carregados da internet. Cada verbete traz, ao fim, o endereço do original.</p>
  <p class="src">${IDX.length.toLocaleString('pt-BR')} verbetes · ${SECS.length} volumes</p></div>`;
}
function settings(){
  const old=$('.sheet'); if(old){old.remove();return}
  const s=document.createElement('div'); s.className='sheet'; s.setAttribute('role','dialog'); s.setAttribute('aria-label','Letra e leitura');
  const r=()=>{s.innerHTML=`<h3>Tamanho da letra</h3><div class="row"><button class="btn" data-fs="-2">A−</button><span style="font-family:var(--ui);font-weight:700;min-width:4rem;text-align:center">${prefs.fs} px</span><button class="btn" data-fs="2">A+</button></div>
   <h3>Fundo</h3><div class="row"><button class="btn ${prefs.theme!=='dark'?'on':''}" data-th="light">☀ Claro</button><button class="btn ${prefs.theme==='dark'?'on':''}" data-th="dark">${ICON.moon} Escuro</button></div>
   <h3>Velocidade da voz</h3><div class="row">${[[0.75,'Bem devagar'],[0.9,'Calma'],[1.05,'Normal']].map(([v,l])=>`<button class="btn ${prefs.rate===v?'on':''}" data-r="${v}">${l}</button>`).join('')}</div>
   <div class="row" style="justify-content:flex-end;margin:0"><button class="btn primary" data-x>Pronto</button></div>`;
   $$('[data-fs]',s).forEach(b=>b.onclick=()=>{prefs.fs=Math.min(34,Math.max(16,prefs.fs+(+b.dataset.fs)));store.set('fs',prefs.fs);applyPrefs();r()});
   $$('[data-th]',s).forEach(b=>b.onclick=()=>{prefs.theme=b.dataset.th;store.set('theme',prefs.theme);applyPrefs();r()});
   $$('[data-r]',s).forEach(b=>b.onclick=()=>{prefs.rate=+b.dataset.r;store.set('rate',prefs.rate);r()});
   $('[data-x]',s).onclick=()=>s.remove();};
  r(); document.body.appendChild(s);
}

/* ---------- roteador ---------- */
async function route(){
  stopReading(); $('.sheet')?.remove();
  const h=location.hash.slice(1)||'/'; const [path,qs]=h.split('?'); const params=new URLSearchParams(qs||''); const p=path.split('/').filter(Boolean);
  try{
    if(!p.length) home();
    else if(p[0]==='v') volume(decodeURIComponent(p[1]),params);
    else if(p[0]==='e') await article(decodeURIComponent(p[1]));
    else if(p[0]==='acaso'){const m=IDX[Math.random()*IDX.length|0]; location.replace('#/e/'+m.id); return}
    else if(p[0]==='busca') search(params);
    else if(p[0]==='tempo') timeTravel(p[1]);
    else if(p[0]==='hoje') bornToday();
    else if(p[0]==='sons') sounds(params);
    else if(p[0]==='galeria') gallery();
    else if(p[0]==='favoritos') favorites();
    else if(p[0]==='historico') historyPage();
    else if(p[0]==='mapa') await mapPage(params);
    else if(p[0]==='sobre') about();
    else home();
  }catch(err){console.error(err);view().innerHTML='<p class="empty">Não foi possível abrir esta página. Verifique a conexão e tente de novo.</p>'}
  if(!/^e$/.test(p[0]||'')) window.scrollTo(0,0);
  $('#view').focus({preventScroll:true});
}
async function start(){
  applyPrefs();
  $('#bk').onclick=()=>history.length>1?history.back():(location.hash='#/');
  $('#cfg').onclick=settings;
  try{await loadIndex()}catch(e){view().innerHTML='<p class="empty">Não consegui abrir o índice. Recarregue a página.</p>';return}
  window.addEventListener('hashchange',route); route();
  if('speechSynthesis' in window) speechSynthesis.getVoices();
  if('serviceWorker' in navigator && location.protocol==='https:'||location.hostname==='localhost') navigator.serviceWorker?.register('sw.js').catch(()=>{});
}
start();
