/* 0.9.44 - Diagnostic discret sous « Qui êtes-vous ? » (version, journal du choix, vérification de l'enregistrement). 0.9.43 - Le choix « C'est moi » reste mémorisé (copie de sécurité, plus de réinitialisation automatique sauf reprise explicite, confirmation avant de changer). 0.9.42 - Un prénom = un téléphone : un prénom déjà pris par un autre téléphone est signalé, avec reprise possible en cas de changement de téléphone. */
addStrings({fr:{cl_t:"Prénom déjà pris",cl_taken:"« {n} » est déjà utilisé sur un autre téléphone.",cl_hint:"Un prénom correspond à un seul téléphone, pour éviter la même personne sur deux téléphones.",cl_other:"Choisir un autre prénom",cl_mine:"C'est mon nouveau téléphone",cl_warn:"Si vous n'êtes pas « cette personne », choisissez un autre prénom. L'autre téléphone devra de nouveau choisir qui il est.",cl_lost:"Le prénom « {n} » est maintenant utilisé sur un autre téléphone. Choisissez de nouveau qui vous êtes.",cl_chg:"Changer de personne sur ce téléphone ? Votre choix actuel sera libéré."},en:{cl_t:"Name already taken",cl_taken:"“{n}” is already used on another phone.",cl_hint:"One name matches one phone, so the same person is not on two phones.",cl_other:"Choose another name",cl_mine:"This is my new phone",cl_warn:"If you are not this person, choose another name. The other phone will have to choose who it is again.",cl_lost:"The name “{n}” is now used on another phone. Please choose who you are again.",cl_chg:"Change who you are on this phone? Your current choice will be released."}});
(function(){
function lg(ev){try{const l=LS.get("mlog",[]);l.push(new Date().toTimeString().slice(0,5)+" "+ev);LS.set("mlog",l.slice(-8))}catch(e){}}
const dev=()=>{let d=LS.get("dev",null);if(!d){d=Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);LS.set("dev",d);lg("nouvel id")}return d};
let SESS=0;
const isMine=c=>c===dev()||c===dev()+"?",weak=c=>typeof c==="string"&&c.slice(-1)==="?";
const mine=tr=>Object.keys(tr.cl||{}).filter(k=>isMine(tr.cl[k]));
function claim(tr,j,w){tr.cl=tr.cl||{};mine(tr).forEach(k=>{if(+k!==j)delete tr.cl[k]});tr.cl[j]=dev()+(w?"?":"")}
function release(tr){mine(tr).forEach(k=>delete tr.cl[k]);if(tr.cl&&!Object.keys(tr.cl).length)delete tr.cl}
const MR=()=>LS.get("me2",{});
function mset(id,j){const m=MR();if(j==null)delete m[id];else m[id]=j;LS.set("me2",m)}
const _sm=setMe;
function clAsk(tr,j){sheet(`<h3>${esc(t("cl_t"))}</h3><p class="note" style="text-align:start">${esc(t("cl_taken",{n:tr.people[j]}))}</p><p class="note" style="text-align:start">${esc(t("cl_hint"))}</p><button class="btn" onclick="closeSheet()">${esc(t("cl_other"))}</button><button class="btn alt" onclick="clTake('${tr.id}',${j})">${esc(t("cl_mine"))}</button><p class="note" style="text-align:start">${esc(t("cl_warn"))}</p>`)}
setMe=function(id,j){const tr=ST.trips.find(x=>x.id===id);if(!tr||tr.people.length<2)return _sm(id,j);
 if(j==null){if(myIdx(tr)!=null&&!confirm(t("cl_chg")))return false;release(tr);mset(id,null);lg("libéré");return _sm(id,j)}
 const c=(tr.cl||{})[j];if(c&&!isMine(c)){clAsk(tr,j);return false}
 claim(tr,j);mset(id,j);lg("choix "+j);const r=_sm(id,j);try{const s=JSON.parse(localStorage.getItem("vp1-set"));if(!(s&&s.me&&s.me[id]===j)){lg("stockage KO");toast("⚠️ Ce téléphone n'arrive pas à enregistrer votre choix")}}catch(e){lg("stockage KO")}return r};
function clTake(id,j){const tr=ST.trips.find(x=>x.id===id);if(!tr)return;claim(tr,j);mset(id,j);lg("reprise "+j);closeSheet();_sm(id,j)}
function chk(){let ch=0;ST.trips.forEach(tr=>{if(tr.people.length<2)return;let m=myIdx(tr);if(!SESS){SESS=1;lg("ouv me="+(m==null?"-":m)+" mir="+(MR()[tr.id]==null?"-":MR()[tr.id])+" cl="+JSON.stringify(tr.cl||{}))}
 if(m==null){const r=MR()[tr.id];if(r!=null&&r<tr.people.length){const c=(tr.cl||{})[r];if(!c||isMine(c)||weak(c)){ST.set.me=ST.set.me||{};ST.set.me[tr.id]=r;m=r;ch=1;lg("restauré "+r)}}}
 if(m==null)return;const c=(tr.cl||{})[m];
 if(c&&!isMine(c)&&!weak(c)){ST.set.me[tr.id]=null;mset(tr.id,null);lg("perdu "+m);ch=1;toast(t("cl_lost",{n:tr.people[m]}));return}
 if(!c){claim(tr,m,1);ch=1}
 if(MR()[tr.id]!==m)mset(tr.id,m)});if(ch)save()}
const _r=render;render=function(){try{chk()}catch(e){}return _r.apply(this,arguments)};
const _w=whoAsk;whoAsk=function(tr){const h=_w(tr);let d="";try{d='<small style="display:block;margin-top:10px;color:var(--mut);font-size:11px;word-break:break-word">v'+VER+" · "+dev().slice(0,4)+" · "+LS.get("mlog",[]).slice(-4).join(" | ")+"</small>"}catch(e){}return h.replace(/<\/div>$/,d+"</div>")};
Object.assign(window,{clTake,clDev:dev})})();
