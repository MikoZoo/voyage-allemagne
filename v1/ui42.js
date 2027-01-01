/* 0.9.88 - « Checklist du jour » : petite corbeille 🗑 à droite de « + Ajouter » (ou appui long sur une ligne) pour supprimer une ou plusieurs lignes ; la liste est celle du voyage, identique tous les jours, cases cochées propres à chaque jour ; « Rétablir la liste d'origine ». */
addStrings({fr:{c6_t:"Checklist du jour",c6_add:"Ajouter",c6_new:"Nouvelle ligne",c6_edit:"Modifier la ligne (vide = supprimer)",c6_tr:"Supprimer des lignes",c6_del:"🗑 Supprimer ({n})",c6_q:"Supprimer {n} ligne(s) de la checklist, pour tous les jours du voyage ?",c6_reset:"↺ Rétablir la liste d'origine",c6_rq:"Rétablir la liste d'origine pour tous les jours du voyage ? Vos ajouts, modifications et suppressions seront perdus.",c6_d1:"Vérifier les horaires du jour",c6_d2:"Réservations confirmées",c6_d3:"Batterie téléphone chargée"},en:{c6_t:"Today's checklist",c6_add:"Add",c6_new:"New line",c6_edit:"Edit the line (empty = delete)",c6_tr:"Delete lines",c6_del:"🗑 Delete ({n})",c6_q:"Delete {n} checklist line(s), for all days of the trip?",c6_reset:"↺ Restore the original list",c6_rq:"Restore the original list for all days of the trip? Your additions, edits and deletions will be lost.",c6_d1:"Check today's schedule",c6_d2:"Bookings confirmed",c6_d3:"Phone battery charged"}});
(function(){
{const s=document.createElement("style");s.textContent=".ckl .c6h{display:flex;align-items:center;justify-content:space-between;padding-bottom:8px;border-bottom:1px solid var(--ln)}.ckl .c6h b{font-size:1.1rem}.ckl .c6r{display:flex;align-items:center;gap:14px;padding:12px 0;border-bottom:1px solid var(--ln);user-select:none;-webkit-user-select:none}.ckl .c6r .ck{flex:none;width:34px;height:34px}.ckl .c6r span{flex:1;font-size:1.05rem}.ckl .c6r.ok span{text-decoration:line-through;color:var(--mut)}.ckl .c6r .ck.sel{border-color:#dc2626}.ckl .c6r .ck.sel.on{background:#dc2626;border-color:#dc2626;color:#fff}.ckl .c6f{display:flex;align-items:center;justify-content:space-between;padding-top:6px}.ckl .c6a{border:0;background:none;color:var(--g2);font-weight:700;font-size:1.05rem;padding:10px 0}.ckl .c6t{border:0;background:none;font-size:22px;padding:8px 6px;opacity:.8}.ckl .c6d{border:0;background:#dc2626;color:#fff;border-radius:10px;padding:9px 14px;font-weight:700;font-size:14px}.ckl .c6z{display:block;border:0;background:none;color:var(--mut);font-size:12px;padding:4px 0 0}";document.head.appendChild(s)}
const DEF=()=>[1,2,3].map(n=>t("c6_d"+n));
let LD=null,LT=null,LP=false;
const DAY=tr=>{try{return(V.sub==="today"&&status(tr).k==="")?todayIdx(tr):curDay(tr)}catch(e){return 0}};
const CK=tr=>{if(!tr.ckl||!Array.isArray(tr.ckl.i))tr.ckl={i:[],d:{},n:0};return tr.ckl};
function seed(tr,card){const c=CK(tr);if(c.n)return;const seen=new Set(),out=[];
 card.querySelectorAll("*").forEach(e=>{if(e.children.length)return;const x=(e.textContent||"").replace(/\s+/g," ").trim();if(!x)return;
  if(/check-?list/i.test(x)||/^\d+\s*\/\s*\d+$/.test(x)||/^\+?\s*ajouter$/i.test(x)||/^[\p{Extended_Pictographic}\s✓✔]+$/u.test(x)||/^\+/.test(x)&&/ajouter/i.test(x))return;
  const k=x.toLowerCase();if(seen.has(k))return;seen.add(k);out.push(x)});
 const L=out.length?out:DEF();c.i=L.map(x=>({id:uid(),t:x}));c.n=1}
function html(tr){const c=CK(tr),di=DAY(tr),dn=new Set((c.d&&c.d[di])||[]),tot=c.i.length,nd=c.i.filter(x=>dn.has(x.id)).length;
 const rows=c.i.map(x=>{const on=dn.has(x.id),sl=LD&&LD.has(x.id);
  return LD?`<div class="c6r" onclick="c6Sel('${x.id}')"><button type="button" class="ck sel ${sl?"on":""}">${sl?"✓":""}</button><span>${esc(x.t)}</span></div>`
  :`<div class="c6r ${on?"ok":""}" data-id="${x.id}"><button type="button" class="ck" onclick="c6Tog('${x.id}')">${on?"✓":""}</button><span onclick="c6Edit('${x.id}')">${esc(x.t)}</span></div>`}).join("");
 const foot=LD?`<div class="c6f"><button type="button" class="c6d" onclick="c6Go()">${esc(t("c6_del",{n:LD.size}))}</button><button type="button" class="c6a" onclick="c6End()">${esc(t("cancel"))}</button></div>`
  :`<div class="c6f"><button type="button" class="c6a" onclick="c6Add()">+ ${esc(t("c6_add"))}</button><button type="button" class="c6t" aria-label="${esc(t("c6_tr"))}" onclick="c6Mode()">🗑</button></div><button type="button" class="c6z" onclick="c6Reset()">${esc(t("c6_reset"))}</button>`;
 return`<div class="c6h"><b>✅ ${esc(t("c6_t"))}</b><small>${nd}/${tot}</small></div>`+rows+foot}
function findCard(){const m=$("main");if(!m)return null;const w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){if(!/check-?list du jour|today'?s checklist/i.test(n.nodeValue))continue;let e=n.parentElement;
  while(e&&e!==m&&!/ajouter|add/i.test(e.textContent))e=e.parentElement;if(e&&e!==m&&!e.dataset.ckl)return e}return null}
function bind(card){card.querySelectorAll(".c6r[data-id]").forEach(r=>{const id=r.dataset.id;
   r.addEventListener("pointerdown",e=>{LP=false;clearTimeout(LT);LT=setTimeout(()=>{LP=true;LD=new Set([id]);refresh()},550)});
   ["pointerup","pointerleave","pointercancel","pointermove"].forEach(ev=>r.addEventListener(ev,()=>clearTimeout(LT)))})}
function refresh(){const tr=TR(),card=document.querySelector(".ckl[data-ckl]");if(!tr||!card){render();return}const m=$("main"),y=m?m.scrollTop:0;
 card.innerHTML=html(tr);bind(card);if(m){m.scrollTop=y;requestAnimationFrame(()=>{m.scrollTop=y})}}
function decorate(){try{const tr=TR();if(!tr||V.scr!=="trip")return;const card=findCard();if(!card)return;seed(tr,card);
  card.removeAttribute("onclick");card.classList.remove("tap");card.classList.add("ckl");card.dataset.ckl="1";card.innerHTML=html(tr);bind(card);
  card.addEventListener("click",e=>{if(LP){e.stopPropagation();e.preventDefault();LP=false}},true)}catch(e){}}
const _r=render;render=function(){const x=_r.apply(this,arguments);decorate();return x};
const W=window;
W.c6Tog=id=>{const tr=TR(),c=CK(tr),di=DAY(tr),a=new Set(c.d[di]||[]);if(a.has(id))a.delete(id);else a.add(id);c.d[di]=[...a];save();refresh()};
W.c6Add=()=>{const v=prompt(t("c6_new"));if(v&&v.trim()){CK(TR()).i.push({id:uid(),t:v.trim()});save();refresh()}};
W.c6Edit=id=>{const c=CK(TR()),x=c.i.find(o=>o.id===id);if(!x)return;const v=prompt(t("c6_edit"),x.t);if(v===null)return;if(v.trim())x.t=v.trim();else c.i=c.i.filter(o=>o.id!==id);save();refresh()};
W.c6Mode=()=>{LD=new Set();refresh()};
W.c6Sel=id=>{if(!LD)return;if(LD.has(id))LD.delete(id);else LD.add(id);refresh()};
W.c6End=()=>{LD=null;refresh()};
W.c6Go=()=>{if(!LD)return;const n=LD.size;if(!n){LD=null;refresh();return}if(!confirm(t("c6_q",{n})))return;const c=CK(TR());c.i=c.i.filter(o=>!LD.has(o.id));LD=null;save();refresh()};
W.c6Reset=()=>{if(!confirm(t("c6_rq")))return;const tr=TR(),c=CK(tr);c.i=DEF().map(x=>({id:uid(),t:x}));c.d={};LD=null;save();refresh()};
if(typeof HA!=="undefined"){const o={id:"c6chk",c:"p",act:null,fr:["Checklist du jour : supprimer des lignes","checklist du jour corbeille supprimer effacer lignes ajouter rétablir origine appui long","Dans « Checklist du jour », une petite corbeille 🗑 se trouve à droite de « + Ajouter » (un appui long sur une ligne marche aussi). Des cases rouges apparaissent : cochez une ou plusieurs lignes, puis « Supprimer (n) ». « Annuler » laisse la liste intacte.\nLa liste est celle du voyage : une ligne ajoutée, modifiée ou supprimée l'est pour tous les jours. Les cases cochées, elles, restent propres à chaque jour. « Rétablir la liste d'origine » remet les 3 lignes de départ.\nToucher le texte d'une ligne permet de la modifier (texte vide = supprimer).","Voyage › Aujourd'hui › Checklist du jour"],en:["Today's checklist: delete lines","today checklist trash delete lines add restore original long press","In “Today's checklist”, a small trash can 🗑 sits to the right of “+ Add” (a long press on a line works too). Red boxes appear: tick one or several lines, then “Delete (n)”. “Cancel” leaves the list untouched.\nThe list belongs to the trip: a line added, edited or deleted is changed for all days. Ticks stay specific to each day. “Restore the original list” brings back the 3 starting lines.\nTap a line's text to edit it (empty text = delete).","Trip › Today › Today's checklist"]};const i=HA.findIndex(h=>h.id===o.id);if(i>=0)HA[i]=o;else HA.push(o)}
})();
