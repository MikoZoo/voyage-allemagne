/* Voyage 0.6 - confidentialité et sources : modèle d'information, à faire valider avant toute diffusion publique. */
addStrings({
fr:{l_btn:"Confidentialité et sources",l_title:"Confidentialité et sources",l_draft:"Texte d'information de la version de test. Il devra être relu et validé (juridiquement) avant toute diffusion publique ou commerciale.",
l_p1:"Vos données",l_p1t:"Voyages, programme, listes, dépenses, billets et carnet sont enregistrés sur votre téléphone. Si vous activez la synchronisation, ils sont envoyés dans la base Firebase indiquée dans les réglages, sous un code secret ; les billets sont chiffrés avant l'envoi.",
l_p2:"Réglages personnels",l_p2t:"La langue, les devises, la source des taux, la navigation, la taille du texte et la clé de l'assistant IA restent sur ce téléphone et ne sont jamais synchronisés.",
l_p3:"Services externes utilisés",l_p3t:"OpenStreetMap et Nominatim (carte et recherche de lieux), Open-Meteo.com (météo, licence CC BY 4.0), ExchangeRate-API (taux de change), Leaflet (affichage de la carte). Ces services reçoivent les lieux ou monnaies demandés, et votre adresse IP.",
l_p4:"Assistant IA (facultatif)",l_p4t:"Si vous ajoutez une clé, les textes que vous soumettez sont envoyés à Google (Gemini). Le niveau gratuit peut permettre à Google d'utiliser ces textes. N'y mettez rien de sensible.",
l_p5:"Contrôle",l_p5t:"Vous pouvez supprimer un voyage, la clé IA ou la synchronisation à tout moment. Aucun compte ni publicité."},
en:{l_btn:"Privacy and sources",l_title:"Privacy and sources",l_draft:"Information text for the test version. It must be reviewed and legally validated before any public or commercial release.",
l_p1:"Your data",l_p1t:"Trips, itinerary, lists, expenses, tickets and journal are stored on your phone. If you turn sync on, they are sent to the Firebase database set in Settings, under a secret code; tickets are encrypted before upload.",
l_p2:"Personal settings",l_p2t:"Language, currencies, rate source, navigation, text size and the AI assistant key stay on this phone and are never synced.",
l_p3:"External services used",l_p3t:"OpenStreetMap and Nominatim (map and place search), Open-Meteo.com (weather, CC BY 4.0 licence), ExchangeRate-API (exchange rates), Leaflet (map display). These services receive the places or currencies requested, and your IP address.",
l_p4:"AI assistant (optional)",l_p4t:"If you add a key, the texts you submit are sent to Google (Gemini). The free tier may let Google use those texts. Do not put anything sensitive in them.",
l_p5:"Control",l_p5t:"You can delete a trip, the AI key or sync at any time. No account, no ads."}});
HK.set.push(()=>`<button class="btn alt" onclick="legalOpen()">🔒 ${t("l_btn")}</button>`);
function legalOpen(){sheet(`<h3>${t("l_title")}</h3><p class="note" style="color:#b45309">${t("l_draft")}</p>`+[1,2,3,4,5].map(n=>`<div class="card"><b>${t("l_p"+n)}</b><p style="margin:6px 0 0">${t("l_p"+n+"t")}</p></div>`).join("")+`<button class="btn alt" onclick="closeSheet()">${t("back")}</button>`)}
