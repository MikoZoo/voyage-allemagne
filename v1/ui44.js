/* 0.9.101 - nom de l'appli : « Travel » ; écran du voyage : Traducteur, À savoir, Météo et plan B, Assistant IA et Recherche regroupés sous une tuile « Outils voyage » qui se déplie ; petit texte de test du thème retiré. 0.9.97 - moins d'appels IA, dans tous les écrans : avec une clé IA, le traducteur ne traduit plus à chaque pause de frappe mais au toucher de « Traduire » ; une même demande IA déjà en cours n'est plus renvoyée (double clic) ; une même traduction est réutilisée pendant 10 minutes. 0.9.96 - nom de l'appli harmonisé. 0.9.95 - le nouveau formulaire de dépense devient le formulaire par défaut (le bouton tout en bas de Dépenses permet de revenir à l'ancien) ; traducteur en espagnol et allemand : textes corrigés. 0.9.94 - nouveau formulaire de dépense en un seul bloc, à essayer. 0.9.93 - suppression d'un voyage : photos, billets et traces GPS enregistrés sur ce téléphone sont aussi effacés ; Photos : espace utilisé affiché ; les erreurs techniques (fichier, ligne) ne sont plus montrées en clair ; confirmation avant de remplacer la base de valise. 0.9.92 - montants avec séparateur de milliers aussi dans les champs à deux devises, par personne et km réels ; lieux « introuvables » réessayés à chaque lancement ; confirmation avant d'effacer le suivi GPS ; textes de confidentialité corrigés. 0.9.91 - icône « hors ligne », météo gardée sur le téléphone, doublons de checklist après synchro, ligne de diagnostic masquée. */
addStrings({fr:{app:"Travel",z5_tools:"Outils voyage",th_n:"Le thème s'applique à tous les écrans.",z2_off:"Hors ligne : vos modifications restent sur le téléphone. IA, météo, cartes, taux de change et synchro reprendront avec le réseau.",z2_age:"Mis à jour {a}",z2_now:"à l'instant",z2_min:"il y a {n} min",z2_h:"il y a {n} h",z2_d:"il y a {n} j",z3_kmclr:"Effacer tout le suivi GPS de ce voyage ?",z3_err:"Un problème est survenu. Réessayez.",z3_stor:"Espace utilisé par l'appli sur ce téléphone : {u} (sur {q} disponibles, estimation du navigateur).",z3_pkb:"Remplacer votre base actuelle ({n} éléments) par la valise de ce voyage ?",z4_try:"Revenir à l'ancien formulaire de dépense",z4_back:"Utiliser le nouveau formulaire de dépense",loc_on_d:"Sert à « Utiliser ma position » (météo, plan B), au suivi GPS des km et à repérer le pays. La position reste sur le téléphone, sauf quand une fonction en a besoin : la météo (Open-Meteo), la recherche du pays (Nominatim) et les idées de l'IA (Google, avec votre clé) reçoivent les coordonnées utiles.",tl_mm2:"Traduction gratuite (MyMemory), sans prononciation. Avec une clé IA : traduction plus naturelle et aide à la prononciation.",l_p3t:"OpenStreetMap et CARTO (fonds de carte), Nominatim (recherche de lieux), OSRM (distances routières), Open-Meteo.com (météo, licence CC BY 4.0), ExchangeRate-API et Frankfurter (taux de change), MyMemory (traduction gratuite). Ces services reçoivent seulement ce qui est utile à la demande (un lieu, des coordonnées, une monnaie, un texte) et votre adresse IP."},en:{app:"Travel",z5_tools:"Travel tools",th_n:"The theme applies to every screen.",z2_off:"Offline: your changes stay on the phone. AI, weather, maps, exchange rates and sync resume with the network.",z2_age:"Updated {a}",z2_now:"just now",z2_min:"{n} min ago",z2_h:"{n} h ago",z2_d:"{n} d ago",z3_kmclr:"Clear all GPS tracking for this trip?",z3_err:"Something went wrong. Please try again.",z3_stor:"Space used by the app on this phone: {u} (out of {q} available, browser estimate).",z3_pkb:"Replace your current base ({n} items) with this trip's packing list?",z4_try:"Go back to the old expense form",z4_back:"Use the new expense form",loc_on_d:"Used by “Use my position” (weather, plan B), GPS tracking of km and country detection. The position stays on the phone, except when a feature needs it: weather (Open-Meteo), country search (Nominatim) and AI ideas (Google, with your key) receive the coordinates they need.",tl_mm2:"Free translation (MyMemory), no pronunciation. With an AI key: more natural translation and pronunciation help.",l_p3t:"OpenStreetMap and CARTO (map backgrounds), Nominatim (place search), OSRM (road distances), Open-Meteo.com (weather, CC BY 4.0 licence), ExchangeRate-API and Frankfurter (exchange rates), MyMemory (free translation). These services only receive what the request needs (a place, coordinates, a currency, a text) and your IP address."},es:{app:"Travel",z5_tools:"Herramientas de viaje",tl_mm2:"Traducción gratuita (MyMemory), sin pronunciación. Con una clave de IA: traducción más natural y ayuda con la pronunciación.",r_ai:"",r_ai_f:""},de:{app:"Travel",z5_tools:"Reise-Tools",tl_mm2:"Kostenlose Übersetzung (MyMemory), ohne Aussprachehilfe. Mit KI-Schlüssel: natürlichere Übersetzung und Aussprachehilfe.",r_ai:"",r_ai_f:""}});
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
let NXS=null;
const nm2=v=>{const x=parseFloat(String(v==null?"":v).replace(",","."));return x>0?x:0};
const f2=x=>(Math.round(x*100)/100).toFixed(2).replace(".",LANG==="fr"?",":".");
const fm2=x=>{try{return fmt(x,(($("ee3")||{}).value)||"EUR")}catch(z){return f2(x)}};
const srt=s=>[...s].sort((x,y)=>x-y);
function dist(sel,typed){const T0=Math.round(nm2(($("ee2")||{}).value)*100),c={};let u=0;sel.forEach(j=>{const v=nm2(typed[j]);if(v>0){c[j]=Math.round(v*100);u+=c[j]}});const free=sel.filter(j=>!(j in c)),rem=T0-u,out={};Object.keys(c).forEach(j=>{out[j]=c[j]/100});if(free.length&&rem>0){const b0=Math.floor(rem/free.length),x=rem-b0*free.length;free.forEach((j,i)=>{out[j]=(b0+(i<x?1:0))/100})}return{out,rem,free}}
function nxOpts(tr,cur){const mine=[...new Set([ST.set.dcur,ST.set.dcur2,tr.cur,cur].filter(Boolean).map(x=>String(x).toUpperCase()))].filter(okCur);let all;try{all=Intl.supportedValuesOf("currency")}catch(x){all=CUR}let dn=null;try{dn=new Intl.DisplayNames([LANG],{type:"currency"})}catch(x){}const op=c=>{let n="";try{n=dn?dn.of(c)||"":""}catch(x){}return`<option value="${esc(c)}">${esc(c)}${n?" · "+esc(n):""}</option>`};return`<optgroup label="${esc(t("x2_c1"))}">${mine.map(op).join("")}</optgroup><optgroup label="${esc(t("x2_c2"))}">${all.filter(c=>!mine.includes(c)).map(op).join("")}</optgroup>`}
function nxForm(id){const tr=TR();if(!tr)return;try{syncCats()}catch(x){}
const e=id?exL(tr).find(x=>x.id===id):null,PP=tr.people,g=(tr.md||"joint")!=="solo"&&PP.length>1,me=myIdx(tr),lc=(ST.set.lc&&ST.set.lc[tr.id])||tr.cur||ST.set.dcur||"EUR",cur=String(e?e.c:lc).toUpperCase(),S={pay:new Set(),pt:{},sh:new Set(),st:{},cus:false};
const ea=e&&e.pa&&Object.keys(e.pa).length?e.pa:null,es=e&&e.sh&&Object.keys(e.sh).length?e.sh:null,sp=e&&e.sp&&e.sp.length?e.sp:null;
if(ea)Object.keys(ea).forEach(j=>{if(+j<PP.length){S.pay.add(+j);S.pt[j]=String(ea[j])}});
if(!S.pay.size){const w0=e&&(splitMode(tr)||e.pp)&&Number.isInteger(e.w)?e.w:(me==null?0:me);S.pay.add(w0<PP.length?w0:0)}
if(es){Object.keys(es).forEach(j=>{if(+j<PP.length){S.sh.add(+j);S.st[j]=String(es[j])}});S.cus=S.sh.size>0}
if(!S.sh.size){if(sp)sp.forEach(j=>{if(j<PP.length)S.sh.add(j)});if(!S.sh.size)PP.forEach((_,j)=>S.sh.add(j))}
NXS={S,g,PP};
sheet(`<h3>${esc(e?t("e_edit"):t("e_new"))}</h3><div class="x2r"><input class="in exbig x2f" id="ee2" type="text" inputmode="decimal" autocomplete="off" placeholder="${esc(t("ex_amt"))}" value="${e?esc(String(e.a)):""}"><select class="x2cur" id="ee3" aria-label="${esc(t("x2_cur"))}">${nxOpts(tr,cur)}</select><button type="button" class="btn alt x2calc" aria-label="${esc(t("cx_calc"))}" onclick="cxToggle()">🧮</button></div><div id="excalc" style="display:none"></div><p class="note" id="excv" style="text-align:start;font-weight:700;color:var(--g2);margin:.4rem 1.2rem"></p><div class="excats" id="nxcats"></div><select id="ee5" style="display:none">${CATS.map(c=>`<option value="${esc(c[0])}" ${c[0]===(e?e.cat:"food")?"selected":""}>${c[1]} ${esc(t("c_"+c[0]))}</option>`).join("")}</select><button type="button" class="la" id="ucbtn" style="display:block;margin:4px 16px" onclick="ucOpen()">${esc(t("uc_new"))}</button><div id="ucbox"></div><div id="tsw" style="display:none"><label class="lbl">${esc(t("ts_t"))}</label><select class="in" id="ee8"><option value="">${esc(t("ts_any"))}</option>${TSUB.map(s=>`<option value="${s[0]}">${s[1]} ${esc(t("ts_"+s[0]))}</option>`).join("")}</select></div><input class="in" id="ee1" autocomplete="off" placeholder="${esc(t("x2_desc"))}" value="${esc(e?e.t:"")}" style="margin-top:12px">${g?'<div id="nxwho"></div>':""}<label class="lbl">${esc(t("e_day"))}</label><select class="in" id="ee4">${tr.days.map((x,j)=>`<option value="${j}" ${j===(e?e.d:todayIdx(tr))?"selected":""}>J${j+1} · ${esc(dfmt(dayDate(tr,j),{weekday:"short",day:"numeric",month:"short"}))}</option>`).join("")}</select><input class="in" id="ee7" autocomplete="off" placeholder="${esc(t("e_note"))}" value="${esc(e?e.note||"":"")}" style="margin-top:8px"><p class="note" id="eerr" style="color:#dc2626"></p><button class="btn" onclick="nxSave('${id||""}')">${esc(t("save"))}</button><button class="btn alt" onclick="closeSheet()">${esc(t("cancel"))}</button>${e?`<button class="btn dng" onclick="exDel('${id}')">${esc(t("e_del"))}</button>`:""}`);
const sel=$("ee3");if(![...sel.options].some(o=>o.value===cur))sel.insertAdjacentHTML("afterbegin",`<option value="${esc(cur)}">${esc(cur)}</option>`);sel.value=cur;
const sb=$("ee8");if(sb&&e&&e.sub)sb.value=e.sub;
const kk=$("ee5"),cb=$("nxcats"),drawC=()=>{cb.innerHTML=[...kk.options].map(o=>{const p=o.text.split(" ");return`<button type="button" class="excat${o.value===kk.value?" on":""}" data-v="${esc(o.value)}"><span>${esc(p[0])}</span><small>${esc(p.slice(1).join(" "))}</small></button>`}).join("");const ts=$("tsw");if(ts)ts.style.display=kk.value==="transport"?"block":"none"};
cb.addEventListener("click",ev=>{const b=ev.target.closest(".excat");if(!b)return;kk.value=b.dataset.v;drawC()});drawC();new MutationObserver(drawC).observe(kk,{childList:true,subtree:true});
const upd=()=>{const l=$("excv");if(l)l.textContent=typeof cxLine==="function"?cxLine(nm2($("ee2").value),(($("ee3")||{}).value||"").toUpperCase(),tr):""};
let hintF=()=>{};
const box=$("nxwho");
if(g&&box){
 const chips=(set,k)=>PP.map((n,j)=>`<button type="button" class="exchip${set.has(j)?" on":""}" data-k="${k}" data-j="${j}">${esc(n)}${j===me?" ("+esc(t("pp_you"))+")":""}</button>`).join("")+`<button type="button" class="exchip all${set.size===PP.length?" on":""}" data-k="${k}" data-j="all">${esc(t("ex_everyone"))}</button>`;
 const rows=(set,typed,k)=>srt(set).map(j=>`<div class="exrw"><span>${esc(PP[j])}</span><input class="in exin" data-k="${k}" data-j="${j}" type="text" inputmode="decimal" autocomplete="off" value="${esc(typed[j]||"")}"></div>`).join("");
 hintF=()=>{const T1=nm2($("ee2").value);[["p",S.pay,S.pt,"nxps"],["s",S.sh,S.st,"nxss"]].forEach(([k,set,typed,sid])=>{if((k==="p"&&set.size<2)||(k==="s"&&!S.cus))return;const d=dist(srt(set),typed);box.querySelectorAll('.exin[data-k="'+k+'"]').forEach(i=>{const j=+i.dataset.j;i.placeholder=T1>0&&d.out[j]!=null&&!(nm2(typed[j])>0)?f2(d.out[j]):""});const st=$(sid);if(st){const over=d.rem<0,left=d.free.length===0&&d.rem>0;st.textContent=T1<=0?"":over?t("ex_over",{x:fm2(-d.rem/100)}):left?t("ex_left",{x:fm2(d.rem/100)}):"";st.style.color=over||left?"#dc2626":""}})};
 const drawW=()=>{box.innerHTML=`<div class="exh">${esc(t("e_paid"))}</div><div class="exch">${chips(S.pay,"p")}</div>`+(S.pay.size>1?`<p class="note exst">${esc(t("ex_amts"))}</p>${rows(S.pay,S.pt,"p")}<p class="note exst" id="nxps"></p>`:"")+`<div class="exh">${esc(t("ex_shared"))}</div><div class="exch">${chips(S.sh,"s")}</div><button type="button" class="la" id="nxcus" style="display:block;margin:6px 16px">${esc(t("ex_diff"))} ${S.cus?"▾":"▸"}</button>`+(S.cus?`<p class="note exst">${esc(t("ex_amts"))}</p>${rows(S.sh,S.st,"s")}<p class="note exst" id="nxss"></p>`:"");hintF()};
 box.addEventListener("click",ev=>{const b=ev.target.closest(".exchip");if(b){const set=b.dataset.k==="p"?S.pay:S.sh,j=b.dataset.j;if(j==="all"){if(set.size===PP.length){const k0=srt(set)[0];set.clear();set.add(k0)}else PP.forEach((_,i)=>set.add(i))}else{const n=+j;if(set.has(n)){if(set.size>1)set.delete(n)}else set.add(n)}drawW();return}if(ev.target.closest("#nxcus")){S.cus=!S.cus;drawW()}});
 box.addEventListener("input",ev=>{const i=ev.target.closest(".exin");if(!i)return;(i.dataset.k==="p"?S.pt:S.st)[i.dataset.j]=i.value;hintF()});
 drawW()}
$("ee2").addEventListener("input",()=>{upd();hintF()});$("ee3").addEventListener("change",()=>{upd();hintF()});
$("ee2").addEventListener("keydown",ev=>{if(ev.key==="Enter"){ev.preventDefault();$("ee1").focus()}});$("ee1").addEventListener("keydown",ev=>{if(ev.key==="Enter"){ev.preventDefault();nxSave(id||"")}});
upd();if(!id)setTimeout(()=>{try{$("ee2").focus()}catch(x){}},80)}
function nxSave(id){const X=NXS,tr=TR();if(!X||!tr)return;const err=m=>{const q=$("eerr");if(q)q.textContent=m},a=Math.round(nm2($("ee2").value)*100)/100,c=(($("ee3")||{}).value||"").trim().toUpperCase();
if(!(a>0)){err(t("e_req"));return}if(!okCur(c)){err(t("cu_bad"));return}
const cat=($("ee5")||{}).value||"other";let tt=$("ee1").value.trim();if(!tt){const n=t("c_"+cat);tt=n.indexOf("c_")===0?t("e_new"):n}
let pa=null,sh=null,sp=null,w=0;
if(X.g){const S=X.S,pays=srt(S.pay),shs=srt(S.sh),bd=d=>d.rem<0||(d.free.length===0&&d.rem!==0);w=pays[0];
 if(pays.length>1){const d=dist(pays,S.pt);if(bd(d)){err(t("x_sum",{s:fm2(a-d.rem/100),a:fm2(a)}));return}pa=d.out}
 if(S.cus&&shs.some(j=>nm2(S.st[j])>0)){const d=dist(shs,S.st);if(bd(d)){err(t("x_sum",{s:fm2(a-d.rem/100),a:fm2(a)}));return}sh=d.out}
 else if(shs.length<X.PP.length)sp=shs}
const o=id?exL(tr).find(x=>x.id===id):{id:uid(),ts:Date.now()};if(!o)return;
Object.assign(o,{t:tt,a,c,d:+$("ee4").value,cat,w,note:(($("ee7")||{}).value||"").trim()});
if(X.g)o.pp=1;if(pa)o.pa=pa;else delete o.pa;if(sh)o.sh=sh;else delete o.sh;if(sp)o.sp=sp;else delete o.sp;
const sb=$("ee8");if(cat==="transport"&&sb&&sb.value)o.sub=sb.value;else delete o.sub;
if(!id)exL(tr).push(o);ST.set.lc=ST.set.lc||{};ST.set.lc[tr.id]=c;closeSheet();persist()}
const nxOn=()=>LS.get("newexp",1)!==0;
const _xf=exForm;
exForm=function(id){if(nxOn()){try{nxForm(id);return}catch(x){try{closeSheet()}catch(y){}}}return _xf.apply(this,arguments)};
const _xv=MOD.exp.view;
MOD.exp.view=function(tr){return _xv.apply(this,arguments)+`<button type="button" class="la" style="display:block;margin:12px auto" onclick="nxToggle()">${esc(t(nxOn()?"z4_try":"z4_back"))}</button>`};
window.nxSave=nxSave;window.nxToggle=function(){LS.set("newexp",nxOn()?0:1);render()};
if(typeof HK!=="undefined"&&HK.boot)HK.boot.push(()=>{try{const g=LS.get("geo",{});let n=0;Object.keys(g).forEach(k=>{if(g[k]===0){delete g[k];n++}});if(n)LS.set("geo",g)}catch(e){}});
try{const s=typeof HA!=="undefined"?HA.find(h=>h.id==="src"):null;if(s&&s.fr&&s.en&&!/OSRM/.test(s.fr[2])){s.fr[2]+=" Distances routières (Kilomètres) : serveur public OSRM, qui reçoit les coordonnées des étapes.";s.en[2]+=" Road distances (Kilometres): public OSRM server, which receives the coordinates of the steps."}}catch(e){}
try{if(typeof aiJson==="function"){const _aj=aiJson,fl={},ch={};aiJson=function(p){const tl=typeof p==="string"&&p.indexOf("Translate from")===0,now=Date.now();if(tl&&ch[p]&&now-ch[p].t<6e5)return Promise.resolve(JSON.parse(ch[p].v));if(fl[p])return fl[p];const q=_aj.apply(this,arguments).then(r=>{if(tl){try{ch[p]={t:Date.now(),v:JSON.stringify(r)}}catch(e){}}return r}).finally(()=>{delete fl[p]});fl[p]=q;return q}}}catch(e){}
try{if(typeof tlLive==="function"){const _tv=tlLive;tlLive=function(){if(typeof AIK==="function"&&AIK()){try{clearTimeout(TLT)}catch(e){}return}return _tv.apply(this,arguments)}}}catch(e){}
try{const m=$("main"),K=["tl","guide","wx","ai","search"],ky=e=>{const x=(e.getAttribute("onclick")||"").match(/openSub\('(\w+)'\)/);return x?x[1]:""};
const grp=()=>{const g=m.querySelector(".grid");if(!g||V.scr!=="trip"||V.sub||g.dataset.tg)return;g.dataset.tg="1";const ch=[...g.children].filter(e=>!e.classList.contains("big")&&K.indexOf(ky(e))>=0);if(ch.length<2)return;
const b=document.createElement("div");b.className="big";b.innerHTML='<span>🧰</span><b></b>';const lb=b.lastChild,set=o=>{lb.textContent=t("z5_tools")+(o?" ▾":" ▸");ch.forEach(e=>{e.style.display=o?"":"none"})};let op=false;set(false);b.onclick=()=>{op=!op;set(op)};g.insertBefore(b,ch[0])};
if(window.MutationObserver)new MutationObserver(grp).observe(m,{childList:true});grp()}catch(e){}
icon();
})();
