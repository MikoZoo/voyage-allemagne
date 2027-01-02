/* 0.9.117 - Ligne des jours (Programme, Carte, Météo…) : la zone qui fait défiler les jours est plus haute (la ligne elle-même + environ 18 px au-dessus et en dessous). Un geste qui démarre dans cette zone fait défiler les jours et ne déclenche plus le glissement de page. */
(function(){
const s=document.createElement("style");s.textContent=".chips{padding-top:.8rem!important;padding-bottom:.5rem!important}";document.head.appendChild(s);
let G=null;
function zone(e){const c=document.querySelector("#main .chips");if(!c||!e.touches||e.touches.length!==1)return null;const r=c.getBoundingClientRect(),y=e.touches[0].clientY;if(r.height<1)return null;return(y>=r.top-18&&y<=r.bottom+18)?c:null}
window.addEventListener("touchstart",e=>{G=null;const sh=document.getElementById("sheet");if(sh&&sh.classList.contains("on"))return;if(document.getElementById("tded")||document.getElementById("mfull"))return;const c=zone(e);if(!c)return;const t=e.touches[0];G={c,x:t.clientX,sl:c.scrollLeft,inside:!!(e.target.closest&&e.target.closest(".chips"))};e.stopImmediatePropagation()},{capture:true,passive:true});
window.addEventListener("touchmove",e=>{if(!G)return;e.stopImmediatePropagation();const dx=e.touches[0].clientX-G.x;if(!G.inside&&Math.abs(dx)>4)G.c.scrollLeft=G.sl-dx},{capture:true,passive:true});
["touchend","touchcancel"].forEach(n=>window.addEventListener(n,e=>{if(G){e.stopImmediatePropagation();G=null}},{capture:true,passive:true}));
})();
