/* 0.9.106 - Avant / Pendant / Après : la sélection (la pastille blanche) suit maintenant les pages trait pour trait, au doigt comme au toucher d'un bouton ; entre deux pages, elle est à cheval sur les deux boutons et le texte actif change à mi-chemin. */
(function(){
const st=document.createElement("style");st.textContent=".seg.sgx{position:relative}.seg.sgx .sgp2{position:absolute;left:0;top:0;width:0;height:0;border-radius:.9rem;background:#fff;box-shadow:0 1px 6px #0002;pointer-events:none;will-change:transform}.seg.sgx button{position:relative;z-index:1}.seg.sgx button.on{background:transparent!important;box-shadow:none!important}html.dark .seg.sgx .sgp2{background:#243a63;box-shadow:none}";document.head.appendChild(st);
const tabs=()=>{if(V.scr!=="trip"||V.sub)return null;const m=$("main"),s=m&&[...m.children].find(c=>c.classList&&c.classList.contains("seg"));if(!s)return null;const b=s.querySelectorAll("button");if(b.length!==3||!/V\.seg=/.test(b[0].getAttribute("onclick")||""))return null;return s};
function place(s,p){const b=s.querySelectorAll("button");let i=s.querySelector(".sgp2");if(!i){s.classList.add("sgx");i=document.createElement("i");i.className="sgp2";s.insertBefore(i,s.firstChild)}
 if(!(b[0].offsetWidth>0))return;const step=b[1].offsetLeft-b[0].offsetLeft;i.style.left=b[0].offsetLeft+"px";i.style.top=b[0].offsetTop+"px";i.style.width=b[0].offsetWidth+"px";i.style.height=b[0].offsetHeight+"px";i.style.transform="translateX("+(p*step)+"px)";const n=Math.max(0,Math.min(2,Math.round(p)));b.forEach((x,j)=>x.classList.toggle("on",j===n))}
function xOf(el){const tf=getComputedStyle(el).transform;if(!tf||tf==="none")return 0;const m3=/matrix3d\(([^)]+)\)/.exec(tf);if(m3)return parseFloat(m3[1].split(",")[12])||0;const m=/matrix\(([^)]+)\)/.exec(tf);return m?(parseFloat(m[1].split(",")[4])||0):0}
let raf=0;
function tick(){raf=0;const s=tabs(),tk=document.querySelector("#main .sgt");if(!s)return;if(!tk){place(s,V.seg);return}
 const k=tk.children.length-1,W=tk.firstElementChild?tk.firstElementChild.offsetWidth:0;
 if(W>0&&k>=1){const x=xOf(tk);if(tk.dataset.d==null)tk.dataset.d=x>-k*W/2?"1":"-1";const d=+tk.dataset.d,f=V.seg;let p=d>0?f+(-x)/W:f-(x+k*W)/W;p=Math.max(0,Math.min(2,p));place(s,p)}
 raf=requestAnimationFrame(tick)}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{const s=tabs();if(s&&!document.querySelector("#main .sgt"))place(s,V.seg)}catch(e){}return x};
const m=$("main");if(m&&window.MutationObserver)new MutationObserver(()=>{if(!raf&&document.querySelector("#main .sgt"))raf=requestAnimationFrame(tick)}).observe(m,{childList:true});
try{const s=tabs();if(s)place(s,V.seg)}catch(e){}
})();
