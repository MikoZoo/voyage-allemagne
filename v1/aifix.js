/* Voyage 0.9.5 - IA : si Google répond « surchargé » (503) ou « limite » (429), nouvel essai puis autres modèles gratuits ; délai maximum de 30 s par appel ; message d'erreur plus précis. */
addStrings({fr:{a_e_busy:"Le service de Google est surchargé (erreur {c}). Réessayez dans une minute ; l'appli a déjà essayé d'autres modèles.",a_e_net2:"Pas de réseau, ou service injoignable ({c})."},en:{a_e_busy:"Google's service is overloaded (error {c}). Try again in a minute; the app already tried other models.",a_e_net2:"No network, or service unreachable ({c})."},es:{a_e_busy:"El servicio de Google está saturado (error {c}). Inténtalo de nuevo en un minuto; la app ya probó otros modelos.",a_e_net2:"Sin red, o servicio inaccesible ({c})."},de:{a_e_busy:"Der Google-Dienst ist überlastet (Fehler {c}). Bitte in einer Minute erneut versuchen; die App hat schon andere Modelle probiert.",a_e_net2:"Kein Netz oder Dienst nicht erreichbar ({c})."}});
async function aiAlt(){let a=LS.get("ai-models",null);if(a&&a.length)return a;const r=await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200",{headers:{"x-goog-api-key":AIK()}});if(!r.ok)throw r.status;const j=await r.json();a=(j.models||[]).filter(x=>(x.supportedGenerationMethods||[]).includes("generateContent")&&/^models\/gemini-[\d.]+-flash(-lite)?$/.test(x.name)).map(x=>x.name.replace("models/","")).sort((x,y)=>y.localeCompare(x,undefined,{numeric:true}));LS.set("ai-models",a);return a}
{const _p=aiJson,wait=ms=>new Promise(r=>setTimeout(r,ms)),busy=e=>e===503||e===500||e===502||e===504||e==="net",alt=e=>busy(e)||e===429;
aiJson=async function(p){let last;try{return await _p(p)}catch(e){last=e}
 if(!alt(last))throw last;
 if(busy(last)){await wait(1500);try{return await _p(p)}catch(e){last=e}if(!alt(last))throw last}
 let list=[];try{list=await aiAlt()}catch(e){}
 const cur=LS.get("ai-model","");
 for(const m of list.filter(x=>x!==cur).slice(0,3)){LS.set("ai-model",m);try{const r=await _p(p);LS.set("ai-model",cur);return r}catch(e){last=e;if(!alt(last)&&last!==404)break}}
 LS.set("ai-model",cur);throw last}}
{const _e=aiErr;aiErr=function(e){if(e===503||e===500||e===502||e===504||e===429&&false)return t("a_e_busy",{c:e});if(e==="net"||e instanceof TypeError)return t("a_e_net2",{c:"réseau"});return _e(e)}}

addStrings({fr:{a_e_slow:"Google ne répond pas (délai dépassé). Réessayez dans une minute."},en:{a_e_slow:"Google is not responding (timed out). Try again in a minute."},es:{a_e_slow:"Google no responde (tiempo agotado). Inténtalo de nuevo en un minuto."},de:{a_e_slow:"Google antwortet nicht (Zeitüberschreitung). Bitte in einer Minute erneut versuchen."}});
{const _f=window.fetch;window.fetch=function(u,o){if(typeof u==="string"&&u.indexOf("generativelanguage.googleapis.com")>=0&&typeof AbortController!=="undefined"){const c=new AbortController(),id=setTimeout(()=>{window.__aiT=Date.now();c.abort()},window.AI_TO||30000);return _f.call(window,u,Object.assign({},o||{},{signal:c.signal})).finally(()=>clearTimeout(id))}return _f.call(window,u,o)}}
{const _e2=aiErr;aiErr=function(e){if(e==="net"&&window.__aiT&&Date.now()-window.__aiT<180000)return t("a_e_slow");return _e2(e)}}
