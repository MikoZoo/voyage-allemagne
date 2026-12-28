/* Voyage 0.9.15 - détection du téléphone au tout début (avant le premier affichage) : classes sur <html> et réglages de hauteur adaptés, mémorisés sur le téléphone. */
(function(){var d=document.documentElement,n=navigator,ua=n.userAgent||"",ios=/iPhone|iPad|iPod/.test(ua)||(n.platform==="MacIntel"&&n.maxTouchPoints>1),and=/Android/.test(ua),pwa=!!n.standalone||(window.matchMedia&&matchMedia("(display-mode: standalone)").matches),sw=Math.min(screen.width,screen.height),sh=Math.max(screen.width,screen.height),c=[];
 if(ios)c.push("ios");if(and)c.push("and");if(pwa)c.push("pwa");if(sw>=540)c.push("wide");if(sw<=360||sh<=700)c.push("small");if(sh/sw>=2.05)c.push("tall");
 d.className=(d.className+" "+c.join(" ")).trim();
 try{var p=JSON.stringify({ios:ios,and:and,pwa:pwa,w:sw,h:sh,ua:ua.slice(0,80)}),k="vp1-dev";if(localStorage.getItem(k)!==p)localStorage.setItem(k,p)}catch(e){}
 var s=document.createElement("style");
 s.textContent="html.ios.pwa,html.ios.pwa body{height:100vh!important}@media(max-width:599px){html.ios.pwa #app{height:100vh!important;bottom:auto!important}}html.and #app{height:100dvh}@media(min-width:600px){body{align-items:center!important}#app{height:min(880px,calc(100vh - 32px))!important;height:min(880px,calc(100dvh - 32px))!important}}html.small .hero h1{font-size:1.15rem!important}html.small .card{margin-left:.6rem!important;margin-right:.6rem!important}";
 d.appendChild(s)})();
