/* 0.9.75 - Menu ☰ : la barre de recherche est entre « Carnet » et « Mes voyages » ; les boutons ＋ et 🔍 du bas sont retirés ; la recherche trouve les mots qui commencent par ce qu'on tape (« car » → carte, carnet…) dans toute l'aide, les réglages et les voyages, avec les lettres repérées en surbrillance. 0.9.74 - Menu ☰ : une barre de recherche ; dès 3 lettres, les résultats (sujets d'aide classés par rubrique, avec un résumé, et réglages) remplacent la liste sous la barre et s'affinent à chaque lettre ; barre vide, le menu complet revient. Toucher un résultat ouvre le sujet en grand, avec le bouton pour aller à l'endroit voulu. */
addStrings({fr:{ds_n:"{n} résultat(s)",ds_set:"Réglages",m_hlpd:"Aide",ds_help:"Recherche dans le menu ☰",ds_clear:"Effacer"},en:{ds_n:"{n} result(s)",ds_set:"Settings",m_hlpd:"Help",ds_help:"Search in the ☰ menu",ds_clear:"Clear"}});
(function(){
const CAT=["s","p","m","b","g","y","a","r"],ICO={s:"🚀",p:"📅",m:"💶",b:"🎫",g:"🗺",y:"🔄",a:"✨",r:"⚙️"};
let MENUH="",DS={id:null};
{const s=document.createElement("style");s.textContent=".dsb{display:flex;gap:8px;align-items:center;padding:4px 22px 8px;padding-inline-start:calc(20% + 22px)}.dsb input{flex:1;min-width:0;height:44px;border-radius:22px;border:0;padding:0 16px;background:var(--dbt);color:var(--dtx);font-size:16px;outline:0;box-shadow:0 1px 6px #0f172a1f}.dsb input::placeholder{color:var(--dmu)}.dsx{flex:none;width:36px;height:36px;border-radius:50%;border:0;background:var(--dbt);color:var(--dbi);font-size:14px;display:none}.dsb.on .dsx{display:block}.dr.hs{align-items:flex-start}.dr.hs>div{min-width:0}.dr.hs b{display:block;font-weight:600}.dr.hs small{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;color:var(--dmu);font-size:13px;line-height:1.3;margin-top:2px}.dr.hs small.pa{-webkit-line-clamp:1;opacity:.8}.dr mark{background:#fde68a;color:inherit;border-radius:3px;padding:0 1px}.dl .dn{padding:6px 22px;color:var(--dmu);font-size:14px}";document.head.appendChild(s)}
const L0=()=>LANG==="fr"?0:1,pick=h=>L0()===0?h.fr:h.en;
const toks=s=>nz(s).split(" ").filter(Boolean),starts=(tk,w)=>tk.some(x=>x.startsWith(w));
function snippet(b,ws){const parts=String(b||"").split(/\n|\.\s+/).map(x=>x.replace(/\s+/g," ").trim()).filter(Boolean);let s=parts.find(p=>{const tk=toks(p);return ws.some(w=>starts(tk,w))})||parts[0]||"";if(s.length>150){s=s.slice(0,150);const i=s.lastIndexOf(" ");s=s.slice(0,i>100?i:150)+"…"}return s}
function hl(s,ws){return String(s).split(/(\s+|[-'’,.;:()«»!?/])/).map(p=>{const n=nz(p);return n&&ws.some(w=>n.startsWith(w))?`<mark>${esc(p)}</mark>`:esc(p)}).join("")}
function search(q){const ws=toks(q),out=[];if(!ws.length)return{out,ws};
 MENU.forEach(m=>{if(m[0]==="help")return;const T=toks(t("m_"+m[0])),D=toks(t("m_"+m[0]+"_d")||"");let sc=0,ok=1;ws.forEach(w=>{if(starts(T,w))sc+=12;else if(starts(D,w))sc+=6;else ok=0});if(ok)out.push({k:"set",key:m[0],ico:m[1],title:t("m_"+m[0]),sum:t("m_"+m[0]+"_d"),sc:sc+1})});
 ST.trips.forEach(tr=>{const T=toks(tr.name||"");let sc=0,ok=1;ws.forEach(w=>{if(starts(T,w))sc+=12;else ok=0});if(ok)out.push({k:"trip",id:tr.id,ico:"🧳",title:tr.name,sum:"",sc})});
 HA.forEach(h=>{const a=pick(h);if(!a)return;const T=toks(a[0]),K=toks(a[1]||""),B=toks(a[2]||""),P=toks(a[3]||"");let sc=0,ok=1;
  ws.forEach(w=>{let s=0;if(starts(T,w))s=T[0].startsWith(w)?14:10;else if(starts(K,w))s=5;else if(starts(P,w))s=3;else if(starts(B,w))s=2;if(!s)ok=0;sc+=s});
  if(ok)out.push({k:"help",h,c:h.c,ico:ICO[h.c]||"❓",title:a[0],sum:snippet(a[2],ws),path:a[3]||"",sc})});
 return{out,ws}}
function html(q){const R=search(q),r=R.out,ws=R.ws;if(!r.length)return`<div class="dn">${esc(t("st_nores"))}</div>`;
 const g={};r.forEach(x=>{const k=x.k==="set"?"_set":x.k==="trip"?"_trip":(x.c||"r");(g[k]=g[k]||[]).push(x)});
 const ks=Object.keys(g).sort((a,b)=>Math.max(...g[b].map(x=>x.sc))-Math.max(...g[a].map(x=>x.sc))||CAT.indexOf(a)-CAT.indexOf(b));
 const row=x=>{const on=x.k==="set"?`dsSet('${x.key}')`:x.k==="trip"?`dsTrip('${x.id}')`:`dsOpen('${x.h.id}')`;return`<div class="dr hs" onclick="${on}"><span>${x.ico}</span><div><b>${hl(x.title,ws)}</b>${x.sum?`<small>${hl(x.sum,ws)}</small>`:""}${x.path?`<small class="pa">${esc(x.path)}</small>`:""}</div></div>`};
 return`<div class="dn">${esc(t("ds_n",{n:r.length}))}</div>`+ks.map(k=>`<h4>${esc(k==="_set"?t("ds_set"):k==="_trip"?t("m_trips"):t("st_cat_"+k))}</h4>`+g[k].sort((a,b)=>b.sc-a.sc).map(row).join("")).join("")}
function run(v){const w=$("drw");if(!w)return;const dl=w.querySelector(".dl"),b=w.querySelector(".dsb");if(!dl)return;const q=String(v||"").trim();if(b)b.classList.toggle("on",!!v);
 if(q.length<3){if(dl.dataset.s==="1"){dl.innerHTML=MENUH;dl.dataset.s="0";dl.scrollTop=0}return}
 dl.dataset.s="1";dl.innerHTML=html(q);dl.scrollTop=0}
function install(){const w=$("drw");if(!w||w.querySelector(".dsb"))return;const dl=w.querySelector(".dl");if(!dl)return;MENUH=dl.innerHTML;dl.dataset.s="0";
 const b=document.createElement("div");b.className="dsb";b.innerHTML=`<input type="search" id="dsq" placeholder="${esc(t("st_search"))}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search"><button type="button" class="dsx" aria-label="${esc(t("ds_clear"))}">✕</button>`;const dh=w.querySelector(".dh");if(dh&&dh.parentNode===w)dh.after(b);else w.insertBefore(b,dl);const bar=w.querySelector(".dbar");if(bar)bar.remove();
 const q=b.querySelector("input");q.addEventListener("input",()=>run(q.value));b.querySelector(".dsx").addEventListener("click",()=>{q.value="";run("");q.focus()})}
{const _o=window.drawerOpen;if(typeof _o==="function")window.drawerOpen=function(){const r=_o.apply(this,arguments);try{install()}catch(e){}return r}}
function dsOpen(id){if(typeof drawerClose==="function")drawerClose();DS.id=id;V.pg="hlpd";V.scr="setpg";V.sub=null;render();$("main").scrollTop=0}
function dsSet(k){drawerPage(k)}
function dsTrip(id){if(typeof drawerClose==="function")drawerClose();V.tid=id;V.scr="trip";V.sub=null;V.pd=null;render();$("main").scrollTop=0}
function dsFeat(f){const tr=TR()||ST.trips.find(x=>x.id===LS.get("lasttrip",null))||ST.trips[0];if(!tr||!MOD[f]){toast(t("h_notrip"));return}V.tid=tr.id;V.scr="trip";V.sub=f;if(FSEG[f]!=null)V.seg=FSEG[f];V.pd=null;render();$("main").scrollTop=0}
function dsPage(p,el){drawerPage(p);if(el)setTimeout(()=>{const e=$(el);if(e){try{e.scrollIntoView({block:"center"})}catch(x){}e.style.outline="3px solid var(--g2)";setTimeout(()=>{e.style.outline=""},1800)}},150)}
function dsNew(){V.scr="home";V.sub=null;render();tripForm()}
PG.hlpd=()=>{const h=HA.find(x=>x.id===DS.id);if(!h)return"";const a=pick(h),ac=h.act||{};
 let b=String(a[2]||"").split("\n").map(p=>`<p class="note" style="text-align:start">${esc(p)}</p>`).join("");
 b+=a[3]?`<div class="card"><small>${esc(t("st_where"))}</small><div><b>${esc(a[3])}</b></div></div>`:"";
 if(ac.f&&MOD[ac.f])b+=`<button class="btn" onclick="dsFeat('${ac.f}')">${esc(t("st_go_feat"))}</button>`;
 else if(ac.p)b+=`<button class="btn" onclick="dsPage('${ac.p}',${ac.el?`'${ac.el}'`:"null"})">${esc(t("st_go_set"))}</button>`;
 else if(ac.new)b+=`<button class="btn" onclick="dsNew()">${esc(t("st_go_new"))}</button>`;
 return b+`<button class="btn alt" onclick="drawerPage('help')">${esc(t("st_all"))}</button>`};
{const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(V.scr==="setpg"&&V.pg==="hlpd"){const h=HA.find(z=>z.id===DS.id),e=document.querySelector("#main .hero h1");if(h&&e)e.textContent=pick(h)[0]}}catch(z){}return x}}
Object.assign(window,{dsOpen,dsTrip,dsSet,dsFeat,dsPage,dsNew});
if(typeof HA!=="undefined"){const o={id:"dsearch",c:"r",act:null,fr:["Rechercher depuis le menu ☰","recherche menu burger aide réglages rubrique résultat taper lettres","Le menu ☰ s'ouvre sur le menu complet (vos voyages, tous les réglages). Entre « Carnet » et « Mes voyages », la barre de recherche : dès 3 lettres, les résultats apparaissent dessous et s'affinent à chaque lettre. On trouve les mots qui commencent par ce que vous tapez : « car » donne carte, carnet… ; « qui » donne tout ce qui parle de « Qui êtes-vous ? ». Ils sont classés par rubrique, avec un résumé et l'endroit où trouver la fonction. Touchez un résultat pour l'ouvrir en grand ; le bouton en bas mène directement à la fonction ou au réglage. Videz la barre (✕) pour retrouver le menu.","Menu ☰ › barre de recherche"],en:["Search from the ☰ menu","search menu burger help settings section result type letters","The ☰ menu opens on the full menu (your trips, all settings). Between “Carnet” and “My trips”, the search bar: from 3 letters, results appear below and narrow down with each letter. It finds words that start with what you type: “car” gives card, car…; “who” gives everything about “Who are you?”. They are grouped by section, with a summary and where to find the feature. Tap a result to open it in full; the button at the bottom goes straight to the feature or setting. Clear the bar (✕) to get the menu back.","☰ menu › search bar"]};const i=HA.findIndex(x=>x.id===o.id);if(i>=0)HA[i]=o;else HA.push(o)}
})();
