/* 0.9.52 - + un espace partagé par voyage (bas du fichier). 0.9.51 - + identité anonyme Firebase (voir bas du fichier). 0.9.50 - Choix « Qui êtes-vous ? » repris proprement : textes à noms uniques (le titre « Prénom déjà pris » écrasait un autre texte de l'appli), prénom « Moi » remplacé par votre vrai prénom, réservations qui expirent (21 jours) au lieu de bloquer pour toujours, plus de diagnostic dans l'écran. 0.9.42-0.9.44 - réservation du prénom par téléphone. */
addStrings({fr:{idn_t:"Prénom déjà utilisé",idn_taken:"« {n} » est déjà utilisé sur un autre téléphone.",idn_hint:"Un prénom correspond à un seul téléphone, pour éviter la même personne sur deux téléphones.",idn_other:"Choisir un autre prénom",idn_mine:"C'est bien moi (nouveau téléphone)",idn_warn:"L'autre téléphone devra de nouveau choisir qui il est.",idn_lost:"Le prénom « {n} » est maintenant utilisé sur un autre téléphone. Choisissez de nouveau qui vous êtes.",idn_chg:"Changer de personne sur ce téléphone ? Votre choix actuel sera libéré.",idn_q:"Qui êtes-vous ?",idn_n:"Touchez votre prénom. Le choix reste mémorisé sur ce téléphone.",idn_me_hint:"saisir mon prénom",idn_nm_t:"Quel est votre prénom ?",idn_nm_p:"« Moi » est remplacé par votre prénom, pour tout le groupe.",idn_nm_ph:"Votre prénom",idn_nm_ok:"Valider",idn_nm_keep:"Garder « Moi »",idn_nm_err:"Prénom vide ou déjà utilisé dans ce voyage."},en:{idn_t:"Name already in use",idn_taken:"“{n}” is already used on another phone.",idn_hint:"One name matches one phone, so the same person is not on two phones.",idn_other:"Choose another name",idn_mine:"This is me (new phone)",idn_warn:"The other phone will have to choose who it is again.",idn_lost:"The name “{n}” is now used on another phone. Please choose who you are again.",idn_chg:"Change who you are on this phone? Your current choice will be released.",idn_q:"Who are you?",idn_n:"Tap your first name. The choice stays saved on this phone.",idn_me_hint:"enter my name",idn_nm_t:"What is your first name?",idn_nm_p:"“Me” is replaced by your first name, for the whole group.",idn_nm_ph:"Your first name",idn_nm_ok:"Confirm",idn_nm_keep:"Keep “Me”",idn_nm_err:"Empty name, or already used in this trip."}});
(function(){
const STALE=21*864e5;
const dev=()=>{let d=LS.get("dev",null);if(!d){d=Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);LS.set("dev",d)}return d};
const isMine=c=>c===dev()||c===dev()+"?",weak=c=>typeof c==="string"&&c.slice(-1)==="?";
const mine=tr=>Object.keys(tr.cl||{}).filter(k=>isMine(tr.cl[k]));
const fresh=(tr,j)=>{const x=(tr.clt||{})[j];return x==null||Date.now()-x<STALE};
const other=(tr,j)=>{if(window.__rm&&window.__rm.is(tr.id))return window.__rm.other(tr.id,j);const c=(tr.cl||{})[j];return !!c&&!isMine(c)&&!weak(c)&&fresh(tr,j)};
const PH=n=>["moi","me"].includes(nz(String(n||"")));
function claim(tr,j,w){tr.cl=tr.cl||{};tr.clt=tr.clt||{};mine(tr).forEach(k=>{if(+k!==j){delete tr.cl[k];delete tr.clt[k]}});tr.cl[j]=dev()+(w?"?":"");tr.clt[j]=Date.now()}
function release(tr){mine(tr).forEach(k=>{delete tr.cl[k];if(tr.clt)delete tr.clt[k]});if(tr.cl&&!Object.keys(tr.cl).length){delete tr.cl;delete tr.clt}}
const MR=()=>LS.get("me2",{});
function mset(id,j){const m=MR();if(j==null)delete m[id];else m[id]=j;LS.set("me2",m)}
const _sm=setMe;
const trOf=id=>ST.trips.find(x=>x.id===id);
function clAsk(tr,j){sheet(`<h3>${esc(t("idn_t"))}</h3><p class="note" style="text-align:start">${esc(t("idn_taken",{n:tr.people[j]}))}</p><p class="note" style="text-align:start">${esc(t("idn_hint"))}</p><button class="btn" onclick="closeSheet()">${esc(t("idn_other"))}</button><button class="btn alt" onclick="clTake('${tr.id}',${j})">${esc(t("idn_mine"))}</button><p class="note" style="text-align:start">${esc(t("idn_warn"))}</p>`)}
function nmAsk(tr,j){sheet(`<h3>${esc(t("idn_nm_t"))}</h3><p class="note" style="text-align:start">${esc(t("idn_nm_p"))}</p><input class="in" id="idnn" maxlength="24" value="${esc(LS.get("myname","")||"")}" placeholder="${esc(t("idn_nm_ph"))}"><p class="note" id="idne" style="color:#dc2626"></p><button class="btn" onclick="idnOk('${tr.id}',${j})">${esc(t("idn_nm_ok"))}</button><button class="btn alt" onclick="idnKeep('${tr.id}',${j})">${esc(t("idn_nm_keep"))}</button>`)}
function idnOk(id,j){const tr=trOf(id);if(!tr)return;const v=((($("idnn")||{}).value)||"").trim().slice(0,24);if(!v||PH(v)||tr.people.some((p,k)=>k!==j&&nz(p)===nz(v))){const e=$("idne");if(e)e.textContent=t("idn_nm_err");return}tr.people[j]=v;LS.set("myname",v);closeSheet();setMe(id,j)}
function idnKeep(id,j){LS.set("keep:"+id+":"+j,1);closeSheet();setMe(id,j)}
setMe=function(id,j){const tr=trOf(id);if(!tr||tr.people.length<2)return _sm(id,j);
 if(j==null){if(myIdx(tr)!=null&&!confirm(t("idn_chg")))return false;release(tr);mset(id,null);return _sm(id,j)}
 if(PH(tr.people[j])&&!LS.get("keep:"+id+":"+j,0)){nmAsk(tr,j);return false}
 if(other(tr,j)){clAsk(tr,j);return false}
 if(window.__rm&&window.__rm.is(id))window.__rm.setIx(id,j);else claim(tr,j);mset(id,j);return _sm(id,j)};
function clTake(id,j){const tr=trOf(id);if(!tr)return;claim(tr,j);mset(id,j);closeSheet();_sm(id,j)}
function chk(){let ch=0;ST.trips.forEach(tr=>{if(tr.people.length<2)return;let m=myIdx(tr);
 if(m==null){const r=MR()[tr.id];if(r!=null&&r<tr.people.length&&!other(tr,r)){ST.set.me=ST.set.me||{};ST.set.me[tr.id]=r;m=r;ch=1}}
 if(m==null)return;
 if(other(tr,m)){ST.set.me[tr.id]=null;mset(tr.id,null);ch=1;toast(t("idn_lost",{n:tr.people[m]}));return}
 const c=(tr.cl||{})[m];
 if((!c||!isMine(c))&&!(window.__rm&&window.__rm.is(tr.id))){claim(tr,m);ch=1}
 else if(!tr.clt||tr.clt[m]==null||Date.now()-tr.clt[m]>432e5){tr.clt=tr.clt||{};tr.clt[m]=Date.now();ch=1}
 if(MR()[tr.id]!==m)mset(tr.id,m)});if(ch)save()}
function mig(){let ch=0;ST.trips.forEach(tr=>{Object.keys(tr.cl||{}).forEach(k=>{if(!isMine(tr.cl[k])&&(!tr.clt||tr.clt[k]==null)){tr.clt=tr.clt||{};tr.clt[k]=0;ch=1}})});if(ch)save()}
HK.boot.push(()=>{try{mig()}catch(e){}});
const _r=render;render=function(){try{chk()}catch(e){}return _r.apply(this,arguments)};
whoAsk=function(tr){const ph=t("people_ph");return`<div class="card"><b>${esc(t("idn_q"))}</b><p class="note" style="text-align:start">${esc(t("idn_n"))}</p>${tr.people.map((n,j)=>n===ph||(tr.gone&&tr.gone[j])?"":`<button class="btn alt" onclick="setMe('${tr.id}',${j})">${esc(n)}${PH(n)?" · "+esc(t("idn_me_hint")):""}</button>`).join("")}</div>`};
Object.assign(window,{clTake,clDev:dev,idnOk,idnKeep})})();

/* 0.9.51 - Identité anonyme Firebase (étape 2) : sans clé enregistrée, ne fait rien. Avec la clé web du projet, ce téléphone obtient un identifiant anonyme (uid) et l'ajoute aux échanges avec la base. */
addStrings({fr:{fba_t:"Identité anonyme (Firebase)",fba_n:"Étape préparatoire : donne à ce téléphone un identifiant invisible, sans compte ni mot de passe. Il servira à reconnaître l'administrateur d'un voyage.",fba_k:"Clé API web du projet Firebase",fba_save:"Enregistrer et tester",fba_none:"Pas encore connecté",fba_ok:"✓ Connecté · identifiant {u} · base lisible",fba_ok2:"✓ Connecté · identifiant {u}",fba_ko:"✗ Échec : {e}",fba_wait:"Connexion…"},en:{fba_t:"Anonymous identity (Firebase)",fba_n:"Preparation step: gives this phone an invisible identifier, with no account or password. It will be used to recognise a trip's administrator.",fba_k:"Firebase project web API key",fba_save:"Save and test",fba_none:"Not connected yet",fba_ok:"✓ Connected · identifier {u} · database readable",fba_ok2:"✓ Connected · identifier {u}",fba_ko:"✗ Failed: {e}",fba_wait:"Connecting…"}});
(function(){
const KS="fb-auth";let TOK=null,EXP=0,BUSY=null;
const key=()=>(LS.get("fb-key","")||"").trim(),rec=()=>LS.get(KS,null);
async function jpost(u,body,form){const r=await fetch(u,{method:"POST",headers:{"Content-Type":form?"application/x-www-form-urlencoded":"application/json"},body});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error((j.error&&j.error.message)||("HTTP "+r.status));return j}
async function newUser(){const j=await jpost("https://identitytoolkit.googleapis.com/v1/accounts:signUp?key="+encodeURIComponent(key()),JSON.stringify({returnSecureToken:true}));TOK=j.idToken;EXP=Date.now()+(+j.expiresIn||3600)*1e3;LS.set(KS,{uid:j.localId,rt:j.refreshToken,k:key()});return j.localId}
async function refresh(){const r=rec();const j=await jpost("https://securetoken.googleapis.com/v1/token?key="+encodeURIComponent(key()),"grant_type=refresh_token&refresh_token="+encodeURIComponent(r.rt),1);TOK=j.id_token;EXP=Date.now()+(+j.expires_in||3600)*1e3;LS.set(KS,{uid:j.user_id,rt:j.refresh_token,k:key()});return j.user_id}
function ensure(){if(TOK&&Date.now()<EXP-6e4)return Promise.resolve(rec().uid);if(!key())return Promise.reject(new Error("clé manquante"));if(BUSY)return BUSY;
 BUSY=(async()=>{try{const r=rec();if(r&&r.rt&&r.k===key()){try{return await refresh()}catch(e){if(!/TOKEN|USER|INVALID|NOT_FOUND/i.test(String(e.message)))throw e}}return await newUser()}finally{BUSY=null}})();return BUSY}
const _f=window.fetch.bind(window);
window.fetch=function(u,o){try{const s=typeof u==="string"?u:(u&&u.url)||"";if(TOK&&Date.now()<EXP&&/^https:\/\/[a-z0-9.-]+\.(firebaseio\.com|firebasedatabase\.app)\//i.test(s)&&s.indexOf("auth=")<0)u=s+(s.indexOf("?")<0?"?":"&")+"auth="+TOK}catch(e){}return _f(u,o)};
const _E=window.EventSource;if(_E){window.EventSource=function(u,o){try{const s=String(u);if(TOK&&Date.now()<EXP&&/^https:\/\/[a-z0-9.-]+\.(firebaseio\.com|firebasedatabase\.app)\//i.test(s)&&s.indexOf("auth=")<0)u=s+(s.indexOf("?")<0?"?":"&")+"auth="+TOK}catch(e){}return new _E(u,o)};window.EventSource.prototype=_E.prototype}
const short=u=>String(u||"").slice(0,6);
function stTxt(){const r=rec();return r&&r.uid?t("fba_ok2",{u:short(r.uid)}):t("fba_none")}
HK.set.push(()=>`<label class="lbl">${esc(t("fba_t"))}</label><p class="note">${esc(t("fba_n"))}</p><input class="in" id="fbk" placeholder="${esc(t("fba_k"))}" value="${esc(key())}" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="btn alt" onclick="fbTest()">${esc(t("fba_save"))}</button><p class="note" id="fbs">${esc(stTxt())}</p>`);
async function fbTest(){const el=$("fbs"),v=(($("fbk")||{}).value||"").trim();if(v)LS.set("fb-key",v);if(el)el.textContent=t("fba_wait");
 try{const uid=await ensure();let ok=false;try{const c=LS.get("sy-cfg",null);if(c&&c.u){const r=await fetch(c.u.replace(/\/+$/,"")+"/r/_auth_check.json");ok=r.ok}}catch(e){}if(el)el.textContent=t(ok?"fba_ok":"fba_ok2",{u:short(uid)})}
 catch(e){if(el)el.textContent=t("fba_ko",{e:String(e.message||e)})}}
HK.boot.push(()=>{if(key())ensure().catch(()=>{})});
window.fbTest=fbTest;window.fbEnsure=ensure;window.fbUid=()=>(rec()||{}).uid||null})();

/* 0.9.52 - Un espace partagé par voyage : créer ou rejoindre chaque voyage séparément, administrateur par voyage, demandes à valider, retrait et départ. Les voyages non partagés restent sur le téléphone ; l'ancienne synchro globale continue pour les voyages qui n'ont pas été partagés avec cette méthode. */
addStrings({fr:{m_voy:"Voyageurs et partage",m_voy_d:"Partager un voyage, rejoindre, ajouter ou retirer des personnes",rm_h:"Voyageurs",rm_local:"Sur ce téléphone seulement",rm_adm:"Partagé · vous êtes administrateur",rm_mem:"Partagé · vous êtes voyageur",rm_pend:"En attente de validation",rm_share:"Partager ce voyage",rm_inv:"Inviter quelqu'un",rm_ppl:"Personnes",rm_you:"Vous",rm_admin:"Admin",rm_gone:"Parti",rm_add:"Ajouter une personne",rm_ph:"Prénom",rm_addb:"Ajouter",rm_only_adm:"Seul l'administrateur peut ajouter ou retirer des personnes.",rm_reqs:"Demandes pour rejoindre",rm_want:"{n} demande à rejoindre",rm_ok:"Accepter",rm_no:"Refuser",rm_val:"Valider les nouveaux arrivés",rm_val_n:"Quand c'est activé, une personne qui rejoint doit être acceptée par l'administrateur.",rm_leave:"Je quitte ce voyage",rm_leave_q:"Quitter « {n} » ? Le voyage sera retiré de ce téléphone. Vos dépenses et vos étapes restent dans le voyage pour les autres.",rm_leave_adm:"Vous êtes l'administrateur : nommez d'abord quelqu'un d'autre administrateur.",rm_rename:"Renommer",rm_remove:"Retirer du voyage",rm_react:"Réactiver",rm_mkadm:"Nommer administrateur",rm_rm_q:"Retirer {n} du voyage ? Son historique de dépenses reste, mais il ne sera plus proposé pour de nouvelles dépenses.",rm_adm_q:"Nommer {n} administrateur ? Vous ne le serez plus.",rm_needid:"Activez d'abord l'identité anonyme (Réglages › Synchronisation).",rm_join:"Rejoindre avec un lien",rm_join_ph:"Collez le lien d'invitation",rm_join_b:"Rejoindre",rm_j_t:"Rejoindre « {n} »",rm_j_d:"{d} · {k} jours",rm_j_who:"Qui êtes-vous ?",rm_j_none:"Je ne suis pas dans la liste",rm_j_taken:"déjà pris",rm_j_my:"Votre prénom",rm_j_go:"Demander à rejoindre",rm_j_wait:"Demande envoyée. Le voyage apparaîtra dès que l'administrateur l'aura acceptée.",rm_j_in:"Vous avez rejoint « {n} ».",rm_gone_t:"Vous n'êtes plus dans le voyage « {n} ».",rm_taken:"Ce prénom est déjà pris par une autre personne.",rm_already:"Vous êtes déjà dans ce voyage.",rm_wait_l:"⏳ {n} · en attente de l'administrateur",rm_banner:"🔔 {n} demande(s) à rejoindre ce voyage · Voir",rm_copied:"Lien copié : envoyez-le en privé"},en:{m_voy:"Travellers and sharing",m_voy_d:"Share a trip, join, add or remove people",rm_h:"Travellers",rm_local:"On this phone only",rm_adm:"Shared · you are the administrator",rm_mem:"Shared · you are a traveller",rm_pend:"Waiting for approval",rm_share:"Share this trip",rm_inv:"Invite someone",rm_ppl:"People",rm_you:"You",rm_admin:"Admin",rm_gone:"Left",rm_add:"Add a person",rm_ph:"First name",rm_addb:"Add",rm_only_adm:"Only the administrator can add or remove people.",rm_reqs:"Requests to join",rm_want:"{n} asks to join",rm_ok:"Accept",rm_no:"Decline",rm_val:"Approve newcomers",rm_val_n:"When on, anyone joining must be accepted by the administrator.",rm_leave:"Leave this trip",rm_leave_q:"Leave “{n}”? The trip is removed from this phone. Your expenses and steps stay in the trip for the others.",rm_leave_adm:"You are the administrator: make someone else administrator first.",rm_rename:"Rename",rm_remove:"Remove from trip",rm_react:"Reactivate",rm_mkadm:"Make administrator",rm_rm_q:"Remove {n} from the trip? Their expense history stays, but they will no longer be offered for new expenses.",rm_adm_q:"Make {n} administrator? You will no longer be one.",rm_needid:"Turn on the anonymous identity first (Settings › Sync).",rm_join:"Join with a link",rm_join_ph:"Paste the invitation link",rm_join_b:"Join",rm_j_t:"Join “{n}”",rm_j_d:"{d} · {k} days",rm_j_who:"Who are you?",rm_j_none:"I'm not in the list",rm_j_taken:"already taken",rm_j_my:"Your first name",rm_j_go:"Ask to join",rm_j_wait:"Request sent. The trip will appear once the administrator accepts it.",rm_j_in:"You joined “{n}”.",rm_gone_t:"You are no longer in the trip “{n}”.",rm_taken:"This name is already taken by someone else.",rm_already:"You are already in this trip.",rm_wait_l:"⏳ {n} · waiting for the administrator",rm_banner:"🔔 {n} request(s) to join this trip · View",rm_copied:"Link copied: send it privately"}});
(function(){
const DBRE=/^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)*\.(firebaseio\.com|firebasedatabase\.app)$/i;
const RK="rooms",rooms=()=>LS.get(RK,{}),setRooms=o=>LS.set(RK,o);
const live={},trOf=id=>ST.trips.find(x=>x.id===id);
const myUid=()=>window.fbUid&&window.fbUid();
const authReady=async()=>{try{if(window.fbEnsure&&LS.get("fb-key",""))await window.fbEnsure()}catch(e){}};
const rootOf=async(c,u)=>u.replace(/\/+$/,"")+"/t/"+await sha(c);
const J=x=>JSON.stringify(x),put=(R,p,v)=>fetch(R.root+p+".json",{method:"PUT",body:J(v)}),del=(R,p)=>fetch(R.root+p+".json",{method:"DELETE"});
const tidOf=k=>{const m=k.match(/^[a-z]_(t[a-z0-9]+)/);return m?m[1]:null};
const _units=units;
units=function(){const u=_units.apply(this,arguments),s=rooms();for(const k in u){const id=tidOf(k);if(id&&s[id])delete u[k]}return u};
function roomUnits(tid){const u=_units(),o={};for(const k in u){if(tidOf(k)===tid)o[k]=u[k]}return o}
function saveB(R){if(R.bt)return;R.bt=setTimeout(()=>{R.bt=null;try{LS.set("rb:"+R.tid,R.base);LS.set("rt:"+R.tid,R.tsm)}catch(e){}},800)}
function rApply(R,k,o){if(!o||typeof o.v!=="string"||typeof o.ts!=="number")return false;
 if(o.v===R.base[k]){R.tsm[k]=Math.max(R.tsm[k]||0,o.ts);return false}
 const rem=parseU(o.v);if(rem===undefined)return false;
 if(R.pend[k]!==undefined){const loc=parseU(R.pend[k]),b=R.base[k]!==undefined?parseU(R.base[k]):undefined;
  const mg=b===undefined?((R.pts[k]||0)>=o.ts?loc:rem):mergeVal(b,loc,rem),mv=J(mg);
  R.base[k]=o.v;R.tsm[k]=Math.max(R.tsm[k]||0,o.ts);if(mv===o.v)delete R.pend[k];else{R.pend[k]=mv;R.pts[k]=Date.now()}
  const ok=install(k,mg);saveB(R);return ok}
 if(R.base[k]===undefined&&(R.tsm[k]||0)>=o.ts)return false;
 if(!install(k,rem))return false;R.base[k]=o.v;R.tsm[k]=Math.max(R.tsm[k]||0,o.ts);saveB(R);return true}
const canData=R=>R.st!=="pending";
function dirtyR(R){if(!R)return;const u=roomUnits(R.tid);for(const k in u){const v=J(u[k]);if(R.base[k]!==v){if(R.pend[k]!==v)R.pts[k]=Date.now();R.pend[k]=v}else if(R.pend[k]!==undefined)delete R.pend[k]}
 if(R.st==="admin"&&R.ready){const tr=trOf(R.tid);if(tr&&J(tr.people)!==R.lastpp){R.lastpp=J(tr.people);put(R,"/meta/pp",tr.people.slice()).catch(()=>{})}}
 if(R.ready&&canData(R)&&!R.pt)R.pt=setTimeout(()=>{R.pt=null;flushR(R)},500)}
async function flushR(R){if(!R.ready||!navigator.onLine||!canData(R))return;for(const k of Object.keys(R.pend)){
 try{const g=await fetch(R.root+"/u/"+k+".json");if(g.ok){const rr=await g.json();if(rr&&typeof rr.v==="string"){if(rr.v===R.pend[k]){R.base[k]=rr.v;R.tsm[k]=Math.max(R.tsm[k]||0,rr.ts||0);delete R.pend[k];saveB(R);continue}if(rr.v!==R.base[k]&&rApply(R,k,rr)){saveLocal();afterRemote()}}}}catch(e){return}
 const v=R.pend[k];if(v===undefined)continue;const ts=Math.max(R.pts[k]||0,(R.tsm[k]||0)+1);
 try{const r=await put(R,"/u/"+k,{ts,v});if(!r.ok)throw 0;if(R.pend[k]===v)delete R.pend[k];R.base[k]=v;R.tsm[k]=ts;saveB(R)}catch(e){return}}}
function setSt(R,st){if(R.st===st)return;R.st=st;const rm=rooms();if(rm[R.tid]){rm[R.tid].st=st;setRooms(rm)}}
function finalize(R){const tr=trOf(R.tid),uid=myUid();if(!tr||!uid)return;const m=(R.mem||{})[uid];if(!m)return;let ix=m.ix;
 if(ix==null){ix=tr.people.findIndex(p=>nz(p)===nz(m.nm));if(ix<0){tr.people.push(m.nm);ix=tr.people.length-1}put(R,"/mem/"+uid+"/ix",ix).catch(()=>{});save()}
 if(myIdx(tr)!==ix){ST.set.me=ST.set.me||{};ST.set.me[tr.id]=ix;const mr=LS.get("me2",{});mr[tr.id]=ix;LS.set("me2",mr);save()}}
async function pullU(R){try{const g=await(await fetch(R.root+"/u.json")).json()||{};let ch=false;Object.keys(g).sort((a,b)=>(a[0]==="m"?0:1)-(b[0]==="m"?0:1)).forEach(k=>{if(rApply(R,k,g[k]))ch=true});if(ch){saveLocal();afterRemote()}}catch(e){}}
function handleMeta(R){const uid=myUid();if(!uid)return;
 if(R.st==="pending"&&R.mem&&R.mem[uid]){setSt(R,"member");const n=(R.meta&&R.meta.nm)||"";toast(t("rm_j_in",{n}));pullU(R).then(()=>{finalize(R);if(typeof render==="function")render()});return}
 if(R.meta){if(R.st==="admin"&&R.meta.adm!==uid)setSt(R,"member");else if(R.st==="member"&&R.meta.adm===uid)setSt(R,"admin")}
 if(R.st==="member"&&R.ready&&R.memLoaded&&!(R.mem||{})[uid]){const tr=trOf(R.tid);stop(R.tid);const rm=rooms();delete rm[R.tid];setRooms(rm);if(tr)toast(t("rm_gone_t",{n:tr.name}))}}
function afterRoom(R){const w=$("voyw");if(w&&w.dataset.tid===R.tid&&typeof voyOpen==="function")voyOpen(R.tid,true);else if(V.scr==="trip"&&V.tid===R.tid&&R.st==="admin")render()}
async function onEv(R,ev){const p=ev.path||"/";let ch=false;
 if(p==="/"){const d=ev.data||{};R.meta=d.meta||null;R.mem=d.mem||{};R.req=d.req||{};R.memLoaded=true;handleMeta(R);
  if(canData(R)){const rem=d.u||{};Object.keys(rem).sort((a,b)=>(a[0]==="m"?0:1)-(b[0]==="m"?0:1)).forEach(k=>{if(rApply(R,k,rem[k]))ch=true});
   if(!R.ready){const u=roomUnits(R.tid);for(const k in u){const v=J(u[k]);if(rem[k]&&rem[k].v===v){R.base[k]=v;delete R.pend[k];R.tsm[k]=Math.max(R.tsm[k]||0,rem[k].ts||0)}if(R.base[k]!==v){R.pts[k]=R.pts[k]||Date.now();R.pend[k]=v}}R.ready=true;if(R.st==="admin")R.lastpp=J((trOf(R.tid)||{}).people)}
   finalizeLater(R);flushR(R)}}
 else{const ps=p.split("/").filter(Boolean),top=ps[0];
  if(top==="u"&&ps.length===2){if(canData(R)&&rApply(R,ps[1],ev.data))ch=true}
  else{try{const g=await(await fetch(R.root+"/"+top+".json")).json();if(top==="u"){if(canData(R))Object.keys(g||{}).forEach(k=>{if(rApply(R,k,g[k]))ch=true})}else if(top==="meta")R.meta=g;else if(top==="mem"){R.mem=g||{}}else if(top==="req")R.req=g||{}}catch(e){}}
  handleMeta(R)}
 if(ch){saveLocal();afterRemote();finalizeLater(R)}
 afterRoom(R)}
function finalizeLater(R){if(R.st==="member"||R.st==="admin")finalize(R)}
async function start(tid){const cfg=rooms()[tid];if(!cfg)return;stop(tid);await authReady();const R=live[tid]={tid,u:cfg.u,c:cfg.c,st:cfg.st,base:LS.get("rb:"+tid,{}),tsm:LS.get("rt:"+tid,{}),pend:{},pts:{},es:null,ready:false,mem:{},req:{},meta:null,memLoaded:false};
 R.root=await rootOf(cfg.c,cfg.u);const u0=roomUnits(tid);for(const k in u0){const v=J(u0[k]);if(R.base[k]!==undefined&&R.base[k]!==v){R.pend[k]=v;R.pts[k]=Date.now()}}
 const es=new EventSource(R.root+".json");R.es=es;["put","patch"].forEach(n=>es.addEventListener(n,e=>{try{onEv(R,JSON.parse(e.data))}catch(x){}}));es.addEventListener("auth_revoked",()=>{restart(tid)})}
function stop(tid){const R=live[tid];if(R&&R.es)R.es.close();delete live[tid]}
function restart(tid){if(rooms()[tid])start(tid)}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)Object.keys(live).forEach(restart)});
setInterval(()=>{if(LS.get("fb-key",""))Object.keys(live).forEach(restart)},50*60e3);
HK.save.push(()=>Object.values(live).forEach(dirtyR));
const splitOn=tr=>{try{return !!splitMode(tr)}catch(e){return false}};
const code=()=>{const a=crypto.getRandomValues(new Uint8Array(20));return[...a].map(x=>"abcdefghjkmnpqrstuvwxyz23456789"[x%31]).join("")};
const link=tid=>{const c=rooms()[tid];return location.origin+location.pathname+"#j="+encodeURIComponent(btoa(J({u:c.u,c:c.c})))};
async function invite(tid){const l=link(tid);if(navigator.share){try{await navigator.share({title:t("app"),url:l});return}catch(e){}}if(navigator.clipboard){try{await navigator.clipboard.writeText(l);toast(t("rm_copied"));return}catch(e){}}prompt(t("rm_copied"),l)}
async function roomShare(tid){const tr=trOf(tid),uid=myUid();if(!tr)return;if(!uid){toast(t("rm_needid"));return}if(rooms()[tid]){invite(tid);return}
 const u=((LS.get("sy-cfg",null)||{}).u||DEFURL).replace(/\/+$/,""),c=code(),root=await rootOf(c,u);await authReady();
 const me=myIdx(tr),meta={id:tr.id,adm:uid,nm:tr.name,st:tr.start,n:tr.n,pp:tr.people.slice(),open:splitOn(tr)?0:1};
 try{let r=await fetch(root+"/meta.json",{method:"PUT",body:J(meta)});if(!r.ok)throw 0;r=await fetch(root+"/mem/"+uid+".json",{method:"PUT",body:J({nm:me!=null?tr.people[me]:"",ix:me==null?null:me,ts:Date.now()})});if(!r.ok)throw 0}catch(e){toast(t("sy_denied"));return}
 const rm=rooms();rm[tid]={u,c,st:"admin"};setRooms(rm);await start(tid);closeSheet();invite(tid);render()}
async function roomJoinTok(tok){let o;try{o=JSON.parse(atob(decodeURIComponent(tok)))}catch(e){return false}if(!o||!o.u||!o.c||!DBRE.test(o.u))return false;
 const uid=myUid();if(!uid){toast(t("rm_needid"));return true}await authReady();
 let root,meta,mem;try{root=await rootOf(o.c,o.u);meta=await(await fetch(root+"/meta.json")).json();mem=(await(await fetch(root+"/mem.json")).json())||{}}catch(e){toast(t("sy_denied"));return true}
 if(!meta||!meta.id){toast(t("sy_bad"));return true}if(rooms()[meta.id]){toast(t("rm_already"));return true}
 window.__jn={o,meta,mem,uid,root};joinSheet();return true}
function joinSheet(){const {meta,mem,uid}=window.__jn,taken=ix=>Object.keys(mem).some(u=>u!==uid&&mem[u].ix===ix);
 sheet(`<h3>${esc(t("rm_j_t",{n:meta.nm}))}</h3><p class="note" style="text-align:start">${esc(t("rm_j_d",{d:meta.st,k:meta.n}))}</p><label class="lbl">${esc(t("rm_j_who"))}</label>`+(meta.pp||[]).map((p,j)=>taken(j)?`<button class="btn alt" disabled style="opacity:.5">${esc(p)} · ${esc(t("rm_j_taken"))}</button>`:`<button class="btn alt" onclick="rmJoinGo(${j})">${esc(p)}</button>`).join("")+`<label class="lbl">${esc(t("rm_j_none"))}</label><input class="in" id="rmjn" maxlength="24" placeholder="${esc(t("rm_j_my"))}"><button class="btn" onclick="rmJoinGo(-1)">${esc(t("rm_j_go"))}</button>`)}
async function rmJoinGo(j){const {o,meta,mem,uid,root}=window.__jn;let nm,ix;if(j>=0){nm=meta.pp[j];ix=j}else{nm=(($("rmjn")||{}).value||"").trim().slice(0,24);if(!nm)return;const dj=(meta.pp||[]).findIndex(p=>nz(p)===nz(nm));if(dj>=0){ix=dj;nm=meta.pp[dj]}else ix=null}
 if(ix!=null&&Object.keys(mem).some(u=>u!==uid&&mem[u].ix===ix)){toast(t("rm_taken"));return}
 const q={nm,ix,ts:Date.now()};try{if(meta.open)await fetch(root+"/mem/"+uid+".json",{method:"PUT",body:J(q)});else await fetch(root+"/req/"+uid+".json",{method:"PUT",body:J(q)})}catch(e){toast(t("sy_denied"));return}
 const st=meta.open?"member":"pending",rm=rooms();rm[meta.id]={u:o.u,c:o.c,st};setRooms(rm);LS.set("rj:"+meta.id,{nm:meta.nm});closeSheet();window.__jn=null;await start(meta.id);toast(t(st==="member"?"rm_j_in":"rm_j_wait",{n:meta.nm}));if(typeof render==="function")render()}
const isAdm=R=>R&&R.st==="admin",memOf=(R,ix)=>R?Object.keys(R.mem||{}).find(u=>R.mem[u].ix===ix):null;
function voyHtml(tid){const tr=trOf(tid),R=live[tid],c=rooms()[tid],me=myIdx(tr),adm=!c||isAdm(R),uid=myUid();
 const stt=!c?t("rm_local"):(R&&R.st==="pending")||c.st==="pending"?t("rm_pend"):(R?isAdm(R):c.st==="admin")?t("rm_adm"):t("rm_mem");
 let h=`<div id="voyw" data-tid="${tid}"><h3>👥 ${esc(tr.name)}</h3><p class="note" style="text-align:start">${esc(stt)}</p>`;
 if(!c)h+=`<button class="btn" onclick="rmShare('${tid}')">${esc(t("rm_share"))}</button>`;else if(c.st!=="pending")h+=`<button class="btn alt" onclick="rmInvite('${tid}')">${esc(t("rm_inv"))}</button>`;
 if(R&&isAdm(R)){const rq=Object.keys(R.req||{}).filter(u=>!(R.mem||{})[u]);if(rq.length)h+=`<label class="lbl">${esc(t("rm_reqs"))}</label>`+rq.map(u=>`<div class="card"><b>${esc(t("rm_want",{n:R.req[u].nm}))}</b><div style="display:flex;gap:8px;margin-top:8px"><button class="btn" style="margin:0;flex:1" onclick="rmApprove('${tid}','${u}')">${esc(t("rm_ok"))}</button><button class="btn alt" style="margin:0;flex:1" onclick="rmRefuse('${tid}','${u}')">${esc(t("rm_no"))}</button></div></div>`).join("")}
 h+=`<label class="lbl">${esc(t("rm_ppl"))}</label>`+tr.people.map((p,j)=>{const g=tr.gone&&tr.gone[j],u=memOf(R,j),b=[j===me?t("rm_you"):"",R&&R.meta&&u&&R.meta.adm===u?t("rm_admin"):"",g?t("rm_gone"):""].filter(Boolean).join(" · ");return`<div class="mrow" style="${g?"opacity:.55":""}" onclick="rmPerson('${tid}',${j})"><span class="tx"><b>${esc(p)}</b>${b?`<small>${esc(b)}</small>`:""}</span><span class="ch">›</span></div>`}).join("");
 if(adm)h+=`<label class="lbl">${esc(t("rm_add"))}</label><input class="in" id="rmadd" maxlength="24" placeholder="${esc(t("rm_ph"))}"><button class="btn alt" onclick="rmAdd('${tid}')">${esc(t("rm_addb"))}</button>`;else h+=`<p class="note">${esc(t("rm_only_adm"))}</p>`;
 if(R&&isAdm(R)&&R.meta)h+=`<label class="swr" style="margin:10px 16px"><span class="tx"><b>${esc(t("rm_val"))}</b><small>${esc(t("rm_val_n"))}</small></span><input type="checkbox" ${R.meta.open?"":"checked"} onchange="rmVal('${tid}',this.checked)"></label>`;
 if(c)h+=`<button class="btn dng" onclick="rmLeave('${tid}')">${esc(t("rm_leave"))}</button>`;
 return h+`<button class="btn alt" onclick="closeSheet()">${esc(t("pp_done"))}</button></div>`}
function voyOpen(tid,soft){if(!trOf(tid))return;const keep=soft&&$("sheet")?$("sheet").firstElementChild&&$("sheet").firstElementChild.scrollTop:0;sheet(voyHtml(tid));if(keep){const d=$("sheet").firstElementChild;if(d)d.scrollTop=keep}}
function rmPerson(tid,j){const tr=trOf(tid),R=live[tid],c=rooms()[tid],adm=!c||isAdm(R),me=myIdx(tr),u=memOf(R,j),g=tr.gone&&tr.gone[j];
 let h=`<h3>${esc(tr.people[j])}</h3>`;
 if(adm||j===me)h+=`<button class="btn alt" onclick="rmRename('${tid}',${j})">${esc(t("rm_rename"))}</button>`;
 if(adm&&c&&u&&u!==myUid())h+=`<button class="btn alt" onclick="rmMkAdm('${tid}','${u}',${j})">${esc(t("rm_mkadm"))}</button>`;
 if(j===me&&c)h+=`<button class="btn dng" onclick="rmLeave('${tid}')">${esc(t("rm_leave"))}</button>`;
 else if(adm&&g)h+=`<button class="btn alt" onclick="rmReact('${tid}',${j})">${esc(t("rm_react"))}</button>`;
 else if(adm&&j!==me)h+=`<button class="btn dng" onclick="rmRemove('${tid}',${j})">${esc(t("rm_remove"))}</button>`;
 sheet(h+`<button class="btn alt" onclick="voyOpen('${tid}')">${esc(t("pp_done"))}</button>`)}
function rmRename(tid,j){const tr=trOf(tid),v=prompt(t("rm_rename"),tr.people[j]);if(v===null)return;const n=v.trim().slice(0,24);if(!n||tr.people.some((p,k)=>k!==j&&nz(p)===nz(n)))return;tr.people[j]=n;save();voyOpen(tid)}
function rmAdd(tid){const tr=trOf(tid),v=(($("rmadd")||{}).value||"").trim().slice(0,24);if(!v)return;if(tr.people.length>=8){toast(t("pp_max"));return}if(tr.people.some(p=>nz(p)===nz(v))){$("rmadd").value="";return}tr.people.push(v);save();voyOpen(tid)}
function rmRemove(tid,j){const tr=trOf(tid),R=live[tid];if(!confirm(t("rm_rm_q",{n:tr.people[j]})))return;tr.gone=tr.gone||{};tr.gone[j]=1;const u=memOf(R,j);if(R&&u)del(R,"/mem/"+u).catch(()=>{});save();voyOpen(tid)}
function rmReact(tid,j){const tr=trOf(tid);if(tr.gone){delete tr.gone[j];if(!Object.keys(tr.gone).length)delete tr.gone}save();voyOpen(tid)}
async function rmMkAdm(tid,u,j){const tr=trOf(tid),R=live[tid];if(!R||!confirm(t("rm_adm_q",{n:tr.people[j]})))return;try{await put(R,"/meta/adm",u);R.meta.adm=u;setSt(R,"member")}catch(e){}voyOpen(tid)}
async function rmApprove(tid,u){const R=live[tid],tr=trOf(tid);if(!R||!tr)return;const q=(R.req||{})[u];if(!q)return;let ix=q.ix;
 if(ix==null){ix=tr.people.findIndex(p=>nz(p)===nz(q.nm));if(ix<0){if(tr.people.length>=8){toast(t("pp_max"));return}tr.people.push(q.nm);ix=tr.people.length-1;save()}}
 if(Object.keys(R.mem||{}).some(x=>x!==u&&R.mem[x].ix===ix)){toast(t("rm_taken"));return}
 try{await put(R,"/mem/"+u,{nm:q.nm,ix,ts:Date.now()});await del(R,"/req/"+u);R.mem[u]={nm:q.nm,ix};delete R.req[u]}catch(e){}voyOpen(tid)}
async function rmRefuse(tid,u){const R=live[tid];if(!R)return;try{await del(R,"/req/"+u);delete R.req[u]}catch(e){}voyOpen(tid)}
async function rmVal(tid,on){const R=live[tid];if(!R||!R.meta)return;R.meta.open=on?0:1;try{await put(R,"/meta/open",R.meta.open)}catch(e){}}
async function rmLeave(tid){const tr=trOf(tid),R=live[tid],c=rooms()[tid];if(!tr)return;
 if(c&&R&&isAdm(R)&&Object.keys(R.mem||{}).some(u=>u!==myUid())){toast(t("rm_leave_adm"));return}
 if(!confirm(t("rm_leave_q",{n:tr.name})))return;
 if(R){const uid=myUid();try{await del(R,"/mem/"+uid);await del(R,"/req/"+uid)}catch(e){}}
 stop(tid);const rm=rooms();delete rm[tid];setRooms(rm);ST.trips=ST.trips.filter(x=>x.id!==tid);if(!ST.dead.includes(tid))ST.dead.push(tid);save();closeSheet();if(V.tid===tid){V.scr="home";V.tid=null}render()}
const _pf=window.pplForm;window.pplForm=function(){const tr=TR();if(tr)voyOpen(tr.id);else if(_pf)_pf()};
MENU.splice(MENU.length-1,0,["voy","👥"]);
PG.voy=()=>{const rm=rooms();let h=ST.trips.length?ST.trips.map(tr=>{const c=rm[tr.id],s=!c?t("rm_local"):c.st==="admin"?t("rm_adm"):c.st==="pending"?t("rm_pend"):t("rm_mem");return`<div class="mrow" onclick="voyOpen('${tr.id}')"><span class="ic">${flagOf(tr.cc)}</span><span class="tx"><b>${esc(tr.name)}</b><small>${esc(s)}</small></span><span class="ch">›</span></div>`}).join(""):`<p class="note">${esc(t("st_trip_none"))}</p>`;
 Object.keys(rm).filter(id=>!trOf(id)&&rm[id].st==="pending").forEach(id=>{h+=`<p class="note">${esc(t("rm_wait_l",{n:(LS.get("rj:"+id,{})||{}).nm||""}))}</p>`});
 return h+`<label class="lbl">${esc(t("rm_join"))}</label><input class="in" id="rmjl" placeholder="${esc(t("rm_join_ph"))}"><button class="btn" onclick="rmJoinPaste()">${esc(t("rm_join_b"))}</button>`};
async function rmJoinPaste(){const v=(($("rmjl")||{}).value||"").trim(),m=v.match(/#j=([^\s]+)/),tok=m?m[1]:v;if(!tok||!await roomJoinTok(tok))toast(t("sy_bad"))}
const _rd=render;render=function(){const x=_rd.apply(this,arguments);try{if(V.scr==="trip"&&V.tid){const R=live[V.tid];if(R&&isAdm(R)){const n=Object.keys(R.req||{}).filter(u=>!(R.mem||{})[u]).length,m=$("main"),hero=m&&m.querySelector(".hero");if(n&&hero&&!$("rmban"))hero.insertAdjacentHTML("afterend",`<div class="card tap" id="rmban" onclick="voyOpen('${V.tid}')"><b>${esc(t("rm_banner",{n}))}</b></div>`)}}}catch(e){}return x};
const _whoAsk=whoAsk;whoAsk=function(tr){let h=_whoAsk(tr);if(tr.gone)h=h.replace(/<button class="btn alt" onclick="setMe\('[^']+',(\d+)\)">[^]*?<\/button>/g,(m,j)=>tr.gone[+j]?"":m);return h};
const _sh=sheet;sheet=function(h){_sh(h);try{const tr=TR();if(tr&&tr.gone){document.querySelectorAll("#sheet .eepr,#sheet .esp,#sheet .sfw").forEach(i=>{if(tr.gone[+i.value]&&!i.checked){const l=i.closest("label");if(l)l.style.display="none"}});document.querySelectorAll("#sheet #ee6 option").forEach(o=>{if(tr.gone[+o.value]&&!o.selected)o.remove()})}}catch(e){}};
window.__rm={is:tid=>!!rooms()[tid],other:(tid,j)=>{const R=live[tid],u=myUid();return !!R&&Object.keys(R.mem||{}).some(x=>x!==u&&R.mem[x].ix===j)},setIx:(tid,j)=>{const R=live[tid],u=myUid();if(R&&u&&R.st!=="pending")put(R,"/mem/"+u+"/ix",j).catch(()=>{})}};
HK.boot.push(()=>{const m=location.hash.match(/^#j=(.+)$/);Object.keys(rooms()).forEach(id=>{if(trOf(id)||rooms()[id].st==="pending")start(id)});if(m){history.replaceState(null,"",location.pathname+location.search);roomJoinTok(m[1])}});
Object.assign(window,{voyOpen,rmShare:roomShare,rmInvite:invite,rmJoinGo,rmPerson,rmRename,rmAdd,rmRemove,rmReact,rmMkAdm,rmApprove,rmRefuse,rmVal,rmLeave,rmJoinPaste,rmRoomJoin:roomJoinTok,rmLive:live})})();
