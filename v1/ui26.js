/* 0.9.68 - un seul « Qui êtes-vous ? » par téléphone, dans Réglages (tout en bas), appliqué à tous les voyages où le prénom existe ; plus de choix par voyage. 0.9.67 - « Qui êtes-vous ? » quitte l'écran du voyage : il se règle dans Réglages › Mes voyages (tout en bas), un voyage par ligne. 0.9.66 - ligne en bas de l'écran du voyage (retirée en 0.9.67). 0.9.62 - « Qui êtes-vous ? » simplifié : le choix reste uniquement sur ce téléphone, plus de prénom « réservé » ni de blocage entre téléphones ; ligne « Vous êtes … » toujours visible en haut du voyage. (Remplace les versions 0.9.42 à 0.9.44, qui bloquaient un prénom par téléphone.) */
addStrings({fr:{m_who:"Qui êtes-vous ?",m_who_d:"Votre prénom sur ce téléphone",wh_none:"Aucun voyage à plusieurs voyageurs pour l'instant.",wh_cur:"Actuellement : {n}",wh_you:"Vous êtes {n}",wh_pick:"Qui êtes-vous ?",wh_chg:"changer",wh_t:"Qui êtes-vous ?",wh_n:"Ce choix reste sur ce téléphone et sert à préremplir « Payé par ». Rien n'est bloqué : deux téléphones peuvent avoir la même personne.",wh_new:"Mon prénom n'est pas dans la liste",wh_add:"Ajouter et choisir",wh_max:"8 personnes au maximum."},en:{m_who:"Who are you?",m_who_d:"Your name on this phone",wh_none:"No trip with several travelers yet.",wh_cur:"Currently: {n}",wh_you:"You are {n}",wh_pick:"Who are you?",wh_chg:"change",wh_t:"Who are you?",wh_n:"This choice stays on this phone and pre-fills “Paid by”. Nothing is blocked: two phones can be the same person.",wh_new:"My name is not in the list",wh_add:"Add and choose",wh_max:"8 people at most."}});
(function(){
const rd=v=>v==null?null:(typeof v==="object"?v:{i:v,n:""});
const MR=()=>LS.get("me2",{});
function mset(id,j,n){const m=MR();if(j==null)delete m[id];else m[id]={i:j,n:n||""};LS.set("me2",m)}
const GN=()=>LS.get("meName","");
const multi=()=>ST.trips.filter(tr=>tr.people&&tr.people.length>1);
function apply(g){let ch=0;multi().forEach(tr=>{ST.set.me=ST.set.me||{};const j=g?tr.people.findIndex(x=>nz(x)===nz(g)):-1,m=myIdx(tr);
 if(j>=0&&m!==j){ST.set.me[tr.id]=j;mset(tr.id,j,tr.people[j]);ch=1}
 else if(j<0&&m!=null){ST.set.me[tr.id]=null;mset(tr.id,null);ch=1}});return ch}
const _sm=setMe;
setMe=function(id,j){const tr=ST.trips.find(x=>x.id===id);if(j==null)mset(id,null);else if(tr&&tr.people[j]){mset(id,j,tr.people[j]);LS.set("meName",tr.people[j]);apply(tr.people[j])}return _sm(id,j)};
function chk(){let ch=0,g=GN();
 if(!g){const tr=multi().find(x=>{const m=myIdx(x);return m!=null&&x.people[m]});if(tr){g=tr.people[myIdx(tr)];LS.set("meName",g)}}
 if(g)ch=apply(g);if(ch)save()}
const nm=()=>{const s=[],ph=t("people_ph");multi().forEach(tr=>tr.people.forEach(n=>{if(n&&n!==ph&&!s.some(x=>nz(x)===nz(n)))s.push(n)}));return s};
let WN=[];
{const s=document.createElement("style");s.textContent=".whok{margin:6px 16px}";document.head.appendChild(s)}
const _r=render;render=function(){try{chk()}catch(e){}return _r.apply(this,arguments)};
function setG(n){LS.set("meName",n);apply(n);save();render()}
function whoG(i){if(WN[i])setG(WN[i])}
function whoGNew(){const v=((($("whn")||{}).value)||"").trim();if(v)setG(v)}
if(typeof PG!=="undefined"&&PG&&typeof MENU!=="undefined"){MENU.push(["who","👤"]);
 PG.who=()=>{const g=GN();WN=nm();return`<p class="note" style="text-align:start">${esc(t("wh_n"))}</p>`+(g?`<p class="note" style="text-align:start"><b>${esc(t("wh_cur",{n:g}))}</b></p>`:"")+(WN.length?"":`<p class="note" style="text-align:start">${esc(t("wh_none"))}</p>`)+WN.map((n,i)=>`<button class="btn ${nz(n)===nz(g)?"":"alt"} whok" onclick="whoG(${i})">${nz(n)===nz(g)?"✓ ":""}${esc(n)}</button>`).join("")+`<div class="lbl">${esc(t("wh_new"))}</div><input class="in" id="whn" placeholder="${esc(t("pp_ph"))}"><button class="btn alt whok" onclick="whoGNew()">${esc(t("wh_add"))}</button>`}}
Object.assign(window,{whoG,whoGNew})})();
