/* 0.9.83 - Ajouter une dépense, plus simple : montant + devise (liste de choix) + calculette sur une ligne ; catégorie en icônes seulement (la liste en double disparaît) ; description facultative (à défaut, le nom de la catégorie) ; « Payé par » et « Partagé entre » directement visibles ; le jour devient une ligne « 📅 jeudi 1 janvier · J3 » qu'on touche pour changer ; note en petit lien « + Note » ; « Plus d'options » supprimé. */
addStrings({fr:{x2_desc:"Description (facultatif)",x2_c1:"Vos devises",x2_c2:"Toutes les devises",x2_note:"+ Note",x2_cur:"Devise"},en:{x2_desc:"Description (optional)",x2_c1:"Your currencies",x2_c2:"All currencies",x2_note:"+ Note",x2_cur:"Currency"}});
(function(){
const s=document.createElement("style");s.textContent=".x2r{display:flex;gap:8px;align-items:stretch;margin:12px 16px 0}.x2r .in{margin:0!important;flex:1 1 auto;min-width:0;width:auto!important;max-width:none!important}.x2cur{flex:0 0 auto;max-width:40%;min-width:88px;border:1px solid var(--ln);background:var(--ln);color:inherit;border-radius:14px;padding:0 10px;font:inherit;font-size:1.05rem;font-weight:800;text-overflow:ellipsis}.x2calc{flex:0 0 auto;margin:0!important;width:52px;padding:0!important;font-size:1.4rem}.x2d{position:relative;display:flex;align-items:center;justify-content:space-between;margin:10px 16px 0;padding:.8rem 1rem;border-radius:14px;border:1px solid var(--ln);font-size:15px}.x2d small{color:var(--g2);font-weight:700}.x2d select{position:absolute;inset:0;width:100%!important;max-width:none!important;height:100%;opacity:0;margin:0!important}.x2n{display:block;margin:6px 16px 0}.x2note{margin:6px 16px 0!important;width:calc(100% - 2rem)!important}";document.head.appendChild(s);
const names=(()=>{try{return new Intl.DisplayNames([LANG],{type:"currency"})}catch(e){return null}})();
const allCur=()=>{let l;try{l=Intl.supportedValuesOf("currency")}catch(e){l=CUR}return l};
const nm=c=>{try{return names?names.of(c)||"":""}catch(e){return ""}};
function tidy2(id){const w=$("exw");if(!w||w.dataset.t2)return;const a=$("ee2"),cc=$("ee3"),tt=$("ee1"),dd=$("ee4"),kk=$("ee5"),nn=$("ee7");if(!a||!cc||!tt||!dd||!kk||!nn)return;w.dataset.t2=1;
 const tr=TR(),e=id?exL(tr).find(x=>x.id===id):null;
 kk.style.display="none";
 const lbk=kk.previousElementSibling;if(lbk&&lbk.classList.contains("lbl"))lbk.style.display="none";
 const row=document.createElement("div");row.className="x2r";
 const cur0=(cc.value||"").trim().toUpperCase(),my=[ST.set.dcur,ST.set.dcur2,tr.cur,(ST.set.lc||{})[tr.id],e&&e.c,cur0].filter(Boolean).map(x=>String(x).toUpperCase()),mine=[...new Set(my)].filter(okCur);
 const opt=c=>`<option value="${esc(c)}">${esc(c)}${nm(c)?" · "+esc(nm(c)):""}</option>`;
 const sel=document.createElement("select");sel.id="excur";sel.className="x2cur";sel.setAttribute("aria-label",t("x2_cur"));
 sel.innerHTML=`<optgroup label="${esc(t("x2_c1"))}">${mine.map(opt).join("")}</optgroup><optgroup label="${esc(t("x2_c2"))}">${allCur().filter(c=>!mine.includes(c)).map(opt).join("")}</optgroup>`;
 sel.value=cur0&&okCur(cur0)?cur0:mine[0];
 sel.addEventListener("change",()=>{cc.value=sel.value;["input","change"].forEach(n=>cc.dispatchEvent(new Event(n,{bubbles:true})))});
 cc.style.display="none";const ch=$("exchips");if(ch)ch.style.display="none";const lc=cc.previousElementSibling;if(lc&&lc.classList.contains("lbl"))lc.style.display="none";
 const cb=$("excb");if(cb){cb.className="btn alt x2calc";cb.textContent="🧮";cb.setAttribute("aria-label",t("cx_calc"));cb.removeAttribute("style")}
 row.append(a,sel);if(cb)row.append(cb);w.prepend(row);
 tt.placeholder=t("x2_desc");
 const sum=w.querySelector(".exsum"),box=$("exwho");if(sum&&box){sum.style.display="none";box.hidden=false}
 const more=w.querySelector("details.exmore"),dl=document.createElement("div");dl.className="x2d";dl.innerHTML="<span></span><small>✎</small>";dl.append(dd);
 const lab=()=>{const j=+dd.value;if(tr.days[j])dl.firstChild.textContent="📅 "+dfmt(dayDate(tr,j),{weekday:"long",day:"numeric",month:"long"})+" · J"+(j+1)};dd.addEventListener("change",lab);lab();
 const nb=document.createElement("button");nb.type="button";nb.className="la x2n";nb.textContent=t("x2_note");nn.classList.add("x2note");nn.placeholder=t("e_note");
 const shown=!!(nn.value||"").trim();nn.style.display=shown?"":"none";nb.style.display=shown?"none":"";nb.onclick=()=>{nb.style.display="none";nn.style.display="";try{nn.focus()}catch(x){}};
 if(more)more.remove();w.append(dl,nb,nn)}
{const _e=exForm;exForm=function(id){const r=_e.apply(this,arguments);try{tidy2(id)}catch(x){}return r}}
{const _s=exSave;exSave=function(){try{const tt=$("ee1");if(tt&&!tt.value.trim()){const k=(($("ee5")||{}).value)||"other",n=t("c_"+k);tt.value=n.indexOf("c_")===0?t("e_new"):n}}catch(x){}return _s.apply(this,arguments)}}
if(typeof exDay==="function"){const _x=exDay;exDay=function(){const r=_x.apply(this,arguments);const d=$("ee4");if(d)d.dispatchEvent(new Event("change",{bubbles:true}));return r}}
if(typeof HA!=="undefined"){const o={id:"expnew",c:"p",act:null,fr:["Ajouter une dépense","ajouter dépense montant devise catégorie payé par partagé jour note calculette description","Touchez « + Ajouter une dépense » (dans Dépenses ou dans Aujourd'hui). Écrivez le montant ; à droite, la devise (liste de choix : vos devises d'abord, puis toutes) et 🧮 pour une calculette. Choisissez la catégorie en touchant une icône. La description est facultative : sans description, l'appli met le nom de la catégorie.\nPour un voyage à plusieurs, « Payé par » et « Partagé entre » sont visibles : touchez les prénoms (ou « Tous »).\nLa ligne 📅 indique le jour de la dépense ; touchez-la pour en choisir un autre. « + Note » ajoute une note.","Voyage › Dépenses › + Ajouter une dépense"],en:["Add an expense","add expense amount currency category paid by shared day note calculator description","Tap “+ Add an expense” (in Expenses or Today). Type the amount; on the right, the currency (a choice list: your currencies first, then all) and 🧮 for a calculator. Pick the category by tapping an icon. The description is optional: without one, the app uses the category name.\nFor a trip with several people, “Paid by” and “Shared between” are visible: tap the names (or “Everyone”).\nThe 📅 line shows the expense's day; tap it to pick another. “+ Note” adds a note.","Trip › Expenses › + Add an expense"]};const i=HA.findIndex(h=>h.id===o.id);if(i>=0)HA[i]=o;else HA.push(o)}
})();
