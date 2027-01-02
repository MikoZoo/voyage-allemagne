/* 0.9.116 - Écran d'un voyage : les trois boutons Avant / Pendant / Après se touchent seulement. Un geste qui démarre sur ces boutons ne déclenche plus aucun glissement de page ; le glissement reste actif sur les tuiles en dessous et le défilement des jours au-dessus n'est pas touché. */
(function(){
let blk=false;
const onSeg=e=>{const t=e.target;if(!t||!t.closest||V.scr!=="trip"||V.sub)return false;const s=t.closest(".seg");if(!s)return false;const b=s.querySelector("button");return !!b&&/V\.seg=/.test(b.getAttribute("onclick")||"")};
window.addEventListener("touchstart",e=>{blk=onSeg(e);if(blk)e.stopImmediatePropagation()},{capture:true,passive:true});
["touchmove","touchend","touchcancel"].forEach(n=>window.addEventListener(n,e=>{if(!blk)return;e.stopImmediatePropagation();if(n!=="touchmove")blk=false},{capture:true,passive:true}));
})();
