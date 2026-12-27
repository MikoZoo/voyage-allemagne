/* Voyage 0.8.7 - carte maison (sans Leaflet) : fond OpenStreetMap, repli automatique CARTO, repères, trait, glisser et boutons + / −. */
addStrings({fr:{mm_tiles:"Fond de carte indisponible : les repères restent affichés.",mm_cr:"© OpenStreetMap"},en:{mm_tiles:"Map background unavailable: pins are still shown.",mm_cr:"© OpenStreetMap"}});
const MMT=["https://tile.openstreetmap.org/{z}/{x}/{y}.png","https://a.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png"];
function mmProj(la,lo,z){const s=256*Math.pow(2,z),sn=Math.sin(la*Math.PI/180);return[(lo+180)/360*s,(.5-Math.log((1+sn)/(1-sn))/(4*Math.PI))*s]}
function MiniMap(box){const o={z:5,cx:0,cy:0,prov:0,err:0,sw:0,tiles:new Map(),mk:[],drag:null,raf:0,fail:0};
 box.innerHTML="";box.style.position="relative";box.style.overflow="hidden";box.style.touchAction="none";box.style.userSelect="none";
 const mkL=(tag,ns)=>{const e=ns?document.createElementNS(ns,tag):document.createElement(tag);e.style.cssText="position:absolute;left:0;top:0;width:100%;height:100%";box.appendChild(e);return e};
 const tl=mkL("div"),sv=mkL("svg","http://www.w3.org/2000/svg"),ml=mkL("div");sv.style.pointerEvents="none";ml.style.pointerEvents="none";
 const ct=document.createElement("div");ct.style.cssText="position:absolute;right:8px;top:8px;display:flex;flex-direction:column;gap:6px;z-index:5";
 ct.innerHTML=`<button type="button" style="width:2.4rem;height:2.4rem;border:0;border-radius:.7rem;background:#fff;box-shadow:0 1px 6px #0004;font-size:1.3rem;font-weight:700">+</button><button type="button" style="width:2.4rem;height:2.4rem;border:0;border-radius:.7rem;background:#fff;box-shadow:0 1px 6px #0004;font-size:1.3rem;font-weight:700">−</button>`;box.appendChild(ct);
 const cr=document.createElement("div");cr.textContent=t("mm_cr");cr.style.cssText="position:absolute;left:6px;bottom:4px;font-size:10px;color:#334155;background:#ffffffaa;padding:0 4px;border-radius:4px;z-index:5";box.appendChild(cr);
 const W=()=>box.clientWidth||300,H=()=>box.clientHeight||300;
 o.render=()=>{const w=W(),h=H(),x0=o.cx-w/2,y0=o.cy-h/2,n=Math.pow(2,o.z),keep=new Set();
  for(let ty=Math.floor(y0/256);ty<=Math.floor((y0+h)/256);ty++){if(ty<0||ty>=n)continue;for(let tx=Math.floor(x0/256);tx<=Math.floor((x0+w)/256);tx++){const wx=((tx%n)+n)%n,key=o.prov+"/"+o.z+"/"+tx+"/"+ty;keep.add(key);let im=o.tiles.get(key);
    if(!im){im=new Image();im.alt="";im.draggable=false;im.style.cssText="position:absolute;width:256px;height:256px;max-width:none;pointer-events:none";im.dataset.p=o.prov;im.onerror=()=>{if(+im.dataset.p!==o.prov)return;o.err++;if(o.err>=3&&!o.sw){o.sw=1;o.prov=1;o.tiles.forEach(x=>x.remove());o.tiles.clear();o.render()}else if(o.sw&&o.err>=9&&!o.fail){o.fail=1;if(o.onfail)o.onfail()}};im.src=MMT[o.prov].replace("{z}",o.z).replace("{x}",wx).replace("{y}",ty);o.tiles.set(key,im);tl.appendChild(im)}
    im.style.left=Math.round(tx*256-x0)+"px";im.style.top=Math.round(ty*256-y0)+"px"}}
  o.tiles.forEach((im,k)=>{if(!keep.has(k)){im.remove();o.tiles.delete(k)}});
  const P=o.mk.map(m=>({m,p:mmProj(m.la,m.lo,o.z)}));
  ml.innerHTML="";P.forEach(q=>{const d=document.createElement("div");d.style.cssText=`position:absolute;left:${q.p[0]-x0}px;top:${q.p[1]-y0}px;transform:translate(-50%,-50%);${q.m.fn?"pointer-events:auto":""}`;d.innerHTML=q.m.html;if(q.m.fn)d.onclick=q.m.fn;ml.appendChild(d)});
  const L2=P.filter(q=>q.m.line!==false);sv.innerHTML=L2.length>1?`<polyline fill="none" stroke="#0e7490" stroke-width="3" stroke-dasharray="6 6" points="${L2.map(q=>(q.p[0]-x0).toFixed(1)+","+(q.p[1]-y0).toFixed(1)).join(" ")}"/>`:""};
 const rr=()=>{if(!o.raf)o.raf=requestAnimationFrame(()=>{o.raf=0;o.render()})};
 o.fit=()=>{const w=W()-70,h=H()-70;if(!o.mk.length)return;for(let z=16;z>=2;z--){const q=o.mk.map(m=>mmProj(m.la,m.lo,z)),xs=q.map(a=>a[0]),ys=q.map(a=>a[1]),bw=Math.max(...xs)-Math.min(...xs),bh=Math.max(...ys)-Math.min(...ys);if((bw<=w&&bh<=h)||z===2){o.z=z;o.cx=(Math.max(...xs)+Math.min(...xs))/2;o.cy=(Math.max(...ys)+Math.min(...ys))/2;break}}o.render()};
 o.add=(la,lo,html,fn,line)=>{o.mk.push({la,lo,html,fn,line});};
 o.zoom=d=>{const z2=Math.max(2,Math.min(18,o.z+d));if(z2===o.z)return;const f=Math.pow(2,z2-o.z);o.cx*=f;o.cy*=f;o.z=z2;o.render()};
 ct.children[0].onclick=()=>o.zoom(1);ct.children[1].onclick=()=>o.zoom(-1);
 box.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;o.drag={x:e.clientX,y:e.clientY};try{box.setPointerCapture(e.pointerId)}catch(x){}});
 box.addEventListener("pointermove",e=>{if(!o.drag)return;o.cx-=e.clientX-o.drag.x;o.cy-=e.clientY-o.drag.y;o.drag={x:e.clientX,y:e.clientY};rr()});
 ["pointerup","pointercancel"].forEach(ev=>box.addEventListener(ev,()=>{o.drag=null}));
 o.render();return o}
const mmPin=k=>`<div style="background:#0e7490;color:#fff;border-radius:50%;width:26px;height:26px;line-height:26px;text-align:center;font-weight:800;border:2px solid #fff;box-shadow:0 1px 4px #0006">${k+1}</div>`;
async function mapDraw(){const tok=++MAPTOK,tr=TR();if(!tr||V.sub!=="map")return;const i=curDay(tr),l=mapSteps(tr,i),box=$("mapbox");if(!box||!l.length)return;
 const m=MiniMap(box);MAPI=m;m.onfail=()=>{const s=$("mapst");if(s)s.textContent=t("mm_tiles")};
 const rows=[...document.querySelectorAll("#main .tdr")],cache=geoC(),cc=tr.cc||"";let found=0;
 const put=(k,p)=>{m.add(p[0],p[1],mmPin(k));found++;m.fit()};
 const todo=[];l.forEach((o,k)=>{const q=mapQ(tr,i,o),key=geoKey(q,cc),c=cache[key];if(Array.isArray(c)){put(k,c);if(rows[k])rows[k].insertAdjacentHTML("afterbegin","📍 ")}else if(c===0){if(rows[k])rows[k].insertAdjacentHTML("afterbegin","❓ ")}else{todo.push({k,q,key});if(rows[k])rows[k].insertAdjacentHTML("afterbegin","⏳ ")}});
 if(!found){m.cx=mmProj(48,9,5)[0];m.cy=mmProj(48,9,5)[1];m.render()}
 const upd=()=>{const s=$("mapst");if(s&&tok===MAPTOK&&!m.fail)s.textContent=todo.length?t("m_prog",{a:found,b:l.length}):""};upd();
 if(!navigator.onLine)return;let nf=0;
 for(const x of todo){if(tok!==MAPTOK)return;const p=await geo2(x.q,cc);if(tok!==MAPTOK)return;const c2=geoC();c2[x.key]=p||0;LS.set("geo",c2);
  const row=rows[x.k];if(row&&row.firstChild&&row.firstChild.textContent.startsWith("⏳"))row.firstChild.textContent=row.firstChild.textContent.replace("⏳",p?"📍":"❓");
  if(p)put(x.k,p);else nf++;upd();await new Promise(r=>setTimeout(r,1100))}
 if(tok===MAPTOK){const s=$("mapst");if(s&&!m.fail)s.textContent=nf?t("m_nf"):""}}
async function phMap(){const tr=TR(),pts=phAll(tr).filter(x=>x.la!=null),st=$("phmapst"),box=$("phmap");if(!box)return;if(!pts.length){if(st)st.textContent=t("ph_nomap");return}
 const m=MiniMap(box);MAPI=m;m.onfail=()=>{if(st)st.textContent=t("mm_tiles")};m.render();
 for(const x of pts){const u=await phUrl(x.id,true);if(!box.isConnected)return;m.add(x.la,x.lo,`<div style="width:44px;height:44px;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 8px #0006;background:#0e7490 center/cover;${u?`background-image:url(${u})`:""}"></div>`,()=>phView(x.id),false)}
 m.fit()}
