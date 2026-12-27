const UI_V="2026-12-27-j";
function applyZoom(){const z=Math.max(50,Math.min(200,+(localStorage.getItem("voy-zoom")||100)));document.body.style.zoom="";const r=document.documentElement.style;r.setProperty("--zm",String(z/100));r.setProperty("--zp",String(Math.min(z,125)/100))}
function setZoom(v){v=Math.max(50,Math.min(200,Math.round(+v||100)));localStorage.setItem("voy-zoom",String(v));applyZoom();const l=document.getElementById("zval"),s=document.getElementById("zsl");if(l)l.textContent=v+" %";if(s&&+s.value!==v)s.value=v}
function openZoom(){const old=document.getElementById("zpop");if(old)old.remove();const z=+(localStorage.getItem("voy-zoom")||100);
 const p=document.createElement("div");p.className="pop nozm";p.id="zpop";p.style.alignItems="flex-end";
 p.innerHTML=`<div><b>Taille du texte</b><p class="plan">Glissez le curseur : l'appli change en direct derrière cette fenêtre.</p><div class="zr"><span class="za">A</span><input type="range" id="zsl" min="60" max="180" step="5" value="${z}" oninput="setZoom(this.value)"><span class="zb">A</span></div><div class="zv" id="zval">${z} %</div><button class="btn alt" onclick="setZoom(100)">Revenir à 100 %</button><button class="btn" onclick="document.getElementById('zpop').remove()">OK</button></div>`;
 p.onclick=e=>{if(e.target===p)p.remove()};document.body.appendChild(p)}
function cycZoom(){openZoom()}
const _om4=openMenu;openMenu=function(){const had=document.getElementById("menu");_om4();if(had)return;const b=document.querySelector('#menu button[onclick*="appUpdate"] small');if(b)b.textContent=UI_V};
const _tb4=tabs;tabs=function(){_tb4();if(!S.nm&&!S.trip)document.title="Voyage"};
const _au=appUpdate;appUpdate=async function(manual){if(!manual)return _au(manual);try{save()}catch(e){}toast("Mise à jour complète en cours…");
 try{if("serviceWorker" in navigator){const rg=await navigator.serviceWorker.getRegistrations();await Promise.all(rg.map(x=>x.unregister()))}if(window.caches){const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}}catch(e){}
 setTimeout(()=>location.replace(location.pathname+"?u="+Date.now()+location.hash),600)};
const MODS=[["ext.js","EXT_V",()=>typeof EXT_V==="undefined"?null:EXT_V],["plan.js","PLAN_V",()=>typeof PLAN_V==="undefined"?null:PLAN_V],["trip.js","TRIP_V",()=>typeof TRIP_V==="undefined"?null:TRIP_V],["flag.js","FLAG_V",()=>typeof FLAG_V==="undefined"?null:FLAG_V],["multi.js","MULTI_V",()=>typeof MULTI_V==="undefined"?null:MULTI_V],["ui.js","UI_V",()=>UI_V]];
async function extCheck(){try{if(Date.now()-(+localStorage.getItem("voy-ext-t")||0)<120000)return;
 const r=await Promise.all(MODS.map(m=>fetch(m[0]+"?c="+Date.now(),{cache:"no-store"}).then(x=>x.ok?x.text():"")));let ch=false;
 MODS.forEach((m,i)=>{const mm=r[i].match(new RegExp(m[1]+'="([^"]+)"')),c=m[2]();if(mm&&c!==null&&mm[1]!==c)ch=true});
 if(ch&&canAuto()){localStorage.setItem("voy-ext-t",String(Date.now()));location.replace(location.pathname+"?u="+Date.now()+location.hash)}}catch(e){}}
(function(){const im=new Image();im.onload=()=>{try{const c=document.createElement("canvas");c.width=c.height=180;c.getContext("2d").drawImage(im,0,0,180,180);const u=c.toDataURL("image/png");let l=document.querySelector('link[rel="apple-touch-icon"]');if(!l){l=document.createElement("link");l.rel="apple-touch-icon";document.head.appendChild(l)}l.removeAttribute("sizes");l.href=u}catch(e){}};im.src="icon.svg"})();
(function(){const s=document.createElement("style");s.textContent=`:root{--zm:1;--zp:1}header,#tabs,main{zoom:var(--zm)}.mn>div,.pop>div{zoom:var(--zp)}.pop.nozm{background:rgba(0,0,0,.1)}.pop.nozm>div{zoom:1;max-width:480px}.zr{display:flex;align-items:center;gap:10px;margin:14px 0 4px}.zr input{flex:1;accent-color:#0f766e;height:32px}.za{font-size:12px;font-weight:700}.zb{font-size:24px;font-weight:700}.zv{text-align:center;font-weight:700;color:#0f766e;margin-bottom:6px}`;document.head.appendChild(s)})();
applyZoom();
render(true);
