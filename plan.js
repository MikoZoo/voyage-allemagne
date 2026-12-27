const PLAN_V="2026-12-27-f";
const PL={stage:"in",txt:"",res:null,msg:"",pct:0,err:"",st:[0,0,0,0],done:[]};
const DRV={};
function tabs(){const n=new Date();n.setHours(0,0,0,0);const bar=document.getElementById("tabs");
 let h=`<div class="grp"><div class="gl">Outils</div><div class="gt"><div class="tab ${cur==-2?'on':''}" onclick="go(-2)">Tâches<b>📌</b></div></div></div>`;
 let lastG=null,buf="";
 D.forEach((x,i)=>{const g=x.g||x.v;if(g!==lastG){if(lastG!==null)h+=`<div class="grp"><div class="gl">${esc(lastG)}</div><div class="gt">${buf}</div></div>`;buf="";lastG=g}
  const d=dt(i),p=prog(i),all=p[1]>0&&p[0]==p[1];const ia=x.ia||iaCount(i)>0;
  buf+=`<div class="tab ${i==cur?'on':''} ${d<n?'done':''}" data-d="${i}" onclick="go(${i})">${J[d.getDay()]}<b>${d.getDate()}</b>${all?'✓':'J'+(i+1)}${ia?'<i class="iab">IA</i>':''}</div>`});
 if(lastG!==null)h+=`<div class="grp"><div class="gl">${esc(lastG)}</div><div class="gt">${buf}</div></div>`;
 bar.innerHTML=h;const t=bar.querySelector(".tab.on");
 if(t)bar.scrollLeft=t.getBoundingClientRect().left-bar.getBoundingClientRect().left+bar.scrollLeft-bar.clientWidth/2+t.clientWidth/2}
const _rd=renderDay;
renderDay=function(){_rd();const t=(S[cur]||{}).tt;if(t){const e=document.querySelector(".dt");if(e)e.textContent=t}};
function mrow(ic,lb,sm,fn){return`<button class="mi" onclick="closeMenu();${fn}"><span><i class="mic">${ic}</i>${lb}</span><small>${sm}</small></button>`}
function openMenu(){if(document.getElementById("menu")){closeMenu();return}
 const c=syncCfg(),on=c.url&&c.code,tp=todayPos(),nt=tp>=0?tixOf(D[tp].o).length:0,na=Object.values(S.tix||{}).filter(m=>!m.x).length;
 const m=document.createElement("div");m.className="mn";m.id="menu";m.onclick=e=>{if(e.target===m)closeMenu()};
 m.innerHTML="<div>"+mrow("✨","Planification IA",aiCfg().key?"":"clé à configurer","openPlan()")+mrow("🔍","Rechercher une activité","","openSearch()")+mrow("🎟","Billets",nt?nt+" aujourd'hui":na?na+" au total":"aucun","openTix()")+mrow("🧳","Valise","","go(-1)")+mrow("🔄","Synchronisation",on?esc(SYNC.status||"inactive"):"désactivée","openSync()")+mrow("🤖","Réglages IA",aiCfg().key?"clé enregistrée":"à configurer","aiSettings()")+mrow("🧭","Navigation par défaut",esc(navName()),"openNav()")+mrow("🔠","Taille du texte",(localStorage.getItem("voy-zoom")||"100")+" %","cycZoom()")+mrow("💡","Astuces","","openHelp()")+mrow("⬆️","Mettre à jour l'application",PLAN_V,"appUpdate(true)")+(on?mrow("🔗","Copier le lien de synchro","","syncInvite()"):"")+"</div>";
 document.body.appendChild(m)}
function openPlan(){const old=document.getElementById("plpop");if(old)old.remove();
 const p=document.createElement("div");p.className="pop";p.id="plpop";p.innerHTML=`<div id="plbox" style="max-height:92vh;overflow:auto;max-width:420px"></div>`;document.body.appendChild(p);
 if(PL.stage==="apply"||PL.stage==="busy")PL.stage="in";plView()}
function plClose(){const p=document.getElementById("plpop");if(p)p.remove()}
function plBar(){const m=document.getElementById("plmsg"),f=document.getElementById("plfill");if(m)m.textContent=PL.msg;if(f)f.style.width=PL.pct+"%"}
function plSteps(l){return l.map((t,k)=>`<div class="pls"><span>${PL.st[k]===2?"✅":PL.st[k]===1?"⏳":"○"}</span><span>${t}</span></div>`).join("")}
function plView(){const b=document.getElementById("plbox");if(!b)return;let h="";
 if(PL.stage==="in"){h=`<b>✨ Planification IA</b><p class="plan">Écrivez en vrac ce que vous savez : hôtel, heure d'arrivée, repas compris ou non, programme d'une journée… L'IA remplit les bons jours : titres, étapes, horaires, hébergement, trajets. Elle peut aussi modifier des jours déjà faits.</p><textarea id="pltx" style="min-height:170px" oninput="PL.txt=this.value" placeholder="Ex :\nLundi 8 : hôtel Ibis Stuttgart, arrivée avant 18 h, dîner inclus.\nJeudi 18 : journée visite du château + balade en ville, resto le midi.">${esc(PL.txt)}</textarea>${PL.err?`<p class="plw">⚠ ${esc(PL.err)}</p>`:""}<button class="btn" onclick="plRun()">Analyser avec l'IA</button><button class="btn alt" onclick="plClose()">Fermer</button>`}
 else if(PL.stage==="busy"){h=`<b>✨ Analyse en cours</b><div class="pbar"><i id="plfill" style="width:${PL.pct}%"></i></div><p class="plan" id="plmsg">${esc(PL.msg)}</p>`}
 else if(PL.stage==="prev"){const r=PL.res;h=`<b>✨ Vérifiez avant d'appliquer</b>${r.summary?`<p class="plan">${esc(r.summary)}</p>`:""}`;
  if(!r.days.length)h+=`<p class="plan">Aucun jour concerné trouvé. Précisez les dates, par exemple « lundi 8 février ».</p>`;
  else h+=r.days.map((d,k)=>{const x=D[d.j],l=[];
   if(d.hotel)l.push("🏨 "+esc(d.hotel));if(d.checkin)l.push("⏰ arrivée max "+d.checkin);if(d.checkout)l.push("🚪 départ avant "+d.checkout);if(d.reservations)l.push("📝 "+esc(d.reservations));if(d.title)l.push("🏷 Titre : "+esc(d.title));
   if(d.steps.length)l.push((d.mode==="replace"?"♻️ Remplace le programme : ":"➕ ")+d.steps.length+" étape"+(d.steps.length>1?"s":"")+" : "+d.steps.map(o=>(o.time?o.time+" ":"")+esc(o.t)).join(" · "));
   return`<label class="plc"><input type="checkbox" ${d.on?"checked":""} onchange="PL.res.days[${k}].on=this.checked;plCount()"><div><b>J${d.j+1} · ${lab(dt(d.j))}</b> <small>${esc(x.t)}</small>${d.warn?`<div class="plw">⚠ ${esc(d.warn)}</div>`:""}<div class="pll">${l.join("<br>")}</div></div></label>`}).join("");
  h+=`${r.days.length?`<button class="btn" id="plgo" onclick="plApply()"></button>`:""}<button class="btn alt" onclick="PL.stage='in';plView()">Modifier mon texte</button><button class="btn alt" onclick="plClose()">Annuler</button>`}
 else if(PL.stage==="apply"){h=`<b>✨ Mise à jour en cours</b><div class="pbar"><i id="plfill" style="width:${PL.pct}%"></i></div><p class="plan" id="plmsg">${esc(PL.msg)}</p>${plSteps(["Analyse du texte","Mise à jour des jours","Calcul des trajets","Synchronisation avec l'autre téléphone"])}`}
 else if(PL.stage==="done"){h=`<b>✅ Terminé</b><div class="pbar"><i style="width:100%"></i></div><p class="plan">${esc(PL.msg)}</p>${plSteps(["Analyse du texte","Mise à jour des jours","Calcul des trajets","Synchronisation avec l'autre téléphone"])}<p class="plan">Application : version ${PLAN_V}.</p>`+PL.done.map(i=>`<button class="sr" onclick="plClose();go(${i})">J${i+1} · ${lab(dt(i))}<small>${esc((S[i]||{}).tt||D[i].t)}</small></button>`).join("")+`<button class="btn alt" onclick="PL.stage='in';PL.txt='';plView()">Nouvelle planification</button><button class="btn alt" onclick="plClose()">Fermer</button>`}
 b.innerHTML=h;if(PL.stage==="prev")plCount()}
function plCount(){const b=document.getElementById("plgo");if(!b)return;const n=PL.res.days.filter(d=>d.on).length;b.textContent="Appliquer ("+n+" jour"+(n>1?"s":"")+")";b.disabled=!n}
function plPrompt(txt){const rows=D.map((x,i)=>{const s=S[i]||{},pl=getPlan(i);return"J"+(i+1)+" | "+J[dt(i).getDay()]+" "+dt(i).getDate()+" "+M[dt(i).getMonth()]+" "+dt(i).getFullYear()+" | ville : "+(x.z||x.v)+" | nuit : "+(x.n||"?")+" | titre : "+(s.tt||x.t)+" | hôtel : "+(s.h||"non renseigné")+" | arrivée max : "+(s.hi||"-")+" | étapes : "+(pl.slice(0,8).map(o=>o.t+(o.ok?" (fait)":"")).join(" ; ")||"aucune")}).join("\n");
 return`Tu es l'assistant de voyage de Mike : road trip en voiture du 31 janvier au 20 février 2027. Aujourd'hui : ${new Date().toLocaleDateString("fr-FR")}.
Jours du voyage (J = numéro à renvoyer dans "j") :
${rows}
Message de Mike :
"""${txt}"""
Consignes :
- Repère chaque jour par sa date. Le numéro du jour du mois prime sur le nom du jour s'ils se contredisent : dans ce cas écris une alerte dans "warn".
- N'invente jamais un nom d'hôtel, une adresse, un prix, un horaire d'ouverture ni une réservation : utilise seulement ce que Mike écrit.
- hotel = nom ou adresse donnés par Mike ; checkin = heure limite d'arrivée à l'hôtel (HH:MM) ; checkout = heure limite de départ le lendemain (HH:MM) ; reservations = repas inclus ou non, réservations de resto ou de visites, confirmations.
- steps : si Mike décrit une journée (ex. visite d'un château + balade en ville), crée 3 à 8 étapes réelles et réalistes en février, ordonnées pour limiter les trajets, dans la ville du jour ou celle que Mike indique ; sinon laisse steps vide. time = heure 24 h si Mike la donne, sinon vide.
- mode = "add" (ajoute aux étapes existantes, par défaut) ou "replace" (seulement si Mike demande de refaire ou remplacer la journée).
- title = titre court en français (6 mots max) pour un jour sans programme ou que Mike redéfinit, sinon vide.
- Ne propose pas ce qui est déjà planifié un autre jour (liste ci-dessus), sauf si Mike le demande.
- c = ville de l'étape ; q = recherche Google Maps (lieu + ville) ; lm = minutes de route depuis l'étape précédente quand la ville change (pour la première étape : depuis la ville de nuit précédente), sinon null.
- Ne renvoie que les jours concernés par le message.
Réponds UNIQUEMENT par un objet JSON : {"summary":"1 ou 2 phrases","days":[{"j":1,"warn":"","title":"","hotel":"","checkin":"","checkout":"","reservations":"","mode":"add","steps":[{"time":"","t":"","c":"","q":"","note":"","lm":null}]}]}`}
function plClean(r){const out={summary:String(r&&r.summary||""),days:[]};const seen=new Set();
 const tm=v=>{v=String(v||"").trim().replace(/h/i,":");const m=v.match(/^(\d{1,2}):(\d{2})$/);if(m)return m[1].padStart(2,"0")+":"+m[2];return/^\d{1,2}$/.test(v)?v.padStart(2,"0")+":00":""};
 ((r&&r.days)||[]).forEach(d=>{const j=Math.round(+d.j)-1;if(!(j>=0&&j<D.length)||seen.has(j))return;
  const st=(d.steps||[]).filter(o=>o&&o.t).map(o=>({time:tm(o.time),t:String(o.t).slice(0,90),c:String(o.c||""),q:String(o.q||""),note:String(o.note||"").slice(0,300),lm:typeof o.lm==="number"?Math.round(o.lm):null}));
  const e={j,warn:String(d.warn||""),title:String(d.title||"").slice(0,60),hotel:String(d.hotel||"").slice(0,120),checkin:tm(d.checkin),checkout:tm(d.checkout),reservations:String(d.reservations||"").slice(0,300),mode:d.mode==="replace"?"replace":"add",steps:st,on:true};
  if(e.title||e.hotel||e.checkin||e.checkout||e.reservations||e.steps.length){seen.add(j);out.days.push(e)}});
 out.days.sort((a,b)=>a.j-b.j);return out}
async function plRun(){const cfg=aiCfg();if(!cfg.key){plClose();aiSettings();return}
 const txt=(document.getElementById("pltx").value||"").trim();if(txt.length<8){toast("Écrivez d'abord ce que vous voulez planifier");return}
 PL.txt=txt;PL.err="";PL.stage="busy";PL.msg="L'IA analyse votre texte…";PL.pct=8;plView();
 const tick=setInterval(()=>{if(PL.stage==="busy"&&PL.pct<88){PL.pct+=2;plBar()}},700);
 try{const res=await aiCall(plPrompt(txt),cfg,t=>{PL.msg=t;plBar()});PL.res=plClean(res);PL.stage="prev"}
 catch(e){PL.stage="in";PL.err=String(e.message||e).slice(0,180)}
 clearInterval(tick);plView()}
async function drive(a,b){const k=norm(a)+">"+norm(b);if(DRV[k]!==undefined)return DRV[k];let r=null;
 try{const p=await geo(String(a).replace(/,.*/,"")),q=await geo(String(b).replace(/,.*/,""));
  if(p&&q){const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),7000);const j=await(await fetch("https://router.project-osrm.org/route/v1/driving/"+p.lo+","+p.la+";"+q.lo+","+q.la+"?overview=false",{signal:ctl.signal})).json();clearTimeout(t);if(j.routes&&j.routes[0])r=Math.round(j.routes[0].duration/60)}}catch(e){}
 DRV[k]=r;return r}
async function plApply(){const ds=PL.res.days.filter(d=>d.on);if(!ds.length){toast("Rien de coché");return}
 PL.stage="apply";PL.st=[2,1,0,0];PL.pct=2;PL.msg="Mise à jour des jours…";plView();
 const ids=new Set();let nstep=0;
 for(let n=0;n<ds.length;n++){const d=ds[n],i=d.j;S[i]=S[i]||{};const s=S[i];
  if(d.hotel)s.h=d.hotel;if(d.checkin)s.hi=d.checkin;if(d.checkout)s.ho=d.checkout;
  if(d.reservations&&!(s.rs||"").includes(d.reservations))s.rs=(s.rs?s.rs+"\n":"")+d.reservations;
  if(d.title)s.tt=d.title;
  if(d.steps.length){const its=d.steps.map(o=>({id:uid(),time:o.time,t:o.t,q:o.q,note:o.note,c:o.c,lm:o.lm,ok:false,ia:true}));its.forEach(o=>ids.add(o.id));nstep+=its.length;
   if(d.mode==="replace"){const cur0=getPlan(i);s.undo=JSON.parse(JSON.stringify(cur0));const nt=new Set(its.map(o=>nz(o.t)));const done=cur0.filter(o=>o.ok);its.forEach(o=>{if(done.some(p=>nz(p.t)===nz(o.t)))o.ok=true});s.plan=done.filter(o=>!nt.has(nz(o.t))).concat(its)}
   else{const pl=mut(i);its.forEach(o=>{if(!pl.some(p=>nz(p.t)===nz(o.t)))pl.push(o)})}}
  PL.pct=Math.round((n+1)/ds.length*35);plBar();await sleep(150)}
 save();render(true);
 PL.st=[2,2,1,0];PL.msg="Calcul des trajets…";plView();
 const jobs=[];ds.forEach(d=>{if(!d.steps.length)return;const i=d.j,pl=getPlan(i),x=D[i],origin=x.r?x.r[0]:(i>0?D[i-1].n:"");
  pl.forEach((o,k)=>{if(!ids.has(o.id))return;const pc=k>0?pl[k-1].c:origin,c=o.c||"";if(c&&pc&&norm(c)!==norm(pc))jobs.push({o,a:pc,b:c})})});
 let ok=0;for(let n=0;n<jobs.length;n++){const m=await drive(jobs[n].a,jobs[n].b);if(m){jobs[n].o.lm=m;ok++}PL.pct=35+Math.round((n+1)/jobs.length*35);PL.msg="Trajets : "+(n+1)+"/"+jobs.length;plBar()}
 if(jobs.length){save();render(true)}
 PL.st=[2,2,2,1];PL.pct=72;let syn="";
 if(!SYNC.on){syn="Synchro désactivée : les changements restent sur ce téléphone."}
 else{PL.msg="Synchronisation avec l'autre téléphone…";plView();const p0=Math.max(1,Object.keys(PEND).length);const t0=Date.now();let left=Object.keys(PEND).length;
  while(left>0&&Date.now()-t0<25000){if(SYNC.ready)flush();await sleep(500);left=Object.keys(PEND).length;PL.pct=72+Math.round((1-left/p0)*28);plBar()}
  syn=left?"Synchro en attente du réseau : elle se terminera seule.":"Synchronisé avec l'autre téléphone."}
 PL.st=[2,2,2,2];PL.stage="done";PL.done=ds.map(d=>d.j);
 PL.msg=ds.length+" jour"+(ds.length>1?"s":"")+" mis à jour, "+nstep+" étape"+(nstep>1?"s":"")+" ajoutée"+(nstep>1?"s":"")+", "+ok+" trajet"+(ok>1?"s":"")+" calculé"+(ok>1?"s":"")+". "+syn;
 plView()}
async function extCheck(){try{if(Date.now()-(+localStorage.getItem("voy-ext-t")||0)<120000)return;const f=await Promise.all(["ext.js","plan.js"].map(u=>fetch(u+"?c="+Date.now(),{cache:"no-store"}).then(r=>r.text())));const m=f[0].match(/EXT_V="([^"]+)"/),n=f[1].match(/PLAN_V="([^"]+)"/);if(((m&&m[1]!==EXT_V)||(n&&n[1]!==PLAN_V))&&canAuto()){localStorage.setItem("voy-ext-t",String(Date.now()));location.replace(location.pathname+"?u="+Date.now()+location.hash)}}catch(e){}}
(function(){const s=document.createElement("style");s.textContent=`.mn>div{max-height:calc(100vh - 70px);overflow:auto}.mic{display:inline-block;width:30px;font-style:normal}.pbar{height:10px;background:#e2e8f0;border-radius:6px;overflow:hidden;margin:10px 0}.pbar i{display:block;height:100%;background:#0f766e;border-radius:6px;transition:width .3s}.plc{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-top:1px solid #f1f5f4}.plc input{width:22px;height:22px;flex:0 0 22px;accent-color:#0f766e;margin-top:2px}.pll{font-size:13px;color:#334155;margin-top:4px}.plw{font-size:12px;color:#b45309;margin-top:2px}.pls{display:flex;gap:8px;padding:3px 0;font-size:14px}`;document.head.appendChild(s)})();
render(true);
