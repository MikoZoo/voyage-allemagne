/* 0.9.90 - retrait de l'écran « Premium » factice (l'appli est gratuite), enregistrement protégé si le stockage du téléphone est plein, aide « Checklist du jour » mise à jour. */
addStrings({fr:{z1_full:"Stockage du téléphone plein : les dernières modifications risquent de ne pas être enregistrées. Exportez une sauvegarde et libérez de la place."},en:{z1_full:"Phone storage is full: your latest changes may not be saved. Export a backup and free some space."}});
(function(){
const o=LS.set;let w=0;
LS.set=function(k,v){try{o.call(LS,k,v);return true}catch(e){if(!w){w=1;try{toast(t("z1_full"))}catch(x){}setTimeout(()=>{w=0},20000)}return false}};
const _r=render;
render=function(){if(V.scr==="prem")V.scr="home";const x=_r.apply(this,arguments);const n=$("nav");if(n)n.querySelectorAll("button").forEach(b=>{if(/go\('prem'\)/.test(b.getAttribute("onclick")||""))b.remove()});return x};
if(typeof HA!=="undefined"){const h=HA.find(x=>x.id==="daytools");if(h){h.fr[2]=h.fr[2].replace("une checklist (différente les jours de route)","une checklist (la même tous les jours du voyage, avec ses cases propres à chaque jour)");h.en[2]=h.en[2].replace("a checklist (different on road days)","a checklist (the same every day of the trip, with ticks kept per day)")}}
})();
