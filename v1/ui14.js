/* 0.9.22 - météo : valeur gardée une heure sur toutes les pages, sans « Chargement » ; retour au Programme depuis Météo ; message de synchro retiré ; « Adapter ma journée » : rangée du haut à partir de 3 choix. */
{const _s=adSelHtml;adSelHtml=function(){return ADS.size>2?_s():""}}
syncLine=function(){return""};
{const _r=render;let P0=null;render=function(){if(V.scr==="trip"&&!V.sub&&V.prev&&P0){V.sub=V.prev;V.prev=null}P0=V.sub;return _r.apply(this,arguments)}}
{const _o=openSub;openSub=function(k){V.prev=(V.sub&&V.sub!==k)?V.sub:null;return _o.apply(this,arguments)}}
{const _g=go;go=function(){V.prev=null;return _g.apply(this,arguments)}}
(function(){const H=36e5,S=LS.get("wxb",{});
 const kf=(tr,i)=>{const d=tr.days[i];return tr.id+ymd(dayDate(tr,i))+(d.wl?d.wl.name:"")};
 const cg=(tr,i)=>{const k=kf(tr,i);return WXB[k]||S[k]};
 function put(k,c){WXB[k]=c;S[k]=c;const ks=Object.keys(S);if(ks.length>40)delete S[ks.sort((a,b)=>S[a].t-S[b].t)[0]];try{LS.set("wxb",S)}catch(e){}}
 async function upd(tr,i){const k=kf(tr,i),c=cg(tr,i),n=Date.now();
  if(c&&(n-c.t<H||!navigator.onLine||n-(c.r||0)<3e5)){WXB[k]=c;return c.w}
  const ahead=Math.round((dayDate(tr,i)-new Date(new Date().toDateString()))/864e5);let w;
  if(ahead>15)w={err:"w_far2"};else{delete WX[tr.id+ymd(dayDate(tr,i))];w=await wxGet(tr,i);if(w.err==="w_pin")w={err:"w_pin2"};else if(w.err==="w_far")w={err:"w_far2"}}
  if(w.err&&c&&!c.w.err&&w.err!=="w_far2"){c.r=Date.now();put(k,c);return c.w}
  put(k,{t:Date.now(),w});return w}
 function badge(tr,i,w){const d=tr.days[i],nm=(d.wl&&d.wl.name)||wxQ(tr,i).split(",")[0];if(w.err)return`<small>🌦 ${esc(nm)} · ${t(w.err)}</small>`;
  const rain=w.p>=50||(w.c>=51&&w.c<=67)||(w.c>=80&&w.c<=82)||w.c>=95;
  return`<div style="display:flex;align-items:center;gap:.7rem"><span style="font-size:1.9rem">${WI(w.c)}</span><div style="flex:1"><b>${Math.round(w.hi)}° / ${Math.round(w.lo)}°</b> <small>· ${esc(nm)}</small><br><small style="color:${rain?"#dc2626":"var(--mut)"}">${rain?"☔ "+t("w_rain"):t("w_rain_pct",{p:w.p==null?0:w.p})}</small></div><span class="ch">›</span></div>`}
 function big(w){if(w.err)return`<small>${t(w.err)}</small>`;const rain=w.p>=50||(w.c>=51&&w.c<=67)||(w.c>=80&&w.c<=82)||w.c>=95;
  return`<div style="display:flex;align-items:center;gap:14px"><div style="font-size:44px">${WI(w.c)}</div><div><b style="font-size:20px">${Math.round(w.hi)}° / ${Math.round(w.lo)}°</b><br><small>${t("w_rain_pct",{p:w.p==null?0:w.p})}${w.mm?" · "+w.mm+" mm":""}</small></div></div><p style="margin:8px 0 0;font-weight:700;color:${rain?"#dc2626":"#16a34a"}">${t(rain?"w_rain":"w_ok")}</p>`}
 wxBadge=function(tr,i){const c=cg(tr,i);setTimeout(wxBadgeFill,30);return`<div class="card tap" id="wxb" data-i="${i}" onclick="openSub('wx')">${c?badge(tr,i,c.w):`<small>${t("w_wait")}</small>`}</div>`};
 wxBadgeFill=async function(){const e=$("wxb"),tr=TR();if(!e||!tr)return;const i=+e.dataset.i,w=await upd(tr,i),e2=$("wxb");if(e2&&+e2.dataset.i===i)e2.innerHTML=badge(tr,i,w)};
 wxFill=async function(){const tr=TR();if(!tr||V.sub!=="wx")return;const i=curDay(tr),w=await upd(tr,i),e=$("wxc");if(V.sub!=="wx"||curDay(tr)!==i||!e)return;const h=big(w);if(e.innerHTML!==h)e.innerHTML=h};
 {const m=MOD.wx,_v=m.view;m.view=tr=>{const h=_v(tr),c=cg(tr,curDay(tr)),ph=`<div class="card" id="wxc"><small>${t("w_wait")}</small></div>`;return c?h.replace(ph,`<div class="card" id="wxc">${big(c.w)}</div>`):h}}
 setInterval(()=>{if(document.hidden||!navigator.onLine)return;if($("wxb"))wxBadgeFill();if($("wxc"))wxFill()},12e4);
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)setTimeout(()=>{if($("wxb"))wxBadgeFill();if($("wxc"))wxFill()},800)})})();
