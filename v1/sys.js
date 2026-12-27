/* Voyage 0.5 - réglages système : taille du texte (propre au téléphone), hors ligne et mise à jour fiable. */
addStrings({fr:{s_fs:"Taille du texte",s_fs1:"Petit",s_fs2:"Normal",s_fs3:"Grand",s_fs4:"Très grand",s_up:"Rechercher une mise à jour",s_upn:"Vide la mémoire de l'appli sur ce téléphone et la recharge. Vos voyages ne sont pas touchés.",s_off:"Mode hors ligne actif : l'appli s'ouvre sans réseau."},en:{s_fs:"Text size",s_fs1:"Small",s_fs2:"Normal",s_fs3:"Large",s_fs4:"Extra large",s_up:"Check for updates",s_upn:"Clears the app's cache on this phone and reloads it. Your trips are not affected.",s_off:"Offline mode on: the app opens without a network."}});
const FS={s:.9,n:1,l:1.15,x:1.3};
(function(){const s=document.createElement("style");s.textContent="#main{zoom:var(--fs,1)}#sheet>div{zoom:var(--fs,1)}";document.head.appendChild(s)})();
function applyFs(){document.documentElement.style.setProperty("--fs",FS[ST.set.fs||"n"]||1)}
function setFs(v){ST.set.fs=v;save();applyFs();render()}
HK.boot.push(()=>{applyFs();if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{})});
HK.set.push(()=>`<label class="lbl">${t("s_fs")}</label><select class="in" onchange="setFs(this.value)">${[["s","s_fs1"],["n","s_fs2"],["l","s_fs3"],["x","s_fs4"]].map(x=>`<option value="${x[0]}" ${(ST.set.fs||"n")===x[0]?"selected":""}>${t(x[1])}</option>`).join("")}</select><button class="btn alt" onclick="appUpdate()">↻ ${t("s_up")}</button><p class="note">${t("s_upn")}</p>`);
async function appUpdate(){try{const k=await caches.keys();await Promise.all(k.filter(x=>x.startsWith("vp1-")).map(x=>caches.delete(x)));const r=await navigator.serviceWorker.getRegistrations();await Promise.all(r.map(x=>x.unregister()))}catch(e){}location.reload()}
