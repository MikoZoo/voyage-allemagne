/* 0.9.50 - Choix « Qui êtes-vous ? » repris proprement : textes à noms uniques (le titre « Prénom déjà pris » écrasait un autre texte de l'appli), prénom « Moi » remplacé par votre vrai prénom, réservations qui expirent (21 jours) au lieu de bloquer pour toujours, plus de diagnostic dans l'écran. 0.9.42-0.9.44 - réservation du prénom par téléphone. */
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
