/* Voyage 0.8.5 - carte du jour réparée : lieux repérés au fur et à mesure, mémorisés, jamais bloqués en changeant de jour. */
addStrings({fr:{m_loading:"Chargement de la carte…",m_prog:"Lieux repérés : {a}/{b}",m_nf:"Lieu introuvable : essayez de préciser la ville dans l'étape.",m_ok:"Tous les lieux sont repérés."},en:{m_loading:"Loading the map…",m_prog:"Places found: {a}/{b}",m_nf:"Place not found: try adding the city to the step.",m_ok:"All places found."}});
let MAPTOK=0;
const geoC=()=>LS.get("geo",{});
function geoKey(q,cc){return nz(q)+"|"+(cc||"").toLowerCase()}
function mapQ(tr,i,o){const c=o.c||tr.days[i].z||"";return!c||nz(o.q).includes(nz(c))?o.q:o.q+", "+c}
async function geo2(q,cc){for(const c of cc?[cc.toLowerCase(),""]:[""]){try{const r=await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q="+encodeURIComponent(q)+(c?"&countrycodes="+c:""),{headers:{Accept:"application/json"}});if(!r.ok)continue;const j=await r.json();if(j&&j[0])return[+j[0].lat,+j[0].lon]}catch(e){}}return null}
async function mapDraw(){const tok=++MAPTOK,tr=TR();if(!tr||V.sub!=="map")return;const i=curDay(tr),l=mapSteps(tr,i),box=$("mapbox");if(!box||!l.length)return;
 const st=$("mapst");if(st)st.textContent=t("m_loading");
 try{await leaflet()}catch(e){const s=$("mapst");if(s)s.textContent=t("m_fail");return}
 if(tok!==MAPTOK)return;if(MAPI){try{MAPI.remove()}catch(e){}MAPI=null}
 const m=L.map(box,{attributionControl:false}).setView([48,8],5);MAPI=m;L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18}).addTo(m);
 const lay=L.layerGroup().addTo(m),pts=[],rows=[...document.querySelectorAll("#main .tdr")],cache=geoC(),cc=tr.cc||"";let found=0,line=null;
 const mark=(k,p)=>{pts[k]=p;found++;L.marker(p,{icon:L.divIcon({className:"",html:`<div style="background:#0e7490;color:#fff;border-radius:50%;width:26px;height:26px;line-height:26px;text-align:center;font-weight:800;border:2px solid #fff">${k+1}</div>`,iconSize:[26,26]})}).addTo(lay);
  const ok=pts.filter(Boolean);if(line)m.removeLayer(line);if(ok.length>1)line=L.polyline(ok,{color:"#0e7490",weight:3,dashArray:"6 6"}).addTo(m);if(ok.length)m.fitBounds(ok,{padding:[30,30],maxZoom:15});if(rows[k])rows[k].insertAdjacentHTML("afterbegin","📍 ")};
 const todo=[];l.forEach((o,k)=>{const q=mapQ(tr,i,o),key=geoKey(q,cc),c=cache[key];if(Array.isArray(c))mark(k,c);else if(c===0){if(rows[k])rows[k].insertAdjacentHTML("afterbegin","❓ ")}else{todo.push({k,q,key});if(rows[k])rows[k].insertAdjacentHTML("afterbegin","⏳ ")}});
 const upd=()=>{const s=$("mapst");if(s&&tok===MAPTOK)s.textContent=todo.length?t("m_prog",{a:found,b:l.length}):""};upd();
 if(!navigator.onLine)return;let nf=0;
 for(const x of todo){if(tok!==MAPTOK)return;let p=await geo2(x.q,cc);if(tok!==MAPTOK)return;const c2=geoC();c2[x.key]=p||0;LS.set("geo",c2);
  const row=rows[x.k];if(row&&row.textContent.startsWith("⏳"))row.firstChild.textContent=row.firstChild.textContent.replace("⏳",p?"📍":"❓");
  if(p){found++;pts[x.k]=p;L.marker(p,{icon:L.divIcon({className:"",html:`<div style="background:#0e7490;color:#fff;border-radius:50%;width:26px;height:26px;line-height:26px;text-align:center;font-weight:800;border:2px solid #fff">${x.k+1}</div>`,iconSize:[26,26]})}).addTo(lay);const ok=pts.filter(Boolean);if(line)m.removeLayer(line);if(ok.length>1)line=L.polyline(ok,{color:"#0e7490",weight:3,dashArray:"6 6"}).addTo(m);m.fitBounds(ok,{padding:[30,30],maxZoom:15})}else nf++;
  upd();await new Promise(r=>setTimeout(r,1100))}
 if(tok===MAPTOK){const s=$("mapst");if(s)s.textContent=nf?t("m_nf"):""}}
