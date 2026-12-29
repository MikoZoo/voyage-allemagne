/* 0.9.39 - Réglages : « Langue et affichage » et « Apparence » ne font plus qu'une page (langue, taille du texte, thème clair/sombre). */
addStrings({fr:{m_lang:"Langue, affichage et thème",m_lang_d:"Langue, taille du texte, thème clair ou sombre"},en:{m_lang:"Language, display and theme",m_lang_d:"Language, text size, light or dark theme"}});
(function(){
const i=MENU.findIndex(m=>m[0]==="theme");if(i>=0&&PG.theme&&PG.lang){MENU.splice(i,1);const _l=PG.lang;PG.lang=()=>_l()+PG.theme();
 if(typeof HA!=="undefined")HA.forEach(h=>{if(h.act&&h.act.p==="theme")h.act.p="lang"})}})();
