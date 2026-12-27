const PRO_V="2026-12-27-l";
const PR={imp:null},PRG={},HDA={};
function flagCode(f){const a=[...String(f||"")].map(c=>c.codePointAt(0));return a.length===2&&a[0]>=0x1F1E6&&a[0]<=0x1F1FF?String.fromCharCode(a[0]-0x1F1E6+65,a[1]-0x1F1E6+65):null}
function codeFlag(c){return[...String(c).toUpperCase()].map(x=>String.fromCodePoint(0x1F1E6+x.charCodeAt(0)-65)).join("")}
function cname(f){const c=flagCode(f);if(!c)return"Choisir le pays";try{return new Intl.DisplayNames(["fr"],{type:"region"}).of(c)}catch(e){return c}}
function hdStatus(){const n=new Date();n.setHours(0,0,0,0);const a=dt(0),b=dt(D.length-1);if(n>b)return"terminé";if(n>=a)return"en cours · J"+(Math.round((n-a)/864e5)+1);const d=Math.round((a-n)/864e5);return"dans "+d+" jour"+(d>1?"s":"")}
let HT="";
function hdRender(){const hd=document.querySelector("header"),h=hd&&hd.querySelector("h1");if(!h||!D.length)return;
 const f=curFlag();let t=h.textContent;if(t.indexOf(f)===0)t=t.slice(f.length).trim();HT=t;
 let a=document.getElementById("hd1");if(!a){a=document.createElement("div");a.id="hd1";hd.insertBefore(a,h)}
 a.innerHTML=`<span class="hdf" onclick="flagPick('app')">${f}</span><span onclick="flagPick('app')">${esc(cname(f))}</span>`;
 h.innerHTML=`<span class="hdt" onclick="hdTitle()">${esc(t)}</span>`;
 let c=document.getElementById("hd3");if(!c){c=document.createElement("div");c.id="hd3";h.insertAdjacentElement("afterend",c)}
 c.innerHTML=`<span onclick="hdDates()">📅 ${esc(lab(dt(0)))} → ${esc(lab(dt(D.length-1)))} · ${D.length} jours · ${esc(hdStatus())}</span>`;
 if(f==="🌍")hdAuto()}
function hdTitle(){const v=prompt("Titre du voyage (villes, thème…)",HT);if(v&&v.trim()){S.nm=v.trim();save();render(true)}}
function hdDates(){if(typeof tcEdit==="function"&&typeof AT!=="undefined"){openTrips();tcEdit(AT)}else alert("Modification des dates indisponible.")}
async function prGeo(n){const k=nz(n);if(PRG[k]!==undefined)return PRG[k];try{const r=await fetch("https://geocoding-api.open-meteo.com/v1/search?name="+encodeURIComponent(n)+"&count=1&language=fr");const j=await r.json();PRG[k]=j.results&&j.results[0]?j.results[0]:null}catch(e){PRG[k]=null}return PRG[k]}
async function hdAuto(){const id=typeof AT!=="undefined"?AT:"t0";if(HDA[id])return;HDA[id]=1;const x=D.find(d=>d.n||d.z||d.v);if(!x)return;const g=await prGeo(x.n||x.z||x.v);if(g&&g.country_code&&curFlag()==="🌍"){S.flag=codeFlag(g.country_code);save();render(true)}}
const _tb5=tabs;tabs=function(){_tb5();try{hdRender()}catch(e){}};
function prClose(){const p=document.getElementById("prpop");if(p)p.remove()}
function prShow(h){let p=document.getElementById("prpop");if(!p){p=document.createElement("div");p.className="pop";p.id="prpop";p.innerHTML=`<div id="prbox" style="max-height:92vh;overflow:auto;max-width:440px;width:100%"></div>`;document.body.appendChild(p)}document.getElementById("prbox").innerHTML=h}
function proToday(){const n=new Date(),ds=n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0"),k=D.findIndex((d,i)=>iso(i)===ds);return k>=0?k:(cur>=0&&cur<D.length?cur:0)}
function openPro(){prShow(`<b>✨ Outils malins</b><div class="prg"><button onclick="openToday()">☀️<span>Aujourd'hui</span></button><button onclick="prRoute()">🗺<span>Itinéraire du jour</span></button><button onclick="prImport()">📥<span>Importer une réservation (IA)</span></button><button onclick="prPlanB()">🌧<span>Plan B pluie (IA)</span></button><button onclick="prJournal()">📖<span>Carnet du jour</span></button><button onclick="prPack()">🧳<span>Suggestions de valise</span></button><button onclick="prPrint()">🖨<span>Programme en PDF</span></button><button onclick="prIcs()">📅<span>Exporter vers l'agenda</span></button></div><button class="btn alt" onclick="prClose()">Fermer</button>`)}
function prBack(){return`<button class="btn alt" onclick="openPro()">Retour aux outils</button>`}
function openToday(){const i=proToday(),l=items(i),nx=l.findIndex(o=>!o.ok),p=progOf(l),st=S[i]||{};
 let h=`<b>☀️ Aujourd'hui · J${i+1}</b><p class="plan">${esc(lab(dt(i)))} · ${esc(D[i].t||"")}</p><div class="pbar"><i style="width:${p[1]?Math.round(p[0]/p[1]*100):0}%"></i></div><p class="plan">${p[0]}/${p[1]} étapes faites</p>`;
 if(nx>=0){const o=l[nx],q=o.q||(o.t+" "+(o.c||D[i].n||""));h+=`<div class="prn"><small>Prochaine étape</small><div class="prt">${o.time?esc(o.time)+" · ":""}${esc(o.t)}</div>${o.note?`<p class="plan">${esc(o.note).replace(/\n/g,"<br>")}</p>`:""}<a class="btn" style="display:block;text-align:center;text-decoration:none" target="_blank" href="${navPlace(q)}">🧭 Y aller (${esc(navName())})</a><button class="btn alt" onclick="prDone(${i},${nx})">Fait ✓</button></div>`;
  const rest=l.map((o,k)=>({o,k})).filter(x=>!x.o.ok&&x.k!==nx);if(rest.length)h+=`<p class="plan"><b>Ensuite</b></p>`+rest.slice(0,6).map(x=>`<div class="xr"><span class="xn">${x.o.time?esc(x.o.time)+" · ":""}${esc(x.o.t)}</span></div>`).join("")}
 else h+=`<p class="plan">Tout est fait pour aujourd'hui 🎉</p>`;
 if(st.h)h+=`<p class="plan">🏨 ${esc(st.h)}</p>`;if(st.rs)h+=`<p class="plan">🎫 ${esc(st.rs).replace(/\n/g,"<br>")}</p>`;
 if(typeof xall==="function"){const s=xsum(xall().filter(x=>x.i===i));h+=`<p class="plan">💶 Dépensé aujourd'hui : ${esc(fm(s.t,xcfg().b))}</p><button class="btn alt" onclick="prClose();openExp();xNew()">+ Ajouter une dépense</button>`}
 prShow(h+prBack())}
function prDone(i,k){ftoggle(i,k);openToday()}
function prItQ(i,o){return o.q||(o.t+", "+(o.c||D[i].n||D[i].z||""))}
function prRoute(){const i=cur>=0?cur:proToday(),l=items(i).filter(o=>o.q||o.t);if(l.length<2){toast("Il faut au moins deux étapes ce jour-là");return}
 const q=l.slice(0,10).map(o=>prItQ(i,o)),u="https://www.google.com/maps/dir/?api=1&travelmode=driving&origin="+encodeURIComponent(q[0])+"&destination="+encodeURIComponent(q[q.length-1])+(q.length>2?"&waypoints="+encodeURIComponent(q.slice(1,-1).join("|")):"");
 window.open(u,"_blank");toast("Itinéraire du jour J"+(i+1)+" ouvert dans Google Maps")}
async function gem(parts,json){const c=aiCfg();if(!c.key)throw new Error("Clé IA absente : ☰ puis Réglages IA.");const ms=[c.model,"gemini-2.5-flash","gemini-2.0-flash"].filter(Boolean);let err="";
 for(const m of ms){try{const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(c.key)}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts}],generationConfig:json?{responseMimeType:"application/json",temperature:.2}:{temperature:.7}})});if(!r.ok){err=String(r.status);continue}const j=await r.json(),t=j.candidates&&j.candidates[0]&&j.candidates[0].content.parts.map(p=>p.text||"").join("");if(!t)continue;return json?JSON.parse(t.replace(/^```json\s*|```\s*$/g,"").trim()):t.trim()}catch(e){err=String(e.message||e)}}
 throw new Error("L'IA n'a pas répondu ("+err+")")}
const PRIMP="Tu lis une réservation ou un billet (hôtel, train, avion, restaurant, activité, location de voiture). Réponds uniquement par un JSON : {\"type\":\"hotel|train|avion|restaurant|activite|voiture|autre\",\"titre\":\"court, ex : Hôtel Ibis Munich\",\"date\":\"AAAA-MM-JJ de début\",\"heure\":\"HH:MM ou vide\",\"lieu\":\"adresse ou nom utile pour la navigation\",\"reference\":\"numéro de réservation ou vide\",\"details\":\"infos utiles courtes\",\"montant\":nombre ou null,\"devise\":\"code ISO, ex EUR\"}. N'invente rien : laisse vide si l'information est absente.";
function prImport(){const inp=document.createElement("input");inp.type="file";inp.accept="image/*,application/pdf";
 inp.onchange=async()=>{const f=inp.files[0];if(!f)return;if(f.size>4e6){toast("Fichier trop lourd (4 Mo maximum)");return}
  prShow(`<b>📥 Lecture en cours…</b><p class="plan">L'IA lit le document.</p>`);
  try{const b=await new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(",")[1]);r.onerror=ko;r.readAsDataURL(f)});
   PR.imp=await gem([{text:PRIMP},{inlineData:{mimeType:f.type||"application/pdf",data:b}}],true);prImpForm()}
  catch(e){prShow(`<b>Import impossible</b><p class="plw">${esc(e.message||e)}</p>`+prBack())}};inp.click()}
function prImpForm(){const o=PR.imp||{},di=D.findIndex((d,i)=>iso(i)===o.date),sel=di>=0?di:Math.max(cur,0);
 prShow(`<b>📥 Vérifiez la réservation</b><label class="l">Titre</label><input class="t" id="pi1" value="${esc(o.titre||"")}"><label class="l">Jour</label><select class="t" id="pi2">${D.map((d,i)=>`<option value="${i}" ${i===sel?"selected":""}>J${i+1} · ${esc(iso(i).slice(8,10)+"/"+iso(i).slice(5,7))} · ${esc((d.t||"").slice(0,26))}</option>`).join("")}</select><label class="l">Heure</label><input class="t" id="pi3" type="time" value="${esc(o.heure||"")}"><label class="l">Lieu (navigation)</label><input class="t" id="pi4" value="${esc(o.lieu||"")}"><label class="l">Référence</label><input class="t" id="pi5" value="${esc(o.reference||"")}"><label class="l">Détails</label><textarea id="pi6">${esc(o.details||"")}</textarea>${o.montant?`<label class="nwc"><input type="checkbox" id="pi7" checked>Ajouter aux dépenses (${esc(String(o.montant))} ${esc(o.devise||"EUR")})</label>`:""}<button class="btn" onclick="prImpSave()">Ajouter au programme</button>`+prBack())}
function prImpSave(){const o=PR.imp||{},i=+nv("pi2"),t=nv("pi1");if(!t){alert("Le titre est obligatoire.");return}
 const time=nv("pi3"),q=nv("pi4"),ref=nv("pi5"),det=document.getElementById("pi6").value.trim();S[i]=S[i]||{};
 const l=mutItems(i);l.push({id:uid(),time,t,q,note:[ref?"Réf. "+ref:"",det].filter(Boolean).join("\n"),c:l.length?l[l.length-1].c:"",ok:false});
 S[i].rs=((S[i].rs?S[i].rs+"\n":"")+t+(time?" "+time:"")+(ref?" · réf. "+ref:"")).trim();
 if(o.type==="hotel"&&!S[i].h)S[i].h=t;
 const ck=document.getElementById("pi7");if(ck&&ck.checked&&typeof xcfg==="function")(S[i].ex=S[i].ex||[]).push({id:"x"+Date.now().toString(36),a:+o.montant,c:o.devise||"EUR",k:o.type==="hotel"?"Hébergement":o.type==="train"||o.type==="avion"?"Transport":o.type==="restaurant"?"Restaurants":"Activités",n:t,w:0,t:Date.now()});
 save();cur=i;render(true);prClose();toast("Réservation ajoutée au jour J"+(i+1))}
async function prRain(i){const c=D[i].n||D[i].z||D[i].v;if(!c)return null;const g=await prGeo(c);if(!g)return null;const d=iso(i);try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${g.latitude}&longitude=${g.longitude}&daily=precipitation_probability_max&start_date=${d}&end_date=${d}&timezone=auto`),j=await r.json(),v=j.daily&&j.daily.precipitation_probability_max&&j.daily.precipitation_probability_max[0];return v==null?null:v}catch(e){return null}}
async function prPlanB(){const i=cur>=0?cur:proToday(),city=D[i].n||D[i].z||D[i].v||"";prShow(`<b>🌧 Plan B pluie</b><p class="plan">Vérification de la météo et préparation du plan B…</p>`);
 try{const pr=await prRain(i);if(pr!==null&&pr<30&&!confirm("Seulement "+pr+" % de pluie prévue ce jour-là. Créer quand même un plan B ?")){openPro();return}
  const cur0=items(i).map(o=>(o.time||"")+" "+o.t).join("; "),
  o=await gem([{text:"Programme prévu le jour J"+(i+1)+" à "+city+" : "+cur0+". Propose un plan B en intérieur (musées, thermes, cafés, marchés couverts, visites couvertes) dans la même zone, avec des horaires approximatifs, 4 à 6 étapes. Réponds uniquement par un JSON {\"items\":[{\"time\":\"HH:MM\",\"t\":\"titre court\",\"q\":\"lieu, ville\",\"note\":\"une phrase utile\"}]}."}],true);
  const its=(o.items||[]).filter(x=>x&&x.t).slice(0,8).map(x=>({id:uid(),time:x.time||"",t:String(x.t),q:x.q||"",note:x.note||"",c:city,ok:false}));if(!its.length)throw new Error("Aucune proposition reçue.");
  S[i]=S[i]||{};const id=uid();S[i].alts=(S[i].alts||[]).concat([{id,name:"Plan B pluie",items:its}]);save();prClose();setav(i,id);toast("Plan B ajouté comme variante"+(pr!==null?" (pluie prévue : "+pr+" %)":""))}
 catch(e){prShow(`<b>Plan B impossible</b><p class="plw">${esc(e.message||e)}</p>`+prBack())}}
async function prJournal(){const i=proToday(),l=items(i),done=l.filter(o=>o.ok).map(o=>o.t),todo=l.filter(o=>!o.ok).map(o=>o.t),st=S[i]||{};
 let sp="";if(typeof xall==="function"){const s=xsum(xall().filter(x=>x.i===i));if(s.t>0)sp=fm(s.t,xcfg().b)}
 const facts=`Jour J${i+1} (${lab(dt(i))}) à ${D[i].n||D[i].z||D[i].v||""}. Fait : ${done.join(", ")||"rien de coché"}. Non fait : ${todo.join(", ")||"rien"}. Notes : ${st.n||"aucune"}. Dépenses : ${sp||"aucune"}.`;
 let txt="";
 if(aiCfg().key){prShow(`<b>📖 Carnet du jour</b><p class="plan">Rédaction en cours…</p>`);try{txt=await gem([{text:"Écris en français le souvenir chaleureux de cette journée de voyage, 5 à 7 phrases, à la première personne du pluriel, au passé composé. N'invente aucun fait au-delà de ces informations. "+facts}],false)}catch(e){txt=""}}
 if(!txt)txt=`J${i+1} · ${lab(dt(i))}\nFait : ${done.join(", ")||"—"}\n`+(todo.length?`Pas fait : ${todo.join(", ")}\n`:"")+(sp?`Dépensé : ${sp}\n`:"");
 PR.jr={i,txt};prShow(`<b>📖 Carnet · J${i+1}</b><textarea id="pj1" style="min-height:180px">${esc(txt)}</textarea><button class="btn" onclick="prJrSave()">Enregistrer dans les notes du jour</button><button class="btn alt" onclick="prJrCopy()">Copier</button>`+prBack())}
function prJrSave(){const i=PR.jr.i,t=document.getElementById("pj1").value.trim();if(!t)return;S[i]=S[i]||{};S[i].n=((S[i].n?S[i].n+"\n\n":"")+"📖 "+t).trim();save();render(true);toast("Ajouté aux notes du jour")}
function prJrCopy(){const t=document.getElementById("pj1").value;if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>toast("Copié"));else prompt("Copiez :",t)}
function prSug(){const out=[],all=nz(D.map((d,i)=>[d.t,d.n,d.z,items(i).map(o=>o.t+" "+(o.note||"")).join(" ")].join(" ")).join(" ")),mo=dt(0).getMonth(),code=flagCode(curFlag())||"",add=(c,a)=>a.forEach(t=>out.push({c,t})),kw=(re,c,a)=>{if(re.test(all))add(c,a)};
 if(mo>=10||mo<=2)add("Froid",["Gants","Bonnet","Écharpe chaude","Manteau chaud","Baume à lèvres"]);else if(mo>=5&&mo<=8)add("Chaleur",["Crème solaire","Chapeau ou casquette","Gourde"]);else add("Mi-saison",["Veste imperméable","Parapluie compact"]);
 if(D.length>7)add("Longue durée",["Lessive en sachets","Sac à linge sale"]);
 kw(/rando|trek|sentier|wanderweg|gorge|cascade/,"Randonnée",["Chaussures de marche","Sac à dos léger","Pansements"]);
 kw(/therme|spa |piscine|baignade|lac |plage|schwimm|sauna/,"Eau",["Maillot de bain","Serviette microfibre","Tongs"]);
 kw(/ski|neige|luge|raquette/,"Neige",["Tenue de ski","Lunettes de ski","Sous-vêtements thermiques"]);
 kw(/opera|concert|theatre|gastronom/,"Soirées",["Tenue habillée"]);
 kw(/velo|bike|vtt/,"Vélo",["Casque","Gants de vélo"]);
 if(D.filter(d=>d.r).length>2)add("Route",["Support téléphone voiture","Chargeur allume-cigare","Gilet et triangle (selon pays)"]);
 if(["CH","SE","NO","DK","PL","CZ","HU","GB","US","CA","JP","TR","MA","AU","RO","BG"].includes(code))add("Argent",["Un peu d'espèces en devise locale","Carte bancaire sans frais à l'étranger"]);
 if(["GB","US","CA","JP","AU","CH"].includes(code))add("Prises",["Adaptateur de prise"]);
 const have=Object.values(S.pack||{}).flat().map(x=>nz(x.t));return out.filter(s=>!have.some(h=>h&&(h.includes(nz(s.t))||nz(s.t).includes(h))))}
function prPack(){const l=prSug();if(!l.length){prShow(`<b>🧳 Suggestions de valise</b><p class="plan">Votre valise couvre déjà tout ce que je suggère pour ce voyage.</p>`+prBack());return}
 PR.sg=l;prShow(`<b>🧳 Suggestions de valise</b><p class="plan">Selon la saison, la durée, les activités du programme et le pays. Décochez ce dont vous n'avez pas besoin.</p>`+l.map((s,k)=>`<label class="nwc"><input type="checkbox" class="psg" data-k="${k}" checked>${esc(s.t)} <small>· ${esc(s.c)}</small></label>`).join("")+`<button class="btn" onclick="prPackAdd()">Ajouter à ma valise</button>`+prBack())}
function prPackAdd(){const a=[...document.querySelectorAll(".psg")].filter(x=>x.checked).map(x=>PR.sg[+x.dataset.k]);if(!a.length)return;packInit();const c="✨ Suggestions";S.pack[c]=(S.pack[c]||[]).concat(a.map(s=>({t:s.t,ok:false})));save();render(true);prClose();toast(a.length+" éléments ajoutés à la valise")}
function prPrint(){const t=HT||"Voyage",h=D.map((d,i)=>{const st=S[i]||{};return`<section><h2>J${i+1} · ${esc(lab(dt(i)))} · ${esc(d.t||"")}</h2>${items(i).map(o=>`<p>${o.time?`<b>${esc(o.time)}</b> `:""}${esc(o.t)}${o.note?`<br><i>${esc(o.note).replace(/\n/g,"<br>")}</i>`:""}</p>`).join("")}${st.h?`<p>🏨 ${esc(st.h)}</p>`:""}${st.rs?`<p>🎫 ${esc(st.rs).replace(/\n/g,"<br>")}</p>`:""}${st.n?`<p>📝 ${esc(st.n).replace(/\n/g,"<br>")}</p>`:""}</section>`}).join(""),
 html=`<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t)}</title><style>body{font-family:system-ui,sans-serif;max-width:720px;margin:20px auto;padding:0 14px;color:#0f172a}h1{color:#0f766e}h2{font-size:16px;border-bottom:2px solid #99f6e4;padding-bottom:4px;margin-top:22px}section{break-inside:avoid}p{margin:6px 0}button{padding:10px 16px;border-radius:10px;border:0;background:#0f766e;color:#fff;font-size:15px}@media print{button{display:none}}</style></head><body><button onclick="print()">Imprimer ou enregistrer en PDF</button><h1>${esc(curFlag()+" "+t)}</h1><p>${esc(lab(dt(0)))} → ${esc(lab(dt(D.length-1)))} · ${D.length} jours</p>${h}</body></html>`;
 const u=URL.createObjectURL(new Blob([html],{type:"text/html"}));window.open(u,"_blank");toast("Programme ouvert : touchez Imprimer pour faire un PDF")}
function prIcs(){const z=n=>String(n).padStart(2,"0"),ds=d=>d.getFullYear()+z(d.getMonth()+1)+z(d.getDate()),es=s=>String(s||"").replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\n/g,"\\n"),L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Voyage//FR","CALSCALE:GREGORIAN"],st=Date.now().toString(36);
 D.forEach((d,i)=>{const day=dt(i),nx=new Date(day);nx.setDate(nx.getDate()+1);L.push("BEGIN:VEVENT","UID:"+st+"-d"+i+"@voyage","DTSTAMP:"+new Date().toISOString().replace(/[-:]/g,"").slice(0,15)+"Z","DTSTART;VALUE=DATE:"+ds(day),"DTEND;VALUE=DATE:"+ds(nx),"SUMMARY:"+es("J"+(i+1)+" · "+(d.t||"")),"END:VEVENT");
  items(i).forEach((o,k)=>{const m=/^(\d{1,2}):(\d{2})$/.exec(o.time||"");if(!m)return;const a=ds(day)+"T"+z(+m[1])+m[2]+"00",e=new Date(day);e.setHours(+m[1]+1,+m[2]);L.push("BEGIN:VEVENT","UID:"+st+"-"+i+"-"+k+"@voyage","DTSTAMP:"+new Date().toISOString().replace(/[-:]/g,"").slice(0,15)+"Z","DTSTART:"+a,"DTEND:"+ds(e)+"T"+z(e.getHours())+z(e.getMinutes())+"00","SUMMARY:"+es(o.t),"LOCATION:"+es(o.q||""),"DESCRIPTION:"+es(o.note||""),"END:VEVENT")})});
 L.push("END:VCALENDAR");const bl=new Blob([L.join("\r\n")],{type:"text/calendar"}),f=new File([bl],"voyage.ics",{type:"text/calendar"});
 if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(()=>{});else{const a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download="voyage.ics";a.click()}}
const _om6=openMenu;openMenu=function(){const had=document.getElementById("menu");_om6();if(had)return;const m=document.getElementById("menu");if(!m)return;
 const b=m.querySelector('button[onclick*="openExp"]')||m.querySelector('button[onclick*="openTrips"]')||m.querySelector("button");if(b)b.insertAdjacentHTML("beforebegin",mrow("✨","Outils malins","Aujourd'hui, import IA, plan B, PDF…","openPro()"));
 const fr=m.querySelector('button[onclick*="flagPick"]');if(fr)fr.remove();const u=m.querySelector('button[onclick*="appUpdate"] small');if(u)u.textContent=PRO_V};
if(typeof MODS!=="undefined")MODS.push(["pro.js","PRO_V",()=>PRO_V]);
(function(){const s=document.createElement("style");s.textContent=`#hd1{font-size:12px;opacity:.92;display:flex;gap:6px;align-items:center;letter-spacing:.3px;margin-bottom:2px}.hdf{font-size:22px;line-height:1}#hd3{font-size:12px;opacity:.92;margin-top:3px}.prg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.prg button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 6px;border:1px solid #cbd5e1;border-radius:14px;background:#fff;font-size:24px}.prg button span{font-size:12px;font-weight:600;color:#0f172a;text-align:center}.prn{background:#f0fdfa;border:1px solid #99f6e4;border-radius:14px;padding:12px;margin:8px 0}.prn small{color:#0f766e;font-weight:700}.prt{font-size:20px;font-weight:800;margin:4px 0}`;document.head.appendChild(s)})();
render(true);
