/* Voyage 0.8.5 - en-têtes compacts, bouton « une phrase » dans la barre du bas, textes plus petits, recherche expliquée. */
addStrings({fr:{q_nav:"Une phrase",f_search:"Rechercher dans mon voyage",sr_note:"Cherche dans votre programme, vos notes, vos hôtels et vos réservations. Ce n'est pas une recherche sur Internet."},en:{q_nav:"One sentence",f_search:"Search my trip",sr_note:"Searches your itinerary, notes, hotels and bookings. This is not an internet search."}});
Object.assign(FS,{s:.8,n:.9,l:1,x:1.15});
(function(){const s=document.createElement("style");s.textContent=`
.hero{padding:calc(env(safe-area-inset-top,0px) + .6rem) .9rem .7rem!important;border-radius:0 0 1.3rem 1.3rem!important;display:flex;flex-wrap:wrap;align-items:center;column-gap:.5rem;row-gap:0;min-height:3.3rem}
.hero:has(.gear[style*="inset-inline-start"]){padding-inline-start:3.4rem!important}
.hero:has(.gear:not([style*="inset-inline-start"])){padding-inline-end:3.4rem!important}
.hero h1{font-size:1.3rem!important;margin:0!important;line-height:1.25;flex:1 1 0;min-width:0;overflow-wrap:anywhere}
.hero small{font-size:.8rem!important;margin:0!important;flex:1 0 100%;opacity:.92}
.hero .hl{margin:0!important;font-size:.85rem!important}.hero .hl b{font-size:1.3rem!important}
.gear{width:2.3rem!important;height:2.3rem!important;font-size:1.15rem!important;border-radius:.8rem!important;top:calc(env(safe-area-inset-top,0px) + .55rem)!important}
.seg{margin:.6rem .9rem!important}.seg button{padding:.5rem .3rem!important}
.card{margin:.5rem .9rem!important;padding:.8rem!important}
.grid{gap:.55rem!important}.grid div{min-height:5rem!important;padding:.65rem .4rem!important}.grid span{font-size:1.9rem!important}
.btn{margin:.5rem .9rem!important;min-height:2.9rem!important;padding:.65rem!important}
.chips{padding:.5rem .9rem .1rem!important}.chips button{width:3.3rem!important;padding:.3rem 0!important}
.st{padding:.6rem 0!important}
.mrow{padding:.75rem 1rem!important;margin:.4rem .9rem!important}
.note{margin:.4rem 1.1rem!important}.lbl{margin:.7rem 1.1rem .3rem!important}
#nav{padding:.3rem .25rem calc(.35rem + env(safe-area-inset-bottom,0px))!important}#nav button span{font-size:1.45rem!important;line-height:1.1!important}
#main{padding-bottom:calc(4.6rem + env(safe-area-inset-bottom,0px))!important}
`;document.head.appendChild(s)})();
{const _vT=vTrip;vTrip=function(){const h=_vT();if(V.sub)return h;const tr=TR();if(!tr)return h;const s=status(tr);
 return h.replace(/<div class="hero">[\s\S]*?<\/small><\/div>/,`<div class="hero"><button class="gear" style="inset-inline-start:14px;inset-inline-end:auto" onclick="go('home')">‹</button><h1 class="tap" onclick="renameTrip('${tr.id}')"><span onclick="event.stopPropagation();pickCountry('${tr.id}')">${flagOf(tr.cc)}</span> ${esc(tr.name)}</h1><small class="tap" onclick="tripForm('${tr.id}')">📅 ${esc(range(tr))} · ${t("days",{n:tr.n})} · ${esc(s.s)}${tr.cc?" · "+esc(cname(tr.cc)):""}</small></div>`)}}
{const _vS=vSub;vSub=function(tr){return _vS(tr).replace(/<div class="hl"[^>]*><b>([\s\S]*?)<\/b><span>([\s\S]*?)<\/span><\/div><h1>([\s\S]*?)<\/h1>/,"<h1>$3</h1><small>$1 $2</small>")}}
function fabUpdate(){const f=$("fab");if(f)f.remove();const n=$("nav");if(!n||!(V.scr==="trip"&&TR()))return;const b=n.querySelector("button");if(b)b.insertAdjacentHTML("afterend",`<button onclick="qOpen()"><span>💬</span>${t("q_nav")}</button>`)}
{const _sv=MOD.search.view;MOD.search.view=tr=>`<p class="note">${t("sr_note")}</p>`+_sv(tr)}
HK.boot.push(()=>{applyFs();render()});
