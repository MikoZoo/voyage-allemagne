/* 0.9.91 - icône « hors ligne » (réseau barré d'un trait rouge), météo gardée sur le téléphone avec rafraîchissement automatique après 1 h et heure de mise à jour, montants avec séparateur de milliers, doublons de checklist après synchro, ligne de diagnostic d'écran masquée. */
addStrings({fr:{z2_off:"Hors ligne : vos modifications restent sur le téléphone. IA, météo, cartes, taux de change et synchro reprendront avec le réseau.",z2_age:"Mis à jour {a}",z2_now:"à l'instant",z2_min:"il y a {n} min",z2_h:"il y a {n} h",z2_d:"il y a {n} j"},en:{z2_off:"Offline: your changes stay on the phone. AI, weather, maps, exchange rates and sync resume with the network.",z2_age:"Updated {a}",z2_now:"just now",z2_min:"{n} min ago",z2_h:"{n} h ago",z2_d:"{n} d ago"}});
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
document.addEventListener("change",e=>{const x=e.target;if(x&&x.tagName==="INPUT"&&(x.id==="ee2"||x.id==="bt"||x.id==="rf_v"||/(^|\s)(epa|esh|bc)(\s|$)/.test(x.className||""))){const n=nn(x.value);if(n!==x.value)x.value=n}},true);
function fixCk(tr){const c=tr&&tr.ckl;if(!c||!Array.isArray(c.i)||c.i.length<2)return;const by={},map={};
 c.i.forEach(x=>{const k=nz(x.t);if(k)(by[k]=by[k]||[]).push(x)});
 Object.keys(by).forEach(k=>{const a=by[k];if(a.length<2)return;a.sort((p,q)=>String(p.id)<String(q.id)?-1:1);a.slice(1).forEach(x=>{map[x.id]=a[0].id})});
 if(!Object.keys(map).length)return;c.i=c.i.filter(x=>!map[x.id]);
 if(c.d)Object.keys(c.d).forEach(d=>{c.d[d]=[...new Set((c.d[d]||[]).map(id=>map[id]||id))]});save()}
const _r=render;
render=function(){try{if(V.scr==="trip")fixCk(TR())}catch(e){}const x=_r.apply(this,arguments);icon();return x};
if(typeof PG!=="undefined"&&PG.theme){const _t=PG.theme;PG.theme=function(){return String(_t.apply(this,arguments)).replace(/<p class="note"[^>]*>Écran :[^<]*<\/p>/,"")}}
icon();
})();
