/* 0.9.19 - premier écran : glisser pour changer de diapositive ; écran du voyage : 4 grands outils en pleine largeur, les autres dessous sur 2 colonnes. */
(function(){const s=document.createElement("style");s.textContent=".grid{grid-template-columns:repeat(2,1fr)!important}.grid>div.big{grid-column:1/-1;display:flex!important;flex-direction:row!important;align-items:center;justify-content:flex-start;gap:14px;padding:20px 18px!important;text-align:start}.grid>div.big span{font-size:30px!important;margin:0!important}.grid>div.big b{font-size:17px!important}";document.head.appendChild(s);
 let X0=null,Y0=0;const m=$("main"),PR=["today","plan","tix","res","exp","budget","journal","bilan"];
 m.addEventListener("touchstart",e=>{if(V.scr!=="ob"||!e.touches[0])return;X0=e.touches[0].clientX;Y0=e.touches[0].clientY},{passive:true});
 m.addEventListener("touchend",e=>{if(V.scr!=="ob"||X0===null)return;const p=e.changedTouches[0],dx=p.clientX-X0,dy=p.clientY-Y0;X0=null;if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.5)return;if(dx<0&&V.slide<2)obNext();else if(dx>0&&V.slide>0){V.slide--;render()}},{passive:true});
 const key=e=>{const x=(e.getAttribute("onclick")||"").match(/openSub\('(\w+)'\)/);return x?PR.indexOf(x[1]):-1};
 function lay(){const g=m.querySelector(".grid");if(!g||V.scr!=="trip"||V.sub||g.dataset.f)return;g.dataset.f=1;const k=[...g.children],a=k.map((e,i)=>({e,i,p:key(e)})),top=a.filter(o=>o.p>=0).sort((x,y)=>x.p-y.p||x.i-y.i).slice(0,4),rest=a.filter(o=>!top.includes(o));
  top.forEach(o=>{o.e.classList.add("big");g.appendChild(o.e)});rest.forEach(o=>g.appendChild(o.e))}
 if(window.MutationObserver)new MutationObserver(lay).observe(m,{childList:true});lay()})();
