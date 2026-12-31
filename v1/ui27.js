/* 0.9.70 - correction : le glissement ne se bloque plus après quelques millimètres (l'élément touché était remplacé pendant la préparation de la page voisine, et l'appli ne recevait plus la suite du geste). 0.9.69 - Avant/Pendant/Après : vrai carrousel (la page voisine suit le doigt ; d'Avant à Après, Pendant défile rapidement entre les deux, et inversement). 0.9.61 - Avant/Pendant/Après : la page glisse hors de l'écran puis la nouvelle page, déjà mise en forme par l'affichage normal de l'appli, glisse à sa place (plus de mise en page en deux temps) ; retour en haut à chaque changement de page, d'onglet ou de jour. 0.9.60 - La disposition des tuiles (4 grandes en haut) est appliquée aussi à la page voisine pendant le glissement : plus de mise en place en deux temps ; Pendant : Convertisseur fait partie des 4 grandes. 0.9.59 (ui27) - Avant / Pendant / Après : les pages glissent (au toucher et au doigt) ; partage : activation en une étape ; Pendant : convertisseur à la place de « Billets », « Billets » à la place de « Photos », « Photos » en bas. */
addStrings({fr:{f_conv:"Convertisseur",fx_t:"Activer le partage",fx_n:"Pour partager un voyage sans compte ni mot de passe, l'appli a besoin d'une clé. Collez une seule fois la « Clé API Web » du projet Firebase (Firebase › Paramètres du projet › Général).",fx_ph:"Clé API Web",fx_ok:"Activer",fx_try:"Activation du partage…",rm_needid:"Activez d'abord le partage (Réglages › Voyageurs et partage)."},en:{f_conv:"Converter",fx_t:"Turn on sharing",fx_n:"To share a trip without an account or password, the app needs a key. Paste the Firebase project's “Web API Key” once (Firebase › Project settings › General).",fx_ph:"Web API key",fx_ok:"Turn on",fx_try:"Turning on sharing…",rm_needid:"Turn on sharing first (Settings › Travellers and sharing)."}});
(function(){
let D=null,BUSY=0;
const on=()=>V.scr==="trip"&&!V.sub&&!!TR();
const rtl=()=>getComputedStyle(document.documentElement).direction==="rtl";
const segEl=()=>{const m=$("main");return m&&[...m.children].find(c=>c.classList&&c.classList.contains("seg"))};
const LPR=["today","plan","tix","res","exp","budget","journal","bilan"];
function layG(g,seg){const rk=id=>{let p=LPR.indexOf(id);if(seg===1){if(id==="tix")return-1;if(id==="conv")return LPR.indexOf("tix")}return p},key=e=>{const x=(e.getAttribute("onclick")||"").match(/openSub\('(\w+)'\)/);return x?rk(x[1]):-1};
 const k=[...g.children];k.forEach(e=>e.classList.remove("big"));const a=k.map((e,i)=>({e,i,p:key(e)})),top=a.filter(o=>o.p>=0).sort((x,y)=>x.p-y.p||x.i-y.i).slice(0,4),rest=a.filter(o=>!top.includes(o));
 top.forEach(o=>{o.e.classList.add("big");g.appendChild(o.e)});rest.forEach(o=>g.appendChild(o.e));g.dataset.f=1}
function grab(){const sg=segEl(),n=[];let x=sg&&sg.nextSibling;while(x){n.push(x);x=x.nextSibling}const p=document.createElement("div");p.className="sgp";n.forEach(e=>p.appendChild(e));return p}
function build(from,n){const dir=n>from?1:-1,seq=[],panes={};for(let s=from+dir;s!==n+dir;s+=dir)seq.push(s);
 try{seq.forEach(s=>{V.seg=s;render();panes[s]=grab()});V.seg=from;render();panes[from]=grab()}catch(e){V.seg=from;try{render()}catch(x){}return null}
 const order=dir>0?[from].concat(seq):seq.slice().reverse().concat([from]),vp=document.createElement("div"),tk=document.createElement("div");vp.className="sgv";tk.className="sgt";vp.appendChild(tk);segEl().after(vp);
 const W=vp.clientWidth||$("main").clientWidth,k=order.length-1;tk.style.width=order.length*W+"px";order.forEach(s=>{panes[s].style.width=W+"px";tk.appendChild(panes[s])});
 const x0=dir>0?0:-k*W;tk.style.transform="translateX("+x0+"px)";return{tk,k,W,dir,n,from,x0,xe:dir>0?-k*W:0}}
function run(c,to,ms){return new Promise(r=>{void c.tk.offsetWidth;c.tk.style.transition="transform "+ms+"ms cubic-bezier(.22,.8,.25,1)";c.tk.style.transform="translateX("+to+"px)";setTimeout(r,ms+30)})}
function commit(n){V.seg=n;render();$("main").scrollTop=0}
async function segTo(n){if(!on()||BUSY||D&&D.c||rtl()||n<0||n>2||n===V.seg)return false;BUSY=1;$("main").scrollTop=0;const from=V.seg;try{const c=build(from,n);if(!c){commit(n);return true}await run(c,c.xe,c.k>1?420:280);commit(n)}finally{BUSY=0}return true}
function detach(d){if(d&&d.tg){d.tg.removeEventListener("touchmove",mv);d.tg.removeEventListener("touchend",en);d.tg.removeEventListener("touchcancel",cn)}}
document.addEventListener("touchstart",e=>{if(D){detach(D);D=null}if(BUSY||!on()||e.touches.length>1||rtl())return;if($("sheet").classList.contains("on")||$("app").classList.contains("drwon")||$("pick"))return;const t0=e.touches[0];if(t0.clientX<24)return;const tg=e.target;if(tg.closest&&tg.closest(".chips,#dkmap,input,textarea,select,.hsw"))return;
 D={x:t0.clientX,y:t0.clientY,t:Date.now(),c:null,dead:0,tg};tg.addEventListener("touchmove",mv,{passive:false});tg.addEventListener("touchend",en,{passive:true});tg.addEventListener("touchcancel",cn,{passive:true})},{passive:true});
function mv(e){if(!D||D.dead)return;const t0=e.touches[0],dx=t0.clientX-D.x,dy=t0.clientY-D.y;
 if(!D.c){if(Date.now()-D.t>350||Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){D.dead=1;return}
  if(Math.abs(dx)>12&&Math.abs(dx)>1.4*Math.abs(dy)){const dir=dx<0?1:-1,n=V.seg+dir;if(n<0||n>2){D.dead=1;return}$("main").scrollTop=0;D.dir=dir;D.n=n;D.c=build(V.seg,n);if(!D.c){D.dead=1;return}}else return}
 if(e.cancelable)e.preventDefault();const W=D.c.W,x=D.dir>0?Math.max(Math.min(dx,0),-W):-W+Math.min(Math.max(dx,0),W);D.c.tk.style.transition="none";D.c.tk.style.transform="translateX("+x+"px)"}
async function endT(e,cancel){const d=D;D=null;if(!d)return;detach(d);if(!d.c)return;const c=d.c,dx=cancel?0:e.changedTouches[0].clientX-d.x,dt=Date.now()-d.t,pr=Math.abs(dx)/c.W,ok=!cancel&&(d.dir>0?dx<0:dx>0)&&(pr>.28||(Math.abs(dx)>60&&dt<350));BUSY=1;
 try{if(ok){await run(c,c.xe,200);commit(d.n)}else{await run(c,c.x0,200);render();$("main").scrollTop=0}}finally{BUSY=0}}
function en(e){endT(e,0)}function cn(e){endT(e,1)}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#main .seg button");if(!b||!on()||rtl()||b.parentNode!==segEl())return;const m=/V\.seg=(\d+)/.exec(b.getAttribute("onclick")||"");if(!m)return;e.stopImmediatePropagation();e.preventDefault();const n=+m[1];segTo(n).then(ok=>{if(!ok&&V.seg!==n){V.seg=n;render();$("main").scrollTop=0}})},true);
{const s=document.createElement("style");s.textContent=".sgv{overflow:hidden}.sgt{display:flex;align-items:flex-start;will-change:transform}.sgp{flex:none;box-sizing:border-box}";document.head.appendChild(s)}
let LK="";const _r=render;render=function(){const x=_r.apply(this,arguments);try{const k=[V.scr,V.tid,V.sub,V.seg,V.pd].join("|");if(k!==LK){LK=k;$("main").scrollTop=0}}catch(e){}try{if(V.scr==="trip"&&!V.sub){const g=$("main").querySelector(".grid");if(g)layG(g,V.seg)}}catch(e){}return x};
window.segTo=segTo})();
(function(){
const cvBody=(f,o)=>`${curOpts()}<label class="lbl">${esc(t("cx_amt"))}</label><input class="in" id="cvA" type="text" inputmode="decimal" value="1" oninput="cvUpd()"><label class="lbl">${esc(t("cx_from"))}</label><input class="in" id="cvF" list="curl" value="${esc(f)}" oninput="cvUpd()" autocapitalize="characters"><div class="adrow" id="cvFc" style="margin:.4rem 1rem 0"></div><label class="lbl">${esc(t("cx_to"))}</label><input class="in" id="cvT" list="curl" value="${esc(o)}" oninput="cvUpd()" autocapitalize="characters"><div class="adrow" id="cvTc" style="margin:.4rem 1rem 0"></div><button type="button" class="btn alt" onclick="cvSwap()">${esc(t("cx_swap"))}</button><div class="card"><div id="cvR" style="font-size:1.6rem;font-weight:800"></div><small id="cvQ" style="color:var(--mut)"></small></div>`;
function defs(){const tr=TR(),f=(tr&&tr.cur)||ST.set.dcur||"EUR",o=ST.set.dcur&&ST.set.dcur!==f?ST.set.dcur:(ST.set.dcur2||(f==="EUR"?"USD":"EUR"));return[f,o]}
MOD.conv={name:"f_conv",view:tr=>{const d=defs();setTimeout(()=>{if(typeof cvUpd==="function"&&$("cvA"))cvUpd()},30);return cvBody(d[0],d[1])}};
if(typeof FSEG!=="undefined")FSEG.conv=1;
const F=FEAT[1],it=F.findIndex(f=>f[3]==="tix"),ip=F.findIndex(f=>f[3]==="photos");
if(it>=0&&ip>=0){const tix=F[it],ph=F[ip];F[it]=["💱","f_conv","0.9.59","conv"];F[ip]=tix;F.push(ph)}
})();
(function(){
const DEFKEY="";
const have=()=>!!(window.fbUid&&window.fbUid());
function fbAsk(go,err){window.__fbgo=go;sheet(`<h3>${esc(t("fx_t"))}</h3><p class="note" style="text-align:start">${esc(t("fx_n"))}</p><input class="in" id="fxk" placeholder="${esc(t("fx_ph"))}" autocapitalize="off" autocorrect="off" spellcheck="false"><p class="note" id="fxe" style="color:#dc2626;text-align:start">${esc(err||"")}</p><button class="btn" onclick="fxGo()">${esc(t("fx_ok"))}</button><button class="btn alt" onclick="closeSheet()">${esc(t("cancel"))}</button>`)}
async function fxGo(){const v=(($("fxk")||{}).value||"").trim();if(!v)return;LS.set("fb-key",v);$("fxe").textContent=t("fx_try");try{await window.fbEnsure();const g=window.__fbgo;closeSheet();if(g)g()}catch(e){$("fxe").textContent=t("fba_ko",{e:String((e&&e.message)||e)})}}
function needId(go){if(have())return go();const k=(LS.get("fb-key","")||DEFKEY||"").trim();if(k&&typeof window.fbEnsure==="function"){LS.set("fb-key",k);toast(t("fx_try"));window.fbEnsure().then(()=>go(),e=>fbAsk(go,t("fba_ko",{e:String((e&&e.message)||e)})))}else fbAsk(go,"")}
["rmShare","rmJoinPaste"].forEach(n=>{const f=window[n];if(typeof f==="function")window[n]=function(){const a=arguments;needId(()=>f.apply(this,a))}});
{const m=location.hash.match(/^#j=(.+)$/);if(m&&!have()&&typeof window.fbEnsure==="function"&&typeof window.rmRoomJoin==="function"){const tok=m[1];history.replaceState(null,"",location.pathname+location.search);setTimeout(()=>needId(()=>window.rmRoomJoin(tok)),800)}}
window.fxGo=fxGo})();
