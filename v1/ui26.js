/* 0.9.42 - Un prénom = un téléphone : un prénom déjà pris par un autre téléphone est signalé, avec reprise possible en cas de changement de téléphone. */
addStrings({fr:{cl_t:"Prénom déjà pris",cl_taken:"« {n} » est déjà utilisé sur un autre téléphone.",cl_hint:"Un prénom correspond à un seul téléphone, pour éviter la même personne sur deux téléphones.",cl_other:"Choisir un autre prénom",cl_mine:"C'est mon nouveau téléphone",cl_warn:"Si vous n'êtes pas « cette personne », choisissez un autre prénom. L'autre téléphone devra de nouveau choisir qui il est.",cl_lost:"Le prénom « {n} » est maintenant utilisé sur un autre téléphone. Choisissez de nouveau qui vous êtes."},en:{cl_t:"Name already taken",cl_taken:"“{n}” is already used on another phone.",cl_hint:"One name matches one phone, so the same person is not on two phones.",cl_other:"Choose another name",cl_mine:"This is my new phone",cl_warn:"If you are not this person, choose another name. The other phone will have to choose who it is again.",cl_lost:"The name “{n}” is now used on another phone. Please choose who you are again."}});
(function(){
const dev=()=>{let d=LS.get("dev",null);if(!d){d=Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);LS.set("dev",d)}return d};
const mine=tr=>Object.keys(tr.cl||{}).filter(k=>tr.cl[k]===dev());
function claim(tr,j){tr.cl=tr.cl||{};mine(tr).forEach(k=>{if(+k!==j)delete tr.cl[k]});tr.cl[j]=dev()}
function release(tr){mine(tr).forEach(k=>delete tr.cl[k]);if(tr.cl&&!Object.keys(tr.cl).length)delete tr.cl}
const _sm=setMe;
function clAsk(tr,j){sheet(`<h3>${esc(t("cl_t"))}</h3><p class="note" style="text-align:start">${esc(t("cl_taken",{n:tr.people[j]}))}</p><p class="note" style="text-align:start">${esc(t("cl_hint"))}</p><button class="btn" onclick="closeSheet()">${esc(t("cl_other"))}</button><button class="btn alt" onclick="clTake('${tr.id}',${j})">${esc(t("cl_mine"))}</button><p class="note" style="text-align:start">${esc(t("cl_warn"))}</p>`)}
setMe=function(id,j){const tr=ST.trips.find(x=>x.id===id);if(!tr||tr.people.length<2)return _sm(id,j);
 if(j==null){release(tr);return _sm(id,j)}
 const c=(tr.cl||{})[j];if(c&&c!==dev()){clAsk(tr,j);return false}
 claim(tr,j);return _sm(id,j)};
function clTake(id,j){const tr=ST.trips.find(x=>x.id===id);if(!tr)return;claim(tr,j);closeSheet();_sm(id,j)}
function chk(){let ch=0;ST.trips.forEach(tr=>{if(tr.people.length<2)return;const m=myIdx(tr);if(m==null)return;const c=(tr.cl||{})[m];
 if(c&&c!==dev()){ST.set.me[tr.id]=null;ch=1;toast(t("cl_lost",{n:tr.people[m]}))}else if(!c){claim(tr,m);ch=1}});if(ch)save()}
const _r=render;render=function(){try{chk()}catch(e){}return _r.apply(this,arguments)};
Object.assign(window,{clTake,clDev:dev})})();
