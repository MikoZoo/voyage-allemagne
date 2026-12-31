/* 0.9.72 - 1) Au lancement, l'appli ouvre directement le voyage (en cours, sinon le dernier ouvert, sinon le prochain, sinon le plus récent) au lieu de la page « Mes voyages » ; l'option « Mes voyages » disparaît de « Au lancement, ouvrir » (la liste reste dans le menu ☰ et dans Réglages). 2) Assistant IA : une carte de progression (🔎, étapes, pourcentage, secondes) remplace « Réflexion en cours » ; la réponse est lue au fil de l'eau, donc le pourcentage suit ce qui est réellement reçu ; les durées des essais précédents servent à estimer le reste. */
addStrings({fr:{ai_p1:"Envoi de la demande…",ai_p2:"L'IA cherche et réfléchit…",ai_p2b:"Plus long que d'habitude, ça travaille encore…",ai_p3:"Rédaction de la réponse…",ai_p4:"Vérification du résultat…",ai_p5:"Terminé",ai_s:"{s} s"},en:{ai_p1:"Sending the request…",ai_p2:"The AI is searching and thinking…",ai_p2b:"Longer than usual, still working…",ai_p3:"Writing the answer…",ai_p4:"Checking the result…",ai_p5:"Done",ai_s:"{s} s"}});
(function(){
/* 1. Lancement */
const SORT=()=>ST.trips.slice().sort((a,b)=>a.start.localeCompare(b.start));
function pickTrip(){const L=SORT();if(!L.length)return null;const last=LS.get("lasttrip",null);
 return L.find(x=>status(x).k==="")||L.find(x=>x.id===last)||L.find(x=>status(x).k==="b")||L[L.length-1]}
HK.boot.push(()=>{const s=ST.set.start||"home";if(s!=="home"&&s!=="auto")return;if(V.scr!=="home"||location.search||location.hash.length>1)return;
 const tr=pickTrip();if(!tr)return;V.tid=tr.id;V.scr="trip";V.sub=null;V.pd=null;V.seg=status(tr).k===""?1:0;render()});
if(typeof PG!=="undefined"&&PG.start){PG.start=()=>{const c=(ST.set.start&&ST.set.start!=="home")?ST.set.start:"auto";return`<div class="lbl">${t("sc_t")}</div>`+[["auto","sc_auto"],["today","sc_today"],["plan","sc_plan"]].map(x=>`<label class="swr"><span class="tx"><b>${t(x[1])}</b></span><input type="radio" name="str" ${c===x[0]?"checked":""} onchange="stSet('${x[0]}')"></label>`).join("")+`<p class="note">${t("sc_n")}</p>`}}
/* 2. Progression IA */
const ST_K="ai-stat",avg=a=>a&&a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
const key=b=>{try{return(JSON.parse(b).contents[0].parts[0].text||"").slice(0,24)}catch(e){return"?"}};
const U={el:null,tm:null,hide:null,shown:0,s:null};
{const s=document.createElement("style");s.textContent="#aipg{position:absolute;left:50%;transform:translateX(-50%);bottom:96px;width:min(88%,380px);background:#0f172a;color:#fff;border-radius:16px;padding:12px 14px;z-index:41;box-shadow:0 6px 24px #0006;font-size:14px}#aipg .r{display:flex;align-items:center;gap:10px}#aipg .m{font-size:22px;display:inline-block;animation:aimag 1.6s ease-in-out infinite}@keyframes aimag{0%{transform:translate(0,0) rotate(0)}25%{transform:translate(5px,-4px) rotate(12deg)}50%{transform:translate(0,-7px) rotate(0)}75%{transform:translate(-5px,-3px) rotate(-12deg)}100%{transform:translate(0,0) rotate(0)}}#aipg .l{flex:1;line-height:1.25}#aipg .p{font-weight:800;font-size:16px;min-width:44px;text-align:end}#aipg .b{height:8px;border-radius:99px;background:#ffffff26;margin-top:10px;overflow:hidden}#aipg .b i{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,#14b8a6,#5eead4);transition:width .35s ease}#aipg.w .b i{background-size:200% 100%;background-image:linear-gradient(90deg,#14b8a6,#99f6e4,#14b8a6);animation:aishim 1.4s linear infinite}@keyframes aishim{from{background-position:200% 0}to{background-position:0 0}}#aipg small{opacity:.7}";document.head.appendChild(s)}
function pct(s){const el=Date.now()-s.t0;let p;
 if(s.stage==="send")p=3;
 else if(s.stage==="wait"){const ex=Math.max(avg(s.h.ttf)||6000,2500);p=3+27*Math.min(1,el/ex)}
 else if(s.stage==="gen"){const E=Math.max(avg(s.h.len)||800,s.got/.9);p=30+65*(s.got/E)}
 else p=s.stage==="check"?97:100;
 return p}
function label(s){const el=Date.now()-s.t0;if(s.stage==="send")return t("ai_p1");if(s.stage==="wait")return t(el>Math.max(avg(s.h.ttf)||6000,2500)*1.6?"ai_p2b":"ai_p2");if(s.stage==="gen")return t("ai_p3");return t(s.stage==="check"?"ai_p4":"ai_p5")}
function draw(){const s=U.s;if(!s)return;let e=U.el;if(!e||!e.isConnected){e=U.el=document.createElement("div");e.id="aipg";e.innerHTML='<div class="r"><span class="m">🔎</span><div class="l"><span id="aipl"></span><br><small id="aips"></small></div><span class="p" id="aipp"></span></div><div class="b"><i id="aipb"></i></div>';$("app").appendChild(e)}
 U.shown=Math.max(U.shown,Math.min(100,pct(s)));const p=Math.round(U.shown);e.classList.toggle("w",s.stage==="wait"||s.stage==="send");
 $("aipl").textContent=label(s);$("aips").textContent=t("ai_s",{s:Math.floor((Date.now()-s.t0)/1000)});$("aipp").textContent=p+" %";$("aipb").style.width=p+"%"}
function begin(k){clearTimeout(U.hide);const h=(LS.get(ST_K,{})[k])||{ttf:[],len:[]};const s=U.s={k,h,t0:Date.now(),stage:"send",got:0,ttf:0};
 const a=$("aist");if(a&&a.textContent===t("a_wait"))a.textContent="";draw();clearInterval(U.tm);U.tm=setInterval(draw,250);return s}
function done(s,ok){clearInterval(U.tm);if(U.s!==s)return;if(ok){s.stage="check";draw();s.stage="done";draw();const m=LS.get(ST_K,{}),o=m[s.k]||{ttf:[],len:[]};o.ttf=o.ttf.concat([s.ttf]).slice(-5);o.len=o.len.concat([s.got]).slice(-5);m[s.k]=o;LS.set(ST_K,m)}
 U.hide=setTimeout(()=>{if(U.el)U.el.remove();U.el=null;U.s=null;U.shown=0},ok?600:1800)}
function gtext(j){return(((((j.candidates||[])[0]||{}).content||{}).parts)||[]).filter(p=>!p.thought).map(p=>p.text||"").join("")}
{const _f=window.fetch;window.fetch=async function(u,o){
 if(typeof u!=="string"||u.indexOf("generativelanguage.googleapis.com")<0||!/:generateContent(\?|$)/.test(u)||!o||o.method!=="POST"||typeof ReadableStream==="undefined"||window.AI_NOSTREAM)return _f.call(window,u,o);
 const s=begin(key(o.body));let r;
 try{r=await _f.call(window,u.replace(":generateContent",":streamGenerateContent")+(u.indexOf("?")>=0?"&":"?")+"alt=sse",o)}catch(e){done(s,0);throw e}
 if(!r.ok||!r.body||!r.body.getReader){done(s,0);return r}
 s.stage="wait";const rd=r.body.getReader(),dec=new TextDecoder();let buf="",text="",err=null;
 const rdn=()=>{let id;return Promise.race([rd.read(),new Promise((_,j)=>{id=setTimeout(()=>j(new TypeError("stall")),45000)})]).finally(()=>clearTimeout(id))};
 const line=l=>{l=l.replace(/\r$/,"");if(l.indexOf("data:")!==0)return;const d=l.slice(5).trim();if(!d||d==="[DONE]")return;let j;try{j=JSON.parse(d)}catch(e){return}
  if(j.error){err=j.error;return}const x=gtext(j);if(x){if(!s.ttf){s.ttf=Date.now()-s.t0;s.stage="gen"}text+=x;s.got=text.length}};
 try{for(;;){const x=await rdn();if(x.done)break;buf+=dec.decode(x.value,{stream:true});let i;while((i=buf.indexOf("\n"))>=0){line(buf.slice(0,i));buf=buf.slice(i+1)}if(err)break}buf+=dec.decode();if(buf)line(buf)}
 catch(e){try{rd.cancel()}catch(x){}done(s,0);throw e}
 if(err){done(s,0);return new Response(JSON.stringify({error:err}),{status:err.code||500,headers:{"Content-Type":"application/json"}})}
 done(s,1);return new Response(JSON.stringify({candidates:[{content:{parts:[{text}]}}]}),{status:200,headers:{"Content-Type":"application/json"}})}}
if(typeof HA!=="undefined"){const o={id:"aiprog",c:"m",act:null,
 fr:["Assistant IA : la barre de progression","assistant ia progression pourcentage recherche attente lent gemini","Quand vous demandez quelque chose à l'assistant IA, une carte 🔎 apparaît en bas de l'écran avec l'étape en cours, un pourcentage et le nombre de secondes écoulées.\nCe que le pourcentage veut dire : de 0 à 30 %, l'IA cherche et réfléchit ; la barre avance selon le temps que ces demandes ont pris les fois précédentes sur ce téléphone. À partir du moment où la réponse commence à arriver, d'environ 30 à 90 %, le pourcentage suit la quantité de texte réellement reçue, comparée à la taille des réponses précédentes. Puis « Vérification du résultat », et 100 %.\nLa première fois, l'estimation est approximative : elle s'affine à chaque utilisation. Si c'est plus long que d'habitude, la carte l'indique au lieu de rester figée sans explication.","Voyage › Assistant IA"],
 en:["AI assistant: the progress bar","ai assistant progress percentage search waiting slow gemini","When you ask the AI assistant for something, a 🔎 card appears at the bottom of the screen with the current step, a percentage and the seconds elapsed.\nWhat the percentage means: from 0 to 30%, the AI is searching and thinking; the bar moves according to how long such requests took on this phone before. Once the answer starts arriving, from about 30 to 90%, the percentage follows the amount of text actually received, compared with the size of previous answers. Then “Checking the result”, and 100%.\nThe first time, the estimate is rough: it gets better with each use. If it takes longer than usual, the card says so instead of freezing without explanation.","Trip › AI assistant"]};
 const i=HA.findIndex(h=>h.id===o.id);if(i>=0)HA[i]=o;else HA.push(o)}
})();
