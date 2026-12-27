/* Voyage 0.3 - billets hors ligne : photos et PDF, stockés sur le téléphone, chiffrés avant envoi vers la synchro. */
addStrings({
fr:{x_add:"+ Ajouter un billet",x_none:"Aucun billet pour l'instant",x_name:"Nom",x_name_ph:"Ex : Train Munich → Berlin",x_day:"Jour",x_file:"Photo ou PDF",x_big:"PDF trop lourd (3,5 Mo maximum).",x_nofile:"Choisissez un fichier.",x_note:"Les billets restent disponibles sans réseau. Avant l'envoi vers la synchro, ils sont chiffrés : seuls vos téléphones peuvent les lire.",x_local:"Sur ce téléphone",x_wait:"En attente de réception",x_up:"En attente d'envoi",x_del:"Supprimer le billet",x_err:"Fichier illisible.",x_open_err:"Pas encore reçu : connectez-vous au réseau."},
en:{x_add:"+ Add a ticket",x_none:"No tickets yet",x_name:"Name",x_name_ph:"E.g. Train Munich → Berlin",x_day:"Day",x_file:"Photo or PDF",x_big:"PDF too large (3.5 MB max).",x_nofile:"Choose a file.",x_note:"Tickets stay available offline. Before being sent to sync they are encrypted: only your phones can read them.",x_local:"On this phone",x_wait:"Waiting to be received",x_up:"Waiting to upload",x_del:"Delete ticket",x_err:"Unreadable file.",x_open_err:"Not received yet: connect to the network."}});
MOD.tix={name:"f_tix",view:vTix};
const IDBF={db:null,open(){return this.db||(this.db=new Promise((ok,ko)=>{const r=indexedDB.open("vp1-files",1);r.onupgradeneeded=()=>r.result.createObjectStore("f");r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)}))},
 async op(m,k,v,mode){const d=await this.open();return new Promise(ok=>{try{const s=d.transaction("f",mode||"readonly").objectStore("f"),q=m==="put"?s.put(v,k):m==="del"?s.delete(k):m==="keys"?s.getAllKeys():s.get(k);q.onsuccess=()=>ok(q.result);q.onerror=()=>ok(null)}catch(e){ok(null)}})}};
let TXF=new Set();
IDBF.op("keys").then(k=>{TXF=new Set(k||[]);if(V.sub==="tix")render()});
function txList(tr){return tr.tix||(tr.tix=[])}
function kb(n){return n>1048576?(n/1048576).toFixed(1)+" Mo":Math.max(1,Math.round(n/1024))+" Ko"}
function vTix(tr){const l=txList(tr).slice().sort((a,b)=>a.d-b.d);tixSync();
 return`<button class="btn" onclick="txForm()">${t("x_add")}</button><p class="note">${t("x_note")}</p>`+(l.length?l.map(x=>{const loc=TXF.has(x.id),s=loc?(SY.on&&!x.up?t("x_up"):t("x_local")):t("x_wait");return`<div class="card trip" onclick="txOpen('${x.id}')"><div class="em">${x.ty==="application/pdf"?"📄":"🖼"}</div><div class="tx"><b>${esc(x.n)}</b><small>J${x.d+1} · ${esc(dfmt(dayDate(tr,x.d),{day:"numeric",month:"short"}))} · ${kb(x.sz)}</small></div><span class="chip ${loc?"":"g"}">${esc(s)}</span></div>`}).join(""):`<p class="note">${t("x_none")}</p>`)}
function txForm(){const tr=TR();sheet(`<h3>${t("x_add").replace(/^\+\s*/,"")}</h3><label class="lbl">${t("x_name")}</label><input class="in" id="xn" placeholder="${esc(t("x_name_ph"))}"><label class="lbl">${t("x_day")}</label><select class="in" id="xd">${tr.days.map((x,j)=>`<option value="${j}" ${j===curDay(tr)?"selected":""}>J${j+1} · ${esc(dfmt(dayDate(tr,j),{day:"numeric",month:"short"}))}</option>`).join("")}</select><label class="lbl">${t("x_file")}</label><input class="in" id="xf" type="file" accept="image/*,application/pdf"><p class="note" id="xerr" style="color:#dc2626"></p><button class="btn" onclick="txSave()">${t("save")}</button><button class="btn alt" onclick="closeSheet()">${t("cancel")}</button>`)}
async function shrink(f){const u=URL.createObjectURL(f),im=await new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=u}),s=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);return new Promise(ok=>c.toBlob(b=>ok(b),"image/jpeg",.78))}
async function txSave(){const f=$("xf").files[0],err=m=>{$("xerr").textContent=t(m)};if(!f){err("x_nofile");return}
 try{let blob=f,ty=f.type;if(ty==="application/pdf"){if(f.size>3.5*1048576){err("x_big");return}}else{blob=await shrink(f);ty="image/jpeg"}
  const buf=await blob.arrayBuffer(),tr=TR(),id="t"+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
  await IDBF.op("put",id,{ty,buf},"readwrite");TXF.add(id);txList(tr).push({id,n:$("xn").value.trim()||f.name,d:+$("xd").value,ty,sz:buf.byteLength,up:0});closeSheet();persist();tixSync()}catch(e){err("x_err")}}
async function txOpen(id){let rec=await IDBF.op("get",id);if(!rec){await tixSync();rec=await IDBF.op("get",id)}if(!rec){toast(t("x_open_err"));return}
 const u=URL.createObjectURL(new Blob([rec.buf],{type:rec.ty})),tk=txList(TR()).find(x=>x.id===id);
 if(rec.ty==="application/pdf"){window.open(u,"_blank");return}
 sheet(`<h3>${esc(tk?tk.n:"")}</h3><img src="${u}" style="width:100%;display:block;margin-top:8px"><button class="btn alt" onclick="closeSheet()">${t("back")}</button><button class="btn dng" onclick="txDel('${id}')">${t("x_del")}</button>`)}
async function txDel(id){const tr=TR();tr.tix=txList(tr).filter(x=>x.id!==id);await IDBF.op("del",id,null,"readwrite");TXF.delete(id);if(SY.on)fetch(SY.froot+"/"+id+".json",{method:"DELETE"}).catch(()=>{});closeSheet();persist()}
let TXB=false;
async function tixSync(){if(TXB||!SY.on||!SY.ready||!navigator.onLine)return;TXB=true;let ch=false;
 try{for(const tr of ST.trips)for(const x of txList(tr)){
  if(TXF.has(x.id)&&!x.up){const rec=await IDBF.op("get",x.id);if(rec){const r=await fetch(SY.froot+"/"+x.id+".json",{method:"PUT",body:JSON.stringify(await encB(new Uint8Array(rec.buf)))});if(r.ok){x.up=1;ch=true}}}
  else if(!TXF.has(x.id)&&x.up){const r=await fetch(SY.froot+"/"+x.id+".json");if(r.ok){const s=await r.json();if(s){const u8=await decB(s);await IDBF.op("put",x.id,{ty:x.ty,buf:u8.buffer.slice(u8.byteOffset,u8.byteOffset+u8.byteLength)},"readwrite");TXF.add(x.id);ch=true}}}}}
 catch(e){}TXB=false;if(ch){save();if(V.sub==="tix")render()}}
