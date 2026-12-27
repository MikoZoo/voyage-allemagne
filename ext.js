const EXT_V="2026-12-27-e";
let DB=[],ORD=[],OPEN={},TD=null,NOCLK=0,TXB=false,TXU="",FR="",FRC="",CKEY=null,CKC="";
const TXF={},TXN={};
const IDBP=new Promise((ok,ko)=>{try{const r=indexedDB.open("voy-files",1);r.onupgradeneeded=()=>r.result.createObjectStore("b");r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)}catch(e){ko(e)}});
function idb(m,k,v){return IDBP.then(db=>new Promise((ok,ko)=>{const s=db.transaction("b",m==="get"?"readonly":"readwrite").objectStore("b");const q=m==="get"?s.get(k):m==="put"?s.put(v,k):s.delete(k);q.onsuccess=()=>ok(q.result);q.onerror=()=>ko(q.error)}))}
function ordFix(){const n=DB.length;let o=S.ord;if(!Array.isArray(o)||o.length!==n||new Set(o).size!==n||o.some(v=>!(v>=0&&v<n))){o=DB.map((_,i)=>i);delete S.ord}ORD=o}
function applyData(j){DB=j.days;DB.forEach((x,i)=>{x.o=i});META=j;const p=j.start.split("-");START=new Date(+p[0],+p[1]-1,+p[2]);ordFix();D=ORD.map(k=>DB[k]);buildLM()}
function unitKeys(){const k=[];D.forEach((x,i)=>{if(S[i]&&(Object.keys(S[i]).length||TS["d"+i]))k.push("d"+i)});if(S.pack)k.push("pack");if(S.todo)k.push("todo");if(S.ord)k.push("ord");for(const id in(S.tix||{}))k.push("k_"+id);return k}
function unitGet(k){if(k==="pack")return S.pack;if(k==="todo")return S.todo;if(k==="ord")return S.ord;if(k.slice(0,2)==="k_")return S.tix[k.slice(2)];const o=Object.assign({},S[+k.slice(1)]);delete o.av;return o}
function unitSet(k,o){if(k==="pack")S.pack=o;else if(k==="todo")S.todo=o;else if(k==="ord"){S.ord=o;ordFix();D=ORD.map(q=>DB[q]);buildLM()}else if(k.slice(0,2)==="k_"){S.tix=S.tix||{};S.tix[k.slice(2)]=o;setTimeout(tixSync,80)}else{const i=+k.slice(1);const av=S[i]&&S[i].av;S[i]=o;if(av&&(o.alts||[]).some(a=>a.id===av))S[i].av=av}}
function applyRemote(k,o){if(!o||typeof o.v!=="string"||typeof o.ts!=="number")return false;if((TS[k]||0)>=o.ts)return false;if(PEND[k]&&(PTS[k]||0)>=o.ts)return false;
 if(k==="key"){TS.key=o.ts;saveTS();decKey(o.v).then(c=>{if(c&&c.key)localStorage.setItem("voy-ai",JSON.stringify(c))});return false}
 if(!/^(d\d+|pack|todo|ord|k_[a-z0-9]+)$/.test(k))return false;
 let u;try{u=JSON.parse(o.v)}catch(e){return false}
 unitSet(k,u);SYN[k]=o.v;delete PEND[k];TS[k]=o.ts;saveTS();localStorage.setItem(key,JSON.stringify(S));return true}
function moveDay(a,b){const n=D.length;const arr=Array.from({length:n},(_,i)=>S[i]);const m=arr.splice(a,1)[0];arr.splice(b,0,m);arr.forEach((v,i)=>{S[i]=v===undefined?{}:v});const o=ORD.slice();const q=o.splice(a,1)[0];o.splice(b,0,q);ORD=o;S.ord=o.slice();D=ORD.map(k=>DB[k]);buildLM();cur=b;save();render();toast("Programme déplacé au jour "+(b+1))}
function todayPos(){const n=new Date();n.setHours(0,0,0,0);const i=Math.round((n-START)/864e5);return i>=0&&i<D.length?i:-1}
function baseItems(i){const x=D[i],st=S[i]||{};const out=[];x.s.forEach(s=>{const q=kk(s);if(st.del&&st.del[q])return;out.push({id:q,time:s[0],t:(st.e&&st.e[q])||s[1],q:s[2],note:s[3],c:s[4]||"",ok:!!(st.done&&st.done[q]),ia:s[5]==="ia"})});(st.x||[]).forEach((t,j)=>out.push({id:uid(),time:"",t,q:"",note:"",c:out.length?out[out.length-1].c:"",ok:!!(st.xd&&st.xd[j])}));return out}
function iaCount(i){return getPlan(i).filter(o=>o.ia).length}
function go(i){if(Date.now()<NOCLK)return;cur=i;render()}
function tabs(){const n=new Date();n.setHours(0,0,0,0);const bar=document.getElementById("tabs");
 let h=`<div class="grp"><div class="gl">Outils</div><div class="gt"><div class="tab ${cur==-1?'on':''}" onclick="go(-1)">Valise<b>🧳</b></div><div class="tab ${cur==-2?'on':''}" onclick="go(-2)">Tâches<b>📌</b></div></div></div>`;
 let lastG=null,buf="";
 D.forEach((x,i)=>{const g=x.g||x.v;if(g!==lastG){if(lastG!==null)h+=`<div class="grp"><div class="gl">${esc(lastG)}</div><div class="gt">${buf}</div></div>`;buf="";lastG=g}
  const d=dt(i),p=prog(i),all=p[1]>0&&p[0]==p[1];const ia=x.ia||iaCount(i)>0;
  buf+=`<div class="tab ${i==cur?'on':''} ${d<n?'done':''}" data-d="${i}" onclick="go(${i})">${J[d.getDay()]}<b>${d.getDate()}</b>${all?'✓':'J'+(i+1)}${ia?'<i class="iab">IA</i>':''}</div>`});
 if(lastG!==null)h+=`<div class="grp"><div class="gl">${esc(lastG)}</div><div class="gt">${buf}</div></div>`;
 bar.innerHTML=h;const t=bar.querySelector(".tab.on");
 if(t)bar.scrollLeft=t.getBoundingClientRect().left-bar.getBoundingClientRect().left+bar.scrollLeft-bar.clientWidth/2+t.clientWidth/2}
document.addEventListener("touchstart",e=>{const t=e.target.closest&&e.target.closest("#tabs .tab[data-d]");if(!t||e.touches.length!==1)return;const c=e.touches[0];
 const o={from:+t.dataset.d,to:+t.dataset.d,x:c.clientX,y:c.clientY,cx:c.clientX,on:false};
 o.tm=setTimeout(()=>{o.on=true;t.classList.add("lift");if(navigator.vibrate)navigator.vibrate(12);o.iv=setInterval(()=>{const b=document.getElementById("tabs");if(o.cx<50)b.scrollLeft-=12;else if(o.cx>innerWidth-50)b.scrollLeft+=12},30)},500);TD=o},{passive:true});
document.addEventListener("touchmove",e=>{if(!TD)return;const c=e.touches[0];
 if(!TD.on){if(Math.abs(c.clientX-TD.x)>8||Math.abs(c.clientY-TD.y)>8){clearTimeout(TD.tm);TD=null}return}
 e.preventDefault();TD.cx=c.clientX;const el=document.elementFromPoint(c.clientX,c.clientY);const t=el&&el.closest&&el.closest("#tabs .tab[data-d]");
 document.querySelectorAll("#tabs .tgt").forEach(q=>q.classList.remove("tgt"));if(t){TD.to=+t.dataset.d;if(TD.to!==TD.from)t.classList.add("tgt")}},{passive:false});
function tdEnd(){if(!TD)return;clearTimeout(TD.tm);clearInterval(TD.iv);const o=TD;TD=null;document.querySelectorAll("#tabs .lift,#tabs .tgt").forEach(q=>q.classList.remove("lift","tgt"));
 if(o.on){NOCLK=Date.now()+700;if(o.to!==o.from&&confirm("Déplacer le programme du jour "+(o.from+1)+" vers le jour "+(o.to+1)+" ?\nLes dates changent ; cases cochées, notes et hôtel suivent le programme."))moveDay(o.from,o.to)}}
["touchend","touchcancel"].forEach(ev=>document.addEventListener(ev,tdEnd));
const _aiRun=aiRun;
aiRun=async function(i,mode){if(AIB)return;const bm=new Map((mode==="main"?getPlan(i):items(i)).map(o=>[nz(o.t),o]));const nAlt=((S[i]||{}).alts||[]).length;
 await _aiRun(i,mode);const st=S[i]||{};let l=null;
 if(mode==="main"){if(st.undo)l=st.plan}else{const a=st.alts||[];if(a.length>nAlt)l=a[a.length-1].items}
 if(l){let ch=false;l.forEach(o=>{if(o.ia===undefined){const b=bm.get(nz(o.t));o.ia=b?!!b.ia:true;ch=true}});if(ch){save();render(true)}}};
function focusAI(){OPEN.ai=true;render(true);setTimeout(()=>{const e=document.getElementById("aiq");if(e){e.scrollIntoView({behavior:"smooth",block:"center"});e.focus()}},60)}
function legHtml(a,b,lm){if(!a||!b||norm(a)===norm(b)||/tape/i.test(a+" "+b))return"";const l=(typeof lm==="number")?[lm,"i"]:LM[norm(a)+">"+norm(b)];const lk=`<a target="_blank" href="${navRoute(a,b)}">Itinéraire</a>`;if(!l)return`<div class="leg"><span>🚗 Trajet</span>${lk}</div>`;return`<div class="leg"><span>🚗 ${l[1]==="f"?"":"≈ "}${fmt(l[0])}</span>${lk}</div>`}
function dsec(id,title,sum,body){return`<details class="card sc" ${OPEN[id]?"open":""} ontoggle="OPEN['${id}']=this.open"><summary><b>${title}</b><span>${sum}</span></summary><div class="sb">${body}</div></details>`}
function tixOf(o){return Object.values(S.tix||{}).filter(m=>!m.x&&m.d===o)}
function stepMenu(i,k){const it=items(i)[k];if(!it)return;const z=D[i].z||D[i].v;const old=document.getElementById("smpop");if(old)old.remove();
 const p=document.createElement("div");p.className="pop";p.id="smpop";p.onclick=e=>{if(e.target===p)p.remove()};
 p.innerHTML=`<div><b>${esc(it.t)}</b>${it.q?`<a class="btn" target="_blank" href="${navPlace(it.q)}">Y aller (${navName()})</a>`:""}<a class="btn alt" target="_blank" href="${mp('restaurants '+(it.q||z))}">Restos autour</a><button class="btn alt" onclick="document.getElementById('smpop').remove();fedit(${i},${k})">Modifier</button><button class="btn alt" onclick="document.getElementById('smpop').remove();tixAddStep(${i},${k})">Ajouter un billet</button><button class="btn alt" onclick="document.getElementById('smpop').remove();fdel(${i},${k})">Supprimer</button><button class="btn alt" onclick="document.getElementById('smpop').remove()">Fermer</button></div>`;document.body.appendChild(p)}
function renderDay(){
 const cl=dayCl(cur),d=dt(cur),x=D[cur],st=S[cur]||{},prev=cur>0?(S[cur-1]||{}):{},zone=x.z||x.v,alt=curAlt(cur),list=items(cur),mainL=getPlan(cur);
 const n=new Date();n.setHours(0,0,0,0);const diff=Math.round((START-n)/864e5),last=dt(D.length-1);
 document.getElementById("sub").textContent=lab(dt(0))+" → "+lab(last)+" · "+D.length+" jours"+(META.updated?" · données du "+META.updated.split("-").reverse().join("/"):"");
 let h="";
 if(diff>0)h+=`<div class="banner">Départ dans <b>${diff}</b> jour${diff>1?'s':''}.</div>`;
 const nia=mainL.filter(o=>o.ia).length;
 if(x.p||x.ia||nia){const t=[];if(x.ia)t.push("<b>IA</b> Journée organisée par l'assistant : à valider, rien n'est réservé.");else if(nia)t.push("<b>IA</b> "+nia+" suggestion"+(nia>1?"s":"")+" de l'assistant dans cette journée.");if(x.p)t.push("Jour provisoire : dates non fixées.");h+=`<div class="banner ${x.ia||nia?'ib':''}">${t.join("<br>")}</div>`}
 const ns=[];if(x.n)ns.push("Nuit : "+esc(x.n)+(st.h?" · "+esc(st.h):""));if(x.n&&st.hi)ns.push("arrivée max "+esc(st.hi));if(x.n&&!st.hi)ns.push("arrivée max à renseigner");if(prev.ho)ns.push("départ de l'hôtel avant "+esc(prev.ho));
 if(ns.length)h+=`<div class="night">${ns.join(" · ")}</div>`;
 const tk=tixOf(x.o);if(tk.length)h+=`<button class="btn alt tkb" onclick="openTix(${x.o})">🎟 ${tk.length} billet${tk.length>1?'s':''} pour ce jour</button>`;
 if(cur===todayPos()){const k=list.findIndex(o=>!o.ok);if(k>=0){const o=list[k];h+=`<div class="nx"><small>Prochaine étape</small><b>${o.time?esc(o.time)+" · ":""}${esc(o.t)}</b>${o.q?`<a class="btn" target="_blank" href="${navPlace(o.q)}">Y aller (${navName()})</a>`:""}</div>`}}
 h+=`<div id="wx" class="plan" style="margin:0 2px 8px"></div>`;
 h+=`<div class="vars"><button class="pill ${!alt?'on':''}" onclick="setav(${cur},null)">Principal</button>`+(st.alts||[]).map(a=>`<button class="pill alt ${alt&&alt.id===a.id?'on':''}" onclick="setav(${cur},'${a.id}')">${esc(a.name)}</button>`).join("")+`<button class="pill plus" onclick="focusAI()">+ IA</button></div>`;
 const p=progOf(list);
 h+=`<div class="card ${alt?'alt':''}"><div class="dh"><div><div class="dn">Jour ${cur+1} · ${lab(d)}</div><div class="dt">${esc(x.t)}</div></div><div class="pg">${p[0]}/${p[1]}</div></div>`;
 if(alt){h+=`<div class="altbar"><b>Variante IA : ${esc(alt.name)}</b>${alt.summary?`<div>${esc(alt.summary)}</div>`:""}<div class="ab"><button class="mini" onclick="promote(${cur})">Utiliser comme plan principal</button><button class="mini" onclick="delalt(${cur})">Supprimer</button></div></div>`;h+=cmpHtml("Plan principal (réduit)",mainL,alt.items)}
 else if(st.undo){h+=cmpHtml("Avant la modification IA (réduit)",st.undo,mainL)}
 let lastC=null,si=-1;
 list.forEach((it,k)=>{const c=it.c||"";
  if(lastC===null||c!==lastC){si++;
   if(si===0){const o=x.r?x.r[0]:(cur>0?D[cur-1].n:"");h+=legHtml(o,c||zone,it.lm)}else h+=legHtml(lastC,c,it.lm);
   if(c)h+=`<div class="sec">${esc(c)}</div>`;lastC=c}
  const sb=alt?stOf(it,mainL):(st.undo?stOf(it,st.undo):"kept");
  const bd=sb==="new"?'<span class="bd n">nouveau</span>':(sb==="mod"?'<span class="bd m">modifié</span>':"");
  h+=`<div class="stp ${it.ok?'ok':''}" data-k="${k}"><input type="checkbox" ${it.ok?'checked':''} onchange="ftoggle(${cur},${k})"><div class="tx"><div>${it.time?`<b class="tm">${esc(it.time)}</b> `:""}${esc(it.t)}${bd}${it.ia?'<span class="bd ia">IA</span>':''}<span class="ws" id="ws${k}"></span></div>${it.note?`<div class="nt">${esc(it.note)}</div>`:""}</div>${it.q?`<a class="pin" target="_blank" href="${navPlace(it.q)}">📍</a>`:""}<button class="more" onclick="stepMenu(${cur},${k})">⋯</button><div class="grip" onpointerdown="gStart(event)">⠿</div></div>`});
 h+=`<button class="btn alt" onclick="fadd(${cur})">+ Ajouter une étape</button>`;
 if(x.r)h+=`<a class="btn" target="_blank" href="${navRoute(x.r[0],x.r[x.r.length-1])}">Itinéraire du jour</a>`;
 if(!alt&&st.plan)h+=`<button class="mini" onclick="freset(${cur})">Revenir au programme d'origine</button>`;
 h+=`</div>`;
 const nd=cl.filter(o=>o.ok).length;
 h+=dsec("h","Hébergement de la nuit",esc((st.h||"à renseigner").slice(0,40)),`<label class="l">Hôtel / logement (nom et adresse)</label><input class="t" value="${(st.h||'').replace(/"/g,'&quot;')}" onchange="setr(${cur},'h',this.value)" placeholder="Nom et adresse"><label class="l">Arrivée maximum (check-in jusqu'à)</label><input class="t" type="time" value="${st.hi||''}" onchange="setr(${cur},'hi',this.value)"><label class="l">Départ maximum le lendemain (check-out avant)</label><input class="t" type="time" value="${st.ho||''}" onchange="setr(${cur},'ho',this.value)"><label class="l">Réservations (resto, visites)</label><textarea oninput="setf(${cur},'rs',this.value)" placeholder="Heure, lieu, confirmation...">${esc(st.rs||"")}</textarea>${st.h?`<a class="btn alt" target="_blank" href="${navPlace(st.h)}">Aller à l'hôtel (${navName()})</a>`:""}`);
 h+=dsec("ai","Assistant IA","",`<label class="l" style="margin-top:0">Ce que je veux faire, ce que je ne peux pas faire (météo, fatigue, budget, lieu fermé…)</label><textarea id="aiq" oninput="setf(${cur},'ask',this.value)" placeholder="Ex : il neige, pas de randonnée ; je veux un musée et un bon resto ; pas plus d'1 h de route">${esc(st.ask||"")}</textarea><label class="l" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="aiwx" checked style="width:18px;height:18px"> Inclure la météo du jour si elle est disponible</label>${aiBtn(cur,'alt','Créer une variante','')}${aiBtn(cur,'main','Modifier le plan principal','alt')}${st.undo?`<button class="btn alt" onclick="aiUndo(${cur})">Annuler la dernière modification du plan principal</button>`:""}<div id="aist" class="plan" style="margin-top:8px"></div><div class="chips"><a href="#" onclick="aiSettings();return false">Réglages IA</a><a href="#" onclick="pbAsk(${cur});return false">Perplexity</a></div>`);
 h+=dsec("ar","Autour : "+esc(zone),"",`<div class="grid"><a target="_blank" href="${at(zone)}">Randos</a><a target="_blank" href="${mp('balade randonnée '+zone)}">Balades</a><a target="_blank" href="${mp('bornes de recharge électrique '+zone)}">Bornes recharge</a><a target="_blank" href="${mp('station-service Tankstelle '+zone)}">Essence</a></div><div class="chips">`+["allemand","italien","pizza","burger","asiatique","végétarien","brasserie bière","boulangerie café","pas cher","gastronomique","musée","thermes spa","cinéma","centre commercial"].map(s=>`<a target="_blank" href="${mp(s+' '+zone)}">${s}</a>`).join("")+`</div>`);
 h+=dsec("cl","Checklist du jour",nd+"/"+cl.length,cl.map((o,k)=>`<div class="chk ${o.ok?'ok':''}"><label><input type="checkbox" ${o.ok?'checked':''} onchange="chk(${cur},${k})"><span>${esc(o.t)}</span></label><button class="edit" onclick="delc(${cur},${k})">🗑</button></div>`).join("")+`<button class="btn alt" onclick="addc(${cur})">+ Ajouter</button>`);
 h+=dsec("nt","Notes",esc((st.n||"").slice(0,30)),`<textarea oninput="setf(${cur},'n',this.value)" placeholder="Idées, bons plans...">${esc(st.n||"")}</textarea>`);
 document.getElementById("view").innerHTML=h;wxFill(cur);wxSteps(cur)}
function tixTypes(){return{v:"🏛 Visite / musée",t:"🚆 Transport",r:"🍽 Restaurant",p:"🅿 Parking / hôtel",o:"🎫 Autre"}}
function tixIcon(m){return({v:"🏛",t:"🚆",r:"🍽",p:"🅿",o:"🎫"})[m.ty]||"🎫"}
function openTix(only){const old=document.getElementById("tkpop");if(old)old.remove();
 const tp=todayPos(),to=tp>=0?D[tp].o:-1;let all=Object.values(S.tix||{}).filter(m=>!m.x);if(only!==undefined)all=all.filter(m=>m.d===only);
 const grp=new Map();all.forEach(m=>{const p=D.findIndex(x=>x.o===m.d);const g=m.d===to?-1:(p<0?999:p);if(!grp.has(g))grp.set(g,[]);grp.get(g).push(m)});
 const keys=[...grp.keys()].sort((a,b)=>a-b);const addO=only!==undefined?only:(to>=0?to:(D[cur]?D[cur].o:0));
 let h=`<div style="max-height:88vh;overflow:auto"><b>🎟 Billets</b><button class="btn" onclick="tixAdd(${addO})">+ Ajouter un billet</button>`;
 if(!all.length)h+=`<p class="plan">Aucun billet. Ajoutez une photo, un PDF ou un code : il apparaît sur les deux téléphones.</p>`;
 keys.forEach(g=>{const l=grp.get(g).sort((a,b)=>a.ts-b.ts);const t=g===-1?"Aujourd'hui · J"+(tp+1):(g===999?"Autre jour":"J"+(g+1)+" · "+lab(dt(g))+" · "+esc(D[g].t).slice(0,28));
  h+=`<div class="tkh ${g===-1?'now':''}">${t}</div>`+l.map(m=>{let s="";if(m.k&&!TXF[m.id])s=m.up?"⏳ téléchargement…":"⏳ envoi en cours…";else if(m.k&&!m.up)s="⏳ envoi en cours…";return`<button class="sr" onclick="tixView('${m.id}')">${tixIcon(m)} ${esc(m.t)}<small>${m.k==="pdf"?"PDF":m.k==="img"?"Image":"Code"}${m.c&&m.k?" + code":""}${s?" · "+s:""}</small></button>`}).join("")});
 h+=`<button class="btn alt" onclick="document.getElementById('tkpop').remove()">Fermer</button></div>`;
 const p=document.createElement("div");p.className="pop";p.id="tkpop";p.innerHTML=h;document.body.appendChild(p)}
function tixAddStep(i,k){tixAdd(D[i].o,items(i)[k].t)}
function tixAdd(o,title){const old=document.getElementById("tkadd");if(old)old.remove();
 const opts=D.map((x,i)=>`<option value="${x.o}" ${x.o===o?"selected":""}>J${i+1} · ${lab(dt(i))} · ${esc(x.t).slice(0,30)}</option>`).join("");
 const p=document.createElement("div");p.className="pop";p.id="tkadd";
 p.innerHTML=`<div style="max-height:90vh;overflow:auto"><b>Nouveau billet</b><label class="l">Nom du billet</label><input class="t" id="tk1" value="${esc(title||"")}" placeholder="Ex : Château de Neuschwanstein"><label class="l">Jour</label><select class="t" id="tk2">${opts}</select><label class="l">Type</label><select class="t" id="tk3">${Object.entries(tixTypes()).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select><label class="l">Photo, capture d'écran ou PDF</label><input class="t" id="tk4" type="file" accept="image/*,application/pdf"><label class="l">Code ou lien (facultatif)</label><textarea id="tk5" placeholder="Collez ici un code, un numéro de réservation ou un lien reçu par mail"></textarea><div id="tkmsg" class="plan"></div><button class="btn" id="tksv" onclick="tixSave()">Enregistrer</button><button class="btn alt" onclick="document.getElementById('tkadd').remove()">Annuler</button></div>`;document.body.appendChild(p)}
async function tixPrep(f){
 if(f.type==="application/pdf"||/\.pdf$/i.test(f.name)){if(f.size>3.5*1048576)throw new Error("PDF trop lourd (max 3,5 Mo). Envoyez plutôt une capture d'écran.");return{k:"pdf",mime:"application/pdf",buf:await f.arrayBuffer()}}
 const url=URL.createObjectURL(f);
 try{const img=await new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ko(new Error("Image illisible (format non pris en charge)"));i.src=url});
  const s=Math.min(1,1800/Math.max(img.naturalWidth,img.naturalHeight));const cv=document.createElement("canvas");cv.width=Math.round(img.naturalWidth*s);cv.height=Math.round(img.naturalHeight*s);
  const cx=cv.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(img,0,0,cv.width,cv.height);
  const bl=await new Promise(ok=>cv.toBlob(ok,"image/jpeg",0.85));if(!bl)throw new Error("Compression impossible");
  return{k:"img",mime:"image/jpeg",buf:await bl.arrayBuffer()}}finally{URL.revokeObjectURL(url)}}
async function tixSave(){
 const t=document.getElementById("tk1").value.trim(),d=+document.getElementById("tk2").value,ty=document.getElementById("tk3").value,f=document.getElementById("tk4").files[0],c=document.getElementById("tk5").value.trim(),msg=document.getElementById("tkmsg"),b=document.getElementById("tksv");
 if(!t){msg.textContent="Donnez un nom au billet.";return}
 if(!f&&!c){msg.textContent="Ajoutez un fichier ou un code.";return}
 b.disabled=true;msg.textContent="Préparation…";
 try{const id=uid();const m={id,t,d,ty,c,ts:Date.now()};
  if(f){const r=await tixPrep(f);m.k=r.k;m.mime=r.mime;m.sz=r.buf.byteLength;await idb("put",id,{mime:r.mime,buf:r.buf});TXF[id]=1}
  S.tix=S.tix||{};S.tix[id]=m;save();const p=document.getElementById("tkadd");if(p)p.remove();toast("Billet enregistré");tixSync();openTix()}
 catch(e){msg.textContent=String(e.message||e);b.disabled=false}}
async function tixView(id){const m=(S.tix||{})[id];if(!m||m.x)return;let url="",bl=null;
 if(m.k){const r=await idb("get",id);if(!r){toast(m.up?"Téléchargement en cours, réessayez dans un instant":"Le fichier n'est pas encore envoyé depuis l'autre téléphone");TXN[id]=0;tixSync();return}bl=new Blob([r.buf],{type:r.mime});url=URL.createObjectURL(bl)}
 const lnk=/^https?:\/\/\S+$/.test(m.c||"")?m.c:"";const v=document.createElement("div");v.className="tv";v.id="tkview";
 v.innerHTML=`<div class="tvh"><b>${esc(m.t)}</b><button onclick="tixClose()">✕</button></div><div class="tvb">${m.k==="img"?`<img src="${url}">`:m.k==="pdf"?`<iframe src="${url}"></iframe>`:""}${m.c?`<div class="tvc">${esc(m.c)}</div>`:""}</div><div class="tvf">${lnk?`<a class="btn" target="_blank" href="${esc(lnk)}">Ouvrir le lien</a>`:""}${m.c?`<button class="btn alt" onclick="tixCopy('${id}')">Copier le code</button>`:""}${bl?`<button class="btn alt" onclick="tixShare('${id}')">Partager</button>`:""}<button class="btn alt" onclick="tixDel('${id}')">Supprimer</button></div>`;TXU=url;document.body.appendChild(v)}
function tixClose(){const v=document.getElementById("tkview");if(v)v.remove();if(TXU){URL.revokeObjectURL(TXU);TXU=""}}
async function tixShare(id){const m=S.tix[id],r=await idb("get",id);if(!r)return;const f=new File([r.buf],(m.t||"billet").replace(/[^\w\- ]+/g,"")+(m.k==="pdf"?".pdf":".jpg"),{type:r.mime});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:m.t})}catch(e){}}else toast("Partage non disponible")}
function tixCopy(id){const m=S.tix[id];if(navigator.clipboard)navigator.clipboard.writeText(m.c).then(()=>toast("Code copié"),()=>prompt("Code :",m.c));else prompt("Code :",m.c)}
async function tixDel(id){if(!confirm("Supprimer ce billet sur les deux téléphones ?"))return;const m=S.tix[id];S.tix[id]={id,x:1,ts:Date.now(),d:m.d};tixClose();idb("del",id).catch(()=>{});delete TXF[id];save();
 try{const fr=await froot();if(fr&&m.k)fetch(fr+"/"+id+".json",{method:"DELETE"}).catch(()=>{})}catch(e){}
 if(document.getElementById("tkpop"))openTix();render(true)}
async function froot(){if(!SYNC.on||!SYNC.url)return"";if(!FR||FRC!==SYNC.code){FR=SYNC.url+"/r/"+await sha(SYNC.code+"|files");FRC=SYNC.code}return FR}
async function getKey(){if(CKEY&&CKC===SYNC.code)return CKEY;CKEY=await ckey();CKC=SYNC.code;return CKEY}
function ab64(b){const u=new Uint8Array(b);let s="";for(let i=0;i<u.length;i+=16384)s+=String.fromCharCode.apply(null,u.subarray(i,i+16384));return btoa(s)}
function b64ab(s){const r=atob(s),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u}
async function encBuf(buf){const k=await getKey(),iv=crypto.getRandomValues(new Uint8Array(12)),ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},k,buf);return ab64(iv)+"."+ab64(ct)}
async function decBuf(s){const p=s.split("."),k=await getKey();return crypto.subtle.decrypt({name:"AES-GCM",iv:b64ab(p[0])},k,b64ab(p[1]))}
async function tixSync(){if(TXB||!SYNC.on||!SYNC.ready||!navigator.onLine)return;TXB=true;let ch=false;
 try{const fr=await froot();const tix=S.tix||{};
  for(const id in tix){const m=tix[id];
   if(m.x){if(TXF[id]){await idb("del",id);delete TXF[id]}continue}
   if(!m.k)continue;
   if(!TXF[id]){if(m.up&&(TXN[id]||0)<4){try{const r=await fetch(fr+"/"+id+".json");const v=r.ok?await r.json():null;if(!v||!v.v)throw 0;const buf=await decBuf(v.v);await idb("put",id,{mime:m.mime,buf});TXF[id]=1;ch=true}catch(e){TXN[id]=(TXN[id]||0)+1}}}
   else if(!m.up&&(TXN[id]||0)<6){try{const r=await idb("get",id);if(!r)throw 0;const enc=await encBuf(r.buf);const rs=await fetch(fr+"/"+id+".json",{method:"PUT",body:JSON.stringify({v:enc,ts:Date.now()})});if(!rs.ok)throw 0;m.up=1;ch=true;save()}catch(e){TXN[id]=(TXN[id]||0)+1}}}
 }catch(e){}finally{TXB=false}
 if(ch&&document.getElementById("tkpop"))openTix()}
function openHelp(){const p=document.createElement("div");p.className="pop";p.onclick=e=>{if(e.target===p)p.remove()};p.innerHTML=`<div><b>Astuces</b><p class="plan">• Appui long sur un jour (en haut), puis glisser : déplace son programme.<br>• Appui long sur une étape, ou saisir ⠿ : la déplacer dans la journée.<br>• ⋯ à droite d'une étape : y aller, restos, modifier, billet, supprimer.<br>• 📍 : ouvre directement la navigation.<br>• Étiquette violette IA : suggestion de l'assistant, à valider.<br>• ☰ puis Billets : photos, PDF et codes partagés entre les deux téléphones.</p><button class="btn" onclick="this.closest('.pop').remove()">Fermer</button></div>`;document.body.appendChild(p)}
function applyZoom(){document.body.style.zoom=(localStorage.getItem("voy-zoom")||"100")+"%"}
function cycZoom(){const z=localStorage.getItem("voy-zoom")||"100";const n=z==="100"?"115":z==="115"?"130":"100";localStorage.setItem("voy-zoom",n);applyZoom();toast("Taille du texte : "+n+" %")}
function openMenu(){if(document.getElementById("menu")){closeMenu();return}
 const c=syncCfg(),on=c.url&&c.code,tp=todayPos(),nt=tp>=0?tixOf(D[tp].o).length:0,na=Object.values(S.tix||{}).filter(m=>!m.x).length;
 const m=document.createElement("div");m.className="mn";m.id="menu";m.onclick=e=>{if(e.target===m)closeMenu()};
 m.innerHTML=`<div><button class="mi" onclick="closeMenu();openSearch()"><span>Rechercher une activité</span><small>🔍</small></button><button class="mi" onclick="closeMenu();openTix()"><span>🎟 Billets</span><small>${nt?nt+" aujourd'hui":na?na+" au total":"aucun"}</small></button><button class="mi" onclick="closeMenu();openSync()"><span>Synchronisation</span><small>${on?esc(SYNC.status||"inactive"):"désactivée"}</small></button><button class="mi" onclick="closeMenu();aiSettings()"><span>Réglages IA</span><small>${aiCfg().key?"clé enregistrée":"à configurer"}</small></button><button class="mi" onclick="closeMenu();openNav()"><span>Navigation par défaut</span><small>${esc(navName())}</small></button><button class="mi" onclick="closeMenu();cycZoom()"><span>Taille du texte</span><small>${localStorage.getItem("voy-zoom")||"100"} %</small></button><button class="mi" onclick="closeMenu();openHelp()"><span>Astuces</span><small>?</small></button><button class="mi" onclick="closeMenu();appUpdate(true)"><span>Mettre à jour l'application</span><small>${EXT_V}</small></button>${on?`<button class="mi" onclick="closeMenu();syncInvite()"><span>Copier le lien de synchro</span><small></small></button>`:""}</div>`;document.body.appendChild(m)}
async function extCheck(){try{if(Date.now()-(+localStorage.getItem("voy-ext-t")||0)<120000)return;const t=await(await fetch("ext.js?c="+Date.now(),{cache:"no-store"})).text();const m=t.match(/EXT_V="([^"]+)"/);if(m&&m[1]!==EXT_V&&canAuto()){localStorage.setItem("voy-ext-t",String(Date.now()));location.replace(location.pathname+"?u="+Date.now()+location.hash)}}catch(e){}}
(function(){const s=document.createElement("style");s.textContent=`.tab{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;position:relative}.tab.lift{transform:scale(1.12);box-shadow:0 6px 16px rgba(0,0,0,.35);z-index:5}.tab.tgt{outline:2px dashed #fff;outline-offset:2px}.iab{position:absolute;top:-4px;right:-3px;font:700 8px/1 system-ui;font-style:normal;background:#7c3aed;color:#fff;border-radius:6px;padding:2px 4px}.bd.ia{background:#ede9fe;color:#6d28d9}.banner.ib{background:#f5f3ff;border-color:#ddd6fe;color:#4c1d95}.nx{background:#0f766e;color:#fff;border-radius:14px;padding:12px 14px;margin-bottom:12px}.nx small{opacity:.8;display:block;font-size:12px}.nx b{display:block;font-size:17px;margin:2px 0 4px}.nx .btn{background:#fff;color:#0f766e;font-weight:600}details.sc{padding:0}details.sc>summary{list-style:none;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:14px;font-size:15px;cursor:pointer}details.sc>summary::-webkit-details-marker{display:none}details.sc>summary span{color:#64748b;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:55%}details.sc>summary:after{content:"›";color:#94a3b8;font-size:20px;transition:transform .15s}details.sc[open]>summary:after{transform:rotate(90deg)}details.sc[open]>summary{border-bottom:1px solid #f1f5f4}.sb{padding:4px 14px 14px}.tkb{margin:0 0 10px}.more{border:0;background:#f1f5f4;border-radius:8px;font-size:18px;line-height:1;padding:4px 9px;color:#475569;align-self:flex-start}.pin{align-self:flex-start;text-decoration:none;font-size:18px;padding:2px 4px}.tv{position:fixed;left:0;top:0;right:0;bottom:0;background:#fff;z-index:9999;display:flex;flex-direction:column}.tvh{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 14px;background:#0f766e;color:#fff}.tvh button{border:0;background:rgba(255,255,255,.2);color:#fff;border-radius:10px;font-size:18px;padding:4px 12px}.tvb{flex:1;overflow:auto;background:#fff;display:flex;flex-direction:column;align-items:center;padding:8px}.tvb img{max-width:100%;height:auto}.tvb iframe{width:100%;flex:1;min-height:70vh;border:0}.tvc{font:700 22px/1.4 ui-monospace,monospace;word-break:break-all;padding:16px;text-align:center}.tvf{padding:8px 12px 14px;background:#f4f6f6;max-height:45vh;overflow:auto}.tkh{font-size:12px;font-weight:700;color:#64748b;text-transform:uppercase;margin:12px 0 2px}.tkh.now{color:#0f766e}`;document.head.appendChild(s)})();
applyZoom();
if(META&&META.days)applyData(META);
IDBP.then(db=>{const q=db.transaction("b").objectStore("b").getAllKeys();q.onsuccess=()=>{q.result.forEach(k=>{TXF[k]=1})}}).catch(()=>{});
setInterval(tixSync,6000);
window.addEventListener("online",()=>setTimeout(tixSync,1500));
document.addEventListener("visibilitychange",()=>{if(!document.hidden){for(const k in TXN)delete TXN[k];setTimeout(extCheck,2500)}});
setTimeout(extCheck,4000);
render(true);
