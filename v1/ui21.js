/* 0.9.49 - Voyage à l'ouverture : le dernier voyage réellement consulté est mémorisé à part (clé « lastopen »), lue AVANT le démarrage, donc plus écrasée par l'ouverture automatique du premier voyage ; réglage « Voyage à l'ouverture » dans Mes voyages, avec affichage du voyage mémorisé. */
addStrings({fr:{op_t:"Voyage à l'ouverture",op_last:"Dernier voyage ouvert",op_auto:"Voyage en cours, sinon dernier ouvert",op_n:"Au démarrage, l'appli ouvre ce voyage. La page de démarrage choisie plus haut s'applique ensuite à ce voyage.",op_mem:"Voyage mémorisé comme dernier ouvert : {n}",op_none:"aucun (ouvrez un voyage puis touchez l'écran)"},en:{op_t:"Trip on opening",op_last:"Last trip opened",op_auto:"Trip in progress, otherwise last opened",op_n:"On launch the app opens this trip. The start page chosen above then applies to that trip.",op_mem:"Trip remembered as last opened: {n}",op_none:"none (open a trip, then touch the screen)"}});
(function(){
let READY=0,TOUCH=0,LAST=LS.get("lastopen",null)||LS.get("lasttrip",null);
const byId=id=>ST.trips.find(x=>x.id===id)||null;
const lastTrip=()=>byId(LAST)||byId(LS.get("lasttrip",null));
function pick(){if((ST.set.open||"last")==="auto"){const nw=ST.trips.filter(x=>status(x).k==="").sort((a,b)=>b.start.localeCompare(a.start))[0];if(nw)return nw}return lastTrip()}
function apply(){if(V.scr!=="trip"||!V.tid)return;const p=pick();if(!p||p.id===V.tid)return;const s=ST.set.start||"home";V.tid=p.id;V.pd=null;V.hret=null;if((s==="today"||s==="plan")&&MOD[s]){V.seg=FSEG[s]==null?V.seg:FSEG[s];V.sub=s}else{V.sub=null;V.seg=status(p).k===""?1:0}render()}
function rec(){if(!TOUCH||V.scr!=="trip"||!V.tid||!byId(V.tid)||LS.get("lastopen",null)===V.tid)return;LAST=V.tid;LS.set("lastopen",LAST)}
const _r=render;render=function(){const x=_r.apply(this,arguments);if(READY)try{rec()}catch(e){}return x};
HK.boot.push(()=>{try{apply()}catch(e){}READY=1;setTimeout(()=>{if(!TOUCH)try{apply()}catch(e){}},700)});
["pointerdown","keydown","touchstart"].forEach(ev=>document.addEventListener(ev,()=>{TOUCH=1},{capture:true,passive:true}));
const leave=()=>{try{rec()}catch(e){}};
document.addEventListener("visibilitychange",()=>{if(document.hidden)leave()});window.addEventListener("pagehide",leave);
function setOpen(v){ST.set.open=v==="auto"?"auto":"last";save();render()}
function card(){const m=ST.set.open==="auto"?"auto":"last",l=lastTrip();return`<label class="lbl">${esc(t("op_t"))}</label><select class="in" onchange="setOpenMode(this.value)"><option value="last" ${m==="last"?"selected":""}>${esc(t("op_last"))}</option><option value="auto" ${m==="auto"?"selected":""}>${esc(t("op_auto"))}</option></select><p class="note">${esc(t("op_n"))}</p><p class="note">${esc(t("op_mem",{n:l?l.name:t("op_none")}))} · v${esc(VER)}</p>`}
if(typeof PG!=="undefined"&&PG&&PG.trips){const _p=PG.trips;PG.trips=function(){return _p.apply(this,arguments)+card()}}
Object.assign(window,{setOpenMode:setOpen})})();
