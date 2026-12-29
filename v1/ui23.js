/* 0.9.38 - Programme et Aujourd'hui : carte du jour dans la page (repliable, état mémorisé), glisser gauche/droite pour changer de jour, étapes réordonnées par appui long, fiche d'étape refaite ; croix de fermeture sur toutes les fenêtres ; catégories de dépenses personnalisées avec icône automatique. */
addStrings({fr:{mc_t:"Carte du jour",mc_n:"{n} lieu(x)",mc_none:"Aucun lieu ce jour-là",mc_full:"Plein écran",mc_route:"Itinéraire du jour",sh_close:"Fermer",uc_new:"＋ Nouvelle catégorie",uc_name:"Nom (ex : Musée, Bière…)",uc_make:"Créer la catégorie",uc_dup:"Nom vide ou catégorie déjà existante."},en:{mc_t:"Day map",mc_n:"{n} place(s)",mc_none:"No place that day",mc_full:"Full screen",mc_route:"Route of the day",sh_close:"Close",uc_new:"＋ New category",uc_name:"Name (e.g. Museum, Beer…)",uc_make:"Create category",uc_dup:"Empty name or category already exists."}});
(function(){
const dayFor=tr=>V.sub==="today"?todayIdx(tr):curDay(tr);
/* croix de fermeture sur toutes les fenêtres */
{const _s=sheet;sheet=function(h){return _s.call(this,`<div class="shh"><button type="button" class="shx" aria-label="${esc(t("sh_close"))}" onclick="closeSheet()">✕</button></div>`+h)}}
/* carte du jour dans la page */
let MCT=0;const mcOpen=()=>LS.get("mapcard",1)!==0;
function mcHtml(tr,i){const l=mapSteps(tr,i),op=mcOpen();
 return`<div class="card" id="mcard"><div class="mch" onclick="mcToggle()"><b>🗺 ${esc(t("mc_t"))}</b><small>J${i+1} · ${esc(l.length?t("mc_n",{n:l.length}):t("mc_none"))}</small><span class="mca${op?" on":""}">›</span></div>`+
 (op?(l.length?`<div id="dkmap"></div><p class="note" id="dkst" style="margin:6px 0 0"></p><a class="btn" style="text-align:center;text-decoration:none;width:100%;margin:8px 0 0" target="_blank" rel="noopener" href="${routeUrl(l)}">🧭 ${esc(t("mc_route"))}</a><div>${l.map((o,k)=>`<div class="tdr">${k+1}. ${o.time?esc(o.time)+" · ":""}${esc(o.t)}<br><small style="color:var(--mut)">${esc(o.q)}</small></div>`).join("")}</div><button class="la" type="button" style="margin:6px 0 0" onclick="mcFull(${i})">⤢ ${esc(t("mc_full"))}</button>`:`<p class="note" style="margin:8px 0 0">${esc(t("m_none"))}</p>`):"")+`</div>`}
function mcToggle(){LS.set("mapcard",mcOpen()?0:1);const tr=TR(),e=$("mcard");if(!tr||!e){render();return}e.outerHTML=mcHtml(tr,dayFor(tr));mcDraw()}
function mcFull(i){V.pd=i;openSub("map")}
async function mcDraw(){const tk=++MCT,tr=TR(),box=$("dkmap");if(!tr||!box)return;const i=dayFor(tr),l=mapSteps(tr,i);if(!l.length)return;
 const m=MiniMap(box),cache=geoC(),cc=tr.cc||"",todo=[],st=()=>$("dkst");let found=0;
 const put=(k,p)=>{m.add(p[0],p[1],mmPin(k));found++;m.fit()};
 l.forEach((o,k)=>{const q=mapQ(tr,i,o),key=geoKey(q,cc),c=cache[key];if(Array.isArray(c))put(k,c);else if(c!==0)todo.push({k,q,key})});
 if(!found){const p=mmProj(48,9,5);m.cx=p[0];m.cy=p[1];m.render()}
 m.onfail=()=>{if(st()&&tk===MCT)st().textContent=t("mm_tiles")};
 const upd=()=>{if(st()&&tk===MCT&&!m.fail)st().textContent=todo.length?t("m_prog",{a:found,b:l.length}):""};upd();
 if(!navigator.onLine)return;
 for(const x of todo){if(tk!==MCT)return;const p=await geo2(x.q,cc);if(tk!==MCT)return;const c2=geoC();c2[x.key]=p||0;LS.set("geo",c2);if(p)put(x.k,p);upd();await new Promise(r=>setTimeout(r,1100))}
 if(tk===MCT&&st()&&!m.fail)st().textContent=""}
for(const k of["plan","today"]){const m=MOD[k],_v=m.view;m.view=tr=>_v(tr)+mcHtml(tr,k==="today"?todayIdx(tr):curDay(tr))}
/* glisser pour changer de jour */
const rtl=()=>getComputedStyle(document.documentElement).direction==="rtl";
function swipeDay(d){const tr=TR();if(!tr)return false;const n=curDay(tr)+d*(rtl()?-1:1);if(n<0||n>=tr.n)return false;V.pd=n;render();const b=document.querySelector(".chips button.on");if(b&&b.scrollIntoView)try{b.scrollIntoView({inline:"center",block:"nearest"})}catch(e){}return true}
let SW=null,DR=null,DRT=0;
document.addEventListener("touchstart",e=>{SW=null;if(!(V.scr==="trip"&&(V.sub==="plan"||V.sub==="map")))return;if($("sheet").classList.contains("on")||$("app").classList.contains("drwon")||$("pick")||e.touches.length>1)return;const t0=e.touches[0];if(t0.clientX<24)return;if(e.target.closest&&e.target.closest(".chips,#dkmap,#mapbox,input,textarea,select"))return;SW={x:t0.clientX,y:t0.clientY,t:Date.now()}},{passive:true});
document.addEventListener("touchend",e=>{const s=SW;SW=null;if(!s||(DR&&DR.on)||Date.now()-DRT<450)return;const t1=e.changedTouches[0],dx=t1.clientX-s.x,dy=t1.clientY-s.y;if(Math.abs(dx)>70&&Math.abs(dx)>1.6*Math.abs(dy)&&Date.now()-s.t<800)swipeDay(dx<0?1:-1)},{passive:true});
/* réordonner une étape par appui long */
const stK=el=>{const r=((el.querySelector(".sx")||{getAttribute:()=>""}).getAttribute("onclick")||"").match(/stForm\((\d+),(\d+)\)/);return r?{i:+r[1],k:+r[2]}:null};
function stReorder(i,a,b){const tr=TR(),s=tr&&tr.days[i]&&tr.days[i].s;if(!s||a===b||a<0||b<0||a>=s.length||b>=s.length)return false;s.splice(b,0,s.splice(a,1)[0]);persist();return true}
function drStart(x,y,t0){if(V.scr!=="trip"||V.sub!=="plan"||!t0.closest)return;const row=t0.closest(".st");if(!row||t0.closest(".ck,.go,a,button"))return;if(!stK(row))return;DR={row,x0:x,y0:y,on:0,timer:setTimeout(drArm,380)}}
function drArm(){if(!DR)return;const row=DR.row;DR.on=1;DR.rows=[...row.parentNode.children].filter(c=>c.classList.contains("st"));DR.from=DR.rows.indexOf(row);DR.h=row.getBoundingClientRect().height;DR.mid=DR.rows.map(r=>{const b=r.getBoundingClientRect();return b.top+b.height/2});DR.to=DR.from;row.classList.add("stdrag");DR.rows.forEach(r=>{if(r!==row)r.classList.add("stsh")});try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}}
function drMove(x,y,e){if(!DR)return;if(!DR.on){if(Math.abs(y-DR.y0)>9||Math.abs(x-DR.x0)>9){clearTimeout(DR.timer);DR=null}return}
 if(e&&e.cancelable)e.preventDefault();const dy=y-DR.y0,c=DR.mid[DR.from]+dy;DR.row.style.transform=`translateY(${dy}px)`;let to=0;DR.mid.forEach((m,j)=>{if(j!==DR.from&&m<c)to++});DR.to=to;const f=DR.from;
 DR.rows.forEach((r,j)=>{if(j===f)return;let s=0;if(f<to&&j>f&&j<=to)s=-DR.h;else if(f>to&&j>=to&&j<f)s=DR.h;r.style.transform=s?`translateY(${s}px)`:""});
 const mn=$("main").getBoundingClientRect();if(y<mn.top+70)$("main").scrollTop-=8;else if(y>mn.bottom-90)$("main").scrollTop+=8}
function drEnd(){if(!DR)return;clearTimeout(DR.timer);const d=DR;DR=null;if(!d.on)return;DRT=Date.now();d.rows.forEach(r=>{r.style.transform="";r.classList.remove("stdrag","stsh")});if(d.to!==d.from){const ks=d.rows.map(stK);if(ks[d.from]&&ks[d.to])stReorder(ks[0].i,ks[d.from].k,ks[d.to].k)}}
document.addEventListener("touchstart",e=>{const t0=e.touches[0];if(e.touches.length===1)drStart(t0.clientX,t0.clientY,e.target)},{passive:true});
document.addEventListener("touchmove",e=>{const t0=e.touches[0];drMove(t0.clientX,t0.clientY,e)},{passive:false});
document.addEventListener("touchend",drEnd);document.addEventListener("touchcancel",drEnd);
document.addEventListener("mousedown",e=>{if(e.button===0)drStart(e.clientX,e.clientY,e.target)});
document.addEventListener("mousemove",e=>drMove(e.clientX,e.clientY,e));
document.addEventListener("mouseup",drEnd);
document.addEventListener("click",e=>{if(Date.now()-DRT<450){e.stopPropagation();e.preventDefault()}},true);
document.addEventListener("contextmenu",e=>{if(DR&&DR.on)e.preventDefault()});
/* fiche d'étape refaite */
stForm=function(i,k){const tr=TR(),o=k>=0?tr.days[i].s[k]:{};
 sheet(`<h3>${k>=0?t("p_s_edit"):t("p_s_new")}</h3><label class="lbl">${t("p_s_title")}</label><input class="in" id="sf2" value="${esc(o.t||"")}"><div style="display:flex;gap:10px;margin:0 16px"><div style="flex:0 0 36%"><label class="lbl" style="margin:12px 0 4px">${t("p_s_time")}</label><input class="in" id="sf1" type="time" value="${esc(o.time||"")}" style="width:100%;margin:0"></div><div style="flex:1;min-width:0"><label class="lbl" style="margin:12px 0 4px">${t("p_s_place")}</label><input class="in" id="sf3" value="${esc(o.q||"")}" style="width:100%;margin:0"></div></div><label class="lbl">${t("p_s_note")}</label><textarea class="in" id="sf4">${esc(o.note||"")}</textarea>`+
 (splitMode(tr)?`<label class="lbl">${t("p_s_who")}</label><div class="tmw">${tr.people.map((n,j)=>`<label class="tmc"><input type="checkbox" class="sfw" value="${j}" ${(o.w||[]).includes(j)?"checked":""}>${esc(n)}</label>`).join("")}</div>`:"")+
 `<p class="note" id="sferr" style="color:#dc2626"></p><button class="btn" onclick="stSave(${i},${k})">${t("save")}</button>`+(k>=0?`<button class="la" type="button" style="display:block;margin:2px auto 6px;color:#dc2626" onclick="stDel(${i},${k})">${t("p_s_del")}</button>`:""))};
/* catégories de dépenses personnalisées */
const KW=[["musee museum expo galerie exposition","🏛 🖼"],["restaurant resto diner dejeuner lunch dinner repas","🍴 🥘"],["cafe coffee","☕"],["biere beer bar pub brasserie","🍺 🍻"],["vin wine","🍷"],["cocktail aperitif apero","🍹"],["glace ice","🍦"],["pizza","🍕"],["burger","🍔"],["boulangerie pain bakery patisserie gateau","🥖 🍰"],["petit breakfast","🥐"],["bus car","🚌"],["tram metro subway","🚇"],["taxi uber vtc","🚕"],["avion vol flight","✈️"],["bateau ferry croisiere boat","⛴"],["voiture location parking","🚗 🅿️"],["essence carburant peage fuel","⛽ 🛣"],["velo bike","🚲"],["camping tente","⛺"],["airbnb maison gite","🏠"],["spa massage sauna thermes","💆 ♨️"],["piscine baignade plage swim beach","🏊 🏖"],["ski neige snow","⛷ 🎿"],["randonnee rando hike trek","🥾"],["cinema film","🎬"],["concert musique festival music","🎵 🎤"],["theatre opera spectacle show","🎭"],["zoo parc aquarium","🦁 🐠"],["attraction manege","🎢"],["chateau palais monument","🏰"],["eglise cathedrale","⛪"],["visite tour excursion guide","🧭"],["golf","⛳"],["tennis","🎾"],["casino jeu jeux","🎰"],["course courses supermarche epicerie market","🛒"],["souvenir cadeau gift","🎁"],["vetement mode clothes","👗"],["pharmacie sante medecin health","💊"],["assurance insurance","🛡"],["telephone internet sim wifi","📱"],["pourboire tip","💵"],["bagage consigne luggage","🧳"],["photo","📷"],["livre book","📖"],["enfant jouet kids","🧸"],["animaux animal","🐾"],["laverie blanchisserie","🧺"],["visa taxe tax","🛂"],["billet ticket entree","🎫"]];
const POOL="🎯 🎨 🌟 🧩 🎈 🎪 🏺 🌋 🗿 🎡 🛶 🪂 🧗 🏄 🤿 🎣 ⛵ 🚁 🔭 🎻 🎲 🏕 🌅 🌸 🍀 🪁 🧿 🪄 🎠 🛖".split(" ");
const usedIc=()=>new Set(CATS.map(c=>c[1]));
function ucSuggest(name){const tk=nz(name).split(" ").filter(Boolean),u=usedIc(),out=[];KW.forEach(([k,e])=>{if(k.split(" ").some(w=>tk.some(x=>x.startsWith(w))))e.split(" ").forEach(x=>{if(!u.has(x)&&!out.includes(x))out.push(x)})});POOL.forEach(x=>{if(!u.has(x)&&!out.includes(x))out.push(x)});return out}
function ucAll(tr){const s=new Set(ST.set.uc||[]);if(tr)exL(tr).forEach(e=>{if(typeof e.cat==="string"&&e.cat.startsWith("u:"))s.add(e.cat)});return[...s]}
function syncCats(){CATS.length=6;ucAll(TR()).forEach(id=>{const p=id.split(":");if(p.length<3)return;CATS.push([id,p[1]]);const nm=p.slice(2).join(":");addStrings({fr:{["c_"+id]:nm},en:{["c_"+id]:nm}})})}
function ucMake(name,icon){name=String(name||"").replace(/:/g," ").trim().slice(0,24);if(!name||!icon)return null;if(CATS.some(c=>nz(t("c_"+c[0]))===nz(name)))return null;const id="u:"+icon+":"+name;ST.set.uc=(ST.set.uc||[]).filter(x=>x!==id).concat(id);save();syncCats();return id}
let UC={list:[],ic:0};
function ucDecor(){const s=$("ee5");if(!s||$("ucbtn"))return;s.insertAdjacentHTML("afterend",`<button type="button" class="la" id="ucbtn" onclick="ucOpen()" style="display:block;margin:4px 16px">${esc(t("uc_new"))}</button><div id="ucbox"></div>`)}
function ucOpen(){$("ucbtn").style.display="none";$("ucbox").innerHTML=`<div class="card" style="margin:8px 16px"><div style="display:flex;gap:8px;align-items:center"><button type="button" id="uci" class="ucib" style="font-size:24px;width:52px" onclick="ucNext()">❔</button><input class="in" id="ucn" style="margin:0;flex:1;width:auto" maxlength="24" placeholder="${esc(t("uc_name"))}" oninput="ucSug()"></div><p class="note" id="ucerr" style="color:#dc2626"></p><button type="button" class="btn" style="margin:6px 0 0;width:100%" onclick="ucAddNow()">${esc(t("uc_make"))}</button></div>`;ucSug();$("ucn").focus()}
function ucSug(){UC.list=ucSuggest($("ucn").value);UC.ic=0;$("uci").textContent=UC.list[0]||"❔"}
function ucNext(){if(!UC.list.length)return;UC.ic=(UC.ic+1)%UC.list.length;$("uci").textContent=UC.list[UC.ic]}
function ucAddNow(){const id=ucMake($("ucn").value,UC.list[UC.ic]);if(!id){$("ucerr").textContent=t("uc_dup");return}$("ee5").innerHTML=CATS.map(c=>`<option value="${esc(c[0])}" ${c[0]===id?"selected":""}>${c[1]} ${esc(t("c_"+c[0]))}</option>`).join("");$("ucbox").innerHTML="";$("ucbtn").style.display="block"}
{const _e=exForm;exForm=function(){syncCats();const r=_e.apply(this,arguments);try{ucDecor()}catch(e){}return r}}
{const _r=render;render=function(){try{syncCats()}catch(e){}const x=_r.apply(this,arguments);try{mcDraw()}catch(e){}return x}}
const s=document.createElement("style");s.textContent=".shh{position:sticky;top:0;height:0;z-index:5}.shx{position:absolute;top:6px;inset-inline-end:12px;width:34px;height:34px;border-radius:50%;border:0;background:#e2e8f0;color:#475569;font-size:15px;line-height:1;padding:0}html.dark .shx{background:#26334d;color:#cbd5e1}#sheet h3{padding-inline-end:48px}.mch{display:flex;align-items:center;gap:8px;cursor:pointer}.mch b{flex:1}.mch small{color:var(--mut)}.mca{color:var(--g2);font-size:28px;font-weight:700;line-height:1;display:inline-block;transition:transform .2s}.mca.on{transform:rotate(90deg)}html.dark .mca{color:#5eead4}#dkmap{height:250px;margin-top:10px;border-radius:14px;overflow:hidden;background:#cbd5e1}#mcard .tdr{border-bottom:1px solid var(--ln)}.st.stsh{transition:transform .15s}.st.stdrag{position:relative;z-index:6;background:#fff;box-shadow:0 8px 22px #0f172a45;border-radius:12px;transition:none;opacity:.97}html.dark .st.stdrag{background:#16213a}.ucib{border:0;background:var(--ln);border-radius:12px;height:46px}html.dark .ucib{background:#26334d}";document.head.appendChild(s);
Object.assign(window,{mcToggle,mcFull,swipeDay,stReorder,ucOpen,ucSug,ucNext,ucAddNow,ucSuggest,ucMake,syncCats,mcDraw})})();
