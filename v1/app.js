/* Voyage 0.3 - noyau : langues et devises par téléphone, voyages multiples, modules (programme, listes, billets, synchro). */
const VER="0.3",P="vp1-";
const HK={save:[],set:[],boot:[]};
const LS={get(k,d){try{const v=localStorage.getItem(P+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){localStorage.setItem(P+k,JSON.stringify(v))}};
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const uid=()=>"t"+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const MOD={};
function addStrings(o){for(const l in o)I18N[l]=Object.assign(I18N[l]||{},o[l])}
addStrings({fr:{f_plan:"Programme",f_todo:"Tâches",nav_t:"Navigation par défaut",nav_maps:"Google Maps",nav_waze:"Waze",nav_apple:"Plans (Apple)"},en:{f_plan:"Itinerary",f_todo:"Tasks",nav_t:"Default navigation",nav_maps:"Google Maps",nav_waze:"Waze",nav_apple:"Apple Maps"}});
const nz=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const TR=()=>ST.trips.find(x=>x.id===V.tid);
function dayDate(tr,i){const d=new Date(tr.start+"T00:00:00");d.setDate(d.getDate()+i);return d}
function todayIdx(tr){const a=new Date(tr.start+"T00:00:00"),n=new Date();n.setHours(0,0,0,0);const d=Math.round((n-a)/864e5);return d>=0&&d<tr.n?d:0}
function navPlace(q){const e=encodeURIComponent(q),p=ST.set.nav||"maps";return p==="waze"?"https://waze.com/ul?q="+e+"&navigate=yes":p==="apple"?"https://maps.apple.com/?q="+e:"https://www.google.com/maps/search/?api=1&query="+e}
function navName(){return t("nav_"+(ST.set.nav||"maps"))}
function persist(){save();render()}
function openSub(k){V.sub=k;render();$("main").scrollTop=0}
const CUR=["EUR","USD","GBP","CHF","CAD","AUD","JPY","CNY","SEK","NOK","DKK","PLN","CZK","HUF","RON","TRY","MAD","BRL","MXN","INR","KRW","ZAR","AED","NZD","SGD","HKD","ILS","THB"];
const EURS="AT BE CY DE EE ES FI FR GR HR IE IT LT LU LV MT NL PT SI SK".split(" ");
const R2C={US:"USD",GB:"GBP",CH:"CHF",CA:"CAD",AU:"AUD",JP:"JPY",CN:"CNY",SE:"SEK",NO:"NOK",DK:"DKK",PL:"PLN",CZ:"CZK",HU:"HUF",RO:"RON",TR:"TRY",MA:"MAD",BR:"BRL",MX:"MXN",IN:"INR",KR:"KRW",ZA:"ZAR",AE:"AED",NZ:"NZD",SG:"SGD",HK:"HKD",IL:"ILS",TH:"THB"};
function defSet(){const nl=navigator.language||"fr",l=nl.slice(0,2).toLowerCase();let rg="";try{rg=new Intl.Locale(nl).region||""}catch(e){}
 return{lang:I18N[l]?l:"en",dcur:EURS.includes(rg)?"EUR":(R2C[rg]||"EUR"),dmode:"both"}}
const ST={trips:LS.get("trips",[]),set:Object.assign(defSet(),LS.get("set",{})),ob:LS.get("ob",0),dead:LS.get("dead",[])};
const V={scr:ST.ob?"home":"ob",tid:null,seg:1,slide:0,sub:null,pd:null,mine:0};
function saveLocal(){LS.set("trips",ST.trips);LS.set("set",ST.set);LS.set("dead",ST.dead)}
function save(){saveLocal();HK.save.forEach(f=>f())}
let FX=LS.get("fx",null)||{d:"",r:{EUR:1}};
async function fxLoad(){const td=new Date().toISOString().slice(0,10);if(FX.d===td)return;
 for(const u of["https://api.frankfurter.dev/v1/latest?base=EUR","https://api.frankfurter.app/latest?from=EUR"]){try{const r=await fetch(u);if(!r.ok)continue;const j=await r.json();if(j&&j.rates){j.rates.EUR=1;FX={d:td,r:j.rates};LS.set("fx",FX);render();return}}catch(e){}}}
function conv(a,f,to){if(f===to)return a;const x=FX.r[f],y=FX.r[to];return x&&y?a/x*y:null}
function fmt(a,c){try{return new Intl.NumberFormat(LANG,{style:"currency",currency:c}).format(a)}catch(e){return a.toFixed(2)+" "+c}}
function money(a,c){const d=ST.set.dcur;if(c===d)return fmt(a,c);const v=conv(a,c,d);if(v==null)return fmt(a,c);const m=ST.set.dmode;return m==="mine"?fmt(v,d):m==="orig"?fmt(a,c)+" · "+fmt(v,d):fmt(v,d)+" · "+fmt(a,c)}
function toast(m){const e=document.createElement("div");e.textContent=m;e.style.cssText="position:absolute;bottom:96px;left:50%;transform:translateX(-50%);background:#0f172a;color:#fff;padding:10px 16px;border-radius:12px;font-size:14px;z-index:40;max-width:90%;text-align:center";$("app").appendChild(e);setTimeout(()=>e.remove(),2600)}
function sheet(h){$("sheet").innerHTML="<div>"+h+"</div>";$("sheet").classList.add("on")}
function closeSheet(){$("sheet").classList.remove("on");$("sheet").innerHTML=""}
function go(s,id){V.scr=s;V.sub=null;V.pd=null;if(id!==undefined)V.tid=id;render();$("main").scrollTop=0}
function setL(l){ST.set.lang=l;save();render()}
function setC(c){ST.set.dcur=c;save();render()}
function setM(m){ST.set.dmode=m;save();render()}
function setN(n){ST.set.nav=n;save();render()}
function status(tr){const a=new Date(tr.start+"T00:00:00"),n=new Date();n.setHours(0,0,0,0);const d=Math.round((n-a)/864e5);if(d>=tr.n)return{k:"g",s:t("s_past")};if(d>=0)return{k:"",s:t("s_now",{d:d+1}),p:Math.round((d+1)/tr.n*100)};return{k:"b",s:t("s_in",{n:-d})}}
function range(tr){const a=new Date(tr.start+"T00:00:00"),b=new Date(a);b.setDate(b.getDate()+tr.n-1);return dfmt(a,{day:"numeric",month:"short"})+" → "+dfmt(b,{day:"numeric",month:"short",year:"numeric"})}
function vOb(){const i=V.slide;return`<div class="ob"><div class="big">${["🧳","🗓","👫"][i]}</div><h2>${t("ob"+(i+1)+"t")}</h2><p>${t("ob"+(i+1)+"p")}</p><div class="dots">${[0,1,2].map(j=>`<i class="${j===i?"on":""}"></i>`).join("")}</div><button onclick="obNext()">${i<2?t("next"):t("start")}</button><a onclick="obDone()">${t("skip")}</a>${i===0?`<select onchange="setL(this.value)">${LANGS.map(l=>`<option value="${l[0]}" ${l[0]===LANG?"selected":""}>${l[1]}</option>`).join("")}</select>`:""}</div>`}
function obNext(){if(V.slide<2){V.slide++;render()}else obDone()}
function obDone(){ST.ob=1;LS.set("ob",1);go("home")}
function vHome(){const l=ST.trips.slice().sort((a,b)=>a.start.localeCompare(b.start));
 return`<div class="hero"><button class="gear" onclick="go('set')">⚙️</button><small>${t("hello")}</small><h1>${t("mytrips")}</h1><small>${t("tripsN",{n:l.length})}</small></div>`+
 (l.length?l.map(tr=>{const s=status(tr);return`<div class="card trip" onclick="go('trip','${tr.id}')"><div class="em">${flagOf(tr.cc)}</div><div class="tx"><b>${esc(tr.name)}</b><small>${esc(range(tr))} · ${t("days",{n:tr.n})}</small>${s.p!=null?`<div class="bar"><i style="width:${s.p}%"></i></div>`:""}</div><span class="chip ${s.k}">${esc(s.s)}</span></div>`}).join(""):`<p class="note">${t("none")}</p>`)+`<button class="btn" onclick="tripForm()">${t("newtrip")}</button>`}
const FEAT=[[["📅","f_plan","0.2","plan"],["🎫","f_res","0.2","res"],["🧳","f_pack","0.2","pack"],["📌","f_todo","0.2","todo"],["📥","f_tix","0.3","tix"],["💶","f_budget","0.4"]],[["☀️","f_today","0.2","today"],["📅","f_plan","0.2","plan"],["📌","f_todo","0.2","todo"],["💶","f_exp","0.4"],["🗺","f_map","0.4"],["📥","f_tix","0.3","tix"]],[["📖","f_journal","0.4"],["📊","f_bilan","0.4"],["🖨","f_export","0.4"],["📅","f_cal","0.4"]]];
function vSub(tr){const m=MOD[V.sub];return`<div class="hero"><button class="gear" style="inset-inline-start:14px;inset-inline-end:auto" onclick="V.sub=null;render()">‹</button><div class="hl" style="margin-top:34px"><b>${flagOf(tr.cc)}</b><span>${esc(tr.name)}</span></div><h1>${t(m.name)}</h1></div>`+m.view(tr)}
function vTrip(){const tr=TR();if(!tr){V.scr="home";return vHome()}if(V.sub&&MOD[V.sub])return vSub(tr);const s=status(tr);
 return`<div class="hero"><button class="gear" style="inset-inline-start:14px;inset-inline-end:auto" onclick="go('home')">‹</button><div class="hl tap" style="margin-top:34px" onclick="pickCountry('${tr.id}')"><b>${flagOf(tr.cc)}</b><span>${tr.cc?esc(cname(tr.cc)):t("choose_country")}</span></div><h1 class="tap" onclick="renameTrip('${tr.id}')">${esc(tr.name)}</h1><small class="tap" onclick="tripForm('${tr.id}')">📅 ${esc(range(tr))} · ${t("days",{n:tr.n})} · ${esc(s.s)}</small></div>
<div class="seg">${[0,1,2].map(i=>`<button class="${V.seg===i?"on":""}" onclick="V.seg=${i};render()">${t(["before","during","after"][i])}</button>`).join("")}</div>
<div class="grid">${FEAT[V.seg].map(f=>f[3]&&MOD[f[3]]?`<div onclick="openSub('${f[3]}')"><span>${f[0]}</span><b>${t(f[1])}</b></div>`:`<div class="lock" onclick="toast(t('avail',{v:'${f[2]}'}))"><span>${f[0]}</span><b>${t(f[1])}</b><small>v${f[2]}</small></div>`).join("")}</div>`}
function pickCountry(id){const tr=ST.trips.find(x=>x.id===id);sheet(`<h3>${t("country")}</h3><label class="lbl">${t("choose_country")}</label>${cSel("pc",tr.cc)}<button class="btn" onclick="setCountry('${id}')">${t("save")}</button><button class="btn alt" onclick="closeSheet()">${t("cancel")}</button>`)}
function setCountry(id){const tr=ST.trips.find(x=>x.id===id);tr.cc=$("pc").value;save();closeSheet();render()}
function renameTrip(id){const tr=ST.trips.find(x=>x.id===id),v=prompt(t("title_q"),tr.name);if(v&&v.trim()){tr.name=v.trim();save();render()}}
function cSel(id,v){return`<select class="in" id="${id}"><option value="">${esc(t("no_country"))}</option>${countries().map(x=>`<option value="${x.c}" ${x.c===v?"selected":""}>${flagOf(x.c)} ${esc(x.n)}</option>`).join("")}</select>`}
function tripForm(id){const tr=id?ST.trips.find(x=>x.id===id):null;
 sheet(`<h3>${tr?t("edit"):t("newtrip").replace(/^\+\s*/,"")}</h3><label class="lbl">${t("tname")}</label><input class="in" id="f1" placeholder="${esc(t("tname_ph"))}" value="${esc(tr?tr.name:"")}"><label class="lbl">${t("country")}</label>${cSel("f2",tr?tr.cc:"")}<label class="lbl">${t("tstart")}</label><input class="in" id="f3" type="date" value="${tr?tr.start:""}"><label class="lbl">${t("tdays")}</label><input class="in" id="f4" type="number" min="1" max="60" value="${tr?tr.n:7}"><label class="lbl">${t("maincur")}</label><select class="in" id="f5">${CUR.map(u=>`<option ${u===(tr?tr.cur:ST.set.dcur)?"selected":""}>${u}</option>`).join("")}</select><label class="lbl">${t("people")}</label><textarea class="in" id="f6" placeholder="${esc(t("people_ph"))}">${esc(tr?tr.people.join("\n"):"")}</textarea><p class="note" id="ferr" style="color:#dc2626"></p><button class="btn" onclick="tripSave('${id||""}')">${t("save")}</button><button class="btn alt" onclick="closeSheet()">${t("cancel")}</button>${tr?`<button class="btn dng" onclick="tripDel('${id}')">${t("del")}</button>`:""}`)}
function adjust(tr){while(tr.days.length<tr.n)tr.days.push({t:"",s:[]});tr.days.length=tr.n}
function tripSave(id){const name=$("f1").value.trim(),start=$("f3").value,n=Math.max(1,Math.min(60,Math.round(+$("f4").value)||0));
 if(!name||!/^\d{4}-\d{2}-\d{2}$/.test(start)||!n){$("ferr").textContent=t("req");return}
 const o={name,cc:$("f2").value,start,n,cur:$("f5").value,people:$("f6").value.split("\n").map(x=>x.trim()).filter(Boolean).slice(0,8)};if(!o.people.length)o.people=[t("people_ph")];
 if(id){const tr=ST.trips.find(x=>x.id===id);Object.assign(tr,o);adjust(tr)}else{const tr=Object.assign({id:uid(),days:[],created:Date.now()},o);adjust(tr);ST.trips.push(tr);V.tid=tr.id;V.scr="trip";V.seg=status(tr).k==="b"?0:1}
 save();closeSheet();render()}
function tripDel(id){if(!confirm(t("del_ok")))return;ST.trips=ST.trips.filter(x=>x.id!==id);if(!ST.dead.includes(id))ST.dead.push(id);save();closeSheet();go("home")}
function vPrem(){const R=[["r1","✓","✓"],["r2","3","unl"],["r3","—","✓"],["r4","basic","full"],["r5","—","✓"],["r6","—","✓"],["r7","—","✓"],["r8","—","✓"]],c=x=>["unl","basic","full"].includes(x)?t(x):x;
 return`<div class="pw"><div style="font-size:42px">✨</div><h2>${t("ptitle")}</h2><p>${t("psub")}</p></div><table><tr><th></th><th>${t("free")}</th><th>${t("prem")}</th></tr>${R.map(r=>`<tr><td>${t(r[0])}</td><td>${c(r[1])}</td><td>${c(r[2])}</td></tr>`).join("")}</table>
<div class="plan on" onclick="pl(this)"><div><b>${t("p_year")}</b> <span class="rib">${t("best")}</span><small>${t("p_year_d")}</small></div><div class="p">29,99 €<small>${t("per_year")}</small></div></div>
<div class="plan" onclick="pl(this)"><div><b>${t("p_trip")}</b><small>${t("p_trip_d")}</small></div><div class="p">9,99 €<small>${t("once")}</small></div></div>
<button class="btn" onclick="toast(t('soon'))">${t("trial")}</button><p class="note">${t("mock")}</p><p class="note">${t("promo_q")} <b style="color:var(--g2);cursor:pointer" onclick="toast(t('soon'))">${t("promo_cta")}</b></p>`}
function pl(e){document.querySelectorAll(".plan").forEach(p=>p.classList.remove("on"));e.classList.add("on")}
function vSet(){const s=ST.set,o=s.dcur==="EUR"?"USD":"EUR",opt=(a,v)=>a.map(x=>`<option value="${x[0]}" ${x[0]===v?"selected":""}>${esc(x[1])}</option>`).join("");
 return`<div class="hero"><small>${t("app")}</small><h1>${t("settings")}</h1></div><label class="lbl">${t("language")}</label><select class="in" onchange="setL(this.value)">${opt(LANGS,s.lang)}</select><p class="note">${t("lang_note")}</p><label class="lbl">${t("dcur")}</label><select class="in" onchange="setC(this.value)">${opt(CUR.map(u=>[u,u]),s.dcur)}</select><label class="lbl">${t("dmode")}</label><select class="in" onchange="setM(this.value)">${opt([["mine",t("m_mine")],["both",t("m_both")],["orig",t("m_orig")]],s.dmode)}</select><label class="lbl">${t("nav_t")}</label><select class="in" onchange="setN(this.value)">${opt([["maps",t("nav_maps")],["waze",t("nav_waze")],["apple",t("nav_apple")]],s.nav||"maps")}</select>${HK.set.map(f=>f()).join("")}<div class="card"><small>${t("preview")}</small><div style="font-size:20px;font-weight:800;margin-top:4px">${esc(money(100,o))}</div></div><p class="note">${t("local_note")}</p><p class="note">${t("version")} ${VER}</p>`}
function render(){setLang(ST.set.lang);document.title=t("app");const n=$("nav");n.style.display=V.scr==="ob"?"none":"flex";
 $("main").innerHTML=({ob:vOb,home:vHome,trip:vTrip,prem:vPrem,set:vSet}[V.scr]||vHome)();
 n.innerHTML=[["home","🏠","nav1"],["prem","✨","nav2"],["set","⚙️","nav3"]].map(x=>`<button class="${V.scr===x[0]||(x[0]==="home"&&V.scr==="trip")?"on":""}" onclick="go('${x[0]}')"><span>${x[1]}</span>${t(x[2])}</button>`).join("")}
function boot(){render();fxLoad();HK.boot.forEach(f=>f())}
