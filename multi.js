const MULTI_V="2026-12-27-i";
let AT=localStorage.getItem("voy-active")||"t0";
let LIB={};try{LIB=JSON.parse(localStorage.getItem("voy-lib")||"{}")||{}}catch(e){LIB={}}
const TC={stage:"list",err:"",msg:"",pct:0,flag:"",edit:null,newId:"",st:[0,0,0]};
function tp(){return AT==="t0"?"":AT+"_"}
function libSave(){localStorage.setItem("voy-lib",JSON.stringify(LIB))}
function libTouch(){if(!D.length)return;const m={id:AT,name:S.nm||(S.trip?S.trip.name:"Voyage Allemagne"),flag:curFlag(),start:iso(0),n:D.length},o=LIB[AT]||{};if(o.name===m.name&&o.flag===m.flag&&o.start===m.start&&o.n===m.n&&!o.del)return;m.upd=Date.now();LIB[AT]=m;libSave()}
const _sv=save;save=function(){libTouch();_sv()};
function trReload(){if(S.trip&&S.trip.days&&S.trip.days.length)applyData(S.trip);else{const c=localStorage.getItem("voy-data");if(c){try{applyData(JSON.parse(c))}catch(e){}}}if(cur>=D.length)cur=0}
const _ad2=applyData;applyData=function(j){if(S.sd&&/^\d{4}-\d{2}-\d{2}$/.test(S.sd))j=Object.assign({},j,{start:S.sd});_ad2(j)};
const _tb3=tabs;tabs=function(){_tb3();if(S.nm){const h=document.querySelector("header h1");if(h)h.textContent=curFlag()+" "+S.nm;document.title=S.nm}};
const _uk3=unitKeys;unitKeys=function(){const p=tp(),set=new Set(_uk3());D.forEach((x,i)=>{if(S[i]&&TS[p+"d"+i])set.add("d"+i)});const k=[...set].map(x=>p+x);if(S.nm)k.push(p+"nm");if(S.sd)k.push(p+"sd");for(const id in LIB)k.push("lib_"+id);return k};
const _ug3=unitGet;unitGet=function(k){if(k.slice(0,4)==="lib_")return LIB[k.slice(4)];const b=k.slice(tp().length);if(b==="nm")return S.nm;if(b==="sd")return S.sd;return _ug3(b)};
const _us3=unitSet;
function unitSetBase(b,o){if(b==="nm")S.nm=typeof o==="string"?o:undefined;else if(b==="sd"){S.sd=typeof o==="string"?o:undefined;trReload()}else _us3(b,o)}
unitSet=function(k,o){if(k.slice(0,4)==="lib_"){libApply(k.slice(4),o);return}unitSetBase(k.slice(tp().length),o)};
function libApply(id,o){if(!o||!o.id)return;const c=LIB[id];if(c&&(c.upd||0)>(o.upd||0))return;LIB[id]=o;libSave();
 if(o.del){localStorage.removeItem("voy-trip-"+id);if(id===AT){const n=Object.keys(LIB).find(x=>!LIB[x].del)||"t0";switchTrip(n,true)}}}
function stStore(id,b,u){let st={};try{st=JSON.parse(localStorage.getItem("voy-trip-"+id)||"{}")||{}}catch(e){}
 if(["pack","todo","ord","trip","flag","nm","sd"].includes(b)){if(u===null||u===undefined)delete st[b];else st[b]=u}
 else if(b.slice(0,2)==="k_"){st.tix=st.tix||{};st.tix[b.slice(2)]=u}
 else st[+b.slice(1)]=u;
 localStorage.setItem("voy-trip-"+id,JSON.stringify(st))}
function applyRemote(k,o){if(!o||typeof o.v!=="string"||typeof o.ts!=="number")return false;if((TS[k]||0)>=o.ts)return false;if(PEND[k]&&(PTS[k]||0)>=o.ts)return false;
 if(k==="key"){TS.key=o.ts;saveTS();decKey(o.v).then(c=>{if(c&&c.key)localStorage.setItem("voy-ai",JSON.stringify(c))});return false}
 const m=k.match(/^(?:(z[a-z0-9]+)_)?(d\d+|pack|todo|ord|trip|flag|nm|sd|k_[a-z0-9]+|lib_[a-z0-9]+)$/);if(!m)return false;
 const id=m[1]||"t0",b=m[2],isl=b.slice(0,4)==="lib_";if(isl&&m[1])return false;
 let u;try{u=JSON.parse(o.v)}catch(e){return false}
 const done=()=>{SYN[k]=o.v;delete PEND[k];TS[k]=o.ts;saveTS()};
 if(isl){libApply(b.slice(4),u);done();return true}
 if(id!==AT){stStore(id,b,u);done();return false}
 unitSetBase(b,u);done();localStorage.setItem(key,JSON.stringify(S));return true}
function pushUnit(id,b,v){const k=b==="lib"?"lib_"+id:(id==="t0"?"":id+"_")+b;PEND[k]=JSON.stringify(v);PTS[k]=Date.now();if(SYNC.ready)schedulePush()}
async function wipeAll(o){const now=Date.now(),p=tp();
 for(let i=0;i<80;i++){if(S[i]!==undefined||TS[p+"d"+i]!==undefined){S[i]={};PEND[p+"d"+i]="{}";PTS[p+"d"+i]=now}}
 if(S.ord||TS[p+"ord"]){delete S.ord;PEND[p+"ord"]="[]";PTS[p+"ord"]=now}
 await tixWipe();
 if(o.pk==="e")S.pack={"🎒 Mes affaires":[]};else if(S.pack)for(const c in S.pack)S.pack[c].forEach(x=>x.ok=false);
 S.todo={"🛒 Courses":[],"📌 À faire":[],"💡 Pense-bête":[]}}
async function switchTrip(id,force){if(id===AT&&!force)return;
 if(!force){libTouch();localStorage.setItem("voy-trip-"+AT,JSON.stringify(S))}
 let st={};const raw=localStorage.getItem("voy-trip-"+id);if(raw){try{st=JSON.parse(raw)||{}}catch(e){}}else if(id!=="t0"){toast("Voyage introuvable");return}
 Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,st);AT=id;localStorage.setItem("voy-active",id);localStorage.setItem(key,JSON.stringify(S));
 Object.keys(WXC).forEach(k=>delete WXC[k]);PL.stage="in";PL.res=null;PL.txt="";
 trReload();cur=0;initCur();libTouch();mvClose();render();toast("Voyage ouvert : "+((LIB[id]||{}).name||""));
 if(!S.trip)loadData(false).then(()=>{trReload();render(true)})}
function mvClose(){const p=document.getElementById("mvpop");if(p)p.remove()}
function openTrips(){mvClose();libTouch();const p=document.createElement("div");p.className="pop";p.id="mvpop";p.innerHTML=`<div id="mvbox" style="max-height:92vh;overflow:auto;max-width:420px"></div>`;document.body.appendChild(p);if(TC.stage==="busy")TC.stage="busy";else TC.stage="list";mvView()}
function tripRange(m){const a=new Date(m.start+"T00:00:00"),b=new Date(a);b.setDate(b.getDate()+m.n-1);const y=new Date().getFullYear(),f=d=>d.getDate()+" "+M[d.getMonth()]+(d.getFullYear()!==y?" "+d.getFullYear():"");return f(a)+" → "+f(b)}
function tripStatus(m){const a=new Date(m.start+"T00:00:00"),b=new Date(a);b.setDate(b.getDate()+m.n-1);const n=new Date();n.setHours(0,0,0,0);if(n>b)return"terminé";const d=Math.round((a-n)/864e5);return d<=0?"en cours":"dans "+d+" jour"+(d>1?"s":"")}
const TCS=["Programme du voyage","Temps de trajet","Enregistrement et synchronisation"];
function tcSteps(){return TCS.map((t,k)=>`<div class="pls"><span>${TC.st[k]===2?"✅":TC.st[k]===1?"⏳":"○"}</span><span>${t}</span></div>`).join("")}
function tcBar(){const m=document.getElementById("tcmsg"),f=document.getElementById("tcfill");if(m)m.textContent=TC.msg;if(f)f.style.width=TC.pct+"%"}
function mvView(){const b=document.getElementById("mvbox");if(!b)return;let h="";
 if(TC.stage==="list"){const ids=Object.keys(LIB).filter(i=>!LIB[i].del).sort((a,c)=>(LIB[a].start||"").localeCompare(LIB[c].start||""));
  h=`<b>🗺 Mes voyages</b><p class="plan">Chaque voyage garde ses jours, billets, valise, notes et dates. Changer de voyage ne supprime rien, sur les deux téléphones.</p>`+ids.map(i=>{const m=LIB[i],on=i===AT;return`<div class="tvr"><button class="sr" onclick="${on?"mvClose()":`switchTrip('${i}')`}">${esc(m.flag||"🌍")} ${esc(m.name)}${on?' <span class="bd p">ouvert</span>':""}<small>${tripRange(m)} · ${m.n} jours · ${tripStatus(m)}</small></button><button class="mini" onclick="tcEdit('${i}')">Modifier</button></div>`}).join("")+`<button class="btn" onclick="TC.stage='form';TC.flag='';TC.err='';mvView()">+ Nouvelle destination</button><button class="btn alt" onclick="mvClose();openNew()">Outils du voyage ouvert</button><button class="btn alt" onclick="mvClose()">Fermer</button>`}
 else if(TC.stage==="form")h=`<b>Nouvelle destination</b><p class="plan">Le voyage ouvert ne change pas. Vous pourrez l'ouvrir quand vous voulez depuis « Mes voyages ».</p><label class="l">Nom du voyage</label><input class="t" id="tc1" placeholder="Ex : Italie 2028"><label class="l">Destination et envies</label><textarea id="tc2" placeholder="Ex : Rome, Florence, Venise en voiture ; musées, bonne cuisine"></textarea><label class="l">Date de départ</label><input class="t" id="tc3" type="date"><label class="l">Nombre de jours</label><input class="t" id="tc4" type="number" min="1" max="45" value="14"><label class="l">Ville de départ et de retour</label><input class="t" id="tc5" placeholder="Ex : Lyon"><label class="l">Pays (drapeau)</label><button class="btn alt" id="tcfl" onclick="flagPick('tc')">🌍 Choisir un pays</button><label class="nwc"><input type="checkbox" id="tc6" checked>Programme de base proposé par l'IA (sinon jours vides)</label><label class="l">Valise</label><select class="t" id="tc7"><option value="u">Copier ma liste, tout décocher</option><option value="e">Valise vide</option></select>${TC.err?`<p class="plw">${esc(TC.err)}</p>`:""}<button class="btn" onclick="tcCreate()">Créer la destination</button><button class="btn alt" onclick="TC.stage='list';mvView()">Retour</button>`;
 else if(TC.stage==="busy")h=`<b>🗺 Création en cours</b><div class="pbar"><i id="tcfill" style="width:${TC.pct}%"></i></div><p class="plan" id="tcmsg">${esc(TC.msg)}</p>${tcSteps()}`;
 else if(TC.stage==="done")h=`<b>✅ Destination ajoutée</b><div class="pbar"><i style="width:100%"></i></div><p class="plan">${esc(TC.msg)}</p>${tcSteps()}<button class="btn" onclick="switchTrip('${TC.newId}')">Ouvrir ce voyage maintenant</button><button class="btn alt" onclick="TC.stage='list';mvView()">Rester sur mon voyage</button>`;
 else if(TC.stage==="edit"){const m=LIB[TC.edit]||{},live=TC.edit===AT;let st=S;if(!live){try{st=JSON.parse(localStorage.getItem("voy-trip-"+TC.edit)||"{}")}catch(e){st={}}}
  h=`<b>Modifier le voyage</b><label class="l">Nom</label><input class="t" id="te1" value="${esc(m.name||"")}"><label class="l">Date de départ</label><input class="t" id="te2" type="date" value="${esc(m.start||"")}"><label class="l">Pays (drapeau)</label><button class="btn alt" id="tefl" onclick="flagPick('te')">${esc(m.flag||"🌍")} Toucher pour changer</button>${st.trip&&st.trip.days?`<label class="l">Nombre de jours</label><input class="t" id="te3" type="number" min="1" max="60" value="${m.n||st.trip.days.length}">`:`<p class="plan">La durée de ce voyage est fixée par son programme d'origine ; seules les dates de départ se déplacent.</p>`}${TC.err?`<p class="plw">${esc(TC.err)}</p>`:""}<button class="btn" onclick="tcSave()">Enregistrer</button><button class="btn alt" onclick="tcDel()">Supprimer ce voyage</button><button class="btn alt" onclick="TC.stage='list';mvView()">Retour</button>`}
 b.innerHTML=h}
function tcEdit(id){TC.edit=id;TC.flag="";TC.err="";TC.stage="edit";mvView()}
const _fs=flagSet;flagSet=function(f){const p=document.getElementById("flpop"),m=p&&p.dataset.mode;if(m==="tc"||m==="te"){p.remove();TC.flag=f;const b=document.getElementById(m==="tc"?"tcfl":"tefl");if(b)b.textContent=f+" Pays choisi (toucher pour changer)";return}_fs(f)};
async function tcSave(){const id=TC.edit,nm=nv("te1"),sd=nv("te2"),e3=document.getElementById("te3"),nd=e3?Math.round(+e3.value):0;
 if(!nm||!/^\d{4}-\d{2}-\d{2}$/.test(sd)){TC.err="Le nom et la date de départ sont obligatoires.";mvView();return}
 const live=id===AT;let st=S;if(!live){try{st=JSON.parse(localStorage.getItem("voy-trip-"+id)||"{}")}catch(e){st={}}}
 let nn=(LIB[id]||{}).n,dch=false;
 if(st.trip&&st.trip.days&&nd>=1&&nd<=60&&nd!==st.trip.days.length){const d=st.trip.days;
  if(nd<d.length){const lost=d.slice(nd).some((x,i)=>(x.s||[]).length||(st[nd+i]&&Object.keys(st[nd+i]).length));if(lost&&!confirm("Les derniers jours contiennent des étapes ou des notes. Les supprimer ?")){return}d.length=nd}
  else while(d.length<nd)d.push(nwBlankDay(d.length));nn=nd;dch=true}
 st.nm=nm;st.sd=sd;if(TC.flag)st.flag=TC.flag;
 if(live){trReload();save();render(true)}
 else{localStorage.setItem("voy-trip-"+id,JSON.stringify(st));pushUnit(id,"nm",nm);pushUnit(id,"sd",sd);if(TC.flag)pushUnit(id,"flag",st.flag);if(dch)pushUnit(id,"trip",st.trip);
  LIB[id]=Object.assign({},LIB[id],{name:nm,flag:st.flag||(LIB[id]||{}).flag,start:sd,n:nn,upd:Date.now()});libSave();pushUnit(id,"lib",LIB[id])}
 TC.stage="list";mvView()}
async function tcDel(){const id=TC.edit,ids=Object.keys(LIB).filter(i=>!LIB[i].del);
 if(ids.length<2){toast("Gardez au moins un voyage");return}
 if((prompt("Supprimer ce voyage et toutes ses données sur les deux téléphones ? Tapez SUPPRIMER.")||"").trim().toUpperCase()!=="SUPPRIMER")return;
 if(id===AT){await switchTrip(ids.find(i=>i!==id))}
 let st={};try{st=JSON.parse(localStorage.getItem("voy-trip-"+id)||"{}")||{}}catch(e){}
 const pre=id==="t0"?"":id+"_",base=[];let fr="";try{fr=await froot()}catch(e){}
 Object.keys(st).forEach(k=>{if(/^\d+$/.test(k))base.push("d"+k);else if(["pack","todo","ord","trip","flag","nm","sd"].includes(k))base.push(k)});
 for(const t in(st.tix||{})){base.push("k_"+t);const m=st.tix[t];if(m&&m.k){idb("del",t).catch(()=>{});if(fr)fetch(fr+"/"+t+".json",{method:"DELETE"}).catch(()=>{})}}
 if(SYNC.on)base.forEach(b=>fetch(SYNC.root+"/"+pre+b+".json",{method:"DELETE"}).catch(()=>{}));
 localStorage.removeItem("voy-trip-"+id);LIB[id]={id,del:1,upd:Date.now()};libSave();pushUnit(id,"lib",LIB[id]);
 toast("Voyage supprimé");TC.stage="list";mvView()}
async function tcAdd(f){const id="z"+Date.now().toString(36).slice(-4)+Math.random().toString(36).slice(2,4);
 let pk=S.pack?JSON.parse(JSON.stringify(S.pack)):null;if(!pk){pk={};for(const c in PACK0)pk[c]=PACK0[c].map(t=>({t,ok:false}))}
 if(f.pk==="e")pk={"🎒 Mes affaires":[]};else for(const c in pk)pk[c].forEach(x=>x.ok=false);
 const st={trip:{name:f.name,desc:f.desc||"",start:f.start,days:f.days,updated:new Date().toISOString().slice(0,10),version:1},flag:f.flag||"🌍",pack:pk,todo:{"🛒 Courses":[],"📌 À faire":[],"💡 Pense-bête":[]}};
 localStorage.setItem("voy-trip-"+id,JSON.stringify(st));
 LIB[id]={id,name:f.name,flag:st.flag,start:f.start,n:f.days.length,upd:Date.now()};libSave();
 ["trip","flag","pack","todo","lib"].forEach(b=>pushUnit(id,b,b==="lib"?LIB[id]:st[b]));return id}
async function tcCreate(){const f={name:nv("tc1"),desc:nv("tc2"),start:nv("tc3"),n:Math.round(+nv("tc4")),home:nv("tc5"),ai:document.getElementById("tc6").checked,pk:nv("tc7"),flag:TC.flag};
 if(!f.name||!/^\d{4}-\d{2}-\d{2}$/.test(f.start)||!(f.n>=1&&f.n<=45)){TC.err="Le nom, la date de départ et le nombre de jours (1 à 45) sont obligatoires.";mvView();return}
 const cfg=aiCfg();if(f.ai&&!cfg.key){TC.err="Clé IA absente : décochez l'option IA ou configurez la clé (☰, Réglages IA).";mvView();return}
 TC.err="";TC.stage="busy";TC.st=[1,0,0];TC.pct=5;TC.msg="Création du programme…";mvView();
 try{let days=null;
  if(f.ai){const tick=setInterval(()=>{if(TC.pct<45){TC.pct+=2;tcBar()}},800);try{days=nwClean(await aiCall(nwPrompt(f),cfg,t=>{TC.msg=t;tcBar()}),f)}finally{clearInterval(tick)}}
  if(!days)days=Array.from({length:f.n},(_,i)=>nwBlankDay(i));
  TC.st=[2,1,0];TC.pct=48;TC.msg="Temps de trajet…";mvView();
  for(let i=0;i<days.length;i++){const x=days[i],pn=i>0?days[i-1].n:f.home;if(pn&&x.z&&norm(pn)!==norm(x.z)){x.r=[pn,x.z];const m=await drive(pn,x.z);if(m)x.l0=[m,"e"];await sleep(120)}TC.pct=48+Math.round((i+1)/days.length*30);TC.msg="Trajets : "+(i+1)+"/"+days.length;tcBar()}
  TC.st=[2,2,1];TC.pct=80;TC.msg="Enregistrement et synchronisation…";mvView();
  const id=await tcAdd(Object.assign({},f,{days}));
  const syn=await waitSync(p=>{TC.pct=80+Math.round(p*0.2);tcBar()});
  TC.st=[2,2,2];TC.newId=id;TC.stage="done";TC.msg="« "+f.name+" » est enregistré. Le voyage ouvert n'a pas changé. "+syn;mvView()
 }catch(e){TC.stage="form";TC.err=String(e.message||e).slice(0,200);mvView()}}
const _if=importFile;importFile=async function(f){if(!f)return;let o=null;try{o=JSON.parse(await f.text())}catch(e){return _if(f)}
 if(o&&o.app==="voyage"&&o.kind==="template"&&Array.isArray(o.days)&&o.days.length&&o.days.every(d=>d&&d.t&&Array.isArray(d.s))&&/^\d{4}-\d{2}-\d{2}$/.test(o.start||"")){
  await tcAdd({name:String(o.name||"Voyage importé"),desc:String(o.desc||""),start:o.start,days:o.days,flag:"🌍",pk:"u"});nwClose();toast("Programme ajouté à Mes voyages");openTrips();return}
 return _if(f)};
const _nv3=nwView;nwView=function(){_nv3();if(NW.stage==="menu"){const b=document.querySelector(`#nwbox button[onclick*="NW.stage='form'"]`);if(b)b.remove();const t=document.querySelector("#nwbox b");if(t)t.textContent="🧰 Outils du voyage ouvert"}};
const _om3=openMenu;openMenu=function(){const had=document.getElementById("menu");_om3();if(had)return;const b=document.querySelector(`#menu button[onclick*="openNew"]`);if(b)b.outerHTML=mrow("🗺","Mes voyages",Object.values(LIB).filter(m=>!m.del).length+" voyage(s)","openTrips()")};
async function extCheck(){try{if(Date.now()-(+localStorage.getItem("voy-ext-t")||0)<120000)return;const f=await Promise.all(["ext.js","plan.js","trip.js","flag.js","multi.js"].map(u=>fetch(u+"?c="+Date.now(),{cache:"no-store"}).then(r=>r.text())));const a=f[0].match(/EXT_V="([^"]+)"/),b=f[1].match(/PLAN_V="([^"]+)"/),c=f[2].match(/TRIP_V="([^"]+)"/),d=f[3].match(/FLAG_V="([^"]+)"/),e=f[4].match(/MULTI_V="([^"]+)"/);if(((a&&a[1]!==EXT_V)||(b&&b[1]!==PLAN_V)||(c&&c[1]!==TRIP_V)||(d&&d[1]!==FLAG_V)||(e&&e[1]!==MULTI_V))&&canAuto()){localStorage.setItem("voy-ext-t",String(Date.now()));location.replace(location.pathname+"?u="+Date.now()+location.hash)}}catch(e){}}
(function(){const s=document.createElement("style");s.textContent=`.tvr{display:flex;gap:6px;align-items:center}.tvr .sr{flex:1}.tvr .mini{margin-top:6px}`;document.head.appendChild(s)})();
libTouch();
render(true);
