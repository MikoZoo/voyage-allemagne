/* 0.9.109 - recherche de lieu : dernier essai, seulement si rien n'a été trouvé avant. La ville est lue dans le nom de l'activité (« Opéra de Stuttgart », « Château de Versailles »…) puis le lieu est cherché avec cette ville, sans accent et avec le mot allemand courant (Opéra = Oper, Musée = Museum…) pour un voyage en Allemagne. */
(function(){
const sl=ms=>new Promise(r=>setTimeout(r,ms));
const fold=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const DE={"opéra":"Oper","musée":"Museum","château":"Schloss","église":"Kirche","cathédrale":"Dom","marché":"Markt","bibliothèque":"Bibliothek","théâtre":"Theater"};
const RX=/^(.{3,}?)(?:\s+(?:de|du|des|von|vom|in|di|del|of|à)\s+|\s+d['’])([A-ZÀ-ÖØ-Þ][\p{L}'’-]*(?:[\s-][A-ZÀ-ÖØ-Þ][\p{L}'’-]*)?)$/u;
const _g=window.geo2;
if(typeof _g==="function")window.geo2=async function(q,cc){let p=await _g.apply(this,arguments);if(p)return p;
 try{const m=String(q||"").trim().match(RX);if(!m)return null;const head=m[1].trim(),city=m[2].trim(),tr=(typeof TR==="function"&&TR())||{},c=cc!=null?cc:(tr.cc||""),de=!c||String(c).toLowerCase()==="de",c1=[];
  if(de&&DE[head.toLowerCase()])c1.push(DE[head.toLowerCase()]+" "+city);
  c1.push(fold(head)+" "+city);c1.push(head+", "+city);
  const seen={};for(const x of c1){if(seen[x])continue;seen[x]=1;await sl(1100);p=await _g.call(this,x,c);if(p)return p}
 }catch(e){}return null};
})();
