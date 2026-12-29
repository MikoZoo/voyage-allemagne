/* 0.9.26 - historique « qui a modifié quoi » (voyages à plusieurs) et lien de lecture seule (pour que la famille suive le voyage sans rien modifier par erreur). */
addStrings({
fr:{f_act:"Activité",act_none:"Aucune modification enregistrée pour l'instant.",act_n:"Seules les modifications faites depuis cette version sont listées. Les 80 dernières sont gardées.",act_d:"Programme J{n}",act_e:"Dépenses",act_t:"Billets",act_k:"Tâches",act_p:"Valises",act_r:"Réservations",act_b:"Budget",act_m:"Infos du voyage",ro_t:"👁 Lecture seule",ro_link:"Lien en lecture seule",ro_note:"Pour la famille : ils voient le voyage sans pouvoir le modifier par erreur. Ce n'est pas un verrou de sécurité : quiconque a le lien normal peut modifier.",ro_exit:"Quitter la lecture seule",ro_on:"Cet appareil est en lecture seule.",ro_blocked:"Lecture seule : modification impossible."},
en:{f_act:"Activity",act_none:"No changes recorded yet.",act_n:"Only changes made since this version are listed. The last 80 are kept.",act_d:"Itinerary D{n}",act_e:"Expenses",act_t:"Tickets",act_k:"Tasks",act_p:"Packing",act_r:"Bookings",act_b:"Budget",act_m:"Trip info",ro_t:"👁 Read only",ro_link:"Read-only link",ro_note:"For family: they see the trip without being able to change it by mistake. It is not a security lock: anyone with the normal link can edit.",ro_exit:"Leave read-only mode",ro_on:"This device is read-only.",ro_blocked:"Read only: cannot edit."}});
(function(){
let BOOT=0;const RO=()=>LS.get("ro",0),LC={},LAB={d:"act_d",e:"act_e",t:"act_t",k:"act_k",p:"act_p",r:"act_r",b:"act_b",m:"act_m"};
function clean(k,x){if(!x||typeof x!=="object")return JSON.stringify(x);const c=Array.isArray(x)?x.map(o=>o&&typeof o==="object"?Object.assign({},o):o):Object.assign({},x);
 if(k[0]==="d"){delete c.wac;delete c.kmp}else if(k[0]==="m"){delete c.log;delete c.wll;delete c.wllq}else if(k[0]==="t"&&Array.isArray(c))c.forEach(o=>{if(o)delete o.up});return JSON.stringify(c)}
function logHook(){if(!ST.trips.length)return;const u=units(),grp=tr=>(tr.md||"joint")!=="solo"&&tr.people.length>1;let ch=false;
 for(const k in u){const raw=JSON.stringify(u[k]),c=clean(k,u[k]);if(LC[k]===undefined){LC[k]=c;if(!BOOT||k[0]==="d"||k[0]==="m")continue}else if(LC[k]===c)continue;
  const synced=SY.on&&SYN[k]!==undefined&&raw===SYN[k];LC[k]=c;if(synced)continue;
  const p=k.split("_"),tr=ST.trips.find(x=>x.id===p[1]);if(!tr||!grp(tr))continue;const me=myIdx(tr),n=me!=null?tr.people[me]:"?",ty=k[0],d=ty==="d"?+p[2]:null,L=tr.log=tr.log||[],l=L[L.length-1],now=Date.now();
  if(l&&l.n===n&&l.k===ty&&l.d===d&&now-l.ts<12e4)l.ts=now;else{L.push({id:uid(),ts:now,n,k:ty,d});while(L.length>80)L.shift()}ch=true}
 BOOT=1;if(ch)saveLocal()}
HK.save.unshift(logHook);HK.boot.push(logHook);
function vAct(tr){const L=(tr.log||[]).slice().reverse(),fm=ts=>new Date(ts).toLocaleString(LANG,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});
 return`<p class="note">${t("act_n")}</p>`+(L.length?L.map(e=>`<div class="card"><b>${esc(e.n)}</b> · ${esc(t(LAB[e.k]||"act_m",{n:(e.d||0)+1}))}<br><small style="color:var(--mut)">${esc(fm(e.ts))}</small></div>`).join(""):`<p class="note">${t("act_none")}</p>`)}
MOD.act={name:"f_act",view:vAct};const fa=tr=>(tr.md||"joint")!=="solo"&&tr.people.length>1;FEAT[0].push(["🕘","f_act","0.9.26","act",fa]);FEAT[1].push(["🕘","f_act","0.9.26","act",fa]);FEAT[2].push(["🕘","f_act","0.9.26","act",fa]);if(typeof FSEG!=="undefined")FSEG.act=1;
const s=document.createElement("style");s.textContent=".ro .btn:not(.keep),.ro .ck,.ro .go+.la,.ro .st .ck{display:none!important}.ro #main::before{content:attr(data-ro);display:block;text-align:center;font-size:12px;font-weight:700;padding:6px;background:#fef3c7;color:#92400e}";document.head.appendChild(s);
function roApply(){document.documentElement.classList.toggle("ro",!!RO());const m=$("main");if(m)m.dataset.ro=t("ro_t")}
roApply();
{const _f=window.fetch;window.fetch=function(u,o){if(RO()&&o&&/^(PUT|DELETE|PATCH|POST)$/i.test(o.method||"")&&/firebase/i.test(String(u)))return Promise.resolve(new Response("null",{status:200}));return _f.apply(this,arguments)}}
{const _s=sheet;sheet=function(h){if(RO()&&/<(input|textarea|select)/i.test(h)){toast(t("ro_blocked"));return}return _s.apply(this,arguments)}}
{const _p=window.prompt;window.prompt=function(){if(RO()){toast(t("ro_blocked"));return null}return _p.apply(this,arguments)}}
{const _j=syJoin;syJoin=function(tok){let ro=0;try{ro=JSON.parse(atob(decodeURIComponent(tok))).ro?1:0}catch(e){}const r=_j.apply(this,arguments);if(r&&ro){LS.set("ro",1);roApply()}return r}}
{const _r=render;render=function(){const x=_r.apply(this,arguments);roApply();return x}}
async function roInvite(){const c=SYC();if(!c)return;const link=location.origin+location.pathname+"#s="+encodeURIComponent(btoa(JSON.stringify({u:c.u,c:c.c,ro:1})));
 if(navigator.share){try{await navigator.share({title:t("app"),url:link});return}catch(e){}}if(navigator.clipboard){try{await navigator.clipboard.writeText(link);toast(t("sy_copied"));return}catch(e){}}prompt(t("sy_copied"),link)}
function roExit(){LS.set("ro",0);roApply();render()}
HK.set.push(()=>RO()?`<div class="card"><b>${t("ro_t")}</b><p class="note" style="text-align:start">${t("ro_on")}</p><button class="btn alt keep" onclick="roExit()">${t("ro_exit")}</button></div>`:(SYC()?`<button class="btn alt" onclick="roInvite()">${t("ro_link")}</button><p class="note" style="text-align:start">${t("ro_note")}</p>`:""));
window.roInvite=roInvite;window.roExit=roExit})();
