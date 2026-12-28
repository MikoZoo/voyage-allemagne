/* 0.9.21 - météo mise à jour toutes les heures sans écran « Chargement » ; choix d'« Adapter ma journée » : la rangée du haut n'apparaît qu'à partir de 3 choix. */
{const _s=adSelHtml;adSelHtml=function(){return ADS.size>2?_s():""}}
(function(){const H=36e5,S=LS.get("wxb",{});
 const kf=(tr,i)=>{const d=tr.days[i];return tr.id+ymd(dayDate(tr,i))+(d.wl?d.wl.name:"")};
 function put(k,c){WXB[k]=c;S[k]=c;const ks=Object.keys(S);if(ks.length>40)delete S[ks.sort((a,b)=>S[a].t-S[b].t)[0]];try{LS.set("wxb",S)}catch(e){}}
 function inner(tr,i,w){const d=tr.days[i],nm=(d.wl&&d.wl.name)||wxQ(tr,i).split(",")[0];if(w.err)return`<small>🌦 ${esc(nm)} · ${t(w.err)}</small>`;
  const rain=w.p>=50||(w.c>=51&&w.c<=67)||(w.c>=80&&w.c<=82)||w.c>=95;
  return`<div style="display:flex;align-items:center;gap:.7rem"><span style="font-size:1.9rem">${WI(w.c)}</span><div style="flex:1"><b>${Math.round(w.hi)}° / ${Math.round(w.lo)}°</b> <small>· ${esc(nm)}</small><br><small style="color:${rain?"#dc2626":"var(--mut)"}">${rain?"☔ "+t("w_rain"):t("w_rain_pct",{p:w.p==null?0:w.p})}</small></div><span class="ch">›</span></div>`}
 wxBadge=function(tr,i){const c=WXB[kf(tr,i)]||S[kf(tr,i)];setTimeout(wxBadgeFill,30);return`<div class="card tap" id="wxb" data-i="${i}" onclick="openSub('wx')">${c?inner(tr,i,c.w):`<small>${t("w_wait")}</small>`}</div>`};
 wxBadgeFill=async function(){const e=$("wxb"),tr=TR();if(!e||!tr)return;const i=+e.dataset.i,k=kf(tr,i),c=WXB[k]||S[k];
  if(c&&(Date.now()-c.t<H||!navigator.onLine)){WXB[k]=c;return}
  const ahead=Math.round((dayDate(tr,i)-new Date(new Date().toDateString()))/864e5);let w;
  if(ahead>15)w={err:"w_far2"};else{delete WX[tr.id+ymd(dayDate(tr,i))];w=await wxGet(tr,i);if(w.err==="w_pin")w={err:"w_pin2"};else if(w.err==="w_far")w={err:"w_far2"}}
  if(w.err&&c&&!c.w.err&&w.err!=="w_far2")return;
  put(k,{t:Date.now(),w});const e2=$("wxb");if(e2&&+e2.dataset.i===i)e2.innerHTML=inner(tr,i,w)};
 setInterval(()=>{if(!document.hidden&&navigator.onLine&&$("wxb"))wxBadgeFill()},12e4);
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)setTimeout(()=>{if($("wxb"))wxBadgeFill()},800)})})();
