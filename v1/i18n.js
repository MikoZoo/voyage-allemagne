/* Voyage 0.1 - moteur de langue. Une langue = un dictionnaire. Réglage propre à chaque téléphone. */
const I18N={
fr:{app:"Voyage",ob1t:"Tout votre voyage dans la poche",ob1p:"Programme, billets, météo et trajets au même endroit, même sans réseau.",ob2t:"Avant, pendant, après",ob2p:"Préparez, vivez et gardez le souvenir de chaque voyage, dans une seule appli.",ob3t:"À plusieurs, sans prise de tête",ob3p:"Chacun sa langue et sa devise sur son téléphone, un seul programme pour tout le groupe.",next:"Suivant",skip:"Passer",start:"Commencer",
mytrips:"Mes voyages",hello:"Bonjour 👋",tripsN:"{n} voyage(s)",none:"Aucun voyage pour l'instant",newtrip:"+ Nouveau voyage",edit:"Modifier",back:"Retour",soon:"Bientôt disponible",avail:"Disponible dans la version {v}",
s_now:"En cours · J{d}",s_in:"Dans {n} j",s_past:"Terminé",days:"{n} jours",
before:"Avant",during:"Pendant",after:"Après",
f_res:"Réservations",f_pack:"Valise intelligente",f_budget:"Budget prévu",f_tix:"Billets hors ligne",f_today:"Aujourd'hui",f_exp:"Dépenses",f_map:"Carte du jour",f_journal:"Carnet de voyage",f_bilan:"Bilan des dépenses",f_export:"Export PDF",f_cal:"Agenda",
tname:"Nom du voyage",tname_ph:"Ex : Italie 2028",country:"Pays",choose_country:"Choisir le pays",no_country:"Choisir plus tard",tstart:"Date de départ",tdays:"Nombre de jours",maincur:"Devise du voyage",people:"Voyageurs (un prénom par ligne, jusqu'à 8)",people_ph:"Moi",save:"Enregistrer",cancel:"Annuler",del:"Supprimer ce voyage",del_ok:"Supprimer ce voyage et ses données sur ce téléphone ?",req:"Le nom et la date de départ sont obligatoires.",title_q:"Titre du voyage",
settings:"Réglages",language:"Langue",lang_note:"D'autres langues arrivent. Votre langue reste sur ce téléphone : chacun choisit la sienne.",dcur:"Ma devise",dmode:"Affichage des montants",m_mine:"Ma devise seulement",m_both:"Ma devise puis la devise d'origine",m_orig:"La devise d'origine puis ma devise",preview:"Aperçu",local_note:"Ces réglages restent sur ce téléphone et ne sont jamais partagés.",version:"Version",
ptitle:"Passez en Premium",psub:"Avant, pendant, après : tout inclus",free:"Gratuit",prem:"Premium",r1:"Programme et valise",r2:"Billets hors ligne",r3:"Synchro entre voyageurs",r4:"Dépenses et devises",r5:"Import de réservations (IA)",r6:"Plan B pluie, carnet",r7:"Ma journée par voyageur",r8:"Export PDF et agenda",unl:"Illimité",basic:"Base",full:"Complet",
p_year:"Annuel",p_year_d:"Voyages illimités",p_trip:"Pass voyage",p_trip_d:"Un seul voyage, sans abonnement",per_year:"par an",once:"une fois",best:"LE PLUS CHOISI",trial:"Essayer 7 jours gratuitement",mock:"Présentation : aucun paiement n'est possible.",promo_q:"Vous avez un code ?",promo_cta:"Saisir un code promo",
nav1:"Voyages",nav2:"Premium",nav3:"Réglages"},
en:{app:"Voyage",ob1t:"Your whole trip in your pocket",ob1p:"Itinerary, tickets, weather and routes in one place, even offline.",ob2t:"Before, during, after",ob2p:"Plan it, live it and keep the memories of every trip in a single app.",ob3t:"Together, hassle-free",ob3p:"Everyone keeps their own language and currency on their phone, with one shared plan for the group.",next:"Next",skip:"Skip",start:"Get started",
mytrips:"My trips",hello:"Hello 👋",tripsN:"{n} trip(s)",none:"No trips yet",newtrip:"+ New trip",edit:"Edit",back:"Back",soon:"Coming soon",avail:"Available in version {v}",
s_now:"Ongoing · D{d}",s_in:"In {n} d",s_past:"Finished",days:"{n} days",
before:"Before",during:"During",after:"After",
f_res:"Bookings",f_pack:"Smart packing list",f_budget:"Planned budget",f_tix:"Offline tickets",f_today:"Today",f_exp:"Expenses",f_map:"Map of the day",f_journal:"Travel journal",f_bilan:"Expense summary",f_export:"PDF export",f_cal:"Calendar",
tname:"Trip name",tname_ph:"E.g. Italy 2028",country:"Country",choose_country:"Choose a country",no_country:"Choose later",tstart:"Start date",tdays:"Number of days",maincur:"Trip currency",people:"Travelers (one name per line, up to 8)",people_ph:"Me",save:"Save",cancel:"Cancel",del:"Delete this trip",del_ok:"Delete this trip and its data on this phone?",req:"Name and start date are required.",title_q:"Trip title",
settings:"Settings",language:"Language",lang_note:"More languages are coming. Your language stays on this phone: everyone picks their own.",dcur:"My currency",dmode:"How amounts are shown",m_mine:"My currency only",m_both:"My currency, then the original",m_orig:"The original currency, then mine",preview:"Preview",local_note:"These settings stay on this phone and are never shared.",version:"Version",
ptitle:"Go Premium",psub:"Before, during, after: all included",free:"Free",prem:"Premium",r1:"Itinerary and packing list",r2:"Offline tickets",r3:"Sync between travelers",r4:"Expenses and currencies",r5:"Booking import (AI)",r6:"Rain plan B, journal",r7:"My day per traveler",r8:"PDF and calendar export",unl:"Unlimited",basic:"Basic",full:"Full",
p_year:"Yearly",p_year_d:"Unlimited trips",p_trip:"Trip pass",p_trip_d:"One trip, no subscription",per_year:"per year",once:"one-time",best:"MOST POPULAR",trial:"Try free for 7 days",mock:"Preview: no payment is possible.",promo_q:"Have a code?",promo_cta:"Enter a promo code",
nav1:"Trips",nav2:"Premium",nav3:"Settings"}
};
const LANGS=[["fr","Français"],["en","English"]];
const RTL=["ar","he","fa","ur"];
let LANG="fr";
function setLang(l){LANG=I18N[l]?l:"en";document.documentElement.lang=LANG;document.documentElement.dir=RTL.includes(LANG)?"rtl":"ltr"}
function t(k,p){let s=(I18N[LANG]&&I18N[LANG][k])||I18N.fr[k]||k;if(p)for(const x in p)s=s.split("{"+x+"}").join(p[x]);return s}
function dfmt(d,o){try{return new Intl.DateTimeFormat(LANG,o).format(d)}catch(e){return d.toDateString()}}
function cname(cc){try{return new Intl.DisplayNames([LANG],{type:"region"}).of(cc)}catch(e){return cc}}
function flagOf(cc){return cc?String.fromCodePoint(...[...cc.toUpperCase()].map(x=>127397+x.charCodeAt(0))):"🌍"}
const CC="AD AE AF AG AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FR GA GB GD GE GH GM GN GQ GR GT GW GY HK HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KM KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MK ML MM MN MO MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NZ OM PA PE PG PH PK PL PT PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS SV SY SZ TD TG TH TJ TM TN TO TR TT TW TZ UA UG US UY UZ VA VE VN VU WS YE ZA ZM ZW".split(" ");
function countries(){return CC.map(c=>({c,n:cname(c)})).sort((a,b)=>a.n.localeCompare(b.n,LANG))}
