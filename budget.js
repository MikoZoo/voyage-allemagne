const BUD_V="2026-12-27-k";
const XCAT=[["🍽","Restaurants","#f59e0b"],["🛒","Courses","#22c55e"],["🏨","Hébergement","#6366f1"],["⛽","Carburant","#ef4444"],["🚆","Transport","#0ea5e9"],["🅿️","Parking et péages","#64748b"],["🎟","Activités","#ec4899"],["🛍","Shopping","#a855f7"],["💊","Santé","#14b8a6"],["🎁","Cadeaux","#f97316"],["❓","Autre","#94a3b8"]];
const XCUR=["EUR","USD","GBP","CHF","SEK","NOK","DKK","PLN","CZK","HUF","CAD","AUD","JPY","TRY","MAD"];
const BX={tab:"day",day:0,stage:"main",edit:null,cat:"Restaurants",err:"",rates:null,fxd:false};
function xcfg(){S[0]=S[0]||{};if(!S[0].xc)S[0].xc={};const c=S[0].xc;if(!c.b)c.b="EUR";if(!c.p)c.p=["Moi"];return c}
function xcats(){return XCAT.concat(xcfg().k||[])}
function xcat(n){return xcats().find(x=>x[1]===n)||["❓",n||"Autre","#94a3b8"]}
function xall(){const r=[];D.forEach((d,i)=>{const a=S[i]&&S[i].ex;if(a)a.forEach((e,j)=>r.push({i,j,e}))});return r}
function fm(n,c){try{return new Intl.NumberFormat("fr-FR",{style:"currency",currency:c}).format(n)}catch(e){return n.toFixed(2)+" "+c}}
function xconv(a,cu,b){if(cu===b)return a;const r=BX.rates||{EUR:1},f=r[cu],t=r[b];return f&&t?a/f*t:null}
function xsum(l){const b=xcfg().b;let t=0,m=0;l.forEach(x=>{const v=xconv(x.e.a,x.e.c,b);if(v==null)m++;else t+=v});return{t,m}}
async function fxLoad(){let fx=null;try{fx=JSON.parse(localStorage.getItem("voy-fx")||"null")}catch(e){}
 BX.rates=fx&&fx.r?fx.r:{EUR:1};const td=new Date().toISOString().slice(0,10);if(fx&&fx.d===td)return;
 for(const u of["https://api.frankfurter.dev/v1/latest?base=EUR","https://api.frankfurter.app/latest?from=EUR"]){try{const r=await fetch(u);if(!r.ok)continue;const j=await r.json();if(j&&j.rates){j.rates.EUR=1;BX.rates=j.rates;BX.fxd=true;localStorage.setItem("voy-fx",JSON.stringify({d:td,r:j.rates}));xView();return}}catch(e){}}}
function xClose(){const p=document.getElementById("xpop");if(p)p.remove()}
function openExp(){xClose();const c=xcfg();if(BX.day>=D.length||BX.day<0)BX.day=0;
 const n=new Date(),ds=n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0"),ti=D.findIndex((d,i)=>iso(i)===ds);BX.day=ti>=0?ti:Math.min(cur,D.length-1);
 BX.stage="main";BX.tab="day";BX.err="";const p=document.createElement("div");p.className="pop";p.id="xpop";p.innerHTML=`<div id="xbox" style="max-height:92vh;overflow:auto;max-width:440px;width:100%"></div>`;document.body.appendChild(p);xView();fxLoad()}
function xDay(d){BX.day=Math.max(0,Math.min(D.length-1,BX.day+d));xView()}
function xTab(t){BX.tab=t;xView()}
function xDonut(l,tot){const b=xcfg().b,m={};l.forEach(x=>{const v=xconv(x.e.a,x.e.c,b);if(v!=null)m[x.e.k]=(m[x.e.k]||0)+v});const ks=Object.keys(m).sort((a,c)=>m[c]-m[a]),C=251.33;let off=0,s="";
 ks.forEach(k=>{const d=tot>0?m[k]/tot*C:0;s+=`<circle r="40" cx="50" cy="50" fill="none" stroke="${xcat(k)[2]}" stroke-width="18" stroke-dasharray="${d} ${C-d}" stroke-dashoffset="${-off}" transform="rotate(-90 50 50)"/>`;off+=d});
 const svg=`<svg viewBox="0 0 100 100" style="width:170px;height:170px;display:block;margin:6px auto"><circle r="40" cx="50" cy="50" fill="none" stroke="#e5e7eb" stroke-width="18"/>${s}<text x="50" y="53" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">${esc(fm(tot,b))}</text></svg>`;
 const rows=ks.map(k=>{const c=xcat(k);return`<div class="xr"><span class="xi" style="background:${c[2]}">${c[0]}</span><span class="xn">${esc(k)}</span><span class="xp">${Math.round(m[k]/tot*100)} %</span><b>${esc(fm(m[k],b))}</b></div>`}).join("");return svg+rows}
function xView(){const bx=document.getElementById("xbox");if(!bx)return;const c=xcfg(),b=c.b;let h="";
 if(BX.stage==="main"){const all=xall(),day=BX.tab==="day",l=day?all.filter(x=>x.i===BX.day):all,s=xsum(l);
  h=`<div class="xh"><b>💶 Dépenses</b><button class="mini" onclick="BX.stage='set';xView()">⚙ Réglages</button></div>
<div class="xt"><button class="${day?"on":""}" onclick="xTab('day')">Jour</button><button class="${day?"":"on"}" onclick="xTab('all')">Voyage</button></div>`;
  if(day)h+=`<div class="xd"><button class="mini" onclick="xDay(-1)">‹</button><span>J${BX.day+1} · ${esc(iso(BX.day).slice(8,10)+"/"+iso(BX.day).slice(5,7))} · ${esc(D[BX.day].t||"")}</span><button class="mini" onclick="xDay(1)">›</button></div>`;
  h+=`<div class="xtot">${esc(fm(s.t,b))}</div>`;
  if(s.m)h+=`<p class="plw">${s.m} dépense(s) dans une autre devise non converties (taux indisponible hors ligne).</p>`;
  if(!day){const tot=s.t;if(c.g>0)h+=`<div class="pbar"><i style="width:${Math.min(100,Math.round(tot/c.g*100))}%;background:${tot>c.g?"#dc2626":""}"></i></div><p class="plan">Budget ${esc(fm(c.g,b))} · ${tot>c.g?"dépassé de "+esc(fm(tot-c.g,b)):"reste "+esc(fm(c.g-tot,b))}</p>`;
   if(c.p.length>1)h+=`<p class="plan">`+c.p.map((n,w)=>esc(n)+" : "+esc(fm(xsum(l.filter(x=>(x.e.w||0)===w)).t,b))).join(" · ")+`</p>`;
   const dn=new Set(l.map(x=>x.i)).size;if(dn>1)h+=`<p class="plan">Moyenne par jour avec dépenses : ${esc(fm(tot/dn,b))}</p>`}
  if(l.length&&s.t>0)h+=xDonut(l,s.t);
  h+=l.length?`<div class="xl">`+l.slice().sort((a,c2)=>(c2.e.t||0)-(a.e.t||0)).map(x=>{const e=x.e,ct=xcat(e.k),v=e.c!==b?xconv(e.a,e.c,b):null;return`<button class="xe" onclick="xEdit(${x.i},${x.j})"><span class="xi" style="background:${ct[2]}">${ct[0]}</span><span class="xn">${esc(e.n||e.k)}<small>${day?"":"J"+(x.i+1)+" · "}${esc(e.k)}${c.p.length>1?" · "+esc(c.p[e.w||0]||""):""}</small></span><b>${esc(fm(e.a,e.c))}${v!=null?`<small>${esc(fm(v,b))}</small>`:""}</b></button>`}).join("")+`</div>`:`<p class="plan">Aucune dépense ${day?"ce jour-là":"pour l'instant"}.</p>`;
  h+=`<button class="btn" onclick="xNew()">+ Ajouter une dépense</button><button class="btn alt" onclick="xCsv()">Exporter en tableur (CSV)</button><button class="btn alt" onclick="xClose()">Fermer</button>`}
 else if(BX.stage==="form"){const ed=BX.edit&&BX.edit.e,e=ed||{},cu=e.c||c.l||b;
  h=`<b>${ed?"Modifier la dépense":"Nouvelle dépense"}</b><label class="l">Montant</label><div class="xf"><input class="t" id="xa" inputmode="decimal" placeholder="0,00" value="${e.a!=null?String(e.a).replace(".",","):""}"><select class="t" id="xc">${XCUR.concat(XCUR.includes(cu)?[]:[cu]).map(u=>`<option ${u===cu?"selected":""}>${u}</option>`).join("")}</select></div><label class="l">Catégorie</label><div class="xg">${xcats().map(k=>`<button class="${k[1]===BX.cat?"on":""}" onclick="BX.cat='${esc(k[1]).replace(/'/g,"&#39;")}';xRefCat()"><span class="xi" style="background:${k[2]}">${k[0]}</span>${esc(k[1])}</button>`).join("")}</div><label class="l">Note</label><input class="t" id="xn" placeholder="Ex : déjeuner à Munich" value="${esc(e.n||"")}"><label class="l">Jour</label><select class="t" id="xd">${D.map((d,i)=>`<option value="${i}" ${i===(ed?BX.edit.i:BX.day)?"selected":""}>J${i+1} · ${esc(iso(i).slice(8,10)+"/"+iso(i).slice(5,7))} · ${esc((d.t||"").slice(0,28))}</option>`).join("")}</select>`;
  if(c.p.length>1)h+=`<label class="l">Payé par</label><select class="t" id="xw">${c.p.map((n,w)=>`<option value="${w}" ${(e.w||0)===w?"selected":""}>${esc(n)}</option>`).join("")}</select>`;
  h+=(BX.err?`<p class="plw">${esc(BX.err)}</p>`:"")+`<button class="btn" onclick="xSave()">Enregistrer</button>${ed?`<button class="btn alt" onclick="xDel()">Supprimer</button>`:""}<button class="btn alt" onclick="BX.stage='main';BX.edit=null;xView()">Annuler</button>`}
 else{h=`<b>Réglages des dépenses</b><label class="l">Devise principale (totaux)</label><select class="t" id="sb">${XCUR.concat(XCUR.includes(b)?[]:[b]).map(u=>`<option ${u===b?"selected":""}>${u}</option>`).join("")}</select><label class="l">Budget du voyage (optionnel, dans cette devise)</label><input class="t" id="sg" inputmode="decimal" value="${c.g||""}" placeholder="Ex : 3000"><label class="l">Voyageurs</label><select class="t" id="sp"><option value="1" ${c.p.length<2?"selected":""}>Solo</option><option value="2" ${c.p.length>1?"selected":""}>Couple</option></select><input class="t" id="s1" value="${esc(c.p[0]||"Moi")}" placeholder="Prénom 1"><input class="t" id="s2" value="${esc(c.p[1]||"")}" placeholder="Prénom 2 (si couple)"><label class="l">Ajouter une catégorie</label><div class="xf"><input class="t" id="k1" placeholder="🎿" style="max-width:70px"><input class="t" id="k2" placeholder="Nom (ex : Ski)"></div>${BX.err?`<p class="plw">${esc(BX.err)}</p>`:""}<button class="btn" onclick="xSet()">Enregistrer</button><button class="btn alt" onclick="BX.stage='main';xView()">Retour</button>`}
 bx.innerHTML=h}
function xRefCat(){document.querySelectorAll("#xbox .xg button").forEach(b=>b.classList.toggle("on",b.textContent.trim().endsWith(BX.cat)))}
function xNew(){BX.edit=null;BX.cat="Restaurants";BX.err="";BX.stage="form";xView()}
function xEdit(i,j){const e=S[i].ex[j];BX.edit={i,j,e};BX.cat=e.k;BX.err="";BX.stage="form";xView()}
function xSave(){const a=parseFloat(nv("xa").replace(",","."));if(!(a>0)){BX.err="Entrez un montant.";xView();return}
 const i=+nv("xd"),cu=nv("xc"),c=xcfg(),w=document.getElementById("xw"),old=BX.edit&&BX.edit.e;
 const e={id:old?old.id:"x"+Date.now().toString(36),a:Math.round(a*100)/100,c:cu,k:BX.cat,n:nv("xn"),w:w?+w.value:0,t:old?old.t:Date.now()};
 if(old){const o=S[BX.edit.i].ex;o.splice(BX.edit.j,1);if(!o.length)delete S[BX.edit.i].ex}
 S[i]=S[i]||{};(S[i].ex=S[i].ex||[]).push(e);c.l=cu;BX.day=i;save();BX.stage="main";BX.edit=null;xView();toast("Dépense enregistrée")}
function xDel(){if(!BX.edit||!confirm("Supprimer cette dépense ?"))return;const o=S[BX.edit.i].ex;o.splice(BX.edit.j,1);if(!o.length)delete S[BX.edit.i].ex;save();BX.edit=null;BX.stage="main";xView()}
function xSet(){const c=xcfg(),g=parseFloat(nv("sg").replace(",","."));c.b=nv("sb");c.g=g>0?g:0;const n1=nv("s1")||"Moi",n2=nv("s2");c.p=nv("sp")==="2"?[n1,n2||"Personne 2"]:[n1];
 const k1=nv("k1"),k2=nv("k2");if(k2){c.k=c.k||[];if(!xcats().some(x=>x[1]===k2))c.k.push([k1||"🏷",k2,"#"+["0ea5e9","f43f5e","84cc16","a855f7","eab308"][c.k.length%5]])}
 save();BX.stage="main";BX.err="";xView()}
function xCsv(){const c=xcfg(),rows=[["Date","Jour","Catégorie","Note","Montant","Devise","Montant ("+c.b+")","Payé par"]];
 xall().sort((a,z)=>a.i-z.i||(a.e.t||0)-(z.e.t||0)).forEach(({i,e})=>{const v=xconv(e.a,e.c,c.b);rows.push([iso(i),D[i].t||"",e.k,e.n||"",String(e.a).replace(".",","),e.c,v==null?"":v.toFixed(2).replace(".",","),c.p[e.w||0]||c.p[0]])});
 const csv="\ufeff"+rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(";")).join("\n"),bl=new Blob([csv],{type:"text/csv"}),f=new File([bl],"depenses.csv",{type:"text/csv"});
 if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(()=>{});else{const a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download="depenses.csv";a.click()}}
const _om5=openMenu;openMenu=function(){const had=document.getElementById("menu");_om5();if(had)return;const m=document.getElementById("menu");if(!m)return;
 const s=xsum(xall()),r=mrow("💶","Dépenses",s.t>0?fm(s.t,xcfg().b):"Aucune pour l'instant","openExp()"),t=m.querySelector('button[onclick*="openTrips"]')||m.querySelector("button");if(t)t.insertAdjacentHTML("beforebegin",r)};
if(typeof MODS!=="undefined")MODS.push(["budget.js","BUD_V",()=>BUD_V]);
(function(){const s=document.createElement("style");s.textContent=`.xh{display:flex;justify-content:space-between;align-items:center}.xt{display:flex;gap:6px;margin:10px 0}.xt button{flex:1;padding:8px;border:1px solid #cbd5e1;border-radius:10px;background:#fff;font-weight:600}.xt button.on{background:#0f766e;color:#fff;border-color:#0f766e}.xd{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:600}.xtot{font-size:30px;font-weight:800;text-align:center;margin:8px 0;color:#0f172a}.xr,.xe{display:flex;align-items:center;gap:10px;padding:8px 4px;width:100%;text-align:left;background:none;border:0;border-bottom:1px solid #eef2f7}.xi{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;font-size:17px;flex:none}.xn{flex:1;font-weight:600}.xn small,.xe b small{display:block;font-weight:400;color:#64748b;font-size:11px}.xe b{text-align:right}.xp{color:#64748b;font-size:12px}.xf{display:flex;gap:8px}.xg{display:grid;grid-template-columns:1fr 1fr;gap:6px}.xg button{display:flex;align-items:center;gap:8px;padding:6px;border:1px solid #cbd5e1;border-radius:10px;background:#fff;font-size:13px;text-align:left}.xg button.on{border-color:#0f766e;box-shadow:0 0 0 2px #0f766e55}`;document.head.appendChild(s)})();
