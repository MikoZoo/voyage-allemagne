/* 0.9.115 - 1) Aujourd'hui : toucher la carte de progression (« 2/4 étapes faites ») ouvre la liste des étapes de la journée ; toucher une étape la marque faite ou la remet à faire (revenir en arrière). 2) Formulaire d'une étape : case « Lieu identique au titre », cochée par défaut pour une nouvelle étape (et pour une étape dont le lieu est déjà le titre) : le lieu se recopie en même temps que le titre ; décocher permet d'écrire un lieu différent. */
addStrings({fr:{td_undo_t:"Étapes de la journée",td_undo_n:"Touchez une étape pour la marquer faite ou la remettre à faire.",sf_same:"Lieu identique au titre"},en:{td_undo_t:"Steps of the day",td_undo_n:"Tap a step to mark it done or put it back to do.",sf_same:"Place same as title"}});
(function(){
const dayShown=tr=>status(tr).k===""?todayIdx(tr):curDay(tr);
function tdUndo(){const tr=TR();if(!tr)return;const i=dayShown(tr),d=tr.days[i],me=myIdx(tr);d.s=d.s||[];
 const L=d.s.map((o,k)=>({o,k})).filter(x=>mineOnly(tr,x.o,me)),dn=L.filter(x=>x.o.ok).length;
 sheet('<h3>'+esc(t("td_undo_t"))+' · '+esc(t("p_done",{a:dn,b:L.length}))+'</h3><p class="note" style="text-align:start">'+esc(t("td_undo_n"))+'</p><div class="card" style="padding:4px 12px">'+
  (L.length?L.map(x=>'<div class="st '+(x.o.ok?"ok":"")+'"><button type="button" class="ck" onclick="tdUndoTog('+i+','+x.k+')">'+(x.o.ok?"✓":"")+'</button><div class="sx" onclick="tdUndoTog('+i+','+x.k+')"><b>'+(x.o.time?esc(x.o.time)+" · ":"")+esc(x.o.t)+'</b></div></div>').join(""):'<p class="note">'+esc(t("p_none"))+'</p>')+
  '</div><button class="btn" onclick="closeSheet()">'+esc(t("pp_done"))+'</button>')}
function tdUndoTog(i,k){const o=((TR().days[i]||{}).s||[])[k];if(!o)return;o.ok=!o.ok;persist();tdUndo()}
Object.assign(window,{tdUndo,tdUndoTog});
function deco(){if(V.scr!=="trip"||V.sub!=="today")return;const m=$("main");if(!m)return;
 const c=[...m.querySelectorAll(".card")].find(x=>x.querySelector(".bar")&&!x.dataset.ud);if(!c)return;c.dataset.ud="1";c.classList.add("tap");c.onclick=()=>tdUndo();
 const sm=c.querySelectorAll("small"),l=sm[sm.length-1];if(l)l.insertAdjacentText("beforeend"," ↺")}
{const _r=render;render=function(){const x=_r.apply(this,arguments);try{deco()}catch(e){}return x}}
const _sf=window.stForm;
if(typeof _sf==="function")window.stForm=function(i,k){const r=_sf.apply(this,arguments);
 try{const tit=$("sf2"),pl=$("sf3");if(!tit||!pl||$("sfsame"))return r;const tr=TR(),o=k>=0?((tr.days[i]||{}).s||[])[k]||{}:{},same=k<0||(!!o.q&&o.q===o.t);
  const lb=document.createElement("label");lb.className="tmc";lb.style.margin="6px 16px";lb.innerHTML='<input type="checkbox" id="sfsame"> '+esc(t("sf_same"));pl.insertAdjacentElement("afterend",lb);
  const cb=$("sfsame");cb.checked=same;
  const sync=()=>{if(cb.checked){pl.value=tit.value;pl.readOnly=true;pl.style.opacity=".6"}else{pl.readOnly=false;pl.style.opacity=""}};
  tit.addEventListener("input",()=>{if(cb.checked)pl.value=tit.value});cb.addEventListener("change",()=>{sync();if(!cb.checked)pl.focus()});sync()}catch(e){}return r};
})();
