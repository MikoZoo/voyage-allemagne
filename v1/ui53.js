/* 0.9.114 - Écran « Carte du jour » unique (onglet Carte d'un voyage) : jours en haut, carte, bouton d'itinéraire, puis une ligne par étape : rond numéroté à gauche, texte (heure, titre, adresse), poignée ⠠⠠. Toucher un rond ou n'importe où sur la ligne sélectionne : la carte n'affiche que les lieux sélectionnés (numéros d'origine) et le bouton d'itinéraire ne contient plus que les lieux sélectionnés. Maintenir une ligne puis glisser la déplace (bloc plein, les autres se décalent, les numéros changent). ⤢ agrandit la carte sur place, sans nouvel écran. 📍 « Me voir » ajoute votre position. Même fonctionnement sur la carte de la page Aujourd'hui et dans le plein écran. Aucune IA. */
addStrings({fr:{mf_csel:"Sélection : {n} sur {m}",mf_call:"Tout afficher",mf_chint:"Touchez un rond numéroté pour garder ce lieu sur la carte.",mf_chint2:"Touchez un lieu ou son rond pour ne garder que lui sur la carte. Maintenez une ligne pour la déplacer.",mf_ck:"Afficher sur la carte",mf_route_sel:"Itinéraire des lieux sélectionnés ({n})"},en:{mf_csel:"Selection: {n} of {m}",mf_call:"Show all",mf_chint:"Tap a numbered circle to keep that place on the map.",mf_chint2:"Tap a place or its circle to keep only it on the map. Hold a line to move it.",mf_ck:"Show on the map",mf_route_sel:"Route of the selected places ({n})"}});
(function(){
const sty=document.createElement("style");sty.textContent=".mfsb{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:#64748b;padding:4px 2px}.mfsx{border:0;border-radius:10px;background:#e2e8f0;color:#0f172a;font-weight:700;padding:7px 10px;font-size:12px;flex:none}.mcp{margin:6px 0 2px}.mcr{display:flex;align-items:center;gap:10px;background:rgba(127,127,127,.14);border-radius:14px;padding:6px 10px 6px 6px;margin:8px 0;position:relative;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;cursor:pointer}.mcr.mcs{transition:transform .16s ease}.mcr.mcd{z-index:12;background:var(--bg,#fff);box-shadow:0 10px 26px #0f172a66;outline:2px solid #0e7490;transition:none}.mcn{flex:none;width:40px;height:40px;border-radius:50%;border:0;background:#0e7490;color:#fff;font-weight:800;font-size:16px;padding:0;box-shadow:inset 0 0 0 2px #0e7490}.mcn.hol,.mfn.hol{background:#fff!important;color:#0e7490!important;box-shadow:inset 0 0 0 2px #0e7490}.mci{flex:1;min-width:0}.mci b{display:block;font-weight:600}.mci small{display:block;color:var(--mut,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mci small.w{color:#b45309;white-space:normal}.mce{flex:none;border:0;background:none;font-size:18px;padding:8px 4px}.mch{flex:none;font-size:20px;color:#94a3b8;padding:8px 4px}.mfme{position:absolute;left:56px;bottom:8px;z-index:6;width:2.4rem;height:2.4rem;border:0;border-radius:.7rem;background:#fff;box-shadow:0 1px 6px #0004;font-size:1.1rem}";document.head.appendChild(sty);
const DOT='<div style="width:16px;height:16px;border-radius:50%;background:#2563eb;border:3px solid #fff;box-shadow:0 0 0 6px #2563eb33,0 1px 4px #0008"></div>';
const st={},MAPS=new Map();
const S=c=>{const k=c.tr.id+":"+c.i;return st[k]||(st[k]={ids:new Set()})};
const kf=(o,k)=>o.id||("k"+k);
const dayFor=tr=>V.sub==="today"?(status(tr).k===""?todayIdx(tr):curDay(tr)):curDay(tr);
function ctxFor(kind){const tr=TR();if(!tr)return null;let i;
 if(kind==="full"){const d=$("mfd"),m=d&&/^J(\d+)/.exec(d.textContent||"");if(!$("mfull")||!m)return null;i=+m[1]-1}
 else if(kind==="map"){if(V.scr!=="trip"||V.sub!=="map"||!$("mapbox"))return null;i=curDay(tr)}
 else{if(V.scr!=="trip"||V.sub!=="today"||!$("mcard"))return null;i=dayFor(tr)}
 if(!tr.days[i])return null;return{tr,i,kind,steps:mapSteps(tr,i)}}
function act(c){const s=S(c);return s.ids.size?s.ids:null}
const PIN=/line-height:26px[^>]*>(\d+)</,idx=x=>{const m=PIN.exec(x.html||"");return m?+m[1]-1:-1};
function fitTo(o,box,pts,pad){if(!pts.length)return false;const W=Math.max(100,(box.clientWidth||300)-pad),H=Math.max(100,(box.clientHeight||300)-pad);
 for(let z=16;z>=2;z--){const q=pts.map(p=>mmProj(p[0],p[1],z)),xs=q.map(a=>a[0]),ys=q.map(a=>a[1]),bw=Math.max(...xs)-Math.min(...xs),bh=Math.max(...ys)-Math.min(...ys);if((bw<=W&&bh<=H)||z===2){o.z=z;o.cx=(Math.max(...xs)+Math.min(...xs))/2;o.cy=(Math.max(...ys)+Math.min(...ys))/2;break}}
 o.render();return true}
function fitVis(o,box,c,A){const L=(o.mk||[]).filter(x=>{if(x.me)return false;const k=idx(x),q=c.steps[k];return k>=0&&q&&A.has(kf(q,k))});return fitTo(o,box,L.map(x=>[x.la,x.lo]),c.kind==="full"?90:70)}
function locate(o,box,kind){if(LS.get("loc-on",1)===0){toast(t("mf_off"));return}if(!navigator.geolocation)return;toast(t("mf_wait"));
 navigator.geolocation.getCurrentPosition(p=>{const c=p.coords;o.mk=(o.mk||[]).filter(x=>!x.me);o.mk.push({la:c.latitude,lo:c.longitude,html:DOT,fn:null,line:false,me:1});toast(c.accuracy>200?t("mf_accbad",{m:Math.round(c.accuracy)}):t("mf_acc",{m:Math.round(c.accuracy)}));
  const cx=ctxFor(kind),A=cx&&act(cx),pts=o.mk.filter(x=>{if(x.me||!A)return true;const k=idx(x),q=cx.steps[k];return !!q&&A.has(kf(q,k))}).map(x=>[x.la,x.lo]);fitTo(o,box,pts,70)},()=>toast(t("mf_denied")),{enableHighAccuracy:true,timeout:15000,maximumAge:0})}
function extras(o,box,kind){const e=box.querySelector(".mfe");
 if(e){box.dataset.h0=box.style.height||"";e.onclick=ev=>{ev.stopPropagation();ev.preventDefault();const big=box.dataset.big==="1";box.dataset.big=big?"0":"1";box.style.height=big?box.dataset.h0:"68vh";e.textContent=big?"⤢":"⤡";o.render();setTimeout(()=>{try{o.fit()}catch(x){}},30)}}
 if(!box.querySelector(".mfme")){const b=document.createElement("button");b.type="button";b.className="mfme";b.textContent="📍";b.setAttribute("aria-label",t("mf_me"));b.onclick=ev=>{ev.stopPropagation();ev.preventDefault();locate(o,box,kind)};box.appendChild(b)}}
const _M=window.MiniMap;
if(typeof _M==="function")window.MiniMap=function(box){const o=_M.apply(this,arguments);
 try{const kind=box&&(box.id==="mfmap"?"full":box.id==="dkmap"?"card":box.id==="mapbox"?"map":null);if(kind){MAPS.set(kind,{o,box});const r1=o.render,f0=o.fit;
  o.render=function(){const c=ctxFor(kind),all=o.mk,A=c&&act(c);
   if(A&&Array.isArray(all)){const f=all.filter(x=>{if(x.me)return true;const k=idx(x);if(k<0)return true;const q=c.steps[k];return !!q&&A.has(kf(q,k))});if(f.some(x=>!x.me))o.mk=f}
   try{return r1.apply(this,arguments)}finally{o.mk=all}};
  o.fit=function(){const c=ctxFor(kind),A=c&&act(c);if(A&&fitVis(o,box,c,A))return;return f0.apply(this,arguments)};
  if(kind!=="full")extras(o,box,kind)}}catch(e){}return o};
function applyMaps(){MAPS.forEach((m,kind)=>{if(!m.box.isConnected){MAPS.delete(kind);return}const c=ctxFor(kind);if(!c)return;if(kind==="full"&&typeof mfAll==="function")mfAll();
  const A=act(c);if(!(A&&fitVis(m.o,m.box,c,A))&&kind!=="full")m.o.fit();m.o.render()});deco()}
function go2(){deco();setTimeout(applyMaps,30)}
function toggleId(kind,k){const c=ctxFor(kind);if(!c)return;const o=c.steps[k];if(!o)return;const s=S(c),key=kf(o,k);if(s.ids.has(key))s.ids.delete(key);else s.ids.add(key);go2()}
function clearSel(kind){const c=ctxFor(kind);if(!c)return;S(c).ids.clear();go2()}
function barHtml(c){const s=S(c),b='<button type="button" class="mfsx">'+esc(t("mf_call"))+'</button>';
 if(s.ids.size)return'<span>'+esc(t("mf_csel",{n:s.ids.size,m:c.steps.length}))+'</span>'+b;return'<span>'+esc(t(c.kind==="full"?"mf_chint":"mf_chint2"))+'</span>'}
function decoFull(c){const P=$("mfp");if(!P)return;const L=P.querySelector("#mfrows");if(!L)return;const A=act(c);
 P.querySelectorAll(".mfr").forEach(r=>{const k=+r.dataset.k,o=c.steps[k],n=r.querySelector(".mfn");if(!o||!n)return;
  if(!n.dataset.mf){n.dataset.mf="1";n.style.width="38px";n.style.height="38px";n.style.lineHeight="38px";n.style.fontSize="15px";n.style.cursor="pointer";n.style.boxSizing="border-box";n.addEventListener("click",ev=>{ev.stopPropagation();ev.preventDefault();toggleId("full",+r.dataset.k)})}
  n.classList.toggle("hol",!!A&&!A.has(kf(o,k)))});
 let b=P.querySelector(":scope > .mfsb");if(!b){b=document.createElement("div");b.className="mfsb";b.onclick=ev=>{if(ev.target.closest(".mfsx"))clearSel("full")};P.insertBefore(b,L)}
 const h=barHtml(c);if(b.dataset.h!==h){b.dataset.h=h;b.innerHTML=h}}
function panelHtml(c){return'<div class="mfsb"></div><div class="mcrows">'+c.steps.map((o,k)=>'<div class="mcr" data-k="'+k+'"><button type="button" class="mcn" aria-label="'+esc(t("mf_ck"))+'">'+(k+1)+'</button><div class="mci"><b>'+(o.time?esc(o.time)+' · ':'')+esc(o.t)+'</b><small>'+esc(o.q)+'</small><small class="w"></small></div><button type="button" class="mce" style="display:none" aria-label="'+esc(t("p_s_edit"))+'">✏️</button><span class="mch">⠠⠠</span></div>').join("")+'</div>'}
function statusOf(c,o){const p=geoC()[geoKey(mapQ(c.tr,c.i,o),c.tr.cc||"")];return Array.isArray(p)?"":(p===0?t("mf_find"):"⏳")}
function updRoute(c){if(c.kind!=="map")return;const a=[...document.querySelectorAll("#main a.btn")].find(x=>/google\.com\/maps\/dir|maps\.apple\.com|waze\.com/.test(x.getAttribute("href")||""));if(!a)return;
 const s=S(c),sel=s.ids.size?c.steps.filter((o,k)=>s.ids.has(kf(o,k))):c.steps;if(!sel.length)return;if(!a.dataset.o)a.dataset.o=a.innerHTML;
 const href=routeUrl(sel),lab=s.ids.size?"🧭 "+esc(t("mf_route_sel",{n:sel.length})):a.dataset.o,key=href+"|"+lab;if(a.dataset.k!==key){a.dataset.k=key;a.setAttribute("href",href);a.innerHTML=lab}}
function updatePanel(c,P){const A=act(c);
 P.querySelectorAll(".mcr").forEach(r=>{const k=+r.dataset.k,o=c.steps[k];if(!o)return;r.querySelector(".mcn").classList.toggle("hol",!!A&&!A.has(kf(o,k)));const w=r.querySelector("small.w"),v=statusOf(c,o);if(w.textContent!==v)w.textContent=v;const e=r.querySelector(".mce"),sh=v===t("mf_find")?"":"none";if(e.style.display!==sh)e.style.display=sh});
 const b=P.querySelector(".mfsb"),h=barHtml(c);if(b.dataset.h!==h){b.dataset.h=h;b.innerHTML=h}updRoute(c)}
function bindPanel(P,kind){
 P.addEventListener("click",ev=>{if(Date.now()-(+P.dataset.nc||0)<500)return;const c=ctxFor(kind);if(!c)return;
  if(ev.target.closest(".mfsx")){clearSel(kind);return}
  const r=ev.target.closest(".mcr");if(!r)return;const k=+r.dataset.k;
  if(ev.target.closest(".mce")){const L=c.tr.days[c.i].s||[];stForm(c.i,L.indexOf(c.steps[k]));return}
  if(!ev.target.closest(".mch"))toggleId(kind,k)});
 let D=null;const mn=()=>$("main");
 function start(){if(!D)return;const rows=[...P.querySelectorAll(".mcr")];D.rows=rows;D.from=rows.indexOf(D.r);D.to=D.from;D.mids=rows.map(r=>{const b=r.getBoundingClientRect();return b.top+b.height/2});const b0=D.r.getBoundingClientRect();let gap=8;if(rows[1]){const a=rows[0].getBoundingClientRect(),b=rows[1].getBoundingClientRect();gap=Math.max(0,b.top-a.bottom)}
  D.h=b0.height+gap;D.sc=mn().scrollTop;D.y=D.ly||D.y;D.on=1;D.r.classList.add("mcd");rows.forEach(r=>{if(r!==D.r)r.classList.add("mcs")});if(navigator.vibrate){try{navigator.vibrate(12)}catch(x){}}}
 P.addEventListener("touchstart",e=>{if(e.touches.length!==1)return;const r=e.target.closest(".mcr");if(!r||e.target.closest(".mfsx,.mce"))return;const t0=e.touches[0];D={r,x:t0.clientX,y:t0.clientY,ly:t0.clientY,on:0};D.timer=setTimeout(start,e.target.closest(".mch")?60:280);e.stopPropagation()},{passive:true});
 P.addEventListener("touchmove",e=>{if(!D)return;const t1=e.touches[0];
  if(!D.on){if(Math.hypot(t1.clientX-D.x,t1.clientY-D.y)>10){clearTimeout(D.timer);D=null}else D.ly=t1.clientY;return}
  e.preventDefault();e.stopPropagation();const m=mn(),dy=t1.clientY-D.y+(m.scrollTop-D.sc),c=D.mids[D.from]+dy;D.r.style.transform="translateY("+dy+"px)";let to=0;D.mids.forEach((mm,j)=>{if(j!==D.from&&mm<c)to++});D.to=to;
  D.rows.forEach((r,j)=>{if(j===D.from)return;let sh=0;if(D.from<to&&j>D.from&&j<=to)sh=-D.h;else if(D.from>to&&j>=to&&j<D.from)sh=D.h;r.style.transform=sh?"translateY("+sh+"px)":""});
  const mb=m.getBoundingClientRect();if(t1.clientY<mb.top+90)m.scrollTop-=12;else if(t1.clientY>mb.bottom-110)m.scrollTop+=12},{passive:false});
 const end=e=>{if(!D)return;clearTimeout(D.timer);const d=D;D=null;if(!d.on)return;e.stopPropagation();P.dataset.nc=Date.now();d.rows.forEach(r=>{r.style.transform="";r.classList.remove("mcd","mcs")});
  if(d.to!==d.from){const c=ctxFor(kind);if(c){const L=c.tr.days[c.i].s||[],fi=L.indexOf(c.steps[d.from]),ti=L.indexOf(c.steps[d.to]);if(fi>=0&&ti>=0){L.splice(ti,0,L.splice(fi,1)[0]);persist()}}}};
 P.addEventListener("touchend",end);P.addEventListener("touchcancel",end)}
function decoPanel(c){const root=c.kind==="map"?$("main"):$("mcard");if(!root)return;const rows=[...root.querySelectorAll(".tdr")];let P=root.querySelector(".mcp");
 if(!P){if(!rows.length||!c.steps.length)return;P=document.createElement("div");P.className="mcp";rows[0].parentNode.insertBefore(P,rows[0]);bindPanel(P,c.kind)}
 rows.forEach(r=>{if(r.style.display!=="none")r.style.display="none"});
 const sig=c.steps.map((o,k)=>kf(o,k)+"~"+(o.time||"")+"~"+o.t+"~"+o.q).join("|")+"|"+LANG;
 if(P.dataset.sig!==sig){P.dataset.sig=sig;P.innerHTML=panelHtml(c)}
 updatePanel(c,P)}
function deco(){try{const a=ctxFor("full");if(a)decoFull(a);const b=ctxFor("card");if(b)decoPanel(b);const m=ctxFor("map");if(m)decoPanel(m)}catch(e){}}
const ap=$("app");if(ap&&window.MutationObserver)new MutationObserver(deco).observe(ap,{childList:true,subtree:true});
})();
