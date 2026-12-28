/* 0.9.20 - lieux et dates en haut du voyage ; premier écran : glisser pour changer de diapositive ; écran du voyage : 4 grands outils en pleine largeur, les autres dessous sur 2 colonnes. */
(function(){const s=document.createElement("style");s.textContent=".grid{grid-template-columns:repeat(2,1fr)!important}.grid>div.big{grid-column:1/-1;display:flex!important;flex-direction:row!important;align-items:center;justify-content:flex-start;gap:14px;padding:20px 18px!important;text-align:start}.grid>div.big span{font-size:30px!important;margin:0!important}.grid>div.big b{font-size:17px!important}";document.head.appendChild(s);
 let X0=null,Y0=0;const m=$("main"),PR=["today","plan","tix","res","exp","budget","journal","bilan"];
 m.addEventListener("touchstart",e=>{if(V.scr!=="ob"||!e.touches[0])return;X0=e.touches[0].clientX;Y0=e.touches[0].clientY},{passive:true});
 m.addEventListener("touchend",e=>{if(V.scr!=="ob"||X0===null)return;const p=e.changedTouches[0],dx=p.clientX-X0,dy=p.clientY-Y0;X0=null;if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.5)return;if(dx<0&&V.slide<2)obNext();else if(dx>0&&V.slide>0){V.slide--;render()}},{passive:true});
 const key=e=>{const x=(e.getAttribute("onclick")||"").match(/openSub\('(\w+)'\)/);return x?PR.indexOf(x[1]):-1};
 function lay(){const g=m.querySelector(".grid");if(!g||V.scr!=="trip"||V.sub||g.dataset.f)return;g.dataset.f=1;const k=[...g.children],a=k.map((e,i)=>({e,i,p:key(e)})),top=a.filter(o=>o.p>=0).sort((x,y)=>x.p-y.p||x.i-y.i).slice(0,4),rest=a.filter(o=>!top.includes(o));
  top.forEach(o=>{o.e.classList.add("big");g.appendChild(o.e)});rest.forEach(o=>g.appendChild(o.e))}
 if(window.MutationObserver)new MutationObserver(lay).observe(m,{childList:true});lay()})();

(function(){const s=document.createElement("style");s.textContent=".route{margin:10px 16px 2px}.route .rl{font-size:13px;color:var(--mut);margin-bottom:6px;font-weight:600}.route .rc{display:flex;gap:8px;overflow-x:auto;padding-bottom:6px;scrollbar-width:none}.route .rc::-webkit-scrollbar{display:none}.route .c{flex:0 0 auto;background:#fff;border-radius:14px;padding:8px 12px;font-size:13px;line-height:1.25;box-shadow:0 1px 3px rgba(0,0,0,.08)}.route .c b{display:block;font-size:14px}.route .c small{color:var(--mut)}.route .c.past{opacity:.5}.route .c.on{background:var(--g2);color:#fff}.route .c.on small{color:#fff;opacity:.85}";document.head.appendChild(s);
 const m=$("main");
 function stops(tr){const o=[];for(let i=0;i<tr.n;i++){let q="";try{q=wxQ(tr,i)}catch(e){}const nm=String(q||"").split(",")[0].trim(),k=nz(nm),l=o[o.length-1];if(l&&l.k===k)l.e=i;else o.push({nm,k,s:i,e:i})}return o}
 function lab(tr,a,b){const A=dayDate(tr,a),B=dayDate(tr,b),d={day:"numeric"},f={day:"numeric",month:"short"};if(a===b)return dfmt(A,f);return A.getMonth()===B.getMonth()?dfmt(A,d)+" – "+dfmt(B,f):dfmt(A,f)+" – "+dfmt(B,f)}
 function route(){if(V.scr!=="trip"||V.sub||m.querySelector(".route"))return;const tr=TR(),sg=m.querySelector(".seg");if(!tr||!sg)return;const o=stops(tr),bad=[nz(tr.name),nz(tr.cc?cname(tr.cc):"")];if(!o.some(x=>x.k&&!bad.includes(x.k)))return;
  const st=status(tr),cur=st.k===""?todayIdx(tr):(st.k==="b"?0:-1),ci=o.findIndex(x=>cur>=x.s&&cur<=x.e);
  const lbl=ci>=0?(st.k===""?"📍 ":"➡️ ")+o[ci].nm+" · "+st.s:st.s;
  sg.insertAdjacentHTML("beforebegin",`<div class="route"><div class="rl">${esc(lbl)}</div><div class="rc">${o.map((x,i)=>`<div class="c ${st.k==="g"||(st.k===""&&i<ci)?"past":""} ${i===ci?"on":""}"><b>${esc(x.nm||"—")}</b><small>${esc(lab(tr,x.s,x.e))}</small></div>`).join("")}</div></div>`);
  const on=m.querySelector(".route .c.on");if(on&&on.scrollIntoView)on.scrollIntoView({inline:"center",block:"nearest"})}
 if(window.MutationObserver)new MutationObserver(route).observe(m,{childList:true});route()})();
