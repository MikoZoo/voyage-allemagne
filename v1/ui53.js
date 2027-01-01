/* 0.9.112 - Carte du jour : tout sur le même écran. Sur la carte de la page Aujourd'hui (et dans le plein écran ⤢) : une pastille ○ à gauche de chaque lieu pour n'afficher que les lieux cochés (numéros d'origine conservés, carte recadrée aussitôt) ; toucher un lieu l'affiche seul, le retoucher revient à la sélection ; « Tout afficher » efface tout. La sélection est partagée entre la carte et le plein écran. Corrige aussi le filtre de 0.9.111, qui ne reconnaissait pas les repères. Aucune IA. */
addStrings({fr:{mf_csel:"Sélection : {n} sur {m}",mf_one:"Un seul lieu affiché",mf_call:"Tout afficher",mf_chint:"Cochez des lieux pour n'afficher qu'eux sur la carte ; les numéros restent les mêmes.",mf_chint2:"Touchez un lieu pour le voir seul, ou cochez ○ pour en garder plusieurs.",mf_ck:"Afficher sur la carte"},en:{mf_csel:"Selection: {n} of {m}",mf_one:"One place shown",mf_call:"Show all",mf_chint:"Tick places to show only them on the map; the numbers stay the same.",mf_chint2:"Tap a place to see it alone, or tick ○ to keep several.",mf_ck:"Show on the map"}});
(function(){
const s=document.createElement("style");s.textContent=".mfck{flex:none;width:26px;height:26px;border-radius:50%;border:2px solid #94a3b8;background:#fff;color:#fff;font-size:14px;font-weight:800;padding:0;line-height:22px;text-align:center}.mfck.on{background:#22c55e;border-color:#22c55e}.mfsb{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:#64748b;padding:4px 2px}.mfsx{border:0;border-radius:10px;background:#e2e8f0;color:#0f172a;font-weight:700;padding:7px 10px;font-size:12px;flex:none}";document.head.appendChild(s);
const st={},MAPS=new Map();
const S=c=>{const k=c.tr.id+":"+c.i;return st[k]||(st[k]={ids:new Set(),focus:null})};
const kf=(o,k)=>o.id||("k"+k);
const dayFor=tr=>V.sub==="today"?(status(tr).k===""?todayIdx(tr):curDay(tr)):curDay(tr);
function ctxFor(kind){const tr=TR();if(!tr)return null;let i;
 if(kind==="full"){const d=$("mfd"),m=d&&/^J(\d+)/.exec(d.textContent||"");if(!$("mfull")||!m)return null;i=+m[1]-1}
 else{if(V.scr!=="trip"||V.sub!=="today"||!$("mcard"))return null;i=dayFor(tr)}
 if(!tr.days[i])return null;return{tr,i,kind,steps:mapSteps(tr,i)}}
function act(c){const s=S(c);if(s.focus)return new Set([s.focus]);return s.ids.size?s.ids:null}
const PIN=/line-height:26px[^>]*>(\d+)</,idx=x=>{const m=PIN.exec(x.html||"");return m?+m[1]-1:-1};
function fitVis(o,box,c,A){const L=(o.mk||[]).filter(x=>{if(x.me)return false;const k=idx(x),q=c.steps[k];return k>=0&&q&&A.has(kf(q,k))});if(!L.length)return false;
 const m=c.kind==="full"?90:70,W=Math.max(100,(box.clientWidth||300)-m),H=Math.max(100,(box.clientHeight||300)-m);
 for(let z=16;z>=2;z--){const q=L.map(p=>mmProj(p.la,p.lo,z)),xs=q.map(a=>a[0]),ys=q.map(a=>a[1]),bw=Math.max(...xs)-Math.min(...xs),bh=Math.max(...ys)-Math.min(...ys);if((bw<=W&&bh<=H)||z===2){o.z=z;o.cx=(Math.max(...xs)+Math.min(...xs))/2;o.cy=(Math.max(...ys)+Math.min(...ys))/2;break}}
 o.render();return true}
const _M=window.MiniMap;
if(typeof _M==="function")window.MiniMap=function(box){const o=_M.apply(this,arguments);
 try{const kind=box&&(box.id==="mfmap"?"full":box.id==="dkmap"?"card":null);if(kind){MAPS.set(kind,{o,box});const r1=o.render,f0=o.fit;
  o.render=function(){const c=ctxFor(kind),all=o.mk,A=c&&act(c);
   if(A&&Array.isArray(all)){const f=all.filter(x=>{if(x.me)return true;const k=idx(x);if(k<0)return true;const q=c.steps[k];return !!q&&A.has(kf(q,k))});if(f.some(x=>!x.me))o.mk=f}
   try{return r1.apply(this,arguments)}finally{o.mk=all}};
  o.fit=function(){const c=ctxFor(kind),A=c&&act(c);if(A&&fitVis(o,box,c,A))return;return f0.apply(this,arguments)}}}catch(e){}return o};
function apply(){MAPS.forEach((m,kind)=>{if(!m.box.isConnected){MAPS.delete(kind);return}const c=ctxFor(kind);if(!c)return;if(kind==="full"&&typeof mfAll==="function")mfAll();
  const A=act(c);if(!(A&&fitVis(m.o,m.box,c,A))&&kind==="card")m.o.fit();m.o.render()});deco()}
function toggleId(kind,k){const c=ctxFor(kind);if(!c)return;const o=c.steps[k];if(!o)return;const s=S(c),key=kf(o,k);s.focus=null;if(s.ids.has(key))s.ids.delete(key);else s.ids.add(key);apply()}
function toggleFocus(kind,k){const c=ctxFor(kind);if(!c)return;const o=c.steps[k];if(!o)return;const s=S(c),key=kf(o,k);s.focus=s.focus===key?null:key;apply()}
function clearSel(kind){const c=ctxFor(kind);if(!c)return;const s=S(c);s.ids.clear();s.focus=null;apply()}
function setCk(b,on){b.classList.toggle("on",on);const v=on?"✓":"";if(b.textContent!==v)b.textContent=v}
function mkCk(kind,k){const b=document.createElement("button");b.type="button";b.className="mfck";b.setAttribute("aria-label",t("mf_ck"));b.onclick=ev=>{ev.stopPropagation();ev.preventDefault();toggleId(kind,k)};return b}
function setBar(parent,before,c){const s=S(c);let h;
 if(s.focus)h='<span>'+esc(t("mf_one"))+'</span><button type="button" class="mfsx">'+esc(t("mf_call"))+'</button>';
 else if(s.ids.size)h='<span>'+esc(t("mf_csel",{n:s.ids.size,m:c.steps.length}))+'</span><button type="button" class="mfsx">'+esc(t("mf_call"))+'</button>';
 else h='<span>'+esc(t(c.kind==="full"?"mf_chint":"mf_chint2"))+'</span>';
 let b=parent.querySelector(":scope > .mfsb");if(!b){b=document.createElement("div");b.className="mfsb";b.onclick=ev=>{if(ev.target.closest(".mfsx"))clearSel(c.kind)};parent.insertBefore(b,before)}
 if(b.innerHTML!==h)b.innerHTML=h}
function decoFull(c){const P=$("mfp");if(!P)return;const L=P.querySelector("#mfrows");if(!L)return;const s=S(c);
 P.querySelectorAll(".mfr").forEach(r=>{const k=+r.dataset.k,o=c.steps[k];if(!o)return;let b=r.querySelector(".mfck");if(!b){b=mkCk("full",k);r.insertBefore(b,r.firstChild)}setCk(b,s.ids.has(kf(o,k)))});
 if(!P.querySelector(".mfsb")||P.querySelector(":scope > .mfsb"))setBar(P,L,c)}
function decoCard(c){const rows=[...$("mcard").querySelectorAll(".tdr")];if(!rows.length||rows.length!==c.steps.length)return;const s=S(c);
 rows.forEach((r,k)=>{const o=c.steps[k];let b=r.querySelector(".mfck");if(!b){b=mkCk("card",k);b.style.order="-1";r.appendChild(b)}
  if(!r.dataset.mf){r.dataset.mf="1";r.style.cursor="pointer";r.addEventListener("click",ev=>{if(ev.target.closest(".mfck,.dgh"))return;const cc=ctxFor("card");if(!cc)return;const kk=[...$("mcard").querySelectorAll(".tdr")].indexOf(r);if(kk>=0)toggleFocus("card",kk)})}
  const key=kf(o,k);setCk(b,s.ids.has(key));const bg=s.focus===key?"#e0f2fe":"";if(r.style.background!==bg)r.style.background=bg});
 setBar(rows[0].parentNode,rows[0],c)}
function deco(){try{const a=ctxFor("full");if(a)decoFull(a);const b=ctxFor("card");if(b)decoCard(b)}catch(e){}}
const ap=$("app");if(ap&&window.MutationObserver)new MutationObserver(deco).observe(ap,{childList:true,subtree:true});
})();
