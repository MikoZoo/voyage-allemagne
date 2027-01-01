/* 0.9.105 - la tuile « Outils voyage » est supprimée : les tuiles Traducteur, À savoir, Météo et plan B, Assistant IA et Rechercher sont de nouveau visibles directement, comme avant. */
(function(){
const K=["tl","guide","wx","ai","search"],ky=e=>{const x=(e.getAttribute("onclick")||"").match(/openSub\('(\w+)'\)/);return x?x[1]:""};
function clean(){const m=$("main");if(!m)return;m.querySelectorAll(".grid").forEach(g=>{g.dataset.tg="1";[...g.children].forEach(e=>{if(e.classList.contains("big")&&/🧰/.test(e.textContent))e.remove();else if(e.style.display==="none"&&K.indexOf(ky(e))>=0)e.style.display=""})})}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{clean()}catch(e){}return x};
if(window.MutationObserver){const m=$("main");if(m)new MutationObserver(()=>{try{clean()}catch(e){}}).observe(m,{childList:true})}
try{clean()}catch(e){}
})();
