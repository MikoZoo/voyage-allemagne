/* 0.9.30 - Réglages en volet latéral : il glisse depuis le bord (côté du ⚙️) et couvre 90 % de la largeur, la page en cours restant visible sur le côté. Toucher la languette du bord ou la glisser vers l'intérieur l'ouvre en plein écran ; la retoucher ou la glisser vers le bord la réduit puis la ferme ; toucher la page derrière, la croix ou Échap ferme. */
addStrings({fr:{sp_full:"Agrandir les réglages",sp_part:"Réduire les réglages",sp_close:"Fermer les réglages"},en:{sp_full:"Expand settings",sp_part:"Collapse settings",sp_close:"Close settings"}});
(function(){
const s=document.createElement("style");s.textContent="#setb{position:absolute;inset:0;background:#0f172a73;z-index:24;opacity:0;transition:opacity .25s}#setb.in{opacity:1}#setw{position:absolute;top:0;bottom:0;inset-inline-end:0;width:90%;z-index:25;background:var(--bg);border-start-start-radius:24px;border-end-start-radius:24px;display:flex;flex-direction:column;overflow:hidden;transform:translateX(100%);transition:transform .28s cubic-bezier(.2,.8,.2,1),width .28s ease,border-radius .28s;box-shadow:-8px 0 30px #0003}html[dir=rtl] #setw:not(.in){transform:translateX(-100%)}#setw.in{transform:none}#setw.full{width:100%;border-radius:0}#setw #main.setp{flex:1;min-height:0;overflow:auto;-webkit-overflow-scrolling:touch}.grab{position:absolute;top:0;bottom:0;inset-inline-start:0;width:24px;border:0;background:none;z-index:3;touch-action:none;cursor:pointer;padding:0}.grab i{position:absolute;top:50%;inset-inline-start:7px;width:5px;height:44px;margin-top:-22px;border-radius:9px;background:#cbd5e1;box-shadow:0 0 0 1px #0002}.setx{position:absolute;top:10px;inset-inline-end:12px;width:34px;height:34px;border:0;border-radius:50%;background:#0f172a40;color:#fff;font-size:15px;z-index:3}";document.head.appendChild(s);
let LAST=null,PN=null,BD=null,OLD=null,FULL=false,X0=0;
const DIR=()=>getComputedStyle(document.documentElement).direction==="rtl"?-1:1;
function setFull(v){FULL=!!v;if(!PN)return;PN.classList.toggle("full",FULL);$("app").classList.toggle("setfull",FULL);const g=PN.querySelector(".grab");g.setAttribute("aria-label",t(FULL?"sp_part":"sp_full"));g.setAttribute("aria-expanded",FULL?"true":"false")}
function openPanel(){const app=$("app");OLD=$("main");OLD.id="main0";BD=document.createElement("div");BD.id="setb";BD.onclick=()=>setClose();
 PN=document.createElement("div");PN.id="setw";PN.innerHTML='<button class="grab" type="button"><i></i></button><button class="setx" type="button" aria-label="'+esc(t("sp_close"))+'">✕</button><div id="main" class="setp"></div>';
 app.appendChild(BD);app.appendChild(PN);app.classList.add("seton");
 const g=PN.querySelector(".grab");g.onpointerdown=e=>{X0=e.clientX;try{g.setPointerCapture(e.pointerId)}catch(x){}};g.onpointerup=e=>{const d=(e.clientX-X0)*DIR();if(Math.abs(d)<8)setFull(!FULL);else if(d<0)setFull(true);else if(FULL)setFull(false);else setClose()};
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
