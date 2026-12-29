/* 0.9.45 - Voyage à l'ouverture : le dernier voyage ouvert n'est plus écrasé par le voyage choisi automatiquement au démarrage ; tant que vous ne touchez pas l'écran, l'appli garde le voyage choisi dans Réglages. 0.9.36 - L'appli rouvre le dernier voyage consulté (ou, au choix, le voyage en cours), au lieu du premier de la liste. La page de démarrage choisie s'applique à ce voyage. */
addStrings({fr:{op_t:"Voyage à l'ouverture",op_last:"Dernier voyage ouvert",op_auto:"Voyage en cours aujourd'hui, sinon dernier ouvert",op_n:"Au démarrage, l'appli ouvre ce voyage. La page de démarrage choisie plus haut s'applique ensuite à ce voyage."},en:{op_t:"Trip on opening",op_last:"Last trip opened",op_auto:"Trip in progress today, otherwise last opened",op_n:"On launch the app opens this trip. The start page chosen above then applies to that trip."}});
(function(){
let READY=0,TOUCH=0;
const lastTrip=()=>{const id=LS.get("lasttrip",null);return ST.trips.find(x=>x.id===id)||null};
function pick(){if((ST.set.open||"last")==="auto"){const nw=ST.trips.filter(x=>status(x).k==="").sort((a,b)=>b.start.localeCompare(a.start))[0];if(nw)return nw}return lastTrip()}
function apply(){if(V.scr!=="trip"||!V.tid)return;const p=pick();if(p&&p.id!==V.tid){V.tid=p.id;render()}}
function rec(){if(V.scr==="trip"&&V.tid&&LS.get("lasttrip",null)!==V.tid&&ST.trips.some(x=>x.id===V.tid))LS.set("lasttrip",V.tid)}
const _r=render;render=function(){if(READY&&!TOUCH)try{if(V.scr==="trip"&&V.tid){const p=pick();if(p&&p.id!==V.tid)V.tid=p.id}}catch(e){}const x=_r.apply(this,arguments);if(READY&&TOUCH)try{rec()}catch(e){}return x};
HK.boot.push(()=>{try{apply()}catch(e){}READY=1;setTimeout(()=>{if(!TOUCH)try{apply()}catch(e){}},700)});
["pointerdown","keydown","touchstart"].forEach(ev=>document.addEventListener(ev,()=>{TOUCH=1},{capture:true,passive:true}));
function setOpen(v){ST.set.open=v==="auto"?"auto":"last";save();render()}
function card(){const m=ST.set.open==="auto"?"auto":"last";return`<label class="lbl">${esc(t("op_t"))}</label><select class="in" onchange="setOpenMode(this.value)"><option value="last" ${m==="last"?"selected":""}>${esc(t("op_last"))}</option><option value="auto" ${m==="auto"?"selected":""}>${esc(t("op_auto"))}</option></select><p class="note">${esc(t("op_n"))}</p>`}
if(typeof PG!=="undefined"&&PG&&PG.trips){const _p=PG.trips;PG.trips=function(){return _p.apply(this,arguments)+card()}}
Object.assign(window,{setOpenMode:setOpen})})();
