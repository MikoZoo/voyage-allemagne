/* 0.9.86 - Listes (Valise, À faire…) : petite corbeille 🗑 à droite de « + Ajouter » pour supprimer une ou plusieurs lignes d'un coup ; « Rétablir la liste d'origine ». La liste est celle du voyage : elle est identique tous les jours. */
addStrings({fr:{x5_tr:"Supprimer des lignes",x5_del:"🗑 Supprimer ({n})",x5_q:"Supprimer {n} ligne(s) ?",x5_reset:"↺ Rétablir la liste d'origine",x5_resetq:"Rétablir la liste d'origine ? Vos ajouts, modifications et suppressions de cette liste seront perdus."},en:{x5_tr:"Delete lines",x5_del:"🗑 Delete ({n})",x5_q:"Delete {n} line(s)?",x5_reset:"↺ Restore the original list",x5_resetq:"Restore the original list? Your additions, edits and deletions in this list will be lost."}});
(function(){
{const s=document.createElement("style");s.textContent=".lab{display:flex;align-items:center;justify-content:space-between}.ltr{border:0;background:none;font-size:20px;padding:8px 6px 0;opacity:.75}.ldd{border:0;background:#dc2626;color:#fff;border-radius:10px;padding:8px 14px;font-weight:700;margin-top:6px;font-size:14px}.ck.lsel{border-color:#dc2626}.ck.lsel.on{background:#dc2626;border-color:#dc2626;color:#fff}";document.head.appendChild(s)}
let LD=null;
const _v=vList;
vList=function(tr,kind){let h=_v(tr,kind);
 h=h.replace(/<button class="la" onclick="lAdd\('(\w+)',(\d+)\)">([^<]*)<\/button>/g,(m,k,c)=>{
  if(LD&&LD.k===k&&LD.c===+c)return`<div class="lab"><button class="ldd" onclick="lDelGo()">${esc(t("x5_del",{n:LD.s.size}))}</button><button class="la" onclick="lDelEnd()">${esc(t("cancel"))}</button></div>`;
  return`<div class="lab">${m}<button class="ltr" aria-label="${esc(t("x5_tr"))}" onclick="lDelMode('${k}',${c})">🗑</button></div>`});
 if(LD){const re=new RegExp(`<button class="ck" onclick="lTog\\('${LD.k}',${LD.c},(\\d+)\\)">[^<]*</button><span onclick="lEdit\\('${LD.k}',${LD.c},\\d+\\)">`,"g");
  h=h.replace(re,(m,i)=>`<button class="ck lsel ${LD.s.has(+i)?"on":""}" onclick="lSel(${i})">${LD.s.has(+i)?"✓":""}</button><span onclick="lSel(${i})">`)}
 return h+`<button class="btn alt" onclick="lReset('${kind}')">${esc(t("x5_reset"))}</button>`};
window.lDelMode=(k,c)=>{LD={k,c:+c,s:new Set()};render()};
window.lSel=i=>{if(!LD)return;if(LD.s.has(i))LD.s.delete(i);else LD.s.add(i);render()};
window.lDelEnd=()=>{LD=null;render()};
window.lDelGo=()=>{if(!LD)return;const n=LD.s.size;if(!n){LD=null;render();return}
 if(!confirm(t("x5_q",{n})))return;const a=LL(LD.k)[LD.c];a.i=a.i.filter((x,i)=>!LD.s.has(i));LD=null;persist()};
window.lReset=k=>{if(!confirm(t("x5_resetq")))return;LD=null;TR()[k]=defList(k);persist()};
if(typeof HA!=="undefined"){const o={id:"listdel",c:"p",act:null,fr:["Listes : supprimer plusieurs lignes","liste valise à faire courses supprimer corbeille effacer plusieurs lignes rétablir origine","Sous chaque liste (Valise, À faire…), une petite corbeille 🗑 se trouve à droite de « + Ajouter ». Touchez-la : des cases rouges apparaissent devant les lignes. Cochez celles à retirer puis « Supprimer (n) » ; « Annuler » laisse la liste intacte.\nLa liste appartient au voyage : elle est la même tous les jours. « Rétablir la liste d'origine » remet la liste de départ (vos ajouts et suppressions sont perdus, après confirmation).\nVous pouvez toujours toucher une ligne pour la modifier, ou vider son texte pour la supprimer.","Voyage › Valise / À faire"],en:["Lists: delete several lines","list packing to do shopping delete trash several lines restore original","Under each list (Packing, To do…), a small trash can 🗑 sits to the right of “+ Add”. Tap it: red boxes appear in front of the lines. Tick the ones to remove, then “Delete (n)”; “Cancel” leaves the list untouched.\nThe list belongs to the trip: it is the same every day. “Restore the original list” brings back the starting list (your additions and deletions are lost, after confirmation).\nYou can still tap a line to edit it, or empty its text to delete it.","Trip › Packing / To do"]};const i=HA.findIndex(h=>h.id===o.id);if(i>=0)HA[i]=o;else HA.push(o)}
})();
