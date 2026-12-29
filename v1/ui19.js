/* 0.9.28 - Réglages en feuille : s'ouvre à 90 % par-dessus la page en cours (visible derrière). Toucher la barre du haut l'agrandit en plein écran et replie le menu du bas ; la retoucher ou glisser vers le bas la réduit ; toucher la page derrière, la croix ou Échap ferme. */
addStrings({fr:{sp_full:"Agrandir les réglages",sp_part:"Réduire les réglages",sp_close:"Fermer les réglages"},en:{sp_full:"Expand settings",sp_part:"Collapse settings",sp_close:"Close settings"}});
(function(){
const s=document.createElement("style");s.textContent="#setb{position:absolute;inset:0;background:#0f172a73;z-index:24;opacity:0;transition:opacity .25s}#setb.in{opacity:1}#setw{position:absolute;left:0;right:0;bottom:0;top:10%;z-index:25;background:var(--bg);border-radius:24px 24px 0 0;display:flex;flex-direction:column;overflow:hidden;transform:translateY(100%);transition:transform .28s cubic-bezier(.2,.8,.2,1),top .28s ease,border-radius .28s;box-shadow:0 -8px 30px #0003}#setw.in{transform:none}#setw.full{top:0;border-radius:0}#setw #main.setp{flex:1;min-height:0;overflow:auto;padding-bottom:96px;-webkit-overflow-scrolling:touch}#setw.full #main.setp{padding-bottom:28px}.grab{position:absolute;top:0;left:0;right:0;height:34px;border:0;background:none;z-index:3;touch-action:none;cursor:pointer;padding:0}.grab i{display:block;width:44px;height:5px;border-radius:9px;background:#cbd5e1;box-shadow:0 0 0 1px #0002;margin:9px auto 0}.setx{position:absolute;top:10px;inset-inline-end:12px;width:34px;height:34px;border:0;border-radius:50%;background:#0f172a40;color:#fff;font-size:15px;z-index:3}#nav{transition:transform .25s ease}#app.seton #nav{z-index:26}#app.setfull #nav{transform:translateY(110%)}";document.head.appendChild(s);
let LAST=null,PN=null,BD=null,OLD=null,FULL=false,Y0=0;
function setFull(v){FULL=!!v;if(!PN)return;PN.classList.toggle("full",FULL);$("app").classList.toggle("setfull",FULL);const g=PN.querySelector(".grab");g.setAttribute("aria-label",t(FULL?"sp_part":"sp_full"));g.setAttribute("aria-expanded",FULL?"true":"false")}
function openPanel(){const app=$("app");OLD=$("main");OLD.id="main0";BD=document.createElement("div");BD.id="setb";BD.onclick=()=>setClose();
 PN=document.createElement("div");PN.id="setw";PN.innerHTML='<button class="grab" type="button"><i></i></button><button class="setx" type="button" aria-label="'+esc(t("sp_close"))+'">✕</button><div id="main" class="setp"></div>';
 app.appendChild(BD);app.appendChild(PN);app.classList.add("seton");
 const g=PN.querySelector(".grab");g.onpointerdown=e=>{Y0=e.clientY;try{g.setPointerCapture(e.pointerId)}catch(x){}};g.onpointerup=e=>{const d=e.clientY-Y0;if(Math.abs(d)<8)setFull(!FULL);else if(d<0)setFull(true);else if(FULL)setFull(false);else setClose()};
 PN.querySelector(".setx").onclick=()=>setClose();
 setFull(false);const p=PN,b=BD;requestAnimationFrame(()=>requestAnimationFrame(()=>{p.classList.add("in");b.classList.add("in")}))}
function closePanel(){if(!PN)return;const p=PN,b=BD,m=p.querySelector(".setp");m.id="setmain";if(OLD){OLD.id="main";OLD=null}$("app").classList.remove("seton","setfull");p.classList.remove("in");b.classList.remove("in");PN=null;BD=null;FULL=false;setTimeout(()=>{p.remove();b.remove()},300)}
function setClose(){if(!PN)return;if(LAST)Object.assign(V,{scr:LAST.scr,tid:LAST.tid,seg:LAST.seg,sub:LAST.sub,pd:LAST.pd});else V.scr="home";render()}
const _r=render;render=function(){
 if(V.scr==="set"&&!PN&&LAST&&LAST.scr!=="ob")openPanel();
 else if(V.scr!=="set"&&PN)closePanel();
 const x=_r.apply(this,arguments);
 if(V.scr!=="set")LAST={scr:V.scr,tid:V.tid,seg:V.seg,sub:V.sub,pd:V.pd};
 else if(PN)setFull(FULL);
 return x};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&PN&&!$("sheet").classList.contains("on"))setClose()});
window.setClose=setClose;window.setFull=setFull;LAST={scr:V.scr,tid:V.tid,seg:V.seg,sub:V.sub,pd:V.pd}})();
