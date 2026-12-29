/* 0.9.39 - Thème sombre : les tuiles restées claires deviennent lisibles, corrigées avant l'affichage (plus de clignotement blanc/sombre) (la carte du jour est maintenant dans ui23.js). */
(function(){
const rgba=c=>{const m=(c||"").match(/[\d.]+/g);return m&&m.length>=3?m.map(Number):[0,0,0,1]};
const lumOf=a=>(.299*a[0]+.587*a[1]+.114*a[2])/255;
const SKIP="#mapbox,#dkmap,#phmap,svg,img,canvas,video,input,select,textarea";
function darkFix(){const root=$("main"),dark=document.documentElement.classList.contains("dark");if(!root)return;
 if(!dark){root.querySelectorAll("[data-dkfix]").forEach(e=>{e.style.removeProperty("background-color");e.style.removeProperty("color");e.removeAttribute("data-dkfix")});return}
 root.querySelectorAll("*").forEach(e=>{if(e.dataset.dkfix||e.closest(SKIP))return;const cs=getComputedStyle(e),b=rgba(cs.backgroundColor),al=b.length>3?b[3]:1;
  if(al>=.6&&lumOf(b)>=.82){e.style.setProperty("background-color","#16213a","important");e.dataset.dkfix="1";
   if(lumOf(rgba(cs.color))<.55)e.style.setProperty("color","#e5e7eb","important");
   e.querySelectorAll("*").forEach(k=>{if(k.dataset.dkfix||k.closest(SKIP))return;if(lumOf(rgba(getComputedStyle(k).color))<.3){k.style.setProperty("color","#e5e7eb","important");k.dataset.dkfix="1"}})}})}
const mo=new MutationObserver(rs=>{if(rs.every(r=>r.target.closest&&r.target.closest(SKIP)))return;try{darkFix()}catch(e){}});
const _r=render;render=function(){const x=_r.apply(this,arguments);try{darkFix()}catch(e){}return x};
new MutationObserver(()=>{try{darkFix()}catch(e){}}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});if($("main"))mo.observe($("main"),{childList:true,subtree:true});
Object.assign(window,{darkFix});try{darkFix()}catch(e){}})();
