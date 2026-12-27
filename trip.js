const TRIP_V="2026-12-27-g";
const NW={stage:"menu",msg:"",pct:0,err:"",st:[0,0,0,0]};
PL.ans={};
const nv=id=>(document.getElementById(id).value||"").trim();
function tripName(){return S.trip?S.trip.name:"Champcueil → Stuttgart, Bavière, Munich, Nuremberg, Berlin, Cologne"}
function iso(i){const d=dt(i);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function slug(){return(S.trip?S.trip.name:"allemagne").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-zA-Z0-9]+/g,"-").toLowerCase()}
function setHead(){const h=document.querySelector("header h1");if(h)h.textContent=S.trip?S.trip.name:"Voyage : Stuttgart · Bavière · Berlin";document.title=S.trip?S.trip.name:"Voyage Allemagne"}
const _tb=tabs;tabs=function(){_tb();setHead()};
const _rd2=renderDay;renderDay=function(){_rd2();const v=document.getElementById("view");if(v)v.insertAdjacentHTML("beforeend",`<p class="plan" style="text-align:center;margin:6px 0 18px">Météo : <a href="https://open-meteo.com/" target="_blank">Open-Meteo.com</a> (CC BY 4.0) · Trajets : <a href="https://project-osrm.org/" target="_blank">OSRM</a> · données © contributeurs OpenStreetMap</p>`)};
const _ad=applyData;applyData=function(j){if(S.trip&&S.trip.days&&S.trip.days.length)j=S.trip;_ad(j)};
const _uk=unitKeys;unitKeys=function(){const k=_uk();if(S.trip)k.push("trip");return k};
const _ug=unitGet;unitGet=function(k){return k==="trip"?S.trip:_ug(k)};
const _us=unitSet;unitSet=function(k,o){if(k==="trip"){if(o&&o.days)S.trip=o;else delete S.trip;if(S.trip)applyData(S.trip);else loadData(false).then(()=>render(true));if(cur>=D.length)cur=0}else _us(k,o)};
function applyRemote(k,o){if(!o||typeof o.v!=="string"||typeof o.ts!=="number")return false;if((TS[k]||0)>=o.ts)return false;if(PEND[k]&&(PTS[k]||0)>=o.ts)return false;
 if(k==="key"){TS.key=o.ts;saveTS();decKey(o.v).then(c=>{if(c&&c.key)localStorage.setItem("voy-ai",JSON.stringify(c))});return false}
 if(!/^(d\d+|pack|todo|ord|trip|k_[a-z0-9]+)$/.test(k))return false;
 let u;try{u=JSON.parse(o.v)}catch(e){return false}
 unitSet(k,u);SYN[k]=o.v;delete PEND[k];TS[k]=o.ts;saveTS();localStorage.setItem(key,JSON.stringify(S));return true}
const _ac=aiCall;aiCall=function(p,c,s){if(S.trip){p=p.replace(/Tu es l'assistant de voyage de Mike : [^\n]*/,"Tu es l'assistant de voyage de l'utilisateur : voyage en voiture « "+S.trip.name+" » ("+(S.trip.desc||"")+").").replace(/\bMike\b/g,"l'utilisateur")}return _ac(p,c,s)};
function pbPrompt(i){const x=D[i],st=S[i]||{};return"Je suis en voyage en voiture ("+tripName()+"). Aujourd'hui : jour "+(i+1)+", "+lab(dt(i))+", "+(x.z||x.v)+" ("+(st.tt||x.t)+"). Programme prévu : "+items(i).map(s=>s.t).join(", ")+". Hôtel : "+(st.h||"non précisé")+". Imprévu : "+(st.ask||"à préciser")+". Propose-moi un plan B réaliste pour la journée : 3 options classées avec horaires, adresses, prix approximatifs et durée de trajet depuis l'hôtel. Vérifie les horaires d'ouverture et la météo du jour."}
const _pp=plPrompt;
plPrompt=function(t){let p=_pp(t);
 p=p.replace(/Tu es l'assistant de voyage de Mike : [^\n]*/,"Tu es l'assistant de voyage de l'utilisateur : voyage en voiture « "+tripName()+" » du "+iso(0)+" au "+iso(D.length-1)+". Aujourd'hui : "+new Date().toLocaleDateString("fr-FR")+".").replace(/\bMike\b/g,"l'utilisateur");
 p=p.replace("- Ne renvoie que les jours concernés par le message.","- Ne renvoie que les jours concernés par le message.\n- Si une information indispensable manque ou reste ambiguë (jour exact quand plusieurs dates correspondent à « lundi », ville, nom précis du lieu, heure d'une réservation), ne devine pas : pose une question courte dans questions avec 2 à 4 réponses possibles dans choices (par exemple les dates possibles) et n'inclus pas encore cet élément dans days. Si l'information manquante est secondaire (heure, durée), fais une hypothèse raisonnable et note-la dans assume.");
 p=p.replace('{"summary":"1 ou 2 phrases","days":[','{"summary":"1 ou 2 phrases","questions":[{"q":"question courte","choices":["réponse 1","réponse 2"]}],"assume":["hypothèse faite"],"days":[');
 return p};
const _pc=plClean;plClean=function(r){const o=_pc(r);o.questions=((r&&r.questions)||[]).filter(q=>q&&q.q).slice(0,4).map(q=>({q:String(q.q).slice(0,160),choices:Array.isArray(q.choices)?q.choices.slice(0,4).map(c=>String(c).slice(0,60)):[]}));o.assume=((r&&r.assume)||[]).slice(0,6).map(a=>String(a).slice(0,160));return o};
const _pv=plView;plView=function(){_pv();if(PL.stage==="prev")plExtra()};
function plExtra(){const b=document.getElementById("plbox"),r=PL.res;if(!b||!r)return;let h="";
 if(r.assume&&r.assume.length)h+=`<div class="plq"><b>Hypothèses</b><div class="pll">${r.assume.map(a=>"• "+esc(a)).join("<br>")}</div></div>`;
 if(r.questions&&r.questions.length)h+=`<div class="plq"><b>❓ Il me manque des précisions</b>`+r.questions.map((q,k)=>`<div class="plqq"><div>${esc(q.q)}</div><div class="vars">${q.choices.map((c,m)=>`<button class="pill" onclick="plAns(${k},${m},this)">${esc(c)}</button>`).join("")}</div><input class="t" id="plq${k}" placeholder="Ou répondez ici" oninput="PL.ans[${k}]=this.value"></div>`).join("")+`<button class="btn" onclick="plAnswer()">Relancer avec mes réponses</button><p class="plan">Les jours déjà clairs, plus bas, peuvent être appliqués tout de suite.</p></div>`;
 if(h){const t=b.querySelector("b");if(t)t.insertAdjacentHTML("afterend",h)}}
function plAns(k,m,el){const c=PL.res.questions[k].choices[m];PL.ans[k]=c;const i=document.getElementById("plq"+k);if(i)i.value=c;el.parentNode.querySelectorAll(".pill").forEach(p=>p.classList.remove("on"));el.classList.add("on")}
function plAnswer(){const l=PL.res.questions.map((x,k)=>PL.ans[k]?"Précision : "+x.q+" → "+PL.ans[k]:"").filter(Boolean);if(!l.length){toast("Répondez à au moins une question");return}plRun(PL.txt+"\n"+l.join("\n"))}
async function plRun(o){const cfg=aiCfg();if(!cfg.key){plClose();aiSettings();return}
 const el=document.getElementById("pltx");const txt=String(typeof o==="string"?o:(el?el.value:PL.txt)||"").trim();
 if(txt.length<8){toast("Écrivez d'abord ce que vous voulez planifier");return}
 PL.txt=txt;PL.err="";PL.ans={};PL.stage="busy";PL.msg="L'IA analyse votre texte…";PL.pct=8;plView();
 const tick=setInterval(()=>{if(PL.stage==="busy"&&PL.pct<88){PL.pct+=2;plBar()}},700);
 try{const res=await aiCall(plPrompt(txt),cfg,t=>{PL.msg=t;plBar()});PL.res=plClean(res);PL.stage="prev"}
 catch(e){PL.stage="in";PL.err=String(e.message||e).slice(0,180)}
 clearInterval(tick);plView()}
const _om=openMenu;openMenu=function(){const had=document.getElementById("menu");_om();if(had)return;const m=document.getElementById("menu");if(m&&m.firstElementChild)m.firstElementChild.insertAdjacentHTML("beforeend",mrow("🌍","Nouvelle destination","effacer · exporter","openNew()"))};
function nwClose(){const p=document.getElementById("nwpop");if(p)p.remove()}
function openNew(){const old=document.getElementById("nwpop");if(old)old.remove();const p=document.createElement("div");p.className="pop";p.id="nwpop";p.innerHTML=`<div id="nwbox" style="max-height:92vh;overflow:auto;max-width:420px"></div>`;document.body.appendChild(p);if(NW.stage==="busy")NW.stage="menu";nwView()}
function nwBar(){const m=document.getElementById("nwmsg"),f=document.getElementById("nwfill");if(m)m.textContent=NW.msg;if(f)f.style.width=NW.pct+"%"}
function nwSteps(l){return l.map((t,k)=>`<div class="pls"><span>${NW.st[k]===2?"✅":NW.st[k]===1?"⏳":"○"}</span><span>${t}</span></div>`).join("")}
const NWS=["Sauvegarde de l'ancien voyage","Programme du nouveau voyage","Temps de trajet","Effacement et synchronisation"];
function nwView(){const b=document.getElementById("nwbox");if(!b)return;let h="";
 if(NW.stage==="menu")h=`<b>🌍 Nouvelle destination</b><p class="plan">Pour un autre voyage, pour donner l'appli à quelqu'un ou repartir de zéro. Tout se synchronise sur les deux téléphones.</p><button class="btn" onclick="NW.stage='form';nwView()">Nouveau voyage</button><button class="btn alt" onclick="NW.stage='clear';nwView()">Effacer des éléments</button><button class="btn alt" onclick="exportAll()">Sauvegarde complète (fichier)</button><button class="btn alt" onclick="exportTpl()">Exporter le programme (sans mes infos)</button><label class="l">Importer un fichier (sauvegarde ou programme)</label><input class="t" type="file" accept=".json,application/json" onchange="importFile(this.files[0])"><button class="btn alt" onclick="nwClose()">Fermer</button>`;
 else if(NW.stage==="form")h=`<b>Nouveau voyage</b><label class="l">Nom du voyage</label><input class="t" id="nw1" placeholder="Ex : Italie 2028"><label class="l">Destination et envies</label><textarea id="nw2" placeholder="Ex : Rome, Florence, Venise en voiture ; musées, bonne cuisine ; budget serré"></textarea><label class="l">Date de départ</label><input class="t" id="nw3" type="date"><label class="l">Nombre de jours</label><input class="t" id="nw4" type="number" min="1" max="45" value="14"><label class="l">Ville de départ et de retour</label><input class="t" id="nw5" placeholder="Ex : Lyon"><label class="nwc"><input type="checkbox" id="nw6" checked>Programme de base proposé par l'IA (sinon jours vides)</label><label class="l">Valise</label><select class="t" id="nw7"><option value="u">Garder la liste, tout décocher</option><option value="e">Vider la valise</option></select><label class="nwc"><input type="checkbox" id="nw8" checked>Télécharger d'abord une sauvegarde de l'ancien voyage</label><p class="plw">⚠ Efface le programme actuel, les cases cochées, hôtels, notes, billets et tâches sur les deux téléphones.</p>${NW.err?`<p class="plw">${esc(NW.err)}</p>`:""}<button class="btn" onclick="nwRun()">Créer le voyage</button><button class="btn alt" onclick="NW.stage='menu';nwView()">Retour</button>`;
 else if(NW.stage==="clear")h=`<b>Effacer des éléments</b><p class="plan">Choisissez ce qui disparaît sur les deux téléphones.</p><label class="nwc"><input type="checkbox" id="c1">Cases cochées (étapes et checklists)</label><label class="nwc"><input type="checkbox" id="c2">Hôtels, heures, réservations, notes, titres modifiés</label><label class="nwc"><input type="checkbox" id="c3">Modifications et variantes du programme (retour à l'original)</label><label class="nwc"><input type="checkbox" id="c4">Tous les billets</label><label class="nwc"><input type="checkbox" id="c6">Tâches et listes de courses</label><label class="l">Valise</label><select class="t" id="c5"><option value="">Ne pas toucher</option><option value="u">Tout décocher</option><option value="e">Vider complètement</option></select><button class="btn" onclick="clrRun()">Effacer la sélection</button><button class="btn alt" onclick="NW.stage='menu';nwView()">Retour</button>`;
 else if(NW.stage==="busy")h=`<b>🌍 Création en cours</b><div class="pbar"><i id="nwfill" style="width:${NW.pct}%"></i></div><p class="plan" id="nwmsg">${esc(NW.msg)}</p>${nwSteps(NWS)}`;
 else if(NW.stage==="done")h=`<b>✅ Voyage prêt</b><div class="pbar"><i style="width:100%"></i></div><p class="plan">${esc(NW.msg)}</p>${nwSteps(NWS)}<button class="btn" onclick="nwClose();go(0)">Voir le jour 1</button><button class="btn alt" onclick="nwClose()">Fermer</button>`;
 b.innerHTML=h}
async function waitSync(cb){if(!SYNC.on)return"Synchro désactivée : les changements restent sur ce téléphone.";const p0=Math.max(1,Object.keys(PEND).length),t0=Date.now();let left=Object.keys(PEND).length;while(left>0&&Date.now()-t0<25000){if(SYNC.ready)flush();await sleep(500);left=Object.keys(PEND).length;if(cb)cb(Math.round((1-left/p0)*100))}return left?"Synchro en attente du réseau : elle se terminera seule.":"Synchronisé avec l'autre téléphone."}
async function tixWipe(){const now=Date.now();let fr="";try{fr=await froot()}catch(e){}for(const id in(S.tix||{})){const m=S.tix[id];if(m.x)continue;S.tix[id]={id,x:1,ts:now,d:m.d};if(m.k&&fr)fetch(fr+"/"+id+".json",{method:"DELETE"}).catch(()=>{});await idb("del",id).catch(()=>{});delete TXF[id]}}
async function wipeAll(o){const now=Date.now();
 for(let i=0;i<80;i++){if(S[i]!==undefined||TS["d"+i]!==undefined){S[i]={};PEND["d"+i]="{}";PTS["d"+i]=now}}
 if(S.ord||TS.ord){delete S.ord;PEND.ord="[]";PTS.ord=now}
 await tixWipe();
 if(o.pk==="e")S.pack={"🎒 Mes affaires":[]};else if(S.pack)for(const c in S.pack)S.pack[c].forEach(x=>x.ok=false);
 S.todo={"🛒 Courses":[],"📌 À faire":[],"💡 Pense-bête":[]}}
async function clrRun(){const c=id=>document.getElementById(id).checked;const o={ck:c("c1"),nt:c("c2"),pg:c("c3"),tx:c("c4"),td:c("c6"),pk:document.getElementById("c5").value};
 if(!(o.ck||o.nt||o.pg||o.tx||o.td||o.pk)){toast("Rien de sélectionné");return}
 if((prompt("Tapez SUPPRIMER pour confirmer l'effacement sur les deux téléphones.")||"").trim().toUpperCase()!=="SUPPRIMER")return;
 D.forEach((x,i)=>{const s=S[i];if(!s)return;
  if(o.ck){delete s.done;delete s.xd;(s.cl||[]).forEach(q=>q.ok=false);(s.plan||[]).forEach(p=>p.ok=false);(s.alts||[]).forEach(a=>a.items.forEach(p=>p.ok=false))}
  if(o.nt)["h","hi","ho","rs","n","ask","tt"].forEach(k=>delete s[k]);
  if(o.pg)["plan","alts","av","undo","e","del","x","xd"].forEach(k=>delete s[k])});
 if(o.tx)await tixWipe();
 if(o.pk==="e")S.pack={"🎒 Mes affaires":[]};else if(o.pk==="u"&&S.pack)for(const k in S.pack)S.pack[k].forEach(x=>x.ok=false);
 if(o.td)S.todo={"🛒 Courses":[],"📌 À faire":[],"💡 Pense-bête":[]};
 save();render();toast("Éléments effacés");NW.stage="menu";nwView()}
function nwPrompt(f){return`Tu es l'assistant de voyage. Crée le squelette d'un voyage en voiture intitulé « ${f.name} ».
Envies et contraintes : ${f.desc||"aucune précision"}.
Départ le ${f.start}, ${f.n} jours${f.home?", départ et retour : "+f.home:""}.
Consignes : exactement ${f.n} jours ; ordre géographique logique ; 3 à 5 étapes par jour avec des lieux réels adaptés à la saison ; les jours de route commencent par une étape de départ ; n'invente aucun prix, horaire d'ouverture ni réservation ; textes courts en français ; c = ville de l'étape ; q = recherche Google Maps (lieu + ville) ; n = ville où l'on dort (vide le dernier jour) ; g = nom court de l'étape ou de la région ; z = ville principale du jour.
Réponds UNIQUEMENT par un objet JSON : {"days":[{"g":"","z":"","t":"","n":"","s":[{"time":"","t":"","q":"","note":"","c":""}]}]}`}
function nwBlankDay(i){return{g:"À planifier",v:"À planifier",z:"",t:"Jour "+(i+1)+" : à planifier",n:"",p:1,s:[]}}
function nwClean(r,f){const a=(r&&r.days)||[];if(!a.length)return null;const out=a.slice(0,f.n).map((d,i)=>({g:String(d.g||d.z||"Étape").slice(0,24),v:String(d.z||d.g||"").slice(0,30),z:String(d.z||"").slice(0,40),t:String(d.t||"Jour "+(i+1)).slice(0,80),n:String(d.n||""),p:1,ia:1,s:(d.s||[]).filter(o=>o&&o.t).slice(0,10).map(o=>[String(o.time||""),String(o.t).slice(0,90),String(o.q||""),String(o.note||"").slice(0,200),String(o.c||d.z||""),"ia"])}));while(out.length<f.n)out.push(nwBlankDay(out.length));return out}
async function nwRun(){
 const f={name:nv("nw1"),desc:nv("nw2"),start:nv("nw3"),n:Math.round(+nv("nw4")),home:nv("nw5"),ai:document.getElementById("nw6").checked,pk:nv("nw7"),bk:document.getElementById("nw8").checked};
 if(!f.name||!/^\d{4}-\d{2}-\d{2}$/.test(f.start)||!(f.n>=1&&f.n<=45)){NW.err="Le nom, la date de départ et le nombre de jours (1 à 45) sont obligatoires.";nwView();return}
 const cfg=aiCfg();if(f.ai&&!cfg.key){NW.err="Clé IA absente : décochez l'option IA ou configurez la clé (☰, Réglages IA).";nwView();return}
 if((prompt("Cela efface le voyage actuel sur les deux téléphones. Tapez SUPPRIMER pour confirmer.")||"").trim().toUpperCase()!=="SUPPRIMER")return;
 NW.err="";NW.stage="busy";NW.st=[0,0,0,0];NW.pct=3;NW.msg="";nwView();
 try{
  if(f.bk){NW.st[0]=1;NW.msg="Sauvegarde de l'ancien voyage…";nwView();await exportAll()}
  NW.st[0]=2;NW.st[1]=1;NW.pct=10;NW.msg="Création du programme…";nwView();
  let days=null;
  if(f.ai){const tick=setInterval(()=>{if(NW.pct<42){NW.pct+=2;nwBar()}},800);try{const res=await aiCall(nwPrompt(f),cfg,t=>{NW.msg=t;nwBar()});days=nwClean(res,f)}finally{clearInterval(tick)}}
  if(!days)days=Array.from({length:f.n},(_,i)=>nwBlankDay(i));
  NW.st[1]=2;NW.st[2]=1;NW.pct=45;nwView();
  for(let i=0;i<days.length;i++){const x=days[i],pn=i>0?days[i-1].n:f.home;if(pn&&x.z&&norm(pn)!==norm(x.z)){x.r=[pn,x.z];const m=await drive(pn,x.z);if(m)x.l0=[m,"e"];await sleep(120)}NW.pct=45+Math.round((i+1)/days.length*30);NW.msg="Trajets : "+(i+1)+"/"+days.length;nwBar()}
  NW.st[2]=2;NW.st[3]=1;NW.pct=78;NW.msg="Effacement et synchronisation…";nwView();
  await wipeAll({pk:f.pk});
  S.trip={name:f.name,desc:f.desc,start:f.start,days,updated:new Date().toISOString().slice(0,10),version:1};
  applyData(S.trip);cur=0;save();render();
  const syn=await waitSync(p=>{NW.pct=78+Math.round(p*0.22);nwBar()});
  NW.st=[2,2,2,2];NW.stage="done";NW.msg=f.n+" jours créés pour « "+f.name+" ». "+syn;nwView()
 }catch(e){NW.stage="form";NW.err=String(e.message||e).slice(0,200);nwView()}}
async function shareFile(name,obj){const blob=new Blob([JSON.stringify(obj)],{type:"application/json"});const f=new File([blob],name,{type:"application/json"});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:name});return}catch(e){if(e&&e.name==="AbortError")return}}
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
async function exportAll(){const st=JSON.parse(JSON.stringify(S));await shareFile("voyage-"+slug()+"-sauvegarde.json",{app:"voyage",kind:"backup",v:1,date:new Date().toISOString(),trip:S.trip||null,state:st});toast("Sauvegarde créée (les fichiers des billets n'y sont pas inclus)")}
async function exportTpl(){const days=D.map((x,i)=>{const o={g:x.g,v:x.v,z:x.z,t:(S[i]||{}).tt||x.t,n:x.n,s:getPlan(i).map(p=>[p.time||"",p.t,p.q||"",p.note||"",p.c||"",p.ia?"ia":""])};if(x.r)o.r=x.r;if(x.l0)o.l0=x.l0;if(x.p)o.p=1;if(x.ia)o.ia=1;return o});
 await shareFile("voyage-"+slug()+"-programme.json",{app:"voyage",kind:"template",v:1,name:S.trip?S.trip.name:"Voyage Allemagne",desc:S.trip?S.trip.desc:"",start:iso(0),days})}
async function importFile(f){if(!f)return;let o;try{o=JSON.parse(await f.text())}catch(e){toast("Fichier illisible");return}
 if(!o||o.app!=="voyage"){toast("Ce fichier n'est pas un voyage de cette appli");return}
 if(o.kind==="template"){if(!Array.isArray(o.days)||!o.days.length||o.days.some(d=>!d||!d.t||!Array.isArray(d.s))||!/^\d{4}-\d{2}-\d{2}$/.test(o.start||"")){toast("Programme invalide");return}
  if(!confirm("Importer ce programme ("+o.days.length+" jours) ? Le voyage actuel sera remplacé sur les deux téléphones."))return;
  await wipeAll({pk:"u"});S.trip={name:String(o.name||"Voyage importé"),desc:String(o.desc||""),start:o.start,days:o.days,updated:new Date().toISOString().slice(0,10),version:1};applyData(S.trip);cur=0;save();render();nwClose();toast("Programme importé");await waitSync();return}
 if(o.kind==="backup"&&o.state){if(!confirm("Restaurer cette sauvegarde ? Le voyage actuel sera remplacé sur les deux téléphones."))return;
  await wipeAll({pk:"u"});const keep={slot:S.slot,init:S.init,tix:S.tix};Object.keys(S).forEach(k=>delete S[k]);const st=o.state;delete st.tix;Object.assign(S,st);S.tix=keep.tix;S.slot=keep.slot;S.init=keep.init;
  if(o.trip)S.trip=o.trip;else{delete S.trip;PEND.trip="null";PTS.trip=Date.now()}
  if(S.trip)applyData(S.trip);else await loadData(false);cur=0;save();render();nwClose();toast("Sauvegarde restaurée");await waitSync();return}
 toast("Type de fichier non reconnu")}
async function extCheck(){try{if(Date.now()-(+localStorage.getItem("voy-ext-t")||0)<120000)return;const f=await Promise.all(["ext.js","plan.js","trip.js"].map(u=>fetch(u+"?c="+Date.now(),{cache:"no-store"}).then(r=>r.text())));const a=f[0].match(/EXT_V="([^"]+)"/),b=f[1].match(/PLAN_V="([^"]+)"/),c=f[2].match(/TRIP_V="([^"]+)"/);if(((a&&a[1]!==EXT_V)||(b&&b[1]!==PLAN_V)||(c&&c[1]!==TRIP_V))&&canAuto()){localStorage.setItem("voy-ext-t",String(Date.now()));location.replace(location.pathname+"?u="+Date.now()+location.hash)}}catch(e){}}
(function(){const s=document.createElement("style");s.textContent=`.plq{background:#f5f3ff;border-radius:10px;padding:10px;margin:8px 0}.plqq{margin:10px 0}.plq .vars{margin:6px 0}.nwc{display:flex;gap:10px;align-items:center;padding:9px 0;border-top:1px solid #f1f5f4;font-size:14px}.nwc input{width:22px;height:22px;flex:0 0 22px;accent-color:#0f766e}`;document.head.appendChild(s)})();
if(S.trip&&S.trip.days)applyData(S.trip);
render(true);
