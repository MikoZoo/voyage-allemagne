const FLAG_V="2026-12-27-h";
NW.flag="";
const FL_CC="AD AE AF AG AI AL AM AO AR AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BM BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CK CL CM CN CO CR CU CV CW CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET EU FI FJ FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MO MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VI VN VU WS XK YE YT ZA ZM ZW".split(" ");
let FL_LIST=null;
function flagOf(c){return String.fromCodePoint(...[...c].map(x=>127397+x.charCodeAt(0)))}
function flagList(){if(FL_LIST)return FL_LIST;let dn=null;try{dn=new Intl.DisplayNames(["fr"],{type:"region"})}catch(e){}
 FL_LIST=FL_CC.map(c=>{let n=c;try{if(dn)n=dn.of(c)||c}catch(e){}return{c,n,f:flagOf(c)}}).sort((a,b)=>a.n.localeCompare(b.n,"fr"));return FL_LIST}
function curFlag(){return S.flag||(S.trip?"🌍":"🇩🇪")}
function flagPick(mode){const old=document.getElementById("flpop");if(old)old.remove();
 const p=document.createElement("div");p.className="pop";p.id="flpop";p.dataset.mode=mode||"";p.onclick=e=>{if(e.target===p)p.remove()};
 p.innerHTML=`<div style="max-height:88vh;overflow:auto;max-width:380px"><b>Drapeau du voyage</b><input class="t" id="flq" placeholder="Chercher un pays" oninput="flagFilter()" autocomplete="off"><div id="fll"></div><button class="btn alt" onclick="document.getElementById('flpop').remove()">Fermer</button></div>`;
 document.body.appendChild(p);flagFilter()}
function flagFilter(){const q=nz(document.getElementById("flq").value||"");const l=flagList().filter(x=>!q||nz(x.n).includes(q));
 document.getElementById("fll").innerHTML=`<button class="sr" onclick="flagSet('🌍')">🌍 Aucun pays (monde)</button>`+l.map(x=>`<button class="sr" onclick="flagSet('${x.f}')">${x.f} ${esc(x.n)}</button>`).join("")}
function flagSet(f){const p=document.getElementById("flpop"),m=p&&p.dataset.mode;if(p)p.remove();
 if(m==="nw"){NW.flag=f;const b=document.getElementById("nwfl");if(b)b.textContent=f+" Pays choisi (toucher pour changer)";return}
 S.flag=f;save();render(true);toast("Drapeau : "+f)}
const _uk2=unitKeys;unitKeys=function(){const k=_uk2();if(S.flag)k.push("flag");return k};
const _ug2=unitGet;unitGet=function(k){return k==="flag"?S.flag:_ug2(k)};
const _us2=unitSet;unitSet=function(k,o){if(k==="flag")S.flag=typeof o==="string"?o:undefined;else _us2(k,o)};
function applyRemote(k,o){if(!o||typeof o.v!=="string"||typeof o.ts!=="number")return false;if((TS[k]||0)>=o.ts)return false;if(PEND[k]&&(PTS[k]||0)>=o.ts)return false;
 if(k==="key"){TS.key=o.ts;saveTS();decKey(o.v).then(c=>{if(c&&c.key)localStorage.setItem("voy-ai",JSON.stringify(c))});return false}
 if(!/^(d\d+|pack|todo|ord|trip|flag|k_[a-z0-9]+)$/.test(k))return false;
 let u;try{u=JSON.parse(o.v)}catch(e){return false}
 unitSet(k,u);SYN[k]=o.v;delete PEND[k];TS[k]=o.ts;saveTS();localStorage.setItem(key,JSON.stringify(S));return true}
const _tb2=tabs;tabs=function(){_tb2();const h=document.querySelector("header h1");if(h){const f=curFlag();if(f&&!h.textContent.startsWith(f))h.textContent=f+" "+h.textContent}};
const _om2=openMenu;openMenu=function(){const had=document.getElementById("menu");_om2();if(had)return;const m=document.getElementById("menu");if(m&&m.firstElementChild)m.firstElementChild.insertAdjacentHTML("beforeend",mrow("🏳️","Drapeau du voyage",curFlag(),"flagPick()"))};
const _nv2=nwView;nwView=function(){_nv2();if(NW.stage==="form"){const b=document.getElementById("nwbox"),t=b&&b.querySelector("b");if(t)t.insertAdjacentHTML("afterend",`<label class="l">Pays (drapeau)</label><button class="btn alt" id="nwfl" onclick="flagPick('nw')">${NW.flag?NW.flag+" Pays choisi (toucher pour changer)":"🌍 Choisir un pays"}</button>`)}};
const _nr2=nwRun;nwRun=async function(){await _nr2();if(NW.stage==="done"){S.flag=NW.flag||"🌍";NW.flag="";save();render(true)}};
async function extCheck(){try{if(Date.now()-(+localStorage.getItem("voy-ext-t")||0)<120000)return;const f=await Promise.all(["ext.js","plan.js","trip.js","flag.js"].map(u=>fetch(u+"?c="+Date.now(),{cache:"no-store"}).then(r=>r.text())));const a=f[0].match(/EXT_V="([^"]+)"/),b=f[1].match(/PLAN_V="([^"]+)"/),c=f[2].match(/TRIP_V="([^"]+)"/),d=f[3].match(/FLAG_V="([^"]+)"/);if(((a&&a[1]!==EXT_V)||(b&&b[1]!==PLAN_V)||(c&&c[1]!==TRIP_V)||(d&&d[1]!==FLAG_V))&&canAuto()){localStorage.setItem("voy-ext-t",String(Date.now()));location.replace(location.pathname+"?u="+Date.now()+location.hash)}}catch(e){}}
fetch("icon-180.png",{method:"HEAD",cache:"no-store"}).then(r=>{if(!r.ok)return;let l=document.querySelector('link[rel="apple-touch-icon"]');if(!l){l=document.createElement("link");l.rel="apple-touch-icon";document.head.appendChild(l)}l.href="icon-180.png"}).catch(()=>{});
render(true);
