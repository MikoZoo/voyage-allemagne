/* 0.9.58 - + budget dans la devise choisie, conversion en direct, calculette, convertisseur (bas du fichier). 0.9.57 - + correction du choix du pays (bas du fichier). 0.9.56 - + lieu de l'erreur au choix du pays. 0.9.55 - + message d'erreur au choix du pays (bas du fichier). 0.9.54 - + retour à « Seul(e) » possible (bas du fichier). 0.9.53 - + correctifs formulaires et listes de choix (bas du fichier). 0.9.48 - Jours en « pages » : le doigt fait glisser la journée avec la suivante ou la précédente visible à côté ; boutons de jours : même glissement, plus rapide. 0.9.46 - Correction : le sens « jour précédent » reprenait le nom d'un style existant (rangée de réglage) et affichait un écran déformé 0,2 s ; les styles ont maintenant des noms uniques. 0.9.41 - Programme : la bande des jours reste centrée sur le jour choisi (glisser, touche, ou autre action) et le contenu glisse du côté du changement de jour. */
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

/* 0.9.58 - Budget saisi dans la devise de votre choix (jamais converti) ; dépense : équivalent en direct, choix rapide de la devise, calculette ; convertisseur de devises. */
addStrings({fr:{bx_t:"Devise du budget",bx_n:"Ce que vous saisissez n'est jamais converti : ce sont les dépenses qui sont converties dans cette devise.",bx_mine:"ma devise",bx_trip:"voyage",bx_norate:"Pas de taux entre {a} et {b} : ajoutez un taux manuel (Réglages › Devises et taux).",b_cur:"Les montants s'affichent aussi dans vos devises.",cx_calc:"🧮 Calculette",cx_use:"Utiliser ce résultat",cx_conv:"💱 Convertisseur",cx_conv_t:"Convertisseur de devises",cx_amt:"Montant",cx_from:"De",cx_to:"Vers",cx_swap:"⇅ Inverser",cx_none:"Pas de taux pour ces deux devises (ajoutez un taux manuel dans les Réglages).",cx_rate:"1 {a} = {x} {b}",cx_quick:"Devise rapide"},en:{bx_t:"Budget currency",bx_n:"What you type is never converted: expenses are converted into this currency instead.",bx_mine:"my currency",bx_trip:"trip",bx_norate:"No rate between {a} and {b}: add a manual rate (Settings › Currencies and rates).",b_cur:"Amounts are also shown in your currencies.",cx_calc:"🧮 Calculator",cx_use:"Use this result",cx_conv:"💱 Converter",cx_conv_t:"Currency converter",cx_amt:"Amount",cx_from:"From",cx_to:"To",cx_swap:"⇅ Swap",cx_none:"No rate for these two currencies (add a manual rate in Settings).",cx_rate:"1 {a} = {x} {b}",cx_quick:"Quick currency"}});
(function(){
const r2=x=>Math.round(x*100)/100,num=v=>{const x=parseFloat(String(v==null?"":v).replace(",","."));return x>0?x:0};
function bdSync(tr){const b=tr&&tr.bud;if(!b||!b.raw||!b.raw.cur)return;const r=b.raw;let f=1;if(r.cur!==tr.cur){const q=rate(r.cur,tr.cur);if(q==null)return;f=q}
 const t0=r2((r.t||0)*f),c={};Object.keys(r.c||{}).forEach(k=>{c[k]=r2(r.c[k]*f)});
 if(Math.abs((b.t||0)-t0)>0.005)b.t=t0;const same=Object.keys(c).length===Object.keys(b.c||{}).length&&Object.keys(c).every(k=>Math.abs((b.c||{})[k]-c[k])<=0.005);if(!same)b.c=c}
const _eb=exBase;exBase=function(tr){try{bdSync(tr)}catch(e){}return _eb.apply(this,arguments)};
const chips=(list,cur,fn)=>list.map(x=>`<button type="button" class="adc${x[0]===cur?" on":""}" data-c="${x[0]}" onclick="${fn}('${x[0]}')">${esc(x[0])}${x[1]?` <small>· ${esc(x[1])}</small>`:""}</button>`).join("");
const tagged=tr=>{const o=[],m=ST.set.dcur,s=ST.set.dcur2,add=(c,tag)=>{if(!c)return;const e=o.find(y=>y[0]===c);if(e){if(tag&&e[1].indexOf(tag)<0)e[1]=e[1]?e[1]+" / "+tag:tag}else o.push([c,tag||""])};add(m,t("bx_mine"));add(tr&&tr.cur,t("bx_trip"));add(s,"");return o};
const _bf=bdForm;bdForm=function(){const r=_bf.apply(this,arguments);try{bdDeco()}catch(e){}return r};
function bdDeco(){const tr=TR(),b=tr.bud||{},raw=b.raw,has=b.t||Object.keys(b.c||{}).length,cur=raw?raw.cur:(has?tr.cur:(ST.set.dcur||tr.cur)),h=document.querySelector("#sheet h3"),bt=$("bt");if(!h||!bt||$("bcur"))return;
 h.textContent=t("b_set");if(raw){bt.value=raw.t||"";document.querySelectorAll(".bc").forEach(i=>{i.value=(raw.c&&raw.c[i.dataset.k])||""})}
 bt.previousElementSibling.insertAdjacentHTML("beforebegin",`${curOpts()}<label class="lbl">${esc(t("bx_t"))}</label><div class="adrow" id="bxc" style="margin:0 1rem">${chips(tagged(tr),cur,"bxSet")}</div><input class="in" id="bcur" list="curl" value="${esc(cur)}" oninput="bxUpd()" autocapitalize="characters" style="margin-top:.5rem"><p class="note" style="text-align:start">${esc(t("bx_n"))}</p>`)}
function bxUpd(){const v=(($("bcur")||{}).value||"").trim().toUpperCase();document.querySelectorAll("#bxc .adc").forEach(b=>b.classList.toggle("on",b.dataset.c===v))}
function bxSet(c){const i=$("bcur");if(i){i.value=c;bxUpd()}}
bdSave=function(){const tr=TR(),cc={};document.querySelectorAll(".bc").forEach(i=>{const x=num(i.value);if(x)cc[i.dataset.k]=x});
 const t0=num($("bt").value),cur=((($("bcur")||{}).value)||tr.cur).trim().toUpperCase();if(!okCur(cur)){toast(t("cu_bad"));return}
 if(cur===tr.cur)tr.bud={t:t0,c:cc};else{tr.bud={t:0,c:{},raw:{cur,t:t0,c:cc}};bdSync(tr);if(rate(cur,tr.cur)==null)toast(t("bx_norate",{a:cur,b:tr.cur}))}
 closeSheet();persist()};
function cxLine(a,c,tr){if(!(a>0)||!okCur(c))return"";const tg=[...new Set([ST.set.dcur,ST.set.dcur2,tr&&tr.cur].filter(Boolean))].filter(x=>x!==c),out=[];let miss=false;tg.forEach(x=>{const v=cv(a,c,x);if(v==null)miss=true;else out.push(fmt(v,x))});return out.length?"≈ "+out.slice(0,2).join(" · "):(miss?t("cx_none"):"")}
const _ef=exForm;exForm=function(){const r=_ef.apply(this,arguments);try{exDeco()}catch(e){}return r};
function exDeco(){const tr=TR(),a=$("ee2"),c=$("ee3");if(!tr||!a||!c||$("excv"))return;
 a.insertAdjacentHTML("afterend",`<button type="button" class="btn alt" id="excb" onclick="cxToggle()" style="margin-top:.5rem">${esc(t("cx_calc"))}</button><div id="excalc" style="display:none"></div>`);
 c.insertAdjacentHTML("afterend",`<div class="adrow" id="exchips" style="margin:.5rem 1rem 0"></div><p class="note" id="excv" style="text-align:start;font-weight:700;color:var(--g2);margin:.4rem 1.2rem"></p>`);
 const upd=()=>cxUpd();a.addEventListener("input",upd);c.addEventListener("input",upd);c.addEventListener("change",upd);cxUpd()}
function cxUpd(){const tr=TR(),a=$("ee2"),c=$("ee3");if(!tr||!a||!c)return;const cv0=c.value.trim().toUpperCase(),ch=$("exchips"),ln=$("excv");if(ch)ch.innerHTML=chips(tagged(tr),cv0,"cxCur");if(ln)ln.textContent=cxLine(num(a.value),cv0,tr)}
function cxCur(c){const i=$("ee3");if(i){i.value=c;cxUpd()}}
let CX="";const show=s=>s.replace(/\*/g,"×").replace(/\//g,"÷").replace(/\./g,",");
function cxEval(s){const tk=String(s).match(/\d+(?:[.,]\d+)?|[+\-*\/]/g);if(!tk)return null;let i=0;const fac=()=>{if(tk[i]==="-"){i++;return-fac()}const x=tk[i++];if(x===undefined||/^[+\-*\/]$/.test(x))return NaN;return parseFloat(x.replace(",","."))},term=()=>{let v=fac();while(tk[i]==="*"||tk[i]==="/"){const o=tk[i++],w=fac();v=o==="*"?v*w:v/w}return v},ex=()=>{let v=term();while(tk[i]==="+"||tk[i]==="-"){const o=tk[i++],w=term();v=o==="+"?v+w:v-w}return v},r=ex();return i===tk.length&&isFinite(r)?r:null}
function cxDraw(){const d=$("cxd");if(!d)return;const r=cxEval(CX);d.innerHTML=`<div style="font-size:1.3rem;font-weight:700;min-height:1.8rem;text-align:end;word-break:break-all">${esc(show(CX)||"0")}</div><div style="color:var(--mut);min-height:1.3rem;text-align:end">${r!=null&&/[+\-*\/]/.test(CX.replace(/^-/,""))?"= "+esc(String(r2(r)).replace(".",",")):""}</div>`}
function cxToggle(){const p=$("excalc");if(!p)return;if(p.style.display!=="none"){p.style.display="none";return}
 const k=["7","8","9","/","4","5","6","*","1","2","3","-","0",",","⌫","+"];CX=String(($("ee2")||{}).value||"").replace(",",".").trim();
 p.innerHTML=`<div class="card" style="margin:.5rem 1rem"><div id="cxd"></div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:.4rem;margin-top:.4rem">${k.map(x=>`<button type="button" class="btn alt" style="margin:0;min-height:3rem;padding:0;font-size:1.25rem" onclick="cxKey('${x}')">${x==="/"?"÷":x==="*"?"×":x}</button>`).join("")}<button type="button" class="btn alt" style="margin:0;min-height:3rem;padding:0;font-size:1.1rem" onclick="cxKey('C')">C</button><button type="button" class="btn" style="margin:0;min-height:3rem;padding:0;grid-column:span 3;font-size:1rem" onclick="cxKey('OK')">${esc(t("cx_use"))}</button></div></div>`;p.style.display="";cxDraw()}
function cxKey(k){if(k==="C")CX="";else if(k==="⌫")CX=CX.slice(0,-1);else if(k==="OK"){const r=cxEval(CX);if(r!=null&&r>0){const a=$("ee2");if(a){a.value=String(r2(r));a.dispatchEvent(new Event("input"))}$("excalc").style.display="none";return}}
 else if(/^[+\-*\/]$/.test(k)){if(!CX&&k!=="-")return;if(/[+\-*\/]$/.test(CX))CX=CX.slice(0,-1);CX+=k}else CX+=k==="," ?".":k;
 cxDraw()}
function cvOpen(){const tr=TR(),f=(tr&&tr.cur)||ST.set.dcur||"EUR",o=ST.set.dcur&&ST.set.dcur!==f?ST.set.dcur:(ST.set.dcur2||(f==="EUR"?"USD":"EUR"));
 sheet(`<h3>${esc(t("cx_conv_t"))}</h3>${curOpts()}<label class="lbl">${esc(t("cx_amt"))}</label><input class="in" id="cvA" type="text" inputmode="decimal" value="1" oninput="cvUpd()"><label class="lbl">${esc(t("cx_from"))}</label><input class="in" id="cvF" list="curl" value="${esc(f)}" oninput="cvUpd()" autocapitalize="characters"><div class="adrow" id="cvFc" style="margin:.4rem 1rem 0"></div><label class="lbl">${esc(t("cx_to"))}</label><input class="in" id="cvT" list="curl" value="${esc(o)}" oninput="cvUpd()" autocapitalize="characters"><div class="adrow" id="cvTc" style="margin:.4rem 1rem 0"></div><button type="button" class="btn alt" onclick="cvSwap()">${esc(t("cx_swap"))}</button><div class="card"><div id="cvR" style="font-size:1.6rem;font-weight:800"></div><small id="cvQ" style="color:var(--mut)"></small></div><button class="btn alt" onclick="closeSheet()">${esc(t("pp_done"))}</button>`);cvUpd()}
function cvUpd(){const tr=TR(),a=num($("cvA").value),f=$("cvF").value.trim().toUpperCase(),g=$("cvT").value.trim().toUpperCase(),R=$("cvR"),Q=$("cvQ");
 const tg=tagged(tr||{cur:""}),fc=$("cvFc"),tc=$("cvTc");if(fc)fc.innerHTML=chips(tg,f,"cvSet1");if(tc)tc.innerHTML=chips(tg,g,"cvSet2");
 if(!okCur(f)||!okCur(g)){R.textContent="";Q.textContent="";return}
 const v=cv(a||0,f,g),q=rate(f,g);if(v==null){R.textContent="—";Q.textContent=t("cx_none");return}R.textContent=a>0?fmt(v,g):"";Q.textContent=q!=null?t("cx_rate",{a:f,b:g,x:String(Math.round(q*10000)/10000).replace(".",",")}):""}
function cvSet1(c){$("cvF").value=c;cvUpd()}function cvSet2(c){$("cvT").value=c;cvUpd()}
function cvSwap(){const a=$("cvF"),b=$("cvT"),x=a.value;a.value=b.value;b.value=x;cvUpd()}
const btn=()=>`<button type="button" class="btn alt" onclick="cvOpen()">${esc(t("cx_conv"))}</button>`;
["exp","budget"].forEach(k=>{const m=MOD[k];if(m){const v=m.view;m.view=function(tr){return v.apply(this,arguments)+btn()}}});
Object.assign(window,{bxSet,bxUpd,cxCur,cxToggle,cxKey,cvOpen,cvUpd,cvSet1,cvSet2,cvSwap,bdSyncTrip:bdSync,cxEval,cxLine})})();
