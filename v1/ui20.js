/* 0.9.35 - Carte du jour repliable en bas de « Programme » et d'« Aujourd'hui » (dépliée une fois, elle reste dépliée sur tous les jours et les deux écrans) ; thème sombre : les tuiles restées blanches deviennent lisibles. */
addStrings({fr:{dk_t:"Carte du jour",dk_n:"{n} lieu(x)",dk_none:"Aucun lieu ce jour-là",dk_full:"Plein écran",dk_route:"Itinéraire"},en:{dk_t:"Day map",dk_n:"{n} place(s)",dk_none:"No place that day",dk_full:"Full screen",dk_route:"Route"}});
(function(){
const s=document.createElement("style");s.textContent="#mdock{position:absolute;left:0;right:0;bottom:0;z-index:22;background:#fff;color:var(--ink);border-radius:20px 20px 0 0;box-shadow:0 -6px 24px #0f172a26;padding-bottom:env(safe-area-inset-bottom,0px);display:none}.mdb{position:relative;display:flex;align-items:center;gap:8px;width:100%;border:0;background:none;padding:18px 18px 10px;font-size:15px;color:inherit;text-align:start}.mdb span{flex:1}.mdb small{color:var(--mut)}.mdb em{font-style:normal;color:var(--mut);font-size:18px}.mdg{position:absolute;top:7px;left:50%;width:38px;height:4px;margin-left:-19px;border-radius:9px;background:#cbd5e1}.mdm{padding:0 12px 10px}#dkmap{height:clamp(200px,34vh,340px);border-radius:16px;overflow:hidden;background:#cbd5e1}.mdf{display:flex;align-items:center;gap:8px;padding:8px 2px 0}.mdf span{flex:1;font-size:12px;color:var(--mut)}.mda{border:1.5px solid var(--g2);color:var(--g2);background:none;border-radius:99px;padding:6px 12px;font-size:13px;font-weight:700;text-decoration:none;white-space:nowrap}html.dark #mdock{background:#16213a;color:#e5e7eb}html.dark .mdg{background:#475569}html.dark .mda{color:#5eead4;border-color:#2dd4bf}#app.dkon #main{padding-bottom:calc(var(--dkh,0px) + 1.4rem)!important}#app.dkon #fab{bottom:calc(var(--dkh,0px) + 14px)!important}";document.head.appendChild(s);
let DM=LS.get("dockmap",0)?1:0,TOK=0,SIG="";
const on=()=>V.scr==="trip"&&(V.sub==="plan"||V.sub==="today")&&TR();
const dayOf=tr=>V.sub==="today"?todayIdx(tr):curDay(tr);
function dockSync(){const a=$("app");let d=$("mdock");
 if(!on()){if(d)d.style.display="none";a.classList.remove("dkon");if(SIG){TOK++;SIG=""}return}
 const tr=TR(),i=dayOf(tr),l=mapSteps(tr,i),sg=tr.id+"|"+i+"|"+DM+"|"+LANG+"|"+l.map(o=>o.q+"~"+(o.c||"")).join(";")+"|"+(tr.days[i].z||"");
 if(!d){d=document.createElement("div");d.id="mdock";a.appendChild(d)}
 d.style.display="block";
 if(sg!==SIG){SIG=sg;const tk=++TOK;
  d.innerHTML=`<button class="mdb" type="button" aria-expanded="${DM?"true":"false"}" onclick="dockToggle()"><i class="mdg"></i><span>🗺 <b>${esc(t("dk_t"))}</b> · J${i+1}</span><small>${esc(l.length?t("dk_n",{n:l.length}):t("dk_none"))}</small><em>${DM?"▾":"▴"}</em></button>`+(DM?`<div class="mdm"><div id="dkmap"></div><div class="mdf"><span id="dkst"></span>${l.length?`<a class="mda" target="_blank" rel="noopener" href="${routeUrl(l)}">🧭 ${esc(t("dk_route"))}</a>`:""}<button class="mda" type="button" onclick="dockFull(${i})">⤢ ${esc(t("dk_full"))}</button></div></div>`:"");
  if(DM)dockDraw(tr,i,tk)}
 a.classList.add("dkon");a.style.setProperty("--dkh",d.offsetHeight+"px")}
function dockToggle(){DM=DM?0:1;LS.set("dockmap",DM);SIG="";dockSync()}
function dockFull(i){V.pd=i;openSub("map")}
async function dockDraw(tr,i,tk){const box=$("dkmap"),l=mapSteps(tr,i);if(!box)return;
 if(!l.length){box.innerHTML="";return}
 const m=MiniMap(box),cache=geoC(),cc=tr.cc||"",todo=[],st=()=>$("dkst");let found=0;
 const put=(k,p)=>{m.add(p[0],p[1],mmPin(k));found++;m.fit()};
 l.forEach((o,k)=>{const q=mapQ(tr,i,o),key=geoKey(q,cc),c=cache[key];if(Array.isArray(c))put(k,c);else if(c!==0)todo.push({k,q,key})});
 if(!found){const p=mmProj(48,9,5);m.cx=p[0];m.cy=p[1];m.render()}
 m.onfail=()=>{if(st()&&tk===TOK)st().textContent=t("mm_tiles")};
 const upd=()=>{if(st()&&tk===TOK&&!m.fail)st().textContent=todo.length?t("m_prog",{a:found,b:l.length}):""};upd();
 if(!navigator.onLine)return;
 for(const x of todo){if(tk!==TOK)return;const p=await geo2(x.q,cc);if(tk!==TOK)return;const c2=geoC();c2[x.key]=p||0;LS.set("geo",c2);if(p)put(x.k,p);upd();await new Promise(r=>setTimeout(r,1100))}
 if(tk===TOK&&st()&&!m.fail)st().textContent=""}
const rgba=c=>{const m=(c||"").match(/[\d.]+/g);return m&&m.length>=3?m.map(Number):[0,0,0,1]};
const lumOf=a=>(.299*a[0]+.587*a[1]+.114*a[2])/255;
const SKIP="#mapbox,#dkmap,#phmap,svg,img,canvas,video,input,select,textarea";
function darkFix(){const root=$("main"),dark=document.documentElement.classList.contains("dark");if(!root)return;
 if(!dark){root.querySelectorAll("[data-dkfix]").forEach(e=>{e.style.removeProperty("background-color");e.style.removeProperty("color");e.removeAttribute("data-dkfix")});return}
 root.querySelectorAll("*").forEach(e=>{if(e.dataset.dkfix||e.closest(SKIP))return;const cs=getComputedStyle(e),b=rgba(cs.backgroundColor),al=b.length>3?b[3]:1;
  if(al>=.6&&lumOf(b)>=.82){e.style.setProperty("background-color","#16213a","important");e.dataset.dkfix="1";
   if(lumOf(rgba(cs.color))<.55)e.style.setProperty("color","#e5e7eb","important");
   e.querySelectorAll("*").forEach(k=>{if(k.dataset.dkfix||k.closest(SKIP))return;if(lumOf(rgba(getComputedStyle(k).color))<.3){k.style.setProperty("color","#e5e7eb","important");k.dataset.dkfix="1"}})}})}
let MT=0;const mo=new MutationObserver(()=>{clearTimeout(MT);MT=setTimeout(()=>{try{darkFix()}catch(e){}},80)});
const _r=render;render=function(){const x=_r.apply(this,arguments);try{dockSync()}catch(e){}try{darkFix()}catch(e){}return x};
new MutationObserver(()=>{try{darkFix()}catch(e){}}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});if($("main"))mo.observe($("main"),{childList:true,subtree:true});
window.addEventListener("resize",()=>{try{SIG="";dockSync()}catch(e){}});
Object.assign(window,{dockToggle,dockFull,dockSync,darkFix});try{dockSync();darkFix()}catch(e){}})();
