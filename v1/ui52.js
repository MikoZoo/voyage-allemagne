/* 0.9.110 - 1) Programme : toucher une étape qui a un lieu ouvre le choix d'itinéraire (depuis ma position, depuis l'étape précédente, depuis un autre lieu, voir sur la carte), comme l'ancienne boussole ; la boussole est remplacée par un crayon ✏️ qui ouvre la modification complète de l'étape. Une étape sans lieu s'ouvre directement en modification. 2) Lieux : si la carte du jour a déjà repéré ce lieu, « Voir sur la carte » réutilise exactement la même position, sans nouvelle recherche. */
(function(){
const s=document.createElement("style");s.textContent=".st .ed{flex:none;border:0;background:none;font-size:20px;line-height:1;padding:8px 4px}";document.head.appendChild(s);
const _s=window.stRow;
if(typeof _s==="function")window.stRow=function(tr,i,o,k){const h=_s.apply(this,arguments);if(!o||!o.q)return h;return h.replace(/<a class="go"[^>]*>[^<]*<\/a>/,'<button type="button" class="ed" aria-label="'+esc(t("p_s_edit"))+'" onclick="stForm('+i+','+k+')">✏️</button>')};
document.addEventListener("click",ev=>{const sx=ev.target.closest&&ev.target.closest(".st .sx");if(!sx)return;const m=(sx.getAttribute("onclick")||"").match(/stForm\((\d+),(\d+)\)/);if(!m)return;const tr=TR();if(!tr)return;const L=(tr.days[+m[1]]||{}).s||[],k=+m[2],o=L[k];if(!o||!o.q||typeof goOpen!=="function")return;
 ev.preventDefault();ev.stopPropagation();const p=k>0?L[k-1]:null;goOpen(o.q,o.t,p&&p.q?{q:p.q,t:p.t}:null)},true);
function known(q){try{const tr=TR();if(!tr)return null;const C=geoC(),cc=tr.cc||"";
 for(let i=0;i<tr.days.length;i++){const L=tr.days[i].s||[];for(const o of L){if(!o.q||nz(o.q)!==nz(q))continue;if(Array.isArray(o.ll)&&o.llq===o.q)return o.ll;if(typeof mapQ==="function"){const h=C[geoKey(mapQ(tr,i,o),cc)];if(Array.isArray(h))return h}}}
 const h=C[geoKey(q,cc)];if(Array.isArray(h))return h}catch(e){}return null}
const _g=window.geo2;
if(typeof _g==="function")window.geo2=async function(q,cc){const k=known(q);if(k)return k;return _g.apply(this,arguments)};
})();
