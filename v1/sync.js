/* Voyage 0.7 - synchronisation avec fusion étape par étape entre téléphones (Firebase Realtime Database). Langue, devise et navigation ne sont jamais synchronisées. */
addStrings({
fr:{sy_t:"Synchronisation",sy_off:"Désactivée",sy_on:"Connectée",sy_conn:"Connexion…",sy_offline:"Hors ligne",sy_denied:"Accès refusé par la base",sy_note:"Programme, listes, réservations et billets sont partagés en direct entre vos téléphones. Votre langue, votre devise d'affichage et votre navigation restent propres à chaque téléphone.",sy_create:"Créer la synchro",sy_url:"Adresse de la base Firebase",sy_invite:"Inviter un téléphone",sy_join:"Rejoindre avec un lien d'invitation",sy_join_ph:"Collez le lien reçu",sy_join_b:"Rejoindre",sy_stop:"Désactiver sur ce téléphone",sy_copied:"Lien copié : envoyez-le en privé",sy_bad:"Adresse ou lien invalide.",sy_stop_q:"Désactiver la synchro sur ce téléphone ? Vos données restent ici.",sy_join_q:"Rejoindre la synchronisation ? En cas de différence, les données de l'autre téléphone sont prioritaires.",sy_rules:"Règles à publier dans Firebase (onglet Règles)"},
en:{sy_t:"Sync",sy_off:"Off",sy_on:"Connected",sy_conn:"Connecting…",sy_offline:"Offline",sy_denied:"Access denied by the database",sy_note:"Itinerary, lists, bookings and tickets are shared live between your phones. Your language, display currency and navigation stay on each phone.",sy_create:"Create sync",sy_url:"Firebase database address",sy_invite:"Invite a phone",sy_join:"Join with an invitation link",sy_join_ph:"Paste the link you received",sy_join_b:"Join",sy_stop:"Turn off on this phone",sy_copied:"Link copied: send it privately",sy_bad:"Invalid address or link.",sy_stop_q:"Turn off sync on this phone? Your data stays here.",sy_join_q:"Join the sync? If data differs, the other phone's data wins.",sy_rules:"Rules to publish in Firebase (Rules tab)"}});
const SY={on:false,ready:false,url:"",code:"",root:"",froot:"",st:"sy_off",es:null};
let SYN=LS.get("sy-base",{}),PEND={},PTS={},TSY=LS.get("sy-ts",{}),PT=null,REND=false,BT=null;
function baseSave(){if(BT)return;BT=setTimeout(()=>{BT=null;try{LS.set("sy-base",SYN);LS.set("sy-ts",TSY)}catch(e){}},800)}
const jeq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),isObj=x=>x&&typeof x==="object"&&!Array.isArray(x),idArr=a=>Array.isArray(a)&&a.every(x=>isObj(x)&&x.id!=null);
function mergeArr(b,l,r){const bm=new Map(b.map(x=>[x.id,x])),lm=new Map(l.map(x=>[x.id,x])),rm=new Map(r.map(x=>[x.id,x])),out=[],seen=new Set(),ra=r.filter(x=>bm.has(x.id)),ba=b.filter(x=>rm.has(x.id)),moved=ra.length!==ba.length||ra.some((x,i)=>x.id!==ba[i].id);
 (moved?[r,l]:[l,r]).forEach(list=>list.forEach(x=>{const id=x.id;if(seen.has(id))return;seen.add(id);const B=bm.get(id),L=lm.get(id),R=rm.get(id);
  if(L&&R)out.push(mergeVal(B,L,R));else if(L){if(!(B&&jeq(B,L)))out.push(L)}else if(R){if(!(B&&jeq(B,R)))out.push(R)}}));return out}
function mergeVal(b,l,r){if(jeq(l,r))return l;if(b!==undefined){if(jeq(l,b))return r;if(jeq(r,b))return l}
 if(isObj(l)&&isObj(r)){const o={},bb=isObj(b)?b:{};new Set([...Object.keys(l),...Object.keys(r)]).forEach(k=>{const iL=k in l,iR=k in r;let v;
  if(iL&&iR)v=mergeVal(bb[k],l[k],r[k]);else if(iL)v=(k in bb&&jeq(bb[k],l[k]))?undefined:l[k];else v=(k in bb&&jeq(bb[k],r[k]))?undefined:r[k];if(v!==undefined)o[k]=v});return o}
 if(idArr(l)&&idArr(r)&&(b===undefined||idArr(b)))return mergeArr(b||[],l,r);return l}
const SYC=()=>LS.get("sy-cfg",null);
const b64=u=>{let s="";for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)};
const ub64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function sha(s){const h=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return[...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,"0")).join("").slice(0,32)}
async function ckey(){const e=new TextEncoder(),m=await crypto.subtle.importKey("raw",e.encode(SY.code),"PBKDF2",false,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt:e.encode("voyage-v1"),iterations:100000,hash:"SHA-256"},m,{name:"AES-GCM",length:256},false,["encrypt","decrypt"])}
async function encB(u8){const k=await ckey(),iv=crypto.getRandomValues(new Uint8Array(12)),ct=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},k,u8));return b64(iv)+"."+b64(ct)}
async function decB(s){const p=s.split("."),k=await ckey();return new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:ub64(p[0])},k,ub64(p[1])))}
function stat(k){SY.st=k;const e=$("sy-st");if(e)e.textContent=t(k)}
const UP={r:"res",p:"pack",k:"todo",t:"tix",e:"exp",b:"bud"};
function units(){const u={},ex=Object.values(UP).concat(["days"]);ST.trips.forEach(tr=>{const m={};for(const k in tr)if(!ex.includes(k))m[k]=tr[k];u["m_"+tr.id]=m;tr.days.forEach((d,i)=>u["d_"+tr.id+"_"+i]=d);for(const c in UP)if(tr[UP[c]])u[c+"_"+tr.id]=tr[UP[c]]});ST.dead.forEach(id=>u["m_"+id]={del:1});return u}
function syncDirty(){if(!SY.on)return;const u=units();for(const k in u){const v=JSON.stringify(u[k]);if(SYN[k]!==v){if(PEND[k]!==v)PTS[k]=Date.now();PEND[k]=v}else if(PEND[k]!==undefined)delete PEND[k]}if(SY.ready)schedule()}
HK.save.push(syncDirty);
function schedule(){if(PT)return;PT=setTimeout(()=>{PT=null;flush()},500)}
async function flush(){if(!SY.ready||!navigator.onLine)return;for(const k of Object.keys(PEND)){
 try{const g=await fetch(SY.root+"/"+k+".json");if(g.ok){const rr=await g.json();if(rr&&typeof rr.v==="string"){if(rr.v===PEND[k]){SYN[k]=rr.v;TSY[k]=Math.max(TSY[k]||0,rr.ts||0);delete PEND[k];baseSave();continue}if(rr.v!==SYN[k]&&applyR(k,rr)){saveLocal();afterRemote()}}}}catch(e){stat("sy_offline");return}
 const v=PEND[k];if(v===undefined)continue;const ts=Math.max(PTS[k]||0,(TSY[k]||0)+1);
 try{const r=await fetch(SY.root+"/"+k+".json",{method:"PUT",body:JSON.stringify({ts,v})});if(!r.ok)throw 0;if(PEND[k]===v)delete PEND[k];SYN[k]=v;TSY[k]=ts;baseSave()}catch(e){stat("sy_offline");return}}if(typeof tixSync==="function")tixSync()}
function parseU(x){try{return JSON.parse(x)}catch(e){return undefined}}
function install(k,u){const m=k.match(/^([a-z])_(t[a-z0-9]+)(?:_(\d+))?$/);if(!m)return false;const ty=m[1],id=m[2],ix=m[3];let tr=ST.trips.find(x=>x.id===id);
 if(ty==="m"){if(u&&u.del){ST.trips=ST.trips.filter(x=>x.id!==id);if(!ST.dead.includes(id))ST.dead.push(id)}else if(!ST.dead.includes(id)){if(!tr){tr=Object.assign({days:[]},u);ST.trips.push(tr)}else Object.assign(tr,u);adjust(tr)}}
 else{if(!tr)return false;if(ty==="d"){adjust(tr);tr.days[+ix]=u}else if(UP[ty])tr[UP[ty]]=u;else return false}return true}
function applyR(k,o){if(!o||typeof o.v!=="string"||typeof o.ts!=="number")return false;
 if(o.v===SYN[k]){TSY[k]=Math.max(TSY[k]||0,o.ts);return false}
 const rem=parseU(o.v);if(rem===undefined)return false;
 if(PEND[k]!==undefined){const loc=parseU(PEND[k]),base=SYN[k]!==undefined?parseU(SYN[k]):undefined;
  const mg=base===undefined?((PTS[k]||0)>=o.ts?loc:rem):mergeVal(base,loc,rem),mv=JSON.stringify(mg);
  SYN[k]=o.v;TSY[k]=Math.max(TSY[k]||0,o.ts);if(mv===o.v)delete PEND[k];else{PEND[k]=mv;PTS[k]=Date.now()}
  const ok=install(k,mg);baseSave();return ok}
 if(SYN[k]===undefined&&(TSY[k]||0)>=o.ts)return false;
 if(!install(k,rem))return false;SYN[k]=o.v;TSY[k]=Math.max(TSY[k]||0,o.ts);baseSave();return true}
function afterRemote(){const a=document.activeElement;if((a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))||$("sheet").classList.contains("on")){REND=true;return}render()}
document.addEventListener("focusout",()=>{if(REND)setTimeout(()=>{if(REND&&!$("sheet").classList.contains("on")){REND=false;render()}},400)});
window.addEventListener("online",()=>{if(SY.on)flush()});
async function onEv(ev){let ch=false;const p=ev.path||"/";
 if(p==="/"){const rem=ev.data||{};Object.keys(rem).sort((a,b)=>(a[0]==="m"?0:1)-(b[0]==="m"?0:1)).forEach(k=>{if(applyR(k,rem[k]))ch=true});
  if(!SY.ready){const u=units();for(const k in u){const v=JSON.stringify(u[k]);if(rem[k]&&rem[k].v===v){SYN[k]=v;delete PEND[k];TSY[k]=Math.max(TSY[k]||0,rem[k].ts||0)}if(SYN[k]!==v){PTS[k]=PTS[k]||Date.now();PEND[k]=v}}SY.ready=true}
  stat("sy_on");flush()}
 else{const parts=p.split("/").filter(Boolean),k=parts[0];if(parts.length===1)ch=applyR(k,ev.data);else{try{ch=applyR(k,await(await fetch(SY.root+"/"+k+".json")).json())}catch(e){}}}
 if(ch){saveLocal();afterRemote();if(typeof tixSync==="function")tixSync()}}
async function syncStart(){const c=SYC();if(!c)return;if(SY.es){SY.es.close();SY.es=null}
 {const u0=units();for(const k in u0){const v=JSON.stringify(u0[k]);if(SYN[k]!==undefined&&SYN[k]!==v){PEND[k]=v;PTS[k]=PTS[k]||Date.now()}}}
 SY.on=true;SY.ready=false;SY.url=c.u.replace(/\/+$/,"");SY.code=c.c;SY.root=SY.url+"/r/"+await sha(c.c);SY.froot=SY.url+"/r/"+await sha(c.c+"|f");stat("sy_conn");
 const es=new EventSource(SY.root+".json");SY.es=es;es.addEventListener("put",e=>{try{onEv(JSON.parse(e.data))}catch(x){}});es.addEventListener("patch",e=>{try{onEv(JSON.parse(e.data))}catch(x){}});
 es.addEventListener("cancel",()=>stat("sy_denied"));es.onopen=()=>stat("sy_on");es.onerror=()=>stat("sy_conn")}
const RULES='{"rules":{"r":{"$room":{".read":true,".write":true}}}}';
const DEFURL="https://voyage-allemagne-default-rtdb.europe-west1.firebasedatabase.app";
function syHtml(){const c=SYC();let h=`<label class="lbl">${t("sy_t")} · <span id="sy-st">${t(c?SY.st:"sy_off")}</span></label><p class="note">${t("sy_note")}</p>`;
 if(c)h+=`<button class="btn alt" onclick="syInvite()">${t("sy_invite")}</button><button class="btn dng" onclick="syStop()">${t("sy_stop")}</button>`;
 else h+=`<label class="lbl">${t("sy_url")}</label><input class="in" id="syu" value="${DEFURL}"><button class="btn" onclick="syCreate()">${t("sy_create")}</button><label class="lbl">${t("sy_join")}</label><input class="in" id="syj" placeholder="${esc(t("sy_join_ph"))}"><button class="btn alt" onclick="syJoinPaste()">${t("sy_join_b")}</button><details style="margin:8px 16px"><summary style="font-size:12px;color:var(--mut)">${t("sy_rules")}</summary><pre style="white-space:pre-wrap;word-break:break-all;background:#fff;padding:8px;border-radius:8px;font-size:11px">${esc(RULES)}</pre></details>`;
 return h}
HK.set.push(syHtml);
async function syCreate(){const u=$("syu").value.trim().replace(/\/+$/,"");if(!/^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)*\.(firebaseio\.com|firebasedatabase\.app)$/i.test(u)){toast(t("sy_bad"));return}
 try{const r=await fetch(u+"/r/_test.json",{method:"PUT",body:"1"});if(!r.ok)throw 0;await fetch(u+"/r/_test.json",{method:"DELETE"})}catch(e){toast(t("sy_denied"));return}
 const a=crypto.getRandomValues(new Uint8Array(20)),code=[...a].map(x=>"abcdefghjkmnpqrstuvwxyz23456789"[x%31]).join("");
 LS.set("sy-cfg",{u,c:code});TSY={};LS.set("sy-ts",TSY);SYN={};PEND={};LS.set("sy-base",{});await syncStart();syncDirty();render()}
async function syInvite(){const c=SYC(),link=location.origin+location.pathname+"#s="+encodeURIComponent(btoa(JSON.stringify({u:c.u,c:c.c})));
 if(navigator.share){try{await navigator.share({title:t("app"),url:link});return}catch(e){}}
 if(navigator.clipboard){try{await navigator.clipboard.writeText(link);toast(t("sy_copied"));return}catch(e){}}prompt(t("sy_copied"),link)}
function syStop(){if(!confirm(t("sy_stop_q")))return;if(SY.es)SY.es.close();SY.es=null;SY.on=false;SY.ready=false;LS.set("sy-cfg",null);stat("sy_off");render()}
function syJoin(tok){let o;try{o=JSON.parse(atob(decodeURIComponent(tok)))}catch(e){return false}if(!o||!o.u||!o.c)return false;const c=SYC();if(c&&c.c===o.c)return false;if(!confirm(t("sy_join_q")))return false;
 LS.set("sy-cfg",{u:o.u,c:o.c});TSY={};LS.set("sy-ts",TSY);SYN={};PEND={};LS.set("sy-base",{});syncStart();return true}
function syJoinPaste(){const v=($("syj").value||"").trim(),m=v.match(/#s=([^\s]+)/),tok=m?m[1]:v;if(!tok||!syJoin(tok)){toast(t("sy_bad"));return}render()}
HK.boot.push(()=>{const m=location.hash.match(/^#s=(.+)$/);if(m){history.replaceState(null,"",location.pathname+location.search);syJoin(m[1])}else syncStart()});
