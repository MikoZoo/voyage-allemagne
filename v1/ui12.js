/* 0.9.17 - droits d'accès (tout débloqué), synchro plus fiable au retour sur l'appli, bouton de test de la synchro. */
const PLAN={tier:"founder"};
function can(f){return PLAN.tier==="founder"||(PLAN.features||[]).includes(f)}
addStrings({
fr:{sy_test:"Tester la synchro",sy_test_ok:"Synchro OK ({n} ms)",sy_test_ko:"Échec : vérifiez la connexion et les règles Firebase",sy_last:"Dernière réception : {h}",sy_none:"Aucune réception pour l'instant"},
en:{sy_test:"Test sync",sy_test_ok:"Sync OK ({n} ms)",sy_test_ko:"Failed: check the connection and the Firebase rules",sy_last:"Last received: {h}",sy_none:"Nothing received yet"}});
{const _o=onEv;onEv=async function(){SY.last=Date.now();return _o.apply(this,arguments)}}
async function syTest(){if(!SYC()||!SY.root){toast(t("sy_off"));return}const t0=Date.now(),v="ping"+t0;
 try{const r=await fetch(SY.root+"/z_ping.json",{method:"PUT",body:JSON.stringify({ts:t0,v})});if(!r.ok)throw 0;const g=await(await fetch(SY.root+"/z_ping.json")).json();if(!g||g.v!==v)throw 0;toast(t("sy_test_ok",{n:Date.now()-t0}))}catch(e){toast(t("sy_test_ko"))}}
HK.set.push(()=>{if(!SYC())return"";const h=SY.last?new Date(SY.last).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"";
 return`<button class="btn alt" onclick="syTest()">${t("sy_test")}</button><p class="note">${h?t("sy_last",{h}):t("sy_none")}</p>`});
let HID=0;
function syWake(){if(!SYC())return;if(document.hidden){HID=Date.now();return}if(HID&&Date.now()-HID>15000){HID=0;syncStart()}else if(SY.on)flush()}
document.addEventListener("visibilitychange",syWake);addEventListener("pageshow",()=>{if(SYC()&&SY.on){HID=0;syncStart()}});
