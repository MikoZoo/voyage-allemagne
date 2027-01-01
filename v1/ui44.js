/* 0.9.93 - suppression d'un voyage : photos, billets et traces GPS enregistrés sur ce téléphone sont aussi effacés ; Photos : espace utilisé affiché ; les erreurs techniques (fichier, ligne) ne sont plus montrées en clair ; confirmation avant de remplacer la base de valise. 0.9.92 - montants avec séparateur de milliers aussi dans les champs à deux devises, par personne et km réels ; lieux « introuvables » réessayés à chaque lancement ; confirmation avant d'effacer le suivi GPS ; textes de confidentialité corrigés. 0.9.91 - icône « hors ligne », météo gardée sur le téléphone, doublons de checklist après synchro, ligne de diagnostic masquée. */
addStrings({fr:{z2_off:"Hors ligne : vos modifications restent sur le téléphone. IA, météo, cartes, taux de change et synchro reprendront avec le réseau.",z2_age:"Mis à jour {a}",z2_now:"à l'instant",z2_min:"il y a {n} min",z2_h:"il y a {n} h",z2_d:"il y a {n} j",z3_kmclr:"Effacer tout le suivi GPS de ce voyage ?",z3_err:"Un problème est survenu. Réessayez.",z3_stor:"Espace utilisé par l'appli sur ce téléphone : {u} (sur {q} disponibles, estimation du navigateur).",z3_pkb:"Remplacer votre base actuelle ({n} éléments) par la valise de ce voyage ?",loc_on_d:"Sert à « Utiliser ma position » (météo, plan B), au suivi GPS des km et à repérer le pays. La position reste sur le téléphone, sauf quand une fonction en a besoin : la météo (Open-Meteo), la recherche du pays (Nominatim) et les idées de l'IA (Google, avec votre clé) reçoivent les coordonnées utiles.",tl_mm2:"Traduction gratuite (MyMemory), sans prononciation. Avec une clé IA : traduction plus naturelle et aide à la prononciation.",l_p3t:"OpenStreetMap et CARTO (fonds de carte), Nominatim (recherche de lieux), OSRM (distances routières), Open-Meteo.com (météo, licence CC BY 4.0), ExchangeRate-API et Frankfurter (taux de change), MyMemory (traduction gratuite). Ces services reçoivent seulement ce qui est utile à la demande (un lieu, des coordonnées, une monnaie, un texte) et votre adresse IP."},en:{z2_off:"Offline: your changes stay on the phone. AI, weather, maps, exchange rates and sync resume with the network.",z2_age:"Updated {a}",z2_now:"just now",z2_min:"{n} min ago",z2_h:"{n} h ago",z2_d:"{n} d ago",z3_kmclr:"Clear all GPS tracking for this trip?",z3_err:"Something went wrong. Please try again.",z3_stor:"Space used by the app on this phone: {u} (out of {q} available, browser estimate).",z3_pkb:"Replace your current base ({n} items) with this trip's packing list?",loc_on_d:"Used by “Use my position” (weather, plan B), GPS tracking of km and country detection. The position stays on the phone, except when a feature needs it: weather (Open-Meteo), country search (Nominatim) and AI ideas (Google, with your key) receive the coordinates they need.",tl_mm2:"Free translation (MyMemory), no pronunciation. With an AI key: more natural translation and pronunciation help.",l_p3t:"OpenStreetMap and CARTO (map backgrounds), Nominatim (place search), OSRM (road distances), Open-Meteo.com (weather, CC BY 4.0 licence), ExchangeRate-API and Frankfurter (exchange rates), MyMemory (free translation). These services only receive what the request needs (a place, coordinates, a currency, a text) and your IP address."}});
(function(){
let bad=0,ok=0,el=null;
const off=()=>navigator.onLine===false||(bad>ok&&Date.now()-bad<120000);
function icon(){if(!$("app"))return;if(!el){el=document.createElement("button");el.id="offl";el.type="button";el.setAttribute("aria-label",t("z2_off"));
 el.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22"><path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="19.5" r="1.4" fill="#475569"/><line x1="3" y1="3" x2="21" y2="21" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round"/></svg>';
 el.style.cssText="position:absolute;top:calc(env(safe-area-inset-top,0px) + 10px);left:50%;transform:translateX(-50%);z-index:45;width:34px;height:34px;border-radius:50%;background:#fff;border:0;box-shadow:0 1px 6px #0004;padding:0;align-items:center;justify-content:center";el.onclick=()=>toast(t("z2_off"));$("app").appendChild(el)}
 el.style.display=off()?"flex":"none"}
const F=window.fetch;
window.fetch=function(a){const u=typeof a==="string"?a:(a&&a.url)||"",ext=/^https?:\/\//i.test(u)&&u.indexOf(location.origin)!==0,p=F.apply(this,arguments);
 if(ext)p.then(()=>{ok=Date.now();icon()},()=>{bad=Date.now();icon()});return p};
addEventListener("offline",icon);
addEventListener("online",()=>{icon();setTimeout(()=>{const a=document.activeElement;if((a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))||$("sheet").classList.contains("on"))return;render()},800)});
const H=36e5,LW={};
const ago=tm=>{const m=Math.floor((Date.now()-tm)/6e4);return m<2?t("z2_now"):m<60?t("z2_min",{n:m}):m<1440?t("z2_h",{n:Math.floor(m/60)}):t("z2_d",{n:Math.floor(m/1440)})};
const _wg=wxGet;
wxGet=async function(tr,i){const k=tr.id+ymd(dayDate(tr,i)),now=Date.now();let C=LS.get("wxc",{}),c=C[k];
 if(WX[k]&&WX[k]._t&&now-WX[k]._t>H)delete WX[k];
 if(!WX[k]&&c&&now-c.t<=H)WX[k]=Object.assign({},c.w,{_t:c.t});
 if(WX[k]){LW[k]=WX[k];return WX[k]}
 const w=await _wg.apply(this,arguments);
 if(w&&!w.err){w._t=Date.now();C=LS.get("wxc",{});C[k]={t:w._t,w:{c:w.c,hi:w.hi,lo:w.lo,p:w.p,mm:w.mm}};
  const ks=Object.keys(C).sort((a,b)=>C[b].t-C[a].t);ks.slice(40).forEach(x=>delete C[x]);LS.set("wxc",C);LW[k]=w;return w}
 if(c){const s=Object.assign({},c.w,{_t:c.t,stale:1});LW[k]=s;return s}
 return w};
function note(e,k){const w=LW[k];if(!e||!w||!w._t)return;if(!w.stale&&Date.now()-w._t<3e5)return;
 e.insertAdjacentHTML("beforeend",`<small style="display:block;color:var(--mut);margin-top:4px">${w.stale?"📡 ":""}${esc(t("z2_age",{a:ago(w._t)}))}</small>`)}
const _wf=wxFill;
wxFill=async function(){await _wf.apply(this,arguments);const tr=TR();if(tr&&V.sub==="wx")note($("wxc"),tr.id+ymd(dayDate(tr,curDay(tr))))};
const _wb=wxBadgeFill;
wxBadgeFill=async function(){await _wb.apply(this,arguments);const tr=TR(),e=$("wxb");if(tr&&e)note(e,tr.id+ymd(dayDate(tr,+e.dataset.i)))};
const nn=v=>{v=String(v).trim().replace(/\s/g,"");if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))return v.replace(/\./g,"").replace(",",".");if(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(v))return v.replace(/,/g,"");return v};
const isAmt=x=>!!x&&x.tagName==="INPUT"&&(x.id==="ee2"||x.id==="bt"||x.id==="rf_v"||x.id==="kme1"||/(^|\s)(epa|esh|bc|exin|x2f)(\s|$)/.test(x.className||""));
document.addEventListener("change",e=>{const x=e.target;if(!isAmt(x))return;const n=nn(x.value);if(n!==x.value){x.value=n;if(/(^|\s)(exin|x2f)(\s|$)/.test(x.className||""))x.dispatchEvent(new Event("input",{bubbles:true}))}},true);
function fixCk(tr){const c=tr&&tr.ckl;if(!c||!Array.isArray(c.i)||c.i.length<2)return;const by={},map={};
 c.i.forEach(x=>{const k=nz(x.t);if(k)(by[k]=by[k]||[]).push(x)});
 Object.keys(by).forEach(k=>{const a=by[k];if(a.length<2)return;a.sort((p,q)=>String(p.id)<String(q.id)?-1:1);a.slice(1).forEach(x=>{map[x.id]=a[0].id})});
 if(!Object.keys(map).length)return;c.i=c.i.filter(x=>!map[x.id]);
 if(c.d)Object.keys(c.d).forEach(d=>{c.d[d]=[...new Set((c.d[d]||[]).map(id=>map[id]||id))]});save()}
function stor(){if(!$("stor")||!navigator.storage||!navigator.storage.estimate)return;navigator.storage.estimate().then(s=>{const e=$("stor");if(!e||!s||s.usage==null)return;const fr=LANG==="fr",mo=n=>n>=1073741824?(n/1073741824).toFixed(1)+(fr?" Go":" GB"):Math.round(n/1048576)+(fr?" Mo":" MB");e.textContent=t("z3_stor",{u:mo(s.usage),q:s.quota?mo(s.quota):"?"})}).catch(()=>{})}
const _r=render;
render=function(){try{fixCk(TR())}catch(e){}const x=_r.apply(this,arguments);icon();try{stor()}catch(e){}return x};
if(typeof PG!=="undefined"&&PG.theme){const _t=PG.theme;PG.theme=function(){return String(_t.apply(this,arguments)).replace(/<p class="note"[^>]*>Écran :[^<]*<\/p>/,"")}}
const _kc=window.kmClear;
if(typeof _kc==="function")window.kmClear=function(){if(!confirm(t("z3_kmclr")))return;return _kc.apply(this,arguments)};
const _pk=window.pkSave;
if(typeof _pk==="function")window.pkSave=function(){let n=0;try{n=LS.get("pack-base",[]).reduce((a,c)=>a+c.i.length,0)}catch(e){}if(n&&!confirm(t("z3_pkb",{n})))return;return _pk.apply(this,arguments)};
const _pvw=MOD.photos&&MOD.photos.view;
if(_pvw)MOD.photos.view=function(tr){return _pvw.apply(this,arguments)+'<p class="note" id="stor" style="font-size:.78rem"></p>'};
const _to=toast;
toast=function(m){if(typeof m==="string"&&/^⚠ /.test(m)&&/\[[^\]]*\]\s*$/.test(m)){try{console.warn(m)}catch(e){}const r=(m.match(/\[([^\]]*)\]\s*$/)||[])[1]||"";m=t("z3_err")+(r&&r.length<=40?" ("+r+")":"")}return _to.call(this,m)};
async function tripClean(id,s){try{for(const k of s.ph.flatMap(x=>["ph:"+x,"pht:"+x]).concat(s.tx))await IDBF.op("del",k,null,"readwrite");s.tx.forEach(k=>TXF.delete(k));["phl-","gps-","ph-fp-","tl-pair-"].forEach(p=>localStorage.removeItem(P+p+id));const m=LS.get("me2",{});if(m[id]){delete m[id];LS.set("me2",m)}}catch(e){}}
const _td=window.tripDel;
if(typeof _td==="function")window.tripDel=function(id){const tr=ST.trips.find(x=>x.id===id);let s=null;try{if(tr)s={ph:[...new Set(phL(id).map(x=>x.id).concat((tr.ph||[]).map(x=>x.id)))],tx:(tr.tix||[]).map(x=>x.id)}}catch(e){}const r=_td.apply(this,arguments);if(s&&!ST.trips.some(x=>x.id===id))tripClean(id,s);return r};
if(typeof HK!=="undefined"&&HK.boot)HK.boot.push(()=>{try{const g=LS.get("geo",{});let n=0;Object.keys(g).forEach(k=>{if(g[k]===0){delete g[k];n++}});if(n)LS.set("geo",g)}catch(e){}});
try{const s=typeof HA!=="undefined"?HA.find(h=>h.id==="src"):null;if(s&&s.fr&&s.en&&!/OSRM/.test(s.fr[2])){s.fr[2]+=" Distances routières (Kilomètres) : serveur public OSRM, qui reçoit les coordonnées des étapes.";s.en[2]+=" Road distances (Kilometres): public OSRM server, which receives the coordinates of the steps."}}catch(e){}
icon();
})();
