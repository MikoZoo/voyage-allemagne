/* 0.9.66 - la ligne « Vous êtes … » est maintenant tout en bas de l'écran du voyage. 0.9.62 - « Qui êtes-vous ? » simplifié : le choix reste uniquement sur ce téléphone, plus de prénom « réservé » ni de blocage entre téléphones ; ligne « Vous êtes … » toujours visible en haut du voyage. (Remplace les versions 0.9.42 à 0.9.44, qui bloquaient un prénom par téléphone.) */
addStrings({fr:{wh_you:"Vous êtes {n}",wh_pick:"Qui êtes-vous ?",wh_chg:"changer",wh_t:"Qui êtes-vous ?",wh_n:"Ce choix reste sur ce téléphone et sert à préremplir « Payé par ». Rien n'est bloqué : deux téléphones peuvent avoir la même personne.",wh_new:"Mon prénom n'est pas dans la liste",wh_add:"Ajouter et choisir",wh_max:"8 personnes au maximum."},en:{wh_you:"You are {n}",wh_pick:"Who are you?",wh_chg:"change",wh_t:"Who are you?",wh_n:"This choice stays on this phone and pre-fills “Paid by”. Nothing is blocked: two phones can be the same person.",wh_new:"My name is not in the list",wh_add:"Add and choose",wh_max:"8 people at most."}});
(function(){
const rd=v=>v==null?null:(typeof v==="object"?v:{i:v,n:""});
const MR=()=>LS.get("me2",{});
function mset(id,j,n){const m=MR();if(j==null)delete m[id];else m[id]={i:j,n:n||""};LS.set("me2",m)}
const _sm=setMe;
setMe=function(id,j){const tr=ST.trips.find(x=>x.id===id);if(j==null)mset(id,null);else if(tr&&tr.people[j])mset(id,j,tr.people[j]);return _sm(id,j)};
function chk(){let ch=0;ST.trips.forEach(tr=>{if(!tr.people||tr.people.length<2)return;ST.set.me=ST.set.me||{};let m=myIdx(tr);const r=rd(MR()[tr.id]);
 if(m!=null&&(m<0||m>=tr.people.length)){ST.set.me[tr.id]=null;m=null;ch=1}
 if(m==null&&r){let j=r.n?tr.people.findIndex(x=>nz(x)===nz(r.n)):(r.i<tr.people.length?r.i:-1);if(j>=0){ST.set.me[tr.id]=j;m=j;ch=1}}
 if(m!=null&&tr.people[m]&&(!r||r.i!==m||r.n!==tr.people[m]))mset(tr.id,m,tr.people[m])});if(ch)save()}
function chip(){if(V.scr!=="trip"||V.sub)return;const tr=TR(),m=$("main");if(!tr||!m)return;m.querySelectorAll(".whoami").forEach(e=>e.remove());if(!tr.people||tr.people.length<2)return;
 const sg=[...m.children].find(c=>c.classList&&c.classList.contains("seg"));if(!sg)return;const me=myIdx(tr),d=document.createElement("div");d.className="whoami bot";d.setAttribute("onclick","whoOpen()");
 d.innerHTML=me!=null&&tr.people[me]?"👤 "+esc(t("wh_you",{n:tr.people[me]}))+" · <u>"+esc(t("wh_chg"))+"</u>":"👤 <b>"+esc(t("wh_pick"))+"</b>";m.appendChild(d)}
{const s=document.createElement("style");s.textContent=".whoami{margin:8px 16px 0;font-size:13px;color:var(--mut);cursor:pointer}.whoami b{color:var(--g2)}.whoami.bot{margin:20px 16px 12px;text-align:center}";document.head.appendChild(s)}
const _r=render;render=function(){try{chk()}catch(e){}const x=_r.apply(this,arguments);try{chip()}catch(e){}return x};
function whoOpen(){const tr=TR();if(!tr)return;const me=myIdx(tr),ph=t("people_ph"),names=tr.people.map((n,j)=>[n,j]).filter(x=>x[0]!==ph);
 sheet(`<h3>${esc(t("wh_t"))}</h3><p class="note" style="text-align:start">${esc(t("wh_n"))}</p>${names.map(x=>`<button class="btn ${x[1]===me?"":"alt"}" onclick="whoPick(${x[1]})">${x[1]===me?"✓ ":""}${esc(x[0])}</button>`).join("")}<label class="lbl">${esc(t("wh_new"))}</label><input class="in" id="whn" placeholder="${esc(t("pp_ph"))}"><button class="btn alt" onclick="whoNew()">${esc(t("wh_add"))}</button><button class="btn alt" onclick="closeSheet()">${esc(t("cancel"))}</button>`)}
function whoPick(j){const tr=TR();if(!tr)return;closeSheet();setMe(tr.id,j);render()}
function whoNew(){const tr=TR(),v=(($("whn")||{}).value||"").trim();if(!tr||!v)return;let j=tr.people.findIndex(x=>nz(x)===nz(v));
 if(j<0){const k=tr.people.indexOf(t("people_ph"));if(k>=0){tr.people[k]=v;j=k}else if(tr.people.length>=8){toast(t("wh_max"));return}else{tr.people.push(v);j=tr.people.length-1}}
 closeSheet();setMe(tr.id,j);save();render()}
Object.assign(window,{whoOpen,whoPick,whoNew})})();
