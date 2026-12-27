const TEAM_V="2026-12-27-m";
const TM_MAX=8;
function tmKey(){return"voy-me-"+(typeof AT!=="undefined"?AT:"t0")}
function tmMe(){return localStorage.getItem(tmKey())}
function xSet(){const c=xcfg(),g=parseFloat(nv("sg").replace(",","."));c.b=nv("sb");c.g=g>0?g:0;
 const el=document.getElementById("sn");let ns=el?el.value.split("\n").map(x=>x.trim()).filter(Boolean).slice(0,TM_MAX):c.p;if(!ns.length)ns=["Moi"];c.p=ns;
 const me=document.getElementById("sm");if(me&&me.value!=="")localStorage.setItem(tmKey(),me.value);
 const k1=nv("k1"),k2=nv("k2");if(k2){c.k=c.k||[];if(!xcats().some(x=>x[1]===k2))c.k.push([k1||"🏷",k2,"#"+["0ea5e9","f43f5e","84cc16","a855f7","eab308"][c.k.length%5]])}
 save();BX.stage="main";BX.err="";xView()}
const _xv=xView;xView=function(){_xv();if(BX.stage!=="set")return;const c=xcfg(),s1=document.getElementById("s1"),s2=document.getElementById("s2"),sp=document.getElementById("sp");if(!s1||!s2||!sp)return;
 const lb=sp.previousElementSibling;if(lb)lb.textContent="Voyageurs (un prénom par ligne, jusqu'à "+TM_MAX+")";
 sp.remove();s2.remove();s1.outerHTML=`<textarea id="sn" style="min-height:90px">${esc(c.p.join("\n"))}</textarea><label class="l">Je suis (sur ce téléphone)</label><select class="t" id="sm">${c.p.map((n,i)=>`<option value="${i}" ${String(i)===tmMe()?"selected":""}>${esc(n)}</option>`).join("")}</select>`};
const _fe=fedit;fedit=function(i,k){_fe(i,k);const c=xcfg();if(c.p.length<2)return;const p=document.getElementById("edpop"),it=items(i)[k];if(!p||!it)return;const w=it.w||[],bt=p.querySelector("button.btn");
 if(bt)bt.insertAdjacentHTML("beforebegin",`<label class="l">Qui participe ? (rien coché = tout le monde)</label><div class="tmw">${c.p.map((n,j)=>`<label class="tmc"><input type="checkbox" class="tmk" value="${j}" ${w.includes(j)?"checked":""}>${esc(n)}</label>`).join("")}</div>`)};
const _fsv=fsave;fsave=function(i,k){const ck=[...document.querySelectorAll("#edpop .tmk")],has=ck.length>0,sel=ck.filter(x=>x.checked).map(x=>+x.value);_fsv(i,k);
 if(has&&!document.getElementById("edpop")){const l=mutItems(i);if(l[k]){if(sel.length&&sel.length<xcfg().p.length)l[k].w=sel;else delete l[k].w;save();render(true)}}};
function tmWho(o,c){return(o.w||[]).map(j=>c.p[j]).filter(Boolean).join(", ")}
function openMine(){const c=xcfg(),i=proToday();let me=tmMe();if(c.p.length>1&&me===null){tmAsk();return}
 const m=me===null?0:+me,l=items(i).map((o,k)=>({o,k})),mine=l.filter(x=>!x.o.w||!x.o.w.length||x.o.w.includes(m)),oth=l.filter(x=>x.o.w&&x.o.w.length&&!x.o.w.includes(m));
 let h=`<b>👤 Ma journée · ${esc(c.p[m]||"Moi")}</b><p class="plan">J${i+1} · ${esc(lab(dt(i)))} · ${esc(D[i].t||"")}</p>`;
 h+=mine.length?mine.map(x=>`<button class="xe" onclick="prTick(${i},${x.k})"><span class="xi" style="background:${x.o.ok?"#22c55e":"#cbd5e1"}">${x.o.ok?"✓":""}</span><span class="xn">${x.o.time?esc(x.o.time)+" · ":""}${esc(x.o.t)}${x.o.w&&x.o.w.length?`<small>avec ${esc(tmWho(x.o,c))}</small>`:""}</span></button>`).join(""):`<p class="plan">Rien de prévu pour vous aujourd'hui.</p>`;
 if(oth.length)h+=`<p class="plan"><b>Sans vous</b></p>`+oth.map(x=>`<div class="xr"><span class="xn" style="color:#94a3b8">${x.o.time?esc(x.o.time)+" · ":""}${esc(x.o.t)}<small>${esc(tmWho(x.o,c))}</small></span></div>`).join("");
 if(c.p.length>1)h+=`<button class="btn alt" onclick="tmAsk()">Changer de personne</button>`;
 prShow(h+prBack())}
function prTick(i,k){ftoggle(i,k);openMine()}
function tmAsk(){const c=xcfg();prShow(`<b>Qui êtes-vous ?</b><p class="plan">Pour afficher votre journée. Réglage propre à ce téléphone.</p>`+c.p.map((n,j)=>`<button class="btn alt" onclick="tmSet(${j})">${esc(n)}</button>`).join("")+prBack())}
function tmSet(j){localStorage.setItem(tmKey(),String(j));openMine()}
const _op=openPro;openPro=function(){_op();const g=document.querySelector("#prbox .prg");if(g)g.insertAdjacentHTML("afterbegin",`<button onclick="openMine()">👤<span>Ma journée</span></button>`)};
if(typeof MODS!=="undefined")MODS.push(["team.js","TEAM_V",()=>TEAM_V]);
(function(){const s=document.createElement("style");s.textContent=`.tmw{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}.tmc{display:flex;align-items:center;gap:6px;padding:6px 10px;border:1px solid #cbd5e1;border-radius:99px;font-size:13px;background:#fff}`;document.head.appendChild(s)})();
