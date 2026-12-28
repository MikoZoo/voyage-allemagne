/* Voyage 0.9.13 - interface épurée : plus de barre du bas. Réglages (⚙️) et « Une phrase » (💬) en haut à droite ; Premium et Aide dans Réglages. La bande sous l'appli prend la couleur du fond. */
addStrings({
fr:{m_prem:"Premium",m_prem_d:"Offres et comparatif",q_top:"Ajouter en une phrase",set_bk:"Retour"},
en:{m_prem:"Premium",m_prem_d:"Plans and comparison",q_top:"Add in one sentence",set_bk:"Back"}});
(function(){const s=document.createElement("style");s.textContent="#nav{display:none!important}#main{padding-bottom:calc(1.4rem + env(safe-area-inset-bottom,0px))!important}.hero.two{padding-inline-end:6.2rem!important}html,html body{background:var(--bg)!important}";document.head.appendChild(s)})();
MENU.splice(MENU.length-1,0,["prem","✨"]);PG.prem=()=>vPrem();
{const _t=PG.theme;PG.theme=()=>{const h=_t(),k=h.indexOf(`<div class="lbl">${t("nl_t")}</div>`);return k>=0?h.slice(0,k):h}}
{const _g=go;go=function(s,id){if(s==="set"&&V.scr==="trip"&&V.tid)V.setFrom=V.tid;else if(s!=="set")V.setFrom=null;return _g.apply(this,arguments)}}
function setBack(){const f=V.setFrom;if(f&&ST.trips.some(x=>x.id===f))go("trip",f);else go("home")}
function topBtns(){const h=document.querySelector("#main .hero");if(!h||V.scr==="ob")return;h.querySelectorAll(".tb").forEach(b=>b.remove());
 const isL=b=>/inset-inline-start/.test(b.getAttribute("style")||""),L=[...h.querySelectorAll(".gear")];
 if(V.scr==="set"){if(!L.some(isL)&&!$("main").innerText.includes(t("st_ret")))h.insertAdjacentHTML("afterbegin",`<button class="gear tb" style="inset-inline-start:14px;inset-inline-end:auto" onclick="setBack()">‹</button>`);h.classList.remove("two");return}
 L.filter(b=>!isL(b)).forEach(b=>b.remove());h.querySelectorAll("button").forEach(b=>{if(/^(\?|❓)$/.test(b.textContent.trim()))b.remove()});
 const trip=V.scr==="trip"&&TR();
 h.insertAdjacentHTML("afterbegin",`<button class="gear tb" onclick="go('set')">⚙️</button>`+(trip?`<button class="gear tb" style="inset-inline-end:calc(14px + 2.3rem + .5rem)" title="${esc(t("q_top"))}" onclick="qOpen()">💬</button>`:""));h.classList.toggle("two",!!trip)}
(function(){const m=$("main");if(m&&window.MutationObserver)new MutationObserver(()=>topBtns()).observe(m,{childList:true});topBtns()})();
