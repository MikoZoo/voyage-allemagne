/* 0.9.51 - + identité anonyme Firebase (voir bas du fichier). 0.9.50 - Choix « Qui êtes-vous ? » repris proprement : textes à noms uniques (le titre « Prénom déjà pris » écrasait un autre texte de l'appli), prénom « Moi » remplacé par votre vrai prénom, réservations qui expirent (21 jours) au lieu de bloquer pour toujours, plus de diagnostic dans l'écran. 0.9.42-0.9.44 - réservation du prénom par téléphone. */
addStrings({fr:{idn_t:"Prénom déjà utilisé",idn_taken:"« {n} » est déjà utilisé sur un autre téléphone.",idn_hint:"Un prénom correspond à un seul téléphone, pour éviter la même personne sur deux téléphones.",idn_other:"Choisir un autre prénom",idn_mine:"C'est bien moi (nouveau téléphone)",idn_warn:"L'autre téléphone devra de nouveau choisir qui il est.",idn_lost:"Le prénom « {n} » est maintenant utilisé sur un autre téléphone. Choisissez de nouveau qui vous êtes.",idn_chg:"Changer de personne sur ce téléphone ? Votre choix actuel sera libéré.",idn_q:"Qui êtes-vous ?",idn_n:"Touchez votre prénom. Le choix reste mémorisé sur ce téléphone.",idn_me_hint:"saisir mon prénom",idn_nm_t:"Quel est votre prénom ?",idn_nm_p:"« Moi » est remplacé par votre prénom, pour tout le groupe.",idn_nm_ph:"Votre prénom",idn_nm_ok:"Valider",idn_nm_keep:"Garder « Moi »",idn_nm_err:"Prénom vide ou déjà utilisé dans ce voyage."},en:{idn_t:"Name already in use",idn_taken:"“{n}” is already used on another phone.",idn_hint:"One name matches one phone, so the same person is not on two phones.",idn_other:"Choose another name",idn_mine:"This is me (new phone)",idn_warn:"The other phone will have to choose who it is again.",idn_lost:"The name “{n}” is now used on another phone. Please choose who you are again.",idn_chg:"Change who you are on this phone? Your current choice will be released.",idn_q:"Who are you?",idn_n:"Tap your first name. The choice stays saved on this phone.",idn_me_hint:"enter my name",idn_nm_t:"What is your first name?",idn_nm_p:"“Me” is replaced by your first name, for the whole group.",idn_nm_ph:"Your first name",idn_nm_ok:"Confirm",idn_nm_keep:"Keep “Me”",idn_nm_err:"Empty name, or already used in this trip."}});
(function(){
const STALE=21*864e5;
const dev=()=>{let d=LS.get("dev",null);if(!d){d=Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);LS.set("dev",d)}return d};
const isMine=c=>c===dev()||c===dev()+"?",weak=c=>typeof c==="string"&&c.slice(-1)==="?";
const mine=tr=>Object.keys(tr.cl||{}).filter(k=>isMine(tr.cl[k]));
const fresh=(tr,j)=>{const x=(tr.clt||{})[j];return x==null||Date.now()-x<STALE};
const other=(tr,j)=>{const c=(tr.cl||{})[j];return !!c&&!isMine(c)&&!weak(c)&&fresh(tr,j)};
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
 claim(tr,j);mset(id,j);return _sm(id,j)};
function clTake(id,j){const tr=trOf(id);if(!tr)return;claim(tr,j);mset(id,j);closeSheet();_sm(id,j)}
function chk(){let ch=0;ST.trips.forEach(tr=>{if(tr.people.length<2)return;let m=myIdx(tr);
 if(m==null){const r=MR()[tr.id];if(r!=null&&r<tr.people.length&&!other(tr,r)){ST.set.me=ST.set.me||{};ST.set.me[tr.id]=r;m=r;ch=1}}
 if(m==null)return;
 if(other(tr,m)){ST.set.me[tr.id]=null;mset(tr.id,null);ch=1;toast(t("idn_lost",{n:tr.people[m]}));return}
 const c=(tr.cl||{})[m];
 if(!c||!isMine(c)){claim(tr,m);ch=1}
 else if(!tr.clt||tr.clt[m]==null||Date.now()-tr.clt[m]>432e5){tr.clt=tr.clt||{};tr.clt[m]=Date.now();ch=1}
 if(MR()[tr.id]!==m)mset(tr.id,m)});if(ch)save()}
function mig(){let ch=0;ST.trips.forEach(tr=>{Object.keys(tr.cl||{}).forEach(k=>{if(!isMine(tr.cl[k])&&(!tr.clt||tr.clt[k]==null)){tr.clt=tr.clt||{};tr.clt[k]=0;ch=1}})});if(ch)save()}
HK.boot.push(()=>{try{mig()}catch(e){}});
const _r=render;render=function(){try{chk()}catch(e){}return _r.apply(this,arguments)};
whoAsk=function(tr){const ph=t("people_ph");return`<div class="card"><b>${esc(t("idn_q"))}</b><p class="note" style="text-align:start">${esc(t("idn_n"))}</p>${tr.people.map((n,j)=>n===ph?"":`<button class="btn alt" onclick="setMe('${tr.id}',${j})">${esc(n)}${PH(n)?" · "+esc(t("idn_me_hint")):""}</button>`).join("")}</div>`};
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
window.fetch=function(u,o){try{const s=typeof u==="string"?u:(u&&u.url)||"";if(TOK&&Date.now()<EXP&&typeof SY!=="undefined"&&SY.url&&s.indexOf(SY.url)===0&&s.indexOf("auth=")<0)u=s+(s.indexOf("?")<0?"?":"&")+"auth="+TOK}catch(e){}return _f(u,o)};
const _E=window.EventSource;if(_E){window.EventSource=function(u,o){try{const s=String(u);if(TOK&&Date.now()<EXP&&typeof SY!=="undefined"&&SY.url&&s.indexOf(SY.url)===0&&s.indexOf("auth=")<0)u=s+(s.indexOf("?")<0?"?":"&")+"auth="+TOK}catch(e){}return new _E(u,o)};window.EventSource.prototype=_E.prototype}
const short=u=>String(u||"").slice(0,6);
function stTxt(){const r=rec();return r&&r.uid?t("fba_ok2",{u:short(r.uid)}):t("fba_none")}
HK.set.push(()=>`<label class="lbl">${esc(t("fba_t"))}</label><p class="note">${esc(t("fba_n"))}</p><input class="in" id="fbk" placeholder="${esc(t("fba_k"))}" value="${esc(key())}" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="btn alt" onclick="fbTest()">${esc(t("fba_save"))}</button><p class="note" id="fbs">${esc(stTxt())}</p>`);
async function fbTest(){const el=$("fbs"),v=(($("fbk")||{}).value||"").trim();if(v)LS.set("fb-key",v);if(el)el.textContent=t("fba_wait");
 try{const uid=await ensure();let ok=false;try{const c=LS.get("sy-cfg",null);if(c&&c.u){const r=await fetch(c.u.replace(/\/+$/,"")+"/r/_auth_check.json");ok=r.ok}}catch(e){}if(el)el.textContent=t(ok?"fba_ok":"fba_ok2",{u:short(uid)})}
 catch(e){if(el)el.textContent=t("fba_ko",{e:String(e.message||e)})}}
HK.boot.push(()=>{if(key())ensure().catch(()=>{})});
window.fbTest=fbTest;window.fbEnsure=ensure;window.fbUid=()=>(rec()||{}).uid||null})();
