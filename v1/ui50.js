/* 0.9.108 - 1) « Voir sur la carte » d'une étape : si le lieu n'est pas trouvé tel quel, l'appli réutilise la position déjà trouvée par la carte du jour (même lieu, avec la ville de la journée) puis réessaie avec la ville. 2) La page derrière une fenêtre (choix d'itinéraire, modification d'une étape…) garde sa position : elle est remise à sa place à l'ouverture et à la fermeture. */
(function(){
const sl=ms=>new Promise(r=>setTimeout(r,ms));
const _g=window.geo2;
if(typeof _g==="function")window.geo2=async function(q,cc){let p=await _g.apply(this,arguments);if(p)return p;
 try{const tr=TR();if(!tr||typeof mapQ!=="function")return null;const c0=cc!=null?cc:(tr.cc||""),cands=[];
  tr.days.forEach((d,i)=>(d.s||[]).forEach(o=>{if(o.q&&nz(o.q)===nz(q)){const m=mapQ(tr,i,o);if(nz(m)!==nz(q)&&cands.indexOf(m)<0)cands.push(m)}}));
  for(const c of cands){const h=geoC()[geoKey(c,tr.cc||"")];if(Array.isArray(h))return h}
  for(const c of cands.slice(0,2)){await sl(1100);p=await _g.call(this,c,c0);if(p)return p}
  let z="";try{z=typeof lgZone==="function"?lgZone(tr,curDay(tr)):""}catch(e){}
  if(z&&nz(q).indexOf(nz(z))<0){await sl(1100);p=await _g.call(this,q+", "+z,c0);if(p)return p}
 }catch(e){}return null};
const key=()=>[V.scr,V.tid,V.sub,V.seg,V.pd,V.pg].join("|");
let Y=0,K="";
const _s=sheet,_c=closeSheet;
sheet=function(){const m=$("main"),sh=$("sheet");if(m&&sh&&!sh.classList.contains("on")){Y=m.scrollTop;K=key()}const r=_s.apply(this,arguments);
 if(m&&sh){const k=K,y=Y,fix=()=>{if(sh.classList.contains("on")&&k&&key()===k&&Math.abs(m.scrollTop-y)>1)m.scrollTop=y};requestAnimationFrame(fix);setTimeout(fix,150);setTimeout(fix,450)}return r};
closeSheet=function(){const sh=$("sheet"),was=sh&&sh.classList.contains("on"),k=K,y=Y;const r=_c.apply(this,arguments);const m=$("main");
 if(was&&k&&m){const fix=()=>{if(!sh.classList.contains("on")&&key()===k&&Math.abs(m.scrollTop-y)>1)m.scrollTop=y};setTimeout(fix,0);setTimeout(fix,200)}return r};
})();
