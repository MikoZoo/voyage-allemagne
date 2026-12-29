/* Voyage 0.9.11, allégé en 0.9.29 : la barre du bas n'existe plus depuis 0.9.14, donc son réglage de hauteur (retiré des Réglages par ui10.js) est supprimé. Reste la position du bouton rapide, qui suit le décalage enregistré. */
(function(){const s=document.createElement("style");s.textContent="#fab{bottom:calc(54px + var(--lift,6px))!important}";document.head.appendChild(s)})();
document.documentElement.style.setProperty("--lift",LS.get("navlift",6)+"px");
