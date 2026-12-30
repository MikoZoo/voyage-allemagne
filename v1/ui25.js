/* 0.9.57 - + correction du choix du pays (bas du fichier). 0.9.56 - + lieu de l'erreur au choix du pays. 0.9.55 - + message d'erreur au choix du pays (bas du fichier). 0.9.54 - + retour à « Seul(e) » possible (bas du fichier). 0.9.53 - + correctifs formulaires et listes de choix (bas du fichier). 0.9.48 - Jours en « pages » : le doigt fait glisser la journée avec la suivante ou la précédente visible à côté ; boutons de jours : même glissement, plus rapide. 0.9.46 - Correction : le sens « jour précédent » reprenait le nom d'un style existant (rangée de réglage) et affichait un écran déformé 0,2 s ; les styles ont maintenant des noms uniques. 0.9.41 - Programme : la bande des jours reste centrée sur le jour choisi (glisser, touche, ou autre action) et le contenu glisse du côté du changement de jour. */
(function(){let L={t:null,p:null},T=0;
function centre(){const c=document.querySelector("#main .chips"),b=c&&c.querySelector("button.on");if(!c||!b)return;const cr=c.getBoundingClientRect(),br=b.getBoundingClientRect();c.scrollLeft+=(br.left+br.width/2)-(cr.left+cr.width/2)}
function slide(c){const m=$("main");m.classList.remove("dayswl","dayswr");void m.offsetWidth;m.classList.add(c);clearTimeout(T);T=setTimeout(()=>m.classList.remove(c),340)}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{centre();requestAnimationFrame(centre);const pl=V.scr==="trip"&&V.sub==="plan"&&TR();if(pl){const p=curDay(pl),rt=getComputedStyle(document.documentElement).direction==="rtl";if(L.t===pl.id&&L.p!=null&&p!==L.p&&!window.__skipSlide)slide((p>L.p)!==rt?"dayswl":"dayswr");L={t:pl.id,p}}else L={t:null,p:null}}catch(e){}return x};
const s=document.createElement("style");s.textContent="#main.dayswl,#main.dayswr{overflow-x:hidden}#main.dayswl>*:not(.chips){animation:dayswl .3s cubic-bezier(.2,.8,.2,1)}#main.dayswr>*:not(.chips){animation:dayswr .3s cubic-bezier(.2,.8,.2,1)}@keyframes dayswl{from{transform:translateX(56px);opacity:.25}to{transform:none;opacity:1}}@keyframes dayswr{from{transform:translateX(-56px);opacity:.25}to{transform:none;opacity:1}}";document.head.appendChild(s);
window.dayChipsCentre=centre})();

(function(){
const GAP=18;let D=null,BUSY=0;
const pl=()=>V.scr==="trip"&&V.sub==="plan"&&TR();
const rtl=()=>getComputedStyle(document.documentElement).direction==="rtl";
function parts(){const m=$("main");if(!m)return null;const ch=[...m.children].find(c=>c.classList.contains("chips"));if(!ch)return null;const nodes=[];let n=ch.nextSibling;while(n){nodes.push(n);n=n.nextSibling}return{m,ch,nodes}}
function neighbor(tr,n){const o=V.pd;V.pd=n;let h="";try{h=MOD.plan.view(tr)}finally{V.pd=o}const d=document.createElement("div");d.innerHTML=h;const c=d.querySelector(".chips");if(c)c.remove();d.querySelectorAll("[id]").forEach(e=>e.removeAttribute("id"));return d}
function build(tr,n,dir){const p=parts();if(!p)return null;const wrap=document.createElement("div");wrap.className="dwrap";const A=document.createElement("div");A.className="dpn";p.nodes.forEach(x=>A.appendChild(x));const B=neighbor(tr,n);B.className="dpn";const track=document.createElement("div");track.className="dtrack";if(dir>0)track.append(A,B);else track.append(B,A);wrap.appendChild(track);p.ch.after(wrap);const W=wrap.clientWidth,S={wrap,track,A,B,W,dir,n,base:dir>0?0:-(W+GAP)};track.style.transform="translateX("+S.base+"px)";B.style.opacity=".5";return S}
function pos(S,dx){const L=S.W+GAP,x=Math.max(Math.min(S.base+dx,0),-L),pr=Math.min(1,Math.abs(x-S.base)/L);S.track.style.transform="translateX("+x+"px)";(S.dir>0?S.A:S.B).style.opacity=String(1-.5*pr);(S.dir>0?S.B:S.A).style.opacity=String(.5+.5*pr)}
function restore(S){[...S.A.childNodes].forEach(n=>S.wrap.before(n));S.wrap.remove()}
function finish(S,ok,fast){BUSY=1;const L=S.W+GAP,end=ok?(S.dir>0?-L:0):S.base,ms=fast?200:240,tr="transform "+ms+"ms cubic-bezier(.2,.8,.2,1)",op="opacity "+ms+"ms ease-out";
 S.track.style.transition=tr;S.A.style.transition=S.B.style.transition=op;S.track.style.transform="translateX("+end+"px)";
 const cur=S.dir>0?S.A:S.B,inc=S.dir>0?S.B:S.A;cur.style.opacity=ok?".5":"1";inc.style.opacity=ok?"1":".5";
 setTimeout(()=>{if(ok){window.__skipSlide=1;try{V.pd=S.n;render()}finally{window.__skipSlide=0}}else restore(S);BUSY=0},ms+25)}
function dayTo(n){const tr=pl();if(!tr||BUSY||D&&D.S)return false;const cur=curDay(tr);if(n===cur||n<0||n>=tr.n||rtl())return false;const S=build(tr,n,n>cur?1:-1);if(!S)return false;void S.wrap.offsetWidth;finish(S,true,true);return true}
document.addEventListener("touchstart",e=>{D=null;if(BUSY||!pl()||e.touches.length>1||rtl())return;if($("sheet").classList.contains("on")||$("app").classList.contains("drwon")||$("pick"))return;const t0=e.touches[0];if(t0.clientX<24)return;const tg=e.target;if(tg.closest&&tg.closest(".chips,#dkmap,input,textarea,select"))return;D={x:t0.clientX,y:t0.clientY,t:Date.now(),S:null,dead:0}},{passive:true});
document.addEventListener("touchmove",e=>{if(!D||D.dead)return;const t0=e.touches[0],dx=t0.clientX-D.x,dy=t0.clientY-D.y;
 if(!D.S){if(Date.now()-D.t>350||Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){D.dead=1;return}
  if(Math.abs(dx)>12&&Math.abs(dx)>1.4*Math.abs(dy)){const tr=pl();if(!tr){D.dead=1;return}const dir=dx<0?1:-1,n=curDay(tr)+dir;if(n<0||n>=tr.n){D.dead=1;return}D.S=build(tr,n,dir);if(!D.S){D.dead=1;return}}else return}
 if(e.cancelable)e.preventDefault();pos(D.S,dx)},{passive:false});
function endT(e,cancel){const d=D;D=null;if(!d||!d.S)return;const S=d.S,dx=cancel?0:e.changedTouches[0].clientX-d.x,dt=Date.now()-d.t,pr=Math.abs(dx)/(S.W+GAP),ok=!cancel&&(S.dir>0?dx<0:dx>0)&&(pr>.28||(Math.abs(dx)>60&&dt<350));finish(S,ok)}
document.addEventListener("touchend",e=>endT(e,0),{passive:true});document.addEventListener("touchcancel",e=>endT(e,1),{passive:true});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#main .chips button");if(!b||!pl()||rtl())return;const m=/V\.pd=(\d+)/.exec(b.getAttribute("onclick")||"");if(!m)return;e.stopImmediatePropagation();e.preventDefault();if(!dayTo(+m[1])){V.pd=+m[1];render()}},true);
const s=document.createElement("style");s.textContent=".dwrap{overflow:hidden;position:relative}.dtrack{display:flex;gap:"+GAP+"px;will-change:transform}.dpn{flex:0 0 100%;min-width:0}";document.head.appendChild(s);
window.dayTo=dayTo;window.dayDrag=()=>!rtl()})();

/* 0.9.53 - Formulaires : plus de décalage horizontal des fenêtres (dates trop larges) ; listes de choix (pays, devises) : touché pris en compte même quand le clavier est ouvert, clavier non ouvert d'office sur téléphone. */
(function(){
const s=document.createElement("style");s.textContent="#sheet>div{overflow-x:hidden}#sheet .in,#pick .in{max-width:calc(100% - 2rem);box-sizing:border-box}input.in[type=date],input.in[type=time],input.in[type=datetime-local]{display:block;min-width:0!important;width:calc(100% - 2rem)!important;max-width:calc(100% - 2rem)!important;-webkit-appearance:none;appearance:none;text-align:start!important}input.in[type=date]::-webkit-date-and-time-value,input.in[type=time]::-webkit-date-and-time-value{text-align:start;min-width:0}#pick .pi{touch-action:manipulation}";document.head.appendChild(s);
let T=null;
document.addEventListener("touchstart",e=>{const it=e.target.closest&&e.target.closest("#pick .pi"),c=e.touches&&e.touches[0];T=it&&c?{x:c.clientX,y:c.clientY,t:Date.now(),it}:null},{passive:true});
document.addEventListener("touchend",e=>{const q=T;T=null;if(!q||!e.changedTouches[0])return;const c=e.changedTouches[0];if(Math.abs(c.clientX-q.x)<10&&Math.abs(c.clientY-q.y)<10&&Date.now()-q.t<700&&q.it.isConnected){if(e.cancelable)e.preventDefault();q.it.click()}},{passive:false});
const coarse=()=>window.matchMedia&&matchMedia("(pointer:coarse)").matches;
new MutationObserver(()=>{const p=document.getElementById("pick");if(p&&!p.dataset.nf){p.dataset.nf=1;if(coarse()){setTimeout(()=>{const i=document.getElementById("pks")||document.getElementById("cpq");if(i&&document.activeElement===i)i.blur();document.body.classList.remove("kb")},0)}}}).observe(document.getElementById("app")||document.body,{childList:true});
})();

/* 0.9.54 - Nouveau voyage : on peut repasser à « Seul(e) » après avoir choisi couple, famille ou amis (les lignes de voyageurs ajoutées en trop sont retirées, avec confirmation si des prénoms y sont saisis). */
addStrings({fr:{tk_rm:"Passer en « Seul(e) » retire les autres voyageurs saisis. Continuer ?"},en:{tk_rm:"Switching to “Solo” removes the other travellers you typed. Continue?"}});
(function(){const _tk=window.tfKind;if(typeof _tk!=="function")return;
window.tfKind=function(k){if(k==="solo"){const ws=[...document.querySelectorAll(".tfw")],ex=ws.slice(1).filter(w=>w.dataset.i===""||w.dataset.i==null);
 if(ex.some(w=>((w.querySelector(".tfp")||{}).value||"").trim())&&!confirm(t("tk_rm")))return;ex.forEach(w=>w.remove())}
 return _tk.apply(this,arguments)}})();

/* 0.9.56 - Choix du pays : le message d'erreur indique aussi l'endroit du problème (fichier et ligne). */
(function(){const _ps=window.pkSel;if(typeof _ps!=="function")return;
let last="";const show=m=>{if(m===last)return;last=m;setTimeout(()=>{last=""},4000);try{toast(m)}catch(e){}};
const where=e=>String((e&&e.stack)||"").split("\n").slice(0,3).map(x=>x.replace(/https?:\/\/[^\/]+\/[^\s]*\//,"")).join(" | ").slice(0,220);
window.pkSel=function(i){const h=document.querySelector("#pick .ph b"),isC=!!h&&h.textContent===t("country");let r;try{r=_ps.apply(this,arguments)}catch(e){show("⚠ "+(e&&e.message||e)+" ["+where(e)+"]");return}
 if(isC){const f=document.getElementById("f2");if(f&&!f.value)show("⚠ Pays non enregistré")}return r};
window.addEventListener("error",ev=>{const s=document.getElementById("sheet");if(document.getElementById("pick")||(s&&s.classList.contains("on")))show("⚠ "+(ev.message||"erreur")+" ["+String(ev.filename||"").split("/").pop()+":"+ev.lineno+":"+ev.colno+"]")})})();

/* 0.9.57 - Choix du pays : la liste appelait par erreur la fonction « pkSel » de la valise (même nom) ; l'appel passe maintenant par la bonne fonction. */
document.addEventListener("click",e=>{const it=e.target.closest&&e.target.closest("#pick .pi");if(!it)return;const m=/^\s*pkSel\((\d+)\)\s*;?\s*$/.exec(it.getAttribute("onclick")||"");if(!m||typeof window.pkSel!=="function")return;e.stopImmediatePropagation();e.preventDefault();window.pkSel(+m[1])},true);
