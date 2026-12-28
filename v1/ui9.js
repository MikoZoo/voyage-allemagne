/* Voyage 0.9.10 - barre du bas plus petite, indépendante de la taille du texte, avec réglage de hauteur dans Réglages › Apparence. */
addStrings({
fr:{nl_t:"Barre du bas",nl_n:"Si les icônes sont coupées en bas, montez la barre. Si elles sont trop hautes, descendez-la.",nl_v:"Hauteur au-dessus du bord : {n} px"},
en:{nl_t:"Bottom bar",nl_n:"If the icons are cut off at the bottom, raise the bar. If they are too high, lower it.",nl_v:"Height above the edge: {n} px"},
es:{nl_t:"Barra inferior",nl_n:"Si los iconos se cortan abajo, sube la barra. Si están muy altos, bájala.",nl_v:"Altura sobre el borde: {n} px"},
de:{nl_t:"Untere Leiste",nl_n:"Wenn die Symbole unten abgeschnitten sind, Leiste anheben. Wenn sie zu hoch sind, absenken.",nl_v:"Höhe über dem Rand: {n} px"}});
(function(){const s=document.createElement("style");s.textContent="html #nav,html.short #nav{padding:.3rem .2rem calc(.25rem + var(--lift,12px))!important}#nav button{font-size:.68rem!important;padding:.1rem 0!important}#nav button span{font-size:1.35rem!important;line-height:1.15!important}#main{padding-bottom:calc(4rem + var(--lift,12px))!important}#fab{bottom:calc(4.2rem + var(--lift,12px))!important}";document.head.appendChild(s)})();
function navLiftApply(v){document.documentElement.style.setProperty("--lift",v+"px")}
navLiftApply(LS.get("navlift",12));
function navLift(v){v=Math.max(0,Math.min(60,+v||0));LS.set("navlift",v);navLiftApply(v);const e=$("nlv");if(e)e.textContent=t("nl_v",{n:v})}
{const _t=PG.theme;PG.theme=()=>{const v=LS.get("navlift",12);return _t()+`<div class="lbl">${t("nl_t")}</div><div class="card"><div id="nlv" style="font-weight:700">${t("nl_v",{n:v})}</div><input type="range" min="0" max="60" step="2" value="${v}" oninput="navLift(this.value)" style="width:100%;margin:.7rem 0 .2rem"></div><p class="note">${t("nl_n")}</p>`}}
