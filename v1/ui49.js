/* 0.9.107 - menu ☰ réorganisé par usage, avec des rubriques : Sur la route (navigation Waze / Maps / Plans, devises, localisation), Voyager à plusieurs (mes voyages, synchro, photos), Confort et réglages (langue, apparence, écran de démarrage, goûts, installation), Assistant IA, Données, infos et aide. */
addStrings({fr:{dg1:"Sur la route",dg2:"Voyager à plusieurs",dg3:"Confort et réglages",dg4:"Assistant IA",dg5:"Données, infos et aide"},en:{dg1:"On the road",dg2:"Travelling together",dg3:"Comfort and settings",dg4:"AI assistant",dg5:"Data, info and help"},es:{dg1:"En ruta",dg2:"Viajar en grupo",dg3:"Comodidad y ajustes",dg4:"Asistente IA",dg5:"Datos, info y ayuda"},de:{dg1:"Unterwegs",dg2:"Gemeinsam reisen",dg3:"Komfort und Einstellungen",dg4:"KI-Assistent",dg5:"Daten, Infos und Hilfe"}});
(function(){
const G=[["dg1",["nav","cur","loc"]],["dg2",["trips","sync","photos"]],["dg3",["lang","theme","start","tastes","install"]],["dg4",["ai","aimem"]],["dg5",["bk","legacy","upd","legal","legal2","help"]]];
const ORD=[].concat(...G.map(g=>g[1])),gi=k=>{const i=G.findIndex(g=>g[1].indexOf(k)>=0);return i<0?4:i},ix=k=>{const i=ORD.indexOf(k);return i<0?999:i};
try{const o=MENU.map((m,i)=>[m,i]);o.sort((a,b)=>ix(a[0][0])-ix(b[0][0])||a[1]-b[1]);MENU.splice(0,MENU.length,...o.map(x=>x[0]))}catch(e){}
function decorate(dl){if(!dl||dl.dataset.s==="1"||dl.querySelector(".dgp"))return;const rows=[...dl.querySelectorAll('.dr[onclick^="drawerPage("]')];if(!rows.length)return;const st=t("settings");[...dl.querySelectorAll("h4")].forEach(h=>{if(h.textContent.trim()===st)h.remove()});let last=-1;
 rows.forEach(r=>{const k=((r.getAttribute("onclick")||"").match(/drawerPage\('(\w+)'\)/)||[])[1]||"",g=gi(k);if(g!==last){last=g;const h=document.createElement("h4");h.className="dgp";h.textContent=t(G[g][0]);r.parentNode.insertBefore(h,r)}})}
const mo=new MutationObserver(()=>{try{const w=$("drw");if(w)decorate(w.querySelector(".dl"))}catch(e){}});
function watch(){const w=$("drw");if(w&&!w.__g){w.__g=1;mo.observe(w,{childList:true,subtree:true})}}
const _o=window.drawerOpen;if(typeof _o==="function")window.drawerOpen=function(){const r=_o.apply(this,arguments);try{watch();const w=$("drw");if(w)decorate(w.querySelector(".dl"))}catch(e){}return r};
})();
