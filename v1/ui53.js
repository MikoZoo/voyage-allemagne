/* 0.9.111 - Carte du jour en plein écran : une pastille ○ à gauche de chaque lieu ; dès qu'un lieu est coché, la carte n'affiche que les lieux cochés (avec leurs numéros d'origine, reliés dans l'ordre) et se recadre aussitôt. « Tout afficher » efface la sélection. Aucune IA. */
addStrings({fr:{mf_csel:"Sélection : {n} sur {m}",mf_call:"Tout afficher",mf_chint:"Cochez des lieux pour n'afficher qu'eux sur la carte ; les numéros restent les mêmes.",mf_ck:"Afficher sur la carte"},en:{mf_csel:"Selection: {n} of {m}",mf_call:"Show all",mf_chint:"Tick places to show only them on the map; the numbers stay the same.",mf_ck:"Show on the map"}});
(function(){
const s=document.createElement("style");s.textContent=".mfck{flex:none;width:26px;height:26px;border-radius:50%;border:2px solid #94a3b8;background:#fff;color:#fff;font-size:14px;font-weight:800;padding:0;line-height:22px;text-align:center}.mfck.on{background:#22c55e;border-color:#22c55e}.mfsb{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:#334155;padding:4px 6px}.mfsx{border:0;border-radius:10px;background:#e2e8f0;color:#0f172a;font-weight:700;padding:7px 10px;font-size:12px}";document.head.appendChild(s);
const st={i:-1,ids:new Set(),M:null};
const kf=(o,k)=>o.id||("k"+k);
function cur(){const tr=TR(),d=$("mfd"),m=d&&/^J(\d+)/.exec(d.textContent||"");if(!tr||!m)return null;const i=+m[1]-1;if(!tr.days[i])return null;return{tr,i,steps:mapSteps(tr,i)}}
function sync(c){if(!c){st.i=-1;st.ids.clear();return null}if(st.i!==c.i){st.i=c.i;st.ids.clear()}return c}
const _p=window.mmPin;
if(typeof _p==="function")window.mmPin=function(k){const h=_p.apply(this,arguments);return typeof h==="string"?'<span data-pk="'+k+'" style="display:contents">'+h+'</span>':h};
const _M=window.MiniMap;
if(typeof _M==="function")window.MiniMap=function(box){const o=_M.apply(this,arguments);
 try{if(box&&box.id==="mfmap"){st.M=o;const r1=o.render;o.render=function(){const c=sync(cur()),all=o.mk;
  if(c&&st.ids.size&&Array.isArray(all)){const f=all.filter(x=>{if(x.me)return true;const m=/data-pk="(\d+)"/.exec(x.html||"");if(!m)return true;const k=+m[1],q=c.steps[k];return !!q&&st.ids.has(kf(q,k))});if(f.some(x=>!x.me))o.mk=f}
  try{return r1.apply(this,arguments)}finally{o.mk=all}}}}catch(e){}return o};
function fitSel(){const c=cur(),M=st.M;if(!c||!M||!st.ids.size)return;const tr=c.tr,C=geoC(),cc=tr.cc||"",pts=[];
 c.steps.forEach((o,k)=>{if(!st.ids.has(kf(o,k)))return;const g=C[geoKey(mapQ(tr,c.i,o),cc)];if(Array.isArray(g))pts.push(g)});
 const b=$("mfmap");if(!pts.length||!b)return;const W=Math.max(100,b.clientWidth-90),H=Math.max(100,b.clientHeight-90);
 for(let z=15;z>=2;z--){const q=pts.map(p=>mmProj(p[0],p[1],z)),xs=q.map(a=>a[0]),ys=q.map(a=>a[1]),bw=Math.max(...xs)-Math.min(...xs),bh=Math.max(...ys)-Math.min(...ys);if((bw<=W&&bh<=H)||z===2){M.z=z;M.cx=(Math.max(...xs)+Math.min(...xs))/2;M.cy=(Math.max(...ys)+Math.min(...ys))/2;break}}M.render()}
function toggle(k){const c=sync(cur());if(!c)return;const o=c.steps[k];if(!o)return;const key=kf(o,k);if(st.ids.has(key))st.ids.delete(key);else st.ids.add(key);
 if(typeof mfAll==="function")mfAll();fitSel()}
function clearSel(){st.ids.clear();if(typeof mfAll==="function")mfAll()}
function deco(){const P=$("mfp");if(!P){if(st.i!==-1){st.i=-1;st.ids.clear()}return}const c=sync(cur());if(!c)return;
 P.querySelectorAll(".mfr").forEach(r=>{if(r.querySelector(".mfck"))return;const k=+r.dataset.k,o=c.steps[k];if(!o)return;const on=st.ids.has(kf(o,k)),b=document.createElement("button");b.type="button";b.className="mfck"+(on?" on":"");b.textContent=on?"✓":"";b.setAttribute("aria-label",t("mf_ck"));b.onclick=ev=>{ev.stopPropagation();ev.preventDefault();toggle(k)};r.insertBefore(b,r.firstChild)});
 const L=P.querySelector("#mfrows");if(L&&!P.querySelector(".mfsb")){const d=document.createElement("div");d.className="mfsb";
  if(st.ids.size){d.innerHTML='<span>'+esc(t("mf_csel",{n:st.ids.size,m:c.steps.length}))+'</span><button type="button" class="mfsx">'+esc(t("mf_call"))+'</button>';d.querySelector("button").onclick=clearSel}
  else d.innerHTML='<span>'+esc(t("mf_chint"))+'</span>';P.insertBefore(d,L)}}
const a=$("app");if(a&&window.MutationObserver)new MutationObserver(deco).observe(a,{childList:true,subtree:true});
})();
