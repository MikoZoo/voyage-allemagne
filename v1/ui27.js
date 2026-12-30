/* 0.9.60 - La disposition des tuiles (4 grandes en haut) est appliquée aussi à la page voisine pendant le glissement : plus de mise en place en deux temps ; Pendant : Convertisseur fait partie des 4 grandes. 0.9.59 (ui27) - Avant / Pendant / Après : les pages glissent (au toucher et au doigt) ; partage : activation en une étape ; Pendant : convertisseur à la place de « Billets », « Billets » à la place de « Photos », « Photos » en bas. */
addStrings({fr:{f_conv:"Convertisseur",fx_t:"Activer le partage",fx_n:"Pour partager un voyage sans compte ni mot de passe, l'appli a besoin d'une clé. Collez une seule fois la « Clé API Web » du projet Firebase (Firebase › Paramètres du projet › Général).",fx_ph:"Clé API Web",fx_ok:"Activer",fx_try:"Activation du partage…",rm_needid:"Activez d'abord le partage (Réglages › Voyageurs et partage)."},en:{f_conv:"Converter",fx_t:"Turn on sharing",fx_n:"To share a trip without an account or password, the app needs a key. Paste the Firebase project's “Web API Key” once (Firebase › Project settings › General).",fx_ph:"Web API key",fx_ok:"Turn on",fx_try:"Turning on sharing…",rm_needid:"Turn on sharing first (Settings › Travellers and sharing)."}});
(function(){
const GAP=18;let D=null,BUSY=0;
const on=()=>V.scr==="trip"&&!V.sub&&!!TR();
const rtl=()=>getComputedStyle(document.documentElement).direction==="rtl";
const segEl=()=>{const m=$("main");return m&&[...m.children].find(c=>c.classList&&c.classList.contains("seg"))};
const LPR=["today","plan","tix","res","exp","budget","journal","bilan"];
function layG(g,seg){const rk=id=>{let p=LPR.indexOf(id);if(seg===1){if(id==="tix")return-1;if(id==="conv")return LPR.indexOf("tix")}return p},key=e=>{const x=(e.getAttribute("onclick")||"").match(/openSub\('(\w+)'\)/);return x?rk(x[1]):-1};
 const k=[...g.children];k.forEach(e=>e.classList.remove("big"));const a=k.map((e,i)=>({e,i,p:key(e)})),top=a.filter(o=>o.p>=0).sort((x,y)=>x.p-y.p||x.i-y.i).slice(0,4),rest=a.filter(o=>!top.includes(o));
 top.forEach(o=>{o.e.classList.add("big");g.appendChild(o.e)});rest.forEach(o=>g.appendChild(o.e));g.dataset.f=1}
function parts(){const m=$("main"),sg=segEl();if(!m||!sg)return null;const nodes=[];let n=sg.nextSibling;while(n){nodes.push(n);n=n.nextSibling}return{m,sg,nodes}}
function neighbor(n){const o=V.seg;V.seg=n;let h="";try{h=vTrip()}finally{V.seg=o}const d=document.createElement("div");d.innerHTML=h;const s=[...d.children].find(c=>c.classList&&c.classList.contains("seg")),out=document.createElement("div");if(s){let x=s.nextSibling;while(x){const nx=x.nextSibling;out.appendChild(x);x=nx}}out.querySelectorAll("[id]").forEach(e=>e.removeAttribute("id"));const g=out.querySelector(".grid");if(g)layG(g,n);return out}
function build(n,dir){const p=parts();if(!p)return null;const wrap=document.createElement("div");wrap.className="dwrap";const A=document.createElement("div");A.className="dpn";p.nodes.forEach(x=>A.appendChild(x));const B=neighbor(n);B.className="dpn";const track=document.createElement("div");track.className="dtrack";if(dir>0)track.append(A,B);else track.append(B,A);wrap.appendChild(track);p.sg.after(wrap);const W=wrap.clientWidth,S={wrap,track,A,B,W,dir,n,base:dir>0?0:-(W+GAP)};track.style.transform="translateX("+S.base+"px)";B.style.opacity=".5";return S}
function pos(S,dx){const L=S.W+GAP,x=Math.max(Math.min(S.base+dx,0),-L),pr=Math.min(1,Math.abs(x-S.base)/L);S.track.style.transform="translateX("+x+"px)";(S.dir>0?S.A:S.B).style.opacity=String(1-.5*pr);(S.dir>0?S.B:S.A).style.opacity=String(.5+.5*pr)}
function restore(S){[...S.A.childNodes].forEach(n=>S.wrap.before(n));S.wrap.remove()}
function finish(S,ok,fast){BUSY=1;const L=S.W+GAP,end=ok?(S.dir>0?-L:0):S.base,ms=fast?200:240;S.track.style.transition="transform "+ms+"ms cubic-bezier(.2,.8,.2,1)";S.A.style.transition=S.B.style.transition="opacity "+ms+"ms ease-out";S.track.style.transform="translateX("+end+"px)";
 const cur=S.dir>0?S.A:S.B,inc=S.dir>0?S.B:S.A;cur.style.opacity=ok?".5":"1";inc.style.opacity=ok?"1":".5";
 setTimeout(()=>{if(ok){window.__skipSlide=1;try{V.seg=S.n;render()}finally{window.__skipSlide=0}}else restore(S);BUSY=0},ms+25)}
function segTo(n){if(!on()||BUSY||D&&D.S||rtl()||n<0||n>2||n===V.seg)return false;const S=build(n,n>V.seg?1:-1);if(!S)return false;void S.wrap.offsetWidth;finish(S,true,true);return true}
document.addEventListener("touchstart",e=>{D=null;if(BUSY||!on()||e.touches.length>1||rtl())return;if($("sheet").classList.contains("on")||$("app").classList.contains("drwon")||$("pick"))return;const t0=e.touches[0];if(t0.clientX<24)return;const tg=e.target;if(tg.closest&&tg.closest(".chips,#dkmap,input,textarea,select,.hsw"))return;D={x:t0.clientX,y:t0.clientY,t:Date.now(),S:null,dead:0}},{passive:true});
document.addEventListener("touchmove",e=>{if(!D||D.dead)return;const t0=e.touches[0],dx=t0.clientX-D.x,dy=t0.clientY-D.y;
 if(!D.S){if(Date.now()-D.t>350||Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){D.dead=1;return}
  if(Math.abs(dx)>12&&Math.abs(dx)>1.4*Math.abs(dy)){const dir=dx<0?1:-1,n=V.seg+dir;if(n<0||n>2){D.dead=1;return}D.S=build(n,dir);if(!D.S){D.dead=1;return}}else return}
 if(e.cancelable)e.preventDefault();pos(D.S,dx)},{passive:false});
function endT(e,cancel){const d=D;D=null;if(!d||!d.S)return;const S=d.S,dx=cancel?0:e.changedTouches[0].clientX-d.x,dt=Date.now()-d.t,pr=Math.abs(dx)/(S.W+GAP),ok=!cancel&&(S.dir>0?dx<0:dx>0)&&(pr>.28||(Math.abs(dx)>60&&dt<350));finish(S,ok)}
document.addEventListener("touchend",e=>endT(e,0),{passive:true});document.addEventListener("touchcancel",e=>endT(e,1),{passive:true});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#main .seg button");if(!b||!on()||rtl()||b.parentNode!==segEl())return;const m=/V\.seg=(\d+)/.exec(b.getAttribute("onclick")||"");if(!m)return;e.stopImmediatePropagation();e.preventDefault();if(!segTo(+m[1])){V.seg=+m[1];render()}},true);
const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(V.scr==="trip"&&!V.sub){const g=$("main").querySelector(".grid");if(g)layG(g,V.seg)}}catch(e){}return x};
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
