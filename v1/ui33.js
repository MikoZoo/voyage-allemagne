/* 0.9.74 - Menu ☰ : une barre de recherche tout en haut ; dès 3 lettres, les résultats (sujets d'aide classés par rubrique, avec un résumé, et réglages) remplacent la liste sous la barre et s'affinent à chaque lettre ; barre vide, le menu complet revient. Toucher un résultat ouvre le sujet en grand, avec le bouton pour aller à l'endroit voulu. */
addStrings({fr:{ds_n:"{n} résultat(s)",ds_set:"Réglages",m_hlpd:"Aide",ds_help:"Recherche dans le menu ☰",ds_clear:"Effacer"},en:{ds_n:"{n} result(s)",ds_set:"Settings",m_hlpd:"Help",ds_help:"Search in the ☰ menu",ds_clear:"Clear"}});
(function(){
const CAT=["s","p","m","b","g","y","a","r"],ICO={s:"🚀",p:"📅",m:"💶",b:"🎫",g:"🗺",y:"🔄",a:"✨",r:"⚙️"};
let MENUH="",DS={id:null};
{const s=document.createElement("style");s.textContent=".dsb{display:flex;gap:8px;align-items:center;padding:4px 22px 8px;padding-inline-start:calc(20% + 22px)}.dsb input{flex:1;min-width:0;height:44px;border-radius:22px;border:0;padding:0 16px;background:var(--dbt);color:var(--dtx);font-size:16px;outline:0;box-shadow:0 1px 6px #0f172a1f}.dsb input::placeholder{color:var(--dmu)}.dsx{flex:none;width:36px;height:36px;border-radius:50%;border:0;background:var(--dbt);color:var(--dbi);font-size:14px;display:none}.dsb.on .dsx{display:block}.dr.hs{align-items:flex-start}.dr.hs>div{min-width:0}.dr.hs b{display:block;font-weight:600}.dr.hs small{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;color:var(--dmu);font-size:13px;line-height:1.3;margin-top:2px}.dr.hs small.pa{-webkit-line-clamp:1;opacity:.8}.dl .dn{padding:6px 22px;color:var(--dmu);font-size:14px}";document.head.appendChild(s)}
const L0=()=>LANG==="fr"?0:1,pick=h=>L0()===0?h.fr:h.en;
function snippet(b){let s=String(b||"").split("\n")[0].replace(/\s+/g," ").trim();if(s.length>140){s=s.slice(0,140);const i=s.lastIndexOf(" ");s=s.slice(0,i>90?i:140)+"…"}return s}
function search(q){const ws=nz(q).split(" ").filter(Boolean),out=[];if(!ws.length)return out;
 MENU.forEach(m=>{const T=nz(t("m_"+m[0])),D=nz(t("m_"+m[0]+"_d")||"");let sc=0,ok=1;ws.forEach(w=>{if(T.includes(w))sc+=10;else if(D.includes(w))sc+=5;else ok=0});if(ok&&m[0]!=="help")out.push({k:"set",key:m[0],ico:m[1],title:t("m_"+m[0]),sum:t("m_"+m[0]+"_d"),sc:sc+1})});
 HA.forEach(h=>{const a=pick(h);if(!a)return;const T=nz(a[0]),K=nz(a[1]||""),B=nz(a[2]||""),P=nz(a[3]||"");let sc=0,ok=1;
  ws.forEach(w=>{let s=0;if(T.includes(w))s=(" "+T).includes(" "+w)?10:6;else if(K.includes(w))s=4;else if(B.includes(w))s=2;else if(P.includes(w))s=1;if(!s)ok=0;sc+=s});
  if(ok)out.push({k:"help",h,c:h.c,ico:ICO[h.c]||"❓",title:a[0],sum:snippet(a[2]),path:a[3]||"",sc})});
 return out}
function html(q){const r=search(q);if(!r.length)return`<div class="dn">${esc(t("st_nores"))}</div>`;
 const g={};r.forEach(x=>{const k=x.k==="set"?"_set":(x.c||"r");(g[k]=g[k]||[]).push(x)});
 const ks=Object.keys(g).sort((a,b)=>Math.max(...g[b].map(x=>x.sc))-Math.max(...g[a].map(x=>x.sc))||CAT.indexOf(a)-CAT.indexOf(b));
 return`<div class="dn">${esc(t("ds_n",{n:r.length}))}</div>`+ks.map(k=>`<h4>${esc(k==="_set"?t("ds_set"):t("st_cat_"+k))}</h4>`+g[k].sort((a,b)=>b.sc-a.sc).map(x=>x.k==="set"?`<div class="dr hs" onclick="dsSet('${x.key}')"><span>${x.ico}</span><div><b>${esc(x.title)}</b><small>${esc(x.sum)}</small></div></div>`:`<div class="dr hs" onclick="dsOpen('${x.h.id}')"><span>${x.ico}</span><div><b>${esc(x.title)}</b><small>${esc(x.sum)}</small>${x.path?`<small class="pa">${esc(x.path)}</small>`:""}</div></div>`).join("")).join("")}
function run(v){const w=$("drw");if(!w)return;const dl=w.querySelector(".dl"),b=w.querySelector(".dsb");if(!dl)return;const q=String(v||"").trim();if(b)b.classList.toggle("on",!!v);
 if(q.length<3){if(dl.dataset.s==="1"){dl.innerHTML=MENUH;dl.dataset.s="0";dl.scrollTop=0}return}
 dl.dataset.s="1";dl.innerHTML=html(q);dl.scrollTop=0}
function install(){const w=$("drw");if(!w||w.querySelector(".dsb"))return;const dl=w.querySelector(".dl");if(!dl)return;MENUH=dl.innerHTML;dl.dataset.s="0";
 const b=document.createElement("div");b.className="dsb";b.innerHTML=`<input type="search" id="dsq" placeholder="${esc(t("st_search"))}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search"><button type="button" class="dsx" aria-label="${esc(t("ds_clear"))}">✕</button>`;w.insertBefore(b,w.firstChild);
 const q=b.querySelector("input");q.addEventListener("input",()=>run(q.value));b.querySelector(".dsx").addEventListener("click",()=>{q.value="";run("");q.focus()})}
{const _o=window.drawerOpen;if(typeof _o==="function")window.drawerOpen=function(){const r=_o.apply(this,arguments);try{install()}catch(e){}return r}}
function dsOpen(id){if(typeof drawerClose==="function")drawerClose();DS.id=id;V.pg="hlpd";V.scr="setpg";V.sub=null;render();$("main").scrollTop=0}
function dsSet(k){drawerPage(k)}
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
Object.assign(window,{dsOpen,dsSet,dsFeat,dsPage,dsNew});
if(typeof HA!=="undefined"){const o={id:"dsearch",c:"r",act:null,fr:["Rechercher depuis le menu ☰","recherche menu burger aide réglages rubrique résultat taper lettres","Le menu ☰ s'ouvre sur le menu complet (vos voyages, tous les réglages). Tout en haut, la barre de recherche : dès 3 lettres, les résultats apparaissent dessous et s'affinent à chaque lettre. Ils sont classés par rubrique, avec un résumé et l'endroit où trouver la fonction. Touchez un résultat pour l'ouvrir en grand ; le bouton en bas mène directement à la fonction ou au réglage. Videz la barre (✕) pour retrouver le menu.","Menu ☰ › barre de recherche"],en:["Search from the ☰ menu","search menu burger help settings section result type letters","The ☰ menu opens on the full menu (your trips, all settings). At the very top, the search bar: from 3 letters, results appear below and narrow down with each letter. They are grouped by section, with a summary and where to find the feature. Tap a result to open it in full; the button at the bottom goes straight to the feature or setting. Clear the bar (✕) to get the menu back.","☰ menu › search bar"]};const i=HA.findIndex(x=>x.id===o.id);if(i>=0)HA[i]=o;else HA.push(o)}
})();
