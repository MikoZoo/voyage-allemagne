/* Voyage 0.7 - sauvegarde et restauration : un fichier JSON créé sur le téléphone, sans envoi sur Internet. */
addStrings({
fr:{bk_btn:"Sauvegarde et restauration",bk_t:"Sauvegarde",bk_exp:"Exporter tous mes voyages",bk_files:"Inclure les billets (fichier plus lourd)",bk_imp:"Restaurer depuis un fichier",bk_note:"Le fichier est créé sur ce téléphone, sans envoi sur Internet. Il contient vos voyages, dépenses, carnet et, si coché, vos billets. Gardez-le en lieu sûr : il n'est pas chiffré.",bk_ok:"{n} voyage(s) restauré(s)",bk_bad:"Fichier de sauvegarde invalide.",bk_exists:"Le voyage « {n} » existe déjà. OK = le remplacer, Annuler = l'ajouter en copie.",bk_none:"Aucun voyage à sauvegarder."},
en:{bk_btn:"Backup and restore",bk_t:"Backup",bk_exp:"Export all my trips",bk_files:"Include tickets (larger file)",bk_imp:"Restore from a file",bk_note:"The file is created on this phone, nothing is uploaded. It holds your trips, expenses, journal and, if ticked, your tickets. Keep it safe: it is not encrypted.",bk_ok:"{n} trip(s) restored",bk_bad:"Invalid backup file.",bk_exists:"The trip \"{n}\" already exists. OK = replace it, Cancel = add it as a copy.",bk_none:"No trips to back up."}});
HK.set.push(()=>`<button class="btn alt" onclick="bkOpen()">💾 ${t("bk_btn")}</button>`);
function bkOpen(){sheet(`<h3>${t("bk_t")}</h3><p class="note">${t("bk_note")}</p><label class="tmc" style="margin:6px 16px"><input type="checkbox" id="bkf">${t("bk_files")}</label><button class="btn" onclick="bkExport()">⬇️ ${t("bk_exp")}</button><label class="lbl">${t("bk_imp")}</label><input class="in" id="bki" type="file" accept="application/json,.json" onchange="bkImport()"><button class="btn alt" onclick="closeSheet()">${t("back")}</button>`)}
async function bkExport(){if(!ST.trips.length){toast(t("bk_none"));return}const inc=$("bkf").checked,o={app:"vp1",v:1,date:new Date().toISOString(),trips:ST.trips,files:{}};
 if(inc){for(const tr of ST.trips)for(const x of(tr.tix||[])){const r=await IDBF.op("get",x.id);if(r)o.files[x.id]={ty:r.ty,b:b64(new Uint8Array(r.buf))}}}
 dl("voyage-sauvegarde-"+ymd(new Date())+".json","application/json",JSON.stringify(o));closeSheet()}
async function bkImport(){const f=$("bki").files[0];if(!f)return;let o;try{o=JSON.parse(await f.text())}catch(e){}
 if(!o||o.app!=="vp1"||!Array.isArray(o.trips)){toast(t("bk_bad"));return}let n=0;o.files=o.files||{};
 for(const t0 of o.trips){if(!t0||!t0.id||!Array.isArray(t0.days)||!t0.start||!Array.isArray(t0.people))continue;const tr=JSON.parse(JSON.stringify(t0)),ex=ST.trips.findIndex(x=>x.id===tr.id);let copy=false;
  if(ex>=0){if(confirm(t("bk_exists",{n:tr.name})))ST.trips.splice(ex,1);else copy=true}
  if(copy){tr.id=uid();tr.name=tr.name+" (copie)";(tr.tix||[]).forEach(x=>{const old=x.id;x.id=uid();x.up=0;if(o.files[old])o.files[x.id]=o.files[old]})}else ST.dead=ST.dead.filter(d=>d!==tr.id);
  for(const x of(tr.tix||[])){const fl=o.files[x.id];if(fl){const u8=ub64(fl.b);await IDBF.op("put",x.id,{ty:fl.ty,buf:u8.buffer},"readwrite");TXF.add(x.id)}}
  ST.trips.push(tr);n++}
 save();closeSheet();render();toast(t("bk_ok",{n}))}
