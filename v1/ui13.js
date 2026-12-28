/* 0.9.18 - premier écran : glisser pour changer de diapositive ; écran du voyage : 4 outils d'abord, le reste sous « Plus d'outils ». */
addStrings({fr:{more_t:"Plus d'outils",less_t:"Moins d'outils"},en:{more_t:"More tools",less_t:"Fewer tools"}});
V.more=LS.get("more",0);
(function(){const s=document.createElement("style");s.textContent=".grid.fold>div.xt{display:none}.moreb{display:block;margin:2px auto 16px;background:none;border:0;color:var(--g2);font-weight:700;font-size:14px;padding:8px 14px}";document.head.appendChild(s);
 let X0=null,Y0=0;const m=$("main");
 m.addEventListener("touchstart",e=>{if(V.scr!=="ob"||!e.touches[0])return;X0=e.touches[0].clientX;Y0=e.touches[0].clientY},{passive:true});
 m.addEventListener("touchend",e=>{if(V.scr!=="ob"||X0===null)return;const p=e.changedTouches[0],dx=p.clientX-X0,dy=p.clientY-Y0;X0=null;if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.5)return;if(dx<0&&V.slide<2)obNext();else if(dx>0&&V.slide>0){V.slide--;render()}},{passive:true});
 function fold(){const g=m.querySelector(".grid");if(!g||V.scr!=="trip"||V.sub||g.dataset.f)return;g.dataset.f=1;const k=[...g.children];if(k.length<=4)return;k.slice(4).forEach(x=>x.classList.add("xt"));g.classList.toggle("fold",!V.more);g.insertAdjacentHTML("afterend",`<button class="moreb" onclick="V.more=V.more?0:1;LS.set('more',V.more);render()">${t(V.more?"less_t":"more_t")}</button>`)}
 if(window.MutationObserver)new MutationObserver(fold).observe(m,{childList:true});fold()})();
